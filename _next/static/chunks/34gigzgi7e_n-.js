(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let a=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,a],643957),e.s(["Check",0,a],689664)},686190,e=>{"use strict";let a=(0,e.i(456420).default)("chevron-left",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);e.s(["default",0,a])},540079,e=>{"use strict";var a=e.i(686190);e.s(["ChevronLeftIcon",()=>a.default])},986253,e=>{"use strict";let a=(0,e.i(456420).default)("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);e.s(["default",0,a])},746336,e=>{"use strict";var a=e.i(986253);e.s(["ChevronRightIcon",()=>a.default])},508734,526347,e=>{"use strict";let a=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,a],526347),e.s(["Copy",0,a],508734)},560972,e=>{"use strict";let a=(0,e.i(456420).default)("ellipsis",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]]);e.s(["default",0,a])},619928,e=>{"use strict";var a=e.i(560972);e.s(["MoreHorizontalIcon",()=>a.default])},740210,e=>{"use strict";var a=e.i(843476),n=e.i(874824),t=e.i(271645),i=e.i(689664),s=e.i(508734),o=e.i(975157),r=e.i(519455),l=e.i(540079),c=e.i(746336),d=e.i(619928);function u({className:e,...n}){return(0,a.jsx)("nav",{role:"navigation","aria-label":"pagination","data-slot":"pagination",className:(0,o.cn)("mx-auto flex w-full justify-center",e),...n})}function g({className:e,...n}){return(0,a.jsx)("ul",{"data-slot":"pagination-content",className:(0,o.cn)("flex items-center gap-0.5",e),...n})}function p({...e}){return(0,a.jsx)("li",{"data-slot":"pagination-item",...e})}function m({className:e,isActive:n,size:t="icon",...i}){return(0,a.jsx)(r.Button,{variant:n?"outline":"ghost",size:t,className:(0,o.cn)(e),nativeButton:!1,render:(0,a.jsx)("a",{"aria-current":n?"page":void 0,"data-slot":"pagination-link","data-active":n,...i})})}function x({className:e,text:n="Previous",...t}){return(0,a.jsxs)(m,{"aria-label":"Go to previous page",size:"default",className:(0,o.cn)("pl-1.5!",e),...t,children:[(0,a.jsx)(l.ChevronLeftIcon,{"data-icon":"inline-start"}),(0,a.jsx)("span",{className:"hidden sm:block",children:n})]})}function f({className:e,text:n="Next",...t}){return(0,a.jsxs)(m,{"aria-label":"Go to next page",size:"default",className:(0,o.cn)("pr-1.5!",e),...t,children:[(0,a.jsx)("span",{className:"hidden sm:block",children:n}),(0,a.jsx)(c.ChevronRightIcon,{"data-icon":"inline-end"})]})}function b({className:e,...n}){return(0,a.jsxs)("span",{"aria-hidden":!0,"data-slot":"pagination-ellipsis",className:(0,o.cn)("flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",e),...n,children:[(0,a.jsx)(d.MoreHorizontalIcon,{}),(0,a.jsx)("span",{className:"sr-only",children:"More pages"})]})}function h({code:e,language:n="tsx"}){let[o,r]=(0,t.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),r(!0),setTimeout(()=>r(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,a.jsx)(i.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function v(){return(0,a.jsx)(u,{children:(0,a.jsxs)(g,{children:[(0,a.jsx)(p,{children:(0,a.jsx)(x,{href:"#"})}),(0,a.jsx)(p,{children:(0,a.jsx)(m,{href:"#",isActive:!0,children:"1"})}),(0,a.jsx)(p,{children:(0,a.jsx)(m,{href:"#",children:"2"})}),(0,a.jsx)(p,{children:(0,a.jsx)(b,{})}),(0,a.jsx)(p,{children:(0,a.jsx)(f,{href:"#"})})]})})}e.s(["default",0,function(){let e=`import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,t=`// Types & Utility Definition for Pagination
import { type VariantProps } from "class-variance-authority";

export interface paginationConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type paginationState = "idle" | "loading" | "success" | "error";

export function handlepaginationState(state: paginationState): boolean {
  return state === "success";
}`,i=`import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function PaginationDemo() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,s=`// Vanilla JavaScript Helper for Pagination
export const defaultpaginationConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Pagination action triggered", event);
  },
};

export function checkpaginationReady(config = defaultpaginationConfig) {
  return !config.disabled;
}`,o=`import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react"

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  )
}

function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      variant={isActive ? "outline" : "ghost"}
      size={size}
      className={cn(className)}
      nativeButton={false}
      render={
        <a
          aria-current={isActive ? "page" : undefined}
          data-slot="pagination-link"
          data-active={isActive}
          {...props}
        />
      }
    />
  )
}

function PaginationPrevious({
  className,
  text = "Previous",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("pl-1.5!", className)}
      {...props}
    >
      <ChevronLeftIcon data-icon="inline-start" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  text = "Next",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("pr-1.5!", className)}
      {...props}
    >
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon data-icon="inline-end" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon
      />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Pagination"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"Pagination with page navigation, next and previous links and more."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(n.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(n.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(n.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(n.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(n.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(v,{})})}),(0,a.jsx)(n.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(v,{})})}),(0,a.jsx)(n.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(v,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(n.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(n.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(n.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(n.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(n.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(n.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(n.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(n.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(n.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(n.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(h,{code:"pnpm dlx @alvinahmad/ui add pagination",language:"bash"})}),(0,a.jsx)(n.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(h,{code:"npx @alvinahmad/ui add pagination",language:"bash"})}),(0,a.jsx)(n.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(h,{code:"npx @alvinahmad/ui add pagination",language:"bash"})}),(0,a.jsx)(n.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(h,{code:"bunx @alvinahmad/ui add pagination",language:"bash"})})]})}),(0,a.jsxs)(n.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(h,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/pagination.tsx"}),":"]}),(0,a.jsx)(h,{code:o,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(n.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(n.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(n.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(n.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(n.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(n.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(h,{code:e,language:"tsx"})}),(0,a.jsx)(n.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(h,{code:t,language:"ts"})}),(0,a.jsx)(n.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(h,{code:i,language:"jsx"})}),(0,a.jsx)(n.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(h,{code:s,language:"js"})})]})]})]})}],740210)},874824,e=>{"use strict";var a=e.i(843476),n=e.i(271645),t=e.i(975157);let i=n.createContext(void 0);function s(){let e=n.useContext(i);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:s,className:o,...r}){let[l,c]=n.useState(e||"");return(0,a.jsx)(i.Provider,{value:{activeTab:l,setActiveTab:c},children:(0,a.jsx)("div",{className:(0,t.cn)("w-full",o),...r,children:s})})},"TabsContent",0,function({value:e,children:n,className:i,...o}){let{activeTab:r}=s(),l=r===e;return l?(0,a.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,t.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",i),...o,children:n}):null},"TabsList",0,function({children:e,className:n,...i}){return(0,a.jsx)("div",{className:(0,t.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",n),...i,children:e})},"TabsTrigger",0,function({value:e,children:n,className:i,...o}){let{activeTab:r,setActiveTab:l}=s(),c=r===e;return(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":c,"data-state":c?"active":"inactive",onClick:()=>l(e),className:(0,t.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",c?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",i),...o,children:n})}])}]);