import test from 'node:test';import assert from 'node:assert/strict';import {createWorld,stepWorld,addPlayer,removePlayer} from '../src/game.js';
test('world initializes a playable solo character',()=>{const w=createWorld('Test');assert.equal(w.players.length,1);assert.equal(w.players[0].name,'Test');assert.equal(w.players[0].hp,100);});
test('player movement stays inside arena bounds',()=>{const w=createWorld();for(let i=0;i<200;i++)stepWorld(w,{local:{mx:1,my:1}},.04);assert.ok(w.players[0].x<=936&&w.players[0].y<=576);});
test('room supports adding and removing players',()=>{const w=createWorld();addPlayer(w,'p2','Coop');assert.equal(w.players.length,2);removePlayer(w,'p2');assert.equal(w.players.length,1);});
test('world simulation advances time and waves',()=>{const w=createWorld();for(let i=0;i<40;i++)stepWorld(w,{},.04);assert.ok(w.time>1.5);assert.ok(w.wave>=1);});
test('simulation accepts hostile numeric input without leaving bounds',()=>{const w=createWorld();stepWorld(w,{local:{mx:99999,my:-99999,angle:NaN,shoot:true}},.04);assert.ok(Number.isFinite(w.players[0].x));assert.ok(w.players[0].x>=24&&w.players[0].x<=936);});
