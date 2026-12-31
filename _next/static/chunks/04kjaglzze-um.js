(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},594069,e=>{"use strict";let t=(0,e.i(456420).default)("text-align-justify",[["path",{d:"M3 5h18",key:"1u36vt"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 19h18",key:"awlh7x"}]]);e.s(["AlignJustify",0,t],594069)},189622,e=>{"use strict";let t=(0,e.i(456420).default)("text-align-start",[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]]);e.s(["AlignLeft",0,t],189622)},909090,e=>{"use strict";var t=e.i(843476),n=e.i(874824),a=e.i(271645),s=e.i(689664),r=e.i(508734),o=e.i(975157);function i({className:e,orientation:n="horizontal",...a}){return(0,t.jsx)("div",{role:"group",className:(0,o.cn)("inline-flex rounded-md shadow-xs","horizontal"===n?"[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none":"flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none",e),...a})}var l=e.i(519455),d=e.i(189622),c=e.i(456420);let u=(0,c.default)("text-align-center",[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M17 12H7",key:"16if0g"}],["path",{d:"M19 19H5",key:"vjpgq2"}]]),b=(0,c.default)("text-align-end",[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M21 19H7",key:"4cu937"}]]);var x=e.i(594069);function p({code:e,language:n="tsx"}){let[o,i]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,t.jsx)(s.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function m(){return(0,t.jsxs)("div",{className:"flex flex-col gap-6 items-center",children:[(0,t.jsxs)(i,{children:[(0,t.jsx)(l.Button,{variant:"outline",children:"Daily"}),(0,t.jsx)(l.Button,{variant:"outline",children:"Weekly"}),(0,t.jsx)(l.Button,{variant:"outline",children:"Monthly"}),(0,t.jsx)(l.Button,{variant:"outline",children:"Yearly"})]}),(0,t.jsxs)(i,{children:[(0,t.jsx)(l.Button,{variant:"secondary",size:"icon",children:(0,t.jsx)(d.AlignLeft,{className:"h-4 w-4"})}),(0,t.jsx)(l.Button,{variant:"secondary",size:"icon",children:(0,t.jsx)(u,{className:"h-4 w-4"})}),(0,t.jsx)(l.Button,{variant:"secondary",size:"icon",children:(0,t.jsx)(b,{className:"h-4 w-4"})}),(0,t.jsx)(l.Button,{variant:"secondary",size:"icon",children:(0,t.jsx)(x.AlignJustify,{className:"h-4 w-4"})})]})]})}e.s(["default",0,function(){let e=`import { ButtonGroup } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"

export function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline">Left</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  )
}`,a=`// Types & Utility Definition for Button Group
import { type VariantProps } from "class-variance-authority";

export interface buttongroupConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type buttongroupState = "idle" | "loading" | "success" | "error";

export function handlebuttongroupState(state: buttongroupState): boolean {
  return state === "success";
}`,s=`import { ButtonGroup } from "@/components/ui/button-group"
import { Button } from "@/components/ui/button"

export function ButtonGroupDemo() {
  return (
    <ButtonGroup>
      <Button variant="outline">Left</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  )
}`,r=`// Vanilla JavaScript Helper for Button Group
export const defaultbuttongroupConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Button Group action triggered", event);
  },
};

export function checkbuttongroupReady(config = defaultbuttongroupConfig) {
  return !config.disabled;
}`,o=`import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={cn(
        "inline-flex rounded-md shadow-xs",
        orientation === "horizontal"
          ? "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none"
          : "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none",
        className
      )}
      {...props}
    />
  );
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Button Group"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A set of related buttons grouped together with unified borders."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(n.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(n.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(n.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(m,{})})}),(0,t.jsx)(n.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(m,{})})}),(0,t.jsx)(n.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(m,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(n.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(n.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(n.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(n.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(n.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(n.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(n.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(p,{code:"pnpm dlx @alvinahmad/ui add button-group",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(p,{code:"npx @alvinahmad/ui add button-group",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(p,{code:"npx @alvinahmad/ui add button-group",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(p,{code:"bunx @alvinahmad/ui add button-group",language:"bash"})})]})}),(0,t.jsxs)(n.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(p,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/button-group.tsx"}),":"]}),(0,t.jsx)(p,{code:o,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(n.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(n.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(n.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(n.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(n.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(p,{code:e,language:"tsx"})}),(0,t.jsx)(n.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(p,{code:a,language:"ts"})}),(0,t.jsx)(n.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(p,{code:s,language:"jsx"})}),(0,t.jsx)(n.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(p,{code:r,language:"js"})})]})]})]})}],909090)},874824,e=>{"use strict";var t=e.i(843476),n=e.i(271645),a=e.i(975157);let s=n.createContext(void 0);function r(){let e=n.useContext(s);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:o,...i}){let[l,d]=n.useState(e||"");return(0,t.jsx)(s.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,t.jsx)("div",{className:(0,a.cn)("w-full",o),...i,children:r})})},"TabsContent",0,function({value:e,children:n,className:s,...o}){let{activeTab:i}=r(),l=i===e;return l?(0,t.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",s),...o,children:n}):null},"TabsList",0,function({children:e,className:n,...s}){return(0,t.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",n),...s,children:e})},"TabsTrigger",0,function({value:e,children:n,className:s,...o}){let{activeTab:i,setActiveTab:l}=r(),d=i===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",s),...o,children:n})}])}]);