import {makeHome,item,addRoom} from './home.js'
import {sku} from './catalog.js'

// Drawn in metres on a local NW origin. Rooms are wall-centre rectangles
// [use,west,north,east,south,name]. +Z is south. Shared walls are owned by
// the first space built, so openings are always installed after the shell.
const plans=[
  {
    name:'晨光里',style:'紧凑竖厅 · 两房一卫',
    note:'客餐厅中置，南面连接晾晒阳台。厨房和明卫集中在西侧，卧室靠东，起居和休息各得其所。',
    insulation:'外墙岩棉保温 · 断桥铝中空玻璃',palette:['oak','sage','porcelain','#ddd3bb','#87977c'],
    rooms:[
      ['L',2.25,0,5.85,7,'客餐厅'],['M',5.85,3,9.25,7,'南向主卧'],['S',5.85,0,9.25,3,'次卧'],
      ['K',0,0,2.25,3,'厨房'],['B',0,3,2.25,5.4,'明卫'],['T',2.25,7,5.85,8.5,'生活阳台']
    ],
    openings:[
      ['entry',3.1,0],['sash',4.85,0],['door',2.25,2.32],['door',2.25,3.66],
      ['door',5.85,2.32],['door',5.85,3.66],['slider',4.05,7],['window',7.55,7],
      ['window',7.55,0],['sash',1.15,0],['bathWindow',0,4.22]
    ],
    arrange({lounge,dine}) {
      lounge(2.25,5.55,90,3.6,true)
      dine(4.35,1.27,0,true)
    }
  },
  {
    name:'晴窗三叠',style:'三开间朝南 · 两房一卫',
    note:'两间卧室与起居室都朝南，主卧与客厅共享八米长阳台。北面餐厅衔接独立厨房和入户区。',
    insulation:'外墙连续保温 · 南窗中空 Low-E 玻璃',palette:['ash','sand','terrazzo','#e8d7c2','#af7659'],
    rooms:[
      ['D',2.6,0,9.5,3,'餐厅与玄关'],['L',3.8,3,8.15,7.2,'南向客厅'],
      ['M',0,3,3.8,7.2,'主卧'],['S',8.15,3,11.5,7.2,'儿童房'],
      ['K',0,0,2.6,3,'厨房'],['B',9.5,0,11.5,3,'卫生间'],['T',0,7.2,8.15,8.8,'双开长阳台']
    ],
    openings:[
      ['entry',8.42,0],['bay',5.48,0],['door',2.6,1.58],['door',9.5,1.58],
      ['door',3.2,3],['slider',5.99,3],['door',8.8,3],['window',1.3,0],['bathWindow',10.52,0],
      ['slider',1.9,7.2],['slider',6,7.2],['window',9.85,7.2]
    ],
    arrange({lounge,dine,put}) {
      lounge(3.8,5.14,90,4.35)
      dine(5.45,1.39,0)
      put('stoolBench',7.23,.34)
      put('hooks',7.23,.15)
      put('runner',8.43,1.03,90)
    }
  },
  {
    name:'南岸横厅',style:'宽景横厅 · 三房两卫',
    note:'八米四宽横厅将客厅和餐厅沿南面展开。套房保留独立卫浴，北侧两间次卧可分别做儿童房和客房。',
    insulation:'岩棉外保温 · 南向双层低辐射玻璃',palette:['oak','blue','marble','#d8d5ca','#67838b'],
    rooms:[
      ['H',2.4,3,12.2,4.95,'入户走廊'],['M',0,4.95,3.8,8.85,'主卧套房'],['L',3.8,4.95,12.2,8.85,'景观横厅'],
      ['S',0,0,3.35,3,'客卧'],['S',3.35,0,6.65,3,'儿童房'],['B',6.65,0,8.75,3,'公卫'],
      ['B',0,3,2.4,4.95,'主卫'],['K',8.75,0,12.2,3,'独立中厨'],['T',3.8,8.85,8.1,10.35,'休闲阳台']
    ],
    openings:[
      ['entry',12.2,3.85],['door',2.85,3],['door',5.45,3],['door',7.55,3],['french',10.45,3],
      ['door',3.1,4.95],['passage',5.65,4.95],['slider',10.35,4.95],['door',1.56,4.95],
      ['window',1.6,0],['window',5,0],['bathWindow',7.68,0],['bay',10.5,0],
      ['bathWindow',0,3.82],['fullWindow',1.9,8.85],['slider',5.95,8.85],['fullWindow',10.25,8.85]
    ],
    arrange({lounge,dine,put}) {
      lounge(3.8,6.92,90,4.25)
      dine(10.11,6.7,90)
      put('pantry',11.88,6.75,-90)
      put('console',8.1,4.66,180)
      put('bouquet',8.1,4.66,180,.82)
    }
  },
  {
    name:'四叶庭',style:'四叶草 · 四房两卫',
    note:'四间卧室分居四角，围绕中部客餐厅布置。主卧带步入式衣帽间，北面入户后可直接进入餐区。',
    insulation:'外墙石墨聚苯板 · 断桥铝三玻两腔',palette:['elm','white','travertine','#ceaf82','#9e684b'],
    rooms:[
      ['L',3.5,2.35,9.1,9.8,'中心客餐厅'],['K',3.5,0,6.65,2.35,'北厨'],['E',6.65,0,9.1,2.35,'玄关'],
      ['S',0,0,3.5,3.8,'书卧'],['S',9.1,0,12.6,3.8,'儿童房'],['S',0,5.8,3.5,9.8,'长辈房'],
      ['M',9.1,5.8,12.6,9.8,'东南主卧'],['B',0,3.8,3.5,5.8,'公卫'],
      ['B',10.5,3.8,12.6,5.8,'主卫'],['C',9.1,3.8,10.5,5.8,'衣帽间'],
      ['T',3.5,9.8,9.1,11.55,'南阳台']
    ],
    openings:[
      ['entry',7.85,0],['passage',7.85,2.35],['french',5.05,2.35],['bay',5.1,0],
      ['door',3.5,3.1],['door',9.1,3.1],['door',3.5,6.4],['door',9.1,4.82],['door',3.5,4.92],
      ['door',9.8,5.8],['door',11.15,5.8],['bathWindow',0,4.8],['bathWindow',12.6,4.8],
      ['window',1.7,0],['window',10.8,0],['window',1.7,9.8],['slider',6.28,9.8],['fullWindow',10.85,9.8]
    ],
    arrange({lounge,dine,put}) {
      lounge(3.5,8.23,90,5.6)
      dine(6.22,4.68,0)
      put('armchair',7.72,7.03,-52)
      put('floorlamp',8.62,6.34)
    }
  },
  {
    name:'岛屿日常',style:'开放 LDK · 两房一卫',
    note:'开放式厨房、餐桌与客厅共用同一片空间，中岛可以围坐。南露台留作小花园，主卧另有东向家政阳台。',
    insulation:'外墙保温砂浆 · 客厅大窗采用 Low-E 中空玻璃',palette:['ash','forest','slate','#ad7253','#708168'],
    rooms:[
      ['L',0,0,7,8.15,'客餐厨一体厅'],['M',7,4.25,11.1,8.15,'主卧'],['B',7,2.15,9.4,4.25,'卫生间'],
      ['H',7,0,9.4,2.15,'书廊'],['S',9.4,0,12.8,4.25,'书房兼客卧'],
      ['T',0,8.15,7,10.45,'花园露台'],['T',11.1,4.25,12.8,8.15,'家政阳台']
    ],
    openings:[
      ['entry',6.05,0],['bay',2.32,0],['passage',7,1.15],['door',7,3.26],['door',7,4.99],
      ['door',9.4,1.15],['window',11.1,0],['window',9,8.15],['french',11.1,6.4],
      ['slider',2.19,8.15],['fullWindow',5.28,8.15],['window',0,2.54],['sash',8.22,0]
    ],
    arrange({lounge,dine,put}) {
      lounge(0,6.06,90,4.02)
      dine(5.33,3.58,90,true)
      put('fridge',.6,.47)
      put('sink',1.51,.42)
      put('kitchen',2.87,.42)
      put('kettle',2.31,.38)
      put('espresso',3.35,.38)
      put('stove',4.23,.42)
      put('hood',4.23,.33)
      put('island',2.27,2.35)
      put('pendant',2.27,2.35)
      put('barstool',1.8,3.03,180)
      put('barstool',2.74,3.03,180)
      put('armchair',5.57,6.64,-125)
      put('floorlamp',6.27,6.92)
      put('pot',6.46,7.6)
    }
  },
  {
    name:'并蒂兰庭',style:'双套房 · 两房两卫加书房',
    note:'两套朝南的卧室分列东西两翼，各配独立卫浴与更衣区。书房面北，走出书房就是开阔的家庭起居厅。',
    insulation:'外墙复合保温 · 双层中空玻璃与保温窗框',palette:['walnut','sand','marble','#e2ceac','#76513e'],
    rooms:[
      ['L',4,0,10.2,8.35,'家庭起居厅'],['M',0,4.3,4,8.35,'西套房'],['M',10.2,4.3,14.2,8.35,'东套房'],
      ['B',0,2.25,2.4,4.3,'西套卫浴'],['B',11.8,2.25,14.2,4.3,'东套卫浴'],
      ['C',2.4,2.25,4,4.3,'西更衣区'],['C',10.2,2.25,11.8,4.3,'东更衣区'],
      ['O',0,0,4,2.25,'北书房'],['K',10.2,0,14.2,2.25,'厨房'],['T',4,8.35,10.2,10.15,'景观阳台']
    ],
    openings:[
      ['entry',5,0],['fullWindow',8,0],['passage',4,1.15],['french',10.2,1.15],
      ['door',4,3.3],['door',10.2,3.3],['door',3.2,4.3],['door',11,4.3],
      ['door',1.67,4.3],['door',12.53,4.3],['bathWindow',0,3.22],['bathWindow',14.2,3.22],
      ['window',1.95,0],['bay',12.15,0],['fullWindow',2,8.35],['fullWindow',12.2,8.35],
      ['slider',5.68,8.35],['slider',8.52,8.35]
    ],
    arrange({lounge,dine,put}) {
      lounge(10.2,6.22,-90,6.2)
      dine(7.52,2.13,0)
      put('armchair',6.37,4.75,42)
      put('sidetable',5.49,4.79)
      put('floorlamp',5.06,4.22)
      put('runner',5.24,1.15,90)
    }
  },
  {
    name:'北棠小筑',style:'方正三房 · 三房一卫',
    note:'方正平面用中间一排空间串起三间卧室。餐厅挨着厨房，卫浴靠西开窗，南侧宽客厅留出亲子活动区。',
    insulation:'岩棉外墙保温 · 断桥铝双层玻璃',palette:['oak','claypaint','cement','#d2c4a4','#a56a52'],
    rooms:[
      ['H',1.95,3.1,6.3,5.4,'家庭门厅'],['D',6.3,3.1,9.65,5.4,'餐厅'],
      ['S',0,0,3.15,3.1,'西北次卧'],['S',3.15,0,6.3,3.1,'儿童房'],['K',6.3,0,9.65,3.1,'厨房'],
      ['B',0,3.1,1.95,5.4,'卫生间'],['M',0,5.4,3.9,9.45,'主卧'],['L',3.9,5.4,9.65,9.45,'客厅'],
      ['T',3.9,9.45,9.65,10.9,'南向阳台']
    ],
    openings:[
      ['entry',9.65,4.25],['passage',6.3,4.25],['door',2.52,3.1],['door',4.27,3.1],['door',8.96,3.1],
      ['door',1.95,4.22],['door',3.1,5.4],['passage',5.16,5.4],['door',8.96,5.4],
      ['window',1.54,0],['window',4.75,0],['bay',8.02,0],['bathWindow',0,4.3],
      ['fullWindow',1.94,9.45],['slider',5.55,9.45],['window',8.2,9.45]
    ],
    arrange({lounge,dine,put}) {
      lounge(3.9,7.44,90,5.75)
      dine(7.79,4.25,0)
      put('throwpouf',7.11,6.18)
      put('pot',8.97,8.95)
      put('basket',7.74,8.54)
    }
  },
  {
    name:'江畔云邸',style:'改善大平层 · 三房三卫加书房',
    note:'近八米横厅外接深露台，主卧自带更衣间。访客从独立门厅进入书房，两侧卧室各有自己的休息区域。',
    insulation:'连续外保温 · 露台隔热断桥 · 三层中空玻璃',palette:['walnut','plaster','travertine','#e4e0d6','#82694c'],
    rooms:[
      ['H',4.4,3.25,13.8,5.5,'艺术长廊'],['M',0,5.5,4.4,10.2,'主卧套房'],
      ['L',4.4,5.5,12.3,10.2,'江景客餐厅'],['S',12.3,5.5,16.5,10.2,'长辈套房'],
      ['B',0,3.25,2.7,5.5,'主卫'],['C',2.7,3.25,4.4,5.5,'衣帽间'],['B',13.8,3.25,16.5,5.5,'次卫'],
      ['O',0,0,4.4,3.25,'会客书房'],['E',4.4,0,7.1,3.25,'独立门厅'],['K',7.1,0,10.5,3.25,'中厨'],
      ['S',12.65,0,16.5,3.25,'次卧'],['B',10.5,0,12.65,3.25,'客卫'],['T',4.4,10.2,12.3,12.95,'露天花园']
    ],
    openings:[
      ['entry',5.75,0],['french',4.4,1.66],['passage',5.75,3.25],['slider',8.8,3.25],
      ['door',11.25,3.25],['door',13.22,3.25],['door',4.4,4.43],['door',3.58,5.5],
      ['door',1.88,5.5],['passage',6.42,5.5],['slider',10.25,5.5],['door',13.1,5.5],['door',14.62,5.5],
      ['window',2.16,0],['bay',8.8,0],['window',14.6,0],['bathWindow',11.58,0],['bathWindow',0,4.34],['bathWindow',16.5,4.34],
      ['fullWindow',2.22,10.2],['slider',6.43,10.2],['slider',10.35,10.2],['fullWindow',14.44,10.2]
    ],
    arrange({lounge,dine,put}) {
      lounge(4.4,7.98,90,4.28)
      dine(10.38,7.92,90)
      put('pantry',11.97,7.91,-90)
      put('console',8.27,5.21,180)
      put('bouquet',8.27,5.21,180,.82)
      put('art',8.27,5.36,180,1.35)
      put('bench',8.2,12.34,180)
      put('flowers',9.57,12.23)
    }
  },
  {
    name:'斜阳入户',style:'错落边厅 · 三房一卫',
    note:'东西两翼前后错开，厨房独占东北转角。纵向客餐厅朝南，客厅与主卧共用一条种满花草的长阳台。',
    insulation:'珍珠岩复合保温 · 凸角处连续保温 · 中空玻璃',palette:['parquet','sage','porcelain','#d8c5a2','#6d7a57'],
    rooms:[
      ['L',3.9,1,8.4,8.6,'客餐厅'],['M',0,4.2,3.9,8.6,'主卧'],['S',0,1,3.9,4.2,'儿童房'],
      ['K',8.4,0,11.6,3.3,'转角厨房'],['B',8.4,3.3,11.6,5.5,'明卫'],['S',8.4,5.5,11.6,9.25,'东南次卧'],
      ['T',0,8.6,8.4,10.18,'种植阳台']
    ],
    openings:[
      ['entry',4.78,1],['window',6.98,1],['door',3.9,3.42],['door',3.9,4.92],
      ['door',8.4,2.16],['door',8.4,4.39],['door',8.4,6.05],['window',1.85,1],
      ['bay',10.03,0],['bathWindow',11.6,4.39],['slider',1.98,8.6],['slider',6.18,8.6],['window',10,9.25]
    ],
    arrange({lounge,dine,put}) {
      lounge(3.9,7.02,90,4.5,false,-.49)
      dine(6.32,3.15,90,true)
      put('pot',7.83,5.24)
      put('flowers',3.95,9.58)
      put('reed',4.95,9.6)
    }
  },
  {
    name:'云上南庭',style:'双厅围合 · 五房三卫',
    note:'两翼卧室向南延伸，围成内凹式露台。客厅与家庭阅读室分置南北，双套房方便三代人一起生活。',
    insulation:'外墙岩棉 · 露台保温层 · 断桥铝三层 Low-E 玻璃',palette:['oak','sand','terrazzo','#d7c6ac','#855c49'],
    rooms:[
      ['H',2.5,3.6,15.9,5.65,'家庭长廊'],['M',0,5.65,4.35,11.5,'西主卧'],['L',4.35,5.65,10.9,9.7,'起居厅'],
      ['S',10.9,5.65,14.25,9.7,'儿童房'],['M',14.25,5.65,18.4,11.5,'东主卧'],
      ['B',0,3.6,2.5,5.65,'西主卫'],['B',15.9,3.6,18.4,5.65,'东主卫'],
      ['S',0,0,3.65,3.6,'西北客房'],['B',3.65,0,5.95,3.6,'公卫'],['K',5.95,0,9.95,3.6,'厨房'],
      ['D',9.95,0,14.65,3.6,'餐厅与玄关'],['S',14.65,0,18.4,3.6,'阅读室兼客卧'],
      ['T',4.35,9.7,14.25,11.5,'内凹露台']
    ],
    openings:[
      ['entry',13.82,0],['door',3.04,3.6],['door',4.69,3.6],['slider',7.95,3.6],['passage',13.68,3.6],
      ['door',15.29,3.6],['french',9.95,1.8],['door',3.33,5.65],['door',1.56,5.65],
      ['passage',6.99,5.65],['passage',9.75,5.65],['door',11.75,5.65],['door',15.15,5.65],['door',16.9,5.65],
      ['window',1.8,0],['bathWindow',4.77,0],['bay',7.92,0],['window',11.55,0],['window',16.6,0],
      ['bathWindow',0,4.6],['bathWindow',18.4,4.6],['fullWindow',2.18,11.5],['slider',6.14,9.7],
      ['fullWindow',9.1,9.7],['window',12.62,9.7],['fullWindow',16.33,11.5]
    ],
    arrange({lounge,dine,put}) {
      lounge(4.35,7.78,90,6.55)
      dine(11.98,1.81,90)
      put('armchair',8.83,7.23,-54)
      put('floorlamp',8.42,6.43)
      put('console',8.36,5.34,180)
      put('vase',8.36,5.34,180,.82)
      put('runner',13.81,1.24,90)
      put('bench',10.05,10.82,180)
      put('flowers',11.51,10.78)
    }
  }
]

const round=x=>Math.round(x*1000)/1000
const {abs,min,max}=Math
const directions=[0,90,180,-90]
const flatItems=new Set(['runner','rug','floorDrain','tray','books','carpet'])
function offset(x,z,a,u,v) {
  const t=a*Math.PI/180,cos=Math.cos(t),sin=Math.sin(t)
  return [round(x+u*cos+v*sin),round(z+v*cos-u*sin)]
}
function box(o) {
  const p=sku[o.id], turn=abs(o.a)%180===90, k=o.scale||1, y=o.y??p.base??0
  return {id:o.id,x:o.x,z:o.z,w:(turn?p.d:p.w)*k/2,d:(turn?p.w:p.d)*k/2,y,t:y+p.h*k}
}
function intersects(a,b,gap=.01) {
  return abs(a.x-b.x)<a.w+b.w+gap&&abs(a.z-b.z)<a.d+b.d+gap&&a.y<b.t-.005&&b.y<a.t-.005
}
function inside(r,a,clear=.086) {
  return a.x-a.w>=r.x+clear&&a.x+a.w<=r.b-clear&&a.z-a.d>=r.z+clear&&a.z+a.d<=r.c-clear
}
function along(o,id,u,v,y,color) {
  const [x,z]=offset(o.x,o.z,o.a,u,v)
  return {id,x,z,a:o.a,y,color}
}
function wall(s,r) {
  // Enumerate actual mounting positions, using the full door width plus
  // approach space, and respecting window sill heights and ceiling fixtures.
  const reserved=[]
  for (const o of s.items) {
    const p=sku[o.id]
    if(o.x<r.x-.15||o.x>r.b+.15||o.z<r.z-.15||o.z>r.c+.15||flatItems.has(o.id))continue
    const b=box(o)
    if(p.opening==='door'){
      if(o.a===0)b.d=r.out?.55:.81
      else b.w=r.out?.55:.81
    }
    if(p.opening==='window'){
      if(o.a===0)b.d=.19
      else b.w=.19
    }
    reserved.push(b)
  }
  const valid=(o,extra=[])=>{
    const b=box(o)
    if(!inside(r,b))return false
    for(const old of reserved)if(intersects(b,old))return false
    for(const old of extra)if(intersects(b,old))return false
    return true
  }
  function possible(id,opts={}) {
    const p=sku[id],list=[]
    for(const a of opts.sides||directions) {
      const horizontal=a%180===0
      const len=horizontal?r.b-r.x:r.c-r.z
      const depth=horizontal?r.c-r.z:r.b-r.x
      const back=r.out?.19:.101
      const cx=(r.x+r.b)/2,cz=(r.z+r.c)/2,span=(len-p.w)/2-back
      if(span<0||depth<p.d+.2)continue
      const points=new Set([0,-span,span])
      for(let i=.15;i<span-.04;i+=.15){points.add(i);points.add(-i)}
      for(const obj of reserved) {
        const c=horizontal?(obj.x-cx)*(a===180?-1:1):(obj.z-cz)*(a===90?-1:1)
        const distance=(horizontal?obj.w:obj.d)+p.w/2+.012
        if(abs(c-distance)<=span)points.add(c-distance)
        if(abs(c+distance)<=span)points.add(c+distance)
      }
      for(const u of points) {
        const [x,z]=offset(cx,cz,a,u,-depth/2+p.d/2+back+.004)
        const o={id,x,z,a}
        if(!valid(o))continue
        if(opts.attach&&!valid(opts.attach(o)))continue
        const extra=opts.front||0
        if(extra>0){
          let [fx,fz]=offset(x,z,a,0,(p.d+extra)/2)
          const reach={x:fx,z:fz,w:horizontal?p.w*.36:extra/2,d:horizontal?extra/2:p.w*.36,y:0,t:1.3}
          if(!inside(r,reach)||reserved.some(b=>!sku[b.id].opening&&intersects(reach,b)))continue
        }
        const score=(opts.edge?1:-1)*abs(u)+.02*len+(opts.rate?.(o)||0)
        list.push({...o,score,b:box(o)})
      }
    }
    list.sort((a,b)=>b.score-a.score)
    return list
  }
  function add(o) {
    if (!o)return null
    const p=item(s,o.id,o.x,o.z,o.a,o.y,o.color)
    if(!flatItems.has(p.id))reserved.push(box(p))
    return p
  }
  function fit(id,opts={}) {
    const p=possible(id,opts)[0]
    if(!p)return null
    p.color=opts.color
    const o=add(p)
    if(opts.attach)add(opts.attach(o))
    return o
  }
  return {add,fit,possible,valid}
}

function furnishBedroom(s,r,main,theme) {
  const {fit,possible,add,valid}=wall(s,r)
  const id=main?'bed':'single'
  const beds=possible(id,{front:.45})
  const cupboards=possible('wardrobe',{edge:true})
  let best=-Infinity,pair
  // Prefer two bedside tables and accessible storage over a centred bed.
  for(const bed of beds) {
    const tables=[]
    for(const side of [-1,1]) {
      const t=along(bed,'nightstand',side*(sku[id].w/2+.27),-sku[id].d/2+.24)
      if(valid(t))tables.push(t)
    }
    let base=bed.score+tables.length*(main?2.8:1)
    const check=cup=>{
      const sorted=cup?tables.filter(t=>!intersects(box(t),cup.b)):tables
      const score=base+(cup?1.4:.0)+(sorted.length-tables.length)*(main?2.8:1)
      if(score>best) {
        best=score;pair={bed,cup,tables:sorted}
      }
    }
    check(null)
    const aisle=main?.48:.36
    for(const cup of cupboards) {
      if(intersects(bed.b,cup.b,aisle))continue
      check(cup)
    }
  }
  if(!pair)return
  const {bed,cup,tables}=pair
  bed.color=main?theme[3]:theme[4]
  add(bed)
  if(cup)add(cup)
  for(const t of tables) {
    add(t)
    if(main||tables[0]===t)add(along(t,'deskLamp',0,0,.52,theme[4]))
  }
  const art=along(bed,main?'art':'canvas',0,.035-sku[id].d/2)
  if(valid(art))add(art)
  if(!main) {
    const vanity=fit('vanity',{front:.5,edge:true})
    if(vanity) {
      const seat=along(vanity,'throwpouf',0,.56)
      if(valid(seat))add(seat)
    }
  }
  if(!cup)fit('dresser',{front:.48,edge:true,rate:o=>o.z<r.z+1.25?1.5:0})
  if(main){
    const rug=along(bed,'rug',0,.39)
    if(inside(r,box(rug)))add(rug)
    if((r.b-r.x)*(r.c-r.z)>18){
      fit('vanity',{front:.65,edge:true})
      fit('rocker',{edge:true,front:.38})
    }
    fit('ac',{edge:true})
  }
}
function furnishBath(s,r) {
  const {add,valid,possible,fit}=wall(s,r)
  const showers=possible('shower',{edge:true})
  const mirror=o=>along(o,'mirror',0,-.223)
  const basins=possible('basin',{attach:mirror,edge:true})
  const seats=possible('toilet',{edge:true})
  let selection,best=-Infinity
  for(const sh of showers) for(const ba of basins) {
    if(intersects(sh.b,ba.b))continue
    for(const wc of seats) {
      if(intersects(wc.b,ba.b,.105)||intersects(wc.b,sh.b,.105))continue
      const front=along(wc,'toilet',0,.47),reach=box(front)
      if(!inside(r,reach)||intersects(reach,sh.b)||intersects(reach,ba.b))continue
      const clearance=box(along(ba,'basin',0,.44))
      if(intersects(clearance,sh.b)||intersects(clearance,wc.b))continue
      const score=sh.score+ba.score*.2+wc.score*.15+(ba.a===wc.a?.25:0)
      if(score>best) {best=score;selection=[sh,ba,wc]}
    }
  }
  if(selection) {
    const [sh,ba,wc]=selection
    add(sh);add(wc);add(ba);add(mirror(ba))
    add(along(sh,'floorDrain',.23,-.27,.012))
  } else {
    fit('shower',{edge:true});fit('basin',{attach:mirror,edge:true})||fit('basin',{edge:true});fit('toilet')
  }
  fit('towelbar')
  if((r.b-r.x)*(r.c-r.z)>7)fit('tub',{edge:true,front:.39})
}
function furnishKitchen(s,r,accent) {
  const {add,valid,fit,possible}=wall(s,r)
  const hood=o=>along(o,'hood',0,-.085)
  const fridges=possible('fridge',{edge:true})
  const stoves=possible('stove',{edge:true,attach:hood})
  const sinks=possible('sink',{edge:true,rate:o=>o.a===0?.5:0})
  let selection,best=-Infinity
  const close=(a,b)=>intersects(a.b,b.b,a.a===b.a?.009:.32)
  for(const f of fridges) for(const k of stoves) {
    if(close(f,k))continue
    for(const w of sinks) {
      if(close(f,w)||close(k,w))continue
      const score=f.score+k.score*.8+w.score*.42+(k.a===w.a?.3:0)
      if(score>best){best=score;selection=[f,k,w]}
    }
  }
  if(selection) {
    const [f,k,w]=selection
    w.color=accent
    add(f);add(k);add(w);add(hood(k))
  } else {
    fit('fridge',{edge:true});fit('stove',{edge:true,attach:hood});fit('sink',{edge:true,color:accent})
  }
  const unit=fit('kitchen',{edge:true,front:.42,color:accent})
  if(unit) {
    const top=along(unit,'wallunit',0,-.115)
    if(valid(top)) add(top)
    add(along(unit,'microwave',-.52,-.04))
    add(along(unit,'kettle',.53,-.05))
  }
  fit('dishwasher',{edge:true,front:.37})
}
function study(s,r) {
  const {add,valid,fit}=wall(s,r)
  const desk=fit('labdesk0',{front:.9})
  if(desk) {
    add(along(desk,'labmonitor0',0,-.19))
    add(along(desk,'labkeyboard0',0,.21))
    add(along(desk,'labmouse0',.38,.23))
    const chair=along(desk,'labchair0',0,.84)
    chair.a+=180
    if(valid(chair))add(chair)
  }
  fit('bookcase',{edge:true,front:.51})
  fit('armchair',{edge:true,front:.3})
}
function balcony(s,r,utility) {
  const side=r.c-r.z>r.b-r.x,w=r.b-r.x,d=r.c-r.z
  const rail=(x,z,a,len)=>{
    const count=max(1,Math.round(len/2))
    for(let n=0;n<count;n++) {
      const [u,v]=offset(x,z,a,len*((n+.5)/count-.5),0)
      item(s,'fence',u,v,a,0,'#827461').scale=round(len/count/2)
    }
  }
  if(side) {
    rail(r.b-.07,(r.z+r.c)/2,90,d)
    rail((r.x+r.b)/2,r.c-.07,0,w)
  } else {
    rail((r.x+r.b)/2,r.c-.07,0,w)
    for(const x of [r.x,r.b]){
      const adjacent=s.rooms.some(q=>q!==r&&q.z<=r.z&&q.c>=r.c&&(q.x===x||q.b===x))
      if(!adjacent)rail(x+(x===r.x?.07:-.07),(r.z+r.c)/2,90,d-.12)
    }
  }
  const {add,fit}=wall(s,r)
  if(utility) {
    const wash=fit('washer',{sides:side?[0]:[-90,90],front:.42})
    if(wash)add(along(wash,'dryer',0,0,.85))
  }
  fit('pot',{sides:side?[180]:[90,-90],edge:true})
  if(w>=5.6||side)fit('flowers',{edge:true})
}

export function flats(i=0) {
  const plan=plans[i]||plans[0],{name,style,note,insulation,palette}=plan
  const s=makeHome('empty')
  const [floor,accent,wet,sofa,detail]=palette
  const width=max(...plan.rooms.map(r=>r[3])),depth=max(...plan.rooms.map(r=>r[4]))
  Object.assign(s,{name,style,note,insulation,terrain:'stone',lot:[Math.ceil(width+1.35),Math.ceil(depth+1.35)]})
  const rooms=plan.rooms.map(([type,x,z,b,c,n])=>{
    const terrace=type==='T',bath=type==='B',light=type==='H'||type==='E'
    const flooring=bath?wet:type==='K'?'terrazzo':terrace?'deck':light?'porcelain':floor
    const paint=type==='L'||type==='M'?accent:bath?'ice':'white'
    const r=addRoom(s,x,z,b,c,flooring,paint,n,!terrace)
    if(terrace)r.out=true
    else r.ceil='gypsum'
    return {type,r}
  })
  const put=(...args)=>item(s,...args)
  for(const slot of plan.openings)put(...slot)
  function lounge(x,z,a,span,small=false,tvShift=0) {
    const place=(id,u,v,y,color,reverse=0)=>put(id,...offset(x,z,a,u,v),a+reverse,y,color)
    const couch=small?'loveseat':'sofa'
    place(couch,0,.608,0,sofa)
    place('art',0,.13)
    place('rug',0,1.89,0,detail)
    place('coffee',0,1.98,.02)
    place('tray',-.22,1.96,.41)
    place('books',.34,1.95,.41)
    place('sideboard',tvShift,span-.35,0,undefined,180)
    place('tv',tvShift,span-.35,undefined,undefined,180)
    place('ceilingLight',0,1.98)
  }
  function dine(x,z,a,roundTable=false) {
    put(roundTable?'roundtable':'dining',x,z,a)
    put(roundTable?'bouquet':'vase',x,z,a,.75)
    put(roundTable?'pendant':'chandelier',x,z,a,undefined,detail)
    if(roundTable){
      for(const angle of [0,90,180,-90])put('chair',...offset(x,z,angle,0,-.885),angle)
    } else {
      for(const side of [-1,1])for(const k of [-1,1])put('chair',...offset(x,z,a,k*.47,side*.735),side===1?a+180:a)
    }
  }
  plan.arrange({lounge,dine,put})
  for(const {type,r} of rooms) {
    if(type==='M'||type==='S')furnishBedroom(s,r,type==='M',palette)
    if(type==='B')furnishBath(s,r)
    if(type==='K')furnishKitchen(s,r,detail)
    if(type==='O')study(s,r)
    if(type==='C') {
      const {fit}=wall(s,r)
      fit('wardrobe',{front:.48})||fit('dresser',{front:.42})||fit('coat',{edge:true})
      fit('hooks')
    }
    if(type==='E') {
      const {fit}=wall(s,r)
      fit('stoolBench',{attach:o=>along(o,'hooks',0,-.136)})
      fit('coat',{edge:true})
    }
    if(type==='T')balcony(s,r,!s.items.some(o=>o.id==='washer')&&!r.name.includes('花园露台'))
    if(!['L','D','T'].includes(type)){
      put(type==='M'||type==='S'||type==='O'?'ceilingLight':'spot',(r.x+r.b)/2,(r.z+r.c)/2)
    }
  }
  // Centre only after placement to keep shared coordinates identical.
  for(const p of [...s.walls,...s.rooms,...s.items]) {
    p.x=round(p.x-width/2);p.z=round(p.z-depth/2)
    if('b' in p){p.b=round(p.b-width/2);p.c=round(p.c-depth/2)}
  }
  return s
}
