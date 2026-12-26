import assert from 'node:assert/strict'
import * as T from 'three'
import {plans} from '../src/plans.js'
import {makeHome,len,area} from '../src/home.js'
import {sku,products,model} from '../src/catalog.js'
import {roof} from '../src/roofs.js'
import {walker} from '../src/walk.js'
assert.equal(products.length,new Set(products.map(p=>p.id)).size)
const names=new Set()
const weight={houses:0,rooms:0,windows:0,doors:0,placements:0,levels:0,products:products.length}
for(const p of products){
 assert.ok(p.price>0&&p.usd>0,p.id)
 if(!p.finish){
  const g=model(p.id)
  const q=new T.Box3().setFromObject(g,true).getSize(new T.Vector3())
  assert.ok(q.toArray().every(v=>Number.isFinite(v)&&v>0),p.name)
 }
}
for(const s of [makeHome(),...Array.from({length:4},(_,i)=>plans(i)).flat()]){
 assert(!names.has(s.name));names.add(s.name)
 assert(s.name&&s.rooms.length>0)
 weight.houses++;weight.rooms+=s.rooms.length;weight.placements+=s.items.length;weight.levels+=s.levels
 for(let i=0;i<s.rooms.length;i++){
  const r=s.rooms[i]
  assert(area(r)>0&&sku[r.floor]?.finish,s.name+r.name)
  for(const t of s.rooms.slice(i+1)){
   if(r.f!==t.f||r.out||t.out)continue
   assert(Math.min(r.b,t.b)-Math.max(r.x,t.x)<.005||Math.min(r.c,t.c)-Math.max(r.z,t.z)<.005,s.name+r.name+t.name)
  }
 }
 for(const o of s.items){
  const p=sku[o.id];assert(p&&!p.finish,o.id);assert([o.x,o.y,o.z,o.a].every(Number.isFinite))
  if(p.opening){
   const w=s.walls.find(w=>w.key===o.wall)
   assert(w&&w.f===o.f&&o.t>=p.w*.5-.001&&len(w)-o.t>=p.w*.5-.001,s.name+o.id)
   weight[p.opening==='window'?'windows':'doors']++
  }
 }
 for(const w of s.walls){
  assert(sku[w.mat]?.finish&&len(w)>.001,s.name)
  const op=s.items.filter(o=>o.wall===w.key).sort((a,b)=>a.t-b.t)
  for(let j=1;j<op.length;j++)assert(op[j].t-op[j-1].t>=(sku[op[j].id].w+sku[op[j-1].id].w)*.5-.001,s.name)
 }
 for(const type of ['flat','metal','terracotta']){
  s.roof=type;const r=roof(s)
  assert(r.children.length&&new T.Box3().setFromObject(r).max.y>2.98,s.name+' roof')
  r.children.forEach(g=>g.geometry.dispose())
 }
 for(let f=0;f<s.levels;f++){
  s.f=f
  const eye=new T.PerspectiveCamera(),keys=new Set()
  const player=walker(eye,keys,()=>({s,walkFloor(f){s.f=f}}))
  player.enter();player.tick(.02)
  const {x,y,z}=eye.position
  assert(Math.abs(y-3*f-1.62)<.05,s.name)
  assert(s.rooms.some(r=>r.f===f&&r.x<x&&r.b>x&&r.z<z&&r.c>z),s.name+' '+(f+1)+'F entrance')
  keys.add('KeyW')
  for(let j=0;j<60;j++)player.tick(1/60)
  keys.clear();player.toggle();keys.add('KeyE');player.tick(.08)
  assert(eye.position.toArray().every(Number.isFinite))
 }
}
console.log('Checked gallery plus default home',weight)
