(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let n=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,n],643957),e.s(["Check",0,n],689664)},508734,526347,e=>{"use strict";let n=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,n],526347),e.s(["Copy",0,n],508734)},511092,e=>{"use strict";var n=e.i(843476),t=e.i(874824),a=e.i(271645),s=e.i(689664),r=e.i(508734),i=e.i(707253);function o({code:e,language:t="tsx"}){let[i,l]=(0,a.useState)(!1);return(0,n.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,n.jsx)("div",{className:"absolute right-4 top-4",children:(0,n.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),l(!0),setTimeout(()=>l(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,n.jsx)(s.Check,{className:"h-4 w-4 text-emerald-500"}):(0,n.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,n.jsx)("pre",{className:"overflow-x-auto",children:(0,n.jsx)("code",{className:"text-foreground/80",children:e})})]})}function l(){return(0,n.jsx)("div",{className:"space-y-3 text-center",children:(0,n.jsx)("h2",{className:"text-3xl font-extrabold",children:(0,n.jsx)(i.ShiningText,{duration:3,children:"✨ Experience Next-Gen Shimmer UI"})})})}e.s(["default",0,function(){let e=`import { ShiningText } from "@/components/ui/shining-text"

export function ShimmerDemo() {
  return <ShiningText duration={3}>Shining Text</ShiningText>
}`,a=`// Types & Utility Definition for Shimmer / Shining Text
import { type VariantProps } from "class-variance-authority";

export interface shimmerConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type shimmerState = "idle" | "loading" | "success" | "error";

export function handleshimmerState(state: shimmerState): boolean {
  return state === "success";
}`,s=`import { ShiningText } from "@/components/ui/shining-text"

export function ShimmerDemo() {
  return <ShiningText duration={3}>Shining Text</ShiningText>
}`,r=`// Vanilla JavaScript Helper for Shimmer / Shining Text
export const defaultshimmerConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Shimmer / Shining Text action triggered", event);
  },
};

export function checkshimmerReady(config = defaultshimmerConfig) {
  return !config.disabled;
}`,i=`"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ShiningTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  duration?: number;
  shimmerColor?: string;
  className?: string;
}

export function ShiningText({
  children,
  duration = 3,
  shimmerColor = "rgba(255, 255, 255, 0.8)",
  className,
  ...props
}: ShiningTextProps) {
  return (
    <span
      className={cn(
        "relative inline-block bg-clip-text text-transparent select-none",
        "bg-[length:250%_100%] bg-no-repeat",
        "bg-gradient-to-r from-muted-foreground via-foreground to-muted-foreground",
        "dark:from-zinc-500 dark:via-zinc-100 dark:to-zinc-500",
        "animate-[shining-sweep_linear_infinite]",
        className
      )}
      style={{
        animationDuration: \`\${duration}s\`,
        backgroundImage: \`linear-gradient(110deg, currentColor 0%, currentColor 35%, \${shimmerColor} 50%, currentColor 65%, currentColor 100%)\`,
        ...props.style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}
`;return(0,n.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,n.jsxs)("div",{className:"space-y-2",children:[(0,n.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Shimmer / Shining Text"}),(0,n.jsx)("p",{className:"text-lg text-muted-foreground",children:"An animated shimmering text and glow component."})]}),(0,n.jsx)("div",{className:"space-y-4",children:(0,n.jsxs)(t.Tabs,{defaultValue:"base",className:"w-full",children:[(0,n.jsx)("div",{className:"border-b",children:(0,n.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,n.jsx)(t.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,n.jsx)(t.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,n.jsx)(t.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,n.jsx)(t.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,n.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,n.jsx)(l,{})})}),(0,n.jsx)(t.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,n.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,n.jsx)(l,{})})}),(0,n.jsx)(t.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,n.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,n.jsx)(l,{})})})]})}),(0,n.jsxs)("div",{className:"space-y-4",children:[(0,n.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,n.jsxs)(t.Tabs,{defaultValue:"command",className:"w-full",children:[(0,n.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,n.jsx)(t.TabsTrigger,{value:"command",children:"Command"}),(0,n.jsx)(t.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,n.jsx)(t.TabsContent,{value:"command",className:"mt-4",children:(0,n.jsxs)(t.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,n.jsx)("div",{className:"border-b",children:(0,n.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,n.jsx)(t.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,n.jsx)(t.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,n.jsx)(t.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,n.jsx)(t.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,n.jsx)(t.TabsContent,{value:"pnpm",className:"mt-4",children:(0,n.jsx)(o,{code:"pnpm dlx @alvinahmad/ui add shimmer",language:"bash"})}),(0,n.jsx)(t.TabsContent,{value:"npm",className:"mt-4",children:(0,n.jsx)(o,{code:"npx @alvinahmad/ui add shimmer",language:"bash"})}),(0,n.jsx)(t.TabsContent,{value:"yarn",className:"mt-4",children:(0,n.jsx)(o,{code:"npx @alvinahmad/ui add shimmer",language:"bash"})}),(0,n.jsx)(t.TabsContent,{value:"bun",className:"mt-4",children:(0,n.jsx)(o,{code:"bunx @alvinahmad/ui add shimmer",language:"bash"})})]})}),(0,n.jsxs)(t.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,n.jsxs)("div",{className:"space-y-2",children:[(0,n.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,n.jsx)(o,{code:"npm i clsx tailwind-merge",language:"bash"})]}),(0,n.jsxs)("div",{className:"space-y-2",children:[(0,n.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,n.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/shining-text.tsx"}),":"]}),(0,n.jsx)(o,{code:i,language:"tsx"})]})]})]})]}),(0,n.jsxs)("div",{className:"space-y-4",children:[(0,n.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,n.jsxs)(t.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,n.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,n.jsx)(t.TabsTrigger,{value:"tsx",children:".tsx"}),(0,n.jsx)(t.TabsTrigger,{value:"ts",children:".ts"}),(0,n.jsx)(t.TabsTrigger,{value:"jsx",children:".jsx"}),(0,n.jsx)(t.TabsTrigger,{value:"js",children:".js"})]}),(0,n.jsx)(t.TabsContent,{value:"tsx",className:"mt-4",children:(0,n.jsx)(o,{code:e,language:"tsx"})}),(0,n.jsx)(t.TabsContent,{value:"ts",className:"mt-4",children:(0,n.jsx)(o,{code:a,language:"ts"})}),(0,n.jsx)(t.TabsContent,{value:"jsx",className:"mt-4",children:(0,n.jsx)(o,{code:s,language:"jsx"})}),(0,n.jsx)(t.TabsContent,{value:"js",className:"mt-4",children:(0,n.jsx)(o,{code:r,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var n=e.i(843476),t=e.i(271645),a=e.i(975157);let s=t.createContext(void 0);function r(){let e=t.useContext(s);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:i,...o}){let[l,d]=t.useState(e||"");return(0,n.jsx)(s.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,n.jsx)("div",{className:(0,a.cn)("w-full",i),...o,children:r})})},"TabsContent",0,function({value:e,children:t,className:s,...i}){let{activeTab:o}=r(),l=o===e;return l?(0,n.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",s),...i,children:t}):null},"TabsList",0,function({children:e,className:t,...s}){return(0,n.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",t),...s,children:e})},"TabsTrigger",0,function({value:e,children:t,className:s,...i}){let{activeTab:o,setActiveTab:l}=r(),d=o===e;return(0,n.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",s),...i,children:t})}])},707253,e=>{"use strict";var n=e.i(843476),t=e.i(975157);e.s(["ShiningText",0,function({children:e,duration:a=3,shimmerColor:s,className:r,...i}){let o={animationDuration:`${a}s`,...s?{backgroundImage:`linear-gradient(110deg, #64748b 40%, ${s} 50%, #64748b 60%)`}:{},...i.style};return(0,n.jsx)("span",{className:(0,t.cn)("inline-block bg-[length:250%_100%] bg-clip-text text-transparent animate-[shining-sweep_3s_linear_infinite]","bg-[linear-gradient(110deg,#64748b,45%,#0f172a,55%,#64748b)] dark:bg-[linear-gradient(110deg,#71717a,45%,#ffffff,55%,#71717a)]",r),style:o,...i,children:e})}])}]);