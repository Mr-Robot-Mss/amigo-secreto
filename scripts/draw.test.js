import test from 'node:test';import assert from 'node:assert/strict';import {draw,code,hash} from './draw.mjs';
test('10000 sorteos sin repetidos ni autoasignación',()=>{for(let j=0;j<10000;j++){let a=draw();assert.equal(new Set(a).size,9);assert.ok(a.every((v,i)=>v>=1&&v<=9&&v!==i+1));}});
test('códigos únicos y hash estable',()=>{const a=Array.from({length:1000},code);assert.equal(new Set(a).size,1000);assert.equal(hash(a[0]).length,64);assert.equal(hash(a[0]),hash(a[0]));});
