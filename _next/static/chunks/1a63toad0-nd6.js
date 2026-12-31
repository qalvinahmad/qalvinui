(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,934665,e=>{"use strict";var a=e.i(843476),s=e.i(874824),r=e.i(271645),t=e.i(689664),l=e.i(508734),n=e.i(367692);function i({code:e,language:s="tsx"}){let[n,d]=(0,r.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),d(!0),setTimeout(()=>d(!1),2e3)},"aria-label":n?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:n?(0,a.jsx)(t.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(l.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function d(){return(0,a.jsx)("div",{className:"w-full max-w-sm space-y-4",children:(0,a.jsx)(n.Slider,{defaultValue:[50],max:100,step:1})})}e.s(["default",0,function(){let e=`import { Slider } from "@/components/ui/slider"

export function SliderDemo() {
  return <Slider defaultValue={[33]} max={100} step={1} />
}`,r=`// Types & Utility Definition for Slider
import { type VariantProps } from "class-variance-authority";

export interface sliderConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type sliderState = "idle" | "loading" | "success" | "error";

export function handlesliderState(state: sliderState): boolean {
  return state === "success";
}`,t=`import { Slider } from "@/components/ui/slider"

export function SliderDemo() {
  return <Slider defaultValue={[33]} max={100} step={1} />
}`,l=`// Vanilla JavaScript Helper for Slider
export const defaultsliderConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Slider action triggered", event);
  },
};

export function checksliderReady(config = defaultsliderConfig) {
  return !config.disabled;
}`,n=`import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props) {
  const _values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min, max]

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-muted select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from({ length: _values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            className="relative block size-3 shrink-0 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 disabled:pointer-events-none disabled:opacity-50"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Slider"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"An input where the user selects a value from within a given range."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(s.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(s.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(s.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(s.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(s.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})}),(0,a.jsx)(s.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})}),(0,a.jsx)(s.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(s.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(s.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(s.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(s.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(s.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(s.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(s.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(s.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(s.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(s.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(i,{code:"pnpm dlx @alvinahmad/ui add slider",language:"bash"})}),(0,a.jsx)(s.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(i,{code:"npx @alvinahmad/ui add slider",language:"bash"})}),(0,a.jsx)(s.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(i,{code:"npx @alvinahmad/ui add slider",language:"bash"})}),(0,a.jsx)(s.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(i,{code:"bunx @alvinahmad/ui add slider",language:"bash"})})]})}),(0,a.jsxs)(s.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(i,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/slider.tsx"}),":"]}),(0,a.jsx)(i,{code:n,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(s.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(s.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(s.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(s.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(s.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(s.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(i,{code:e,language:"tsx"})}),(0,a.jsx)(s.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(i,{code:r,language:"ts"})}),(0,a.jsx)(s.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(i,{code:t,language:"jsx"})}),(0,a.jsx)(s.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(i,{code:l,language:"js"})})]})]})]})}])}]);