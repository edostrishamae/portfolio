import{c,d,f,o,s,t,u}from"./three.module-DudlKKf2.js";var i=`
precision highp float;
uniform float uTime, uCalm; uniform vec2 uRes;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){
  vec2 p = gl_FragCoord.xy / uRes.y;
  float t = uTime * .05;
  // Folds of cloth: a warped field read as height, lit from the upper right.
  float warp = mix(1.7, .35, uCalm);
  vec2 q = vec2(fbm(p*1.3 + t), fbm(p*1.3 + vec2(4.2,1.7) - t));
  float a = p.x*.9 + p.y*1.7 + warp*q.x*1.6 + q.y*.7;
  float f = sin(a*5.2 + t*3.) * .5 + .5;
  float g = sin(a*5.2 + t*3. + .5) * .5 + .5;
  float light = pow(f, 2.2) * .5 + max(0., f - g) * 1.1;
  vec3 deep = vec3(.235,.02,.04), mid = vec3(.541,.039,.071), hi = vec3(.70,.06,.13);
  vec3 c = mix(deep, mid, smoothstep(0., .6, light + .2));
  c = mix(c, hi, smoothstep(.6, 1.1, light) * .55);
  vec2 v = gl_FragCoord.xy / uRes;
  c *= mix(.62, 1.04, smoothstep(0., .5, v.y) * smoothstep(1.15, .3, length(v - vec2(.62,.6))));
  c += (h(gl_FragCoord.xy + fract(uTime)) - .5) * .018;
  gl_FragColor = vec4(c, 1.);
}`;function e(e){let l=e.parentElement,r=new t({canvas:e,antialias:!1,powerPreference:`low-power`}),a={uTime:{value:8},uCalm:{value:0},uRes:{value:new f(1,1)}},n=new d({vertexShader:`void main(){ gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:i,uniforms:a,blending:0,depthTest:!1}),p=new c(2,2),m=new u().add(new o(p,n)),h=new s(-1,1,1,-1,0,1),g=innerWidth<900?.4:.55,_=0,v=0,y=0,b=!1,x=()=>{l.clientWidth&&(r.setPixelRatio(g),r.setSize(l.clientWidth,l.clientHeight,!1),r.getDrawingBufferSize(a.uRes.value),r.render(m,h))},S=c=>{let d=(c-v)/1e3;v=c,(y=d>.026&&d<.3?y+1:Math.max(0,y-1))>20&&g>.2&&(g*=.7,y=0,x()),a.uTime.value+=Math.min(d,.05),r.render(m,h),_=requestAnimationFrame(S)},C=()=>{let c=b&&!document.hidden;c&&!_&&(v=performance.now(),_=requestAnimationFrame(S)),c||(cancelAnimationFrame(_),_=0)},w=new ResizeObserver(x);return w.observe(l),document.addEventListener(`visibilitychange`,C),{setActive(c){b=c,C()},setCalm(c){a.uCalm.value=c},dispose(){b=!1,C(),w.disconnect(),document.removeEventListener(`visibilitychange`,C),p.dispose(),n.dispose(),r.dispose()}}}export{e as createSilk};