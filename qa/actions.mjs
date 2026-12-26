import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader','--no-first-run']})
const p=await browser.newPage({viewport:{width:1280,height:820},acceptDownloads:true})
let errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message,e.stack?.slice(0,650))})
p.on('console',e=>{if(e.type()==='error')console.log(e.type(),e.text().slice(0,250))})
const act=async a=>p.evaluate(id=>{const b=[...document.querySelectorAll('[data-act]')].find(o=>o.dataset.act===id);if(!b)throw Error('no btn '+id);b.click()},a)
const shot=async name=>{await p.waitForTimeout(250);await p.screenshot({path:'qa/'+name+'.png',timeout:60000});console.log('saved '+name)}
const run=async fn=>p.evaluate(fn)
const tap=async(x,z,y=0)=>p.evaluate(([x,z,y])=>{
 const c=game.view.canvas,r=c.getBoundingClientRect(),v=game.view.camera.position.clone().set(x,y,z).project(game.view.camera)
 const pos={clientX:r.left+(1+v.x)*r.width/2,clientY:r.top+(1-v.y)*r.height/2,button:0,bubbles:true,pointerId:1}
 c.setPointerCapture=()=>{}
 for(const t of ['pointerdown','pointerup'])c.dispatchEvent(new PointerEvent(t,pos))
},[x,z,y])
try{
 await p.goto(pathToFileURL(resolve('index.html')).href,{timeout:120000})
 await p.waitForFunction(()=>window.game,null,{timeout:30000})
 console.log(await run(()=>{let v=game.view,l=v.scene.children.find(o=>o.isDirectionalLight),r=v.renderer
 return [r.shadowMap.enabled,l.shadow.map?.width,l.castShadow,l.intensity,l.shadow.needsUpdate,v.frame,r.info.memory]}))
 await act('project');await act('new:empty');await act('view:2d')
 await act('tool:room');await tap(-3,-3);await tap(3,3);assert.equal(await run(()=>game.state.walls.length),4)
 await act('tab:work');await act('mode:manual');await act('buy:marble');await tap(0,0)
 await act('prep:mortar');await act('prep:thinset');await act('prep:done')
 await tap(-.4,-.4);await tap(.6,-.4);console.log('tiles',await run(()=>Object.keys(game.state.rooms[0].tiles)))
 await act('grout');await tap(-1,1);await act('cat:水电');await act('buy:water');await tap(-2,-2);await tap(2,-2);await tap(2,2);await act('finishRoute')
 assert.equal(await run(()=>game.state.lines[0].points.length),3)
 await tap(1,1);await run(()=>{const e=document.querySelector('[data-field=pipe]');e.value=1.6;e.dispatchEvent(new Event('change',{bubbles:true}))});await act('rise')
 assert.equal(await run(()=>game.state.lines[1].points[1][2]),1.52)
 await act('cat:吊顶');await act('buy:gypsum');await tap(-2.77,-2.77,2.9);assert.equal(await run(()=>game.state.rooms[0].nails.length),1)
 await shot('build')
 await act('tab:build');await act('buy:window');await tap(0,-3);console.log('opening',await run(()=>game.state.items.length))
 await act('tab:shop');await act('buy:sofa');await tap(0,0);assert.equal(await run(()=>game.state.items.length),2)
 await act('undo');assert.equal(await run(()=>game.state.items.length),1)
 await act('redo');assert.equal(await run(()=>game.state.items.length),2)
 await act('tab:work');await act('cat:墙面');await act('buy:sage');await tap(-2,-3,1.5)
 assert(await run(()=>game.state.walls.some(w=>w.patches)))
 await act('tab:work');await act('mode:fast');await act('cat:墙面');await act('buy:blue');await tap(-2,-3,1.5)
 assert(await run(()=>game.state.walls.some(w=>w.mat==='blue')))
 await act('tab:work');await act('whole');assert.equal(await run(()=>game.state.rooms[0].floor),'oak')
 await act('tab:plan');await p.setInputFiles('#photo','qa/home.png');await p.waitForFunction(()=>!!game.plan)
 await act('tool:calibrate');await tap(-1,1);await tap(1,1);await act('setScale');console.log('image',await run(()=>[game.plan.w,game.state.coins]))
 await act('save');const download=p.waitForEvent('download');await act('export');const file=await download;console.log('export',file.suggestedFilename())
 await act('project');await act('new:empty')
 await p.setInputFiles('#savefile',await file.path());await p.waitForFunction(()=>game.state.items.length===3)
 await act('view:walk');await act('fly');await act('lenses');await act('focal:42')
 assert.equal(await run(()=>game.view.camera.fov),42)
 await act('lenses');await act('saveShot');await act('lenses');await act('recall:0')
 await act('immersive');assert.equal(await run(()=>game.view.canvas.clientHeight),820);await act('immersive')
 await act('view:3d');await act('gallery')
 for(let g=0;g<4;g++){await act('type:'+g);assert.equal(await run(()=>document.querySelectorAll('.planList button').length),10)}
 await act('choose:bare')
 await act('tab:build');await act('roof');await act('roofStyle:metal')
 await shot('outside')
 await act('interior')
 console.log('ext',await run(()=>[game.state.roof,game.state.name]))
 await act('save');await act('local');await p.reload();await p.waitForFunction(()=>!!window.game)
 assert.equal(await run(()=>game.state.roof),'metal')
 await act('light');await act('quality:0');await act('view:walk');await shot('lightweight')
 assert.equal(errors.length,0);console.log('all passed')
} catch(e){console.log(e.stack);await shot('error');process.exitCode=1}
finally{await browser.close()}
