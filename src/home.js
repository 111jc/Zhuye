import {sku} from './catalog.js'
export const uid=()=>Math.random().toString(36).slice(2,11)
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const snap=(x,n=.1)=>Math.round(Math.round(x/n)*n*1000)/1000
export const len=w=>Math.hypot(w.b-w.x,w.c-w.z)
export const area=r=>(r.b-r.x)*(r.c-r.z)
export const inside=(r,x,z)=>r.x<=x&&r.z<=z&&r.b>=x&&r.c>=z
export function point(w,t){
 const l=len(w),dx=(w.b-w.x)/l,dz=(w.c-w.z)/l
 return {x:w.x+t*dx,z:w.z+t*dz,a:-Math.atan2(dz,dx)*180/Math.PI}
}
export function project(w,x,z){
 const t=clamp(((x-w.x)*(w.b-w.x)+(z-w.z)*(w.c-w.z))/len(w),0,len(w)),p=point(w,t)
 return {...p,t,dist:Math.hypot(x-p.x,z-p.z),w}
}
export function nearest(s,x,z){return s.walls.filter(o=>o.f===s.f).map(o=>project(o,x,z)).sort((a,b)=>a.dist-b.dist)[0]}
export function attach(s,item,x,z,max=1.25){
 let p=nearest(s,x,z)
 if(!p||p.dist>max)return false
 let l=len(p.w),half=sku[item.id].w/2
 if(l<half*2+.04)return false
 const t=clamp(snap(p.t,.05),half+.02,l-half-.02)
 if(s.items.some(o=>o!==item&&o.key!==item.key&&o.wall===p.w.key&&Math.abs(o.t-t)<(sku[o.id].w/2+half+.02)))return false
 Object.assign(item,point(p.w,t),{wall:p.w.key,t})
 return true
}
export function addWall(s,x,z,b,c,mat='white',rkey){
 let segments=[[x,z,b,c]]
 if(x===b||z===c){
  const hor=z===c,fix=hor?z:x
  let spans=[hor?[Math.min(x,b),Math.max(x,b)]:[Math.min(z,c),Math.max(z,c)]]
  for(const w of s.walls){
   if(w.f!==s.f||!(hor?w.z===fix&&w.c===fix:w.x===fix&&w.b===fix))continue
   const lo=Math.min(...(hor?[w.x,w.b]:[w.z,w.c])),hi=lo+len(w)
   spans=spans.flatMap(([a,b])=>[[a,Math.min(b,lo)],[Math.max(a,hi),b]].filter(([a,b])=>b-a>.01))
  }
  segments=spans.map(([a,b])=>hor?[a,fix,b,fix]:[fix,a,fix,b])
 }
 for(const [x,z,b,c] of segments)s.walls.push({key:uid(),f:s.f,x,z,b,c,mat,rkey})
}
export function addRoom(s,x,z,b,c,floor='cement',mat='white',name='房间',walls=true){
 let r={key:uid(),f:s.f,x,z,b,c,floor,name}
 s.rooms.push(r)
 if(walls){
  addWall(s,x,z,b,z,mat,r.key);addWall(s,x,c,b,c,mat,r.key)
  addWall(s,x,z,x,c,mat,r.key);addWall(s,b,z,b,c,mat,r.key)
 }
 return r
}
export function item(s,id,x,z,a=0,y,color){
 const p=sku[id];if(!p){console.warn('未找到模型',id);return}
 const o={id,key:uid(),f:s.f,x,z,a,y:y??p.base??0,color}
 if(p.opening&&!attach(s,o,x,z))return
 s.items.push(o);return o
}
export function quick(s,r,kind='oak'){
 r.floor=kind;r.ceil='gypsum';r.built=true;delete r.tiles;delete r.nails;delete r.tileSize;delete r.nailType
 r.layers=['mortar','underlay','primer']
 let {x,z,b,c,f}=r
 for(const w of s.walls)if(w.f===f&&(w.rkey===r.key||inside(r,(w.x+w.b)/2,(w.z+w.c)/2))){w.mat=kind==='walnut'?'sand':'white';delete w.patches}
 for(const [id,n] of [['wire',.18],['water',.28],['hot',.38]]){
  if(!s.lines.some(l=>l.rkey===r.key&&l.id===id))s.lines.push({id,f,key:uid(),rkey:r.key,points:[[x+n,c-n],[x+n,z+n],[b-n,z+n],[b-n,c-n]]})
 }
 if(!s.items.some(o=>o.f===f&&inside(r,o.x,o.z)&&sku[o.id]?.light))item(s,'pendant',(x+b)/2,(z+c)/2)
}
function furnish(s){
 const put=(...a)=>item(s,...a)
 put('window',-5.5,-1.45);put('fullWindow',-5.5,1.68)
 put('slider',-3.45,3.5);put('door',.2,3.5);put('window',3.52,-3.5);put('window',5.5,-1.36)
 put('window',5.5,2.14);put('door',1.55,-.12);put('door',1.55,2.24)
 put('sofa',-3.43,-2.85);put('art',-3.45,-3.375);put('floorlamp',-5.03,-2.85)
 put('rug',-3.4,-1.32);put('coffee',-3.46,-1.21,0,.021)
 put('armchair',-1.68,-1.34,-64);put('pot',-4.96,.02)
 put('kitchen',-.54,-3.1);put('sink',.81,-3.1);put('wallunit',-.54,-3.22)
 put('espresso',-1.16,-3.1);put('kettle',-.78,-3.06);put('shelf',.81,-3.27,0,1.75)
 put('books',-3.7,-1.16,8,.415);put('bouquet',-3.17,-1.25,0,.415)
 put('fridge',1.06,-2.27,-90)
 put('dining',-.29,.68,90);put('vase',-.29,.66)
 for(let k of [-1,1])for(let t of [-1,1])put('chair',-.29+.7*k,.68+.47*t,-90*k)
 put('pendant',-.3,.68);put('sideboard',-3.46,1.28,180);put('tv',-3.46,1.3,180)
 put('bed',3.49,-2.23);put('rug',3.49,-1.63,0,0,'#c3b5a0')
 put('nightstand',2.25,-3.1);put('nightstand',4.78,-3.1)
 put('deskLamp',2.25,-3.1);put('deskLamp',4.78,-3.1)
 put('dresser',4.7,.27,180);put('stoolBench',3.36,.18,180);put('curtain',5.28,-1.36,-90)
 put('basin',2.36,1.03);put('mirror',2.36,.81);put('washer',3.14,1.09)
 put('shower',4.91,1.24);put('toilet',3.96,1.14);put('tub',4.33,2.97,180)
 put('pot',2.19,2.98);put('runner',2.99,1.9)
}
function yard(s){
 const put=(...a)=>item(s,...a)
 put('tree',-7.24,-2.77).scale=.85;put('maple',7.08,-2.95);put('pond',6.92,1.44,90)
 for(let i=0;i<3;i++)put('path',.18,3.94+i*.68,i*4)
 for(let x of [-7,-5,-3,-1,1,3,5,7])put('fence',x,-5)
 for(let x of [-7,-5,2,4,6])put('fence',x,5.09)
 for(let z of [-3.85,-1.85,.15,2.15]){put('fence',-8.14,z,90);put('fence',8.14,z,90)}
 for(let [x,z] of [[-7.4,-3.8],[-6.18,-3.94],[-7.23,-.01],[-7.69,.95],[-6.93,2.7],[-6.08,3.61],[-5.32,4.29],[1.82,4.43],[5.65,4.31],[6.74,3.84],[7.65,3.4],[6.23,-.69],[7.46,-1.23],[7.52,-4.34],[5.9,-4.34]])put('shrub',x,z)
 for(let [x,z] of [[-7.29,.44],[-7.13,3.41],[-5.89,4.38],[1.15,4.62],[2.67,4.42],[4.97,4.4],[7.43,4.07],[6.65,-.88],[-6.75,-3.54]])put('flowers',x,z)
 put('gardenLight',.89,4.1);put('gardenLight',-.59,4.1);put('bench',-6.12,1.52,-90)
 addRoom(s,-4.98,3.55,-.8,5.22,'deck',null,'露台',false).out=true
 put('pot',-4.53,4.12);put('bench',-2.8,3.89)
}
export function makeHome(template='demo'){
 const s={v:1,name:({demo:'栖木小院',flat:'云栖平层',villa:'林间别墅',empty:'我的新家',house:'独栋庭院'})[template],coins:300000,usd:false,bills:[],f:0,levels:1,lot:[17,11],terrain:'grass',rooms:[],walls:[],items:[],lines:[],day:'day',mode:'fast',height:3}
 if(template==='empty'){s.lot=[24,18];return s}
 if(template==='flat'){s.lot=[14,10];s.terrain='stone';addRoom(s,-6,-4,1,4);addRoom(s,1,-4,6,1);addRoom(s,1,1,6,4);item(s,'door',1,0);item(s,'door',1,2.5);item(s,'window',-3,-4);item(s,'slider',-1,4);return s}
 addRoom(s,-5.5,-3.5,1.55,3.5,'oak','white','客餐厅')
 addRoom(s,1.55,-3.5,5.5,.65,'oak','white','卧室')
 addRoom(s,1.55,.65,5.5,3.5,'terrazzo','white','卫浴')
 s.walls[0].mat='sage';s.walls.find(w=>w.x===1.55&&w.z===-3.5&&w.c===w.z).mat='sand'
 if(template==='house'){s.lot=[24,18];yard(s);item(s,'pavilion',-8.5,6.6);item(s,'pine',9,-6.7);return s}
 furnish(s);yard(s)
 for(const r of s.rooms)if(!r.out)r.ceil='gypsum'
 if(template==='villa'){
  s.lot=[23,16];item(s,'pavilion',-8.8,5.65)
  item(s,'stairs',-6.21,-.7)
  s.levels=2;s.f=1
  addRoom(s,-5.5,-3.5,.45,3.5,'walnut','sand','书房')
  addRoom(s,.45,-3.5,5.5,3.5,'oak','sage','主卧')
  item(s,'door',.45,0);item(s,'door',-5.5,-2.76);item(s,'fullWindow',-2.5,-3.5);item(s,'window',3,-3.5)
  item(s,'bed',3,-1.68);item(s,'wardrobe',3,3.06,180);item(s,'nightstand',1.65,-2.5);item(s,'deskLamp',1.65,-2.5)
  item(s,'labdesk0',-2.64,-2.72);item(s,'labmonitor0',-2.65,-2.91);item(s,'labkeyboard0',-2.65,-2.54);item(s,'labchair0',-2.65,-1.76,180);item(s,'bookcase',-5.21,-.65,90);item(s,'pot',-4.56,2.27)
 }
 return s
}
