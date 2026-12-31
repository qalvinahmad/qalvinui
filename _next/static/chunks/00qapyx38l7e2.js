(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let a=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,a],643957),e.s(["Check",0,a],689664)},508734,526347,e=>{"use strict";let a=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,a],526347),e.s(["Copy",0,a],508734)},786640,e=>{"use strict";var a=e.i(843476),t=e.i(874824),s=e.i(271645),l=e.i(689664),r=e.i(508734),n=e.i(784774);function o({code:e,language:t="tsx"}){let[n,d]=(0,s.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),d(!0),setTimeout(()=>d(!1),2e3)},"aria-label":n?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:n?(0,a.jsx)(l.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function d(){return(0,a.jsxs)(n.Table,{className:"max-w-md",children:[(0,a.jsx)(n.TableHeader,{children:(0,a.jsxs)(n.TableRow,{children:[(0,a.jsx)(n.TableHead,{className:"w-[100px]",children:"Invoice"}),(0,a.jsx)(n.TableHead,{children:"Status"}),(0,a.jsx)(n.TableHead,{className:"text-right",children:"Amount"})]})}),(0,a.jsx)(n.TableBody,{children:[{invoice:"INV001",status:"Paid",total:"$250.00",method:"Credit Card"},{invoice:"INV002",status:"Pending",total:"$150.00",method:"PayPal"},{invoice:"INV003",status:"Unpaid",total:"$350.00",method:"Bank Transfer"}].map(e=>(0,a.jsxs)(n.TableRow,{children:[(0,a.jsx)(n.TableCell,{className:"font-medium",children:e.invoice}),(0,a.jsx)(n.TableCell,{children:e.status}),(0,a.jsx)(n.TableCell,{className:"text-right",children:e.total})]},e.invoice))})]})}e.s(["default",0,function(){let e=`import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV001</TableCell>
          <TableCell>Paid</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,s=`// Types & Utility Definition for Table
import { type VariantProps } from "class-variance-authority";

export interface tableConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type tableState = "idle" | "loading" | "success" | "error";

export function handletableState(state: tableState): boolean {
  return state === "success";
}`,l=`import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV001</TableCell>
          <TableCell>Paid</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,r=`// Vanilla JavaScript Helper for Table
export const defaulttableConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Table action triggered", event);
  },
};

export function checktableReady(config = defaulttableConfig) {
  return !config.disabled;
}`,n=`"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Table"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"A responsive table component."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(t.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(t.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(t.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})}),(0,a.jsx)(t.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})}),(0,a.jsx)(t.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(d,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(t.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(t.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(t.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(t.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(t.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(t.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(t.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(o,{code:"pnpm dlx @alvinahmad/ui add table",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(o,{code:"npx @alvinahmad/ui add table",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(o,{code:"npx @alvinahmad/ui add table",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(o,{code:"bunx @alvinahmad/ui add table",language:"bash"})})]})}),(0,a.jsxs)(t.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(o,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/table.tsx"}),":"]}),(0,a.jsx)(o,{code:n,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(t.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(t.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(t.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(t.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(t.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(o,{code:e,language:"tsx"})}),(0,a.jsx)(t.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(o,{code:s,language:"ts"})}),(0,a.jsx)(t.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(o,{code:l,language:"jsx"})}),(0,a.jsx)(t.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(o,{code:r,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var a=e.i(843476),t=e.i(271645),s=e.i(975157);let l=t.createContext(void 0);function r(){let e=t.useContext(l);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:n,...o}){let[d,i]=t.useState(e||"");return(0,a.jsx)(l.Provider,{value:{activeTab:d,setActiveTab:i},children:(0,a.jsx)("div",{className:(0,s.cn)("w-full",n),...o,children:r})})},"TabsContent",0,function({value:e,children:t,className:l,...n}){let{activeTab:o}=r(),d=o===e;return d?(0,a.jsx)("div",{role:"tabpanel","data-state":d?"active":"inactive",className:(0,s.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",l),...n,children:t}):null},"TabsList",0,function({children:e,className:t,...l}){return(0,a.jsx)("div",{className:(0,s.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",t),...l,children:e})},"TabsTrigger",0,function({value:e,children:t,className:l,...n}){let{activeTab:o,setActiveTab:d}=r(),i=o===e;return(0,a.jsx)("button",{type:"button",role:"tab","aria-selected":i,"data-state":i?"active":"inactive",onClick:()=>d(e),className:(0,s.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",i?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",l),...n,children:t})}])},784774,e=>{"use strict";var a=e.i(843476),t=e.i(975157);e.s(["Table",0,function({className:e,...s}){return(0,a.jsx)("div",{"data-slot":"table-container",className:"relative w-full overflow-x-auto",children:(0,a.jsx)("table",{"data-slot":"table",className:(0,t.cn)("w-full caption-bottom text-sm",e),...s})})},"TableBody",0,function({className:e,...s}){return(0,a.jsx)("tbody",{"data-slot":"table-body",className:(0,t.cn)("[&_tr:last-child]:border-0",e),...s})},"TableCell",0,function({className:e,...s}){return(0,a.jsx)("td",{"data-slot":"table-cell",className:(0,t.cn)("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",e),...s})},"TableHead",0,function({className:e,...s}){return(0,a.jsx)("th",{"data-slot":"table-head",className:(0,t.cn)("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",e),...s})},"TableHeader",0,function({className:e,...s}){return(0,a.jsx)("thead",{"data-slot":"table-header",className:(0,t.cn)("[&_tr]:border-b",e),...s})},"TableRow",0,function({className:e,...s}){return(0,a.jsx)("tr",{"data-slot":"table-row",className:(0,t.cn)("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",e),...s})}])}]);