import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--enable-unsafe-swiftshader','--no-first-run']})
const p=await browser.newPage({viewport:{width:1500,height:940},acceptDownloads:true})
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message,e.stack?.slice(0,650))})
p.on('console',e=>{if(e.type()!=='info')console.log(e.type(),e.text().slice(0,240))})
const shot=async name=>{await p.waitForTimeout(400);await p.screenshot({path:'qa/'+name+'.png',timeout:90000});console.log('saved '+name)}
const click=async a=>p.locator('[data-act="'+a+'"]:visible').first().click({timeout:25000})
const state=()=>p.evaluate(()=>[game.tool,game.state.name,game.state.rooms.length,game.state.items.length,game.state.lines.length,game.state.coins,game.view.renderer.info.render])
try{
 await p.goto(pathToFileURL(resolve('index.html')).href+'#test',{timeout:120000})
 await p.waitForFunction(()=>window.game,null,{timeout:30000})
 console.log(await state())
 await shot('home')
 if(process.argv[2]!=='start'){
 await click('view:2d');await shot('plan');await click('view:walk');await shot('walk');if(process.argv[2]==='fine'){await click('light');await click('quality:2');await shot('fine');await p.keyboard.press('h');await shot('interior');await p.keyboard.press('h');await click('light');await click('quality:1')}
 await p.keyboard.down('w');await p.waitForTimeout(400);await p.keyboard.up('w')
 await click('light');await click('day:night');await shot('night')
 await click('view:3d');await click('light');await click('day:day')
 await click('gallery');await shot('gallery')
 await click('type:2');await click('preset:2');await click('choose:full');await click('floors');await click('level:1')
 await shot('villa');await click('tab:work');await click('progress');await shot('checklist')
 }
 assert.equal(errors.length,0)
}finally{await browser.close()}
