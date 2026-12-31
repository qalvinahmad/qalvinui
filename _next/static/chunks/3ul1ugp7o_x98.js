(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,402820,784324,e=>{"use strict";var t=e.i(271645),a=e.i(108821),o=e.i(552245),s=e.i(405005);let n=t.forwardRef(function(e,t){let{render:n,className:i,style:r,forceRender:l=!1,...d}=e,u=(0,a.useDialogRootContext)(),c=u.useState("open"),p=u.useState("nested"),g=u.useState("mounted"),h=u.useState("transitionStatus");return(0,o.useRenderElement)("div",e,{state:{open:c,transitionStatus:h},ref:[u.context.backdropRef,t],stateAttributesMapping:s.popupTransitionStateMapping,props:[{role:"presentation",hidden:!g,style:{userSelect:"none",WebkitUserSelect:"none"}},d],enabled:l||!p})});e.s(["DialogBackdrop",0,n],402820);var i=e.i(61487),r=e.i(625834),l=e.i(137584),d=e.i(673327),u=e.i(264111),c=e.i(10199),p=e.i(843476);let g=t.forwardRef(function(e,t){let{render:s,className:n,style:g,finalFocus:h,initialFocus:m,...f}=e,x=(0,a.useDialogRootContext)(),b=x.useState("descriptionElementId"),v=x.useState("disablePointerDismissal"),S=x.useState("floatingRootContext"),C=x.useState("popupProps"),y=x.useState("modal"),T=x.useState("mounted"),j=x.useState("nested"),P=x.useState("nestedOpenDialogCount"),D=x.useState("open"),N=x.useState("openMethod"),w=x.useState("titleElementId"),R=x.useState("transitionStatus"),E=x.useState("role"),O=S.useState("floatingId");(0,r.useDialogPortalContext)(),(0,l.useOpenChangeComplete)({open:D,ref:x.context.popupRef,onComplete(){D&&x.context.onOpenChangeComplete?.(!0)}});let k=void 0===m?(0,u.createDefaultInitialFocus)(x.context.popupRef):m,I=x.useStateSetter("popupElement"),B=(0,o.useRenderElement)("div",e,{state:{open:D,nested:j,transitionStatus:R,nestedDialogOpen:P>0},props:[C,{id:O,"aria-labelledby":w,"aria-describedby":b,role:E,...u.FOCUSABLE_POPUP_PROPS,hidden:!T,onKeyDown(e){d.COMPOSITE_KEYS.has(e.key)&&e.stopPropagation()},style:{"--nested-dialogs":P}},f],ref:[t,x.context.popupRef,I],stateAttributesMapping:c.dialogStateAttributesMapping});return(0,p.jsx)(i.FloatingFocusManager,{context:S,openInteractionType:N,disabled:!T,closeOnFocusOut:!v,initialFocus:k,returnFocus:h,modal:!1!==y,restoreFocus:"popup",children:B})});e.s(["DialogPopup",0,g],784324)},156736,209793,625834,e=>{"use strict";var t=e.i(271645),a=e.i(108821),o=e.i(552245),s=e.i(540886),n=e.i(675606),i=e.i(56434);let r=t.forwardRef(function(e,t){let{render:r,className:l,style:d,disabled:u=!1,nativeButton:c=!0,...p}=e,g=(0,a.useDialogRootContext)(),h=g.useState("open"),{getButtonProps:m,buttonRef:f}=(0,s.useButton)({disabled:u,native:c});return(0,o.useRenderElement)("button",e,{state:{disabled:u},ref:[t,f],props:[{onClick:function(e){h&&g.setOpen(!1,(0,n.createChangeEventDetails)(i.REASONS.closePress,e.nativeEvent))}},p,m]})});e.s(["DialogClose",0,r],156736);var l=e.i(788015);let d=t.forwardRef(function(e,t){let{render:s,className:n,style:i,id:r,...d}=e,u=(0,a.useDialogRootContext)(),c=(0,l.useBaseUiId)(r);return u.useSyncedValueWithCleanup("descriptionElementId",c),(0,o.useRenderElement)("p",e,{ref:t,props:[{id:c},d]})});e.s(["DialogDescription",0,d],209793);var u=e.i(733332);let c=t.createContext(void 0);e.s(["DialogPortalContext",0,c,"useDialogPortalContext",0,function(){let e=t.useContext(c);if(void 0===e)throw Error((0,u.default)(26));return e}],625834)},353753,e=>{"use strict";e.s([],914651),e.i(914651);var t=e.i(402820),a=e.i(156736),o=e.i(209793),s=e.i(784324),n=e.i(264951),i=e.i(366250),r=e.i(974217),l=e.i(77173),d=e.i(313488),u=e.i(325326);e.s(["Backdrop",()=>t.DialogBackdrop,"Close",()=>a.DialogClose,"Description",()=>o.DialogDescription,"Handle",()=>u.DialogHandle,"Popup",()=>s.DialogPopup,"Portal",()=>n.DialogPortal,"Root",0,function(e){return(0,i.useRenderDialogRoot)("dialog",e)},"Title",()=>l.DialogTitle,"Trigger",()=>d.DialogTrigger,"Viewport",()=>r.DialogViewport,"createHandle",()=>u.createDialogHandle],828376);var c=e.i(828376);e.s(["Dialog",0,c],353753)},264951,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(144394),o=e.i(726674),s=e.i(108821),n=e.i(625834),i=e.i(426),r=e.i(843476);let l=t.forwardRef(function(e,t){let{keepMounted:l=!1,...d}=e,u=(0,s.useDialogRootContext)(),c=u.useState("mounted"),p=u.useState("modal"),g=u.useState("open");return c||l?(0,r.jsx)(n.DialogPortalContext.Provider,{value:l,children:(0,r.jsxs)(o.FloatingPortal,{ref:t,...d,children:[c&&!0===p&&(0,r.jsx)(i.InternalBackdrop,{ref:u.context.internalBackdropRef,inert:(0,a.inertValue)(!g)}),e.children]})}):null});e.s(["DialogPortal",0,l])},108821,e=>{"use strict";e.i(247167);var t=e.i(733332),a=e.i(271645);let o=a.createContext(void 0);e.s(["DialogRootContext",0,o,"useDialogRootContext",0,function(e){let s=a.useContext(o);if(!e&&void 0===s)throw Error((0,t.default)(27));return s}])},67530,e=>{"use strict";var t=e.i(271645),a=e.i(146376),o=e.i(145484),s=e.i(17989),n=e.i(647554),i=e.i(264111);e.s(["DialogInteractions",0,function({store:e,parentContext:r,isDrawer:l}){let d=e.useState("open"),u=e.useState("disablePointerDismissal"),c=e.useState("modal"),p=e.useState("popupElement"),g=e.useState("floatingRootContext"),[h,m]=t.useState(0),[f,x]=t.useState(0),b=0===h,v=(0,s.useDismiss)(g,{outsidePressEvent:()=>e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:"trap-focus"===c?"sloppy":"intentional",touch:"sloppy"},outsidePress(t){if(!e.context.outsidePressEnabledRef.current||"button"in t&&0!==t.button)return!1;if("touches"in t){if("touchend"===t.type){if(1!==t.changedTouches.length||0!==t.touches.length)return!1}else if(1!==t.touches.length)return!1}let a=(0,n.getTarget)(t);if(b&&!u){if(c){let t=e.context.internalBackdropRef.current,o=e.context.backdropRef.current;return!t&&!o||t===a||o===a||(0,n.contains)(a,p)&&!a?.hasAttribute("data-base-ui-portal")}return!0}return!1},escapeKey:b});return(0,o.useScrollLock)(d&&!0===c,p),e.useContextCallback("onNestedDialogOpen",(e,t)=>{m(e),x(t)}),(0,a.useIsoLayoutEffect)(()=>(r?.onNestedDialogOpen&&(d?r.onNestedDialogOpen(h+1,f+ +!!l):r.onNestedDialogOpen(0,0)),()=>{r?.onNestedDialogOpen&&d&&r.onNestedDialogOpen(0,0)}),[l,d,h,f,r]),(0,i.usePopupInteractionProps)(e,{activeTriggerProps:v.reference,inactiveTriggerProps:v.trigger,popupProps:v.floating,nestedOpenDialogCount:h,nestedOpenDrawerCount:f}),null}])},366250,301807,e=>{"use strict";var t=e.i(271645),a=e.i(67530),o=e.i(108821),s=e.i(301252),n=e.i(18478),i=e.i(116786),r=e.i(990627),l=e.i(264111);let d={...i.popupStoreSelectors,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role};class u extends s.ReactStore{constructor(e,t,a){const o=new r.PopupTriggerMap;super(c(e,o,t,a),p(o),d)}setOpen=(e,t)=>{if(t.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},e||null!=t.trigger||null==this.state.activeTriggerId||(t.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(e,t),t.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(e,t);let a={open:e};(0,l.setPopupOpenState)(a,e,t.trigger),this.update(a)}}function c(e,t,a,o=!1){let s={...(0,i.createInitialPopupStoreState)(),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e};return s.floatingRootContext=(0,i.createPopupFloatingRootContext)(t,a,o),s}function p(e){return{popupRef:t.createRef(),backdropRef:t.createRef(),internalBackdropRef:t.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}e.s(["DialogStore",0,u,"createNullDialogStore",0,function(){let e=new r.PopupTriggerMap;return new n.NullStore(Object.freeze(c(void 0,e)),Object.freeze(p(e)),d)}],301807);var g=e.i(675606),h=e.i(56434),m=e.i(843476);e.s(["useRenderDialogRoot",0,function(e,s){let{children:n,open:i,defaultOpen:r=!1,onOpenChange:d,onOpenChangeComplete:c,disablePointerDismissal:p=!1,modal:f=!0,actionsRef:x,handle:b,triggerId:v,defaultTriggerId:S=null}=s,C="alert-dialog"===e,y=(0,o.useDialogRootContext)(!0),T={modal:!!C||f,disablePointerDismissal:C||p,nested:null!=y,role:C?"alertdialog":"dialog"},j=(0,l.usePopupRootStore)((e,t)=>new u({open:r,openProp:i,activeTriggerId:S,triggerIdProp:v,...T},e,t),!0);j.useControlledProp("openProp",i),j.useControlledProp("triggerIdProp",v),j.useSyncedValues(T),j.useContextCallback("onOpenChange",d),j.useContextCallback("onOpenChangeComplete",c);let P=j.useState("open"),D=j.useState("mounted"),N=j.useState("payload");(0,l.usePopupRootSync)(j,P),(0,l.useImplicitActiveTrigger)(j);let{forceUnmount:w}=(0,l.useOpenStateTransitions)(P,j);t.useImperativeHandle(x,()=>({unmount:w,close:()=>j.setOpen(!1,(0,g.createChangeEventDetails)(h.REASONS.imperativeAction))}),[w,j]);let R=P||D;return(0,m.jsxs)(o.DialogRootContext.Provider,{value:j,children:[b&&(0,m.jsx)(l.PopupHandleAttachment,{handle:b,store:j}),R&&(0,m.jsx)(a.DialogInteractions,{store:j,parentContext:y?.context,isDrawer:"drawer"===e}),"function"==typeof n?n({payload:N}):n]})}],366250)},325326,e=>{"use strict";e.i(247167);var t=e.i(301807),a=e.i(675606),o=e.i(56434),s=e.i(564170);class n extends s.BasePopupHandle{constructor(){super((0,t.createNullDialogStore)(),"Dialog",!1)}open(e){this.openByTrigger(e)}openWithPayload(e){let t=this.attachedStore;null===t||(t.set("payload",e),t.setOpen(!0,(0,a.createChangeEventDetails)(o.REASONS.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}e.s(["DialogHandle",0,n,"createDialogHandle",0,function(){return new n}])},77173,313488,e=>{"use strict";var t=e.i(271645),a=e.i(108821),o=e.i(552245),s=e.i(788015);let n=t.forwardRef(function(e,t){let{render:n,className:i,style:r,id:l,...d}=e,u=(0,a.useDialogRootContext)(),c=(0,s.useBaseUiId)(l);return u.useSyncedValueWithCleanup("titleElementId",c),(0,o.useRenderElement)("h2",e,{ref:t,props:[{id:c},d]})});e.s(["DialogTitle",0,n],77173);var i=e.i(733332),r=e.i(540886),l=e.i(405005),d=e.i(638396),u=e.i(459636),c=e.i(264111),p=e.i(385689),g=e.i(32199);let h=t.forwardRef(function(e,n){let{render:h,className:m,style:f,disabled:x=!1,nativeButton:b=!0,id:v,payload:S,handle:C,...y}=e,T=(0,a.useDialogRootContext)(!0),j=(0,u.usePopupHandleStore)(C)??T;if(!j)throw Error((0,i.default)(79));let P=(0,s.useBaseUiId)(v),D=j.useState("floatingRootContext"),N=j.useState("isOpenedByTrigger",P),w=j.useState("triggerPopupId",P),R=t.useRef(null),{registerTrigger:E,isMountedByThisTrigger:O}=(0,c.useTriggerDataForwarding)(P,R,j,{payload:S}),{getButtonProps:k,buttonRef:I}=(0,r.useButton)({disabled:x,native:b}),B=(0,p.useClick)(D),M=(0,g.useOpenMethodTriggerProps)(()=>j.select("open"),e=>{j.set("openMethod",e)}),A=j.useState("triggerProps",O);return(0,o.useRenderElement)("button",e,{state:{disabled:x,open:N},ref:[I,n,E,R],props:[B.reference,A,M,{[d.CLICK_TRIGGER_IDENTIFIER]:"",id:P,"aria-haspopup":"dialog","aria-expanded":N,"aria-controls":w},y,k],stateAttributesMapping:l.triggerOpenStateMapping})});e.s(["DialogTrigger",0,h],313488)},10199,e=>{"use strict";var t=e.i(209407);let a={...e.i(405005).popupStateMapping,...t.transitionStatusMapping,nestedDialogOpen:e=>e?{"data-nested-dialog-open":""}:null};e.s(["dialogStateAttributesMapping",0,a])},974217,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(552245),o=e.i(108821),s=e.i(625834),n=e.i(10199);let i=t.forwardRef(function(e,t){let{render:i,className:r,style:l,children:d,...u}=e,c=(0,s.useDialogPortalContext)(),p=(0,o.useDialogRootContext)(),g=p.useState("open"),h=p.useState("nested"),m=p.useState("transitionStatus"),f=p.useState("nestedOpenDialogCount"),x=p.useState("mounted"),b=p.useStateSetter("viewportElement");return(0,a.useRenderElement)("div",e,{enabled:c||x,state:{open:g,nested:h,transitionStatus:m,nestedDialogOpen:f>0},ref:[t,b],stateAttributesMapping:n.dialogStateAttributesMapping,props:[{role:"presentation",hidden:!x,style:{pointerEvents:g?void 0:"none"},children:d},u]})});e.s(["DialogViewport",0,i])},984806,e=>{"use strict";var t=e.i(990627),a=e.i(156341);e.s(["getEmptyRootContext",0,function(){return new a.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:new t.PopupTriggerMap,floatingId:void 0,syncOnly:!1,nested:!1,onOpenChange:void 0})}])},18478,e=>{"use strict";var t=e.i(301252);class a extends t.ReactStore{setState(e){}update(e){}set(e,t){}notifyAll(){}}e.s(["NullStore",0,a])},116786,e=>{"use strict";var t=e.i(956789),a=e.i(156341),o=e.i(984806);let s=e=>e.triggerIdProp??e.activeTriggerId,n=e=>e.openProp??e.open,i=e=>(e.popupElement?.id??e.floatingId)||void 0;function r(e,t){return void 0!==t&&n(e)&&s(e)===t}e.s(["createInitialPopupStoreState",0,function(){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:(0,o.getEmptyRootContext)(),floatingId:void 0,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:t.EMPTY_OBJECT,inactiveTriggerProps:t.EMPTY_OBJECT,popupProps:t.EMPTY_OBJECT}},"createPopupFloatingRootContext",0,function(e,t,o=!1){return new a.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0})},"popupStoreSelectors",0,{open:n,mounted:e=>e.mounted,transitionStatus:e=>e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:s,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:i,isTriggerActive:(e,t)=>void 0!==t&&s(e)===t,isOpenedByTrigger:(e,t)=>r(e,t),isMountedByTrigger:(e,t)=>void 0!==t&&s(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>r(e,t)||void 0!==t&&n(e)&&null==s(e)&&1===e.triggerCount?i(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}])},459636,564170,e=>{"use strict";var t=e.i(271645),a=e.i(802239),o=e.i(956789);e.s(["usePopupHandleStore",0,function(e){let s=t.useCallback(t=>void 0===e?o.NOOP:e.subscribeStore(t),[e]),n=t.useCallback(()=>void 0===e?void 0:e.store,[e]);return(0,a.useSyncExternalStore)(s,n,()=>e?.serverStore)}],459636);var s=e.i(733332),n=e.i(675606),i=e.i(56434);class r{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(e,t,a=!0){this.fallbackStore=e,this.componentName=t,this.throwOnMissingTrigger=a}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(e){return this.storeListeners.add(e),()=>{this.storeListeners.delete(e)}}attachStore(e){return this.attachedStores.push(e),this.setActiveStore(e),()=>{let t=this.attachedStores.lastIndexOf(e);-1!==t&&this.attachedStores.splice(t,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(e){this.attachedStoreValue!==e&&(this.attachedStoreValue=e,this.storeListeners.forEach(e=>{e()}))}openByTrigger(e){let t,a=this.attachedStore;if(null!==a){if(e){for(let a=this.attachedStores.length-1;a>=0&&!t;a-=1)t=this.attachedStores[a].context.triggerElements.getById(e);t??=this.fallbackStore.context.triggerElements.getById(e)}if(e&&!t&&this.throwOnMissingTrigger)throw Error((0,s.default)(99,this.componentName,e,this.componentName));a.setOpen(!0,(0,n.createChangeEventDetails)(i.REASONS.imperativeAction,void 0,t))}}closePopup(){let e=this.attachedStore;null===e||e.setOpen(!1,(0,n.createChangeEventDetails)(i.REASONS.imperativeAction))}}e.s(["BasePopupHandle",0,r],564170)},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},814387,e=>{"use strict";let t=(0,e.i(456420).default)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);e.s(["default",0,t])},560964,e=>{"use strict";var t=e.i(814387);e.s(["XIcon",()=>t.default])},799025,e=>{"use strict";var t=e.i(843476),a=e.i(874824),o=e.i(271645),s=e.i(689664),n=e.i(508734),i=e.i(353753),r=e.i(975157),l=e.i(519455),d=e.i(560964);function u({...e}){return(0,t.jsx)(i.Dialog.Root,{"data-slot":"sheet",...e})}function c({...e}){return(0,t.jsx)(i.Dialog.Trigger,{"data-slot":"sheet-trigger",...e})}function p({...e}){return(0,t.jsx)(i.Dialog.Portal,{"data-slot":"sheet-portal",...e})}function g({className:e,...a}){return(0,t.jsx)(i.Dialog.Backdrop,{"data-slot":"sheet-overlay",className:(0,r.cn)("fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs",e),...a})}function h({className:e,children:a,side:o="right",showCloseButton:s=!0,...n}){return(0,t.jsxs)(p,{children:[(0,t.jsx)(g,{}),(0,t.jsxs)(i.Dialog.Popup,{"data-slot":"sheet-content","data-side":o,className:(0,r.cn)("fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",e),...n,children:[a,s&&(0,t.jsxs)(i.Dialog.Close,{"data-slot":"sheet-close",render:(0,t.jsx)(l.Button,{variant:"ghost",className:"absolute top-3 right-3",size:"icon-sm"}),children:[(0,t.jsx)(d.XIcon,{}),(0,t.jsx)("span",{className:"sr-only",children:"Close"})]})]})]})}function m({className:e,...a}){return(0,t.jsx)("div",{"data-slot":"sheet-header",className:(0,r.cn)("flex flex-col gap-0.5 p-4",e),...a})}function f({className:e,...a}){return(0,t.jsx)(i.Dialog.Title,{"data-slot":"sheet-title",className:(0,r.cn)("font-heading text-base font-medium text-foreground",e),...a})}function x({className:e,...a}){return(0,t.jsx)(i.Dialog.Description,{"data-slot":"sheet-description",className:(0,r.cn)("text-sm text-muted-foreground",e),...a})}function b({code:e,language:a="tsx"}){let[i,r]=(0,o.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),r(!0),setTimeout(()=>r(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,t.jsx)(s.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function v(){return(0,t.jsxs)(u,{children:[(0,t.jsx)(c,{render:(0,t.jsx)(l.Button,{variant:"outline",children:"Open Sheet"})}),(0,t.jsx)(h,{children:(0,t.jsxs)(m,{children:[(0,t.jsx)(f,{children:"Edit profile"}),(0,t.jsx)(x,{children:"Make changes to your profile here. Click save when you're done."})]})})]})}e.s(["default",0,function(){let e=`import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

export function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline">Open Sheet</Button>} />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Sheet Title</SheetTitle>
          <SheetDescription>Sheet description</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}`,o=`// Types & Utility Definition for Sheet
import { type VariantProps } from "class-variance-authority";

export interface sheetConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type sheetState = "idle" | "loading" | "success" | "error";

export function handlesheetState(state: sheetState): boolean {
  return state === "success";
}`,s=`import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

export function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline">Open Sheet</Button>} />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Sheet Title</SheetTitle>
          <SheetDescription>Sheet description</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}`,n=`// Vanilla JavaScript Helper for Sheet
export const defaultsheetConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Sheet action triggered", event);
  },
};

export function checksheetReady(config = defaultsheetConfig) {
  return !config.disabled;
}`,i=`"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-3 right-3"
                size="icon-sm"
              />
            }
          >
            <XIcon
            />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-0.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "font-heading text-base font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Sheet"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Extends the Dialog component to display content that complements the main screen."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(v,{})})}),(0,t.jsx)(a.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(v,{})})}),(0,t.jsx)(a.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(v,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(a.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(a.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(a.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(a.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(a.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(a.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(a.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(b,{code:"pnpm dlx @alvinahmad/ui add sheet",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(b,{code:"npx @alvinahmad/ui add sheet",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(b,{code:"npx @alvinahmad/ui add sheet",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(b,{code:"bunx @alvinahmad/ui add sheet",language:"bash"})})]})}),(0,t.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(b,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/sheet.tsx"}),":"]}),(0,t.jsx)(b,{code:i,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(b,{code:e,language:"tsx"})}),(0,t.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(b,{code:o,language:"ts"})}),(0,t.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(b,{code:s,language:"jsx"})}),(0,t.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(b,{code:n,language:"js"})})]})]})]})}],799025)},874824,e=>{"use strict";var t=e.i(843476),a=e.i(271645),o=e.i(975157);let s=a.createContext(void 0);function n(){let e=a.useContext(s);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:i,...r}){let[l,d]=a.useState(e||"");return(0,t.jsx)(s.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,t.jsx)("div",{className:(0,o.cn)("w-full",i),...r,children:n})})},"TabsContent",0,function({value:e,children:a,className:s,...i}){let{activeTab:r}=n(),l=r===e;return l?(0,t.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,o.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",s),...i,children:a}):null},"TabsList",0,function({children:e,className:a,...s}){return(0,t.jsx)("div",{className:(0,o.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...s,children:e})},"TabsTrigger",0,function({value:e,children:a,className:s,...i}){let{activeTab:r,setActiveTab:l}=n(),d=r===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,o.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",s),...i,children:a})}])}]);