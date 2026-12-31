(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,911825,e=>{"use strict";var a=e.i(552245);e.s(["useRender",0,function(e){return(0,a.useRenderElement)(e.defaultTagName??"div",e,e)}])},689664,643957,e=>{"use strict";let a=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,a],643957),e.s(["Check",0,a],689664)},508734,526347,e=>{"use strict";let a=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,a],526347),e.s(["Copy",0,a],508734)},853224,e=>{"use strict";var a=e.i(843476),r=e.i(874824),t=e.i(271645),s=e.i(689664),n=e.i(508734),i=e.i(487486);function d({code:e,language:r="tsx"}){let[i,o]=(0,t.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,a.jsx)(s.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function o(){return(0,a.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,a.jsx)(i.Badge,{variant:"default",children:"Primary"}),(0,a.jsx)(i.Badge,{variant:"secondary",children:"Secondary"}),(0,a.jsx)(i.Badge,{variant:"destructive",children:"Destructive"}),(0,a.jsx)(i.Badge,{variant:"outline",children:"Outline"})]})}e.s(["default",0,function(){let e=`import { Badge } from "@/components/ui/badge"

export function BadgeDemo() {
  return (
    <div className="flex gap-2">
      <Badge variant="default">Badge</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  )
}`,t=`// Types & Utility Definition for Badge
import { type VariantProps } from "class-variance-authority";

export interface badgeConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type badgeState = "idle" | "loading" | "success" | "error";

export function handlebadgeState(state: badgeState): boolean {
  return state === "success";
}`,s=`import { Badge } from "@/components/ui/badge"

export function BadgeDemo() {
  return (
    <div className="flex gap-2">
      <Badge variant="default">Badge</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  )
}`,n=`// Vanilla JavaScript Helper for Badge
export const defaultbadgeConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Badge action triggered", event);
  },
};

export function checkbadgeReady(config = defaultbadgeConfig) {
  return !config.disabled;
}`,i=`import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Badge"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays a badge or a component that looks like a badge."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(r.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(r.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(r.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(r.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(r.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(o,{})})}),(0,a.jsx)(r.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(o,{})})}),(0,a.jsx)(r.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(o,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(r.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(r.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(r.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(r.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(r.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(r.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(r.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(r.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(r.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(r.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(r.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(d,{code:"pnpm dlx @alvinahmad/ui add badge",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(d,{code:"npx @alvinahmad/ui add badge",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(d,{code:"npx @alvinahmad/ui add badge",language:"bash"})}),(0,a.jsx)(r.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(d,{code:"bunx @alvinahmad/ui add badge",language:"bash"})})]})}),(0,a.jsxs)(r.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(d,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/badge.tsx"}),":"]}),(0,a.jsx)(d,{code:i,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(r.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(r.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(r.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(r.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(r.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(r.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(r.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(d,{code:e,language:"tsx"})}),(0,a.jsx)(r.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(d,{code:t,language:"ts"})}),(0,a.jsx)(r.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(d,{code:s,language:"jsx"})}),(0,a.jsx)(r.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(d,{code:n,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var a=e.i(843476),r=e.i(271645),t=e.i(975157);let s=r.createContext(void 0);function n(){let e=r.useContext(s);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:i,...d}){let[o,l]=r.useState(e||"");return(0,a.jsx)(s.Provider,{value:{activeTab:o,setActiveTab:l},children:(0,a.jsx)("div",{className:(0,t.cn)("w-full",i),...d,children:n})})},"TabsContent",0,function({value:e,children:r,className:s,...i}){let{activeTab:d}=n(),o=d===e;return o?(0,a.jsx)("div",{role:"tabpanel","data-state":o?"active":"inactive",className:(0,t.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",s),...i,children:r}):null},"TabsList",0,function({children:e,className:r,...s}){return(0,a.jsx)("div",{className:(0,t.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",r),...s,children:e})},"TabsTrigger",0,function({value:e,children:r,className:s,...i}){let{activeTab:d,setActiveTab:o}=n(),l=d===e;return(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":l,"data-state":l?"active":"inactive",onClick:()=>o(e),className:(0,t.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",l?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",s),...i,children:r})}])},487486,e=>{"use strict";var a=e.i(176782),r=e.i(911825),t=e.i(225913),s=e.i(975157);let n=(0,t.cva)("group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",{variants:{variant:{default:"bg-primary text-primary-foreground [a]:hover:bg-primary/80",secondary:"bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",destructive:"bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",outline:"border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",ghost:"hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",link:"text-primary underline-offset-4 hover:underline"}},defaultVariants:{variant:"default"}});e.s(["Badge",0,function({className:e,variant:t="default",render:i,...d}){return(0,r.useRender)({defaultTagName:"span",props:(0,a.mergeProps)({className:(0,s.cn)(n({variant:t}),e)},d),render:i,state:{slot:"badge",variant:t}})}])}]);