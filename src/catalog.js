import {indoors,indoorModel} from './indoors.js'
import {garden,gardenModel} from './garden.js'
import {finishes,surface,swatch} from './surfaces.js'
import {makeFurniture,furnitureInfo,furnitureTypes} from './studio.js'
import quotes from './quotes.json' with {type:'json'}
export {surface,swatch,quotes}
const studio=Object.keys(furnitureTypes).flatMap((k,i)=>[0,11,82,36,93,5,77,49,68,54].map((ix,j)=>{
 const {name,spec,width:w,depth:d,height:h}=furnitureInfo(k,ix)
 const price=Math.round(([1303,630,999,850,1299,239,129,450,600,330,4700,5999,8999,350][i]||500)*(1+j*.06))
 return {id:'lab'+k+j,lab:k,ix,cat:'书房',name:furnitureTypes[k]+' · '+name.split(' · ')[0],w,h,d,price,usd:Math.round(price/6),spec,base:[0,1,2,3,13].includes(i)?0:.76,light:k==='lamp'?1.48:undefined,color:['#efefe8','#363838','#d7c5a8','#798c7d','#323238','#efefe8','#38485a','#bbbcca','#eac9c0','#9999aa'][j]}
}))
export const products=[...indoors,...garden,...studio,...finishes.map(f=>({...f,finish:true}))]
export const sku=Object.fromEntries(products.map(p=>[p.id,p]))
export const favorite=['sofa','coffee','armchair','pot','floorlamp','sideboard','bed','dining','pendant','art','rug','chair','labdesk0','labchair0','maple','washer','sink','door']
export function model(id,color){
 const p=sku[id]
 if(p.lab)return makeFurniture(p.lab,p.ix,{color})
 return (indoors.includes(p)? indoorModel:gardenModel)(id,color)
}
