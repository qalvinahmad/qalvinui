(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let s=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,s],643957),e.s(["Check",0,s],689664)},508734,526347,e=>{"use strict";let s=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,s],526347),e.s(["Copy",0,s],508734)},499950,e=>{"use strict";var s=e.i(843476),a=e.i(874824),t=e.i(271645),n=e.i(689664),r=e.i(508734),l=e.i(975157);function o({className:e,...a}){return(0,s.jsx)("div",{"data-slot":"skeleton",className:(0,l.cn)("animate-pulse rounded-md bg-muted",e),...a})}function i({code:e,language:a="tsx"}){let[l,o]=(0,t.useState)(!1);return(0,s.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,s.jsx)("div",{className:"absolute right-4 top-4",children:(0,s.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":l?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:l?(0,s.jsx)(n.Check,{className:"h-4 w-4 text-emerald-500"}):(0,s.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,s.jsx)("pre",{className:"overflow-x-auto",children:(0,s.jsx)("code",{className:"text-foreground/80",children:e})})]})}function d(){return(0,s.jsxs)("div",{className:"flex items-center space-x-4",children:[(0,s.jsx)(o,{className:"h-12 w-12 rounded-full"}),(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsx)(o,{className:"h-4 w-[250px]"}),(0,s.jsx)(o,{className:"h-4 w-[200px]"})]})]})}e.s(["default",0,function(){let e=`import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonDemo() {
  return (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  )
}`,t=`// Types & Utility Definition for Skeleton
import { type VariantProps } from "class-variance-authority";

export interface skeletonConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type skeletonState = "idle" | "loading" | "success" | "error";

export function handleskeletonState(state: skeletonState): boolean {
  return state === "success";
}`,n=`import { Skeleton } from "@/components/ui/skeleton"

export function SkeletonDemo() {
  return (
    <div className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  )
}`,r=`// Vanilla JavaScript Helper for Skeleton
export const defaultskeletonConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Skeleton action triggered", event);
  },
};

export function checkskeletonReady(config = defaultskeletonConfig) {
  return !config.disabled;
}`,l=`import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
`;return(0,s.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Skeleton"}),(0,s.jsx)("p",{className:"text-lg text-muted-foreground",children:"Use to show a placeholder while content is loading."})]}),(0,s.jsx)("div",{className:"space-y-4",children:(0,s.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,s.jsx)("div",{className:"border-b",children:(0,s.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,s.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,s.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,s.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,s.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(d,{})})}),(0,s.jsx)(a.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(d,{})})}),(0,s.jsx)(a.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(d,{})})})]})}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,s.jsxs)(a.Tabs,{defaultValue:"command",className:"w-full",children:[(0,s.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,s.jsx)(a.TabsTrigger,{value:"command",children:"Command"}),(0,s.jsx)(a.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,s.jsx)(a.TabsContent,{value:"command",className:"mt-4",children:(0,s.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,s.jsx)("div",{className:"border-b",children:(0,s.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,s.jsx)(a.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,s.jsx)(a.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,s.jsx)(a.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,s.jsx)(a.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,s.jsx)(a.TabsContent,{value:"pnpm",className:"mt-4",children:(0,s.jsx)(i,{code:"pnpm dlx @alvinahmad/ui add skeleton",language:"bash"})}),(0,s.jsx)(a.TabsContent,{value:"npm",className:"mt-4",children:(0,s.jsx)(i,{code:"npx @alvinahmad/ui add skeleton",language:"bash"})}),(0,s.jsx)(a.TabsContent,{value:"yarn",className:"mt-4",children:(0,s.jsx)(i,{code:"npx @alvinahmad/ui add skeleton",language:"bash"})}),(0,s.jsx)(a.TabsContent,{value:"bun",className:"mt-4",children:(0,s.jsx)(i,{code:"bunx @alvinahmad/ui add skeleton",language:"bash"})})]})}),(0,s.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,s.jsx)(i,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,s.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/skeleton.tsx"}),":"]}),(0,s.jsx)(i,{code:l,language:"tsx"})]})]})]})]}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,s.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,s.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,s.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,s.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,s.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,s.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,s.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,s.jsx)(i,{code:e,language:"tsx"})}),(0,s.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,s.jsx)(i,{code:t,language:"ts"})}),(0,s.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,s.jsx)(i,{code:n,language:"jsx"})}),(0,s.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,s.jsx)(i,{code:r,language:"js"})})]})]})]})}],499950)},874824,e=>{"use strict";var s=e.i(843476),a=e.i(271645),t=e.i(975157);let n=a.createContext(void 0);function r(){let e=a.useContext(n);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:l,...o}){let[i,d]=a.useState(e||"");return(0,s.jsx)(n.Provider,{value:{activeTab:i,setActiveTab:d},children:(0,s.jsx)("div",{className:(0,t.cn)("w-full",l),...o,children:r})})},"TabsContent",0,function({value:e,children:a,className:n,...l}){let{activeTab:o}=r(),i=o===e;return i?(0,s.jsx)("div",{role:"tabpanel","data-state":i?"active":"inactive",className:(0,t.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",n),...l,children:a}):null},"TabsList",0,function({children:e,className:a,...n}){return(0,s.jsx)("div",{className:(0,t.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...n,children:e})},"TabsTrigger",0,function({value:e,children:a,className:n,...l}){let{activeTab:o,setActiveTab:i}=r(),d=o===e;return(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>i(e),className:(0,t.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",n),...l,children:a})}])}]);