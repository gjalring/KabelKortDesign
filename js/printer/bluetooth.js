// Kabelkort Designer v3.0 – printer/bluetooth
import { $, clamp, num } from '../config.js';
import { runtime } from '../storage/state.js';
import { BLE_CHARS_KNOWN, BLE_SERVICES, catPacket } from './cat.js';
import { showStatus } from '../ui.js';

export function printerWidth() { return Math.round(clamp(runtime.state.printer.widthPx,192,576,384)/8)*8; }

export const logBt = msg => { const el = $('btLog'); if (el) el.textContent = `[${new Date().toLocaleTimeString()}] ${msg}\n` + el.textContent.slice(0, 2200); };

export const setBtStatus = (msg, cls = '') => { $('btStatus').textContent = msg; $('btStatus').className = 'status' + (cls ? ' ' + cls : ''); };

export async function btConnect() {
    if (!navigator.bluetooth) { setBtStatus('Web Bluetooth er ikke tilgjengelig (bruk Google Chrome).', 'err'); return false; }
    if(runtime.btConnecting) return false; if(runtime.btWriteChar && runtime.btDevice?.gatt?.connected) return true; runtime.btConnecting=true; runtime.btWriteChar=null;
    try {
      setBtStatus('Søker etter CLK017 / X6h-FEDF...');
      runtime.btDevice = await navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: BLE_SERVICES });
      runtime.btDevice.addEventListener('gattserverdisconnected', () => { runtime.btWriteChar = null; setBtStatus('Frakoblet', 'warn'); logBt('Frakoblet.'); });
      runtime.btServer = await runtime.btDevice.gatt.connect();
      let chosenSvc = null;
      for (const s of await runtime.btServer.getPrimaryServices()) {
        for (const c of await s.getCharacteristics()) {
          if (BLE_CHARS_KNOWN.includes(c.uuid.toLowerCase()) && (c.properties.writeWithoutResponse || c.properties.write)) { runtime.btWriteChar = c; chosenSvc = s.uuid; break; }
        }
        if (runtime.btWriteChar) break;
      }
      if (!runtime.btWriteChar) throw new Error('Fant ingen kjent skriver-karakteristikk (ae01 / ff02 / fec7). Avviser ukjente.');
      logBt(`Tilkoblet: ${runtime.btDevice.name || 'ukjent'} | Svc: ${chosenSvc} | Char: ${runtime.btWriteChar.uuid}`);
      setBtStatus(`Tilkoblet: ${runtime.btDevice.name || 'CLK017'}`, 'ok');
      return true;
    } catch (e) { setBtStatus('Bluetooth-feil: ' + e.message, 'err'); logBt('Feil: ' + e.message); if(runtime.btDevice?.gatt?.connected) runtime.btDevice.gatt.disconnect(); runtime.btWriteChar=null; return false; } finally {runtime.btConnecting=false;}
  }

export async function btWrite(bytes) {
    if (!runtime.btWriteChar) throw new Error('Ikke tilkoblet skriver.');
    const chunkSize = Math.min(180, Math.max(20, Math.round(num(runtime.state.printer.chunkSize, 20))));
    const delay = Math.max(4, num(runtime.state.printer.delayMs, 18));
    for (let i = 0; i < bytes.length; i += chunkSize) {
      if (runtime.btAbort) throw new Error('Utskrift stoppet av bruker.');
      const chunk = bytes.slice(i, i + chunkSize);
      if (runtime.btWriteChar.properties.writeWithoutResponse) await runtime.btWriteChar.writeValueWithoutResponse(chunk); else if (runtime.btWriteChar.properties.write) await runtime.btWriteChar.writeValueWithResponse(chunk); else throw new Error('Karakteristikken er ikke skrivbar.');
      await new Promise(r => setTimeout(r, delay));
    }
  }

export function setProgress(pct) {
    [$('progWrap'), $('progWrapQuick')].forEach(w => { if (w) w.style.display = pct >= 0 ? 'block' : 'none'; });
    [$('progBar'), $('progBarQuick')].forEach(b => { if (b) b.style.width = `${Math.max(0, Math.min(100, pct))}%`; });
  }

export async function printCanvas(canvas, copies = 1) {
    if (runtime.btBusy) return false; copies=Math.round(clamp(copies,1,50,1)); runtime.btBusy = true; runtime.btAbort = false;
    try {
      if (canvas.width>printerWidth()) throw new Error('Etiketten er bredere enn skrivehodet.');
      if (!runtime.btWriteChar && !(await btConnect())) { runtime.btBusy = false; return false; }
      const w = canvas.width, h = canvas.height, head = printerWidth(), bytesPerRow = head / 8, offset=Math.floor((head-w)/2);
      if(w>head) throw new Error('Etiketten er bredere enn skrivehodet.');
      const imgData = canvas.getContext('2d').getImageData(0, 0, w, h).data;
      const thr = num(runtime.state.printer.threshold, 140), lsb = !!runtime.state.printer.lsbFirst;
      const energy = Math.min(65535, Math.max(0, num(runtime.state.printer.energy, 35000)));
      for (let copy = 0; copy < copies; copy++) {
        if (runtime.btAbort) throw new Error('Utskrift stoppet.');
        showStatus('quickStatus', `Skriver ut ${copy + 1} / ${copies}...`);
        await btWrite(catPacket(0xAF, new Uint8Array([energy & 0xFF, (energy >> 8) & 0xFF])));
        if (num(runtime.state.printer.feedBefore, 0) > 0) await btWrite(catPacket(0xA1, new Uint8Array([num(runtime.state.printer.feedBefore, 0) & 0xFF, (num(runtime.state.printer.feedBefore,0)>>8)&0xFF])));
        for (let y = 0; y < h; y++) {
          if (runtime.btAbort) throw new Error('Utskrift stoppet.');
          const row = new Uint8Array(bytesPerRow);
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            if ((imgData[i]*0.299 + imgData[i+1]*0.587 + imgData[i+2]*0.114) < thr) row[(x+offset) >> 3] |= (1 << (lsb ? ((x+offset) % 8) : (7 - ((x+offset) % 8))));
          }
          await btWrite(catPacket(0xA2, row));
          if (y % 8 === 0) setProgress(((copy + y / h) / copies) * 100);
        }
        const feed = (copy < copies - 1) ? num(runtime.state.printer.feedBetween, 40) : num(runtime.state.printer.feedAfter, 60);
        if (feed > 0) await btWrite(catPacket(0xA1, new Uint8Array([feed & 0xFF, (feed >> 8) & 0xFF])));
      }
      if(runtime.btAbort) throw new Error('Utskrift stoppet.');
      setProgress(100); showStatus('quickStatus', 'Data sendt til skriver.', 'ok'); setBtStatus('Data sendt til skriver.', 'ok');
      return true;
    } catch (e) { showStatus('quickStatus', 'Feil: ' + e.message, 'err'); setBtStatus('Feil: ' + e.message, 'err'); logBt(e.message); return false; }
    finally { runtime.btBusy = false; setTimeout(() => setProgress(-1), 1500); }
  }
