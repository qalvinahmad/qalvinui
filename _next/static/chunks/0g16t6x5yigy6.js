(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},762368,e=>{"use strict";let t=(0,e.i(456420).default)("download",[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]);e.s(["Download",0,t],762368)},814387,e=>{"use strict";let t=(0,e.i(456420).default)("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);e.s(["default",0,t])},263676,e=>{"use strict";var t=e.i(814387);e.s(["X",()=>t.default])},116760,e=>{"use strict";var t=e.i(843476),a=e.i(874824),s=e.i(271645),n=e.i(689664),r=e.i(508734),o=e.i(975157),i=e.i(226091),l=e.i(762368),d=e.i(263676);function c({className:e,filename:a,size:s="2.4 MB",onRemove:n,onDownload:r,...m}){return(0,t.jsxs)("div",{className:(0,o.cn)("inline-flex items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-xs text-xs font-medium text-foreground max-w-sm",e),...m,children:[(0,t.jsx)("div",{className:"flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0",children:(0,t.jsx)(i.FileText,{className:"h-5 w-5"})}),(0,t.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,t.jsx)("div",{className:"truncate font-semibold text-foreground",children:a}),(0,t.jsx)("div",{className:"text-[11px] text-muted-foreground",children:s})]}),(0,t.jsxs)("div",{className:"flex items-center gap-1",children:[r&&(0,t.jsx)("button",{onClick:r,className:"p-1 text-muted-foreground hover:text-foreground rounded","aria-label":"Download attachment",children:(0,t.jsx)(l.Download,{className:"h-4 w-4"})}),n&&(0,t.jsx)("button",{onClick:n,className:"p-1 text-muted-foreground hover:text-destructive rounded","aria-label":"Remove attachment",children:(0,t.jsx)(d.X,{className:"h-4 w-4"})})]})]})}function m({code:e,language:a="tsx"}){let[o,i]=(0,s.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,t.jsx)(n.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function u(){return(0,t.jsxs)("div",{className:"flex flex-col gap-3 w-full max-w-sm",children:[(0,t.jsx)(c,{filename:"project-specification-2026.pdf",size:"4.8 MB",onDownload:()=>alert("Downloading..."),onRemove:()=>alert("Removed attachment")}),(0,t.jsx)(c,{filename:"brand-assets-dark.svg",size:"512 KB",onDownload:()=>alert("Downloading...")})]})}e.s(["default",0,function(){let e=`import { Attachment } from "@/components/ui/attachment"

export function AttachmentDemo() {
  return (
    <Attachment
      filename="invoice_march.pdf"
      size="2.4 MB"
      onDownload={() => {}}
    />
  )
}`,s=`// Types & Utility Definition for Attachment
import { type VariantProps } from "class-variance-authority";

export interface attachmentConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type attachmentState = "idle" | "loading" | "success" | "error";

export function handleattachmentState(state: attachmentState): boolean {
  return state === "success";
}`,n=`import { Attachment } from "@/components/ui/attachment"

export function AttachmentDemo() {
  return (
    <Attachment
      filename="invoice_march.pdf"
      size="2.4 MB"
      onDownload={() => {}}
    />
  )
}`,r=`// Vanilla JavaScript Helper for Attachment
export const defaultattachmentConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Attachment action triggered", event);
  },
};

export function checkattachmentReady(config = defaultattachmentConfig) {
  return !config.disabled;
}`,o=`import * as React from "react";
import { cn } from "@/lib/utils";
import { Paperclip, FileText, Download, X } from "lucide-react";

export interface AttachmentProps extends React.HTMLAttributes<HTMLDivElement> {
  filename: string;
  size?: string;
  onRemove?: () => void;
  onDownload?: () => void;
}

export function Attachment({
  className,
  filename,
  size = "2.4 MB",
  onRemove,
  onDownload,
  ...props
}: AttachmentProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-xs text-xs font-medium text-foreground max-w-sm",
        className
      )}
      {...props}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
        <FileText className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="truncate font-semibold text-foreground">{filename}</div>
        <div className="text-[11px] text-muted-foreground">{size}</div>
      </div>
      <div className="flex items-center gap-1">
        {onDownload && (
          <button
            onClick={onDownload}
            className="p-1 text-muted-foreground hover:text-foreground rounded"
            aria-label="Download attachment"
          >
            <Download className="h-4 w-4" />
          </button>
        )}
        {onRemove && (
          <button
            onClick={onRemove}
            className="p-1 text-muted-foreground hover:text-destructive rounded"
            aria-label="Remove attachment"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Attachment"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A component to display attached files or documents with actions."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(a.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(a.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(a.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(a.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(a.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(a.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(a.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(a.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(a.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(m,{code:"pnpm dlx @alvinahmad/ui add attachment",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(m,{code:"npx @alvinahmad/ui add attachment",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(m,{code:"npx @alvinahmad/ui add attachment",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(m,{code:"bunx @alvinahmad/ui add attachment",language:"bash"})})]})}),(0,t.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(m,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/attachment.tsx"}),":"]}),(0,t.jsx)(m,{code:o,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(m,{code:e,language:"tsx"})}),(0,t.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(m,{code:s,language:"ts"})}),(0,t.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(m,{code:n,language:"jsx"})}),(0,t.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(m,{code:r,language:"js"})})]})]})]})}],116760)},874824,e=>{"use strict";var t=e.i(843476),a=e.i(271645),s=e.i(975157);let n=a.createContext(void 0);function r(){let e=a.useContext(n);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:o,...i}){let[l,d]=a.useState(e||"");return(0,t.jsx)(n.Provider,{value:{activeTab:l,setActiveTab:d},children:(0,t.jsx)("div",{className:(0,s.cn)("w-full",o),...i,children:r})})},"TabsContent",0,function({value:e,children:a,className:n,...o}){let{activeTab:i}=r(),l=i===e;return l?(0,t.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,s.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",n),...o,children:a}):null},"TabsList",0,function({children:e,className:a,...n}){return(0,t.jsx)("div",{className:(0,s.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...n,children:e})},"TabsTrigger",0,function({value:e,children:a,className:n,...o}){let{activeTab:i,setActiveTab:l}=r(),d=i===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>l(e),className:(0,s.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",n),...o,children:a})}])}]);