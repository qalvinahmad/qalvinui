(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},389279,e=>{"use strict";var t=e.i(843476),s=e.i(874824),a=e.i(271645),l=e.i(689664),r=e.i(508734),n=e.i(975157);function o({children:e,className:s,fadeHeight:l=40,fadeColor:r,...d}){let c=a.useRef(null),[i,m]=a.useState(!0),[u,x]=a.useState(!1);return a.useEffect(()=>{let e=c.current;if(!e)return;let t=()=>{let{scrollTop:t,scrollHeight:s,clientHeight:a}=e;m(0===t),x(t+a>=s-1)};return e.addEventListener("scroll",t),t(),()=>e.removeEventListener("scroll",t)},[]),(0,t.jsxs)("div",{className:(0,n.cn)("relative",s),...d,children:[!i&&(0,t.jsx)("div",{className:"absolute top-0 left-0 right-0 z-10 pointer-events-none",style:{height:l,background:r||"linear-gradient(to bottom, var(--background), transparent)"}}),(0,t.jsx)("div",{ref:c,className:"overflow-auto",style:{maxHeight:"400px"},children:e}),!u&&(0,t.jsx)("div",{className:"absolute bottom-0 left-0 right-0 z-10 pointer-events-none",style:{height:l,background:r||"linear-gradient(to top, var(--background), transparent)"}})]})}function d({code:e,language:s="tsx"}){let[n,o]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":n?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:n?(0,t.jsx)(l.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function c(){return(0,t.jsx)(o,{className:"w-full max-w-md",children:(0,t.jsx)("div",{className:"space-y-4 p-4",children:Array.from({length:20}).map((e,s)=>(0,t.jsxs)("div",{className:"rounded-lg border p-4 bg-card",children:[(0,t.jsxs)("h4",{className:"font-medium",children:["Item ",s+1]}),(0,t.jsx)("p",{className:"text-sm text-muted-foreground",children:"This is a scrollable content item. Scroll down to see the fade effect at the edges."})]},s))})})}e.s(["default",0,function(){let e=`import { ScrollFade } from "@/components/ui/scroll-fade"

export function ScrollFadeDemo() {
  return (
    <ScrollFade className="w-full max-w-md">
      <div className="space-y-4 p-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="rounded-lg border p-4">
            <h4 className="font-medium">Item {i + 1}</h4>
            <p className="text-sm text-muted-foreground">
              Scrollable content item.
            </p>
          </div>
        ))}
      </div>
    </ScrollFade>
  )
}`,a=`import { ScrollFade } from "@/components/ui/scroll-fade"
import type { VariantProps } from "class-variance-authority"

// ScrollFade component props type
interface ScrollFadeProps {
  children: React.ReactNode
  fadeHeight?: number
  fadeColor?: string
  className?: string
}

export type { ScrollFadeProps }`,l=`import { ScrollFade } from "@/components/ui/scroll-fade"

function ScrollFadeDemo() {
  return (
    <ScrollFade className="w-full max-w-md">
      <div className="space-y-4 p-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="rounded-lg border p-4">
            <h4 className="font-medium">Item {i + 1}</h4>
            <p className="text-sm text-muted-foreground">
              Scrollable content item.
            </p>
          </div>
        ))}
      </div>
    </ScrollFade>
  )
}

export default ScrollFadeDemo`,r=`// ScrollFade behavior in vanilla JavaScript
const scrollContainer = document.querySelector('[data-slot="scroll-fade"]')

if (scrollContainer) {
  const handleScroll = () => {
    const { scrollTop, scrollHeight, clientHeight } = scrollContainer
    const isAtTop = scrollTop === 0
    const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1
    
    // Update fade visibility
    const topFade = scrollContainer.previousElementSibling
    const bottomFade = scrollContainer.nextElementSibling
    
    if (topFade) topFade.style.display = isAtTop ? 'none' : 'block'
    if (bottomFade) bottomFade.style.display = isAtBottom ? 'none' : 'block'
  }
  
  scrollContainer.addEventListener('scroll', handleScroll)
  handleScroll()
}`,n=`"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ScrollFadeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  fadeHeight?: number
  fadeColor?: string
}

function ScrollFade({ 
  children, 
  className, 
  fadeHeight = 40,
  fadeColor,
  ...props 
}: ScrollFadeProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [isAtTop, setIsAtTop] = React.useState(true)
  const [isAtBottom, setIsAtBottom] = React.useState(false)

  React.useEffect(() => {
    const scrollElement = scrollRef.current
    if (!scrollElement) return

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollElement
      setIsAtTop(scrollTop === 0)
      setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 1)
    }

    scrollElement.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => scrollElement.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={cn("relative", className)} {...props}>
      {!isAtTop && (
        <div 
          className="absolute top-0 left-0 right-0 z-10 pointer-events-none"
          style={{ 
            height: fadeHeight,
            background: fadeColor || "linear-gradient(to bottom, var(--background), transparent)"
          }}
        />
      )}
      
      <div 
        ref={scrollRef}
        className="overflow-auto"
        style={{ maxHeight: "400px" }}
      >
        {children}
      </div>
      
      {!isAtBottom && (
        <div 
          className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          style={{ 
            height: fadeHeight,
            background: fadeColor || "linear-gradient(to top, var(--background), transparent)"
          }}
        />
      )}
    </div>
  )
}

export { ScrollFade }
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Scroll Fade"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"A utility component that adds fade effects at the edges of scrollable content."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(s.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsx)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:(0,t.jsx)(s.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Preview"})})}),(0,t.jsx)(s.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(c,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(s.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(s.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(s.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(s.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(s.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(s.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(s.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(s.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(s.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(s.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(s.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(d,{code:"pnpm dlx @alvinahmad/ui add scroll-fade",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(d,{code:"npx @alvinahmad/ui add scroll-fade",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(d,{code:"npx @alvinahmad/ui add scroll-fade",language:"bash"})}),(0,t.jsx)(s.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(d,{code:"bunx @alvinahmad/ui add scroll-fade",language:"bash"})})]})}),(0,t.jsxs)(s.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(d,{code:"npm i clsx tailwind-merge",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/scroll-fade.tsx"}),":"]}),(0,t.jsx)(d,{code:n,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(s.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(s.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(s.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(s.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(s.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(s.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(s.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(d,{code:e,language:"tsx"})}),(0,t.jsx)(s.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(d,{code:a,language:"ts"})}),(0,t.jsx)(s.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(d,{code:l,language:"jsx"})}),(0,t.jsx)(s.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(d,{code:r,language:"js"})})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"API Reference"}),(0,t.jsx)("div",{className:"rounded-lg border",children:(0,t.jsxs)("table",{className:"w-full",children:[(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{className:"border-b bg-muted/50",children:[(0,t.jsx)("th",{className:"p-3 text-left font-medium",children:"Prop"}),(0,t.jsx)("th",{className:"p-3 text-left font-medium",children:"Type"}),(0,t.jsx)("th",{className:"p-3 text-left font-medium",children:"Default"}),(0,t.jsx)("th",{className:"p-3 text-left font-medium",children:"Description"})]})}),(0,t.jsxs)("tbody",{children:[(0,t.jsxs)("tr",{className:"border-b",children:[(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"children"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"ReactNode"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"-"}),(0,t.jsx)("td",{className:"p-3 text-sm text-muted-foreground",children:"The scrollable content"})]}),(0,t.jsxs)("tr",{className:"border-b",children:[(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"fadeHeight"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"number"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"40"}),(0,t.jsx)("td",{className:"p-3 text-sm text-muted-foreground",children:"Height of the fade effect in pixels"})]}),(0,t.jsxs)("tr",{className:"border-b",children:[(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"fadeColor"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"string"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"auto"}),(0,t.jsx)("td",{className:"p-3 text-sm text-muted-foreground",children:"Custom fade gradient color"})]}),(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"className"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"string"}),(0,t.jsx)("td",{className:"p-3 font-mono text-sm",children:"-"}),(0,t.jsx)("td",{className:"p-3 text-sm text-muted-foreground",children:"Additional CSS classes"})]})]})]})})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Features"}),(0,t.jsxs)("ul",{className:"space-y-2 text-muted-foreground list-disc pl-6",children:[(0,t.jsxs)("li",{children:[(0,t.jsx)("strong",{className:"text-foreground font-semibold",children:"Automatic Detection:"})," Automatically detects scroll position and shows/hides fade effects"]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("strong",{className:"text-foreground font-semibold",children:"Customizable Height:"})," Adjust the height of the fade effect with the ",(0,t.jsx)("code",{className:"bg-muted px-1.5 py-0.5 rounded text-sm",children:"fadeHeight"})," prop"]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("strong",{className:"text-foreground font-semibold",children:"Custom Colors:"})," Use custom gradient colors with the ",(0,t.jsx)("code",{className:"bg-muted px-1.5 py-0.5 rounded text-sm",children:"fadeColor"})," prop"]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("strong",{className:"text-foreground font-semibold",children:"Lightweight:"})," Minimal bundle size with no external dependencies"]})]})]})]})}],389279)},874824,e=>{"use strict";var t=e.i(843476),s=e.i(271645),a=e.i(975157);let l=s.createContext(void 0);function r(){let e=s.useContext(l);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:r,className:n,...o}){let[d,c]=s.useState(e||"");return(0,t.jsx)(l.Provider,{value:{activeTab:d,setActiveTab:c},children:(0,t.jsx)("div",{className:(0,a.cn)("w-full",n),...o,children:r})})},"TabsContent",0,function({value:e,children:s,className:l,...n}){let{activeTab:o}=r(),d=o===e;return d?(0,t.jsx)("div",{role:"tabpanel","data-state":d?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",l),...n,children:s}):null},"TabsList",0,function({children:e,className:s,...l}){return(0,t.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",s),...l,children:e})},"TabsTrigger",0,function({value:e,children:s,className:l,...n}){let{activeTab:o,setActiveTab:d}=r(),c=o===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":c,"data-state":c?"active":"inactive",onClick:()=>d(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",c?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",l),...n,children:s})}])}]);