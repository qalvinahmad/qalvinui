(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let s=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,s],643957),e.s(["Check",0,s],689664)},508734,526347,e=>{"use strict";let s=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,s],526347),e.s(["Copy",0,s],508734)},90809,e=>{"use strict";var s=e.i(843476),t=e.i(874824),a=e.i(271645),n=e.i(689664),r=e.i(508734),o=e.i(519455),i=e.i(846696);function l({code:e,language:t="tsx"}){let[o,i]=(0,a.useState)(!1);return(0,s.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,s.jsx)("div",{className:"absolute right-4 top-4",children:(0,s.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,s.jsx)(n.Check,{className:"h-4 w-4 text-emerald-500"}):(0,s.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,s.jsx)("pre",{className:"overflow-x-auto",children:(0,s.jsx)("code",{className:"text-foreground/80",children:e})})]})}function c(){return(0,s.jsxs)("div",{className:"flex flex-wrap items-center justify-center gap-3",children:[(0,s.jsx)(o.Button,{variant:"outline",onClick:()=>{(0,i.toast)("Event has been created",{description:"Sunday, December 03, 2026 at 9:00 AM",action:{label:"Undo",onClick:()=>console.log("Undo")}})},children:"Show Toast Notification"}),(0,s.jsx)(o.Button,{variant:"default",onClick:()=>{i.toast.success("Profile successfully updated!")},children:"Success Toast"})]})}e.s(["default",0,function(){let e=`import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function ToastDemo() {
  return (
    <Button onClick={() => toast("Event has been created.")}>
      Show Toast
    </Button>
  )
}`,a=`// Types & Utility Definition for Toast / Sonner
import { type VariantProps } from "class-variance-authority";

export interface toastConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type toastState = "idle" | "loading" | "success" | "error";

export function handletoastState(state: toastState): boolean {
  return state === "success";
}`,n=`import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function ToastDemo() {
  return (
    <Button onClick={() => toast("Event has been created.")}>
      Show Toast
    </Button>
  )
}`,r=`// Vanilla JavaScript Helper for Toast / Sonner
export const defaulttoastConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Toast / Sonner action triggered", event);
  },
};

export function checktoastReady(config = defaulttoastConfig) {
  return !config.disabled;
}`,o=`"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
`;return(0,s.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Toast / Sonner"}),(0,s.jsx)("p",{className:"text-lg text-muted-foreground",children:"A succinct message that is displayed temporarily to notify the user."})]}),(0,s.jsx)("div",{className:"space-y-4",children:(0,s.jsxs)(t.Tabs,{defaultValue:"base",className:"w-full",children:[(0,s.jsx)("div",{className:"border-b",children:(0,s.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,s.jsx)(t.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,s.jsx)(t.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,s.jsx)(t.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,s.jsx)(t.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(c,{})})}),(0,s.jsx)(t.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(c,{})})}),(0,s.jsx)(t.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,s.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,s.jsx)(c,{})})})]})}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,s.jsxs)(t.Tabs,{defaultValue:"command",className:"w-full",children:[(0,s.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,s.jsx)(t.TabsTrigger,{value:"command",children:"Command"}),(0,s.jsx)(t.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,s.jsx)(t.TabsContent,{value:"command",className:"mt-4",children:(0,s.jsxs)(t.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,s.jsx)("div",{className:"border-b",children:(0,s.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,s.jsx)(t.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,s.jsx)(t.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,s.jsx)(t.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,s.jsx)(t.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,s.jsx)(t.TabsContent,{value:"pnpm",className:"mt-4",children:(0,s.jsx)(l,{code:"pnpm dlx @alvinahmad/ui add toast",language:"bash"})}),(0,s.jsx)(t.TabsContent,{value:"npm",className:"mt-4",children:(0,s.jsx)(l,{code:"npx @alvinahmad/ui add toast",language:"bash"})}),(0,s.jsx)(t.TabsContent,{value:"yarn",className:"mt-4",children:(0,s.jsx)(l,{code:"npx @alvinahmad/ui add toast",language:"bash"})}),(0,s.jsx)(t.TabsContent,{value:"bun",className:"mt-4",children:(0,s.jsx)(l,{code:"bunx @alvinahmad/ui add toast",language:"bash"})})]})}),(0,s.jsxs)(t.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,s.jsx)(l,{code:"npm i sonner clsx tailwind-merge",language:"bash"})]}),(0,s.jsxs)("div",{className:"space-y-2",children:[(0,s.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,s.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/sonner.tsx"}),":"]}),(0,s.jsx)(l,{code:o,language:"tsx"})]})]})]})]}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,s.jsxs)(t.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,s.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,s.jsx)(t.TabsTrigger,{value:"tsx",children:".tsx"}),(0,s.jsx)(t.TabsTrigger,{value:"ts",children:".ts"}),(0,s.jsx)(t.TabsTrigger,{value:"jsx",children:".jsx"}),(0,s.jsx)(t.TabsTrigger,{value:"js",children:".js"})]}),(0,s.jsx)(t.TabsContent,{value:"tsx",className:"mt-4",children:(0,s.jsx)(l,{code:e,language:"tsx"})}),(0,s.jsx)(t.TabsContent,{value:"ts",className:"mt-4",children:(0,s.jsx)(l,{code:a,language:"ts"})}),(0,s.jsx)(t.TabsContent,{value:"jsx",className:"mt-4",children:(0,s.jsx)(l,{code:n,language:"jsx"})}),(0,s.jsx)(t.TabsContent,{value:"js",className:"mt-4",children:(0,s.jsx)(l,{code:r,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var s=e.i(843476),t=e.i(271645),a=e.i(975157);let n=t.createContext(void 0);function r(){let e=t.useContext(n);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:o,...i}){let[l,c]=t.useState(e||"");return(0,s.jsx)(n.Provider,{value:{activeTab:l,setActiveTab:c},children:(0,s.jsx)("div",{className:(0,a.cn)("w-full",o),...i,children:r})})},"TabsContent",0,function({value:e,children:t,className:n,...o}){let{activeTab:i}=r(),l=i===e;return l?(0,s.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",n),...o,children:t}):null},"TabsList",0,function({children:e,className:t,...n}){return(0,s.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",t),...n,children:e})},"TabsTrigger",0,function({value:e,children:t,className:n,...o}){let{activeTab:i,setActiveTab:l}=r(),c=i===e;return(0,s.jsx)("button",{type:"button",role:"tab","aria-selected":c,"data-state":c?"active":"inactive",onClick:()=>l(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",c?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",n),...o,children:t})}])}]);