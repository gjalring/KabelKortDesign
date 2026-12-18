// Kabelkort Designer v3.0 – icons/custom
import { $ } from '../config.js';
import { ICONS, exportCustomRegistry } from './registry.js';
import { drawIconSync } from '../design/renderer.js';
import { runtime, saveState } from '../storage/state.js';
import { showStatus } from '../ui.js';
import { renderIconGrid, renderLinesEditor } from '../design/editor.js';

export function renderCustomIcons(){
    const el=$('customIconList');el.replaceChildren();
    for(const [key,ic] of Object.entries(exportCustomRegistry())){
      const row=document.createElement('div');row.className='row';const c=document.createElement('canvas');c.width=c.height=48;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,48,48);drawIconSync(ctx,key,0,0,48);
      const title=document.createElement('span');title.textContent=ic.label+' ('+key+')';
      const del=document.createElement('button');del.className='btn red sm';del.textContent='Slett';del.onclick=()=>{
        const uses=d=>d&&(d.icon===key||d.lines?.some(l=>l.icon===key));
        if(uses(runtime.state.design)||uses(runtime.state.aiOriginalSnapshot)||runtime.state.templates.some(t=>uses(t.design))||runtime.undoStack.some(s=>uses(JSON.parse(s).design))||runtime.redoStack.some(s=>uses(JSON.parse(s).design)))return showStatus('iconStatus','Ikonet er i bruk. Bytt det i design, maler eller angrehistorikk først.','warn');
        if(!confirm('Slette '+ic.label+'?'))return;delete ICONS[key];runtime.state.customIcons=exportCustomRegistry();saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();
      };
      const edit=document.createElement('button');edit.className='btn sec sm';edit.textContent='Rediger';edit.onclick=()=>{const name=prompt('Ikonnavn',ic.label);if(name===null||!name.trim())return;ic.label=name.trim().slice(0,80);const cat=prompt('Kategori',ic.category||'Egne');if(cat!==null)ic.category=cat.trim().slice(0,80)||'Egne';const aliases=prompt('Søkeord (kommaseparert)',(ic.aliases||[]).join(', '));if(aliases!==null)ic.aliases=aliases.split(',').map(s=>s.trim().slice(0,80)).filter(Boolean).slice(0,10);runtime.state.customIcons=exportCustomRegistry();saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();};row.append(c,title,edit,del);el.append(row);
    }
    if(!el.children.length)el.textContent='Ingen egne ikoner ennå.';
  }

export async function rasterizeIcon(file){
    if(file.size>2*1024*1024)throw Error('Maks 2 MB per ikon.');
    let blob=file;
    if(/\.svg$/i.test(file.name)||file.type==='image/svg+xml'){
      const doc=new DOMParser().parseFromString(await file.text(),'image/svg+xml');
      const root=doc.documentElement;
      if(root.localName!=='svg'||root.namespaceURI!=='http://www.w3.org/2000/svg'||doc.querySelector('parsererror')||doc.doctype)throw Error('Ugyldig SVG.');
      const tags=new Set(['svg','g','path','rect','circle','ellipse','line','polyline','polygon','title','desc']);
      const attrs=new Set(['xmlns','viewBox','width','height','x','y','x1','y1','x2','y2','cx','cy','r','rx','ry','d','points','transform','fill','stroke','stroke-width','stroke-linejoin','stroke-linecap','fill-rule','clip-rule','opacity','fill-opacity','stroke-opacity']);
      for(const node of [root,...root.querySelectorAll('*')]){
        if(!tags.has(node.localName)||node.namespaceURI!==root.namespaceURI)throw Error('SVG inneholder ikke-støttede eller usikre elementer.');
        for(const attr of [...node.attributes])if(!attrs.has(attr.name)||/url\s*\(|javascript:|data:|https?:/i.test(attr.value)&&attr.name!=='xmlns')throw Error('SVG inneholder ikke-støttede attributter.');
      }
      if(!root.hasAttribute('viewBox')){const w=parseFloat(root.getAttribute('width')),h=parseFloat(root.getAttribute('height'));if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)throw Error('SVG må ha viewBox eller gyldige bredde-/høydemål.');root.setAttribute('viewBox','0 0 '+w+' '+h);}root.setAttribute('width','128');root.setAttribute('height','128');blob=new Blob([new XMLSerializer().serializeToString(root)],{type:'image/svg+xml'});
    }else{
      const sig=new Uint8Array(await file.slice(0,8).arrayBuffer());
      if(![137,80,78,71,13,10,26,10].every((v,i)=>sig[i]===v))throw Error('Velg PNG eller enkel SVG.');
    }
    const url=URL.createObjectURL(blob);try{
      const img=new Image();img.src=url;await img.decode();if(!img.naturalWidth||!img.naturalHeight)throw Error('Tomt bilde.');
      const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,64,64);
      const scale=60/Math.max(img.naturalWidth,img.naturalHeight);const w=img.naturalWidth*scale,h=img.naturalHeight*scale;ctx.drawImage(img,(64-w)/2,(64-h)/2,w,h);
      const pix=ctx.getImageData(0,0,64,64).data;const bits=new Uint8Array(512);
      for(let i=0;i<4096;i++)if(pix[i*4]*.299+pix[i*4+1]*.587+pix[i*4+2]*.114<160)bits[i>>3]|=1<<(i%8);
      if(!bits.some(Boolean))throw Error('Ikonet er helt hvitt etter svart-hvitt konvertering.');
      return btoa(String.fromCharCode(...bits));
    }finally{URL.revokeObjectURL(url);}
  }
