// Ten designed houses. North is -Z. Back-wall coordinates orient the furnishing layouts.
import {makeHome,item,addRoom,addWall} from './home.js'
import {sku} from './catalog.js'

const places=[
 ['雨巷春深','联排 · 前庭后院','紧凑面宽把楼梯放在东侧，西侧客厅与餐厨南北相连。两侧不设外窗，前庭花木与后院餐台各藏一景。','连续岩棉外保温 · 断桥铝中空窗',2,12,18,'ash','sage','#72865c','sakura'],
 ['栖云东麓','独栋 · 中轴对景','楼梯居中，客厅和长辈房向南并列，餐厨与茶室向北望竹影。二层留出三间卧房和一间独立书房。','岩棉外墙 · 夹胶中空玻璃 · 保温屋面',2,21,17,'oak','sand','#976242','tree'],
 ['半山抱月','L 形 · 退台花园','西翼向南伸展，餐厨连通客厅，双面开窗引入庭院光线。二层主卧推门就是可看水景的私家露台。','挤塑板屋面保温 · 低辐射双玻',2,22,18,'elm','plaster','#876e4d','maple'],
 ['竹隐听泉','新中式 · 围合天井','四面房间环抱水院，南北各设一道通廊，西边直梯串联两层。格栅移门对着石灯、竹影与池鱼。','外墙岩棉复合层 · 断桥铝 Low-E 双玻',2,21,23,'bamboo','white','#754637','bambooGrove'],
 ['白露青瓦','三层 · 窄面宽','横向楼梯把南北两翼分开，侧门连接石径。楼上安排独立卧室和书房，顶层的向阳客厅通往露台。','外墙挤塑板 · 断热窗框 · 中空双玻',3,15,19,'spc','blue','#6a787c','birch'],
 ['两庭照水','新中式 · 双庭院','南北两幢由中部梯厅连接，东西各有一方庭院。西院观水，东院赏樱，卧室和书房都能望见庭景。','岩棉外墙 · 木铝复合中空窗',2,20,23,'walnut','wallpaper','#77634f','sakura'],
 ['晴湾水岸','独栋 · 泳池大宅','横向门厅分出两条生活动线，东西两翼各有南向大窗。中央门廊直面泳池，二层可在长露台上小坐。','浅色保温屋面 · 遮阳型 Low-E 中空玻璃',2,24,20,'ash','ice','#477370','yucca'],
 ['云松庭记','中式合院 · 三面围庭','北侧连廊打通东西两翼，南庭留给亭子和松竹。茶室与长辈房分别面向内院，可沿石径随时入园。','轻质保温砌块 · 断桥铝双玻',2,25,19,'parquet','forest','#99653b','pine'],
 ['风过林梢','三层 · 错动双翼','两翼沿南北方向错开，侧院的树木从转角窗探入视野。三楼保留一间安静的工作室和两处退台。','保温装饰一体板 · 三玻两腔窗',3,21,20,'oak','claypaint','#af6343','birch'],
 ['长夏花园','三层 · 花园洋房','花园围绕横向展开的起居空间，西侧梯厅贯通三层。顶楼退成空中花园，工作室与茶室南北相望。','复合保温屋面 · 断桥铝 Low-E 玻璃',3,23,18,'elm','sage','#757447','sakura']
]
const round=x=>Math.round(x*1000)/1000
const pair=[-1,1]

export function villas(index=0){
 const i=Number.isInteger(index)&&index>=0&&index<10?index:0
 const [name,style,note,insulation,levels,W,H,wood,paint,accent]=places[i]
 const s=makeHome('empty')
 Object.assign(s,{name,style,note,insulation,levels,lot:[W,H],terrain:[3,5,7].includes(i)?'lawn':'grass'})
 const furnishing=[]
 const put=(id,x,z,a,y,color)=>item(s,id,round(x),round(z),a,y,color)
 function slab(x,z,b,c,name,floor=wood,mat='white',walls=true){
   const r=addRoom(s,round(x),round(z),round(b),round(c),floor,mat,name,walls)
   r.ceil='gypsum'
   return r
 }
 function room(title,kind,x,z,b,c,side='N'){
   const finish={bath:'terrazzo',utility:'porcelain',dine:'travertine',foyer:'marble',tea:'bamboo',master:wood,bed:wood,child:'cork',studio:'ash',cinema:'carpet',hall:'porcelain'}
   const r=slab(x,z,b,c,title,finish[kind]||wood,kind==='bath'?'ice':kind==='tea'?'plaster':kind==='master'?'sand':kind==='living'?paint:'white')
   furnishing.push({r,kind,side})
   return r
 }
 function deck(title,x,z,b,c,type='deck'){
   const r=slab(x,z,b,c,title,type,'white',false)
   r.out=true;delete r.ceil
   return r
 }
 function row(id,x,z,n,a=0){
   for(let j=0;j<n;j++)put(id,x+(a?0:sku[id].w*j),z+(a?sku[id].w*j:0),a)
 }
 function rail(x,z,b,c){
   const d=Math.hypot(b-x,c-z),n=Math.ceil(d/2)
   for(let j=0;j<n;j++){
     const t=(j+.5)/n
     put('fence',x+(b-x)*t,z+(c-z)*t,x===b?90:0).scale=d/(2*n)
   }
 }
 // 1.5 m landings, a 1.85 m side passage and an actual clear stair shaft.
 function stairs(x,z,horizontal=false){
   const t=(a,b)=>horizontal?[round(x+b),round(z-a)]:[round(x+(i===9?-a:a)),round(z+b)]
   const rect=(a,b,c,d)=>{
     const [u,v]=t(a,b),[p,q]=t(c,d)
     return [Math.min(u,p),Math.min(v,q),Math.max(u,p),Math.max(v,q)]
   }
   const [l,n,e,h]=rect(-1.6,-3.6,1.6,3.6)
   for(const [x1,z1,x2,z2] of [[l,n,e,n],[l,h,e,h],[l,n,l,h],[e,n,e,h]])addWall(s,x1,z1,x2,z2,'white')
   for(const side of pair){
      slab(...rect(-1.6,side*2.1,1.6,side*3.6),side===1?'前厅':'梯间平台',wood,'white',false)
      put('ceilingLight',...t(-.41,2.853*side))
   }
   slab(...rect(-1.6,-2.1,.27,2.1),'楼梯过厅',wood,'white',false)
   if(!s.f){
     const r=slab(...rect(.27,-2.1,1.6,2.1),'楼梯间',wood,'white',false)
     delete r.ceil
   }
   if(s.f<levels-1)put('stairs',...t(.93,0),horizontal?90:0)
   else rail(...t(.28,-2.1),...t(.28,2.1))
 }
 function openings(...list){
   for(const [id,x,z] of list){
     const o=put(id,x,z)
     if(!o||Math.hypot(o.x-x,o.z-z)>.061)throw Error(name+' / '+s.f+' / '+id+' @ '+x+','+z)
   }
 }
 function entry(x,z,west=false){
   const edge=west?W/2+x:H/2-z,n=Math.floor(edge/.645)
   for(let j=0;j<n;j++)put('path',west?x-.434-j*.645:x,west?z:z+.434+j*.645,west?90:0)
   for(const j of pair){
     put('gardenLight',west?x-1:x+.82*j,west?z+.82*j:z+1)
     put('flowers',west?x-1.7:x+1.17*j,west?z+1.17*j:z+1.7)
   }
 }
 function border(){
   const traditional=[3,5,7].includes(i),wall=traditional?'gardenWall':i===0?'picket':'fence'
   const n=Math.floor((W-1.1)/sku[wall].w)
   row(wall,-(n-1)*sku[wall].w/2,-H/2+.33,n)
   for(const j of pair){
     const count=Math.floor((H-1.5)/2)
     if(!(i===4&&j<0))row('hedge',j*(W/2-.47),1-count,count,90)
     else for(const a of pair)row('hedge',j*(W/2-.47),a*5.55-2,3,90)
   }
 }
 for(s.f=0;s.f<levels;s.f++){
   const f=s.f,top=f===levels-1,ground=f===0
   if(i===0){
     stairs(3.4,0)
     room(ground?'餐厨一体':'次卧',ground?'dine':'bed',-5,-6,1.8,-.6,ground?'N':'W')
     room(ground?'客厅':'主卧',ground?'living':'master',-5,-.6,1.8,6,'W')
     room(ground?'客卫':'主卫','bath',1.8,-6,5,-3.6)
     room(ground?'玄关':'阅读角',ground?'foyer':'nook',1.8,3.6,5,6,'E')
     openings(['door',1.8,-1.48],['door',1.8,1.09],['door',2.92,-3.6],['passage',2.94,3.6],
       ['bathWindow',3.51,-6],[ground?'bay':'fullWindow',ground?-1.59:-2.71,-6],[ground?'door':'sash',ground?-4.39:.97,-6],
       [ground?'slider':'fullWindow',-1.46,6],[ground?'entry':'window',3.08,6])
     if(ground){
       openings(['passage',-.32,-.6])
       deck('前院木台',-4.9,6.08,.52,8.35)
       put('bench',-3.62,7.02,90);put('pot',-.11,6.91)
       put('maple',-3.97,-7.35);put('bench',-1.41,-7.93)
       put('bambooGrove',4.11,-7.44);entry(3.08,6)
     }
   }
   if(i===1){
     stairs(0,1.2)
     room('盥洗室','bath',-1.6,-4.8,1.6,-2.4)
     room(ground?'厨房与餐厅':'北卧',ground?'dine':'bed',-6.8,-4.8,-1.6,-.4,ground?'N':'W')
     room(ground?'南向客厅':'主卧',ground?'living':'master',-6.8,-.4,-1.6,4.8,'W')
     room(ground?'茶室':'独立书房',ground?'tea':'studio',1.6,-4.8,6.8,-.4,'E')
     room(ground?'长辈房':'儿童房',ground?'bed':'child',1.6,-.4,6.8,4.8,'E')
     openings([ground?'entry':'window',-.39,4.8],['door',-.51,-2.4],['bathWindow',.18,-4.8],
       ['door',-1.6,-1.52],['door',-1.6,.66],['door',1.6,-1.52],['door',1.6,4.01],
       [ground?'bay':'window',-4.19,-4.8],['fullWindow',4.19,-4.8],[ground?'slider':'fullWindow',-4.19,4.8],['window',4.23,4.8])
     if(ground){
       openings(['passage',-2.69,-.4])
       entry(-.39,4.8)
       deck('迎宾露台',-6.68,4.88,-1.8,6.85)
       put('bench',-5.69,6.16);put('yucca',-2.51,5.84)
       put('tree',8.5,5.66);put('maple',-8.29,-5.91)
       row('bambooGrove',2.54,-6.7,4);put('pond',-3.83,-6.65)
       put('lantern',-6.24,-7.1);put('shrub',8.56,3.19);put('flowers',7.81,2.24)
     }
   }
   if(i===2){
     stairs(0,-1.4)
     room(ground?'花园餐厨':'卧室',ground?'dine':'master',-7,-5,-1.6,1,ground?'N':'W')
     if(ground)room('庭景客厅','living',-7,1,-1.6,5.4,'W')
     else{
       deck('卧室露台',-7,1,-1.6,5.4)
       rail(-6.92,5.3,-1.68,5.3);rail(-6.92,1,-6.92,5.3);rail(-1.68,2.2,-1.68,5.3)
       put('patio',-4.77,3.36);put('pot',-2.53,4.42)
     }
     room('卫生间','bath',1.6,-5,4.38,-2.2,'E')
     room(ground?'洗衣间':'衣帽间',ground?'utility':'closet',4.38,-5,6.8,-2.2,'E')
     room(ground?'客房':'次卧',ground?'bed':'child',1.6,-2.2,6.8,2.2,'E')
     openings([ground?'entry':'window',.14,2.2],['sash',-.61,-5],['door',-1.6,-2.04],
      ['door',1.6,-4.23],['door',1.6,1.45],['door',5.03,-2.2],
      [ground?'passage':'slider',ground?-2.94:-3.76,1],[ground?'bay':'fullWindow',-4.39,-5],
      ['bathWindow',2.92,-5],['sash',5.54,-5],['fullWindow',4.34,2.2])
     if(ground){
       openings(['slider',-4.18,5.4],['window',-1.6,3.87])
       entry(.14,2.2);put('pond',3.52,4.72);put('rock',5.62,4.79)
       put('maple',6.92,5.49);put('reed',2.71,6.17);put('lantern',2.13,3.36)
       put('tree',-8.35,-6.31);put('pine',8.7,-3.66)
       deck('林荫木廊',-7,5.48,-1.6,7.81);put('bench',-6.21,6.63,90)
     }
   }

   if(i===3){
     stairs(-3.9,0)
     room(ground?'北厨与餐厅':'主卧',ground?'dine':'master',-5.5,-8.2,.72,-3.6,ground?'N':'W')
     room(ground?'北厅':'客卧',ground?'living':'bed',.72,-8.2,7,-3.6,'E')
     room(ground?'茗茶间':'书房',ground?'tea':'studio',2.3,-3.6,7,3.6,'E')
     room(ground?'长辈房':'儿童房',ground?'bed':'child',-5.5,3.6,-.27,8.2,'W')
     room(ground?'迎客厅':'起居厅',ground?'foyer':'nook',-.27,3.6,3.72,8.2,'W')
     room('卫浴','bath',3.72,3.6,7,8.2,'S')
     openings(['door',-4.42,-3.6],['door',-4.42,3.6],[ground?'passage':'door',.72,-4.56],
       [ground?'shoji':'door',3.49,-3.6],['door',-.27,5.52],['door',3.72,5.23],['door',3,3.6],
       [ground?'entry':'window',1.65,8.2],['window',-2.81,8.2],['bathWindow',5.26,8.2],
       [ground?'bay':'window',-2.4,-8.2],['fullWindow',3.8,-8.2],
       [ground?'slider':'fullWindow',2.3,0],['window',-2.3,-.12],['window',-5.5,.31],
       [ground?'shoji':'sash',-.49,-3.6],[ground?'shoji':'sash',.99,3.6])
     if(ground){
       deck('北檐廊',-2.3,-3.6,2.3,-2.26)
       deck('南檐廊',-2.3,2.21,2.3,3.6)
       put('pond',-.61,-.12,90);put('lantern',.96,-1.81)
       put('bambooGrove',-1.82,.98,90);put('reed',-1.72,-1.66);put('rock',-.13,1.73)
       put('maple',-7.66,5.13);put('pine',-8.32,-5.67)
       row('bambooGrove',8.38,-2.76,5,90);put('sakura',-4.28,-9.52)
       entry(1.65,8.2)
     }
   }
   if(i===4){
     stairs(0,0,true)
     room(ground?'餐厅与厨房':top?'观景厅':'主卧',ground?'dine':top?'living':'master',-3.6,-6.6,3.6,-1.6,ground?'N':'W')
     room(ground?'客厅':top?'书房':'次卧',ground?'living':top?'studio':'bed',-3.6,1.6,.81,6.6,'W')
     room('卫生间','bath',.81,1.6,3.6,4.23,'E')
     if(top){
       deck('南向露台',.81,4.23,3.6,6.6)
       rail(.86,6.5,3.51,6.5);rail(3.51,4.27,3.51,6.5)
       put('bench',2.1,4.72);put('pot',3,5.98)
     }else room(ground?'家务间':'衣帽间',ground?'utility':'closet',.81,4.23,3.6,6.6,'E')
     openings([ground?'entry':'sash',-3.6,.54],['window',3.6,.04],['passage',-2.82,-1.6],
       ['door',-2.8,1.6],['door',1.59,1.6],['bathWindow',3.6,3.07],
       [top?'french':'door',.81,5.43],[ground?'slider':'fullWindow',-1.43,6.6],
       [ground?'bay':'fullWindow',0,-6.6],['sash',3.6,-4.21])
     if(!top)openings(['sash',2.21,6.6])
     if(ground){
       entry(-3.6,.54,true);put('pine',-5.41,-5.29);put('birch',5.45,4.9)
       put('maple',-5.28,6.88);row('bambooGrove',4.88,-5.31,3,90)
       deck('门前平台',-3.61,6.68,.81,8.92);put('bench',-2.72,8.26)
     }
   }
   if(i===5){
     stairs(0,0)
     room(ground?'庭院餐厨':'北卧',ground?'dine':'bed',-5.8,-7.9,0,-3.6,ground?'N':'W')
     room(ground?'花厅':'书房',ground?'tea':'studio',0,-7.9,5.8,-3.6,'E')
     room(ground?'客厅':'主卧',ground?'living':'master',-5.8,3.6,0,7.9,'W')
     room(ground?'前厅':'次卧',ground?'foyer':'child',0,3.6,5.8,7.9,'E')
     room('卫浴','bath',-5.8,-3.6,-1.6,-1.33,'S')
     room(ground?'洗衣房':'衣帽间',ground?'utility':'closet',1.6,1.33,5.8,3.6,'E')
     openings(['door',-.84,-3.6],['door',.8,-3.6],['door',-.84,3.6],['door',.8,3.6],
       ['door',-1.6,-2.91],['door',1.6,2.87],['bathWindow',-4.22,-1.33],['sash',3.79,1.33],
       [ground?'bay':'window',-2.87,-7.9],['fullWindow',2.95,-7.9],
       [ground?'entry':'window',2.98,7.9],['fullWindow',-2.96,7.9],
       [ground?'slider':'fullWindow',-1.6,.56],['window',1.6,-.45],
       [ground?'slider':'window',3.82,-3.6],['window',-3.61,3.6])
     if(ground){
       openings(['shoji',0,-4.88],['passage',0,5.36])
       entry(2.98,7.9)
       put('pond',-4.33,.86,90);put('lantern',-2.55,-.81);put('reed',-5.75,1.94)
       put('maple',-6.94,-1.04);put('bambooGrove',-6.98,2.18)
       deck('赏花露台',1.72,-3.6,5.8,-1.21);put('bench',4.86,-2.53,-90)
       put('sakura',6.44,-.45);put('rock',4.33,.42);put('flowers',2.69,-.21)
       row('gardenWall',-7.86,-4.2,4,90);row('gardenWall',8.43,-4.2,4,90)
     }
   }
   if(i===6){
     stairs(0,0,true)
     room('卫浴','bath',-3.6,-4.2,0,-1.6)
     room(ground?'洗衣间':'衣帽间',ground?'utility':'closet',0,-4.2,3.6,-1.6,'E')
     if(ground)room('泳池门厅','foyer',-3.6,1.6,3.6,4.2,'W')
     else{
       deck('观景长露台',-3.6,1.6,3.6,4.2)
       rail(-3.58,4.08,3.58,4.08)
       put('bench',-2.05,2.1);put('bench',2.05,2.1);put('pot',3.01,3.43)
     }
     room(ground?'西厨餐厅':'次卧',ground?'dine':'bed',-8.6,-5,-3.6,-.09,ground?'N':'W')
     room(ground?'会客厅':'主卧',ground?'living':'master',-8.6,-.09,-3.6,4.2,'W')
     room(ground?'休闲厅':'工作室',ground?'tea':'studio',3.6,-5,8.6,-.09,'E')
     room(ground?'客卧':'儿童房',ground?'bed':'child',3.6,-.09,8.6,4.2,'E')
     openings(['door',-2.82,-1.6],['door',2.79,-1.6],['bathWindow',-1.72,-4.2],['window',1.85,-4.2],
       [ground?'passage':'slider',0,1.6],['door',-3.6,-.83],['door',3.6,-.83],
       ['door',-3.6,.79],['door',3.6,.79],[ground?'bay':'window',-6.06,-5],['fullWindow',6.05,-5],
       [ground?'slider':'fullWindow',-6.19,4.2],['fullWindow',6.04,4.2])
     if(ground){
       openings(['passage',-4.65,-.09],['entry',-2.54,4.2],['slider',.68,4.2])
       entry(-2.54,4.2);put('pool',2.31,6.82)
       deck('日光木台',-8.6,4.28,-4.11,8.77);put('patio',-6.39,6.61)
       put('tree',8.26,6.72);put('birch',-9.94,-5.68)
       row('yucca',.47,8.81,6);put('pine',6.47,-7.34);put('shrub',9.91,1.83)
     }
   }
   if(i===7){
     stairs(0,-3.9,true)
     room('客卫','bath',-9.4,-5.5,-6.4,-2.81)
     room(ground?'家务间':'衣帽间',ground?'utility':'closet',-6.4,-5.5,-3.6,-2.81)
     room(ground?'小茶室':'书斋',ground?'tea':'studio',-9.4,-2.81,-3.6,1.26,'W')
     room(ground?'长辈房':'主卧',ground?'bed':'master',-9.4,1.26,-3.6,5.5,'W')
     room(ground?'厨房与餐室':'次卧',ground?'dine':'bed',3.6,-5.5,9.4,.11,ground?'N':'E')
     room(ground?'会客厅':'儿童房',ground?'living':'child',3.6,.11,9.4,5.5,'E')
     openings(['window',0,-5.5],[ground?'entry':'fullWindow',0,-2.3],['passage',-3.6,-3.71],
       ['door',-6.4,-3.51],['door',-4.59,-2.81],['door',-4.43,1.26],['door',3.6,-3.21],
       [ground?'passage':'door',4.73,.11],['bathWindow',-7.83,-5.5],['bathWindow',-5.02,-5.5],
       [ground?'bay':'window',6.48,-5.5],['fullWindow',-6.57,5.5],['fullWindow',6.6,5.5],
       [ground?'shoji':'window',-3.6,-.56],[ground?'shoji':'window',-3.6,3.61],[ground?'shoji':'window',3.6,2.63])
     if(ground){
       entry(0,-2.3);put('pavilion',-3.66,7.41);put('maple',-2.03,.68)
       row('bambooGrove',2.68,-1.18,3,90)
       put('pine',7.32,7.2);put('lantern',2.29,4.44)
       put('pine',-9.11,-7.29);put('pine',8.76,-7.26)
       row('gardenWall',-8.5,8.87,2);row('gardenWall',3.82,8.87,3)
     }
   }

   if(i===8){
     stairs(0,0)
     room('浴室','bath',-1.6,-6.7,1.6,-3.6)
     room(ground?'入户前厅':'书廊',ground?'foyer':'nook',-1.6,3.6,1.6,6.7,'W')
     room(ground?'餐厨一体':top?'画室':'北卧',ground?'dine':top?'studio':'bed',-6.7,-6.7,-1.6,-2.32,ground?'N':'W')
     room(ground?'会客厅':top?'茶室':'主卧',ground?'living':top?'tea':'master',1.6,2.32,6.7,6.7,'E')
     if(top){
       for(const j of pair){
         const x1=j<0?-6.7:1.6,x2=j<0?-1.6:6.7,z1=j<0?-2.32:-2.1,z2=j<0?2.1:2.32
         deck(j<0?'南露台':'北露台',x1,z1,x2,z2)
         rail(j*6.61,z1,j*6.61,z2)
         rail(x1,-j*2,x2,-j*2)
         put('bench',j*5.86,0,-j*90);put('pot',j*5.51,j*1.41)
       }
     }else{
       room(ground?'家庭工作室':'儿童房',ground?'studio':'child',-6.7,-2.32,-1.6,2.1,'W')
       room(ground?'客房':'休闲厅',ground?'bed':'tea',1.6,-2.1,6.7,2.32,'E')
     }
     openings([ground?'entry':'window',.22,6.7],['door',-.44,-3.6],['passage',-.26,3.6],
       ['door',-1.6,-2.96],['door',1.6,2.96],['bathWindow',-.04,-6.7],
       [ground?'bay':'fullWindow',-4.24,-6.7],['fullWindow',4.13,6.7],
       [top?'slider':'door',-3.08,-2.32],[top?'slider':'door',3.12,2.32])
     if(!top)openings(['door',-1.6,.78],['window',-4.08,2.1],['window',4.08,-2.1])
     if(ground){
       entry(.22,6.7)
       put('birch',-4.61,4.14);put('birch',-6.13,6.58)
       put('pine',7.47,-6.1);put('pond',4.49,-5.21)
       put('reed',2.52,-4.61);put('lantern',6.28,-6.53);put('maple',8.33,6.36)
       deck('西侧平台',-6.7,2.18,-1.68,3.52)
       put('bench',-5.02,2.68);put('pot',-2.58,2.84)
       openings(['sash',1.6,-2.86],['sash',-1.6,2.86])
     }
   }
   if(i===9){
     stairs(-5.4,0)
     room('卫浴','bath',-7,-6.31,-3.8,-3.6)
     room(ground?'前厅':'楼层起居室',ground?'foyer':'nook',-7,3.6,-3.8,6.31,'W')
     room('内廊','hall',-3.8,-.88,7,.88)
     room(ground?'厨房与餐厅':top?'工作室':'主卧',ground?'dine':top?'studio':'master',-3.8,-5.7,1.59,-.88,ground?'N':'W')
     room(ground?'会客厅':top?'茶室':'次卧',ground?'living':top?'tea':'bed',-3.8,.88,1.59,5.7,'W')
     if(!top){
       room(ground?'手作间':'书房','studio',1.59,-5.7,7,-.88,'E')
       room(ground?'客房':'儿童房',ground?'bed':'child',1.59,.88,7,5.7,'E')
     }else{
       for(const j of pair){
         deck(j<0?'观星花园':'南向茶台',1.59,j<0?-5.7:.88,7,j<0?-.88:5.7)
         rail(1.63,j*5.59,6.9,j*5.59);rail(6.92,j*5.59,6.92,j*.92)
         put(j<0?'pergola':'patio',4.42,j*3.32)
         put('pot',6.14,j*4.65)
       }
       put('bench',4.41,-4.1)
     }
     openings([ground?'entry':'window',-5.61,6.31],['door',-5.76,-3.6],['bathWindow',-5.4,-6.31],
       ['passage',-5.76,3.6],['window',-7,0],['door',-3.8,0],['sash',7,0],
       ['door',.48,-.88],['door',.48,.88],[top?'slider':'door',3.14,-.88],[top?'slider':'door',3.14,.88],
       [ground?'bay':'window',-1.23,-5.7],[ground?'slider':'fullWindow',-1.24,5.7])
     if(!top)openings(['fullWindow',4.3,-5.7],['window',4.28,5.7])
     else openings(['shoji',1.59,-3.4],['shoji',1.59,3.4])
     if(ground){
       entry(-5.61,6.31)
       deck('茶歇平台',-3.5,5.78,2.41,8.33)
       put('bench',1.23,6.89,-90);put('flowers',-2.91,6.21)
       put('sakura',8.94,5.59);put('tree',-8.87,-5.76)
       put('pond',8.91,-2.4,90);put('reed',9.24,-.23)
       put('bambooGrove',3.21,-7.15);put('pine',6.11,-6.98);put('maple',5.11,7.11)
     }
   }
 }
 s.f=0
 border()
 for(const def of furnishing)decorate(def)
 s.f=0
 return s

 function decorate({r,kind,side}){
   s.f=r.f
   const angle={N:0,S:180,E:-90,W:90}[side]
   const sideways=side==='W'||side==='E'
   const [width,depth]=sideways?[r.c-r.z,r.b-r.x]:[r.b-r.x,r.c-r.z]
   const x=(r.x+r.b)/2,z=(r.z+r.c)/2,a=Math.cos(angle*Math.PI/180),b=Math.sin(angle*Math.PI/180)
   const entries=s.items.filter(o=>o.f===r.f&&o.wall&&o.x>=r.x-.02&&o.x<=r.b+.02&&o.z>=r.z-.02&&o.z<=r.c+.02)
   function place(id,u,v,rot=0,y,color){
     const meta=sku[id],h=y??meta.base??0,dir=angle+rot
     const xx=round(x+a*u+b*(v-depth/2)),zz=round(z-b*u+a*(v-depth/2))
     const rad=dir*Math.PI/180
     const dx=(meta.w*Math.abs(Math.cos(rad))+meta.d*Math.abs(Math.sin(rad)))/2
     const dz=(meta.d*Math.abs(Math.cos(rad))+meta.w*Math.abs(Math.sin(rad)))/2
     if(xx-dx<r.x+.067||xx+dx>r.b-.067||zz-dz<r.z+.067||zz+dz>r.c-.067)return
     if(h+meta.h>.05&&h<2.19){
       for(const q of entries){
         const p=sku[q.id],door=p.opening==='door'
         const guard=door?.73:.22,half=door?p.w*.49:p.w*.5
         if(h>=q.y+p.h||h+meta.h<=q.y||(id==='shower'&&q.id==='bathWindow'))continue
         if(Math.abs(q.x-xx)<dx+(q.a?guard:half)&&Math.abs(q.z-zz)<dz+(q.a?half:guard))return
       }
     }
     return put(id,xx,zz,dir,y,color)
   }
   const mid=depth*.5,edge=width*.5
   const lamp=(id='ceilingLight',v=mid)=>place(id,0,v)
   if(kind==='living'){
     const focus=Math.min(1.93,mid-.04)
     const linen=['#e6dac5','#d5ba97','#d8d4c0','#d2c7b5','#c7ccca','#ddd1b6','#c4d4cf','#ded3bd','#d0b19c','#ccd2bd']
     place(i===4&&r.f===2?'loveseat':'sofa',0,.629,0,0,i===4&&r.f===2?'#b87a49':linen[i])
     place('rug',0,focus);place('coffee',0,focus,0,.021)
     place('tray',0,focus,0,.414)
     place('art',0,.129,0,1.18,accent)
     place('floorlamp',-edge+.397,.535)
     if(width>4.68)place('armchair',edge-.744,focus+.326,-64,0,accent)
     if(place('sideboard',0,depth-.34,180))place('tv',0,depth-.34,180)
     else place('console',edge-.349,depth-.98,-90)
     lamp(i%3===2?'pendant':'chandelier',focus)
     if(depth>5.4)place('pot',-edge+.57,depth-.69)
   }else if(['master','bed','child'].includes(kind)){
     const single=kind==='child',amt=single?.34:0
     place(single?'single':'bed',-amt,1.249,0,0,single?'#95a58c':i%2?'#af8969':'#aa9780')
     if(!single)place('rug',0,1.849,0,0,'#c6b79e')
     for(const j of pair){
       if(single&&j>0)continue
       if(place('nightstand',j*1.303,.369))place('deskLamp',j*1.303,.369,0,.52,accent)
     }
     if(single){
       place('bookcase',edge-.366,1.12,-90)
       if(place('labtable0',-.09,depth-.561,180)){
         place('labchair0',-.11,depth-1.41,0)
         place('lablaptop0',-.09,depth-.561,180,.76)
       }
     }else{
       for(const pos of [0,edge-1.363,1.363-edge])if(place('wardrobe',pos,depth-.446,180))break
       if(depth>5.08)place('stoolBench',0,2.856)
       place('art',0,.13,0,1.327,accent)
     }
     lamp('ceilingLight',mid)
   }else if(kind==='dine'){
     const offset=-.481
     place('kitchen',offset,.436,0,0,i%2?'#b0b8a4':'#d4c9ac')
     place('sink',offset+1.35,.436,0,0,i%2?'#b0b8a4':'#d4c9ac')
     place('stove',offset-1.35,.436);place('hood',offset-1.35,.335)
     place('fridge',1.839,.494)
     place('kettle',offset-.6,.52);place('espresso',offset+.31,.43)
     const q=(depth+.75)/2
     if(place('dining',0,q)){
       place('vase',0,q)
       for(const j of pair)for(const k of pair)place('chair',k*.46,q+j*.711,j===1?180:0)
     }
     lamp('pendant',q)
   }else if(kind==='bath'){
     const u=-edge+.606
     if(place('basin',u,.376))place('mirror',u,.119)
     place('toilet',u+(width<2.75?.746:.87),.494)
     place('shower',edge-.582,.582)
     if(depth>=3.62)place('tub',0,depth-.571,180)
     place('runner',-.17,1.41)
     place('towelbar',-edge+.166,1.38,90)
     lamp()
   }else if(kind==='utility'){
     place('washer',-edge+.451,.441);place('dryer',-edge+1.094,.441)
     place('sink',-edge+1.878,.441)
     place('wallunit',-edge+1.08,.296)
     if(width>3.3)place('basket',edge-.462,.482)
     lamp()
   }else if(kind==='closet'){
     if(width<2.56||!place('wardrobe',0,.439))place('dresser',0,.382)
     place('runner',0,1.34);lamp()
   }else if(kind==='studio'){
     const table='labdesk0'
     if(place(table,0,.636)){
       place('labchair0',0,1.583,180)
       place('labmonitor0',-.021,.492,0,.76)
       place('labkeyboard0',0,.866,0,.76)
       place('labmouse0',.338,.856,0,.76)
     }
     place('bookcase',-edge+.401,mid+1.04,90)
     place('art',0,.13,0,1.536,accent)
     place('pot',edge-.649,.726)
     lamp()
   }else if(kind==='tea'){
     place('console',0,.329)
     place('vase',0,.329,0,.82)
     place('art',0,.134,0,1.434,accent)
     place('roundtable',0,mid);place('tray',0,mid,0,.75)
     for(const j of pair){
       place('chair',j*.887,mid,-90*j)
       place('chair',0,mid+j*.887,j>0?180:0)
     }
     lamp('pendant')
     place('pot',-edge+.651,.883)
   }else if(kind==='nook'){
     if(i===3){
       place('armchair',edge-.94,.831,0,0,accent)
       place('floorlamp',edge-1.623,.51)
       place('rug',0,mid)
     }else if(place('armchair',0,.7,0,0,accent)){
       if(place('sidetable',-.812,.615))place('books',-.812,.615,0,.54)
     }else{
       place('armchair',-edge+1.14,.768,0,0,accent)
       place('floorlamp',-edge+1.93,.509)
       place('rug',0,mid)
     }
     lamp()
   }else if(kind==='foyer'){
     const offset=i===3?edge-.978:0
     place('console',offset,.365)
     place('mirror',offset,.129,0,1.061)
     place('runner',0,1.137);lamp()
     if(depth>3.75)place('pot',-edge+.529,depth-.719)
   }else if(kind==='hall'){
     for(const j of [-1,0,1])place('spot',j*2.89,mid)
     place('art',.108,.126)
   }
 }
}
