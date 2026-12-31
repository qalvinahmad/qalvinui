(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,652225,e=>{"use strict";e.i(247167);var a=e.i(271645),s=e.i(552245);let t=a.forwardRef(function(e,a){let{className:t,render:r,orientation:n="horizontal",style:o,...i}=e;return(0,s.useRenderElement)("div",e,{state:{orientation:n},ref:a,props:[{role:"separator","aria-orientation":n},i]})});e.s(["Separator",0,t])},689664,643957,e=>{"use strict";let a=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,a],643957),e.s(["Check",0,a],689664)},508734,526347,e=>{"use strict";let a=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,a],526347),e.s(["Copy",0,a],508734)},705211,e=>{"use strict";var a=e.i(843476),s=e.i(874824),t=e.i(271645),r=e.i(689664),n=e.i(508734),o=e.i(772436);function i({code:e,language:s="tsx"}){let[o,l]=(0,t.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),l(!0),setTimeout(()=>l(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,a.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function l(){return(0,a.jsxs)("div",{className:"w-full max-w-sm",children:[(0,a.jsxs)("div",{className:"space-y-1",children:[(0,a.jsx)("h4",{className:"text-sm font-medium leading-none",children:"Radix Primitives"}),(0,a.jsx)("p",{className:"text-sm text-muted-foreground",children:"An open-source UI component library."})]}),(0,a.jsx)(o.Separator,{className:"my-4"}),(0,a.jsxs)("div",{className:"flex h-5 items-center space-x-4 text-sm",children:[(0,a.jsx)("div",{children:"Blog"}),(0,a.jsx)(o.Separator,{orientation:"vertical"}),(0,a.jsx)("div",{children:"Docs"}),(0,a.jsx)(o.Separator,{orientation:"vertical"}),(0,a.jsx)("div",{children:"Source"})]})]})}e.s(["default",0,function(){let e=`import { Separator } from "@/components/ui/separator"

export function SeparatorDemo() {
  return (
    <div>
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
      </div>
      <Separator className="my-4" />
    </div>
  )
}`,t=`// Types & Utility Definition for Separator
import { type VariantProps } from "class-variance-authority";

export interface separatorConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type separatorState = "idle" | "loading" | "success" | "error";

export function handleseparatorState(state: separatorState): boolean {
  return state === "success";
}`,r=`import { Separator } from "@/components/ui/separator"

export function SeparatorDemo() {
  return (
    <div>
      <div className="space-y-1">
        <h4 className="text-sm font-medium leading-none">Radix Primitives</h4>
      </div>
      <Separator className="my-4" />
    </div>
  )
}`,n=`// Vanilla JavaScript Helper for Separator
export const defaultseparatorConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Separator action triggered", event);
  },
};

export function checkseparatorReady(config = defaultseparatorConfig) {
  return !config.disabled;
}`,o=`"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"

import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { Separator }
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Separator"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"Visually or semantically separates content."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(s.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(s.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(s.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(s.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(s.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(l,{})})}),(0,a.jsx)(s.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(l,{})})}),(0,a.jsx)(s.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(l,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(s.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(s.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(s.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(s.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(s.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(s.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(s.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(s.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(s.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(s.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(i,{code:"pnpm dlx @alvinahmad/ui add separator",language:"bash"})}),(0,a.jsx)(s.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(i,{code:"npx @alvinahmad/ui add separator",language:"bash"})}),(0,a.jsx)(s.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(i,{code:"npx @alvinahmad/ui add separator",language:"bash"})}),(0,a.jsx)(s.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(i,{code:"bunx @alvinahmad/ui add separator",language:"bash"})})]})}),(0,a.jsxs)(s.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(i,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/separator.tsx"}),":"]}),(0,a.jsx)(i,{code:o,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(s.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(s.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(s.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(s.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(s.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(s.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(i,{code:e,language:"tsx"})}),(0,a.jsx)(s.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(i,{code:t,language:"ts"})}),(0,a.jsx)(s.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(i,{code:r,language:"jsx"})}),(0,a.jsx)(s.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(i,{code:n,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var a=e.i(843476),s=e.i(271645),t=e.i(975157);let r=s.createContext(void 0);function n(){let e=s.useContext(r);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:o,...i}){let[l,d]=s.useState(e||"");return(0,a.jsx)(r.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,a.jsx)("div",{className:(0,t.cn)("w-full",o),...i,children:n})})},"TabsContent",0,function({value:e,children:s,className:r,...o}){let{activeTab:i}=n(),l=i===e;return l?(0,a.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,t.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",r),...o,children:s}):null},"TabsList",0,function({children:e,className:s,...r}){return(0,a.jsx)("div",{className:(0,t.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",s),...r,children:e})},"TabsTrigger",0,function({value:e,children:s,className:r,...o}){let{activeTab:i,setActiveTab:l}=n(),d=i===e;return(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,t.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",r),...o,children:s})}])},772436,e=>{"use strict";var a=e.i(843476),s=e.i(652225),t=e.i(975157);e.s(["Separator",0,function({className:e,orientation:r="horizontal",...n}){return(0,a.jsx)(s.Separator,{"data-slot":"separator",orientation:r,className:(0,t.cn)("shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",e),...n})}])}]);