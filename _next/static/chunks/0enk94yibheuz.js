(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,675606,e=>{"use strict";var t=e.i(956789);e.s(["createChangeEventDetails",0,function(e,a,r,s){let n=!1,o=!1,i=s??t.EMPTY_OBJECT;return{reason:e,event:a??new Event("base-ui"),cancel(){n=!0},allowPropagation(){o=!0},get isCanceled(){return n},get isPropagationAllowed(){return o},trigger:r,...i}},"createGenericEventDetails",0,function(e,a,r){let s=r??t.EMPTY_OBJECT;return{reason:e,event:a??new Event("base-ui"),...s}}])},875812,e=>{"use strict";let t={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},a={disabled:!1,...t};e.s(["DEFAULT_FIELD_ROOT_STATE",0,a,"DEFAULT_FIELD_STATE_ATTRIBUTES",0,t,"DEFAULT_VALIDITY_STATE",0,{badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},"fieldValidityMapping",0,{valid:e=>null===e?null:e?{"data-valid":""}:{"data-invalid":""}}])},381104,e=>{"use strict";var t=e.i(146376),a=e.i(388940),r=e.i(469690);e.s(["useRegisterFieldControl",0,function(e,s,n,o,i=!0,d){let{registerFieldControl:l}=(0,r.useFieldRootContext)(),c=(0,a.useRefWithInit)(()=>Symbol());(0,t.useIsoLayoutEffect)(()=>{let t=c.current;i?l(t,{controlRef:e,getValue:o,id:s,name:d,value:n}):l(t,void 0)},[e,i,o,s,d,l,c,n]),(0,t.useIsoLayoutEffect)(()=>{let e=c.current;return()=>{l(e,void 0)}},[l,c])}])},469690,e=>{"use strict";e.i(247167);var t=e.i(733332),a=e.i(271645),r=e.i(956789),s=e.i(875812);let n={invalid:void 0,name:void 0,validityData:{state:s.DEFAULT_VALIDITY_STATE,errors:[],error:"",value:"",initialValue:null},setValidityData:r.NOOP,disabled:void 0,setTouched:r.NOOP,setDirty:r.NOOP,setFilled:r.NOOP,setFocused:r.NOOP,validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:s.DEFAULT_FIELD_ROOT_STATE,registerFieldControl:r.NOOP,validation:{getValidationProps:(e,t=r.EMPTY_OBJECT)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:r.NOOP,getInputControl:()=>null,commit:async()=>{},change:r.NOOP}},o=a.createContext(n);e.s(["DEFAULT_FIELD_ROOT_CONTEXT",0,n,"FieldRootContext",0,o,"useFieldRootContext",0,function(e=!0){let s=a.useContext(o);if(s.setValidityData===r.NOOP&&!e)throw Error((0,t.default)(28));return s}])},884708,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(956789);let r=t.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:a.NOOP,validationMode:"onSubmit",submitAttemptedRef:{current:!1}});e.s(["useFormContext",0,function(){return t.useContext(r)}])},247778,e=>{"use strict";e.i(247167);var t=e.i(271645),a=e.i(956789);let r=t.createContext({controlId:void 0,registerControlId:a.NOOP,labelId:void 0,setLabelId:a.NOOP,messageIds:[],setMessageIds:a.NOOP,getDescriptionProps:e=>e});e.s(["LabelableContext",0,r,"useLabelableContext",0,function(){return t.useContext(r)}])},538489,e=>{"use strict";var t=e.i(271645),a=e.i(146376),r=e.i(667865),s=e.i(388940),n=e.i(229315),o=e.i(956789),i=e.i(788015),d=e.i(247778);e.s(["useLabelableId",0,function(e={}){let{id:l,implicit:c=!1,controlRef:u}=e,{controlId:p,registerControlId:m}=(0,d.useLabelableContext)(),b=(0,i.useBaseUiId)(l),f=c?p:void 0,g=(0,s.useRefWithInit)(()=>Symbol()),x=t.useRef(!1),v=t.useRef(null!=l),h=(0,r.useStableCallback)(()=>{x.current&&m!==o.NOOP&&(x.current=!1,m(g.current,void 0))});return(0,a.useIsoLayoutEffect)(()=>{let e;if(m!==o.NOOP){if(c){let t=u?.current;e=(0,n.isElement)(t)&&null!=t.closest("label")?l??null:f??b}else if(null!=l)v.current=!0,e=l;else{if(!v.current)return void h();e=b}if(void 0===e)return void h();x.current=!0,m(g.current,e)}},[l,u,f,m,c,b,g,h]),t.useEffect(()=>h,[h]),p??b}])},56434,e=>{"use strict";e.s(["cancelOpen",0,"cancel-open","chipRemovePress",0,"chip-remove-press","clearPress",0,"clear-press","closePress",0,"close-press","closeWatcher",0,"close-watcher","decrementPress",0,"decrement-press","disabled",0,"disabled","drag",0,"drag","escapeKey",0,"escape-key","focusOut",0,"focus-out","imperativeAction",0,"imperative-action","incrementPress",0,"increment-press","initial",0,"initial","inputBlur",0,"input-blur","inputChange",0,"input-change","inputClear",0,"input-clear","inputPaste",0,"input-paste","inputPress",0,"input-press","itemPress",0,"item-press","keyboard",0,"keyboard","linkPress",0,"link-press","listNavigation",0,"list-navigation","missing",0,"missing","none",0,"none","outsidePress",0,"outside-press","pointer",0,"pointer","scrub",0,"scrub","siblingOpen",0,"sibling-open","swipe",0,"swipe","trackPress",0,"track-press","triggerFocus",0,"trigger-focus","triggerHover",0,"trigger-hover","triggerPress",0,"trigger-press","wheel",0,"wheel","windowResize",0,"window-resize"],216856);var t=e.i(216856);e.s(["REASONS",0,t],56434)},788015,883977,e=>{"use strict";var t=e.i(271645),a=e.i(214553);let r=0,s=a.SafeReact.useId;function n(e,a){if(void 0!==s){let t=s();return e??(a?`${a}-${t}`:t)}return function(e,a="mui"){let[s,n]=t.useState(e),o=e||s;return t.useEffect(()=>{null==s&&(r+=1,n(`${a}-${r}`))},[s,a]),o}(e,a)}e.s(["useId",0,n],883977),e.s(["useBaseUiId",0,function(e){return n(e,"base-ui")}],788015)},951437,e=>{"use strict";e.i(247167);var t=e.i(271645);e.s(["useControlled",0,function({controlled:e,default:a,name:r,state:s="value"}){let{current:n}=t.useRef(void 0!==e),[o,i]=t.useState(a),d=t.useCallback(e=>{n||i(e)},[]);return[n?e:o,d]}])},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},878051,e=>{"use strict";var t=e.i(843476),a=e.i(874824),r=e.i(271645),s=e.i(689664),n=e.i(508734),o=e.i(515288),i=e.i(519455),d=e.i(793479),l=e.i(110204);function c({code:e,language:a="tsx"}){let[o,i]=(0,r.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,t.jsx)(s.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(n.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function u(){return(0,t.jsxs)(o.Card,{className:"w-full max-w-sm",children:[(0,t.jsxs)(o.CardHeader,{children:[(0,t.jsx)(o.CardTitle,{children:"Create project"}),(0,t.jsx)(o.CardDescription,{children:"Deploy your new project in one-click."})]}),(0,t.jsx)(o.CardContent,{className:"space-y-4",children:(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)(l.Label,{htmlFor:"name",children:"Name"}),(0,t.jsx)(d.Input,{id:"name",placeholder:"Name of your project"})]})}),(0,t.jsxs)(o.CardFooter,{className:"flex justify-between",children:[(0,t.jsx)(i.Button,{variant:"outline",children:"Cancel"}),(0,t.jsx)(i.Button,{children:"Deploy"})]})]})}e.s(["default",0,function(){let e=`import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function CardDemo() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Project details and configuration.</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  )
}`,r=`// Types & Utility Definition for Card
import { type VariantProps } from "class-variance-authority";

export interface cardConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type cardState = "idle" | "loading" | "success" | "error";

export function handlecardState(state: cardState): boolean {
  return state === "success";
}`,s=`import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function CardDemo() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Project details and configuration.</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  )
}`,n=`// Vanilla JavaScript Helper for Card
export const defaultcardConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Card action triggered", event);
  },
};

export function checkcardReady(config = defaultcardConfig) {
  return !config.disabled;
}`,o=`import * as React from "react"

import { cn } from "@/lib/utils"

function Card({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Card"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays a card with header, content, and footer."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(a.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(a.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(a.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(a.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(a.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(a.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(a.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(a.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(a.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(c,{code:"pnpm dlx @alvinahmad/ui add card",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(c,{code:"npx @alvinahmad/ui add card",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(c,{code:"npx @alvinahmad/ui add card",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(c,{code:"bunx @alvinahmad/ui add card",language:"bash"})})]})}),(0,t.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(c,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/card.tsx"}),":"]}),(0,t.jsx)(c,{code:o,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(c,{code:e,language:"tsx"})}),(0,t.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(c,{code:r,language:"ts"})}),(0,t.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(c,{code:s,language:"jsx"})}),(0,t.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(c,{code:n,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var t=e.i(843476),a=e.i(271645),r=e.i(975157);let s=a.createContext(void 0);function n(){let e=a.useContext(s);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:n,className:o,...i}){let[d,l]=a.useState(e||"");return(0,t.jsx)(s.Provider,{value:{activeTab:d,setActiveTab:l},children:(0,t.jsx)("div",{className:(0,r.cn)("w-full",o),...i,children:n})})},"TabsContent",0,function({value:e,children:a,className:s,...o}){let{activeTab:i}=n(),d=i===e;return d?(0,t.jsx)("div",{role:"tabpanel","data-state":d?"active":"inactive",className:(0,r.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",s),...o,children:a}):null},"TabsList",0,function({children:e,className:a,...s}){return(0,t.jsx)("div",{className:(0,r.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...s,children:e})},"TabsTrigger",0,function({value:e,children:a,className:s,...o}){let{activeTab:i,setActiveTab:d}=n(),l=i===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":l,"data-state":l?"active":"inactive",onClick:()=>d(e),className:(0,r.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",l?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",s),...o,children:a})}])},515288,e=>{"use strict";var t=e.i(843476),a=e.i(975157);e.s(["Card",0,function({className:e,...r}){return(0,t.jsx)("div",{"data-slot":"card",className:(0,a.cn)("rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm space-y-4",e),...r})},"CardContent",0,function({className:e,...r}){return(0,t.jsx)("div",{"data-slot":"card-content",className:(0,a.cn)("pt-1 space-y-3",e),...r})},"CardDescription",0,function({className:e,...r}){return(0,t.jsx)("div",{"data-slot":"card-description",className:(0,a.cn)("text-xs text-muted-foreground leading-relaxed",e),...r})},"CardFooter",0,function({className:e,...r}){return(0,t.jsx)("div",{"data-slot":"card-footer",className:(0,a.cn)("flex items-center justify-between pt-4 border-t border-border/50",e),...r})},"CardHeader",0,function({className:e,...r}){return(0,t.jsx)("div",{"data-slot":"card-header",className:(0,a.cn)("flex flex-col space-y-1.5",e),...r})},"CardTitle",0,function({className:e,...r}){return(0,t.jsx)("div",{"data-slot":"card-title",className:(0,a.cn)("text-lg font-bold tracking-tight text-foreground",e),...r})}])},110204,e=>{"use strict";var t=e.i(843476),a=e.i(975157);e.s(["Label",0,function({className:e,...r}){return(0,t.jsx)("label",{"data-slot":"label",className:(0,a.cn)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",e),...r})}])}]);