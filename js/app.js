// Kabelkort Designer v3.0 – app
import { addBuiltinIcons } from './icons/registry.js';
import { loadState, resetHistoryBaseline } from './storage/state.js';
import { applyTheme, bindEvents, syncInputsFromState } from './ui.js';
import { renderIconGrid, renderLinesEditor } from './design/editor.js';
import { renderLabelCanvas } from './design/renderer.js';
import { $ } from './config.js';

try {
    addBuiltinIcons(); loadState(); applyTheme(); syncInputsFromState(); renderIconGrid(); renderLinesEditor(); renderLabelCanvas(); bindEvents(); resetHistoryBaseline(); $('bootStatus').style.display='none';
  } catch (err) {
    $('bootStatus').style.display='none'; const ge = $('globalErr'); ge.style.display = 'block'; ge.textContent = 'Initialiseringsfeil: ' + err.message;
  }

if ('serviceWorker' in navigator && location.protocol!=='file:') navigator.serviceWorker.register('./service-worker.js').catch(e=>console.warn('Offline-cache:',e));
