import './build.mjs'
import {zipSync} from 'fflate'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
const {version}=JSON.parse(await readFile('package.json','utf8'))
const name='Zhuye-v'+version+'-offline.zip'
const files={}
for(const f of ['index.html','怎么玩.md','建材参考.md','LICENSE','第三方许可.txt']){
 files[f]=new Uint8Array(await readFile(f))
}
const bytes=zipSync(files,{level:9,mtime:new Date(2026,11,26,12)})
await mkdir('dist',{recursive:true})
await writeFile('dist/'+name,bytes)
await writeFile('dist/SHA256SUMS.txt',createHash('sha256').update(bytes).digest('hex')+'  '+name+'\n')
console.log(name,bytes.length)
