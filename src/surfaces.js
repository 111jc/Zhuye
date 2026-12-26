import * as T from 'three'

// Units are SI throughout. Each market is priced independently, see 建材参考.md.
export const finishes = []
const stock = new Map(), recipes = new Map()
function add(cat, rows) {
  for (let [id,name,price,usd,color,spec,style,rough,w,d] of rows) {
    const item = {id,name,cat,price,usd,color:'#'+color,spec,unit:cat==='水电'?'m':'㎡'}
    if (w) item.size = [w,d]
    finishes.push(item)
    stock.set(id,item)
    recipes.set(id,{style,rough})
  }
}
add('地板',[
  ['oak','蜂蜜浅橡木',328,64.48,'d5ae80','实木低光 · 1200 × 150 mm','wood',.41,1.2,.15],
  ['walnut','北美黑胡桃',538,102,'895f45','多层实木 · 1500 × 180 mm','wood',.36,1.5,.18],
  ['ash','雾白水曲柳',249,49,'e3d3b8','三层实木 · 1200 × 200 mm','wood',.52,1.2,.2],
  ['parquet','方格拼花橡木',368,74,'bb875a','五指拼花 · 300 × 300 mm','parquet',.39,.3,.3],
  ['elm','原色榆木',225,55,'bd855a','仿古手刮 · 900 × 150 mm','wood',.51,.9,.15],
  ['spc','水洗灰橡木',112,27,'aaa198','SPC 锁扣 · 1220 × 180 mm','wood',.58,1.22,.18],
  ['carpet','羊毛圈绒',153,34,'c7baa8','拼块地毯 · 500 × 500 mm','carpet',.98,.5,.5],
  ['bamboo','炭化竹地板',159,43,'c59967','重竹本色 · 900 × 100 mm','wood',.43,.9,.1],
  ['cherry','美国樱桃木',398,89,'a6593b','红棕宽板 · 1500 × 200 mm','wood',.35,1.5,.2],
  ['cork','葡萄牙软木',269,57,'b9865a','软木复合 · 600 × 300 mm','cork',.86,.6,.3]
])
add('瓷砖',[
  ['terrazzo','岩屑水磨石',113,44,'d5cfc1','柔光砖 · 600 × 600 mm','terrazzo',.38,.6,.6],
  ['marble','卡拉拉白',98,21.2,'e8e7e2','亮面仿大理石 · 600 × 600 mm','marble',.16,.6,.6],
  ['cement','清水混凝土',67,23,'aaa9a5','水泥仿古砖 · 600 × 600 mm','cement',.79,.6,.6],
  ['charcoal','曜黑金丝',145,45,'3a3b3c','抛光釉 · 800 × 800 mm','marble',.18,.8,.8],
  ['subway','月白面包砖',85,26.05,'ece9de','倒角亮釉 · 150 × 75 mm','subway',.21,.15,.075],
  ['porcelain','燕麦柔光砖',78,26,'dad1bf','通体瓷质 · 800 × 800 mm','cement',.35,.8,.8],
  ['clay','手工赤陶',125,42,'bc7351','暖陶哑光 · 300 × 300 mm','clay',.76,.3,.3],
  ['travertine','罗马洞石',153,49,'cfbba2','仿洞石 · 1200 × 600 mm','travertine',.48,1.2,.6],
  ['hex','薄荷六角砖',172,66,'8eada1','六角马赛克 · 300 × 300 mm 网贴','hex',.28,.3,.3],
  ['slate','青灰板岩',108,38,'666b6d','仿石防滑砖 · 600 × 300 mm','slate',.81,.6,.3],
  ['zellige','孔雀蓝窑变砖',212,81,'286b6d','手工釉 · 100 × 100 mm','zellige',.15,.1,.1],
  ['checker','黑白棋盘砖',95,41,'acaaa6','复古釉面 · 300 × 300 mm','checker',.31,.3,.3],
  ['mosaic','泳池马赛克',108,37,'549ca9','蓝色玻璃 · 300 × 300 mm 网贴','mosaic',.13,.3,.3]
])
add('墙面',[
  ['white','云朵暖白',17,2.4,'f0eadf','低光乳胶漆 · 双遍','paint',.86],
  ['sage','鼠尾草绿',19,2.7,'99a894','哑光乳胶漆 · 双遍','paint',.9],
  ['sand','沙丘米杏',23,3.4,'d9c5ad','蛋壳光墙漆 · 双遍','paint',.58],
  ['claypaint','晚霞陶红',29,3.7,'be775e','矿物涂料 · 细砂','plaster',.92],
  ['blue','深湾蓝灰',25,3.2,'576e80','缎光墙漆 · 双遍','paint',.48],
  ['charcoalpaint','炭笔墨黑',24,3.2,'42423f','极哑墙漆 · 双遍','paint',.94],
  ['plaster','石灰云纹',88,13,'d2cbc0','手批灰泥 · 亚光','plaster',.84],
  ['wallpaper','细条亚麻壁布',75,18,'d8ccb3','棉麻竖纹 · 530 mm','linen',.88],
  ['panel','胡桃木格栅',178,56,'916247','实木贴皮 · 40 mm 节距','panel',.52,.6,2.4],
  ['brick','复古红砖',106,47,'ae5f45','勾缝文化砖 · 240 × 60 mm','brick',.89,.24,.06],
  ['ice','晨雾白',21,3,'e8eceb','半光乳胶漆 · 双遍','paint',.45],
  ['blush','樱花粉',21,3,'dbb4ab','低光乳胶漆 · 双遍','paint',.78],
  ['forest','常青松',27,3.8,'405749','丝光乳胶漆 · 双遍','paint',.62],
  ['ochre','秋阳赭黄',27,3.8,'d6ae68','矿物涂料 · 拉毛','plaster',.89],
  ['shiplap','美式搭接板',128,29,'e1ded4','白漆横板 · 150 mm','shiplap',.51,2.4,.15],
  ['concrete','原色水泥',55,10,'a6a4a0','无缝微水泥 · 雾面','plaster',.75]
])
add('户外',[
  ['grass','四季常青草坪',24,6.5,'89a35e','高羊茅混播草皮','grass',.98],
  ['deck','花旗松防腐木',185,42,'a47451','户外露台 · 1800 × 140 mm','wood',.67,1.8,.14],
  ['stone','自然青石板',126,39,'93938a','火烧面 · 600 × 400 mm','slate',.85,.6,.4],
  ['gravel','暖灰砾石',42,11,'b5a995','混色小砾石 · 15–30 mm','gravel',.93],
  ['lawn','矮生绒草',34,7,'668e4c','细叶结缕草皮','grass',.99],
  ['sandpit','金色河砂',33,9,'d8bd8f','户外砂地 · 细粒','sand',.95],
  ['asphalt','沥青车道',72,28,'474a4b','密级配 · 黑色','asphalt',.91],
  ['paver','陶土透水砖',83,27,'a36f5c','园路砖 · 200 × 100 mm','brick',.85,.2,.1],
  ['granite','芝麻灰花岗岩',168,56,'b8b8b2','荔枝面 · 600 × 300 mm','granite',.83,.6,.3],
  ['cedarMulch','雪松覆盖料',37,8,'885537','景观碎树皮','mulch',.99]
])
add('吊顶',[
  ['gypsum','纸面石膏板',19.76,5.4,'f4f0e8','普通板 · 3000 × 1200 × 12 mm','paint',.86,3,1.2],
  ['acoustic','矿棉吸音板',48,14,'d8d6cc','明架方板 · 600 × 600 mm','acoustic',.94,.6,.6],
  ['cedar','雪松扣板',195,63,'c8996c','天然木 · 2400 × 120 mm','wood',.68,2.4,.12],
  ['pvc','PVC 条形扣板',41,13,'deddd7','防潮 · 2400 × 200 mm','shiplap',.46,2.4,.2],
  ['aluminum','银灰铝扣板',92,32,'cdcfcf','滚涂 · 300 × 300 mm','metal',.36,.3,.3],
  ['fireboard','防火石膏板',25.77,7,'ede7e2','防火板 · 3000 × 1200 × 12 mm','paint',.86,3,1.2],
  ['wetboard','耐水石膏板',33.59,8,'dfebe4','耐水板 · 3000 × 1200 × 12 mm','paint',.86,3,1.2]
])
add('水电',[
  ['water','PPR 冷水管',3.74,1.6,'258bd9','联塑同级 · Ø25 mm 1.25 MPa','pipe',.42],
  ['hot','PPR 热水管',7.5,2.5,'e55d45','加厚型 · Ø25 mm','pipe',.42],
  ['wire','BV 铜芯电线',2.8,.82,'efab23','单芯 · 2.5 mm²','pipe',.47],
  ['drain','PVC-U 排水管',9,4.7,'abb2ba','承插口 · Ø50 mm','pipe',.54],
  ['pex','PEX-B 给水管',6,1.09,'4463b6','美式柔性管 · ½ in','pipe',.38],
  ['copper','美标铜水管',48,13.97,'bc714b','Type L · ½ in','pipe',.28],
  ['emt','镀锌金属线管',15,2.6,'889a9b','EMT · ½ in','pipe',.42],
  ['romex','NM-B 护套线',18,2.35,'f3d258','美式 · 12/2 with ground','pipe',.48],
  ['ethernet','六类网线',3.5,.86,'9768d1','CAT6 · 非屏蔽双绞线','pipe',.49],
  ['conduit','阻燃穿线管',3.5,1.6,'e78339','PVC · Ø20 mm','pipe',.51]
])
add('辅材',[
  ['mortar','水泥砂浆',22,5,'918e86','找平层 · 预拌','sand',.94],
  ['grout','浅灰填缝剂',9,3,'c1bfb8','按铺贴面积折算','sand',.8],
  ['primer','抗碱底漆',6,1.4,'e2dbcd','水性封闭 · 单遍','paint',.84],
  ['waterproof','柔性防水涂料',31,7,'63a0b0','聚合物水泥基 · 双遍','plaster',.68],
  ['osb','OSB 定向刨花板',59,9,'c7a578','美式基层板 · 4 × 8 ft','mulch',.89,1.2192,2.4384],
  ['drywall','美标墙板',25,5.7,'d2cebf','Drywall · ½ in','paint',.9,1.2192,2.4384],
  ['thinset','瓷砖粘结剂',13,4.3,'b2b1a8','Thin-set · 聚合物改性','sand',.94],
  ['underlay','防潮地垫',9,3,'82908b','IXPE · 2 mm','paint',.7],
  ['insulation','玻璃棉隔热毡',36,8,'d5aa97','美式保温棉 · R-13','carpet',.96],
  ['putty','耐水腻子',10,2.3,'e8e5da','室内找平 · 双遍','plaster',.93]
])

// Sample in sRGB, then Three handles the conversion to linear on the GPU.
// Periodic noise uses a power-of-two lattice so no border pixels are duplicated.
const mats = new Map(), thumbs = new Map()
const {min,max,floor,abs,sin,sqrt} = Math
function stream(seed) {
  return () => ((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
}
function number(id) {
  let seed=71
  for (let i=0;i<id.length;i++) seed=(Math.imul(seed,31)+id.charCodeAt(i))|0
  return seed
}
const rand=stream(90342145)
const field = Float32Array.from({length:65536},()=>rand()*2-1)
function hash(x,y) { return field[(x&255) | ((y&255)<<8)] }
function noise(x,y,m=255,n=255) {
  const i=floor(x), j=floor(y)
  let u=x-i, v=y-j
  u*=u*(3-2*u)
  v*=v*(3-2*v)
  const a=hash(i&m,j&n), b=hash((i+1)&m,j&n), c=hash(i&m,(j+1)&n), d=hash((i+1)&m,(j+1)&n)
  return (a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v
}
function noiseAt(u,v,f) { return noise(u*f,v*f,f-1,f-1) }
const fract=x=>x-floor(x)
const clamp=x=>max(0,min(1,x))
const colorOf=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
function image(w,h) {
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  return canvas
}
// The second image packs micro-relief into R and roughness into G. Subtle
// blue/yellow & red/green shifts help distinguish adjacent boards/stones.
function bake(item,thumb=false) {
  const {id,color,size}=item, {style,rough}=recipes.get(id)
  const [r,g,b]=colorOf(color)
  const seed=number(id), rng=stream(seed), tag=seed&127
  let sx=1,sy=1,width=256,height=256,amplitude=.23
  const wood=style==='wood'||style==='parquet'||style==='panel'
  const tile=item.cat==='瓷砖'||['stone','brick','paver','granite','acoustic','metal','shiplap'].includes(style)||id==='stone'
  let nx=1,ny=1
  if (wood) {
    if (style==='parquet') {
      nx=6; ny=6; width=height=768
    } else if (style==='panel') {
      nx=2; ny=1; width=512; height=768
    } else {
      nx=3; ny=14; width=id==='oak'?1280:896; height=id==='oak'?768:576
    }
    sx=nx*size[0];sy=ny*size[1]
    amplitude=id==='deck'?.54:.32
  } else if (tile) {
    nx=size[0]>.8?2:size[0]>.4?3:size[0]>=.25?4:8
    ny=size[1]>=.6?3:size[1]>=.25?4:8
    if (style==='shiplap') nx=1
    sx=nx*size[0];sy=ny*size[1]
    width=style==='marble'||style==='terrazzo'?768:512
    height=max(256,Math.round(width*min(1,sy/sx)))
    amplitude=['slate','brick','clay','granite'].includes(style)?.68:.4
  } else if (style==='grass') {
    width=height=1024;sx=sy=3.4;amplitude=.59
  } else if (['plaster','gravel','mulch','sand','carpet','linen','asphalt','cork'].includes(style)) {
    width=height=384
    if (style==='plaster') sx=sy=2.4
    if (style==='carpet') sx=sy=.5
    if (style==='cork') sx=.6,sy=.3
    if (style==='gravel'||style==='mulch') amplitude=.78
  } else if (style==='paint') {
    amplitude=.15
  }
  if (thumb) {
    height=max(72,Math.round(160*height/width));width=160
  }
  const map=image(width,height),ctx=map.getContext('2d')
  const base=ctx.createImageData(width,height),c=base.data
  const mask=thumb?null:image(width,height),mctx=mask?.getContext('2d')
  const surfaceData=mctx?.createImageData(width,height),m=surfaceData?.data
  function put(i,light,elev,shine,warm=0,tint=0) {
    c[i]=r+light+warm
    c[i+1]=g+light+tint
    c[i+2]=b+light-warm
    c[i+3]=255
    if (m) {
      m[i]=elev
      m[i+1]=rough*255+shine
      m[i+3]=255
    }
  }
  if (wood) {
    // Long axis is U. Each board gets a continuous cathedral grain, narrow
    // latewood, rays, pores and occasional knots, clipped to a beveled edge.
    const deck=id==='deck', bamboo=id==='bamboo', parquet=style==='parquet', panel=style==='panel'
    const knots=!(bamboo||parquet||panel||id==='spc')
    const seamWidth=deck?.006:parquet?.0008:.0014
    const pixel=max(sx/width,sy/height)
    const edgeWidth=max(seamWidth,pixel*.62)
    for(let y=0,i=0;y<height;y++) {
      const Y=(y+.5)*ny/height,row=floor(Y),frac=Y-row
      const shift=parquet||panel?0:[0,.4,.77,.18,.61,.26,.92][row%7]
      for(let x=0;x<width;x++,i+=4) {
        const X=(x+.5)*nx/width+shift, col=floor(X)
        let u=X-col,v=frac,index=(col%nx)+row*nx
        let edge=min(min(u,1-u)*size[0],min(v,1-v)*size[1])
        if (parquet||panel) {
          if(panel||((col+row)&1)) {const t=u;u=v;v=t}
          v*=panel?15:5
          index=index*16+floor(v)
          v=fract(v)
          edge=min(edge,min(v,1-v)*(panel?.04:.06))
        }
        const h=hash(index,tag), k=hash(index,tag+1)
        const grain=tag+index*13
        const dx=(u-.5-k*.34)*7,dy=v-.5-h*.34
        const radius=dx*dx+dy*dy*5
        const knot=knots&&hash(index,tag+3)>.5 ? 1/(1+radius*16):0
        const bend=(bamboo?.01:.09)*(noise(3*u,grain)+.26*noise(7*u,grain+3))
        const cut=v+bend+dy*knot*.92
        const z=(cut-.5+k*.7)
        const waviness=noise(u*9,grain+v*6)
        const phase=(bamboo?cut*15:sqrt(z*z+.04+(.2+.1*k)*(u-.46-h*.4)**2)*13)+.16*waviness
        const ring=sin(phase*6.28318)*.5+.5
        const line=ring*ring*ring*ring*ring
        const grainV=grain+cut*46
        const fibers=noise(u*8,grainV)+noise(u*22,grainV*2)*.56
        const wave=noise(u*4+grain,cut*5)
        const pore=noise(u*117,grainV*2.3)
        const shadow=knot*knot*(38+21*sin(radius*232))
        const streak=wave*7+fibers*6+waviness*3+pore*4+5*ring-13*line-shadow
        const dark=max(0,1-edge/edgeWidth)*min(1,seamWidth/pixel*1.8)
        const groove=panel&&v<.17 ? 1 : 0
        const bevel=max(0,1-edge/(edgeWidth+pixel))
        const shine=bevel*6*(1-dark)*(v<.5?1:-1)
        const fleck=rng()-.5
        const tone=(bamboo?.7:1)*streak+h*13+k*5+fleck*8+shine
        put(i,tone-dark*(deck?85:58)-groove*64,174+fibers*9+pore*4-line*11+fleck*12-bevel*100-groove*63,
          -streak*.86+k*6+dark*103+groove*50,h*3-wave*2,k*1.6)
      }
    }
  } else if (style==='grass') {
    // Low contrast broad patches, small tufts and short individual blades.
    // Wrap the endpoints so the same tile can cover a lawn of any size.
    for(let y=0,i=0;y<height;y++) for(let x=0;x<width;x++,i+=4) {
      const u=x/width,v=y/height
      const field=noiseAt(u,v,4)*6+noiseAt(u,v,8)*6+noiseAt(u,v,16)*6
      const tuft=noiseAt(u,v,64)*10+noiseAt(u,v,128)*8+noiseAt(u,v,256)*11
      const fiber=(rng()-.5)*55
      const hue=noiseAt(u+.25,v+.125,8)*8+noiseAt(u,v,32)*7
      const n=field+tuft+fiber
      put(i,n,125+n*1.6,fiber*.3,hue+tuft*.12,field*.12)
    }
    for(let t=0;t<width*height*.26;t++) {
      const x=rng()*width,y=rng()*height
      const a=rng()*6.28,dx=Math.cos(a),dy=sin(a)
      const len=2+floor(rng()*5)
      const light=rng()*40-28, skew=rng()*19-9
      for(let s=0;s<len;s++) {
        const i=4*((floor(y+s*dy)+height)%height*width+(floor(x+s*dx)+width)%width)
        const shade=light+s*29/len-10
        c[i]+=shade+skew; c[i+1]+=shade;c[i+2]+=shade*.69-skew
        if(m)m[i]+=shade*1.5
      }
    }
  } else if (tile) {
    for(let y=0,i=0;y<height;y++) for(let x=0;x<width;x++,i+=4) {
      const u=(x+.5)/width,v=(y+.5)/height
      const fine=rng()-.5
      let ax=u*nx,ay=v*ny
      if (style==='mosaic') ax*=6,ay*=6
      if ((style==='brick'||style==='subway'||style==='slate')&&(floor(ay)&1)) ax+=.5
      let tx=floor(ax),ty=floor(ay)
      const fx=ax-tx,fy=ay-ty
      const tileId=hash(tx%(style==='mosaic'?nx*6:nx),ty+tag)
      const grid=style==='mosaic'?6:1
      let edge=min(min(fx,1-fx)*size[0], min(fy,1-fy)*size[1])/grid
      const detail=noiseAt(u,v,64),mid=noiseAt(u,v,16),cloud=noiseAt(u,v,4)
      let shade=tileId*5+detail*2+mid*2+cloud*3+fine*5, warm=0, tint=0
      let relief=detail*7+mid*5+fine*9,finish=fine*9
      let joint=.002,jointColor=-41
      if (style==='marble') {
        const warp=(.21*cloud+.084*mid+.024*detail+.007*noiseAt(u,v,128))
        const p=fract(u-v*.5+warp*.6+tileId)
        const vein=noise(p*4,v*8,3,7)
        const ridge=max(0,1-abs(vein+.12)*6)
        const web=max(0,1-abs(noise(p*8,v*16,7,15)) * 12)
        const ink=7*cloud+4*mid+2*detail+fine*3-10*ridge-25*ridge**5-18*web**3
        if (id==='charcoal') {
          shade=-ink*1.4+tileId*6;warm=ridge*28+web*12;jointColor=18
        } else {
          shade=ink;warm=-ridge*3
        }
        relief*=.22
      } else if (style==='travertine'||style==='slate') {
        const veins=noise(u*8, v*128+cloud*3+mid*1.3,7,127)
        const pit=noise(u*128,v*256,127,255)
        const trav=style==='travertine'
        shade+=veins*(trav?9:4)+tileId*6+detail*4+mid*6+fine*10
        if(trav&&pit>.65) shade-=28,relief-=55
        if(!trav)relief+=veins*7+tileId*23+mid*11
      } else if(style==='brick'||style==='clay') {
        shade+=tileId*19+detail*7+fine*22+mid*9
        warm=5*tileId+mid*3
        relief+=tileId*17+fine*32+mid*17
        if (style==='brick') joint=.005,jointColor=37
        edge+=detail*.001
      } else if(style==='subway'||style==='shiplap') {
        const bevel=max(0,1-edge/(style==='subway'?.009:.005))
        shade=tileId*3+bevel*(fy>.5?6:-14)
        relief=1.9*mid-100*bevel
        jointColor=-77
      } else if(style==='terrazzo') {
        const cell=chip(u,v,64)
        if(cell>-.99) {
          shade=cell*83-36+fine*12
          warm=hash(tx,ty)*7+cell*16
          tint=cell<-.41?-12:1
          relief*=.5
        } else shade+=fine*16
      } else if(style==='hex') {
        const px=u*12,py=v*16
        const cy=floor(py),cx=floor(px+(cy&1)*.5)
        let hx=abs(fract(px+(cy&1)*.5)-.5),hy=abs(fract(py)-.5)
        const other=hy>(2/3-hx*2/3)
        const ci=other?floor(px+((cy+1)&1)*.5):cx
        const cj=other?(py>cy+.5?cy+1:cy-1):cy
        if(other)hx=.5-hx,hy=1-hy
        edge=min(.5-hx,2/3-hx*2/3-hy)*.1
        shade=hash(ci%12,(cj+16)%16)*22+mid*3+fine*4
        jointColor=61
      } else if(style==='checker') {
        shade+=((tx+ty)%2?-115:60)
        relief*=.42
      } else if(style==='zellige'||style==='mosaic') {
        shade+=tileId*27+mid*4+cloud*8; warm=-tileId*7
        relief+=tileId*28+mid*24+cloud*21
        jointColor=67
      } else if(style==='cement'||style==='granite') {
        shade+=detail*4+mid*4+cloud*4+fine*(style==='granite'?63:11)
        relief+=fine*23
        finish+=mid*13
      } else if(style==='acoustic') {
        if(fine>.435)shade-=55,relief-=80
        joint=.005
      } else if(style==='metal') {
        shade=tileId*4+fine*5
        relief*=.18
      }
      const pixel=max(sx/width,sy/height)
      const seam=clamp(1-edge/max(pixel*.95,joint))*min(1,1.75*joint/pixel)
      const grout=seam*jointColor
      put(i,shade*(1-seam)+grout,171+relief-117*seam,finish+89*seam,warm*(1-seam),tint*(1-seam))
    }
  } else {
    for(let y=0,i=0;y<height;y++) for(let x=0;x<width;x++,i+=4) {
      const u=x/width,v=y/height,detail=rng()-.5
      const cloud=noiseAt(u,v,4)+.66*noiseAt(u,v,8)+.4*noiseAt(u,v,16)+.22*noiseAt(u,v,32)
      let shade=detail*6+cloud*1.7,relief=detail*17+cloud*8,warm=0
      if(style==='plaster') {
        shade=cloud*9+detail*12+noiseAt(u,v,128)*3
        relief=cloud*29+detail*39
      } else if (style==='linen') {
        const seam=fract(u*8)
        shade+=detail*7+sin(u*758)*2+sin(v*753)*2+(seam<.09?-24:seam<.23?-9:3)
        relief=shade*2
      } else if (style==='carpet') {
        const yarn=noiseAt(u,v,128)
        shade+=detail*39+yarn*15+cloud*4
        relief=shade*2
      } else if (style==='asphalt'||style==='sand') {
        shade+=detail*43+noiseAt(u,v,128)*8+cloud*4
        relief=shade*2
      } else if(style==='gravel'||style==='mulch'||style==='cork') {
        const strength=style==='cork'?.5:1
        let cell=chip(u,v,style==='cork'?128:32,style==='mulch'?4:1)
        if (cell<-.99)cell=-1.38
        shade+=strength*(cell*36+detail*31+cloud*6)
        warm=cell*6
        relief=cell*61+detail*37
      }
      put(i,shade,142+relief,-shade*.56,warm)
    }
  }
  ctx.putImageData(base,0,0)
  if(mask)mctx.putImageData(surfaceData,0,0)
  return {map,mask,sx,sy,amplitude}
}

// Jittered Voronoi cells with eroded edges give angular aggregate fragments.
function chip(u,v,n,stretch=1) {
  const px=u*n,py=v*n*stretch,ix=floor(px),iy=floor(py)
  let nearest=9,next=9,stone=0
  for(let j=iy-1;j<=iy+1;j++)for(let i=ix-1;i<=ix+1;i++) {
    const a=i&(n-1),b=j&(n*stretch-1)
    const dx=i+.5+hash(a,b)*.42-px,dy=j+.5+hash(b+53,a+7)*.42-py
    const metric=dx*dx+dy*dy
    if(metric<nearest) {
      next=nearest;nearest=metric;stone=hash(a+23,b+94)
    } else next=min(metric,next)
  }
  const gap=n===64?.24:.028
  return next-nearest>gap && (n!==64||nearest<.24) ? max(-.98,stone): -1
}
function repeat(canvas,sx,sy,color=false) {
  const tex=new T.CanvasTexture(canvas)
  if(color)tex.colorSpace=T.SRGBColorSpace
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.flipY=false
  tex.repeat.set(1/sx,1/sy)
  tex.anisotropy=4
  return tex
}
export function surface(id) {
  if(!stock.has(id))id='white'
  if(mats.has(id))return mats.get(id)
  const item=stock.get(id),{style,rough}=recipes.get(id)
  const metalness=id==='copper'?.87:id==='emt'?.69:style==='metal'?.59:0
  const cfg={name:id,metalness,roughness:rough,color:item.color}
  if(style!=='pipe'&&typeof document!=='undefined') {
    const {map,mask,sx,sy,amplitude}=bake(item)
    cfg.color=0xffffff
    cfg.map=repeat(map,sx,sy,true)
    cfg.bumpScale=amplitude
    cfg.bumpMap=cfg.roughnessMap=repeat(mask,sx,sy)
    cfg.roughness=1
  }
  const material=new T.MeshStandardMaterial(cfg)
  mats.set(id,material)
  return material
}
export function swatch(id) {
  if(!stock.has(id)||typeof document==='undefined')return ''
  if(thumbs.has(id))return thumbs.get(id)
  const item=stock.get(id),style=recipes.get(id).style
  if(style==='paint'||style==='pipe')return ''
  const source=mats.get(id)?.map?.image??bake(item,true).map
  const canvas=image(144,108),ctx=canvas.getContext('2d')
  const scale=style==='wood'||style==='grass'||style==='terrazzo'?.59:.94
  const w=min(source.width,source.height*4/3)*scale,h=w*.75
  ctx.drawImage(source,(source.width-w)/2,(source.height-h)/2,w,h,0,0,144,108)
  const url=canvas.toDataURL('image/jpeg',.86)
  thumbs.set(id,url)
  return url
}
