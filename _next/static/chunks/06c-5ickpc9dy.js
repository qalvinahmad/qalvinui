(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,156736,209793,625834,e=>{"use strict";var t=e.i(271645),r=e.i(108821),a=e.i(552245),n=e.i(540886),i=e.i(675606),s=e.i(56434);let o=t.forwardRef(function(e,t){let{render:o,className:l,style:d,disabled:p=!1,nativeButton:c=!0,...u}=e,g=(0,r.useDialogRootContext)(),w=g.useState("open"),{getButtonProps:m,buttonRef:f}=(0,n.useButton)({disabled:p,native:c});return(0,a.useRenderElement)("button",e,{state:{disabled:p},ref:[t,f],props:[{onClick:function(e){w&&g.setOpen(!1,(0,i.createChangeEventDetails)(s.REASONS.closePress,e.nativeEvent))}},u,m]})});e.s(["DialogClose",0,o],156736);var l=e.i(788015);let d=t.forwardRef(function(e,t){let{render:n,className:i,style:s,id:o,...d}=e,p=(0,r.useDialogRootContext)(),c=(0,l.useBaseUiId)(o);return p.useSyncedValueWithCleanup("descriptionElementId",c),(0,a.useRenderElement)("p",e,{ref:t,props:[{id:c},d]})});e.s(["DialogDescription",0,d],209793);var p=e.i(733332);let c=t.createContext(void 0);e.s(["DialogPortalContext",0,c,"useDialogPortalContext",0,function(){let e=t.useContext(c);if(void 0===e)throw Error((0,p.default)(26));return e}],625834)},264951,e=>{"use strict";e.i(247167);var t=e.i(271645),r=e.i(144394),a=e.i(726674),n=e.i(108821),i=e.i(625834),s=e.i(426),o=e.i(843476);let l=t.forwardRef(function(e,t){let{keepMounted:l=!1,...d}=e,p=(0,n.useDialogRootContext)(),c=p.useState("mounted"),u=p.useState("modal"),g=p.useState("open");return c||l?(0,o.jsx)(i.DialogPortalContext.Provider,{value:l,children:(0,o.jsxs)(a.FloatingPortal,{ref:t,...d,children:[c&&!0===u&&(0,o.jsx)(s.InternalBackdrop,{ref:p.context.internalBackdropRef,inert:(0,r.inertValue)(!g)}),e.children]})}):null});e.s(["DialogPortal",0,l])},108821,e=>{"use strict";e.i(247167);var t=e.i(733332),r=e.i(271645);let a=r.createContext(void 0);e.s(["DialogRootContext",0,a,"useDialogRootContext",0,function(e){let n=r.useContext(a);if(!e&&void 0===n)throw Error((0,t.default)(27));return n}])},67530,e=>{"use strict";var t=e.i(271645),r=e.i(146376),a=e.i(145484),n=e.i(17989),i=e.i(647554),s=e.i(264111);e.s(["DialogInteractions",0,function({store:e,parentContext:o,isDrawer:l}){let d=e.useState("open"),p=e.useState("disablePointerDismissal"),c=e.useState("modal"),u=e.useState("popupElement"),g=e.useState("floatingRootContext"),[w,m]=t.useState(0),[f,h]=t.useState(0),x=0===w,v=(0,n.useDismiss)(g,{outsidePressEvent:()=>e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:"trap-focus"===c?"sloppy":"intentional",touch:"sloppy"},outsidePress(t){if(!e.context.outsidePressEnabledRef.current||"button"in t&&0!==t.button)return!1;if("touches"in t){if("touchend"===t.type){if(1!==t.changedTouches.length||0!==t.touches.length)return!1}else if(1!==t.touches.length)return!1}let r=(0,i.getTarget)(t);if(x&&!p){if(c){let t=e.context.internalBackdropRef.current,a=e.context.backdropRef.current;return!t&&!a||t===r||a===r||(0,i.contains)(r,u)&&!r?.hasAttribute("data-base-ui-portal")}return!0}return!1},escapeKey:x});return(0,a.useScrollLock)(d&&!0===c,u),e.useContextCallback("onNestedDialogOpen",(e,t)=>{m(e),h(t)}),(0,r.useIsoLayoutEffect)(()=>(o?.onNestedDialogOpen&&(d?o.onNestedDialogOpen(w+1,f+ +!!l):o.onNestedDialogOpen(0,0)),()=>{o?.onNestedDialogOpen&&d&&o.onNestedDialogOpen(0,0)}),[l,d,w,f,o]),(0,s.usePopupInteractionProps)(e,{activeTriggerProps:v.reference,inactiveTriggerProps:v.trigger,popupProps:v.floating,nestedOpenDialogCount:w,nestedOpenDrawerCount:f}),null}])},366250,301807,e=>{"use strict";var t=e.i(271645),r=e.i(67530),a=e.i(108821),n=e.i(301252),i=e.i(18478),s=e.i(116786),o=e.i(990627),l=e.i(264111);let d={...s.popupStoreSelectors,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role};class p extends n.ReactStore{constructor(e,t,r){const a=new o.PopupTriggerMap;super(c(e,a,t,r),u(a),d)}setOpen=(e,t)=>{if(t.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},e||null!=t.trigger||null==this.state.activeTriggerId||(t.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(e,t),t.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(e,t);let r={open:e};(0,l.setPopupOpenState)(r,e,t.trigger),this.update(r)}}function c(e,t,r,a=!1){let n={...(0,s.createInitialPopupStoreState)(),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e};return n.floatingRootContext=(0,s.createPopupFloatingRootContext)(t,r,a),n}function u(e){return{popupRef:t.createRef(),backdropRef:t.createRef(),internalBackdropRef:t.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}e.s(["DialogStore",0,p,"createNullDialogStore",0,function(){let e=new o.PopupTriggerMap;return new i.NullStore(Object.freeze(c(void 0,e)),Object.freeze(u(e)),d)}],301807);var g=e.i(675606),w=e.i(56434),m=e.i(843476);e.s(["useRenderDialogRoot",0,function(e,n){let{children:i,open:s,defaultOpen:o=!1,onOpenChange:d,onOpenChangeComplete:c,disablePointerDismissal:u=!1,modal:f=!0,actionsRef:h,handle:x,triggerId:v,defaultTriggerId:b=null}=n,D="alert-dialog"===e,C=(0,a.useDialogRootContext)(!0),P={modal:!!D||f,disablePointerDismissal:D||u,nested:null!=C,role:D?"alertdialog":"dialog"},S=(0,l.usePopupRootStore)((e,t)=>new p({open:o,openProp:s,activeTriggerId:b,triggerIdProp:v,...P},e,t),!0);S.useControlledProp("openProp",s),S.useControlledProp("triggerIdProp",v),S.useSyncedValues(P),S.useContextCallback("onOpenChange",d),S.useContextCallback("onOpenChangeComplete",c);let T=S.useState("open"),y=S.useState("mounted"),j=S.useState("payload");(0,l.usePopupRootSync)(S,T),(0,l.useImplicitActiveTrigger)(S);let{forceUnmount:N}=(0,l.useOpenStateTransitions)(T,S);t.useImperativeHandle(h,()=>({unmount:N,close:()=>S.setOpen(!1,(0,g.createChangeEventDetails)(w.REASONS.imperativeAction))}),[N,S]);let k=T||y;return(0,m.jsxs)(a.DialogRootContext.Provider,{value:S,children:[x&&(0,m.jsx)(l.PopupHandleAttachment,{handle:x,store:S}),k&&(0,m.jsx)(r.DialogInteractions,{store:S,parentContext:C?.context,isDrawer:"drawer"===e}),"function"==typeof i?i({payload:j}):i]})}],366250)},325326,e=>{"use strict";e.i(247167);var t=e.i(301807),r=e.i(675606),a=e.i(56434),n=e.i(564170);class i extends n.BasePopupHandle{constructor(){super((0,t.createNullDialogStore)(),"Dialog",!1)}open(e){this.openByTrigger(e)}openWithPayload(e){let t=this.attachedStore;null===t||(t.set("payload",e),t.setOpen(!0,(0,r.createChangeEventDetails)(a.REASONS.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}e.s(["DialogHandle",0,i,"createDialogHandle",0,function(){return new i}])},77173,313488,e=>{"use strict";var t=e.i(271645),r=e.i(108821),a=e.i(552245),n=e.i(788015);let i=t.forwardRef(function(e,t){let{render:i,className:s,style:o,id:l,...d}=e,p=(0,r.useDialogRootContext)(),c=(0,n.useBaseUiId)(l);return p.useSyncedValueWithCleanup("titleElementId",c),(0,a.useRenderElement)("h2",e,{ref:t,props:[{id:c},d]})});e.s(["DialogTitle",0,i],77173);var s=e.i(733332),o=e.i(540886),l=e.i(405005),d=e.i(638396),p=e.i(459636),c=e.i(264111),u=e.i(385689),g=e.i(32199);let w=t.forwardRef(function(e,i){let{render:w,className:m,style:f,disabled:h=!1,nativeButton:x=!0,id:v,payload:b,handle:D,...C}=e,P=(0,r.useDialogRootContext)(!0),S=(0,p.usePopupHandleStore)(D)??P;if(!S)throw Error((0,s.default)(79));let T=(0,n.useBaseUiId)(v),y=S.useState("floatingRootContext"),j=S.useState("isOpenedByTrigger",T),N=S.useState("triggerPopupId",T),k=t.useRef(null),{registerTrigger:E,isMountedByThisTrigger:R}=(0,c.useTriggerDataForwarding)(T,k,S,{payload:b}),{getButtonProps:O,buttonRef:I}=(0,o.useButton)({disabled:h,native:x}),B=(0,u.useClick)(y),A=(0,g.useOpenMethodTriggerProps)(()=>S.select("open"),e=>{S.set("openMethod",e)}),H=S.useState("triggerProps",R);return(0,a.useRenderElement)("button",e,{state:{disabled:h,open:j},ref:[I,i,E,k],props:[B.reference,H,A,{[d.CLICK_TRIGGER_IDENTIFIER]:"",id:T,"aria-haspopup":"dialog","aria-expanded":j,"aria-controls":N},C,O],stateAttributesMapping:l.triggerOpenStateMapping})});e.s(["DialogTrigger",0,w],313488)},10199,e=>{"use strict";var t=e.i(209407);let r={...e.i(405005).popupStateMapping,...t.transitionStatusMapping,nestedDialogOpen:e=>e?{"data-nested-dialog-open":""}:null};e.s(["dialogStateAttributesMapping",0,r])},974217,e=>{"use strict";e.i(247167);var t=e.i(271645),r=e.i(552245),a=e.i(108821),n=e.i(625834),i=e.i(10199);let s=t.forwardRef(function(e,t){let{render:s,className:o,style:l,children:d,...p}=e,c=(0,n.useDialogPortalContext)(),u=(0,a.useDialogRootContext)(),g=u.useState("open"),w=u.useState("nested"),m=u.useState("transitionStatus"),f=u.useState("nestedOpenDialogCount"),h=u.useState("mounted"),x=u.useStateSetter("viewportElement");return(0,r.useRenderElement)("div",e,{enabled:c||h,state:{open:g,nested:w,transitionStatus:m,nestedDialogOpen:f>0},ref:[t,x],stateAttributesMapping:i.dialogStateAttributesMapping,props:[{role:"presentation",hidden:!h,style:{pointerEvents:g?void 0:"none"},children:d},p]})});e.s(["DialogViewport",0,s])},984806,e=>{"use strict";var t=e.i(990627),r=e.i(156341);e.s(["getEmptyRootContext",0,function(){return new r.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:new t.PopupTriggerMap,floatingId:void 0,syncOnly:!1,nested:!1,onOpenChange:void 0})}])},201675,e=>{"use strict";e.s(["clamp",0,function(e,t=Number.MIN_SAFE_INTEGER,r=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,r))}])},675606,e=>{"use strict";var t=e.i(956789);e.s(["createChangeEventDetails",0,function(e,r,a,n){let i=!1,s=!1,o=n??t.EMPTY_OBJECT;return{reason:e,event:r??new Event("base-ui"),cancel(){i=!0},allowPropagation(){s=!0},get isCanceled(){return i},get isPropagationAllowed(){return s},trigger:a,...o}},"createGenericEventDetails",0,function(e,r,a){let n=a??t.EMPTY_OBJECT;return{reason:e,event:r??new Event("base-ui"),...n}}])},56434,e=>{"use strict";e.s(["cancelOpen",0,"cancel-open","chipRemovePress",0,"chip-remove-press","clearPress",0,"clear-press","closePress",0,"close-press","closeWatcher",0,"close-watcher","decrementPress",0,"decrement-press","disabled",0,"disabled","drag",0,"drag","escapeKey",0,"escape-key","focusOut",0,"focus-out","imperativeAction",0,"imperative-action","incrementPress",0,"increment-press","initial",0,"initial","inputBlur",0,"input-blur","inputChange",0,"input-change","inputClear",0,"input-clear","inputPaste",0,"input-paste","inputPress",0,"input-press","itemPress",0,"item-press","keyboard",0,"keyboard","linkPress",0,"link-press","listNavigation",0,"list-navigation","missing",0,"missing","none",0,"none","outsidePress",0,"outside-press","pointer",0,"pointer","scrub",0,"scrub","siblingOpen",0,"sibling-open","swipe",0,"swipe","trackPress",0,"track-press","triggerFocus",0,"trigger-focus","triggerHover",0,"trigger-hover","triggerPress",0,"trigger-press","wheel",0,"wheel","windowResize",0,"window-resize"],216856);var t=e.i(216856);e.s(["REASONS",0,t],56434)},788015,883977,e=>{"use strict";var t=e.i(271645),r=e.i(214553);let a=0,n=r.SafeReact.useId;function i(e,r){if(void 0!==n){let t=n();return e??(r?`${r}-${t}`:t)}return function(e,r="mui"){let[n,i]=t.useState(e),s=e||n;return t.useEffect(()=>{null==n&&(a+=1,i(`${r}-${a}`))},[n,r]),s}(e,r)}e.s(["useId",0,i],883977),e.s(["useBaseUiId",0,function(e){return i(e,"base-ui")}],788015)},18478,e=>{"use strict";var t=e.i(301252);class r extends t.ReactStore{setState(e){}update(e){}set(e,t){}notifyAll(){}}e.s(["NullStore",0,r])},116786,e=>{"use strict";var t=e.i(956789),r=e.i(156341),a=e.i(984806);let n=e=>e.triggerIdProp??e.activeTriggerId,i=e=>e.openProp??e.open,s=e=>(e.popupElement?.id??e.floatingId)||void 0;function o(e,t){return void 0!==t&&i(e)&&n(e)===t}e.s(["createInitialPopupStoreState",0,function(){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:(0,a.getEmptyRootContext)(),floatingId:void 0,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:t.EMPTY_OBJECT,inactiveTriggerProps:t.EMPTY_OBJECT,popupProps:t.EMPTY_OBJECT}},"createPopupFloatingRootContext",0,function(e,t,a=!1){return new r.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:a,onOpenChange:void 0})},"popupStoreSelectors",0,{open:i,mounted:e=>e.mounted,transitionStatus:e=>e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:n,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:s,isTriggerActive:(e,t)=>void 0!==t&&n(e)===t,isOpenedByTrigger:(e,t)=>o(e,t),isMountedByTrigger:(e,t)=>void 0!==t&&n(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>o(e,t)||void 0!==t&&i(e)&&null==n(e)&&1===e.triggerCount?s(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}])},459636,564170,e=>{"use strict";var t=e.i(271645),r=e.i(802239),a=e.i(956789);e.s(["usePopupHandleStore",0,function(e){let n=t.useCallback(t=>void 0===e?a.NOOP:e.subscribeStore(t),[e]),i=t.useCallback(()=>void 0===e?void 0:e.store,[e]);return(0,r.useSyncExternalStore)(n,i,()=>e?.serverStore)}],459636);var n=e.i(733332),i=e.i(675606),s=e.i(56434);class o{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(e,t,r=!0){this.fallbackStore=e,this.componentName=t,this.throwOnMissingTrigger=r}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(e){return this.storeListeners.add(e),()=>{this.storeListeners.delete(e)}}attachStore(e){return this.attachedStores.push(e),this.setActiveStore(e),()=>{let t=this.attachedStores.lastIndexOf(e);-1!==t&&this.attachedStores.splice(t,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(e){this.attachedStoreValue!==e&&(this.attachedStoreValue=e,this.storeListeners.forEach(e=>{e()}))}openByTrigger(e){let t,r=this.attachedStore;if(null!==r){if(e){for(let r=this.attachedStores.length-1;r>=0&&!t;r-=1)t=this.attachedStores[r].context.triggerElements.getById(e);t??=this.fallbackStore.context.triggerElements.getById(e)}if(e&&!t&&this.throwOnMissingTrigger)throw Error((0,n.default)(99,this.componentName,e,this.componentName));r.setOpen(!0,(0,i.createChangeEventDetails)(s.REASONS.imperativeAction,void 0,t))}}closePopup(){let e=this.attachedStore;null===e||e.setOpen(!1,(0,i.createChangeEventDetails)(s.REASONS.imperativeAction))}}e.s(["BasePopupHandle",0,o],564170)},496545,e=>{"use strict";var t=e.i(229315);function r(e,a=!1){let{overflowY:n}=(0,t.getComputedStyle)(e);return("auto"===n||"scroll"===n)&&(a?e.clientHeight>0:e.scrollHeight>e.clientHeight)}function a(e,n,i=!1){return"vertical"===n?r(e,i):function(e,r=!1){let{overflowX:a}=(0,t.getComputedStyle)(e);return("auto"===a||"scroll"===a)&&(r?e.clientWidth>0:e.scrollWidth>e.clientWidth)}(e,i)}e.s(["findScrollableTouchTarget",0,function(e,r,n="vertical",i=!1){let s=(0,t.isHTMLElement)(e)?e:null;for(;(0,t.isHTMLElement)(s)&&s!==r&&!(0,t.isLastTraversableNode)(s);){if(a(s,n,i))return s;s=(0,t.getParentNode)(s)}return a(r,n,i)?r:null},"hasScrollableAncestor",0,function(e,r,n){let i=e;for(;(0,t.isHTMLElement)(i)&&i!==r&&!(0,t.isLastTraversableNode)(i);){for(let e of n)if(a(i,e))return!0;i=(0,t.getParentNode)(i)}return!1},"isScrollableY",0,r])},951437,e=>{"use strict";e.i(247167);var t=e.i(271645);e.s(["useControlled",0,function({controlled:e,default:r,name:a,state:n="value"}){let{current:i}=t.useRef(void 0!==e),[s,o]=t.useState(r),l=t.useCallback(e=>{i||o(e)},[]);return[i?e:s,l]}])},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},331271,e=>{"use strict";var t=e.i(843476),r=e.i(874824),a=e.i(271645),n=e.i(689664),i=e.i(508734),s=e.i(561993),o=e.i(519455);function l({code:e,language:r="tsx"}){let[s,o]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":s?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:s?(0,t.jsx)(n.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(i.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function d(){return(0,t.jsxs)(s.Drawer,{children:[(0,t.jsx)(s.DrawerTrigger,{render:(0,t.jsx)(o.Button,{variant:"outline",children:"Open Drawer"})}),(0,t.jsx)(s.DrawerContent,{children:(0,t.jsxs)("div",{className:"mx-auto w-full max-w-sm",children:[(0,t.jsxs)(s.DrawerHeader,{children:[(0,t.jsx)(s.DrawerTitle,{children:"Set Goal"}),(0,t.jsx)(s.DrawerDescription,{children:"Set your daily activity goal."})]}),(0,t.jsx)("div",{className:"p-4 pb-0 text-center font-bold text-4xl",children:"350/cal"}),(0,t.jsxs)(s.DrawerFooter,{children:[(0,t.jsx)(o.Button,{children:"Submit"}),(0,t.jsx)(s.DrawerClose,{render:(0,t.jsx)(o.Button,{variant:"outline",children:"Cancel"})})]})]})})]})}e.s(["default",0,function(){let e=`import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline">Open Drawer</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
          <DrawerDescription>Drawer content here</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  )
}`,a=`// Types & Utility Definition for Drawer
import { type VariantProps } from "class-variance-authority";

export interface drawerConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type drawerState = "idle" | "loading" | "success" | "error";

export function handledrawerState(state: drawerState): boolean {
  return state === "success";
}`,n=`import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline">Open Drawer</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
          <DrawerDescription>Drawer content here</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  )
}`,i=`// Vanilla JavaScript Helper for Drawer
export const defaultdrawerConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Drawer action triggered", event);
  },
};

export function checkdrawerReady(config = defaultdrawerConfig) {
  return !config.disabled;
}`,s=`"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer"

import { cn } from "@/lib/utils"

type DrawerContextProps = {
  hasSnapPoints: boolean
  modal: DrawerPrimitive.Root.Props["modal"]
  showSwipeHandle: boolean
  swipeDirection: NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>
}

const DrawerContext = React.createContext<DrawerContextProps | null>(null)

function useDrawer() {
  const context = React.useContext(DrawerContext)

  if (!context) {
    throw new Error("useDrawer must be used within a Drawer.")
  }

  return context
}

function Drawer({
  modal = true,
  showSwipeHandle = false,
  snapPoints,
  swipeDirection = "down",
  ...props
}: DrawerPrimitive.Root.Props & {
  showSwipeHandle?: boolean
}) {
  const hasSnapPoints = snapPoints != null && snapPoints.length > 0
  const contextValue = React.useMemo(
    () => ({ hasSnapPoints, modal, showSwipeHandle, swipeDirection }),
    [hasSnapPoints, modal, showSwipeHandle, swipeDirection]
  )

  return (
    <DrawerContext.Provider value={contextValue}>
      <DrawerPrimitive.Root
        data-slot="drawer"
        modal={modal}
        snapPoints={snapPoints}
        swipeDirection={swipeDirection}
        {...props}
      />
    </DrawerContext.Provider>
  )
}

function DrawerTrigger({ ...props }: DrawerPrimitive.Trigger.Props) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({ ...props }: DrawerPrimitive.Portal.Props) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({ ...props }: DrawerPrimitive.Close.Props) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 min-h-dvh bg-black/10 opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] select-none data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-snap-points:[--drawer-overlay-min-opacity:0.5] data-starting-style:opacity-0 data-swiping:duration-0 supports-backdrop-filter:backdrop-blur-xs supports-[-webkit-touch-callout:none]:absolute",
        className
      )}
      {...props}
    />
  )
}

function DrawerSwipeHandle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-swipe-handle"
      aria-hidden="true"
      className={cn(
        "relative z-10 flex shrink-0 cursor-grab transition-opacity duration-200 group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-[swipe-axis=x]/drawer-popup:h-full group-data-[swipe-axis=x]/drawer-popup:w-3 group-data-[swipe-axis=x]/drawer-popup:items-center group-data-[swipe-axis=y]/drawer-popup:h-3 group-data-[swipe-axis=y]/drawer-popup:w-full group-data-[swipe-axis=y]/drawer-popup:justify-center group-data-[swipe-direction=down]/drawer-popup:items-end group-data-[swipe-direction=left]/drawer-popup:order-last group-data-[swipe-direction=left]/drawer-popup:justify-start group-data-[swipe-direction=right]/drawer-popup:justify-end group-data-[swipe-direction=up]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:items-start after:block after:shrink-0 after:rounded-full after:bg-muted group-data-[swipe-axis=x]/drawer-popup:after:h-24 group-data-[swipe-axis=x]/drawer-popup:after:w-1 group-data-[swipe-axis=y]/drawer-popup:after:h-1 group-data-[swipe-axis=y]/drawer-popup:after:w-24 active:cursor-grabbing",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: DrawerPrimitive.Popup.Props) {
  const { hasSnapPoints, modal, showSwipeHandle, swipeDirection } = useDrawer()
  const swipeAxis =
    swipeDirection === "down" || swipeDirection === "up" ? "y" : "x"

  return (
    <DrawerPortal data-slot="drawer-portal">
      {modal === true && (
        <DrawerOverlay data-snap-points={hasSnapPoints ? "" : undefined} />
      )}
      <DrawerPrimitive.Viewport
        data-slot="drawer-viewport"
        data-modal={modal}
        className="pointer-events-none fixed inset-0 z-50 select-none data-[modal=true]:pointer-events-auto"
      >
        <DrawerPrimitive.Popup
          data-slot="drawer-popup"
          data-swipe-axis={swipeAxis}
          data-snap-points={hasSnapPoints ? "" : undefined}
          className={cn(
            // Base.
            "group/drawer-popup pointer-events-auto fixed z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)_scale(var(--stack-scale))] flex-col bg-popover text-sm text-popover-foreground transition-[transform,height,opacity,filter] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform outline-none select-none [interpolate-size:allow-keywords] data-[swipe-direction=down]:rounded-t-xl data-[swipe-direction=down]:border-t data-[swipe-direction=left]:rounded-r-xl data-[swipe-direction=left]:border-r data-[swipe-direction=right]:rounded-l-xl data-[swipe-direction=right]:border-l data-[swipe-direction=up]:rounded-b-xl data-[swipe-direction=up]:border-b",
            // Nested.
            "data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95",
            // Bleed.
            "after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--color-popover)) data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full",
            // Sizing.
            "[--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=x]:[--drawer-content-width:75%] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100dvh-6rem)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] data-[swipe-axis=x]:sm:[--drawer-content-width:24rem]",
            // Stack.
            "[--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05]",
            // Transitions.
            "data-ending-style:transform-(--closed-transform) data-ending-style:opacity-[0.9999] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-nested-drawer-swiping:duration-0 data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:transform-(--closed-transform) data-swiping:duration-0 data-ending-style:data-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)]",
            // Axis: y.
            "data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height)",
            // Axis: x.
            "data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row",
            // Direction: down.
            "data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))]",
            // Direction: up.
            "data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))]",
            // Direction: left.
            "data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))]",
            // Direction: right.
            "data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))]",
            className
          )}
          {...props}
        >
          {showSwipeHandle && <DrawerSwipeHandle />}
          <DrawerPrimitive.Content
            data-slot="drawer-content"
            className={cn(
              "flex min-h-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-300 ease-[cubic-bezier(0.45,1.005,0,1.005)] select-text group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100 group-data-swiping/drawer-popup:select-none"
            )}
          >
            {children}
          </DrawerPrimitive.Content>
        </DrawerPrimitive.Popup>
      </DrawerPrimitive.Viewport>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        "flex shrink-0 flex-col gap-0.5 p-4 pb-0 group-data-[swipe-axis=y]/drawer-popup:text-center md:gap-0.5 md:text-left",
        className
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0", className)}
      {...props}
    />
  )
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        "font-heading text-base font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn("text-sm text-balance text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerSwipeHandle,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Drawer"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A drawer component for React."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(r.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(r.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(r.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(r.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(r.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(d,{})})}),(0,t.jsx)(r.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(d,{})})}),(0,t.jsx)(r.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(d,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(r.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(r.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(r.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(r.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(r.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(r.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(r.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(r.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(r.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(r.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(l,{code:"pnpm dlx @alvinahmad/ui add drawer",language:"bash"})}),(0,t.jsx)(r.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(l,{code:"npx @alvinahmad/ui add drawer",language:"bash"})}),(0,t.jsx)(r.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(l,{code:"npx @alvinahmad/ui add drawer",language:"bash"})}),(0,t.jsx)(r.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(l,{code:"bunx @alvinahmad/ui add drawer",language:"bash"})})]})}),(0,t.jsxs)(r.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(l,{code:"npm i vaul @base-ui/react clsx tailwind-merge",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/drawer.tsx"}),":"]}),(0,t.jsx)(l,{code:s,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(r.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(r.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(r.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(r.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(r.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(r.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(l,{code:e,language:"tsx"})}),(0,t.jsx)(r.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(l,{code:a,language:"ts"})}),(0,t.jsx)(r.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(l,{code:n,language:"jsx"})}),(0,t.jsx)(r.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(l,{code:i,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var t=e.i(843476),r=e.i(271645),a=e.i(975157);let n=r.createContext(void 0);function i(){let e=r.useContext(n);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:i,className:s,...o}){let[l,d]=r.useState(e||"");return(0,t.jsx)(n.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,t.jsx)("div",{className:(0,a.cn)("w-full",s),...o,children:i})})},"TabsContent",0,function({value:e,children:r,className:n,...s}){let{activeTab:o}=i(),l=o===e;return l?(0,t.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",n),...s,children:r}):null},"TabsList",0,function({children:e,className:r,...n}){return(0,t.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",r),...n,children:e})},"TabsTrigger",0,function({value:e,children:r,className:n,...s}){let{activeTab:o,setActiveTab:l}=i(),d=o===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",n),...s,children:r})}])}]);