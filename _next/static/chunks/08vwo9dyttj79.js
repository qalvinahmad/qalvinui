(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,689664,643957,e=>{"use strict";let t=(0,e.i(456420).default)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);e.s(["default",0,t],643957),e.s(["Check",0,t],689664)},26495,e=>{"use strict";let t=(0,e.i(456420).default)("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);e.s(["default",0,t])},716327,e=>{"use strict";var t=e.i(26495);e.s(["ChevronDown",()=>t.default])},508734,526347,e=>{"use strict";let t=(0,e.i(456420).default)("copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);e.s(["default",0,t],526347),e.s(["Copy",0,t],508734)},13285,e=>{"use strict";let t=(0,e.i(456420).default)("layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);e.s(["Layers",0,t],13285)},663992,e=>{"use strict";var t=e.i(843476),s=e.i(271645),r=e.i(689664),i=e.i(508734),l=e.i(13285),o=e.i(256302),n=e.i(975157);function d({code:e,language:l="tsx"}){let[o,n]=(0,s.useState)(!1);return(0,t.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,t.jsx)("div",{className:"absolute right-4 top-4",children:(0,t.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),n(!0),setTimeout(()=>n(!1),2e3)},"aria-label":o?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:o?(0,t.jsx)(r.Check,{className:"h-4 w-4 text-emerald-500"}):(0,t.jsx)(i.Copy,{className:"h-4 w-4"})})}),(0,t.jsx)("pre",{className:"overflow-x-auto",children:(0,t.jsx)("code",{className:"text-foreground/80",children:e})})]})}e.s(["default",0,function(){let[e,r]=(0,s.useState)("preview"),[i,a]=(0,s.useState)("tsx"),c=`"use client";

import { StickySlides } from "@/components/ui/sticky-slides";

export function StickySlidesDemo() {
  return (
    <StickySlides
      slideHeightClass="h-screen"
      showIndicators={true}
    />
  );
}`,x=`"use client";

import React from "react";
import { StickySlides } from "@/components/ui/sticky-slides";

export function StickySlidesDemo() {
  return (
    <StickySlides
      slideHeightClass="h-screen"
      showIndicators={true}
    />
  );
}`,m=`// TypeScript Slide Definition & HTML Generator
export interface SlideData {
  title: string;
  subtitle?: string;
  bgGradient: string;
  textColor?: string;
}

export const slides: SlideData[] = [
  {
    title: "The First slide",
    subtitle: "Scroll Down for next slide",
    bgGradient: "from-green-200 to-blue-200",
    textColor: "text-slate-900"
  },
  {
    title: "The Second slide",
    subtitle: "Scroll Down for next slide",
    bgGradient: "from-indigo-800 to-purple-800",
    textColor: "text-white"
  },
  {
    title: "The Third slide",
    subtitle: "Scroll Down",
    bgGradient: "from-purple-800 to-pink-800",
    textColor: "text-white"
  },
  {
    title: "The Fourth slide",
    bgGradient: "from-blue-200 to-indigo-100",
    textColor: "text-slate-900"
  }
];`,h=`<!-- Vanilla HTML + Tailwind CSS -->
<div class="relative">
  <div class="sticky top-0 h-screen flex flex-col items-center justify-center bg-gradient-to-b from-green-200 to-blue-200 text-slate-900">
    <h2 class="text-4xl font-bold">The First slide</h2>
    <p class="mt-2">Scroll Down for next slide</p>
  </div>
  <div class="sticky top-0 h-screen flex flex-col items-center justify-center bg-gradient-to-b from-indigo-800 to-purple-800 text-white">
    <h2 class="text-4xl font-bold">The Second slide</h2>
    <p class="mt-2">Scroll Down for next slide</p>
  </div>
  <div class="sticky top-0 h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-800 to-pink-800 text-white">
    <h2 class="text-4xl font-bold">The Third slide</h2>
    <p class="mt-2">Scroll Down</p>
  </div>
  <div class="sticky top-0 h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-200 to-indigo-100 text-black">
    <h2 class="text-4xl font-bold">The Fourth slide</h2>
  </div>
</div>

<script src="https://cdn.tailwindcss.com"></script>`;return(0,t.jsxs)("div",{className:"space-y-10 max-w-4xl",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("span",{className:"px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20",children:"Scroll Effects"}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground font-mono",children:"ui/sticky-slides"})]}),(0,t.jsx)("h1",{className:"text-3xl font-bold tracking-tight",children:"Sticky Full Page Slides"}),(0,t.jsx)("p",{className:"text-lg text-muted-foreground",children:"Full-viewport scroll-driven presentation slides using pure CSS sticky stacking contexts with smooth gradient transitions. Available in .tsx, .jsx, .ts, and .js formats."})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b pb-2",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("button",{onClick:()=>r("preview"),className:`px-3 py-1 text-sm font-medium border-b-2 transition-colors cursor-pointer ${"preview"===e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>r("code"),className:`px-3 py-1 text-sm font-medium border-b-2 transition-colors cursor-pointer ${"code"===e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),"code"===e&&(0,t.jsx)("div",{className:"flex items-center gap-1 bg-muted p-1 rounded-lg text-xs",children:["tsx","jsx","ts","js"].map(e=>(0,t.jsxs)("button",{onClick:()=>a(e),className:(0,n.cn)("px-2.5 py-0.5 rounded-md font-mono transition-all cursor-pointer",i===e?"bg-background text-foreground font-semibold shadow-xs":"text-muted-foreground hover:text-foreground"),children:[".",e]},e))})]}),"preview"===e?(0,t.jsxs)("div",{className:"rounded-2xl border p-4 sm:p-6 bg-card/40 space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between text-xs text-muted-foreground px-2",children:[(0,t.jsxs)("span",{className:"flex items-center gap-1.5 font-medium",children:[(0,t.jsx)(l.Layers,{className:"w-3.5 h-3.5 text-primary"})," Scroll container below to see sticky stacking"]}),(0,t.jsx)("span",{className:"font-mono text-[11px] hidden sm:inline",children:"CSS position: sticky; top: 0"})]}),(0,t.jsx)("div",{className:"h-[460px] overflow-y-auto no-scrollbar rounded-2xl border border-border/80 relative shadow-inner scroll-smooth",children:(0,t.jsx)(o.StickySlides,{slideHeightClass:"h-[460px]",showIndicators:!1})})]}):(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between text-xs text-muted-foreground",children:[(0,t.jsxs)("span",{children:["Showing: ",(0,t.jsxs)("strong",{children:["sticky-slides.",i]})]}),(0,t.jsxs)("span",{className:"font-mono text-[11px]",children:["Format: ",i.toUpperCase()]})]}),(0,t.jsx)(d,{code:(()=>{switch(i){case"tsx":return c;case"jsx":return x;case"ts":return m;case"js":return h}})(),language:"js"===i?"html":"tsx"})]})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-xl font-bold tracking-tight",children:"Installation"}),(0,t.jsx)(d,{code:"npx @alvinahmad/qalvinui add sticky-slides",language:"bash"})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsx)("h2",{className:"text-xl font-bold tracking-tight",children:"Props Reference"}),(0,t.jsx)("div",{className:"rounded-xl border overflow-x-auto",children:(0,t.jsxs)("table",{className:"w-full text-sm text-left",children:[(0,t.jsx)("thead",{className:"bg-muted/50 border-b text-xs uppercase text-muted-foreground",children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{className:"px-4 py-3",children:"Prop"}),(0,t.jsx)("th",{className:"px-4 py-3",children:"Type"}),(0,t.jsx)("th",{className:"px-4 py-3",children:"Default"}),(0,t.jsx)("th",{className:"px-4 py-3",children:"Description"})]})}),(0,t.jsxs)("tbody",{className:"divide-y text-muted-foreground",children:[(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"slides"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"StickySlideItem[]"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"DEFAULT_STICKY_SLIDES"}),(0,t.jsx)("td",{className:"px-4 py-3",children:"Array of slide items with title, subtitle, bgGradient, and textColor."})]}),(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"slideHeightClass"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"string"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:'"h-screen"'}),(0,t.jsx)("td",{className:"px-4 py-3",children:'Tailwind height utility class for each sticky slide ("h-screen", "h-[500px]").'})]}),(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"showIndicators"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"boolean"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"true"}),(0,t.jsx)("td",{className:"px-4 py-3",children:"Renders vertical slide progress dots."})]}),(0,t.jsxs)("tr",{children:[(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"children"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"ReactNode"}),(0,t.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"-"}),(0,t.jsx)("td",{className:"px-4 py-3",children:"Optional custom slide children to compose freely inside the sticky wrapper."})]})]})]})})]})]})}])},256302,e=>{"use strict";var t=e.i(843476),s=e.i(271645),r=e.i(975157),i=e.i(716327);let l=[{id:1,title:"The First slide",subtitle:"Scroll Down for next slide",bgGradient:"from-green-200 to-blue-200",textColor:"text-slate-900"},{id:2,title:"The Second slide",subtitle:"Scroll Down for next slide",bgGradient:"from-indigo-800 to-purple-800",textColor:"text-white"},{id:3,title:"The Third slide",subtitle:"Scroll Down",bgGradient:"from-purple-800 to-pink-800",textColor:"text-white"},{id:4,title:"The Fourth slide",subtitle:"End of full page slides",bgGradient:"from-blue-200 to-indigo-100",textColor:"text-slate-900"}];e.s(["StickySlides",0,function({slides:e=l,children:o,className:n,slideHeightClass:d="h-screen",showIndicators:a=!0}){let[c,x]=(0,s.useState)(0),m=(0,s.useRef)(null);return o?(0,t.jsx)("div",{className:(0,r.cn)("relative w-full",n),children:o}):(0,t.jsxs)("div",{ref:m,className:(0,r.cn)("relative w-full",n),children:[a&&(0,t.jsx)("div",{className:"fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 p-2 rounded-full bg-black/20 backdrop-blur-md border border-white/10 hidden sm:flex pointer-events-none",children:e.map((e,s)=>(0,t.jsx)("span",{className:(0,r.cn)("w-2.5 h-2.5 rounded-full transition-all duration-300",c===s?"bg-white scale-125 shadow-md":"bg-white/40 hover:bg-white/70")},e.id||s))}),e.map((s,l)=>(0,t.jsx)("div",{className:(0,r.cn)("sticky top-0 w-full flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden",d,s.bgGradient?`bg-gradient-to-b ${s.bgGradient}`:"bg-background",s.textColor||"text-foreground",s.className),children:s.content?s.content:(0,t.jsxs)("div",{className:"max-w-xl mx-auto space-y-3 z-10",children:[(0,t.jsx)("h2",{className:"text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-sm",children:s.title}),s.subtitle&&(0,t.jsxs)("p",{className:"text-base sm:text-lg opacity-85 font-medium flex items-center justify-center gap-1.5 mt-2",children:[(0,t.jsx)("span",{children:s.subtitle}),l<e.length-1&&(0,t.jsx)(i.ChevronDown,{className:"w-4 h-4 animate-bounce inline-block"})]})]})},s.id||l))]})}])}]);