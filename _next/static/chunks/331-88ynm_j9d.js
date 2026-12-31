(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,209407,e=>{"use strict";var a;let t=((a={}).startingStyle="data-starting-style",a.endingStyle="data-ending-style",a),r={"data-starting-style":""},s={"data-ending-style":""};e.s(["TransitionStatusDataAttributes",0,t,"transitionStatusMapping",0,{transitionStatus:e=>"starting"===e?r:"ending"===e?s:null}])},137584,594603,222640,e=>{"use strict";var a=e.i(271645),t=e.i(667865),r=e.i(174080),s=e.i(708445);function n(e){return null==e?e:"current"in e?e.current:e}function i(e,a=!1){let l=(0,s.useAnimationFrame)();return(0,t.useStableCallback)((t,s=null)=>{l.cancel();let i=n(e);if(null==i)return;let o=()=>{r.flushSync(t)};if("function"!=typeof i.getAnimations||globalThis.BASE_UI_ANIMATIONS_DISABLED)return void t();function c(){Promise.all(i.getAnimations().map(e=>e.finished)).then(()=>{s?.aborted||o()},()=>{s?.aborted||(i.getAnimations().some(e=>e.pending||"finished"!==e.playState)?c():o())})}if(a){let e="data-starting-style";if(!i.hasAttribute(e))return void l.request(c);let a=new MutationObserver(()=>{i.hasAttribute(e)||(a.disconnect(),c())});return a.observe(i,{attributes:!0,attributeFilter:[e]}),void s?.addEventListener("abort",()=>a.disconnect(),{once:!0})}l.request(c)})}e.s(["resolveRef",0,n],594603),e.s(["useAnimationsFinished",0,i],222640),e.s(["useOpenChangeComplete",0,function(e){let{enabled:r=!0,open:s,ref:n,onComplete:l}=e,o=(0,t.useStableCallback)(l),c=i(n,s);a.useEffect(()=>{if(!r)return;let e=new AbortController;return c(o,e.signal),()=>{e.abort()}},[r,s,o,c])}],137584)},223910,e=>{"use strict";var a=e.i(271645),t=e.i(146376),r=e.i(708445);e.s(["useTransitionStatus",0,function(e,s=!1,n=!1){let[i,l]=a.useState(e&&s?"idle":void 0),[o,c]=a.useState(e);return e&&!o&&(c(!0),l("starting")),e||!o||"ending"===i||n||l("ending"),e||o||"ending"!==i||l(void 0),(0,t.useIsoLayoutEffect)(()=>{if(!e&&o&&"ending"!==i&&n){let e=r.AnimationFrame.request(()=>{l("ending")});return()=>{r.AnimationFrame.cancel(e)}}},[e,o,i,n]),(0,t.useIsoLayoutEffect)(()=>{if(!e||s)return;let a=r.AnimationFrame.request(()=>{l(void 0)});return()=>{r.AnimationFrame.cancel(a)}},[s,e]),(0,t.useIsoLayoutEffect)(()=>{if(!e||!s)return;e&&o&&"idle"!==i&&l("starting");let a=r.AnimationFrame.request(()=>{l("idle")});return()=>{r.AnimationFrame.cancel(a)}},[s,e,o,i]),{mounted:o,setMounted:c,transitionStatus:i}}])},708445,e=>{"use strict";e.i(247167);var a=e.i(388940),t=e.i(626300);let r=new class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=e=>{this.isScheduled=!1;let a=this.callbacks,t=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,t>0)for(let t=0;t<a.length;t+=1)a[t]?.(e)};request(e){let a=this.nextId;return this.nextId+=1,this.callbacks.push(e),this.callbacksCount+=1,this.isScheduled||(requestAnimationFrame(this.tick),this.isScheduled=!0),a}cancel(e){let a=e-this.startId;a<0||a>=this.callbacks.length||(this.callbacks[a]=null,this.callbacksCount-=1)}};class s{static create(){return new s}static request(e){return r.request(e)}static cancel(e){return r.cancel(e)}currentId=null;request(e){this.cancel(),this.currentId=r.request(()=>{this.currentId=null,e()})}cancel=()=>{null!==this.currentId&&(r.cancel(this.currentId),this.currentId=null)};disposeEffect=()=>this.cancel}e.s(["AnimationFrame",0,s,"useAnimationFrame",0,function(){let e=(0,a.useRefWithInit)(s.create).current;return(0,t.useOnMount)(e.disposeEffect),e}])},626300,e=>{"use strict";var a=e.i(271645),t=e.i(956789);e.s(["useOnMount",0,function(e){a.useEffect(e,t.EMPTY_ARRAY)}])},439957,e=>{"use strict";var a=e.i(388940),t=e.i(626300);class r{static create(){return new r}currentId=0;start(e,a){this.clear(),this.currentId=setTimeout(()=>{this.currentId=0,a()},e)}isStarted(){return 0!==this.currentId}clear=()=>{0!==this.currentId&&(clearTimeout(this.currentId),this.currentId=0)};disposeEffect=()=>this.clear}e.s(["Timeout",0,r,"useTimeout",0,function(){let e=(0,a.useRefWithInit)(r.create).current;return(0,t.useOnMount)(e.disposeEffect),e}])},689664,643957,e=>{"use strict";let a=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,a],643957),e.s(["Check",0,a],689664)},508734,526347,e=>{"use strict";let a=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,a],526347),e.s(["Copy",0,a],508734)},13127,e=>{"use strict";var a=e.i(843476),t=e.i(874824),r=e.i(271645),s=e.i(689664),n=e.i(508734),i=e.i(799676);function l({code:e,language:t="tsx"}){let[i,o]=(0,r.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,a.jsx)(s.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function o(){return(0,a.jsxs)("div",{className:"flex items-center gap-4",children:[(0,a.jsxs)(i.Avatar,{className:"h-12 w-12",children:[(0,a.jsx)(i.AvatarImage,{src:"https://github.com/shadcn.png",alt:"@shadcn"}),(0,a.jsx)(i.AvatarFallback,{children:"CN"})]}),(0,a.jsxs)(i.Avatar,{className:"h-10 w-10",children:[(0,a.jsx)(i.AvatarImage,{src:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",alt:"Sarah"}),(0,a.jsx)(i.AvatarFallback,{children:"SR"})]}),(0,a.jsx)(i.Avatar,{className:"h-8 w-8",children:(0,a.jsx)(i.AvatarFallback,{className:"bg-primary text-primary-foreground font-semibold",children:"QA"})})]})}e.s(["default",0,function(){let e=`import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

export function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  )
}`,r=`// Types & Utility Definition for Avatar
import { type VariantProps } from "class-variance-authority";

export interface avatarConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type avatarState = "idle" | "loading" | "success" | "error";

export function handleavatarState(state: avatarState): boolean {
  return state === "success";
}`,s=`import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

export function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  )
}`,n=`// Vanilla JavaScript Helper for Avatar
export const defaultavatarConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Avatar action triggered", event);
  },
};

export function checkavatarReady(config = defaultavatarConfig) {
  return !config.disabled;
}`,i=`"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "default",
  ...props
}: AvatarPrimitive.Root.Props & {
  size?: "default" | "sm" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten",
        className
      )}
      {...props}
    />
  )
}

function AvatarImage({ className, ...props }: AvatarPrimitive.Image.Props) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        "aspect-square size-full rounded-full object-cover",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",
        className
      )}
      {...props}
    />
  )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground bg-blend-color ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2",
        "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
        className
      )}
      {...props}
    />
  )
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
}
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Avatar"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"An image element with a fallback for representing the user."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(t.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(t.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(t.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(o,{})})}),(0,a.jsx)(t.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(o,{})})}),(0,a.jsx)(t.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(o,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(t.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(t.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(t.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(t.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(t.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(t.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(t.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(l,{code:"pnpm dlx @alvinahmad/ui add avatar",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add avatar",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add avatar",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(l,{code:"bunx @alvinahmad/ui add avatar",language:"bash"})})]})}),(0,a.jsxs)(t.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(l,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/avatar.tsx"}),":"]}),(0,a.jsx)(l,{code:i,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(t.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(t.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(t.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(t.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(t.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(l,{code:e,language:"tsx"})}),(0,a.jsx)(t.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(l,{code:r,language:"ts"})}),(0,a.jsx)(t.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(l,{code:s,language:"jsx"})}),(0,a.jsx)(t.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(l,{code:n,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var a=e.i(843476),t=e.i(271645),r=e.i(975157);let s=t.createContext(void 0);function n(){let e=t.useContext(s);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:i,...l}){let[o,c]=t.useState(e||"");return(0,a.jsx)(s.Provider,{value:{activeTab:o,setActiveTab:c},children:(0,a.jsx)("div",{className:(0,r.cn)("w-full",i),...l,children:n})})},"TabsContent",0,function({value:e,children:t,className:s,...i}){let{activeTab:l}=n(),o=l===e;return o?(0,a.jsx)("div",{role:"tabpanel","data-state":o?"active":"inactive",className:(0,r.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",s),...i,children:t}):null},"TabsList",0,function({children:e,className:t,...s}){return(0,a.jsx)("div",{className:(0,r.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",t),...s,children:e})},"TabsTrigger",0,function({value:e,children:t,className:s,...i}){let{activeTab:l,setActiveTab:o}=n(),c=l===e;return(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":c,"data-state":c?"active":"inactive",onClick:()=>o(e),className:(0,r.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",c?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",s),...i,children:t})}])},799676,e=>{"use strict";var a=e.i(843476);e.s([],704824),e.i(704824);var t=e.i(271645),r=e.i(552245),s=e.i(733332);let n=t.createContext(void 0);function i(){let e=t.useContext(n);if(void 0===e)throw Error((0,s.default)(13));return e}let l={imageLoadingStatus:()=>null},o=t.forwardRef(function(e,s){let{className:i,render:o,style:c,...d}=e,[u,m]=t.useState("idle"),f=t.useMemo(()=>({imageLoadingStatus:u,setImageLoadingStatus:m}),[u,m]),g=(0,r.useRenderElement)("span",e,{state:{imageLoadingStatus:u},ref:s,props:d,stateAttributesMapping:l});return(0,a.jsx)(n.Provider,{value:f,children:g})});var c=e.i(667865),d=e.i(146376),u=e.i(137584),m=e.i(209407),f=e.i(223910),g=e.i(956789);let b={...l,...m.transitionStatusMapping},p=t.forwardRef(function(e,a){let{className:s,render:n,onLoadingStatusChange:l,style:o,...m}=e,{setImageLoadingStatus:p}=i(),v=function(e,{referrerPolicy:a,crossOrigin:r,sizes:s,srcSet:n}){let[i,l]=t.useState("idle");return(0,d.useIsoLayoutEffect)(()=>{if(!e&&!n)return l("error"),g.NOOP;let t=!0,i=new window.Image,o=e=>()=>{t&&l(e)};return l("loading"),i.onload=o("loaded"),i.onerror=o("error"),a&&(i.referrerPolicy=a),i.crossOrigin=r??null,s&&(i.sizes=s),n&&(i.srcset=n),e&&(i.src=e),i.complete&&l(i.naturalWidth>0?"loaded":"error"),()=>{t=!1}},[e,n,s,r,a]),i}(m.src,m),h="loaded"===v,{mounted:x,transitionStatus:j,setMounted:N}=(0,f.useTransitionStatus)(h),A=t.useRef(null),T=(0,c.useStableCallback)(e=>{l?.(e),p(e)});(0,d.useIsoLayoutEffect)(()=>{"idle"!==v&&T(v)},[v,T]),(0,d.useIsoLayoutEffect)(()=>()=>p("idle"),[p]),(0,u.useOpenChangeComplete)({open:h,ref:A,onComplete(){h||N(!1)}});let y=(0,r.useRenderElement)("img",e,{state:{imageLoadingStatus:v,transitionStatus:j},ref:[a,A],props:m,stateAttributesMapping:b,enabled:x});return x?y:null});var v=e.i(439957);let h=t.forwardRef(function(e,a){let{className:s,render:n,delay:o=0,style:c,...d}=e,{imageLoadingStatus:u}=i(),[m,f]=t.useState(0===o),g=(0,v.useTimeout)();return t.useEffect(()=>(o>0?g.start(o,()=>f(!0)):f(!0),g.clear),[g,o]),(0,r.useRenderElement)("span",e,{state:{imageLoadingStatus:u},ref:a,props:d,stateAttributesMapping:l,enabled:"loaded"!==u&&(0===o||m)})});e.s(["Fallback",0,h,"Image",0,p,"Root",0,o],514751);var x=e.i(514751),x=x,j=e.i(975157);e.s(["Avatar",0,function({className:e,size:t="default",...r}){return(0,a.jsx)(x.Root,{"data-slot":"avatar","data-size":t,className:(0,j.cn)("group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten",e),...r})},"AvatarFallback",0,function({className:e,...t}){return(0,a.jsx)(x.Fallback,{"data-slot":"avatar-fallback",className:(0,j.cn)("flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs",e),...t})},"AvatarImage",0,function({className:e,...t}){return(0,a.jsx)(x.Image,{"data-slot":"avatar-image",className:(0,j.cn)("aspect-square size-full rounded-full object-cover",e),...t})}],799676)}]);