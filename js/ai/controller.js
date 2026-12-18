// Kabelkort Designer v3.0 – ai/controller
import { $, safeClone } from '../config.js';
import { pushUndo, runtime, saveState } from '../storage/state.js';
import { AI_BASE_PROMPT, buildPrompt } from './prompt.js';
import { renderLabelCanvas } from '../design/renderer.js';
import { renderIconGrid, renderLinesEditor } from '../design/editor.js';
import { normalizeMargins, syncMarginInputs } from '../design/margins.js';
import { fitDesign } from '../design/layout.js';
import { showStatus, switchTab, syncInputsFromState } from '../ui.js';
import { parseLabelText } from './parser.js';
import { ICONS, exportCustomRegistry, loadCustomRegistry } from '../icons/registry.js';
import { rasterizeIcon, renderCustomIcons } from '../icons/custom.js';
import { downloadBlob } from '../export/share.js';

export function refreshAI(){
    $('aiPromptEdit').value=runtime.state.aiPrompt||AI_BASE_PROMPT;
    $('aiPromptFull').value=buildPrompt();
    renderLabelCanvas($('aiCanvas'),runtime.state.design,true);
  }

export function bindNewFeatures(){
    $('iconSearch').oninput=renderIconGrid;
    for(const key of ['mode','extra','top','bottom','left','right']){
      const el=$(key==='mode'?'marginMode':'margin_'+key);el.onchange=()=>{pushUndo();runtime.state.design.margins=normalizeMargins({...runtime.state.design.margins,[key]:key==='mode'?el.value:Number(el.value)});syncMarginInputs();renderLabelCanvas();saveState();};
    }
    $('btnFitLabel').onclick=()=>{pushUndo();runtime.state.design=fitDesign(runtime.state.design,runtime.state.cad);syncInputsFromState();renderLinesEditor();renderLabelCanvas();saveState();};
    $('btnShowPrompt').onclick=()=>{$('promptDetails').open=true;refreshAI();};
    $('btnCopyPrompt').onclick=async()=>{const prompt=buildPrompt();try{await navigator.clipboard.writeText(prompt);showStatus('aiStatus','Prompt kopiert.','ok');}catch{ $('promptDetails').open=true;$('aiPromptFull').value=prompt;$('aiPromptFull').select();showStatus('aiStatus','Velg Kopier i tekstfeltet.','warn');}};
    $('btnSavePrompt').onclick=()=>{runtime.state.aiPrompt=$('aiPromptEdit').value.slice(0,20000);saveState();refreshAI();showStatus('aiStatus','Prompt lagret.','ok');};
    $('btnResetPrompt').onclick=()=>{runtime.state.aiPrompt='';saveState();refreshAI();};
    $('btnPasteAI').onclick=async()=>{try{$('aiInput').value=await navigator.clipboard.readText();}catch{ $('aiInput').focus();showStatus('aiStatus','Hold inne i tekstfeltet og velg Lim inn.','warn');}};
    $('btnImportAI').onclick=()=>{try{const r=parseLabelText($('aiInput').value,runtime.state.design);pushUndo();runtime.state.design=fitDesign(r.design,runtime.state.cad,false);runtime.state.aiOriginalSnapshot=safeClone(runtime.state.design);syncInputsFromState();renderIconGrid();renderLinesEditor();renderLabelCanvas();refreshAI();saveState();showStatus('aiStatus',r.warnings.length?r.warnings.join('\n'):'Etikett importert. Kontroller forhåndsvisningen.',r.warnings.length?'warn':'ok');}catch(e){showStatus('aiStatus',e.message,'err');}};
    $('btnRestoreAI').onclick=()=>{if(!runtime.state.aiOriginalSnapshot)return showStatus('aiStatus','Ingen importert etikett å gjenopprette.','warn');pushUndo();runtime.state.design=safeClone(runtime.state.aiOriginalSnapshot);syncInputsFromState();renderIconGrid();renderLinesEditor();renderLabelCanvas();refreshAI();saveState();};
    $('btnAIEdit').onclick=()=>switchTab('design');
    $('btnAIPrint').onclick=()=>{switchTab('design');$('btnQuickPrint').click();};
    $('btnAI3D').onclick=()=>switchTab('cad');
    $('btnAISave').onclick=()=>{$('btnSaveTplQuick').click();};
    $('btnCustomIcon').onclick=async()=>{try{
      const file=$('iconFile').files[0],name=$('customIconName').value.trim();
      if(!file||!name)throw Error('Velg fil og skriv navn.');
      if(Object.keys(exportCustomRegistry()).length>=150)throw Error('Maks 150 egne ikoner.');
      const bits=await rasterizeIcon(file);const key='custom_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);
      ICONS[key]={label:name.slice(0,80),category:($('customIconCategory').value.trim()||'Egne').slice(0,80),bits,aliases:$('customIconAliases').value.split(',').map(x=>x.trim()).filter(Boolean).slice(0,10)};
      runtime.state.customIcons=exportCustomRegistry();saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();$('iconFile').value='';$('customIconName').value='';$('customIconAliases').value='';showStatus('iconStatus','Ikonet er lagret og tilgjengelig i prompten.','ok');
    }catch(e){showStatus('iconStatus',e.message,'err');}};
    $('btnExportIcons').onclick=()=>downloadBlob(new Blob([JSON.stringify({customIcons:exportCustomRegistry()},null,2)],{type:'application/json'}),'kabelkort_ikoner.json');
    $('iconPackFile').onchange=async e=>{try{
      const file=e.target.files[0];if(!file)return;if(file.size>1024*1024)throw Error('Ikonpakke for stor.');
      const raw=JSON.parse(await file.text());if(!raw.customIcons||typeof raw.customIcons!=='object')throw Error('Ugyldig ikonpakke.');
      const old=exportCustomRegistry(),merged={...old};
      for(const [k,v] of Object.entries(raw.customIcons))if(!Object.hasOwn(merged,k))merged[k]=v;
      loadCustomRegistry(merged);runtime.state.customIcons=exportCustomRegistry();saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();showStatus('iconStatus','Ikonpakke importert. Eksisterende ID-er beholdt.','ok');
    }catch(err){showStatus('iconStatus',err.message,'err');}finally{e.target.value='';}};
  }
