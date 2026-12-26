// Habitat / metric interior library. Coordinates are relative to the centre of the footprint.
// Prices are gameplay estimates for the two markets, not retail quotes.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
const oak='#bd8b58',nut='#835638',ash='#dfbb8f',cream='#f3e8d4',olive='#77794e',ink='#282926',rust='#b76a49',white='#faf7ee',iron='#a7a9a7',brass='#ca9c56',mist='#b3d0d4',dark='#4b463f',black='#12171b',sea='#2e5150',rose='#dbab86',amber='#ffdea5'
export const indoors=[]
function series(cat,rows){
 for(const [id,name,w,d,h,price,usd,color,spec,base=0,light] of rows) indoors.push({id,name,cat,w,d,h,price,usd,color,spec,base,light})
}
series('客厅',[
 ['sofa','云朵三人沙发',2.56,.96,.85,4199,999,'#e4d7bd','可拆洗棉麻 · 羽绒靠垫'],
 ['armchair','苔绿休闲椅',.83,.85,.81,1260,319,olive,'圈绒布 · 胡桃木脚'],
 ['coffee','椭圆茶几',1.18,.69,.39,830,229,nut,'烟熏胡桃木 · 双柱脚'],
 ['sideboard','百叶电视柜',1.95,.43,.49,1690,379,oak,'三门 · 悬浮钢架'],
 ['bookcase','格栅书架',1.2,.35,2.05,899,249,nut,'五层 · 陈列藏书'],
 ['throwpouf','针织圆墩',.6,.6,.38,239,69,rust,'粗纺针织 · 可移动'],
 ['sidetable','几何边几',.46,.46,.54,369,99,'#be8669','烧结岩板 · 砂岩座'],
 ['stoolBench','玄关换鞋凳',1.1,.41,.46,590,169,olive,'软垫 · 实木鞋架'],
 ['console','玄关条案',1.16,.34,.82,1190,289,nut,'实木双抽 · 黄铜拉手'],
 ['loveseat','焦糖双人沙发',1.8,.91,.84,2799,719,'#ad6944','头层皮 · 凹扣靠背'],
 ['rocker','藤编躺椅',.75,1,.92,1299,359,ash,'白橡木 · 手编靠背'],
])
series('卧室',[
 ['bed','亚麻双人床',1.92,2.18,1.12,3890,849,'#b59572','1.8 m 床垫 · 折被和靠枕'],
 ['nightstand','圆角床头柜',.48,.43,.52,460,119,oak,'橡木双抽 · 黄铜把手'],
 ['wardrobe','嵌线衣柜',2.4,.61,2.4,3990,1099,'#d8cfb9','六扇平开门 · 木饰面'],
 ['single','青禾单人床',1.29,2.09,1,1599,449,'#839180','1.2 m 床垫 · 纯棉寝具'],
 ['dresser','复古五斗柜',.88,.46,1.12,1699,349,'#577268','五层木抽 · 铜扣'],
 ['vanity','梳妆台',1.03,.45,1.44,1499,339,ash,'圆形镜 · 单抽'],
 ['crib','婴儿木床',1.31,.72,.91,1180,289,ash,'山毛榉 · 带床垫'],
 ['coat','枝杈衣帽架',.54,.54,1.77,279,95,nut,'落地式实木'],
])
series('餐厅',[
 ['dining','白橡餐桌',1.72,.86,.75,1799,449,oak,'六座长桌 · 实木'],
 ['chair','弯背餐椅',.48,.53,.8,369,105,'#c6a178','曲木 · 编织软垫'],
 ['roundtable','岩板圆桌',1.2,1.2,.75,1899,529,'#e5dacc','四人桌 · 锥形底座'],
 ['barstool','高脚吧椅',.41,.41,.74,330,99,nut,'实木圆座 · 脚踏圈'],
 ['island','石英石中岛',1.78,.88,.91,4200,1250,'#6b7263','双面储物柜 · 瀑布边'],
 ['pantry','餐边高柜',1.45,.43,1.93,2250,579,'#9c734c','两层置物板 · 展示陶器'],
])
series('厨卫',[
 ['kitchen','石英石地柜',1.8,.61,.88,2180,719,'#bac0a9','三组抽屉 · 实木柜面'],
 ['sink','不锈钢水槽柜',.9,.61,1.20,1380,369,'#bac0a9','台下单槽 · 高抛龙头'],
 ['stove','嵌入灶烤一体机',.9,.61,.93,3999,1099,'#565a5a','双头灶 · 下置电烤箱'],
 ['wallunit','厨房吊柜',1.8,.36,.72,1190,389,'#ede6d4','三门 · 隐形拉手',1.52],
 ['basin','陶瓷台盆柜',.9,.50,1.09,1580,449,oak,'台上盆 · 拉丝龙头'],
 ['toilet','连体坐便器',.41,.7,.77,1299,299,white,'釉面陶瓷 · 缓降盖'],
 ['shower','玻璃淋浴房',.9,.9,2.15,2499,689,ink,'方形顶喷 · 双面玻璃'],
 ['tub','椭圆独立浴缸',1.65,.78,.61,2480,790,white,'亚克力 · 薄边内胆'],
 ['mirror','黄铜圆镜',.74,.04,.74,310,109,brass,'超白玻璃 · 窄边',1.2],
 ['faucet','单柄冷热龙头',.055,.19,.22,268,74,iron,'拉丝不锈钢 · 台装',.88],
 ['towelbar','浴巾架',.61,.11,.58,139,38,brass,'黄铜基座 · 纯棉浴巾',.9],
 ['paper','卫生纸架',.19,.16,.13,69,19,iron,'单杆式',.65],
 ['floorDrain','方形地漏',.12,.12,.009,86,29,iron,'不锈钢 · 条形开孔'],
 ['knob','分体门锁',.16,.066,.121,169,56,brass,'横向把手 · 圆形锁芯',.94],
 ['switch','双联开关',.086,.018,.086,35,9,white,'86 型 · 两键',1.27],
 ['outlet','五孔插座',.086,.018,.086,29,7,white,'86 型 · 国标',.30],
 ['duplex','美式双插座',.071,.015,.115,49,8,white,'双联 15 A',.30],
 ['hooks','壁挂衣钩',.52,.086,.115,119,29,nut,'四位 · 木质挂钩',1.56],
 ['shelfbath','淋浴置物架',.46,.145,.25,159,39,ink,'带洗浴用品',1.24],
])
series('家电',[
 ['tv','65 英寸电视',1.45,.26,.88,3499,529,black,'窄边框 · 金属底脚',.49],
 ['fridge','对开门冰箱',.9,.72,1.87,4299,1499,'#9d9e9b','风冷 · 冰水分配器'],
 ['washer','滚筒洗衣机',.6,.62,.85,2399,729,'#e8e7e3','10 kg · 前置门'],
 ['dryer','热泵烘干机',.6,.62,.85,3199,839,'#bcbcb7','9 kg · 前置门'],
 ['ac','壁挂空调',1,.24,.33,2699,539,white,'变频冷暖 · 1.5 匹',2.20],
 ['hood','顶吸油烟机',.9,.43,.88,2099,469,iron,'不锈钢 · T 型',1.56],
 ['dishwasher','嵌入洗碗机',.60,.60,.85,3199,729,iron,'14 套 · 不锈钢面板'],
 ['microwave','微波炉',.48,.4,.29,499,119,ink,'23 L · 台式',.88],
 ['espresso','意式咖啡机',.31,.39,.39,2299,499,'#a0af9d','压力表 · 蒸汽杆',.88],
 ['kettle','电热水壶',.24,.175,.26,139,36,'#f2e6d0','1.5 L · 不锈钢',.88],
 ['cooker','电饭煲',.29,.34,.24,369,86,'#efece2','4 L · 智能预约',.88],
 ['toaster','复古吐司机',.29,.18,.195,219,49,'#b86f53','双槽 · 搪瓷',.88],
 ['waterheater','储水式热水器',.87,.46,.54,1499,419,white,'60 L · 横置',1.94],
 ['robot','扫地机器人',.35,.35,.104,1999,399,white,'激光导航 · 扫拖一体'],
 ['fan','立式风扇',.43,.4,1.18,329,79,'#bac3b6','直流电机 · 落地式'],
 ['purifier','空气净化器',.28,.28,.64,899,199,white,'圆筒滤芯 · 顶部出风'],
])
series('灯具',[
 ['pendant','飞碟吊灯',.56,.56,.86,499,159,'#cf884f','多层反射灯罩 · 暖白光',2.04,.013],
 ['floorlamp','蘑菇落地灯',.43,.43,1.64,669,195,'#f2dfbf','黄铜灯杆 · 亚麻罩',0,1.34],
 ['deskLamp','陶瓷台灯',.31,.31,.46,269,89,'#bf7a54','手工陶瓷 · 布艺灯罩',.52,.309],
 ['wallLamp','月球壁灯',.18,.25,.30,199,69,brass,'乳白玻璃球 · 铜座',1.59,.2],
 ['spot','明装筒灯',.12,.12,.15,79,25,ink,'聚光 · 铝制外壳',2.74,.005],
 ['ceilingLight','圆盘吸顶灯',.49,.49,.092,239,89,white,'柔光面罩 · 36 W',2.80,.005],
 ['chandelier','枝形餐吊灯',1.16,.54,.91,999,359,brass,'六头玻璃球 · 暖白光',1.99,.075],
])
series('装饰',[
 ['rug','沙丘手织地毯',2.96,2.15,.019,769,239,'#cfbd9b','平织羊毛 · 几何边纹'],
 ['art','远山装饰画',1.28,.052,.91,369,119,'#af593d','抽象山景 · 胡桃木框',1.22],
 ['curtain','落地窗帘',2.4,.18,2.61,699,179,'#dad0bc','左右对开 · 亚麻混纺',.04],
 ['runner','柏木长毯',1.5,.65,.018,239,79,'#748374','玄关 · 编织流苏'],
 ['vase','陶瓶与花枝',.25,.25,.44,159,45,'#c9865a','陶土花器 · 干枝',.75],
 ['clock','落日挂钟',.39,.05,.39,189,46,nut,'石英机芯 · 木质边框',1.62],
 ['canvas','拱门挂画',.61,.043,.83,229,79,olive,'几何色块 · 白蜡木框',1.25],
 ['blinds','木百叶帘',1.6,.075,1.51,538,159,oak,'横向叶片 · 拉绳控制',.95],
 ['books','艺术书册',.30,.23,.077,139,45,'#69794b','三册叠放',.39],
 ['tray','茶盘套组',.44,.27,.18,285,82,nut,'木托盘 · 白瓷茶具',.39],
 ['shelf','悬浮壁架',.84,.23,.32,169,59,oak,'含书籍与陶器',1.36],
 ['basket','编织收纳筐',.42,.42,.42,129,45,'#c5a276','天然海草结绳'],
])
const directory = new Map(indoors.map(row=>[row.id,row]))
const pi=Math.PI, half=pi/2, signs=[-1,1], uvCache={}
// Each material shares two seamless maps across the entire catalogue. Red and green
// in the relief map carry independent micro-height and roughness, in linear space.
function tile(data,n){
 const tex=new T.DataTexture(data,n,n)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.magFilter=T.LinearFilter
 tex.minFilter=T.LinearMipmapLinearFilter
 tex.generateMipmaps=true
 tex.anisotropy=2
 tex.needsUpdate=true
 return tex
}
function texture(kind){
 if(uvCache[kind])return uvCache[kind]
 const n=kind==='w'||kind==='f'?512:256
 const color=new Uint8Array(n*n*4),relief=new Uint8Array(n*n*4)
 let seed=781273
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const samples=Float32Array.from({length:131072},()=>random()-.5)
 const sine=Math.sin,cos=Math.cos,tau=2*pi
 function noise(x,y,w,h){
   x*=w;y*=h
   const i=Math.floor(x),j=Math.floor(y)
   let a=x-i,b=y-j
   a*=a*(3-2*a);b*=b*(3-2*b)
   const p=i&(w-1),q=(i+1)&(w-1),r=(j&(h-1))<<8,s=((j+1)&(h-1))<<8
   return ((1-a)*samples[p+r]+a*samples[q+r])*(1-b)+((1-a)*samples[p+s]+a*samples[q+s])*b
 }
 const byte=t=>Math.max(0,Math.min(255,t))
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i/n,y=j/n,u=tau*x,v=tau*y,q=4*(i+j*n),grain=random()-.5
   let luma,depth,rough,warm=0
   if(kind==='w'){
     // Longitudinal cut of subtly undulating growth rings, rays and open pores.
     const bow=.015*sine(u+2*v)+.006*sine(2*u+3*v)+.016*noise(x,y,4,4)
     const p=y+bow+.0023*noise(x,y,8,16)
     const grainline=p*28+noise(x,p,4,16)*.75+.54*sine(v*4+sine(u))
     const ring=(1+cos(tau*grainline))*.5,late=ring**5
     const rays=noise(x,p,16,256),pores=Math.max(0,noise(x,p,64,512)-.15)*3
     const fiber=noise(x,p,4,256),plank=noise(x,p,4,8)
     luma=237+16*plank-13*late-7*ring+25*rays+20*fiber-34*pores+8*grain
     depth=155-33*late+72*rays+44*fiber-88*pores+13*grain
     rough=192+44*pores+14*ring-19*fiber+12*grain
     warm=2+5*late+6*pores-5*plank
   }else if(kind==='f'){
     // Weft alternates over/under the warp. Slight yarn drift keeps it from
     // becoming a perfectly straight grid in close views.
     const A=(i+.52*noise(x,y,8,64))*pi/4
     const B=(j+.48*noise(x,y,64,8))*pi/4
     const over=.5+.5*sine(A)*sine(B)
     const strand=over*cos(2*A)+(1-over)*cos(2*B)
     const yarn=noise(x,y,128,16)*over+noise(x,y,16,128)*(1-over)
     const fleck=noise(x,y,64,64),cloud=noise(x,y,8,8)
     luma=230-13*strand+21*yarn+30*grain+17*fleck+11*cloud
     depth=133-65*strand+53*yarn+44*grain+27*fleck
     rough=238+20*grain+9*strand
     warm=1+4*cloud+4*yarn
   }else if(kind==='m'){
     // Fine brushed striations show up primarily in glancing specular light.
     const brush=noise(x,y,4,256)*.6+noise(x,y,16,256)*.4
     luma=241+14*brush+8*grain
     depth=121+60*brush+24*grain
     rough=168+104*brush+38*grain
   }else{
     const cloud=noise(x,y,4,4),grit=noise(x,y,32,32)
     const vein=Math.abs(sine(v+u*2+cloud*2.8+.54*noise(x,y,16,16)+.13*grit))
     const fracture=vein**75
     luma=241+16*cloud+6*grain+9*grit-13*(vein**14)-19*fracture
     depth=142+26*grain+16*grit-11*fracture
     rough=184+31*grit+20*grain+21*fracture
   }
   color[q]=byte(luma+warm);color[q+1]=byte(luma);color[q+2]=byte(luma-warm)
   relief[q]=byte(depth);relief[q+1]=byte(rough)
   color[q+3]=relief[q+3]=255
 }
 return uvCache[kind]={map:tile(color,n),surface:tile(relief,n)}
}
const micro={
 // [roughness, relief in metres, repetitions per metre along grain / across grain]
 w:[.56,.00082,.89,2.24],
 f:[.995,.00056,3.62,3.62],
 s:[.369,.00022,.76,.76],
 m:[.397,.00018,2.17,6.81]
}
function finish(k){
 const p={vertexColors:true,roughness:.6}
 if(micro[k]){
   const {map,surface}=texture(k)
   p.map=map
   p.roughness=micro[k][0]
   p.roughnessMap=surface
   p.bumpMap=surface
   p.bumpScale=micro[k][1]
   if(k==='m')p.metalness=.76
 }
 else if(k==='g'){p.transparent=true;p.opacity=.23;p.depthWrite=false;p.roughness=.08;p.metalness=.15;p.side=T.DoubleSide}
 else if(k==='c'){p.roughness=.15;p.metalness=.09}
 else if(k==='e'){p.emissive=new T.Color('#ffce86');p.emissiveIntensity=.48}
 else if(k==='b'){p.metalness=.52;p.roughness=.08}
 return new T.MeshStandardMaterial(p)
}
// Batch each finish into a single draw call, even on shelves and textured textiles.
function kit(id){
 const buckets=new Map()
 const clothScale=id==='rug'||id==='runner'?.64:id==='bed'||id==='single'?1.34:1
 function add(geo,x,y,z,color,k='p',a=0,b=0,r=0){
   const type=geo.type
   const box=type==='BoxGeometry'||type==='RoundedBoxGeometry'
   const cylinder=type==='CylinderGeometry',sphere=type==='SphereGeometry'
   const caps=cylinder?geo.groups[0].count:0
   if(geo.index)geo=geo.toNonIndexed()
   const col=new T.Color(color),v=geo.attributes.position,uv=geo.attributes.uv,colors=new Float32Array(v.count*3)
   if(micro[k]){
    geo.computeBoundingBox()
    const {x:w,y:h,z:d}=geo.boundingBox.getSize(new T.Vector3())
    const scale=k==='f'?clothScale:1
    const us=micro[k][2]*scale,vs=micro[k][3]*scale
    const ou=x*.517+y*.093+z*.759,ov=x*.628+y*.951-z*.16
    const around=pi*Math.sqrt((w*w+d*d)/2)
    // Keep a face's scale across its rounded edges. Inferring it from individual
    // normals would stretch the grain into spikes at the chamfers.
    for(let i=0;i<v.count;i++){
      let pw=w,ph=h
      if(box){
        const face=Math.floor(i*6/v.count)
        if(face<2)pw=d
        if(face===2||face===3)ph=d
      }else if(cylinder){
        if(i<caps)pw=around
        else ph=d
      }else if(sphere){
        pw=around;ph=pi*(h+d)/4
      }else if(type==='LatheGeometry'){
        pw=around;ph=Math.max(d*.47,h)
      }
      const u=uv.getX(i)*pw,t=uv.getY(i)*ph
      const vertical=(k==='w'||k==='m')&&ph>pw*1.21
      uv.setXY(i,ou+(vertical?t:u)*us,ov+(vertical?u:t)*vs)
    }
   }
   for(let i=0;i<v.count;i++)col.toArray(colors,3*i)
   geo.setAttribute('color',new T.BufferAttribute(colors,3))
   geo.rotateX(a);geo.rotateY(b);geo.rotateZ(r);geo.translate(x,y,z)
   if(!buckets.has(k))buckets.set(k,[])
   buckets.get(k).push(geo)
 }
 function box(x,y,z,w,h,d,color,k='p',rr=0,a=0,b=0,r=0){
   const g=rr?new RoundedBoxGeometry(w,h,d,rr>.045?2:1,rr):new T.BoxGeometry(w,h,d)
   add(g,x,y,z,color,k,a,b,r)
 }
 function cylinder(x,y,z,rt,rb,h,color,k='p',a=0,b=0,r=0,n=Math.max(rt,rb)>.1?32:16){
   add(new T.CylinderGeometry(rt,rb,h,n),x,y,z,color,k,a,b,r)
 }
 function disc(x,y,z,r,h,col,k='p',a=0){cylinder(x,y,z,r,r,h,col,k,a)}
 function sphere(x,y,z,w,h,d,col,k='p',a=0,b=0,r=0){
   const g=w>.12?new T.SphereGeometry(1,20,12):new T.SphereGeometry(1,10,7)
   add(g.scale(w/2,h/2,d/2),x,y,z,col,k,a,b,r)
 }
 function line(x,y,z,X,Y,Z,r,col,k='p',end=r){
   const pt=new T.Vector3(X-x,Y-y,Z-z)
   const g=new T.CylinderGeometry(end,r,pt.length(),r>.02?12:8)
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),pt.normalize()))
   add(g,(x+X)/2,(y+Y)/2,(z+Z)/2,col,k)
 }
 function tube(points,r,col,k='m'){
   const path=new T.CatmullRomCurve3(points.map(t=>new T.Vector3(...t)))
   add(new T.TubeGeometry(path,points.length*3,r,8),0,0,0,col,k)
 }
 function torus(x,y,z,rad,thick,col,k='p',a=0){
   add(new T.TorusGeometry(rad,thick,7,32),x,y,z,col,k,a)
 }
 function turn(x,y,z,path,col,k='c',depth=1){
   add(new T.LatheGeometry(path.map(t=>new T.Vector2(...t)),36).scale(1,1,depth),x,y,z,col,k)
 }
 function cushion(x,y,z,w,h,d,col,a=0,b=0,r=0){
   const g=new T.SphereGeometry(1,24,16),v=g.attributes.position
   const f=t=>Math.sign(t)*Math.pow(Math.abs(t)<1e-6?0:Math.abs(t),.43)
   for(let i=0;i<v.count;i++){
     const X=f(v.getX(i)),Y=f(v.getY(i)),Z=f(v.getZ(i))
     const fold=Math.sin(X*16+Y*9)*Math.pow(Math.abs(X*Y),2)*.075
     v.setXYZ(i,X*w*.5,Y*h*.5,Z*d*(.5+fold))
   }
   g.computeVertexNormals()
   add(g,x,y,z,col,'f',a,b,r)
 }
 function done(){
   const root=new T.Group()
   for(const [k,list] of buckets){
     const model=new T.Mesh(mergeGeometries(list),finish(k))
     model.castShadow=k!=='g'&&k!=='e'
     model.receiveShadow=k!=='g'
     root.add(model)
   }
   return root
 }
 return {box,cylinder,disc,sphere,line,tube,torus,turn,cushion,done,add}
}

export function indoorModel(id,color){
 const entry=directory.get(id)
 if(!entry)throw new Error('Unknown interior item '+id)
 const C=color||entry.color,{w,d,h}=entry
 const {box:B,cylinder:K,disc:D,sphere:S,line:L,tube:U,torus:R,turn:Tn,cushion:P,done,add}=kit(id)
 const tone=(col,n)=>new T.Color(col).multiplyScalar(n)
 const soft=tone(C,.82)
 function legs(x,z,y,r,col,k='w',s=0){
   for(const i of signs)for(const j of signs)L(i*(x+s),0,j*(z+s),i*x,y,j*z,r*.8,col,k,r)
 }
 function drawer(x,y,z,width,height,col,k='w',pull=true){
   B(x,y,z,width-.007,height-.006,.027,col,k,.003)
   if(pull)B(x,y+height*.24,z+.025,Math.min(.19,width*.4),.012,.029,brass,'m',.005)
 }
 function cabinet(width,depth,height,col,n=3,rows=1,start=0,pull=true){
   B(0,start+.056,-.02,width-.086,.112,depth-.105,dark)
   const face=(height-.11)/rows
   B(0,start+.11+face*rows/2,-.023,width-.009,face*rows-.008,depth-.046,tone(col,.58),'w',.003)
   for(let i=0;i<n;i++)for(let j=0;j<rows;j++)drawer(-width/2+(i+.5)*width/n,start+.11+(j+.5)*face,depth/2-.034,width/n,face,col,'w',pull)
 }
 function fillbooks(x,y,z,n,height,step){
   const colors=[rust,cream,sea,'#626641',ash,'#dfcbae','#9b813f',cream,'#404947']
   for(let i=0;i<n;i++){
     const a=height*(.77+.23*Math.sin(i*7.9+x*8)**2),b=x+i*step
     B(b,y+a/2,z,step-.002,a,.157,colors[(i+Math.floor((y+2)*37))%colors.length],'p',0,0,0,0)
     B(b,y+a*.8,z+.079,step*.72,.006,.0025,brass,'m')
   }
 }
 function vase(x,y,z,r,col){
   Tn(x,y,z,[[0,0],[.7*r,0],[r,r*.53],[.96*r,r],[r*.46,r*1.45],[r*.39,r*1.82],[r*.27,r*1.82],[r*.25,r],[0,r]],col)
 }
 function tap(x,y,z,height=.22,reach=.155){
   const t=height/.22,metal=id==='faucet'?C:iron
   D(x,y+.054*t,z,.024,.108*t,metal,'m')
   U([[x,y+.08*t,z],[x,y+.17*t,z],[x,y+.202*t,z+reach*.25],[x,y+.202*t,z+reach*.72],[x,y+.184*t,z+reach],[x,y+.155*t,z+reach]],.012,metal)
   B(x,y+.103*t,z-.016,.029,.008,.05,metal,'m',.004,.17)
 }
 function handle(x,y,z,length,col=iron,vertical=false){
   B(x,y,z,vertical?.022:length,vertical?length:.022,.024,col,'m',.006)
   for(const i of signs)B(x+(vertical?0:i*length*.42),y+(vertical?i*length*.42:0),z-.017,.018,.018,.036,col,'m',.004)
 }
 function mirror(x,y,z,r,col){
   D(x,y,z,r,.03,col,'m',half)
   D(x,y,z+.017,r-.016,.006,'#c9d5d3','b',half)
   R(x,y,z+.011,r-.009,.008,col,'m')
 }
 function bowl(x,y,z,r,col){
   Tn(x,y,z,[[0,0],[r*.39,0],[r*.92,r*.35],[r,r*.52],[r*.92,r*.52],[r*.83,r*.41],[r*.32,r*.11],[0,r*.11]],col)
 }
 switch(id){
 case 'armchair':case 'sofa':case 'loveseat':{
   const arm=id==='armchair',leather=id==='loveseat',n=arm?1:2,z=d/2,side=arm?.12:.167,inner=w-2*side,seat=inner/n
   const k=leather?'c':'f'
   legs(w/2-.12,z-.13,.18,.034,nut,'w',.033)
   B(0,.21,0,w-.09,.18,d-.05,soft,k,.075)
   B(0,.487,-z+.116,w-.025,.55,.225,C,k,.094,-.06)
   for(const i of signs){
     B((w-side)/2*i,.396,.024,side,.471,d-.065,C,k,.075)
     B((w-side)/2*i,.553,.041,side+.006,.011,d-.19,soft,k,.004)
   }
   for(let i=0;i<n;i++){
     const x=seat*(i+.5-n/2)
     B(x,.38,.102,seat-.006,.18,d-.206,C,k,.082)
     B(x,.631,-z+.299,seat-.009,.438,.201,C,k,.078,-.16)
     if(leather)for(const j of [-1,0,1])D(x+j*.17,.65,-z+.4,.016,.011,soft,'c',half)
   }
   if(!arm){
     P(-inner/2+.22,.621,.007,.445,.426,.207,leather?cream:olive,-.25,.32,-.14)
     P(inner/2-.226,.583,-.006,.401,.403,.182,leather?olive:rust,-.26,-.37,.18)
     if(!leather)P(inner/2-.58,.552,.081,.495,.268,.197,ash,-.19,-.18,.12)
   }else P(0,.53,.021,.45,.214,.18,cream,-.21)
   break
 }
 case 'rocker':{
   for(const i of signs){
     for(let j=0;j<8;j++)L(.32*i,.014+.07*((j-4)/4)**2,(j-4)*.116,.32*i,.014+.07*((j-3)/4)**2,(j-3)*.116,.015,C,'w')
     L(i*.32,.04,-.21,i*.32,.61,.22,.023,C,'w')
     L(i*.32,.04,.24,i*.32,.53,-.23,.022,C,'w')
     L(i*.32,.545,-.269,i*.32,.601,.316,.029,C,'w')
     L(i*.29,.34,-.187,i*.29,.896,-.458,.025,C,'w')
   }
   B(0,.398,.111,.632,.118,.63,cream,'f',.051,-.13)
   for(let i=-8;i<=8;i++)L(i*.034,.359,-.19,i*.034,.877,-.45,.013,C,'w')
   L(-.30,.89,-.454,.30,.89,-.454,.029,C,'w')
   P(0,.574,-.176,.54,.35,.19,olive,-.44)
   break
 }
 case 'coffee':{
   for(const i of signs)K(.311*i,.174,0,.152,.163,.348,C,'w')
   add(new T.CylinderGeometry(.59,.584,.044,48).scale(1,1,.584),0,.368,0,C,'w')
   break
 }
 case 'sideboard':{
   legs(.86,.151,.128,.013,ink,'m')
   B(0,.29,-.013,w,.4,d-.033,C,'w',.009)
   for(let i=-1;i<=1;i++){
     B(i*.637,.288,.19,.63,.355,.02,soft,'w')
     for(let j=-12;j<=12;j++)B(i*.637+j*.0253,.288,.207,.017,.346,.015,C,'w')
     B(i*.637+.249,.352,.215,.013,.106,.015,brass,'m',.004)
   }
   break
 }
 case 'pantry':case 'bookcase':{
   const pantry=id==='pantry',start=pantry?.83:.069,n=pantry?2:5,step=(h-start-.033)/n
   if(pantry)cabinet(w,d,start,C,4)
   B(0,h/2,-d/2+.012,w,h,.024,soft,'w')
   for(const i of signs)B(i*(w-.032)/2,h/2,0,.032,h,d,C,'w')
   for(let i=0;i<=n;i++)B(0,start+i*step+.016,0,w-.059,.032,d,C,'w')
   if(!pantry){
     B(0,.055,0,w-.064,.11,d-.06,C,'w')
     B(.105,h/2,0,.032,h-.035,d-.02,C,'w')
     for(let i=0;i<n;i++){
       const y=start+i*step+.034
       if(i===2)vase(-.282,y,0,.15,cream)
       else fillbooks(-.536,y,.039,i===3?9:14,.298,.038)
       if(i%2===0)fillbooks(.17,y,.021,9,.28,.044)
       else bowl(.346,y,.015,.14,i===1?olive:rust)
     }
   }else{
    for(let i=-1;i<=1;i++){
      vase(.401*i,start+.034,0,.129,[rust,cream,sea][i+1])
      for(let j=0;j<3;j++)bowl(.404*i,start+step+.034+j*.052,0,.165-j*.005,cream)
    }
   }
   break
 }
 case 'throwpouf':
   Tn(0,0,0,[[0,0],[.208,0],[.257,.016],[.293,.062],[.3,.189],[.29,.306],[.26,.352],[.19,.374],[0,.38]],C,'f')
   R(0,.319,0,.282,.006,soft,'f',half)
   R(0,.057,0,.288,.005,soft,'f',half)
   break
 case 'sidetable':
   Tn(0,0,0,[[0,0],[.174,0],[.166,.03],[.063,.32],[.127,.484],[.23,.504],[.23,.54],[0,.54]],C,'s')
   break
 case 'stoolBench':
   legs(.482,.148,.371,.025,oak,'w')
   for(let j=-3;j<=3;j++)B(0,.111,j*.047,1.061,.024,.031,oak,'w',.004)
   B(0,.341,0,1.1,.057,.4,oak,'w',.011)
   B(0,.41,0,1.083,.1,.404,C,'f',.039)
   break
 case 'console':case 'nightstand':case 'dresser':case 'vanity':{
   const top=id==='vanity'?.75:h,start=top>.7&&id!=='dresser'?top-.17:.117,n=id==='dresser'?5:id==='nightstand'?2:1
   legs(w/2-.055,d/2-.055,start+.009,.022,id==='dresser'?brass:nut,id==='dresser'?'m':'w',.02)
   B(0,(top+start)/2,-.017,w,top-start,d-.034,soft,'w',.011)
   B(0,top-.012,0,w,.024,d,C,'w',.007)
   const face=(top-start-.035)/n
   for(let i=0;i<n;i++){
     const y=start+.008+(i+.5)*face
     if(id==='console'){
       for(const j of signs)drawer(w*j/4,y,d/2-.027,w/2-.01,face,C)
     }else{
       drawer(0,y,d/2-.027,w-.021,face,C,'w',false)
       S(0,y,d/2-.013,.033,.031,.024,brass,'m')
     }
   }
   if(id==='vanity'){
      B(0,.934,-.202,.07,.376,.028,brass,'m')
      mirror(0,1.12,-.169,.32,brass)
   }
   break
 }
 case 'single':case 'bed':{
   const n=id==='single'?1:2,iw=w-.09
   legs(w/2-.12,d/2-.141,.138,.037,nut)
   B(0,.222,0,w,.258,d,C,'f',.054)
   B(0,h/2,-d/2+.075,w,h,.15,C,'f',.067)
   for(let i=0;i<n*3;i++)B((i+.5-1.5*n)*(w-.054)/(3*n),.763,-d/2+.146,(w-.065)/(3*n)-.005,h-.45,.049,C,'f',.023)
   B(0,.445,.067,iw,.231,d-.178,cream,'f',.069)
   for(let j=0;j<n;j++){
     const x=(j-(n-1)/2)*iw*.475
     P(x,.66,-d/2+.421,Math.min(.836,iw-.16),.249,.489,white,-.29,.048*(j-.58))
     P(x,.653,-d/2+.632,Math.min(.64,iw-.23),.207,.334,n===1?olive:ash,-.26,-.04*(j+1))
   }
   B(0,.548,.361,w-.014,.176,d-.729,cream,'f',.078)
   B(0,.646,-.216,w-.017,.082,.336,white,'f',.039)
   B(0,.646,d/2-.334,w-.009,.062,.484,n===2?olive:C,'f',.024)
   for(let i=0;i<3;i++)B(0,.678,d/2-.513+i*.036,w-.052,.004,.012,'#d3bf96','f')
   for(const i of signs){
      B((w/2-.044)*i,.428,.364,.074,.32,d-.764,cream,'f',.035)
      B((w/2-.035)*i,.485,d/2-.334,.071,.377,.483,n===2?olive:C,'f',.032)
   }
   break
 }
 case 'wardrobe':
   cabinet(w,d,h,C,6,1,0,false)
   for(let i=0;i<6;i++){
    const x=(i-2.5)*.4
    for(const j of signs){
     B(x+j*.163,1.254,.286,.011,2.197,.012,C,'w')
     B(x,1.254+j*1.098,.286,.336,.011,.012,C,'w')
    }
    handle(x+(i%2?-1:1)*.119,1.15,.302,.612,brass,true)
   }
   break
 case 'crib':
   for(const i of signs){
    B(.633*i,h/2,0,.044,h,d,C,'w',.019)
    B(0,.885,.337*i,w-.055,.05,.046,C,'w',.015)
    for(let j=-8;j<=8;j++)D(j*.069,.601,.337*i,.011,.561,C,'w')
   }
   B(0,.31,0,1.23,.08,.72,C,'w')
   B(0,.407,0,1.21,.121,.633,cream,'f',.047)
   break
 case 'coat':
   D(0,.018,0,.217,.036,C,'w')
   K(0,.888,0,.024,.035,1.764,C,'w')
   for(let i=0;i<7;i++)L(0,1.456-i*.089,0,.25*Math.cos(i*2.4),1.69-i*.089,.25*Math.sin(i*2.4),.016,C,'w')
   break
 case 'dining':
   legs(.685,.28,.698,.049,C,'w',.089)
   B(0,.724,0,w,.052,d,C,'w',.024)
   for(const i of signs)B(0,.658,i*.294,1.394,.081,.036,soft,'w')
   break
 case 'chair':
   legs(.162,.148,.433,.022,C,'w',.044)
   B(0,.425,.018,.471,.061,.442,C,'w',.028)
   B(0,.459,.024,.464,.063,.429,cream,'f',.031)
   for(const i of signs)L(.186*i,.422,-.158,.203*i,.765,-.213,.019,C,'w')
   for(let i=-3;i<=3;i++)B(i*.065,.711,-.24+.009*i*i,.078,.153,.039,C,'w',.014,-.11,-i*.221)
   break
 case 'roundtable':
   K(0,.35,0,.166,.294,.70,nut,'w')
   D(0,.722,0,.6,.056,C,'s')
   break
 case 'barstool':
   legs(.096,.096,.707,.021,C,'w',.081)
   R(0,.275,0,.207,.011,brass,'m',half)
   D(0,.71,0,.205,.06,C,'w')
   break
 case 'island':
   cabinet(w-.078,d-.08,.866,C,3,3)
   for(const i of signs)B(i*(w/2-.023),.44,0,.046,.88,d,cream,'s',.004)
   B(0,.885,0,w,.05,d,cream,'s',.005)
   break

 case 'kitchen':case 'sink':case 'stove':case 'basin':{
   const basin=id==='basin',stove=id==='stove'
   const top=basin?.84:.88
   if(stove){
     B(0,.423,-.031,w-.015,.84,d-.063,C,'m',.008)
     B(0,.4,.247,.878,.565,.028,black,'c',.009)
     B(0,.399,.264,.733,.412,.012,'#2a2a28','b',.006)
     handle(0,.65,.29,.675)
     for(const i of signs){
       D(i*.317,.763,.261,.039,.044,iron,'m',half)
       B(i*.317,.778,.283,.004,.019,.003,ink)
     }
     B(0,.758,.253,.183,.069,.021,black,'c')
     B(0,.758,.265,.064,.014,.002,amber,'e')
   }else cabinet(w,d,top-.041,C,id==='kitchen'?3:2,id==='kitchen'?3:basin?2:1)
   if(id==='sink'){
     for(const i of signs){
       B(.366*i,.859,0,.168,.042,d,cream,'s',.003)
       B(0,.859,.239*i,.569,.042,.132,cream,'s',.003)
     }
     B(0,.849,0,.614,.012,.39,'#656761','m',.006)
     for(const i of signs){
       B(i*.301,.872,0,.04,.02,.389,iron,'m',.005)
       B(0,.872,.192*i,.605,.02,.042,iron,'m',.005)
     }
     D(0,.857,.029,.038,.004,black,'m')
     tap(0,.88,-.228,.319,.228)
   }else B(0,top-.021,0,w,.042,d,stove?black:cream,stove?'c':'s',.004)
   if(stove)for(const i of signs){
     D(.222*i,.893,0,.145,.027,dark,'m')
     D(.222*i,.906,0,.068,.022,black,'m')
     R(.222*i,.916,0,.142,.008,ink,'m',half)
     for(let j=0;j<6;j++){
       const a=j*pi/3
       B(.222*i+.136*Math.cos(a),.916,.136*Math.sin(a),.091,.028,.012,ink,'m',.004,0,-a)
     }
   }
   if(basin){
     Tn(0,.84,.042,[[0,0],[.191,0],[.278,.116],[.272,.128],[.251,.128],[.165,.024],[0,.023]],white,'c',.641)
     D(0,.864,.054,.029,.005,iron,'m')
     tap(0,.84,-.173,.25,.178)
   }
   break
 }
 case 'wallunit':
   B(0,.36,-.018,w,.72,d-.036,soft,'w')
   for(let i=-1;i<=1;i++)drawer(.598*i,.36,.165,.595,.72,C,'w',false)
   B(0,.014,.142,w-.08,.012,.018,amber,'e')
   break
 case 'toilet':
   Tn(0,0,.061,[[0,0],[.145,0],[.125,.153],[.136,.22],[.19,.335],[.19,.388],[.152,.388],[.105,.312],[0,.295]],C,'c',1.36)
   B(0,.456,-.236,w,.602,.225,C,'c',.066)
   B(0,.738,-.232,w,.046,.217,C,'c',.022)
   D(0,.766,-.23,.031,.008,iron,'m')
   S(0,.406,.074,.396,.065,.545,C,'c')
   break
 case 'shower':
   B(0,.035,0,.9,.07,.9,white,'s',.014)
   B(0,.071,0,.75,.008,.75,'#d6cec0','s',.004)
   D(0,.076,-.235,.041,.003,iron,'m')
   for(const i of signs){
     B(i*.438,1.072,0,.013,2,.88,mist,'g')
     B(i*.438,2.07,0,.025,.027,.9,C,'m')
     for(const j of signs)B(i*.438,1.04,j*.437,.024,2.08,.024,C,'m')
   }
   B(.214,1.068,.433,.431,1.98,.012,mist,'g')
   B(-.21,1.068,.417,.433,1.98,.012,mist,'g')
   B(0,2.074,.437,.898,.026,.024,C,'m')
   handle(.06,1.105,.448,.261,C,true)
   B(0,1.012,-.39,.27,.045,.113,C,'m',.019)
   L(0,1,-.391,0,2.128,-.391,.015,C,'m')
   L(0,2.125,-.391,0,2.125,-.04,.017,C,'m')
   D(0,2.095,-.04,.14,.036,C,'m')
   D(0,2.074,-.04,.124,.01,iron,'m')
   U([[-.081,.978,-.352],[-.095,.52,-.177],[.089,.409,-.176],[.108,1.074,-.307],[.108,1.382,-.291]],.009,iron)
   L(.108,1.333,-.29,.108,1.537,-.242,.024,C,'m')
   break
 case 'tub':
   Tn(0,0,0,[[0,0],[.573,0],[.621,.02],[.745,.397],[.812,.578],[.824,.607],[.813,.61],[.755,.607],[.727,.561],[.594,.192],[.534,.109],[.479,.086],[0,.086]],C,'c',.473)
   D(-.414,.089,0,.036,.006,iron,'m')
   break
 case 'mirror':
   mirror(0,.37,-.001,.37,C)
   break
 case 'faucet':tap(0,0,-.064);break
 case 'towelbar':
   for(const i of signs){
     D(i*.28,.55,-.042,.025,.019,C,'m',half)
     L(i*.28,.55,-.04,i*.28,.55,.028,.011,C,'m')
   }
   L(-.28,.55,.029,.28,.55,.029,.011,C,'m')
   B(0,.286,.032,.403,.571,.035,cream,'f',.015)
   for(const i of [.045,.07,.112])B(0,i,.049,.4,.011,.003,olive,'f')
   break
 case 'paper':
   B(0,.066,-.062,.173,.079,.022,C,'m',.007)
   for(const i of signs)B(.09*i,.067,-.019,.01,.022,.121,C,'m',.004)
   K(0,.061,.018,.059,.059,.127,cream,'f',0,0,half)
   L(-.092,.067,.021,.092,.067,.021,.012,C,'m')
   break
 case 'floorDrain':
   B(0,.004,0,w,.008,d,C,'m')
   for(let j=-4;j<=4;j++)B(0,.0086,.011*j,.092,.001,.006,black)
   break
 case 'knob':
   for(const i of signs)D(-.052,.061+i*.034,-.029,.026,.008,C,'m',half)
   B(-.052,.094,-.003,.018,.018,.052,C,'m')
   B(.009,.094,.024,.141,.02,.016,C,'m',.007)
   D(-.052,.028,-.024,.009,.005,ink,'m',half)
   break
 case 'switch':case 'outlet':case 'duplex':
   B(0,h/2,-.001,w,h,d-.003,C,'c',.004)
   for(const i of signs){
     if(id==='switch')B(i*.017,h/2,.005,.032,.063,.006,C,'c',.002,-.056)
     else if(id==='outlet'){
       B(i*.012,.055,.007,.004,.009,.002,ink)
       B(i*.013,.021,.007,.004,.01,.002,ink,'p',0,0,0,i*.51)
     }else{
       const y=h/2+i*.026
       D(0,y,.005,.021,.005,C,'p',half)
       D(0,y-.009,.008,.003,.001,ink,'p',half)
       for(const j of signs)B(.008*j,y+.005,.008,.0025,.009,.001,ink)
     }
   }
   if(id==='outlet')B(0,.037,.007,.004,.009,.002,ink)
   break
 case 'hooks':
   B(0,.057,-.03,w,.095,.026,C,'w',.011)
   for(let i=0;i<4;i++)L((i-1.5)*.137,.041,-.016,(i-1.5)*.137,.078,.035,.013,brass,'m')
   break
 case 'shelfbath':
   B(0,.011,0,w,.022,d,C,'m',.006)
   for(let i=-2;i<=2;i++){
     const y=.133+.039*Math.cos(i*1.4)
     D(i*.081,.021+y/2,0,.035,y,i%2?amber:cream,'c')
     D(i*.081,.034+y,0,.019,.029,ink)
   }
   break
 case 'tv':
   for(const i of signs)for(const j of signs)L(.529*i,.107,0,.586*i,.009,.121*j,.011,C,'m')
   B(0,.465,0,w,.83,.046,C,'p',.018)
   B(0,.47,.023,1.427,.8,.009,'#17232c','b',.004)
   B(0,.063,.024,.04,.006,.006,iron,'m')
   break
 case 'fridge':
   B(0,.924,-.054,.893,1.836,.61,soft,'m',.024)
   for(const i of signs){
     const x=i===1?.184:-.264
     B(x,.968,.265,i===1?.525:.366,1.803,.098,C,'m',.021)
     handle(-.08+.046*i,1.029,.344,1.092,iron,true)
   }
   B(-.285,1.188,.312,.214,.322,.017,ink,'b',.008)
   B(-.285,1.154,.32,.178,.218,.009,black)
   B(-.285,1.313,.324,.103,.016,.004,mist,'e')
   break
 case 'washer':case 'dryer':
   B(0,.426,-.027,.599,.848,.561,C,'c',.016)
   B(0,.756,.244,.578,.154,.034,C,'p',.008)
   B(.147,.754,.261,.209,.085,.006,black,'b',.002)
   B(.144,.754,.265,.081,.013,.003,mist,'e')
   D(-.027,.758,.272,.048,.032,iron,'m',half)
   B(-.183,.755,.262,.158,.083,.006,soft,'c',.003)
   D(0,.409,.268,.225,.045,iron,'m',half)
   D(0,.409,.287,.211,.034,ink,'c',half)
   D(0,.409,.302,.161,.014,id==='washer'?'#2b3c44':'#4a4542','b',half)
   R(0,.408,.302,.169,.008,soft,'m')
   B(0,.089,.254,.553,.004,.004,soft)
   break
 case 'ac':
   B(0,.165,-.008,w,.329,.224,C,'p',.049)
   B(0,.165,.078,w-.023,.25,.069,C,'c',.033)
   B(0,.044,.081,.90,.067,.053,ink,'p',.013)
   B(0,.039,.099,.9,.013,.061,C,'p',.004,.44)
   B(.374,.132,.113,.043,.019,.002,mist,'e')
   break
 case 'hood':
   B(0,.471,-.059,.329,.817,.291,C,'m',.011)
   B(0,.049,0,w,.098,d,C,'m',.011)
   B(0,.051,.213,w-.014,.077,.006,black,'b')
   for(const i of signs)B(i*.214,.002,0,.36,.005,.327,dark,'m')
   break
 case 'dishwasher':
   B(0,.431,-.038,.596,.838,.52,C,'m',.009)
   B(0,.477,.241,.594,.729,.063,C,'m',.013)
   B(0,.775,.276,.569,.091,.009,black,'b')
   handle(0,.664,.289,.48)
   break
 case 'microwave':
   B(0,.145,-.011,w,h,d-.029,C,'m',.02)
   B(-.041,.145,.174,.376,.248,.021,black,'c',.007)
   B(-.043,.145,.184,.304,.181,.012,'#313531','b',.005)
   for(const i of signs)D(.192,.128+i*.061,.182,.028,.026,iron,'m',half)
   break
 case 'espresso':
   B(0,.189,-.075,w,.378,.24,C,'c',.031)
   B(0,.307,.063,w,.165,.211,C,'c',.032)
   B(0,.031,0,w,.062,d,iron,'m',.017)
   for(let i=-7;i<=7;i++)B(i*.018,.061,.105,.009,.003,.133,dark)
   D(0,.303,.166,.056,.019,iron,'m',half)
   D(0,.303,.176,.045,.005,cream,'p',half)
   L(0,.304,.181,.026,.329,.181,.003,ink)
   for(const i of signs)D(i*.098,.31,.177,.021,.017,iron,'m',half)
   D(0,.209,.087,.061,.056,iron,'m')
   L(.014,.202,.113,.108,.202,.182,.013,ink)
   U([[-.108,.229,.096],[-.104,.141,.097],[-.129,.105,.119]],.007,iron)
   K(0,.113,.083,.046,.032,.097,cream,'c')
   break
 case 'kettle':
   D(0,.014,0,.086,.028,ink)
   K(0,.122,0,.069,.086,.202,C,'c')
   D(0,.232,0,.07,.019,iron,'m')
   D(0,.25,0,.018,.02,ink)
   U([[.06,.208,0],[.108,.17,0],[.107,.08,0],[.081,.062,0]],.011,ink)
   L(-.059,.144,0,-.114,.222,0,.031,C,'c',.016)
   break
 case 'cooker':
   B(0,.104,0,w,.208,d,C,'c',.074)
   B(0,.204,0,w-.002,.072,d-.002,ink,'c',.034)
   B(0,.233,.013,.21,.019,.224,black,'b',.009)
   B(0,.156,.168,.078,.031,.008,iron,'m',.003)
   break
 case 'toaster':
   B(0,.095,0,w,.19,d,C,'c',.047)
   B(0,.181,0,.234,.027,.14,iron,'m',.012)
   for(const i of signs)B(0,.194,i*.033,.198,.004,.038,black)
   break
 case 'waterheater':
   K(0,.309,0,.228,.228,.821,C,'c',0,0,half)
   for(const i of signs){
     K(.415*i,.309,0,.222,.222,.039,iron,'m',0,0,half)
     D(.057*i,.071,0,.018,.142,i<0?'#a35442':sea,'m')
   }
   B(0,.304,.224,.209,.099,.013,black,'b',.006)
   break
 case 'robot':
   D(0,.041,0,.175,.082,C,'c')
   D(0,.041,0,.1754,.046,ink)
   D(0,.09,-.06,.046,.028,soft,'c')
   break
 case 'fan':
   D(0,.018,0,.19,.036,C)
   D(0,.48,0,.018,.921,C,'m')
   D(0,.965,-.038,.071,.226,C,'c',half)
   for(let i=0;i<6;i++)R(0,.965,.082,.04+i*.034,.0035,C,'m')
   for(let i=0;i<18;i++)L(0,.965,.088,.208*Math.cos(i*pi/9),.965+.208*Math.sin(i*pi/9),.088,.002,C,'m')
   for(let i=0;i<5;i++){
     const a=i*2*pi/5
     S(.097*Math.cos(a),.965+.097*Math.sin(a),.04,.204,.087,.02,soft,'p',-.26,0,a-.22)
   }
   D(0,.965,.084,.047,.019,C,'c',half)
   break
 case 'purifier':
   B(0,.32,0,w,h,d,C,'p',.032)
   D(0,.639,0,.103,.004,ink,'m')
   D(0,.433,.14,.041,.005,black,'b',half)
   for(let i=0;i<20;i++)B(0,.056+.013*i,.138,.213,.005,.004,soft)
   break

 case 'pendant':
   D(0,.591,0,.006,.469,ink,'m')
   D(0,.846,0,.071,.028,C,'m')
   K(0,.331,0,.048,.064,.077,brass,'m')
   for(let i=0;i<3;i++){
     const y=.064+.074*i, rad=.13+.071*i
     K(0,y+.046,0,rad*.44,rad+.007,.091,C,'m')
     D(0,y,0,rad,.006,cream,'e')
   }
   S(0,.05,0,.137,.10,.137,amber,'e')
   break
 case 'floorlamp':
   K(0,.026,0,.169,.184,.052,nut,'w')
   D(0,.724,0,.014,1.406,brass,'m')
   S(0,1.395,0,.134,.136,.134,amber,'e')
   Tn(0,1.362,0,[[.193,0],[.213,0],[.215,.074],[.206,.133],[.169,.207],[.111,.25],[.043,.276],[0,.278]],C,'f')
   D(0,1.365,0,.203,.004,cream,'e')
   R(0,1.369,0,.209,.006,brass,'m',half)
   break
 case 'deskLamp':
   Tn(0,0,0,[[0,0],[.071,0],[.098,.041],[.111,.106],[.101,.163],[.054,.197],[.033,.219],[.033,.263],[0,.263]],C)
   D(0,.275,0,.015,.084,brass,'m')
   K(0,.365,0,.105,.155,.19,cream,'f')
   D(0,.27,0,.154,.005,amber,'e')
   D(0,.461,0,.099,.003,cream,'e')
   break
 case 'wallLamp':
   D(0,.083,-.107,.083,.036,C,'m',half)
   L(0,.067,-.107,0,.068,.034,.013,C,'m')
   D(0,.103,.034,.019,.069,C,'m')
   S(0,.207,.034,.179,.179,.179,cream,'e')
   break
 case 'spot':
   D(0,.076,0,.06,.148,C,'m')
   D(0,.004,0,.049,.008,cream,'e')
   break
 case 'ceilingLight':
   D(0,.063,0,.245,.058,C,'m')
   D(0,.022,0,.238,.044,white,'e')
   break
 case 'chandelier':
   D(0,.9,0,.077,.02,C,'m')
   D(0,.55,0,.011,.708,C,'m')
   D(0,.189,0,.048,.071,C,'m')
   for(let i=0;i<6;i++){
     const a=i*pi/3,x=.488*Math.cos(a),z=.205*Math.sin(a)
     L(0,.189,0,x,.189,z,.009,C,'m')
     D(x,.151,z,.018,.074,C,'m')
     S(x,.086,z,.172,.172,.172,white,'e')
   }
   break
 case 'rug':case 'runner':{
   const long=id==='rug',width=long?w-.134:w-.072,edge=long?.108:.043
   B(0,h*.4,0,width,h*.8,d,C,'f',.007)
   for(const i of signs){
     for(let j=0;j<2;j++){
       const pad=edge*.7+j*edge*.32,thick=edge*(j?.072:.18)
       B(0,h*.865,i*(d/2-pad),width-2*pad+thick,h*.123,thick,cream,'f')
       B(i*(width/2-pad),h*.865,0,thick,h*.123,d-2*pad,cream,'f')
     }
     const n=long?66:25
     for(let j=0;j<n;j++){
       B(i*(w+width-.009)/4,h*.29,d*((j+.5)/n-.5),.5*(w-width),h*.347,d/n*.683,cream,'f')
     }
   }
   const rows=long?3:1,sz=long?.128:.103
   for(let i=0;i<5;i++)for(let j=0;j<rows;j++){
     const x=(i-2)*(width*.16),z=(j-(rows-1)*.5)*d*.26
     B(x,h*.866,z,sz,h*.134,sz,soft,'f',0,0,pi/4)
     B(x,h*.96,z,sz*.62,h*.077,sz*.62,cream,'f',0,0,pi/4)
   }
   break
 }
 case 'art':case 'canvas':{
   const frame=id==='art'?nut:ash
   B(0,h/2,-.006,w-.023,h-.023,d-.021,'#f4e6ca','f')
   for(const i of signs){
     B(i*(w-.02)/2,h/2,0,.02,h,d,frame,'w',.003)
     B(0,(i+1)*(h-.02)/2+.01,0,w-.039,.02,d,frame,'w',.003)
   }
   if(id==='art'){
     D(.197,.579,.012,.181,.003,C,'p',half)
     const paths=[
       [[-.616,.352],[-.526,.377],[-.378,.496],[-.276,.526],[-.12,.561],[.031,.52],[.297,.371],[.616,.26]],
       [[-.616,.237],[-.38,.303],[-.21,.314],[.061,.35],[.23,.46],[.4,.475],[.616,.541]],
       [[-.616,.166],[-.499,.186],[-.308,.166],[-.12,.214],[.122,.288],[.284,.297],[.45,.219],[.616,.204]],
       [[-.616,.131],[-.37,.105],[-.126,.077],[.106,.084],[.461,.147],[.616,.187]]
     ]
     paths.forEach((path,j)=>{
       const curve=new T.Shape()
       curve.moveTo(-.616,.022)
       curve.lineTo(.616,.022)
       for(const [x,y] of path.slice().reverse())curve.lineTo(x,y)
       curve.closePath()
       add(new T.ShapeGeometry(curve),0,0,.014+j*.001,[rose,'#a3a380','#57706a',sea][j])
     })
   }else{
     for(let j=0;j<6;j++){
       const rad=.246-j*.034,col=[C,cream,rust,cream,nut,cream][j]
       D(0,.468,.009+j*.001,rad,.001,col,'p',half)
       B(0,.314,.009+j*.001,rad*2,.31,.001,col)
     }
     D(0,.264,.017,.056,.002,brass,'p',half)
   }
   break
 }
 case 'curtain':{
   L(-1.185,2.587,-.048,1.185,2.587,-.048,.018,brass,'m')
   for(const i of signs){
     const cloth=new T.PlaneGeometry(1,1,60,10),p=cloth.attributes.position
     for(let j=0;j<p.count;j++){
       const u=p.getX(j)+.5,t=.5-p.getY(j),phase=(u*6+.09*Math.sin(t*4.87+u*7))*pi*2
       const x=i*(1.17-u*(.56-.17*Math.sin(t*2.78))),z=.065*Math.sin(phase)-.014
       p.setXYZ(j,x,2.56-t*2.54+.011*Math.cos(phase),z)
     }
     cloth.computeVertexNormals()
     add(cloth,0,0,0,C,'f')
     const rev=cloth.clone()
     for(let k=0;k<rev.index.count;k+=3){
       const a=rev.index.array[k]
       rev.index.array[k]=rev.index.array[k+1];rev.index.array[k+1]=a
     }
     rev.computeVertexNormals()
     add(rev,0,0,0,C,'f')
     for(let j=0;j<7;j++)L(i*(1.167-j*.09),2.531,-.021,i*(1.167-j*.09),2.587,-.047,.009,C,'f')
   }
   break
 }
 case 'vase':
   vase(0,0,0,.091,C)
   for(let i=0;i<5;i++){
     const dx=Math.cos(i*2.39)*.098,dz=Math.sin(i*2.39)*.085,H=.428-.044*(i%3)
     L(0,.109,0,dx,H,dz,.003,olive)
     for(let j=0;j<4;j++){
       const t=.51+j*.126
       S(dx*t+.016*((j%2)*2-1),.124+(H-.119)*t,dz*t,.031,.057,.013,i%2?olive:'#93a062','p',0,i*.53,j%2?.65:-.65)
     }
   }
   break
 case 'clock':
   D(0,.195,0,.195,.047,C,'w',half)
   D(0,.195,.018,.174,.011,cream,'p',half)
   for(let j=0;j<12;j++)B(.149*Math.cos(j*pi/6),.195+.149*Math.sin(j*pi/6),.024,.016,.004,.001,C,'w',0,0,0,j*pi/6)
   L(0,.195,.025,-.086,.252,.025,.006,ink)
   L(0,.195,.025,.113,.257,.025,.004,ink)
   D(0,.195,.028,.013,.009,brass,'m',half)
   break
 case 'blinds':
   B(0,1.478,0,w,.064,.073,C,'w')
   for(let i=0;i<31;i++)B(0,.021+i*.047,0,w-.014,.006,.058,C,'w',0,.54)
   for(const i of signs)D(.614*i,.722,.031,.006,1.444,cream)
   break
 case 'books':
   for(let i=0;i<3;i++){
     const a=.115*i-.042,ww=.284-.026*i,depth=.205-.017*i
     B(0,.013+.025*i,0,ww,.024,depth,[C,cream,rust][i],'p',.002,0,a)
     B(0,.013+.025*i,0,ww-.006,.018,depth+.0004,cream,'p',0,0,a)
   }
   break
 case 'tray':
   B(0,.014,0,w,.028,d,C,'w',.013)
   for(const i of signs)B(.212*i,.034,0,.014,.045,d,C,'w',.004)
   for(let i=0;i<2;i++)K(.092,.064,.063*(i*2-1),.045,.032,.072,cream,'c')
   S(-.081,.095,0,.166,.127,.159,cream,'c')
   D(-.081,.154,0,.05,.014,cream,'c')
   D(-.081,.17,0,.014,.02,brass,'m')
   L(-.043,.066,0,.022,.124,0,.02,cream,'c',.013)
   R(-.164,.098,0,.037,.007,brass,'m')
   break
 case 'shelf':
   B(0,.021,0,w,.042,d,C,'w',.008)
   fillbooks(-.351,.042,0,9,.276,.032)
   vase(.259,.042,0,.098,olive)
   break
 case 'basket':
   Tn(0,0,0,[[0,0],[.156,0],[.205,.307],[.196,.326],[.182,.322],[.151,.055],[0,.023]],C,'f')
   for(let j=0;j<15;j++)R(0,.018+j*.021,0,.157+.0033*j,.0065,soft,'f',half)
   for(const i of signs)U([[.161*i,.319,-.082],[.17*i,.407,.001],[.161*i,.319,.082]],.012,C,'f')
   break
 default:throw new Error('Missing geometry for '+id)
 }
 const result=done()
 // Include upholstery, protruding pulls and splayed feet in the declared footprint.
 // Transform vertex data once so scene placement and thumbnail code can assume unit scale.
 const bounds=new T.Box3().setFromObject(result)
 const mid=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
 for(const part of result.children){
   part.geometry.translate(-mid.x,-bounds.min.y,-mid.z).scale(w/size.x,h/size.y,d/size.z)
 }
 result.name=entry.name
 return result
}
