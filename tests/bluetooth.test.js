import test from 'node:test';
import assert from 'node:assert/strict';
import {runtime,defaultState} from '../js/storage/state.js';
import {btConnect,printCanvas} from '../js/printer/bluetooth.js';
import {catPacket} from '../js/printer/cat.js';
const uid=id=>'0000'+id+'-0000-1000-8000-00805f9b34fb';
const elems=new Map();
globalThis.document={getElementById(id){if(!elems.has(id))elems.set(id,{style:{},textContent:'',className:''});return elems.get(id);}};
function mock({hang=false}={}){
  const frames=[];let notify;
  const rx={uuid:uid('ae02'),properties:{notify:true},addEventListener(n,f){notify=f;},removeEventListener(){notify=null;},async startNotifications(){}};
  const signal=v=>{const b=catPacket(0xAE,Uint8Array.of(v));b[3]=1;notify?.({target:{value:new DataView(b.buffer)}});};
  const tx={uuid:uid('ae01'),properties:{writeWithoutResponse:true},async writeValueWithoutResponse(b){frames.push([...b]);if(hang)return new Promise(()=>{});if(b[2]===0xA2&&frames.filter(f=>f[2]===0xA2).length===1){signal(16);setTimeout(()=>signal(0),100);}}};
  const svc={uuid:uid('ae30'),async getCharacteristics(){return [rx,tx];}};
  const gatt={connected:false,async connect(){this.connected=true;return this;},async getPrimaryServices(){return [svc];},disconnect(){this.connected=false;}};
  const device={name:'X6h-FEDF',gatt,addEventListener(){}};
  Object.defineProperty(globalThis,'navigator',{configurable:true,value:{bluetooth:{async requestDevice(){return device;}}}});
  runtime.state=defaultState();runtime.state.printer.feedBefore=0;runtime.state.printer.delayMs=15;runtime.btWriteChar=null;runtime.btDevice=null;runtime.btBusy=false;runtime.btAbort=false;
  return {frames,gatt};
}
const canvas={width:384,height:1,getContext(){return {getImageData(){const data=new Uint8Array(384*4).fill(255);data[0]=data[1]=data[2]=0;return {data};}};}};
test('X6h setup, AE02 flow control, whole frame, white row and LSB bitmap',async()=>{
 const {frames}=mock();assert(await btConnect());assert(await printCanvas(canvas,1));
 assert.deepEqual(frames.map(b=>b[2]),[0xBD,0xAF,0xBE,0xA2,0xA2,0xA1]);
 assert.equal(frames[3].length,56);assert(frames[3].slice(6,54).every(x=>x===0));assert.equal(frames[4][6],1);assert.match(elems.get('btLog').textContent,/buffer klar/);
});
test('stopping a pending GATT write clears busy state and disconnects',async()=>{
 const {gatt}=mock({hang:true});assert(await btConnect());const p=printCanvas(canvas,1);setTimeout(()=>runtime.btAbort=true,100);assert.equal(await p,false);assert.equal(runtime.btBusy,false);assert.equal(gatt.connected,false);assert.match(elems.get('quickStatus').textContent,/stoppet/);
});
test('a stalled write times out with command context',async()=>{
 const {gatt}=mock({hang:true});assert(await btConnect());assert.equal(await printCanvas(canvas,1),false);assert.equal(runtime.btBusy,false);assert.equal(gatt.connected,false);assert.match(elems.get('quickStatus').textContent,/0xBD.*tidsavbrudd/);
});
