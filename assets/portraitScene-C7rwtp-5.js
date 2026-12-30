import{a as e,c as t,d,f as r,i,l,n,o,p,r as a,s,t as f,u}from"./three.module-DudlKKf2.js";var c=[`onEdit(e)`,`SUMIFS(`,`sendReminder()`,`if (daysLeft <= 14)`,`reorderPoint`,`priority: "High"`,`status: "done"`,`{ }`,`=>`,`[14]`,`&&`,`();`,`0110`,`99/65`,`!=`,`+=`,`<=`,`</>`,`#`,`%`],m=[` `,`.`,`:`,`-`,`=`,`+`,`;`],h=e=>Math.min(1,Math.max(0,e)**.72*1.18);async function g(e,t,d=172,r=10,i=`monospace`,l){let n=Math.round(r*1.42),o=Math.round(d*r/t/n),p=document.createElement(`canvas`);p.width=d,p.height=o;let a=p.getContext(`2d`,{willReadFrequently:!0});a.imageSmoothingQuality=`high`,a.drawImage(e,0,0,d,o);let s=a.getImageData(0,0,d,o).data,f=document.createElement(`canvas`);f.width=d*r,f.height=o*n;let u=f.getContext(`2d`);u.fillStyle=`#000`,u.fillRect(0,0,f.width,f.height),u.globalCompositeOperation=`lighter`,u.font=`700 ${Math.round(r*1.52)}px ${i}`,u.textAlign=`center`,u.textBaseline=`middle`;let g=function(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}(77),_=``,v=0,ee=()=>(v>=_.length&&(_=c[Math.floor(g()*c.length)],v=0),_[v++]);for(let e=0;e<o;e++){l&&e%6==5&&await l();for(let t=0;t<d;t++){let i=(e*d+t)*4;if(s[i+3]<40)continue;let l=h((s[i]*.299+s[i+1]*.587+s[i+2]*.114)/255),o=ee();l<.3&&g()>l*2.6&&(o=m[Math.floor(l/.3*m.length)]??`.`);let p=`01{}[]()<>=+;:#%&/*`[Math.floor(g()*19)],a=(t+.5)*r,f=(e+.54)*n;g()<.12&&(u.fillStyle=`#00f`,u.fillRect(t*r,e*n,r,n)),u.fillStyle=`#f00`,u.fillText(o,a,f),u.fillStyle=`#0f0`,u.fillText(p,a,f)}}return{canvas:f,cols:d,rows:o}}var _=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,v=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uPrev; uniform vec2 uA, uB; uniform float uDt, uOn, uAspect, uRadius;
float seg(vec2 p, vec2 a, vec2 b){ vec2 ab = b - a; float t = clamp(dot(p-a,ab)/max(dot(ab,ab),1e-6),0.,1.); return length(p-a-ab*t); }
void main(){
  float old = texture2D(uPrev, vUv).r - uDt / 1.2;
  vec2 s = vec2(1., 1./uAspect);
  float d = seg(vUv*s, uA*s, uB*s) / uRadius;
  float stamp = (1. - smoothstep(.45, 1.15, d)) * uOn;
  gl_FragColor = vec4(max(max(old, stamp), 0.), 0., 0., 1.);
}`,ee=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uPhoto, uCode, uTrail;
uniform vec2 uPointer, uSize, uGrid, uOrigin;
uniform float uFull, uTime, uAspect;
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
void main(){
  // Soft depth: head forward, shoulders behind it, waist still. Never more than 6px.
  vec2 h = (vUv - vec2(.49, .82)) / vec2(.27, .24);
  float depth = mix(.22, 1., 1. - smoothstep(.3, 1.6, length(h))) * smoothstep(0., .22, vUv.y);
  vec2 uv = vUv - uPointer * 6. * depth / uSize;
  vec4 photo = texture2D(uPhoto, uv);

  vec2 p = vUv * vec2(1., 1./uAspect);
  float trail = texture2D(uTrail, vUv).r;
  float full = clamp(uFull * 2.4 - length(p - uOrigin * vec2(1., 1./uAspect)) * 1.35, 0., 1.);
  float m = max(trail, full);
  float n = noise(p * 13. + uTime * .35) * .65 + noise(p * 31. - uTime * .5) * .35;
  float e = m + (n - .5) * .42 * smoothstep(0., .15, m) * (1. - smoothstep(.75, 1., m));
  float reveal = smoothstep(.36, .44, e);
  float edge = smoothstep(.24, .39, e) * (1. - smoothstep(.41, .6, e));

  vec2 cell = floor(uv * uGrid);
  vec4 code = texture2D(uCode, uv);
  float rate = 1.5 + hash(cell + 7.) * 3.;
  float flick = step(.93, hash(cell + floor(uTime * rate)));
  float glyph = mix(code.r, code.g, flick);
  float accent = step(.5, code.b);

  vec3 rgb = photo.rgb / max(photo.a, .001);
  float l = dot(rgb, vec3(.299,.587,.114));
  float s = smoothstep(.03, .8, l);
  vec3 red = vec3(.784,.086,.18), bone = vec3(.969,.953,.949), ember = vec3(1.,.302,.341);
  vec3 ink = mix(red, bone, smoothstep(.13, .52, l) * (1. - accent * .75));
  vec3 codeCol = ink * (glyph * (.34 + .8 * s) + .42 * s * s * s) + vec3(.027,.02,.024);
  codeCol = mix(codeCol, ember * (glyph * .9 + .1), flick * .6);
  vec3 col = mix(rgb, codeCol, reveal) + ember * edge * (.35 + .65 * glyph) * .9;
  gl_FragColor = vec4(min(col, 1.) * photo.a, photo.a);
}`,te=()=>new Promise(e=>setTimeout(e));async function ne(c,m,h,ne){let y=matchMedia(`(pointer: coarse)`).matches,b=1330/1700,x=new f({canvas:c,alpha:!0,antialias:!1,powerPreference:`high-performance`});await Promise.all([m.decode().catch(()=>void 0),document.fonts.load(`700 16px "JetBrains Mono Variable"`,`0{`).catch(()=>[])]);let S=document.createElement(`canvas`);S.width=y?720:1064,S.height=Math.round(S.width/b),S.getContext(`2d`).drawImage(m,0,0,S.width,S.height);let C=new n(S);C.premultiplyAlpha=!0,C.minFilter=e,C.generateMipmaps=!1,C.needsUpdate=!0;let w=await g(S,b,y?124:172,y?8:10,`"JetBrains Mono Variable", monospace`,te),T=new n(w.canvas);T.minFilter=e,T.generateMipmaps=!1;let re=()=>new p(200,256,{type:i,format:l,depthBuffer:!1}),E=re(),D=re(),O=new a(new Uint8Array([0,0,0,255]),1,1);O.needsUpdate=!0;let k=new s(-1,1,1,-1,0,1),A=new t(2,2),j=new d({vertexShader:_,fragmentShader:v,blending:0,depthTest:!1,uniforms:{uPrev:{value:O},uA:{value:new r(-9,-9)},uB:{value:new r(-9,-9)},uDt:{value:0},uOn:{value:0},uAspect:{value:b},uRadius:{value:.14}}}),M=new d({vertexShader:_,fragmentShader:ee,blending:0,depthTest:!1,uniforms:{uPhoto:{value:C},uCode:{value:T},uTrail:{value:E.texture},uPointer:{value:new r},uSize:{value:new r(1,1)},uGrid:{value:new r(w.cols,w.rows)},uOrigin:{value:new r(.5,.8)},uFull:{value:0},uTime:{value:0},uAspect:{value:b}}}),ie=new u().add(new o(A,j)),N=new u().add(new o(A,M)),P=j.uniforms,F=M.uniforms;x.setRenderTarget(D),await x.compileAsync(ie,k),x.setRenderTarget(null),await x.compileAsync(N,k),x.initTexture(C),await te(),x.initTexture(T),await te();let I=Math.min(devicePixelRatio,y?1.5:2),ae=()=>{let e=h.clientWidth,t=h.clientHeight;e&&t&&(x.setPixelRatio(I),x.setSize(e,t,!1),F.uSize.value.set(e,t),V=Math.max(V,.1))},L=!0,R=!1,oe=!1,z=0,B=0,V=.1,H=0,U=!1,W=-1,G=new r(-9,-9),K=new r(-9,-9),se=new r,q=(e=1.6)=>{V=Math.max(V,e),!z&&L&&!document.hidden&&(B=performance.now(),z=requestAnimationFrame(ce))};function ce(e){z=0;let t=(e-B)/1e3,d=Math.min(t,.05);if(B=e,(H=t>.026&&t<.3?H+1:Math.max(0,H-1))>24&&I>.75&&(I=Math.max(.75,I*.75),H=0,ae()),W>=0){W+=d/2.6;let e=Math.min(W,1),t=e*e*(3-2*e);G.set(.12+t*.78,.8+Math.sin(t*Math.PI*2)*.07),W===d/2.6&&K.copy(G),U=!0,V=1.6,W>=1&&(W=-1)}P.uPrev.value=E.texture,P.uA.value.copy(K),P.uB.value.copy(G),P.uOn.value=+!!U,P.uDt.value=d,x.setRenderTarget(D),x.render(ie,k),x.setRenderTarget(null),[E,D]=[D,E],K.copy(G),U=!1;let r=R||oe?1:0,i=F.uFull.value;F.uFull.value=Math.abs(r-i)<.002?r:i+(r-i)*(1-Math.exp(-d*(r?3.4:4.2))),F.uPointer.value.lerp(se,1-Math.exp(-d*5)),F.uTime.value+=d,F.uTrail.value=E.texture,x.render(N,k),V-=d,L&&!document.hidden&&(V>0||r||i>0||J)&&(z=requestAnimationFrame(ce))}let J=!1,le=e=>{let t=h.getBoundingClientRect();return new r((e.clientX-t.left)/t.width,1-(e.clientY-t.top)/t.height)},Y=0,X={x:0,y:0},Z=e=>{let t=le(e);W=-1,J||(J=!0,K.copy(t)),G.copy(t),U=!0,e.pointerType===`touch`&&Y&&Math.hypot(e.clientX-X.x,e.clientY-X.y)>8&&(clearTimeout(Y),Y=0),q()},ue=e=>{e.button===0&&(X={x:e.clientX,y:e.clientY},Z(e),F.uOrigin.value.copy(le(e)),clearTimeout(Y),Y=window.setTimeout(()=>{R=!0,q()},e.pointerType===`touch`?320:120))},Q=()=>{clearTimeout(Y),Y=0,R=!1,q()},$=()=>{J=!1,Q()},de=e=>{if(e.pointerType===`touch`)return;let t=h.getBoundingClientRect();se.set(Math.max(-1,Math.min(1,(e.clientX-t.left-t.width/2)/(innerWidth/2))),Math.max(-1,Math.min(1,-(e.clientY-t.top-t.height*.2)/(innerHeight/2)))),q(.8)},et=()=>document.hidden?Q():q(),tt=e=>{y&&e.preventDefault()};h.addEventListener(`pointermove`,Z),h.addEventListener(`pointerdown`,ue),h.addEventListener(`pointerleave`,$),h.addEventListener(`pointercancel`,$),h.addEventListener(`contextmenu`,tt),window.addEventListener(`pointerup`,Q),window.addEventListener(`pointermove`,de,{passive:!0}),document.addEventListener(`visibilitychange`,et);let nt=new ResizeObserver(()=>{ae(),q(.1)});return nt.observe(h),ae(),x.render(N,k),ne(),q(.1),{setFull(e){oe=e,F.uOrigin.value.set(.5,.8),q()},setActive(e){L=e,e?q():(cancelAnimationFrame(z),z=0)},sweep(){W=0,G.set(.12,.8),K.copy(G),q(3)},dispose(){cancelAnimationFrame(z),clearTimeout(Y),L=!1,nt.disconnect(),h.removeEventListener(`pointermove`,Z),h.removeEventListener(`pointerdown`,ue),h.removeEventListener(`pointerleave`,$),h.removeEventListener(`pointercancel`,$),h.removeEventListener(`contextmenu`,tt),window.removeEventListener(`pointerup`,Q),window.removeEventListener(`pointermove`,de),document.removeEventListener(`visibilitychange`,et),[C,T,O].forEach(e=>e.dispose()),E.dispose(),D.dispose(),A.dispose(),j.dispose(),M.dispose(),x.dispose()}}}export{ne as createPortrait};