(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},96315,e=>{"use strict";let t=(0,e.i(456420).default)("mail",[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]);e.s(["Mail",0,t],96315)},71954,e=>{"use strict";var t=e.i(843476),a=e.i(874824),n=e.i(271645),r=e.i(689664),s=e.i(508734),i=e.i(519455),o=e.i(96315);function d({code:e,language:a="tsx"}){let[i,o]=(0,n.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,t.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function l(){return(0,t.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,t.jsx)(i.Button,{variant:"default",children:"Primary"}),(0,t.jsx)(i.Button,{variant:"secondary",children:"Secondary"}),(0,t.jsx)(i.Button,{variant:"outline",children:"Outline"}),(0,t.jsx)(i.Button,{variant:"destructive",children:"Destructive"}),(0,t.jsx)(i.Button,{variant:"ghost",children:"Ghost"}),(0,t.jsx)(i.Button,{variant:"link",children:"Link"}),(0,t.jsx)(i.Button,{size:"sm",children:"Small"}),(0,t.jsxs)(i.Button,{size:"lg",children:[(0,t.jsx)(o.Mail,{className:"mr-2 h-4 w-4"})," Login with Email"]})]})}e.s(["default",0,function(){let e=`import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">
        <Mail className="mr-2 h-4 w-4" /> Login with Email
      </Button>
    </div>
  )
}`,n=`import { Button } from "@/components/ui/button"
import type { VariantProps } from "class-variance-authority"
import { buttonVariants } from "@/components/ui/button"

// Button component props type
interface ButtonProps extends VariantProps<typeof buttonVariants> {
  asChild?: boolean
  disabled?: boolean
  className?: string
  children?: React.ReactNode
  onClick?: () => void
}

export type { ButtonProps }
export { buttonVariants }`,r=`import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">
        <Mail className="mr-2 h-4 w-4" /> Login with Email
      </Button>
    </div>
  )
}

export default ButtonDemo`,s=`// Button click handler example
const buttons = document.querySelectorAll('[data-slot="button"]')

buttons.forEach(button => {
  button.addEventListener('click', () => {
    console.log('Button clicked:', button.textContent)
    
    // Add loading state
    button.setAttribute('aria-busy', 'true')
    button.classList.add('opacity-70', 'cursor-not-allowed')
    
    // Simulate async operation
    setTimeout(() => {
      button.setAttribute('aria-busy', 'false')
      button.classList.remove('opacity-70', 'cursor-not-allowed')
    }, 1000)
  })
})`,i=`import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Button"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays a button or a component that looks like a button."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(a.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(a.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(a.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(l,{})})}),(0,t.jsx)(a.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(l,{})})}),(0,t.jsx)(a.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(l,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(a.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(a.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(a.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(a.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(a.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(a.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(a.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(a.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(a.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(a.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(d,{code:"pnpm dlx @alvinahmad/ui add button",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(d,{code:"npx @alvinahmad/ui add button",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(d,{code:"npx @alvinahmad/ui add button",language:"bash"})}),(0,t.jsx)(a.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(d,{code:"bunx @alvinahmad/ui add button",language:"bash"})})]})}),(0,t.jsxs)(a.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(d,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/button.tsx"}),":"]}),(0,t.jsx)(d,{code:i,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(a.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(a.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(a.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(a.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(a.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(a.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(a.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(d,{code:e,language:"tsx"})}),(0,t.jsx)(a.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(d,{code:n,language:"ts"})}),(0,t.jsx)(a.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(d,{code:r,language:"jsx"})}),(0,t.jsx)(a.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(d,{code:s,language:"js"})})]})]})]})}])},874824,e=>{"use strict";var t=e.i(843476),a=e.i(271645),n=e.i(975157);let r=a.createContext(void 0);function s(){let e=a.useContext(r);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:s,className:i,...o}){let[d,l]=a.useState(e||"");return(0,t.jsx)(r.Provider,{value:{activeTab:d,setActiveTab:l},children:(0,t.jsx)("div",{className:(0,n.cn)("w-full",i),...o,children:s})})},"TabsContent",0,function({value:e,children:a,className:r,...i}){let{activeTab:o}=s(),d=o===e;return d?(0,t.jsx)("div",{role:"tabpanel","data-state":d?"active":"inactive",className:(0,n.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",r),...i,children:a}):null},"TabsList",0,function({children:e,className:a,...r}){return(0,t.jsx)("div",{className:(0,n.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",a),...r,children:e})},"TabsTrigger",0,function({value:e,children:a,className:r,...i}){let{activeTab:o,setActiveTab:d}=s(),l=o===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":l,"data-state":l?"active":"inactive",onClick:()=>d(e),className:(0,n.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",l?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",r),...i,children:a})}])}]);