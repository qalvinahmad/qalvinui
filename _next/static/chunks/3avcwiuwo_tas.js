(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,271567,e=>{"use strict";let t=(0,e.i(456420).default)("bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);e.s(["Bot",0,t],271567)},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},458072,e=>{"use strict";let t=(0,e.i(456420).default)("code",[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]]);e.s(["Code",0,t],458072)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},772382,e=>{"use strict";let t=(0,e.i(456420).default)("eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);e.s(["Eye",0,t],772382)},742248,e=>{"use strict";var t=e.i(843476),r=e.i(271645),a=e.i(975157);let i=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,n=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform vec2 uRes;
uniform float uTime;
uniform vec4 uRipples[12];
uniform sampler2D uMask;
uniform vec3 uWater;
uniform vec3 uLight;
uniform vec2 uShadow;

const float TAU = 6.28318530718;

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

// The bright web of light on a pool floor: the edges between drifting
// cells, where the waves focus the sun.
float caustic(vec2 p, float t) {
  vec2 q = p;
  p += 0.34 * vec2(sin(p.y * 1.3 + t * 0.9), cos(p.x * 1.1 - t * 0.7));
  p += 0.12 * vec2(sin(p.y * 3.1 - t), cos(p.x * 2.7 + t * 1.2));
  vec2 n = floor(p);
  vec2 f = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = 0.5 + 0.42 * sin(t + TAU * hash(n + g));
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) {
        f2 = f1;
        f1 = d;
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  float edge = sqrt(f2) - sqrt(f1);
  // A sharp core and a soft halo, brighter in some patches than others.
  float line = pow(1.0 - smoothstep(0.0, 0.14, edge), 2.0);
  float halo = 1.0 - smoothstep(0.0, 0.32, edge);
  float glint = 0.6 + 0.4 * sin(q.x * 0.55 + t * 0.6) * cos(q.y * 0.45 - t * 0.5);
  return (line * 0.85 + halo * 0.18) * glint;
}

void main() {
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  vec2 bend = vec2(0.0);
  float focus = 0.0;
  for (int k = 0; k < 12; k++) {
    vec4 r = uRipples[k];
    float age = uTime - r.z;
    if (r.w <= 0.0 || age < 0.0 || age > 4.0) {
      continue;
    }
    vec2 d = px - r.xy;
    float dist = length(d);
    float x = dist - age * 240.0;
    float env = r.w * exp(-age * 0.8) * exp(-x * x / 2600.0) / (1.0 + dist * 0.002);
    bend += (d / max(dist, 1.0)) * sin(x * 0.085) * env * 26.0;
    focus += cos(x * 0.085) * env;
  }
  vec2 uv = (px + bend) / 150.0;
  float t = uTime * 0.5;
  float c = caustic(uv, t);
  // A fainter, finer web drifting under the first gives the floor depth.
  c = max(c, caustic(uv * 1.9 + 7.3, t * 0.8 + 3.0) * 0.22);
  // A ring's crest focuses light like a lens and its trough spreads it, so
  // each ring shows as a bright band with a dim one beside it.
  c = clamp(c * (1.0 + focus * 1.2) + focus * 0.4, 0.0, 1.0);

  // Whatever floats on the surface blocks the light under it. The water
  // bends the shadow the same way it bends the light.
  vec2 sway = vec2(sin(uTime * 0.7), cos(uTime * 0.55)) * 2.5;
  vec2 s = (px - uShadow - bend * 1.4 - sway) / uRes;
  float shade = texture(uMask, s).r;

  vec3 floor = uWater * (1.0 - shade * 0.08);
  vec3 col = mix(floor, uLight, c * (1.0 - shade * 0.9));
  o = vec4(col, 1.0);
}`;function s(e,t,r){let a=e.createShader(t);return a?(e.shaderSource(a,r),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS))?a:(e.deleteShader(a),null):null}function o(e,t){t.clearRect(0,0,1,1),t.fillStyle=e,t.fillRect(0,0,1,1);let[r,a,i]=t.getImageData(0,0,1,1).data;return[r/255,a/255,i/255]}function l({title:e="Swim before work.",children:c,interactive:u=!0,className:m}){let x=(0,r.useRef)(null),h=(0,r.useRef)(null),f=(0,r.useRef)(null),p=(0,r.useRef)(null);(0,r.useEffect)(()=>{let e=x.current,t=h.current,r=t?.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1}),a=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),l=r?function(e){let t=s(e,e.VERTEX_SHADER,i),r=s(e,e.FRAGMENT_SHADER,n),a=e.createProgram();if(!(t&&r&&a)||(e.attachShader(a,t),e.attachShader(a,r),e.bindAttribLocation(a,0,"aPos"),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)))return null;let o={res:e.getUniformLocation(a,"uRes"),time:e.getUniformLocation(a,"uTime"),ripples:e.getUniformLocation(a,"uRipples"),mask:e.getUniformLocation(a,"uMask"),water:e.getUniformLocation(a,"uWater"),light:e.getUniformLocation(a,"uLight"),shadow:e.getUniformLocation(a,"uShadow")},l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let d=e.createTexture();return e.bindTexture(e.TEXTURE_2D,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.R8,1,1,0,e.RED,e.UNSIGNED_BYTE,new Uint8Array([0])),e.useProgram(a),e.uniform1i(o.mask,0),e.uniform2f(o.shadow,16,30),{resize:(t,r,a,i)=>{e.viewport(0,0,t,r),e.uniform2f(o.res,a,i)},setMask:t=>{e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t)},setColors:(t,r)=>{e.uniform3f(o.water,t[0],t[1],t[2]),e.uniform3f(o.light,r[0],r[1],r[2])},setRipples:t=>{e.uniform4fv(o.ripples,t)},draw:t=>{e.uniform1f(o.time,t),e.drawArrays(e.TRIANGLE_STRIP,0,4)},destroy:()=>{e.deleteTexture(d),e.deleteBuffer(l),e.deleteProgram(a),e.deleteShader(t),e.deleteShader(r)}}}(r):null;if(!(e&&t&&a&&l))return;let d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas"),m=new Float32Array(48),g=performance.now(),v=()=>(performance.now()-g)/1e3,b=0,y=0,w=!0,k="",j=0,T=0,R={x:0,y:0,t:0,wake:0},N=(e,t,r)=>{m.set([e,t,v(),r],4*b),b=(b+1)%12,l.setRipples(m)},E=()=>{let e=getComputedStyle(f.current).color,t=getComputedStyle(p.current).color,r=`${e}|${t}`;return r!==k&&(k=r,l.setColors(o(e,a),o(t,a)),!0)},S=()=>{let r=e.getBoundingClientRect();if(j=r.width,T=r.height,j<2||T<2)return;let a=Math.min(window.devicePixelRatio||1,1.5);t.width=Math.round(j*a),t.height=Math.round(T*a),l.resize(t.width,t.height,j,T),function(e,t){let r=t.getBoundingClientRect();e.width=Math.max(1,Math.round(r.width)),e.height=Math.max(1,Math.round(r.height));let a=e.getContext("2d");if(a)for(let i of(a.fillStyle="black",a.fillRect(0,0,e.width,e.height),a.filter="blur(7px)",a.fillStyle="white",t.querySelectorAll("[data-shadow]"))){let e=i.getBoundingClientRect(),t=e.left-r.left,n=e.top-r.top;if("text"===i.dataset.shadow){let r=getComputedStyle(i);a.font=`${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,a.letterSpacing=r.letterSpacing,a.textBaseline="alphabetic";let s=i.textContent??"",o=a.measureText(s),l=n+(e.height+o.fontBoundingBoxAscent-o.fontBoundingBoxDescent)/2;a.fillText(s,t,l)}else{let r=Number.parseFloat(getComputedStyle(i).borderRadius)||0;a.beginPath(),a.roundRect(t,n,e.width,e.height,r),a.fill()}}}(c,e),l.setMask(c),l.draw(d?8:v())},A=()=>{y=0,w&&(l.draw(v()),y=requestAnimationFrame(A))},C=()=>{y||!w||d||(y=requestAnimationFrame(A))};E(),l.setRipples(m),S(),t.style.opacity="1",C();let U=window.setTimeout(()=>{!d&&u&&N(.68*j,.3*T,1.1)},500);document.fonts?.ready.then(()=>{x.current&&S()});let L=new ResizeObserver(()=>S());L.observe(e);let M=!0,_=new IntersectionObserver(([e])=>{w=(M=e.isIntersecting)&&"visible"===document.visibilityState,C()});_.observe(e);let B=()=>{w=M&&"visible"===document.visibilityState,C()};document.addEventListener("visibilitychange",B);let P=window.setInterval(()=>{w&&E()&&(d||!y)&&l.draw(d?8:v())},500),D=t=>{let r=e.getBoundingClientRect();return{x:t.clientX-r.left,y:t.clientY-r.top}},z=e=>{let t=D(e),r=e.timeStamp,a=Math.max(1,r-R.t),i=Math.hypot(t.x-R.x,t.y-R.y)/a;R.t&&i>.25&&r-R.wake>70&&(N(t.x,t.y,Math.min(.45,.25*i)),R.wake=r),R.x=t.x,R.y=t.y,R.t=r},I=()=>{R.t=0},F=e=>{if(e.target.closest("a, button, input, textarea"))return;let t=D(e);N(t.x,t.y,1.4)};return u&&!d&&(e.addEventListener("pointermove",z),e.addEventListener("pointerleave",I),e.addEventListener("pointerdown",F)),()=>{cancelAnimationFrame(y),window.clearTimeout(U),window.clearInterval(P),L.disconnect(),_.disconnect(),document.removeEventListener("visibilitychange",B),e.removeEventListener("pointermove",z),e.removeEventListener("pointerleave",I),e.removeEventListener("pointerdown",F),l.destroy()}},[u]);let g=e.split(" ");return(0,t.jsxs)("div",{className:(0,a.cn)("relative min-h-[560px] w-full touch-pan-y overflow-hidden bg-[#cde5e4] text-zinc-900 dark:bg-[#06201f] dark:text-zinc-50",m),ref:x,children:[(0,t.jsx)("span",{className:"hidden text-[#cde5e4] dark:text-[#06201f]",ref:f}),(0,t.jsx)("span",{className:"hidden text-white dark:text-[#3ea89d]",ref:p}),(0,t.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0",children:(0,t.jsx)("canvas",{className:"h-full w-full opacity-0 transition-opacity duration-700 ease-out",ref:h})}),(0,t.jsxs)("div",{className:"relative flex min-h-[560px] flex-col items-center justify-center gap-6 px-6 py-16 text-center",children:[(0,t.jsx)("h2",{className:"max-w-3xl text-balance font-semibold text-5xl tracking-[-0.045em] sm:text-7xl",children:g.map((e,r)=>(0,t.jsxs)("span",{children:[(0,t.jsx)("span",{"data-shadow":"text",children:e}),r<g.length-1?" ":null]},`${e}-${r.toString()}`))}),void 0===c?(0,t.jsx)(d,{}):c]})]})}function d(){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("p",{className:"max-w-md text-balance text-base text-zinc-600 leading-relaxed dark:text-zinc-300",children:"Book a lane at any of 40 city pools. Lanes open at 6am, and the first swim is on us."}),(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("a",{className:"inline-flex h-10 items-center rounded-full bg-zinc-900 px-5 font-medium text-sm text-white transition-colors duration-150 hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200","data-shadow":"box",href:"#book",children:"Book a lane"}),(0,t.jsx)("a",{className:"inline-flex h-10 items-center rounded-full px-4 font-medium text-sm text-zinc-700 transition-colors duration-150 hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-zinc-50",href:"#pools",children:"Find a pool"})]})]})}var c=e.i(79116),u=e.i(458072),m=e.i(772382);e.s(["default",0,function(){let[e,a]=(0,r.useState)("preview"),i=`import CausticsBackground from "@/components/ui/caustics-background";

export function CausticsBackgroundDemo() {
  return (
    <div className="flex justify-center p-6">
      <CausticsBackground />
    </div>
  );
}`;return(0,t.jsxs)("div",{className:"space-y-10 max-w-4xl pb-16",children:[(0,t.jsxs)("div",{className:"space-y-3",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20",children:"Shaders & Backgrounds"}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground font-mono",children:"ui/caustics-background"})]}),(0,t.jsx)("h1",{className:"text-3xl sm:text-4xl font-bold tracking-tight",children:"Caustics Background"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground leading-relaxed",children:"Realistic underwater light caustics refraction shader."})]}),(0,t.jsxs)("div",{className:"space-y-3",children:[(0,t.jsx)("h2",{className:"text-sm font-semibold text-muted-foreground uppercase tracking-wider",children:"Installation"}),(0,t.jsx)(c.InstallTabs,{slug:"caustics-background"})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b pb-2",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsxs)("button",{onClick:()=>a("preview"),className:`flex items-center gap-1.5 pb-2 px-3 text-sm font-medium border-b-2 -mb-2.5 transition-colors cursor-pointer ${"preview"===e?"border-primary text-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground"}`,children:[(0,t.jsx)(m.Eye,{className:"h-4 w-4"}),"Preview"]}),(0,t.jsxs)("button",{onClick:()=>a("code"),className:`flex items-center gap-1.5 pb-2 px-3 text-sm font-medium border-b-2 -mb-2.5 transition-colors cursor-pointer ${"code"===e?"border-primary text-foreground font-semibold":"border-transparent text-muted-foreground hover:text-foreground"}`,children:[(0,t.jsx)(u.Code,{className:"h-4 w-4"}),"Code"]})]}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground font-medium hidden sm:inline-block",children:"Interactive Live Demo"})]}),"preview"===e?(0,t.jsx)("div",{className:"relative rounded-2xl border bg-card/40 p-6 sm:p-10 flex items-center justify-center min-h-[380px] overflow-hidden shadow-xs",children:(0,t.jsx)("div",{className:"w-full flex items-center justify-center",children:(0,t.jsx)(l,{})})}):(0,t.jsx)("div",{className:"relative rounded-xl border bg-zinc-950 p-5 font-mono text-xs sm:text-sm text-zinc-100 overflow-x-auto shadow-sm",children:(0,t.jsx)("pre",{children:(0,t.jsx)("code",{children:i})})})]}),(0,t.jsxs)("div",{className:"space-y-4 border-t pt-8",children:[(0,t.jsx)("h2",{className:"text-xl font-bold tracking-tight",children:"Key Features"}),(0,t.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[(0,t.jsxs)("div",{className:"p-4 rounded-xl border bg-muted/20 space-y-1.5",children:[(0,t.jsx)("h3",{className:"font-semibold text-sm",children:"React 19 & Tailwind CSS v4"}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground leading-relaxed",children:"Designed from the ground up with native Tailwind CSS v4 design tokens and React 19 server/client boundaries."})]}),(0,t.jsxs)("div",{className:"p-4 rounded-xl border bg-muted/20 space-y-1.5",children:[(0,t.jsx)("h3",{className:"font-semibold text-sm",children:"Motion & Gestures"}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground leading-relaxed",children:"Integrated fluid springs, gesture drag physics, and reduced-motion fallbacks for silky-smooth interactions."})]})]})]})]})}],742248)},79116,e=>{"use strict";var t=e.i(843476),r=e.i(271645),a=e.i(689664),i=e.i(508734),n=e.i(271567);e.s(["InstallTabs",0,function({slug:e,className:s=""}){let[o,l]=(0,r.useState)("agent"),[d,c]=(0,r.useState)(!1),u={agent:`> Add the ${e} component from Qalvin UI to this project with npx @alvinahmad/ui add ${e}, then show me how to use it.`,bun:`bunx --bun @alvinahmad/ui add ${e}`,npm:`npx @alvinahmad/ui add ${e}`,pnpm:`pnpm dlx @alvinahmad/ui add ${e}`},m=[{key:"agent",label:"Agent",icon:(0,t.jsx)(n.Bot,{className:"h-3.5 w-3.5 text-primary"})},{key:"bun",label:"bun"},{key:"npm",label:"npm"},{key:"pnpm",label:"pnpm"}],x=u[o];return(0,t.jsxs)("div",{className:`w-full rounded-xl border border-border/80 bg-muted/20 overflow-hidden ${s}`,children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b border-border/50 px-3 py-1.5 bg-muted/40",children:[(0,t.jsx)("div",{role:"tablist","aria-label":"Package manager installation tabs",className:"flex items-center gap-1 p-0.5 rounded-lg bg-muted/60",children:m.map((e,r)=>{let a=o===e.key;return(0,t.jsxs)("button",{role:"tab",id:`tab-${e.key}`,"aria-selected":a,"aria-controls":"install-tab-panel",tabIndex:a?0:-1,onClick:()=>l(e.key),onKeyDown:e=>((e,t)=>{if("ArrowRight"===e.key){e.preventDefault();let r=(t+1)%m.length;l(m[r].key)}else if("ArrowLeft"===e.key){e.preventDefault();let r=(t-1+m.length)%m.length;l(m[r].key)}})(e,r),className:`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-[color,background-color,box-shadow,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${a?"bg-background text-foreground shadow-xs font-semibold":"text-muted-foreground hover:text-foreground"}`,children:[e.icon,e.label]},e.key)})}),(0,t.jsx)("button",{onClick:()=>{navigator.clipboard.writeText(x),c(!0),setTimeout(()=>c(!1),2e3)},type:"button","aria-label":"Copy installation command",className:"flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-[color,background-color,transform] duration-150 cursor-pointer px-2.5 py-1 rounded-md hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.96] motion-reduce:active:scale-100",children:d?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(a.Check,{className:"h-3.5 w-3.5 text-emerald-500 animate-in fade-in duration-150"}),(0,t.jsx)("span",{className:"text-emerald-500 font-medium",children:"Copied!"})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(i.Copy,{className:"h-3.5 w-3.5 opacity-70"}),(0,t.jsx)("span",{children:"Copy code"})]})})]}),(0,t.jsx)("div",{role:"tabpanel",id:"install-tab-panel","aria-labelledby":`tab-${o}`,className:"p-4 font-mono text-xs sm:text-sm overflow-x-auto text-zinc-100 bg-zinc-950 dark:bg-black selection:bg-primary selection:text-primary-foreground",children:(0,t.jsx)("code",{children:x})})]})}])}]);