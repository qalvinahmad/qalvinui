(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,62200,e=>{"use strict";var t,n,a=e.i(843476),i=e.i(874824),o=e.i(271645),r=e.i(689664),s=e.i(508734);e.s([],655725),e.i(655725);var l=e.i(229315),u=e.i(951437),d=e.i(667865),c=e.i(146376),g=e.i(108868),p=e.i(46420),m=e.i(647554),f=e.i(552245),v=e.i(733332);let h=o.createContext(void 0);function b(e){let t=o.useContext(h);if(void 0===t&&!e)throw Error((0,v.default)(41));return t}let x=o.createContext(void 0);function N(){return o.useContext(x)}var y=e.i(137584),w=e.i(223910),j=e.i(56434);let P=((t={}).availableWidth="--available-width",t.availableHeight="--available-height",t.anchorWidth="--anchor-width",t.anchorHeight="--anchor-height",t.transformOrigin="--transform-origin",t.positionerWidth="--positioner-width",t.positionerHeight="--positioner-height",t),C=((n={}).popupWidth="--popup-width",n.popupHeight="--popup-height",n);function M(e,t,n,a){e.style.setProperty(C.popupWidth,`${n}px`),e.style.setProperty(C.popupHeight,`${a}px`),t.style.setProperty(P.positionerWidth,`${n}px`),t.style.setProperty(P.positionerHeight,`${a}px`)}let T=new Set([j.REASONS.triggerHover,j.REASONS.outsidePress,j.REASONS.focusOut]),E=o.forwardRef(function(e,t){let{defaultValue:n=null,value:i,onValueChange:r,actionsRef:s,delay:f=50,closeDelay:v=50,orientation:x="horizontal",onOpenChangeComplete:N}=e,C=null!=(0,p.useFloatingParentNodeId)(),E=b(!0),[S,k]=(0,u.useControlled)({controlled:i,default:n,name:"NavigationMenu",state:"value"}),O=null!=S,I=o.useRef(void 0),A=o.useRef(null),[L,D]=o.useState(null),[F,H]=o.useState(null),[z,W]=o.useState(null),[V,B]=o.useState(null),[$,_]=o.useState(null),[U,q]=o.useState(void 0),[K,Y]=o.useState(!1),G=o.useRef(null),J=o.useRef(null),Q=o.useRef(null),X=o.useRef(null),Z=o.useRef(null),ee=o.useRef(null),et=o.useRef({abortController:null,owner:null}),{mounted:en,setMounted:ea,transitionStatus:ei}=(0,w.useTransitionStatus)(O);(0,c.useIsoLayoutEffect)(()=>{let e,t;if(O||!L||!F)return;let n=(e=parseFloat(L.style.getPropertyValue(P.positionerWidth))||0,t=parseFloat(L.style.getPropertyValue(P.positionerHeight))||0,e<=0||t<=0?null:{width:e,height:t});n&&M(F,L,n.width,n.height)},[O,F,L]),o.useEffect(()=>{Y(!1)},[S]);let eo=(0,d.useStableCallback)((e,t)=>{null==e&&(I.current=t.reason),e!==S&&r?.(e,t),!t.isCanceled&&(null==e&&(_(null),q(void 0)),k(e),C&&null==e&&t.reason===j.REASONS.linkPress&&E&&E.setValue(null,t))}),er=(0,d.useStableCallback)(()=>{let e=(0,g.ownerDocument)(A.current),t=(0,m.activeElement)(e);!(I.current&&T.has(I.current))&&(0,l.isHTMLElement)(G.current)&&(t===(0,g.ownerDocument)(F).body||(0,m.contains)(F,t))&&F&&(G.current.focus({preventScroll:!0}),G.current=void 0),ea(!1),N?.(!1),_(null),q(void 0),J.current=null,I.current=void 0});o.useImperativeHandle(s,()=>({unmount:er}),[er]),(0,y.useOpenChangeComplete)({enabled:!s,open:O,ref:{current:F},onComplete(){O||er()}}),(0,y.useOpenChangeComplete)({enabled:!s,open:O,ref:{current:V},onComplete(){O||er()}});let es=O?$:null,el=o.useMemo(()=>({open:O,value:S,setValue:eo,mounted:en,transitionStatus:ei,positionerElement:L,setPositionerElement:D,popupElement:F,setPopupElement:H,viewportElement:z,setViewportElement:W,viewportTargetElement:V,setViewportTargetElement:B,activationDirection:es,setActivationDirection:_,floatingRootContext:U,setFloatingRootContext:q,currentContentRef:J,nested:C,rootRef:A,beforeInsideRef:Q,afterInsideRef:X,beforeOutsideRef:Z,afterOutsideRef:ee,prevTriggerElementRef:G,popupAutoSizeResetRef:et,delay:f,closeDelay:v,orientation:x,viewportInert:K,setViewportInert:Y}),[O,S,eo,en,ei,L,F,z,V,es,U,C,f,v,x,K]),eu=(0,a.jsx)(h.Provider,{value:el,children:(0,a.jsx)(R,{componentProps:e,forwardedRef:t,children:e.children})});return C?eu:(0,a.jsx)(p.FloatingTree,{children:eu})});function R(e){let{className:t,render:n,defaultValue:i,value:o,onValueChange:r,actionsRef:s,delay:l,closeDelay:u,orientation:d,onOpenChangeComplete:c,style:g,...m}=e.componentProps,v=(0,p.useFloatingNodeId)(),{rootRef:h,nested:N,open:y}=b(),w=(0,f.useRenderElement)(N?"div":"nav",e.componentProps,{state:{open:y,nested:N},ref:[e.forwardedRef,h],props:m});return(0,a.jsx)(x.Provider,{value:v,children:(0,a.jsx)(p.FloatingNode,{id:v,children:w})})}var S=e.i(956789),k=e.i(17989),O=e.i(431157),I=e.i(405934);let A="data-base-ui-navigation-menu-trigger",L=o.createContext(void 0);var D=e.i(984806);let F=o.forwardRef(function(e,t){let{render:n,className:i,style:r,...s}=e,l=N(),{orientation:u,open:d,floatingRootContext:c,positionerElement:g,value:p,closeDelay:v,viewportElement:h,nested:x}=b(),y=o.useMemo(()=>(0,D.getEmptyRootContext)(),[]),w=c||y;(0,O.useHoverFloatingInteraction)(w,{enabled:!!c&&(null!=g||null!=h||null==p),closeDelay:v,nodeId:l});let j=(0,k.useDismiss)(w,{enabled:null!=g||null==p,outsidePressEvent:"intentional",outsidePress(e){let t=(0,m.getTarget)(e);return null===t?.closest(`[${A}]`)}}),P=c?j:void 0,C={open:d},M=x?S.EMPTY_OBJECT:{onKeyDown(e){("horizontal"===u&&("ArrowLeft"===e.key||"ArrowRight"===e.key)||"vertical"===u&&("ArrowUp"===e.key||"ArrowDown"===e.key))&&e.stopPropagation()}},T=[P?.floating||S.EMPTY_OBJECT,M,s],E=(0,f.useRenderElement)("ul",e,{state:C,ref:t,props:T,enabled:x});return x?(0,a.jsx)(L.Provider,{value:P,children:E}):(0,a.jsx)(L.Provider,{value:P,children:(0,a.jsx)(I.CompositeRoot,{render:n,className:i,style:r,state:C,refs:[t],props:T,loopFocus:!1,orientation:u,tag:"ul"})})}),H=o.createContext(void 0);function z(){let e=o.useContext(H);if(!e)throw Error((0,v.default)(39));return e}var W=e.i(788015);let V=o.forwardRef(function(e,t){let{render:n,className:i,style:r,value:s,...l}=e,u=(0,W.useBaseUiId)(),d=s??u,c=(0,f.useRenderElement)("li",e,{ref:t,props:l}),g=o.useMemo(()=>({value:d}),[d]);return(0,a.jsx)(H.Provider,{value:g,children:c})});var B=e.i(174080),$=e.i(144394),_=e.i(209407),U=e.i(405005);let q={...U.popupStateMapping,..._.transitionStatusMapping,activationDirection:e=>e?{"data-activation-direction":e}:null},K=o.forwardRef(function(e,t){let{render:n,className:i,style:r,keepMounted:s=!1,...l}=e,{mounted:u,viewportElement:g,value:f,activationDirection:v,currentContentRef:h,viewportTargetElement:x}=b(),{value:j}=z(),P=N(),C=u&&f===j,M=o.useRef(null),[T,E]=o.useState(!1),[R,k]=o.useState(!1),{mounted:O,setMounted:A,transitionStatus:L}=(0,w.useTransitionStatus)(C);O&&!u&&A(!1),(0,y.useOpenChangeComplete)({ref:M,open:C,onComplete(){C||A(!1)}}),(0,c.useIsoLayoutEffect)(()=>{C&&M.current&&(h.current=M.current)},[C,h]);let D={open:C,transitionStatus:L,activationDirection:v},F=(0,d.useStableCallback)(e=>{e&&C&&(h.current=e)}),H={onFocus(e){let t=(0,m.getTarget)(e.nativeEvent);t?.hasAttribute("data-base-ui-focus-guard")||k(!0)},onBlur(e){(0,m.contains)(e.currentTarget,e.relatedTarget)||k(!1)}},W=!C&&O?{style:{position:"absolute",top:0,left:0},inert:(0,$.inertValue)(!R),...H}:H,V=x||g,_=s&&!O,U=s&&!V&&!T;return(s&&V&&!T&&E(!0),U)?(0,a.jsx)(I.CompositeRoot,{render:n,className:i,style:r,state:D,refs:[t],props:[W,{hidden:!0},l],stateAttributesMapping:q}):V&&(O||s)?B.createPortal((0,a.jsx)(p.FloatingNode,{id:P,children:(0,a.jsx)(I.CompositeRoot,{render:n,className:i,style:r,state:D,refs:[t,M,F],props:[W,_?{hidden:!0}:S.EMPTY_OBJECT,l],stateAttributesMapping:q})}),V):null});var Y=e.i(574735),G=e.i(333848),J=e.i(439957),Q=e.i(708445),X=e.i(446265),Z=e.i(650316),ee=e.i(385689),et=e.i(265858),en=e.i(872135),ea=e.i(673752),ei=e.i(383976),eo=e.i(157940),er=e.i(675606),es=e.i(638396),el=e.i(152535),eu=e.i(958408);function ed({currentTarget:e,relatedTarget:t},n){let{popupElement:a,rootRef:i,tree:o,nodeId:r}=n,s=!!o&&(0,eu.getNodeChildren)(o.nodesRef.current,r).some(e=>(0,m.contains)(e.context?.elements.floating,t));return a?!(0,m.contains)(a,e)&&!(0,m.contains)(a,t)&&!(0,m.contains)(i.current,t)&&!s:!(0,m.contains)(i.current,t)&&!s}var ec=e.i(348990),eg=e.i(540886),ep=e.i(222640),em=e.i(73364),ef=e.i(176782),ev=e.i(872855);let eh={width:0,height:0},eb=o.forwardRef(function(e,t){let{render:n,className:i,style:r,nativeButton:s=!0,disabled:l,...u}=e,{value:g,setValue:f,mounted:v,open:h,positionerElement:x,setActivationDirection:y,setFloatingRootContext:w,popupElement:T,viewportElement:E,transitionStatus:R,rootRef:k,beforeOutsideRef:O,afterOutsideRef:I,afterInsideRef:D,beforeInsideRef:F,prevTriggerElementRef:H,popupAutoSizeResetRef:W,currentContentRef:V,delay:$,closeDelay:q,orientation:K,setViewportInert:eu,nested:eb}=b(),{value:ex}=z(),eN=N(),ey=(0,p.useFloatingTree)(),ew=o.useContext(L),ej=(0,ev.useDirection)(),eP=(0,J.useTimeout)(),eC=(0,Q.useAnimationFrame)(),eM=(0,Q.useAnimationFrame)(),eT=(0,Q.useAnimationFrame)(),eE=(0,Q.useAnimationFrame)(),[eR,eS]=o.useState(null),[ek,eO]=o.useState(!0),[eI,eA]=o.useState(""),eL=o.useRef(null),eD=o.useRef(!1),eF=o.useRef(eh),eH=o.useRef(!1),ez=h&&g===ex,eW=(0,X.useValueAsRef)(ez),eV=(null!=x||null==g)&&!l,eB=x||E,e$=(null!=eB||null==g)&&!l,e_=(0,ep.useAnimationsFinished)(T),eU=o.useCallback(e=>{eL.current=e,eS(e)},[]),eq=(0,d.useStableCallback)((e=!1)=>{(e||W.current.owner===ex)&&(W.current.abortController?.abort(),W.current.abortController=null,W.current.owner=null)});function eK(e){e.style.setProperty(C.popupWidth,"auto"),e.style.setProperty(C.popupHeight,"auto")}function eY(e,t){e.style.removeProperty(C.popupWidth),e.style.removeProperty(C.popupHeight),t.style.removeProperty(P.positionerWidth),t.style.removeProperty(P.positionerHeight)}function eG(e){eq(!0);let t=new AbortController;W.current.abortController=t,W.current.owner=ex,e_(()=>{W.current.abortController=null,W.current.owner=null,eK(e)},t.signal)}(0,c.useIsoLayoutEffect)(()=>{ez||(eM.cancel(),eE.cancel(),eq())},[ez,eM,eE,eq]);let eJ=(0,d.useStableCallback)((e,t,n,a)=>{eq(!0),eY(e,t);let{width:i,height:o}=(0,em.getCssDimensions)(e),r=i||eF.current.width,s=o||eF.current.height;(0===a||0===n)&&(n=r,a=s),e.style.setProperty(C.popupWidth,`${n}px`),e.style.setProperty(C.popupHeight,`${a}px`),t.style.setProperty(P.positionerWidth,`${r}px`),t.style.setProperty(P.positionerHeight,`${s}px`),eE.request(()=>{eW.current&&(e.style.setProperty(C.popupWidth,`${r}px`),e.style.setProperty(C.popupHeight,`${s}px`),eG(e))})}),eQ=(0,d.useStableCallback)((e,t,n,a)=>{eE.cancel(),eM.cancel(),eq(!0),0!==n&&0!==a&&(M(e,t,n,a),eM.request(()=>{eM.request(()=>{eY(e,t);let{width:i,height:o}=(0,em.getCssDimensions)(e),r=i||n,s=o||a;M(e,t,n,a),eE.request(()=>{eW.current&&(M(e,t,r,s),eG(e))})})}))}),eX=(0,d.useStableCallback)((e,t)=>{eE.cancel(),eq(!0),eY(e,t);let{width:n,height:a}=(0,em.getCssDimensions)(e);0!==n&&0!==a&&(eF.current={width:n,height:a},eK(e),t.style.setProperty(P.positionerWidth,`${n}px`),t.style.setProperty(P.positionerHeight,`${a}px`))}),eZ=(0,d.useStableCallback)(e=>{let t=e.style.getPropertyValue(C.popupWidth),n=e.style.getPropertyValue(C.popupHeight);return""===t||"auto"===t||""===n||"auto"===n?{size:eF.current,syncPositioner:!1}:{size:{width:e.offsetWidth||eF.current.width,height:e.offsetHeight||eF.current.height},syncPositioner:!0}});o.useEffect(()=>{h||(eP.clear(),eM.cancel(),eT.cancel(),eE.cancel(),eq(!0),eH.current=!1,eA(""))},[eP,h,eM,eT,eE,eq]),o.useEffect(()=>{v||(eF.current=eh)},[v]),(0,c.useIsoLayoutEffect)(()=>{if(!T||"function"!=typeof ResizeObserver)return;let e=new ResizeObserver(()=>{eF.current={width:T.offsetWidth,height:T.offsetHeight}});return e.observe(T),()=>{e.disconnect()}},[T]),o.useEffect(()=>{if(!h||!ez||!T||!x)return;let e=(0,G.ownerWindow)(x),t=(0,Y.addEventListener)(e,"resize",function(){eT.cancel(),eT.request(()=>eX(T,x))});return()=>{eT.cancel(),t()}},[h,ez,T,x,eT,eX]),o.useEffect(()=>{let e=V.current;if(!e||!T||!x||!ez||"function"!=typeof MutationObserver)return;let t=new MutationObserver(()=>{if("starting"===R||T.hasAttribute(_.TransitionStatusDataAttributes.startingStyle))return void eX(T,x);let{size:e,syncPositioner:t}=eZ(T);t?eQ(T,x,e.width,e.height):eJ(T,x,e.width,e.height)});return t.observe(e,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]}),()=>{t.disconnect()}},[V,T,x,ez,R,eZ,eQ,eJ,eX]),o.useEffect(()=>(ez&&h&&T&&eD.current&&(eD.current=!1,eC.request(()=>{O.current?.focus()})),()=>{eC.cancel()}),[O,eC,ez,h,T]),(0,c.useIsoLayoutEffect)(()=>{if(eW.current&&h&&T&&x){if(eH.current){eH.current=!1;return}let{width:e,height:t}=(0,em.getCssDimensions)(T);eJ(T,x,e,t)}},[V,eJ,eW,h,T,x,R]);let e0=(0,et.useFloatingRootContext)({open:h,onOpenChange:function(e,t){let n=t.reason===j.REASONS.triggerHover;function a(){n&&(eO(!0),eP.clear(),eP.start(es.PATIENT_CLICK_THRESHOLD,()=>{eO(!1)})),e?f(ex,t):(f(null,t),eA(""))}eV&&("touch"!==eI||!n)&&(e||g===ex)&&(n?B.flushSync(a):a())},elements:{reference:eR,floating:eB}}),e1=(0,ea.useHoverInteractionSharedState)(e0),e5="touch"!==eI;o.useEffect(()=>(h||(e0.context.dataRef.current.openEvent=void 0,e1.pointerType=void 0,e1.interactedInside=!1,e1.restTimeoutPending=!1,e1.openChangeTimeout.clear(),e1.restTimeout.clear()),()=>{(0,ea.clearSafePolygonPointerEventsMutation)(e1)}),[e0,e1,h]);let e2=(0,d.useStableCallback)(()=>eb&&!x&&eL.current&&eB?function(e,t,n){let a,i,o,r,s,l,u,d;return{placement:(a=e.getBoundingClientRect(),i=t.getBoundingClientRect(),o=a.left+a.width/2,r=a.top+a.height/2,s=i.left+i.width/2,l=i.top+i.height/2,Math.abs(u=s-o)>=Math.abs(d=l-r)?u>=0?"right":"left":d>=0?"bottom":"top"),elements:{domReference:e,floating:t},nodeId:n}}(eL.current,eB,eN):null);function e4(){return eb&&x?null:eL.current?.closest("ul")??null}let e3=(0,en.useHoverReferenceInteraction)(e0,{enabled:e$,move:!1,handleClose:(0,Z.safePolygon)({blockPointerEvents:e5,getScope:e4}),restMs:v&&x?0:$,delay:{close:q},triggerElementRef:eL,getHandleCloseContext:e2}),e6=o.useMemo(()=>e3?{reference:e3}:void 0,[e3]),e8=(0,ee.useClick)(e0,{enabled:eV,stickIfOpen:ek,toggle:ez}),e7=o.useMemo(()=>(0,ef.mergeProps)(e8.reference,e6?.reference),[e8.reference,e6]);function e9(e){B.flushSync(()=>{let t=e.currentTarget,n=H.current?.getBoundingClientRect();if(v&&n&&eR){let e=eR.getBoundingClientRect(),t=e.left>n.left,a=e.top>n.top;"horizontal"===K&&e.left!==n.left?y(t?"right":"left"):"vertical"===K&&e.top!==n.top&&y(a?"down":"up")}if("click"!==e.type&&null!=g&&(e0.context.dataRef.current.openEvent=void 0),("touch"!==eI||"click"===e.type)&&(null!=g&&"keydown"!==e.type&&f(ex,(0,er.createChangeEventDetails)("mouseenter"===e.type?j.REASONS.triggerHover:j.REASONS.triggerPress,e.nativeEvent)),"mouseenter"===e.type&&e5&&(!eb||!x)&&eB)){let e=()=>{let e=e4()??t.ownerDocument.body;(0,ea.applySafePolygonPointerEventsMutation)(e1,{scopeElement:e,referenceElement:t,floatingElement:eB})};null!=g&&g!==ex?queueMicrotask(e):e()}})}(0,c.useIsoLayoutEffect)(()=>{ez&&(w(e0),H.current=eR)},[ez,e0,w,H,eR]);let te=(0,d.useStableCallback)(e=>{if(l)return;if(!T||!x)return void e9(e);let{width:t,height:n}=(0,em.getCssDimensions)(T),a=null!=g&&g!==ex&&("click"===e.type||"touch"!==eI);e9(e),a&&(eH.current=!0),eJ(T,x,t,n)});function tt(e){eA(e.pointerType)}let tn={tabIndex:0,onMouseEnter:te,onClick:te,onPointerEnter:tt,onPointerDown:function(e){tt(e),(0,ea.clearSafePolygonPointerEventsMutation)(e1)},"aria-expanded":ez,"aria-controls":ez?T?.id:void 0,[A]:"",onFocus(){ez&&eu(!1)},onMouseMove(){eD.current=!1},onKeyDown(e){if(eD.current=!0,eb)return;let t="horizontal"===K&&"ArrowDown"===e.key,n="vertical"===K&&e.key===("rtl"===ej?"ArrowLeft":"ArrowRight");(t||n)&&(f(ex,(0,er.createChangeEventDetails)(j.REASONS.listNavigation,e.nativeEvent)),te(e),(0,eo.stopEvent)(e))},onBlur(e){x&&T&&ed({currentTarget:e.currentTarget,relatedTarget:e.relatedTarget},{popupElement:T,rootRef:k,tree:ey,nodeId:eN})&&f(null,(0,er.createChangeEventDetails)(j.REASONS.focusOut,e.nativeEvent))}},{getButtonProps:ta,buttonRef:ti}=(0,eg.useButton)({disabled:l,focusableWhenDisabled:!0,native:s});return(0,a.jsxs)(o.Fragment,{children:[(0,a.jsx)(ec.CompositeItem,{tag:"button",render:n,className:i,style:r,state:{open:ez},stateAttributesMapping:U.pressableTriggerOpenStateMapping,refs:[t,eU,ti],props:[e7,ew?.reference||S.EMPTY_ARRAY,tn,u,ta]}),ez&&(0,a.jsxs)(o.Fragment,{children:[(0,a.jsx)(el.FocusGuard,{ref:O,onFocus:e=>{if(eB&&(0,ei.isOutsideEvent)(e,eB))F.current?.focus();else{let e=(0,ei.getPreviousTabbable)(eR);e?.focus()}}}),(0,a.jsx)("span",{"aria-owns":E?.id,style:es.ownerVisuallyHidden}),(0,a.jsx)(el.FocusGuard,{ref:I,onFocus:e=>{if(eB&&(0,ei.isOutsideEvent)(e,eB)){B.flushSync(()=>{eu(!1)});let e=D.current||eR;e?.focus()}else{let t=(0,ei.getNextTabbable)(eR);eb&&!x&&eB&&t&&(0,m.contains)(eB,t)&&(t=(0,ei.getTabbableAfterElement)(D.current)),t?.focus(),eb&&!x||(0,m.contains)(k.current,t)||f(null,(0,er.createChangeEventDetails)(j.REASONS.focusOut,e.nativeEvent))}}})]})]})});var ex=e.i(726674);let eN=o.createContext(void 0),ey=o.forwardRef(function(e,t){let{keepMounted:n=!1,...i}=e,{mounted:o}=b();return o||n?(0,a.jsx)(eN.Provider,{value:n,children:(0,a.jsx)(ex.FloatingPortal,{ref:t,...i})}):null});var ew=e.i(365420),ej=e.i(988643),eP=e.i(923706);let eC=o.createContext(void 0);function eM(e=!1){let t=o.useContext(eC);if(!t&&!e)throw Error((0,v.default)(42));return t}var eT=e.i(360495),eE=e.i(789579);let eR=(0,D.getEmptyRootContext)(),eS=o.forwardRef(function(e,t){var n;let{open:i,mounted:r,positionerElement:s,setPositionerElement:l,floatingRootContext:u,nested:d,transitionStatus:c}=b(),{className:g,render:p,anchor:m,positionMethod:f="absolute",side:h="bottom",align:x="center",sideOffset:y=0,alignOffset:w=0,collisionBoundary:j="clipping-ancestors",collisionPadding:P=5,collisionAvoidance:C=d?es.POPUP_COLLISION_AVOIDANCE:es.DROPDOWN_COLLISION_AVOIDANCE,arrowPadding:M=5,sticky:T=!1,disableAnchorTracking:E=!1,style:R,...S}=e,k=function(){let e=o.useContext(eN);if(void 0===e)throw Error((0,v.default)(40));return e}(),O=N(),I=(0,J.useTimeout)(),A=(0,J.useTimeout)(),[L,D]=o.useState(i),F=o.useRef(i);o.useEffect(()=>{if(s)return(0,ew.mergeCleanups)((0,Y.addEventListener)(s,"focusin",e,!0),(0,Y.addEventListener)(s,"focusout",e,!0));function e(e){s&&(0,ei.isOutsideEvent)(e)&&("focusin"===e.type?ei.enableFocusInside:ei.disableFocusInside)(s)}},[s]);let H=(u||eR).useState("domReferenceElement"),z=(n={anchor:m??H,positionMethod:f,mounted:r,side:h,sideOffset:y,align:x,alignOffset:w,arrowPadding:M,collisionBoundary:j,collisionPadding:P,sticky:T,disableAnchorTracking:E,keepMounted:k,floatingRootContext:u,collisionAvoidance:C,shift:{rootBoundary:"layoutViewport"},nodeId:O,adaptiveOrigin:eT.adaptiveOrigin},(0,eP.useAnchorPositioningWithHook)(n,ej.useFloating)),W={open:i,side:z.side,align:z.align,anchorHidden:z.anchorHidden,instant:L};o.useEffect(()=>{if(!i)return;F.current&&I.start(0,()=>{F.current=!1,A.isStarted()||D(!1)});let e=(0,G.ownerWindow)(s);return(0,Y.addEventListener)(e,"resize",function(){B.flushSync(()=>{D(!0)}),A.start(100,()=>{D(!1)})})},[i,I,A,s]);let V=(0,eE.usePositioner)(e,W,{styles:z.positionerStyles,transitionStatus:c,props:S,refs:[t,l],hidden:!r,inert:!i});return(0,a.jsx)(eC.Provider,{value:z,children:V})});var ek=e.i(883977);let eO=(0,D.getEmptyRootContext)();function eI({children:e}){let{beforeInsideRef:t,beforeOutsideRef:n,afterInsideRef:i,afterOutsideRef:r,positionerElement:s,viewportElement:l,floatingRootContext:u}=b(),d=!!eM(!0),c=s||l;return u||d?(0,a.jsxs)(o.Fragment,{children:[(0,a.jsx)(el.FocusGuard,{ref:t,onFocus:e=>{c&&(0,ei.isOutsideEvent)(e,c)?(0,ei.getNextTabbable)(c)?.focus():n.current?.focus()}}),e,(0,a.jsx)(el.FocusGuard,{ref:i,onFocus:e=>{c&&(0,ei.isOutsideEvent)(e,c)?(0,ei.getPreviousTabbable)(c)?.focus():r.current?.focus()}})]}):e}let eA=o.forwardRef(function(e,t){let{render:n,className:i,style:o,children:r,id:s,...l}=e,u=(0,ek.useId)(s),{setViewportElement:d,setViewportTargetElement:g,floatingRootContext:p,prevTriggerElementRef:v,viewportInert:h,setViewportInert:x}=b(),N=!!eM(!0),y=(p||eO).useState("domReferenceElement");(0,c.useIsoLayoutEffect)(()=>{y&&(v.current=y)},[y,v]);let w=(0,f.useRenderElement)("div",e,{ref:[t,d],props:[{id:u,onBlur(e){let t=e.relatedTarget,n=e.currentTarget;t&&!(0,m.contains)(n,t)&&t!==y&&x(!0)},...!N&&h&&{inert:(0,$.inertValue)(!0)},children:N?r:(0,a.jsx)(eI,{children:(0,a.jsx)("div",{ref:g,children:r})})},l]});return N?(0,a.jsx)(eI,{children:w}):w}),eL=o.forwardRef(function(e,t){let{render:n,className:a,style:i,...o}=e,{open:r,mounted:s,transitionStatus:l}=b();return(0,f.useRenderElement)("div",e,{state:{open:r,transitionStatus:l},ref:t,props:[{role:"presentation",hidden:!s,style:{userSelect:"none",WebkitUserSelect:"none"}},o],stateAttributesMapping:U.popupTransitionStateMapping})});var eD=e.i(253984);let eF=o.forwardRef(function(e,t){let{render:n,className:a,style:i,id:o,...r}=e,{open:s,transitionStatus:l,setPopupElement:u}=b(),d=eM(),c=(0,ev.useDirection)(),g=(0,W.useBaseUiId)(o),p={open:s,transitionStatus:l,side:d.side,align:d.align,anchorHidden:d.anchorHidden},m="left"===d.side;m="rtl"===c?m||"inline-end"===d.side:m||"inline-start"===d.side;let v="top"===d.side||m;return(0,f.useRenderElement)("nav",e,{state:p,ref:[t,u],props:[{id:g,tabIndex:-1,style:v?{position:"absolute",["top"===d.side?"bottom":"top"]:"0",[m?"right":"left"]:"0"}:{}},(0,eD.getDisabledMountTransitionStyles)(l),r],stateAttributesMapping:U.popupTransitionStateMapping})}),eH=o.forwardRef(function(e,t){let{render:n,className:a,style:i,...o}=e,{open:r,transitionStatus:s}=b(),{arrowRef:l,side:u,align:d,arrowUncentered:c,arrowStyles:g}=eM();return(0,f.useRenderElement)("div",e,{state:{open:r,side:u,align:d,uncentered:c},ref:[t,l],props:[{style:g,"aria-hidden":!0},(0,eD.getDisabledMountTransitionStyles)(s),o],stateAttributesMapping:U.popupStateMapping})}),ez=o.forwardRef(function(e,t){let{className:n,render:i,active:o=!1,closeOnClick:r=!1,style:s,...l}=e,{setValue:u,popupElement:d,positionerElement:c,rootRef:g}=b(),m=N(),f=(0,p.useFloatingTree)();return(0,a.jsx)(ec.CompositeItem,{tag:"a",render:i,className:n,style:s,state:{active:o},refs:[t],props:[{"aria-current":o?"page":void 0,tabIndex:void 0,onClick(e){r&&u(null,(0,er.createChangeEventDetails)(j.REASONS.linkPress,e.nativeEvent))},onBlur(e){c&&d&&ed({currentTarget:e.currentTarget,relatedTarget:e.relatedTarget},{popupElement:d,rootRef:g,tree:f,nodeId:m})&&u(null,(0,er.createChangeEventDetails)(j.REASONS.focusOut,e.nativeEvent))}},l]})}),eW=o.forwardRef(function(e,t){let{render:n,className:a,style:i,...o}=e,{value:r}=z(),{open:s,value:l}=b();return(0,f.useRenderElement)("span",e,{state:{open:s&&l===r},ref:t,props:[{"aria-hidden":!0,children:"▼"},o],stateAttributesMapping:U.triggerOpenStateMapping})});e.s(["Arrow",0,eH,"Backdrop",0,eL,"Content",0,K,"Icon",0,eW,"Item",0,V,"Link",0,ez,"List",0,F,"Popup",0,eF,"Portal",0,ey,"Positioner",0,eS,"Root",0,E,"Trigger",0,eb,"Viewport",0,eA],427176);var eV=e.i(427176),eV=eV,eB=e.i(225913),e$=e.i(975157);function e_({align:e="start",className:t,children:n,...i}){return(0,a.jsxs)(eV.Root,{"data-slot":"navigation-menu",className:(0,e$.cn)("group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",t),...i,children:[n,(0,a.jsx)(eY,{align:e})]})}function eU({className:e,...t}){return(0,a.jsx)(eV.List,{"data-slot":"navigation-menu-list",className:(0,e$.cn)("group flex flex-1 list-none items-center justify-center gap-0",e),...t})}function eq({className:e,...t}){return(0,a.jsx)(eV.Item,{"data-slot":"navigation-menu-item",className:(0,e$.cn)("relative",e),...t})}e.i(503636);let eK=(0,eB.cva)("group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted");function eY({className:e,side:t="bottom",sideOffset:n=8,align:i="start",alignOffset:o=0,...r}){return(0,a.jsx)(eV.Portal,{children:(0,a.jsx)(eV.Positioner,{side:t,sideOffset:n,align:i,alignOffset:o,className:(0,e$.cn)("isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0",e),...r,children:(0,a.jsx)(eV.Popup,{className:"data-[ending-style]:easing-[ease] xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-lg bg-popover text-popover-foreground shadow ring-1 ring-foreground/10 transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-90 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-90 data-starting-style:opacity-0",children:(0,a.jsx)(eV.Viewport,{className:"relative size-full overflow-hidden"})})})})}function eG({className:e,...t}){return(0,a.jsx)(eV.Link,{"data-slot":"navigation-menu-link",className:(0,e$.cn)("flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4",e),...t})}function eJ({code:e,language:t="tsx"}){let[n,i]=(0,o.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":n?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:n?(0,a.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function eQ(){return(0,a.jsx)(e_,{children:(0,a.jsxs)(eU,{className:"gap-2",children:[(0,a.jsx)(eq,{children:(0,a.jsx)(eG,{className:eK(),href:"/qalvinui/docs/",children:"Documentation"})}),(0,a.jsx)(eq,{children:(0,a.jsx)(eG,{className:eK(),href:"/qalvinui/blocks/",children:"Blocks"})})]})})}e.s(["default",0,function(){let e=`import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

export function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,t=`// Types & Utility Definition for Navigation Menu
import { type VariantProps } from "class-variance-authority";

export interface navigationmenuConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type navigationmenuState = "idle" | "loading" | "success" | "error";

export function handlenavigationmenuState(state: navigationmenuState): boolean {
  return state === "success";
}`,n=`import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

export function NavigationMenuDemo() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,o=`// Vanilla JavaScript Helper for Navigation Menu
export const defaultnavigationmenuConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Navigation Menu action triggered", event);
  },
};

export function checknavigationmenuReady(config = defaultnavigationmenuConfig) {
  return !config.disabled;
}`,r=`import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "lucide-react"

function NavigationMenu({
  align = "start",
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Root.Props &
  Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-0",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  )
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted"
)

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: NavigationMenuPrimitive.Trigger.Props) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon className="relative top-px ml-1 size-3 transition duration-300 group-data-popup-open/navigation-menu-trigger:rotate-180 group-data-open/navigation-menu-trigger:rotate-180" aria-hidden="true" />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: NavigationMenuPrimitive.Content.Props) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "data-ending-style:data-activation-direction=left:translate-x-[50%] data-ending-style:data-activation-direction=right:translate-x-[-50%] data-starting-style:data-activation-direction=left:translate-x-[-50%] data-starting-style:data-activation-direction=right:translate-x-[50%] h-full w-auto p-1 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:ring-1 group-data-[viewport=false]/navigation-menu:ring-foreground/10 group-data-[viewport=false]/navigation-menu:duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none group-data-[viewport=false]/navigation-menu:data-open:animate-in group-data-[viewport=false]/navigation-menu:data-open:fade-in-0 group-data-[viewport=false]/navigation-menu:data-open:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-closed:animate-out group-data-[viewport=false]/navigation-menu:data-closed:fade-out-0 group-data-[viewport=false]/navigation-menu:data-closed:zoom-out-95",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuPositioner({
  className,
  side = "bottom",
  sideOffset = 8,
  align = "start",
  alignOffset = 0,
  ...props
}: NavigationMenuPrimitive.Positioner.Props) {
  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className={cn(
          "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0",
          className
        )}
        {...props}
      >
        <NavigationMenuPrimitive.Popup className="data-[ending-style]:easing-[ease] xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-lg bg-popover text-popover-foreground shadow ring-1 ring-foreground/10 transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-90 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-90 data-starting-style:opacity-0">
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  )
}

function NavigationMenuLink({
  className,
  ...props
}: NavigationMenuPrimitive.Link.Props) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>) {
  return (
    <NavigationMenuPrimitive.Icon
      data-slot="navigation-menu-indicator"
      className={cn(
        "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in",
        className
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </NavigationMenuPrimitive.Icon>
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  NavigationMenuPositioner,
}
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Navigation Menu"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"A collection of links for navigating websites."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(i.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(i.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(i.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(i.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(i.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(i.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(eQ,{})})}),(0,a.jsx)(i.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(eQ,{})})}),(0,a.jsx)(i.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(eQ,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(i.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(i.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(i.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(i.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(i.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(i.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(i.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(i.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(i.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(i.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(i.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(i.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(eJ,{code:"pnpm dlx @alvinahmad/ui add navigation-menu",language:"bash"})}),(0,a.jsx)(i.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(eJ,{code:"npx @alvinahmad/ui add navigation-menu",language:"bash"})}),(0,a.jsx)(i.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(eJ,{code:"npx @alvinahmad/ui add navigation-menu",language:"bash"})}),(0,a.jsx)(i.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(eJ,{code:"bunx @alvinahmad/ui add navigation-menu",language:"bash"})})]})}),(0,a.jsxs)(i.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(eJ,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/navigation-menu.tsx"}),":"]}),(0,a.jsx)(eJ,{code:r,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(i.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(i.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(i.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(i.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(i.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(i.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(i.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(eJ,{code:e,language:"tsx"})}),(0,a.jsx)(i.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(eJ,{code:t,language:"ts"})}),(0,a.jsx)(i.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(eJ,{code:n,language:"jsx"})}),(0,a.jsx)(i.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(eJ,{code:o,language:"js"})})]})]})]})}],62200)}]);