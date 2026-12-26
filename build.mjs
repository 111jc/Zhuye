import {build} from 'esbuild'
import {readFile,writeFile} from 'node:fs/promises'
const b=await build({entryPoints:['src/app.js'],format:'iife',bundle:true,write:false,minify:true,target:'es2022',legalComments:'inline'})
const shell=await readFile('src/index.html','utf8'),css=await readFile('src/style.css','utf8')
const license=await readFile('LICENSE','utf8')+'\n'+await readFile('第三方许可.txt','utf8')
await writeFile('index.html',shell.replace('/*css*/',()=>css).replace('/*js*/',()=>b.outputFiles[0].text.replace(/<\/script/gi,'<\\/script'))+'\n<!--\n'+license+'\n-->\n')
console.log('筑野 · 已打包离线游戏')
