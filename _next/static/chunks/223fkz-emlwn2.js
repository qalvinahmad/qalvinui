(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,348990,e=>{"use strict";var t=e.i(956789),s=e.i(552245),a=e.i(395530);e.s(["CompositeItem",0,function(e){let{render:n,className:r,style:i,state:l=t.EMPTY_OBJECT,props:o=t.EMPTY_ARRAY,refs:d=t.EMPTY_ARRAY,metadata:c,stateAttributesMapping:u,tag:g="div",...m}=e,{compositeProps:p,compositeRef:b}=(0,a.useCompositeItem)({metadata:c});return(0,s.useRenderElement)(g,e,{state:l,ref:[b,...d],props:[p,...o,m],stateAttributesMapping:u})}])},395530,e=>{"use strict";var t=e.i(271645),s=e.i(828918),a=e.i(838452),n=e.i(673553);e.s(["useCompositeItem",0,function(e={}){let{highlightItemOnHover:r,highlightedIndex:i,onHighlightedIndexChange:l}=(0,a.useCompositeRootContext)(),{ref:o,index:d}=(0,n.useCompositeListItem)(e),c=i===d,u=t.useRef(null),g=(0,s.useMergedRefs)(o,u);return{compositeProps:{tabIndex:c?0:-1,onFocus(){l(d)},onMouseMove(){let e=u.current;if(!r||!e)return;let t=e.hasAttribute("disabled")||"true"===e.ariaDisabled;c||t||e.focus()}},compositeRef:g,index:d}}])},673553,545356,e=>{"use strict";var t=e.i(271645),s=e.i(146376);let a=t.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function n(){return t.useContext(a)}e.s(["CompositeListContext",0,a,"useCompositeListContext",0,n],545356),e.s(["useCompositeListItem",0,function(e={}){let{guess:a,label:r,metadata:i,textRef:l,index:o}=e,{register:d,unregister:c,subscribeMapChange:u,nextIndexRef:g}=n(),m=t.useRef(-1),[p,b]=t.useState(null==o&&a?()=>{if(-1===m.current){let e=g.current;g.current+=1,m.current=e}return m.current}:-1),x=o??p,f=t.useRef(null),v=t.useCallback(e=>{let t=f.current;t&&c(t),f.current=e,e&&d(e,{metadata:i??null,index:o??null,label:r,textRef:l})},[o,d,c,i,r,l]);return(0,s.useIsoLayoutEffect)(()=>{if(null==o)return u(e=>{let t=f.current?e.get(f.current)?.index:null;null!=t&&b(t)})},[o,u]),{ref:v,index:x}}],673553)},675606,e=>{"use strict";var t=e.i(956789);e.s(["createChangeEventDetails",0,function(e,s,a,n){let r=!1,i=!1,l=n??t.EMPTY_OBJECT;return{reason:e,event:s??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:a,...l}},"createGenericEventDetails",0,function(e,s,a){let n=a??t.EMPTY_OBJECT;return{reason:e,event:s??new Event("base-ui"),...n}}])},56434,e=>{"use strict";e.s(["cancelOpen",0,"cancel-open","chipRemovePress",0,"chip-remove-press","clearPress",0,"clear-press","closePress",0,"close-press","closeWatcher",0,"close-watcher","decrementPress",0,"decrement-press","disabled",0,"disabled","drag",0,"drag","escapeKey",0,"escape-key","focusOut",0,"focus-out","imperativeAction",0,"imperative-action","incrementPress",0,"increment-press","initial",0,"initial","inputBlur",0,"input-blur","inputChange",0,"input-change","inputClear",0,"input-clear","inputPaste",0,"input-paste","inputPress",0,"input-press","itemPress",0,"item-press","keyboard",0,"keyboard","linkPress",0,"link-press","listNavigation",0,"list-navigation","missing",0,"missing","none",0,"none","outsidePress",0,"outside-press","pointer",0,"pointer","scrub",0,"scrub","siblingOpen",0,"sibling-open","swipe",0,"swipe","trackPress",0,"track-press","triggerFocus",0,"trigger-focus","triggerHover",0,"trigger-hover","triggerPress",0,"trigger-press","wheel",0,"wheel","windowResize",0,"window-resize"],216856);var t=e.i(216856);e.s(["REASONS",0,t],56434)},788015,883977,e=>{"use strict";var t=e.i(271645),s=e.i(214553);let a=0,n=s.SafeReact.useId;function r(e,s){if(void 0!==n){let t=n();return e??(s?`${s}-${t}`:t)}return function(e,s="mui"){let[n,r]=t.useState(e),i=e||n;return t.useEffect(()=>{null==n&&(a+=1,r(`${s}-${a}`))},[n,s]),i}(e,s)}e.s(["useId",0,r],883977),e.s(["useBaseUiId",0,function(e){return r(e,"base-ui")}],788015)},951437,e=>{"use strict";e.i(247167);var t=e.i(271645);e.s(["useControlled",0,function({controlled:e,default:s,name:a,state:n="value"}){let{current:r}=t.useRef(void 0!==e),[i,l]=t.useState(s),o=t.useCallback(e=>{r||l(e)},[]);return[r?e:i,o]}])},689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},649687,e=>{"use strict";var t=e.i(843476),s=e.i(874824),a=e.i(271645),n=e.i(689664),r=e.i(508734),i=e.i(170962),l=e.i(46794),o=e.i(700883),d=e.i(151216);function c({code:e,language:s="tsx"}){let[i,l]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),l(!0),setTimeout(()=>l(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,t.jsx)(n.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function u(){return(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)(i.Toggle,{"aria-label":"Toggle bold",children:(0,t.jsx)(l.Bold,{className:"h-4 w-4"})}),(0,t.jsx)(i.Toggle,{"aria-label":"Toggle italic",defaultPressed:!0,children:(0,t.jsx)(o.Italic,{className:"h-4 w-4"})}),(0,t.jsx)(i.Toggle,{"aria-label":"Toggle underline",children:(0,t.jsx)(d.Underline,{className:"h-4 w-4"})})]})}e.s(["default",0,function(){let e=`import { Toggle } from "@/components/ui/toggle"
import { Bold, Italic, Underline } from "lucide-react"

export function ToggleDemo() {
  return (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Toggle italic" defaultPressed>
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Toggle underline">
        <Underline className="h-4 w-4" />
      </Toggle>
    </div>
  )
}`,a=`import { Toggle } from "@/components/ui/toggle"
import type { VariantProps } from "class-variance-authority"
import { toggleVariants } from "@/components/ui/toggle"

// Toggle component props type
interface ToggleProps extends VariantProps<typeof toggleVariants> {
  "aria-label"?: string
  defaultPressed?: boolean
  pressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

export type { ToggleProps }
export { toggleVariants }`,n=`import { Toggle } from "@/components/ui/toggle"
import { Bold, Italic, Underline } from "lucide-react"

function ToggleDemo() {
  return (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Toggle italic" defaultPressed>
        <Italic className="h-4 w-4" />
      </Toggle>
      <Toggle aria-label="Toggle underline">
        <Underline className="h-4 w-4" />
      </Toggle>
    </div>
  )
}

export default ToggleDemo`,r=`// Toggle state management example
const toggleButton = document.querySelector('[aria-label="Toggle bold"]')

if (toggleButton) {
  toggleButton.addEventListener('click', () => {
    const isPressed = toggleButton.getAttribute('aria-pressed') === 'true'
    toggleButton.setAttribute('aria-pressed', String(!isPressed))
    
    // Toggle visual state
    if (isPressed) {
      toggleButton.classList.remove('bg-muted')
    } else {
      toggleButton.classList.add('bg-muted')
    }
  })
}`,i=`"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-all outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[pressed]:bg-muted dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent hover:bg-muted",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Toggle"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A two-state button that can be either on or off."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(s.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(s.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(s.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(s.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(s.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(s.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})}),(0,t.jsx)(s.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(u,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(s.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(s.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(s.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(s.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(s.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(s.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(s.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(s.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(s.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(s.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(c,{code:"pnpm dlx @alvinahmad/ui add toggle",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(c,{code:"npx @alvinahmad/ui add toggle",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(c,{code:"npx @alvinahmad/ui add toggle",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(c,{code:"bunx @alvinahmad/ui add toggle",language:"bash"})})]})}),(0,t.jsxs)(s.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(c,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/toggle.tsx"}),":"]}),(0,t.jsx)(c,{code:i,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(s.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(s.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(s.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(s.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(s.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(s.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(c,{code:e,language:"tsx"})}),(0,t.jsx)(s.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(c,{code:a,language:"ts"})}),(0,t.jsx)(s.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(c,{code:n,language:"jsx"})}),(0,t.jsx)(s.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(c,{code:r,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var t=e.i(843476),s=e.i(271645),a=e.i(975157);let n=s.createContext(void 0);function r(){let e=s.useContext(n);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:i,...l}){let[o,d]=s.useState(e||"");return(0,t.jsx)(n.Provider,{value:{activeTab:o,setActiveTab:d},children:(0,t.jsx)("div",{className:(0,a.cn)("w-full",i),...l,children:r})})},"TabsContent",0,function({value:e,children:s,className:n,...i}){let{activeTab:l}=r(),o=l===e;return o?(0,t.jsx)("div",{role:"tabpanel","data-state":o?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",n),...i,children:s}):null},"TabsList",0,function({children:e,className:s,...n}){return(0,t.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",s),...n,children:e})},"TabsTrigger",0,function({value:e,children:s,className:n,...i}){let{activeTab:l,setActiveTab:o}=r(),d=l===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":d,"data-state":d?"active":"inactive",onClick:()=>o(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",d?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",n),...i,children:s})}])},170962,31052,363785,46794,700883,151216,e=>{"use strict";var t=e.i(843476),s=e.i(271645),a=e.i(951437),n=e.i(788015),r=e.i(552245);let i=s.createContext(void 0);function l(){return s.useContext(i)}e.s(["ToggleGroupContext",0,i,"useToggleGroupContext",0,l],31052);var o=e.i(540886),d=e.i(348990),c=e.i(675606),u=e.i(56434);let g=s.forwardRef(function(e,i){let{className:g,defaultPressed:m=!1,disabled:p=!1,form:b,onPressedChange:x,pressed:f,render:v,type:h,value:T,nativeButton:j=!0,style:N,...w}=e,y=(0,n.useBaseUiId)(T||void 0),C=l(),P=C?.value??[],k=C?void 0:m,R=(p||C?.disabled)??!1,[B,I]=(0,a.useControlled)({controlled:C?void 0!==y&&P.indexOf(y)>-1:f,default:k,name:"Toggle",state:"pressed"}),{getButtonProps:E,buttonRef:V}=(0,o.useButton)({disabled:R,native:j}),z={disabled:R,pressed:B},A=[V,i],M=[{"aria-pressed":B,onClick(e){let t=!B,s=(0,c.createChangeEventDetails)(u.REASONS.none,e.nativeEvent);x?.(t,s),s.isCanceled||(y&&C?.setGroupValue?.(y,t,s),s.isCanceled||I(t))}},w,E],L=(0,r.useRenderElement)("button",e,{enabled:!C,state:z,ref:A,props:M}),S=s.useMemo(()=>({disabled:R,focusableWhenDisabled:!1}),[R]);return C?(0,t.jsx)(d.CompositeItem,{tag:"button",render:v,className:g,style:N,metadata:S,state:z,refs:A,props:M}):L});e.s(["Toggle",0,g],363785);var m=e.i(225913),p=e.i(975157);let b=(0,m.cva)("group/toggle inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-all outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[pressed]:bg-muted dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-transparent",outline:"border border-input bg-transparent hover:bg-muted"},size:{default:"h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",sm:"h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",lg:"h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2"}},defaultVariants:{variant:"default",size:"default"}});e.s(["Toggle",0,function({className:e,variant:s="default",size:a="default",...n}){return(0,t.jsx)(g,{"data-slot":"toggle",className:(0,p.cn)(b({variant:s,size:a,className:e})),...n})},"toggleVariants",0,b],170962);var x=e.i(456420);let f=(0,x.default)("bold",[["path",{d:"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8",key:"mg9rjx"}]]);e.s(["Bold",0,f],46794);let v=(0,x.default)("italic",[["line",{x1:"19",x2:"10",y1:"4",y2:"4",key:"15jd3p"}],["line",{x1:"14",x2:"5",y1:"20",y2:"20",key:"bu0au3"}],["line",{x1:"15",x2:"9",y1:"4",y2:"20",key:"uljnxc"}]]);e.s(["Italic",0,v],700883);let h=(0,x.default)("underline",[["path",{d:"M6 4v6a6 6 0 0 0 12 0V4",key:"9kb039"}],["line",{x1:"4",x2:"20",y1:"20",y2:"20",key:"nun2al"}]]);e.s(["Underline",0,h],151216)}]);