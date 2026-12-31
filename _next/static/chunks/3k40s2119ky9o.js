(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let a=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,a],643957),e.s(["Check",0,a],689664)},508734,526347,e=>{"use strict";let a=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,a],526347),e.s(["Copy",0,a],508734)},115922,e=>{"use strict";var a=e.i(843476),r=e.i(874824),s=e.i(271645),t=e.i(689664),n=e.i(508734),i=e.i(975157);function o({className:e,variant:r="default",pulse:s=!0,children:t,...n}){return(0,a.jsxs)("span",{className:(0,i.cn)("inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full shadow-xs",{default:"bg-primary text-primary-foreground",success:"bg-emerald-500 text-white",warning:"bg-amber-500 text-white",destructive:"bg-rose-500 text-white",info:"bg-sky-500 text-white"}[r],e),...n,children:[s&&(0,a.jsx)("span",{className:"h-1.5 w-1.5 rounded-full bg-current animate-ping"}),t]})}function l({code:e,language:r="tsx"}){let[i,o]=(0,s.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,a.jsx)(t.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function d(){return(0,a.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,a.jsx)(o,{variant:"success",children:"Online"}),(0,a.jsx)(o,{variant:"warning",children:"Maintenance"}),(0,a.jsx)(o,{variant:"destructive",children:"Error"}),(0,a.jsx)(o,{variant:"info",children:"Deploying"}),(0,a.jsx)(o,{variant:"default",pulse:!1,children:"Static Tag"})]})}e.s(["default",0,function(){let e=`import { Marker } from "@/components/ui/marker"

export function MarkerDemo() {
  return <Marker variant="success">Active</Marker>
}`,s=`// Types & Utility Definition for Marker
import { type VariantProps } from "class-variance-authority";

export interface markerConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type markerState = "idle" | "loading" | "success" | "error";

export function handlemarkerState(state: markerState): boolean {
  return state === "success";
}`,t=`import { Marker } from "@/components/ui/marker"

export function MarkerDemo() {
  return <Marker variant="success">Active</Marker>
}`,n=`// Vanilla JavaScript Helper for Marker
export const defaultmarkerConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Marker action triggered", event);
  },
};

export function checkmarkerReady(config = defaultmarkerConfig) {
  return !config.disabled;
}`,i=`import * as React from "react";
import { cn } from "@/lib/utils";

export interface MarkerProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "destructive" | "info";
  pulse?: boolean;
}

export function Marker({
  className,
  variant = "default",
  pulse = true,
  children,
  ...props
}: MarkerProps) {
  const variantStyles = {
    default: "bg-primary text-primary-foreground",
    success: "bg-emerald-500 text-white",
    warning: "bg-amber-500 text-white",
    destructive: "bg-rose-500 text-white",
    info: "bg-sky-500 text-white",
  };

  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full shadow-xs", variantStyles[variant], className)} {...props}>
      {pulse && <span className="h-1.5 w-1.5 rounded-full bg-current animate-ping" />}
      {children}
    </span>
  );
}
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Marker"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"Highlight status badge or pulse marker annotation."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(r.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(r.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(r.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(r.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(r.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})}),(0,a.jsx)(r.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})}),(0,a.jsx)(r.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(r.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(r.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(r.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(r.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(r.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(r.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(r.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(r.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(r.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(r.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(l,{code:"pnpm dlx @alvinahmad/ui add marker",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add marker",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add marker",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(l,{code:"bunx @alvinahmad/ui add marker",language:"bash"})})]})}),(0,a.jsxs)(r.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(l,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/marker.tsx"}),":"]}),(0,a.jsx)(l,{code:i,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(r.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(r.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(r.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(r.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(r.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(r.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(l,{code:e,language:"tsx"})}),(0,a.jsx)(r.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(l,{code:s,language:"ts"})}),(0,a.jsx)(r.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(l,{code:t,language:"jsx"})}),(0,a.jsx)(r.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(l,{code:n,language:"js"})})]})]})]})}],115922)},874824,e=>{"use strict";var a=e.i(843476),r=e.i(271645),s=e.i(975157);let t=r.createContext(void 0);function n(){let e=r.useContext(t);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:i,...o}){let[l,d]=r.useState(e||"");return(0,a.jsx)(t.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,a.jsx)("div",{className:(0,s.cn)("w-full",i),...o,children:n})})},"TabsContent",0,function({value:e,children:r,className:t,...i}){let{activeTab:o}=n(),l=o===e;return l?(0,a.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,s.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",t),...i,children:r}):null},"TabsList",0,function({children:e,className:r,...t}){return(0,a.jsx)("div",{className:(0,s.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",r),...t,children:e})},"TabsTrigger",0,function({value:e,children:r,className:t,...i}){let{activeTab:o,setActiveTab:l}=n(),d=o===e;return(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,s.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",t),...i,children:r})}])}]);