(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,96533,e=>{"use strict";e.i(247167);var t=e.i(733332),o=e.i(271645);let n=o.createContext(void 0);e.s(["useToolbarRootContext",0,function(e){let r=o.useContext(n);if(void 0===r&&!e)throw Error((0,t.default)(69));return r}])},346570,e=>{"use strict";var t=e.i(271645),o=e.i(174080),n=e.i(647554),r=e.i(383976),s=e.i(675606),a=e.i(56434);e.s(["useTriggerFocusGuards",0,function(e,i){let l=t.useRef(null);return{preFocusGuardRef:l,handlePreFocusGuardFocus:function(t){o.flushSync(()=>{e.setOpen(!1,(0,s.createChangeEventDetails)(a.REASONS.focusOut,t.nativeEvent,t.currentTarget))});let n=(0,r.getTabbableBeforeElement)(l.current);n?.focus()},handleFocusTargetFocus:function(t){let l=e.select("positionerElement");if(l&&(0,r.isOutsideEvent)(t,l))e.context.beforeContentFocusGuardRef.current?.focus();else{o.flushSync(()=>{e.setOpen(!1,(0,s.createChangeEventDetails)(a.REASONS.focusOut,t.nativeEvent,t.currentTarget))});let d=(0,r.getTabbableAfterElement)(e.context.triggerFocusTargetRef.current||i.current);for(;null!==d&&(0,n.contains)(l,d);){let e=d;if((d=(0,r.getNextTabbable)(d))===e)break}d?.focus()}}}}])},33383,e=>{"use strict";var t=e.i(271645),o=e.i(108868),n=e.i(145484),r=e.i(146376);e.s(["useAnchoredPopupScrollLock",0,function(e,s,a,i){let[l,d]=t.useState(!1);(0,r.useIsoLayoutEffect)(()=>{if(!e||!s||null==a)return void d(!1);let t=(0,o.ownerDocument)(a).documentElement.clientWidth,n=a.offsetWidth;d(t>0&&n>0&&n>=t-20)},[e,s,a]),(0,n.useScrollLock)(e&&(!s||l),i)}])},611373,e=>{"use strict";var t=e.i(843476),o=e.i(874824),n=e.i(271645),r=e.i(689664),s=e.i(508734),a=e.i(337822),i=e.i(519455),l=e.i(793479),d=e.i(110204);function p({code:e,language:o="tsx"}){let[a,i]=(0,n.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":a?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:a?(0,t.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function u(){return(0,t.jsxs)(a.Popover,{children:[(0,t.jsx)(a.PopoverTrigger,{render:(0,t.jsx)(i.Button,{variant:"outline",children:"Open Popover"})}),(0,t.jsx)(a.PopoverContent,{className:"w-80",children:(0,t.jsxs)("div",{className:"grid gap-4",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h4",{className:"font-medium leading-none",children:"Dimensions"}),(0,t.jsx)("p",{className:"text-sm text-muted-foreground",children:"Set the dimensions for the layer."})]}),(0,t.jsx)("div",{className:"grid gap-2",children:(0,t.jsxs)("div",{className:"grid grid-cols-3 items-center gap-4",children:[(0,t.jsx)(d.Label,{htmlFor:"width",children:"Width"}),(0,t.jsx)(l.Input,{id:"width",defaultValue:"100%",className:"col-span-2 h-8"})]})})]})})]})}e.s(["default",0,function(){let e=`import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Open popover</Button>} />
      <PopoverContent>Place content for the popover here.</PopoverContent>
    </Popover>
  )
}`,n=`// Types & Utility Definition for Popover
import { type VariantProps } from "class-variance-authority";

export interface popoverConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type popoverState = "idle" | "loading" | "success" | "error";

export function handlepopoverState(state: popoverState): boolean {
  return state === "success";
}`,r=`import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Open popover</Button>} />
      <PopoverContent>Place content for the popover here.</PopoverContent>
    </Popover>
  )
}`,s=`// Vanilla JavaScript Helper for Popover
export const defaultpopoverConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Popover action triggered", event);
  },
};

export function checkpopoverReady(config = defaultpopoverConfig) {
  return !config.disabled;
}`,a=`"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { cn } from "@/lib/utils"

function Popover({ ...props }: PopoverPrimitive.Root.Props) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

function PopoverTrigger({ ...props }: PopoverPrimitive.Trigger.Props) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  ...props
}: PopoverPrimitive.Popup.Props &
  Pick<
    PopoverPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            "z-50 flex w-72 origin-(--transform-origin) flex-col gap-2.5 rounded-lg bg-popover p-2.5 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            className
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-0.5 text-sm", className)}
      {...props}
    />
  )
}

function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return (
    <PopoverPrimitive.Title
      data-slot="popover-title"
      className={cn("font-medium", className)}
      {...props}
    />
  )
}

function PopoverDescription({
  className,
  ...props
}: PopoverPrimitive.Description.Props) {
  return (
    <PopoverPrimitive.Description
      data-slot="popover-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Popover"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays rich content in a portal, triggered by a button."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(o.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(o.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(o.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(o.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(o.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(o.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(o.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(o.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(o.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(o.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(o.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(o.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(o.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(o.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(o.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(o.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(o.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(o.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(o.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(o.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(p,{code:"pnpm dlx @alvinahmad/ui add popover",language:"bash"})}),(0,t.jsx)(o.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(p,{code:"npx @alvinahmad/ui add popover",language:"bash"})}),(0,t.jsx)(o.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(p,{code:"npx @alvinahmad/ui add popover",language:"bash"})}),(0,t.jsx)(o.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(p,{code:"bunx @alvinahmad/ui add popover",language:"bash"})})]})}),(0,t.jsxs)(o.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(p,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/popover.tsx"}),":"]}),(0,t.jsx)(p,{code:a,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(o.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(o.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(o.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(o.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(o.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(o.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(o.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(p,{code:e,language:"tsx"})}),(0,t.jsx)(o.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(p,{code:n,language:"ts"})}),(0,t.jsx)(o.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(p,{code:r,language:"jsx"})}),(0,t.jsx)(o.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(p,{code:s,language:"js"})})]})]})]})}])},110204,e=>{"use strict";var t=e.i(843476),o=e.i(975157);e.s(["Label",0,function({className:e,...n}){return(0,t.jsx)("label",{"data-slot":"label",className:(0,o.cn)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",e),...n})}])},337822,e=>{"use strict";var t=e.i(843476);e.s([],158421),e.i(158421);var o=e.i(271645),n=e.i(17989),r=e.i(46420),s=e.i(733332);let a=o.createContext(void 0);function i(e){let t=o.useContext(a);if(void 0===t&&!e)throw Error((0,s.default)(47));return t}var l=e.i(174080),d=e.i(301252),p=e.i(439957),u=e.i(956789),c=e.i(56434),g=e.i(18478),f=e.i(264111),m=e.i(116786),v=e.i(990627),x=e.i(638396);let h={...m.popupStoreSelectors,disabled:e=>e.disabled,instantType:e=>e.instantType,openMethod:e=>e.openMethod,openChangeReason:e=>e.openChangeReason,modal:e=>e.modal,focusManagerModal:e=>e.focusManagerModal,stickIfOpen:e=>e.stickIfOpen,titleElementId:e=>e.titleElementId,descriptionElementId:e=>e.descriptionElementId,openOnHover:e=>e.openOnHover,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin};class b extends d.ReactStore{constructor(e,t,o){const n=new v.PopupTriggerMap;super(P(e,n,t,o),S(n),h)}setOpen=(e,t)=>{let o,n=t.reason===c.REASONS.triggerHover,r=t.reason===c.REASONS.triggerPress&&0===t.event.detail,s=!e&&(t.reason===c.REASONS.escapeKey||null==t.reason),a=(0,f.attachPreventUnmountOnClose)(t),i=this.select("activeTriggerId");if(e||t.reason!==c.REASONS.closePress||null!=t.trigger||null==i||(t.trigger=this.context.triggerElements.getById(i)??this.select("activeTriggerElement")??void 0),this.context.onOpenChange?.(e,t),t.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(e,t);let d=()=>{let o={open:e,openChangeReason:t.reason};(0,f.setPopupOpenState)(o,e,t.trigger,a()),this.update(o)};n?(this.set("stickIfOpen",!0),this.context.stickIfOpenTimeout.start(x.PATIENT_CLICK_THRESHOLD,()=>{this.set("stickIfOpen",!1)}),l.flushSync(d)):d(),r?o="click":s?o="dismiss":t.reason===c.REASONS.focusOut&&(o="focus"),this.set("instantType",o)}}function P(e,t,o,n=!1){let r={...(0,m.createInitialPopupStoreState)(),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,stickIfOpen:!0,openOnHover:!1,closeDelay:0,adaptiveOrigin:void 0,...e};return r.open&&e?.mounted===void 0&&(r.mounted=!0),r.floatingRootContext=(0,m.createPopupFloatingRootContext)(t,o,n),r}function S(e){return{popupRef:o.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:o.createRef(),beforeContentFocusGuardRef:o.createRef(),stickIfOpenTimeout:new p.Timeout,triggerElements:e}}var T=e.i(675606);function j({props:e}){var n;let r,{children:s,open:i,defaultOpen:l=!1,onOpenChange:d,onOpenChangeComplete:p,modal:u=!1,handle:g,triggerId:m,defaultTriggerId:v=null}=e,x=(n={modal:u,open:l,openProp:i,activeTriggerId:v,triggerIdProp:m},r=(0,f.usePopupRootStore)((e,t)=>new b(n,e,t)),o.useEffect(()=>r.context.stickIfOpenTimeout.disposeEffect(),[r]),r);x.useControlledProp("openProp",i),x.useControlledProp("triggerIdProp",m);let h=x.useState("open"),P=x.useState("mounted"),S=x.useState("payload");x.useContextCallback("onOpenChange",d),x.useContextCallback("onOpenChangeComplete",p),(0,f.usePopupRootSync)(x,h),(0,f.useImplicitActiveTrigger)(x);let{forceUnmount:N}=(0,f.useOpenStateTransitions)(h,x,()=>{x.update({stickIfOpen:!0,openChangeReason:null})});x.useSyncedValues({modal:u}),o.useEffect(()=>{h||x.context.stickIfOpenTimeout.clear()},[x,h]),o.useImperativeHandle(e.actionsRef,()=>({unmount:N,close:()=>x.setOpen(!1,(0,T.createChangeEventDetails)(c.REASONS.imperativeAction))}),[N,x]);let O=h||P;return(0,t.jsxs)(a.Provider,{value:x,children:[g&&(0,t.jsx)(f.PopupHandleAttachment,{handle:g,store:x}),O&&(0,t.jsx)(C,{store:x,modal:u}),"function"==typeof s?s({payload:S}):s]})}function C({store:e,modal:t}){let o=e.useState("floatingRootContext"),r=(0,n.useDismiss)(o,{outsidePressEvent:{mouse:"trap-focus"===t?"sloppy":"intentional",touch:"sloppy"}}),s=r.reference,a=r.floating;return(0,f.usePopupInteractionProps)(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:a}),null}var N=e.i(540886),O=e.i(405005),R=e.i(552245),y=e.i(650316),E=e.i(385689),w=e.i(872135),I=e.i(788015),A=e.i(152535),F=e.i(459636),M=e.i(346570),k=e.i(32199);let D=o.forwardRef(function(e,n){let{render:r,className:a,style:l,disabled:d=!1,nativeButton:p=!0,handle:u,payload:g,openOnHover:m=!1,delay:v=300,closeDelay:h=0,id:b,...P}=e,S=i(!0),T=(0,F.usePopupHandleStore)(u)??S;if(!T)throw Error((0,s.default)(74));let j=(0,I.useBaseUiId)(b),C=T.useState("isTriggerActive",j),D=T.useState("floatingRootContext"),H=T.useState("isOpenedByTrigger",j),B=T.useState("triggerPopupId",j),L=o.useRef(null),{registerTrigger:V,isMountedByThisTrigger:U}=(0,f.useTriggerDataForwarding)(j,L,T,{payload:g,disabled:d,openOnHover:m,closeDelay:h}),G=T.useState("openChangeReason"),z=T.useState("stickIfOpen"),_=T.useState("openMethod"),K=T.useState("focusManagerModal"),W=(0,w.useHoverReferenceInteraction)(D,{enabled:!d&&m&&("touch"!==_||G!==c.REASONS.triggerPress),mouseOnly:!0,move:!1,handleClose:(0,y.safePolygon)(),restMs:v,delay:{close:h},triggerElementRef:L,isActiveTrigger:C,isClosing:()=>"ending"===T.select("transitionStatus")}),q=(0,E.useClick)(D,{stickIfOpen:z}),J=(0,k.useOpenMethodTriggerProps)(()=>T.select("open"),e=>{T.set("openMethod",e)}),Y=T.useState("triggerProps",U),{getButtonProps:Q,buttonRef:X}=(0,N.useButton)({disabled:d,native:p}),{preFocusGuardRef:Z,handlePreFocusGuardFocus:$,handleFocusTargetFocus:ee}=(0,M.useTriggerFocusGuards)(T,L),et=(0,R.useRenderElement)("button",e,{state:{disabled:d,open:H},ref:[X,n,V,L],props:[q.reference,W,Y,J,{[x.CLICK_TRIGGER_IDENTIFIER]:"",id:j,"aria-haspopup":"dialog","aria-expanded":H,"aria-controls":B},P,Q],stateAttributesMapping:{open:e=>e&&G===c.REASONS.triggerPress?O.pressableTriggerOpenStateMapping.open(e):O.triggerOpenStateMapping.open(e)}}),eo=(0,t.jsx)(o.Fragment,{children:et},j);return U&&!K?(0,t.jsxs)(o.Fragment,{children:[(0,t.jsx)(A.FocusGuard,{ref:Z,onFocus:$}),eo,(0,t.jsx)(A.FocusGuard,{ref:T.context.triggerFocusTargetRef,onFocus:ee})]}):eo});var H=e.i(726674);let B=o.createContext(void 0),L=o.forwardRef(function(e,o){let{keepMounted:n=!1,...r}=e;return i().useState("mounted")||n?(0,t.jsx)(B.Provider,{value:n,children:(0,t.jsx)(H.FloatingPortal,{ref:o,...r})}):null});var V=e.i(144394),U=e.i(146376);let G=o.createContext(void 0);function z(){let e=o.useContext(G);if(!e)throw Error((0,s.default)(46));return e}var _=e.i(923706),K=e.i(426),W=e.i(222640),q=e.i(789579),J=e.i(33383);let Y=o.forwardRef(function(e,n){let{render:a,className:l,style:d,anchor:p,positionMethod:u,side:g,align:f,sideOffset:m,alignOffset:v,collisionBoundary:h="clipping-ancestors",collisionPadding:b,arrowPadding:P,sticky:S,disableAnchorTracking:T=!1,collisionAvoidance:j=x.POPUP_COLLISION_AVOIDANCE,...C}=e,N=i(),O=function(){let e=o.useContext(B);if(void 0===e)throw Error((0,s.default)(45));return e}(),R=(0,r.useFloatingNodeId)(),y=N.useState("floatingRootContext"),E=N.useState("mounted"),w=N.useState("open"),I=N.useState("openChangeReason"),A=N.useState("activeTriggerElement"),F=N.useState("modal"),M=N.useState("openMethod"),k=N.useState("positionerElement"),D=N.useState("instantType"),H=N.useState("transitionStatus"),L=N.useState("adaptiveOrigin"),z=o.useRef(null),Y=(0,W.useAnimationsFinished)(k),Q=(0,_.useAnchorPositioning)({anchor:p,floatingRootContext:y,positionMethod:u,mounted:E,side:g,sideOffset:m,align:f,alignOffset:v,arrowPadding:P,collisionBoundary:h,collisionPadding:b,sticky:S,disableAnchorTracking:T,keepMounted:O,nodeId:R,collisionAvoidance:j,adaptiveOrigin:L}),X=y.useState("domReferenceElement");(0,U.useIsoLayoutEffect)(()=>{let e=z.current;if(X&&(z.current=X),e&&X&&X!==e){N.set("instantType",void 0);let e=new AbortController;return Y(()=>{N.set("instantType","trigger-change")},e.signal),()=>{e.abort()}}},[X,Y,N]);let Z=!0===F&&I!==c.REASONS.triggerHover;(0,J.useAnchoredPopupScrollLock)(w&&Z,"touch"===M,k,A);let $=N.useStateSetter("positionerElement"),ee={open:w,side:Q.side,align:Q.align,anchorHidden:Q.anchorHidden,instant:D},et=(0,q.usePositioner)(e,ee,{styles:Q.positionerStyles,transitionStatus:H,props:C,refs:[n,$],hidden:!E,inert:!w});return(0,t.jsxs)(G.Provider,{value:Q,children:[E&&Z&&(0,t.jsx)(K.InternalBackdrop,{inert:(0,V.inertValue)(!w),cutout:A}),(0,t.jsx)(r.FloatingNode,{id:R,children:et})]})});var Q=e.i(229315),X=e.i(61487),Z=e.i(431157),$=e.i(137584),ee=e.i(673327),et=e.i(96533),eo=e.i(253984),en=e.i(667865);let er=o.createContext(void 0),es=o.forwardRef(function(e,n){let{render:r,className:s,style:a,initialFocus:l,finalFocus:d,...p}=e,u=i(),g=z(),m=null!=(0,et.useToolbarRootContext)(!0),{context:v,hasClosePart:x}=function(){let[e,t]=o.useState(0),n=(0,en.useStableCallback)(()=>(t(e=>e+1),()=>{t(e=>Math.max(0,e-1))}));return{context:o.useMemo(()=>({register:n}),[n]),hasClosePart:e>0}}(),h=u.useState("open"),b=u.useState("openMethod"),P=u.useState("instantType"),S=u.useState("transitionStatus"),T=u.useState("popupProps"),j=u.useState("titleElementId"),C=u.useState("descriptionElementId"),N=u.useState("modal"),y=u.useState("mounted"),E=u.useState("openChangeReason"),w=u.useState("activeTriggerElement"),I=u.useState("floatingRootContext"),A=I.useState("floatingId"),F=u.useState("disabled"),M=u.useState("openOnHover"),k=u.useState("closeDelay");(0,$.useOpenChangeComplete)({open:h,ref:u.context.popupRef,onComplete(){h&&u.context.onOpenChangeComplete?.(!0)}}),(0,Z.useHoverFloatingInteraction)(I,{enabled:M&&!F,closeDelay:k});let D=void 0===l?(0,f.createDefaultInitialFocus)(u.context.popupRef):l,H=!1!==N&&x;u.useSyncedValue("focusManagerModal",H);let B=u.useStateSetter("popupElement"),L={open:h,side:g.side,align:g.align,instant:P,transitionStatus:S},V=(0,R.useRenderElement)("div",e,{state:L,ref:[n,u.context.popupRef,B],props:[T,{id:A,role:"dialog",...f.FOCUSABLE_POPUP_PROPS,"aria-labelledby":j,"aria-describedby":C,onKeyDown(e){m&&ee.COMPOSITE_KEYS.has(e.key)&&e.stopPropagation()}},(0,eo.getDisabledMountTransitionStyles)(S),p],stateAttributesMapping:O.popupTransitionStateMapping});return(0,t.jsx)(X.FloatingFocusManager,{context:I,openInteractionType:b,modal:H,disabled:!y||E===c.REASONS.triggerHover,initialFocus:D,returnFocus:d,restoreFocus:"popup",previousFocusableElement:(0,Q.isHTMLElement)(w)?w:void 0,nextFocusableElement:u.context.triggerFocusTargetRef,beforeContentFocusGuardRef:u.context.beforeContentFocusGuardRef,children:(0,t.jsx)(er.Provider,{value:v,children:V})})}),ea=o.forwardRef(function(e,t){let{render:o,className:n,style:r,...s}=e,a=i().useState("open"),{arrowRef:l,side:d,align:p,arrowUncentered:u,arrowStyles:c}=z();return(0,R.useRenderElement)("div",e,{state:{open:a,side:d,align:p,uncentered:u},ref:[t,l],props:[{style:c,"aria-hidden":!0},s],stateAttributesMapping:O.popupStateMapping})}),ei=o.forwardRef(function(e,t){let{render:o,className:n,style:r,...s}=e,a=i(),l=a.useState("open"),d=a.useState("mounted"),p=a.useState("transitionStatus"),u=a.useState("openChangeReason");return(0,R.useRenderElement)("div",e,{state:{open:l,transitionStatus:p},ref:t,props:[{role:"presentation",hidden:!d,style:{pointerEvents:u===c.REASONS.triggerHover?"none":void 0,userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:O.popupTransitionStateMapping})}),el=o.forwardRef(function(e,t){let{render:o,className:n,style:r,...s}=e,a=i(),l=(0,I.useBaseUiId)(s.id);return a.useSyncedValueWithCleanup("titleElementId",l),(0,R.useRenderElement)("h2",e,{ref:t,props:[{id:l},s]})}),ed=o.forwardRef(function(e,t){let{render:o,className:n,style:r,...s}=e,a=i(),l=(0,I.useBaseUiId)(s.id);return a.useSyncedValueWithCleanup("descriptionElementId",l),(0,R.useRenderElement)("p",e,{ref:t,props:[{id:l},s]})}),ep=o.forwardRef(function(e,t){let n,{render:r,className:s,style:a,disabled:l=!1,nativeButton:d=!0,...p}=e,{buttonRef:u,getButtonProps:g}=(0,N.useButton)({disabled:l,focusableWhenDisabled:!1,native:d}),f=i();return n=o.useContext(er),(0,U.useIsoLayoutEffect)(()=>n?.register(),[n]),(0,R.useRenderElement)("button",e,{ref:[t,u],props:[{onClick(e){f.setOpen(!1,(0,T.createChangeEventDetails)(c.REASONS.closePress,e.nativeEvent))}},p,g]})});var eu=e.i(818390);let ec=o.forwardRef(function(e,t){let{render:o,className:n,style:r,children:s,...a}=e,l=i(),{side:d}=z(),p=l.useState("instantType"),{children:u,state:c}=(0,eu.usePopupViewport)({store:l,side:d,children:s}),g={activationDirection:c.activationDirection,transitioning:c.transitioning,instant:p};return(0,R.useRenderElement)("div",e,{state:g,ref:t,props:[a,{children:u}],stateAttributesMapping:eu.popupViewportStateMapping})});var eg=e.i(564170);class ef extends eg.BasePopupHandle{constructor(){super(function(){let e=new v.PopupTriggerMap;return Object.assign(new g.NullStore(Object.freeze(P(void 0,e)),Object.freeze(S(e)),h),{setOpen:u.NOOP})}(),"Popover")}open(e){this.openByTrigger(e)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}e.s(["Arrow",0,ea,"Backdrop",0,ei,"Close",0,ep,"Description",0,ed,"Handle",0,ef,"Popup",0,es,"Portal",0,L,"Positioner",0,Y,"Root",0,function(e){return i(!0)?(0,t.jsx)(j,{props:e}):(0,t.jsx)(r.FloatingTree,{children:(0,t.jsx)(j,{props:e})})},"Title",0,el,"Trigger",0,D,"Viewport",0,ec,"createHandle",0,function(){return new ef}],466914);var em=e.i(466914),em=em,ev=e.i(975157);e.s(["Popover",0,function({...e}){return(0,t.jsx)(em.Root,{"data-slot":"popover",...e})},"PopoverContent",0,function({className:e,align:o="center",alignOffset:n=0,side:r="bottom",sideOffset:s=8,...a}){return(0,t.jsx)(em.Portal,{children:(0,t.jsx)(em.Positioner,{align:o,alignOffset:n,side:r,sideOffset:s,className:"isolate z-50",children:(0,t.jsx)(em.Popup,{"data-slot":"popover-content",className:(0,ev.cn)("z-50 flex w-80 flex-col gap-3 rounded-2xl border border-border bg-popover p-5 text-sm text-popover-foreground shadow-xl outline-none duration-150 animate-in fade-in-0 zoom-in-95",e),...a})})})},"PopoverTrigger",0,function({...e}){return(0,t.jsx)(em.Trigger,{"data-slot":"popover-trigger",...e})}],337822)}]);