(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,413082,e=>{"use strict";var t=e.i(271645),n=e.i(574735),r=e.i(328744),a=e.i(365420),o=e.i(108868),s=e.i(439957),i=e.i(229315),u=e.i(451321),c=e.i(647554),l=e.i(596296),d=e.i(675606),p=e.i(56434);let f=r.platform.os.mac&&r.platform.engine.webkit;e.s(["useFocus",0,function(e,r={}){let{enabled:m=!0,delay:g}=r,b="rootStore"in e?e.rootStore:e,{events:x,dataRef:v}=b.context,h=t.useRef(!1),M=t.useRef(null),w=t.useRef(!0),R=(0,s.useTimeout)();t.useEffect(()=>{let e=b.select("domReferenceElement");if(!m)return;let t=(0,i.getWindow)(e);return(0,a.mergeCleanups)((0,n.addEventListener)(t,"blur",function(){let e=b.select("domReferenceElement");!b.select("open")&&(0,i.isHTMLElement)(e)&&e===(0,c.activeElement)((0,o.ownerDocument)(e))&&(h.current=!0)}),f&&(0,n.addEventListener)(t,"keydown",function(){w.current=!0},!0),f&&(0,n.addEventListener)(t,"pointerdown",function(){w.current=!1},!0))},[b,m]),t.useEffect(()=>{if(m)return x.on("openchange",e),()=>{x.off("openchange",e)};function e(e){if(e.reason===p.REASONS.triggerPress||e.reason===p.REASONS.escapeKey){let e=b.select("domReferenceElement");(0,i.isElement)(e)&&(M.current=e,h.current=!0)}}},[x,m,b]);let C=t.useMemo(()=>{function e(){h.current=!1,M.current=null}return{onMouseLeave(){e()},onFocus(t){let n=t.currentTarget;if(h.current){if(M.current===n)return;e()}let r=(0,c.getTarget)(t.nativeEvent);if((0,i.isElement)(r)){if(f&&!t.relatedTarget){if(!w.current&&!(0,l.isTypeableElement)(r))return}else if(!(0,l.matchesFocusVisible)(r))return}let a=(0,l.isTargetInsideEnabledTrigger)(t.relatedTarget,b.context.triggerElements),{nativeEvent:o,currentTarget:s}=t,u="function"==typeof g?g():g;b.select("open")&&a||0===u||void 0===u?b.setOpen(!0,(0,d.createChangeEventDetails)(p.REASONS.triggerFocus,o,s)):R.start(u,()=>{h.current||b.setOpen(!0,(0,d.createChangeEventDetails)(p.REASONS.triggerFocus,o,s))})},onBlur(t){e();let n=t.relatedTarget,r=t.nativeEvent,a=(0,i.isElement)(n)&&n.hasAttribute((0,u.createAttribute)("focus-guard"))&&"outside"===n.getAttribute("data-type");R.start(0,()=>{let e=b.select("domReferenceElement"),t=(0,c.activeElement)((0,o.ownerDocument)(e));if(!n&&t===e||(0,c.contains)(v.current.floatingContext?.refs.floating.current,t)||(0,c.contains)(e,t)||a)return;let s=n??t;(0,l.isTargetInsideEnabledTrigger)(s,b.context.triggerElements)||b.setOpen(!1,(0,d.createChangeEventDetails)(p.REASONS.triggerFocus,r))})}}},[v,g,b,R]);return t.useMemo(()=>m?{reference:C,trigger:C}:{},[m,C])}])},260891,e=>{"use strict";e.i(247167);var t=e.i(271645),n=e.i(708445),r=e.i(146376),a=e.i(108868),o=e.i(667865),s=e.i(446265),i=e.i(328744),u=e.i(229315),c=e.i(675606),l=e.i(56434),d=e.i(46420),p=e.i(621082),f=e.i(449055),m=e.i(647554),g=e.i(596296),b=e.i(503596),x=e.i(157940);function v(e){return i.platform.engine.webkit&&0===e.movementX&&0===e.movementY}function h(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function M(e,t){return h(t,e===f.ARROW_UP||e===f.ARROW_DOWN,e===f.ARROW_LEFT||e===f.ARROW_RIGHT)}function w(e,t,n){return h(t,e===f.ARROW_DOWN,n?e===f.ARROW_LEFT:e===f.ARROW_RIGHT)||"Enter"===e||" "===e||""===e}e.s(["useListNavigation",0,function(e,i){let{listRef:R,activeIndex:C,onNavigate:N=()=>{},enabled:y=!0,selectedIndex:T=null,allowEscape:j=!1,loopFocus:E=!1,nested:I=!1,rtl:S=!1,virtual:k=!1,focusItemOnOpen:D="auto",focusItemOnHover:O=!0,openOnArrowKeyDown:P=!0,disabledIndices:L,orientation:A="vertical",parentOrientation:_,id:F,resetOnPointerLeave:z=!0,externalTree:W,grid:G}=i,H=null!=G,V="rootStore"in e?e.rootStore:e,B=V.useState("open"),Y=V.useState("floatingElement"),K=V.useState("domReferenceElement"),U=V.context.dataRef,q=(0,g.getFloatingFocusElement)(Y),$=(0,g.isTypeableCombobox)(K),J=(0,s.useValueAsRef)(q),X=(0,d.useFloatingParentNodeId)(),Z=(0,d.useFloatingTree)(W),Q=t.useRef(D),ee=t.useRef(T??-1),et=t.useRef(null),en=t.useRef(!0),er=(0,o.useStableCallback)(e=>{N(-1===ee.current?null:ee.current,e)}),ea=t.useRef(!!Y),eo=t.useRef(B),es=t.useRef(!1),ei=t.useRef(!1),eu=t.useRef(null),ec=(0,s.useValueAsRef)(L),el=(0,s.useValueAsRef)(B),ed=(0,s.useValueAsRef)(T),ep=(0,s.useValueAsRef)(z),ef=(0,n.useAnimationFrame)(),em=(0,n.useAnimationFrame)(),eg=(0,o.useStableCallback)(()=>{function e(e){k?Z?.events.emit("virtualfocus",e):eu.current=(0,b.enqueueFocus)(e,{sync:es.current,preventScroll:!0})}let t=R.current[ee.current],n=ei.current;t&&e(t),(es.current?e=>e():e=>ef.request(e))(()=>{let r=R.current[ee.current]||t;!r||(t||e(r),ew&&(n||!en.current)&&r.scrollIntoView?.({block:"nearest",inline:"nearest"}))})});(0,r.useIsoLayoutEffect)(()=>{U.current.orientation=A},[U,A]),(0,r.useIsoLayoutEffect)(()=>{y&&(B&&Y?(ee.current=T??-1,Q.current&&null!=T&&(ei.current=!0,er())):ea.current&&(ee.current=-1,er()))},[y,B,Y,T,er]),(0,r.useIsoLayoutEffect)(()=>{if(y){if(!B){es.current=!1;return}if(Y)if(null==C){if(es.current=!1,null!=ed.current)return;if(ea.current&&(ee.current=-1,eg()),(!eo.current||!ea.current)&&Q.current&&(null!=et.current||!0===Q.current&&null==et.current)){let e=0,t=()=>{null==R.current[0]?(e<2&&(e?e=>em.request(e):queueMicrotask)(t),e+=1):(ee.current=null==et.current||w(et.current,A,S)||I?(0,p.getMinListIndex)(R):(0,p.getMaxListIndex)(R),et.current=null,er())};t()}}else(0,p.isIndexOutOfListBounds)(R.current,C)||(ee.current=C,eg(),ei.current=!1)}},[y,B,Y,C,ed,I,R,A,S,er,eg,em]),(0,r.useIsoLayoutEffect)(()=>{if(!y||Y||!Z||k||!ea.current)return;let e=Z.nodesRef.current,t=e.find(e=>e.id===X)?.context?.elements.floating,n=(0,m.activeElement)((0,a.ownerDocument)(K??t??null)),r=e.some(e=>e.context&&(0,m.contains)(e.context.elements.floating,n));t&&!r&&en.current&&t.focus({preventScroll:!0})},[y,Y,K,Z,X,k]),(0,r.useIsoLayoutEffect)(()=>{eo.current=B,ea.current=!!Y}),(0,r.useIsoLayoutEffect)(()=>{B||(et.current=null,Q.current=D)},[B,D]);let eb=null!=C,ex=(0,o.useStableCallback)(e=>{if(!el.current)return;let t=R.current.indexOf(e.currentTarget);-1!==t&&(ee.current!==t||C!==t)&&(ee.current=t,er(e))}),ev=(0,o.useStableCallback)(()=>_??Z?.nodesRef.current.find(e=>e.id===X)?.context?.dataRef?.current.orientation),eh=(0,o.useStableCallback)(()=>(0,p.getMinListIndex)(R,ec.current)),eM=(0,o.useStableCallback)(e=>{var t;let n,r;if(en.current=!1,es.current=!0,229===e.which||!el.current&&e.currentTarget===J.current)return;if(I&&(t=e.key,n=S?t===f.ARROW_RIGHT:t===f.ARROW_LEFT,r=t===f.ARROW_UP,"both"===A||"horizontal"===A&&H?"Escape"===t:h(A,n,r))){M(e.key,ev())||(0,x.stopEvent)(e),V.setOpen(!1,(0,c.createChangeEventDetails)(l.REASONS.listNavigation,e.nativeEvent)),(0,u.isHTMLElement)(K)&&(k?Z?.events.emit("virtualfocus",K):K.focus());return}let a=ee.current,o=(0,p.getMinListIndex)(R,L),s=(0,p.getMaxListIndex)(R,L);if($||("Home"===e.key&&((0,x.stopEvent)(e),ee.current=o,er(e)),"End"===e.key&&((0,x.stopEvent)(e),ee.current=s,er(e))),null!=G){let t=G(e,ee.current,R,A,E,S,L,o,s);if(null!=t&&(ee.current=t,er(e)),"both"===A)return}if(M(e.key,A)){if((0,x.stopEvent)(e),B&&!k&&(0,m.activeElement)(e.currentTarget.ownerDocument)===e.currentTarget){ee.current=w(e.key,A,S)?o:s,er(e);return}w(e.key,A,S)?E?a>=s?j&&a!==R.current.length?ee.current=-1:(es.current=!1,ee.current=o):ee.current=(0,p.findNonDisabledListIndex)(R.current,{startingIndex:a,disabledIndices:L}):ee.current=Math.min(s,(0,p.findNonDisabledListIndex)(R.current,{startingIndex:a,disabledIndices:L})):E?a<=o?j&&-1!==a?ee.current=R.current.length:(es.current=!1,ee.current=s):ee.current=(0,p.findNonDisabledListIndex)(R.current,{startingIndex:a,decrement:!0,disabledIndices:L}):ee.current=Math.max(o,(0,p.findNonDisabledListIndex)(R.current,{startingIndex:a,decrement:!0,disabledIndices:L})),(0,p.isIndexOutOfListBounds)(R.current,ee.current)&&(ee.current=-1),er(e)}}),ew=t.useMemo(()=>({onFocus(e){es.current=!0,ex(e)},onClick:({currentTarget:e})=>e.focus({preventScroll:!0}),onMouseMove(e){!v(e)&&(es.current=!0,ei.current=!1,O&&ex(e))},onPointerLeave(e){if(!el.current||!en.current||"touch"===e.pointerType)return;es.current=!0;let t=e.relatedTarget;if(!(!O||R.current.includes(t))&&ep.current&&(eu.current?.(),eu.current=null,ee.current=-1,er(e),!k)){let e=J.current,t=(0,m.activeElement)((0,a.ownerDocument)(e));e&&(0,m.contains)(e,t)&&e.focus({preventScroll:!0})}}}),[ex,el,J,O,R,er,ep,k]),eR=t.useMemo(()=>k&&B&&eb&&{"aria-activedescendant":`${F}-${C}`},[k,B,eb,F,C]),eC=t.useMemo(()=>({"aria-orientation":"both"===A?void 0:A,...!$?eR:{},onKeyDown(e){if("Tab"===e.key&&e.shiftKey&&B&&!k){let t=(0,m.getTarget)(e.nativeEvent);if(t&&!(0,m.contains)(J.current,t))return;(0,x.stopEvent)(e),V.setOpen(!1,(0,c.createChangeEventDetails)(l.REASONS.focusOut,e.nativeEvent)),(0,u.isHTMLElement)(K)&&K.focus();return}eM(e)},onPointerMove(e){v(e)||(en.current=!0)}}),[eR,eM,J,A,$,V,B,k,K]),eN=t.useMemo(()=>{function e(e){V.setOpen(!0,(0,c.createChangeEventDetails)(l.REASONS.listNavigation,e.nativeEvent,e.currentTarget))}function t(e){"auto"===D&&(0,x.isVirtualClick)(e.nativeEvent)&&(Q.current=!k)}function n(e){Q.current=D,"auto"===D&&(0,x.isVirtualPointerEvent)(e.nativeEvent)&&(Q.current=!0)}return{onKeyDown(t){var n,r;let a=V.select("open");en.current=!1;let o=t.key.startsWith("Arrow"),s=(n=t.key,r=ev(),h(r,S?n===f.ARROW_LEFT:n===f.ARROW_RIGHT,n===f.ARROW_DOWN)),i=M(t.key,A),u=(I?s:i)||"Enter"===t.key||""===t.key.trim();if(k&&a)return eM(t);if(a||P||!o){if(u){let e=M(t.key,ev());et.current=I&&e?null:t.key}if(I){s&&((0,x.stopEvent)(t),a?(ee.current=eh(),er(t)):e(t));return}i&&(null!=ed.current&&(ee.current=ed.current),(0,x.stopEvent)(t),!a&&P?e(t):eM(t),a&&er(t))}},onFocus(e){V.select("open")&&!k&&(ee.current=-1,er(e))},onPointerDown:n,onPointerEnter:n,onMouseDown:t,onClick:t}},[eM,D,eh,I,er,V,P,A,ev,S,ed,k]),ey=t.useMemo(()=>({...eR,...eN}),[eR,eN]);return t.useMemo(()=>y?{reference:ey,floating:eC,item:ew,trigger:eN}:{},[y,ey,eC,eN,ew])}])},736760,e=>{"use strict";var t=e.i(271645),n=e.i(146376),r=e.i(667865),a=e.i(439957),o=e.i(956789),s=e.i(621082),i=e.i(647554),u=e.i(157940);e.s(["useTypeahead",0,function(e,c){let{listRef:l,elementsRef:d,activeIndex:p,onMatch:f,disabledIndices:m,onTyping:g,enabled:b=!0,resetMs:x=750,selectedIndex:v=null}=c,h="rootStore"in e?e.rootStore:e,M=h.useState("open"),w=(0,a.useTimeout)(),R=t.useRef(""),C=t.useRef(v??p??-1),N=t.useRef(null),y=(0,r.useStableCallback)(e=>{function t(e){let t=d?.current[e];return!(t&&!(0,s.isElementVisible)(t)||t?.matches(":disabled"))&&(null==m||!(0,s.isListIndexDisabled)(o.EMPTY_ARRAY,e,m))}function n(e,r,a=0){if(0===e.length)return -1;let o=(a%e.length+e.length)%e.length,s=r.toLowerCase();for(let n=0;n<e.length;n+=1){let r=(o+n)%e.length,a=e[r];if(a?.toLowerCase().startsWith(s)&&t(r))return r}return -1}let r=l.current;if(R.current.length>0&&" "===e.key&&((0,u.stopEvent)(e),g?.(!0)),R.current.length>0&&" "!==R.current[0]&&-1===n(r,R.current)&&" "!==e.key&&g?.(!1),null==r||1!==e.key.length||e.ctrlKey||e.metaKey||e.altKey)return;M&&" "!==e.key&&((0,u.stopEvent)(e),g?.(!0));let a=""===R.current;a&&(C.current=v??p??-1),r.every((e,n)=>!(e&&t(n))||e[0]?.toLowerCase()!==e[1]?.toLowerCase())&&R.current===e.key&&(R.current="",C.current=N.current),R.current+=e.key,w.start(x,()=>{R.current="",C.current=N.current,g?.(!1)});let i=a?v??p??-1:C.current,c=n(r,R.current,(i??0)+1);-1!==c?(f?.(c),N.current=c):" "!==e.key&&(R.current="",g?.(!1))}),T=(0,r.useStableCallback)(e=>{let t=e.relatedTarget,n=h.select("domReferenceElement"),r=h.select("floatingElement");(0,i.contains)(n,t)||(0,i.contains)(r,t)||(w.clear(),R.current="",C.current=N.current,g?.(!1))});(0,n.useIsoLayoutEffect)(()=>{(M||null===v)&&(w.clear(),N.current=null,""!==R.current&&(R.current=""))},[M,v,w]);let j=t.useMemo(()=>({onKeyDown:y,onBlur:T}),[y,T]);return t.useMemo(()=>b?{reference:j,floating:j}:{},[b,j])}])},348990,e=>{"use strict";var t=e.i(956789),n=e.i(552245),r=e.i(395530);e.s(["CompositeItem",0,function(e){let{render:a,className:o,style:s,state:i=t.EMPTY_OBJECT,props:u=t.EMPTY_ARRAY,refs:c=t.EMPTY_ARRAY,metadata:l,stateAttributesMapping:d,tag:p="div",...f}=e,{compositeProps:m,compositeRef:g}=(0,r.useCompositeItem)({metadata:l});return(0,n.useRenderElement)(p,e,{state:i,ref:[g,...c],props:[m,...u,f],stateAttributesMapping:d})}])},395530,e=>{"use strict";var t=e.i(271645),n=e.i(828918),r=e.i(838452),a=e.i(673553);e.s(["useCompositeItem",0,function(e={}){let{highlightItemOnHover:o,highlightedIndex:s,onHighlightedIndexChange:i}=(0,r.useCompositeRootContext)(),{ref:u,index:c}=(0,a.useCompositeListItem)(e),l=s===c,d=t.useRef(null),p=(0,n.useMergedRefs)(u,d);return{compositeProps:{tabIndex:l?0:-1,onFocus(){i(c)},onMouseMove(){let e=d.current;if(!o||!e)return;let t=e.hasAttribute("disabled")||"true"===e.ariaDisabled;l||t||e.focus()}},compositeRef:p,index:c}}])},53687,e=>{"use strict";var t=e.i(271645),n=e.i(388940),r=e.i(667865),a=e.i(146376),o=e.i(545356),s=e.i(843476);function i(){return new Map}function u(){return new Set}function c(e,t){return e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}e.s(["CompositeList",0,function(e){let{children:l,elementsRef:d,labelsRef:p,onMapChange:f}=e,m=(0,r.useStableCallback)(f),[,g]=t.useState(!1),b=(0,n.useRefWithInit)(u).current,x=(0,n.useRefWithInit)(i).current,v=t.useRef(0),h=t.useRef(!0),M=t.useRef([]),w=t.useRef(null),R=(0,r.useStableCallback)(()=>{h.current||(h.current=!0,g(e=>!e))}),C=(0,r.useStableCallback)((e,t)=>{x.set(e,t),R()}),N=(0,r.useStableCallback)(e=>{x.delete(e),R()}),y=(0,r.useStableCallback)(e=>{let t=new Map;return d.current.length=0,p&&(p.current.length=0),e.forEach(e=>{t.set(e.element,{...e.registration.metadata??{},index:e.index}),d.current[e.index]=e.element,p&&(p.current[e.index]=void 0!==e.registration.label?e.registration.label:e.registration.textRef?.current?.textContent??e.element.textContent)}),v.current=d.current.length,t}),T=(0,r.useStableCallback)(()=>{var e;let t,n,r,a,[o,s]=(e=x,t=new Set,n=[],r=[],e.forEach((e,a)=>{if(!a.isConnected)return;let o=e.index,s={index:o??-1,element:a,registration:e};null===o?r.push(s):o>=0&&(t.add(o),n.push(s))}),a=0,r.sort((e,t)=>c(e.element,t.element)),r.forEach(e=>{for(;t.has(a);)a+=1;e.index=a,n.push(e),a+=1}),t.size>0&&n.sort((e,t)=>e.index-t.index),[n,r.map(e=>e.element)]),i=y(o);!function(e){if(w.current?.disconnect(),w.current=null,"function"!=typeof MutationObserver||e.length<2)return;let t=new MutationObserver(n=>{if(!function(e){for(let t of e)for(let e=0;e<t.removedNodes.length;e+=1)if(t.removedNodes[e].isConnected)return!0;return!1}(n))return;let r=null;for(let n of e)if(n.isConnected){if(r&&c(r,n)>0){t.disconnect(),R();return}r=n}});w.current=t;let n=new Set;for(let t=1;t<e.length;t+=1){let r=function(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}(e[t-1],e[t]);r&&n.add(r)}n.forEach(e=>t.observe(e,{childList:!0}))}(s),M.current=o,h.current=!1,b.forEach(e=>e(i)),m(i)});(0,a.useIsoLayoutEffect)(()=>(h.current||y(M.current),()=>{d.current=[],p&&(p.current=[])}),[d,p,y]),(0,a.useIsoLayoutEffect)(()=>{h.current&&T()}),(0,a.useIsoLayoutEffect)(()=>()=>{w.current?.disconnect(),h.current=!0},[]);let j=(0,r.useStableCallback)(e=>(b.add(e),()=>{b.delete(e)})),E=t.useMemo(()=>({register:C,unregister:N,subscribeMapChange:j,nextIndexRef:v}),[C,N,j,v]);return(0,s.jsx)(o.CompositeListContext.Provider,{value:E,children:l})}])},673553,545356,e=>{"use strict";var t=e.i(271645),n=e.i(146376);let r=t.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function a(){return t.useContext(r)}e.s(["CompositeListContext",0,r,"useCompositeListContext",0,a],545356),e.s(["useCompositeListItem",0,function(e={}){let{guess:r,label:o,metadata:s,textRef:i,index:u}=e,{register:c,unregister:l,subscribeMapChange:d,nextIndexRef:p}=a(),f=t.useRef(-1),[m,g]=t.useState(null==u&&r?()=>{if(-1===f.current){let e=p.current;p.current+=1,f.current=e}return f.current}:-1),b=u??m,x=t.useRef(null),v=t.useCallback(e=>{let t=x.current;t&&l(t),x.current=e,e&&c(e,{metadata:s??null,index:u??null,label:o,textRef:i})},[u,c,l,s,o,i]);return(0,n.useIsoLayoutEffect)(()=>{if(null==u)return d(e=>{let t=x.current?e.get(x.current)?.index:null;null!=t&&g(t)})},[u,d]),{ref:v,index:b}}],673553)},405934,370359,e=>{"use strict";var t=e.i(271645),n=e.i(956789),r=e.i(53687),a=e.i(590803),o=e.i(667865),s=e.i(828918),i=e.i(146376),u=e.i(673327),c=e.i(621082);let l="data-composite-item-active";e.s(["ACTIVE_COMPOSITE_ITEM",0,l],370359);var d=e.i(647554);let p=[];var f=e.i(838452),m=e.i(552245),g=e.i(872855),b=e.i(843476);e.s(["CompositeRoot",0,function(e){let{render:x,className:v,style:h,refs:M=n.EMPTY_ARRAY,props:w=n.EMPTY_ARRAY,state:R=n.EMPTY_OBJECT,stateAttributesMapping:C,highlightedIndex:N,onHighlightedIndexChange:y,orientation:T,grid:j,loopFocus:E,onLoop:I,enableHomeAndEndKeys:S,onMapChange:k,stopEventPropagation:D=!0,rootRef:O,disabledIndices:P,modifierKeys:L,highlightItemOnHover:A=!1,tag:_="div",...F}=e,{props:z,highlightedIndex:W,onHighlightedIndexChange:G,elementsRef:H,onMapChange:V,relayKeyboardEvent:B}=function(e){let{loopFocus:n=!0,orientation:r="both",grid:f,onLoop:m,direction:g,highlightedIndex:b,onHighlightedIndexChange:x,rootRef:v,enableHomeAndEndKeys:h=!1,stopEventPropagation:M,disabledIndices:w,modifierKeys:R=p}=e,[C,N]=t.useState(0),y=null!=f,T=t.useRef(null),j=(0,s.useMergedRefs)(T,v),E=t.useRef([]),I=t.useRef(!1),S=b??C,k=(0,o.useStableCallback)((e,t=!1)=>{if((x??N)(e),t){let t=E.current[e];(0,u.scrollIntoViewIfNeeded)(T.current,t,g,r)}}),D=(0,o.useStableCallback)(e=>{if(0===e.size||I.current)return;I.current=!0;let t=Array.from(e.keys()),n=t.find(e=>e?.hasAttribute(l))??null,a=n?e.get(n)?.index??-1:-1;if(-1!==a)k(a);else if((0,c.isListIndexDisabled)(t,S,w)){let e=(0,c.findNonDisabledListIndex)(t,{disabledIndices:w});(0,c.isIndexOutOfListBounds)(t,e)||k(e)}(0,u.scrollIntoViewIfNeeded)(T.current,n,g,r)});(0,i.useIsoLayoutEffect)(()=>{if(null==w||null!=b||!I.current)return;let e=E.current;if((0,c.isListIndexDisabled)(e,S,w)){let t=(0,c.findNonDisabledListIndex)(e,{disabledIndices:w});(0,c.isIndexOutOfListBounds)(e,t)||k(t)}},[w,b,S,E,k]);let O=(0,o.useStableCallback)((e,t,n)=>m?m(e,t,n,E):n),P=(0,o.useStableCallback)(e=>{let t=e.key===u.HOME||e.key===u.END;if(!u.COMPOSITE_KEYS.has(e.key)||!h&&t||function(e,t){for(let n of u.MODIFIER_KEYS)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}(e,R)||!T.current)return;let o="rtl"===g,s=o?u.ARROW_LEFT:u.ARROW_RIGHT,i=o?u.ARROW_RIGHT:u.ARROW_LEFT,l="vertical"===r?u.ARROW_DOWN:s,p="vertical"===r?u.ARROW_UP:i,b=(0,d.getTarget)(e.nativeEvent);if(null!=b&&(0,u.isNativeInput)(b)&&!(0,a.isElementDisabled)(b)){let t=b.selectionStart,n=b.selectionEnd,r=b.value;if(null==t||e.shiftKey||t!==n||e.key!==p&&t<r.length||e.key!==l&&t>0)return}let x=S,v=(0,c.getMinListIndex)(E,w),C=(0,c.getMaxListIndex)(E,w);null!=f&&(x=f({disabledIndices:w,elementsRef:E,event:e,highlightedIndex:S,loopFocus:n,maxIndex:C,minIndex:v,onLoop:O,orientation:r,rtl:o}));let N="vertical"!==r&&e.key===s||"horizontal"!==r&&e.key===u.ARROW_DOWN,j="vertical"!==r&&e.key===i||"horizontal"!==r&&e.key===u.ARROW_UP;h&&(e.key===u.HOME?x=v:e.key===u.END&&(x=C)),x===S&&(N||j)&&(n&&x===C&&N?(x=v,m&&(x=m(e,S,x,E))):n&&x===v&&j?(x=C,m&&(x=m(e,S,x,E))):x=(0,c.findNonDisabledListIndex)(E.current,{startingIndex:x,decrement:j,disabledIndices:w})),x===S||(0,c.isIndexOutOfListBounds)(E.current,x)||(M&&e.stopPropagation(),(y||t||N||j)&&e.preventDefault(),k(x,!0),queueMicrotask(()=>{E.current[x]?.focus()}))});return{props:{ref:j,onFocus(e){let t=T.current,n=(0,d.getTarget)(e.nativeEvent);t&&null!=n&&(0,u.isNativeInput)(n)&&n.setSelectionRange(0,n.value.length)},onKeyDown:P},highlightedIndex:S,onHighlightedIndexChange:k,elementsRef:E,onMapChange:D,relayKeyboardEvent:P}}({grid:j,loopFocus:E,onLoop:I,orientation:T,highlightedIndex:N,onHighlightedIndexChange:y,rootRef:O,stopEventPropagation:D,enableHomeAndEndKeys:S,direction:(0,g.useDirection)(),disabledIndices:P,modifierKeys:L}),Y=(0,m.useRenderElement)(_,e,{state:R,ref:M,props:[z,...w,F],stateAttributesMapping:C}),K=t.useMemo(()=>({highlightedIndex:W,onHighlightedIndexChange:G,highlightItemOnHover:A,relayKeyboardEvent:B}),[W,G,A,B]);return(0,b.jsx)(f.CompositeRootContext.Provider,{value:K,children:(0,b.jsx)(r.CompositeList,{elementsRef:H,onMapChange:e=>{k?.(e),V(e)},children:Y})})}],405934)},675606,e=>{"use strict";var t=e.i(956789);e.s(["createChangeEventDetails",0,function(e,n,r,a){let o=!1,s=!1,i=a??t.EMPTY_OBJECT;return{reason:e,event:n??new Event("base-ui"),cancel(){o=!0},allowPropagation(){s=!0},get isCanceled(){return o},get isPropagationAllowed(){return s},trigger:r,...i}},"createGenericEventDetails",0,function(e,n,r){let a=r??t.EMPTY_OBJECT;return{reason:e,event:n??new Event("base-ui"),...a}}])},872855,e=>{"use strict";e.i(247167);var t=e.i(271645);let n=t.createContext(void 0);e.s(["useDirection",0,function(){let e=t.useContext(n);return e?.direction??"ltr"}])},56434,e=>{"use strict";e.s(["cancelOpen",0,"cancel-open","chipRemovePress",0,"chip-remove-press","clearPress",0,"clear-press","closePress",0,"close-press","closeWatcher",0,"close-watcher","decrementPress",0,"decrement-press","disabled",0,"disabled","drag",0,"drag","escapeKey",0,"escape-key","focusOut",0,"focus-out","imperativeAction",0,"imperative-action","incrementPress",0,"increment-press","initial",0,"initial","inputBlur",0,"input-blur","inputChange",0,"input-change","inputClear",0,"input-clear","inputPaste",0,"input-paste","inputPress",0,"input-press","itemPress",0,"item-press","keyboard",0,"keyboard","linkPress",0,"link-press","listNavigation",0,"list-navigation","missing",0,"missing","none",0,"none","outsidePress",0,"outside-press","pointer",0,"pointer","scrub",0,"scrub","siblingOpen",0,"sibling-open","swipe",0,"swipe","trackPress",0,"track-press","triggerFocus",0,"trigger-focus","triggerHover",0,"trigger-hover","triggerPress",0,"trigger-press","wheel",0,"wheel","windowResize",0,"window-resize"],216856);var t=e.i(216856);e.s(["REASONS",0,t],56434)},788015,883977,e=>{"use strict";var t=e.i(271645),n=e.i(214553);let r=0,a=n.SafeReact.useId;function o(e,n){if(void 0!==a){let t=a();return e??(n?`${n}-${t}`:t)}return function(e,n="mui"){let[a,o]=t.useState(e),s=e||a;return t.useEffect(()=>{null==a&&(r+=1,o(`${n}-${r}`))},[a,n]),s}(e,n)}e.s(["useId",0,o],883977),e.s(["useBaseUiId",0,function(e){return o(e,"base-ui")}],788015)},652225,e=>{"use strict";e.i(247167);var t=e.i(271645),n=e.i(552245);let r=t.forwardRef(function(e,t){let{className:r,render:a,orientation:o="horizontal",style:s,...i}=e;return(0,n.useRenderElement)("div",e,{state:{orientation:o},ref:t,props:[{role:"separator","aria-orientation":o},i]})});e.s(["Separator",0,r])},96533,e=>{"use strict";e.i(247167);var t=e.i(733332),n=e.i(271645);let r=n.createContext(void 0);e.s(["useToolbarRootContext",0,function(e){let a=n.useContext(r);if(void 0===a&&!e)throw Error((0,t.default)(69));return a}])},264042,e=>{"use strict";var t=e.i(333848),n=e.i(328744);e.s(["isMouseWithinBounds",0,function(e,r){let a=function(e){let r=e.getBoundingClientRect(),a=(0,t.ownerWindow)(e);if(n.platform.env.jsdom)return r;let o=a.getComputedStyle(e,"::before"),s=a.getComputedStyle(e,"::after");if("none"===o.content&&"none"===s.content)return r;let i=parseFloat(o.width)||0,u=parseFloat(o.height)||0,c=parseFloat(s.width)||0,l=parseFloat(s.height)||0,d=Math.max(r.width,i,c),p=Math.max(r.height,u,l),f=d-r.width,m=p-r.height;return{left:r.left-f/2,right:r.right+f/2,top:r.top-m/2,bottom:r.bottom+m/2}}(r);return e.clientX>=a.left-5&&e.clientX<=a.right+5&&e.clientY>=a.top-5&&e.clientY<=a.bottom+5}])},346570,e=>{"use strict";var t=e.i(271645),n=e.i(174080),r=e.i(647554),a=e.i(383976),o=e.i(675606),s=e.i(56434);e.s(["useTriggerFocusGuards",0,function(e,i){let u=t.useRef(null);return{preFocusGuardRef:u,handlePreFocusGuardFocus:function(t){n.flushSync(()=>{e.setOpen(!1,(0,o.createChangeEventDetails)(s.REASONS.focusOut,t.nativeEvent,t.currentTarget))});let r=(0,a.getTabbableBeforeElement)(u.current);r?.focus()},handleFocusTargetFocus:function(t){let u=e.select("positionerElement");if(u&&(0,a.isOutsideEvent)(t,u))e.context.beforeContentFocusGuardRef.current?.focus();else{n.flushSync(()=>{e.setOpen(!1,(0,o.createChangeEventDetails)(s.REASONS.focusOut,t.nativeEvent,t.currentTarget))});let c=(0,a.getTabbableAfterElement)(e.context.triggerFocusTargetRef.current||i.current);for(;null!==c&&(0,r.contains)(u,c);){let e=c;if((c=(0,a.getNextTabbable)(c))===e)break}c?.focus()}}}}])},33383,e=>{"use strict";var t=e.i(271645),n=e.i(108868),r=e.i(145484),a=e.i(146376);e.s(["useAnchoredPopupScrollLock",0,function(e,o,s,i){let[u,c]=t.useState(!1);(0,a.useIsoLayoutEffect)(()=>{if(!e||!o||null==s)return void c(!1);let t=(0,n.ownerDocument)(s).documentElement.clientWidth,r=s.offsetWidth;c(t>0&&r>0&&r>=t-20)},[e,o,s]),(0,r.useScrollLock)(e&&(!o||u),i)}])},590803,e=>{"use strict";e.s(["isElementDisabled",0,function(e){return null==e||e.hasAttribute("disabled")||"true"===e.getAttribute("aria-disabled")}])},951437,e=>{"use strict";e.i(247167);var t=e.i(271645);e.s(["useControlled",0,function({controlled:e,default:n,name:r,state:a="value"}){let{current:o}=t.useRef(void 0!==e),[s,i]=t.useState(n),u=t.useCallback(e=>{o||i(e)},[]);return[o?e:s,u]}])},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},593698,e=>{"use strict";var t=e.i(643957);e.s(["CheckIcon",()=>t.default])},986253,e=>{"use strict";let t=(0,e.i(456420).default)("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);e.s(["default",0,t])},746336,e=>{"use strict";var t=e.i(986253);e.s(["ChevronRightIcon",()=>t.default])},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},95789,e=>{"use strict";var t,n=e.i(843476),r=e.i(874824),a=e.i(271645),o=e.i(689664),s=e.i(508734);e.i(451512);var i=e.i(46420),u=e.i(507447),c=e.i(405934),l=e.i(788015);let d=((t={}).modal="data-modal",t.orientation="data-orientation",t.hasSubmenuOpen="data-has-submenu-open",t);var p=e.i(56434);let f={hasSubmenuOpen:e=>e?{[d.hasSubmenuOpen]:""}:null},m=a.forwardRef(function(e,t){let{orientation:r="horizontal",loopFocus:o=!0,render:s,className:d,modal:p=!0,disabled:m=!1,id:b,style:x,...v}=e,[h,M]=a.useState(null),[w,R]=a.useState(!1),C=(0,l.useBaseUiId)(b),N=a.useRef(null),y=a.useRef(!1),T=a.useMemo(()=>({contentElement:h,setContentElement:M,setHasSubmenuOpen:R,hasSubmenuOpen:w,modal:p,disabled:m,orientation:r,allowMouseUpTriggerRef:y,rootId:C}),[h,w,p,m,r,C]);return(0,n.jsx)(u.MenubarContext.Provider,{value:T,children:(0,n.jsx)(i.FloatingTree,{children:(0,n.jsx)(g,{children:(0,n.jsx)(c.CompositeRoot,{render:s,className:d,style:x,state:{orientation:r,modal:p,hasSubmenuOpen:w},stateAttributesMapping:f,refs:[t,M,N],props:[{role:"menubar",id:C,"aria-orientation":r},v],orientation:r,loopFocus:o,enableHomeAndEndKeys:!0,highlightItemOnHover:w})})})})});function g(e){let t=(0,i.useFloatingNodeId)(),{events:r}=(0,i.useFloatingTree)(),o=(0,u.useMenubarContext)();return a.useEffect(()=>{function e(e){e.nodeId&&e.parentNodeId===t&&(e.open?o.hasSubmenuOpen||o.setHasSubmenuOpen(!0):e.reason!==p.REASONS.siblingOpen&&e.reason!==p.REASONS.listNavigation&&o.setHasSubmenuOpen(!1))}return r.on("menuopenchange",e),()=>{r.off("menuopenchange",e)}},[r,t,o]),(0,n.jsx)(i.FloatingNode,{id:t,children:e.children})}var b=e.i(975157),x=e.i(755146);function v({className:e,...t}){return(0,n.jsx)(m,{"data-slot":"menubar",className:(0,b.cn)("flex h-8 items-center gap-0.5 rounded-lg border p-[3px]",e),...t})}function h({...e}){return(0,n.jsx)(x.DropdownMenu,{"data-slot":"menubar-menu",...e})}function M({className:e,...t}){return(0,n.jsx)(x.DropdownMenuTrigger,{"data-slot":"menubar-trigger",className:(0,b.cn)("flex items-center rounded-sm px-1.5 py-[2px] text-sm font-medium outline-hidden select-none hover:bg-muted aria-expanded:bg-muted",e),...t})}function w({className:e,align:t="start",alignOffset:r=-4,sideOffset:a=8,...o}){return(0,n.jsx)(x.DropdownMenuContent,{"data-slot":"menubar-content",align:t,alignOffset:r,sideOffset:a,className:(0,b.cn)("min-w-36 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",e),...o})}function R({className:e,inset:t,variant:r="default",...a}){return(0,n.jsx)(x.DropdownMenuItem,{"data-slot":"menubar-item","data-inset":t,"data-variant":r,className:(0,b.cn)("group/menubar-item gap-1.5 rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive!",e),...a})}function C({className:e,...t}){return(0,n.jsx)(x.DropdownMenuSeparator,{"data-slot":"menubar-separator",className:(0,b.cn)("-mx-1 my-1 h-px bg-border",e),...t})}function N({className:e,...t}){return(0,n.jsx)(x.DropdownMenuShortcut,{"data-slot":"menubar-shortcut",className:(0,b.cn)("ml-auto text-xs tracking-widest text-muted-foreground group-focus/menubar-item:text-accent-foreground",e),...t})}function y({code:e,language:t="tsx"}){let[r,i]=(0,a.useState)(!1);return(0,n.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,n.jsx)("div",{className:"absolute right-4 top-4",children:(0,n.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":r?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:r?(0,n.jsx)(o.Check,{className:"h-4 w-4 text-emerald-500"}):(0,n.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,n.jsx)("pre",{className:"overflow-x-auto",children:(0,n.jsx)("code",{className:"text-foreground/80",children:e})})]})}function T(){return(0,n.jsxs)(v,{children:[(0,n.jsxs)(h,{children:[(0,n.jsx)(M,{children:"File"}),(0,n.jsxs)(w,{children:[(0,n.jsxs)(R,{children:["New Tab ",(0,n.jsx)(N,{children:"⌘T"})]}),(0,n.jsxs)(R,{children:["New Window ",(0,n.jsx)(N,{children:"⌘N"})]}),(0,n.jsx)(C,{}),(0,n.jsx)(R,{children:"Print..."})]})]}),(0,n.jsxs)(h,{children:[(0,n.jsx)(M,{children:"Edit"}),(0,n.jsxs)(w,{children:[(0,n.jsxs)(R,{children:["Undo ",(0,n.jsx)(N,{children:"⌘Z"})]}),(0,n.jsxs)(R,{children:["Redo ",(0,n.jsx)(N,{children:"⇧⌘Z"})]})]})]})]})}e.i(593698),e.s(["default",0,function(){let e=`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New Tab</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,t=`// Types & Utility Definition for Menubar
import { type VariantProps } from "class-variance-authority";

export interface menubarConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type menubarState = "idle" | "loading" | "success" | "error";

export function handlemenubarState(state: menubarState): boolean {
  return state === "success";
}`,a=`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New Tab</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,o=`// Vanilla JavaScript Helper for Menubar
export const defaultmenubarConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Menubar action triggered", event);
  },
};

export function checkmenubarReady(config = defaultmenubarConfig) {
  return !config.disabled;
}`,s=`"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar"

import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CheckIcon } from "lucide-react"

function Menubar({ className, ...props }: MenubarPrimitive.Props) {
  return (
    <MenubarPrimitive
      data-slot="menubar"
      className={cn(
        "flex h-8 items-center gap-0.5 rounded-lg border p-[3px]",
        className
      )}
      {...props}
    />
  )
}

function MenubarMenu({ ...props }: React.ComponentProps<typeof DropdownMenu>) {
  return <DropdownMenu data-slot="menubar-menu" {...props} />
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuGroup>) {
  return <DropdownMenuGroup data-slot="menubar-group" {...props} />
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPortal>) {
  return <DropdownMenuPortal data-slot="menubar-portal" {...props} />
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuTrigger>) {
  return (
    <DropdownMenuTrigger
      data-slot="menubar-trigger"
      className={cn(
        "flex items-center rounded-sm px-1.5 py-[2px] text-sm font-medium outline-hidden select-none hover:bg-muted aria-expanded:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function MenubarContent({
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="menubar-content"
      align={align}
      alignOffset={alignOffset}
      sideOffset={sideOffset}
      className={cn("min-w-36 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95", className )}
      {...props}
    />
  )
}

function MenubarItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuItem>) {
  return (
    <DropdownMenuItem
      data-slot="menubar-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/menubar-item gap-1.5 rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:opacity-50 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive!",
        className
      )}
      {...props}
    />
  )
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-1.5 pl-7 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4">
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon
          />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuRadioGroup>) {
  return <DropdownMenuRadioGroup data-slot="menubar-radio-group" {...props} />
}

function MenubarRadioItem({
  className,
  children,
  inset,
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menubar-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-1.5 pl-7 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4">
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon
          />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function MenubarLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuLabel> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuLabel
      data-slot="menubar-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-sm font-medium data-inset:pl-7",
        className
      )}
      {...props}
    />
  )
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuSeparator>) {
  return (
    <DropdownMenuSeparator
      data-slot="menubar-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function MenubarShortcut({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuShortcut>) {
  return (
    <DropdownMenuShortcut
      data-slot="menubar-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/menubar-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

function MenubarSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuSub>) {
  return <DropdownMenuSub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuSubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuSubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset}
      className={cn(
        "gap-1.5 rounded-md px-1.5 py-1 text-sm focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuSubContent>) {
  return (
    <DropdownMenuSubContent
      data-slot="menubar-sub-content"
      className={cn("min-w-32 rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className )}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
}
`;return(0,n.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,n.jsxs)("div",{className:"space-y-2",children:[(0,n.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Menubar"}),(0,n.jsx)("p",{className:"text-lg text-muted-foreground",children:"A visually persistent menu common in desktop applications."})]}),(0,n.jsx)("div",{className:"space-y-4",children:(0,n.jsxs)(r.Tabs,{defaultValue:"base",className:"w-full",children:[(0,n.jsx)("div",{className:"border-b",children:(0,n.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,n.jsx)(r.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,n.jsx)(r.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,n.jsx)(r.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,n.jsx)(r.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,n.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,n.jsx)(T,{})})}),(0,n.jsx)(r.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,n.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,n.jsx)(T,{})})}),(0,n.jsx)(r.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,n.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,n.jsx)(T,{})})})]})}),(0,n.jsxs)("div",{className:"space-y-4",children:[(0,n.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,n.jsxs)(r.Tabs,{defaultValue:"command",className:"w-full",children:[(0,n.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,n.jsx)(r.TabsTrigger,{value:"command",children:"Command"}),(0,n.jsx)(r.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,n.jsx)(r.TabsContent,{value:"command",className:"mt-4",children:(0,n.jsxs)(r.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,n.jsx)("div",{className:"border-b",children:(0,n.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,n.jsx)(r.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,n.jsx)(r.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,n.jsx)(r.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,n.jsx)(r.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,n.jsx)(r.TabsContent,{value:"pnpm",className:"mt-4",children:(0,n.jsx)(y,{code:"pnpm dlx @alvinahmad/ui add menubar",language:"bash"})}),(0,n.jsx)(r.TabsContent,{value:"npm",className:"mt-4",children:(0,n.jsx)(y,{code:"npx @alvinahmad/ui add menubar",language:"bash"})}),(0,n.jsx)(r.TabsContent,{value:"yarn",className:"mt-4",children:(0,n.jsx)(y,{code:"npx @alvinahmad/ui add menubar",language:"bash"})}),(0,n.jsx)(r.TabsContent,{value:"bun",className:"mt-4",children:(0,n.jsx)(y,{code:"bunx @alvinahmad/ui add menubar",language:"bash"})})]})}),(0,n.jsxs)(r.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,n.jsxs)("div",{className:"space-y-2",children:[(0,n.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,n.jsx)(y,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,n.jsxs)("div",{className:"space-y-2",children:[(0,n.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,n.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/menubar.tsx"}),":"]}),(0,n.jsx)(y,{code:s,language:"tsx"})]})]})]})]}),(0,n.jsxs)("div",{className:"space-y-4",children:[(0,n.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,n.jsxs)(r.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,n.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,n.jsx)(r.TabsTrigger,{value:"tsx",children:".tsx"}),(0,n.jsx)(r.TabsTrigger,{value:"ts",children:".ts"}),(0,n.jsx)(r.TabsTrigger,{value:"jsx",children:".jsx"}),(0,n.jsx)(r.TabsTrigger,{value:"js",children:".js"})]}),(0,n.jsx)(r.TabsContent,{value:"tsx",className:"mt-4",children:(0,n.jsx)(y,{code:e,language:"tsx"})}),(0,n.jsx)(r.TabsContent,{value:"ts",className:"mt-4",children:(0,n.jsx)(y,{code:t,language:"ts"})}),(0,n.jsx)(r.TabsContent,{value:"jsx",className:"mt-4",children:(0,n.jsx)(y,{code:a,language:"jsx"})}),(0,n.jsx)(r.TabsContent,{value:"js",className:"mt-4",children:(0,n.jsx)(y,{code:o,language:"js"})})]})]})]})}],95789)},874824,e=>{"use strict";var t=e.i(843476),n=e.i(271645),r=e.i(975157);let a=n.createContext(void 0);function o(){let e=n.useContext(a);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:o,className:s,...i}){let[u,c]=n.useState(e||"");return(0,t.jsx)(a.Provider,{value:{activeTab:u,setActiveTab:c},children:(0,t.jsx)("div",{className:(0,r.cn)("w-full",s),...i,children:o})})},"TabsContent",0,function({value:e,children:n,className:a,...s}){let{activeTab:i}=o(),u=i===e;return u?(0,t.jsx)("div",{role:"tabpanel","data-state":u?"active":"inactive",className:(0,r.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",a),...s,children:n}):null},"TabsList",0,function({children:e,className:n,...a}){return(0,t.jsx)("div",{className:(0,r.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",n),...a,children:e})},"TabsTrigger",0,function({value:e,children:n,className:a,...s}){let{activeTab:i,setActiveTab:u}=o(),c=i===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":c,"data-state":c?"active":"inactive",onClick:()=>u(e),className:(0,r.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",c?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",a),...s,children:n})}])},755146,e=>{"use strict";var t=e.i(843476),n=e.i(451512),r=e.i(975157),a=e.i(746336),o=e.i(593698);function s({align:e="start",alignOffset:a=0,side:o="bottom",sideOffset:i=4,className:u,onCloseAutoFocus:c,...l}){return(0,t.jsx)(n.Menu.Portal,{children:(0,t.jsx)(n.Menu.Positioner,{className:"isolate z-50 outline-none",align:e,alignOffset:a,side:o,sideOffset:i,children:(0,t.jsx)(n.Menu.Popup,{"data-slot":"dropdown-menu-content",className:(0,r.cn)("z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95",u),...l})})})}e.s(["DropdownMenu",0,function({...e}){return(0,t.jsx)(n.Menu.Root,{"data-slot":"dropdown-menu",...e})},"DropdownMenuCheckboxItem",0,function({className:e,children:a,checked:s,inset:i,...u}){return(0,t.jsxs)(n.Menu.CheckboxItem,{"data-slot":"dropdown-menu-checkbox-item","data-inset":i,className:(0,r.cn)("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",e),checked:s,...u,children:[(0,t.jsx)("span",{className:"pointer-events-none absolute right-2 flex items-center justify-center","data-slot":"dropdown-menu-checkbox-item-indicator",children:(0,t.jsx)(n.Menu.CheckboxItemIndicator,{children:(0,t.jsx)(o.CheckIcon,{})})}),a]})},"DropdownMenuContent",0,s,"DropdownMenuGroup",0,function({...e}){return(0,t.jsx)(n.Menu.Group,{"data-slot":"dropdown-menu-group",...e})},"DropdownMenuItem",0,function({className:e,inset:a,variant:o="default",...s}){return(0,t.jsx)(n.Menu.Item,{"data-slot":"dropdown-menu-item","data-inset":a,"data-variant":o,className:(0,r.cn)("group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive",e),...s})},"DropdownMenuLabel",0,function({className:e,inset:a,...o}){return(0,t.jsx)(n.Menu.GroupLabel,{"data-slot":"dropdown-menu-label","data-inset":a,className:(0,r.cn)("px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",e),...o})},"DropdownMenuPortal",0,function({...e}){return(0,t.jsx)(n.Menu.Portal,{"data-slot":"dropdown-menu-portal",...e})},"DropdownMenuRadioGroup",0,function({...e}){return(0,t.jsx)(n.Menu.RadioGroup,{"data-slot":"dropdown-menu-radio-group",...e})},"DropdownMenuRadioItem",0,function({className:e,children:a,inset:s,...i}){return(0,t.jsxs)(n.Menu.RadioItem,{"data-slot":"dropdown-menu-radio-item","data-inset":s,className:(0,r.cn)("relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",e),...i,children:[(0,t.jsx)("span",{className:"pointer-events-none absolute right-2 flex items-center justify-center","data-slot":"dropdown-menu-radio-item-indicator",children:(0,t.jsx)(n.Menu.RadioItemIndicator,{children:(0,t.jsx)(o.CheckIcon,{})})}),a]})},"DropdownMenuSeparator",0,function({className:e,...a}){return(0,t.jsx)(n.Menu.Separator,{"data-slot":"dropdown-menu-separator",className:(0,r.cn)("-mx-1 my-1 h-px bg-border",e),...a})},"DropdownMenuShortcut",0,function({className:e,...n}){return(0,t.jsx)("span",{"data-slot":"dropdown-menu-shortcut",className:(0,r.cn)("ml-auto text-xs tracking-widest text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground",e),...n})},"DropdownMenuSub",0,function({...e}){return(0,t.jsx)(n.Menu.SubmenuRoot,{"data-slot":"dropdown-menu-sub",...e})},"DropdownMenuSubContent",0,function({align:e="start",alignOffset:n=-3,side:a="right",sideOffset:o=0,className:i,...u}){return(0,t.jsx)(s,{"data-slot":"dropdown-menu-sub-content",className:(0,r.cn)("w-auto min-w-[96px] rounded-lg bg-popover p-1 text-popover-foreground shadow-lg ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",i),align:e,alignOffset:n,side:a,sideOffset:o,...u})},"DropdownMenuSubTrigger",0,function({className:e,inset:o,children:s,...i}){return(0,t.jsxs)(n.Menu.SubmenuTrigger,{"data-slot":"dropdown-menu-sub-trigger","data-inset":o,className:(0,r.cn)("flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-popup-open:bg-accent data-popup-open:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",e),...i,children:[s,(0,t.jsx)(a.ChevronRightIcon,{className:"ml-auto"})]})},"DropdownMenuTrigger",0,function({asChild:e,...r}){return(0,t.jsx)(n.Menu.Trigger,{"data-slot":"dropdown-menu-trigger",...r})}])}]);