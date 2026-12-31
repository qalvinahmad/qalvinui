(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,201675,e=>{"use strict";e.s(["clamp",0,function(e,s=Number.MIN_SAFE_INTEGER,r=Number.MAX_SAFE_INTEGER){return Math.max(s,Math.min(e,r))}])},788015,883977,e=>{"use strict";var s=e.i(271645),r=e.i(214553);let t=0,a=r.SafeReact.useId;function n(e,r){if(void 0!==a){let s=a();return e??(r?`${r}-${s}`:s)}return function(e,r="mui"){let[a,n]=s.useState(e),i=e||a;return s.useEffect(()=>{null==a&&(t+=1,n(`${r}-${t}`))},[a,r]),i}(e,r)}e.s(["useId",0,n],883977),e.s(["useBaseUiId",0,function(e){return n(e,"base-ui")}],788015)},416224,e=>{"use strict";var s=e.i(989257);let r=new Map;function t(e,t){let a=JSON.stringify({locale:(0,s.stringifyLocale)(e),options:t}),n=r.get(a);if(n)return n;let i=new Intl.NumberFormat(e,t);return r.set(a,i),i}e.s(["formatNumber",0,function(e,s,r){return null==e?"":t(s,r).format(e)},"getFormatter",0,t])},989257,e=>{"use strict";e.s(["stringifyLocale",0,function e(s){return Array.isArray(s)?s.map(s=>e(s)).join(","):null==s?"":String(s)}])},757337,e=>{"use strict";var s=e.i(146376),r=e.i(788015);e.s(["useRegisteredLabelId",0,function(e,t){let a=(0,r.useBaseUiId)(e);return(0,s.useIsoLayoutEffect)(()=>(t(a),()=>{t(e=>e===a?void 0:e)}),[a,t]),a}])},353155,e=>{"use strict";e.s(["valueToPercent",0,function(e,s,r){return(e-s)*100/(r-s)}])},502077,e=>{"use strict";let s={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},r={...s,position:"fixed",top:0,left:0},t={...s,position:"absolute"};e.s(["visuallyHidden",0,r,"visuallyHiddenInput",0,t])},689664,643957,e=>{"use strict";let s=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,s],643957),e.s(["Check",0,s],689664)},508734,526347,e=>{"use strict";let s=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,s],526347),e.s(["Copy",0,s],508734)},840460,e=>{"use strict";var s=e.i(843476),r=e.i(874824),t=e.i(271645),a=e.i(689664),n=e.i(508734),i=e.i(168148);function o({code:e,language:r="tsx"}){let[i,l]=(0,t.useState)(!1);return(0,s.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,s.jsx)("div",{className:"absolute right-4 top-4",children:(0,s.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),l(!0),setTimeout(()=>l(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,s.jsx)(a.Check,{className:"h-4 w-4 text-emerald-500"}):(0,s.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,s.jsx)("pre",{className:"overflow-x-auto",children:(0,s.jsx)("code",{className:"text-foreground/80",children:e})})]})}function l(){return(0,s.jsx)("div",{className:"w-full max-w-sm space-y-4",children:(0,s.jsx)(i.Progress,{value:66})})}e.s(["default",0,function(){let e=`import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  return <Progress value={66} className="w-[60%]" />
}`,t=`// Types & Utility Definition for Progress
import { type VariantProps } from "class-variance-authority";

export interface progressConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type progressState = "idle" | "loading" | "success" | "error";

export function handleprogressState(state: progressState): boolean {
  return state === "success";
}`,a=`import { Progress } from "@/components/ui/progress"

export function ProgressDemo() {
  return <Progress value={66} className="w-[60%]" />
}`,n=`// Vanilla JavaScript Helper for Progress
export const defaultprogressConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Progress action triggered", event);
  },
};

export function checkprogressReady(config = defaultprogressConfig) {
  return !config.disabled;
}`,i=`"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

function Progress({
  className,
  children,
  value,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      className={cn("flex flex-wrap gap-3", className)}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted",
        className
      )}
      data-slot="progress-track"
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn("h-full bg-primary transition-all", className)}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-sm font-medium", className)}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ml-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
`;return(0,s.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Progress"}),(0,s.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays an indicator showing the completion progress of a task."})]}),(0,s.jsx)("div",{className:"space-y-4",children:(0,s.jsxs)(r.Tabs,{defaultValue:"base",className:"w-full",children:[(0,s.jsx)("div",{className:"border-b",children:(0,s.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,s.jsx)(r.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,s.jsx)(r.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,s.jsx)(r.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,s.jsx)(r.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(l,{})})}),(0,s.jsx)(r.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(l,{})})}),(0,s.jsx)(r.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(l,{})})})]})}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,s.jsxs)(r.Tabs,{defaultValue:"command",className:"w-full",children:[(0,s.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,s.jsx)(r.TabsTrigger,{value:"command",children:"Command"}),(0,s.jsx)(r.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,s.jsx)(r.TabsContent,{value:"command",className:"mt-4",children:(0,s.jsxs)(r.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,s.jsx)("div",{className:"border-b",children:(0,s.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,s.jsx)(r.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,s.jsx)(r.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,s.jsx)(r.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,s.jsx)(r.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,s.jsx)(r.TabsContent,{value:"pnpm",className:"mt-4",children:(0,s.jsx)(o,{code:"pnpm dlx @alvinahmad/ui add progress",language:"bash"})}),(0,s.jsx)(r.TabsContent,{value:"npm",className:"mt-4",children:(0,s.jsx)(o,{code:"npx @alvinahmad/ui add progress",language:"bash"})}),(0,s.jsx)(r.TabsContent,{value:"yarn",className:"mt-4",children:(0,s.jsx)(o,{code:"npx @alvinahmad/ui add progress",language:"bash"})}),(0,s.jsx)(r.TabsContent,{value:"bun",className:"mt-4",children:(0,s.jsx)(o,{code:"bunx @alvinahmad/ui add progress",language:"bash"})})]})}),(0,s.jsxs)(r.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,s.jsx)(o,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,s.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/progress.tsx"}),":"]}),(0,s.jsx)(o,{code:i,language:"tsx"})]})]})]})]}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,s.jsxs)(r.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,s.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,s.jsx)(r.TabsTrigger,{value:"tsx",children:".tsx"}),(0,s.jsx)(r.TabsTrigger,{value:"ts",children:".ts"}),(0,s.jsx)(r.TabsTrigger,{value:"jsx",children:".jsx"}),(0,s.jsx)(r.TabsTrigger,{value:"js",children:".js"})]}),(0,s.jsx)(r.TabsContent,{value:"tsx",className:"mt-4",children:(0,s.jsx)(o,{code:e,language:"tsx"})}),(0,s.jsx)(r.TabsContent,{value:"ts",className:"mt-4",children:(0,s.jsx)(o,{code:t,language:"ts"})}),(0,s.jsx)(r.TabsContent,{value:"jsx",className:"mt-4",children:(0,s.jsx)(o,{code:a,language:"jsx"})}),(0,s.jsx)(r.TabsContent,{value:"js",className:"mt-4",children:(0,s.jsx)(o,{code:n,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var s=e.i(843476),r=e.i(271645),t=e.i(975157);let a=r.createContext(void 0);function n(){let e=r.useContext(a);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:i,...o}){let[l,d]=r.useState(e||"");return(0,s.jsx)(a.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,s.jsx)("div",{className:(0,t.cn)("w-full",i),...o,children:n})})},"TabsContent",0,function({value:e,children:r,className:a,...i}){let{activeTab:o}=n(),l=o===e;return l?(0,s.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,t.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",a),...i,children:r}):null},"TabsList",0,function({children:e,className:r,...a}){return(0,s.jsx)("div",{className:(0,t.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",r),...a,children:e})},"TabsTrigger",0,function({value:e,children:r,className:a,...i}){let{activeTab:o,setActiveTab:l}=n(),d=o===e;return(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,t.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",a),...i,children:r})}])},168148,e=>{"use strict";var s=e.i(843476);e.s([],570109),e.i(570109);var r=e.i(271645),t=e.i(502077),a=e.i(416224),n=e.i(353155),i=e.i(201675),o=e.i(552245),l=e.i(733332);let d=r.createContext(void 0);function c(){let e=r.useContext(d);if(void 0===e)throw Error((0,l.default)(51));return e}let u={status:e=>({[`data-${e}`]:""})},m=r.forwardRef(function(e,l){let{format:c,getAriaValueText:m,locale:g,max:p=100,min:b=0,value:f,render:x,className:h,children:v,style:j,...N}=e,[T,P]=r.useState(),w="indeterminate",y=null,C=null,k="",R="indeterminate progress";if(null!=f&&Number.isFinite(f)){let e=(0,n.valueToPercent)(f,b,p);y=(0,i.clamp)(Number.isNaN(e)?0:e,0,100),w=(C=(0,i.clamp)(f,b,p))===p?"complete":"progressing",R=k=c?(0,a.formatNumber)(C,g,c):(0,a.formatNumber)(y/100,g,{style:"percent"})}let I=r.useMemo(()=>({status:w}),[w]),E={"aria-labelledby":T,"aria-valuemax":p,"aria-valuemin":b,"aria-valuenow":C??void 0,"aria-valuetext":m?m(k,f):R,role:"progressbar",children:(0,s.jsxs)(r.Fragment,{children:[v,(0,s.jsx)("span",{role:"presentation",style:t.visuallyHidden,children:"x"})]})},S=r.useMemo(()=>({formattedValue:k,percentageValue:y,setLabelId:P,state:I,value:f}),[k,y,P,I,f]),A=(0,o.useRenderElement)("div",e,{state:I,ref:l,props:[E,N],stateAttributesMapping:u});return(0,s.jsx)(d.Provider,{value:S,children:A})}),g=r.forwardRef(function(e,s){let{render:r,className:t,style:a,...n}=e,{state:i}=c();return(0,o.useRenderElement)("div",e,{state:i,ref:s,props:n,stateAttributesMapping:u})}),p=r.forwardRef(function(e,s){let{render:r,className:t,style:a,...n}=e,{percentageValue:i,state:l}=c(),d=null==i?{}:{insetInlineStart:0,height:"inherit",width:`${i}%`};return(0,o.useRenderElement)("div",e,{state:l,ref:s,props:[{style:d},n],stateAttributesMapping:u})}),b=r.forwardRef(function(e,s){let{className:r,render:t,children:a,style:n,...i}=e,{value:l,formattedValue:d,state:m}=c(),g="indeterminate"===m.status,p=g?"indeterminate":d,b=g?null:d;return(0,o.useRenderElement)("span",e,{state:m,ref:s,props:[{"aria-hidden":!0,children:"function"==typeof a?a(p,l):b},i],stateAttributesMapping:u})});var f=e.i(757337);let x=r.forwardRef(function(e,s){let{render:r,className:t,style:a,id:n,...i}=e,{setLabelId:l,state:d}=c(),m=(0,f.useRegisteredLabelId)(n,l);return(0,o.useRenderElement)("span",e,{state:d,ref:s,props:[{id:m,role:"presentation"},i],stateAttributesMapping:u})});e.s(["Indicator",0,p,"Label",0,x,"Root",0,m,"Track",0,g,"Value",0,b],653452);var h=e.i(653452),h=h,v=e.i(975157);function j({className:e,...r}){return(0,s.jsx)(h.Track,{className:(0,v.cn)("relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted",e),"data-slot":"progress-track",...r})}function N({className:e,...r}){return(0,s.jsx)(h.Indicator,{"data-slot":"progress-indicator",className:(0,v.cn)("h-full bg-primary transition-all",e),...r})}e.s(["Progress",0,function({className:e,children:r,value:t,...a}){return(0,s.jsxs)(h.Root,{value:t,"data-slot":"progress",className:(0,v.cn)("flex flex-wrap gap-3",e),...a,children:[r,(0,s.jsx)(j,{children:(0,s.jsx)(N,{})})]})}],168148)}]);