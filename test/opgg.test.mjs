import test from 'node:test';
import assert from 'node:assert/strict';
import {moveCatalogue} from '../scripts/lib/parsers.mjs';

const move={id:165,key:'struggle',name:'Forcejeo',type:'normal',category:'physical',power:50,accuracy:null,pp:1,description:'Último recurso.',isAvailable:true,priority:0,target:'random-opponent',moveTraits:['contact']};
const row=[165,'struggle','Forcejeo','normal','physical',50,null,1,'Último recurso.',true,0,'random-opponent',null,[],['contact']];
function page(props){
  const stream='20:'+JSON.stringify({pokemonList:[],...props})+'\n';
  return `<script>self.__next_f.push(${JSON.stringify([1,stream])})</script>`;
}

test('OP.GG decodes compact move rows and preserves previous snapshots',()=>{
  assert.deepEqual(moveCatalogue(page({moveRows:[row]})).moves,[move]);
  assert.deepEqual(moveCatalogue(page({moves:[move]})).moves,[move]);
});

test('OP.GG rejects ambiguous or malformed move data',()=>{
  assert.throws(()=>moveCatalogue(page({moves:[move],moveRows:[row]})),/Unexpected OP.GG/);
  assert.throws(()=>moveCatalogue(page({moveRows:[row.slice(1)]})),/Invalid OP.GG/);
  assert.throws(()=>moveCatalogue(page({moveRows:[row.with(11,null)]})),/Invalid OP.GG/);
});
