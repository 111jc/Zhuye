import * as T from 'three'
import {swatch,sku} from './catalog.js'
import baked from './thumbs.json'
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,200),cache=new Map()
const light=new T.DirectionalLight(0xfff0d9,2.15),back=new T.DirectionalLight(0xffffff,1.42)
light.position.set(-2,6,5);back.position.set(3,2,-4)
scene.add(light,back,new T.HemisphereLight(0xeaf2ff,0xf2d5b7,1.46))
scene.environmentIntensity=.46
let renderer
export function thumbnail(view,id){
 if(baked[id])return baked[id]
 if(cache.has(id))return cache.get(id)
 if(sku[id].finish){const src=swatch(id);cache.set(id,src);return src}
 if(!renderer){
  renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
  renderer.setSize(270,156);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02
  // PMREM textures are tied to a WebGL context, use a separate neutral studio.
 }
 const item=view.asset(id).clone();scene.add(item)
 const b=new T.Box3().setFromObject(item,true),p=b.getCenter(new T.Vector3())
 const s=b.getSize(new T.Vector3()),k=Math.max((s.x*.91+s.z*.43)*156/270,s.y*.94+s.z*.32+s.x*.157)*.495
 camera.position.copy(p).add(new T.Vector3(5,4.7,10));camera.lookAt(p)
 camera.top=k;camera.bottom=-k;camera.right=k*270/156;camera.left=-camera.right
 camera.updateProjectionMatrix();renderer.render(scene,camera)
 const src=renderer.domElement.toDataURL('image/webp',.88);scene.remove(item);cache.set(id,src)
 return src
}
let io
export function loadThumbs(view){
 io?.disconnect()
 io=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   const el=e.target
   io.unobserve(el)
   const paint=()=>{
    if(!el.isConnected)return
    const src=thumbnail(view,el.dataset.thumb)
    if(src)if(el.tagName==='IMG')el.src=src;else el.style.backgroundImage='url('+src+')'
   }
   if(baked[el.dataset.thumb])paint();else (window.requestIdleCallback||setTimeout)(paint)
  }
 },{root:document.querySelector('.products'),rootMargin:'120px'})
 document.querySelectorAll('[data-thumb]').forEach(e=>io.observe(e))
}
