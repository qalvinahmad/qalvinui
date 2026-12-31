(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,817592,e=>{"use strict";var t=e.i(843476),n=e.i(874824),r=e.i(271645),o=e.i(689664),a=e.i(508734);function s(e){return"[object Object]"===Object.prototype.toString.call(e)||Array.isArray(e)}function i(e,t){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&JSON.stringify(Object.keys(e.breakpoints||{}))===JSON.stringify(Object.keys(t.breakpoints||{}))&&n.every(n=>{let r=e[n],o=t[n];return"function"==typeof r?`${r}`==`${o}`:s(r)&&s(o)?i(r,o):r===o})}function l(e){return e.concat().sort((e,t)=>e.name>t.name?1:-1).map(e=>e.options)}function u(e){return"number"==typeof e}function c(e){return"string"==typeof e}function d(e){return"boolean"==typeof e}function f(e){return"[object Object]"===Object.prototype.toString.call(e)}function p(e){return Math.abs(e)}function m(e){return Math.sign(e)}function x(e){return v(e).map(Number)}function g(e){return e[h(e)]}function h(e){return Math.max(0,e.length-1)}function b(e,t=0){return Array.from(Array(e),(e,n)=>t+n)}function v(e){return Object.keys(e)}function C(e,t){return void 0!==t.MouseEvent&&e instanceof t.MouseEvent}function y(){let e=[],t={add:function(n,r,o,a={passive:!0}){let s;return"addEventListener"in n?(n.addEventListener(r,o,a),s=()=>n.removeEventListener(r,o,a)):(n.addListener(o),s=()=>n.removeListener(o)),e.push(s),t},clear:function(){e=e.filter(e=>e())}};return t}function N(e=0,t=0){let n=p(e-t);function r(n){return n<e||n>t}return{length:n,max:t,min:e,constrain:function(n){return r(n)?n<e?e:t:n},reachedAny:r,reachedMax:function(e){return e>t},reachedMin:function(t){return t<e},removeOffset:function(e){return n?e-n*Math.ceil((e-t)/n):e}}}function j(e){let t=e;function n(e){return u(e)?e:e.get()}return{get:function(){return t},set:function(e){t=n(e)},add:function(e){t+=n(e)},subtract:function(e){t-=n(e)}}}function w(e,t){let n="x"===e.scroll?function(e){return`translate3d(${e}px,0px,0px)`}:function(e){return`translate3d(0px,${e}px,0px)`},r=t.style,o=null,a=!1;return{clear:function(){!a&&(r.transform="",t.getAttribute("style")||t.removeAttribute("style"))},to:function(t){if(a)return;let s=Math.round(100*e.direction(t))/100;s!==o&&(r.transform=n(s),o=s)},toggleActive:function(e){a=!e}}}let T={align:"center",axis:"x",container:null,slides:null,containScroll:"trimSnaps",direction:"ltr",slidesToScroll:1,inViewThreshold:0,breakpoints:{},dragFree:!1,dragThreshold:10,loop:!1,skipSnaps:!1,duration:25,startIndex:0,active:!0,watchDrag:!0,watchResize:!0,watchSlides:!0,watchFocus:!0};function S(e,t,n){let r,o,a,s,i,l,P,k,I=e.ownerDocument,E=I.defaultView,R=function(e){function t(e,t){return function e(t,n){return[t,n].reduce((t,n)=>(v(n).forEach(r=>{let o=t[r],a=n[r],s=f(o)&&f(a);t[r]=s?e(o,a):a}),t),{})}(e,t||{})}return{mergeOptions:t,optionsAtMedia:function(n){let r=n.breakpoints||{},o=v(r).filter(t=>e.matchMedia(t).matches).map(e=>r[e]).reduce((e,n)=>t(e,n),{});return t(n,o)},optionsMediaQueries:function(t){return t.map(e=>v(e.breakpoints||{})).reduce((e,t)=>e.concat(t),[]).map(e.matchMedia)}}}(E),A=(k=[],{init:function(e,t){return(k=t.filter(({options:e})=>!1!==R.optionsAtMedia(e).active)).forEach(t=>t.init(e,R)),t.reduce((e,t)=>Object.assign(e,{[t.name]:t}),{})},destroy:function(){k=k.filter(e=>e.destroy())}}),D=y(),z=(o={},a={init:function(e){r=e},emit:function(e){return(o[e]||[]).forEach(t=>t(r,e)),a},off:function(e,t){return o[e]=(o[e]||[]).filter(e=>e!==t),a},on:function(e,t){return o[e]=(o[e]||[]).concat([t]),a},clear:function(){o={}}}),{mergeOptions:L,optionsAtMedia:O,optionsMediaQueries:M}=R,{on:B,off:F,emit:V}=z,U=!1,H=L(T,S.globalOptions),q=L(H),K=[];function $(t,n){U||(q=O(H=L(H,t)),K=n||K,function(){let{container:t,slides:n}=q;l=(c(t)?e.querySelector(t):t)||e.children[0];let r=c(n)?l.querySelectorAll(n):n;P=[].slice.call(r||l.children)}(),s=function t(n){let r=function(e,t,n,r,o,a,s){var i,l;let f,T,S,P,k,I,E,R,A,D,z,L,O,M,{align:B,axis:F,direction:V,startIndex:U,loop:H,duration:q,dragFree:K,dragThreshold:$,inViewThreshold:J,slidesToScroll:X,skipSnaps:Q,containScroll:Y,watchResize:G,watchSlides:W,watchDrag:Z,watchFocus:_}=a,ee={measure:function(e){let{offsetTop:t,offsetLeft:n,offsetWidth:r,offsetHeight:o}=e;return{top:t,right:n+r,bottom:t+o,left:n,width:r,height:o}}},et=ee.measure(t),en=n.map(ee.measure),er=(T="rtl"===V,P=(S="y"===F)||!T?1:-1,k=S?"top":T?"right":"left",I=S?"bottom":T?"left":"right",{scroll:S?"y":"x",cross:S?"x":"y",startEdge:k,endEdge:I,measureSize:function(e){let{height:t,width:n}=e;return S?t:n},direction:function(e){return e*P}}),eo=er.measureSize(et),ea={measure:function(e){return e/100*eo}},es=(i=B,l=eo,f={start:function(){return 0},center:function(e){return(l-e)/2},end:function(e){return l-e}},{measure:function(e,t){return c(i)?f[i](e):i(l,e,t)}}),ei=!H&&!!Y,{slideSizes:el,slideSizesWithGaps:eu,startGap:ec,endGap:ed}=function(e,t,n,r,o,a){let{measureSize:s,startEdge:i,endEdge:l}=e,u=n[0]&&o,c=function(){if(!u)return 0;let e=n[0];return p(t[i]-e[i])}(),d=u?parseFloat(a.getComputedStyle(g(r)).getPropertyValue(`margin-${l}`)):0,f=n.map(s),m=n.map((e,t,n)=>{let r=t===h(n);return t?r?f[t]+d:n[t+1][i]-e[i]:f[t]+c}).map(p);return{slideSizes:f,slideSizesWithGaps:m,startGap:c,endGap:d}}(er,et,en,n,H||!!Y,o),ef=function(e,t,n,r,o,a,s,i){let{startEdge:l,endEdge:c,direction:d}=e,f=u(n);return{groupSlides:function(e){return f?x(e).filter(e=>e%n==0).map(t=>e.slice(t,t+n)):e.length?x(e).reduce((n,u,f)=>{let m=g(n)||0,x=u===h(e),b=o[l]-a[m][l],v=o[l]-a[u][c],C=r||0!==m?0:d(s),y=p(v-(!r&&x?d(i):0)-(b+C));return f&&y>t+2&&n.push(u),x&&n.push(e.length),n},[]).map((t,n,r)=>{let o=Math.max(r[n-1]||0);return e.slice(o,t)}):[]}}}(er,eo,X,H,et,en,ec,ed),{snaps:ep,snapsAligned:em}=function(e,t,n,r,o){let{startEdge:a,endEdge:s}=e,{groupSlides:i}=o,l=i(r).map(e=>g(e)[s]-e[0][a]).map(p).map(t.measure),u=r.map(e=>n[a]-e[a]).map(e=>-p(e)),c=i(u).map(e=>e[0]).map((e,t)=>e+l[t]);return{snaps:u,snapsAligned:c}}(er,es,et,en,ef),ex=-g(ep)+g(eu),{snapsContained:eg,scrollContainLimit:eh}=function(e,t,n,r){let o,a,s=N(-t+e,0),i=n.map((e,t)=>{let{min:r,max:o}=s,a=s.constrain(e),i=t===h(n);return t?i||function(e,t){return 1>=p(e-t)}(r,a)?r:function(e,t){return 1>=p(e-t)}(o,a)?o:a:o}).map(e=>parseFloat(e.toFixed(3))),l=(o=i[0],a=g(i),N(i.lastIndexOf(o),i.indexOf(a)+1));return{snapsContained:function(){if(t<=e+2)return[s.max];if("keepSnaps"===r)return i;let{min:n,max:o}=l;return i.slice(n,o)}(),scrollContainLimit:l}}(eo,ex,em,Y),eb=ei?eg:em,{limit:ev}=(E=eb[0],{limit:N(H?E-ex:g(eb),E)}),eC=function e(t,n,r){let{constrain:o}=N(0,t),a=t+1,s=i(n);function i(e){return r?p((a+e)%a):o(e)}function l(){return e(t,s,r)}let u={get:function(){return s},set:function(e){return s=i(e),u},add:function(e){return l().set(s+e)},clone:l};return u}(h(eb),U,H),ey=eC.clone(),eN=x(n),ej=function(e,t,n,r){let o=y(),a=1e3/60,s=null,i=0,l=0;function u(e){if(!l)return;s||(s=e,n(),n());let o=e-s;for(s=e,i+=o;i>=a;)n(),i-=a;r(i/a),l&&(l=t.requestAnimationFrame(u))}function c(){t.cancelAnimationFrame(l),s=null,i=0,l=0}return{init:function(){o.add(e,"visibilitychange",()=>{e.hidden&&(s=null,i=0)})},destroy:function(){c(),o.clear()},start:function(){l||(l=t.requestAnimationFrame(u))},stop:c,update:n,render:r}}(r,o,()=>(({dragHandler:e,scrollBody:t,scrollBounds:n,options:{loop:r}})=>{r||n.constrain(e.pointerDown()),t.seek()})(eM),e=>(({scrollBody:e,translate:t,location:n,offsetLocation:r,previousLocation:o,scrollLooper:a,slideLooper:s,dragHandler:i,animation:l,eventHandler:u,scrollBounds:c,options:{loop:d}},f)=>{let p=e.settled(),m=!c.shouldConstrain(),x=d?p:p&&m,g=x&&!i.pointerDown();g&&l.stop();let h=n.get()*f+o.get()*(1-f);r.set(h),d&&(a.loop(e.direction()),s.loop()),t.to(r.get()),g&&u.emit("settle"),x||u.emit("scroll")})(eM,e)),ew=eb[eC.get()],eT=j(ew),eS=j(ew),eP=j(ew),ek=j(ew),eI=function(e,t,n,r,o){let a=0,s=0,i=o,l=.68,u=e.get(),c=0;function d(e){return i=e,x}function f(e){return l=e,x}let x={direction:function(){return s},duration:function(){return i},velocity:function(){return a},seek:function(){let t=r.get()-e.get(),o=0;return i?(n.set(e),a+=t/i,a*=l,u+=a,e.add(a),o=u-c):(a=0,n.set(r),e.set(r),o=t),s=m(o),c=u,x},settled:function(){return .001>p(r.get()-t.get())},useBaseFriction:function(){return f(.68)},useBaseDuration:function(){return d(o)},useFriction:f,useDuration:d};return x}(eT,eP,eS,ek,q),eE=function(e,t,n,r,o){let{reachedAny:a,removeOffset:s,constrain:i}=r;function l(e){return e.concat().sort((e,t)=>p(e)-p(t))[0]}function u(t,r){let o=[t,t+n,t-n];if(!e)return t;if(!r)return l(o);let a=o.filter(e=>m(e)===r);return a.length?l(a):g(o)-n}return{byDistance:function(n,r){let l=o.get()+n,{index:c,distance:d}=function(n){let r=e?s(n):i(n),{index:o}=t.map((e,t)=>({diff:u(e-r,0),index:t})).sort((e,t)=>p(e.diff)-p(t.diff))[0];return{index:o,distance:r}}(l),f=!e&&a(l);if(!r||f)return{index:c,distance:n};let m=n+u(t[c]-d,0);return{index:c,distance:m}},byIndex:function(e,n){let r=u(t[e]-o.get(),n);return{index:e,distance:r}},shortcut:u}}(H,eb,ex,ev,ek),eR=function(e,t,n,r,o,a,s){function i(o){let i=o.distance,l=o.index!==t.get();a.add(i),i&&(r.duration()?e.start():(e.update(),e.render(1),e.update())),l&&(n.set(t.get()),t.set(o.index),s.emit("select"))}return{distance:function(e,t){i(o.byDistance(e,t))},index:function(e,n){let r=t.clone().set(e);i(o.byIndex(r.get(),n))}}}(ej,eC,ey,eI,eE,ek,s),eA=function(e){let{max:t,length:n}=e;return{get:function(e){return n?-((e-t)/n):0}}}(ev),eD=y(),ez=(A={},D=null,z=null,L=!1,{init:function(){R=new IntersectionObserver(e=>{L||(e.forEach(e=>{A[n.indexOf(e.target)]=e}),D=null,z=null,s.emit("slidesInView"))},{root:t.parentElement,threshold:J}),n.forEach(e=>R.observe(e))},destroy:function(){R&&R.disconnect(),L=!0},get:function(e=!0){if(e&&D)return D;if(!e&&z)return z;let t=v(A).reduce((t,n)=>{let r=parseInt(n),{isIntersecting:o}=A[r];return(e&&o||!e&&!o)&&t.push(r),t},[]);return e&&(D=t),e||(z=t),t}}),{slideRegistry:eL}=function(e,t,n,r,o,a){let s,{groupSlides:i}=o,{min:l,max:u}=r;return{slideRegistry:(s=i(a),1===n.length?[a]:e&&"keepSnaps"!==t?s.slice(l,u).map((e,t,n)=>{let r=t===h(n);return t?r?b(h(a)-g(n)[0]+1,g(n)[0]):e:b(g(n[0])+1)}):s)}}(ei,Y,eb,eh,ef,eN),eO=function(e,t,n,r,o,a,s,i){let l={passive:!0,capture:!0},c=0;function f(e){"Tab"===e.code&&(c=new Date().getTime())}return{init:function(p){i&&(a.add(document,"keydown",f,!1),t.forEach((t,f)=>{a.add(t,"focus",t=>{(d(i)||i(p,t))&&function(t){if(new Date().getTime()-c>10)return;s.emit("slideFocusStart"),e.scrollLeft=0;let a=n.findIndex(e=>e.includes(t));u(a)&&(o.useDuration(0),r.index(a,0),s.emit("slideFocus"))}(f)},l)}))}}}(e,n,eL,eR,eI,eD,s,_),eM={ownerDocument:r,ownerWindow:o,eventHandler:s,containerRect:et,slideRects:en,animation:ej,axis:er,dragHandler:function(e,t,n,r,o,a,s,i,l,u,c,f,x,g,h,b,v,j){let{cross:w,direction:T}=e,S=["INPUT","SELECT","TEXTAREA"],P={passive:!1},k=y(),I=y(),E=N(50,225).constrain(g.measure(20)),R={mouse:300,touch:400},A={mouse:500,touch:600},D=h?43:25,z=!1,L=0,O=0,M=!1,B=!1,F=!1,V=!1;function U(e){if(!C(e,r)&&e.touches.length>=2)return H(e);let t=a.readPoint(e),n=a.readPoint(e,w),s=p(t-L),l=p(n-O);if(!B&&!V&&(!e.cancelable||!(B=s>l)))return H(e);let c=a.pointerMove(e);s>b&&(F=!0),u.useFriction(.3).useDuration(.75),i.start(),o.add(T(c)),e.preventDefault()}function H(e){var t;let n,r,o=c.byDistance(0,!1).index!==f.get(),s=a.pointerUp(e)*(h?A:R)[V?"mouse":"touch"],i=(t=T(s),n=f.add(-1*m(t)),r=c.byDistance(t,!h).distance,h||p(t)<E?r:v&&o?.5*r:c.byIndex(n.get(),0).distance),d=function(e,t){var n,r;if(0===e||0===t||p(e)<=p(t))return 0;let o=(n=p(e),r=p(t),p(n-r));return p(o/e)}(s,i);B=!1,M=!1,I.clear(),u.useDuration(D-10*d).useFriction(.68+d/50),l.distance(i,!h),V=!1,x.emit("pointerUp")}function q(e){F&&(e.stopPropagation(),e.preventDefault(),F=!1)}return{init:function(e){j&&k.add(t,"dragstart",e=>e.preventDefault(),P).add(t,"touchmove",()=>void 0,P).add(t,"touchend",()=>void 0).add(t,"touchstart",i).add(t,"mousedown",i).add(t,"touchcancel",H).add(t,"contextmenu",H).add(t,"click",q,!0);function i(i){(d(j)||j(e,i))&&function(e){let i,l=C(e,r);if((V=l,F=h&&l&&!e.buttons&&z,z=p(o.get()-s.get())>=2,!l||0===e.button)&&(i=e.target.nodeName||"",!S.includes(i))){let r;M=!0,a.pointerDown(e),u.useFriction(0).useDuration(0),o.set(s),r=V?n:t,I.add(r,"touchmove",U,P).add(r,"touchend",H).add(r,"mousemove",U,P).add(r,"mouseup",H),L=a.readPoint(e),O=a.readPoint(e,w),x.emit("pointerDown")}}(i)}},destroy:function(){k.clear(),I.clear()},pointerDown:function(){return M}}}(er,e,r,o,ek,function(e,t){let n,r;function o(e){return e.timeStamp}function a(n,r){let o=r||e.scroll,a=`client${"x"===o?"X":"Y"}`;return(C(n,t)?n:n.touches[0])[a]}return{pointerDown:function(e){return n=e,r=e,a(e)},pointerMove:function(e){let t=a(e)-a(r),s=o(e)-o(n)>170;return r=e,s&&(n=e),t},pointerUp:function(e){if(!n||!r)return 0;let t=a(r)-a(n),s=o(e)-o(n),i=o(e)-o(r)>170,l=t/s;return s&&!i&&p(l)>.1?l:0},readPoint:a}}(er,o),eT,ej,eR,eI,eE,eC,s,ea,K,$,Q,Z),eventStore:eD,percentOfView:ea,index:eC,indexPrevious:ey,limit:ev,location:eT,offsetLocation:eP,previousLocation:eS,options:a,resizeHandler:function(e,t,n,r,o,a,s){let i,l,u=[e].concat(r),c=[],f=!1;function m(e){return o.measureSize(s.measure(e))}return{init:function(o){a&&(l=m(e),c=r.map(m),i=new ResizeObserver(n=>{(d(a)||a(o,n))&&function(n){for(let a of n){if(f)return;let n=a.target===e,s=r.indexOf(a.target),i=n?l:c[s];if(p(m(n?e:r[s])-i)>=.5){o.reInit(),t.emit("resize");break}}}(n)}),n.requestAnimationFrame(()=>{u.forEach(e=>i.observe(e))}))},destroy:function(){f=!0,i&&i.disconnect()}}}(t,s,o,n,er,G,ee),scrollBody:eI,scrollBounds:function(e,t,n,r,o){let a=o.measure(10),s=o.measure(50),i=N(.1,.99),l=!1;function u(){return!l&&!!e.reachedAny(n.get())&&!!e.reachedAny(t.get())}return{shouldConstrain:u,constrain:function(o){if(!u())return;let l=e.reachedMin(t.get())?"min":"max",c=p(e[l]-t.get()),d=n.get()-t.get(),f=i.constrain(c/s);n.subtract(d*f),!o&&p(d)<a&&(n.set(e.constrain(n.get())),r.useDuration(25).useBaseFriction())},toggleActive:function(e){l=!e}}}(ev,eP,ek,eI,ea),scrollLooper:function(e,t,n,r){let{reachedMin:o,reachedMax:a}=N(t.min+.1,t.max+.1);return{loop:function(t){if(!(1===t?a(n.get()):-1===t&&o(n.get())))return;let s=-1*t*e;r.forEach(e=>e.add(s))}}}(ex,ev,eP,[eT,eP,eS,ek]),scrollProgress:eA,scrollSnapList:eb.map(eA.get),scrollSnaps:eb,scrollTarget:eE,scrollTo:eR,slideLooper:function(e,t,n,r,o,a,s,i,l){let u=x(o),c=x(o).reverse(),d=m(p(c,s[0]),n,!1).concat(m(p(u,t-s[0]-1),-n,!0));function f(e,t){return e.reduce((e,t)=>e-o[t],t)}function p(e,t){return e.reduce((e,n)=>f(e,t)>0?e.concat([n]):e,[])}function m(o,s,u){let c=a.map((e,n)=>({start:e-r[n]+.5+s,end:e+t-.5+s}));return o.map(t=>{let r=u?0:-n,o=u?n:0,a=c[t][u?"end":"start"];return{index:t,loopPoint:a,slideLocation:j(-1),translate:w(e,l[t]),target:()=>i.get()>a?r:o}})}return{canLoop:function(){return d.every(({index:e})=>.1>=f(u.filter(t=>t!==e),t))},clear:function(){d.forEach(e=>e.translate.clear())},loop:function(){d.forEach(e=>{let{target:t,translate:n,slideLocation:r}=e,o=t();o!==r.get()&&(n.to(o),r.set(o))})},loopPoints:d}}(er,eo,ex,el,eu,ep,eb,eP,n),slideFocus:eO,slidesHandler:(M=!1,{init:function(e){W&&(O=new MutationObserver(t=>{!M&&(d(W)||W(e,t))&&function(t){for(let n of t)if("childList"===n.type){e.reInit(),s.emit("slidesChanged");break}}(t)})).observe(t,{childList:!0})},destroy:function(){O&&O.disconnect(),M=!0}}),slidesInView:ez,slideIndexes:eN,slideRegistry:eL,slidesToScroll:ef,target:ek,translate:w(er,t)};return eM}(e,l,P,I,E,n,z);return n.loop&&!r.slideLooper.canLoop()?t(Object.assign({},n,{loop:!1})):r}(q),M([H,...K.map(({options:e})=>e)]).forEach(e=>D.add(e,"change",J)),q.active&&(s.translate.to(s.location.get()),s.animation.init(),s.slidesInView.init(),s.slideFocus.init(G),s.eventHandler.init(G),s.resizeHandler.init(G),s.slidesHandler.init(G),s.options.loop&&s.slideLooper.loop(),l.offsetParent&&P.length&&s.dragHandler.init(G),i=A.init(G,K)))}function J(e,t){let n=Y();X(),$(L({startIndex:n},e),t),z.emit("reInit")}function X(){s.dragHandler.destroy(),s.eventStore.clear(),s.translate.clear(),s.slideLooper.clear(),s.resizeHandler.destroy(),s.slidesHandler.destroy(),s.slidesInView.destroy(),s.animation.destroy(),A.destroy(),D.clear()}function Q(e,t,n){q.active&&!U&&(s.scrollBody.useBaseFriction().useDuration(!0===t?0:q.duration),s.scrollTo.index(e,n||0))}function Y(){return s.index.get()}let G={canScrollNext:function(){return s.index.add(1).get()!==Y()},canScrollPrev:function(){return s.index.add(-1).get()!==Y()},containerNode:function(){return l},internalEngine:function(){return s},destroy:function(){U||(U=!0,D.clear(),X(),z.emit("destroy"),z.clear())},off:F,on:B,emit:V,plugins:function(){return i},previousScrollSnap:function(){return s.indexPrevious.get()},reInit:J,rootNode:function(){return e},scrollNext:function(e){Q(s.index.add(1).get(),e,-1)},scrollPrev:function(e){Q(s.index.add(-1).get(),e,1)},scrollProgress:function(){return s.scrollProgress.get(s.offsetLocation.get())},scrollSnapList:function(){return s.scrollSnapList},scrollTo:Q,selectedScrollSnap:Y,slideNodes:function(){return P},slidesInView:function(){return s.slidesInView.get()},slidesNotInView:function(){return s.slidesInView.get(!1)}};return $(t,n),setTimeout(()=>z.emit("init"),0),G}function P(e={},t=[]){let n=(0,r.useRef)(e),o=(0,r.useRef)(t),[a,s]=(0,r.useState)(),[u,c]=(0,r.useState)(),d=(0,r.useCallback)(()=>{a&&a.reInit(n.current,o.current)},[a]);return(0,r.useEffect)(()=>{i(n.current,e)||(n.current=e,d())},[e,d]),(0,r.useEffect)(()=>{!function(e,t){if(e.length!==t.length)return!1;let n=l(e),r=l(t);return n.every((e,t)=>i(e,r[t]))}(o.current,t)&&(o.current=t,d())},[t,d]),(0,r.useEffect)(()=>{if("u">typeof window&&window.document&&window.document.createElement&&u){S.globalOptions=P.globalOptions;let e=S(u,n.current,o.current);return s(e),()=>e.destroy()}s(void 0)},[u,s]),[c,a]}S.globalOptions=void 0,P.globalOptions=void 0;var k=e.i(975157),I=e.i(519455),E=e.i(540079),R=e.i(746336);let A=r.createContext(null);function D(){let e=r.useContext(A);if(!e)throw Error("useCarousel must be used within a <Carousel />");return e}function z({orientation:e="horizontal",opts:n,setApi:o,plugins:a,className:s,children:i,...l}){let[u,c]=P({...n,axis:"horizontal"===e?"x":"y"},a),[d,f]=r.useState(!1),[p,m]=r.useState(!1),x=r.useCallback(e=>{e&&(f(e.canScrollPrev()),m(e.canScrollNext()))},[]),g=r.useCallback(()=>{c?.scrollPrev()},[c]),h=r.useCallback(()=>{c?.scrollNext()},[c]),b=r.useCallback(e=>{"ArrowLeft"===e.key?(e.preventDefault(),g()):"ArrowRight"===e.key&&(e.preventDefault(),h())},[g,h]);return r.useEffect(()=>{c&&o&&o(c)},[c,o]),r.useEffect(()=>{if(c)return x(c),c.on("reInit",x),c.on("select",x),()=>{c?.off("select",x)}},[c,x]),(0,t.jsx)(A.Provider,{value:{carouselRef:u,api:c,opts:n,orientation:e||(n?.axis==="y"?"vertical":"horizontal"),scrollPrev:g,scrollNext:h,canScrollPrev:d,canScrollNext:p},children:(0,t.jsx)("div",{onKeyDownCapture:b,className:(0,k.cn)("relative",s),role:"region","aria-roledescription":"carousel","data-slot":"carousel",...l,children:i})})}function L({className:e,...n}){let{carouselRef:r,orientation:o}=D();return(0,t.jsx)("div",{ref:r,className:"overflow-hidden","data-slot":"carousel-content",children:(0,t.jsx)("div",{className:(0,k.cn)("flex","horizontal"===o?"-ml-4":"-mt-4 flex-col",e),...n})})}function O({className:e,...n}){let{orientation:r}=D();return(0,t.jsx)("div",{role:"group","aria-roledescription":"slide","data-slot":"carousel-item",className:(0,k.cn)("min-w-0 shrink-0 grow-0 basis-full","horizontal"===r?"pl-4":"pt-4",e),...n})}function M({className:e,variant:n="outline",size:r="icon-sm",...o}){let{orientation:a,scrollPrev:s,canScrollPrev:i}=D();return(0,t.jsxs)(I.Button,{"data-slot":"carousel-previous",variant:n,size:r,className:(0,k.cn)("absolute touch-manipulation rounded-full","horizontal"===a?"inset-y-0 -left-12 my-auto":"-top-12 left-1/2 -translate-x-1/2 rotate-90",e),disabled:!i,onClick:s,...o,children:[(0,t.jsx)(E.ChevronLeftIcon,{}),(0,t.jsx)("span",{className:"sr-only",children:"Previous slide"})]})}function B({className:e,variant:n="outline",size:r="icon-sm",...o}){let{orientation:a,scrollNext:s,canScrollNext:i}=D();return(0,t.jsxs)(I.Button,{"data-slot":"carousel-next",variant:n,size:r,className:(0,k.cn)("absolute touch-manipulation rounded-full","horizontal"===a?"inset-y-0 -right-12 my-auto":"-bottom-12 left-1/2 -translate-x-1/2 rotate-90",e),disabled:!i,onClick:s,...o,children:[(0,t.jsx)(R.ChevronRightIcon,{}),(0,t.jsx)("span",{className:"sr-only",children:"Next slide"})]})}var F=e.i(515288);function V({code:e,language:n="tsx"}){let[s,i]=(0,r.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":s?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:s?(0,t.jsx)(o.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(a.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function U(){return(0,t.jsxs)(z,{className:"w-full max-w-xs",children:[(0,t.jsx)(L,{children:Array.from({length:5}).map((e,n)=>(0,t.jsx)(O,{children:(0,t.jsx)("div",{className:"p-1",children:(0,t.jsx)(F.Card,{children:(0,t.jsx)(F.CardContent,{className:"flex aspect-square items-center justify-center p-6",children:(0,t.jsx)("span",{className:"text-4xl font-semibold",children:n+1})})})})},n))}),(0,t.jsx)(M,{}),(0,t.jsx)(B,{})]})}e.s(["default",0,function(){let e=`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function CarouselDemo() {
  return (
    <Carousel>
      <CarouselContent>
        <CarouselItem>Slide 1</CarouselItem>
        <CarouselItem>Slide 2</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}`,r=`// Types & Utility Definition for Carousel
import { type VariantProps } from "class-variance-authority";

export interface carouselConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type carouselState = "idle" | "loading" | "success" | "error";

export function handlecarouselState(state: carouselState): boolean {
  return state === "success";
}`,o=`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function CarouselDemo() {
  return (
    <Carousel>
      <CarouselContent>
        <CarouselItem>Slide 1</CarouselItem>
        <CarouselItem>Slide 2</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}`,a=`// Vanilla JavaScript Helper for Carousel
export const defaultcarouselConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Carousel action triggered", event);
  },
};

export function checkcarouselReady(config = defaultcarouselConfig) {
  return !config.disabled;
}`,s=`"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext]
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation:
          orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute touch-manipulation rounded-full",
        orientation === "horizontal"
          ? "inset-y-0 -left-12 my-auto"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute touch-manipulation rounded-full",
        orientation === "horizontal"
          ? "inset-y-0 -right-12 my-auto"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ChevronRightIcon />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Carousel"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A carousel with motion and swipe support."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(n.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(n.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(n.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(U,{})})}),(0,t.jsx)(n.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(U,{})})}),(0,t.jsx)(n.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(U,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(n.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(n.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(n.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(n.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(n.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(n.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(n.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(V,{code:"pnpm dlx @alvinahmad/ui add carousel",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(V,{code:"npx @alvinahmad/ui add carousel",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(V,{code:"npx @alvinahmad/ui add carousel",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(V,{code:"bunx @alvinahmad/ui add carousel",language:"bash"})})]})}),(0,t.jsxs)(n.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(V,{code:"npm i embla-carousel-react @base-ui/react clsx tailwind-merge lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/carousel.tsx"}),":"]}),(0,t.jsx)(V,{code:s,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(n.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(n.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(n.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(n.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(n.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(V,{code:e,language:"tsx"})}),(0,t.jsx)(n.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(V,{code:r,language:"ts"})}),(0,t.jsx)(n.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(V,{code:o,language:"jsx"})}),(0,t.jsx)(n.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(V,{code:a,language:"js"})})]})]})]})}],817592)}]);