import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
const {createCanvas,Path2D}=require('@napi-rs/canvas');
globalThis.Path2D=Path2D;
const sentinel={};
globalThis.document={createElement:()=>createCanvas(1,1),getElementById:()=>sentinel};
const {runtime,defaultState,normalizeDesign}=await import('../js/storage/state.js');
const {addBuiltinIcons,ICONS}=await import('../js/icons/registry.js');
const {parseLabelText}=await import('../js/ai/parser.js');
const {fitDesign,measureLabel,designWidth}=await import('../js/design/layout.js');
const {renderLabelCanvas}=await import('../js/design/renderer.js');
const {packPlates}=await import('../js/cad/packing.js');
const {build3mfBlobForPlaced}=await import('../js/export/models.js');
addBuiltinIcons();
for(const [k,v] of Object.entries(ICONS))if(v.d){try{new Path2D(v.d)}catch(e){throw Error(k+': '+e.message)}}
const base=defaultState();
const result=parseLabelText('[KABELKORT]\nIKON: hev_senk_bord\nOVERSKRIFT: STRØMFORSYNING\nUNDERTITTEL: IKEA HEV-/SENKEBORD\nSKILLELINJE\nSTOR_FET: 29 V · 2 A · 58 W\nKONTAKT: special3 | 3-polet spesialkontakt\nNORMAL: Drift: 1 min på / 9 min av\nLITEN: Modell: ROL ERGO ASW0579-29020002W\n[/KABELKORT]',base.design);
for(const mode of ['auto','symmetric','individual'])for(const pos of ['top','bottom','left','right'])for(const borderStyle of ['none','solid','double','dashed']){
 runtime.state=defaultState();runtime.state.printer.calScaleX=1.13;runtime.state.printer.calScaleY=.91;
 const d=fitDesign(normalizeDesign({...result.design,iconPos:pos,borderStyle,margins:{mode,extra:.7,top:3,left:4,right:5,bottom:6}}),base.cad);
 const c=createCanvas(1,1),m=renderLabelCanvas(c,d,false,base.cad);
 assert(!m.overflow,JSON.stringify({mode,pos,borderStyle}));
 const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 let black=0;
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
 const v=pixels[(y*c.width+x)*4];assert(v===0||v===255);
 if(v===0){black++;assert(x>=m.safe.left&&x<c.width-m.safe.right&&y>=m.safe.top&&y<c.height-m.safe.bottom,JSON.stringify({mode,pos,borderStyle,x,y}));}
 }
 assert(black>200);
 
}
runtime.state=defaultState();
const pack=packPlates([{name:'A & B',cad:base.cad,qty:7}]);assert((await build3mfBlobForPlaced(pack.plates[0]).arrayBuffer()).byteLength>100);
console.log('48 actual raster combinations passed; '+Object.keys(ICONS).length+' icons (including none); 3MF generated.');
