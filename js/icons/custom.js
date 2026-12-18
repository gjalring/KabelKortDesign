// Kabelkort Designer v3.0 – icons/custom
import { $ } from '../config.js';
import { ICONS, exportCustomRegistry } from './registry.js';
import { drawIconSync } from '../design/renderer.js';
import { runtime, saveState } from '../storage/state.js';
import { showStatus } from '../ui.js';
import { renderIconGrid, renderLinesEditor, toggleFavorite } from '../design/editor.js';

export function renderCustomIcons(){
    const el=$('customIconList');el.replaceChildren();
    const folders=[...new Set(['Egne',...(runtime.state.iconFolders||[]),...Object.values(exportCustomRegistry()).map(i=>i.category)])];runtime.state.iconFolders=folders;
    const select=$('customFolderFilter'),selected=select.value;select.replaceChildren(new Option('Alle mapper',''));for(const f of folders)select.add(new Option(f,f));select.value=folders.includes(selected)?selected:'';
    $('iconFolders').replaceChildren(...folders.map(f=>{const o=document.createElement('option');o.value=f;return o;}));
    const fav=runtime.state.iconFavorites||[];
    const standard=$('standardIconList');standard.replaceChildren();const q=$('standardSearch').value.toLowerCase();
    for(const [key,ic] of Object.entries(ICONS).filter(([k,v])=>!k.startsWith('custom_')&&(k+' '+v.label+' '+v.category).toLowerCase().includes(q))){
      const b=document.createElement('button');b.className='icon-item';const c=document.createElement('canvas');c.width=c.height=32;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,32,32);drawIconSync(ctx,key,2,2,28);const label=document.createElement('span');label.textContent=(fav.includes(key)?'★ ':'')+ic.label;b.append(c,label);b.title='Trykk for å legge til/fjerne favoritt';b.onclick=()=>{toggleFavorite(key);renderCustomIcons();};standard.append(b);
    }
    for(const [key,ic] of Object.entries(exportCustomRegistry()).filter(([k,v])=>!select.value||v.category===select.value)){
      const row=document.createElement('div');row.className='row';const c=document.createElement('canvas');c.width=c.height=48;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,48,48);drawIconSync(ctx,key,0,0,48);
      const title=document.createElement('span');title.textContent=ic.label+' ('+key+')';
      const del=document.createElement('button');del.className='btn red sm';del.textContent='Slett';del.onclick=()=>{
        const uses=d=>d&&(d.icon===key||d.lines?.some(l=>l.icon===key));
        if(uses(runtime.state.design)||uses(runtime.state.aiOriginalSnapshot)||runtime.state.templates.some(t=>uses(t.design))||runtime.undoStack.some(s=>uses(JSON.parse(s).design))||runtime.redoStack.some(s=>uses(JSON.parse(s).design)))return showStatus('iconStatus','Ikonet er i bruk. Bytt det i design, maler eller angrehistorikk først.','warn');
        if(!confirm('Slette '+ic.label+'?'))return;delete ICONS[key];runtime.state.iconFavorites=(runtime.state.iconFavorites||[]).filter(k=>k!==key);runtime.state.customIcons=exportCustomRegistry();saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();
      };
      const edit=document.createElement('button');edit.className='btn sec sm';edit.textContent='Rediger';edit.onclick=()=>{const name=prompt('Ikonnavn',ic.label);if(name===null||!name.trim())return;ic.label=name.trim().slice(0,80);const cat=prompt('Kategori',ic.category||'Egne');if(cat!==null)ic.category=cat.trim().slice(0,80)||'Egne';const aliases=prompt('Søkeord (kommaseparert)',(ic.aliases||[]).join(', '));if(aliases!==null)ic.aliases=aliases.split(',').map(s=>s.trim().slice(0,80)).filter(Boolean).slice(0,10);runtime.state.customIcons=exportCustomRegistry();saveState();renderCustomIcons();renderIconGrid();renderLinesEditor();};const star=document.createElement('button');star.className='btn sec sm';star.textContent=fav.includes(key)?'★':'☆';star.title='Favoritt';star.onclick=()=>{toggleFavorite(key);renderCustomIcons();};row.append(c,title,star,edit,del);el.append(row);
    }
    if(!el.children.length)el.textContent='Ingen egne ikoner ennå.';
  }

export async function rasterizeIcon(file,{threshold=160,invert=false,crop=true}={}){
    if(file.size>10*1024*1024)throw Error('Maks 10 MB per ikon.');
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
      const png=[137,80,78,71,13,10,26,10].every((v,i)=>sig[i]===v),jpeg=sig[0]===255&&sig[1]===216,webp=sig[0]===82&&sig[1]===73&&sig[2]===70&&sig[3]===70;
      if(!png&&!jpeg&&!webp)throw Error('Velg PNG, JPG, WebP eller enkel SVG.');
      if(webp){const header=new Uint8Array(await file.slice(8,12).arrayBuffer());if(String.fromCharCode(...header)!=='WEBP')throw Error('Ugyldig WebP.');}
    }
    const url=URL.createObjectURL(blob);try{
      const img=new Image();img.src=url;await img.decode();if(!img.naturalWidth||!img.naturalHeight)throw Error('Tomt bilde.');
      const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,64,64);
      let source=img,sx=0,sy=0,sw=img.naturalWidth,sh=img.naturalHeight;
      if(crop){
        const tmp=document.createElement('canvas'),k=Math.min(1,512/Math.max(sw,sh));tmp.width=Math.max(1,Math.round(sw*k));tmp.height=Math.max(1,Math.round(sh*k));const tc=tmp.getContext('2d');tc.fillStyle='#fff';tc.fillRect(0,0,tmp.width,tmp.height);tc.drawImage(img,0,0,tmp.width,tmp.height);
        const data=tc.getImageData(0,0,tmp.width,tmp.height).data;let l=tmp.width,t=tmp.height,r=-1,b=-1;
        for(let y=0;y<tmp.height;y++)for(let x=0;x<tmp.width;x++){const i=(y*tmp.width+x)*4;const v=data[i]*.299+data[i+1]*.587+data[i+2]*.114;if(v<245){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}}
        if(r>=l&&b>=t){source=tmp;sx=l;sy=t;sw=r-l+1;sh=b-t+1;}
      }
      const scale=60/Math.max(sw,sh);const w=sw*scale,h=sh*scale;ctx.drawImage(source,sx,sy,sw,sh,(64-w)/2,(64-h)/2,w,h);
      const pix=ctx.getImageData(0,0,64,64).data;const bits=new Uint8Array(512);
      for(let i=0;i<4096;i++)if((pix[i*4]*.299+pix[i*4+1]*.587+pix[i*4+2]*.114<threshold)!==invert)bits[i>>3]|=1<<(i%8);
      if(!bits.some(Boolean))throw Error('Ikonet er helt hvitt etter svart-hvitt konvertering.');
      return btoa(String.fromCharCode(...bits));
    }finally{URL.revokeObjectURL(url);}
  }
