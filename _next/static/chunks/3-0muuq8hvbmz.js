(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,402820,784324,e=>{"use strict";var t=e.i(271645),a=e.i(108821),o=e.i(552245),r=e.i(405005);let i=t.forwardRef(function(e,t){let{render:i,className:n,style:l,forceRender:s=!1,...d}=e,u=(0,a.useDialogRootContext)(),c=u.useState("open"),g=u.useState("nested"),p=u.useState("mounted"),m=u.useState("transitionStatus");return(0,o.useRenderElement)("div",e,{state:{open:c,transitionStatus:m},ref:[u.context.backdropRef,t],stateAttributesMapping:r.popupTransitionStateMapping,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},d],enabled:s||!g})});e.s(["DialogBackdrop",0,i],402820);var n=e.i(61487),l=e.i(625834),s=e.i(137584),d=e.i(673327),u=e.i(264111),c=e.i(10199),g=e.i(843476);let p=t.forwardRef(function(e,t){let{render:r,className:i,style:p,finalFocus:m,initialFocus:f,...x}=e,h=(0,a.useDialogRootContext)(),v=h.useState("descriptionElementId"),b=h.useState("disablePointerDismissal"),D=h.useState("floatingRootContext"),C=h.useState("popupProps"),A=h.useState("modal"),S=h.useState("mounted"),T=h.useState("nested"),P=h.useState("nestedOpenDialogCount"),j=h.useState("open"),y=h.useState("openMethod"),N=h.useState("titleElementId"),R=h.useState("transitionStatus"),w=h.useState("role"),E=D.useState("floatingId");(0,l.useDialogPortalContext)(),(0,s.useOpenChangeComplete)({open:j,ref:h.context.popupRef,onComplete(){j&&h.context.onOpenChangeComplete?.(!0)}});let O=void 0===f?(0,u.createDefaultInitialFocus)(h.context.popupRef):f,k=h.useStateSetter("popupElement"),I=(0,o.useRenderElement)("div",e,{state:{open:j,nested:T,transitionStatus:R,nestedDialogOpen:P>0},props:[C,{id:E,"aria-labelledby":N,"aria-describedby":v,role:w,...u.FOCUSABLE_POPUP_PROPS,hidden:!S,onKeyDown(e){d.COMPOSITE_KEYS.has(e.key)&&e.stopPropagation()},style:{"--nested-dialogs":P}},x],ref:[t,h.context.popupRef,k],stateAttributesMapping:c.dialogStateAttributesMapping});return(0,g.jsx)(n.FloatingFocusManager,{context:D,openInteractionType:y,disabled:!S,closeOnFocusOut:!b,initialFocus:O,returnFocus:m,modal:!1!==A,restoreFocus:"popup",children:I})});e.s(["DialogPopup",0,p],784324)},156736,209793,625834,e=>{"use strict";var t=e.i(271645),a=e.i(108821),o=e.i(552245),r=e.i(540886),i=e.i(675606),n=e.i(56434);let l=t.forwardRef(function(e,t){let{render:l,className:s,style:d,disabled:u=!1,nativeButton:c=!0,...g}=e,p=(0,a.useDialogRootContext)(),m=p.useState("open"),{getButtonProps:f,buttonRef:x}=(0,r.useButton)({disabled:u,native:c});return(0,o.useRenderElement)("button",e,{state:{disabled:u},ref:[t,x],props:[{onClick:function(e){m&&p.setOpen(!1,(0,i.createChangeEventDetails)(n.REASONS.closePress,e.nativeEvent))}},g,f]})});e.s(["DialogClose",0,l],156736);var s=e.i(788015);let d=t.forwardRef(function(e,t){let{render:r,className:i,style:n,id:l,...d}=e,u=(0,a.useDialogRootContext)(),c=(0,s.useBaseUiId)(l);return u.useSyncedValueWithCleanup("descriptionElementId",c),(0,o.useRenderElement)("p",e,{ref:t,props:[{id:c},d]})});e.s(["DialogDescription",0,d],209793);var u=e.i(733332);let c=t.createContext(void 0);e.s(["DialogPortalContext",0,c,"useDialogPortalContext",0,function(){let e=t.useContext(c);if(void 0===e)throw Error((0,u.default)(26));return e}],625834)},264951,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(144394),o=e.i(726674),r=e.i(108821),i=e.i(625834),n=e.i(426),l=e.i(843476);let s=t.forwardRef(function(e,t){let{keepMounted:s=!1,...d}=e,u=(0,r.useDialogRootContext)(),c=u.useState("mounted"),g=u.useState("modal"),p=u.useState("open");return c||s?(0,l.jsx)(i.DialogPortalContext.Provider,{value:s,children:(0,l.jsxs)(o.FloatingPortal,{ref:t,...d,children:[c&&!0===g&&(0,l.jsx)(n.InternalBackdrop,{ref:u.context.internalBackdropRef,inert:(0,a.inertValue)(!p)}),e.children]})}):null});e.s(["DialogPortal",0,s])},108821,e=>{"use strict";e.i(247167);var t=e.i(733332),a=e.i(271645);let o=a.createContext(void 0);e.s(["DialogRootContext",0,o,"useDialogRootContext",0,function(e){let r=a.useContext(o);if(!e&&void 0===r)throw Error((0,t.default)(27));return r}])},67530,e=>{"use strict";var t=e.i(271645),a=e.i(146376),o=e.i(145484),r=e.i(17989),i=e.i(647554),n=e.i(264111);e.s(["DialogInteractions",0,function({store:e,parentContext:l,isDrawer:s}){let d=e.useState("open"),u=e.useState("disablePointerDismissal"),c=e.useState("modal"),g=e.useState("popupElement"),p=e.useState("floatingRootContext"),[m,f]=t.useState(0),[x,h]=t.useState(0),v=0===m,b=(0,r.useDismiss)(p,{outsidePressEvent:()=>e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:"trap-focus"===c?"sloppy":"intentional",touch:"sloppy"},outsidePress(t){if(!e.context.outsidePressEnabledRef.current||"button"in t&&0!==t.button)return!1;if("touches"in t){if("touchend"===t.type){if(1!==t.changedTouches.length||0!==t.touches.length)return!1}else if(1!==t.touches.length)return!1}let a=(0,i.getTarget)(t);if(v&&!u){if(c){let t=e.context.internalBackdropRef.current,o=e.context.backdropRef.current;return!t&&!o||t===a||o===a||(0,i.contains)(a,g)&&!a?.hasAttribute("data-base-ui-portal")}return!0}return!1},escapeKey:v});return(0,o.useScrollLock)(d&&!0===c,g),e.useContextCallback("onNestedDialogOpen",(e,t)=>{f(e),h(t)}),(0,a.useIsoLayoutEffect)(()=>(l?.onNestedDialogOpen&&(d?l.onNestedDialogOpen(m+1,x+ +!!s):l.onNestedDialogOpen(0,0)),()=>{l?.onNestedDialogOpen&&d&&l.onNestedDialogOpen(0,0)}),[s,d,m,x,l]),(0,n.usePopupInteractionProps)(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:m,nestedOpenDrawerCount:x}),null}])},366250,301807,e=>{"use strict";var t=e.i(271645),a=e.i(67530),o=e.i(108821),r=e.i(301252),i=e.i(18478),n=e.i(116786),l=e.i(990627),s=e.i(264111);let d={...n.popupStoreSelectors,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role};class u extends r.ReactStore{constructor(e,t,a){const o=new l.PopupTriggerMap;super(c(e,o,t,a),g(o),d)}setOpen=(e,t)=>{if(t.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},e||null!=t.trigger||null==this.state.activeTriggerId||(t.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(e,t),t.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(e,t);let a={open:e};(0,s.setPopupOpenState)(a,e,t.trigger),this.update(a)}}function c(e,t,a,o=!1){let r={...(0,n.createInitialPopupStoreState)(),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e};return r.floatingRootContext=(0,n.createPopupFloatingRootContext)(t,a,o),r}function g(e){return{popupRef:t.createRef(),backdropRef:t.createRef(),internalBackdropRef:t.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}e.s(["DialogStore",0,u,"createNullDialogStore",0,function(){let e=new l.PopupTriggerMap;return new i.NullStore(Object.freeze(c(void 0,e)),Object.freeze(g(e)),d)}],301807);var p=e.i(675606),m=e.i(56434),f=e.i(843476);e.s(["useRenderDialogRoot",0,function(e,r){let{children:i,open:n,defaultOpen:l=!1,onOpenChange:d,onOpenChangeComplete:c,disablePointerDismissal:g=!1,modal:x=!0,actionsRef:h,handle:v,triggerId:b,defaultTriggerId:D=null}=r,C="alert-dialog"===e,A=(0,o.useDialogRootContext)(!0),S={modal:!!C||x,disablePointerDismissal:C||g,nested:null!=A,role:C?"alertdialog":"dialog"},T=(0,s.usePopupRootStore)((e,t)=>new u({open:l,openProp:n,activeTriggerId:D,triggerIdProp:b,...S},e,t),!0);T.useControlledProp("openProp",n),T.useControlledProp("triggerIdProp",b),T.useSyncedValues(S),T.useContextCallback("onOpenChange",d),T.useContextCallback("onOpenChangeComplete",c);let P=T.useState("open"),j=T.useState("mounted"),y=T.useState("payload");(0,s.usePopupRootSync)(T,P),(0,s.useImplicitActiveTrigger)(T);let{forceUnmount:N}=(0,s.useOpenStateTransitions)(P,T);t.useImperativeHandle(h,()=>({unmount:N,close:()=>T.setOpen(!1,(0,p.createChangeEventDetails)(m.REASONS.imperativeAction))}),[N,T]);let R=P||j;return(0,f.jsxs)(o.DialogRootContext.Provider,{value:T,children:[v&&(0,f.jsx)(s.PopupHandleAttachment,{handle:v,store:T}),R&&(0,f.jsx)(a.DialogInteractions,{store:T,parentContext:A?.context,isDrawer:"drawer"===e}),"function"==typeof i?i({payload:y}):i]})}],366250)},325326,e=>{"use strict";e.i(247167);var t=e.i(301807),a=e.i(675606),o=e.i(56434),r=e.i(564170);class i extends r.BasePopupHandle{constructor(){super((0,t.createNullDialogStore)(),"Dialog",!1)}open(e){this.openByTrigger(e)}openWithPayload(e){let t=this.attachedStore;null===t||(t.set("payload",e),t.setOpen(!0,(0,a.createChangeEventDetails)(o.REASONS.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}e.s(["DialogHandle",0,i,"createDialogHandle",0,function(){return new i}])},77173,313488,e=>{"use strict";var t=e.i(271645),a=e.i(108821),o=e.i(552245),r=e.i(788015);let i=t.forwardRef(function(e,t){let{render:i,className:n,style:l,id:s,...d}=e,u=(0,a.useDialogRootContext)(),c=(0,r.useBaseUiId)(s);return u.useSyncedValueWithCleanup("titleElementId",c),(0,o.useRenderElement)("h2",e,{ref:t,props:[{id:c},d]})});e.s(["DialogTitle",0,i],77173);var n=e.i(733332),l=e.i(540886),s=e.i(405005),d=e.i(638396),u=e.i(459636),c=e.i(264111),g=e.i(385689),p=e.i(32199);let m=t.forwardRef(function(e,i){let{render:m,className:f,style:x,disabled:h=!1,nativeButton:v=!0,id:b,payload:D,handle:C,...A}=e,S=(0,a.useDialogRootContext)(!0),T=(0,u.usePopupHandleStore)(C)??S;if(!T)throw Error((0,n.default)(79));let P=(0,r.useBaseUiId)(b),j=T.useState("floatingRootContext"),y=T.useState("isOpenedByTrigger",P),N=T.useState("triggerPopupId",P),R=t.useRef(null),{registerTrigger:w,isMountedByThisTrigger:E}=(0,c.useTriggerDataForwarding)(P,R,T,{payload:D}),{getButtonProps:O,buttonRef:k}=(0,l.useButton)({disabled:h,native:v}),I=(0,g.useClick)(j),z=(0,p.useOpenMethodTriggerProps)(()=>T.select("open"),e=>{T.set("openMethod",e)}),B=T.useState("triggerProps",E);return(0,o.useRenderElement)("button",e,{state:{disabled:h,open:y},ref:[k,i,w,R],props:[I.reference,B,z,{[d.CLICK_TRIGGER_IDENTIFIER]:"",id:P,"aria-haspopup":"dialog","aria-expanded":y,"aria-controls":N},A,O],stateAttributesMapping:s.triggerOpenStateMapping})});e.s(["DialogTrigger",0,m],313488)},10199,e=>{"use strict";var t=e.i(209407);let a={...e.i(405005).popupStateMapping,...t.transitionStatusMapping,nestedDialogOpen:e=>e?{"data-nested-dialog-open":""}:null};e.s(["dialogStateAttributesMapping",0,a])},974217,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(552245),o=e.i(108821),r=e.i(625834),i=e.i(10199);let n=t.forwardRef(function(e,t){let{render:n,className:l,style:s,children:d,...u}=e,c=(0,r.useDialogPortalContext)(),g=(0,o.useDialogRootContext)(),p=g.useState("open"),m=g.useState("nested"),f=g.useState("transitionStatus"),x=g.useState("nestedOpenDialogCount"),h=g.useState("mounted"),v=g.useStateSetter("viewportElement");return(0,a.useRenderElement)("div",e,{enabled:c||h,state:{open:p,nested:m,transitionStatus:f,nestedDialogOpen:x>0},ref:[t,v],stateAttributesMapping:i.dialogStateAttributesMapping,props:[{role:"presentation",hidden:!h,style:{pointerEvents:p?void 0:"none"},children:d},u]})});e.s(["DialogViewport",0,n])},984806,e=>{"use strict";var t=e.i(990627),a=e.i(156341);e.s(["getEmptyRootContext",0,function(){return new a.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:new t.PopupTriggerMap,floatingId:void 0,syncOnly:!1,nested:!1,onOpenChange:void 0})}])},18478,e=>{"use strict";var t=e.i(301252);class a extends t.ReactStore{setState(e){}update(e){}set(e,t){}notifyAll(){}}e.s(["NullStore",0,a])},116786,e=>{"use strict";var t=e.i(956789),a=e.i(156341),o=e.i(984806);let r=e=>e.triggerIdProp??e.activeTriggerId,i=e=>e.openProp??e.open,n=e=>(e.popupElement?.id??e.floatingId)||void 0;function l(e,t){return void 0!==t&&i(e)&&r(e)===t}e.s(["createInitialPopupStoreState",0,function(){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:(0,o.getEmptyRootContext)(),floatingId:void 0,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:t.EMPTY_OBJECT,inactiveTriggerProps:t.EMPTY_OBJECT,popupProps:t.EMPTY_OBJECT}},"createPopupFloatingRootContext",0,function(e,t,o=!1){return new a.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0})},"popupStoreSelectors",0,{open:i,mounted:e=>e.mounted,transitionStatus:e=>e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:r,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:n,isTriggerActive:(e,t)=>void 0!==t&&r(e)===t,isOpenedByTrigger:(e,t)=>l(e,t),isMountedByTrigger:(e,t)=>void 0!==t&&r(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>l(e,t)||void 0!==t&&i(e)&&null==r(e)&&1===e.triggerCount?n(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}])},459636,564170,e=>{"use strict";var t=e.i(271645),a=e.i(802239),o=e.i(956789);e.s(["usePopupHandleStore",0,function(e){let r=t.useCallback(t=>void 0===e?o.NOOP:e.subscribeStore(t),[e]),i=t.useCallback(()=>void 0===e?void 0:e.store,[e]);return(0,a.useSyncExternalStore)(r,i,()=>e?.serverStore)}],459636);var r=e.i(733332),i=e.i(675606),n=e.i(56434);class l{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(e,t,a=!0){this.fallbackStore=e,this.componentName=t,this.throwOnMissingTrigger=a}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(e){return this.storeListeners.add(e),()=>{this.storeListeners.delete(e)}}attachStore(e){return this.attachedStores.push(e),this.setActiveStore(e),()=>{let t=this.attachedStores.lastIndexOf(e);-1!==t&&this.attachedStores.splice(t,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(e){this.attachedStoreValue!==e&&(this.attachedStoreValue=e,this.storeListeners.forEach(e=>{e()}))}openByTrigger(e){let t,a=this.attachedStore;if(null!==a){if(e){for(let a=this.attachedStores.length-1;a>=0&&!t;a-=1)t=this.attachedStores[a].context.triggerElements.getById(e);t??=this.fallbackStore.context.triggerElements.getById(e)}if(e&&!t&&this.throwOnMissingTrigger)throw Error((0,r.default)(99,this.componentName,e,this.componentName));a.setOpen(!0,(0,i.createChangeEventDetails)(n.REASONS.imperativeAction,void 0,t))}}closePopup(){let e=this.attachedStore;null===e||e.setOpen(!1,(0,i.createChangeEventDetails)(n.REASONS.imperativeAction))}}e.s(["BasePopupHandle",0,l],564170)},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},992937,e=>{"use strict";var t=e.i(843476),a=e.i(874824),o=e.i(271645),r=e.i(689664),i=e.i(508734);e.s([],558762),e.i(558762);var n=e.i(366250),l=e.i(402820),s=e.i(156736),d=e.i(209793),u=e.i(784324),c=e.i(264951),g=e.i(77173);let p=e.i(313488).DialogTrigger;var m=e.i(974217),f=e.i(325326);class x extends f.DialogHandle{}e.s(["Backdrop",()=>l.DialogBackdrop,"Close",()=>s.DialogClose,"Description",()=>d.DialogDescription,"Handle",0,x,"Popup",()=>u.DialogPopup,"Portal",()=>c.DialogPortal,"Root",0,function(e){return(0,n.useRenderDialogRoot)("alert-dialog",e)},"Title",()=>g.DialogTitle,"Trigger",0,p,"Viewport",()=>m.DialogViewport,"createHandle",0,function(){return new x}],734604);var h=e.i(734604),h=h,v=e.i(975157),b=e.i(519455);function D({...e}){return(0,t.jsx)(h.Root,{"data-slot":"alert-dialog",...e})}function C({...e}){return(0,t.jsx)(h.Trigger,{"data-slot":"alert-dialog-trigger",...e})}function A({...e}){return(0,t.jsx)(h.Portal,{"data-slot":"alert-dialog-portal",...e})}function S({className:e,...a}){return(0,t.jsx)(h.Backdrop,{"data-slot":"alert-dialog-overlay",className:(0,v.cn)("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",e),...a})}function T({className:e,size:a="default",...o}){return(0,t.jsxs)(A,{children:[(0,t.jsx)(S,{}),(0,t.jsx)(h.Popup,{"data-slot":"alert-dialog-content","data-size":a,className:(0,v.cn)("group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",e),...o})]})}function P({className:e,...a}){return(0,t.jsx)("div",{"data-slot":"alert-dialog-header",className:(0,v.cn)("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",e),...a})}function j({className:e,...a}){return(0,t.jsx)("div",{"data-slot":"alert-dialog-footer",className:(0,v.cn)("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",e),...a})}function y({className:e,...a}){return(0,t.jsx)(h.Title,{"data-slot":"alert-dialog-title",className:(0,v.cn)("font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",e),...a})}function N({className:e,...a}){return(0,t.jsx)(h.Description,{"data-slot":"alert-dialog-description",className:(0,v.cn)("text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",e),...a})}function R({className:e,...a}){return(0,t.jsx)(b.Button,{"data-slot":"alert-dialog-action",className:(0,v.cn)(e),...a})}function w({className:e,variant:a="outline",size:o="default",...r}){return(0,t.jsx)(h.Close,{"data-slot":"alert-dialog-cancel",className:(0,v.cn)(e),render:(0,t.jsx)(b.Button,{variant:a,size:o}),...r})}function E({code:e,language:a="tsx"}){let[n,l]=(0,o.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),l(!0),setTimeout(()=>l(!1),2e3)},"aria-label":n?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:n?(0,t.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(i.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}e.s(["default",0,function(){let e=`import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger>Open</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,o=`// Types & Utility Definition for Alert Dialog
import { type VariantProps } from "class-variance-authority";

export interface alertdialogConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type alertdialogState = "idle" | "loading" | "success" | "error";

export function handlealertdialogState(state: alertdialogState): boolean {
  return state === "success";
}`,r=`import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger>Open</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,i=`// Vanilla JavaScript Helper for Alert Dialog
export const defaultalertdialogConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Alert Dialog action triggered", event);
  },
};

export function checkalertdialogReady(config = defaultalertdialogConfig) {
  return !config.disabled;
}`,n=`"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

function AlertDialog({ ...props }: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger({ ...props }: AlertDialogPrimitive.Trigger.Props) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

function AlertDialogPortal({ ...props }: AlertDialogPrimitive.Portal.Props) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

function AlertDialogOverlay({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props) {
  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogContent({
  className,
  size = "default",
  ...props
}: AlertDialogPrimitive.Popup.Props & {
  size?: "default" | "sm"
}) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={size}
        className={cn(
          "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn(
        "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn(
        "font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="alert-dialog-action"
      className={cn(className)}
      {...props}
    />
  )
}

function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: AlertDialogPrimitive.Close.Props &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      className={cn(className)}
      render={<Button variant={variant} size={size} />}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Alert Dialog"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A modal dialog that interrupts the user with important content and expects a response."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsxs)(D,{children:[(0,t.jsx)(C,{children:"Show Dialog"}),(0,t.jsxs)(T,{children:[(0,t.jsxs)(P,{children:[(0,t.jsx)(y,{children:"Are you absolutely sure?"}),(0,t.jsx)(N,{children:"This action cannot be undone. This will permanently delete your account."})]}),(0,t.jsxs)(j,{children:[(0,t.jsx)(w,{children:"Cancel"}),(0,t.jsx)(R,{children:"Continue"})]})]})]})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(a.Tabs,{defaultValue:"cli",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"w-full justify-start border-b rounded-none bg-transparent p-0 gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"cli",className:"rounded-none border-b-2 border-transparent bg-transparent px-0 pb-3 pt-2 shadow-none font-semibold",children:"Command"}),(0,t.jsx)(a.TabsTrigger,{value:"manual",className:"rounded-none border-b-2 border-transparent bg-transparent px-0 pb-3 pt-2 shadow-none font-semibold text-muted-foreground",children:"Manual"})]}),(0,t.jsx)(a.TabsContent,{value:"cli",className:"mt-6",children:(0,t.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full relative",children:[(0,t.jsxs)(a.TabsList,{className:"absolute right-4 top-4 z-10 bg-background/50 backdrop-blur-md",children:[(0,t.jsx)(a.TabsTrigger,{value:"pnpm",children:"pnpm"}),(0,t.jsx)(a.TabsTrigger,{value:"npm",children:"npm"}),(0,t.jsx)(a.TabsTrigger,{value:"yarn",children:"yarn"}),(0,t.jsx)(a.TabsTrigger,{value:"bun",children:"bun"})]}),(0,t.jsx)(a.TabsContent,{value:"pnpm",children:(0,t.jsx)(E,{code:"pnpm dlx @alvinahmad/ui add alert-dialog",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"npm",children:(0,t.jsx)(E,{code:"npx @alvinahmad/ui add alert-dialog",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"yarn",children:(0,t.jsx)(E,{code:"npx @alvinahmad/ui add alert-dialog",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"bun",children:(0,t.jsx)(E,{code:"bunx --bun @alvinahmad/ui add alert-dialog",language:"bash"})})]})}),(0,t.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(E,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/alert-dialog.tsx"}),":"]}),(0,t.jsx)(E,{code:n,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(E,{code:e,language:"tsx"})}),(0,t.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(E,{code:o,language:"ts"})}),(0,t.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(E,{code:r,language:"jsx"})}),(0,t.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(E,{code:i,language:"js"})})]})]})]})}],992937)},874824,e=>{"use strict";var t=e.i(843476),a=e.i(271645),o=e.i(975157);let r=a.createContext(void 0);function i(){let e=a.useContext(r);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:i,className:n,...l}){let[s,d]=a.useState(e||"");return(0,t.jsx)(r.Provider,{value:{activeTab:s,setActiveTab:d},children:(0,t.jsx)("div",{className:(0,o.cn)("w-full",n),...l,children:i})})},"TabsContent",0,function({value:e,children:a,className:r,...n}){let{activeTab:l}=i(),s=l===e;return s?(0,t.jsx)("div",{role:"tabpanel","data-state":s?"active":"inactive",className:(0,o.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",r),...n,children:a}):null},"TabsList",0,function({children:e,className:a,...r}){return(0,t.jsx)("div",{className:(0,o.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...r,children:e})},"TabsTrigger",0,function({value:e,children:a,className:r,...n}){let{activeTab:l,setActiveTab:s}=i(),d=l===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>s(e),className:(0,o.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",r),...n,children:a})}])}]);