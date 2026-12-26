import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'

// One half-resolution virtual camera for the room the viewer is standing in.
// The roughness of the floor broadens the reflected image at grazing angles.
export function reflection(){
 const mirror=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:750,textureHeight:450,multisample:0,clipBias:.00004})
 mirror.rotation.x=-Math.PI*.5
 const m=mirror.material
 m.uniforms.polish={value:.07}
 m.transparent=true;m.depthWrite=false
 m.fragmentShader=`
  varying vec4 vUv;
  uniform sampler2D tDiffuse;
  uniform float polish;
  void main(){
   vec2 p=vUv.xy/vUv.w;
   vec2 t=vec2(.00133,.0022)*mix(2.7,.8,polish*3.);
   vec3 refl=texture2D(tDiffuse,p).rgb*.24;
   refl+=(texture2D(tDiffuse,p+t).rgb+texture2D(tDiffuse,p-t).rgb+texture2D(tDiffuse,p+vec2(t.x,-t.y)).rgb+texture2D(tDiffuse,p-vec2(t.x,-t.y)).rgb)*.19;
   gl_FragColor=vec4(refl,polish*(.6+.8*smoothstep(.02,.52,p.y)));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 mirror.raycast=()=>{}
 return mirror
}

// Depth-based ambient contact, computed in view space. A soft shoulder preserves
// colour in lamp highlights. The full-screen treatment is skipped in economy mode.
export function photograph(renderer){
 const tex=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1),samples:2})
 const pass=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={source:{value:tex.texture},depthTex:{value:tex.depthTexture},invProj:{value:new T.Matrix4()},focal:{value:new T.Vector2()},grain:{value:0}}
 const mat=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,vertexShader:`varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 v;
 uniform sampler2D source;
 uniform sampler2D depthTex;
 uniform mat4 invProj;
 uniform vec2 focal;
 uniform float grain;
 vec3 reconstruct(vec2 q){
  float d=texture2D(depthTex,q).x;
  vec4 p=invProj*vec4(vec3(q,d)*2.-1.,1.);
  return p.xyz/p.w;
 }
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){
  vec3 src=texture2D(source,v).rgb;
  vec3 pos=reconstruct(v);
  vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
  float shade=0.;
  float jitter=hash(gl_FragCoord.xy);
  float phase=jitter*6.28318;
  vec2 a=vec2(cos(phase),sin(phase));
  if(-pos.z<23.&&-pos.z>.025){
   vec2 stride=focal*.58/max(.64,-pos.z);
   for(int j=0;j<16;j++){
    float t=(float(j)+.55)/16.;
    a=mat2(-.73737,.67549,-.67549,-.73737)*a;
    vec2 q=v+stride*a*(.046+.954*t*t);
    vec3 diff=reconstruct(clamp(q,vec2(.0005),vec2(.9995)))-pos;
    float l=length(diff);
    shade+=max(0.,(dot(diff,n)-.003)/max(.002,l)-.074)*(1.-smoothstep(.025,.5,l));
   }
  }
  src*=1.-min(.61,shade*.127);
  vec2 d=v-vec2(.5);
  src*=1.-.37*dot(d,d);
  vec2 g=vec2(.002,.003);
  vec3 b=texture2D(source,v+g).rgb+texture2D(source,v-g).rgb;
  src+=max(vec3(0.),b*.5-1.6)*.021;
  gl_FragColor=vec4(src,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb+=grain*(jitter-.5);
 }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;pass.add(quad)
 const dim=new T.Vector2()
 return (scene,camera)=>{
  renderer.getDrawingBufferSize(dim)
  tex.setSize(dim.x,dim.y)
  uniforms.invProj.value.copy(camera.projectionMatrixInverse)
  uniforms.focal.value.set(camera.projectionMatrix.elements[0]*.5,camera.projectionMatrix.elements[5]*.5)
  uniforms.grain.value=.006
  renderer.setRenderTarget(tex)
  renderer.render(scene,camera)
  renderer.setRenderTarget(null)
  renderer.render(pass,cam)
 }
}
