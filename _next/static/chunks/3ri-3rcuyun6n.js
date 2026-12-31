(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,874785,e=>{"use strict";var t=e.i(843476),n=e.i(874824),o=e.i(271645),a=e.i(689664),r=e.i(508734);e.s([],340250),e.i(340250);var s=e.i(883977),i=e.i(239613),u=e.i(451512),c=e.i(978921),d=e.i(574735),l=e.i(108868),m=e.i(439957),x=e.i(647554),p=e.i(157940),g=e.i(552245),f=e.i(675606),b=e.i(405005),v=e.i(56434),h=e.i(785545);let C=o.forwardRef(function(e,t){let{render:n,className:a,style:r,...s}=e,{setAnchor:u,actionsRef:C,internalBackdropRef:M,backdropRef:j,positionerRef:N,allowMouseUpTriggerRef:P,initialCursorPointRef:T,rootId:R}=(0,i.useContextMenuRootContext)(!1),{store:I}=(0,c.useMenuRootContext)(!1),y=I.useState("open"),k=I.useState("disabled"),w=o.useRef(null),S=o.useRef(null),O=(0,m.useTimeout)(),z=(0,m.useTimeout)(),G=o.useRef(!1),_=o.useRef(null);function E(e,t,n){let o=n.type.startsWith("touch");T.current={x:e,y:t},u({getBoundingClientRect:()=>DOMRect.fromRect({width:10*!!o,height:10*!!o,x:e,y:t})}),G.current=!1,C.current?.setOpen(!0,(0,f.createChangeEventDetails)(v.REASONS.triggerPress,n)),z.start(500,()=>{G.current=!0})}function L(){O.clear(),S.current=null}return o.useEffect(()=>()=>{_.current?.abort()},[]),o.useEffect(()=>{let e=(0,l.ownerDocument)(w.current);return(0,d.addEventListener)(e,"contextmenu",function(e){if(k)return;let t=(0,x.getTarget)(e);((0,x.contains)(w.current,t)||(0,x.contains)(M.current,t)||(0,x.contains)(j.current,t))&&e.preventDefault()})},[j,k,M]),(0,g.useRenderElement)("div",e,{state:{open:y},ref:[w,t],props:[{onContextMenu:function(e){if(k)return;P.current=!0,(0,p.stopEvent)(e),E(e.clientX,e.clientY,e.nativeEvent);let t=(0,l.ownerDocument)(w.current);_.current?.abort();let n=new AbortController;_.current=n,t.addEventListener("mouseup",e=>{if(P.current=!1,!G.current)return;z.clear(),G.current=!1;let t=(0,x.getTarget)(e);(0,x.contains)(N.current,t)||R&&t&&(0,h.findRootOwnerId)(t)===R||C.current?.setOpen(!1,(0,f.createChangeEventDetails)(v.REASONS.cancelOpen,e))},{once:!0,signal:n.signal})},onTouchStart:function(e){if(k||(P.current=!1,1!==e.touches.length))return void L();e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};S.current=n,O.start(500,()=>{E(n.x,n.y,e.nativeEvent)})},onTouchMove:function(e){if(1!==e.touches.length)return void L();if(O.isStarted()&&S.current){let t=e.touches[0],n=Math.abs(t.clientX-S.current.x),o=Math.abs(t.clientY-S.current.y);(n>10||o>10)&&L()}},onTouchEnd:L,onTouchCancel:L,style:{WebkitTouchCallout:"none"}},s],stateAttributesMapping:b.pressableTriggerOpenStateMapping})});var M=e.i(389554),j=e.i(219712),N=e.i(82264),P=e.i(764270),T=e.i(382370),R=e.i(181194),I=e.i(801545),y=e.i(91384),k=e.i(685996),w=e.i(371714),S=e.i(858307),O=e.i(862050),z=e.i(282593),G=e.i(105953),_=e.i(277450),E=e.i(583336),L=e.i(652225);e.s(["Arrow",()=>T.MenuArrow,"Backdrop",()=>M.MenuBackdrop,"CheckboxItem",()=>k.MenuCheckboxItem,"CheckboxItemIndicator",()=>w.MenuCheckboxItemIndicator,"Group",()=>R.MenuGroup,"GroupLabel",()=>I.MenuGroupLabel,"Item",()=>y.MenuItem,"LinkItem",()=>S.MenuLinkItem,"Popup",()=>P.MenuPopup,"Portal",()=>j.MenuPortal,"Positioner",()=>N.MenuPositioner,"RadioGroup",()=>O.MenuRadioGroup,"RadioItem",()=>z.MenuRadioItem,"RadioItemIndicator",()=>G.MenuRadioItemIndicator,"Root",0,function(e){let[n,a]=o.useState({getBoundingClientRect:()=>DOMRect.fromRect({width:0,height:0,x:0,y:0})}),r=o.useRef(null),d=o.useRef(null),l=o.useRef(null),m=o.useRef(null),x=o.useRef(!0),p=o.useRef(null),g=(0,s.useId)(),f=o.useMemo(()=>({anchor:n,setAnchor:a,actionsRef:l,backdropRef:r,internalBackdropRef:d,positionerRef:m,allowMouseUpTriggerRef:x,initialCursorPointRef:p,rootId:g}),[n,g]);return(0,t.jsx)(i.ContextMenuRootContext.Provider,{value:f,children:(0,t.jsx)(c.MenuRootContext.Provider,{value:void 0,children:(0,t.jsx)(u.Menu.Root,{...e})})})},"Separator",()=>L.Separator,"SubmenuRoot",()=>_.MenuSubmenuRoot,"SubmenuTrigger",()=>E.MenuSubmenuTrigger,"Trigger",0,C],422329);var D=e.i(422329),D=D,A=e.i(975157);function B({...e}){return(0,t.jsx)(D.Root,{"data-slot":"context-menu",...e})}function U({className:e,...n}){return(0,t.jsx)(D.Trigger,{"data-slot":"context-menu-trigger",className:(0,A.cn)("select-none",e),...n})}function V({className:e,align:n="start",alignOffset:o=4,side:a="right",sideOffset:r=0,...s}){return(0,t.jsx)(D.Portal,{children:(0,t.jsx)(D.Positioner,{className:"isolate z-50 outline-none",align:n,alignOffset:o,side:a,sideOffset:r,children:(0,t.jsx)(D.Popup,{"data-slot":"context-menu-content",className:(0,A.cn)("z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",e),...s})})})}function X({className:e,inset:n,variant:o="default",...a}){return(0,t.jsx)(D.Item,{"data-slot":"context-menu-item","data-inset":n,"data-variant":o,className:(0,A.cn)("group/context-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 focus:*:[svg]:text-accent-foreground data-[variant=destructive]:*:[svg]:text-destructive",e),...a})}function Y({className:e,...n}){return(0,t.jsx)(D.Separator,{"data-slot":"context-menu-separator",className:(0,A.cn)("-mx-1 my-1 h-px bg-border",e),...n})}function K({className:e,...n}){return(0,t.jsx)("span",{"data-slot":"context-menu-shortcut",className:(0,A.cn)("ml-auto text-xs tracking-widest text-muted-foreground group-focus/context-menu-item:text-accent-foreground",e),...n})}function W({code:e,language:n="tsx"}){let[s,i]=(0,o.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),2e3)},"aria-label":s?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:s?(0,t.jsx)(a.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(r.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function q(){return(0,t.jsxs)(B,{children:[(0,t.jsx)(U,{className:"flex h-[150px] w-[300px] items-center justify-center rounded-xl border border-dashed text-sm font-medium bg-card",children:"Right click here"}),(0,t.jsxs)(V,{className:"w-56",children:[(0,t.jsxs)(X,{inset:!0,children:["Back",(0,t.jsx)(K,{children:"⌘["})]}),(0,t.jsxs)(X,{inset:!0,disabled:!0,children:["Forward",(0,t.jsx)(K,{children:"⌘]"})]}),(0,t.jsxs)(X,{inset:!0,children:["Reload",(0,t.jsx)(K,{children:"⌘R"})]}),(0,t.jsx)(Y,{}),(0,t.jsxs)(X,{inset:!0,children:["Bookmark Page",(0,t.jsx)(K,{children:"⌘D"})]})]})]})}e.i(746336),e.i(593698),e.s(["default",0,function(){let e=`import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>Right click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Back</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,o=`// Types & Utility Definition for Context Menu
import { type VariantProps } from "class-variance-authority";

export interface contextmenuConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type contextmenuState = "idle" | "loading" | "success" | "error";

export function handlecontextmenuState(state: contextmenuState): boolean {
  return state === "success";
}`,a=`import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>Right click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Back</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,r=`// Vanilla JavaScript Helper for Context Menu
export const defaultcontextmenuConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Context Menu action triggered", event);
  },
};

export function checkcontextmenuReady(config = defaultcontextmenuConfig) {
  return !config.disabled;
}`,s=`"use client"

import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu"

import { cn } from "@/lib/utils"
import { ChevronRightIcon, CheckIcon } from "lucide-react"

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuPortal({ ...props }: ContextMenuPrimitive.Portal.Props) {
  return (
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  )
}

function ContextMenuTrigger({
  className,
  ...props
}: ContextMenuPrimitive.Trigger.Props) {
  return (
    <ContextMenuPrimitive.Trigger
      data-slot="context-menu-trigger"
      className={cn("select-none", className)}
      {...props}
    />
  )
}

function ContextMenuContent({
  className,
  align = "start",
  alignOffset = 4,
  side = "right",
  sideOffset = 0,
  ...props
}: ContextMenuPrimitive.Popup.Props &
  Pick<
    ContextMenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
      >
        <ContextMenuPrimitive.Popup
          data-slot="context-menu-content"
          className={cn("z-50 max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className )}
          {...props}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuGroup({ ...props }: ContextMenuPrimitive.Group.Props) {
  return (
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  )
}

function ContextMenuLabel({
  className,
  inset,
  ...props
}: ContextMenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.GroupLabel
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        "px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: ContextMenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "group/context-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 focus:*:[svg]:text-accent-foreground data-[variant=destructive]:*:[svg]:text-destructive",
        className
      )}
      {...props}
    />
  )
}

function ContextMenuSub({ ...props }: ContextMenuPrimitive.SubmenuRoot.Props) {
  return (
    <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
  )
}

function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: ContextMenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

function ContextMenuSubContent({
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      className="shadow-lg"
      side="right"
      {...props}
    />
  )
}

function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: ContextMenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute right-2">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <CheckIcon
          />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioGroup({
  ...props
}: ContextMenuPrimitive.RadioGroup.Props) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

function ContextMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: ContextMenuPrimitive.RadioItem.Props & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      data-inset={inset}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className="pointer-events-none absolute right-2">
        <ContextMenuPrimitive.RadioItemIndicator>
          <CheckIcon
          />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuSeparator({
  className,
  ...props
}: ContextMenuPrimitive.Separator.Props) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="context-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-focus/context-menu-item:text-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
}
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Context Menu"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Displays a menu located at the pointer, triggered by a right click or long press."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(n.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(n.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(n.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(q,{})})}),(0,t.jsx)(n.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(q,{})})}),(0,t.jsx)(n.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(q,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(n.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(n.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(n.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(n.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(n.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(n.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(n.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(W,{code:"pnpm dlx @alvinahmad/ui add context-menu",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(W,{code:"npx @alvinahmad/ui add context-menu",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(W,{code:"npx @alvinahmad/ui add context-menu",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(W,{code:"bunx @alvinahmad/ui add context-menu",language:"bash"})})]})}),(0,t.jsxs)(n.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(W,{code:"npm i @base-ui/react clsx tailwind-merge class-variance-authority lucide-react",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/context-menu.tsx"}),":"]}),(0,t.jsx)(W,{code:s,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(n.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(n.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(n.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(n.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(n.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(W,{code:e,language:"tsx"})}),(0,t.jsx)(n.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(W,{code:o,language:"ts"})}),(0,t.jsx)(n.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(W,{code:a,language:"jsx"})}),(0,t.jsx)(n.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(W,{code:r,language:"js"})})]})]})]})}],874785)}]);