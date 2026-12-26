import * as T from 'three'
import {walker} from './walk.js'
import {horizon} from './horizon.js'
import {photograph,reflection} from './photography.js'
import {roof} from './roofs.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {sku,model,surface} from './catalog.js'
import {clamp,len,point,inside,project} from './home.js'
const V=T.Vector3,rad=Math.PI/180
const materials=new Map()
function mat(c){
 if(c?.isMaterial)return c
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.71}))
 return materials.get(c)
}
const plain=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1})
function mesh(g,geom,m,x,y,z){
 const o=new T.Mesh(geom,mat(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o
}
function metric(geo,w,h,d,du=0,dv=0){
 const uv=geo.attributes.uv,n=geo.attributes.normal
 for(let i=0;i<uv.count;i++)uv.setXY(i,du+uv.getX(i)*(Math.abs(n.getX(i))>.55?d:w),dv+uv.getY(i)*(Math.abs(n.getY(i))>.55?d:h))
 return geo
}
function box(g,m,x,y,z,w,h,d,a=0,du=0,dv=0){
 const o=mesh(g,metric(new T.BoxGeometry(w,h,d),w,h,d,du,dv),m,x,y,z)
 o.rotation.y=a;return o
}
function flat(g,m,x,y,z,w,d,a=0,du=0,dv=0){
 const geo=new T.PlaneGeometry(w,d).rotateX(-Math.PI/2)
 const o=mesh(g,metric(geo,w,0,d,du,dv),m,x,y,z)
 o.castShadow=false;o.rotation.y=a;return o
}
function group(g,x=0,y=0,z=0,a=0){const p=new T.Group();g.add(p);p.position.set(x,y,z);p.rotation.y=a;return p}
// One draw per finish, even for thousands of individually laid mosaic tiles.
function tileField(g,r,cx,cz){
 const byFinish=new Map()
 for(const t of Object.values(r.tiles)){
  if(!byFinish.has(t.id))byFinish.set(t.id,[])
  byFinish.get(t.id).push(t)
 }
 const joint=r.layers?.includes('grout')?.0015:.005
 for(const [id,tiles] of byFinish){
  const n=tiles.length,pos=new Float32Array(n*12),uv=new Float32Array(n*8),indices=[]
  tiles.forEach((t,j)=>{
   const a=t.x-cx,b=t.z-cz,w=Math.max(.001,t.w-joint)*.5,d=Math.max(.001,t.d-joint)*.5,i=4*j
   pos.set([a-w,0,b-d,a+w,0,b-d,a-w,0,b+d,a+w,0,b+d],j*12)
   uv.set([t.u,t.v+t.d,t.u+t.w,t.v+t.d,t.u,t.v,t.u+t.w,t.v],j*8)
   indices.push(i,i+2,i+1,i+2,i+3,i+1)
  })
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  geo.setIndex(indices);geo.computeVertexNormals()
  mesh(g,geo,surface(id),0,.006,0).castShadow=false
 }
}
function blob(square=false){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d')
 if(square){ctx.shadowBlur=13;ctx.shadowColor='#000';ctx.shadowOffsetX=160;ctx.fillRect(-147,13,102,102)}
 else{
 const grad=ctx.createRadialGradient(64,64,0,64,64,64)
 for(const [f,op] of [[0,1],[.45,.76],[.7,.39],[1,0]])grad.addColorStop(f,'rgba(0,0,0,'+op+')')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 }
 const map=new T.CanvasTexture(c);return map
}
function lights(scene,env){
 scene.environment=env;scene.environmentIntensity=.27
 const sun=new T.DirectionalLight(0xffeed5,2.6)
 sun.position.set(8,14,6);sun.castShadow=true
 const sky=new T.HemisphereLight(0xe4f3ff,0xf9dfc0,1.26)
 scene.add(sky,sun,sun.target)
 Object.assign(sun.shadow.camera,{near:.1,far:58,left:-11,right:11,top:11,bottom:-11})
 sun.shadow.normalBias=.006;sun.shadow.bias=-.00010;sun.shadow.radius=3
 return {sun,sky}
}
export function viewport(el,api){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true})
 const canvas=renderer.domElement;el.append(canvas)
 const labels=document.createElement('div')
 labels.className='labels';el.append(labels)
 const labelData=[]
 function positionLabels(){
  for(const [a,at,w,d] of labelData){
   const p=at.clone().project(camera)
   const roomWidth=w*W/(ortho.right-ortho.left),roomDepth=d*H/(ortho.top-ortho.bottom)
   a.hidden=roomWidth<85||roomDepth<50
   a.style.left=((1+p.x)*W/2)+'px';a.style.top=((1-p.y)*H/2)+'px'
  }
 }
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
 const pm=new T.PMREMGenerator(renderer),envRoom=new RoomEnvironment(),env=pm.fromScene(envRoom,.035).texture
 pm.dispose();envRoom.dispose()
 const scene=new T.Scene(),{sun,sky}=lights(scene,env)
 sun.shadow.mapSize.set(2048,2048)
 const mirror=reflection(),photo=photograph(renderer)
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 scene.add(mirror);mirror.visible=false
 const ortho=new T.OrthographicCamera(-1,1,1,-1,.05,350),eye=new T.PerspectiveCamera(68,1,.025,150)
 const ray=new T.Raycaster(),ndc=new T.Vector2(),plane=new T.Plane(new V(0,1,0),0)
 let center=new V(),span=15,yaw=.52,pitch=.77,zoom=1,W=1,H=1,camera=ortho,dirty=true,view='3d',cut='auto',quality=1
 let world,preview,marker,planTexture,planSrc,bearing=0,tilt=0,lastCut='',hints,frame=0
 let hits=[],groups=new Map(),cache=new Map(),shadows=new Map(),temp=[],picks=[],cutters=[],keys=new Set()
 const soft=blob(),rect=blob(true),walk=walker(eye,keys,api)
 const views=new Map()
 let outside,doors=[],reassignLights=()=>{}
 function shade(g,x,y,z,w,d,a=0,alpha=.32,sq=false){
  const key=alpha+'-'+sq
  if(!shadows.has(key))shadows.set(key,new T.MeshBasicMaterial({map:sq?rect:soft,transparent:true,opacity:alpha,depthWrite:false,toneMapped:false}))
  const o=mesh(g,new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),shadows.get(key),x,y,z);o.rotation.y=a;o.castShadow=false;o.raycast=()=>{};o.receiveShadow=false;return o
 }
 function asset(id,color){
  const key=id+'|'+(color||'')
  if(!cache.has(key)){
   const base=model(id,color)
   base.traverse(o=>{
    if(!o.isMesh)return
    o.castShadow=!o.material?.transparent||o.material.opacity>.65
    o.receiveShadow=true;o.userData.shared=true
   })
   cache.set(key,base)
  }
  return cache.get(key)
 }
 function remove(g){
  if(!g)return
  g.removeFromParent();g.traverse(o=>{if(!o.userData.shared)o.geometry?.dispose();if(o.isInstancedMesh)o.dispose()})
 }
 const transient=m=>{temp.push(m);return m}
 function tag(o,type,data){
  o.userData.target={type,data};hits.push(o);groups.set(data.key,o);return o
 }
 function rebuild(){
  const {s,tool,edit,plan,wire,ceil}=api()
  remove(world);remove(marker);remove(hints);for(const m of temp)m.dispose()
  temp=[];world=group(scene);hits=[];picks=[];groups.clear();cutters=[]
  const [w,d]=s.lot,y=s.f*3,top=view==='2d',walking=view==='walk'
  const ground=group(world)
  shade(ground,.05,-.39,.21,w*1.28,d*1.3,0,.26,true)
  shade(ground,-.23,-.395,-.12,w*1.36,d*1.38,0,.13,true)
  mesh(ground,new RoundedBoxGeometry(w-.05,.34,d-.05,2,.09),'#bb9976',0,-.215,0)
  mesh(ground,metric(new RoundedBoxGeometry(w,.14,d,2,.05),w,.14,d),surface(s.terrain),0,-.079,0)
  if(outside)outside.removeFromParent()
  doors=[]
  if(walking){
   const key=s.day+s.lot.join('/')
   if(!views.has(key))views.set(key,horizon(s.day,s.lot))
   outside=views.get(key);scene.add(outside)
   scene.background=new T.Color(s.day==='night'?'#172947':s.day==='sunset'?'#ffd6ae':'#b1d7ec')
   scene.fog=new T.FogExp2(scene.background,.011)
  }else{scene.background=null;scene.fog=null}
  if((top||['room','wall','measure','yard'].includes(tool))&&!walking){
   const grid=new T.GridHelper(Math.max(w,d,44),Math.max(w,d,44)*2,0x15654f,0x49675e)
   grid.position.y=y+.027;grid.material.transparent=true;grid.material.opacity=.23;grid.material.depthWrite=false;grid.renderOrder=2;temp.push(grid.material);world.add(grid)
  }
  if(plan?.url&&plan.show&&plan.f===s.f&&!walking){
   if(planSrc!==plan.url){planTexture?.dispose();planSrc=plan.url;planTexture=new T.TextureLoader().load(planSrc,()=>invalidate());planTexture.colorSpace=T.SRGBColorSpace}
   const m=transient(new T.MeshBasicMaterial({map:planTexture,transparent:true,opacity:plan.alpha,depthWrite:false,toneMapped:false}))
   const image=mesh(world,new T.PlaneGeometry(plan.w,plan.w/plan.ratio).rotateX(-Math.PI/2),m,plan.x,y+.032,plan.z);image.rotation.y=plan.a*rad;image.castShadow=false;image.renderOrder=3
  }
  const exterior=!!s.roof&&api().exterior&&view==='3d'
  const visible=f=>walking||exterior||f<=s.f&&(!top||f===s.f)
  if((exterior||walking)&&s.roof)world.add(roof(s))
  const rooms=s.rooms.filter(r=>visible(r.f))
  labels.replaceChildren();labelData.length=0
  for(const r of rooms){
   let ww=r.b-r.x,dd=r.c-r.z,yy=r.f*3,x=(r.x+r.b)/2,z=(r.z+r.c)/2
   const g=tag(group(world,x,yy,z),'room',r)
   if(top&&!plan?.show&&tool==='select'&&!r.out){
    const a=document.createElement('div'),b=document.createElement('b'),t=document.createElement('small')
    b.textContent=r.name;t.textContent=Number(ww.toFixed(2))+' × '+Number(dd.toFixed(2))+' m'
    a.append(b,t);labels.append(a);labelData.push([a,new V(x,yy,z),ww,dd])
   }
   const slab=box(g,surface(r.floor),0,-.067,0,ww,.14,dd)
   slab.castShadow=r.f!==0
   if(r.tiles)tileField(g,r,x,z)
   if((walking||r.f<s.f||ceil)&&!r.out&&r.ceil){
    box(g,surface(r.ceil),0,2.925,0,ww,.1,dd)
   }
   if(r.f===s.f&&tool==='nail'){
    let m=transient(plain('#eed4a2',.41))
    flat(g,m,0,2.88,0,ww,dd)
    for(const [i,j,key] of nailPoints(r)){
     const yes=r.nails?.includes(key)
     const dot=mesh(g,new T.CylinderGeometry(.085,.085,.038,20),yes?'#358867':'#faad2e',i-x,2.9,j-z)
     dot.castShadow=false
    }
   }
  }
  const wallMap=new Map()
  for(const w of s.walls){
   if(!visible(w.f))continue
   const l=len(w),angle=point(w,0).a*rad,g=tag(group(world,w.x,w.f*3,w.z,angle),'wall',w)
   const full=group(g),low=group(g)
   const openings=s.items.filter(o=>o.wall===w.key).sort((a,b)=>a.t-b.t)
   const paint=surface(w.mat)
   function chunk(x0,x1,y0,y1){
    if(x1-x0<.001||y1-y0<.001)return
    const mid=(x1+x0)/2
    box(full,paint,mid,(y0+y1)/2,0,x1-x0,y1-y0,.16,0,x0,y0)
    if(!y0){
     box(full,'#ece2d4',mid,.055,0,x1-x0,.099,.192)
     box(low,paint,mid,.125,0,x1-x0,.25,.16,0,x0,y0)
     box(low,'#f6eee1',mid,.256,0,x1-x0,.018,.168)
     if(!top){shade(g,mid,.012,0,(x1-x0)*1.21,.47,0,.21,true);shade(g,mid,.011,0,(x1-x0)*1.18,.28,0,.32,true)}
    }
   }
   let start=0
   for(const o of openings){
    const p=sku[o.id],u=o.t-p.w/2,v=u+p.w
    chunk(start,u,0,2.98);chunk(u,v,0,o.y);chunk(u,v,o.y+p.h,2.98)
    if(p.opening==='door')box(low,'#bb9867',(u+v)/2,.02,0,p.w,.025,.16)
    start=v
   }
   chunk(start,l,0,2.98)
   box(full,'#f7efdf',l/2,2.991,0,l+.025,.025,.171)
   if(w.patches)for(const [idx,id] of Object.entries(w.patches)){
    const a=Number(idx)*.52,b=Math.min(a+.52,l)
    for(const seg of full.children.filter(o=>o.material===paint)){
     const dim=seg.geometry.parameters,u=Math.max(a,seg.position.x-dim.width/2),v=Math.min(b,seg.position.x+dim.width/2)
     if(v-u<.002)continue
     const h=dim.height,yy=seg.position.y
     for(const side of [-1,1]){const pp=box(full,surface(id),(u+v)/2,yy,.081*side,v-u,h,.002,0,u,yy-h/2);pp.castShadow=false}
    }
   }
   const wv={w,full,low,angle,openings:[],nearby:[]}
   cutters.push(wv);wallMap.set(w.key,wv)
  }
  const lamps=[]
  for(const o of s.items){
   if(!visible(o.f)||o.key===edit)continue
   const p=sku[o.id]
   if(!p)continue
   const g=tag(group(world,o.x,3*o.f+o.y,o.z,o.a*rad),'item',o)
   const inst=asset(o.id,o.color).clone()
   inst.scale.setScalar(o.scale||1);g.add(inst)
   if(o.wall){
    wallMap.get(o.wall)?.openings.push(g)
    if(walking&&p.opening==='door'&&o.id!=='passage')doors.push([g,o,inst])
   }
   else if(['curtain','art','wallunit','mirror','hood','ac'].includes(o.id)){
    for(const v of cutters)if(v.w.f===o.f&&project(v.w,o.x,o.z).dist<.41)v.nearby.push(g)
   }
   if(!top&&!o.wall&&o.y<=.1&&!['rug','runner','fence'].includes(o.id)){
    let a=o.scale||1
    shade(g,0,.015-o.y,0,p.w*1.44*a,.07+p.d*1.52*a,0,p.cat==='园艺'?.34:.39)
    if(p.w>1&&p.h>.35&&p.cat!=='园艺')shade(g,0,.016-o.y,0,p.w*1.12*a,p.d*1.16*a,0,.2,true)
   }
   if(p.light&&o.on!==false&&(!top||s.day==='night'))lamps.push({o,p})
  }
  const dark=s.day==='night',sunset=s.day==='sunset'
  scene.environmentIntensity=dark?.09:sunset?.21:walking?.38:.29
  sky.intensity=dark?.42:sunset?.83:walking?.91:.88
  sky.color.set(dark?'#a0baff':'#e7f5ff')
  sun.intensity=dark?.29:sunset?3.35:walking?3.73:2.8
  sun.color.set(dark?'#9dc0ff':sunset?'#ffb664':'#ffeed5')
  sun.target.position.set(0,y,0);sun.position.set(sunset?-14:-11,y+(sunset?7:walking?7:13),sunset?5:4)
  const bnd=Math.max(10,Math.max(w,d)*.66)
  Object.assign(sun.shadow.camera,{left:-bnd,right:bnd,top:bnd,bottom:-bnd})
  sun.shadow.camera.updateProjectionMatrix()
  const lightLimit=quality===0?3:quality===1?7:12
  const activeLamps=lamps.slice(0,lightLimit).map(()=>{
   const l=new T.PointLight(0xffffff,1,5,1.65);world.add(l);return l
  })
  let lastX=Infinity,lastZ=Infinity,lastY=Infinity
  reassignLights=()=>{
   const {x,y,z}=eye.position
   if(Math.abs(x-lastX)+Math.abs(z-lastZ)+Math.abs(y-lastY)<.68)return
   lastX=x;lastY=y;lastZ=z
   const score=({o})=>walking?Math.hypot(x-o.x,z-o.z,y-(o.f*3+1.5)):Math.abs(o.f-s.f)*10-(o.power?3:0)
   if(lamps.length>lightLimit)lamps.sort((a,b)=>score(a)-score(b))
   activeLamps.forEach((light,i)=>{
    const {o,p}=lamps[i]
    light.color.set(o.tint||'#ffcf8a')
    light.intensity=(o.power??1)*(dark?7:sunset?4:walking?2.4:1.15)
    light.position.set(o.x,3*o.f+o.y+p.light*(o.scale||1)-.12,o.z+.12)
   })
  }
  reassignLights()
  if(wire||tool==='route')for(const l of s.lines){
   if(!visible(l.f))continue
   const g=tag(group(world,0,3*l.f+.08,0),'line',l),co=sku[l.id].color
   const r=l.id==='drain'?.055:.026
   for(let i=0;i<l.points.length;i++){
    let [x,z,h=0]=l.points[i]
    mesh(g,new T.SphereGeometry(r*1.26,12,8),co,x,h,z)
    if(!i)continue
    const [u,v,h0=0]=l.points[i-1]
    const tube=mesh(g,new T.CylinderGeometry(r,r,Math.hypot(x-u,z-v,h-h0),10),co,(x+u)/2,(h+h0)/2,(z+v)/2)
    tube.quaternion.setFromUnitVectors(new V(0,1,0),new V(x-u,h-h0,z-v).normalize())
   }
  }
  lastCut='';updateCut();positionLabels()
  highlight(api().selection);invalidate(true)
 }
 function updateCut(){
  const {s,tool}=api()
  let id=[cut,view,Math.round(yaw*20),tool].join('|')
  if(lastCut===id)return
  lastCut=id
  let changed=false
  for(const {full,low,angle,w,openings,nearby} of cutters){
   let hide=false
   if(view==='2d')hide=true
   else if(view!=='walk'&&w.f===s.f&&!api().exterior&&tool!=='paint'&&tool!=='wallFinish'&&tool!=='nail'){
    const x=(w.x+w.b)/2,z=(w.z+w.c)/2
    let dot=Math.sin(angle)*Math.sin(yaw)+Math.cos(angle)*Math.cos(yaw)
    const front=s.rooms.some(r=>r.f===w.f&&!r.out&&inside(r,x+Math.sin(angle)*.2,z+Math.cos(angle)*.2))
    const back=s.rooms.some(r=>r.f===w.f&&!r.out&&inside(r,x-Math.sin(angle)*.2,z-Math.cos(angle)*.2))
    hide=cut==='low'||(cut==='auto'&&Math.abs(dot)>.07&&(dot>0?back:front))
   }
   if(full.visible===hide)changed=true
   full.visible=!hide;low.visible=hide
   for(const o of openings)o.visible=!hide||view==='2d'
   for(const o of nearby)o.visible=!hide
  }
  invalidate(changed)
 }
 function invalidate(shadow=false){dirty=true;if(shadow)renderer.shadowMap.needsUpdate=true}
 function highlight(key){
  if(marker?.material)marker.material.dispose();remove(marker);marker=null
  const g=groups.get(key)
  if(g){
   const box3=new T.Box3().setFromObject(g,true)
   if(g.userData.target.type==='item'&&!box3.isEmpty()){
    marker=new T.Box3Helper(box3.expandByScalar(.022),0x13836c);marker.material.depthTest=false;marker.material.transparent=true;marker.material.opacity=.87;marker.renderOrder=10;scene.add(marker)
   }
  }
  invalidate()
 }
 function orient(){
  if(view==='walk'){
   camera=eye
  }else{
   camera=ortho
   const a=view==='2d'?0:yaw,p=view==='2d'?Math.PI*.499999:pitch
   ortho.position.set(Math.cos(p)*Math.sin(a),Math.sin(p),Math.cos(p)*Math.cos(a)).multiplyScalar(85).add(center)
   ortho.lookAt(center)
   let v=span/zoom/2
   Object.assign(ortho,{left:-v*W/H,right:v*W/H,top:v,bottom:-v})
  }
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  api().compass?.(view==='walk'?bearing:view==='2d'?0:yaw,zoom)
  updateCut();positionLabels();invalidate()
 }
 function size(){
  W=Math.max(1,el.clientWidth);H=Math.max(1,el.clientHeight)
  renderer.setPixelRatio(Math.min(devicePixelRatio,quality===0?.85:quality===1?1.45:2))
  renderer.setSize(W,H,false);eye.aspect=W/H
  orient()
 }
 function fit(){
  const {s}=api()
  let [w,d]=s.lot
  yaw=.47;pitch=.765
  const a=view==='2d'?0:yaw
  const level=api().exterior?s.levels:s.f
  const dy=view==='2d'?d:Math.sin(pitch)*(Math.sin(a)*w+Math.cos(a)*d)+Math.cos(pitch)*(2.5+3*level)
  span=Math.max(dy*1.078,(Math.cos(a)*w+Math.sin(a)*d)/Math.max(.32,(W-165)/H)*1.075)
  center.set(0,level*1.5+.88,0);zoom=1;orient()
 }
 function setView(v,keep=false){
  if(v!=='walk'&&document.pointerLockElement===canvas)document.exitPointerLock()
  keys.clear()
  view=v
  const s=api().s
  if(v==='walk'){
   walk.enter()
  }
  if(!keep)fit();else{center.y=s.f*3+.88;orient()}
  rebuild()
 }
 function aim(x,z){center.set(x,api().s.f*3+.9,z);zoom=Math.max(zoom,span/7);orient()}
 function rotate(dx,dy){
  if(view==='walk'){walk.drag(dx,dy);bearing=walk.angle}
  else if(view==='3d'){yaw-=dx*.007;pitch=clamp(pitch+dy*.006,.16,1.54)}
  else return pan(dx,dy)
  orient()
 }
 function pan(dx,dy){
  const a=view==='2d'?0:yaw,k=span/(H*zoom)
  const ys=dy/Math.sin(view==='2d'?Math.PI/2:pitch)
  center.x+=k*(-dx*Math.cos(a)-ys*Math.sin(a));center.z+=k*(dx*Math.sin(a)-ys*Math.cos(a));orient()
 }
 function scale(f,x,z){
  let p=x!==undefined?floor(x,z):null
  zoom=clamp(zoom*f,.22,22);orient()
  if(p){let q=floor(x,z);center.add(p.sub(q));orient()}
 }
 function rayAt(x,y){
  const rect=canvas.getBoundingClientRect()
  ndc.set((x-rect.left)/W*2-1,1-(y-rect.top)/H*2)
  ray.setFromCamera(ndc,camera)
 }
 function floor(x,y,h=0){
  rayAt(x,y);plane.constant=-(api().s.f*3+h)
  return ray.ray.intersectPlane(plane,new V())||center.clone()
 }
 function pick(x,y,types){
  rayAt(x,y)
  const hits2=ray.intersectObjects(hits.filter(o=>!types||types.includes(o.userData.target.type)),true)
  for(const h of hits2){
   let obj=h.object,t,vis=true
   while(obj){if(!obj.visible){vis=false;break}if(obj.userData.target)t=obj.userData.target;obj=obj.parent}
   if(vis&&t&&t.data.f===api().s.f)return {...t,at:h.point}
  }
  return null
 }
 function ghost(o){
  if(!o){remove(preview);preview=null;invalidate();return}
  if(preview?.name!==o.id){
   remove(preview);preview=group(scene);preview.name=o.id
   preview.add(asset(o.id,o.color).clone())
  }
  preview.scale.setScalar(o.scale||1)
  preview.position.set(o.x,api().s.f*3+o.y+.01,o.z);preview.rotation.y=o.a*rad;invalidate()
 }
 const hintMat=plain('#17a783',.34),hintLine=plain('#047e61')
 function hintsAt(d){
  remove(hints);hints=null
  if(d){
   hints=group(scene,0,api().s.f*3+.061,0)
   const {x,z,b,c,room}=d
   if(room){
    box(hints,hintMat,(x+b)/2,0,(z+c)/2,Math.abs(b-x)+.01,.018,Math.abs(c-z)+.01).castShadow=false
   }else{
    const line=box(hints,hintLine,(x+b)/2,0,(z+c)/2,Math.hypot(b-x,c-z)+.03,.055,.086,-Math.atan2(c-z,b-x));line.castShadow=false
   }
   for(let [u,v] of [[x,z],[b,c]])mesh(hints,new T.SphereGeometry(.092,12,6),hintLine,u,0,v).castShadow=false
  }
  invalidate()
 }
 function setQuality(q){
  quality=q;renderer.shadowMap.enabled=q!==0
  const n=[512,2048,4096][q];sun.shadow.mapSize.set(n,n)
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
  size();rebuild()
 }
 function render(){
  if(!dirty)return
  const {s}=api(),walkView=view==='walk'
  const r=walkView&&quality===2&&hdr&&s.rooms.find(a=>a.f===s.f&&!a.out&&inside(a,eye.position.x,eye.position.z))
  mirror.visible=!!r
  if(r){
   mirror.position.set((r.x+r.b)/2,r.f*3+.008,(r.z+r.c)/2)
   mirror.scale.set(r.b-r.x,r.c-r.z,1)
   mirror.material.uniforms.polish.value=['marble','charcoal','porcelain'].includes(r.floor)?.21:['cement','carpet'].includes(r.floor)?.018:.077
  }
  if(walkView&&quality>0&&hdr)photo(scene,camera)
  else renderer.render(scene,camera)
  dirty=false;frame++
 }
 let last=performance.now()
 function animate(t){
  let dt=Math.min((t-last)*.001,.08);last=t
  if(view==='walk'){
   if(walk.tick(dt)){reassignLights();invalidate()}
   for(const [g,o,inst] of doors){
    const goal=walk.nearDoors.has(o.key)?1:0
    const old=g.userData.open??0
    if(goal===old)continue
    let n=old+(goal-old)*Math.min(1,dt*12)
    if(Math.abs(n-goal)<.003)n=goal
    g.userData.open=n
    const w=sku[o.id].w
    if(['slider','shoji','french'].includes(o.id)){
     inst.scale.x=1-n*.88;inst.position.x=-w*.44*n
    }else{
     inst.rotation.y=-n*1.55
     inst.position.set((Math.cos(inst.rotation.y)-1)*w*.5,0,-Math.sin(inst.rotation.y)*w*.5)
    }
    invalidate(true)
   }
  }
  render();requestAnimationFrame(animate)
 }
 new ResizeObserver(size).observe(el)
 size();fit();rebuild();requestAnimationFrame(animate)
 return {canvas,renderer,scene,asset,env,keys,rebuild,highlight,fit,setView,setQuality,rotate,pan,scale,floor,pick,ghost,hintsAt,aim,render,size,walk,invalidate,
 north(){yaw=0;orient()},get view(){return view},get quality(){return quality},get cut(){return cut},set cut(c){cut=c;lastCut='';updateCut()},
 get frame(){return frame},get camera(){return camera}}
}
export function nailPoints(r){
 const arr=[],nw=Math.max(2,Math.ceil((r.b-r.x)/1.8)),nd=Math.max(2,Math.ceil((r.c-r.z)/1.8))
 for(let i=0;i<nw;i++)for(let j=0;j<nd;j++)arr.push([r.x+.23+i*(r.b-r.x-.46)/(nw-1),r.z+.23+j*(r.c-r.z-.46)/(nd-1),i+'-'+j])
 return arr
}
