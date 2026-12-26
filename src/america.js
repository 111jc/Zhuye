/**
 * Ten hand-planned North American houses. Model-space origin is at the lot
 * centre. The plan coordinates below begin at the NW corner of the building.
 * East = +x, south / street = +z. All positions and furniture are metric.
 */
import {makeHome,item,addRoom,addWall} from './home.js'

const concepts=[
  ['橡树牧场','Ranch · 单层牧场',
    '横向展开的单层住宅，车库接洗衣房，厨房中岛与家庭厅相连。两间卧室和浴室集中在东翼。',
    '木框架墙 · 玻璃棉填充 · 阁楼吹填纤维素 · 双层中空玻璃','oak','sand','#a96b48','#7d8f79'],
  ['花梨门廊','Craftsman · 工艺美术平房',
    '深门廊下摆一张木长椅，玄关分别通往会客室与卧室。北侧早餐桌正对花园，保留独立餐厨。',
    '木龙骨 · 岩棉毡 · 透汽防水层 · 木包铝中空窗','cherry','sage','#dbba89','#66785e'],
  ['白桦农舍','Modern Farmhouse · 现代农舍',
    '长木廊横跨南立面，中岛与餐桌并排。西翼主卧带步入式衣帽间和独立浴室，东翼设家务间。',
    '2×6 木框架 · 密实填充纤维素 · 连续外保温 · Low-E 双玻','ash','shiplap','#e0d5c1','#4a6255'],
  ['枫糖公馆','Colonial · 中轴双层',
    '中央楼梯贯通两层，首层分设会客、书房、餐厅与厨房。二层三面开窗，卧房围绕楼梯厅展开。',
    '双层木框架 · 玻璃棉 · 外覆硬质保温板 · 暖边中空窗','walnut','wallpaper','#7a938d','#967b5e'],
  ['赤陶月庭','Spanish Revival · 西班牙复兴式',
    '三翼环绕一方赤陶小院，廊下可见水池与花木。后院双开门连接起居室与两侧卧房。',
    '砌体外墙 · 连续外保温 · 浅色隔热屋面 · 遮阳中空窗','clay','plaster','#edd2a6','#637a74'],
  ['梧桐街屋','Brownstone · 城市联排',
    '临街面宽仅六米六，采光集中在前后两端。中段布置直跑楼梯和卫浴，二层两间卧房各有书桌。',
    '砖饰面 · 木龙骨岩棉 · 外墙空气层 · 三层中空窗','parquet','brick','#ae7659','#657b82'],
  ['棕榈泳池宅','Mid-century Modern · 中世纪现代',
    '一条玻璃长廊面向泳池，开放客餐厅延伸到后院。转角布置独立卧室，另一端留给影音阅读。',
    '木梁柱 · 硬质屋面保温板 · 外遮阳 · 低辐射中空玻璃','travertine','white','#b76a45','#6b866f'],
  ['海岬风铃','Cape Cod · 海角小屋',
    '提拉窗和浅色木饰面围合紧凑的两层住宅。南侧入口正对楼梯，阁楼层留出大露台和亲子阅读角。',
    '木框架 · 岩棉毡 · 通风坡屋面构造 · 氩气中空窗','elm','ice','#93aaa9','#a3b1b1'],
  ['雪松山居','Mountain Lodge · 挑空木屋',
    '大窗朝向山林庭院，木台紧接餐厅。画廊式二层只铺设在东翼，沿栏杆可以俯瞰双层高起居区。',
    '木框架 · 高密度岩棉 · 连续外保温 · 三层 Low-E 玻璃','walnut','panel','#d5b282','#8c6e4c'],
  ['暖沙双宅','Southwest · 双套间住宅',
    '两户各有外门、厨房和独立卫浴，中间的内门可通往共享餐厅。南廊和后院保留两代人的日常交集。',
    '灰泥面层 · 砌块墙 · 连续泡沫玻璃保温板 · 遮阳双玻','porcelain','claypaint','#d6bc98','#987354']
]
function plan(index,width,depth,lotW,lotD,shiftZ=0){
  const [name,style,note,insulation,floor,accent,fabric,finish]=concepts[index]
  const s=makeHome('empty')
  Object.assign(s,{name,style,note,insulation,lot:[lotW,lotD],usd:true})
  const X=x=>Math.round((x-width/2)*1000)/1000
  const Z=z=>Math.round((z-depth/2+shiftZ)*1000)/1000
  const put=(id,x,z,a=0,y,color)=>item(s,id,X(x),Z(z),a,y,color)
  const group=(x,z,rot=0)=>{
    const sa=Math.sin(rot*Math.PI/180),ca=Math.cos(rot*Math.PI/180)
    return (id,dx,dz,a=0,y,color)=>put(id,x+dx*ca+dz*sa,z+dz*ca-dx*sa,rot+a,y,color)
  }
  function room(name,x,z,b,c,f=floor,paint='white',ceiling='gypsum'){
    const r=addRoom(s,X(x),Z(z),X(b),Z(c),f,paint,name)
    if(ceiling)r.ceil=ceiling
    return r
  }
  function deck(name,x,z,b,c,f='deck'){
    const r=addRoom(s,X(x),Z(z),X(b),Z(c),f,null,name,false)
    r.out=true
    return r
  }
  const wall=(x,z,b,c,paint='white',key)=>addWall(s,X(x),Z(z),X(b),Z(c),paint,key)
  // Openings come after walls. Each is attached by projection to the real wall.
  function open(...list){
    for(const [id,x,z] of list){
      const o=put(id,x,z)
      if(!o||Math.abs(o.x-X(x))>.035||Math.abs(o.z-Z(z))>.035)
        throw new Error(name+' / '+s.f+'F '+id+' '+x+' '+z+' 未对准墙段')
    }
  }
  const light=(x,z)=>put('ceilingLight',x,z)
  function level(n){s.f=n;s.levels=Math.max(s.levels,n+1)}
  function lounge(x,z,a=0,small=false){
    // 4.2 x 3.8 m seating area. The TV and table accessories use actual top levels.
    const g=group(x,z,a),side=small?1.32:1.64
    g(small?'loveseat':'sofa',0,-1.27,0,undefined,fabric)
    g('rug',0,-.16,0,.012,index%2?'#c6b59d':'#d6c2a2')
    g('coffee',0,-.04,0,.032)
    g('tray',.1,-.04,0,.422)
    g('floorlamp',-side,-1.36)
    if(!small)g('armchair',1.58,-.07,-72,undefined,finish)
    g('sideboard',0,1.56,180)
    g('tv',0,1.55,180)
    g('ceilingLight',0,.19)
  }
  function table(x,z,a=0,round=false){
    const g=group(x,z,a)
    g(round?'roundtable':'dining',0,0)
    g('vase',0,0)
    if(round){
      for(let s of [-1,1]){
        g('chair',s*.872,0,-90*s);g('chair',0,s*.872,s>0?180:0)
      }
    }else{
      for(let s of [-1,1])for(let t of [-1,1])g('chair',s*.48,.776*t,t>0?180:0)
    }
    g(round?'pendant':'chandelier',0,0)
  }
  // Cabinet row at +0.10 from the wall. 4.50 m of kitchen plus clear ends.
  function cook(x,z,a=0,island=true,compact=false){
    const g=group(x,z,a),l=compact?.9:1.8
    g('fridge',.555,.469)
    g('sink',1.464,.411,0,undefined,finish)
    g('stove',2.374,.411)
    g('hood',2.374,.319)
    if(compact){
      g('dishwasher',3.135,.412)
      g('shelf',3.277,.209)
    }else{
      g('kitchen',3.735,.411,0,undefined,finish)
      g('wallunit',3.735,.29)
      g('espresso',4.18,.416)
      g('toaster',3.22,.42)
    }
    if(island){
      g('island',l+.54,2.226,0,undefined,finish)
      for(let dx of [-.52,.52])g('barstool',l+.54+dx,3.003,180)
      g('pendant',l+.54,2.226)
      g('bouquet',l+.98,2.23,0,.91)
    }else g('ceilingLight',l+.26,1.89)
  }
  function bed(x,z,a=0,single=false){
    // Back wall origin at the head of the bed. Central clear area at the foot.
    const g=group(x,z,a)
    g(single?'single':'bed',0,single?1.16:1.202,0,undefined,single?finish:fabric)
    g(single?'runner':'rug',single?.99:0,1.59,single?90:0,.012,single?'#b9b086':'#ccbda8')
    const w=single?1.0:1.276
    for(let side of single?[1]:[-1,1]){
      g('nightstand',side*w,.331)
      if(side===1)g('deskLamp',side*w,.346)
    }
    g(single?'canvas':'art',0,.124)
    g('ceilingLight',0,2.17)
  }
  function study(x,z,a=0){
    const g=group(x,z,a)
    g('labdesk0',0,.54)
    g('labmonitor0',0,.418)
    g('labkeyboard0',-.07,.744)
    g('labchair0',0,1.33,180)
    g('deskLamp',-.819,.492,0,.76)
  }
  function bath(x,z,a=0,tub=false){
    // 2.79 m minimum. Door goes opposite the fixtures.
    const g=group(x,z,a)
    g('basin',.587,.371)
    g('mirror',.587,.122)
    g('toilet',1.515,.459)
    g('paper',1.844,.171)
    g('shower',2.352,.568)
    g('floorDrain',1.974,1.158,0,.008)
    g('ceilingLight',1.455,1.456)
    if(tub){g('tub',3.856,.532);g('towelbar',3.31,.16)}
  }
  function wash(x,z,a=0){
    const g=group(x,z,a)
    g('washer',.438,.444);g('dryer',1.058,.444)
    g('basket',1.634,.359);g('shelf',.752,.208)
    g('ceilingLight',1.1,1.162)
  }
  function entrance(x,z,a=0){
    const g=group(x,z,a)
    g('runner',0,.706)
    g('ceilingLight',0,1.495)
  }
  function garage(x,z,w=4,d=6.3){
    const r=addRoom(s,X(x),Z(z),X(x+w),Z(z+d),'cement',null,'车库',false)
    r.ceil='fireboard'
    const edge=(w-2.84)/2
    for(const line of [[x,z,x+w,z],[x,z,x,z+d],[x+w,z,x+w,z+d],[x,z+d,x+edge,z+d],[x+w-edge,z+d,x+w,z+d]])wall(...line,'ice',r.key)
    deck('车道',x+edge,z+d,x+w-edge,depth/2+lotD/2-shiftZ-.05,'asphalt')
    put('bookcase',x+.287,z+1.094,90,0,'#5e635e')
    put('hooks',x+.14,z+2.14,90)
    light(x+w/2,z+d/2)
  }
  function front(x,z,count=3){
    for(let j=0;j<count;j++)put('path',x,z+.405+j*.631)
    put('gardenLight',x-.754,z+.74);put('flowers',x+.89,z+.71)
  }
  function trees(...list){for(const [id,x,z,a] of list)put(id,x,z,a)}
  function end(){s.f=0;return s}
  return {s,put,room,deck,wall,open,level,light,lounge,table,cook,bed,study,bath,wash,entrance,garage,front,trees,end,accent,floor}
}

function ranch(){
  const {room,deck,open,put,garage,cook,table,lounge,wash,bed,bath,entrance,trees,front,end,accent}=plan(0,18,9.2,24,17,.41)
  room('开放客餐厨',4,0,12.5,9.2,'oak',accent)
  room('家务间',0,0,4,2.8,'checker','shiplap')
  garage(0,2.8,4,6.4)
  room('主卧',12.5,0,18,3.85,'ash','sage')
  room('家庭浴室',12.5,3.85,18,6.15,'terrazzo','ice')
  room('客卧',12.5,6.15,18,9.2,'ash')
  deck('后廊',5.3,-2.55,12.5,0)
  deck('前门平台',9,9.2,12.4,10.36,'paver')
  open(['entry',10.766,9.2],['sash',5.11,9.2],['sash',8.35,9.2],['slider',10.64,0],
    ['panelDoor',4,1.83],['door',2.97,2.8],['sash',2.845,0],['bathWindow',0,5],
    ['panelDoor',12.5,2.893],['door',12.5,5.44],['panelDoor',12.5,6.926],
    ['window',18,1.8],['sash',13.37,0],['bathWindow',18,5.23],['window',18,7.63],['sash',13.5,9.2])
  cook(4,0);table(10.48,2.394,90);lounge(6.93,6.741,90)
  entrance(10.766,9.2,180)
  put('pot',11.915,8.588);put('console',12.211,3.948,-90);put('clock',12.371,3.98,-90)
  wash(0,0);put('pantry',.31,1.626,90)
  bed(15.637,0);put('wardrobe',15.968,3.421,180)
  bath(12.5,3.85,0,true)
  bed(15.175,9.2,180,true);put('dresser',17.291,6.506)
  put('bench',6.635,-.471,180);put('pot',11.923,-1.745)
  front(10.766,10.36)
  trees(['tree',-1.21,-2.09],['maple',19.38,7.45],['shrub',19.16,6.01],['hedge',6.75,9.783],['flowers',8.385,9.911],['shrub',13.477,9.858],['fence',4,-3.86],['fence',6,-3.86],['fence',8,-3.86])
  return end()
}
function craftsman(){
  const {room,deck,open,put,cook,table,lounge,wash,bed,bath,entrance,trees,front,end,accent}=plan(1,12.6,10.6,19,18)
  room('花园餐厨',0,0,8.25,4.5,'oak','shiplap')
  room('会客室',0,4.5,5.35,10.6,'cherry',accent)
  room('玄关',5.35,4.5,8.25,9.2,'parquet','sand')
  room('主卧',8.25,0,12.6,3.4,'cherry','plaster')
  room('浴室',8.25,3.4,12.6,5.76,'checker','ice')
  room('儿童房',8.25,5.76,12.6,9.2,'ash','sage')
  deck('南向深门廊',5.35,9.2,12.6,11.3)
  deck('早餐阳台',3.9,-1.8,8.25,0,'paver')
  open(['entry',6.752,9.2],['passage',5.35,7.141],['passage',6.574,4.5],['french',3.266,4.5],
    ['french',6.426,0],['sash',0,2.463],['sash',0,7.48],['sash',1.683,10.6],['sash',3.652,10.6],
    ['panelDoor',8.25,2.765],['door',8.25,5.118],['panelDoor',8.25,6.502],
    ['sash',12.6,1.749],['bathWindow',12.6,4.75],['sash',12.6,7.655],['sash',11.665,9.2])
  cook(0,0);table(6.398,2.259,0,true)
  lounge(2.46,7.702,0)
  put('bookcase',.993,4.795);put('pot',.631,9.968);put('canvas',5.225,5.578,-90)
  entrance(6.752,9.2,180);put('stoolBench',5.688,5.523,90);put('hooks',5.492,5.523,90)
  bed(10.437,0);put('dresser',11.726,3.026,180)
  bath(8.25,3.4);put('washer',11.965,3.841);put('shelf',11.96,3.625)
  bed(10.176,9.2,180,true);put('dresser',11.854,6.116)
  put('bench',10.207,9.697);put('pot',11.924,10.282)
  put('rocker',4.638,-.807,164);front(6.752,11.3,4)
  trees(['sakura',-1.437,9.825],['tree',13.977,-1.413],['picket',.314,12.136],['picket',2.314,12.136],['picket',4.314,12.136],['flowers',1.1,11.348],['flowers',4.472,11.232],['shrub',2.8,11.394],['flowers',11.807,11.948],['shrub',10.849,12.059],['reed',13.58,3.512])
  return end()
}
function farmhouse(){
  const {room,deck,open,put,cook,table,lounge,wash,bed,bath,study,garage,entrance,trees,front,end,light}=plan(2,19,12.5,26,20,.359)
  room('农舍大客厅',5.4,0,14,9.5,'ash','shiplap')
  room('主卧',0,0,5.4,5.6,'oak','sage')
  room('主卫',0,5.6,3,9.5,'terrazzo','ice')
  room('步入衣帽间',3,5.6,5.4,9.5,'oak','sand')
  room('家庭办公室',14,0,19,3.6,'oak','white')
  room('泥房与洗衣间',14,3.6,19,6.2,'slate','shiplap')
  garage(14,6.2,5,6.3)
  deck('白桦木廊',0,9.5,14,11.7)
  deck('后院餐台',6.3,-3.2,14,0)
  open(['entry',11.985,9.5],['sash',6.891,9.5],['sash',9.059,9.5],['slider',11.981,0],
    ['door',5.4,4.31],['door',1.996,5.6],['door',4.134,5.6],['window',0,2.221],
    ['sash',.971,0],['sash',4.476,0],['bathWindow',0,7.587],['bathWindow',4.71,9.5],
    ['french',14,2.05],['door',14,5.117],['door',17.91,6.2],['window',16.435,0],['sash',19,1.847],
    ['sash',19,4.743],['bathWindow',19,8.561])
  cook(5.4,0);table(11.962,2.634,90);lounge(8.262,6.82,0)
  entrance(11.985,9.5,180);put('sideboard',13.58,7.303,-90);put('art',13.872,7.313,-90)
  put('pot',13.336,8.802)
  bed(2.699,0);put('rocker',.865,4.107,132);put('floorlamp',.617,3.236)
  bath(3,9.5,180);put('towelbar',2.841,7.201,-90)
  put('wardrobe',3.432,7.664,90);put('dresser',4.456,9.112,180);put('coat',4.969,6.529);light(4.39,7.568)
  study(16.823,0);put('bookcase',14.861,.307);put('armchair',18.179,2.673,-128);light(16.762,2.102)
  wash(14.362,3.6);put('stoolBench',16.911,3.943);put('hooks',16.924,3.758)
  for(const x of [1.256,2.693])put('rocker',x,10.551)
  put('pot',.473,9.993);put('bench',7.519,9.937);put('patio',8.735,-1.605)
  front(11.985,11.7,4)
  trees(['birch',-1.49,8.435],['birch',-2.194,5.715],['maple',20.741,-1.823],['hedge',2.043,12.284],['flowers',3.681,12.402],['shrub',9.87,12.319],['flowers',13.416,12.550],['fence',2.5,-2.85],['fence',4.5,-2.85],['shrub',2.027,-1.985])
  return end()
}
// Separate 1.50 m stair void. Ground floor gets the run without a ceiling.
// Upstairs has no slab over it. Both landings open directly to the corridor.
function stairwell(p,x,z,b,top=false,privacy=false){
  const {room,open,put,light}=p
  if(!top){
    room('直跑楼梯',x,z,x+1.5,z+4.2,p.floor,'white',null)
    put('stairs',x+.75,z+2.1)
  }
  room(top?'层间走廊':'过厅',x+1.5,z,b,z+4.2,p.floor,'white')
  open(['passage',x+.75,top?z:z+4.2],[privacy?'panelDoor':'passage',(x+1.5+b)/2,z],[privacy&&top?'panelDoor':'passage',(x+1.5+b)/2,z+4.2])
  light((x+1.5+b)/2,z+2.1)
}
function colonial(){
  const p=plan(3,14.4,10.6,21,18)
  const {room,deck,open,put,cook,table,lounge,wash,bed,bath,study,entrance,trees,front,end,light,level}=p
  function core(top){
    room(top?'北窗楼梯厅':'后门厅',5.4,0,9,2.5,'parquet','white')
    room(top?'家庭起居角':'主门厅',5.4,6.7,9,10.6,'parquet','wallpaper')
    stairwell(p,5.4,2.5,9,top)
    light(7.7,1.123)
  }
  core(false)
  room('正餐厅',0,0,5.4,4.85,'parquet','wallpaper')
  room('正式会客室',0,4.85,5.4,10.6,'walnut','blue')
  room('厨房',9,0,14.4,5.4,'checker','shiplap')
  room('洗衣卫浴',9,5.4,14.4,7.75,'porcelain','white')
  room('南窗书房',9,7.75,14.4,10.6,'walnut','forest')
  deck('砖砌门廊',4.9,10.6,9.5,12.34,'paver')
  deck('后院平台',2.5,-2.391,10.1,0)
  open(['entry',7.2,10.6],['french',7.2,0],['french',5.4,8.448],['passage',5.4,1.327],
    ['french',2.84,4.85],['passage',9,1.642],['door',9,6.064],['panelDoor',9,8.707],
    ['sash',1.474,0],['sash',3.915,0],['sash',0,2.409],['sash',0,7.643],['sash',1.451,10.6],['sash',3.899,10.6],
    ['sash',10.508,10.6],['sash',12.95,10.6],['sash',14.4,3.256],['bathWindow',14.4,6.567])
  entrance(7.2,10.6,180)
  put('console',8.695,9.858,-90);put('canvas',5.536,7.297,90);put('pot',5.983,9.964)
  table(2.788,2.464);put('sideboard',.343,2.467,90);put('bouquet',.35,2.29,0,.49)
  lounge(2.531,7.868,90);put('bookcase',.981,5.147)
  cook(9,0);put('pantry',12.813,5.078,180);put('clock',14.251,1.337,-90)
  bath(14.4,7.75,180);wash(9.536,5.4)
  study(11.947,7.75);put('bookcase',14.101,9.01,-90);light(11.837,9.541)
  put('bench',4.111,-.5,180);front(7.2,12.34)
  trees(['maple',-1.667,9.293],['tree',15.933,2.16],['hedge',2.61,11.312],['hedge',11.79,11.312],
    ['flowers',1.004,11.337],['flowers',4.149,11.337],['flowers',10.243,11.337],['flowers',13.337,11.337])
  level(1);core(true)
  room('主卧',0,0,5.4,5.3,'walnut','sand')
  room('次卧',0,5.3,5.4,10.6,'oak','ice')
  room('家庭浴室',9,0,14.4,3.724,'terrazzo','ice')
  room('独立衣帽间',9,3.724,14.4,6.7,'oak','sand')
  room('儿童房',9,6.7,14.4,10.6,'ash','sage')
  open(['sash',7.217,0],['sash',7.223,10.6],['panelDoor',5.4,1.211],['panelDoor',5.4,8.146],
    ['door',9,1.378],['door',9,5.89],['panelDoor',9,8.692],['sash',1.441,0],['sash',3.872,0],
    ['sash',1.455,10.6],['sash',3.912,10.6],['sash',10.494,10.6],['sash',12.951,10.6],
    ['bathWindow',14.4,1.918],['sash',14.4,5.189],['sash',14.4,8.71])
  bed(0,2.565,90);put('wardrobe',4.966,3.744,-90)
  bed(0,7.856,90);put('vanity',5.047,9.562,-90)
  bath(9.236,0,0,true);put('runner',11.752,2.269);put('shelf',12.291,3.492,180)
  put('wardrobe',10.723,4.148);put('wardrobe',12.26,6.267,180);light(11.653,5.157)
  bed(11.249,6.7,0,true);put('crib',13.489,7.741,90);put('dresser',13.381,9.361,-90)
  put('loveseat',7.309,10.011,180);put('throwpouf',6.473,8.941);light(7.659,8.435)
  return end()
}

function spanish(){
  const {room,deck,open,put,cook,table,lounge,bed,bath,study,entrance,trees,front,end,light}=plan(4,16.5,12.4,23,19)
  room('庭院起居餐厅',4.5,6.1,12,12.4,'clay','plaster')
  room('画室',0,0,4.5,4.3,'travertine','ochre')
  room('花园图书室',0,4.3,4.5,8.6,'clay','white')
  room('花园客卧',0,8.6,4.5,12.4,'oak','sand')
  room('主卧',12,0,16.5,4.2,'oak','plaster')
  room('回廊',12,4.2,13.58,6.9,'clay','sand')
  room('淋浴间',13.58,4.2,16.5,6.9,'zellige','white')
  room('厨房',12,6.9,16.5,12.4,'clay','white')
  deck('三合院',4.5,0,12,6.1,'paver')
  deck('入户台阶',8.532,12.4,12,13.463,'travertine')
  open(['entry',10.231,12.4],['window',6.803,12.4],['french',6.316,6.1],['french',10.213,6.1],
    ['window',2.235,0],['window',0,2.531],['french',4.5,1.961],['panelDoor',3.36,4.3],['sash',0,6.571],
    ['door',3.841,8.6],['passage',4.5,7.355],['window',0,10.361],['sash',3.612,12.4],
    ['french',12,2.441],['window',16.5,1.87],['door',12.814,4.2],['door',13.58,6.073],
    ['bathWindow',16.5,5.692],['door',12.856,6.9],['passage',12,8.262],['sash',12.888,12.4],['sash',15.359,12.4])
  entrance(10.231,12.4,180);lounge(6.926,9.596,90);table(10.11,8.495,0,true)
  study(2.087,0);put('bookcase',.305,.739,90);put('armchair',2.131,3.452,140);light(2.34,2.316)
  put('bookcase',.984,4.597);put('bookcase',2.228,4.597);put('loveseat',1.22,7.974,180);put('coffee',1.48,6.64,180);put('ceilingLight',2.143,6.399)
  bed(1.712,8.6);put('dresser',4.11,10.576,-90)
  bed(14.242,0);put('wardrobe',15.006,3.772,180)
  bath(13.58,4.2);light(12.845,5.563)
  cook(16.5,6.9,-90,true);put('washer',14.128,7.344);put('shelf',14.127,7.109)
  put('pond',8.343,2.074);put('bench',5.279,4.037,90);put('pot',11.16,4.738)
  put('lantern',6.054,1.185);put('yucca',10.686,1.634);front(10.231,13.463,3)
  trees(['maple',-1.422,9.67],['sakura',7.021,-1.47],['reed',10.167,-.872],['shrub',-1.341,4.673],['flowers',5.053,13.133],['rock',16.437,13.277],['yucca',15.476,13.153],['yucca',14.65,13.34])
  return end()
}
function rowhouse(){
  const p=plan(5,6.6,15,9.6,23,.613)
  const {room,deck,open,put,cook,table,lounge,bed,bath,study,entrance,trees,front,end,light,level}=p
  for(let floor=0;floor<2;floor++){
    level(floor)
    room(floor?'后院主卧':'花园厨房',0,0,6.6,5.5,floor?'oak':'parquet',floor?'plaster':'brick')
    room(floor?'街景卧室':'街景客厅',0,9.7,6.6,15,'parquet',floor?'blue':'wallpaper')
    room(floor?'主卫':'客卫与家务间',3.7,5.5,6.6,9.7,'checker','ice')
    stairwell(p,0,5.5,3.7,!!floor,!!floor)
    open(['door',3.7,7.759])
    bath(3.7,5.5)
    if(!floor){
      open(['entry',5.356,15],['sash',1.23,15],['sash',3.22,15],['french',5.384,0],['sash',2.516,0])
      deck('后花园木台',.108,-2.69,6.49,0)
      deck('褐石门阶',4.246,15,6.46,16.37,'stone')
      cook(0,4.981,90);table(4.664,2.898,0,true)
      lounge(2.65,12.456,90)
      entrance(5.356,15,180);put('console',6.312,12.133,-90);put('canvas',6.465,12.128,-90)
      put('washer',5.962,9.269,180);put('dryer',5.335,9.269,180);put('basket',4.594,9.269)
      put('bench',1.655,-.473,180);put('pot',.635,-1.973)
      front(5.356,16.37)
      trees(['maple',1.332,16.862],['flowers',2.657,15.8],['shrub',3.491,15.789],['shrub',.449,15.886],['picket',1.5,-3.413],['picket',3.5,-3.413],['picket',5.5,-3.413])
    }else{
      open(['sash',1.18,15],['sash',3.236,15],['sash',5.39,15],['sash',1.17,0],['sash',3.236,0],['sash',5.384,0])
      bed(6.6,2.637,-90)
      put('wardrobe',4.906,5.072,180)
      study(1.718,0)
      bed(0,12.37,90,true)
      study(5.01,15,180);put('wardrobe',4.971,10.146)
      put('tub',5.161,9.143,180);put('towelbar',6.441,8.041,-90)
    }
  }
  return end()
}

function modern(){
  const {room,deck,open,put,cook,table,lounge,bed,bath,study,entrance,trees,front,end,light,wash}=plan(6,17.2,10.3,25,21,1.752)
  room('玻璃长厅',0,3.3,11.8,10.3,'travertine','white')
  room('泳池主卧',11.8,0,17.2,4.34,'oak','sand')
  room('更衣廊',11.8,4.34,13.812,7.107,'oak','white')
  room('家庭浴室',13.812,4.34,17.2,7.107,'terrazzo','ice')
  room('放映与阅读',11.8,7.107,17.2,10.3,'walnut','blue')
  deck('泳池边平台',0,.064,11.8,3.3,'deck')
  deck('入户平台',4.7,10.3,8.207,11.57,'granite')
  open(['entry',6.287,10.3],['window',2.753,10.3],['sash',9.675,10.3],
    ['fullWindow',1.885,3.3],['slider',5.942,3.3],['fullWindow',9.694,3.3],
    ['slider',11.8,1.747],['window',17.2,2.087],['door',12.838,4.34],
    ['passage',11.8,5.701],['door',13.812,6.408],['bathWindow',17.2,5.946],
    ['passage',11.8,8.63],['window',15.38,10.3],['sash',17.2,8.847])
  cook(0,9.556,90);table(5.587,6.423,90);lounge(9.244,6.956,-90)
  entrance(6.287,10.3,180)
  put('pantry',.334,4.109,90);put('rocker',4.12,4.106,23);put('pot',11.136,4.08)
  bed(14.584,0);put('wardrobe',15.378,3.921,180)
  light(12.749,5.871);put('coat',16.735,.525)
  bath(13.812,4.34);put('washer',16.613,6.662,180)
  put('bookcase',12.819,7.41);put('sideboard',15.019,7.446);put('tv',15.019,7.446)
  put('loveseat',14.946,9.679,180);put('rug',14.996,8.735,0,.011);put('throwpouf',13.713,8.645);light(14.806,8.643)
  put('pool',6.085,-1.563);put('patio',2.283,1.669);put('bench',9.82,2.811,180)
  put('pot',10.856,.806);front(6.287,11.57)
  trees(['tree',-1.746,-.819],['maple',18.837,1.397],['yucca',10.638,-1.628],['reed',12.035,-1.761],
    ['rock',13.437,-1.251],['hedge',2,11.106],['shrub',3.553,11.019],['reed',10.003,11.079],['shrub',11.073,11.036])
  return end()
}

function cape(){
  const p=plan(7,12,9.8,18,17)
  const {room,deck,open,put,cook,table,lounge,bed,bath,study,entrance,trees,front,end,light,level}=p
  for(let floor=0;floor<2;floor++){
    level(floor)
    room(floor?'北窗休息区':'浴室',4.5,0,7.8,2.72,floor?'elm':'terrazzo','ice')
    room(floor?'亲子阅读角':'门厅',4.5,6.92,7.8,9.8,'elm','shiplap')
    stairwell(p,4.5,2.72,7.8,!!floor,!floor)
    if(!floor){
      room('厨房和早餐厅',0,0,4.5,9.8,'elm','shiplap')
      room('朝南会客室',7.8,4.31,12,9.8,'elm','ice')
      room('一层卧室',7.8,0,12,4.31,'ash','sand')
      deck('白木廊',3.837,9.8,8.57,11.343)
      deck('早餐平台',-1.96,5.651,0,9.55)
      open(['entry',5.634,9.8],['passage',4.5,8.247],['passage',7.8,8.294],['door',7.8,3.601],
        ['bathWindow',5.959,0],['sash',0,2.879],['sash',0,4.79],['french',0,7.509],
        ['sash',1.482,9.8],['sash',3.28,9.8],['sash',9.122,9.8],['sash',10.909,9.8],
        ['sash',12,2.022],['sash',12,6.872])
      cook(.301,0,0,true,true);table(2.24,7.169,90,true)
      put('pantry',4.172,4.85,-90);put('washer',.483,1.23,90)
      bath(4.5,0);lounge(9.923,7.168,180,true);bed(9.91,0)
      put('wardrobe',10.301,3.86,180);entrance(5.634,9.8,180)
      put('stoolBench',7.376,10.359);put('pot',4.429,10.344);front(5.634,11.343)
      trees(['birch',-1.306,1.377],['sakura',13.549,8.38],['hedge',1.316,10.473],['flowers',3.082,10.469],['flowers',10.533,10.521],
        ['shrub',11.582,10.517],['picket',.36,12.362],['picket',2.36,12.362],['picket',9.77,12.362],['picket',11.77,12.362])
    }else{
      room('书房',0,0,4.5,5.867,'elm','white')
      deck('向阳露台',0,5.867,4.5,9.8)
      room('儿童卧房',7.8,0,12,5.09,'ash','blue')
      room('上层主卫',7.8,5.09,12,9.8,'porcelain','ice')
      open(['panelDoor',4.5,1.62],['french',2.398,5.867],['sash',6.175,0],['sash',6.246,9.8],
        ['sash',2.171,0],['sash',0,3.534],['panelDoor',7.8,3.561],['door',7.8,8.418],['sash',12,2.251],['bathWindow',12,7.476])
      study(2.073,0);put('bookcase',4.213,3.575,-90);put('armchair',.92,4.703,135);light(2.377,2.736)
      put('bench',2.235,8.601,180);put('pot',.676,6.592)
      for(const x of [1.174,3.176])put('picket',x,9.717)
      for(const z of [6.901,8.848])put('picket',.082,z,90)
      put('armchair',6.743,.971,218);put('floorlamp',5.217,.45)
      put('bookcase',5.334,7.217);put('rocker',5.326,8.84,135);light(6.616,8.164)
      bed(9.644,0,0,true);put('wardrobe',10.143,4.654,180)
      bath(8.313,5.09);put('tub',10.209,9.273,180);put('towelbar',11.842,8.482,-90)
    }
  }
  return end()
}
function lodge(){
  const p=plan(8,13.4,10.2,22,20,.898)
  const {room,deck,wall,open,put,cook,table,lounge,wash,bed,bath,entrance,trees,front,end,light,level}=p
  room('挑空起居厅',0,0,6.5,10.2,'walnut','panel',null)
  room('雪松厨房',6.5,0,13.4,3.56,'oak','white')
  room('玄关',6.5,7.76,13.4,10.2,'slate','sand')
  stairwell(p,6.5,3.56,9.8)
  room('洗衣与卫浴',9.8,3.56,13.4,7.76,'terrazzo','ice')
  deck('林下木台',0,-3.26,10.731,0)
  deck('入户石阶',7.038,10.2,11.385,11.466,'stone')
  open(['entry',8.981,10.2],['passage',6.5,8.959],['french',6.5,2.169],['slider',4.556,0],['fullWindow',1.638,0],
    ['fullWindow',0,2.572],['fullWindow',0,7.559],['window',2.986,10.2],
    ['door',9.8,6.733],['bathWindow',13.4,5.848],['sash',13.4,2.209],['sash',11.823,10.2])
  cook(8.465,0);table(3.099,2.664)
  lounge(3.296,7.346,90)
  put('bookcase',1.133,9.91,180);put('pot',.689,4.958);put('rocker',5.534,4.566,-66)
  bath(10.138,3.56);wash(13.286,7.76,180)
  entrance(8.981,10.2,180);put('stoolBench',11.423,8.1);put('hooks',11.413,7.917)
  put('coat',12.856,8.276);put('patio',2.217,-1.643);put('bench',8.227,-.458,180)
  front(8.981,11.466,4)
  trees(['pine',-2.179,-2.353],['pine',-1.935,7.732],['birch',15.381,2.526],['maple',15.237,9.485],['rock',1.772,11.134],
    ['reed',2.822,11.097],['shrub',4.886,11.136],['rock',12.494,11.312],['reed',13.661,11.46])
  level(1)
  room('林景主卧',6.5,0,13.4,3.56,'walnut','sand')
  room('休闲平台',6.5,7.76,13.4,10.2,'oak','white')
  stairwell(p,6.5,3.56,9.8,true)
  room('客卧',9.8,3.56,13.4,7.76,'oak','sage')
  deck('挑空回廊',4.925,0,6.5,10.2,'oak')
  for(const [x,z,b,c] of [[0,0,6.5,0],[0,10.2,6.5,10.2],[0,0,0,10.2]])wall(x,z,b,c,'panel')
  open(['window',1.758,0],['fullWindow',0,3.364],['fullWindow',0,7.398],['window',2.986,10.2],
    ['passage',6.5,8.958],['door',6.5,1.458],['door',9.8,6.951],['sash',13.4,2.043],
    ['sash',13.4,5.854],['window',11.372,10.2])
  for(let i=0;i<5;i++)put('fence',4.999,1.115+2*i,90,0,'#795b43')
  put('chandelier',3.103,2.663);put('pendant',3.294,7.249)
  bed(11.265,0);put('dresser',12.627,3.199,180)
  bed(11.336,3.56,0,true);put('dresser',12.206,7.381,180)
  put('loveseat',11.927,8.373);put('throwpouf',10.833,9.434);light(11.543,8.919)
  return end()
}

function duplex(){
  const {room,deck,open,put,cook,table,lounge,bed,bath,wash,entrance,trees,front,end,light}=plan(9,19.4,10.5,26,18)
  room('西宅会客与餐厨',0,3.8,8.6,10.5,'porcelain','plaster')
  room('西宅卧房',0,0,4.8,3.8,'oak','sand')
  room('西宅浴室',4.8,0,8.6,3.8,'travertine','white')
  room('共享餐厅',8.6,3.8,12.8,10.5,'clay','claypaint')
  room('共用家务间',8.6,0,12.8,3.8,'checker','white')
  room('东宅起居与厨房',12.8,3.8,19.4,10.5,'ash','sand')
  room('东宅睡房',12.8,0,16.5,3.8,'oak','white')
  room('东宅卫浴',16.5,0,19.4,3.8,'terrazzo','ice')
  deck('南向连廊',.37,10.5,19.112,12.393,'paver')
  deck('后院露台',7.631,-2.215,13.517,0)
  open(['entry',3.696,10.5],['entry',17.346,10.5],['sash',1.534,10.5],['sash',6.586,10.5],['sash',14.815,10.5],
    ['french',10.692,10.5],['door',2.393,3.8],['door',6.679,3.8],['door',14.507,3.8],['door',17.429,3.8],
    ['sash',.785,0],['sash',4.002,0],['window',0,2.068],['bathWindow',6.681,0],
    ['door',8.6,4.917],['door',12.8,4.917],['door',10.718,3.8],['french',10.694,0],
    ['sash',14.569,0],['bathWindow',19.4,1.909])
  cook(0,9.948,90);lounge(6.112,7.175,90)
  entrance(3.696,10.5,180);bed(2.388,0);put('dresser',.769,3.443,180)
  bath(5.15,0);put('towelbar',8.441,2.308,-90)
  table(10.721,7.059,90);put('console',8.882,8.956,90);put('art',8.739,8.903,90);put('pot',12.18,9.83)
  wash(8.6,2.923,90);put('pantry',12.47,1.747,-90)
  cook(19.4,4.698,-90,false,true);lounge(15.029,7.158,0,true);entrance(17.346,10.5,180)
  bed(12.8,1.837,90);put('dresser',16.127,2.829,-90)
  bath(16.5,0)
  put('bench',1.774,10.966);put('bench',14.406,10.966)
  put('pot',.826,11.718);put('yucca',18.632,11.225)
  front(3.696,12.393);front(17.346,12.393)
  trees(['maple',-1.433,8.157],['tree',20.778,1.727],['shrub',.864,13.064],['hedge',7.289,13.09],['hedge',13.58,13.09],
    ['flowers',8.838,13.046],['flowers',11.953,13.039],['reed',18.832,13.127],['bench',11.998,-1.443,180],['reed',7.063,-1.36])
  return end()
}

const plans=[ranch,craftsman,farmhouse,colonial,spanish,rowhouse,modern,cape,lodge,duplex]
export function america(i=0){return (plans[i]??plans[0])()}


