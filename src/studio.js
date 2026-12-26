// Furniture and peripherals are parametrically drawn studio designs. Index = finish × silhouette.
// Metric coordinates: origin on the contact surface, Y up, product front toward +Z.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const furnitureTypes = {
  desk:'升降桌', table:'固定桌', chair:'人体工学椅', gamingChair:'电竞椅',
  monitor:'显示器', keyboard:'机械键盘', mouse:'鼠标', headphones:'耳机',
  speaker:'桌面音箱', controller:'游戏手柄', camera:'相机', laptop:'笔记本电脑',
  macbook:'MacBook 风笔记本', lamp:'落地灯',
}
const dims = {
  desk:[2.2,.76,.86], table:[1.8,.75,.8], chair:[.68,1.24,.68], gamingChair:[.70,1.29,.70],
  monitor:[.724,.516,.238], keyboard:[.36,.038,.135], mouse:[.067,.042,.122],
  headphones:[.183,.278,.126], speaker:[.128,.214,.146], controller:[.158,.061,.112],
  camera:[.132,.097,.137], laptop:[.359,.233,.276], macbook:[.313,.205,.239], lamp:[.32,1.6,.32],
}
const styles = [
  ['雾白',0xeeefeb,0x99a3ac,0xb0e6ff,0xe3b985],['炭黑',0x282932,0x151622,0x69edff,0x71503e],
  ['海盐',0xcfdbe5,0x577288,0x4eacfd,0xeee2c8],['苔绿',0x405650,0x242d30,0xa8dba6,0xb39171],
  ['银砂',0xb2b6bd,0x4e525d,0xdbddff,0xc9a480],['烟紫',0xbfb4d9,0x645987,0xf98fce,0x8c7570],
  ['霜粉',0xf4d8d2,0xb78080,0xff889c,0xe9c8a6],['藏青',0x2a405f,0x23273b,0xffb963,0x63443a],
  ['奶咖',0xe4d6bd,0x907d69,0xffb15c,0xae7953],['曜石',0x17171c,0x323236,0xff602f,0x3a3430],
]
const bodies = {
  desk:'原木双柱 双梁宽台 偏心方柱 弧边紧凑 四柱重载 全幅理线 后置立柱 圆管双柱 双边灯带 长案双柱',
  table:'白钢框架 橡木四足 浅屉长桌 外撇实木 双侧山墙 斜撑工作台 交叉钢脚 箱柜书桌 细脚长案 框架工作台',
  chair:'双背网椅 腰枕网椅 宽肩网椅 低背网椅 自适应腰托 分体头枕 高背网椅 无枕网椅 织物座垫 蝶翼靠背',
  gamingChair:'弧翼桶椅 赛道高背 赛车腰枕 翼背软座 紧凑桶椅 宽背印线 双拼腰枕 运动桶椅 低背跑车 宽肩战椅',
  monitor:'明镜 视界 星轨 叠影 流光 天幕 银幕 凌云 视窗 长弧',
  keyboard:'浮岛 冰桥 青柠 枫糖 雪线 石墨 芯动 海岬 云雀 皓月',
  mouse:'轻羽 弧光 迅影 云翼 涟漪 疾风 晨星 飞梭 长弓 白鲸',
  headphones:'云听 空谷 环音 星野 脉冲 舞台 远方 频谱 声浪 留声',
  speaker:'双单元监听 小型全频 桌面同轴 书架监听 重低音 近场双分频 横式全频 录音棚 圆角双分频 胶囊音箱',
  controller:'双摇杆 偏轴扳机 对称扳机 复古十字 双轴精英 格斗竞技 竞速摇杆 旅行手柄 电弧手柄 无线手柄',
  camera:'全幅微单 旁轴相机 口袋定焦 复古半幅 专业单反 长焦微单 胶片机身 便携变焦 全幅单反 电影机',
  laptop:'创作本 轻薄本 游戏本 便携本 设计本 工作站 商务本 双风扇 超薄本 影音本',
  macbook:'Air Pro Air Pro Air Pro Air Pro Air Pro',
  lamp:'云褶 琉璃球 立线 双月 明盘 竹节 小夜塔 细柱 光环 三脚灯',
}
const inches = [32,27,34,24,31.5,38,27,28,25,49]
const keyboardRows = [87,84,68,104,61,87,96,68,84,104]
const qRound = x=>Math.round(x*1000)/1000
function recipe(k,i){
  const a=i%10, b=Math.floor(i/10)%10
  const nominal=dims[k]
  if(!nominal) throw new RangeError('未定义的家具品类 '+k)
  let [w,h,d]=nominal
  const sw=[1,.94,1.04,.91,1.08,1.02,.96,.88,1.03,1.09][a]
  const sh=[1,.97,1.02,.88,1.06,.95,1.04,.90,.93,1.03][a]
  const sd=[1,.98,1.06,.95,1.07,1.01,.92,.94,1.03,1.08][a]
  let spec=''
  if(k==='desk'||k==='table'){
    w=(k==='desk'?[2.2,2,1.8,1.4,2.4,1.6,1.8,1.5,2.1,2.3]:[1.8,1.4,1.6,1.2,2.1,1.8,1.5,1.9,2,2.4])[a]
    d=([d,.8,.75,.62,.94,.70,.76,.65,.8,.86][a])+(b%3)*.01
    spec=Math.round(w*100)+' × '+Math.round(d*100)+' cm · '+(k==='desk'?'62–125 cm':'75 cm 定高')
  }else if(k==='monitor'){
    const ratio=a===9?32/9:[2,5].includes(a)?21/9:16/9
    const display=Math.round(inches[a]*.0254/Math.sqrt(ratio*ratio+1)*1000)/1000
    w=a===0?.724:qRound(display*ratio+.015)
    h=a===0?.516:qRound(display+.119)
    d*=sd
    spec=inches[a]+' 英寸 · '+(ratio>3?'32∶9':ratio>2?'21∶9':'16∶9')+(a%3===2||a===9?' · 曲面':' · 直屏')
  }else if(k==='keyboard'){
    w=[.36,.332,.32,.447,.297,.369,.388,.327,.338,.455][a]
    d=[.135,.128,.109,.139,.102,.142,.128,.111,.134,.144][a]
    h*=1+b*.006
    spec=keyboardRows[a]+' 键 · '+(a%2?'旋钮版':'标准版')+' · '+Math.round(w*1000)+' mm'
  }else if(k==='macbook'||k==='laptop'){
    const mac=k==='macbook', diag=(mac?[13.6,14.2,15.3,16.2,13.3,14.2,15.3,16.2,13.6,14.2]:[16,14,17.3,13,16,18,14,15.6,13.5,17])[a]
    const f=diag/(mac?13.6:16)
    w*=f;h*=f;d*=f
    spec=diag+' 英寸 · '+(mac?'铝合金机身':(a%2?'便携机身':'散热格栅'))
  }else{
    w*=sw*(1+b*.002); h*=sh*(1+b*.001); d*=sd
    if(k==='camera'){
      d=[.137,.089,.074,.119,.171,.212,.101,.095,.154,.19][a]
      spec=['50 mm','35 mm','28 mm','56 mm','24–70 mm','70–200 mm','40 mm','24–50 mm','85 mm','50 mm'][a]+' · '+Math.round(w*1000)+' mm 机身'
    }
    if(k==='lamp')spec=Math.round(h*100)+' cm · 可调光'
  }
  if(!spec) spec=[w,h,d].map(v=>Math.round(v*1000)).join(' × ')+' mm'
  return {a,b,w:qRound(w),h:qRound(h),d:qRound(d),spec}
}
export function furnitureInfo(k,i=0){
  const {a,b,w,h,d,spec}=recipe(k,i)
  const n=(k==='macbook'?'MacBook 风 ':'')+bodies[k].split(' ')[a]
  return {name:n+' · '+styles[b][0]+' '+String(i+1).padStart(2,'0'),spec,width:w,height:h,depth:d}
}

const V = (x,y,z)=>new T.Vector3(x,y,z)
const PI=Math.PI, Q=PI/2, TAU=PI*2, sides=[-1,1], {sin,cos}=Math
const mat=(color,r=.5,m=.04,extra={})=>new T.MeshStandardMaterial({color,roughness:r,metalness:m,...extra})
const lit=(c,s=1)=>mat(c,.37,.08,{emissive:c,emissiveIntensity:s})
const canvas=(w,h,draw)=>{
  if(typeof document==='undefined') return null
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  return t
}
const tile=(t,x,y)=>{
  if(t){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y)}
  return t
}
// Each finish has reproducible individual marks. No network images, logos or shared mutable textures.
function random(seed){
  let n=(seed+23)>>>0
  return ()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)
}
function finish(wear,seed,wood=false){
  const rnd=random(seed)
  return canvas(wood?1024:256,wood?512:256,(g,w,h)=>{
    g.fillStyle=wood?'#f3e9db':'#fafafa';g.fillRect(0,0,w,h)
    if(wood){
      for(let i=0;i<3500;i++){
        const y=rnd()*h, x=(rnd()-.5)*w, l=rnd()*w*1.5
        const amp=1+3*sin(y*.08)
        g.lineWidth=.18+rnd()**5*3
        g.strokeStyle=rnd()>.5?'rgba(255,253,240,.46)':'rgba(111,64,29,'+(.025+rnd()*.16)+')'
        g.beginPath()
        for(let xx=x;xx<x+l;xx+=10){
          const yy=y+amp*sin(xx*.011+y*.029)+2*sin(xx*.025+y*.13)+
            6*sin(y*.107)*Math.exp(-((xx-430)**2+(y-130)**2)/4700)+rnd()*.48
          g.lineTo(xx,yy)
        }
        g.stroke()
      }
      for(let j=0;j<6;j++){
        g.fillStyle='rgba(106,62,19,'+(rnd()*.075)+')'
        g.fillRect(0,j*h/6,w,h/6)
      }
    }
    for(let i=0;i<14500;i++){
      g.fillStyle=rnd()<.5?'#ffffff55':'#35282112';g.fillRect(rnd()*w,rnd()*h,.7,.7)
    }
    for(let i=0;i<wear*150;i++){
      const x=rnd()*w,y=rnd()*h,l=rnd()**2*w*.14,r=rnd()*TAU
      for(let p=0;p<2;p++){
        g.lineWidth=.4+rnd()*.7
        g.strokeStyle='rgba('+(p?'255,255,255':'63,43,31')+','+(.1+wear*.47)+')'
        g.beginPath();g.moveTo(x,y+p);g.lineTo(x+l*cos(r),y+p+l*sin(r));g.stroke()
      }
    }
  })
}
function fabric(n,open){
  return tile(canvas(128,128,(g,w,h)=>{
    g.fillStyle=open?'rgba(64,66,71,.25)':'#c4c4c4';g.fillRect(0,0,w,h)
    for(let j=0;j<8;j++)for(let i=0;i<8;i++){
      const x=i*16,y=j*16
      g.fillStyle='#9f9f9f';g.fillRect(x,y,16,6);g.fillRect(x,y,7,16)
      g.fillStyle='#f1f1f1';g.fillRect(x+2,y,3,16)
      g.fillStyle='#d9d9d9';g.fillRect(x,y+2,16,3)
      if((i+j)%2)g.fillRect(x+2,y,3,8)
    }
  }),n,n)
}

// Batch the static surfaces by material while preserving independently moving assemblies and screens.
function batch(node){
  const buckets=new Map()
  for(const mesh of node.children.slice()){
    if(!mesh.isMesh||mesh.userData.screen)continue
    const m=mesh.material
    if(!buckets.has(m))buckets.set(m,[])
    buckets.get(m).push(mesh)
  }
  for(const [material,list] of buckets)if(list.length>1){
    const geom=mergeGeometries(list.map(mesh=>{
      mesh.updateMatrix()
      const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry
      return g.applyMatrix4(mesh.matrix)
    }))
    for(const x of list){node.remove(x);x.geometry.dispose()}
    const merged=new T.Mesh(geom,material)
    merged.castShadow=material.emissiveIntensity===0||!material.emissive?.getHex()
    merged.receiveShadow=true;node.add(merged)
  }
}
function kit(parent){
  const items=[]
  function put(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const mesh=new T.Mesh(g,m)
    mesh.castShadow=!m.emissive?.getHex();mesh.receiveShadow=true
    mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,rz)
    parent.add(mesh)
    return mesh
  }
  const box=(m,x,y,z,w,h,d,r=0,...a)=>put(r?new RoundedBoxGeometry(w,h,d,r>.005?2:1,r):new T.BoxGeometry(w,h,d),m,x,y,z,...a)
  const cyl=(m,x,y,z,r,h,axis='y',r2=r,n=32)=>put(new T.CylinderGeometry(r,r2,h,n),m,x,y,z,axis==='z'?Q:0,0,axis==='x'?-Q:0)
  function ball(m,x,y,z,w,h,d,...a){
    return put(new T.SphereGeometry(1,24,16).scale(w/2,h/2,d/2),m,x,y,z,...a)
  }
  function rod(m,p,q,r,r2=r,n=16){
    const a=V(...p),b=V(...q),v=b.clone().sub(a)
    const o=cyl(m,...a.lerp(b,.5).toArray(),r,v.length(),'y',r2,n)
    o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
    return o
  }
  function line(m,pts,r,loop=false,n=9){
    const path=new T.CatmullRomCurve3(pts.map(p=>V(...p)),loop)
    return put(new T.TubeGeometry(path,Math.max(12,pts.length*3),r,n,loop),m)
  }
  const ring=(m,x,y,z,r,t,axis='z',s=1)=>put(new T.TorusGeometry(r,t,9,44).scale(1,s,1),m,x,y,z,axis==='y'?Q:0,axis==='x'?Q:0)
  function group(x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const n=new T.Group();n.position.set(x,y,z);n.rotation.set(rx,ry,rz)
    parent.add(n);items.push(kit(n));return items[items.length-1]
  }
  // Flatten fixed subassemblies before batching. The lift stages and screens retain object identity.
  function bake(sub){
    sub.node.updateMatrix()
    for(const child of sub.node.children.slice()){
      child.applyMatrix4(sub.node.matrix)
      parent.add(child)
    }
    parent.remove(sub.node)
  }
  const done=()=>{for(const sub of items)sub.done();batch(parent)}
  return {put,box,cyl,ball,rod,line,ring,group,bake,done,node:parent}
}

function surface(n,m,fn){
  const verts=[],uv=[],tri=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const u=i/n,v=j/m
    verts.push(...fn(u,v));uv.push(u,v)
    if(i<n&&j<m){
      const p=j*(n+1)+i
      tri.push(p,p+1,p+n+1,p+n+1,p+1,p+n+2)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(tri);g.computeVertexNormals()
  return g
}
export function makeFurniture(k,i=0,options={}){
  const {a,b,w,h,d}=recipe(k,i), o=new T.Group()
  const scaled=new T.Group(), B=kit(scaled)
  o.add(scaled)
  const [,c,f,l,wood]=styles[b], wear=T.MathUtils.clamp(options.wear??0,0,1)
  const surfaceMap=wear>0?finish(wear,i):null
  const painted=(col,m=.09,r=.43)=>mat(col,r+wear*.21,m,{map:surfaceMap,bumpMap:surfaceMap,bumpScale:.00022})
  const p={
    a,b,k,i,w,h,d,o,options,wear,wood,
    body:painted(c),trim:painted(f),black:painted(0x14161b,.27,.35),rubber:painted(0x26272b,.01,.79),
    metal:painted(0xc4c8cc,.79,.27),accent:mat(options.color??l,.31,.35),led:lit(options.color??l,.82),
  }
  // Normalise the base form, then give each model its catalogued physical size.
  if(!['desk','table','monitor','keyboard','camera'].includes(k)){
    const [x,y,z]=dims[k]
    scaled.scale.set(w/x,h/y,d/z)
  }
  const fn={desk:tables,table:tables,chair:chairs,gamingChair:chairs,monitor:display,keyboard:keyboard,
    mouse:mouse,headphones:headphones,speaker:speaker,controller:controller,camera:camera,
    laptop:laptop,macbook:laptop,lamp:lamp}[k]
  fn(B,p);B.done()
  o.name=furnitureInfo(k,i).name
  return o
}

// Lift columns telescope together. The drive beam, rear basket and electric handset travel with the top.
// Silhouette references: JD 乐歌 E2 / 京东京造 Jump, https://www.jd.com/brand/98470277a3d46c9952a5.html
function tables(B,p){
  const {a,b,k,w,d,h,o,i,wear,body,trim,metal,black,rubber,led}=p
  const lift=k==='desk', thick=.037+(b%4)*.002
  const maple=finish(wear,i,true)
  const top=mat(p.wood,.41+.32*wear,.01,{map:maple,bumpMap:maple,bumpScale:.00065})
  const T0=B.group(0,h), foot=w/2-(a===4?.15:.135)-b*.005
  const slab=T0.box(top,0,-thick/2,0,w,thick,d,a===3?.018:.009)
  // Match the UV scale on cut edges to the face grain instead of stretching 86 cm of wood over 4 cm.
  const {position,normal,uv}=slab.geometry.attributes
  for(let j=0;j<uv.count;j++){
    const x=position.getX(j),y=position.getY(j),z=position.getZ(j)
    if(Math.abs(normal.getY(j))<.7){
      const along=Math.abs(normal.getX(j))>.7?z:x
      uv.setXY(j,along/w+.5,(y+thick*.5)/d+.15)
    }else uv.setXY(j,.5+x/w,.5-z/d)
  }
  T0.box(trim,0,-thick-.002,0,w-.032,.005,d-.029,.002)
  T0.box(body,0,-thick-.005,0,w-.061,.004,d-.053,.002)
  for(const x of sides){
    const xx=x*(w/2-.16)
    if(lift||a===5){
      T0.cyl(black,xx,.001,-d/2+.075,.034,.003)
      T0.ring(metal,xx,.002,-d/2+.075,.034,.0019,'y')
      T0.cyl(trim,xx,.002,-d/2+.075,.029,.001)
      T0.box(black,xx,.0028,-d/2+.061,.032,.001,.013,.0004)
    }
  }
  if(!lift){
    for(const side of sides){
      const x=side*foot
      if(a===4||a===7&&side===1){
        B.box(top,x-side*.103,(h-thick)/2,0,.361,h-thick,d-.105,.009)
        if(a===7)for(let j=0;j<3;j++){
          B.box(body,x-side*.103,.13+j*.22,d/2-.043,.345,.212,.018,.006)
          B.box(trim,x-side*.103,.18+j*.22,d/2-.025,.123,.016,.02,.004)
        }
      }else if(a===0||a===5||a===9){
        for(const sy of [.023,h-thick-.023])B.box(body,x,sy,0,.066,.046,d-.086,.007)
        for(const z of sides)B.box(body,x,(h-thick)/2,z*(d/2-.076),.066,h-thick-.072,.065,.007)
        if(a===5) B.rod(trim,[x,.025,d*.36],[x,h-.07,-d*.38],.018)
      }else{
        for(const z of sides){
          const z0=z*(d/2-.065)
          B.rod(a===6?body:top,[x+side*(a===3?.05:0),a===6?.016:.008,z0],[x,h-thick,z0*(a===6?-1:a===3?.75:.98)],a===8?.02:.038,.023,a===1?8:24)
          B.cyl(rubber,x+side*(a===3?.05:0),.006,z0,.023,.012)
        }
      }
    }
    T0.box(body,0,-.08,-d*.37,foot*2,.09,.035,.006)
    if(a===2){
      T0.box(top,0,-.097,0,w-.49,.11,d-.05,.009)
      for(const x of sides)T0.box(trim,x*.25,-.09,d/2-.018,.156,.018,.021,.004)
    }
    return
  }
  const z=a===6?-.15:a===2||a===0?-.07:0
  const stages=B.group()
  for(const x of [-foot,foot]){
    B.box(body,x,.03,0,.088,.045,d-.1,.011)
    B.box(trim,x,.018,0,.089,.005,d-.112,.002)
    for(const s of sides){
      const z0=s*(d/2-.104)
      B.cyl(rubber,x,.007,z0,.029,.014)
      B.box(trim,x,.034,s*(d/2-.048),.083,.029,.008,.003)
      B.cyl(metal,x,.053,z0,.008,.002)
      B.cyl(rubber,x,.054,z0,.0036,.001,'y',.0036,6)
    }
    T0.box(body,x,-thick-.024,0,.139,.048,d-.144,.006)
    for(const dz of a===4?[-.201,.201]:[0]){
      const zz=z+dz
      const column=(g,m,y,l,r)=>{
        if(a===7)g.cyl(m,x,y,zz,r*.51,l)
        else g.box(m,x,y,zz,r,l,r*.88,.005)
      }
      column(B,body,.269,.439,.1);column(B,trim,.49,.011,.102)
      column(B,metal,.481,.004,.102);column(B,trim,.057,.011,.105)
      column(stages,body,.269,.439,.089);column(stages,trim,.49,.011,.091)
      column(stages,metal,.481,.004,.091)
      column(T0,body,-.299,.43,.078)
      T0.box(body,x,-.092,zz,.122,.051,.135,.01)
      if(a!==7){
        for(const s of sides){
          B.cyl(trim,x+.029*s,.081,zz+.044,.005,.002,'z')
          B.cyl(metal,x+.029*s,.081,zz+.045,.003,.001,'z')
        }
        if(x>0){
          B.box(trim,x,.431,zz+.0441,.053,.012,.0009)
          for(let j=0;j<3;j++)B.box(body,x-.016+j*.008,.431,zz+.0448,.004,.007,.001,0,0,0,-.38)
          B.box(body,x+.011,.431,zz+.0448,.017,.0028,.001)
        }
      }
    }
    for(const s of sides)T0.cyl(trim,x,-thick-.049,s*(d/2-.13),.006,.004)
  }
  for(const offset of [-.073,.073])T0.box(body,0,-.077,z+offset,foot*2,.064,.039,.005)
  const slot=a===5?w-.2:w*.64
  T0.box(trim,0,-.125,-d/2+.095,slot,.012,.12,.004)
  for(const dz of [.04,.154])T0.box(body,0,-.094,-d/2+dz,slot,.062,.012,.004)
  T0.line(black,[[-foot,-.083,z],[-foot+.21,-.113,z],[-foot+.36,-.13,-d*.28],[0,-.11,-d*.38]],.005)
  const handset=T0.group(w*.352,-thick-.022,d/2-.016,-.23)
  handset.box(body,0,0,0,.173,.038,.059,.007)
  handset.box(black,0,0,.03,.166,.031,.003,.0014)
  const digital=canvas(512,84,()=>{})
  if(digital){
    const front=new T.MeshBasicMaterial({map:digital,toneMapped:false})
    handset.put(new T.PlaneGeometry(.158,.026),front,0,0,.032)
  }
  if(a===8)for(const s of sides)T0.box(led,s*(w/2-.012),-.042,0,.008,.006,d-.07,.002)
  let previous=-1
  o.userData.setHeight=height=>{
    height=T.MathUtils.clamp(height,.62,1.25)
    T0.node.position.y=height;stages.node.position.y=(height-.62)*.5+.03
    const value=Math.round(height*1000)
    if(digital&&value!==previous){
      const g=digital.image.getContext('2d')
      g.fillStyle='#13161c';g.fillRect(0,0,512,84);g.textBaseline='middle'
      g.fillStyle='#b8edff';g.font='bold 56px monospace';g.fillText((value/10).toFixed(1),10,44)
      g.fillStyle='#f7f7ef';g.font='36px Arial';g.fillText('▲    ▼    1    2    M',213,46)
      digital.needsUpdate=true;previous=value
    }
  }
  o.userData.setHeight(h)
}

// A contoured double back and Y-frame support, inspired by the C300's split mesh.
// https://image.rakuten.co.jp/kimihome-r/cabinet/productimages/12932677/sihoo-doro-c300_12.jpg
function chairs(B,p){
  const {a,b,k,body,trim,metal,rubber,black,accent}=p, race=k==='gamingChair'
  const hub=race?trim:metal, base=race?.323:.312
  const map=fabric(race?12:10,!race)
  const cloth=mat(b===0?0xbfc6cb:styles[b][2],.87,0,{map,bumpMap:map,bumpScale:.0004,side:T.DoubleSide,alphaTest:race?0:.4})
  const pad=mat(b===0?0x89919b:styles[b][2],.82,.01)
  for(let i=0;i<5;i++){
    const R=B.group(0,0,0,0,i*TAU/5+.05)
    const x=base
    R.box(hub,x/2,.125,0,x,.033,.05,.011,0,0,-.205)
    R.box(hub,x/2,.113,0,x-.015,.028,.04,.01,0,0,-.204)
    R.box(trim,x/2,.142,0,x-.049,.002,.025,.001,0,0,-.205)
    R.cyl(hub,x,.082,0,.021,.046)
    R.cyl(trim,x,.057,0,.017,.028)
    R.cyl(black,x,.033,0,.018,.047,'z')
    for(const s of sides){
      R.cyl(rubber,x,.031,s*.017,.031,.017,'z')
      R.cyl(trim,x,.031,s*.026,.023,.003,'z')
      R.cyl(hub,x,.031,s*.028,.009,.003,'z')
      R.cyl(rubber,x,.031,s*.030,.004,.001,'z',.004,8)
    }
    // Bake wheel orientation into each spoke for one draw per finish.
    B.bake(R)
  }
  B.cyl(hub,0,.155,0,.054,.08);B.cyl(trim,0,.226,0,.037,.144)
  B.cyl(rubber,0,.303,0,.038,.014);B.cyl(metal,0,.348,0,.027,.095)
  B.box(black,0,.393,0,.189,.056,.218,.015)
  B.rod(metal,[0,.409,0],[.238,.405,.072],.008)
  B.box(black,.228,.405,.073,.089,.017,.037,.007,0,-.4)
  B.cyl(trim,0,.393,.087,.025,.048,'z')
  const seat=(u,v)=>{
    const x=2*u-1,t=v*2-1
    return [.242*x*(1-.067*t**6),.49+.019*x*x-.017*t**8,.017-t*.228*(1-.085*x**6)]
  }
  function membrane(fn,r,material=cloth){
    B.put(surface(30,24,fn),material)
    const edge=[]
    for(let s=0;s<4;s++)for(let i=0;i<14;i++){
      const t=i/14
      edge.push(fn(...[[t,0],[1,t],[1-t,1],[0,1-t]][s]))
    }
    B.line(body,edge,r,true,10)
    return edge
  }
  if(!race&&a!==8){
    // Rounded waterfall edge and support pan follow the same contour as the mesh fabric.
    const edge=membrane(seat,.013)
    B.box(trim,0,.443,.01,.421,.047,.387,.022)
    const pan=body.clone()
    pan.side=T.DoubleSide
    B.put(surface(edge.length,9,(u,v)=>{
      const [x,y,z]=edge[Math.round(u*edge.length)%edge.length]
      const s=.836+.16*sin(v*Q)
      return [x*s,.424+(y-.43)*(1-cos(v*Q))+.006*v,z*s]
    }),pan)
    B.line(trim,edge.map(([x,y,z])=>[x*.994,y-.014,z*.994]),.0034,true,7)
    B.box(trim,0,.433,.203,.114,.014,.018,.006)
    for(let i=0;i<5;i++)B.box(body,(i-2)*.012,.433,.212,.006,.006,.002,.001)
  }else{
    B.box(body,0,.476,.019,.505,.107,.476,.051)
    B.box(cloth,0,.502,.058,.391,.064,.406,.03)
    for(const s of sides)B.box(trim,s*.23,.517,0,.077,.087,.427,.036,0,0,s*.4)
  }
  for(const s of sides){
    const x=s*(race?.296:.29)
    B.line(body,[[0,.43,-.036],[x*.75,.433,-.03],[x,.46,-.02],[x,.594,.004]],.024)
    B.box(body,x,.558,-.005,.039,.177,.076,.014,.14)
    B.box(trim,x,.631,.007,.032,.088,.059,.011,.13)
    B.box(body,x,.675,.019,.079,.03,.24,.014)
    B.box(metal,x,.647,.01,.046,.01,.085,.004,.13)
    B.box(trim,x,.685,.019,.09,.009,.248,.004)
    B.box(pad,x,.698,.019,.091,.036,.25,.017)
    B.box(trim,x+s*.021,.602,.018,.011,.047,.025,.004)
    B.cyl(trim,x+s*.022,.512,-.013,.015,.008,'x')
    B.cyl(metal,x+s*.026,.512,-.013,.009,.003,'x')
    B.cyl(rubber,x+s*.028,.512,-.013,.003,.001,'x',.003,6)
    B.box(trim,x,.557,.034,.019,.043,.005,.002,.14)
    for(let j=0;j<4;j++)B.box(body,x,.544+j*.008,.035+j*.0011,.014,.002,.002)
  }
  if(!race){
    const short=a===3||a===7, top=short?1.185:1.050
    const back=(u,v)=>{
      const x=u*2-1, y=v*2-1
      const W=.221+.049*v**2-.018*sin(PI*v)-.038*y**10+(a===2?.023:0)
      return [x*W,.701+(top-.701)*v+.018*x*x*(1-2*v),-.20-.095*v+.054*x*x-.016*sin(PI*v)]
    }
    membrane(back,.017)
    const lumbar=(u,v)=>{
      const x=u*2-1, y=v*2-1
      return [x*(.211-.02*y**8),.548+v*.136+.023*x*x,-.184+.036*sin(v*PI)+.048*x*x]
    }
    membrane(lumbar,.014,a===1?pad:cloth)
    B.line(body,[[0,.427,-.05],[0,.42,-.202],[0,.487,-.263],[0,.66,-.263],[0,.83,-.313]],.04)
    B.box(body,0,.66,-.268,.112,.203,.076,.037,-.15)
    for(const s of sides){
      const joint=back(s===1?1:0,.865)
      B.line(body,[[0,.74,-.287],[s*.049,.86,-.314],[s*.176,top-.091,-.304],[joint[0],joint[1],joint[2]-.019]],.019)
      B.cyl(trim,joint[0],joint[1],joint[2]-.02,.019,.032,'z')
      B.cyl(metal,joint[0],joint[1],joint[2]-.037,.011,.003,'z')
      B.line(body,[[0,.611,-.248],[s*.127,.61,-.221],[s*.21,.636,-.127]],.017)
      B.line(body,[[0,.487,-.259],[s*.155,.48,-.221],[s*.209,.461,-.09]],.015)
    }
    B.cyl(trim,0,.676,-.309,.032,.022,'z')
    B.cyl(body,0,.676,-.324,.022,.012,'z')
    if(!short) B.box(trim,0,.906,-.324,.022,.181,.023,.009)
    if(!short){
      B.box(body,0,1.071,-.317,.055,.176,.036,.015,.01)
      B.cyl(trim,0,1.158,-.302,.022,.082,'x')
      B.box(trim,0,1.075,-.335,.028,.085,.003,.001)
      for(let j=0;j<4;j++)B.box(metal,0,1.046+j*.016,-.337,.019,.004,.002)
      for(const s of sides)B.cyl(metal,s*.042,1.158,-.302,.013,.004,'x')
      membrane((u,v)=>{
        const x=u*2-1,t=v*2-1
        return [x*(.148-.018*t**6),1.162+.063*t-.005*x*x*t,-.264+.036*x*x+.009*t]
      },.014,a===5?pad:cloth)
    }
  }else{
    // Sculpt the wrap-around side bolsters and channel stitching as functions of shoulder height.
    const width=t=>.20+.067*Math.exp(-((t-.64)**2)/.034)-.037*Math.max(0,(t-.8)/.2)
    const z=t=>-.171-.138*t
    B.box(body,0,.882,-.239,.40,.806,.094,.045,-.179)
    B.box(cloth,0,.865,-.195,.316,.685,.059,.028,-.179)
    for(const s of sides){
      const pts=[],seam=[]
      for(let j=0;j<=16;j++){
        const t=j/16,y=.522+.695*t,r=width(t)
        pts.push([s*(r-.024),y,z(t)+.031])
        seam.push([s*(r-.065),y,z(t)+.061])
      }
      B.line(trim,pts,.041);B.line(a%2?accent:body,seam,.004)
      B.line(body,[[s*.16,.904,-.216],[s*.225,1.007,-.185],[s*.19,1.105,-.23]],.037)
      B.box(black,s*.085,1.095,-.198,.116,.048,.021,.01,-.18,0,-s*.232)
      B.box(trim,s*.085,1.095,-.183,.093,.024,.014,.006,-.18,0,-s*.232)
      B.cyl(black,s*.255,.54,-.152,.047,.039,'x')
      B.cyl(trim,s*.275,.54,-.152,.035,.005,'x')
      for(let i=0;i<4;i++)B.box(body,s*.101,.763+i*.045,-.12-i*.009,.059,.004,.014,.002,0,0,s*.25)
    }
    B.box(pad,0,1.173,-.219,.285,.14,.118,.049,-.18)
    B.box(a%2?pad:trim,0,.654,-.11,.365,.15,.143,.055,-.155)
    B.box(body,0,.644,-.039,.109,.016,.014,.006)
    B.box(trim,0,.876,-.295,.103,.50,.048,.015,-.18)
  }
}

function screen(B,texture,w,h,z,x=0,y=0,bend=0){
  const fallback=texture??canvas(512,290,(g,w,h)=>{
    const grad=g.createLinearGradient(0,0,w,h)
    grad.addColorStop(0,'#c7d1de');grad.addColorStop(.45,'#709add');grad.addColorStop(1,'#273258')
    g.fillStyle=grad;g.fillRect(0,0,w,h)
    for(let j=0;j<7;j++){
      g.fillStyle='hsl('+(218+j*3)+' 51% '+(80-j*7)+'%)'
      g.beginPath();g.moveTo(0,h);g.lineTo(0,100+j*22)
      for(let x=0;x<=w;x+=3)g.lineTo(x,120+j*24+46*sin(x*.014+j*.4))
      g.lineTo(w,h);g.fill()
    }
  })
  const m=new T.MeshBasicMaterial({map:fallback,toneMapped:false})
  const geom=bend?surface(48,1,(u,v)=>[(u-.5)*w,(v-.5)*h,bend*(2*u-1)**2]):new T.PlaneGeometry(w,h)
  const panel=B.put(geom,m,x,y,z)
  panel.castShadow=false;panel.receiveShadow=false
  panel.userData.screen=true
  return panel
}
function display(B,p){
  const {a,w,h,d,options,body,metal,black,trim,rubber,led}=p
  const sw=w-.015,sh=sw/(a===9?32/9:[2,5].includes(a)?21/9:16/9),sy=h-sh/2-.016
  const curved=a%3===2||a===9, bend=curved?.068:0
  if(a%4===0){
    B.box(rubber,0,.002,0,.28,.004,d-.015,.002)
    B.box(metal,0,.009,0,.298,.014,d,.006)
    B.box(body,0,.017,0,.291,.005,d-.009,.002)
  }else if(a%4===1){
    B.cyl(metal,0,.009,0,d/2,.018)
    B.cyl(trim,0,.019,0,d/2-.008,.004)
  }else{
    for(const s of sides){
      B.rod(trim,[0,.041,-.056],[s*w*.29,.009,d/2-.009],.009,.021,8)
      B.rod(metal,[0,.041,-.056],[s*w*.12,.009,-d/2+.012],.009,.02,8)
    }
  }
  const cx=p.b*.0024
  B.box(metal,0,sy/2,-.067,.071+cx,sy,.047,.01)
  B.box(body,0,sy/2+.046,-.07,.078+cx,sy-.05,.053,.011)
  B.box(trim,0,sy/2+.045,-.097,.031,sy-.07,.005,.002)
  B.box(black,0,.065,-.099,.029,.041,.008,.004)
  B.cyl(metal,0,sy,-.044,.038,.094,'x')
  B.box(body,0,sy,-.024,sw*.45,sh*.59,.048,.019)
  B.ring(trim,0,sy,-.05,sh*.235,.005)
  for(const s of sides)for(let j=0;j<18;j++)B.box(black,s*(.067+j*.004),sy+.067,-.048,.002,.023,.003)
  if(!curved){
    B.box(body,0,sy-.004,.002,w,sh+.021,.023,.006)
    B.box(black,0,sy-.004,.014,w-.002,sh+.019,.003,.001)
  }else{
    // Surface and chassis share the same quadratic bend and UV coordinates.
    const outline=new T.BoxGeometry(w,sh+.02,.022,48,1,1)
    const pos=outline.attributes.position
    for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+bend*(2*pos.getX(i)/sw)**2)
    outline.computeVertexNormals();B.put(outline,black,0,sy-.003,.004)
  }
  B.box(trim,0,sy-sh/2-.006,.016,.032,.002,.001)
  B.box(led,w/2-.027,sy-sh/2-.005,.016+bend*((w-.054)/sw)**2,.005,.002,.001)
  screen(B,options.screen,sw,sh,.016,0,sy,bend)
}


// Individual bevelled keycaps are tapered towards the legends. A single texture atlas draws their print.
function keys(B,p,W,D,count,y,flat=false){
  const {a,b,body,trim,black,accent}=p
  const rows=[
    ['~',...'1234567890','-','=', ['Back',2]],
    [['Tab',1.5],...'QWERTYUIOP','[',']',['\\',1.5]],
    [['Caps',1.75],...'ASDFGHJKL',';',"' ",['Enter',2.25]],
    [['Shift',2.25],...'ZXCVBNM',',','.','/',['Shift',2.75]],
    [['Ctrl',1.25],['⌘',1.25],['Alt',1.25],['',6.25],['Alt',1.25],['Fn',1.25],['≡',1.25],['Ctrl',1.25]],
  ]
  const fn=count>=84, tkl=count===87||count===104, num=count===104||count===96
  const columns=(tkl?18.45:count===61?15:16.5)+(num?4.25:0), unit=W/columns,pitch=D/(fn?6.27:5)
  const keys=[]
  function add(label,x,z,len=1,tall=1,alt=false){
    keys.push({label,x:-W/2+unit*(x+len*.5),z:-D/2+pitch*(z+tall*.5),
      w:unit*len,d:pitch*tall,color:flat?black:(label==='Esc'||label==='Enter'?accent:alt||len>1&&len<4?trim:body)})
  }
  if(fn){
    add('Esc',0,0)
    for(let j=0;j<12;j++)add('F'+(j+1),j+(tkl?1.5+Math.floor(j/4)*.5:1.1+Math.floor(j/4)*.15),0,1,1,Math.floor(j/4)%2===1)
    for(let j=0;j<3;j++)add(['Prt','Scr','Del'][j],(tkl?15.45:13.5)+j,0,1,1,true)
  }
  const dz=fn?1.27:0
  for(let r=0;r<rows.length;r++){
    let offset=0
    const row=rows[r]
    if(!tkl&&count!==61){
      if(r===3)row[row.length-1][1]=1.62
      if(r===4)row.splice(-4,4,['Fn',.85],['Alt',.9],['⌘',.9],['Ctl',.85])
    }
    for(const key of row){
      const [name,len]=typeof key==='string'?[key,1]:key
      add(name,offset,r+dz,len)
      offset+=len
    }
  }
  if(count!==61){
    const dx=tkl?15.45:15.5
    for(let j=0;j<(tkl?6:3);j++)add(['Ins','Home','Pg↑','Del','End','Pg↓'][j],dx+(tkl?j%3:0),dz+(tkl?Math.floor(j/3):j),1,1,true)
    add('↑',tkl?16.45:14.5,dz+3)
    for(let j=0;j<3;j++)add(['←','↓','→'][j],(tkl?15.45:13.5)+j,dz+4)
  }
  if(num){
    const nums=count===104?['Num','/','×','–','7','8','9','+','4','5','6',null,'1','2','3','⏎','0',null,'.',null]:['7','8','9','4','5','6','1','2','3','0','.','⏎']
    for(let j=0;j<nums.length;j++)if(nums[j]){
      const n=count===104?4:3
      add(nums[j],columns-n+j%n,dz+Math.floor(j/n)+(n===3?1:0),j===16?2:1,n===4&&[7,15].includes(j)?2:1)
    }
  }
  const atlas=canvas(1024,512,g=>{
    g.textAlign='center';g.textBaseline='middle'
    for(let j=0;j<keys.length;j++){
      const k=keys[j],c=k.color.color
      g.fillStyle=c.r*.3+c.g*.6+c.b*.1>.34?'#18202c':'#fafaff'
      g.font='600 '+(k.label.length>2?22:32)+'px Arial'
      g.fillText(k.label,32+64*(j%16),33+64*Math.floor(j/16),61)
    }
  })
  const ink=new T.MeshBasicMaterial({map:atlas,transparent:true,depthWrite:false,alphaTest:.05})
  const kh=flat?.0024:.0125+.00022*b
  const capCache=new Map()
  for(let j=0;j<keys.length;j++){
    const {x,z,w,d,label,color}=keys[j]
    const id=(w*1e5|0)+'/'+(d*1e5|0)
    if(!capCache.has(id)){
      const g=new RoundedBoxGeometry(w-unit*.1,kh,d-pitch*.10,1,flat?.0006:.00135)
      const xyz=g.attributes.position
      for(let n=0;n<xyz.count;n++){
        const t=xyz.getY(n)/kh+.5
        xyz.setX(n,xyz.getX(n)*(1-(flat?.02:.19)*t*unit/w))
        xyz.setZ(n,xyz.getZ(n)*(1-(flat?.02:.18)*t*pitch/d))
      }
      capCache.set(id,g)
    }
    B.put(capCache.get(id).clone(),color,x,y+kh*.5,z)
    if(atlas&&label){
      const g=new T.PlaneGeometry(unit*.77,pitch*.71)
      const uv=g.attributes.uv
      for(let n=0;n<uv.count;n++)uv.setXY(n,(uv.getX(n)+j%16)/16,(uv.getY(n)+7-Math.floor(j/16))/8)
      B.put(g,ink,x,y+kh+.00016,z,-Q)
    }
  }
}
function keyboard(B,p){
  const {w,h,d,a,body,trim,led,black,rubber,metal}=p
  const knob=a%2===1
  B.box(rubber,0,.003,0,w-.02,.006,d-.014,.002)
  const G=B.group(0,.014,0,.042)
  G.box(trim,0,-.005,0,w-.001,.01,d-.002,.004)
  G.box(led,0,-.0006,0,w,.0025,d-.0005,.001)
  G.box(body,0,.0036,0,w,.008,d,.0038)
  G.box(black,0,.008,0,w-.009,.002,d-.008,.001)
  G.box(led,0,.00865,0,w-.013,.001,d-.012,.0004)
  const K=G.group(knob?-.007:0)
  keys(K,p,w-(knob?.028:.015),d-.014,keyboardRows[a],.009)
  if(knob){
    const x=w/2-.012,z=-d/2+.016
    G.cyl(metal,x,.016,z,.009,.014)
    G.cyl(trim,x,.0231,z,.007,.0008)
    G.box(led,x,.0238,z-.005,.001,.0006,.004)
    for(let j=0;j<3;j++)G.cyl(led,x,.011,z+.025+j*.006,.0015,.003)
  }
  G.box(black,-w*.37,-.002,-d/2,.012,.004,.003,.001)
  G.box(metal,-w*.37,-.002,-d/2-.0013,.009,.002,.002,.0005)
}
function laptop(B,p){
  const {k,a,body,metal,black,rubber,led,options}=p
  const [w,h,d]=dims[k], mac=k==='macbook', thick=(mac?.011:.016)+.00032*p.b+.00035*(a%3)
  const angle=(mac?-.161:-.185)-(a%3)*.016
  const sh=(h-thick-.004)/cos(angle), sd=d+sin(angle)*sh, z0=d/2-sd
  const z=sin(-angle)*sh*.5
  const coat=p.b===0?metal:body
  B.box(coat,0,thick/2+.002,z,w,thick,sd,.0045)
  B.box(black,0,thick+.002,z-sd*.127,w-.032,.0018,sd*.524,.0007)
  for(const s of sides){
    for(const v of sides)B.cyl(rubber,s*(w/2-.022),.0013,z+v*(sd/2-.02),.006,.0026)
    for(let j=0;j<2;j++){
      B.box(black,s*w*.5,thick*.55+.002,z0+.037+j*.021,.001,.0045,.01,.0004)
      B.box(metal,s*(w*.5+.0005),thick*.55+.002,z0+.037+j*.021,.001,.001,.006)
    }
    if(!mac)for(let j=0;j<15;j++)B.box(black,s*(.05+j*.0055),thick*.55+.002,z0,.003,.008,.002)
    for(let j=0;j<28;j++)B.box(rubber,s*(w/2-.01),thick+.002,z-.075+.0031*j,.005,.00032,.00085)
  }
  const K=B.group(0,thick+.0027,z-sd*.127)
  keys(K,p,w-.038,sd*.5,84,0,true)
  B.box(rubber,0,thick+.00185,z+sd*.306,.121,.001,sd*.322,.0005)
  B.box(coat,0,thick+.0022,z+sd*.306,.1195,.001,sd*.315,.0004)
  B.cyl(black,0,thick+.003,z0+.005,.004,w*.80,'x')
  const L=B.group(0,thick+.004,z0+.005,angle)
  L.box(coat,0,sh/2,-.003,w,sh,.005,.0023)
  L.box(black,0,sh/2,0,w-.003,sh-.003,.002,.0009)
  screen(L,options.screen,w-.013,sh-.021,.0012,0,sh/2+.002)
  L.box(black,0,sh-.008,.00124,mac?.023:.014,.007,.001,.0004)
  L.cyl(metal,0,sh-.007,.0019,.00165,.001,'z')
  L.cyl(black,0,sh-.007,.0024,.00118,.001,'z')
  if(!mac)L.box(led,0,sh*.50,-.006,.042,.002,.001)
}


function mouse(B,p){
  const {a,b,black,rubber,trim,body,led,metal}=p
  const asymmetric=a%2||a===6
  function skin(u,v){
    const t=v*2-1, phi=(u-.5)*PI
    // Move the thumb waist and the crest together for the ten different grip profiles.
    const width=.033*Math.pow(Math.max(0,1-t**6),.36)*(1-.064*sin(t*4+b*.086)-.032*t)
    const x=sin(phi)*width+(asymmetric?.0038*cos(t*3):0)
    const crown=.038*(1-(.19-.015*b)*t-.27*t*t)*Math.max(0,1-t**8)**.28
    return [x,.003+crown*Math.max(0,cos(phi))**.67,.061-.122*v]
  }
  const core=surface(32,38,skin)
  core.scale(.972,.97,.987)
  B.put(core,black)
  B.put(surface(32,24,(u,v)=>skin(u,v*.525)),body)
  for(const s of sides){
    const outer=a===2?.175:.21
    B.put(surface(12,22,(u,v)=>skin(.5+s*(.008+(.492-outer)*(s===1?u:1-u)),.536+.464*v)),body)
    B.put(surface(8,22,(u,v)=>skin((s===1?1-outer:0)+outer*u,.535+.465*v)),a%2?rubber:trim)
    const rail=[]
    for(let i=0;i<=18;i++){
      const v=i/18
      rail.push(skin(s===1?.965:.035,v))
    }
    B.line(a%3===0?led:trim,rail,.0009)
  }
  B.ball(rubber,0,.003,0,.057,.006,.114)
  B.cyl(rubber,0,.03,-.026,.009,.009,'x')
  for(let i=0;i<16;i++){
    const t=TAU*i/16
    B.rod(black,[-.004,.03+.009*cos(t),-.026+.009*sin(t)],[.004,.03+.009*cos(t),-.026+.009*sin(t)],.0005,.0005,6)
  }
  for(const s of sides){
    B.ring(led,s*.004,.03,-.026,.0075,.0009,'x')
    B.cyl(metal,s*.0046,.03,-.026,.0055,.0008,'x')
  }
  B.box(trim,0,.039,-.008,.005,.003,.01,.001,.17)
  B.box(led,0,.0406,-.008,.002,.001,.004)
  for(const n of [-1,1])B.box(trim,-.029,.02,-.007+.008*n,.004,.006,.014,.0019,.07,.043*n,-.26)
  B.ring(led,0,.041,.021,.004,.0009,'y')
  if(asymmetric){
    B.ball(trim,-.024,.007,.002,.027,.012,.069)
    B.line(black,[[.001,.013,-.051],[0,.007,-.06],[0,.004,-.075],[.001,.003,-.088]],.0017)
  }
}
function headphones(B,p){
  const {a,b,rubber,black,body,metal,trim,led,accent}=p
  const ears=mat(b===0?0x686b76:0x202328,.86,.01)
  const R=.077, y=.195
  if(a%3===1)B.box(metal,0,.006,0,.115,.012,.111,.005)
  else {
    B.cyl(metal,0,.006,0,.063,.012,'y',.06,52)
    B.cyl(body,0,.0126,0,.061,.002)
  }
  B.cyl(trim,0,.13,.022,.007,.243)
  B.cyl(metal,0,.236,.022,.009,.04)
  B.box(trim,0,.252,.011,.051,.012,.071,.005)
  B.box(rubber,0,.259,.011,.048,.006,.068,.002)
  const curve=(u,v,w=R)=>[-w*cos(u*PI),y+w*sin(u*PI),(.036+.0014*b*sin(u*PI))*(v-.5)]
  for(const z of sides){
    const pts=[]
    for(let j=0;j<=24;j++)pts.push(curve(j/24,z===1?.96:.04))
    B.line(a%2?metal:body,pts,.003)
  }
  const band=body.clone();band.side=T.DoubleSide
  B.put(surface(56,2,(u,v)=>curve(u,v,R+.002)),band)
  const cushion=ears.clone();cushion.side=T.DoubleSide
  B.put(surface(42,14,(u,v)=>{
    const r=R-.005+.007*cos(v*TAU)
    return curve(.115+.77*u,v,r)
  }),cushion)
  for(const s of sides){
    const ear=B.group(s*.068,.121,0,0,0,-s*.115)
    const r=a%3===1?.046:.042, oval=a===2||a===6?1:1.21
    B.box(body,s*.077,.19,0,.013,.054,.039,.006)
    B.box(metal,s*.078,.169,0,.009,.034,.023,.004)
    for(const z of sides){
      ear.line(metal,[
        [0,.003,z*(r+.004)], [0,.029,z*(r+.002)],
        [s*.001,.054,z*.028],[s*.003,.063,0]
      ],.0033)
      ear.cyl(trim,0,.003,z*(r+.002),.0065,.012,'z')
      ear.cyl(body,0,.003,z*(r+.0085),.004,.0015,'z')
      ear.cyl(metal,0,.003,z*(r+.009),.002,.0015,'z')
    }
    ear.box(body,s*.009,.054,0,.016,.029,.021,.006)
    const cup=(m,x,r,h)=>ear.cyl(m,s*x,0,0,r,h,'x',r,44).scale.x=oval
    cup(black,-.014,r*.984,.022);cup(body,.001,r,.016)
    cup(trim,.012,r*.95,.009);cup(body,.017,r*.87,.008)
    cup(ears,-.024,r*.81,.009)
    ear.ring(ears,-s*.022,0,0,r*.79,.011,'x',oval)
    ear.ring(black,-s*.029,0,0,r*.6,.0022,'x',oval)
    ear.ring(led,s*.021,0,0,r*.732,.0012,'x',oval)
    ear.ring(metal,s*.021,0,0,r*.78,.0006,'x',oval)
    ear.ring(trim,s*.021,0,0,r*.47,.0007,'x',oval)
    ear.cyl(accent,s*.021,0,0,.007,.002,'x')
    if(s===-1){
      ear.box(rubber,-.015,-.034,.025,.007,.017,.007,.002)
      if(a===1||a===4||a===8){
        ear.line(black,[[-.009,-.02,.031],[-.014,-.04,.065],[.015,-.046,.084],[.038,-.045,.088]],.002)
        ear.ball(rubber,.039,-.045,.088,.027,.014,.015)
      }
    }
    B.bake(ear)
  }
}
function speaker(B,p){
  const {a,b,body,trim,black,metal,rubber,led}=p
  const top=a%3===1, cone=mat(0x4c4f53,.47,.31)
  B.box(rubber,0,.005,0,.111,.01,.123,.004)
  B.box(body,0,.109,-.004,.128,.208,.138,a>=8?.034:.011)
  B.box(b===1?black:body,0,.11,.064,.12,.2,.008,.003)
  function driver(y,r){
    const z=.068
    B.cyl(black,0,y,z,r,.004,'z',r,48)
    B.ring(trim,0,y,z+.002,r*.96,r*.052)
    B.ring(rubber,0,y,z+.004,r*.8,r*.113)
    B.cyl(cone,0,y,z+.003,r*.706,.004,'z',r*.54,48)
    B.ball(black,0,y,z+.004,r*.67,r*.67,r*.32)
    B.ring(metal,0,y,z+.005,r*.375,r*.013)
    for(let j=0;j<4;j++){
      const ang=PI*j/2+PI/4
      B.cyl(black,r*.941*cos(ang),y+r*.941*sin(ang),z+.005,.0016,.001,'z',.0016,8)
    }
  }
  driver(top?.114:.08,(top?.056:.052)-b*.00084)
  if(!top)driver(.169,(a===3?.021:.026)+b*.0003)
  B.cyl(led,.044,.022,.069,.0016,.002,'z')
  B.cyl(metal,0,.019,.069,.007,.009,'z')
  B.box(body,0,.021,.074,.001,.004,.0006)
  if(a===2||a===5||a===7){
    const map=fabric(20,false)
    const grill=mat(0x303039,.91,0,{map,bumpMap:map,bumpScale:.00028})
    B.box(grill,0,.12,.08,.124,.18,.01,.005)
    B.box(metal,0,.041,.085,.021,.006,.001)
  }
  B.ring(rubber,0,.164,-.072,.019,.002)
  B.cyl(black,0,.164,-.072,.018,.002,'z')
  B.box(black,0,.066,-.073,.072,.066,.004,.0018)
  for(const s of sides)B.cyl(trim,s*.013,.079,-.076,.005,.006,'z')
}
function controller(B,p){
  const {a,b,body,black,rubber,trim,accent,led,metal}=p
  const asym=a%2===1||a===4
  const stick=(x,z)=>{
    B.cyl(black,x,.041,z,.015,.005)
    B.ball(rubber,x,.044,z,.023,.015,.023)
    B.cyl(black,x,.051,z,.005,.01)
    B.cyl(rubber,x,.057,z,.009,.004,'y',.007)
    B.ring(trim,x,.059,z,.008,.0014,'y')
  }
  B.box(black,0,.023,-.012,.125,.038,.078,.018)
  B.box(body,0,.032,-.012,.136,.026,.075,.013)
  for(const s of sides){
    B.ball(body,s*.047,.024,-.016,.06,.041,.071)
    B.ball(body,s*.056,.022,.011,.041,.041,.1,0,.18*s,0)
    B.ball(rubber,s*.056,.015,.013,.039,.027,.091,0,.18*s,0)
    B.box(rubber,s*.044,.026,-.05,.033,.023,.012,.005,0,-.18*s)
    B.box(black,s*.044,.038,-.05,.034,.011,.012,.005,0,-.18*s)
    B.box(trim,s*.024,.046,-.033,.009,.003,.004,.001)
    if(s===1||!asym)stick(s*(.024+.00056*b),.006-.0004*b)
  }
  if(asym)stick(-.047,-.019)
  const dx=asym?-.023:-.048,dz=asym?.007:-.019
  B.cyl(trim,dx,.045,dz,.014,.002)
  B.box(black,dx,.047,dz,.024,.005,.008,.0015)
  B.box(black,dx,.047,dz,.008,.0051,.024,.0015)
  const colors=[0xe49cba,0x79d9d5,0xaabafd,0xf1c58d]
  for(let j=0;j<4;j++){
    const x=.047+.011*cos(j*Q),z=-.019+.011*sin(j*Q)
    B.cyl(black,x,.047,z,.0048,.005)
    B.ring(mat(colors[j]),x,.0495,z,.0026,.00055,'y')
  }
  if(asym)B.cyl(metal,0,.046,-.028,.007,.003)
  else B.box(trim,0,.046,-.025,.041,.002,.029,.001)
  B.box(led,0,.047,-.006,.022,.0015,.002)
  B.box(black,0,.025,-.051,.009,.004,.003,.001)
}


function camera(B,p){
  const {a,b,w,h,d,metal,black,rubber,body,trim,accent,led}=p
  const fx=w/.132, fy=h/.097
  B.node.scale.set(fx,fy,1)
  const retro=[1,3,6,7].includes(a), compact=[1,2,7].includes(a)
  const casing=retro?metal:(b===0?black:body)
  const barrel=mat(b===0?0x272930:styles[b][2],.42,.43)
  const knurl=mat(0x38373b,.9,.02),dial=mat(0x4d4f53,.32,.71)
  const z=-d/2+.023, front=z+.021
  B.box(rubber,0,.039,z,.129,.078,.04,.006)
  B.box(casing,0,.073,z,.131,.016,.042,.005)
  B.box(casing,0,.005,z,.13,.01,.04,.003)
  B.box(rubber,-.048,.039,z+.016,.036,.073,compact?.038:.065,.013)
  B.box(black,-.048,.072,z+.021,.034,.015,.046,.007)
  B.cyl(metal,-.048,.081,z+.029,.008,.004)
  B.cyl(black,-.048,.084,z+.029,.006,.003)
  if(!compact){
    B.box(casing,.008,.082,z,.042,.026,.044,.006)
    B.box(black,.008,.087,z-.021,.031,.02,.017,.004)
    B.box(metal,.008,.096,z,.018,.002,.018,.001)
    B.box(black,.008,.097,z,.014,.001,.019)
    B.box(dial,.008,.087,z-.03,.02,.012,.002,.001)
  }
  for(const s of sides){
    const x=s*.045
    B.cyl(dial,x,.083,z-.003,.013,.009)
    B.cyl(black,x,.0875,z-.003,.012,.001)
    for(let i=0;i<24;i++){
      const ang=i*TAU/24
      B.box(i%6===0?metal:knurl,x+.011*cos(ang),.088,z-.003-.011*sin(ang),.0025,.001,.0009,0,0,ang)
    }
    B.ring(metal,s*.065,.065,z,.005,.0013)
  }
  B.box(black,.01,.038,z-.021,.083,.061,.005,.002)
  B.box(mat(0x172431,.2,.38),.01,.038,z-.024,.076,.053,.001,.0005)
  B.cyl(dial,-.047,.043,z-.022,.012,.004,'z')
  B.ring(black,-.047,.043,z-.024,.009,.0015)
  B.cyl(black,-.047,.043,z-.024,.005,.002,'z')
  for(let j=0;j<3;j++)B.cyl(dial,-.058+j*.011,.018,z-.022,.003,.003,'z')
  B.cyl(led,-.048,.067,z-.022,.0016,.001,'z')
  const x=.009,y=.041,r=(compact?.027:.035)-.00038*b, lensDepth=d/2-front
  const band=(m,start,end,R,outer=R)=>B.cyl(m,x,y,front+(start+end)*lensDepth*.5,r*outer,(end-start)*lensDepth,'z',r*R,56)
  band(metal,-.03,.09,1.07);band(barrel,.09,.98,1)
  band(black,.1,.155,1.02);band(dial,.16,.22,1.01)
  band(knurl,.23,.72,1.035)
  const count=compact?50:72
  for(let j=0;j<count;j++){
    const t=j*TAU/count
    B.box(rubber,x+r*1.04*cos(t),y+r*1.04*sin(t),front+lensDepth*.475,.0014,.0013,lensDepth*.46,0,0,0,t)
  }
  band(black,.73,.79,1.02);band(dial,.79,.84,1);band(black,.84,.97,1.04)
  band(barrel,.97,.995,1.04,.99)
  const glass=mat(0x162748,.11,.52,{envMapIntensity:1.1})
  B.ring(black,x,y,d/2-.0008,r*.936,.0013)
  B.ring(dial,x,y,d/2,r*.814,.0005)
  B.ring(metal,x,y,d/2,r*.688,.00055)
  B.cyl(glass,x,y,d/2-.0002,r*.68,.0009,'z')
  B.ball(mat(0x070e19,.06,.24),x,y,d/2,r*.91,r*.91,.003)
  B.ring(mat(0x45296a,.2,.37),x,y,d/2+.0008,r*.392,.00068)
  B.ball(mat(0x506ea5,.14,.33),x-r*.27,y+r*.228,d/2+.0013,r*.22,r*.095,.0008,0,0,.71)
  const marks=canvas(256,256,(ctx,W,H)=>{
    ctx.translate(W/2,H/2);ctx.textAlign='center'
    ctx.fillStyle='#e6e6e6';ctx.font='10px Arial'
    const label=['50mm F1.8','35mm F2','28mm F2.8','56mm F1.4','24–70mm F2.8','70–200mm F4','40mm F2','24–50mm F4','85mm F1.8','50mm T2'][a]
    for(const [row,txt] of [label,'ASPHERICAL  ·  '+Math.round(r*2000)+' MM'].entries()){
      for(let i=0;i<txt.length;i++){
        ctx.save();ctx.rotate(row*PI+(i-txt.length/2)*.08);ctx.fillText(txt[i],0,-92);ctx.restore()
      }
    }
  })
  if(marks) B.put(new T.PlaneGeometry(2*r,2*r),new T.MeshBasicMaterial({map:marks,transparent:true,depthWrite:false}),x,y,d/2+.0005)
}

function lamp(B,p){
  const {a,b,o,metal,black,body,rubber,trim}=p
  const stem=b===0?mat(0xc2a277,.29,.72):trim
  const diffuser=lit(0xffefcf,.85)
  const shade=mat(0xfff0cf,.81,0,{emissive:0xffdeb9,emissiveIntensity:.7,side:T.DoubleSide})
  const warm=mat(0xe0c392,.52,.33)
  if(a!==9){
    B.cyl(rubber,0,.005,0,.132,.01,'y',.132,52)
    B.cyl(stem,0,.02,0,.134,.023,'y',.139,52)
    B.cyl(body,0,.031,0,.126,.004)
    B.cyl(stem,0,.051,0,.021,.043)
    if(a!==2&&a!==7)B.cyl(stem,0,.717,0,.010,1.342)
    B.cyl(stem,0,.885,0,.014,.052)
    B.cyl(black,0,.882,.013,.005,.008,'z')
  }
  if(a===0||a===9){
    if(a===9){
      for(let j=0;j<3;j++)B.rod(warm,[0,1.43,0],[.15*cos(j*TAU/3),.002,.15*sin(j*TAU/3)],.01,.022)
    }
    B.cyl(stem,0,1.39,0,.024,.081)
    B.ball(diffuser,0,1.464,0,.089,.126,.089)
    const nr=72+b*2
    const g=surface(2*nr,4,(u,v)=>{
      const r=.157-.034*v+.0048*cos(nr*TAU*u)
      return [r*cos(u*TAU),1.338+.259*v,r*sin(u*TAU)]
    })
    B.put(g,shade)
    B.ring(body,0,1.338,0,.158,.0024,'y');B.ring(body,0,1.597,0,.125,.0024,'y')
    for(let j=0;j<3;j++)B.rod(stem,[0,1.38,0],[.158*cos(j*TAU/3),1.338,.158*sin(j*TAU/3)],.0015)
  }else if(a===1){
    B.cyl(stem,0,1.363,0,.052,.05)
    B.ball(diffuser,0,1.477,0,.244,.244,.244)
  }else if(a===2||a===7){
    const count=a===2?1:2
    for(let j=0;j<count;j++){
      const x=a===2?0:.08*(j-.5),h=1.56-j*.25
      B.box(trim,x,.04+h/2,0,.039,h,.041,.016)
      B.box(diffuser,x,.04+h/2,.018,.027,h-.012,.012,.006)
    }
  }else if(a===3){
    for(const s of sides){
      B.rod(stem,[0,1.34,0],[s*.073,1.382+s*.139,0],.007)
      B.ball(diffuser,s*.077,1.38+s*.14,0,.16,.16,.16)
    }
  }else if(a===4){
    B.cyl(stem,0,1.463,0,.009,.181)
    B.cyl(stem,0,1.56,0,.149,.038,'y',.157,60)
    B.cyl(diffuser,0,1.539,0,.15,.013,'y',.142,60)
    B.ball(diffuser,0,1.578,0,.251,.042,.251)
  }else if(a===5||a===6){
    for(let j=0;j<4;j++){
      const y=1.605-.119*(j+.5),r=(a===5?.059:.13)*(1+.08*cos(j*PI))
      B.cyl(shade,0,y,0,r,.105,'y',r+.007)
      B.cyl(stem,0,y-.056,0,r+.006,.008)
    }
  }else{
    B.ring(stem,0,1.449,0,.14,.011)
    B.ring(diffuser,0,1.449,.009,.138,.007)
  }
  o.userData.setLight=(hex,intensity=1)=>{
    for(const m of [shade,diffuser]){
      m.emissive.set(hex);m.emissiveIntensity=1.65*intensity
      m.color.set(0xfffbec).lerp(new T.Color(hex),.29*intensity)
    }
  }
  o.userData.setLight(p.options.color??0xffe2b3,.63)
}

