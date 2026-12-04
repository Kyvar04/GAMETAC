import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const port=18787;
test('WebSocket server creates a room, joins a second player and broadcasts authoritative state',async(t)=>{
 const child=spawn(process.execPath,['server/index.js'],{cwd:new URL('..',import.meta.url),env:{...process.env,PORT:String(port),HOST:'127.0.0.1'},stdio:'ignore'});
 t.after(()=>child.kill('SIGTERM'));
 let ready=false;for(let i=0;i<40;i++){try{const r=await fetch(`http://127.0.0.1:${port}/health`);if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,100));}
 assert.ok(ready,'server should start and expose health endpoint');
 const a=new WebSocket(`ws://127.0.0.1:${port}`),b=new WebSocket(`ws://127.0.0.1:${port}`);
 t.after(()=>{a.close();b.close();});
 await Promise.all([once(a,'open'),once(b,'open')]);
 const ma=[],mb=[];a.addEventListener('message',e=>ma.push(JSON.parse(e.data)));b.addEventListener('message',e=>mb.push(JSON.parse(e.data)));
 a.send(JSON.stringify({type:'create',room:'TEST01',name:'Host'}));
 await waitFor(()=>ma.some(m=>m.type==='joined'));
 b.send(JSON.stringify({type:'join',room:'TEST01',name:'Guest'}));
 await waitFor(()=>mb.some(m=>m.type==='joined'));
 await waitFor(()=>ma.some(m=>m.type==='state'&&m.world.players.length===2));
 assert.equal(mb.find(m=>m.type==='joined').players.length,2);
 assert.ok(ma.some(m=>m.type==='state'));
});
async function waitFor(fn){for(let i=0;i<50;i++){if(fn())return;await new Promise(r=>setTimeout(r,40));}throw new Error('Timed out waiting for server message');}
