(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,786171,e=>{"use strict";var a=e.i(843476),r=e.i(874824),s=e.i(271645),o=e.i(689664),t=e.i(508734),i=e.i(629288),n=e.i(110204);function d({code:e,language:r="tsx"}){let[i,n]=(0,s.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),n(!0),setTimeout(()=>n(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,a.jsx)(o.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(t.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function l(){return(0,a.jsxs)(i.RadioGroup,{defaultValue:"comfortable",children:[(0,a.jsxs)("div",{className:"flex items-center space-x-2",children:[(0,a.jsx)(i.RadioGroupItem,{value:"default",id:"r1"}),(0,a.jsx)(n.Label,{htmlFor:"r1",children:"Default"})]}),(0,a.jsxs)("div",{className:"flex items-center space-x-2",children:[(0,a.jsx)(i.RadioGroupItem,{value:"comfortable",id:"r2"}),(0,a.jsx)(n.Label,{htmlFor:"r2",children:"Comfortable"})]}),(0,a.jsxs)("div",{className:"flex items-center space-x-2",children:[(0,a.jsx)(i.RadioGroupItem,{value:"compact",id:"r3"}),(0,a.jsx)(n.Label,{htmlFor:"r3",children:"Compact"})]})]})}e.s(["default",0,function(){let e=`import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="1">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="1" id="r1" />
        <Label htmlFor="r1">Option 1</Label>
      </div>
    </RadioGroup>
  )
}`,s=`// Types & Utility Definition for Radio Group
import { type VariantProps } from "class-variance-authority";

export interface radiogroupConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type radiogroupState = "idle" | "loading" | "success" | "error";

export function handleradiogroupState(state: radiogroupState): boolean {
  return state === "success";
}`,o=`import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="1">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="1" id="r1" />
        <Label htmlFor="r1">Option 1</Label>
      </div>
    </RadioGroup>
  )
}`,t=`// Vanilla JavaScript Helper for Radio Group
export const defaultradiogroupConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Radio Group action triggered", event);
  },
};

export function checkradiogroupReady(config = defaultradiogroupConfig) {
  return !config.disabled;
}`,i=`"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { cn } from "@/lib/utils"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-2", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-primary dark:data-checked:bg-primary",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Radio Group"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"A set of checkable buttons—known as radio buttons—where no more than one can be checked at a time."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(r.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(r.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(r.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(r.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(r.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(l,{})})}),(0,a.jsx)(r.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(l,{})})}),(0,a.jsx)(r.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(l,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(r.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(r.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(r.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(r.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(r.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(r.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(r.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(r.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(r.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(r.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(d,{code:"pnpm dlx @alvinahmad/ui add radio-group",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(d,{code:"npx @alvinahmad/ui add radio-group",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(d,{code:"npx @alvinahmad/ui add radio-group",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(d,{code:"bunx @alvinahmad/ui add radio-group",language:"bash"})})]})}),(0,a.jsxs)(r.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(d,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/radio-group.tsx"}),":"]}),(0,a.jsx)(d,{code:i,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(r.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(r.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(r.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(r.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(r.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(r.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(d,{code:e,language:"tsx"})}),(0,a.jsx)(r.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(d,{code:s,language:"ts"})}),(0,a.jsx)(r.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(d,{code:o,language:"jsx"})}),(0,a.jsx)(r.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(d,{code:t,language:"js"})})]})]})]})}])}]);