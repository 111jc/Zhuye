import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Merge contacting rectangular spans into larger roof planes, leaving courtyards open.
function spans(rooms){
 const a=rooms.map(({x,z,b,c})=>({x,z,b,c}))
 let again=true
 const eq=(x,y)=>Math.abs(x-y)<.015
 while(again){
  again=false
  search:for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
   const p=a[i],q=a[j]
   if(eq(p.x,q.x)&&eq(p.b,q.b)&&(eq(p.c,q.z)||eq(q.c,p.z))||
    eq(p.z,q.z)&&eq(p.c,q.c)&&(eq(p.b,q.x)||eq(q.b,p.x))){
    a[i]={x:Math.min(p.x,q.x),z:Math.min(p.z,q.z),b:Math.max(p.b,q.b),c:Math.max(p.c,q.c)}
    a.splice(j,1);again=true;break search
   }
  }
 }
 return a
}
const coat=new T.MeshStandardMaterial({color:'#495657',metalness:.53,roughness:.49})
const clay=new T.MeshStandardMaterial({color:'#ad583b',roughness:.85})
const trim=new T.MeshStandardMaterial({color:'#e7dec9',roughness:.81})
const flat=new T.MeshStandardMaterial({color:'#9d9b93',roughness:.8})
export function roof(s){
 const group=new T.Group(),parts=new Map()
 function add(mat,g){
  if(!parts.has(mat))parts.set(mat,[])
  parts.get(mat).push(g.index?g.toNonIndexed():g)
 }
 const skin=s.roof==='terracotta'?clay:coat
 for(let f=0;f<s.levels;f++){
  const next=s.rooms.filter(r=>r.f===f+1),y=(f+1)*3
  const rooms=s.rooms.filter(r=>!r.out&&r.f===f)
  const blocks=spans(rooms)
  for(const r of blocks){
   const x=(r.x+r.b)/2,z=(r.z+r.c)/2,w=r.b-r.x+.24,d=r.c-r.z+.24
   if(next.some(t=>t.x<r.b-.03&&t.b>r.x+.03&&t.z<r.c-.03&&t.c>r.z+.03))continue
   const box=(mat,x,y,z,w,h,d,a=0)=>add(mat,new T.BoxGeometry(w,h,d).rotateX(a).translate(x,y,z))
   box(trim,x,y+.044,z,w,.12,d)
   if(s.roof==='flat'){
    box(flat,x,y+.127,z,w-.1,.073,d-.1)
    for(const sign of [-1,1]){
     box(trim,x,y+.21,z+sign*(d/2-.046),w,.2,.09)
     box(trim,x+sign*(w/2-.046),y+.21,z,.09,.2,d)
    }
    continue
   }
   const pitch=Math.min(.43,Math.atan2(3.9,d)),height=d/2*Math.tan(pitch)
   const gable=new T.Shape()
   gable.moveTo(-d/2,0);gable.lineTo(d/2,0);gable.lineTo(0,height);gable.closePath()
   add(trim,new T.ExtrudeGeometry(gable,{depth:w-.06,bevelEnabled:false}).rotateY(Math.PI/2).translate(x-w/2+.03,y+.096,z))
   for(const sign of [-1,1]){
    const size=d/2/Math.cos(pitch)+.27,Y=y+.124+height*.5,Z=z+sign*d/4
    box(skin,x,Y,Z,w+.33,.088,size,sign*pitch)
    const n=Math.ceil(w/(s.roof==='terracotta'?.195:.46))
    for(let i=0;i<=n;i++)box(skin,x+(i/n-.5)*w,Y+.053,Z,.034,.045,size,sign*pitch)
   }
   box(skin,x,y+.175+height,z,w+.37,.105,.15)
  }
 }
 for(const [m,list] of parts){
  const obj=new T.Mesh(mergeGeometries(list,false),m)
  obj.castShadow=obj.receiveShadow=true;group.add(obj)
  list.forEach(g=>g.dispose())
 }
 return group
}
