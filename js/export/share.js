// Kabelkort Designer v3.0 – export/share
import { showStatus } from '../ui.js';

export function downloadBlob(blob, filename) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

export async function shareOrDownload(blob, filename, mime, title) {
    const file = new File([blob], filename, { type: mime });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ title, files: [file] }); showStatus('exportStatus', `Delt: ${filename}`, 'ok'); return; }
      catch (e) { if (e.name === 'AbortError') return; showStatus('exportStatus', `Deling feilet (${e.message}). Laster ned.`, 'warn'); }
    } else showStatus('exportStatus', `Nettleseren støtter ikke direkte deling av ${filename}. Laster ned.`, 'warn');
    downloadBlob(blob, filename);
  }
