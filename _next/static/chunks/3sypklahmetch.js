(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,402820,784324,e=>{"use strict";var t=e.i(271645),o=e.i(108821),a=e.i(552245),i=e.i(405005);let n=t.forwardRef(function(e,t){let{render:n,className:r,style:s,forceRender:l=!1,...d}=e,u=(0,o.useDialogRootContext)(),c=u.useState("open"),p=u.useState("nested"),g=u.useState("mounted"),m=u.useState("transitionStatus");return(0,a.useRenderElement)("div",e,{state:{open:c,transitionStatus:m},ref:[u.context.backdropRef,t],stateAttributesMapping:i.popupTransitionStateMapping,props:[{role:"presentation",hidden:!g,style:{userSelect:"none",WebkitUserSelect:"none"}},d],enabled:l||!p})});e.s(["DialogBackdrop",0,n],402820);var r=e.i(61487),s=e.i(625834),l=e.i(137584),d=e.i(673327),u=e.i(264111),c=e.i(10199),p=e.i(843476);let g=t.forwardRef(function(e,t){let{render:i,className:n,style:g,finalFocus:m,initialFocus:f,...x}=e,h=(0,o.useDialogRootContext)(),v=h.useState("descriptionElementId"),b=h.useState("disablePointerDismissal"),D=h.useState("floatingRootContext"),C=h.useState("popupProps"),S=h.useState("modal"),j=h.useState("mounted"),T=h.useState("nested"),P=h.useState("nestedOpenDialogCount"),N=h.useState("open"),y=h.useState("openMethod"),w=h.useState("titleElementId"),R=h.useState("transitionStatus"),E=h.useState("role"),O=D.useState("floatingId");(0,s.useDialogPortalContext)(),(0,l.useOpenChangeComplete)({open:N,ref:h.context.popupRef,onComplete(){N&&h.context.onOpenChangeComplete?.(!0)}});let I=void 0===f?(0,u.createDefaultInitialFocus)(h.context.popupRef):f,k=h.useStateSetter("popupElement"),B=(0,a.useRenderElement)("div",e,{state:{open:N,nested:T,transitionStatus:R,nestedDialogOpen:P>0},props:[C,{id:O,"aria-labelledby":w,"aria-describedby":v,role:E,...u.FOCUSABLE_POPUP_PROPS,hidden:!j,onKeyDown(e){d.COMPOSITE_KEYS.has(e.key)&&e.stopPropagation()},style:{"--nested-dialogs":P}},x],ref:[t,h.context.popupRef,k],stateAttributesMapping:c.dialogStateAttributesMapping});return(0,p.jsx)(r.FloatingFocusManager,{context:D,openInteractionType:y,disabled:!j,closeOnFocusOut:!b,initialFocus:I,returnFocus:m,modal:!1!==S,restoreFocus:"popup",children:B})});e.s(["DialogPopup",0,g],784324)},156736,209793,625834,e=>{"use strict";var t=e.i(271645),o=e.i(108821),a=e.i(552245),i=e.i(540886),n=e.i(675606),r=e.i(56434);let s=t.forwardRef(function(e,t){let{render:s,className:l,style:d,disabled:u=!1,nativeButton:c=!0,...p}=e,g=(0,o.useDialogRootContext)(),m=g.useState("open"),{getButtonProps:f,buttonRef:x}=(0,i.useButton)({disabled:u,native:c});return(0,a.useRenderElement)("button",e,{state:{disabled:u},ref:[t,x],props:[{onClick:function(e){m&&g.setOpen(!1,(0,n.createChangeEventDetails)(r.REASONS.closePress,e.nativeEvent))}},p,f]})});e.s(["DialogClose",0,s],156736);var l=e.i(788015);let d=t.forwardRef(function(e,t){let{render:i,className:n,style:r,id:s,...d}=e,u=(0,o.useDialogRootContext)(),c=(0,l.useBaseUiId)(s);return u.useSyncedValueWithCleanup("descriptionElementId",c),(0,a.useRenderElement)("p",e,{ref:t,props:[{id:c},d]})});e.s(["DialogDescription",0,d],209793);var u=e.i(733332);let c=t.createContext(void 0);e.s(["DialogPortalContext",0,c,"useDialogPortalContext",0,function(){let e=t.useContext(c);if(void 0===e)throw Error((0,u.default)(26));return e}],625834)},353753,e=>{"use strict";e.s([],914651),e.i(914651);var t=e.i(402820),o=e.i(156736),a=e.i(209793),i=e.i(784324),n=e.i(264951),r=e.i(366250),s=e.i(974217),l=e.i(77173),d=e.i(313488),u=e.i(325326);e.s(["Backdrop",()=>t.DialogBackdrop,"Close",()=>o.DialogClose,"Description",()=>a.DialogDescription,"Handle",()=>u.DialogHandle,"Popup",()=>i.DialogPopup,"Portal",()=>n.DialogPortal,"Root",0,function(e){return(0,r.useRenderDialogRoot)("dialog",e)},"Title",()=>l.DialogTitle,"Trigger",()=>d.DialogTrigger,"Viewport",()=>s.DialogViewport,"createHandle",()=>u.createDialogHandle],828376);var c=e.i(828376);e.s(["Dialog",0,c],353753)},264951,e=>{"use strict";e.i(247167);var t=e.i(271645),o=e.i(144394),a=e.i(726674),i=e.i(108821),n=e.i(625834),r=e.i(426),s=e.i(843476);let l=t.forwardRef(function(e,t){let{keepMounted:l=!1,...d}=e,u=(0,i.useDialogRootContext)(),c=u.useState("mounted"),p=u.useState("modal"),g=u.useState("open");return c||l?(0,s.jsx)(n.DialogPortalContext.Provider,{value:l,children:(0,s.jsxs)(a.FloatingPortal,{ref:t,...d,children:[c&&!0===p&&(0,s.jsx)(r.InternalBackdrop,{ref:u.context.internalBackdropRef,inert:(0,o.inertValue)(!g)}),e.children]})}):null});e.s(["DialogPortal",0,l])},108821,e=>{"use strict";e.i(247167);var t=e.i(733332),o=e.i(271645);let a=o.createContext(void 0);e.s(["DialogRootContext",0,a,"useDialogRootContext",0,function(e){let i=o.useContext(a);if(!e&&void 0===i)throw Error((0,t.default)(27));return i}])},67530,e=>{"use strict";var t=e.i(271645),o=e.i(146376),a=e.i(145484),i=e.i(17989),n=e.i(647554),r=e.i(264111);e.s(["DialogInteractions",0,function({store:e,parentContext:s,isDrawer:l}){let d=e.useState("open"),u=e.useState("disablePointerDismissal"),c=e.useState("modal"),p=e.useState("popupElement"),g=e.useState("floatingRootContext"),[m,f]=t.useState(0),[x,h]=t.useState(0),v=0===m,b=(0,i.useDismiss)(g,{outsidePressEvent:()=>e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:"trap-focus"===c?"sloppy":"intentional",touch:"sloppy"},outsidePress(t){if(!e.context.outsidePressEnabledRef.current||"button"in t&&0!==t.button)return!1;if("touches"in t){if("touchend"===t.type){if(1!==t.changedTouches.length||0!==t.touches.length)return!1}else if(1!==t.touches.length)return!1}let o=(0,n.getTarget)(t);if(v&&!u){if(c){let t=e.context.internalBackdropRef.current,a=e.context.backdropRef.current;return!t&&!a||t===o||a===o||(0,n.contains)(o,p)&&!o?.hasAttribute("data-base-ui-portal")}return!0}return!1},escapeKey:v});return(0,a.useScrollLock)(d&&!0===c,p),e.useContextCallback("onNestedDialogOpen",(e,t)=>{f(e),h(t)}),(0,o.useIsoLayoutEffect)(()=>(s?.onNestedDialogOpen&&(d?s.onNestedDialogOpen(m+1,x+ +!!l):s.onNestedDialogOpen(0,0)),()=>{s?.onNestedDialogOpen&&d&&s.onNestedDialogOpen(0,0)}),[l,d,m,x,s]),(0,r.usePopupInteractionProps)(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:m,nestedOpenDrawerCount:x}),null}])},366250,301807,e=>{"use strict";var t=e.i(271645),o=e.i(67530),a=e.i(108821),i=e.i(301252),n=e.i(18478),r=e.i(116786),s=e.i(990627),l=e.i(264111);let d={...r.popupStoreSelectors,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role};class u extends i.ReactStore{constructor(e,t,o){const a=new s.PopupTriggerMap;super(c(e,a,t,o),p(a),d)}setOpen=(e,t)=>{if(t.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},e||null!=t.trigger||null==this.state.activeTriggerId||(t.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(e,t),t.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(e,t);let o={open:e};(0,l.setPopupOpenState)(o,e,t.trigger),this.update(o)}}function c(e,t,o,a=!1){let i={...(0,r.createInitialPopupStoreState)(),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e};return i.floatingRootContext=(0,r.createPopupFloatingRootContext)(t,o,a),i}function p(e){return{popupRef:t.createRef(),backdropRef:t.createRef(),internalBackdropRef:t.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}e.s(["DialogStore",0,u,"createNullDialogStore",0,function(){let e=new s.PopupTriggerMap;return new n.NullStore(Object.freeze(c(void 0,e)),Object.freeze(p(e)),d)}],301807);var g=e.i(675606),m=e.i(56434),f=e.i(843476);e.s(["useRenderDialogRoot",0,function(e,i){let{children:n,open:r,defaultOpen:s=!1,onOpenChange:d,onOpenChangeComplete:c,disablePointerDismissal:p=!1,modal:x=!0,actionsRef:h,handle:v,triggerId:b,defaultTriggerId:D=null}=i,C="alert-dialog"===e,S=(0,a.useDialogRootContext)(!0),j={modal:!!C||x,disablePointerDismissal:C||p,nested:null!=S,role:C?"alertdialog":"dialog"},T=(0,l.usePopupRootStore)((e,t)=>new u({open:s,openProp:r,activeTriggerId:D,triggerIdProp:b,...j},e,t),!0);T.useControlledProp("openProp",r),T.useControlledProp("triggerIdProp",b),T.useSyncedValues(j),T.useContextCallback("onOpenChange",d),T.useContextCallback("onOpenChangeComplete",c);let P=T.useState("open"),N=T.useState("mounted"),y=T.useState("payload");(0,l.usePopupRootSync)(T,P),(0,l.useImplicitActiveTrigger)(T);let{forceUnmount:w}=(0,l.useOpenStateTransitions)(P,T);t.useImperativeHandle(h,()=>({unmount:w,close:()=>T.setOpen(!1,(0,g.createChangeEventDetails)(m.REASONS.imperativeAction))}),[w,T]);let R=P||N;return(0,f.jsxs)(a.DialogRootContext.Provider,{value:T,children:[v&&(0,f.jsx)(l.PopupHandleAttachment,{handle:v,store:T}),R&&(0,f.jsx)(o.DialogInteractions,{store:T,parentContext:S?.context,isDrawer:"drawer"===e}),"function"==typeof n?n({payload:y}):n]})}],366250)},325326,e=>{"use strict";e.i(247167);var t=e.i(301807),o=e.i(675606),a=e.i(56434),i=e.i(564170);class n extends i.BasePopupHandle{constructor(){super((0,t.createNullDialogStore)(),"Dialog",!1)}open(e){this.openByTrigger(e)}openWithPayload(e){let t=this.attachedStore;null===t||(t.set("payload",e),t.setOpen(!0,(0,o.createChangeEventDetails)(a.REASONS.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}e.s(["DialogHandle",0,n,"createDialogHandle",0,function(){return new n}])},77173,313488,e=>{"use strict";var t=e.i(271645),o=e.i(108821),a=e.i(552245),i=e.i(788015);let n=t.forwardRef(function(e,t){let{render:n,className:r,style:s,id:l,...d}=e,u=(0,o.useDialogRootContext)(),c=(0,i.useBaseUiId)(l);return u.useSyncedValueWithCleanup("titleElementId",c),(0,a.useRenderElement)("h2",e,{ref:t,props:[{id:c},d]})});e.s(["DialogTitle",0,n],77173);var r=e.i(733332),s=e.i(540886),l=e.i(405005),d=e.i(638396),u=e.i(459636),c=e.i(264111),p=e.i(385689),g=e.i(32199);let m=t.forwardRef(function(e,n){let{render:m,className:f,style:x,disabled:h=!1,nativeButton:v=!0,id:b,payload:D,handle:C,...S}=e,j=(0,o.useDialogRootContext)(!0),T=(0,u.usePopupHandleStore)(C)??j;if(!T)throw Error((0,r.default)(79));let P=(0,i.useBaseUiId)(b),N=T.useState("floatingRootContext"),y=T.useState("isOpenedByTrigger",P),w=T.useState("triggerPopupId",P),R=t.useRef(null),{registerTrigger:E,isMountedByThisTrigger:O}=(0,c.useTriggerDataForwarding)(P,R,T,{payload:D}),{getButtonProps:I,buttonRef:k}=(0,s.useButton)({disabled:h,native:v}),B=(0,p.useClick)(N),A=(0,g.useOpenMethodTriggerProps)(()=>T.select("open"),e=>{T.set("openMethod",e)}),M=T.useState("triggerProps",O);return(0,a.useRenderElement)("button",e,{state:{disabled:h,open:y},ref:[k,n,E,R],props:[B.reference,M,A,{[d.CLICK_TRIGGER_IDENTIFIER]:"",id:P,"aria-haspopup":"dialog","aria-expanded":y,"aria-controls":w},S,I],stateAttributesMapping:l.triggerOpenStateMapping})});e.s(["DialogTrigger",0,m],313488)},10199,e=>{"use strict";var t=e.i(209407);let o={...e.i(405005).popupStateMapping,...t.transitionStatusMapping,nestedDialogOpen:e=>e?{"data-nested-dialog-open":""}:null};e.s(["dialogStateAttributesMapping",0,o])},974217,e=>{"use strict";e.i(247167);var t=e.i(271645),o=e.i(552245),a=e.i(108821),i=e.i(625834),n=e.i(10199);let r=t.forwardRef(function(e,t){let{render:r,className:s,style:l,children:d,...u}=e,c=(0,i.useDialogPortalContext)(),p=(0,a.useDialogRootContext)(),g=p.useState("open"),m=p.useState("nested"),f=p.useState("transitionStatus"),x=p.useState("nestedOpenDialogCount"),h=p.useState("mounted"),v=p.useStateSetter("viewportElement");return(0,o.useRenderElement)("div",e,{enabled:c||h,state:{open:g,nested:m,transitionStatus:f,nestedDialogOpen:x>0},ref:[t,v],stateAttributesMapping:n.dialogStateAttributesMapping,props:[{role:"presentation",hidden:!h,style:{pointerEvents:g?void 0:"none"},children:d},u]})});e.s(["DialogViewport",0,r])},984806,e=>{"use strict";var t=e.i(990627),o=e.i(156341);e.s(["getEmptyRootContext",0,function(){return new o.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:new t.PopupTriggerMap,floatingId:void 0,syncOnly:!1,nested:!1,onOpenChange:void 0})}])},18478,e=>{"use strict";var t=e.i(301252);class o extends t.ReactStore{setState(e){}update(e){}set(e,t){}notifyAll(){}}e.s(["NullStore",0,o])},116786,e=>{"use strict";var t=e.i(956789),o=e.i(156341),a=e.i(984806);let i=e=>e.triggerIdProp??e.activeTriggerId,n=e=>e.openProp??e.open,r=e=>(e.popupElement?.id??e.floatingId)||void 0;function s(e,t){return void 0!==t&&n(e)&&i(e)===t}e.s(["createInitialPopupStoreState",0,function(){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:(0,a.getEmptyRootContext)(),floatingId:void 0,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:t.EMPTY_OBJECT,inactiveTriggerProps:t.EMPTY_OBJECT,popupProps:t.EMPTY_OBJECT}},"createPopupFloatingRootContext",0,function(e,t,a=!1){return new o.FloatingRootStore({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:a,onOpenChange:void 0})},"popupStoreSelectors",0,{open:n,mounted:e=>e.mounted,transitionStatus:e=>e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:i,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:r,isTriggerActive:(e,t)=>void 0!==t&&i(e)===t,isOpenedByTrigger:(e,t)=>s(e,t),isMountedByTrigger:(e,t)=>void 0!==t&&i(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>s(e,t)||void 0!==t&&n(e)&&null==i(e)&&1===e.triggerCount?r(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}])},459636,564170,e=>{"use strict";var t=e.i(271645),o=e.i(802239),a=e.i(956789);e.s(["usePopupHandleStore",0,function(e){let i=t.useCallback(t=>void 0===e?a.NOOP:e.subscribeStore(t),[e]),n=t.useCallback(()=>void 0===e?void 0:e.store,[e]);return(0,o.useSyncExternalStore)(i,n,()=>e?.serverStore)}],459636);var i=e.i(733332),n=e.i(675606),r=e.i(56434);class s{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(e,t,o=!0){this.fallbackStore=e,this.componentName=t,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(e){return this.storeListeners.add(e),()=>{this.storeListeners.delete(e)}}attachStore(e){return this.attachedStores.push(e),this.setActiveStore(e),()=>{let t=this.attachedStores.lastIndexOf(e);-1!==t&&this.attachedStores.splice(t,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(e){this.attachedStoreValue!==e&&(this.attachedStoreValue=e,this.storeListeners.forEach(e=>{e()}))}openByTrigger(e){let t,o=this.attachedStore;if(null!==o){if(e){for(let o=this.attachedStores.length-1;o>=0&&!t;o-=1)t=this.attachedStores[o].context.triggerElements.getById(e);t??=this.fallbackStore.context.triggerElements.getById(e)}if(e&&!t&&this.throwOnMissingTrigger)throw Error((0,i.default)(99,this.componentName,e,this.componentName));o.setOpen(!0,(0,n.createChangeEventDetails)(r.REASONS.imperativeAction,void 0,t))}}closePopup(){let e=this.attachedStore;null===e||e.setOpen(!1,(0,n.createChangeEventDetails)(r.REASONS.imperativeAction))}}e.s(["BasePopupHandle",0,s],564170)},814387,e=>{"use strict";let t=(0,e.i(456420).default)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);e.s(["default",0,t])},560964,e=>{"use strict";var t=e.i(814387);e.s(["XIcon",()=>t.default])},776272,e=>{"use strict";var t=e.i(843476),o=e.i(874824),a=e.i(271645),i=e.i(689664),n=e.i(508734),r=e.i(776639),s=e.i(519455),l=e.i(793479),d=e.i(110204);function u({code:e,language:o="tsx"}){let[r,s]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),s(!0),setTimeout(()=>s(!1),2e3)},"aria-label":r?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:r?(0,t.jsx)(i.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function c(){return(0,t.jsxs)(r.Dialog,{children:[(0,t.jsx)(r.DialogTrigger,{render:(0,t.jsx)(s.Button,{variant:"outline",children:"Edit Profile"})}),(0,t.jsxs)(r.DialogContent,{className:"sm:max-w-[425px]",children:[(0,t.jsxs)(r.DialogHeader,{children:[(0,t.jsx)(r.DialogTitle,{children:"Edit profile"}),(0,t.jsx)(r.DialogDescription,{children:"Make changes to your profile here. Click save when you're done."})]}),(0,t.jsx)("div",{className:"grid gap-4 py-4",children:(0,t.jsxs)("div",{className:"grid grid-cols-4 items-center gap-4",children:[(0,t.jsx)(d.Label,{htmlFor:"name",className:"text-right",children:"Name"}),(0,t.jsx)(l.Input,{id:"name",defaultValue:"Pedro Duarte",className:"col-span-3"})]})}),(0,t.jsx)(r.DialogFooter,{children:(0,t.jsx)(s.Button,{type:"submit",children:"Save changes"})})]})]})}e.s(["default",0,function(){let e=`import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Open Dialog</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}`,a=`// Types & Utility Definition for Dialog
import { type VariantProps } from "class-variance-authority";

export interface dialogConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type dialogState = "idle" | "loading" | "success" | "error";

export function handledialogState(state: dialogState): boolean {
  return state === "success";
}`,i=`import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Open Dialog</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}`,n=`// Vanilla JavaScript Helper for Dialog
export const defaultdialogConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Dialog action triggered", event);
  },
};

export function checkdialogReady(config = defaultdialogConfig) {
  return !config.disabled;
}`,r=`"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { XIcon } from "lucide-react"

function Dialog({ ...props }: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({ ...props }: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({ ...props }: DialogPrimitive.Portal.Props) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

function DialogClose({ ...props }: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-2 right-2"
                size="icon-sm"
              />
            }
          >
            <XIcon
            />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close render={<Button variant="outline" />}>
          Close
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        "font-heading text-base leading-none font-medium",
        className
      )}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(
        "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Dialog"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A window overlaid on either the primary window or another dialog window."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(o.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(o.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(o.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(o.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(o.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(o.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(c,{})})}),(0,t.jsx)(o.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(c,{})})}),(0,t.jsx)(o.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(c,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(o.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(o.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(o.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(o.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(o.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(o.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(o.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(o.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(o.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(o.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(o.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(o.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(u,{code:"pnpm dlx @alvinahmad/ui add dialog",language:"bash"})}),(0,t.jsx)(o.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(u,{code:"npx @alvinahmad/ui add dialog",language:"bash"})}),(0,t.jsx)(o.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(u,{code:"npx @alvinahmad/ui add dialog",language:"bash"})}),(0,t.jsx)(o.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(u,{code:"bunx @alvinahmad/ui add dialog",language:"bash"})})]})}),(0,t.jsxs)(o.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(u,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/dialog.tsx"}),":"]}),(0,t.jsx)(u,{code:r,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(o.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(o.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(o.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(o.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(o.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(o.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(o.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(u,{code:e,language:"tsx"})}),(0,t.jsx)(o.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(u,{code:a,language:"ts"})}),(0,t.jsx)(o.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(u,{code:i,language:"jsx"})}),(0,t.jsx)(o.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(u,{code:n,language:"js"})})]})]})]})}])},776639,e=>{"use strict";var t=e.i(843476),o=e.i(353753),a=e.i(975157),i=e.i(519455),n=e.i(560964);function r({...e}){return(0,t.jsx)(o.Dialog.Portal,{"data-slot":"dialog-portal",...e})}function s({className:e,...i}){return(0,t.jsx)(o.Dialog.Backdrop,{"data-slot":"dialog-overlay",className:(0,a.cn)("fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",e),...i})}e.s(["Dialog",0,function({...e}){return(0,t.jsx)(o.Dialog.Root,{"data-slot":"dialog",...e})},"DialogContent",0,function({className:e,children:l,showCloseButton:d=!0,...u}){return(0,t.jsxs)(r,{children:[(0,t.jsx)(s,{}),(0,t.jsxs)(o.Dialog.Popup,{"data-slot":"dialog-content",className:(0,a.cn)("fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground ring-1 ring-foreground/10 duration-100 outline-none sm:max-w-sm data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",e),...u,children:[l,d&&(0,t.jsxs)(o.Dialog.Close,{"data-slot":"dialog-close",render:(0,t.jsx)(i.Button,{variant:"ghost",className:"absolute top-2 right-2",size:"icon-sm"}),children:[(0,t.jsx)(n.XIcon,{}),(0,t.jsx)("span",{className:"sr-only",children:"Close"})]})]})]})},"DialogDescription",0,function({className:e,...i}){return(0,t.jsx)(o.Dialog.Description,{"data-slot":"dialog-description",className:(0,a.cn)("text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",e),...i})},"DialogFooter",0,function({className:e,showCloseButton:n=!1,children:r,...s}){return(0,t.jsxs)("div",{"data-slot":"dialog-footer",className:(0,a.cn)("-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",e),...s,children:[r,n&&(0,t.jsx)(o.Dialog.Close,{render:(0,t.jsx)(i.Button,{variant:"outline"}),children:"Close"})]})},"DialogHeader",0,function({className:e,...o}){return(0,t.jsx)("div",{"data-slot":"dialog-header",className:(0,a.cn)("flex flex-col gap-2",e),...o})},"DialogTitle",0,function({className:e,...i}){return(0,t.jsx)(o.Dialog.Title,{"data-slot":"dialog-title",className:(0,a.cn)("font-heading text-base leading-none font-medium",e),...i})},"DialogTrigger",0,function({...e}){return(0,t.jsx)(o.Dialog.Trigger,{"data-slot":"dialog-trigger",...e})}])},110204,e=>{"use strict";var t=e.i(843476),o=e.i(975157);e.s(["Label",0,function({className:e,...a}){return(0,t.jsx)("label",{"data-slot":"label",className:(0,o.cn)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",e),...a})}])}]);