(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},444594,e=>{"use strict";let t=(0,e.i(456420).default)("inbox",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);e.s(["Inbox",0,t],444594)},77071,e=>{"use strict";let t=(0,e.i(456420).default)("plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);e.s(["Plus",0,t],77071)},559559,e=>{"use strict";var t=e.i(843476),s=e.i(874824),a=e.i(271645),r=e.i(689664),n=e.i(508734),o=e.i(975157),i=e.i(444594);function d({className:e,icon:s=(0,t.jsx)(i.Inbox,{className:"h-10 w-10 text-muted-foreground"}),title:a,description:r,action:n,children:l,...c}){return l?(0,t.jsx)("div",{className:(0,o.cn)("flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center bg-card/40 max-w-md mx-auto",e),...c,children:l}):(0,t.jsxs)("div",{className:(0,o.cn)("flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center bg-card/40 max-w-md mx-auto",e),...c,children:[(0,t.jsx)("div",{className:"flex h-16 w-16 items-center justify-center rounded-full bg-muted/60 mb-4 shadow-inner",children:s}),a&&(0,t.jsx)("h3",{className:"text-lg font-bold text-foreground mb-1",children:a}),r&&(0,t.jsx)("p",{className:"text-xs text-muted-foreground mb-5 max-w-xs",children:r}),n&&(0,t.jsx)("div",{className:"flex items-center gap-2",children:n})]})}var l=e.i(519455),c=e.i(77071);function u({code:e,language:s="tsx"}){let[o,i]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,t.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function m(){return(0,t.jsx)(d,{title:"No items found",description:"You haven't created any projects yet. Get started by creating your first project.",action:(0,t.jsxs)(l.Button,{size:"sm",children:[(0,t.jsx)(c.Plus,{className:"mr-1 h-4 w-4"})," New Project"]})})}e.s(["default",0,function(){let e=`import { Empty } from "@/components/ui/empty"
import { Button } from "@/components/ui/button"

export function EmptyDemo() {
  return (
    <Empty
      title="No items"
      description="Create your first item to begin."
      action={<Button>Create</Button>}
    />
  )
}`,a=`// Types & Utility Definition for Empty State
import { type VariantProps } from "class-variance-authority";

export interface emptyConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type emptyState = "idle" | "loading" | "success" | "error";

export function handleemptyState(state: emptyState): boolean {
  return state === "success";
}`,r=`import { Empty } from "@/components/ui/empty"
import { Button } from "@/components/ui/button"

export function EmptyDemo() {
  return (
    <Empty
      title="No items"
      description="Create your first item to begin."
      action={<Button>Create</Button>}
    />
  )
}`,n=`// Vanilla JavaScript Helper for Empty State
export const defaultemptyConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Empty State action triggered", event);
  },
};

export function checkemptyReady(config = defaultemptyConfig) {
  return !config.disabled;
}`,o=`import * as React from "react";
import { cn } from "@/lib/utils";
import { Inbox } from "lucide-react";

export interface EmptyProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function Empty({
  className,
  icon = <Inbox className="h-10 w-10 text-muted-foreground" />,
  title,
  description,
  action,
  ...props
}: EmptyProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-8 text-center bg-card/40 max-w-md mx-auto",
        className
      )}
      {...props}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted/60 mb-4 shadow-inner">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
      {description && (
        <p className="text-xs text-muted-foreground mb-5 max-w-xs">{description}</p>
      )}
      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Empty State"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Use empty states to guide users when no content or data is available."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(s.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(s.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(s.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(s.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(s.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(m,{})})}),(0,t.jsx)(s.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(m,{})})}),(0,t.jsx)(s.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(m,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(s.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(s.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(s.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(s.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(s.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(s.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(s.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(s.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(s.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(s.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(u,{code:"pnpm dlx @alvinahmad/ui add empty",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(u,{code:"npx @alvinahmad/ui add empty",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(u,{code:"npx @alvinahmad/ui add empty",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(u,{code:"bunx @alvinahmad/ui add empty",language:"bash"})})]})}),(0,t.jsxs)(s.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(u,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/empty.tsx"}),":"]}),(0,t.jsx)(u,{code:o,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(s.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(s.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(s.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(s.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(s.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(s.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(u,{code:e,language:"tsx"})}),(0,t.jsx)(s.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(u,{code:a,language:"ts"})}),(0,t.jsx)(s.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(u,{code:r,language:"jsx"})}),(0,t.jsx)(s.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(u,{code:n,language:"js"})})]})]})]})}],559559)},874824,e=>{"use strict";var t=e.i(843476),s=e.i(271645),a=e.i(975157);let r=s.createContext(void 0);function n(){let e=s.useContext(r);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:o,...i}){let[d,l]=s.useState(e||"");return(0,t.jsx)(r.Provider,{value:{activeTab:d,setActiveTab:l},children:(0,t.jsx)("div",{className:(0,a.cn)("w-full",o),...i,children:n})})},"TabsContent",0,function({value:e,children:s,className:r,...o}){let{activeTab:i}=n(),d=i===e;return d?(0,t.jsx)("div",{role:"tabpanel","data-state":d?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",r),...o,children:s}):null},"TabsList",0,function({children:e,className:s,...r}){return(0,t.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",s),...r,children:e})},"TabsTrigger",0,function({value:e,children:s,className:r,...o}){let{activeTab:i,setActiveTab:d}=n(),l=i===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":l,"data-state":l?"active":"inactive",onClick:()=>d(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",l?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",r),...o,children:s})}])}]);