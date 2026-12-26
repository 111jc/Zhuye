import {makeHome,addRoom,item,area,addWall,len} from './home.js'
import {sku} from './catalog.js'
import {flats} from './flats.js'
import {villas} from './villas.js'
import {america} from './america.js'

// The wings share a north–south living space. Each span is in metres, from north to south.
const layouts=[
 ['晴窗小舍','一居 · 小院','南侧入户，床边朝南，卫浴留高窗。开放餐厨借北侧长窗采光。',4.7,7.2,[3.6,0,'卫浴',2.7,'主卧',4.5],null,'ash','sage'],
 ['拾光南庐','两居 · 双面采光','东西两翼各有一间向南卧室。中间的餐厨、起居区与南廊相接。',5.5,7.9,[3.9,0,'卫浴',3.2,'主卧',4.7],[3.6,.6,'书房',3.3,'次卧',4],'oak','white'],
 ['杏林人家','三居 · 东西分区','西侧布置两代人的卧室，东侧安排家务、卫浴和客卧。前院有独立石池。',5.9,9.5,[4.2,0,'长辈房',4.5,'主卧',5],[3.6,0,'家务',2.4,'卫浴',2.7,'次卧',4.4],'elm','sand'],
 ['竹影回廊','两居 · 凹形前庭','两翼向南伸出，围合出一方露台。南北开口连通客餐厅及花园。',6.8,7.6,[3.85,0,'卫浴',2.6,'书房',3.25,'主卧',4.5],[4.1,0,'茶室',3.9,'客卫',2.6,'次卧',4.1],'bamboo','plaster'],
 ['溪口人家','两居 · 折角院落','西翼错开餐厅向后院延伸。东侧留出采光面，设置观景客厅。',5.2,8.8,[4.1,-2.8,'书房',3.8,'卫浴',3.05,'主卧',4.75],[3.65,4.3,'次卧',4.5],'walnut','sand'],
 ['白露小院','三居 · 双卫','客卧与主卧分处两翼，北侧两间卫浴均有独立高窗。南廊方便日常休憩。',6.1,10.2,[4.25,0,'卫浴',2.45,'书房',3.25,'主卧',4.5],[3.75,-.7,'客卫',2.55,'次卧',4.05,'长辈房',4.3],'spc','blue'],
 ['浅草花房','一居 · 画室','朝北画室用整面窗取光。东侧主卧朝南，小茶室可改造为临时客房。',5.1,7.6,[3.8,0,'画室',4.1,'茶室',3.5],[4.1,0,'卫浴',3.1,'主卧',4.5],'parquet','white'],
 ['烟雨听松','三居 · 围合后院','两侧房间向北延伸，餐桌可以看见后院植物。卧室分散布置，起居区居中。',6.5,8.1,[3.85,-2.2,'次卧',4.1,'卫浴',2.2,'主卧',4],[4.1,-1.8,'书房',3.35,'家务',2.55,'客卧',4],'cherry','sage'],
 ['松风长屋','四居 · 多代同堂','四间卧室分布在房子的四角。两个卫生间居中，外侧各有采光窗。',6.9,11.6,[4.35,-.4,'长辈房',4.5,'卫浴',3,'主卧',4.9],[4,-.4,'客卧',4.25,'客卫',3.6,'次卧',4.55],'oak','panel'],
 ['落日西庭','两居 · 不对称独栋','东侧划出独立书房和主卧，西南角为带窗茶室，前院留出休息平台。',6,9.1,[3.7,0,'客卧',4,'卫浴',2.6,'茶室',3.7],[4.35,0,'书房',3.4,'家务',2.3,'主卧',4.6],'bamboo','sand']
]
function bungalow(i){
 const s=makeHome('empty'),[name,style,note,w,d,L,R,floor,wall]=layouts[i]
 s.name=name;s.style=style;s.note=note;s.insulation=['外墙岩棉 · 通风屋面 · 双层中空窗','外墙保温板 · 屋面玻璃棉 · Low-E 玻璃','加气砌块 · 保温砂浆 · 断桥铝双玻'][i%3]
 const full=w+L[0]+(R?.[0]||0),x=-full/2+L[0],b=x+w,z=-d/2,c=d/2
 s.lot=[Math.ceil(full+7),Math.ceil(d+10)]
 const put=(...args)=>item(s,...args)
 const room=(x,z,b,c,n,f,m)=>{const r=addRoom(s,x,z,b,c,f,m,n);r.ceil='gypsum';return r}
 room(x,z,b,c,'客餐厨',floor,'white')
 put('entry',b-.86,c);put('window',x+1.38,c);put('bay',x+1.45,z)
 put('sink',x+1.33,z+.405);put('stove',x+2.23,z+.405);put('hood',x+2.23,z+.32)
 put('fridge',x+3.3,z+.48);put('pot',x+.46,z+.48)
 const mid=x+w*.47
 put('dining',mid,z+2.03);put('pendant',mid,z+2.03)
 for(let a of [-1,1])for(let j of [-1,1])put('chair',mid+a*.47,z+2.03+j*.72,j===1?180:0)
 put('sofa',x+.72,c-2.01,90);put('rug',x+1.98,c-2,90);put('coffee',x+2.03,c-2,90,.021)
 put('sideboard',b-.4,c-1.47,-90);put('tv',b-.4,c-1.47,-90);put('floorlamp',x+.49,c-3.68)
 if(!R)put('window',b,z+2.55)
 for(const [side,wing] of [[-1,L],[1,R]]){
  if(!wing)continue
  const [width,offset,...zones]=wing,left=side>0?b:x-width,right=left+width,mid=(left+right)/2,outer=side>0?right:left
  let rear=z+offset
  for(let k=0;k<zones.length;k+=2){
   const n=zones[k],depth=zones[k+1],front=rear+depth,m=(rear+front)/2,wet=['卫浴','客卫','家务'].includes(n)
   room(left,rear,right,front,n,wet?'terrazzo':floor,wet?'white':wall)
   put('door',side>0?b:x,Math.max(Math.max(rear,z)+.58,Math.min(Math.min(c,front)-.59,front-.8)))
   put(wet?'bathWindow':'window',outer,m)
   if(!wet&&k===zones.length-2)put('window',mid,front)
   if(!wet&&!k)put(n==='画室'?'fullWindow':'window',mid,rear)
   if(wet){
    put('basin',left+.72,rear+.39);put('mirror',left+.72,rear+.13)
    put(n==='家务'?'dryer':'toilet',left+1.73,rear+.47)
    put(n==='家务'?'washer':'shower',right-.67,rear+.59)
    put('runner',mid,m+.22)
   }else if(n==='茶室'){
    put('roundtable',mid,m);put('vase',mid,m)
    put('chair',mid-.88,m,90);put('chair',mid+.88,m,-90);put('pot',mid+1,rear+.5)
   }else if(['画室','书房'].includes(n)){
    put('labdesk0',mid,rear+.62);put('labmonitor0',mid,rear+.45)
    put('labchair0',mid,rear+1.39,180);put('bookcase',mid,front-.29,180)
   }else{
    put(n==='次卧'?'single':'bed',mid,rear+1.25);put('nightstand',mid-1.26,rear+.43)
    put('deskLamp',mid-1.26,rear+.43);put('dresser',mid,front-.36,180)
   }
   put('ceilingLight',mid,m)
   rear=front
  }
 }
 addRoom(s,x,c+.02,b,c+1.75,'deck',null,'前廊',false).out=true
 put('bench',x+1.45,c+.49);put('pot',x+.45,c+.49)
 for(let j=c+2.1;j<s.lot[1]/2-.2;j+=.65)put('path',b-.86,j)
 put(i%2?'maple':'tree',-full/2-1.75,z)
 put(i%3?'pine':'sakura',full/2+1.65,z+2.76)
 for(const side of [-1,1])for(let j=0;j<4;j++)put(j%2?'flowers':'shrub',side*(full/2+1.15),c+.9-j*.94)
 if([2,4,7].includes(i))put('pond',-full/2+2.4,c+2.9)
 if([3,8,9].includes(i))put('patio',x+2,c+3.35)
 return s
}
export const types=['庭院平房','现代平层','多层别墅','美式住宅']
export const plans=g=>Array.from({length:10},(_,i)=>[bungalow,flats,villas,america][g](i))
export function planSVG(s,f=0){
 const rooms=s.rooms.filter(r=>r.f===f),walls=s.walls.filter(r=>r.f===f)
 const x0=Math.min(...rooms.map(r=>r.x))-.65,z0=Math.min(...rooms.map(r=>r.z))-.65
 const w=Math.max(...rooms.map(r=>r.b))-x0+.65,d=Math.max(...rooms.map(r=>r.c))-z0+.65
 let shapes=''
 for(const r of rooms){
  const a=r.b-r.x,b=r.c-r.z
  const color=r.out?'#d2c2a9':/卫|浴|洗|厨/.test(r.name)?'#d1e2e3':/卧|房|寝|室/.test(r.name)?'#eacfb2':'#f6e9d2'
  shapes+=`<rect x="${r.x}" y="${r.z}" width="${a}" height="${b}" fill="${color}"/>`
 }
 for(const l of walls)shapes+=`<path d="M${l.x},${l.z} L${l.b},${l.c}" stroke="#455953" stroke-width=".15"/>`
 for(const o of s.items){
  if(o.f!==f)continue
  const p=sku[o.id]
  if(!p?.opening)continue
  shapes+=`<g transform="translate(${o.x},${o.z}) rotate(${-o.a})"><rect x="${-p.w/2}" y="-.093" width="${p.w}" height=".186" fill="${p.opening==='door'?'#f5f6ef':'#5faaaa'}"/></g>`
 }
 for(const r of rooms){
  const name=r.name.replace(/[<>&]/g,'').slice(0,6),fs=Math.min(.57,(r.b-r.x)*.89/name.length,(r.c-r.z)*.66)
  shapes+=`<text x="${(r.x+r.b)/2}" y="${(r.z+r.c)/2+fs*.34}" font-size="${fs}" text-anchor="middle" fill="#394942">${name}</text>`
 }
 return `<svg class="diagram" viewBox="${x0} ${z0} ${w} ${d}">${shapes}</svg>`
}
