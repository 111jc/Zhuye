import {viewport,nailPoints} from './render.js'
import {makeHome,len,area,point,project,inside,uid,clamp,snap,addWall,addRoom,quick,attach,nearest} from './home.js'
import {sku,products,favorite,quotes} from './catalog.js'
import {thumbnail,loadThumbs} from './thumbs.js'
import {brand,icon} from './icons.js'
import {plans,planSVG} from './plans.js'

const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
const btn=(id,ic='',label='',cl='',title='',size=18)=>`<button data-act="${id}" class="${cl}" title="${esc(title||label)}" aria-label="${esc(title||label||id)}">${icon(ic,size)}${label}</button>`
const sq=(act,ic,title,cl='')=>btn(act,ic,'','sq '+cl,title,19)
const line='<div class="sep"></div>'
const field=(key,label,v,min,max,step=.1)=>`<label>${label}<input type="number" min="${min}" max="${max}" step="${step}" value="${snap(v,.001)}" data-field="${key}"></label>`
const active=x=>x?'active':''
const stack=(heading,body,close='cancel')=>`<div class="stack"><div class="spread"><h3>${esc(heading)}</h3>${sq(close,'X','关闭')}</div>${body}</div>`
const num=v=>Number(v).toLocaleString('zh-CN',{maximumFractionDigits:2})
const slot='habitat-autosave-1',isTest=location.hash==='#test'
let s,plan=null
try{if(!isTest){let a=JSON.parse(localStorage.getItem(slot));if(a?.s.v===1){s=a.s;plan=a.plan}}}catch{}
s??=makeHome()
let tab='shop',cat='精选',query='',mini=false,tool='select',chosen='',selection='',edit='',start=null,candidate=null,lastPosition=null,wire=false,ceil=false,angle=0,view,toastTimer,mouse,oldCut='',grid=.1,planGroup=0,planIndex=0,planFloor=0
let history=[],future=[],timed,down,painted,dragged,grout=false
const sections={shop:['精选','客厅','卧室','餐厅','厨卫','家电','灯具','装饰','书房','门窗','楼梯','地板','瓷砖','墙面','吊顶','水电','辅材','园艺','庭院','户外'],garden:['园艺','庭院','户外'],build:['门窗','楼梯','墙面','地板'],work:['瓷砖','地板','墙面','吊顶','水电','辅材','灯具']}
const tabs=[['select','MousePointer2','选择'],['build','BrickWall','建造'],['work','Hammer','施工'],['shop','ShoppingBag','商店'],['garden','Trees','庭院'],['plan','ImagePlus','图纸']]
const compass=(yaw,zoom)=>{let n=$('.compass i');if(n)n.style.transform='rotate('+yaw+'rad)';if($('#zoom'))$('#zoom').textContent=Math.round(zoom*100)+'%'}
let bob=true,eyeHeight=1.62,exterior=false,pipeY=0
function walkFloor(f){s.f=f;if(view?.view==='walk')drawUI()}
const api=()=>({s,plan,tool,selection,edit,wire,ceil,compass,walkFloor,exterior})
function adjustFov(amount){
 if(view.view!=='walk')return
 const cam=view.camera
 cam.fov=clamp(cam.fov+amount,28,98);cam.updateProjectionMatrix()
 view.invalidate()
 if($('#fov'))$('#fov').value=cam.fov
 if($('#fovNum'))$('#fovNum').textContent=cam.fov+'°'
}
const money=x=>(s.usd?'$':'¥')+num(x)
const price=(p,n=1)=>snap((s.usd?p.usd:p.price)*n,.01)
const rate=()=>s.usd?7:1
const find=key=>[...s.items,...s.rooms,...s.walls,...s.lines].find(o=>o.key===key)
const current=()=>find(selection)
const product=()=>sku[chosen]
function toast(msg){
 clearTimeout(toastTimer);$('#toast').textContent=msg;$('#toast').classList.add('show')
 toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2350)
}
function save(notice=false){
 if(isTest)return
 try{localStorage.setItem(slot,JSON.stringify({s,plan}));if(notice)toast('已保存到本机浏览器')}
 catch{toast('浏览器储存空间不足，请导出存档文件')}
}
function snapshot(){return {s:JSON.stringify(s),plan:plan?{...plan}:null}}
function undo(redo=false){
 let from=redo?future:history,to=redo?history:future
 if(!from.length)return
 to.push(snapshot());let t=from.pop();s=JSON.parse(t.s);plan=t.plan
 reset();redraw();view.setView(view.view,true);save()
}
function change(fn,description='',cost=0,group=false){
 if(!Number.isFinite(cost))return false
 if(cost>0&&!s.free&&s.coins+1e-6<cost*rate()){toast('预算不足，可在钱包补充资金或开启自由模式');return false}
 if(!group){history.push(snapshot());if(history.length>65)history.shift();future.length=0}
 if(cost&&!s.free){s.coins=snap(s.coins-cost*rate(),.01);s.bills.unshift({name:description,sum:money(cost)});if(s.bills.length>300)s.bills.pop()}
 fn();clearTimeout(timed);timed=setTimeout(()=>save(),300)
 return true
}
function reset(){
 exterior=false;pipeY=0
 tool='select';selection=chosen=edit='';candidate=lastPosition=start=null;angle=0;grout=false
 view?.ghost(null);view?.hintsAt(null);view?.highlight('')
 if(oldCut){view.cut=oldCut;oldCut=''}
}
function redraw(rebuild=true){
 drawUI()
 if(rebuild)view?.rebuild()
 else view?.highlight(selection)
}
function drawUI(){
 if(view?.view!=='walk')document.body.classList.remove('immersive')
 const walking=view?.view==='walk'
 if(walking)mini=true
 document.body.dataset.day=s.day
 document.documentElement.style.setProperty('--dock',walking?'0px':mini?'77px':'')
 $('#stage').className=tool==='select'?'':'drawing'
 $('header').innerHTML=`<div class="row">${brand}${line}<button class="proj" data-act="project"><span>${esc(s.name)}</span>${icon('ChevronDown',15)}</button></div>
 <div class="segment">${[['3d','Box','3D 设计'],['2d','Grid2X2','平面'],['walk','Footprints','漫游']].map(([id,ic,n])=>btn('view:'+id,ic,n,active(view?.view===id))).join('')}</div>
 <div class="tail">${sq('undo','Undo2','撤销 Ctrl+Z')}${sq('redo','Redo2','重做 Ctrl+Y')}${line}${sq('light',({day:'Sun',sunset:'Sunset',night:'Moon'})[s.day],'光照和画质')}${sq('camera','Camera','导出当前画面')}${sq('help','CircleHelp','玩法指南','noSm')}${btn('save','Save','保存','primary')}</div>`
 $('[data-act=undo]').disabled=!history.length;$('[data-act=redo]').disabled=!future.length
 const a=s.rooms.filter(r=>r.f===s.f&&!r.out).reduce((a,r)=>a+area(r),0)
 $('#floor').innerHTML=`<div class="glass row">${btn('floors','Layers',(s.f+1)+'F '+icon('ChevronDown',14),'','切换楼层')}${line}<span class="stat">${num(a)} m²</span></div>${walking?'':btn('gallery','LayoutTemplate','户型库','glass','40 套预设户型')}`
 $('#rail').innerHTML=walking?'':tabs.map(([id,ic,label],i)=>(i===1||i===5?'<div class="break"></div>':'')+btn('tab:'+id,ic,label,active(tab===id),label,22)).join('')
 $('#tools').innerHTML=walking?btn('view:3d','ArrowLeft','退出漫游','glass'):`<div class="balance glass"><span class="coin">${s.usd?'$':'¥'}</span><span>${s.free?'∞':num(Math.floor(s.coins/rate()))}</span>${sq('wallet','Plus','预算与采购记录','soft')}</div>
 <div class="segment glass">${btn('mode:fast','Zap','快速',active(s.mode==='fast'))}${btn('mode:manual','Hand','手动',active(s.mode==='manual'))}</div>
 <button class="compass" title="回到正北视角" data-act="north"><i><b>N</b></i></button>
 <div class="tower glass">${sq('visibility','Layers','墙体、吊顶与管线')}${sq('fit','Scan','复位视角 F')}</div>
 <div class="tower glass">${sq('in','Plus','放大')}<div class="mini" id="zoom"></div>${sq('out','Minus','缩小')}</div>`
 if(exterior)$('#floor').innerHTML+=btn('interior','Eye','返回室内','primary')
 if(walking)$('#tools').innerHTML+='<div class="glass stack cameraTools">'+btn('fly',view.walk.fly?'Move3d':'Footprints',view.walk.fly?'自由相机 · F':'步行视角 · F','soft')+btn('lenses','Camera','相机设置')+btn('immersive','Maximize2','沉浸 · H')+'</div>'
 drawTray();details();status();view?.size()
}
function drawTray(){
 const t=$('#tray'),prev=$('.products')?.scrollLeft||0,tabPos=$('.tabs')?.scrollLeft||0
 t.className=mini?'compact':''
 if(view?.view==='walk'){t.innerHTML='';return}
 if(mini){
  t.innerHTML=btn('expand','ShoppingBag','打开商店','soft')+line+btn('tool:room','Square','画房间')+btn('tool:wall','BrickWall','筑墙')+btn('tool:measure','Ruler','测量')+btn('tab:work','Hammer','施工')+btn('gallery','LayoutTemplate','户型库')
  return
 }
 const cats=sections[tab]||sections.shop
 const name=tabs.find(([id])=>id===tab)||tabs[3]
 const title=sections[tab]?name:tabs[3]
 t.innerHTML=`<div class="trayhead"><h3>${icon(title[1],19)}${title[2]}</h3>${line}<div class="tabs">${cats.map(c=>btn('cat:'+c,'',c,active(c===cat&&!query))).join('')}</div>${sq('categories','ChevronDown','全部分类')}<div class="search">${icon('Search',16)}<input placeholder="搜索物品或材料" id="search" value="${esc(query)}"></div>${sq('collapse','ChevronDown','收起商店')}</div><div class="products"></div>${sq('more','ChevronRight','查看更多','scrollmore')}`
 $('.tabs').scrollLeft=tabPos
 $('.tabs .active')?.scrollIntoView({block:'nearest',inline:'nearest'})
 fillProducts(prev)
}
function fillProducts(pos=0){
 const list=query?products.filter(p=>(p.name+p.cat+p.spec+p.id).toLowerCase().includes(query.toLowerCase())):cat==='精选'?favorite.map(id=>sku[id]).filter(Boolean):products.filter(p=>p.cat===cat)
 $('.products').innerHTML=list.map(p=>`<button class="product ${active(chosen===p.id)}" data-act="buy:${p.id}" title="${esc(p.name)} · ${esc(p.spec)} · ${money(price(p))}${p.unit?'/'+p.unit:''}">${p.finish?`<div class="swatch" style="background-color:${p.color}" data-thumb="${p.id}"></div>`:`<img alt="" class="thumb" data-thumb="${p.id}">`}<span>${esc(p.name)}</span><small>${money(price(p))}${p.unit?' / '+p.unit:''}</small></button>`).join('')||'<div class="empty">没有找到匹配商品，试试“沙发”“水管”或“冰箱”</div>'
 $('.products').scrollLeft=pos;$('.scrollmore').hidden=$('.products').scrollWidth<=$('.products').clientWidth
 loadThumbs(view)
}
const tools={room:['Square','画房间','两点确定房间的对角，可直接拖画'],wall:['BrickWall','画墙','两点确定墙的起点和终点，按 Shift 对齐'],measure:['Ruler','测距','点击两点测量直线距离'],yard:['LandPlot','铺庭院','点击对角两点铺设户外地面'],route:['Cable','走水电','依次点击布设管线，Shift 对齐，右键收尾'],tile:['Grid2X2','铺贴','点击地面逐块铺贴，可拖动连铺'],paint:['PaintRoller','刷漆','按住鼠标沿墙横向滚涂'],floor:['SquareDashed','铺地','点击房间地面整间铺设'],wallFinish:['PaintRoller','刷墙','点击墙面整体更换材料'],nail:['Hammer','吊顶钉装','点击金色钉位固定板材'],ceiling:['PanelTop','安吊顶','点击房间安装吊顶，漫游查看效果'],quick:['Zap','整屋快装','点击一个房间自动完成水电、铺地、墙漆、吊顶与灯光'],place:['Move','放置','单击购买并放置 · R 旋转 · 右键取消'],sub:['PaintBucket','基层施工','点击房间施工，费用按平方米结算'],calibrate:['Ruler','标尺','在图纸上标记已知长度线段的两端']}
const toolBtn=id=>btn('tool:'+id,tools[id][0],tools[id][1],active(tool===id),'',21)
function status(msg){
 const st=$('#status'),walking=view?.view==='walk',idle=tool==='select'&&!walking&&!selection
 st.className=idle?'idle':''
 st.innerHTML=walking?(view.walk.fly?'自由相机　WASD 移动　Q / E 升降　滚轮变焦　F 步行':'WASD 行走　拖动环视　单击锁定视角　C 蹲下　Shift 快走　F 自由相机'):idle?icon('Mouse',15)+'拖动旋转 · 右键平移 · 滚轮缩放':selection?'':`${icon(tools[tool]?.[0])}<span id="hint">${esc(msg||tools[tool]?.[2])}</span>${tool==='place'?sq('turn','RotateCw','旋转 R'):''}${btn('cancel','X','结束')}`
}
function details(){
 const panel=$('#details'),p=product(),o=current()
 panel.innerHTML=''
 if(view?.view==='walk')return
 if(o){
  const item=sku[o.id],g=o.scale??1,dim=item&&!item.finish?[item.w,item.d,item.h].map(x=>num(x*g)).join(' × ')+' m':''
  let text=''
  if(s.items.includes(o)){
   text=`<p>${esc(item.spec)}<br>${dim}</p><div class="row">${btn('move','Move','移动','soft')}${btn('clone','Copy','复制','soft')}</div>
   ${!o.wall?`<div class="row">${sq('ccw','RotateCcw','左转 45°')}<input aria-label="角度" type="number" min="-360" max="360" value="${snap(o.a,1)}" data-field="a">°${sq('cw','RotateCw','右转 45°')}</div>
   ${field('y','离地高 / m',o.y,0,8,.01)}${field('scale','尺寸倍数',g,.2,4,.05)}`:''}
   <label>主色<input type="color" value="${o.color||item.color}" data-field="color"></label>${item.light?`<hr><div class="row">${btn('switch','Lightbulb',o.on===false?'开灯':'关灯','soft')}<input type="color" value="${o.tint||'#ffcf8a'}" data-field="tint"></div>${field('power','亮度倍数',o.power??1,.1,8,.1)}`:''}`
  }else if(s.rooms.includes(o)){
   text=`<b>${num(area(o))} m²</b><p>${num(o.b-o.x)} × ${num(o.c-o.z)} m · ${sku[o.floor].name}<br>吊顶 · ${sku[o.ceil]?.name||'未安装'}<br>基层 · ${o.layers?.map(k=>sku[k].name).join('、')||'无记录'}</p><label>名称<input data-field="name" maxlength="18" value="${esc(o.name)}"></label>${btn('autofit','Zap','一键装修','soft')}${btn('flooring','Grid2X2','更换地面','soft')}`
  }else if(s.walls.includes(o))text=`<p>长度 ${num(len(o))} m · 层高 3 m<br>墙厚 160 mm · ${sku[o.mat].name}</p>${btn('repaint','PaintRoller','修改墙面','soft')}`
  else text='<p>长度 '+num(routeLength(o.points))+' m</p>'
  panel.innerHTML=stack(item?.name||o.name||'墙体',text+'<div class="row">'+btn('focus','Focus','聚焦')+btn('delete','Trash2','拆除','danger')+'</div>');return
 }
 if(p){
  let msg=p.opening?'移动到墙边自动吸附，点击墙面开洞安装。':tools[tool]?.[2]
  panel.innerHTML=stack(p.name,`<p>${esc(p.spec)}${p.finish?'':'<br>'+[p.w,p.d,p.h].join(' × ')+' m'}</p><b>${edit?'已购买':money(price(p))+(p.unit?' / '+p.unit:'　每件')}</b><p>${msg}</p>${tool==='place'&&!p.opening?btn('turn','RotateCw','旋转 45° · R','soft'):''}${p.cat==='瓷砖'?btn('wallTile','BrickWall','改贴墙面','soft'):''}${p.cat==='户外'?btn('terrain','LandPlot','整片地块换材质','soft'):''}${p.lab?btn('quotes','ScrollText','参考商品价格'):''}${tool==='tile'?'<p>铺贴顺序 · 基层找平 → 涂胶 → 排砖 → 填缝</p>'+btn('grout','Check','填缝收尾','soft'):''}${tool==='route'?field('pipe','管线标高 / m',pipeY+.08,.08,2.85,.01)+btn('rise','ArrowUpDown','在端点接立管','soft')+btn('finishRoute','Check','结束本段','soft'):''}${btn('cancel','X','结束操作')}`);return
 }
 if(tab==='build'||['room','wall','measure'].includes(tool)){
  panel.innerHTML=stack('户型建造',`<div class="seg">${['room','wall','measure'].map(toolBtn).join('')}${btn('cat:门窗','DoorOpen','门窗')+btn('floors','Layers','增建楼层')+btn('lot','LandPlot','地块尺寸')+btn('roof','House','屋顶外观')+btn('gallery','LayoutTemplate','户型库')}</div>
  <label>吸附间距<select data-field="grid">${[.01,.05,.1,.25,.5,1].map(n=>`<option ${grid===n?'selected':''} value="${n}">${n} m</option>`).join('')}</select></label>${btn('precise','Ruler','输入尺寸建房','soft')}${btn('tab:plan','ImagePlus','导入户型图')}`)
 }else if(tab==='work'){
  panel.innerHTML=stack('装修施工',`${btn('progress','ClipboardList','查看施工清单','soft')}<div class="seg">${toolBtn('quick')}${btn('whole','House','本层快装')}${btn('cat:水电','Cable','排水布线')}${btn('cat:辅材','PaintBucket','基层处理')}${btn('cat:瓷砖','Grid2X2','铺贴瓷砖')}${btn('cat:墙面','PaintRoller','墙漆墙饰')}${btn('cat:吊顶','Hammer','吊顶钉装')}${btn('cat:灯具','Lightbulb','布置灯光')}</div><p>${s.mode==='manual'?'从商店挑选材料，在场景中逐步施工。':'选择材料点击整面施工，或使用快装自动完成多个工序。'}</p>${btn('wire','Cable',wire?'隐藏管线':'显示管线','soft')}`)
 }else if(tab==='plan'){
  panel.innerHTML=stack('户型图底图',btn('photo','ImagePlus',plan?'替换户型图':'导入本地图片','primary')+(plan?`<p>${plan.f+1}F · ${num(plan.w)} × ${num(plan.w/plan.ratio)} m</p>${btn('tool:calibrate','Ruler','用两点校准比例','soft')}${field('plan.w','图宽 / m',plan.w,1,150)}${field('plan.x','左右 / m',plan.x,-60,60)}${field('plan.z','前后 / m',plan.z,-60,60)}${field('plan.a','旋转 / °',plan.a,-360,360,1)}<label>透明度<input data-field="plan.alpha" type="range" min=".05" max="1" step=".05" value="${plan.alpha}"></label><div class="row">${btn('planShow','Eye',plan.show?'隐藏':'显示')}${btn('planRemove','Trash2','移除')}</div>${btn('tool:room','Square','沿图建房','primary')}`:'<p>支持 PNG、JPG、WebP。建议在空地上导入，标记已知距离后沿图画房间和墙。</p>'+btn('new:empty','Plus','从空地开始','soft'))+btn('load','FileUp','导入游戏存档'))
 }
}


let library=[],lengthMeasured=0
function modal(title,body,cl=''){
 $('#overlay').hidden=false
 $('#overlay').innerHTML=`<div class="modal ${cl}" role="dialog" aria-label="${esc(title)}">${stack(title,body,'close')}</div>`
}
function close(){ $('#overlay').hidden=true;$('#overlay').innerHTML='';$('#pop').innerHTML='' }
function pop(el,content){
 const p=$('#pop'),r=el.getBoundingClientRect();p.innerHTML=content
 let b=p.getBoundingClientRect()
 p.style.left=clamp(r.left,8,innerWidth-b.width-10)+'px';p.style.top=(r.bottom+b.height+8<innerHeight?r.bottom+6:Math.max(8,r.top-b.height-5))+'px'
}
const floorArea=h=>h.rooms.reduce((sum,r)=>sum+(r.out?0:area(r)),0)
function showGallery(refresh=false){
 if(refresh||!library.length)library=plans(planGroup)
 const h=library[planIndex]
 let tags=['庭院平房','现代平层','多层别墅','美式住宅']
 modal('户型库 · 40 套',`<div class="row gallerytabs">${tags.map((t,i)=>btn('type:'+i,'',t,active(planGroup===i))).join('')}</div>
 <div class="galleryBody"><div class="planList">${library.map((q,i)=>`<button class="${active(i===planIndex)}" data-act="preset:${i}">${planSVG(q)}<b>${q.name}</b><small>${num(floorArea(q))} ㎡ · ${q.levels} 层</small></button>`).join('')}</div>
 <div class="stack preview"><div class="spread"><h2>${h.name}</h2><span class="sub">${num(floorArea(h))} ㎡</span></div>
 <div class="blueprint">${planSVG(h,planFloor)}<b>↑ 北</b></div>
 <div class="spread"><b>${h.style}</b><div class="row">${Array.from({length:h.levels},(_,i)=>btn('showlevel:'+i,'',(i+1)+'F',active(i===planFloor))).join('')}</div></div>
 <p>${h.note}</p><small>${h.rooms.filter(r=>!r.out).length} 个室内分区 · ${h.insulation}</small>
 <div class="row">${btn('choose:bare','Hammer','毛坯开局','soft')}${btn('choose:full','House','带家具入住','primary')}</div></div></div>`,'wide')
 $('.planList .active')?.scrollIntoView({block:'nearest'})
}
function switchHome(h,img=null){
 change(()=>{s=h;plan=img});reset();close();tab='shop';mini=false;cat='精选';query='';ceil=wire=false;view.cut='auto';view.setView('3d');redraw(false);view.fit();save()
 toast('已打开「'+s.name+'」· 可撤销切换')
}
function saveFile(url,name){
 const a=document.createElement('a');a.href=url;a.download=name;a.click()
}
function startTool(id){
 reset();tool=id
 if(['room','wall','measure'].includes(id)){tab='build';mini=true}
 if(['nail','route','calibrate'].includes(id)&&view.view!=='2d')view.setView('2d')
 redraw()
}
function openTab(id){
 reset();tab=id;query='';mini=id==='select'||id==='plan'
 if(sections[id])cat=sections[id][0]
 if(id==='plan'&&view.view!=='2d')view.setView('2d')
 redraw()
}
function browse(c){
 reset();if(!sections[tab]?.includes(c))tab='shop'
 cat=c;mini=false;query='';redraw()
 if($('.products'))$('.products').scrollLeft=0
}
function buy(id,original=null,clone=false){
 reset();chosen=id
 const p=product(),manual=s.mode==='manual'
 if(!p.finish){
  tool='place'
  candidate=original?{...original}:{id,key:uid(),f:s.f,a:0,y:p.base??0,x:0,z:0}
  if(clone){candidate.key=uid();delete candidate.wall}
  else if(original)edit=original.key
  angle=candidate.a
  if(p.opening&&view.cut!=='full'){oldCut=view.cut;view.cut='full'}
 }else{
  tool=({'地板':manual?'tile':'floor','瓷砖':manual?'tile':'floor','墙面':manual?'paint':'wallFinish','户外':'yard','吊顶':manual?'nail':'ceiling','水电':'route','辅材':'sub'})[p.cat]
  if(tool==='route')wire=true
  if(['nail','route'].includes(tool)&&view.view!=='2d')view.setView('2d')
  if(['wallFinish','paint'].includes(tool)&&view.view==='2d')view.setView('3d')
 }
 redraw()
}
function deleteCurrent(){
 const o=current();if(!o)return
 change(()=>{
  const keys=new Set([o.key])
  if(s.rooms.includes(o)){
   for(const w of s.walls)if(w.rkey===o.key){
    const adj=s.rooms.find(r=>r!==o&&r.f===o.f&&!r.out&&inside(r,(w.x+w.b)/2,(w.z+w.c)/2))
    if(adj)w.rkey=adj.key;else keys.add(w.key)
   }
  }
  s.items=s.items.filter(i=>!keys.has(i.key)&&!keys.has(i.wall));s.walls=s.walls.filter(w=>!keys.has(w.key))
  s.rooms=s.rooms.filter(r=>r.key!==o.key);s.lines=s.lines.filter(l=>l.key!==o.key&&l.rkey!==o.key)
 })
 reset();redraw();toast('已拆除 · Ctrl+Z 撤销')
}
function budget(){
 modal('装修钱包',`<div class="spread"><h2>${s.free?'自由建造':money(Math.floor(s.coins/rate()))}</h2>${btn('fund','Plus','追加预算','soft')}</div><div class="row">${btn('currency:cn','','中国 · 人民币',active(!s.usd))}${btn('currency:us','','美国 · 美元',active(s.usd))}</div>
 <div class="spread"><b>自由建造 · 不扣预算</b>${btn('free','',s.free?'已开启':'已关闭',active(s.free))}</div>
 <p>商品采用中美两地游戏估价。余额按固定比例 ¥7 = $1 显示。购买时自动结算，仅使用虚拟资金。</p><hr>
 <div class="spread"><h3>采购记录</h3>${btn('quotes','ScrollText','查看采样报价','soft')}</div>
 <div class="entries">${s.bills.map(b=>`<div class="spread"><span>${esc(b.name)}</span><b>${esc(b.sum)}</b></div>`).join('')||'<p>暂无消费，预设物品已包含在房屋中。</p>'}</div>`)
}
function fastRooms(rooms){
 if(!rooms.length){toast('请先画一个房间');return}
 const cost=rooms.reduce((v,r)=>v+price(sku.oak,area(r))+price(sku.gypsum,area(r))+price(sku.white,(r.b-r.x+r.c-r.z)*6)+price(sku.pendant)+['wire','water','hot'].reduce((x,id)=>x+price(sku[id],r.b-r.x+2*(r.c-r.z)),0),0)
 if(change(()=>rooms.forEach(r=>quick(s,r)),'快装套餐 × '+rooms.length,snap(cost,.01))){
  reset();wire=true;redraw();toast('已完成水电、地板、墙漆、吊顶和照明 · '+money(cost))
 }
}
function applyField(e){
 const k=e.dataset.field,o=current()
 let n=e.type==='number'||e.type==='range'?clamp(Number(e.value),Number(e.min),Number(e.max)):e.value
 if(k==='grid'){grid=Number(n);return}
 if(k==='pipe'){pipeY=snap(n-.08,.01);return}
 if(k?.startsWith('plan.')&&plan)change(()=>plan[k.slice(5)]=n)
 else if(o&&['color','y','a','name','power','tint','scale'].includes(k))change(()=>o[k]=n)
 else return
 redraw()
}
function help(){
 modal('建造指南',`<p><b>开始设计</b>　在户型库选择带家具或毛坯开局。项目菜单可新建空地。在「图纸」导入图片，标定长度后用「建造」沿图描房间，网格最小 1 厘米。</p>
 <p><b>镜头</b>　左键拖动旋转，右键拖动平移，滚轮缩放，F 复位。平面视图始终上北下南。漫游时用 WASD 和鼠标，单击锁定鼠标，C 蹲下，F 切换自由相机后可按 Q / E 升降。滚轮变焦。</p>
 <p><b>装修</b>　商店选物品后单击地面购买，R 旋转，Shift 连续放置，Esc 取消。点选已有物品可移动、改色、调尺寸和离地高度。门窗吸附墙体，灯具可单独调光。</p>
 <p><b>施工</b>　切到手动后，先铺水电，选辅材找平、涂胶，再逐块铺砖、填缝。墙漆可拖刷，吊顶点击金色钉位。快速模式可按面铺装或一键快装。</p>
 <p><b>保存</b>　自动保存到本机浏览器。建议定期导出 JSON 存档。Ctrl+Z 撤销，Ctrl+Y 重做，Delete 拆除。漫游按 H 隐藏界面，P 拍照。游戏仅供设计体验。</p>${btn('close','Check','开始建造','primary')}`)
}
function doAction(id,el){
 let [act,v]=id.split(':'),o=current(),p=product(),modalOpen=!$('#overlay').hidden
 const old=$('.planList')?.scrollTop
 const at=(...a)=>pop(el,...a)
 $('#pop').innerHTML=''
 switch(act){
 case 'fly':view.walk.toggle();drawUI();break
 case 'lenses':at('<div class="stack lens"><b>取景设置</b><label>视场角 <b id="fovNum">'+view.camera.fov+'°</b></label><input id="fov" type="range" min="28" max="98" value="'+view.camera.fov+'"><div class="row">'+btn('focal:42','','特写')+btn('focal:63','','标准')+btn('focal:83','','广角')+'</div>'+field('height','视高 / m',eyeHeight,1.1,2.1,.01)+btn('bob','Footprints',bob?'关闭步态起伏':'开启步态起伏','soft')+btn('camera','Camera','拍照保存','primary')+btn('saveShot','Focus','记录当前机位','soft')+'<div class="seg">'+(s.shots||[]).map((k,i)=>btn('recall:'+i,'','机位 '+(i+1)+' · '+(k.f+1)+'F')).join('')+'</div></div>');break
 case 'focal':adjustFov(+v-view.camera.fov);break
 case 'bob':bob=!bob;view.walk.setBob(bob);break
 case 'rise':if(!start)toast('先点击地面指定起点');else if(start.h===pipeY)toast('先更改管线标高');else between({...start});break
 case 'immersive':document.body.classList.toggle('immersive');view.size();break
 case 'roof':modal('屋顶与外观','<p>选择屋面形式后，在外部查看整栋建筑。回到室内可以继续编辑，漫游时保留屋顶。</p><div class="seg">'+btn('roofStyle:flat','PanelTop','现代平屋面')+btn('roofStyle:metal','House','深灰金属坡顶')+btn('roofStyle:terracotta','House','红陶瓦坡顶')+btn('roofStyle:none','X','移除屋顶')+'</div>');break
 case 'roofStyle':reset();change(()=>{s.roof=v==='none'?null:v});exterior=!!s.roof;close();view.setView('3d');redraw(false);view.fit();break
 case 'interior':exterior=false;view.fit();redraw();break
 case 'saveShot':{
  const cam=view.camera
  change(()=>{s.shots??=[];s.shots.unshift({f:s.f,x:cam.position.x,y:cam.position.y,z:cam.position.z,yaw:cam.rotation.y,pitch:cam.rotation.x,fov:cam.fov});s.shots=s.shots.slice(0,6)})
  toast('已记住机位 · 可在相机设置里返回');break}
 case 'recall':{
  const k=s.shots[+v];s.f=k.f;view.walk.restore(k);adjustFov(k.fov-view.camera.fov);redraw(false);break}
 case 'prep':{
  let r=current()
  if(v==='done'){if(!r.layers?.includes('thinset')||!r.layers?.includes('mortar')){toast('请先找平、涂胶');return}close();selection='';redraw();toast('点击地面逐块铺贴');return}
  if(v==='thinset'&&!r.layers?.includes('mortar')){toast('请先用砂浆找平');return}
  if(change(()=>{r.layers??=[];r.layers.push(v);r.floor=v},sku[v].name,price(sku[v],area(r)))){
   el.outerHTML='<b>已完成</b>';view.rebuild()
  }break}
 case 'phase':close();browse(v);break
 case 'progress':progress();break
 case 'project':at(btn('gallery','LayoutTemplate','户型库 · 40 套')+btn('new:empty','Plus','新建空地')+btn('new:demo','House','打开栖木小院')+btn('rename','PenLine','项目名称与构造')+btn('lot','LandPlot','地块尺寸')+btn('load','FileUp','读取存档')+btn('help','CircleHelp','玩法指南'));break
 case 'type':planGroup=+v;planIndex=planFloor=0;showGallery(true);break
 case 'preset':case 'showlevel':
  if(act==='preset'){planIndex=+v;planFloor=0}else planFloor=+v
  showGallery();$('.planList').scrollTop=old;break
 case 'gallery':showGallery();break
 case 'choose':{
  const h=structuredClone(library[planIndex])
  if(v==='bare'){h.items=h.items.filter(o=>o.wall||['庭院','园艺','楼梯'].includes(sku[o.id].cat)&&!['pot','bouquet'].includes(o.id));h.rooms.forEach(r=>{if(!r.out){r.floor='cement';delete r.ceil}});h.walls.forEach(w=>w.mat='concrete')}
  switchHome(h);break}
 case 'new':switchHome(makeHome(v));if(v==='empty')openTab('build');break
 case 'rename':modal('项目名称与构造',`<input id="name" maxlength="24" value="${esc(s.name)}"><p>${esc(s.note||'自定义户型 · 北向为平面图上方')}</p><b>保温方案</b><select id="insul">${[s.insulation||'默认构造','外墙岩棉 · 断桥铝 Low-E 中空窗','2×6 木框架 · 玻璃棉 · 三玻窗','屋面隔热 · 遮阳百叶 · 低辐射双玻'].map(x=>'<option>'+esc(x)+'</option>').join('')}</select><small>构造方案记入项目说明，保温材料可在辅材分类按面积采购。</small>${btn('renamed','','应用','primary')}`);break
 case 'renamed':change(()=>{s.name=$('#name').value.trim()||s.name;s.insulation=$('#insul').value});close();redraw(false);break
 case 'lot':modal('地块尺寸',`<p>以中心为基点改变边界，已有模型保持原位。</p>${field('lotW','东西宽 / m',s.lot[0],5,120)}${field('lotD','南北深 / m',s.lot[1],5,120)}${btn('resize','','应用','primary')}`);break
 case 'resize':change(()=>s.lot=[read('lotW'),read('lotD')]);close();redraw();view.fit();break
 case 'precise':modal('输入尺寸建房',`<p>以西北角为起点。地块中心为 (0,0)，向东和向南为正值。</p>${field('posX','起点 X / m',-2,-60,60,.01)}${field('posZ','起点 Z / m',-2,-60,60,.01)}${field('wide','东西宽 / m',4,.5,100,.01)}${field('deep','南北深 / m',4,.5,100,.01)}${btn('construct','','建造','primary')}`);break
 case 'construct':{const x=read('posX'),z=read('posZ');if(buildRoom(x,z,x+read('wide'),z+read('deep')))close();break}
 case 'undo':undo();break
 case 'redo':undo(true);break
 case 'save':save(true);at(btn('local','Save','保存到此浏览器')+btn('export','Download','导出存档 JSON')+btn('load','FolderOpen','读取存档')+btn('camera','Camera','导出画面 PNG'));break
 case 'local':save(true);break
 case 'export':{let url=URL.createObjectURL(new Blob([JSON.stringify({s,plan})],{type:'application/json'}));saveFile(url,s.name+'.json');setTimeout(()=>URL.revokeObjectURL(url),30000);break}
 case 'load':$('#savefile').click();break
 case 'photo':$('#photo').click();break
 case 'camera':{
  view.highlight('');view.render();let c=document.createElement('canvas');c.width=view.canvas.width;c.height=view.canvas.height
  const ctx=c.getContext('2d');ctx.fillStyle=s.day==='night'?'#344452':s.day==='sunset'?'#efdecd':'#eaf0e9';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(view.canvas,0,0)
  saveFile(c.toDataURL(),s.name+' · '+(s.f+1)+'F.png');view.highlight(selection);toast('已导出无界面画面');break}
 case 'help':help();break
 case 'view':reset();mini=v==='walk'?true:!sections[tab];view.setView(v);redraw(false);view.fit();break
 case 'fit':view.fit();break
 case 'in':case 'out':view.scale(act==='in'?1.23:1/1.23);break
 case 'north':view.north();break
 case 'light':at(['day','sunset','night'].map((x,i)=>btn('day:'+x,['Sun','Sunset','Moon'][i],['日间','黄昏','夜间'][i],active(s.day===x))).join('')+'<hr>'+['流畅','均衡','精细'].map((x,i)=>btn('quality:'+i,'SlidersHorizontal',x,active(view.quality===i))).join(''));break
 case 'day':s.day=v;redraw();save();break
 case 'quality':view.setQuality(+v);break
 case 'visibility':at(['auto','full','low'].map((x,i)=>btn('cut:'+x,'BrickWall',['自动剖切','完整墙体','低墙透视'][i],active(view.cut===x))).join('')+btn('ceil','PanelTop',ceil?'隐藏吊顶':'显示吊顶')+btn('wire','Cable',wire?'隐藏管线':'显示管线')+btn('roof','House','屋顶外观'));break
 case 'cut':view.cut=v;break
 case 'wire':wire=!wire;redraw();break
 case 'ceil':ceil=!ceil;redraw();break
 case 'floors':at(Array.from({length:s.levels},(_,i)=>btn('level:'+i,'Layers','第 '+(i+1)+' 层',active(s.f===i))).reverse().join('')+btn('addLevel','Plus','新增楼层'));break
 case 'level':case 'addLevel':
  reset();if(act==='addLevel')change(()=>s.f=s.levels++);else s.f=+v
  view.setView(view.view);redraw(false);save();break
 case 'tab':openTab(v);break
 case 'tool':startTool(v);break
 case 'mode':s.mode=v;if(chosen&&!edit)buy(chosen);else redraw(false);save();toast(v==='fast'?'快速模式 · 整面铺装 / 一键快装':'手动模式 · 选材料，亲手施工');break
 case 'cancel':reset();if(tab!=='shop'&&tab!=='garden')tab='select';redraw();break
 case 'collapse':mini=true;redraw(false);break
 case 'expand':openTab('shop');break
 case 'categories':at('<div class="seg categories">'+sections.shop.map(c=>btn('cat:'+c,'',c,active(c===cat))).join('')+'</div>');break
 case 'cat':browse(v);break
 case 'more':{let r=$('.products');r.scrollLeft=r.scrollLeft+r.clientWidth>=r.scrollWidth-8?0:r.scrollLeft+r.clientWidth*.85;break}
 case 'buy':buy(v);break
 case 'wallet':budget();break
 case 'fund':change(()=>s.coins+=s.usd?70000:100000);budget();redraw(false);break
 case 'currency':s.usd=v==='us';budget();redraw(false);save();break
 case 'free':s.free=!s.free;budget();redraw(false);save();break
 case 'quotes':modal('参考商品 · 历史采样','<p>来自 RoomLab 的历史记录，只用于比较同类商品，不对应游戏中的精确型号。</p><div class="entries">'+quotes.filter(q=>!p?.lab||q.key===p.lab).map(q=>`<div><a href="${esc(q.url)}" target="_blank" rel="noreferrer">${esc(q.name)} ↗</a><div class="spread"><small>${q.platform} · ${q.asOf.slice(0,10)}</small><b>¥${num(q.price)}</b></div></div>`).join('')+'</div>'+btn('wallet','ArrowLeft','返回钱包','soft'));break
 case 'move':case 'clone':if(o)buy(o.id,o,act==='clone');break
 case 'turn':if(candidate&&!p.opening){angle=(angle+45)%360;candidate.a=angle;view.ghost(candidate);toast('旋转至 '+num(angle)+'°')}break
 case 'ccw':case 'cw':if(o&&!o.wall)change(()=>o.a=(o.a+(act==='cw'?-45:45))%360);redraw();break
 case 'switch':if(o)change(()=>o.on=o.on===false);redraw();break
 case 'focus':view.aim(o.b===undefined?o.x??o.points[0][0]:(o.x+o.b)/2,o.c===undefined?o.z??o.points[0][1]:(o.z+o.c)/2);break
 case 'delete':deleteCurrent();break
 case 'flooring':browse('地板');break
 case 'repaint':browse('墙面');break
 case 'wallTile':tool=s.mode==='manual'?'paint':'wallFinish';if(view.view==='2d')view.setView('3d');redraw();break
 case 'autofit':fastRooms([o]);break
 case 'whole':fastRooms(s.rooms.filter(r=>r.f===s.f&&!r.out));break
 case 'grout':buy('grout');break
 case 'terrain':if(change(()=>s.terrain=p.id,p.name,price(p,s.lot[0]*s.lot[1])))redraw();break
 case 'finishRoute':start=null;view.hintsAt(null);status();toast('管线已收尾');break
 case 'planShow':change(()=>plan.show=!plan.show);redraw();break
 case 'planRemove':change(()=>plan=null);redraw();break
 case 'setScale':change(()=>plan.w=clamp(plan.w*read('cal')/lengthMeasured,1,150));close();reset();redraw();toast('比例已校准');break
 case 'close':if(tool==='tile'){selection='';redraw(false)}close();break
 }
}
function read(k){const e=$('[data-field="'+k+'"]');return clamp(+e.value,+e.min,+e.max)}


function coord(e,alt=0){
 const q=view.floor(e.clientX,e.clientY,alt)
 let x=snap(q.x,grid),z=snap(q.z,grid)
 if(e.shiftKey&&start&&['route','wall','measure'].includes(tool)){
  if(Math.abs(x-start.x)>Math.abs(z-start.z))z=start.z;else x=start.x
 }
 return {x,z}
}
function valid(x,z){
 return Math.abs(x)<=s.lot[0]/2+.001&&Math.abs(z)<=s.lot[1]/2+.001
}
function buildRoom(x,z,b,c,isYard=false){
 const a=(b-x)*(c-z)
 if(!valid(x,z)||!valid(b,c)){toast('超出地块范围，请调整地块尺寸');return false}
 if(b-x<.19||c-z<.19){toast('请扩大选区');return false}
 if(s.rooms.some(r=>r.f===s.f&&Math.min(b,r.b)-Math.max(x,r.x)>.001&&Math.min(c,r.c)-Math.max(z,r.z)>.001)){
  toast('区域与已有地面重叠，可改用画墙分隔');return false
 }
 const cost=isYard?price(product(),a):snap(a*(s.usd?42:180),.01)
 if(change(()=>{
  let r=addRoom(s,x,z,b,c,isYard?chosen:'cement','white',isYard?'户外地面':'房间',!isYard)
  if(isYard)r.out=true
 },isYard?product().name:'房间基础建造',cost)){
  redraw();toast((isYard?'已铺设 ':'已建造 ')+num(a)+' ㎡ · '+money(cost));return true
 }
 return false
}
const routeLength=pts=>pts.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1],(p[2]||0)-(pts[i][2]||0)),0)
function between(q){
 if(tool==='route')q.h=pipeY
 if(!start){start=q;previewLine(q);return}
 const {x,z}=start,b=q.x,c=q.z,l=Math.hypot(b-x,c-z,(q.h||0)-(start.h||0))
 if(l<.01)return
 if(tool==='measure'){status('实测 '+num(l)+' m · 横向 '+num(Math.abs(x-b))+' m · 纵向 '+num(Math.abs(z-c))+' m');start=null;return}
 if(tool==='calibrate'){lengthMeasured=l;modal('校准图纸比例',field('cal','两点实际距离 / m',l,.01,120,.01)+btn('setScale','Ruler','按标尺缩放','primary'))}
 else if(!valid(x,z)||!valid(b,c)){toast('请在地块内建造');start=null;view.hintsAt(null);return}
 else if(tool==='route'){
  const p=product()
  if(change(()=>{let line=s.lines.find(o=>o.key===start.key)
   if(line)line.points.push([b,c,pipeY])
   else{s.lines.push(line={key:uid(),f:s.f,id:p.id,points:[[x,z,start.h??0],[b,c,pipeY]]})}
   start={...q,key:line.key}
  },p.name+' · '+num(l)+' m',price(p,l))){redraw();status('已接入 '+num(l)+' m · 点击下一个拐点，右键收尾');view.hintsAt(null)}
  return
 }else if(tool==='wall'){
  if(l<.2){toast('墙长至少 0.2 m');return}
  const before=s.walls.length
  if(change(()=>addWall(s,x,z,b,c),'隔墙 '+num(l)+' m',snap(l*(s.usd?51:218),.01))){
   if(s.walls.length===before){undo();toast('此处已有墙面');return}
   redraw();toast('已筑墙 '+num(l)+' m')
  }
 }else buildRoom(Math.min(x,b),Math.min(z,c),Math.max(x,b),Math.max(z,c),tool==='yard')
 start=null;view.hintsAt(null)
}
function previewLine(q){
 const {x,z}=start,b=q.x,c=q.z,room=tool==='room'||tool==='yard'
 view.hintsAt({x,z,b,c,room})
 const n=$('#hint')
 if(n)n.textContent=room?num(Math.abs(b-x))+' × '+num(Math.abs(c-z))+' m · '+num(Math.abs((b-x)*(c-z)))+' ㎡':num(Math.hypot(x-b,z-c))+' m · 点击确定终点'
}
function position(e){
 const q=coord(e),p=product()
 if(!candidate||!p)return false
 if(p.opening){
  const h=view.pick(e.clientX,e.clientY,['wall'])
  const a=h?.at||q
  if(!attach(s,candidate,a.x,a.z)){view.ghost(null);return false}
 }else Object.assign(candidate,q,{a:angle})
 if(!valid(candidate.x,candidate.z)){view.ghost(null);return false}
 view.ghost(candidate);return true
}
function purchase(e){
 const p=product()
 if(!position(e)){toast(p.opening?'在有足够净宽的墙面上放置，门窗不可重叠':'请在地块范围内放置');return}
 const id=chosen
 if(change(()=>{if(edit)Object.assign(find(edit),candidate);else s.items.push({...candidate})},p.name,edit?0:price(p))){
  const moved=edit
  reset()
  if(e.shiftKey&&!moved)buy(id)
  else redraw()
  toast((moved?'已移动 ':'已放置 ')+p.name)
 }
}
function applySurface(e,drag=false){
 let p=product()
 const wall=['wallFinish','paint'].includes(tool),nail=tool==='nail'
 const h=view.pick(e.clientX,e.clientY,wall?['wall']:['room'])
 const q=view.floor(e.clientX,e.clientY,nail?2.9:0)
 const r=wall?h?.data:(nail?s.rooms.find(r=>r.f===s.f&&inside(r,q.x,q.z)):h?.data)
 if(!r){if(!drag)toast(wall?'请点击墙面':'请点击房间地面');return}
 if(tool==='quick'){fastRooms([r]);return}
 const charge=(fn,qty,join=false)=>change(fn,p.name+' · '+num(qty)+' ㎡',price(p,qty),join)
 const manual=tool==='paint'||tool==='tile'
 let message='',key='',ok=false
 if(tool==='tile'){
  const [w,d]=p.size||[.6,.6],i=Math.max(0,Math.floor((q.x-r.x)/w)),j=Math.max(0,Math.floor((q.z-r.z)/d)),x=r.x+i*w,z=r.z+j*d
  const tw=Math.min(w,r.b-x),td=Math.min(d,r.c-z)
  if(tw<=0||td<=0)return
  key=i+','+j
  if(r.tiles?.[key]?.id===p.id||painted===key&&drag)return
  const first=(!r.layers?.includes('thinset')||!r.layers?.includes('mortar'))&&p.cat==='瓷砖'
  if(first){
   if(drag)return
   selection=r.key
   modal('铺贴准备 · '+r.name,`<p>先完成基层找平和粘结层，然后逐块铺贴。边角砖会自动裁切。</p><div class="spread"><b>施工面积</b><b>${num(area(r))} ㎡</b></div>${['mortar','thinset'].map(k=>`<div class="spread">${sku[k].name}${r.layers?.includes(k)?'<b>已完成</b>':btn('prep:'+k,'Hammer','施工 '+money(price(sku[k],area(r))),'soft')}</div>`).join('')}${btn('prep:done','Check','开始铺砖','primary')}`)
   return
  }
  ok=charge(()=>{
   if(!r.tiles||r.tileSize!==w+'x'+d){r.tiles={};r.tileSize=w+'x'+d}
   r.tiles[key]={id:p.id,x:x+tw/2,z:z+td/2,w:tw,d:td,u:i*w,v:(r.c-r.z)-(j*d+td)}
  },tw*td,drag&&!!painted)
  message='已铺 '+Object.keys(r.tiles||{}).length+' 块 · '+num(tw)+' × '+num(td)+' m'
 }else if(tool==='paint'){
  const k=Math.floor(project(r,h.at.x,h.at.z).t/.52)
  key=r.key+'-'+k
  if(r.patches?.[k]===p.id)return
  ok=charge(()=>{
   r.patches??={};r.patches[k]=p.id
   if(Object.values(r.patches).filter(id=>id===p.id).length>=Math.ceil(len(r)/.52)){r.mat=p.id;delete r.patches}
  },Math.min(.52,len(r)-k*.52)*2.9,drag&&!!painted)
  message='墙面涂刷 · '+Math.min(100,Math.round((r.patches?Object.values(r.patches).filter(id=>id===p.id).length/Math.ceil(len(r)/.52):1)*100))+'%'
 }else if(nail){
  const pts=nailPoints(r),dist=([x,z])=>Math.hypot(x-q.x,z-q.z),pt=pts.sort((a,b)=>dist(a)-dist(b))[0]
  if(dist(pt)>.35){toast('请点击金色钉位');return}
  if(r.nailType===p.id&&r.nails?.includes(pt[2]))return
  ok=charge(()=>{
   if(r.nailType!==p.id){r.nails=[];r.nailType=p.id;delete r.ceil}
   r.nails.push(pt[2]);if(r.nails.length===pts.length)r.ceil=p.id
  },area(r)/pts.length)
  message=r.ceil===p.id?'吊顶固定完成，漫游查看':'已打钉 '+(r.nails?.length||0)+' / '+pts.length
 }else if(tool==='sub'){
  if(p.id==='grout'&&!Object.keys(r.tiles||{}).length&&sku[r.floor]?.cat!=='瓷砖'){toast('请先在地面铺贴瓷砖');return}
  if(r.layers?.includes(p.id)){toast('本房间已完成这道工序');return}
  ok=charge(()=>{r.layers??=[];r.layers.push(p.id);if(['mortar','thinset','underlay','waterproof','osb'].includes(p.id))r.floor=p.id},area(r))
  message=p.name+' · 施工完成'
 }else if(wall){
  ok=charge(()=>{r.mat=p.id;delete r.patches},len(r)*2.98)
 }else if(tool==='ceiling'){
  ok=charge(()=>{r.ceil=p.id;delete r.nails;delete r.nailType},area(r));message='吊顶已安装 · 进入漫游查看'
 }else if(tool==='floor')ok=charge(()=>{r.floor=p.id;delete r.tiles;delete r.tileSize},area(r))
 if(ok){
  painted=key
  if(manual){view.rebuild();status(message);$('[data-act=undo]').disabled=false}
  else{redraw();toast(message||'已应用 '+p.name)}
 }
}
function tap(e){
 if(exterior){toast('点击左上角的「返回室内」继续编辑');return}
 if(tool==='place')return purchase(e)
 if(['room','wall','measure','yard','route','calibrate'].includes(tool))return between(coord(e))
 if(tool!=='select')return applySurface(e)
 const h=view.pick(e.clientX,e.clientY)
 selection=h?.data.key||''
 details();status();view.highlight(selection)
}
function input(){
 const canvas=view.canvas,drawTools=['room','wall','measure','yard','calibrate']
 canvas.addEventListener('contextmenu',e=>e.preventDefault())
 canvas.addEventListener('pointerdown',e=>{
  $('#pop').innerHTML=''
  if(document.activeElement?.tagName==='INPUT')document.activeElement.blur()
  canvas.setPointerCapture(e.pointerId)
  down={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,q:coord(e),button:e.button,started:!!start}
  dragged=false;painted=null
 })
 canvas.addEventListener('pointermove',e=>{
  mouse=e
  if(view.view==='walk'&&document.pointerLockElement===canvas){view.rotate(e.movementX,e.movementY);return}
  if(down){
   const dx=e.clientX-down.x,dy=e.clientY-down.y
   down.x=e.clientX;down.y=e.clientY
   if(!dragged&&Math.hypot(e.clientX-down.ox,e.clientY-down.oy)<4)return
   dragged=true
   if(view.view==='walk')view.rotate(dx,dy)
   else if(down.button!==0||e.altKey)view.pan(dx,dy)
   else if(drawTools.includes(tool)){
    if(!start)start=down.q
    previewLine(coord(e))
   }else if(['tile','paint'].includes(tool))applySurface(e,true)
   else if(tool==='place')position(e)
   else view.rotate(dx,dy)
  }else if(tool==='place')position(e)
  else if(start)previewLine(coord(e))
 })
 canvas.addEventListener('pointerup',e=>{
  if(!down)return
  const d=down;down=null
  if(view.view==='walk'){
   if(!dragged&&e.button===0&&!document.pointerLockElement)canvas.requestPointerLock?.()?.catch(()=>toast('可按住鼠标拖动环视'))
   return
  }
  if(!dragged&&e.button===2){
   if(start){start=null;view.hintsAt(null);status()}else doAction('cancel');return
  }
  if(d.button===0&&(!dragged||(!e.altKey&&(drawTools.includes(tool)||tool==='place'))))tap(e)
  if(painted)redraw(false)
 })
 canvas.addEventListener('pointercancel',()=>down=null)
 canvas.addEventListener('wheel',e=>{e.preventDefault();if(view.view==='walk')adjustFov(Math.sign(e.deltaY)*3);else view.scale(Math.exp(-e.deltaY*.00125),e.clientX,e.clientY)},{passive:false})
 document.addEventListener('wheel',e=>{const t=e.target.closest('.products,.tabs');if(t&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();t.scrollLeft+=Math.sign(e.deltaY)*Math.max(t.clientWidth*.5,100)}},{passive:false})
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-act]')
  if(e.target===$('#overlay')){close();return}
  if(btn){doAction(btn.dataset.act,btn);return}
  if(!e.target.closest('#pop'))$('#pop').innerHTML=''
 })
 document.addEventListener('input',e=>{
  if(e.target.id==='search'){query=e.target.value.trim();fillProducts();$$('.tabs button').forEach(b=>b.classList.toggle('active',!query&&b.textContent===cat))}
  if(e.target.id==='fov')adjustFov(+e.target.value-view.camera.fov)
 })
 document.addEventListener('change',e=>{
  if(e.target.dataset.field==='height'){eyeHeight=read('height');view.walk.setHeight(eyeHeight);return}
  if(e.target.dataset.field)applyField(e.target)
  if(e.target.id==='photo'||e.target.id==='savefile')readFile(e.target)
 })
 document.addEventListener('keydown',e=>{
  if(e.code==='Escape'){
   if(!$('#overlay').hidden){close();return}
   if($('#pop').innerHTML){$('#pop').innerHTML='';return}
   if(view.view==='walk'){doAction('view:3d');return}
   doAction('cancel');return
  }
  if(e.target.matches('input,select,textarea')||!$('#overlay').hidden)return
  if(view.view==='walk'){view.keys.add(e.code);if(e.code==='KeyH'&&!e.repeat)doAction('immersive');if(e.code==='KeyP'&&!e.repeat)doAction('camera');if(e.code==='KeyF'&&!e.repeat)doAction('fly');return}
  if(e.ctrlKey||e.metaKey){
   if(['KeyZ','KeyY','KeyS'].includes(e.code)){e.preventDefault();if(e.code==='KeyS')save(true);else undo(e.code==='KeyY'||e.shiftKey)}
   return
  }
  if(e.code==='KeyR'&&tool==='place')doAction('turn')
  if(e.code==='KeyF')view.fit()
  if(e.code==='Delete'||e.code==='Backspace')deleteCurrent()
  if(e.code==='Enter'&&tool==='route')doAction('finishRoute')
 })
 document.addEventListener('keyup',e=>view.keys.delete(e.code))
 window.addEventListener('blur',()=>{view.keys.clear();down=null})
 window.addEventListener('pagehide',()=>save())
}
async function readFile(e){
 const file=e.files[0];e.value=''
 if(!file)return
 try{
  if(file.size>25000000)throw Error()
  if(e.id==='photo'){
   let b=await createImageBitmap(file),c=document.createElement('canvas'),k=Math.min(1,2048/Math.max(b.width,b.height))
   c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(b,0,0,c.width,c.height);b.close()
   const ratio=c.width/c.height
   change(()=>plan={url:c.toDataURL('image/jpeg',.86),ratio,w:Math.min(s.lot[0],s.lot[1]*ratio)*.94,x:0,z:0,alpha:.74,a:0,show:true,f:s.f})
   openTab('plan');toast('底图已导入，请用两点校准')
  }else{
   const data=JSON.parse(await file.text()),h=data.s
   if(!validSave(h,data.plan))throw Error()
   switchHome(h,data.plan)
  }
 }catch(err){toast('文件无法读取，请检查格式、版本和大小')}
}
function validSave(h,p){
 const finite=x=>Number.isFinite(x)&&Math.abs(x)<10000
 return h?.v===1&&typeof h.name==='string'&&Array.isArray(h.bills)&&Number.isFinite(h.coins)&&Number.isInteger(h.f)&&Number.isInteger(h.levels)&&h.f>=0&&h.f<h.levels&&h.levels<=50&&h.lot.length===2&&h.lot.every(x=>finite(x)&&x>0&&x<=120)&&['fast','manual'].includes(h.mode)&&['day','sunset','night'].includes(h.day)&&(!p||(/^data:image\/jpeg;base64,/.test(p.url)&&[p.w,p.x,p.z,p.a,p.ratio,p.alpha].every(finite)))&&[h.rooms,h.walls,h.lines,h.items].every(a=>Array.isArray(a)&&a.length<20000&&a.every(o=>typeof o.key==='string'&&Number.isInteger(o.f)))&&h.rooms.every(r=>[r.x,r.z,r.b,r.c].every(finite)&&sku[r.floor]?.finish&&r.b>r.x&&r.c>r.z)&&h.walls.every(w=>[w.x,w.z,w.b,w.c].every(finite)&&len(w)>0&&sku[w.mat]?.finish)&&h.items.every(o=>sku[o.id]?.w&&[o.x,o.y,o.a,o.z].every(finite)&&[o.color,o.tint].every(c=>!c||/^#[0-9a-f]{6}$/i.test(c)))&&h.lines.every(l=>sku[l.id]?.cat==='水电'&&l.points.every(t=>t.every(finite)))
}
try{
 view=viewport($('#stage'),api)
 window.game={view,products,thumbnail,get state(){return s},get tool(){return tool},get plan(){return plan},get selected(){return selection},plans}
 drawUI();view.fit();input();view.render();$('#start').remove()
}catch(e){console.error(e);$('#start span').textContent='无法启动 3D 画面，请使用开启硬件加速的新版 Edge 或 Chrome。'}


function progress(){
 const rooms=s.rooms.filter(r=>r.f===s.f&&!r.out)
 let total=0,done=0
 const list=rooms.map(r=>{
  const here=o=>o.f===r.f&&inside(r,o.x,o.z)
  const objects=s.items.filter(here)
  const segments=s.lines.filter(l=>l.f===r.f&&l.points.some(([x,z])=>inside(r,x,z)))
  const walls=s.walls.filter(w=>w.f===r.f&&(w.rkey===r.key||inside(r,(w.x+w.b)/2,(w.z+w.c)/2)))
  const tiled=Object.values(r.tiles||{}).reduce((sum,t)=>sum+t.w*t.d,0)
  const tileCount=Math.min(100,Math.round(tiled/area(r)*100))
  const phases=[
   ['电路',segments.some(l=>['wire','romex','conduit','emt'].includes(l.id)),'水电'],
   ...(/卫|厨|洗|浴|家务/.test(r.name)?[['水管',segments.some(l=>['water','hot','pex','copper'].includes(l.id)),'水电']]:[]),
   ['基层',r.layers?.some(k=>!['grout','primer'].includes(k)),'辅材'],
   [tileCount?'铺地 '+tileCount+'%':'铺地',tileCount?tileCount===100:!['mortar','thinset','cement','underlay','osb','waterproof'].includes(r.floor),'瓷砖'],
   ...(tileCount&&Object.values(r.tiles).some(t=>sku[t.id].cat==='瓷砖')?[['填缝',r.layers?.includes('grout'),'辅材']]:[]),
   ['墙面',walls.length&&walls.every(w=>w.mat!=='concrete'&&!w.patches),'墙面'],
   ['吊顶',r.ceil,'吊顶'],
   ['照明',objects.some(o=>sku[o.id].light),'灯具'],
   ['布置',objects.some(o=>!sku[o.id].opening&&!sku[o.id].light),'客厅']
  ]
  const count=phases.filter(t=>t[1]).length;total+=phases.length;done+=count
  return `<div class="checkblock"><div class="spread"><b>${esc(r.name)} · ${num(area(r))} ㎡</b><small>${count} / ${phases.length}</small></div><div class="phases">${phases.map(([n,ok,c])=>btn('phase:'+c,ok?'Check':'Plus',n,ok?'soft':'','打开'+c,14)).join('')}</div></div>`
 }).join('')
 modal('施工清单 · '+(s.f+1)+'F',`<div class="spread"><h2>${total?Math.floor(done/total*100):0}%</h2><span>本层已完成 ${done} / ${total} 项</span></div><progress max="${total||1}" value="${done}"></progress>${total&&done===total?'<b>本层全部工序完成，可以入住了！</b>':''}<p>${total?'点击工序选购材料。按当前布置与施工记录统计，样板间未预埋的管线可以自行补做。':'先在建造工具里画房间。'}</p>${list}`)
}

