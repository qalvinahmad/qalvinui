(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,887214,e=>{"use strict";var a=e.i(843476),t=e.i(874824),r=e.i(271645),o=e.i(689664),s=e.i(508734),l=e.i(363785),n=e.i(667865),i=e.i(951437),d=e.i(956789),g=e.i(552245),u=e.i(405934),c=e.i(96533);let p=r.createContext(void 0);var m=e.i(31052);let b=r.forwardRef(function(e,t){let{defaultValue:o,disabled:s=!1,loopFocus:l=!0,onValueChange:b,orientation:x="horizontal",multiple:v=!1,value:h,className:f,render:T,style:j,...N}=e,y=(0,c.useToolbarRootContext)(!0),G=r.useContext(p),w=void 0!==h||void 0!==o,C=(y?.disabled??!1)||(G?.disabled??!1)||s,[z,P]=(0,i.useControlled)({controlled:h,default:void 0===h?o??d.EMPTY_ARRAY:void 0,name:"ToggleGroup",state:"value"}),I=(0,n.useStableCallback)((e,a,t)=>{let r;v?(r=z.slice(),a?r.push(e):r.splice(z.indexOf(e),1)):r=a?[e]:[],b?.(r,t),t.isCanceled||P(r)}),V={disabled:C,multiple:v,orientation:x},k=r.useMemo(()=>({disabled:C,setGroupValue:I,value:z,isValueInitialized:w}),[C,I,z,w]),R={role:"group"},U=(0,g.useRenderElement)("div",e,{enabled:!!y,state:V,ref:t,props:[R,N]});return(0,a.jsx)(m.ToggleGroupContext.Provider,{value:k,children:y?U:(0,a.jsx)(u.CompositeRoot,{render:T,className:f,style:j,state:V,refs:[t],props:[R,N],loopFocus:l,enableHomeAndEndKeys:!0,orientation:x})})});var x=e.i(975157),v=e.i(170962);let h=r.createContext({size:"default",variant:"default",spacing:2,orientation:"horizontal"});function f({className:e,variant:t,size:r,spacing:o=2,orientation:s="horizontal",children:l,...n}){return(0,a.jsx)(b,{"data-slot":"toggle-group","data-variant":t,"data-size":r,"data-spacing":o,"data-orientation":s,style:{"--gap":o},className:(0,x.cn)("group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-lg data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-vertical:flex-col data-vertical:items-stretch",e),...n,children:(0,a.jsx)(h.Provider,{value:{variant:t,size:r,spacing:o,orientation:s},children:l})})}function T({className:e,children:t,variant:o="default",size:s="default",...n}){let i=r.useContext(h);return(0,a.jsx)(l.Toggle,{"data-slot":"toggle-group-item","data-variant":i.variant||o,"data-size":i.size||s,"data-spacing":i.spacing,className:(0,x.cn)("shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-lg group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-lg group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-lg group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",(0,v.toggleVariants)({variant:i.variant||o,size:i.size||s}),e),...n,children:t})}var j=e.i(46794),N=e.i(700883),y=e.i(151216);function G({code:e,language:t="tsx"}){let[l,n]=(0,r.useState)(!1);return(0,a.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,a.jsx)("div",{className:"absolute right-4 top-4",children:(0,a.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),n(!0),setTimeout(()=>n(!1),2e3)},"aria-label":l?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:l?(0,a.jsx)(o.Check,{className:"h-4 w-4 text-emerald-500"}):(0,a.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,a.jsx)("pre",{className:"overflow-x-auto",children:(0,a.jsx)("code",{className:"text-foreground/80",children:e})})]})}function w(){return(0,a.jsxs)(f,{multiple:!0,defaultValue:["bold","italic"],children:[(0,a.jsx)(T,{value:"bold","aria-label":"Toggle bold",children:(0,a.jsx)(j.Bold,{className:"h-4 w-4"})}),(0,a.jsx)(T,{value:"italic","aria-label":"Toggle italic",children:(0,a.jsx)(N.Italic,{className:"h-4 w-4"})}),(0,a.jsx)(T,{value:"underline","aria-label":"Toggle underline",children:(0,a.jsx)(y.Underline,{className:"h-4 w-4"})})]})}e.s(["default",0,function(){let e=`import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Bold, Italic, Underline } from "lucide-react"

export function ToggleGroupDemo() {
  return (
    <ToggleGroup multiple defaultValue={["bold", "italic"]}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <Italic className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <Underline className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}`,r=`import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { VariantProps } from "class-variance-authority"
import { toggleVariants } from "@/components/ui/toggle"

// Toggle Group component props types
interface ToggleGroupProps extends VariantProps<typeof toggleVariants> {
  multiple?: boolean
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  orientation?: "horizontal" | "vertical"
  spacing?: number
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

interface ToggleGroupItemProps extends VariantProps<typeof toggleVariants> {
  value: string
  "aria-label"?: string
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

export type { ToggleGroupProps, ToggleGroupItemProps }`,o=`import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Bold, Italic, Underline } from "lucide-react"

function ToggleGroupDemo() {
  return (
    <ToggleGroup multiple defaultValue={["bold", "italic"]}>
      <ToggleGroupItem value="bold" aria-label="Toggle bold">
        <Bold className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Toggle italic">
        <Italic className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Toggle underline">
        <Underline className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

export default ToggleGroupDemo`,s=`// Toggle Group state management example
const toggleGroup = document.querySelector('[data-slot="toggle-group"]')

if (toggleGroup) {
  const buttons = toggleGroup.querySelectorAll('[data-slot="toggle-group-item"]')
  
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const isPressed = button.getAttribute('aria-pressed') === 'true'
      button.setAttribute('aria-pressed', String(!isPressed))
      
      // Toggle visual state
      if (isPressed) {
        button.classList.remove('bg-muted')
      } else {
        button.classList.add('bg-muted')
      }
    })
  })
}`,l=`"use client"

import * as React from "react"
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }
>({
  size: "default",
  variant: "default",
  spacing: 2,
  orientation: "horizontal",
})

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        "group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] rounded-lg data-[size=sm]:rounded-[min(var(--radius-md),10px)] data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  )
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext)

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        "shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-2 focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-1.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-1.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-lg group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-lg group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-lg group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-lg group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  )
}

export { ToggleGroup, ToggleGroupItem }
`;return(0,a.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Toggle Group"}),(0,a.jsx)("p",{className:"text-lg text-muted-foreground",children:"A set of two-state buttons that can be toggled on or off."})]}),(0,a.jsx)("div",{className:"space-y-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"base",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,a.jsx)(t.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,a.jsx)(t.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,a.jsx)(t.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(w,{})})}),(0,a.jsx)(t.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(w,{})})}),(0,a.jsx)(t.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,a.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,a.jsx)(w,{})})})]})}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,a.jsxs)(t.Tabs,{defaultValue:"command",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"command",children:"Command"}),(0,a.jsx)(t.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,a.jsx)(t.TabsContent,{value:"command",className:"mt-4",children:(0,a.jsxs)(t.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,a.jsx)("div",{className:"border-b",children:(0,a.jsxs)(t.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,a.jsx)(t.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,a.jsx)(t.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,a.jsx)(t.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,a.jsx)(t.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,a.jsx)(t.TabsContent,{value:"pnpm",className:"mt-4",children:(0,a.jsx)(G,{code:"pnpm dlx @alvinahmad/ui add toggle-group",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"npm",className:"mt-4",children:(0,a.jsx)(G,{code:"npx @alvinahmad/ui add toggle-group",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"yarn",className:"mt-4",children:(0,a.jsx)(G,{code:"npx @alvinahmad/ui add toggle-group",language:"bash"})}),(0,a.jsx)(t.TabsContent,{value:"bun",className:"mt-4",children:(0,a.jsx)(G,{code:"bunx @alvinahmad/ui add toggle-group",language:"bash"})})]})}),(0,a.jsxs)(t.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,a.jsx)(G,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,a.jsxs)("div",{className:"space-y-2",children:[(0,a.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,a.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/toggle-group.tsx"}),":"]}),(0,a.jsx)(G,{code:l,language:"tsx"})]})]})]})]}),(0,a.jsxs)("div",{className:"space-y-4",children:[(0,a.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,a.jsxs)(t.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,a.jsxs)(t.TabsList,{className:"bg-muted p-1",children:[(0,a.jsx)(t.TabsTrigger,{value:"tsx",children:".tsx"}),(0,a.jsx)(t.TabsTrigger,{value:"ts",children:".ts"}),(0,a.jsx)(t.TabsTrigger,{value:"jsx",children:".jsx"}),(0,a.jsx)(t.TabsTrigger,{value:"js",children:".js"})]}),(0,a.jsx)(t.TabsContent,{value:"tsx",className:"mt-4",children:(0,a.jsx)(G,{code:e,language:"tsx"})}),(0,a.jsx)(t.TabsContent,{value:"ts",className:"mt-4",children:(0,a.jsx)(G,{code:r,language:"ts"})}),(0,a.jsx)(t.TabsContent,{value:"jsx",className:"mt-4",children:(0,a.jsx)(G,{code:o,language:"jsx"})}),(0,a.jsx)(t.TabsContent,{value:"js",className:"mt-4",children:(0,a.jsx)(G,{code:s,language:"js"})})]})]})]})}],887214)},170962,31052,363785,46794,700883,151216,e=>{"use strict";var a=e.i(843476),t=e.i(271645),r=e.i(951437),o=e.i(788015),s=e.i(552245);let l=t.createContext(void 0);function n(){return t.useContext(l)}e.s(["ToggleGroupContext",0,l,"useToggleGroupContext",0,n],31052);var i=e.i(540886),d=e.i(348990),g=e.i(675606),u=e.i(56434);let c=t.forwardRef(function(e,l){let{className:c,defaultPressed:p=!1,disabled:m=!1,form:b,onPressedChange:x,pressed:v,render:h,type:f,value:T,nativeButton:j=!0,style:N,...y}=e,G=(0,o.useBaseUiId)(T||void 0),w=n(),C=w?.value??[],z=w?void 0:p,P=(m||w?.disabled)??!1,[I,V]=(0,r.useControlled)({controlled:w?void 0!==G&&C.indexOf(G)>-1:v,default:z,name:"Toggle",state:"pressed"}),{getButtonProps:k,buttonRef:R}=(0,i.useButton)({disabled:P,native:j}),U={disabled:P,pressed:I},A=[R,l],B=[{"aria-pressed":I,onClick(e){let a=!I,t=(0,g.createChangeEventDetails)(u.REASONS.none,e.nativeEvent);x?.(a,t),t.isCanceled||(G&&w?.setGroupValue?.(G,a,t),t.isCanceled||V(a))}},y,k],S=(0,s.useRenderElement)("button",e,{enabled:!w,state:U,ref:A,props:B}),E=t.useMemo(()=>({disabled:P,focusableWhenDisabled:!1}),[P]);return w?(0,a.jsx)(d.CompositeItem,{tag:"button",render:h,className:c,style:N,metadata:E,state:U,refs:A,props:B}):S});e.s(["Toggle",0,c],363785);var p=e.i(225913),m=e.i(975157);let b=(0,p.cva)("group/toggle inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-all outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[pressed]:bg-muted dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-transparent",outline:"border border-input bg-transparent hover:bg-muted"},size:{default:"h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",sm:"h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",lg:"h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2"}},defaultVariants:{variant:"default",size:"default"}});e.s(["Toggle",0,function({className:e,variant:t="default",size:r="default",...o}){return(0,a.jsx)(c,{"data-slot":"toggle",className:(0,m.cn)(b({variant:t,size:r,className:e})),...o})},"toggleVariants",0,b],170962);var x=e.i(456420);let v=(0,x.default)("bold",[["path",{d:"M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8",key:"mg9rjx"}]]);e.s(["Bold",0,v],46794);let h=(0,x.default)("italic",[["line",{x1:"19",x2:"10",y1:"4",y2:"4",key:"15jd3p"}],["line",{x1:"14",x2:"5",y1:"20",y2:"20",key:"bu0au3"}],["line",{x1:"15",x2:"9",y1:"4",y2:"20",key:"uljnxc"}]]);e.s(["Italic",0,h],700883);let f=(0,x.default)("underline",[["path",{d:"M6 4v6a6 6 0 0 0 12 0V4",key:"9kb039"}],["line",{x1:"4",x2:"20",y1:"20",y2:"20",key:"nun2al"}]]);e.s(["Underline",0,f],151216)}]);