(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,955053,e=>{"use strict";var a=e.i(843476),t=e.i(874824),s=e.i(271645),n=e.i(689664),r=e.i(508734),o=e.i(967489);function l({code:e,language:t="tsx"}){let[o,c]=(0,s.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),c(!0),setTimeout(()=>c(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,a.jsx)(n.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function c(){return(0,a.jsx)("div",{className:"w-[240px]",children:(0,a.jsxs)(o.Select,{defaultValue:"next",children:[(0,a.jsx)(o.SelectTrigger,{children:(0,a.jsx)(o.SelectValue,{placeholder:"Select framework"})}),(0,a.jsxs)(o.SelectContent,{children:[(0,a.jsx)(o.SelectItem,{value:"next",children:"Next.js"}),(0,a.jsx)(o.SelectItem,{value:"react",children:"React"}),(0,a.jsx)(o.SelectItem,{value:"remix",children:"Remix"}),(0,a.jsx)(o.SelectItem,{value:"astro",children:"Astro"}),(0,a.jsx)(o.SelectItem,{value:"vite",children:"Vite"})]})]})})}e.s(["default",0,function(){let e=`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ComboboxDemo() {
  return (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Select option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1">Option 1</SelectItem>
      </SelectContent>
    </Select>
  )
}`,s=`// Types & Utility Definition for Combobox
import { type VariantProps } from "class-variance-authority";

export interface comboboxConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type comboboxState = "idle" | "loading" | "success" | "error";

export function handlecomboboxState(state: comboboxState): boolean {
  return state === "success";
}`,n=`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ComboboxDemo() {
  return (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Select option" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1">Option 1</SelectItem>
      </SelectContent>
    </Select>
  )
}`,r=`// Vanilla JavaScript Helper for Combobox
export const defaultcomboboxConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Combobox action triggered", event);
  },
};

export function checkcomboboxReady(config = defaultcomboboxConfig) {
  return !config.disabled;
}`,o=`// Source code for combobox
import * as React from "react";
import { cn } from "@/lib/utils";

export function combobox() {
  return <div className={cn("p-4")}>Component</div>;
}`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Combobox"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"Autocomplete input and command palette with a list of suggestions."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(t.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(t.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(t.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(c,{})})}),(0,a.jsx)(t.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(c,{})})}),(0,a.jsx)(t.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(c,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(t.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(t.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(t.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(t.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(t.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(t.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(t.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(l,{code:"pnpm dlx @alvinahmad/ui add combobox",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add combobox",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add combobox",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(l,{code:"bunx @alvinahmad/ui add combobox",language:"bash"})})]})}),(0,a.jsxs)(t.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(l,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/combobox.tsx"}),":"]}),(0,a.jsx)(l,{code:o,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(t.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(t.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(t.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(t.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(t.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(l,{code:e,language:"tsx"})}),(0,a.jsx)(t.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(l,{code:s,language:"ts"})}),(0,a.jsx)(t.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(l,{code:n,language:"jsx"})}),(0,a.jsx)(t.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(l,{code:r,language:"js"})})]})]})]})}])}]);