/**
 * Outdoor pieces and millwork. Origins at finished floor level, front +Z.
 * All lengths in m. Prices are approximate game costs per module.
 * Each opaque finish uses one indexed vertex-colour batch per piece.
 */
import * as T from 'three'

export const garden=[]
const products=new Map()
function item(id,name,cat,w,d,h,price,usd,color,spec,other={}){
  const p={id,name,cat,w,d,h,price,usd,color,spec,...other}
  garden.push(p)
  products.set(id,p)
}
const plant=(id,name,...args)=>item(id,name,'园艺',...args)
plant('tree','常绿香樟',4.3,4,5.5,1860,430,'#77984a','全冠乔木 · 带土球')
plant('maple','日本红枫',3.1,2.9,3.6,1280,298,'#bd5433','多干 · 秋色叶')
plant('pot','天堂鸟',.82,.72,1.55,238,75,'#456d3f','陶制盆 · 室内观叶')
plant('flowers','无尽夏绣球',.85,.76,.68,86,34,'#acaddc','簇生 · 八球花')
plant('shrub','小叶黄杨球',.92,.85,.78,95,42,'#779549','修剪型灌木')
plant('pine','蓝杉',2.8,2.8,5.2,1190,320,'#49796c','常绿针叶乔木')
plant('bambooGrove','紫竹',1.35,.9,2.8,268,83,'#71954d','丛植 · 七竿')
plant('hedge','冬青绿篱',2,.6,1.15,245,104,'#538140','修剪 · 两米一段')
plant('reed','细叶芒',.85,.8,1.04,45,18,'#9baf57','观赏草 · 芒穗')
plant('turf','草坪卷',2,2,.04,76,26,'#779447','四平方米 · 暖季草')
plant('birch','白桦',2.8,2.6,5.8,1250,360,'#a1b549','白皮 · 三干丛生')
plant('yucca','丝兰',.78,.75,.78,96,42,'#748e66','耐旱 · 石砾盆')
plant('sakura','早樱',3.95,3.75,4.1,1520,349,'#f1b4ba','多干 · 春花')
plant('bouquet','白陶瓶花',.33,.3,.42,89,27,'#e3b46c','餐桌花艺 · 洋桔梗')
const yard=(id,name,...args)=>item(id,name,'庭院',...args)
yard('pavilion','听雨四角亭',3.8,3.8,3.38,15800,3980,'#425251','杉木立柱 · 翘角筒瓦')
yard('pond','锦鲤石池',3.4,2.4,.38,3860,1190,'#438b81','自然石岸 · 浮叶睡莲')
yard('path','青石汀步',.8,.45,.06,68,18,'#b9b3a3','自然劈面 · 单片')
yard('fence','雪松板篱',2,.12,1.06,258,89,'#ab805a','横向木板 · 两米一段')
yard('pool','天青泳池',6,3,.22,48000,16500,'#3995ab','嵌地景观模型 · 不锈钢扶梯')
yard('gardenLight','雾黑草坪灯',.16,.16,.62,169,69,'#384139','防雨庭院灯 · 暖白',{light:.53})
yard('bench','柚木长椅',1.5,.6,.82,760,230,'#b77e49','实木 · 铸铁脚架')
yard('terrace','户外木平台',3,3,.12,1665,548,'#b6906a','九平方米 · 防腐木')
yard('patio','遮阳伞茶座',2.6,2.6,2.5,2280,645,'#eedbb9','一桌四椅 · 八骨伞')
yard('pergola','花园廊架',3.6,3,2.66,7560,2120,'#a5764b','红雪松 · 格栅顶')
yard('picket','白橡尖桩篱',2,.12,1,229,86,'#e7e3d6','美式尖桩 · 两米一段')
yard('gardenWall','漏窗院墙',2.4,.32,2.05,1358,429,'#e0dacb','灰瓦 · 木格圆窗')
yard('rock','黄蜡石',1.12,.85,.67,210,82,'#94887b','原石 · 自然置景')
yard('lantern','雪见石灯',.64,.64,.92,569,180,'#aba99e','花岗岩 · 庭院灯',{light:.58})
yard('stream','卵石溪涧',1.4,2,.12,690,239,'#4a9188','首尾相连 · 两米一段')
const opening=(id,name,type,w,h,base,price,usd,color,spec)=>item(id,name,'门窗',w,.16,h,price,usd,color,spec,{opening:type,base})
opening('door','橡木室内门','door',.9,2.1,0,1199,297,'#c39a70','实木复合 · 静音执手')
opening('slider','窄框推拉门','door',2.4,2.3,0,3150,1160,'#374340','双轨 · 中空玻璃')
opening('window','双扇平开窗','window',1.8,1.5,.85,1580,539,'#554f43','断桥铝 · 双层玻璃')
opening('fullWindow','全景落地窗','window',2.8,2.45,.1,5680,1829,'#464946','三联 · 全景采光')
opening('bay','横向带窗','window',2.4,.7,1.3,1490,460,'#795b45','厨房高窗 · 横向推拉')
opening('bathWindow','磨砂高窗','window',.8,.65,1.55,639,232,'#e5e0d5','卫生间 · 隐私磨砂玻璃')
opening('sash','美式提拉窗','window',1.2,1.5,.8,1760,640,'#f5f0e4','白木 · 十二格')
opening('entry','铜饰入户门','door',1.12,2.28,0,3890,1039,'#61422f','胡桃木 · 长拉手')
opening('panelDoor','六格木门','door',.92,2.12,0,950,210,'#e9e3d8','美式模压 · 哑金球锁')
opening('french','法式双开门','door',1.6,2.2,0,2960,1070,'#e7dfcc','木包玻璃 · 双扇')
opening('shoji','障子格栅移门','door',1.8,2.15,0,1860,535,'#a47a4d','白蜡木 · 和纸')
opening('passage','开放门套','door',1.4,2.25,0,580,156,'#c5a176','无门扇 · 木质包边')
item('stairs','悬浮木楼梯','楼梯',1.1,4.2,3,15800,4690,'#b88e64','直跑 · 17 级 · 栏杆另高 0.9 m')
item('spiral','旋转钢梯','楼梯',1.95,1.95,3,13900,3940,'#88634a','一周 · 18 级 · 栏杆另高 0.9 m')

const {sin,cos,PI,sqrt,abs,max,min}=Math, tau=PI*2
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const up=v(0,1,0), col=c=>c?.isColor?c:new T.Color(c)
const tint=(c,k)=>col(c).clone().multiplyScalar(k)
const mix=(c,b,k)=>col(c).clone().lerp(col(b),k)
function rng(seed){
  let state=(seed+139337)|0
  return ()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
}

// Seamless procedural grain. All textures are generated locally and shared.
const maps={}
function texture(kind){
  if(maps[kind])return maps[kind]
  const n=256,r=rng(418),pixels=new Uint8Array(n*n*4)
  const row=Array.from({length:n},()=>r()),variation=Array.from({length:n*n},()=>r())
  function noise(x,y,k){
    x*=k;y*=k
    const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j
    const s=(x,y)=>variation[((y+k)%k)*n+(x+k)%k]
    return (s(i,j)*(1-a)+s(i+1,j)*a)*(1-b)+(s(i,j+1)*(1-a)+s(i+1,j+1)*a)*b
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const t=(j*n+i)*4,x=i/n,y=j/n
    if(kind==='ripples'){
      const wave=(x,y)=>.45*noise(x,y,13)+.34*noise(x,y,26)+.14*noise(x,y,73)+.07*noise(x,y,120)
      const a=wave(x,y)
      pixels[t]=128+(a-wave((i+1)%n/n,y))*420
      pixels[t+1]=128+(a-wave(x,(j+1)%n/n))*420
      pixels[t+2]=250
    }else{
      const k=Math.floor(i+sin(y*tau+sin(x*6*tau))*1.1+sin(y*2*tau)*1.4+sin(y*tau)*sin(x*2*tau)*5+256)%256
      const m=kind==='grain'?203+26*row[k]+11*cos(k*tau*.125)+14*noise(x,y,8)+r()*11:
        170+noise(x,y,4)*30+noise(x,y,16)*29+noise(x,y,49)*19+r()*16
      pixels[t]=pixels[t+1]=pixels[t+2]=min(255,m)
    }
    pixels[t+3]=255
  }
  const map=new T.DataTexture(pixels,n,n)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return maps[kind]=map
}
function material(type){
  const pars={vertexColors:true,roughness:.78}
  if(type==='wood')Object.assign(pars,{map:texture('grain'),roughness:.57})
  if(type==='stone')Object.assign(pars,{map:texture('stone'),roughness:.89})
  if(type==='metal')Object.assign(pars,{metalness:.6,roughness:.29})
  if(type==='leaf')Object.assign(pars,{side:T.DoubleSide,roughness:.86})
  if(type==='fabric')Object.assign(pars,{side:T.DoubleSide})
  if(type==='lamp')Object.assign(pars,{emissive:0xffc575,emissiveIntensity:1.5})
  if(type==='glass'||type==='mist')Object.assign(pars,{metalness:.17,roughness:type==='glass'?.08:.63,transparent:true,opacity:type==='glass'?.24:.76,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.25})
  if(type==='water')Object.assign(pars,{metalness:.25,roughness:.14,transparent:true,opacity:.61,depthWrite:false,normalMap:texture('ripples'),normalScale:new T.Vector2(.44,.44),envMapIntensity:1.4})
  const mat=new T.MeshStandardMaterial(pars)
  mat.name='garden-'+type;mat.forceSinglePass=true
  return mat
}

function kit(seed){
  const random=rng(seed),out=new T.Group(),parts={}
  const part=type=>parts[type]??=( {p:[],n:[],c:[],u:[],i:[]} )
  function vertex(a,p,n,c,u=0,w=0){
    a.p.push(p.x,p.y,p.z);a.n.push(n.x,n.y,n.z)
    a.c.push(c.r,c.g,c.b);a.u.push(u,w)
    return a.p.length/3-1
  }
  function face(type,c,A,B,C,D=null){
    const a=part(type),n=B.clone().sub(A).cross(C.clone().sub(A)).normalize(),k=col(c)
    const i=vertex(a,A,n,k,0,0)
    vertex(a,B,n,k,0,1);vertex(a,C,n,k,1,1);a.i.push(i,i+1,i+2)
    if(D){vertex(a,D,n,k,1,0);a.i.push(i,i+2,i+3)}
  }
  const p=v(),n=v(),transform=new T.Matrix4(),normal=new T.Matrix3()
  function bake(type,c,g,pos,rotation,uvSwap=false,shade=null){
    const a=part(type),k=col(c),off=a.p.length/3
    const {position,normal:nor,uv}=g.attributes
    const q=rotation?.isQuaternion?rotation:new T.Quaternion().setFromEuler(new T.Euler(...(rotation||[0,0,0])))
    transform.makeRotationFromQuaternion(q).setPosition(pos)
    normal.getNormalMatrix(transform)
    for(let i=0;i<position.count;i++){
      p.fromBufferAttribute(position,i).applyMatrix4(transform)
      n.fromBufferAttribute(nor,i).applyMatrix3(normal)
      vertex(a,p,n,shade?shade(k,p,n):k,uv?.getComponent(i,uvSwap?1:0)||0,uv?.getComponent(i,uvSwap?0:1)||0)
    }
    if(g.index)for(const i of g.index.array)a.i.push(off+i)
    else for(let i=0;i<position.count;i++)a.i.push(off+i)
    g.dispose()
  }
  const box=(c,x,y,z,w,h,d,type='wood',rot)=>bake(type,c,new T.BoxGeometry(w,h,d),v(x,y,z),rot,w>h)
  const rod=(c,a,b,r,s=r,type='wood',segs=9)=>{
    const vec=b.clone().sub(a)
    bake(type,c,new T.CylinderGeometry(s,r,vec.length(),segs),a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,vec.normalize()))
  }
  const cyl=(c,x,y,z,r,h,type='wood',r2=r,n=24)=>bake(type,c,new T.CylinderGeometry(r,r2,h,n),v(x,y,z))
  const ball=(c,x,y,z,w,h,d,type='matte',rot,n=10)=>bake(type,c,new T.SphereGeometry(1,n,max(4,Math.floor(n*.6))).scale(w/2,h/2,d/2),v(x,y,z),rot)
  function rock(c,x,y,z,w,h,d,angle=0){
    const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),b=p.getY(i),t=p.getZ(i)
      const k=.514+.048*sin(17*a+4*b+x*15)+.03*cos(18*t+z)
      p.setXYZ(i,w*a*k,h*max(-.44,min(.47,b*k)),d*t*k)
    }
    g.computeVertexNormals()
    bake('stone',c,g,v(x,y,z),[0,angle,0],false,(k,p,n)=>tint(k,.86+.17*n.y))
  }
  function finish(){
    for(const [type,a] of Object.entries(parts)){
      const g=new T.BufferGeometry()
      for(const [key,data,n] of [['position',a.p,3],['normal',a.n,3],['color',a.c,3],['uv',a.u,2]])g.setAttribute(key,new T.Float32BufferAttribute(data,n))
      g.setIndex(a.i)
      const m=new T.Mesh(g,material(type))
      m.castShadow=!['glass','water','lamp','mist'].includes(type)
      m.receiveShadow=true
      if(type==='water')m.renderOrder=2
      out.add(m)
    }
    return out
  }
  // Folded lance. Taper and vertex tint suggest a midrib and backlighting.
  function leaf(c,A,B,w,angle,fold=.09){
    const a=part('leaf'),u=B.clone().sub(A),mid=A.clone().lerp(B,.46)
    const side=v(cos(angle)*w/2,0,-sin(angle)*w/2)
    const n=u.clone().cross(side).normalize()
    if(n.y<0)n.negate()
    n.y+=.59;n.normalize()
    mid.y+=w*fold
    const k=col(c),edge=tint(k,.84)
    const i=vertex(a,A,n,tint(k,.54))
    vertex(a,mid.clone().add(side),n,edge);vertex(a,B,n,tint(k,1.1));vertex(a,mid.sub(side),n,k)
    a.i.push(i,i+1,i+2,i,i+2,i+3)
  }
  return {random,box,rod,cyl,ball,rock,face,bake,vertex,part,leaf,finish}
}

const walnut=0x72503a,ink=0x363e3a,gold=0xc29b54,steel=0xbec5bd,slate=0x565b56,stone=0xb9b5a9
function foliage(k,c,center,w,h,d,count,size,blob=true){
  const {random:r,leaf,bake}=k
  const [x,y,z]=center.toArray()
  if(blob){
    const g=new T.IcosahedronGeometry(1,1).scale(w*.34,h*.34,d*.34)
    bake('leaf',c,g,center,[0,r()*tau,0],false,(color,p,n)=>tint(color,.56+.25*n.y+.16*r()))
  }
  for(let i=0;i<count;i++){
    const a=i*2.39996+r()*.36,b=2*(i+.5)/count-1,l=sqrt(1-b*b)
    const q=.19+r()*.235
    const base=v(x+sin(a)*q*w*l,y+h*q*b,z+cos(a)*q*d*l)
    const rot=a-.7+r()*1.4,s=size*(.68+.56*r())
    const end=base.clone().add(v(sin(rot)*s*.9,(b*.56+r()*.8-.3)*s,cos(rot)*s*.9))
    const hue=mix(c,0xdcc541,r()*.115)
    const shade=tint(hue,(.68+.35*b)*(.8+r()*.63))
    leaf(shade,base,end,s*(.48+r()*.5),rot)
  }
}
function canopy(k,id,c){
  const {random:r,rod,rock}=k,birch=id==='birch',sakura=id==='sakura',small=id==='maple'
  const p=products.get(id),W=p.w,H=p.h,D=p.d
  const bark=birch?0xd9d3c0:small?0x644c40:0x665341
  const branches=birch?3:small||sakura?4:2
  const base=v(0,0,0),fork=v(-.024,H*(birch?.06:small?.1:.2),.035)
  const rad=birch?.115:small?.105:.16
  rod(bark,base,fork,rad*1.28,rad)
  for(let i=0;i<7;i++){
    const a=i*tau/7
    rod(bark,v(0,.18,0),v(sin(a)*rad*2.2,.008,cos(a)*rad*2.2),rad*.65,rad*.08,'wood',6)
  }
  for(let j=0;j<branches;j++){
    const a=j*2.39996+.46,root=fork.clone()
    const lean=j===0?.045:.11
    const tip=v(sin(a)*W*lean,H*(.42+r()*.09),cos(a)*D*lean)
    const mid=root.clone().lerp(tip,.45).add(v(.09*cos(a),.03,-.09*sin(a)))
    rod(bark,root,mid,rad*.69,rad*.51)
    rod(bark,mid,tip,rad*.54,rad*.34)
    if(birch)for(let n=0;n<24;n++){
      const b=n<12?root:mid,e=n<12?mid:tip,t=(n%12+r()*.9)/12
      const s=rad*(n<12?.69-.18*t:.54-.2*t)
      const pos=b.clone().lerp(e,t),ang=r()*tau
      k.box(0x726961,pos.x+s*sin(ang),pos.y,pos.z+s*cos(ang),.035+.045*r(),.007+r()*.018,.012,'wood',[0,ang,0])
    }
    const stems=birch?7:small||sakura?6:11
    for(let i=0;i<stems;i++){
      const q=i/(stems-1),theta=j*tau/branches+i*2.39996+r()*.3
      const dist=(.36-.17*q)*(.74+r()*.26)
      const A=tip.clone().lerp(mid,max(0,.38-q))
      const B=v(W*dist*sin(theta),H*(.44+.405*q+.045*r()),D*dist*cos(theta))
      if(i===stems-1&&j===0)B.set(.05,.878*H,0)
      const C=A.clone().lerp(B,.57).add(v((r()-.5)*.25,.09+r()*.19,(r()-.5)*.25))
      rod(bark,A,C,.046,.024,'wood',6);rod(bark,C,B,.025,.011,'wood',5)
      const leafC=tint(c,.84+.24*q+r()*.2)
      for(let t=0;t<2;t++){
        const end=B.clone().add(v((r()-.5)*W*.21,(r()-.3)*H*.07,(r()-.5)*D*.23))
        rod(bark,C,end,.016,.006,'wood',5)
        foliage(k,tint(leafC,.86+r()*.32),end,W*.26,H*(birch?.18:.17),D*.26,92,W*.049)
      }
    }
  }
}
function conifer(k,c){
  const {random:r,rod,leaf}=k
  rod(walnut,v(),v(0,5,0),.117,.024)
  for(let j=0;j<11;j++){
    const y=.61+j*.4,l=(1-j*.077)*1.2
    for(let i=0;i<8;i++){
      const a=i*tau/8+j*1.46
      const end=v(sin(a)*l,y+.15+r()*.15,cos(a)*l)
      rod(0x574d36,v(0,y,0),end,.033,.009,'wood',5)
      for(let t=0;t<9;t++){
        const b=v(0,y,0).lerp(end,t/9)
        b.y-=sin(t/9*PI)*.19
        for(let n=-2;n<=2;n++){
          const z=a+n*.48+r()*.25,s=.25*(1.42-t*.084)
          const d=b.clone().add(v(s*sin(z),.12+r()*.23,s*cos(z)))
          leaf(tint(c,.56+r()*.6+t*.044),b,d,s*.53,z)
        }
      }
    }
  }
  foliage(k,c,v(0,4.84,0),.35,.62,.35,72,.16)
}
function plantModel(k,p,c){
  const {id}=p,{random:r,rod,cyl,ball,leaf,box,rock,face}=k
  if(['tree','maple','birch','sakura'].includes(id))return canopy(k,id,c)
  if(id==='pine')return conifer(k,c)
  if(id==='turf'){
    box(c,0,.014,0,2,.028,2,'stone')
    for(let i=0;i<380;i++){
      const x=r()*2-1,z=r()*2-1
      face('leaf',tint(c,.8+r()*.55),v(x-.02,.028,z),v(x,.035+r()*.022,z+.01),v(x+.025,.028,z))
    }
  }else if(id==='hedge'){
    box(tint(c,.65),0,.62,0,1.94,1,.51,'stone')
    for(let i=0;i<5;i++){
      rod(walnut,v(i*.4-.8,0,0),v(i*.4-.8,.2,0),.04)
      for(let j=0;j<3;j++)foliage(k,c,v(i*.4-.8,.29+j*.33,0),.42,.36,.56,94,.081,false)
    }
  }else if(id==='shrub'||id==='flowers'){
    const isFlower=id==='flowers'
    rod(walnut,v(),v(0,.34,0),.047,.018)
    foliage(k,isFlower?0x4f7637:c,v(0,isFlower?.29:.419,0),isFlower?.68:.8,isFlower?.42:.66,isFlower?.59:.73,608,.092)
    if(isFlower)for(let i=0;i<8;i++){
      const x=.248*sin(i*2.4),z=.232*cos(i*2.4),y=.412+.1*r()
      const flower=v(i?x:0,i?y:.57,i?z:0)
      k.bake("leaf",tint(c,.86),new T.IcosahedronGeometry(.11,1),flower)
      for(let n=0;n<22;n++){
        const t=n*2.4,b=1-n/17,d=sqrt(1-b*b)
        const pt=flower.clone().add(v(d*sin(t),b,d*cos(t)).multiplyScalar(.097))
        const hue=mix(c,0xfff8e9,r()*.58)
        for(let s=0;s<3;s++){
          const a=s*tau/3+t
          const tip=pt.clone().add(v(.042*sin(a),.024,.042*cos(a)))
          leaf(hue,pt,tip,.044,a)
        }
      }
    }
  }else if(id==='bambooGrove'){
    for(let i=0;i<7;i++){
      const x=.33*sin(i*2.399),z=.19*cos(i*2.399)
      const h=i===0?2.59:1.88+r()*.72
      const start=v(x,0,z),end=v(1.3*x,h,1.32*z)
      rod(0x636236,start,end,.025,.014)
      for(let j=1;j<=9;j++){
        const b=start.clone().lerp(end,j/9),s=.03-j*.0012
        rod(0x968645,b,b.clone().add(v(0,.016,0)),s,s)
        if(j<4)continue
        const a=r()*tau,e=b.clone().add(v(sin(a)*.2,.14,cos(a)*.16))
        rod(0x808740,b,e,.006,.003,'wood',5)
        for(let t=0;t<16;t++){
          const rot=a+(r()-.5)*3.4
          const pt=b.clone().lerp(e,.36+r()*.85)
          leaf(tint(c,.52+.72*r()),pt,pt.clone().add(v(.18*sin(rot),r()*.28-.16,.142*cos(rot))),.042,rot,.75)
        }
      }
    }
  }else if(id==='reed'){
    for(let i=0;i<154;i++){
      const a=i*2.4,l=r()*.39,h=.37+r()*.44
      const end=v(l*sin(a),h-l*.32,l*cos(a)),b=v(.08*sin(a),0,.08*cos(a))
      leaf(tint(c,.64+r()*.72),b,end,.032,a,3)
      if(i%7===0)leaf(0xeaca8e,end,end.clone().add(v(.067*sin(a),.24,.067*cos(a))),.045,a)
    }
  }else{
    const bouquet=id==='bouquet',yucca=id==='yucca',s=bouquet?.49:yucca?.73:1
    cyl(0xe7dfd1,0,.158*s,0,.18*s,.316*s,'stone',.138*s,32)
    cyl(0xf2eadd,0,.319*s,0,.185*s,.035*s,'stone',.182*s,32)
    cyl(0x574534,0,.338*s,0,.166*s,.012*s,'stone')
    if(yucca||bouquet){
      for(let i=0;i<54;i++){
        const a=i*2.399,h=(.3+.24*r())*s*1.19,w=s*(.08+.43*i/54)
        const p=v(.07*sin(a)*s,.33*s,.07*cos(a)*s),q=v(w*sin(a),.32*s+h-w*.21,w*cos(a))
        if(bouquet&&i%3===0){
          rod(0x466c3d,p,q,.003,.002,'wood',4)
          ball(mix(c,0xfffeed,r()),q.x,q.y,q.z,.063,.058,.058,'leaf')
        }else leaf(bouquet?0x466c3d:tint(c,.68+.68*r()),p,q,s*.075,a)
      }
    }else{
      for(let i=0;i<13;i++){
        const a=i*2.39996,l=i/12,h=1.1-l*.48+r()*.08
        const A=v(sin(a)*.058,.34,cos(a)*.058),B=v(sin(a)*(.06+.12*l),h,cos(a)*(.06+.12*l))
        rod(tint(c,1.25),A,B,.013,.006,'wood',6)
        const length=.29+r()*.13,width=.065+r()*.034
        const base=tint(c,.62+r()*.66)
        for(let side of [-1,1]){
          let mid=B,edge=B
          for(let t=1;t<=10;t++){
            const u=t/10,x=(.07+l*.2)*u,y=length*(1.28*u-.47*u*u)-u*l*.09
            const next=B.clone().add(v(sin(a)*x,y,cos(a)*x)),w=side*width*sin(PI*u)**.6
            const rim=next.clone().add(v(w*cos(a),-.28*abs(w),-w*sin(a)))
            face('leaf',tint(base,side<0?.85:1.08),mid,next,rim,edge)
            edge=rim;mid=next
          }
        }
      }
    }
  }
}

function joinery(k,p,c){
  const {box,rod,ball}=k,{id,w,h,opening}=p
  const isDoor=opening==='door',aluminium=['window','slider','fullWindow','bathWindow','bay'].includes(id)
  const mat=aluminium?'metal':'wood'
  const trim=aluminium?.046:.058
  const frame=(x,y,z,W,H,D,col=c)=>box(col,x,y,z,W,H,D,mat)
  const pane=(x,y,z,W,H,type='glass')=>box(type==='glass'?0xb3dae5:0xf5f2e6,x,y,z,W,H,.009,type)
  for(let sign of [-1,1]){
    frame(sign*(w-trim)*.5,h*.5,0,trim,h,.158)
    for(let z of [-.085,.085])frame(sign*(w/2-.014),h/2,z,.06,h+.015,.015)
    frame(0,h-.015,.085*sign,w+.032,.065,.015)
    if(!isDoor)frame(0,.019,.085*sign,w+.032,.066,.015)
  }
  frame(0,h-trim*.5,0,w-trim*2,trim,.158)
  if(!isDoor)frame(0,.025,0,w-trim*2,.05,.158)
  const inner=w-2*trim
  if(id==='passage')return
  if(['door','entry','panelDoor'].includes(id)){
    const W=inner-.006,H=h-trim-.009
    frame(0,H/2+.005,0,W,H,.051,tint(c,.92))
    for(let s of [-1,1]){
      if(id==='panelDoor'){
        for(let col of [-1,1])for(let [y,ht] of [[.43,.59],[1.246,.81],[1.84,.225]]){
          const x=col*W*.209,width=W*.343
          frame(x,y,.028*s,width,ht,.01,tint(c,.65))
          frame(x,y,.035*s,width-.02,ht-.024,.012,tint(c,1.12))
          frame(x,y,.041*s,width-.056,ht-.06,.007,tint(c,.91))
        }
      }else if(id==='entry'){
        for(let i=0;i<11;i++)frame((i-5)*W/11,H/2+.005,.031*s,W/11-.005,H,.016,tint(c,.89+k.random()*.22))
        box(gold,-W*.35,H/2,.042*s,.012,H,.008,'metal')
      }else{
        for(let y of [.23,1.73])frame(0,y,.026*s,W,.008,.003,tint(c,.37))
        frame(W*.315,H/2,.026*s,.008,H,.003,tint(c,.38))
      }
      const x=W*.36
      if(id==='entry'){
        box(ink,x,1.18,.057*s,.08,.46,.033,'metal')
        for(let y of [.99,1.37])rod(gold,v(x,y,.06*s),v(x,y,.117*s),.011,.011,'metal')
        rod(gold,v(x,.94,.116*s),v(x,1.42,.116*s),.014,.014,'metal')
      }else{
        rod(gold,v(x,.98,.026*s),v(x,.98,.052*s),.032,.032,'metal',18)
        rod(gold,v(x,.98,.05*s),v(x,.98,.087*s),.014,.014,'metal')
        if(id==='panelDoor')ball(gold,x,.98,.088*s,.063,.063,.063,'metal')
        else rod(ink,v(x+.01,.98,.084*s),v(x-.13,.98,.084*s),.012,.012,'metal',12)
      }
      for(let y of [.22,h-.28])rod(ink,v(-W*.5,y,.03*s),v(-W*.5,y+.087,.03*s),.008,.008,'metal')
    }
    return
  }
  if(id==='sash'){
    const h2=(h-trim-.05)/2
    for(let i=0;i<2;i++){
      const y=.05+h2*(i+.5),z=(i-.5)*.056
      frame(0,y+h2*.5-.017,z,inner,.033,.05)
      frame(0,y-h2*.5+.017,z,inner,.033,.05)
      pane(0,y,z,inner,h2-.064)
      for(let s of [-1,1])frame(s*inner/6,y,z,.021,h2,.019)
      frame(0,y,z,inner,.021,.019)
    }
    return
  }
  const slide=['slider','bay','shoji'].includes(id)
  const count=id==='fullWindow'?3:id==='bathWindow'?1:2
  const H=h-trim-(isDoor?.014:.05),Y=h-trim-H*.5
  if(isDoor)frame(0,.007,0,inner,.014,.143)
  const W=inner/count
  for(let i=0;i<count;i++){
    const x=-inner/2+W*(i+.5),z=slide?(i-.5)*.055:0
    const t=id==='french'?.065:id==='shoji'?.036:.028
    for(let s of [-1,1]){
      frame(x+(W-t)*.5*s,Y,z,t,H,.047)
      frame(x,Y+(H-t)*.5*s,z,W-2*t,t,.047)
    }
    pane(x,Y,z,W-t*2,H-t*2,['bathWindow','shoji'].includes(id)?'mist':'glass')
    if(['french','shoji'].includes(id)){
      const nx=id==='french'?2:4,ny=id==='french'?5:8
      for(let j=1;j<nx;j++)frame(x+W*(j/nx-.5),Y,z,.017,H,.024)
      for(let j=1;j<ny;j++)frame(x,Y+H*(j/ny-.5),z,W,.017,.024)
    }
    if(isDoor){
      const handle=x+(slide?-1:1)*(i?-1:1)*(W*.5-t*.54)
      for(let s of [-1,1]){
        if(id==='shoji')box(ink,handle,1.03,z+.025*s,.021,.143,.005,'metal')
        else{
          for(let y of [.9,1.18])rod(steel,v(handle,y,z),v(handle,y,z+.057*s),.007,.007,'metal')
          rod(id==='french'?gold:c,v(handle,.881,z+.055*s),v(handle,1.2,z+.055*s),.012,.012,'metal')
        }
      }
    }else if(id==='window'){
      const ax=x+(i?-1:1)*(W/2-.015)
      box(c,ax,Y,.053,.022,.075,.072,'metal')
      box(steel,ax,Y-.056,.087,.017,.146,.021,'metal')
    }
  }
}
function steps(k,p,c){
  const {box,rod,cyl,face}=k
  if(p.id==='stairs'){
    const n=17,rise=3/n,run=4.2/n
    for(let j=0;j<n;j++){
      const z=2.1-(j+.5)*run,y=(j+1)*rise
      box(c,0,y-.033,z,1.1,.066,run+.009)
      for(let x of [-.514,.514]){
        box(ink,x,y+.406,z,.022,.812,.022,'metal')
        if(j%2===0)box(ink,x,y+.005,z,.066,.01,.066,'metal')
      }
    }
    for(let x of [-.514,.514]){
      const from=v(x,.91,2.066),to=v(x,3.866,-2.066)
      rod(walnut,from,to,.035,.035,'wood',12)
      for(let j=1;j<4;j++)rod(ink,from.clone().add(v(0,-j*.199,0)),to.clone().add(v(0,-j*.199,0)),.006,.006,'metal',5)
      box(ink,x*.69,1.475,0,.109,.173,5.12,'metal',[Math.atan(3/4.2),0,0])
    }
  }else{
    cyl(ink,0,1.94,0,.067,3.88,'metal')
    cyl(ink,0,.022,0,.16,.044,'metal')
    for(let j=0;j<18;j++){
      const a=tau*j/18,b=tau*(j+1)/18,y=(j+1)/6
      const A=(theta,radius,h)=>v(sin(theta)*radius,h,cos(theta)*radius)
      const pts=[A(a,.052,y),A(a,.969,y),A(b,.969,y),A(b,.052,y)]
      face('wood',c,...pts)
      const under=pts.map(p=>p.clone().add(v(0,-.072,0)))
      face('metal',ink,...under.slice().reverse())
      for(let i=0;i<4;i++)face('wood',tint(c,.8),pts[i],under[i],under[(i+1)%4],pts[(i+1)%4])
      rod(ink,A(a,.929,y),A(a,.929,y+.78),.014,.014,'metal')
      rod(c,A(a,.929,y+.78),A(b,.929,y+.78+1/6),.031,.031)
      for(let i=1;i<=3;i++)rod(ink,A(a,.929,y+.78-.175*i),A(b,.929,y+.78+1/6-.175*i),.008,.008,'metal')
    }
  }
}
export function gardenModel(id,color){
  const p=products.get(id)
  if(!p)throw new Error('未收录的户外或门窗模型 '+id)
  const c=col(color??p.color),k=kit(id.split('').reduce((x,y)=>x*19+y.charCodeAt(0)|0,0))
  if(p.cat==='园艺')plantModel(k,p,c)
  else if(p.cat==='门窗')joinery(k,p,c)
  else if(p.cat==='楼梯')steps(k,p,c)
  else yardModel(k,p,c)
  const result=k.finish()
  result.name=p.name
  return result
}



function waterFeature(k,p,c){
  const {box,rod,rock,ball,bake,face,random:r,leaf,cyl}=k
  const pool=p.id==='pool',pond=p.id==='pond',stream=p.id==='stream'
  const w=pool?5.58:pond?3.04:1.13,d=pool?2.58:pond?2.055:2,y=pool?.168:pond?.215:.078
  const shape=pond?new T.CircleGeometry(1,64).scale(w/2,d/2,1):new T.PlaneGeometry(w,d,16,15)
  shape.rotateX(-PI/2)
  const bed=shape.clone()
  bake('water',mix(c,0xbceaf1,.26),shape,v(0,y,0))
  bake('matte',tint(c,.76),bed,v(0,.012,0))
  if(pool){
    for(let s of [-1,1]){
      box(c,0,.09,s*1.345,5.6,.18,.11,'stone')
      box(c,s*2.845,.09,0,.11,.18,2.6,'stone')
      for(let i=0;i<15;i++)box(tint(0xe5dcca,.96+r()*.05),i*.4-2.8,.119,s*1.397,.396,.201,.206,'stone')
      for(let i=0;i<7;i++)box(tint(0xe5dcca,.96+r()*.05),s*2.897,.119,i*.37-1.11,.206,.201,.366,'stone')
      const x=s*.23+1.95
      let last=v(x,.016,-1.075)
      for(let i=0;i<=12;i++){
        const a=i/12*PI
        const next=v(x,.31+sin(a)*.19,-1.24+cos(a)*.165)
        rod(steel,last,next,.021,.021,'metal');last=next
      }
      rod(steel,last,v(x,.22,-1.405),.021,.021,'metal')
    }
    for(let i=0;i<2;i++)rod(steel,v(1.72,.082+i*.21,-1.075),v(2.18,.082+i*.21,-1.075),.017,.017,'metal')
    // Grout in the pool floor.
    for(let i=-18;i<=18;i++)box(tint(c,1.31),i*.15,.015,0,.004,.004,2.58,'matte')
    for(let i=-8;i<=8;i++)box(tint(c,1.32),0,.015,i*.15,5.58,.004,.004,'matte')
  }else if(pond){
    for(let i=0;i<32;i++){
      const a=i*tau/32,l=.325+r()*.104
      const x=1.523*sin(a),z=1.029*cos(a)
      rock(tint(stone,.55+r()*.56),x,l*.39,z,.46,l,.391,-a*-1)
      if(i%3===0){
        rock(tint(stone,.6+r()*.49),x*.88,.152,z*.85,.252,.209,.181,a)
        for(let j=0;j<8;j++){
          const b=r()*tau
          leaf(tint(0x8b983f,.7+r()*.6),v(x,.225,z),v(x+.16*sin(b),.31+r()*.112,z+.16*cos(b)),.05,b,.6)
        }
      }
    }
    for(let i=0;i<12;i++){
      const x=(i%2?1:-1)*(.54+r()*.48),z=(i%2?1:-1)*(.06+r()*.37)
      const a=r()*tau,rad=.082+r()*.084
      const g=new T.CircleGeometry(rad,14,a,5.64)
      bake('matte',tint(0x77a34a,.73+r()*.4),g,v(x,y+.005+i*.00042,z),[-PI/2,0,0])
      if(i%5===0)for(let j=0;j<9;j++){
        const angle=j*tau/9
        leaf(0xffe6da,v(x,y+.016,z),v(x+.084*sin(angle),y+.058,z+.084*cos(angle)),.066,angle)
      }
    }
    for(let i=0;i<6;i++){
      const a=i*2.4125,x=.72*sin(a),z=.42*cos(a),h=.154+i*.003
      const body=i%2?0xf39736:0xfff1c8
      ball(body,x,h,z,.078,.064,.238,'matte',[0,a,0],9)
      ball(0xf8501c,x+.06*sin(a),h+.012,z+.06*cos(a),.074,.049,.068,'matte',[0,a,0],8)
      const tail=v(x-.08*sin(a),h,z-.08*cos(a))
      for(let t of [-1,1])leaf(body,tail,v(x-.174*sin(a)+t*.052*cos(a),h,z-.174*cos(a)-t*.052*sin(a)),.048,a)
    }
  }else{
    for(let i=0;i<9;i++)for(let s of [-1,1]){
      const x=s*(.51+r()*.046)
      rock(tint(stone,.56+r()*.52),x,.038,i*.222-.89,.26,.146,.31,.1)
    }
  }
  if(!pool)for(let i=0;i<60;i++){
    const a=r()*tau,l=r()*.41
    ball(tint(0x88988a,.38+r()*.8),w*sin(a)*l,.015,d*cos(a)*l,.102,.051,.107,'matte',null,6)
  }
  // Thin glints on the crests are visible even with an unlit environment.
  for(let i=0;i<(pool?67:24);i++){
    const x=(r()-.5)*w*.8,z=(r()-.5)*d*.8
    if(pond&&(x/w)**2+(z/d)**2>.2)continue
    const t=.014+r()*.09
    face('fabric',mix(c,0xfbffff,r()*.54),v(x-t,y+.001,z),v(x,y+.001,z+.012),v(x+t,y+.001,z+.002))
  }
}
function yardModel(k,p,c){
  const {id}=p,{box,rod,cyl,ball,rock,face,bake,random:r}=k
  if(['pool','pond','stream'].includes(id))return waterFeature(k,p,c)
  if(id==='pavilion')return pagoda(k,c)
  if(id==='path'){
    box(tint(c,.78),0,.024,0,.78,.048,.434,'stone')
    box(c,0,.05,0,.8,.02,.45,'stone')
  }else if(id==='rock'){
    rock(c,0,.319,0,1.09,.692,.81,.06)
  }else if(id==='fence'||id==='picket'){
    for(let x of [-.95,.95]){
      box(tint(c,.82),x,.5,0,.09,1,.104)
      box(tint(c,.76),x,1.008,0,.109,.028,.12)
      box(id==='fence'?ink:c,x,.995,0,.104,.012,.116,'metal')
      box(ink,x,.038,0,.097,.076,.11,'metal')
    }
    if(id==='fence'){
      for(let i=0;i<7;i++)box(tint(c,.78+r()*.38),0,.16+i*.135,0,1.818,.119,.04)
      box(c,0,1.007,0,1.86,.05,.098)
      for(let x of [-.864,.864])for(let i=0;i<7;i++)rod(ink,v(x,.16+i*.135,-.0225),v(x,.16+i*.135,.0225),.006,.006,'metal',5)
    }else{
      for(let y of [.23,.72])box(tint(c,.85),0,y,-.026,1.91,.11,.043)
      for(let i=0;i<11;i++){
        const x=(i-5)*.165
        box(c,x,.457,.02,.109,.819,.037)
        bake('wood',c,new T.ConeGeometry(1,.115,4,1,false,PI*.25).scale(.077,1,.026),v(x,.921,.02))
      }
    }
  }else if(id==='terrace'){
    for(let x of [-1.42,-.47,.47,1.42])box(tint(c,.57),x,.038,0,.104,.076,2.96)
    for(let i=0;i<20;i++){
      const z=-1.425+.15*i
      box(tint(c,.85+r()*.3),0,.098,z,3,.044,.143)
      for(let x of [-1.42,-.47,.47,1.42])cyl(0x685347,x,.121,z,.003,.003,'metal',.003,5)
    }
  }else if(id==='gardenLight'){
    cyl(c,0,.021,0,.08,.042,'metal')
    cyl(c,0,.232,0,.058,.412,'metal')
    cyl(0xffebce,0,.522,0,.062,.168,'lamp')
    for(let i=0;i<5;i++)cyl(c,0,.455+i*.036,0,.074,.012,'metal')
    cyl(c,0,.606,0,.08,.028,'metal')
  }else if(id==='bench'){
    for(let x of [-.607,.607]){
      for(let s of [-1,1]){
        rod(ink,v(x,.017,s*.235),v(x,.419,s*.177),.031,.026,'metal')
        box(ink,x,.013,s*.235,.082,.026,.092,'metal')
      }
      box(ink,x,.39,.038,.063,.048,.496,'metal')
      rod(ink,v(x,.389,-.195),v(x,.782,-.273),.024,.026,'metal')
      rod(ink,v(x,.395,.193),v(x,.609,.18),.017,.017,'metal')
      box(c,x,.616,0,.072,.038,.408)
    }
    for(let i=0;i<5;i++)box(tint(c,.88+r()*.19),0,.433,.25-i*.1,1.5,.036,.092)
    for(let i=0;i<3;i++)box(tint(c,.85+r()*.24),0,.54+i*.109,-.185-i*.024,1.5,.098,.036,'wood',[-.204,0,0])
    for(let x of [-.607,.607])for(let i=0;i<3;i++)rod(steel,v(x,.54+i*.109,-.165-i*.024),v(x,.54+i*.109,-.16-i*.024),.006,.006,'metal')
  }else if(id==='patio'){
    cyl(ink,0,.043,0,.261,.086,'metal')
    cyl(walnut,0,1.216,0,.031,2.42)
    cyl(0xbb9468,0,.756,0,.52,.041,'wood',.52,36)
    for(let s of [-1,1]){
      for(let t of [-1,1]){
        box(ink,s*.296,.365,t*.296,.046,.73,.046,'metal')
      }
    }
    for(let j=0;j<4;j++){
      const a=j*PI/2
      const rect=(c,x,y,z,w,h,d,mat='wood')=>box(c,z*sin(a)+x*cos(a),y,z*cos(a)-x*sin(a),w,h,d,mat,[0,a,0])
      for(let x of [-.196,.196])for(let z of [.612,.993]){
        rect(ink,x,z>.7?.398:.21,z,.036,z>.7?.796:.42,.036,'metal')
      }
      rect(walnut,0,.417,.8,.45,.038,.43)
      rect(0xe7d9c5,0,.462,.8,.436,.062,.418,'fabric')
      for(let i=0;i<3;i++)rect(0xc49665,0,.605+i*.079,.996,.422,.068,.036)
    }
    for(let j=0;j<8;j++){
      const a=j*PI/4
      const q=(a,y,rad=1.3)=>v(sin(a)*rad,y,cos(a)*rad)
      const A=q(a,2.04),B=q(a+PI/4,2.04),tip=v(0,2.47,0)
      const M=A.clone().lerp(B,.5);M.y-=.058
      rod(walnut,v(0,2.41,0),A,.012,.009)
      rod(walnut,v(0,1.94,0),q(a,2.22,.634),.011,.011)
      const fabric=tint(c,.9+.12*(j%2))
      face('fabric',fabric,tip,A,M);face('fabric',fabric,tip,M,B)
      for(const [a,b] of [[A,M],[M,B]])face('fabric',fabric,a,b,b.clone().add(v(0,-.123,0)),a.clone().add(v(0,-.123,0)))
    }
    ball(walnut,0,2.466,0,.084,.067,.084)
  }else if(id==='pergola'){
    for(let x of [-1.5,1.5])for(let z of [-1.2,1.2]){
      box(c,x,1.147,z,.154,2.294,.154)
      box(ink,x,.052,z,.17,.104,.17,'metal')
      for(let side of [-1,1]){
        if(side<0)box(c,x*.866,2.049,z,.095,.615,.095,'wood',[0,0,Math.sign(x)*.78])
        else box(c,x,2.049,z*.829,.095,.615,.095,'wood',[-Math.sign(z)*.78,0,0])
      }
    }
    for(let z of [-1.2,1.2])box(c,0,2.371,z,3.6,.177,.147)
    for(let i=0;i<10;i++)box(tint(c,.92+r()*.13),i*.371-.371*4.5,2.531,0,.108,.166,3)
    for(let i=0;i<13;i++)box(c,0,2.637,i*.238-1.428,3.46,.046,.059)
  }else if(id==='lantern'){
    cyl(c,0,.054,0,.231,.106,'stone',.293,8)
    cyl(c,0,.234,0,.103,.268,'stone',.143,8)
    cyl(c,0,.398,0,.258,.062,'stone',.185,8)
    box(0xffda95,0,.543,0,.254,.225,.254,'lamp')
    for(let x of [-.137,.137])for(let z of [-.137,.137])box(c,x,.544,z,.047,.249,.047,'stone')
    cyl(c,0,.678,0,.306,.042,'stone',.32,8)
    cyl(c,0,.762,0,.083,.128,'stone',.306,8)
    ball(c,0,.867,0,.116,.106,.116,'stone')
  }else if(id==='gardenWall'){
    for(let s of [-1,1]){
      box(c,.905*s,.925,0,.59,1.85,.201,'stone')
      box(c,0,.926+s*.761,0,1.22,.33,.201,'stone')
      box(slate,0,.088,0,2.4,.176,.245,'stone')
      box(slate,0,1.897,.077*s,2.4,.071,.171,'stone',[s*.359,0,0])
      for(let i=0;i<20;i++){
        const x=(i-9.5)*.12
        rod(slate,v(x,1.984,0),v(x,1.91,.16*s),.036,.036,'stone',8)
      }
    }
    for(let i=0;i<40;i++){
      const square=(i,outer,z)=>{
        const a=i*tau/40,x=sin(a),y=cos(a),rad=outer?.612/max(abs(x),abs(y)):.565
        return v(rad*x,.926+rad*y,z)
      }
      const A=square(i,true,.1),B=square(i,false,.1),C=square(i+1,false,.1),D=square(i+1,true,.1)
      face('stone',c,A,B,C,D)
      face('stone',c,square(i+1,true,-.1),square(i+1,false,-.1),square(i,false,-.1),square(i,true,-.1))
      face('wood',walnut,B,square(i,false,-.1),square(i+1,false,-.1),C)
      rod(walnut,B,C,.038,.038)
      rod(walnut,square(i,false,-.1),square(i+1,false,-.1),.038,.038)
    }
    for(let i=-3;i<=3;i++){
      const x=i*.143,l=sqrt(.565**2-x*x)
      box(walnut,x,.926,0,.026,l*2,.026)
      box(walnut,0,.926+x,0,l*2,.026,.026)
    }
    rod(slate,v(-1.2,1.985,0),v(1.2,1.985,0),.052,.052,'stone')
  }
}
// A flared hip roof. The tiled ridges follow each roof patch, including
// the rise at the corners; the eave is separate from the timber bracketry.
function pagoda(k,c){
  const {box,rod,cyl,ball,face,random:r}=k
  const cedar=0x8e5436,teak=0x653c29
  box(stone,0,.08,0,3.32,.16,3.32,'stone')
  box(slate,0,.169,0,3.37,.061,3.37,'stone')
  for(let j=0;j<16;j++)box(tint(0xa87750,.9+r()*.2),0,.223,(j-7.5)*.2,3.2,.046,.194)
  box(stone,0,.064,1.79,1.37,.128,.22,'stone')
  for(let x of [-1.35,1.35])for(let z of [-1.35,1.35]){
    box(stone,x,.304,z,.34,.116,.34,'stone')
    cyl(0xa29482,x,.388,z,.13,.09,'stone',.164,12)
    cyl(cedar,x,1.305,z,.089,1.792,'wood',.105,18)
    for(let y of [.45,.51,2.11,2.16])cyl(tint(teak,.97),x,y,z,.114,.029,'wood',.114,16)
    box(teak,x,2.185,z,.239,.09,.239)
    box(cedar,x,2.264,z,.43,.086,.138)
    box(cedar,x,2.34,z,.138,.086,.437)
    box(teak,x,2.388,z,.419,.058,.42)
    for(let s of [-1,1]){
      if(s<0)box(cedar,x*.88,2.1,z,.076,.392,.085,'wood',[0,0,Math.sign(x)*.773])
      else box(cedar,x,2.1,z*.88,.085,.392,.076,'wood',[-Math.sign(z)*.773,0,0])
    }
  }
  for(let j=0;j<4;j++){
    const a=j*PI*.5
    const at=(x,y,z)=>v(x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a))
    const bar=(col,x,y,z,w,h,d)=>box(col,...at(x,y,z).toArray(),w,h,d,'wood',[0,a,0])
    bar(teak,0,2.363,1.35,3.19,.155,.143)
    bar(cedar,0,2.237,1.35,2.56,.056,.066)
    for(let n=0;n<16;n++)bar(cedar,(n-7.5)*.151,2.282,1.35,.022,.092,.089)
    if(j!==0){
      bar(cedar,0,.691,1.35,2.64,.054,.333)
      bar(teak,0,.957,1.43,2.68,.064,.094)
      bar(teak,0,.451,1.35,2.65,.057,.076)
      for(let n=0;n<11;n++){
        bar(cedar,(n-5)*.225,.581,1.35,.036,.263,.041)
        bar(cedar,(n-5)*.225,.819,1.43,.044,.239,.041)
      }
    }
    // Timber under-roof and the ceramic surface are curved independently.
    const roof=(s,t,dy=0)=>at(1.84*s*t,3.153-.89*t+.134*t*t+.192*t**4*abs(s)**3+dy,1.84*t)
    for(let i=0;i<24;i++){
      const s=i/12-1,e=(i+1)/12-1
      const tile=tint(c,.81+r()*.28)
      for(let n=0;n<5;n++){
        const t=n/5,q=(n+1)/5
        const A=roof(s,t),B=roof(s,q),C=roof(e,q),D=roof(e,t)
        if(n===0)face('fabric',tile,A,B,C)
        else face('fabric',tile,A,B,C,D)
        if(n>1&&i>0)rod(tint(tile,1.08),A,B,.036*t,.036*q,'stone',6)
      }
      const A=roof(s,1),B=roof(e,1)
      rod(slate,A,B,.046,.046,'stone',8)
      rod(teak,roof(s,.99,-.068),roof(e,.99,-.068),.037,.037,'wood',8)
      if(i%2===0)rod(cedar,roof(s,.51,-.076),roof(s,.98,-.076),.038,.046,'wood',7)
    }
    for(let i=0;i<8;i++)rod(c,roof(-1,i/8,.039),roof(-1,(i+1)/8,.039),.061,.061,'stone',9)
    rod(c,roof(-1,1,.039),roof(-1,1.023,.154),.061,.024,'stone')
    ball(gold,...roof(-1,1.02,.16).toArray(),.057,.062,.057,'metal',null,8)
  }
  cyl(c,0,3.164,0,.122,.068,'stone',.168,12)
  ball(0x475451,0,3.245,0,.155,.135,.155,'metal')
  cyl(gold,0,3.336,0,.012,.088,'metal',.049,12)
  rod(teak,v(0,2.45,0),v(0,3.11,0),.019,.019)
  ball(0xffd780,0,2.33,0,.257,.267,.257,'lamp',null,16)
  for(let y of [2.46,2.2])cyl(teak,0,y,0,.081,.033)
}

