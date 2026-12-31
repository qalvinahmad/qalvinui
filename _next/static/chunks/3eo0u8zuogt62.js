(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let a=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,a],643957),e.s(["Check",0,a],689664)},508734,526347,e=>{"use strict";let a=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,a],526347),e.s(["Copy",0,a],508734)},174111,e=>{"use strict";var a=e.i(843476),t=e.i(874824),s=e.i(271645),r=e.i(689664),n=e.i(508734),o=e.i(975157);function i({ratio:e,className:t,...s}){return(0,a.jsx)("div",{"data-slot":"aspect-ratio",style:{"--ratio":e},className:(0,o.cn)("relative aspect-(--ratio)",t),...s})}function l({code:e,language:t="tsx"}){let[o,i]=(0,s.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,a.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function c(){return(0,a.jsx)("div",{className:"w-[350px] overflow-hidden rounded-xl border",children:(0,a.jsx)(i,{ratio:16/9,className:"bg-muted flex items-center justify-center",children:(0,a.jsx)("img",{src:"https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&auto=format&fit=crop&q=80",alt:"Photo by Drew Beamer",className:"h-full w-full object-cover"})})})}e.s(["default",0,function(){let e=`import { AspectRatio } from "@/components/ui/aspect-ratio"

export function AspectRatioDemo() {
  return (
    <div className="w-[450px]">
      <AspectRatio ratio={16 / 9}>
        <img src="..." alt="Image" className="rounded-md object-cover" />
      </AspectRatio>
    </div>
  )
}`,s=`// Types & Utility Definition for Aspect Ratio
import { type VariantProps } from "class-variance-authority";

export interface aspectratioConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type aspectratioState = "idle" | "loading" | "success" | "error";

export function handleaspectratioState(state: aspectratioState): boolean {
  return state === "success";
}`,r=`import { AspectRatio } from "@/components/ui/aspect-ratio"

export function AspectRatioDemo() {
  return (
    <div className="w-[450px]">
      <AspectRatio ratio={16 / 9}>
        <img src="..." alt="Image" className="rounded-md object-cover" />
      </AspectRatio>
    </div>
  )
}`,n=`// Vanilla JavaScript Helper for Aspect Ratio
export const defaultaspectratioConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Aspect Ratio action triggered", event);
  },
};

export function checkaspectratioReady(config = defaultaspectratioConfig) {
  return !config.disabled;
}`,o=`import { cn } from "@/lib/utils"

function AspectRatio({
  ratio,
  className,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={
        {
          "--ratio": ratio,
        } as React.CSSProperties
      }
      className={cn("relative aspect-(--ratio)", className)}
      {...props}
    />
  )
}

export { AspectRatio }
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Aspect Ratio"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays content within a desired ratio."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(t.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(t.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(t.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(c,{})})}),(0,a.jsx)(t.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(c,{})})}),(0,a.jsx)(t.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(c,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(t.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(t.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(t.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(t.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(t.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(t.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(t.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(l,{code:"pnpm dlx @alvinahmad/ui add aspect-ratio",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add aspect-ratio",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(l,{code:"npx @alvinahmad/ui add aspect-ratio",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(l,{code:"bunx @alvinahmad/ui add aspect-ratio",language:"bash"})})]})}),(0,a.jsxs)(t.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(l,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/aspect-ratio.tsx"}),":"]}),(0,a.jsx)(l,{code:o,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(t.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(t.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(t.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(t.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(t.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(l,{code:e,language:"tsx"})}),(0,a.jsx)(t.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(l,{code:s,language:"ts"})}),(0,a.jsx)(t.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(l,{code:r,language:"jsx"})}),(0,a.jsx)(t.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(l,{code:n,language:"js"})})]})]})]})}],174111)},874824,e=>{"use strict";var a=e.i(843476),t=e.i(271645),s=e.i(975157);let r=t.createContext(void 0);function n(){let e=t.useContext(r);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:o,...i}){let[l,c]=t.useState(e||"");return(0,a.jsx)(r.Provider,{value:{activeTab:l,setActiveTab:c},children:(0,a.jsx)("div",{className:(0,s.cn)("w-full",o),...i,children:n})})},"TabsContent",0,function({value:e,children:t,className:r,...o}){let{activeTab:i}=n(),l=i===e;return l?(0,a.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,s.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",r),...o,children:t}):null},"TabsList",0,function({children:e,className:t,...r}){return(0,a.jsx)("div",{className:(0,s.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",t),...r,children:e})},"TabsTrigger",0,function({value:e,children:t,className:r,...o}){let{activeTab:i,setActiveTab:l}=n(),c=i===e;return(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":c,"data-state":c?"active":"inactive",onClick:()=>l(e),className:(0,s.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",c?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",r),...o,children:t})}])}]);