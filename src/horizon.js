import * as T from 'three'

// Static surroundings. All lighting is baked into the backdrop's colours,
// so the view through a window does not add lights or shadow casters.
const {sin,cos,abs,min,max,floor,sqrt,hypot,PI}=Math,tau=PI*2
const clamp=x=>max(0,min(1,x))
const rgb=h=>new T.Color(h)
function rng(seed) {
  return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
}
const random=rng(782919)
const values=Float32Array.from({length:65536},()=>random()-.5)
const cell=(i,j)=>values[(i&255)+((j&255)<<8)]
function noise(x,y,n=255) {
  let ix=floor(x),iy=floor(y),u=x-ix,v=y-iy
  u*=u*(3-2*u);v*=v*(3-2*v)
  const a=cell(ix&n,iy&n),b=cell((ix+1)&n,iy&n),c=cell(ix&n,(iy+1)&n),d=cell((ix+1)&n,(iy+1)&n)
  return (1-v)*(a+(b-a)*u)+v*(c+(d-c)*u)
}
let weather,woods
function weatherMap() {
  if(weather)return weather
  // Tileable, multi-octave cloud density and fine wind streaks. Baking this
  // once keeps the pixel shader down to a few filtered texture lookups.
  const n=512,bytes=new Uint8Array(n*n*4)
  const rand=rng(158)
  for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i+=4) {
    let u=x/n,v=y/n,field=0,w=.97
    for(let f=4;f<=256;f*=2) {
      field+=noise(u*f,v*f,f-1)*w
      w*=.58
    }
    const drift=noise(u*8,v*8,7)
    const strands=noise(u*16,v*128+drift*7,127)
    bytes[i]=255*clamp(.51+field*.86)
    bytes[i+1]=255*clamp(.53+drift*.55+strands*.41)
    bytes[i+2]=rand()*255
    bytes[i+3]=255
  }
  weather=new T.DataTexture(bytes,n,n)
  weather.wrapS=weather.wrapT=T.RepeatWrapping
  weather.magFilter=T.LinearFilter
  weather.minFilter=T.LinearMipmapLinearFilter
  weather.generateMipmaps=true;weather.needsUpdate=true
  return weather
}
const palettes={
  day: {
    sun:[-9,13,4],top:0x3a79b7,edge:0xd8e8ec,sunlight:0xfff3d7,cloud:0xfffdf6,shade:0xb3c8d9,
    hill:[0xacc4d3,0x839fae,0x617f80],stone:0xd3d7c7,meadow:0x9eaf6d,pasture:0x718950,
    leaf:0xffffff,root:0xbec7bb,veil:0xc5dce1
  },
  sunset: {
    sun:[-14,7,5],top:0x586e97,edge:0xffc899,sunlight:0xffb464,cloud:0xffdeb5,shade:0xb28280,
    hill:[0xd59e88,0x9d7b7c,0x6f6468],stone:0xffd4a1,meadow:0xb9955a,pasture:0x655d40,
    leaf:0xffbf8e,root:0x976f76,veil:0xecba9b
  },
  night: {
    sun:[-8,6,9],top:0x080f24,edge:0x4a6382,sunlight:0x9bbfe5,cloud:0x344768,shade:0x1c2944,
    hill:[0x324863,0x293c54,0x1d2b40],stone:0x5d748e,meadow:0x2b3940,pasture:0x182535,
    leaf:0x405681,root:0x233557,veil:0x435675
  }
}
function skyMaterial(p,night,dusk) {
  const uniforms={field:{value:weatherMap()},sun:{value:new T.Vector3(...p.sun).normalize()},night:{value:night},dusk:{value:dusk}}
  for(const k of ['top','edge','sunlight','cloud','shade'])uniforms[k]={value:rgb(p[k])}
  return new T.ShaderMaterial({
    side:T.BackSide,fog:false,toneMapped:false,depthWrite:false,uniforms,
    vertexShader:`
      varying vec3 skyDir;
      void main(){
        skyDir=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }
    `,
    fragmentShader:`
      uniform vec3 top,edge,sun,sunlight,cloud,shade;
      uniform bool night,dusk;
      uniform sampler2D field;
      varying vec3 skyDir;
      void main(){
        vec3 d=normalize(skyDir);
        float y=max(d.y,.0),alignment=max(.0,dot(d,sun));
        float dist=length(d-sun);
        float falloff=pow(clamp(1.-y,.0,1.),dusk?2.5:3.1);
        vec3 col=mix(top,edge,falloff);
        if(dusk) col+=sunlight*(.28*pow(alignment,5.)+.15*falloff);
        vec2 uv=d.xz/(max(.05,y)+.07)*.16;
        vec3 noiseA=texture2D(field,uv).rgb;
        float body=noiseA.r+.23*texture2D(field,uv*3.91).r;
        float back=texture2D(field,uv+vec2(-.01,.003)).r;
        float cloudiness=smoothstep(.61,.85,body)*smoothstep(.03,.24,y);
        float silk=smoothstep(.43,.9,noiseA.g)*smoothstep(.04,.31,y);
        vec3 cloudColor=mix(shade,cloud,clamp(.74+(noiseA.r-back)*1.65-.28*noiseA.r+.21*alignment,.0,1.));
        if(night){
          vec2 stars=vec2(atan(d.z,d.x)*.95493,d.y*1.6)*512.;
          vec2 grid=floor(stars),v=fract(stars)-.5;
          vec3 cell=texture2D(field,(grid+.5)/512.,-8.).rgb;
          float twinkle=smoothstep(.994,1.,cell.b)*(1.-smoothstep(.12,.46,length(v)))*smoothstep(.03,.28,y);
          col+=mix(vec3(.48,.66,.95),vec3(1.,.96,.72),cell.r)*twinkle;
          col+=sunlight*.14*exp(-11.*dist);
          float disc=1.-smoothstep(.015,.0168,dist);
          float crater=texture2D(field,(d.xy-sun.xy)*13.).r;
          col=mix(col,sunlight*(.92+crater*.24),disc);
        }else{
          col+=sunlight*(.065*pow(alignment,6.)+.36*exp(-5.*dist)+.89*exp(-34.*dist));
          col=mix(col,vec3(1.,.991,.90),1.-smoothstep(.011,.013,dist));
          cloudColor+=sunlight*.34*pow(alignment,9.);
        }
        col=mix(col,cloudColor,silk*(night?.14:.21));
        col=mix(col,cloudColor,cloudiness*(night?.62:.89));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }
    `
  })
}
function geometry(points,colors,faces,uv) {
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(faces)
  return g
}
function mountainRing(p) {
  const pos=[],colors=[],faces=[]
  const sectors=704,rows=10,light=rgb(p.stone),sun=new T.Vector3(...p.sun).normalize()
  const axis=new T.Vector3(),across=new T.Vector3(),forward=new T.Vector3(),up=new T.Vector3()
  for(let layer=0;layer<3;layer++) {
    const base=pos.length/3,col=rgb(p.hill[layer]),phase=18.9*layer
    for(let j=0;j<=rows;j++) {
      const t=j/rows
      for(let i=0;i<sectors;i++){
        const a=i*tau/sectors,x=cos(a),z=sin(a)
        const n=(f,b=0)=>noise(x*f+phase+b,z*f-phase+b)
        const range=sin(a*3+phase*.35)*.5+.5
        const crest=(.7+.25*range+n(3)*.47+n(7)*.27+n(22)*.16+n(55)*.065+n(164)*.045)
        const peak=crest*[31,19.5,11.4][layer]
        const radius=136-layer*14-(1-t)*11+n(6)*2.1
        const creases=abs(n(24,t*.9))*4+abs(n(75,t*3))*1.5
        const height=-1+(peak+1)*t-creases*(.5+t*.5)+n(37,t*4)*1.2
        pos.push(x*radius,height,z*radius)
      }
    }
    for(let j=0;j<=rows;j++)for(let i=0;i<sectors;i++){
      const idx=base+j*sectors+i,adj=base+j*sectors+(i+1)%sectors
      axis.fromArray(pos,idx*3)
      across.fromArray(pos,adj*3).sub(axis)
      forward.fromArray(pos,(idx+(j<rows?sectors:-sectors))*3).sub(axis)
      up.crossVectors(across,forward).normalize()
      if(up.y<0)up.negate()
      const sunlit=max(0,up.dot(sun))
      const snow=layer===0?clamp((axis.y-25)*.1+up.y*.2):0
      const c=col.clone().multiplyScalar(.89+.1*(1-j/rows)+sunlit*.095)
        .lerp(light,snow*.43+sunlit*.125).lerp(rgb(p.edge),.11*(1-j/rows))
      colors.push(c.r,c.g,c.b)
      if(j<rows)faces.push(idx,adj,idx+sectors,adj,adj+sectors,idx+sectors)
    }
  }
  const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false,fog:false,depthWrite:false})
  const mesh=new T.Mesh(geometry(pos,colors,faces),mat)
  // Treat the skyline as very distant. Only its elevation changes upstairs.
  mesh.onBeforeRender=(renderer,scene,camera)=>{
    mesh.matrixWorld.makeTranslation(camera.position.x,0,camera.position.z)
  }
  mesh.frustumCulled=false
  return mesh
}

function treeAtlas(){
  if(woods)return woods
  const w=256,h=384,c=document.createElement('canvas')
  c.width=w*4;c.height=h*2
  const ctx=c.getContext('2d'),r=rng(120749)
  for(let t=0;t<8;t++) {
    const pine=t>=5
    ctx.save()
    ctx.translate(t%4*w,floor(t/4)*h)
    ctx.beginPath();ctx.rect(1,1,w-2,h-2);ctx.clip()
    ctx.lineCap='round'
    function branch(x,z,b,d,size,color='#61543c'){
      ctx.strokeStyle=color;ctx.lineWidth=size
      ctx.beginPath();ctx.moveTo(x,z);ctx.lineTo(b,d);ctx.stroke()
    }
    const palette=[
      ['#273a2d','#394f30','#4b6d36','#648e41','#93b04f'],
      ['#303c2a','#465429','#667738','#899747','#adba65'],
      ['#233a2f','#35533b','#426e40','#629752','#96b668'],
      ['#443e27','#65622b','#7f843b','#a99f40','#d6c665'],
      ['#263929','#355438','#526e47','#719658','#a3bd70'],
      ['#23382d','#33503d','#416445','#59845b','#779d6a'],
      ['#172f30','#21443f','#305950','#41735d','#69927b'],
      ['#243831','#374937','#506445','#69855c','#879e6f']
    ][t]
    const clusters=[]
    function foliage(x,y,radius,light) {
      // Vary leaf clump size along the outer contour and keep sky holes.
      for(let l=0;l<3;l++) {
        const tone=min(4,max(0,floor(light+l*.96+r()*.67)))
        ctx.fillStyle=palette[tone]
        const n=radius*(l===0?2.15:2.7)
        ctx.beginPath()
        for(let j=0;j<n;j++){
          const a=tau*r(),len=radius*sqrt(r())
          const xx=x+cos(a)*len-l*radius*.094
          const yy=y+sin(a)*len*(pine?.39:.76)-l*radius*.19
          const size=(.025+r()*.13)*radius*(1.19-l*.28)
          ctx.moveTo(xx+size,yy)
          ctx.ellipse(xx,yy,size,.69*size,-.53,0,tau)
        }
        ctx.fill()
      }
    }
    branch(128,385,126,140,pine?6:11,'#544331')
    branch(126,383,124,140,pine?2:3,'#8e7956')
    if(pine){
      branch(126,186,129,12,3)
      const width=[.78,1,.59][t-5]
      for(let k=0;k<88;k++) {
        const y=312-k*3.35,dir=k%2?-1:1
        const length=(12+y*.29)*(.51+.49*r())*width
        branch(126,y,127+dir*length,y+length*.32,1.1)
        for(let j=0;j<6;j++) {
          const x=126+dir*length*(j/5)
          clusters.push([x,y+j*length*.054+(r()-.5)*12,7+y*.048,.2+1.15*r()+(dir<0?.4:0)])
        }
      }
    } else {
      const spread=t===4?.67:1
      for(let k=0;k<26;k++){
        const a=k*tau/26+r()*.21
        const len=42+54*r()
        const x=128+cos(a)*len*spread,y=151+sin(a)*len*1.08
        const fx=126+(x-126)*.36,fz=217+(y-130)*.45
        branch(126,290+r()*36,fx,fz,3.8)
        branch(fx,fz,x,y,2)
        for(let j=0;j<5;j++) {
          const bx=x+(r()-.5)*35*spread,by=y+(r()-.5)*42
          branch(x,y,bx,by,1.13)
          clusters.push([bx,by,(13+16*r())*spread,.1+1.22*r()+(130-by)*.005+(125-bx)*.005])
        }
      }
      clusters.sort((a,b)=>b[1]-a[1])
    }
    for(const bundle of clusters)foliage(...bundle)
    ctx.restore()
  }
  woods=new T.CanvasTexture(c)
  woods.colorSpace=T.SRGBColorSpace
  woods.anisotropy=2
  return woods
}

function greens(p,lot){
  const [w,d]=lot
  const rand=rng(4714),trees=[],sun=new T.Vector3(...p.sun).normalize()
  const distance=(x,z)=>hypot(max(0,abs(x)-w/2),max(0,abs(z)-d/2))
  function ground(x,z){
    const extent=clamp((distance(x,z)-2.4)/17)
    return -.37+extent*(1.15+noise(x*.045,z*.045)*2.3+noise(x*.12,z*.12)*.68)+extent**2*noise(x*.023,z*.023)*2.1
  }
  const points=[],colors=[],faces=[],uv=[]
  const crown=rgb(p.leaf),root=rgb(p.root)
  for(let i=0;i<650;i++){
    const angle=i*2.39996323+rand()*.037
    const dx=cos(angle),dz=sin(angle),near=i<29
    const radius=min((w/2+5)/abs(dx),(d/2+5)/abs(dz))+(near?rand()*9:10+rand()**.75*47)
    const x=dx*radius,z=dz*radius,y=ground(x,z)-.14
    const id=near?floor(rand()*6):(rand()<.45?floor(rand()*5):5+floor(rand()*3))
    const h=(near?3.5:5)+rand()*(near?5.4:8.7),full=h*(id>=5?.44:.72)*(.86+rand()*.38)
    const dim=.72+rand()*.36
    const top=crown.clone().multiplyScalar(dim),low=root.clone().multiplyScalar(dim)
    const rot=angle+(rand()-.5)*.41,sx=sin(rot)*full*.5,sz=-cos(rot)*full*.5
    const k=points.length/3,u=(id%4)*.25,v=1-floor(id/4)*.5
    points.push(x-sx,y,z-sz,x+sx,y,z+sz,x+sx,y+h,z+sz,x-sx,y+h,z-sz)
    colors.push(...low.toArray(),...low.toArray(),...top.toArray(),...top.toArray())
    uv.push(u+.002,v-.499,u+.248,v-.499,u+.248,v-.001,u+.002,v-.001)
    faces.push(k,k+1,k+2,k,k+2,k+3)
    if(i<115)trees.push({x:x-sun.x*h*.29,z:z-sun.z*h*.29,r:full*.56})
  }
  const treesMat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,map:treeAtlas(),alphaTest:.32,
    transparent:false,alphaToCoverage:true,toneMapped:false,fog:true})
  const grove=new T.Mesh(geometry(points,colors,faces,uv),treesMat)
  const soil=[],tints=[],indices=[],tex=[]
  const n=136,pale=rgb(p.meadow),green=rgb(p.pasture)
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
    const remap=t=>t*(.49+.51*t*t)*126
    const x=remap(2*j/n-1),z=remap(2*i/n-1),idx=soil.length/3
    soil.push(x,ground(x,z),z)
    const v=clamp(.59+noise(x*.096,z*.096)*.85+noise(x*.37,z*.37)*.32)
    const shade=green.clone().lerp(pale,v)
    let tone=1
    if(distance(x,z)<43)for(const tree of trees) {
      const range=((x-tree.x)**2+(z-tree.z)**2)/(tree.r*tree.r)
      if(range<1.72)tone=min(tone,.48+range*.302)
    }
    tints.push(shade.r*tone,shade.g*tone,shade.b*tone)
    tex.push(x*.083,z*.083)
    if(i<n&&j<n)indices.push(idx,idx+n+1,idx+1,idx+1,idx+n+1,idx+n+2)
  }
  const meadowMat=new T.MeshBasicMaterial({vertexColors:true,map:weatherMap(),toneMapped:false,fog:true})
  meadowMat.onBeforeCompile=program=>{
    program.fragmentShader=program.fragmentShader.replace('#include <map_fragment>',`
      vec3 grain=texture2D(map,vMapUv).rgb;
      float broad=texture2D(map,vMapUv*.21).r;
      diffuseColor.rgb*=.47+.25*broad+.33*grain.r+.47*grain.b;
    `)
  }
  const meadow=new T.Mesh(geometry(soil,tints,indices,tex),meadowMat)
  return [meadow,grove]
}
export function horizon(day,lot){
  const p=palettes[day]||palettes.day
  const group=new T.Group()
  const sky=new T.Mesh(new T.SphereGeometry(1,32,20),skyMaterial(p,day==='night',day==='sunset'))
  sky.frustumCulled=false
  group.name='窗外山林'
  group.add(sky,mountainRing(p),...greens(p,lot))
  let order=-8
  for(const o of group.children) {
    o.renderOrder=order++
    o.castShadow=false;o.receiveShadow=false;o.raycast=()=>{};o.userData.shared=true
  }
  return group
}
