(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,93375,e=>{"use strict";var t=e.i(843476),a=e.i(271645),r=e.i(689664),i=e.i(508734),o=e.i(638292),n=e.i(401788);let s=(0,e.i(456420).default)("radio",[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]);var l=e.i(730274);function d(e){let t=e.trim(),a=t.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(a){let e=3===a[1].length?a[1].split("").map(e=>e+e).join(""):a[1];return[parseInt(e.slice(0,2),16),parseInt(e.slice(2,4),16),parseInt(e.slice(4,6),16)]}let r=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);return r?[Math.round(+r[1]),Math.round(+r[2]),Math.round(+r[3])]:null}function c(e){let t=d(e);return t?`${t[0]}, ${t[1]}, ${t[2]}`:null}let h={dark:{strokeOpacity:1.16,innerOpacity:.47,bloomOpacity:.89,innerShadow:"rgba(255, 255, 255, 0.1)",saturation:1.2,brightness:1.1},light:{strokeOpacity:1.2,innerOpacity:.85,bloomOpacity:.5,innerShadow:"rgba(0, 0, 0, 0.08)",saturation:1.6,brightness:.95,hueRange:40,hueDuration:8.5,hueBase:5,strength:.8,bandStrength:1.7}},b=[{x:0,w:74,h:46,band:0},{x:-36,w:54,h:40,band:1},{x:36,w:54,h:40,band:1},{x:-72,w:48,h:32,band:2},{x:72,w:48,h:32,band:2},{x:-108,w:42,h:26,band:1},{x:108,w:42,h:26,band:1}],u=36*b.length,m={colorful:{dark:["rgb(255, 70, 120)","rgb(60, 190, 255)","rgb(175, 70, 255)","rgb(60, 220, 130)","rgb(255, 150, 40)","rgb(90, 100, 255)","rgb(40, 200, 190)"],light:["rgb(255, 201, 21)","rgb(126, 196, 255)","rgb(180, 40, 230)","rgb(235, 100, 160)","rgb(255, 176, 122)","rgb(154, 160, 255)","rgb(127, 217, 238)"]},mono:{dark:["rgb(215, 215, 215)","rgb(180, 180, 180)","rgb(190, 190, 190)","rgb(160, 160, 160)","rgb(170, 170, 170)","rgb(150, 150, 150)","rgb(155, 155, 155)"],light:["rgb(60, 60, 60)","rgb(90, 90, 90)","rgb(85, 85, 85)","rgb(110, 110, 110)","rgb(105, 105, 105)","rgb(125, 125, 125)","rgb(120, 120, 120)"]},ocean:{dark:["rgb(80, 140, 255)","rgb(40, 200, 230)","rgb(120, 90, 255)","rgb(30, 170, 210)","rgb(160, 80, 240)","rgb(60, 110, 255)","rgb(40, 190, 180)"],light:["rgb(40, 100, 240)","rgb(20, 160, 200)","rgb(90, 60, 230)","rgb(20, 130, 180)","rgb(130, 50, 220)","rgb(40, 80, 230)","rgb(20, 150, 150)"]},sunset:{dark:["rgb(255, 110, 60)","rgb(255, 180, 40)","rgb(255, 60, 90)","rgb(255, 210, 80)","rgb(240, 70, 140)","rgb(255, 140, 50)","rgb(230, 50, 110)"],light:["rgb(235, 80, 30)","rgb(230, 150, 10)","rgb(230, 30, 70)","rgb(225, 175, 30)","rgb(215, 40, 110)","rgb(235, 110, 20)","rgb(205, 30, 90)"]},forest:{dark:["rgb(70, 220, 120)","rgb(40, 200, 180)","rgb(140, 230, 80)","rgb(30, 170, 140)","rgb(190, 235, 70)","rgb(50, 190, 110)","rgb(30, 150, 120)"],light:["rgb(30, 170, 80)","rgb(20, 150, 130)","rgb(90, 180, 30)","rgb(20, 130, 100)","rgb(130, 180, 20)","rgb(30, 150, 80)","rgb(20, 120, 90)"]},candy:{dark:["rgb(255, 90, 170)","rgb(255, 120, 220)","rgb(210, 80, 255)","rgb(255, 150, 190)","rgb(180, 110, 255)","rgb(255, 70, 140)","rgb(230, 100, 240)"],light:["rgb(235, 40, 140)","rgb(230, 70, 190)","rgb(180, 40, 230)","rgb(235, 100, 160)","rgb(150, 70, 230)","rgb(230, 30, 110)","rgb(200, 60, 210)"]},ice:{dark:["rgb(150, 230, 255)","rgb(90, 200, 255)","rgb(190, 240, 255)","rgb(120, 190, 255)","rgb(160, 220, 250)","rgb(80, 170, 255)","rgb(200, 235, 255)"],light:["rgb(30, 160, 220)","rgb(20, 130, 210)","rgb(60, 180, 230)","rgb(40, 120, 220)","rgb(50, 160, 220)","rgb(20, 110, 220)","rgb(70, 170, 230)"]},gold:{dark:["rgb(255, 200, 70)","rgb(255, 170, 40)","rgb(255, 220, 110)","rgb(240, 150, 30)","rgb(255, 235, 140)","rgb(230, 160, 40)","rgb(250, 210, 90)"],light:["rgb(200, 140, 10)","rgb(190, 120, 0)","rgb(210, 160, 30)","rgb(180, 110, 0)","rgb(205, 170, 40)","rgb(175, 115, 5)","rgb(195, 150, 20)"]}};function p(e,t=1){return Math.max(.5,Math.round(e*t*100)/100)}function g({id:e,colors:t,alpha:a,sw:r,sh:i,y:o,fade:n,count:s}){return(s?b.slice(0,s):b).map((s,l)=>{var d;let c,h=a>=1?t[l%t.length]:(d=t[l%t.length],(c=d.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/))?`rgba(${c[1]}, ${c[2]}, ${c[3]}, ${a.toFixed(2)})`:d),b=`calc(${Math.round(s.w*r)}px * var(--vb-w-${e}) * var(--vb-z-${e}, 1))`,u=`calc(${Math.round(s.h*i)}px * var(--vb-h-${e}) * var(--vb-l${l}-${e}) * var(--vb-z-${e}, 1))`,m=`calc(100% + (${o}px + var(--vb-y${l}-${e})) * var(--vb-z-${e}, 1))`;return`radial-gradient(ellipse ${b} ${u} at calc(50% + (var(--vb-cx-${e}) + var(--vb-x${l}-${e})) * var(--vb-w-${e}) * var(--vb-z-${e}, 1)) ${m}, ${h} 0%, transparent ${n}%)`}).join(",\n    ")}let v=null;function f(){let e,t=(e=window).AudioContext??e.webkitAudioContext??null;return t?(v||(v=new t),"suspended"===v.state&&v.resume().catch(()=>{}),v):null}let x=new WeakMap,$=new WeakMap,w=new Set,y=null,M=0,k=1e3/60-2,S=0,j=!1,C=!1,N=0,T=0,z=2*Math.PI,A=[[80,300],[300,2e3],[2e3,6e3]];function F(e){return e<0?0:e>1?1:e}function O(e,t){return e<=t?0:F((1-Math.exp(-((e-t)/Math.max(.001,1-t)*3)))/(1-Math.exp(-3)))}function P(e,t,a,r,i){let o=1-Math.exp(-a/Math.max(.001,t>e?r:i));return e+(t-e)*o}let W=!("u">typeof navigator&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(navigator.userAgent));function L(e,t,a){return Math.max(0,Math.min(e,t/2,a/2))}function E(e,t,a,r=0){if(a<=0)return 0;let i=Math.min(e,t-e)-r;if(i>=a)return 0;if(i<=0)return a;let o=a-i;return a-Math.sqrt(Math.max(0,a*a-o*o))}let D={level:0,bands:[0,0,0]};function R(e){y=requestAnimationFrame(R);let t=S?e-S:0;if(S=e,j){if(C=!C)return;e>=T&&(j=!1,N=0)}else t>22?N?e-N>500&&(j=!0,C=!1,T=e+4e3):N=e:N=0;e-M<k||(M=e,w.forEach(t=>{let{el:a,config:r,source:i,s:o}=t,n=r.paused;if(n&&t.paintedConfig===r)return;let s=n?0:o.lastTs?Math.min(.05,(e-o.lastTs)/1e3):1/60;o.lastTs=e,o.t+=s;let l=o.t;if(n);else if(t.analyser)!function(e,t){let a=e.analyser,r=e.time,i=e.freq;a.getFloatTimeDomainData(r);let o=0;for(let e=0;e<r.length;e++)o+=r[e]*r[e];t.level=5*Math.sqrt(o/r.length)*e.config.sensitivity,a.getByteFrequencyData(i);let n=a.context.sampleRate/a.fftSize;for(let a=0;a<3;a++){let[r,o]=A[a],s=Math.max(0,Math.floor(r/n)),l=Math.min(i.length-1,Math.ceil(o/n)),d=0;for(let e=s;e<=l;e++)d+=i[e];let c=l>=s?d/(l-s+1)/255:0;t.bands[a]=1.7*c*e.config.sensitivity}}(t,D);else{let e=i.getLevel?F(i.getLevel()):0;D.level=e,D.bands[0]=e,D.bands[1]=e*(.72+.28*Math.sin(9.1*l)),D.bands[2]=e*(.6+.4*Math.sin(13.7*l+2))}let d=O(D.level,r.threshold);o.level=P(o.level,d,s,r.attack,r.release);for(let e=0;e<3;e++){let t=O(D.bands[e],.6*r.threshold);o.bands[e]=P(o.bands[e],t,s,r.attack,1.15*r.release)}let c=u*r.lobeSpacing;r.processing&&o.scanA<.001&&0===o.scanT&&(o.scanT=Math.max(.05,r.processingDuration)/2);let h=Math.max(.05,r.processingEase);o.scanA=P(o.scanA,+!!r.processing,s,.9*h,.8*h),r.processing?o.scanT+=s:o.scanA<.001&&(o.scanT=0);let m=o.scanA*o.scanA*(3-2*o.scanA),p=a.clientWidth,g=a.clientHeight,v=c/2*r.processingTravel,f=o.scanT/Math.max(.05,r.processingDuration),x=Math.floor(f),$=f-x,w=Math.max(1,r.processingCurve),y=$<.5?.5*Math.pow(2*$,w):1-.5*Math.pow(2-2*$,w),M=r.reducedMotion?0:x%2==0?2*y-1:1-2*y,k=m*v*M,S=1-.6*m,j=1-.45*m,C=r.reducedMotion?.5:.5+.5*Math.sin(z*l/r.breatheDuration),N=o.level+(1-o.level)*r.idle*C,T=Math.max(0,Math.min(1,(m-.25)/.75)),R=Math.max(N,r.processingLevel*(T*T*(3-2*T))),H=.5+r.reach*R,q=(.85+r.spread*R)*(1+.3*m*(1-M*M));0===r.flow||r.reducedMotion||(o.phase=((o.phase+r.flow*R*s)%c+c)%c),a.style.setProperty(`--vb-level-${r.id}`,o.level.toFixed(3)),a.style.setProperty(`--vb-cx-${r.id}`,`${k.toFixed(1)}px`),a.style.setProperty(`--vb-mw-${r.id}`,j.toFixed(3));let I=r.bend*R;a.style.setProperty(`--vb-bh-${r.id}`,`${Math.max(0,I).toFixed(1)}px`);let B=r.bend>0?Math.min(1,I/r.bend):0;a.style.setProperty(`--vb-bendA-${r.id}`,B.toFixed(3));let V={cx:k,w:q,h:H,mw:j,lift:I,strength:B,level:o.level,corner:m},U=p/2+k*q,K=30*r.scale*q,G=L(r.radius,p,g),_=m*r.cornerFollow;a.style.setProperty(`--vb-cy-${r.id}`,`${(-E(U,p,G,1.4*K)*_).toFixed(1)}px`),o.warp=P(o.warp,+!r.processing,s,.35,.06);let J=o.warp,Z=null!=t.displace&&J<.03;if(Z!==t.warpOff&&(t.warpOff=Z,Z?a.setAttribute("data-voice-warp","off"):a.removeAttribute("data-voice-warp")),p&&g&&(t.ctx||t.displace)){let e=function(e,t,a,r){let i=a/2+t.cx*t.w,o=170*e.rangeWidth*t.w*t.mw,n=Math.min(.82*r*Math.min(1,e.scale),(64*e.rangeHeight*t.h+t.lift)*e.bandPosition),s=r-e.bandOffset,l=Math.min(1,4*t.corner),d=e.bandTail*(1-l*l*(3-2*l)),c=d>.001,h=c?e.bandTailOverflow:0,b=c?-h:i-o,u=c?a+h:i+o,m=[];for(let l=0;l<=56;l++){let c=b+(u-b)*l/56,p=Math.max(-1,Math.min(1,(c-i)/Math.max(1,o))),g=(c<i?i:a-i)+h,v=function(e,t,a,r){let i=Math.max(.05,a*(e<0?1-r:1+r)),o=Math.exp(-Math.pow(Math.abs(e)/i,t)),n=Math.exp(-Math.pow(1/i,t));return Math.max(0,(o-n)/(1-n))}(p,e.bandCurve,e.bandSpread,e.bandSkew)+function(e,t,a,r,i){if(a<=0||t<=0)return 0;let o=t*Math.max(0,Math.min(.98,r));return e<=o?0:a*Math.pow(Math.min(1,(e-o)/Math.max(1,t-o)),Math.max(.5,i))}(Math.abs(c-i),g,d,e.bandTailPosition,e.bandTailCurve),f=t.corner>0?E(c,a,L(e.radius,a,r))*t.corner:0;m.push([c,s-n*v-f])}return m}(r,V,p,g);(t.displace&&!Z||r.coreLight>0)&&function(e,t,a,r,i){for(let[o,n]of[["",1],["-z",.5]]){let s=e=>(e*n).toFixed(1)+"px",l=a.map(([e,t])=>`${s(e)} ${s(t)}`),d=`polygon(0 ${s(i)}, ${l.join(", ")}, ${s(r)} ${s(i)})`,c=`polygon(0 0, ${s(r)} 0, ${s(r)} ${s(i)}, ${l.slice().reverse().join(", ")}, 0 ${s(i)})`;e.style.setProperty(`--vb-clip-below${o}-${t}`,d),e.style.setProperty(`--vb-clip-above${o}-${t}`,c)}}(a,r.id,e,p,g),t.filter&&!Z&&W&&function(e,t,a){let r=a;for(let e=0;e<t.length;e++)t[e][1]<r&&(r=t[e][1]);let i=Math.max(0,Math.min(.9,.05*Math.floor((r-6)/a/.05)));if(i===e.filterTop)return;e.filterTop=i;let o=1+Math.max(.1,12/a),n=e.filter;n.setAttribute("x","-10%"),n.setAttribute("width","120%"),n.setAttribute("y",`${(100*i).toFixed(0)}%`),n.setAttribute("height",`${((o-i)*100).toFixed(1)}%`)}(t,e,g),t.ctx&&function(e,t,a){let{canvas:r,ctx:i,el:o,config:n}=e;if(!r||!i)return;let s=o.clientWidth,l=o.clientHeight;if(!s||!l)return;let d=Math.min(2,window.devicePixelRatio||1),c=Math.round(s*d),h=Math.round(l*d);(r.width!==c||r.height!==h)&&(r.width=c,r.height=h),i.setTransform(d,0,0,d,0,0),i.clearRect(0,0,s,l);let b=e.haloCanvas,u=e.haloCtx;b&&u&&((b.width!==c||b.height!==h)&&(b.width=c,b.height=h),u.setTransform(d,0,0,d,0,0),u.clearRect(0,0,s,l));let m=Math.min(1,.6*n.bandStrength*t.strength);if(m<.005||n.bandWidth<=0)return;let p="dark"===n.theme,g=n.bandWidth*(1+.35*t.level),v=n.bandAberration*(.35+.65*t.level),f=(4+12*v)*n.scale,x=4*v*n.scale,$=(e,t)=>{i.beginPath(),i.moveTo(a[0][0]+e,a[0][1]+t);for(let r=1;r<a.length;r++)i.lineTo(a[r][0]+e,a[r][1]+t)},w={r:n.bandColors.above,g:n.bandColors.mid,c:n.bandColors.core,b:n.bandColors.below},y=(p?.42:.4)*m,M=14*g,k=3.5*n.bandWidth/2,S=k*d,j="string"==typeof i.filter,C=j?"0px":`${k.toFixed(2)}px`;e.cssBlur!==C&&(o.style.setProperty(`--vb-band-blur-${n.id}`,C),o.style.setProperty(`--vb-band-halo-blur-${n.id}`,j?"0px":`${(3*k).toFixed(2)}px`),e.cssBlur=C);let N=[[1,.16],[.72,.2],[.46,.26],[.22,.34]],T=[{rgb:w.r,a:1,ox:x,oy:-f},{rgb:w.g,a:.55,ox:.35*x,oy:-(.35*f)},{rgb:w.b,a:1,ox:-x,oy:f},{rgb:w.c,a:.9,ox:0,oy:0}];i.lineCap="round",i.lineJoin="round",i.globalCompositeOperation="source-over";let z=a[0][0],A=a[a.length-1][0],F=(e,t)=>{let a=i.createLinearGradient(z,0,A,0),r=n.bandTail>0?.015:.18;return a.addColorStop(0,`rgba(${e}, 0)`),a.addColorStop(r,`rgba(${e}, ${t.toFixed(3)})`),a.addColorStop(1-r,`rgba(${e}, ${t.toFixed(3)})`),a.addColorStop(1,`rgba(${e}, 0)`),a},O=!j&&u?u:i;j&&(i.filter=`blur(${(3*S).toFixed(1)}px)`),O.lineCap="round",O.lineJoin="round",O.strokeStyle=F(w.c,.3*y),O.lineWidth=2.2*M,O.beginPath(),O.moveTo(a[0][0],a[0][1]);for(let e=1;e<a.length;e++)O.lineTo(a[e][0],a[e][1]);for(let e of(O.stroke(),j&&(i.filter=`blur(${S.toFixed(1)}px)`),T))for(let[t,a]of N)i.strokeStyle=F(e.rgb,y*e.a*a),i.lineWidth=Math.max(.6,M*t),$(e.ox,e.oy),i.stroke();j&&(i.filter="none"),i.globalCompositeOperation="source-over"}(t,V,e)}if(t.displace&&!Z){let e=r.reducedMotion?0:120*r.distortion*r.scale*(.15+.85*R)*J;t.displace.scale.baseVal=e,t.noiseShift&&(t.noiseShift.dx.baseVal=8*r.scale*Math.sin(.9*l),t.noiseShift.dy.baseVal=4*r.scale*Math.sin(.6*l+1.3))}a.style.setProperty(`--vb-glow-${r.id}`,(.15+.85*R).toFixed(3)),a.style.setProperty(`--vb-h-${r.id}`,H.toFixed(3)),a.style.setProperty(`--vb-w-${r.id}`,q.toFixed(3));for(let e=0;e<b.length;e++){let t=b[e],i=function(e,t){let a=t/2;return((e+a)%t+t)%t-a}(t.x*r.lobeSpacing+o.phase,c),n=r.bands?.6+.7*o.bands[t.band]:1;a.style.setProperty(`--vb-x${e}-${r.id}`,`${(i*S).toFixed(1)}px`),a.style.setProperty(`--vb-l${e}-${r.id}`,(n*function(e,t){let a=e/(t/2+4);return Math.max(0,1-a*a)}(i,c)).toFixed(3));let s=p/2+(k+i*S)*q;a.style.setProperty(`--vb-y${e}-${r.id}`,`${(-E(s,p,G,K)*_).toFixed(1)}px`)}let Q=r.staticColors||r.reducedMotion||0===r.hueRange?0:-r.hueRange+2*r.hueRange*((1-Math.cos(z*(l/r.hueDuration)))/2);a.style.setProperty(`--vb-hue-${r.id}`,`${Q.toFixed(2)}deg`),t.onLevel?.(o.level),t.paintedConfig=r}))}let H={scale:1,glowSize:1,processingDuration:1.1,processingLevel:.55,processingTravel:1.55,processingCurve:2.1,cornerFollow:.45,strokeOpacity:1,innerOpacity:1,bloomOpacity:1,idle:.18,reach:1.2,spread:1.05,flow:48,bend:60,bandStrength:1.55,bandWidth:2.15,bandPosition:.35,bandCurve:1.75,bandSpread:.87,bandSkew:.12,bandOffset:-27,bandTail:.59,bandTailPosition:.67,bandTailCurve:2.4,bandTailOverflow:15,bandAberration:.89,distortion:.62,distortionDetail:2.3,glowWidth:.65,glowHeight:1.25,lobeSpacing:.85,rangeWidth:.75,rangeHeight:1,softness:1.07,coreSize:1,coreLight:0,coreLightWidth:1,coreLightHeight:1,strokeScale:1,innerScale:1,innerHeight:1,bloomScale:1,bloomHeight:1},q={default:{},pill:{scale:.45,glowSize:.95,strokeOpacity:1.2,innerOpacity:.85,reach:1.35,spread:1.1,flow:0,bend:23,bandStrength:1.55,bandWidth:1.85,bandCurve:1.95,bandSpread:.38,bandOffset:-16,bandTail:0,processingTravel:2,cornerFollow:0,distortion:.45,distortionDetail:3,glowWidth:.65,glowHeight:.95,lobeSpacing:.45,rangeWidth:.8,rangeHeight:.7,softness:.88,coreSize:.25,strokeScale:1.25,innerScale:.95,bloomScale:1.05,bloomHeight:2.25},mobile:{scale:1.25,spread:.45,reach:3,flow:60,bend:70,bandWidth:2.4,bandCurve:1.55,bandSpread:.9,bandOffset:-50,bandTail:.62,bandTailPosition:.42,bandTailCurve:2.7,bandTailOverflow:22,processingDuration:1.05,processingLevel:.35,processingTravel:1,cornerFollow:.4,bandStrength:1.8,distortionDetail:2,glowWidth:1.15,glowHeight:2.1,lobeSpacing:1.35,rangeWidth:1.25,rangeHeight:1.2,softness:1.1}},I={default:{brightness:1.15},pill:{brightness:1.35,saturation:1.5},mobile:{strength:1,brightness:1.2,saturation:1.5}},B={default:{},pill:{},mobile:{strength:1}},V={default:{bandStrength:1.7},pill:{bandStrength:2},mobile:{bandStrength:1.7}},U={dark:{core:"255, 255, 255",above:"255, 70, 80",mid:"90, 255, 150",below:"80, 140, 255"},light:{core:"197, 139, 255",above:"255, 122, 182",mid:"126, 196, 255",below:"45, 255, 171"}},K="u">typeof navigator&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(navigator.userAgent),G=(()=>{if("u"<typeof document)return!0;let e=document.createElement("canvas").getContext("2d");return!!e&&"string"==typeof e.filter})(),_=(0,a.forwardRef)(function({children:e,type:r="default",scale:i,stream:o=null,level:n=0,sensitivity:s=3.1,threshold:l=.015,attack:u=.325,release:v=.86,idle:k,breatheDuration:j=5.2,reach:C,spread:T,bands:z=!0,flow:A,processing:F=!1,processingDuration:O,processingLevel:P,processingTravel:W,processingCurve:L,cornerFollow:E,processingEase:D=.6,colorVariant:_="colorful",colors:J,bandColors:Z,theme:Q="dark",staticColors:X=!1,hueRange:Y,hueDuration:ee,active:et=!0,paused:ea=!1,borderRadius:er,brightness:ei,saturation:eo,glowSize:en,strokeOpacity:es,innerOpacity:el,bloomOpacity:ed,bend:ec,bandStrength:eh,bandWidth:eb,bandPosition:eu,bandCurve:em,bandSpread:ep,bandSkew:eg,bandOffset:ev,bandTail:ef,bandTailPosition:ex,bandTailCurve:e$,bandTailOverflow:ew,bandAberration:ey,distortion:eM,distortionDetail:ek,glowWidth:eS,glowHeight:ej,lobeSpacing:eC,rangeWidth:eN,rangeHeight:eT,softness:ez,coreSize:eA,coreLight:eF,coreLightWidth:eO,coreLightHeight:eP,strokeScale:eW,innerScale:eL,innerHeight:eE,bloomScale:eD,bloomHeight:eR,strength:eH,className:eq,style:eI,css:eB,onLevel:eV,onActivate:eU,onDeactivate:eK,onAnimationEnd:eG,...e_},eJ){let eZ=(0,a.useId)().replace(/:/g,"-"),eQ=function(){let[e,t]=(0,a.useState)(()=>window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return(0,a.useEffect)(()=>{let e=window.matchMedia("(prefers-color-scheme: dark)"),a=e=>t(e.matches?"dark":"light");return e.addEventListener("change",a),()=>e.removeEventListener("change",a)},[]),e}(),eX="auto"===Q?eQ:Q,eY=J?J.join("|"):"",e0=Z?[Z.core,Z.above,Z.mid,Z.below].join("|"):"",e1=function(e="default",t="dark"){let a=q[e],r={};return"light"===t&&(void 0===a.reach&&(r.reach=1.8),void 0===a.spread&&(r.spread=.8),void 0===a.coreLight&&(r.coreLight=1.8)),{...H,...r,...a,..."light"===t?V[e]:void 0}}(r,eX),e2=Math.max(.05,i??e1.scale),e5=en??e1.glowSize,e3=es??e1.strokeOpacity,e4=el??e1.innerOpacity,e6=ed??e1.bloomOpacity,e8=O??e1.processingDuration,e7=P??e1.processingLevel,e9=W??e1.processingTravel,te=L??e1.processingCurve,tt=E??e1.cornerFollow,ta=k??e1.idle,tr=C??e1.reach,ti=T??e1.spread,to=(A??e1.flow)*e2,tn=(ec??e1.bend)*e2,ts=eh??e1.bandStrength,tl=(eb??e1.bandWidth)*e2,td=eu??e1.bandPosition,tc=em??e1.bandCurve,th=ep??e1.bandSpread,tb=eg??e1.bandSkew,tu=(ev??e1.bandOffset)*e2,tm=ef??e1.bandTail,tp=ex??e1.bandTailPosition,tg=e$??e1.bandTailCurve,tv=(ew??e1.bandTailOverflow)*e2,tf=ey??e1.bandAberration,tx=eM??e1.distortion,t$=(ek??e1.distortionDetail)/e2,tw=(eS??e1.glowWidth)*e2,ty=(ej??e1.glowHeight)*e2,tM=(eC??e1.lobeSpacing)*e2,tk=(eN??e1.rangeWidth)*e2,tS=(eT??e1.rangeHeight)*e2,tj=ez??e1.softness,tC=(eA??e1.coreSize)*e2,tN=Math.max(0,Math.min(3,eF??e1.coreLight)),tT=eO??e1.coreLightWidth,tz=eP??e1.coreLightHeight,tA=eW??e1.strokeScale,tF=eL??e1.innerScale,tO=eE??e1.innerHeight,tP=eD??e1.bloomScale,tW=eR??e1.bloomHeight,tL=function(){let[e,t]=(0,a.useState)(()=>!!window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return(0,a.useEffect)(()=>{if(!window.matchMedia)return;let e=window.matchMedia("(prefers-reduced-motion: reduce)"),a=e=>t(e.matches);return e.addEventListener("change",a),()=>e.removeEventListener("change",a)},[]),e}(),tE=(0,a.useRef)(null),[tD,tR]=(0,a.useState)(et),[tH,tq]=(0,a.useState)(!1),[tI,tB]=(0,a.useState)(!0),[tV,tU]=(0,a.useState)(null),[tK,tG]=(0,a.useState)(0);(0,a.useEffect)(()=>{if(!K)return;let e=tE.current;if(!e)return;let t=()=>tG(e.clientWidth*e.clientHeight);if(t(),"u"<typeof ResizeObserver)return;let a=new ResizeObserver(t);return a.observe(e),()=>a.disconnect()},[]);let t_=K&&tK>6e4?0:tx;(0,a.useEffect)(()=>{if(null!=er)return;let e=tE.current;if(!e)return;let t=()=>{let t=e.firstElementChild;if(!t)return;let a=parseFloat(getComputedStyle(t).borderTopLeftRadius);!isNaN(a)&&a>0&&tU(a)};t();let a=new MutationObserver(t);return a.observe(e,{childList:!0,subtree:!1}),()=>a.disconnect()},[er,e]),(0,a.useEffect)(()=>{!et||tD||tH?et||!tD||tH||tq(!0):tR(!0)},[et,tD,tH]),(0,a.useEffect)(()=>{let e=tE.current;if(!e||"u"<typeof IntersectionObserver)return;let t=new IntersectionObserver(e=>{for(let t of e)tB(t.isIntersecting)},{rootMargin:"256px"});return t.observe(e),()=>t.disconnect()},[]);let tJ=(0,a.useCallback)(e=>{let t=e.animationName;t.includes("fade-out")?(tR(!1),tq(!1),eK?.()):t.includes("fade-in")&&eU?.(),eG?.(e)},[eU,eK,eG]),tZ=h[eX],tQ=er??tV??16,tX=function(e="default",t="dark"){return("light"===t?B[e]:void 0)??I[e]}(r,eX),tY=eH??tX.strength??tZ.strength??1,t0=Y??tZ.hueRange??24,t1=ee??tZ.hueDuration??12,t2=ei??tX.brightness??tZ.brightness,t5=eo??tX.saturation??tZ.saturation,t3=(0,a.useMemo)(()=>(function(e){let t,a,r,i,o,n,s,l,{id:c,borderRadius:h,borderWidth:u,strokeOpacity:v,innerOpacity:f,bloomOpacity:x,innerShadow:$,colorVariant:w,colors:y,brightness:M,saturation:k,theme:S,hueBase:j=0,glowSize:C=1,glowWidth:N=1,glowHeight:T=1,strokeScale:z=1,innerScale:A=1,innerHeight:F=1,bloomScale:O=1,bloomHeight:P=1,coreSize:W=1,coreLight:L=0,coreLightWidth:E=1,coreLightHeight:D=1,rangeWidth:R=1,rangeHeight:H=1,softness:q=1,distortion:I=!1,scale:B=1}=e,V=Math.round(28*B*10)/10,U=Math.round(9*B*10)/10,K=Math.max(0,h-u),G=Math.round(Math.max(40,Math.min(95,70*q))),_=e=>Math.round(10*e)/10,J=`var(--vb-z-${c}, 1)`,Z=e=>`calc(${_(e)}px * ${J})`,Q="dark"===S,X=m[w][Q?"dark":"light"].map((e,t)=>{let a,r=y?.[t];return r&&((a=d(r))?`rgb(${a[0]}, ${a[1]}, ${a[2]})`:null)||e}),Y="mono"===w?.6:1,ee=(v*Y).toFixed(2),et=(f*Y).toFixed(2),ea=(x*Y).toFixed(2),er=M.toFixed(2),ei=k.toFixed(2),eo=`hue-rotate(calc(var(--voice-hue-base, ${j}deg) + var(--vb-hue-${c})))`,en=I?` url(#vb-distort-${c})`:"",es=`filter: ${eo} brightness(${er}) saturate(${ei});`,el=`filter: ${eo} brightness(${er}) saturate(${ei})${en};`,ed=`filter: blur(${Z(p(10,C))}) ${eo} brightness(${er}) saturate(${ei});`,ec=`filter: blur(${Z(p(10,C))}) ${eo} brightness(${er}) saturate(${ei})${en};`,eh=`calc(50% + var(--vb-cx-${c}) * var(--vb-w-${c}) * ${J})`,eb=`calc(100% + (2px + var(--vb-cy-${c})) * ${J})`,eu=Q?`radial-gradient(ellipse calc(${_(30*W)}px * var(--vb-w-${c}) * ${J}) calc(${_(30*W)}px * var(--vb-h-${c}) * ${J}) at ${eh} ${eb}, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.14) 30%, transparent 65%)`:`radial-gradient(ellipse calc(${_(40*W)}px * var(--vb-w-${c}) * ${J}) calc(${_(30*W)}px * var(--vb-h-${c}) * ${J}) at ${eh} ${eb}, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.22) 35%, transparent 70%)`,em=g({id:c,colors:X,alpha:1,sw:N*z,sh:T*z,y:2,fade:G}),ep=g({id:c,colors:X,alpha:.46,sw:.9*A*N,sh:.9*A*F*T,y:0,fade:G}),eg=g({id:c,colors:X,alpha:Q?.9:.7,sw:1.15*O*N,sh:1.5*O*P*T,y:0,fade:Math.min(95,G+2)}),ev=(e,t,a,r=0)=>`radial-gradient(ellipse calc(${_(e*R)}px * var(--vb-w-${c}) * var(--vb-mw-${c}) * ${J}) calc((${_(t*H)}px * var(--vb-h-${c}) + var(--vb-bh-${c})) * ${J}) at ${eh} calc(100% + var(--vb-cy-${c}) * ${J}), white 0%, rgba(255, 255, 255, 0.5) ${a}%${r>0?`, rgba(255, 255, 255, ${r}) 85%`:""}, transparent 100%)`,ef=(e,t)=>`opacity: calc(var(--vb-opacity-${c}, 1) * var(--vb-glow-${c}) * ${t} * var(--voice-${e}-opacity, 1) * var(--voice-strength, 1));`,ex=(e,t,a,r)=>`${e} {
  ${t}
  position: absolute;
  inset: 0;
  border-radius: ${Z(h)};
  background: ${ep};
  box-shadow: inset 0 0 ${Z(U)} 1px ${$};
  -webkit-mask-image:
    ${ev(170,64,45,.3)},
    linear-gradient(white, transparent ${Z(V)}, transparent calc(100% - ${V}px * ${J}), white),
    linear-gradient(to right, white, transparent ${Z(V)}, transparent calc(100% - ${V}px * ${J}), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    ${ev(170,64,45,.3)},
    linear-gradient(white, transparent ${Z(V)}, transparent calc(100% - ${V}px * ${J}), white),
    linear-gradient(to right, white, transparent ${Z(V)}, transparent calc(100% - ${V}px * ${J}), white);
  mask-composite: intersect, add;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 1;
  ${a}
  ${ef("inner",et)}
  ${r}
}`;return`
@property --vb-opacity-${c} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-voice-beam="${c}"] {
  position: relative;
  border-radius: ${h}px;
  overflow: hidden;
  --vb-h-${c}: 0.8;
  --vb-w-${c}: 1;
${b.map((e,t)=>`  --vb-x${t}-${c}: ${e.x}px;
  --vb-l${t}-${c}: 1;
  --vb-y${t}-${c}: 0px;`).join("\n")}
  --vb-glow-${c}: 0.4;
  --vb-z-${c}: 1;
  --vb-cx-${c}: 0px;
  --vb-cy-${c}: 0px;
  --vb-bh-${c}: 0px;
  --vb-bendA-${c}: 0;
  --vb-mw-${c}: 1;
  --vb-hue-${c}: 0deg;
  --vb-level-${c}: 0;
}

[data-voice-beam="${c}"][data-active] {
  animation: vb-fade-in-${c} 0.6s ease forwards;
}

[data-voice-beam="${c}"][data-fading] {
  animation: vb-fade-out-${c} 0.5s ease forwards;
}

/* Stroke — the colours painted into the 1px edge ring, masked to the centred ellipse. */
[data-voice-beam="${c}"][data-active]::after,
[data-voice-beam="${c}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${Z(K)};
  padding: ${Z(u)};
  clip-path: inset(0 round ${Z(h)});
  background:
    ${eu},
    ${em};
  -webkit-mask:
    ${ev(170,64,45)},
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    ${ev(170,64,45)},
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 2;
  ${ef("stroke",ee)}
  ${es}
}

/* Inner glow — soft light inside the element, faded off at the corners.
   With distortion on, this copy is clipped to ABOVE the band line (the
   polygon the driver writes each frame) and a mirror layer below carries
   the displacement filter, so only the glow under the line warps. */
${ex(`[data-voice-beam="${c}"][data-active]::before,
[data-voice-beam="${c}"][data-fading]::before`,'content: "";',I?`clip-path: var(--vb-clip-above-${c}, inset(0 round ${h}px));`:`clip-path: inset(0 round ${h}px);`,es)}
${I?ex(`[data-voice-beam="${c}"][data-active] [data-voice-beam-warp="inner"],
[data-voice-beam="${c}"][data-fading] [data-voice-beam-warp="inner"]`,"display: block;",`clip-path: var(--vb-clip-below-${c}, inset(0 round ${h}px));`,el):""}

/* Bloom — the blurred halo, tallest of the three, above the content. */
[data-voice-beam="${c}"] [data-voice-beam-bloom],
[data-voice-beam="${c}"] [data-voice-beam-warp] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${Z(K)};
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  opacity: 0;
}

[data-voice-beam="${c}"] [data-voice-beam-bloom],
[data-voice-beam="${c}"] [data-voice-beam-warp="bloom"] {
  -webkit-mask: ${ev(200,130,35)};
  mask: ${ev(200,130,35)};
  background: ${eg};
  z-index: 3;
}

[data-voice-beam="${c}"][data-active] [data-voice-beam-bloom],
[data-voice-beam="${c}"][data-fading] [data-voice-beam-bloom] {
  display: block;
  clip-path: ${I?`var(--vb-clip-above-${c}, inset(0 round ${h}px))`:`inset(0 round ${h}px)`};
  ${ef("bloom",ea)}
  ${ed}
}
${I?`
[data-voice-beam="${c}"][data-active] [data-voice-beam-warp="bloom"],
[data-voice-beam="${c}"][data-fading] [data-voice-beam-warp="bloom"] {
  display: block;
  clip-path: var(--vb-clip-below-${c}, inset(0 round ${h}px));
  ${ef("bloom",ea)}
  ${ec}
}

/* Processing drops the distortion: the driver marks the wrapper once the
   warp has faded out, the warp layers leave the paint and the base layers
   give up their split at the band line. */
[data-voice-beam="${c}"][data-voice-warp="off"]::before,
[data-voice-beam="${c}"][data-voice-warp="off"] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${h}px);
}

[data-voice-beam="${c}"][data-voice-warp="off"] [data-voice-beam-warp] {
  display: none;
}`:""}

/* Epicentre — a soft white wash at the source, under the band line (the
   driver's clip; unclipped when no line is drawn), sitting above every
   glow layer and the band's halo so the centre reads lighter than the
   band (same z as the band canvases, painted after them). Sized by the voice like the
   other layers; off unless \`coreLight\` is set (the light theme sets it).
   Up to 1 it is the wash's opacity; past 1 the solid white core widens
   too, for a centre that stays lighter than a strong band. It follows the
   glow's presence but not \`strength\`, which would only dim it. */
${L>0?(a=Math.min(1,t=Math.max(0,Math.min(2,L-1))),r=Math.max(0,t-1),i=1+.3*t,o=_(45*a+27*r),n=_(40+25*a+15*r),s=Math.min(1,.55+.35*a+.1*r).toFixed(2),l=_(72+14*a+8*r),`[data-voice-beam="${c}"] [data-voice-beam-core] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${Z(K)};
  overflow: hidden;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  /* The blur sits on this wrapper and the band-line clip on the child,
     so the cut edge is blurred too rather than left hard. */
  filter: blur(${Z(p(8,C))});
  z-index: 4;
}

[data-voice-beam="${c}"] [data-voice-beam-core] > div {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse calc(${_(120*E*i*B)}px * var(--vb-w-${c}) * ${J}) calc((${_(70*D*i*B)}px * var(--vb-h-${c}) + var(--vb-bh-${c})) * ${J}) at ${eh} calc(100% + var(--vb-cy-${c}) * ${J}), white 0%, white ${o}%, rgba(255, 255, 255, ${s}) ${n}%, transparent ${l}%);
  clip-path: var(--vb-clip-below-${c}, none);
}

[data-voice-beam="${c}"][data-active] [data-voice-beam-core],
[data-voice-beam="${c}"][data-fading] [data-voice-beam-core] {
  display: block;
  opacity: calc(var(--vb-opacity-${c}, 1) * min(1, var(--vb-glow-${c}) * ${Math.min(1,L).toFixed(2)} * ${(1.6+1.4*t).toFixed(2)}) * var(--voice-core-light-opacity, 1));
}
`):""}
/* Band — the canvas the driver draws the bend's contour on: an organic
   bell with chromatic fringes. Fades with the root, follows the strength
   and turns with the hue drift like the other layers. */
[data-voice-beam="${c}"] [data-voice-beam-band],
[data-voice-beam="${c}"] [data-voice-beam-band-halo] {
  display: none;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* Its own compositing layer: WebKit otherwise re-rasterizes the
     filtered layer into the parent every frame on the CPU (a phone-sized
     host runs at a sixth of the frame rate without this). */
  will-change: transform;
  z-index: 4;
}

[data-voice-beam="${c}"][data-active] [data-voice-beam-band],
[data-voice-beam="${c}"][data-fading] [data-voice-beam-band],
[data-voice-beam="${c}"][data-active] [data-voice-beam-band-halo],
[data-voice-beam="${c}"][data-fading] [data-voice-beam-band-halo] {
  display: block;
  opacity: calc(var(--vb-opacity-${c}, 1) * var(--voice-band-opacity, 1) * var(--voice-strength, 1));
  /* The blur vars are 0 where the canvas blurs its own strokes; where the
     2D context has no filter (WebKit) the driver sets them and the layers
     are blurred here instead — the ridge on the band canvas, its wider
     halo on the canvas beneath. */
  filter: blur(var(--vb-band-blur-${c}, 0px)) ${eo} brightness(${er}) saturate(${ei});
}

[data-voice-beam="${c}"][data-active] [data-voice-beam-band-halo],
[data-voice-beam="${c}"][data-fading] [data-voice-beam-band-halo] {
  filter: blur(var(--vb-band-halo-blur-${c}, 0px)) ${eo} brightness(${er}) saturate(${ei});
}

/* Resolution. The soft layers — inner light and its warp mirror, bloom and
   its mirror, the epicentre — are rastered at half size and scaled back
   up by the compositor: the box is halved, every length inside rides the
   layer's factor \`--vb-z\` at 0.5 (the driver also writes the band-line
   clips at half scale), and the will-change transform is rastered
   pre-scale where the engine does that (Chromium, Safari 18). For blurred
   gradients that is the same picture at a quarter of the raster and
   filter work, which is what a phone at 3x runs out of. The 1px stroke
   stays full-res on every screen: at half size it is half a CSS pixel,
   which a 3x phone rasters into a faint smear instead of the hairline,
   and the layer is cheap (no blur). The component sets
   \`data-voice-halfres\`. */
[data-voice-beam="${c}"][data-voice-halfres]::before,
[data-voice-beam="${c}"][data-voice-halfres] [data-voice-beam-warp],
[data-voice-beam="${c}"][data-voice-halfres] [data-voice-beam-bloom],
[data-voice-beam="${c}"][data-voice-halfres] [data-voice-beam-core] {
  --vb-z-${c}: 0.5;
  inset: auto;
  left: 0;
  top: 0;
  width: 50%;
  height: 50%;
  transform: translateZ(0) scale(2);
  transform-origin: 0 0;
}
${I?`[data-voice-beam="${c}"][data-voice-halfres][data-active]::before,
[data-voice-beam="${c}"][data-voice-halfres][data-fading]::before,
[data-voice-beam="${c}"][data-voice-halfres][data-active] [data-voice-beam-bloom],
[data-voice-beam="${c}"][data-voice-halfres][data-fading] [data-voice-beam-bloom] {
  clip-path: var(--vb-clip-above-z-${c}, inset(0 round ${Z(h)}));
}
[data-voice-beam="${c}"][data-voice-halfres][data-active] [data-voice-beam-warp],
[data-voice-beam="${c}"][data-voice-halfres][data-fading] [data-voice-beam-warp] {
  clip-path: var(--vb-clip-below-z-${c}, inset(0 round ${Z(h)}));
}
/* Processing (warp off): the mirrors are gone, so the base layers paint
   the whole box again — this must outweigh the split above. */
[data-voice-beam="${c}"][data-voice-halfres][data-voice-warp="off"]::before,
[data-voice-beam="${c}"][data-voice-halfres][data-voice-warp="off"] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${Z(h)});
}`:`[data-voice-beam="${c}"][data-voice-halfres][data-active]::before,
[data-voice-beam="${c}"][data-voice-halfres][data-fading]::before,
[data-voice-beam="${c}"][data-voice-halfres][data-active] [data-voice-beam-bloom],
[data-voice-beam="${c}"][data-voice-halfres][data-fading] [data-voice-beam-bloom] {
  clip-path: inset(0 round ${Z(h)});
}`}
[data-voice-beam="${c}"][data-voice-halfres] [data-voice-beam-core] > div {
  clip-path: var(--vb-clip-below-z-${c}, none);
}
@keyframes vb-fade-in-${c} {
  to { --vb-opacity-${c}: 1; }
}

@keyframes vb-fade-out-${c} {
  from { --vb-opacity-${c}: 1; }
  to { --vb-opacity-${c}: 0; }
}

[data-voice-beam="${c}"][data-paused],
[data-voice-beam="${c}"][data-paused]::after,
[data-voice-beam="${c}"][data-paused]::before,
[data-voice-beam="${c}"][data-paused] [data-voice-beam-bloom] {
  animation-play-state: paused !important;
}
`})({id:eZ,borderRadius:tQ,borderWidth:1,strokeOpacity:tZ.strokeOpacity*e3,innerOpacity:tZ.innerOpacity*e4,bloomOpacity:tZ.bloomOpacity*e6,innerShadow:tZ.innerShadow,colorVariant:_,colors:J,brightness:t2,saturation:t5,theme:eX,hueBase:tZ.hueBase??0,glowSize:e5*e2,glowWidth:tw,glowHeight:ty,strokeScale:tA,innerScale:tF,innerHeight:tO,bloomScale:tP,bloomHeight:tW,coreSize:tC,coreLight:tN,coreLightWidth:tT,coreLightHeight:tz,rangeWidth:tk,rangeHeight:tS,softness:tj,distortion:t_>0,scale:e2}),[eZ,tQ,tZ,_,eY,t2,t5,eX,e1,e5,e3,e4,e6,e2,tw,ty,tA,tF,tO,tP,tW,tC,tN,tT,tz,tk,tS,tj,t_>0]),t4=(0,a.useMemo)(()=>({id:eZ,sensitivity:Math.max(0,s),threshold:Math.max(0,Math.min(.95,l)),attack:Math.max(0,u),release:Math.max(0,v),idle:Math.max(0,Math.min(1,ta)),breatheDuration:Math.max(.2,j),reach:Math.max(0,tr),spread:Math.max(0,ti),bands:z,flow:to,lobeSpacing:Math.max(.1,tM),bend:Math.max(0,tn),bandStrength:Math.max(0,ts),bandWidth:Math.max(0,tl),bandPosition:Math.max(0,td),bandCurve:Math.max(.3,tc),bandSpread:Math.max(.05,th),bandSkew:Math.max(-.9,Math.min(.9,tb)),bandOffset:tu,bandTail:Math.max(0,Math.min(1.5,tm)),bandTailPosition:Math.max(0,Math.min(.98,tp)),bandTailCurve:Math.max(.5,tg),bandTailOverflow:Math.max(0,tv),bandAberration:Math.max(0,Math.min(1,tf)),rangeWidth:tk,rangeHeight:tS,theme:eX,bandColors:{core:Z?.core&&c(Z.core)||U[eX].core,above:Z?.above&&c(Z.above)||U[eX].above,mid:Z?.mid&&c(Z.mid)||U[eX].mid,below:Z?.below&&c(Z.below)||U[eX].below},distortion:Math.max(0,Math.min(1,t_)),coreLight:tN,scale:e2,radius:tQ,processing:F,processingDuration:Math.max(.05,e8),processingLevel:Math.max(0,Math.min(1,e7)),processingEase:Math.max(.05,D),processingTravel:Math.max(0,e9),processingCurve:Math.max(1,te),cornerFollow:Math.max(0,Math.min(1,tt)),hueRange:Math.max(0,t0),hueDuration:Math.max(.5,t1),staticColors:"mono"===_||X,reducedMotion:tL,paused:ea}),[eZ,s,l,u,v,ta,j,tr,ti,z,to,tM,tn,ts,tl,td,tc,th,tb,tu,tm,tp,tg,tv,tf,tk,tS,eX,e0,t_,tN,e2,tQ,F,e8,e7,D,e9,te,tt,t0,t1,X,_,tL,ea]),t6=(0,a.useRef)(n),t8=(0,a.useRef)(eV);(0,a.useEffect)(()=>{t6.current=n,t8.current=eV},[n,eV]),(0,a.useEffect)(()=>{if(!(tD||tH)||!tI)return;let e=tE.current;if(e)return function(e,t,a,r){let i,o={el:e,config:t,source:a,onLevel:r,analyser:null,releaseAnalyser:null,time:null,freq:null,canvas:null,ctx:null,haloCanvas:null,haloCtx:null,displace:null,noiseShift:null,filter:null,filterTop:-1,s:((i=$.get(e))||(i={level:0,bands:[0,0,0],phase:0,scanA:0,scanT:0,t:0,lastTs:0,warp:1},$.set(e,i)),i),paintedConfig:null,cssBlur:null,warpOff:e.hasAttribute("data-voice-warp")};t.distortion>0&&(o.displace=e.querySelector(":scope > svg feDisplacementMap"),o.noiseShift=e.querySelector(":scope > svg feOffset"),o.filter=e.querySelector(":scope > svg filter"));let n=e.querySelector(":scope > [data-voice-beam-band]");if(n){o.canvas=n,o.ctx=n.getContext("2d");let t=e.querySelector(":scope > [data-voice-beam-band-halo]");t&&(o.haloCanvas=t,o.haloCtx=t.getContext("2d"))}if(o.s.lastTs=0,a.stream){let e=function(e){let t=f();if(!t||0===e.getAudioTracks().length)return null;let a=x.get(e);a||(a={node:t.createMediaStreamSource(e),refs:0},x.set(e,a)),a.refs+=1;let r=t.createAnalyser();r.fftSize=1024,r.smoothingTimeConstant=.5,a.node.connect(r);let i=!1;return{analyser:r,release:()=>{if(!i){i=!0;try{a.node.disconnect(r)}catch{}if(a.refs-=1,a.refs<=0){try{a.node.disconnect()}catch{}x.delete(e)}}}}}(a.stream);e&&(o.analyser=e.analyser,o.releaseAnalyser=e.release,o.time=new Float32Array(e.analyser.fftSize),o.freq=new Uint8Array(e.analyser.frequencyBinCount))}return w.add(o),null==y&&(M=0,S=0,N=0,y=requestAnimationFrame(R)),()=>{w.delete(o),o.releaseAnalyser?.(),0===w.size&&null!=y&&(cancelAnimationFrame(y),y=null)}}(e,t4,{stream:o,getLevel:()=>{let e=t6.current;return"function"==typeof e?e():e}},e=>t8.current?.(e))},[t4,o,tD,tH,tI]);let t7=(0,a.useCallback)(e=>{tE.current=e,"function"==typeof eJ?eJ(e):eJ&&(eJ.current=e)},[eJ]),t9={...eI??{},"--voice-strength":Math.max(0,Math.min(1,tY))};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{children:eB?`${t3}
${eB.split("{id}").join(eZ)}`:t3}),(0,t.jsxs)("div",{...e_,ref:t7,"data-voice-beam":eZ,"data-voice-type":r,"data-voice-halfres":"","data-active":tD&&!tH?"":void 0,"data-fading":tH?"":void 0,"data-paused":tD&&!tH&&(!tI||ea)?"":void 0,"data-listening":o?"":void 0,"data-processing":F?"":void 0,className:eq,style:t9,onAnimationEnd:tJ,children:[e,(0,t.jsx)("div",{"data-voice-beam-bloom":!0}),t_>0&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("div",{"data-voice-beam-warp":"inner"}),(0,t.jsx)("div",{"data-voice-beam-warp":"bloom"})]}),!G&&(0,t.jsx)("canvas",{"data-voice-beam-band-halo":!0,"aria-hidden":"true"}),(0,t.jsx)("canvas",{"data-voice-beam-band":!0,"aria-hidden":"true"}),tN>0&&(0,t.jsx)("div",{"data-voice-beam-core":!0,children:(0,t.jsx)("div",{})}),t_>0&&(0,t.jsx)("svg",{"aria-hidden":"true",width:"0",height:"0",style:{position:"absolute",pointerEvents:"none"},children:(0,t.jsxs)("filter",{id:`vb-distort-${eZ}`,x:"-20%",y:"-20%",width:"140%",height:"140%",colorInterpolationFilters:"sRGB",children:[(0,t.jsx)("feTurbulence",{type:"fractalNoise",baseFrequency:`${(.012*t$).toFixed(4)} ${(.05*t$).toFixed(4)}`,numOctaves:2,seed:7,result:"noise"}),(0,t.jsx)("feOffset",{in:"noise",dx:"0",dy:"0",result:"moved"}),(0,t.jsx)("feColorMatrix",{in:"moved",type:"matrix",values:"1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0  0 0 0 0 1",result:"map"}),(0,t.jsx)("feDisplacementMap",{in:"SourceGraphic",in2:"map",scale:0,xChannelSelector:"R",yChannelSelector:"G"})]})})]})]})}),J={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1};function Z(){return"u">typeof navigator&&void 0!==navigator.mediaDevices&&"function"==typeof navigator.mediaDevices.getUserMedia}var Q=e.i(975157),X=e.i(846696);function Y({code:e,language:o="tsx"}){let[n,s]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),s(!0),setTimeout(()=>s(!1),2e3)},"aria-label":n?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:n?(0,t.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(i.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}e.s(["default",0,function(){let[e,r]=(0,a.useState)("preview"),[i,d]=(0,a.useState)(!0),[c,h]=(0,a.useState)(.65),[b,u]=(0,a.useState)("default"),[m,p]=(0,a.useState)(""),[g,v]=(0,a.useState)(!1),x=function(e={}){let{constraints:t,autoStart:r=!1}=e,[i,o]=(0,a.useState)(null),[n,s]=(0,a.useState)(()=>Z()?"idle":"unsupported"),[l,d]=(0,a.useState)(null),c=(0,a.useRef)(null),h=(0,a.useRef)(t);(0,a.useEffect)(()=>{h.current=t},[t]);let b=(0,a.useCallback)(()=>{let e=c.current;c.current=null,e&&e.getTracks().forEach(e=>e.stop()),o(null),s(Z()?"idle":"unsupported")},[]),u=(0,a.useCallback)(async()=>{if(!Z())return s("unsupported"),null;if(c.current)return c.current;f(),s("requesting"),d(null);try{let e=await navigator.mediaDevices.getUserMedia({audio:{...J,...h.current??{}}});c.current=e,o(e),s("live");let t=()=>{c.current===e&&(c.current=null,o(null),s("idle"))};return e.getAudioTracks().forEach(e=>e.addEventListener("ended",t)),e}catch(t){let e=t instanceof Error?t:Error(String(t));return d(e),s("NotAllowedError"===e.name||"SecurityError"===e.name?"denied":"error"),null}},[]);return(0,a.useEffect)(()=>{r&&u()},[r]),(0,a.useEffect)(()=>()=>{let e=c.current;c.current=null,e&&e.getTracks().forEach(e=>e.stop())},[]),{stream:i,state:n,error:l,supported:Z(),start:u,stop:b}}(),$=(0,a.useRef)(null);(0,a.useEffect)(()=>{if(!i||g){g||h(0);return}let e=0,t=()=>{h(Math.max(.1,Math.min(.95,.25*Math.sin(e+=.08)+.15*Math.sin(2.3*e)+.15*Math.cos(.7*e)+.45))),$.current=requestAnimationFrame(t)};return $.current=requestAnimationFrame(t),()=>{$.current&&cancelAnimationFrame($.current)}},[i,g]);let w=`import { VoiceBeam } from "@/components/ui/voice-glow";
import { Mic } from "lucide-react";
import { useState } from "react";

export function VoiceGlowDemo() {
  const [active, setActive] = useState(true);
  const [level, setLevel] = useState(0.7); // 0 to 1 audio drive

  return (
    <VoiceBeam
      type="${b}"
      active={active}
      level={level}
      className="p-1 rounded-2xl"
    >
      <div className="flex items-center gap-3 px-4 py-3 bg-zinc-950 rounded-2xl border border-zinc-800 text-white">
        <button
          onClick={() => setActive(!active)}
          className="p-2 rounded-full bg-primary text-primary-foreground shadow"
        >
          <Mic className="h-4 w-4" />
        </button>
        <input
          type="text"
          placeholder="Ask AI anything..."
          className="bg-transparent text-sm focus:outline-none flex-1 text-white"
        />
      </div>
    </VoiceBeam>
  );
}`;return(0,t.jsxs)("div",{className:"space-y-10 max-w-4xl",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("span",{className:"px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20",children:"Voice & Audio"}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground font-mono",children:"ui/voice-glow"})]}),(0,t.jsx)("h1",{className:"text-3xl font-bold tracking-tight",children:"Voice Glow"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Dynamic audio-reactive glowing aura and waveform beam designed for voice assistants, real-time speech AI agents, and conversational speech interfaces."})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2 border-b",children:[(0,t.jsx)("button",{onClick:()=>r("preview"),className:`pb-2 px-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${"preview"===e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>r("code"),className:`pb-2 px-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${"code"===e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),"preview"===e?(0,t.jsxs)("div",{className:"rounded-2xl border p-8 sm:p-12 bg-card/40 space-y-8 flex flex-col items-center justify-center",children:[(0,t.jsxs)("div",{className:"w-full flex flex-col items-center justify-center min-h-[300px] rounded-2xl bg-zinc-950 border border-zinc-800 relative overflow-hidden p-8 shadow-2xl",children:[(0,t.jsx)("div",{className:"absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/60 via-zinc-950 to-black pointer-events-none"}),(0,t.jsxs)("div",{className:"relative z-10 w-full max-w-md flex flex-col items-center gap-6",children:[(0,t.jsx)(_,{type:b,active:i,stream:g?x.stream:null,level:g?void 0:c,className:"w-full",children:(0,t.jsxs)("div",{className:"relative flex items-center gap-3 px-4 py-3 bg-zinc-900/95 backdrop-blur-md rounded-2xl border border-zinc-800 shadow-2xl",children:[(0,t.jsx)("button",{onClick:()=>d(!i),className:(0,Q.cn)("p-2.5 rounded-full text-white cursor-pointer transition-all duration-300 shadow-lg flex items-center justify-center",i?"bg-rose-500 hover:bg-rose-600 scale-105 animate-pulse":"bg-zinc-800 hover:bg-zinc-700 text-zinc-400"),title:i?"Mute Microphone":"Start Voice Recording",children:i?(0,t.jsx)(o.Mic,{className:"h-4 w-4"}):(0,t.jsx)(n.MicOff,{className:"h-4 w-4"})}),(0,t.jsx)("input",{type:"text",value:m,onChange:e=>p(e.target.value),placeholder:i?g?"Listening to mic... speak now":"Simulating voice... click mic to mute":"Voice muted. Click mic to speak...",className:"bg-transparent text-sm focus:outline-none flex-1 text-white placeholder:text-zinc-500"}),(0,t.jsx)("button",{onClick:()=>p(""),className:"p-2 rounded-xl bg-primary text-primary-foreground text-xs font-medium cursor-pointer hover:opacity-90",children:(0,t.jsx)(l.Send,{className:"h-3.5 w-3.5"})})]})},`${b}-${g?"mic":"sim"}`),(0,t.jsx)("div",{className:"flex flex-wrap items-center justify-center gap-3",children:(0,t.jsxs)("button",{type:"button",onClick:async()=>{g?(x.stop(),v(!1),X.toast.info("Switched to synthesized speech simulation.")):await x.start()?(v(!0),d(!0),X.toast.success("Live microphone active! Speak to see reactive waveform.")):X.toast.error("Could not access microphone.")},className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium cursor-pointer transition-colors",children:[(0,t.jsx)(s,{className:(0,Q.cn)("h-3.5 w-3.5",g&&"text-emerald-400 animate-pulse")}),g?"Live Mic Active (Click to Simulate)":"Enable Live Microphone"]})}),(0,t.jsxs)("div",{className:"flex items-center gap-2 text-xs font-mono text-zinc-400",children:[(0,t.jsx)("span",{className:(0,Q.cn)("w-2 h-2 rounded-full",i?"bg-emerald-400 animate-ping":"bg-zinc-600")}),(0,t.jsx)("span",{children:i?`Voice Stream Active • Level: ${Math.round(100*c)}%`:"Microphone Standby"})]})]})]}),(0,t.jsxs)("div",{className:"w-full grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("span",{className:"text-xs font-semibold text-muted-foreground uppercase tracking-wider",children:"Voice Activity Simulation"}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsxs)("button",{onClick:()=>d(!0),className:(0,Q.cn)("flex-1 p-3 rounded-xl border text-xs font-medium cursor-pointer transition-colors flex items-center justify-center gap-2",i?"bg-foreground text-background font-semibold shadow-sm":"bg-muted/40 text-muted-foreground hover:text-foreground"),children:[(0,t.jsx)(o.Mic,{className:"h-4 w-4 text-emerald-400"}),(0,t.jsx)("span",{children:"Live Audio Waves"})]}),(0,t.jsxs)("button",{onClick:()=>d(!1),className:(0,Q.cn)("flex-1 p-3 rounded-xl border text-xs font-medium cursor-pointer transition-colors flex items-center justify-center gap-2",i?"bg-muted/40 text-muted-foreground hover:text-foreground":"bg-foreground text-background font-semibold shadow-sm"),children:[(0,t.jsx)(n.MicOff,{className:"h-4 w-4"}),(0,t.jsx)("span",{children:"Mute / Idle"})]})]})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("span",{className:"text-xs font-semibold text-muted-foreground uppercase tracking-wider",children:"Host Geometry Preset"}),(0,t.jsx)("div",{className:"flex gap-2",children:["default","pill","mobile"].map(e=>(0,t.jsx)("button",{onClick:()=>u(e),className:(0,Q.cn)("flex-1 py-3 rounded-xl border text-xs font-medium capitalize cursor-pointer transition-colors",b===e?"bg-foreground text-background font-semibold shadow-sm":"bg-muted/40 text-muted-foreground hover:text-foreground"),children:e},e))})]})]})]}):(0,t.jsx)(Y,{code:w})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-xl font-bold tracking-tight",children:"Installation"}),(0,t.jsx)(Y,{code:"npx @alvinahmad/qalvinui add voice-glow",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-xl font-bold tracking-tight",children:"Props Reference"}),(0,t.jsx)("div",{className:"rounded-xl border overflow-x-auto",children:(0,t.jsxs)("table",{className:"w-full text-sm text-left",children:[(0,t.jsx)("thead",{className:"bg-muted/50 border-b text-xs uppercase text-muted-foreground",children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{className:"px-4 py-3",children:"Prop"}),(0,t.jsx)("th",{className:"px-4 py-3",children:"Type"}),(0,t.jsx)("th",{className:"px-4 py-3",children:"Default"}),(0,t.jsx)("th",{className:"px-4 py-3",children:"Description"})]})}),(0,t.jsxs)("tbody",{className:"divide-y text-muted-foreground",children:[(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"active"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"boolean"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"true"}),(0,t.jsx)("td",{className:"px-4 py-3",children:"Whether the voice beam aura is active and running."})]}),(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"level"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"number | (() => number)"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"0"}),(0,t.jsx)("td",{className:"px-4 py-3",children:"Manual audio volume amplitude from 0 (silent) to 1 (full speech peak)."})]}),(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"type"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:'"default" | "pill" | "mobile"'}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:'"default"'}),(0,t.jsx)("td",{className:"px-4 py-3",children:"Host preset geometry (chat input box, recording pill, or bottom screen wave)."})]}),(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"stream"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"MediaStream"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"-"}),(0,t.jsx)("td",{className:"px-4 py-3",children:"Optional live microphone stream from getUserMedia to drive real audio analysis."})]})]})]})})]})]})}],93375)}]);