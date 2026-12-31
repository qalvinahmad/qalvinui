(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,675606,e=>{"use strict";var t=e.i(956789);e.s(["createChangeEventDetails",0,function(e,a,s,n){let r=!1,i=!1,o=n??t.EMPTY_OBJECT;return{reason:e,event:a??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:s,...o}},"createGenericEventDetails",0,function(e,a,s){let n=s??t.EMPTY_OBJECT;return{reason:e,event:a??new Event("base-ui"),...n}}])},875812,e=>{"use strict";let t={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},a={disabled:!1,...t};e.s(["DEFAULT_FIELD_ROOT_STATE",0,a,"DEFAULT_FIELD_STATE_ATTRIBUTES",0,t,"DEFAULT_VALIDITY_STATE",0,{badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},"fieldValidityMapping",0,{valid:e=>null===e?null:e?{"data-valid":""}:{"data-invalid":""}}])},381104,e=>{"use strict";var t=e.i(146376),a=e.i(388940),s=e.i(469690);e.s(["useRegisterFieldControl",0,function(e,n,r,i,o=!0,l){let{registerFieldControl:u}=(0,s.useFieldRootContext)(),d=(0,a.useRefWithInit)(()=>Symbol());(0,t.useIsoLayoutEffect)(()=>{let t=d.current;o?u(t,{controlRef:e,getValue:i,id:n,name:l,value:r}):u(t,void 0)},[e,o,i,n,l,u,d,r]),(0,t.useIsoLayoutEffect)(()=>{let e=d.current;return()=>{u(e,void 0)}},[u,d])}])},469690,e=>{"use strict";e.i(247167);var t=e.i(733332),a=e.i(271645),s=e.i(956789),n=e.i(875812);let r={invalid:void 0,name:void 0,validityData:{state:n.DEFAULT_VALIDITY_STATE,errors:[],error:"",value:"",initialValue:null},setValidityData:s.NOOP,disabled:void 0,setTouched:s.NOOP,setDirty:s.NOOP,setFilled:s.NOOP,setFocused:s.NOOP,validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:n.DEFAULT_FIELD_ROOT_STATE,registerFieldControl:s.NOOP,validation:{getValidationProps:(e,t=s.EMPTY_OBJECT)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:s.NOOP,getInputControl:()=>null,commit:async()=>{},change:s.NOOP}},i=a.createContext(r);e.s(["DEFAULT_FIELD_ROOT_CONTEXT",0,r,"FieldRootContext",0,i,"useFieldRootContext",0,function(e=!0){let n=a.useContext(i);if(n.setValidityData===s.NOOP&&!e)throw Error((0,t.default)(28));return n}])},884708,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(956789);let s=t.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:a.NOOP,validationMode:"onSubmit",submitAttemptedRef:{current:!1}});e.s(["useFormContext",0,function(){return t.useContext(s)}])},247778,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(956789);let s=t.createContext({controlId:void 0,registerControlId:a.NOOP,labelId:void 0,setLabelId:a.NOOP,messageIds:[],setMessageIds:a.NOOP,getDescriptionProps:e=>e});e.s(["LabelableContext",0,s,"useLabelableContext",0,function(){return t.useContext(s)}])},538489,e=>{"use strict";var t=e.i(271645),a=e.i(146376),s=e.i(667865),n=e.i(388940),r=e.i(229315),i=e.i(956789),o=e.i(788015),l=e.i(247778);e.s(["useLabelableId",0,function(e={}){let{id:u,implicit:d=!1,controlRef:c}=e,{controlId:p,registerControlId:m}=(0,l.useLabelableContext)(),b=(0,o.useBaseUiId)(u),g=d?p:void 0,f=(0,n.useRefWithInit)(()=>Symbol()),x=t.useRef(!1),h=t.useRef(null!=u),v=(0,s.useStableCallback)(()=>{x.current&&m!==i.NOOP&&(x.current=!1,m(f.current,void 0))});return(0,a.useIsoLayoutEffect)(()=>{let e;if(m!==i.NOOP){if(d){let t=c?.current;e=(0,r.isElement)(t)&&null!=t.closest("label")?u??null:g??b}else if(null!=u)h.current=!0,e=u;else{if(!h.current)return void v();e=b}if(void 0===e)return void v();x.current=!0,m(f.current,e)}},[u,c,g,m,d,b,f,v]),t.useEffect(()=>v,[v]),p??b}])},56434,e=>{"use strict";e.s(["cancelOpen",0,"cancel-open","chipRemovePress",0,"chip-remove-press","clearPress",0,"clear-press","closePress",0,"close-press","closeWatcher",0,"close-watcher","decrementPress",0,"decrement-press","disabled",0,"disabled","drag",0,"drag","escapeKey",0,"escape-key","focusOut",0,"focus-out","imperativeAction",0,"imperative-action","incrementPress",0,"increment-press","initial",0,"initial","inputBlur",0,"input-blur","inputChange",0,"input-change","inputClear",0,"input-clear","inputPaste",0,"input-paste","inputPress",0,"input-press","itemPress",0,"item-press","keyboard",0,"keyboard","linkPress",0,"link-press","listNavigation",0,"list-navigation","missing",0,"missing","none",0,"none","outsidePress",0,"outside-press","pointer",0,"pointer","scrub",0,"scrub","siblingOpen",0,"sibling-open","swipe",0,"swipe","trackPress",0,"track-press","triggerFocus",0,"trigger-focus","triggerHover",0,"trigger-hover","triggerPress",0,"trigger-press","wheel",0,"wheel","windowResize",0,"window-resize"],216856);var t=e.i(216856);e.s(["REASONS",0,t],56434)},788015,883977,e=>{"use strict";var t=e.i(271645),a=e.i(214553);let s=0,n=a.SafeReact.useId;function r(e,a){if(void 0!==n){let t=n();return e??(a?`${a}-${t}`:t)}return function(e,a="mui"){let[n,r]=t.useState(e),i=e||n;return t.useEffect(()=>{null==n&&(s+=1,r(`${a}-${s}`))},[n,a]),i}(e,a)}e.s(["useId",0,r],883977),e.s(["useBaseUiId",0,function(e){return r(e,"base-ui")}],788015)},951437,e=>{"use strict";e.i(247167);var t=e.i(271645);e.s(["useControlled",0,function({controlled:e,default:a,name:s,state:n="value"}){let{current:r}=t.useRef(void 0!==e),[i,o]=t.useState(a),l=t.useCallback(e=>{r||o(e)},[]);return[r?e:i,l]}])},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},607177,e=>{"use strict";var t=e.i(843476),a=e.i(874824),s=e.i(271645),n=e.i(689664),r=e.i(508734),i=e.i(793479),o=e.i(519455),l=e.i(566595);function u({code:e,language:a="tsx"}){let[i,o]=(0,s.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,t.jsx)(n.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function d(){return(0,t.jsxs)("div",{className:"flex w-full max-w-sm items-center space-x-2",children:[(0,t.jsxs)("div",{className:"relative flex-1",children:[(0,t.jsx)(l.Search,{className:"absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"}),(0,t.jsx)(i.Input,{placeholder:"Search documentation...",className:"pl-8"})]}),(0,t.jsx)(o.Button,{type:"submit",children:"Search"})]})}e.s(["default",0,function(){let e=`import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function InputGroupDemo() {
  return (
    <div className="flex gap-2">
      <Input placeholder="Search..." />
      <Button>Search</Button>
    </div>
  )
}`,s=`// Types & Utility Definition for Input Group
import { type VariantProps } from "class-variance-authority";

export interface inputgroupConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type inputgroupState = "idle" | "loading" | "success" | "error";

export function handleinputgroupState(state: inputgroupState): boolean {
  return state === "success";
}`,n=`import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function InputGroupDemo() {
  return (
    <div className="flex gap-2">
      <Input placeholder="Search..." />
      <Button>Search</Button>
    </div>
  )
}`,r=`// Vanilla JavaScript Helper for Input Group
export const defaultinputgroupConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Input Group action triggered", event);
  },
};

export function checkinputgroupReady(config = defaultinputgroupConfig) {
  return !config.disabled;
}`,i=`"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-disabled:bg-input/50 has-disabled:opacity-50 has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-3 has-[[data-slot][aria-invalid=true]]:ring-destructive/20 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto dark:bg-input/30 dark:has-disabled:bg-input/80 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5",
        className
      )}
      {...props}
    />
  )
}

const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start":
          "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
        "inline-end":
          "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
        "block-start":
          "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
        "block-end":
          "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
)

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus()
      }}
      {...props}
    />
  )
}

const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "",
        "icon-xs":
          "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
        "icon-sm": "size-8 p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
)

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size" | "type"> &
  VariantProps<typeof inputGroupButtonVariants> & {
    type?: "button" | "submit" | "reset"
  }) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function InputGroupInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Input Group"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Groups inputs with buttons, icons, or dropdown addons."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(d,{})})}),(0,t.jsx)(a.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(d,{})})}),(0,t.jsx)(a.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(d,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(a.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(a.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(a.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(a.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(a.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(a.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(a.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(u,{code:"pnpm dlx @alvinahmad/ui add input-group",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(u,{code:"npx @alvinahmad/ui add input-group",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(u,{code:"npx @alvinahmad/ui add input-group",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(u,{code:"bunx @alvinahmad/ui add input-group",language:"bash"})})]})}),(0,t.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(u,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/input-group.tsx"}),":"]}),(0,t.jsx)(u,{code:i,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(u,{code:e,language:"tsx"})}),(0,t.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(u,{code:s,language:"ts"})}),(0,t.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(u,{code:n,language:"jsx"})}),(0,t.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(u,{code:r,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var t=e.i(843476),a=e.i(271645),s=e.i(975157);let n=a.createContext(void 0);function r(){let e=a.useContext(n);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:i,...o}){let[l,u]=a.useState(e||"");return(0,t.jsx)(n.Provider,{value:{activeTab:l,setActiveTab:u},children:(0,t.jsx)("div",{className:(0,s.cn)("w-full",i),...o,children:r})})},"TabsContent",0,function({value:e,children:a,className:n,...i}){let{activeTab:o}=r(),l=o===e;return l?(0,t.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,s.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",n),...i,children:a}):null},"TabsList",0,function({children:e,className:a,...n}){return(0,t.jsx)("div",{className:(0,s.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...n,children:e})},"TabsTrigger",0,function({value:e,children:a,className:n,...i}){let{activeTab:o,setActiveTab:l}=r(),u=o===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":u,"data-state":u?"active":"inactive",onClick:()=>l(e),className:(0,s.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",u?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",n),...i,children:a})}])}]);