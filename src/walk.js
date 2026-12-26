/**
 * Meter-based first-person movement. Camera movement is separate from the
 * body so the tiny head motion never accumulates in collision coordinates.
 */
import {sku} from './catalog.js'

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const approach=(x,to,rate,dt)=>x+(to-x)*(1-Math.exp(-rate*dt))
const rad=Math.PI/180,radius=.196,slab=3
const passable=new Set(['rug','runner','path','terrace','turf','floorDrain','reed','flowers','shelf','books','duplex','switch','hooks','towelbar','paper','mirror','canvas','art','blinds','curtain','clock','shelfbath','knob','faucet','wallLamp','vase','bouquet','pergola','robot','stoolBench'])
const trees=new Set(['tree','maple','sakura','pine','birch'])
function rectangle(x,z,hx,hz,a,y=0,top=3){
  const ca=Math.cos(a),sa=Math.sin(a)
  const ex=Math.abs(ca)*hx+Math.abs(sa)*hz,ez=Math.abs(sa)*hx+Math.abs(ca)*hz
  return {x,z,hx,hz,ca,sa,ex,ez,y,top}
}
function localX(b,x,z){return (x-b.x)*b.ca-(z-b.z)*b.sa}
function localZ(b,x,z){return (x-b.x)*b.sa+(z-b.z)*b.ca}

// Circle against yaw-oriented boxes. Push out along the local surface normal
// so the player slides along a diagonal wall or around the jamb of an opening.
function separate(p,b,r){
  if(Math.abs(b.x-p.x)>=b.ex+r||Math.abs(b.z-p.z)>=b.ez+r)return false
  const x=localX(b,p.x,p.z),z=localZ(b,p.x,p.z)
  let dx=x-clamp(x,-b.hx,b.hx),dz=z-clamp(z,-b.hz,b.hz)
  const d2=dx*dx+dz*dz
  if(d2>=r*r)return false
  if(d2<1e-12){
    const gapX=b.hx-Math.abs(x),gapZ=b.hz-Math.abs(z)
    if(gapX<gapZ){dx=(x<0?-1:1)*(gapX+r);dz=0}
    else{dz=(z<0?-1:1)*(gapZ+r);dx=0}
  }else{
    const k=r/Math.sqrt(d2)-1
    dx*=k;dz*=k
  }
  p.x+=dx*b.ca+dz*b.sa;p.z+=dz*b.ca-dx*b.sa
  return true
}

function indexScene(s){
  const levels=Array.from({length:Math.max(1,s.levels||1,s.f+1)},()=>({rooms:[],walls:[],doors:[],stairs:[]}))
  const openings=new Map()
  for(const r of s.rooms)levels[r.f]?.rooms.push(r)
  for(const o of s.items){
    const f=levels[o.f],p=sku[o.id]
    if(!p||!f)continue
    const a=(o.a||0)*rad,k=o.scale||1
    if(o.wall&&p.opening==='door'){
      const t=o.t,half=p.w/2
      if(!openings.has(o.wall))openings.set(o.wall,[])
      openings.get(o.wall).push([t-half,t+half])
      if(o.id!=='passage')f.doors.push({...rectangle(o.x,o.z,half,.08,a),key:o.key})
      continue
    }
    if(p.opening||passable.has(o.id)||p.h*k<.195||o.y>=2.09)continue
    if(o.id==='stairs'||o.id==='spiral'){
      const stair={...rectangle(o.x,o.z,p.w*k/2,p.d*k/2,a),floor:o.f,spiral:o.id==='spiral',k}
      f.stairs.push(stair);levels[o.f+1]?.stairs.push(stair)
      continue
    }
    if(o.id==='pavilion'){
      for(const x of [-1.35,1.35])for(const z of [-1.35,1.35]){
        f.walls.push(rectangle(o.x+(x*Math.cos(a)+z*Math.sin(a))*k,o.z+(z*Math.cos(a)-x*Math.sin(a))*k,.14*k,.14*k,a))
      }
      continue
    }
    let w=p.w*.5,d=p.d*.5
    if(trees.has(o.id))w=d=.17
    if(o.id==='pot'||o.id==='yucca'||o.id==='floorlamp')w=d=.164
    if(o.id==='shrub'){w*=.62;d*=.62}
    // Give the player a little latitude around chairs and soft furnishings.
    if(['chair','barstool','armchair','rocker','throwpouf'].includes(o.id)){w*=.8;d*=.8}
    f.walls.push(rectangle(o.x,o.z,w*k,d*k,a,o.y||0,(o.y||0)+p.h*k))
  }
  for(const w of s.walls){
    const f=levels[w.f]
    if(!f)continue
    const dx=w.b-w.x,dz=w.c-w.z,len=Math.hypot(dx,dz),a=-Math.atan2(dz,dx)
    if(len<.002)continue
    let last=0
    function span(end){
      if(end-last<=.001)return
      const t=(last+end)*.5/len
      f.walls.push(rectangle(w.x+t*dx,w.z+t*dz,(end-last)*.5,.08,a))
    }
    for(const [x,b] of (openings.get(w.key)||[]).sort((a,b)=>a[0]-b[0])){
      span(x+.055);last=Math.max(last,b-.055)
    }
    span(len)
  }
  return levels
}

export function walker(eye,keys,api){
  let source,levels,signature,requestedFloor=0,level=0,flying=false,bob=true,head=1.62
  let yaw=0,pitch=-.134,px=0,pz=0,ground=0,height=head
  let vx=0,vz=0,vy=0,phase=0,pace=0,rest=20,stair=null,needsRender=true
  const near=new Set(),probe={x:0,z:0}
  eye.rotation.order='YXZ'
  const held=(a,b)=>keys.has(a)||!!b&&keys.has(b)?1:0
  const spatialKey=s=>s.walls.length*1000000+s.items.length*10+s.levels
  const hasFloor=(f,x,z)=>f===0||!!levels[f]?.rooms.some(r=>x>=r.x&&x<=r.b&&z>=r.z&&z<=r.c)
  function refresh(s=api().s){
    source=s;signature=spatialKey(s);levels=indexScene(s);requestedFloor=s.f
  }
  function onDoors(){
    let changed=false
    for(let i=0;i<levels.length;i++)for(const o of levels[i].doors){
      const was=near.has(o.key)
      const normal=Math.abs(localZ(o,px,pz)),lateral=Math.abs(localX(o,px,pz))
      const is=Math.abs(eye.position.y-i*slab-1.15)<1.362&&normal<(was?1.45:1.12)&&lateral<o.hx+(was?.47:.32)
      if(was!==is){if(is)near.add(o.key);else near.delete(o.key);changed=true}
    }
    return changed
  }
  function pose(){
    const move=bob&&!flying?pace:0
    const sway=Math.sin(phase)*.013*move
    const breath=bob&&!flying&&rest<4?.0027*Math.sin(rest*2.75)*Math.min(1,4-rest)*(1-move):0
    const bounce=Math.sin(phase*2-.57)*.0145*move
    eye.position.set(px+sway*Math.cos(yaw),ground+height+bounce+breath,pz-sway*Math.sin(yaw))
    eye.rotation.set(pitch+.0018*move*Math.cos(phase*2),yaw,-.003*move*Math.sin(phase),'YXZ')
    eye.updateMatrixWorld()
    onDoors()
  }
  function clearAt(x,z,r=.226){
    if(!hasFloor(level,x,z))return false
    probe.x=x;probe.z=z
    for(const b of levels[level].walls)if(b.y<head+.105&&separate(probe,b,r))return false
    for(const b of levels[level].stairs)if(Math.abs(localX(b,x,z))<b.hx&&Math.abs(localZ(b,x,z))<b.hz)return false
    return true
  }
  // Prefer a point with a view across the main room. Search close to the
  // specified landing first; do not spawn inside the sofa or a kitchen island.
  function landing(s,x,z,room){
    const w=s.lot[0]/2-.215,d=s.lot[1]/2-.215
    function attempt(a,b){
      a=clamp(a,-w,w);b=clamp(b,-d,d)
      if(room&&(a<room.x+.3||a>room.b-.3||b<room.z+.3||b>room.c-.3))return false
      if(!clearAt(a,b))return false
      px=a;pz=b;return true
    }
    if(attempt(x,z))return
    for(let j=1;j<=34;j++){
      const dist=.17*j,n=Math.min(44,6+j*3)
      for(let t=0;t<n;t++){
        const a=t*Math.PI*2/n
        if(attempt(x+Math.sin(a)*dist,z-Math.cos(a)*dist))return
      }
    }
    if(room)return landing(s,x,z,null)
    // A request above an empty floor should end at its nearest occupied room.
    for(const r of levels[level].rooms){
      if(attempt((r.x+r.b)*.5,(r.z+r.c)*.5))return
    }
    px=clamp(x,-w,w);pz=clamp(z,-d,d)
  }
  function stationary(){
    vx=vz=vy=pace=phase=0;stair=null;rest=0;near.clear()
    needsRender=true
  }
  function enter(){
    const s=api().s
    refresh(s);stationary();flying=false;level=s.f;ground=level*slab;height=head
    const rooms=levels[level].rooms.filter(r=>!r.out)
    const r=rooms.find(r=>/客厅|起居|会客|客餐|客厨|家庭厅|客饭/.test(r.name))||rooms.sort((a,b)=>(b.b-b.x)*(b.c-b.z)-(a.b-a.x)*(a.c-a.z))[0]
    if(r){
      const rangeX=r.b-r.x,rangeZ=r.c-r.z
      const focus=s.items.find(o=>o.f===level&&['coffee','sofa','loveseat','bed'].includes(o.id)&&o.x>r.x&&o.x<r.b&&o.z>r.z&&o.z<r.c)
      const tx=focus?.x??(r.x+r.b)/2,tz=focus?.z??(r.z+r.c)/2
      landing(s,r.b-Math.min(1.23,rangeX*.24),r.c-Math.min(.863,rangeZ*.25),r)
      yaw=Math.atan2(px-tx,pz-tz)
      pitch=-clamp(.78/Math.max(Math.hypot(px-tx,pz-tz),1),.105,.26)
    }else{
      landing(s,0,Math.min(3,s.lot[1]*.31));yaw=0;pitch=-.128
    }
    pose()
  }
  function goto(x,z){
    if(!Number.isFinite(x)||!Number.isFinite(z))return
    const s=api().s
    refresh(s);stationary();level=s.f
    if(flying){px=x;pz=z}
    else{landing(s,x,z);ground=level*slab;height=head}
    pose()
  }
  function drag(dx,dy){
    if(!Number.isFinite(dx)||!Number.isFinite(dy))return
    yaw-=dx*.00355;pitch=clamp(pitch-dy*.00355,-1.476,1.476)
    if(Math.abs(yaw)>Math.PI*2)yaw%=Math.PI*2
    if(levels)pose()
    needsRender=true
  }
  function toggle(){
    if(!levels)enter()
    flying=!flying
    if(!flying)goto(px,pz)
    else{stationary();height=eye.position.y-ground;pose()}
    return flying
  }
  function restore(cam){
    enter()
    flying=true
    px=cam.x;pz=cam.z;height=cam.y-ground
    yaw=cam.yaw;pitch=cam.pitch
    pose()
  }
  function setHeight(m){
    if(!Number.isFinite(+m))return
    head=clamp(+m,.65,2.25)
    if(!flying){height=head;if(levels)pose();needsRender=true}
  }
  function setBob(on){bob=!!on;if(levels)pose();needsRender=true}
  function notifyFloor(f){
    const fn=api().walkFloor
    if(!fn||requestedFloor===f)return
    requestedFloor=f;fn(f)
  }
  // A straight run ascends along local -Z. While on the run the side rails
  // bound motion. Crossing the upper landing is allowed only onto a slab.
  function takeStair(x,z){
    const candidates=stair?[stair]:levels[level].stairs
    for(const b of candidates){
      if(!levels[b.floor+1])continue
      const right=localX(b,x,z),front=localZ(b,x,z)
      const low=b.floor,high=low+1
      let t=(b.hz-front)/(2*b.hz)
      if(b.spiral){
        const distance=Math.hypot(right,front)
        t=(Math.atan2(right,front)/Math.PI*.5+1)%1
        if(!stair&&(distance>b.hx||distance<.25||Math.abs(t+low-level)>.145))continue
        if(stair){
          if(distance<.23||distance>b.hx+.06){
            if(distance>.8&&(t<.118||t>.882)){t=t<.118?-.01:1.01}
            else return true
          }else if(Math.abs(ground/slab-low-t)>.74)return true
        }
      }else{
        if(!stair&&(Math.abs(right)>b.hx-.101||t<0||t>1||Math.abs(t+low-level)>.14))continue
        if(stair&&Math.abs(right)>Math.max(.12,b.hx-radius*.62))return true
      }
      if(t<0||t>1){
        const target=t>1?high:low
        if(!hasFloor(target,x,z)||target>requestedFloor&&!api().walkFloor)return true
        level=target;ground=slab*target;stair=null
        notifyFloor(target)
        px=x;pz=z
        return true
      }
      if(t>.57)notifyFloor(high);else if(t<.43)notifyFloor(low)
      stair=b
      px=x;pz=z
      ground=(low+t)*slab
      return true
    }
    return false
  }
  function step(s,dx,dz){
    const w=s.lot[0]/2-radius,d=s.lot[1]/2-radius
    const x=clamp(px+dx,-w,w),z=clamp(pz+dz,-d,d)
    if(takeStair(x,z))return
    probe.x=x;probe.z=z
    const boxes=levels[level].walls
    for(let pass=0;pass<3;pass++){
      let hit=false
      for(const b of boxes)if(b.y<height+.119&&b.top>.162&&separate(probe,b,radius))hit=true
      if(!hit)break
    }
    if(hasFloor(level,probe.x,probe.z)){px=probe.x;pz=probe.z}
    else if(hasFloor(level,probe.x,pz))px=probe.x
    else if(hasFloor(level,px,probe.z))pz=probe.z
  }
  function tick(seconds){
    const s=api().s
    if(s!==source||s.f!==requestedFloor){enter();needsRender=true}
    else if(signature!==spatialKey(s)){refresh(s);stair=null;near.clear();needsRender=true}
    const dt=clamp(seconds||0,0,.09)
    const forward=held('KeyW','ArrowUp')-held('KeyS','ArrowDown')
    const right=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft')
    const rise=flying?held('KeyE')-held('KeyQ'):0
    const crouch=!flying&&held('KeyC')
    const targetHeight=crouch?Math.max(.61,head*.657):head
    const sprint=held('ShiftLeft','ShiftRight')
    const maxSpeed=flying?(sprint?7.2:3.0):crouch?.96:sprint?3.5:1.69
    const speed=maxSpeed/Math.max(1,Math.hypot(forward,right,rise))
    const damping=forward||right||rise?13:18
    vx=approach(vx,(-forward*Math.sin(yaw)+right*Math.cos(yaw))*speed,damping,dt)
    vz=approach(vz,(-forward*Math.cos(yaw)-right*Math.sin(yaw))*speed,damping,dt)
    vy=approach(vy,rise*speed,damping,dt)
    if(Math.abs(vx)<.001)vx=0
    if(Math.abs(vz)<.001)vz=0
    if(Math.abs(vy)<.001)vy=0
    const oldX=px,oldZ=pz,oldY=height,oldGround=ground,oldPace=pace
    if(flying){
      const w=s.lot[0]*.5+3,d=s.lot[1]*.5+3
      px=clamp(px+vx*dt,-w,w);pz=clamp(pz+vz*dt,-d,d)
      height=clamp(height+ground+vy*dt,.124,levels.length*3+6)-ground
    }else{
      height=approach(height,targetHeight,11.5,dt)
      if(Math.abs(height-targetHeight)<.0003)height=targetHeight
      if(vx||vz){
        const n=Math.max(1,Math.ceil(Math.hypot(vx,vz)*dt/.063))
        for(let j=0;j<n;j++)step(s,vx*dt/n,vz*dt/n)
      }
    }
    const distance=Math.hypot(px-oldX,pz-oldZ)
    phase=(phase+distance*(crouch?5.32:sprint?3.49:4.36))%(2*Math.PI)
    pace=approach(pace,Math.min(1,distance/Math.max(.0001,dt)/1.63),13,dt)
    if(pace<.001)pace=0
    rest=distance>.0001?0:rest+dt
    const changed=needsRender||distance>1e-7||oldY!==height||ground!==oldGround||bob&&!flying&&(rest<4.1||oldPace!==pace)
    needsRender=false
    if(changed)pose()
    return changed
  }
  return {enter,drag,tick,toggle,restore,get fly(){return flying},get angle(){return yaw},get nearDoors(){return near},setHeight,setBob,goto}
}

