(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},176699,e=>{"use strict";let t=(0,e.i(456420).default)("minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);e.s(["default",0,t])},61196,e=>{"use strict";var t=e.i(843476),n=e.i(874824),a=e.i(271645),r=e.i(689664),s=e.i(508734),i=Object.defineProperty,o=Object.defineProperties,l=Object.getOwnPropertyDescriptors,u=Object.getOwnPropertySymbols,c=Object.prototype.hasOwnProperty,d=Object.prototype.propertyIsEnumerable,p=(e,t,n)=>t in e?i(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;function m(e){let t=e.getBoundingClientRect().right,n=e;for(;n;){if("visible"!==getComputedStyle(n).overflowX)return n.getBoundingClientRect().left+n.clientLeft+n.clientWidth-t;n=n.parentElement}return document.documentElement.clientWidth-t}var g=a.createContext({}),f=a.forwardRef((e,t)=>{let n;var r,s,i,f,h,{value:x,onChange:j,maxLength:T,textAlign:y="left",pattern:w,placeholder:C,inputMode:N="numeric",onComplete:P,pushPasswordManagerStrategy:S="increase-width",pasteTransformer:O,containerClassName:k,noScriptCSSFallback:I=b,nonce:E,render:M,children:R}=e,A=((e,t)=>{var n={};for(var a in e)c.call(e,a)&&0>t.indexOf(a)&&(n[a]=e[a]);if(null!=e&&u)for(var a of u(e))0>t.indexOf(a)&&d.call(e,a)&&(n[a]=e[a]);return n})(e,["value","onChange","maxLength","textAlign","pattern","placeholder","inputMode","onComplete","pushPasswordManagerStrategy","pasteTransformer","containerClassName","noScriptCSSFallback","nonce","render","children"]);let[D,B]=a.useState("string"==typeof A.defaultValue?A.defaultValue:""),L=null!=x?x:D,W=(n=a.useRef(),a.useEffect(()=>{n.current=L}),n.current),_=a.useCallback(e=>{null==j||j(e),B(e)},[j]),z=a.useMemo(()=>w?"string"==typeof w?new RegExp(w):w:null,[w]),F=a.useRef(null),G=a.useRef(null),H=a.useRef({value:L,onChange:_,isIOS:"u">typeof window&&(null==(s=null==(r=null==window?void 0:window.CSS)?void 0:r.supports)?void 0:s.call(r,"-webkit-touch-callout","none"))}),V=a.useRef({prev:[null==(i=F.current)?void 0:i.selectionStart,null==(f=F.current)?void 0:f.selectionEnd,null==(h=F.current)?void 0:h.selectionDirection]});a.useImperativeHandle(t,()=>F.current,[]),a.useEffect(()=>{let e=F.current,t=G.current;if(!e||!t)return;function n(){if(document.activeElement!==e){X(null),Y(null);return}let t=e.selectionStart,n=e.selectionEnd,a=e.selectionDirection,r=e.maxLength,s=e.value,i=V.current.prev,o=-1,l=-1,u;if(0!==s.length&&null!==t&&null!==n){let a=t===n,c=t===s.length&&s.length<r;if(a&&!c){if(0===t)o=0,l=1,u="forward";else if(t===r)o=t-1,l=t,u="backward";else if(r>1&&s.length>1){let e=0;if(null!==i[0]&&null!==i[1]){u=t<i[1]?"backward":"forward";let n=i[0]===i[1]&&i[0]<r;"backward"!==u||n||(e=-1)}o=e+t,l=e+t+1}}-1!==o&&-1!==l&&o!==l&&e.setSelectionRange(o,l,u)}let c=-1!==o?o:t,d=-1!==l?l:n,p=null!=u?u:a;X(c),Y(d),V.current.prev=[c,d,p]}if(H.current.value!==e.value&&H.current.onChange(e.value),V.current.prev=[e.selectionStart,e.selectionEnd,e.selectionDirection],document.addEventListener("selectionchange",n,{capture:!0}),n(),document.activeElement===e&&K(!0),!document.getElementById("input-otp-style")){let e=document.createElement("style");if(e.id="input-otp-style",E&&e.setAttribute("nonce",E),document.head.appendChild(e),e.sheet){let t="background: transparent !important; color: transparent !important; border-color: transparent !important; opacity: 0 !important; box-shadow: none !important; -webkit-box-shadow: none !important; -webkit-text-fill-color: transparent !important;";v(e.sheet,"[data-input-otp]::selection { background: transparent !important; color: transparent !important; }"),v(e.sheet,`[data-input-otp]:autofill { ${t} }`),v(e.sheet,`[data-input-otp]:-webkit-autofill { ${t} }`),v(e.sheet,"@supports (-webkit-touch-callout: none) { [data-input-otp] { letter-spacing: -.6em !important; font-weight: 100 !important; font-stretch: ultra-condensed; font-optical-sizing: none !important; left: -1px !important; right: 1px !important; } }"),v(e.sheet,"[data-input-otp] + * { pointer-events: all !important; }")}}let a=()=>{t&&t.style.setProperty("--root-height",`${e.clientHeight}px`)};a();let r="u"<typeof ResizeObserver?null:new ResizeObserver(a);return null==r||r.observe(e),()=>{document.removeEventListener("selectionchange",n,{capture:!0}),null==r||r.disconnect()}},[]);let[U,$]=a.useState(!1),[q,K]=a.useState(!1),[J,X]=a.useState(null),[Q,Y]=a.useState(null);a.useEffect(()=>{var e;let t=[setTimeout(e=()=>{var e,t,n,a;null==(e=F.current)||e.dispatchEvent(new Event("input"));let r=null==(t=F.current)?void 0:t.selectionStart,s=null==(n=F.current)?void 0:n.selectionEnd,i=null==(a=F.current)?void 0:a.selectionDirection;null!==r&&null!==s&&(X(r),Y(s),V.current.prev=[r,s,i])},0),setTimeout(e,10),setTimeout(e,50)];return()=>{t.forEach(e=>clearTimeout(e))}},[L,q]),a.useEffect(()=>{void 0!==W&&L!==W&&W.length<T&&L.length===T&&(null==P||P(L))},[T,P,W,L]);let Z=function({containerRef:e,inputRef:t,pushPasswordManagerStrategy:n,isFocused:r}){let[s,i]=a.useState(!1),[o,l]=a.useState(!1),[u,c]=a.useState(!1),d=a.useMemo(()=>"none"!==n&&("increase-width"===n||"experimental-no-flickering"===n)&&s&&o,[s,o,n]),p=a.useCallback(()=>{let a=e.current,r=t.current;if(!a||!r||u||"none"===n)return;let s=a.getBoundingClientRect().left+a.offsetWidth,o=a.getBoundingClientRect().top+a.offsetHeight/2;0===document.querySelectorAll('[data-lastpass-icon-root],com-1password-button,[data-dashlanecreated],[style$="2147483647 !important;"]').length&&document.elementFromPoint(s-18,o)===a||(l(m(a)>=40),i(!0),c(!0))},[e,t,u,n]);return a.useEffect(()=>{let t=e.current;if(!t||"none"===n)return;function a(){l(m(t)>=40)}a();let r=setInterval(a,1e3);return()=>{clearInterval(r)}},[e,n]),a.useEffect(()=>{let e=r||document.activeElement===t.current;if("none"===n||!e)return;let a=setTimeout(p,0),s=setTimeout(p,2e3),i=setTimeout(p,5e3),o=setTimeout(()=>{c(!0)},6e3);return()=>{clearTimeout(a),clearTimeout(s),clearTimeout(i),clearTimeout(o)}},[t,r,n,p]),{hasPWMBadge:s,willPushPWMBadge:d,PWM_BADGE_SPACE_WIDTH:"40px"}}({containerRef:G,inputRef:F,pushPasswordManagerStrategy:S,isFocused:q}),ee=a.useCallback(e=>{let t=e.currentTarget.value.slice(0,T);t.length>0&&z&&!z.test(t)?e.preventDefault():("string"==typeof W&&t.length<W.length&&document.dispatchEvent(new Event("selectionchange")),_(t))},[T,_,W,z]),et=a.useCallback(()=>{var e;if(F.current){let t=Math.min(F.current.value.length,T-1),n=F.current.value.length;null==(e=F.current)||e.setSelectionRange(t,n),X(t),Y(n)}K(!0)},[T]),en=a.useCallback(e=>{var t,n;let a=F.current;if(!O&&(!H.current.isIOS||!e.clipboardData||!a))return;let r=e.clipboardData.getData("text/plain"),s=O?O(r):r;e.preventDefault();let i=null==(t=F.current)?void 0:t.selectionStart,o=null==(n=F.current)?void 0:n.selectionEnd,l=(i!==o?L.slice(0,i)+s+L.slice(o):L.slice(0,i)+s+L.slice(i)).slice(0,T);if(l.length>0&&z&&!z.test(l))return;a.value=l,_(l);let u=Math.min(l.length,T-1),c=l.length;a.setSelectionRange(u,c),X(u),Y(c)},[T,_,O,z,L]),ea=a.useMemo(()=>({position:"relative",cursor:A.disabled?"default":"text",userSelect:"none",WebkitUserSelect:"none",pointerEvents:"none"}),[A.disabled]),er=a.useMemo(()=>({position:"absolute",inset:0,width:Z.willPushPWMBadge?`calc(100% + ${Z.PWM_BADGE_SPACE_WIDTH})`:"100%",clipPath:Z.willPushPWMBadge?`inset(0 ${Z.PWM_BADGE_SPACE_WIDTH} 0 0)`:void 0,height:"100%",display:"flex",textAlign:y,opacity:"1",color:"transparent",pointerEvents:"all",background:"transparent",caretColor:"transparent",border:"0 solid transparent",outline:"0 solid transparent",boxShadow:"none",lineHeight:"1",letterSpacing:"-.5em",fontSize:"var(--root-height, 16px)",fontFamily:"monospace",fontVariantNumeric:"tabular-nums"}),[Z.PWM_BADGE_SPACE_WIDTH,Z.willPushPWMBadge,y]),es=a.useMemo(()=>{var e;return a.createElement("input",o(((e,t)=>{for(var n in t||(t={}))c.call(t,n)&&p(e,n,t[n]);if(u)for(var n of u(t))d.call(t,n)&&p(e,n,t[n]);return e})({autoComplete:A.autoComplete||"one-time-code"},A),l({"data-input-otp":!0,"data-input-otp-placeholder-shown":0===L.length||void 0,"data-input-otp-mss":J,"data-input-otp-mse":Q,inputMode:N,pattern:null==z?void 0:z.source,"aria-placeholder":C,style:er,maxLength:T,value:L,ref:F,spellCheck:null!=(e=A.spellCheck)&&e,onPaste:e=>{var t;en(e),null==(t=A.onPaste)||t.call(A,e)},onChange:ee,onMouseOver:e=>{var t;$(!0),null==(t=A.onMouseOver)||t.call(A,e)},onMouseLeave:e=>{var t;$(!1),null==(t=A.onMouseLeave)||t.call(A,e)},onFocus:e=>{var t;et(),null==(t=A.onFocus)||t.call(A,e)},onBlur:e=>{var t;K(!1),null==(t=A.onBlur)||t.call(A,e)}})))},[ee,et,en,N,er,T,Q,J,C,A,null==z?void 0:z.source,L]),ei=a.useMemo(()=>({slots:Array.from({length:T}).map((e,t)=>{var n;let a=q&&null!==J&&null!==Q&&(J===Q&&t===J||t>=J&&t<Q),r=void 0!==L[t]?L[t]:null;return{char:r,placeholderChar:void 0!==L[0]?null:null!=(n=null==C?void 0:C[t])?n:null,isActive:a,hasFakeCaret:a&&null===r}}),isFocused:q,isHovering:!A.disabled&&U}),[q,U,T,Q,J,C,A.disabled,L]),eo=a.useMemo(()=>M?M(ei):a.createElement(g.Provider,{value:ei},R),[R,ei,M]);return a.createElement(a.Fragment,null,null!==I&&a.createElement("noscript",null,a.createElement("style",null,I)),a.createElement("div",{ref:G,"data-input-otp-container":!0,translate:"no",style:ea,className:k},eo,a.createElement("div",{style:{position:"absolute",inset:0,pointerEvents:"none"}},es)))});function v(e,t){try{e.insertRule(t)}catch(e){console.warn("input-otp could not insert CSS rule:",t)}}f.displayName="Input";var b=`
[data-input-otp] {
  --nojs-bg: white !important;
  --nojs-fg: black !important;

  background-color: var(--nojs-bg) !important;
  color: var(--nojs-fg) !important;
  caret-color: var(--nojs-fg) !important;
  letter-spacing: .25em !important;
  text-align: center !important;
  border: 1px solid var(--nojs-fg) !important;
  border-radius: 4px !important;
  width: 100% !important;
}
@media (prefers-color-scheme: dark) {
  [data-input-otp] {
    --nojs-bg: black !important;
    --nojs-fg: white !important;
  }
}`,h=e.i(975157),x=e.i(176699),x=x;function j({className:e,containerClassName:n,...a}){return(0,t.jsx)(f,{"data-slot":"input-otp",containerClassName:(0,h.cn)("cn-input-otp flex items-center has-disabled:opacity-50",n),spellCheck:!1,className:(0,h.cn)("disabled:cursor-not-allowed",e),...a})}function T({className:e,...n}){return(0,t.jsx)("div",{"data-slot":"input-otp-group",className:(0,h.cn)("flex items-center rounded-lg has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",e),...n})}function y({index:e,className:n,...r}){let s=a.useContext(g),{char:i,hasFakeCaret:o,isActive:l}=s?.slots[e]??{};return(0,t.jsxs)("div",{"data-slot":"input-otp-slot","data-active":l,className:(0,h.cn)("relative flex size-8 items-center justify-center border-y border-r border-input text-sm transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",n),...r,children:[i,o&&(0,t.jsx)("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center",children:(0,t.jsx)("div",{className:"h-4 w-px animate-caret-blink bg-foreground duration-1000"})})]})}function w({...e}){return(0,t.jsx)("div",{"data-slot":"input-otp-separator",className:"flex items-center [&_svg:not([class*='size-'])]:size-4",role:"separator",...e,children:(0,t.jsx)(x.default,{})})}function C({code:e,language:n="tsx"}){let[i,o]=(0,a.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),o(!0),setTimeout(()=>o(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,t.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}function N(){let[e,n]=(0,a.useState)("428901");return(0,t.jsxs)(j,{maxLength:6,value:e,onChange:n,children:[(0,t.jsxs)(T,{children:[(0,t.jsx)(y,{index:0}),(0,t.jsx)(y,{index:1}),(0,t.jsx)(y,{index:2})]}),(0,t.jsx)(w,{}),(0,t.jsxs)(T,{children:[(0,t.jsx)(y,{index:3}),(0,t.jsx)(y,{index:4}),(0,t.jsx)(y,{index:5})]})]})}e.s(["default",0,function(){let e=`import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export function InputOTPDemo() {
  return (
    <InputOTP maxLength={4}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  )
}`,a=`// Types & Utility Definition for Input OTP
import { type VariantProps } from "class-variance-authority";

export interface inputotpConfig {
  disabled?: boolean;
  className?: string;
  onAction?: (event: CustomEvent) => void;
}

export type inputotpState = "idle" | "loading" | "success" | "error";

export function handleinputotpState(state: inputotpState): boolean {
  return state === "success";
}`,r=`import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export function InputOTPDemo() {
  return (
    <InputOTP maxLength={4}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  )
}`,s=`// Vanilla JavaScript Helper for Input OTP
export const defaultinputotpConfig = {
  disabled: false,
  className: "",
  onAction: (event) => {
    console.log("Input OTP action triggered", event);
  },
};

export function checkinputotpReady(config = defaultinputotpConfig) {
  return !config.disabled;
}`,i=`"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"

import { cn } from "@/lib/utils"
import { MinusIcon } from "lucide-react"

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center rounded-lg has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-8 items-center justify-center border-y border-r border-input text-sm transition-all outline-none first:rounded-l-lg first:border-l last:rounded-r-lg aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <MinusIcon
      />
    </div>
  )
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
`;return(0,t.jsxs)("div",{className:"mx-auto w-full min-w-0 max-w-3xl space-y-10",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("h1",{className:"text-4xl font-bold tracking-tight",children:"Input OTP"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Accessible one-time password component with copy paste support."})]}),(0,t.jsx)("div",{className:"space-y-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"base",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"base",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Base UI"}),(0,t.jsx)(n.TabsTrigger,{value:"react-aria",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"React Aria"}),(0,t.jsx)(n.TabsTrigger,{value:"radix",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"Radix UI"})]})}),(0,t.jsx)(n.TabsContent,{value:"base",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(N,{})})}),(0,t.jsx)(n.TabsContent,{value:"react-aria",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(N,{})})}),(0,t.jsx)(n.TabsContent,{value:"radix",className:"mt-6 border rounded-lg overflow-hidden",children:(0,t.jsx)("div",{className:"flex min-h-[350px] w-full items-center justify-center p-10 bg-background",children:(0,t.jsx)(N,{})})})]})}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Installation"}),(0,t.jsxs)(n.Tabs,{defaultValue:"command",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"command",children:"Command"}),(0,t.jsx)(n.TabsTrigger,{value:"manual",children:"Manual"})]}),(0,t.jsx)(n.TabsContent,{value:"command",className:"mt-4",children:(0,t.jsxs)(n.Tabs,{defaultValue:"pnpm",className:"w-full",children:[(0,t.jsx)("div",{className:"border-b",children:(0,t.jsxs)(n.TabsList,{className:"bg-transparent p-0 justify-start w-full gap-6",children:[(0,t.jsx)(n.TabsTrigger,{value:"pnpm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"pnpm"}),(0,t.jsx)(n.TabsTrigger,{value:"npm",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"npm"}),(0,t.jsx)(n.TabsTrigger,{value:"yarn",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"yarn"}),(0,t.jsx)(n.TabsTrigger,{value:"bun",className:"rounded-none border-b-2 border-transparent data-[state=active]:border-foreground bg-transparent px-0 pb-3 pt-2 font-semibold shadow-none",children:"bun"})]})}),(0,t.jsx)(n.TabsContent,{value:"pnpm",className:"mt-4",children:(0,t.jsx)(C,{code:"pnpm dlx @alvinahmad/ui add input-otp",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"npm",className:"mt-4",children:(0,t.jsx)(C,{code:"npx @alvinahmad/ui add input-otp",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"yarn",className:"mt-4",children:(0,t.jsx)(C,{code:"npx @alvinahmad/ui add input-otp",language:"bash"})}),(0,t.jsx)(n.TabsContent,{value:"bun",className:"mt-4",children:(0,t.jsx)(C,{code:"bunx @alvinahmad/ui add input-otp",language:"bash"})})]})}),(0,t.jsxs)(n.TabsContent,{value:"manual",className:"mt-6 space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("p",{className:"text-xs font-semibold text-foreground",children:"1. Install the required dependencies:"}),(0,t.jsx)(C,{code:"npm i input-otp @base-ui/react clsx tailwind-merge",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("p",{className:"text-xs font-semibold text-foreground",children:["2. Copy and paste the following code into ",(0,t.jsx)("code",{className:"rounded bg-muted px-1.5 py-0.5 font-mono text-xs",children:"components/ui/input-otp.tsx"}),":"]}),(0,t.jsx)(C,{code:i,language:"tsx"})]})]})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Usage"}),(0,t.jsxs)(n.Tabs,{defaultValue:"tsx",className:"w-full",children:[(0,t.jsxs)(n.TabsList,{className:"bg-muted p-1",children:[(0,t.jsx)(n.TabsTrigger,{value:"tsx",children:".tsx"}),(0,t.jsx)(n.TabsTrigger,{value:"ts",children:".ts"}),(0,t.jsx)(n.TabsTrigger,{value:"jsx",children:".jsx"}),(0,t.jsx)(n.TabsTrigger,{value:"js",children:".js"})]}),(0,t.jsx)(n.TabsContent,{value:"tsx",className:"mt-4",children:(0,t.jsx)(C,{code:e,language:"tsx"})}),(0,t.jsx)(n.TabsContent,{value:"ts",className:"mt-4",children:(0,t.jsx)(C,{code:a,language:"ts"})}),(0,t.jsx)(n.TabsContent,{value:"jsx",className:"mt-4",children:(0,t.jsx)(C,{code:r,language:"jsx"})}),(0,t.jsx)(n.TabsContent,{value:"js",className:"mt-4",children:(0,t.jsx)(C,{code:s,language:"js"})})]})]})]})}],61196)},874824,e=>{"use strict";var t=e.i(843476),n=e.i(271645),a=e.i(975157);let r=n.createContext(void 0);function s(){let e=n.useContext(r);if(!e)throw Error("Tabs components must be used within a Tabs provider");return e}e.s(["Tabs",0,function({defaultValue:e,children:s,className:i,...o}){let[l,u]=n.useState(e||"");return(0,t.jsx)(r.Provider,{value:{activeTab:l,setActiveTab:u},children:(0,t.jsx)("div",{className:(0,a.cn)("w-full",i),...o,children:s})})},"TabsContent",0,function({value:e,children:n,className:r,...i}){let{activeTab:o}=s(),l=o===e;return l?(0,t.jsx)("div",{role:"tabpanel","data-state":l?"active":"inactive",className:(0,a.cn)("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 animate-in fade-in-50 duration-200",r),...i,children:n}):null},"TabsList",0,function({children:e,className:n,...r}){return(0,t.jsx)("div",{className:(0,a.cn)("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",n),...r,children:e})},"TabsTrigger",0,function({value:e,children:n,className:r,...i}){let{activeTab:o,setActiveTab:l}=s(),u=o===e;return(0,t.jsx)("button",{type:"button",role:"tab","aria-selected":u,"data-state":u?"active":"inactive",onClick:()=>l(e),className:(0,a.cn)("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",u?"bg-background text-foreground shadow-xs font-semibold data-[state=active]:border-foreground":"text-muted-foreground hover:text-foreground hover:bg-muted/50",r),...i,children:n})}])}]);