(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,911825,e=>{"use strict";var r=e.i(552245);e.s(["useRender",0,function(e){return(0,r.useRenderElement)(e.defaultTagName??"div",e,e)}])},689664,643957,e=>{"use strict";let r=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,r],643957),e.s(["Check",0,r],689664)},986253,e=>{"use strict";let r=(0,e.i(456420).default)("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);e.s(["default",0,r])},746336,e=>{"use strict";var r=e.i(986253);e.s(["ChevronRightIcon",()=>r.default])},508734,526347,e=>{"use strict";let r=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,r],526347),e.s(["Copy",0,r],508734)},560972,e=>{"use strict";let r=(0,e.i(456420).default)("ellipsis",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]]);e.s(["default",0,r])},619928,e=>{"use strict";var r=e.i(560972);e.s(["MoreHorizontalIcon",()=>r.default])},821539,e=>{"use strict";var r=e.i(843476),a=e.i(874824),s=e.i(271645),t=e.i(689664),n=e.i(508734),o=e.i(176782),c=e.i(911825),i=e.i(975157),d=e.i(746336);function l({className:e,...a}){return(0,r.jsx)("nav",{"aria-label":"breadcrumb","data-slot":"breadcrumb",className:(0,i.cn)(e),...a})}function u({className:e,...a}){return(0,r.jsx)("ol",{"data-slot":"breadcrumb-list",className:(0,i.cn)("flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground",e),...a})}function m({className:e,...a}){return(0,r.jsx)("li",{"data-slot":"breadcrumb-item",className:(0,i.cn)("inline-flex items-center gap-1",e),...a})}function b({className:e,render:r,...a}){return(0,c.useRender)({defaultTagName:"a",props:(0,o.mergeProps)({className:(0,i.cn)("transition-colors hover:text-foreground",e)},a),render:r,state:{slot:"breadcrumb-link"}})}function p({className:e,...a}){return(0,r.jsx)("span",{"data-slot":"breadcrumb-page",role:"link","aria-disabled":"true","aria-current":"page",className:(0,i.cn)("font-normal text-foreground",e),...a})}function x({children:e,className:a,...s}){return(0,r.jsx)("li",{"data-slot":"breadcrumb-separator",role:"presentation","aria-hidden":"true",className:(0,i.cn)("[&>svg]:size-3.5",a),...s,children:e??(0,r.jsx)(d.ChevronRightIcon,{})})}function g({code:e,language:a="tsx"}){let[o,c]=(0,s.useState)(!1);return(0,r.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,r.jsx)("div",{className:"absolute right-4 top-4",children:(0,r.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),c(!0),setTimeout(()=>c(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,r.jsx)(t.Check,{className:"h-4 w-4 text-emerald-500"}):(0,r.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,r.jsx)("pre",{className:"overflow-x-auto",children:(0,r.jsx)("code",{className:"text-foreground/80",children:e})})]})}function f(){return(0,r.jsx)(l,{children:(0,r.jsxs)(u,{children:[(0,r.jsx)(m,{children:(0,r.jsx)(b,{href:"/qalvinui/",children:"Home"})}),(0,r.jsx)(x,{}),(0,r.jsx)(m,{children:(0,r.jsx)(b,{href:"/qalvinui/docs/components/",children:"Components"})}),(0,r.jsx)(x,{}),(0,r.jsx)(m,{children:(0,r.jsx)(p,{children:"Breadcrumb"})})]})})}e.i(619928),e.s(["default",0,function(){let e=`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,s=`// Types & Utility Definition for Breadcrumb
import { type VariantProps } from "class-variance-authority";

export interface breadcrumbConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type breadcrumbState = "idle" | "loading" | "success" | "error";

export function handlebreadcrumbState(state: breadcrumbState): boolean {
  return state === "success";
}`,t=`import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,n=`// Vanilla JavaScript Helper for Breadcrumb
export const defaultbreadcrumbConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Breadcrumb action triggered", event);
  },
};

export function checkbreadcrumbReady(config = defaultbreadcrumbConfig) {
  return !config.disabled;
}`,o=`import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "@/lib/utils"
import { ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn(className)}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({
  className,
  render,
  ...props
}: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn("transition-colors hover:text-foreground", className),
      },
      props
    ),
    render,
    state: {
      slot: "breadcrumb-link",
    },
  })
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? (
        <ChevronRightIcon />
      )}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex size-5 items-center justify-center [&>svg]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon
      />
      <span className="sr-only">More</span>
    </span>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
`;return(0,r.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,r.jsxs)("div",{className:"space-y-2",children:[(0,r.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Breadcrumb"}),(0,r.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays the path to the current resource using a hierarchy of links."})]}),(0,r.jsx)("div",{className:"space-y-4",children:(0,r.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,r.jsx)("div",{className:"border-b",children:(0,r.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,r.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,r.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,r.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,r.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,r.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,r.jsx)(f,{})})}),(0,r.jsx)(a.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,r.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,r.jsx)(f,{})})}),(0,r.jsx)(a.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,r.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,r.jsx)(f,{})})})]})}),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,r.jsxs)(a.Tabs,{defaultValue:"command",className:"w-full",children:[(0,r.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,r.jsx)(a.TabsTrigger,{value:"command",children:"Command"}),(0,r.jsx)(a.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,r.jsx)(a.TabsContent,{value:"command",className:"mt-4",children:(0,r.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,r.jsx)("div",{className:"border-b",children:(0,r.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,r.jsx)(a.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,r.jsx)(a.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,r.jsx)(a.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,r.jsx)(a.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,r.jsx)(a.TabsContent,{value:"pnpm",className:"mt-4",children:(0,r.jsx)(g,{code:"pnpm dlx @alvinahmad/ui add breadcrumb",language:"bash"})}),(0,r.jsx)(a.TabsContent,{value:"npm",className:"mt-4",children:(0,r.jsx)(g,{code:"npx @alvinahmad/ui add breadcrumb",language:"bash"})}),(0,r.jsx)(a.TabsContent,{value:"yarn",className:"mt-4",children:(0,r.jsx)(g,{code:"npx @alvinahmad/ui add breadcrumb",language:"bash"})}),(0,r.jsx)(a.TabsContent,{value:"bun",className:"mt-4",children:(0,r.jsx)(g,{code:"bunx @alvinahmad/ui add breadcrumb",language:"bash"})})]})}),(0,r.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,r.jsxs)("div",{className:"space-y-2",children:[(0,r.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,r.jsx)(g,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,r.jsxs)("div",{className:"space-y-2",children:[(0,r.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,r.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/breadcrumb.tsx"}),":"]}),(0,r.jsx)(g,{code:o,language:"tsx"})]})]})]})]}),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,r.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,r.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,r.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,r.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,r.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,r.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,r.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,r.jsx)(g,{code:e,language:"tsx"})}),(0,r.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,r.jsx)(g,{code:s,language:"ts"})}),(0,r.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,r.jsx)(g,{code:t,language:"jsx"})}),(0,r.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,r.jsx)(g,{code:n,language:"js"})})]})]})]})}],821539)},874824,e=>{"use strict";var r=e.i(843476),a=e.i(271645),s=e.i(975157);let t=a.createContext(void 0);function n(){let e=a.useContext(t);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:o,...c}){let[i,d]=a.useState(e||"");return(0,r.jsx)(t.Provider,{value:{activeTab:i,setActiveTab:d},children:(0,r.jsx)("div",{className:(0,s.cn)("w-full",o),...c,children:n})})},"TabsContent",0,function({value:e,children:a,className:t,...o}){let{activeTab:c}=n(),i=c===e;return i?(0,r.jsx)("div",{role:"tabpanel","data-state":i?"active":"inactive",className:(0,s.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",t),...o,children:a}):null},"TabsList",0,function({children:e,className:a,...t}){return(0,r.jsx)("div",{className:(0,s.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...t,children:e})},"TabsTrigger",0,function({value:e,children:a,className:t,...o}){let{activeTab:c,setActiveTab:i}=n(),d=c===e;return(0,r.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>i(e),className:(0,s.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",t),...o,children:a})}])}]);