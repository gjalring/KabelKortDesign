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
    let selectedFile=null,previewBits=null,previewToken=0;
    const preview=async(file,rename=false)=>{
      if(!file)return;
      selectedFile=file;previewBits=null;const token=++previewToken;$('btnCustomIcon').disabled=true;
      $('iconFileName').textContent=file.name||'Bilde fra utklippstavle';
      if(rename){$('customIconName').value=(file.name||'Nytt ikon').replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').slice(0,80);$('customIconName').setAttribute('aria-invalid','false');}
      try{
        const bits=await rasterizeIcon(file,{threshold:Number($('iconContrast').value)||160,invert:$('iconInvert').checked,crop:$('iconCrop').checked});
        if(token!==previewToken)return;previewBits=bits;
        const c=$('iconImportPreview'),ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,64,64);ctx.fillStyle='#000';const raw=atob(bits);for(let i=0;i<4096;i++)if(raw.charCodeAt(i>>3)&(1<<(i%8)))ctx.fillRect(i%64,Math.floor(i/64),1,1);
        $('btnCustomIcon').disabled=false;showStatus('iconStatus','Kontroller forhåndsvisningen og lagre ikonet.','ok');
      }catch(e){if(token===previewToken){const ctx=$('iconImportPreview').getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,64,64);showStatus('iconStatus',e.message,'err');}}
    };
    for(const id of ['iconFile','iconGallery','iconCamera'])$(id).onchange=e=>preview(e.target.files[0],true);
    $('btnIconGallery').onclick=()=>$('iconGallery').click();$('btnIconCamera').onclick=()=>$('iconCamera').click();
    $('btnIconPaste').onclick=async()=>{try{const items=await navigator.clipboard.read();for(const item of items){const type=item.types.find(t=>t==='image/png'||t==='image/jpeg'||t==='image/webp');if(type){const blob=await item.getType(type);return preview(new File([blob],'Kopiert ikon.'+type.split('/')[1],{type}),true);}}throw Error('Ingen støttet bildefil på utklippstavlen.');}catch(e){showStatus('iconStatus','Kunne ikke lime inn bilde. Velg fil i stedet. '+e.message,'warn');}};
    for(const id of ['iconContrast','iconInvert','iconCrop'])$(id).onchange=()=>preview(selectedFile);
    $('standardSearch').oninput=renderCustomIcons;$('customFolderFilter').onchange=renderCustomIcons;
    $('btnAddIconFolder').onclick=()=>{const name=$('newIconFolder').value.trim().slice(0,80);if(!name)return showStatus('iconStatus','Skriv mappenavn.','warn');runtime.state.iconFolders=[...new Set([...(runtime.state.iconFolders||[]),name])];$('newIconFolder').value='';saveState();renderCustomIcons();$('customFolderFilter').value=name;$('customIconCategory').value=name;renderCustomIcons();};
    $('btnDeleteIconFolder').onclick=()=>{const name=$('customFolderFilter').value;if(!name||name==='Egne')return showStatus('iconStatus','Velg en egendefinert mappe.','warn');if(Object.values(exportCustomRegistry()).some(i=>i.category===name))return showStatus('iconStatus','Mappen er ikke tom. Flytt eller slett ikonene først.','warn');if(confirm('Slette mappen '+name+'?')){runtime.state.iconFolders=runtime.state.iconFolders.filter(f=>f!==name);$('customFolderFilter').value='';saveState();renderCustomIcons();}};
    $('btnCustomIcon').onclick=async()=>{try{
      const name=$('customIconName').value.trim();
      if(!previewBits)throw Error('Velg et bilde og vent på forhåndsvisningen.');
      if(!name){$('customIconName').setAttribute('aria-invalid','true');$('customIconName').focus();throw Error('Skriv et ikonnavn.');}
      if(Object.keys(exportCustomRegistry()).length>=150)throw Error('Maks 150 egne ikoner.');
      const key='custom_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,7);
      ICONS[key]={label:name.slice(0,80),category:($('customIconCategory').value.trim()||'Egne').slice(0,80),bits:previewBits,aliases:$('customIconAliases').value.split(',').map(x=>x.trim()).filter(Boolean).slice(0,10)};
      runtime.state.customIcons=exportCustomRegistry();runtime.state.iconFolders=[...new Set([...(runtime.state.iconFolders||[]),ICONS[key].category])];saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();for(const id of ['iconFile','iconGallery','iconCamera','customIconName','customIconAliases'])$(id).value='';
      selectedFile=null;previewBits=null;$('btnCustomIcon').disabled=true;$('iconFileName').textContent='Ingen fil valgt';$('customIconName').setAttribute('aria-invalid','false');$('iconImportPreview').getContext('2d').clearRect(0,0,64,64);showStatus('iconStatus','Ikonet er lagret og tilgjengelig i prompten.','ok');
    }catch(e){showStatus('iconStatus',e.message,'err');}};
    $('btnExportIcons').onclick=()=>downloadBlob(new Blob([JSON.stringify({customIcons:exportCustomRegistry(),iconFolders:runtime.state.iconFolders,iconFavorites:runtime.state.iconFavorites},null,2)],{type:'application/json'}),'kabelkort_ikoner.json');
    $('iconPackFile').onchange=async e=>{try{
      const file=e.target.files[0];if(!file)return;if(file.size>1024*1024)throw Error('Ikonpakke for stor.');
      const raw=JSON.parse(await file.text());if(!raw.customIcons||typeof raw.customIcons!=='object')throw Error('Ugyldig ikonpakke.');
      const old=exportCustomRegistry(),merged={...old};
      for(const [k,v] of Object.entries(raw.customIcons))if(!Object.hasOwn(merged,k))merged[k]=v;
      loadCustomRegistry(merged);runtime.state.customIcons=exportCustomRegistry();runtime.state.iconFolders=[...new Set([...(runtime.state.iconFolders||[]),...(Array.isArray(raw.iconFolders)?raw.iconFolders.filter(x=>typeof x==="string").map(x=>x.slice(0,80)):[])])].slice(0,200);runtime.state.iconFavorites=[...new Set([...(runtime.state.iconFavorites||[]),...(Array.isArray(raw.iconFavorites)?raw.iconFavorites.filter(k=>Object.hasOwn(ICONS,k)):[])])];saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();showStatus('iconStatus','Ikonpakke importert. Eksisterende ID-er beholdt.','ok');
    }catch(err){showStatus('iconStatus',err.message,'err');}finally{e.target.value='';}};
  }
