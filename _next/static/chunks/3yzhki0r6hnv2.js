(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,553048,e=>{"use strict";var t=e.i(843476),s=e.i(271645),r=e.i(522016),o=e.i(768877),i=e.i(446513),a=e.i(312409),n=e.i(986206),l=e.i(456420);let d=(0,l.default)("maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);var c=e.i(590582),m=e.i(825398),u=e.i(508734),x=e.i(689664),p=e.i(870387),b=e.i(328623),f=e.i(806537);let g=(0,l.default)("user-plus",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]]);var h=e.i(13285),v=e.i(468590),j=e.i(846932),N=e.i(88653),w=e.i(935829),y=e.i(77071),k=e.i(899738),C=e.i(263676),S=e.i(551757),T=e.i(632781),M=e.i(519455),z=e.i(975157),A=e.i(846696);function P({color:e="#3b82f6"}){return(0,t.jsx)("div",{className:"w-full h-full flex items-center justify-center bg-muted/40 rounded-lg p-2",children:(0,t.jsxs)("svg",{viewBox:"0 0 100 60",className:"w-full h-full max-h-16 drop-shadow-sm",children:[(0,t.jsx)("path",{d:"M10,40 Q25,38 45,35 Q60,25 75,20 Q85,15 90,25 Q95,38 85,45 Q75,48 50,48 L15,48 Q10,48 10,40 Z",fill:e,opacity:"0.85"}),(0,t.jsx)("path",{d:"M12,48 L88,48 Q92,52 88,54 L12,54 Q8,52 12,48 Z",fill:"#18181b"}),(0,t.jsx)("path",{d:"M35,35 L45,20 L55,25 L48,37 Z",fill:"#ffffff",opacity:"0.9"}),(0,t.jsx)("circle",{cx:"28",cy:"44",r:"2",fill:"#ffffff"}),(0,t.jsx)("circle",{cx:"38",cy:"43",r:"2",fill:"#ffffff"}),(0,t.jsx)("circle",{cx:"48",cy:"42",r:"2",fill:"#ffffff"})]})})}let R=[{id:"1",name:"Air Max 90",price:129.99,category:"Running",color:"Electric Blue",svgColor:"#2563eb"},{id:"2",name:"Ultra Boost",price:179.99,category:"Performance",color:"Emerald Mint",svgColor:"#059669"},{id:"3",name:"Classic Trainer",price:89.99,category:"Casual",color:"Sunset Orange",svgColor:"#ea580c"}];function D({products:e=R,className:r}){let[i,a]=(0,s.useState)([{...e[0],quantity:1},{...e[1],quantity:1}]),[n,l]=(0,s.useState)(!1),[d,c]=(0,s.useState)("review"),[m,u]=(0,s.useState)(""),x=(e,t)=>{a(s=>s.map(s=>{if(s.id===e){let e=s.quantity+t;return e>0?{...s,quantity:e}:null}return s}).filter(e=>null!==e))},b=i.reduce((e,t)=>e+t.price*t.quantity,0);return(0,t.jsxs)("div",{className:(0,z.cn)("w-full max-w-4xl mx-auto p-4 sm:p-6",r),children:[(0,t.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[(0,t.jsxs)("div",{className:"md:col-span-2 space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between",children:[(0,t.jsx)("h3",{className:"font-semibold text-lg tracking-tight",children:"Available Gear"}),(0,t.jsxs)("span",{className:"text-xs text-muted-foreground",children:[e.length," products"]})]}),(0,t.jsx)("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:e.map(e=>(0,t.jsxs)("div",{className:"border rounded-xl p-3 bg-card flex flex-col justify-between gap-3 shadow-2xs hover:border-foreground/40 transition-colors",children:[(0,t.jsx)("div",{className:"h-28 w-full rounded-lg overflow-hidden",children:(0,t.jsx)(P,{color:e.svgColor})}),(0,t.jsx)("div",{children:(0,t.jsxs)("div",{className:"flex justify-between items-start",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h4",{className:"font-semibold text-sm",children:e.name}),(0,t.jsxs)("p",{className:"text-xs text-muted-foreground",children:[e.category," • ",e.color]})]}),(0,t.jsxs)("span",{className:"font-mono text-sm font-semibold",children:["$",e.price]})]})}),(0,t.jsxs)(M.Button,{size:"sm",variant:"outline",onClick:()=>{a(t=>t.find(t=>t.id===e.id)?t.map(t=>t.id===e.id?{...t,quantity:t.quantity+1}:t):[...t,{...e,quantity:1}]),A.toast.success(`Added ${e.name} to cart`)},className:"w-full gap-1.5 cursor-pointer",children:[(0,t.jsx)(y.Plus,{className:"h-3.5 w-3.5"})," Add to Cart"]})]},e.id))})]}),(0,t.jsxs)("div",{className:"border rounded-2xl p-5 bg-card flex flex-col justify-between shadow-xs h-fit space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b pb-3",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)(k.ShoppingCart,{className:"h-4 w-4 text-muted-foreground"}),(0,t.jsx)("h3",{className:"font-semibold text-sm",children:"Order Summary"})]}),(0,t.jsxs)("span",{className:"text-xs font-mono bg-muted px-2 py-0.5 rounded-full font-semibold",children:[i.reduce((e,t)=>e+t.quantity,0)," items"]})]}),(0,t.jsx)("div",{className:"space-y-3 min-h-[140px] max-h-64 overflow-y-auto pr-1",children:(0,t.jsx)(N.AnimatePresence,{children:0===i.length?(0,t.jsx)("p",{className:"text-xs text-muted-foreground text-center py-8",children:"Your bag is empty. Add a product to get started."}):i.map(e=>(0,t.jsxs)(j.motion.div,{layout:!0,initial:{opacity:0,y:8},animate:{opacity:1,y:0},exit:{opacity:0,x:-20},className:"flex items-center justify-between gap-3 border-b border-border/50 pb-2 text-xs",children:[(0,t.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,t.jsx)("p",{className:"font-medium truncate",children:e.name}),(0,t.jsxs)("p",{className:"text-muted-foreground",children:["$",e.price]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-1.5 bg-muted/60 rounded-md p-0.5",children:[(0,t.jsx)("button",{onClick:()=>x(e.id,-1),className:"h-5 w-5 flex items-center justify-center hover:bg-background rounded cursor-pointer",children:(0,t.jsx)(w.Minus,{className:"h-3 w-3"})}),(0,t.jsx)("span",{className:"font-mono font-semibold px-1",children:e.quantity}),(0,t.jsx)("button",{onClick:()=>x(e.id,1),className:"h-5 w-5 flex items-center justify-center hover:bg-background rounded cursor-pointer",children:(0,t.jsx)(y.Plus,{className:"h-3 w-3"})})]}),(0,t.jsx)("button",{onClick:()=>{var t;return t=e.id,void a(e=>e.filter(e=>e.id!==t))},className:"text-muted-foreground hover:text-destructive cursor-pointer p-1",children:(0,t.jsx)(C.X,{className:"h-3.5 w-3.5"})})]},e.id))})}),(0,t.jsxs)("div",{className:"border-t pt-3 space-y-2",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center text-sm",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Subtotal"}),(0,t.jsxs)("span",{className:"font-mono font-semibold",children:["$",b.toFixed(2)]})]}),(0,t.jsxs)("div",{className:"flex justify-between items-center text-sm",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Estimated Shipping"}),(0,t.jsx)("span",{className:"font-mono text-xs text-emerald-600 dark:text-emerald-400 font-semibold",children:"FREE"})]}),(0,t.jsxs)("div",{className:"flex justify-between items-center text-base font-bold border-t pt-2",children:[(0,t.jsx)("span",{children:"Total"}),(0,t.jsxs)("span",{className:"font-mono",children:["$",b.toFixed(2)]})]}),(0,t.jsxs)(M.Button,{onClick:()=>{0===i.length?A.toast.error("Your cart is empty"):(c("review"),l(!0))},disabled:0===i.length,className:"w-full gap-2 mt-2 cursor-pointer",children:[(0,t.jsx)(p.CreditCard,{className:"h-4 w-4"}),"Checkout Now"]})]})]})]}),n&&(0,t.jsx)("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4",children:(0,t.jsxs)(j.motion.div,{initial:{scale:.95,opacity:0},animate:{scale:1,opacity:1},className:"w-full max-w-md rounded-2xl border bg-background p-6 shadow-xl space-y-6",children:["review"===d&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("div",{className:"flex items-center justify-between",children:[(0,t.jsx)("h3",{className:"font-semibold text-lg",children:"Secure Checkout"}),(0,t.jsx)("button",{onClick:()=>l(!1),className:"rounded-full p-1 text-muted-foreground hover:bg-muted cursor-pointer",children:(0,t.jsx)(C.X,{className:"h-4 w-4"})})]}),(0,t.jsxs)("div",{className:"space-y-3",children:[(0,t.jsx)("label",{className:"text-xs font-semibold text-muted-foreground uppercase",children:"Payment Method"}),(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("button",{className:"border-2 border-primary bg-primary/5 rounded-xl p-3 text-left font-medium text-xs flex flex-col gap-1 cursor-pointer",children:[(0,t.jsx)(p.CreditCard,{className:"h-4 w-4 text-primary"}),(0,t.jsx)("span",{children:"Credit Card"}),(0,t.jsx)("span",{className:"text-[10px] text-muted-foreground",children:"•••• 4242"})]}),(0,t.jsxs)("button",{className:"border rounded-xl p-3 text-left font-medium text-xs flex flex-col gap-1 hover:bg-muted cursor-pointer",children:[(0,t.jsx)("span",{className:"font-bold text-sm",children:" Pay"}),(0,t.jsx)("span",{children:"Apple Pay"}),(0,t.jsx)("span",{className:"text-[10px] text-muted-foreground",children:"One-click"})]})]})]}),(0,t.jsxs)("div",{className:"p-3 bg-muted/40 rounded-xl space-y-1.5 text-xs",children:[(0,t.jsxs)("div",{className:"flex justify-between font-semibold",children:[(0,t.jsx)("span",{children:"Amount due"}),(0,t.jsxs)("span",{className:"font-mono text-sm",children:["$",b.toFixed(2)]})]}),(0,t.jsx)("p",{className:"text-[11px] text-muted-foreground",children:"Includes complimentary express shipping and 30-day money back guarantee."})]}),(0,t.jsxs)(M.Button,{onClick:()=>{c("processing"),setTimeout(()=>{u(`ORD-${Math.floor(1e5+9e5*Math.random())}`),c("success"),a([]),A.toast.success("Order confirmed!")},1800)},className:"w-full cursor-pointer gap-2",children:["Authorize & Pay ",(0,t.jsx)(o.ArrowRight,{className:"h-4 w-4"})]})]}),"processing"===d&&(0,t.jsxs)("div",{className:"py-12 flex flex-col items-center justify-center space-y-4 text-center",children:[(0,t.jsx)(T.Loader2,{className:"h-10 w-10 animate-spin text-primary"}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h4",{className:"font-semibold text-base",children:"Processing Payment"}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground mt-1",children:"Contacting payment provider..."})]})]}),"success"===d&&(0,t.jsxs)("div",{className:"py-6 flex flex-col items-center justify-center space-y-4 text-center",children:[(0,t.jsx)("div",{className:"h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center",children:(0,t.jsx)(S.CheckCircle2,{className:"h-8 w-8"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h4",{className:"font-bold text-xl",children:"Payment Successful!"}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground mt-1",children:"Receipt sent to your email. Order reference:"}),(0,t.jsx)("p",{className:"font-mono font-bold text-sm mt-1 text-primary",children:m})]}),(0,t.jsx)(M.Button,{onClick:()=>{l(!1),a([{...e[0],quantity:1},{...e[1],quantity:1}])},className:"w-full mt-4 cursor-pointer",children:"Continue Shopping"})]})]})})]})}var F=e.i(707253),$=e.i(215873),L=e.i(950786),I=e.i(364569),V=e.i(786563);function O(){let[e,r]=(0,s.useState)("Empowering Next Generation Interfaces"),[i,a]=(0,s.useState)(3),[n,l]=(0,s.useState)("chrome"),d={chrome:{name:"Chrome Silver",color:"rgba(255, 255, 255, 0.9)",badgeBg:"bg-muted text-foreground border-border",textClass:"text-foreground"},violet:{name:"Violet Aurora",color:"rgba(216, 180, 254, 0.95)",badgeBg:"bg-purple-500/10 text-purple-400 border-purple-500/30",textClass:"from-purple-400 via-pink-300 to-purple-400"},gold:{name:"Sunset Gold",color:"rgba(254, 240, 138, 0.95)",badgeBg:"bg-amber-500/10 text-amber-400 border-amber-500/30",textClass:"from-amber-400 via-yellow-200 to-amber-500"},emerald:{name:"Cyber Emerald",color:"rgba(110, 231, 183, 0.95)",badgeBg:"bg-emerald-500/10 text-emerald-400 border-emerald-500/30",textClass:"from-emerald-400 via-teal-200 to-emerald-400"},cyan:{name:"Electric Cyan",color:"rgba(103, 232, 249, 0.95)",badgeBg:"bg-cyan-500/10 text-cyan-400 border-cyan-500/30",textClass:"from-cyan-400 via-sky-200 to-cyan-400"}},c=d[n];return(0,t.jsxs)("div",{className:"w-full max-w-4xl mx-auto flex flex-col gap-8",children:[(0,t.jsxs)("div",{className:"relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-b from-background via-muted/20 to-background p-8 md:p-14 shadow-2xl flex flex-col items-center justify-center text-center gap-8",children:[(0,t.jsx)("div",{className:"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-foreground/5 rounded-full blur-3xl pointer-events-none"}),(0,t.jsxs)("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border bg-background/80 backdrop-blur-md shadow-sm",children:[(0,t.jsx)("span",{className:"flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"}),(0,t.jsx)(F.ShiningText,{duration:i,shimmerColor:c.color,className:"text-xs font-medium tracking-wide",children:"✨ Shining Text 2.0 Released"}),(0,t.jsx)(o.ArrowRight,{className:"h-3 w-3 text-muted-foreground"})]}),(0,t.jsxs)("div",{className:"max-w-2xl space-y-4",children:[(0,t.jsx)("h2",{className:"text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight",children:(0,t.jsx)(F.ShiningText,{duration:i,shimmerColor:c.color,className:"inline-block drop-shadow-sm font-sans",children:e})}),(0,t.jsx)("p",{className:"text-sm md:text-base text-muted-foreground max-w-lg mx-auto",children:"Lightweight, high-performance shimmering text component built for modern web apps with silky smooth 60fps animations."})]}),(0,t.jsxs)("div",{className:"flex flex-wrap items-center justify-center gap-4 pt-2",children:[(0,t.jsxs)("button",{className:"group relative inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background shadow-lg hover:bg-foreground/90 transition-all active:scale-[0.98]",children:[(0,t.jsx)(b.Sparkles,{className:"h-4 w-4"}),(0,t.jsx)(F.ShiningText,{duration:i,shimmerColor:"rgba(255, 255, 255, 0.9)",className:"font-semibold",children:"Get Started Free"}),(0,t.jsx)(o.ArrowRight,{className:"h-4 w-4 group-hover:translate-x-0.5 transition-transform"})]}),(0,t.jsxs)("button",{className:"inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors backdrop-blur-sm",children:[(0,t.jsx)(V.Star,{className:"h-4 w-4 text-amber-500"}),(0,t.jsx)(F.ShiningText,{duration:i,shimmerColor:c.color,children:"Star on GitHub"})]})]})]}),(0,t.jsxs)("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 bg-card/60 backdrop-blur-sm border border-border/80 rounded-2xl p-5 shadow-sm text-xs",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("label",{className:"flex items-center gap-1.5 font-medium text-foreground",children:[(0,t.jsx)($.Sliders,{className:"h-3.5 w-3.5 text-muted-foreground"})," Edit Text"]}),(0,t.jsx)("input",{type:"text",value:e,onChange:e=>r(e.target.value),placeholder:"Type your shining headline...",className:"w-full rounded-xl border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20 transition-all"})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center",children:[(0,t.jsxs)("label",{className:"flex items-center gap-1.5 font-medium text-foreground",children:[(0,t.jsx)(I.Zap,{className:"h-3.5 w-3.5 text-muted-foreground"})," Shimmer Duration"]}),(0,t.jsxs)("span",{className:"font-mono text-muted-foreground",children:[i,"s"]})]}),(0,t.jsx)("div",{className:"grid grid-cols-3 gap-1.5",children:[1.5,3,5].map(e=>(0,t.jsx)("button",{onClick:()=>a(e),className:`py-2 rounded-xl border font-medium transition-all ${i===e?"border-foreground bg-foreground text-background":"border-border bg-background text-muted-foreground hover:text-foreground"}`,children:1.5===e?"Fast (1.5s)":3===e?"Normal (3s)":"Slow (5s)"},e))})]}),(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsxs)("label",{className:"flex items-center gap-1.5 font-medium text-foreground",children:[(0,t.jsx)(L.Palette,{className:"h-3.5 w-3.5 text-muted-foreground"})," Shimmer Color Preset"]}),(0,t.jsx)("div",{className:"flex items-center gap-2 flex-wrap pt-0.5",children:Object.keys(d).map(e=>{let s=d[e],r=n===e;return(0,t.jsxs)("button",{onClick:()=>l(e),className:`px-2.5 py-1.5 rounded-lg border flex items-center gap-1.5 transition-all ${r?"border-foreground bg-muted font-semibold text-foreground":"border-border bg-background text-muted-foreground hover:text-foreground"}`,children:[r&&(0,t.jsx)(x.Check,{className:"h-3 w-3 text-emerald-500"}),s.name]},e)})})]})]})]})}var E=e.i(294105),B=e.i(700228),G=e.i(226091),q=e.i(882303),H=e.i(7219);let U=(0,l.default)("folder-plus",[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]);function W({className:e,forceMode:r}){let o="mobile"===r,[i,a]=(0,s.useState)("dashboard"),[n,l]=(0,s.useState)(!1),[d,c]=(0,s.useState)(""),[u,x]=(0,s.useState)("5000"),[p,b]=(0,s.useState)(12),[f,g]=(0,s.useState)(1250),h=[{id:"dashboard",label:"Dashboard",icon:E.LayoutDashboard},{id:"lifecycle",label:"Lifecycle",icon:m.RotateCw},{id:"analytics",label:"Analytics",icon:B.PieChart},{id:"projects",label:"Projects",icon:G.FileText,badge:p},{id:"team",label:"Team",icon:q.Users}];return(0,t.jsxs)("div",{className:(0,z.cn)("rounded-xl border bg-background shadow-sm overflow-hidden flex min-h-[480px] relative",o?"flex-col":"flex-col md:flex-row",e),children:[(0,t.jsxs)("div",{className:(0,z.cn)("border-r bg-muted/20 p-4 flex flex-col gap-6",o?"w-full border-b border-r-0":"w-full md:w-64"),children:[(0,t.jsxs)("div",{className:"flex items-center gap-2 font-semibold",children:[(0,t.jsx)("div",{className:"h-6 w-6 rounded-full border border-foreground flex items-center justify-center",children:(0,t.jsx)("div",{className:"h-3 w-3 rounded-full bg-foreground"})}),"Acme Inc."]}),(0,t.jsxs)("button",{onClick:()=>l(!0),className:"w-full rounded-md bg-foreground text-background py-2 text-sm font-medium flex items-center justify-between px-3 cursor-pointer hover:bg-foreground/90 transition-colors shadow-2xs active:scale-[0.98]",children:["Quick Create"," ",(0,t.jsx)("span",{className:"h-4 w-4 bg-background/20 rounded flex items-center justify-center text-[10px]",children:"+"})]}),(0,t.jsx)("nav",{className:"flex flex-col gap-1 text-sm font-medium text-muted-foreground",children:h.map(({id:e,label:s,icon:r,badge:o})=>{let n=i===e;return(0,t.jsxs)("button",{onClick:()=>a(e),className:(0,z.cn)("flex items-center justify-between p-2 rounded-md transition-colors cursor-pointer text-left",n?"text-foreground bg-muted font-semibold":"hover:text-foreground hover:bg-muted/50"),children:[(0,t.jsxs)("span",{className:"flex items-center gap-2",children:[(0,t.jsx)(r,{className:"h-4 w-4"})," ",s]}),void 0!==o&&(0,t.jsx)("span",{className:"text-[10px] font-mono bg-background border px-1.5 py-0.2 rounded-full font-bold",children:o})]},e)})})]}),(0,t.jsxs)("div",{className:"flex-1 p-6 flex flex-col gap-6 bg-muted/5",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b pb-4",children:[(0,t.jsx)("div",{className:"flex items-center gap-4 text-sm font-medium",children:(0,t.jsxs)("span",{className:"flex items-center gap-2 capitalize",children:[(0,t.jsx)(G.FileText,{className:"h-4 w-4"})," ",i," View"]})}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground bg-muted px-2 py-1 rounded",children:"Q1 2026"})]}),"dashboard"===i&&(0,t.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[(0,t.jsxs)("div",{className:"rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center text-sm",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Total Revenue"}),(0,t.jsxs)("span",{className:"text-emerald-500 font-semibold text-xs flex items-center gap-0.5",children:[(0,t.jsx)(H.TrendingUp,{className:"h-3 w-3"})," +12.5%"]})]}),(0,t.jsxs)("div",{className:"text-2xl md:text-3xl font-bold font-mono",children:["$",f.toLocaleString("en-US",{minimumFractionDigits:2})]})]}),(0,t.jsxs)("div",{className:"rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center text-sm",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Active Projects"}),(0,t.jsx)("span",{className:"text-blue-500 font-semibold text-xs",children:"Live"})]}),(0,t.jsx)("div",{className:"text-2xl md:text-3xl font-bold font-mono",children:p})]}),(0,t.jsxs)("div",{className:"rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center text-sm",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Active Accounts"}),(0,t.jsx)("span",{className:"text-emerald-500 font-semibold text-xs",children:"+18.2%"})]}),(0,t.jsx)("div",{className:"text-2xl md:text-3xl font-bold font-mono",children:"45,678"})]}),(0,t.jsxs)("div",{className:"rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center text-sm",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Growth Rate"}),(0,t.jsx)("span",{className:"text-emerald-500 font-semibold text-xs",children:"+4.5%"})]}),(0,t.jsx)("div",{className:"text-2xl md:text-3xl font-bold font-mono",children:"4.5%"})]})]}),"projects"===i&&(0,t.jsxs)("div",{className:"space-y-3",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center",children:[(0,t.jsxs)("h4",{className:"text-sm font-semibold",children:["Active Workspaces (",p,")"]}),(0,t.jsxs)(M.Button,{size:"sm",onClick:()=>l(!0),className:"gap-1 cursor-pointer",children:[(0,t.jsx)(y.Plus,{className:"h-3.5 w-3.5"})," New Project"]})]}),(0,t.jsxs)("div",{className:"border rounded-xl divide-y bg-card text-xs",children:[(0,t.jsxs)("div",{className:"p-3 flex justify-between items-center",children:[(0,t.jsx)("span",{className:"font-medium",children:"Design System Refactor"}),(0,t.jsx)("span",{className:"text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium",children:"In Progress"})]}),(0,t.jsxs)("div",{className:"p-3 flex justify-between items-center",children:[(0,t.jsx)("span",{className:"font-medium",children:"API Microservices v3"}),(0,t.jsx)("span",{className:"text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full font-medium",children:"Review"})]}),(0,t.jsxs)("div",{className:"p-3 flex justify-between items-center",children:[(0,t.jsx)("span",{className:"font-medium",children:"Qalvin UI Component Kit"}),(0,t.jsx)("span",{className:"text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium",children:"Active"})]})]})]}),"dashboard"!==i&&"projects"!==i&&(0,t.jsxs)("div",{className:"flex-1 flex flex-col items-center justify-center border border-dashed rounded-xl p-8 text-center text-muted-foreground",children:[(0,t.jsx)(S.CheckCircle2,{className:"h-8 w-8 mb-2 text-primary opacity-60"}),(0,t.jsxs)("h4",{className:"font-semibold text-sm capitalize",children:[i," Connected"]}),(0,t.jsx)("p",{className:"text-xs max-w-xs mt-1",children:"Live metrics and telemetry are active and syncing with cloud endpoints."})]})]}),n&&(0,t.jsx)("div",{className:"absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-2xs p-4",children:(0,t.jsxs)("div",{className:"w-full max-w-sm rounded-xl border bg-background p-5 shadow-xl space-y-4",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b pb-2",children:[(0,t.jsxs)("h3",{className:"font-semibold text-sm flex items-center gap-1.5",children:[(0,t.jsx)(U,{className:"h-4 w-4"})," Quick Create Project"]}),(0,t.jsx)("button",{onClick:()=>l(!1),className:"text-muted-foreground hover:text-foreground cursor-pointer",children:(0,t.jsx)(C.X,{className:"h-4 w-4"})})]}),(0,t.jsxs)("form",{onSubmit:e=>{(e.preventDefault(),d.trim())?(b(e=>e+1),g(e=>e+Number(u||0)),A.toast.success(`Project "${d}" created successfully!`),l(!1),c("")):A.toast.error("Please enter a project name")},className:"space-y-3",children:[(0,t.jsxs)("div",{className:"space-y-1",children:[(0,t.jsx)("label",{className:"text-xs font-medium",children:"Project Name"}),(0,t.jsx)("input",{type:"text",value:d,onChange:e=>c(e.target.value),placeholder:"e.g. Next.js Mobile App",className:"w-full h-8 px-2.5 text-xs rounded-md border bg-background",autoFocus:!0})]}),(0,t.jsxs)("div",{className:"space-y-1",children:[(0,t.jsx)("label",{className:"text-xs font-medium",children:"Initial Value ($)"}),(0,t.jsx)("input",{type:"number",value:u,onChange:e=>x(e.target.value),className:"w-full h-8 px-2.5 text-xs rounded-md border bg-background"})]}),(0,t.jsxs)("div",{className:"flex justify-end gap-2 pt-2",children:[(0,t.jsx)(M.Button,{type:"button",variant:"outline",size:"sm",onClick:()=>l(!1),className:"cursor-pointer",children:"Cancel"}),(0,t.jsx)(M.Button,{type:"submit",size:"sm",className:"cursor-pointer",children:"Create Project"})]})]})]})})]})}var _=e.i(166794),Q=e.i(24071),J=e.i(867927);let Y=(0,l.default)("folder-git-2",[["path",{d:"M18 19a5 5 0 0 1-5-5v8",key:"sz5oeg"}],["path",{d:"M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5",key:"1w6njk"}],["circle",{cx:"13",cy:"12",r:"2",key:"1j92g6"}],["circle",{cx:"20",cy:"19",r:"2",key:"1obnsp"}]]);var Z=e.i(367784);function K({className:e,forceMode:r}){let o="mobile"===r,[i,a]=(0,s.useState)(!1),[n,l]=(0,s.useState)("dashboard"),d=[{id:"dashboard",label:"Dashboard",icon:E.LayoutDashboard},{id:"projects",label:"Projects",icon:Y,badge:"3"},{id:"analytics",label:"Analytics",icon:B.PieChart},{id:"team",label:"Team Members",icon:q.Users},{id:"settings",label:"Settings",icon:_.Settings}];return(0,t.jsxs)("div",{className:(0,z.cn)("rounded-xl border bg-background shadow-sm overflow-hidden flex min-h-[420px]",o?"flex-col":"flex-row",e),children:[(0,t.jsxs)("div",{className:(0,z.cn)("border-r bg-muted/15 flex flex-col justify-between transition-all duration-300 relative",o?"w-full border-b border-r-0 p-3 flex-row items-center justify-between":i?"w-16 p-3 items-center":"w-56 p-4"),children:[(0,t.jsxs)("div",{className:"flex flex-col gap-5 w-full",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between w-full",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2.5 overflow-hidden",children:[(0,t.jsx)("div",{className:"h-8 w-8 rounded-lg border border-foreground/30 flex items-center justify-center bg-foreground text-background font-bold text-xs shrink-0 shadow-2xs",children:"A"}),!i&&!o&&(0,t.jsxs)("div",{className:"flex flex-col min-w-0",children:[(0,t.jsx)("span",{className:"font-semibold text-sm truncate leading-tight",children:"Acme Studio"}),(0,t.jsx)("span",{className:"text-[10px] text-muted-foreground truncate",children:"Enterprise Hub"})]})]}),!o&&(0,t.jsx)("button",{onClick:()=>a(!i),className:"h-6 w-6 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center cursor-pointer transition-colors",title:i?"Expand sidebar":"Collapse sidebar",children:i?(0,t.jsx)(J.ChevronRight,{className:"h-3.5 w-3.5"}):(0,t.jsx)(Q.ChevronLeft,{className:"h-3.5 w-3.5"})})]}),(0,t.jsx)("nav",{className:(0,z.cn)("flex w-full gap-1",o?"flex-row":"flex-col"),children:d.map(({id:e,label:s,icon:r,badge:a})=>{let d=n===e;return(0,t.jsxs)("button",{onClick:()=>l(e),title:i?s:void 0,className:(0,z.cn)("flex items-center rounded-lg text-sm font-medium transition-colors cursor-pointer",i?"h-10 w-10 justify-center mx-auto":"px-3 py-2 justify-between w-full",d?"bg-foreground text-background font-semibold":"text-muted-foreground hover:text-foreground hover:bg-muted/60"),children:[(0,t.jsxs)("div",{className:"flex items-center gap-2.5 min-w-0",children:[(0,t.jsx)(r,{className:"h-4 w-4 shrink-0"}),!i&&!o&&(0,t.jsx)("span",{className:"truncate",children:s})]}),!i&&!o&&a&&(0,t.jsx)("span",{className:(0,z.cn)("text-[10px] px-1.5 py-0.2 rounded-full font-bold font-mono",d?"bg-background/20 text-background":"bg-muted text-foreground"),children:a})]},e)})})]}),!o&&(0,t.jsxs)("div",{className:"pt-4 border-t w-full flex items-center justify-between",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2 min-w-0",children:[(0,t.jsx)("div",{className:"h-7 w-7 rounded-full bg-muted border flex items-center justify-center font-bold text-[10px] shrink-0",children:"JD"}),!i&&(0,t.jsxs)("div",{className:"flex flex-col min-w-0",children:[(0,t.jsx)("span",{className:"text-xs font-semibold truncate leading-none",children:"Jane Doe"}),(0,t.jsx)("span",{className:"text-[10px] text-muted-foreground truncate",children:"jane@acme.com"})]})]}),!i&&(0,t.jsx)("button",{onClick:()=>A.toast.info("Signing out..."),className:"text-muted-foreground hover:text-destructive cursor-pointer p-1",title:"Log out",children:(0,t.jsx)(Z.LogOut,{className:"h-3.5 w-3.5"})})]})]}),(0,t.jsxs)("div",{className:"flex-1 p-6 flex flex-col gap-4 bg-muted/5",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between border-b pb-3",children:[(0,t.jsxs)("h4",{className:"font-semibold text-sm capitalize",children:[n," Viewport"]}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground",children:i?"Sidebar: Collapsed (64px)":"Sidebar: Expanded (224px)"})]}),(0,t.jsxs)("div",{className:"flex gap-4",children:[(0,t.jsxs)("div",{className:"h-28 flex-1 rounded-xl border bg-card/80 p-4 shadow-2xs flex flex-col justify-between",children:[(0,t.jsx)("span",{className:"text-xs text-muted-foreground",children:"Active Workflows"}),(0,t.jsx)("span",{className:"text-2xl font-bold font-mono",children:"18"})]}),(0,t.jsxs)("div",{className:"h-28 flex-1 rounded-xl border bg-card/80 p-4 shadow-2xs flex flex-col justify-between",children:[(0,t.jsx)("span",{className:"text-xs text-muted-foreground",children:"Team Velocity"}),(0,t.jsx)("span",{className:"text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400",children:"98.4%"})]}),(0,t.jsxs)("div",{className:"h-28 flex-1 rounded-xl border bg-card/80 p-4 shadow-2xs flex flex-col justify-between hidden sm:flex",children:[(0,t.jsx)("span",{className:"text-xs text-muted-foreground",children:"Deploy Status"}),(0,t.jsx)("span",{className:"text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full w-fit",children:"All Systems Nominal"})]})]}),(0,t.jsxs)("div",{className:"flex-1 rounded-xl border bg-card/60 min-h-[140px] p-4 flex items-center justify-center text-xs text-muted-foreground",children:["Workspace dashboard view for ",n,". Toggle the sidebar left arrow to test rail collapse."]})]})]})}function X({className:e}){let[r,o]=(0,s.useState)(""),[i,a]=(0,s.useState)(""),[n,l]=(0,s.useState)({}),[d,c]=(0,s.useState)(!1),[m,u]=(0,s.useState)(null),x=e=>{u(e),setTimeout(()=>{u(null),A.toast.success(`Connected to ${"github"===e?"GitHub":"Google"} OAuth!`)},1e3)};return(0,t.jsx)("div",{className:(0,z.cn)("rounded-xl border bg-background shadow-sm overflow-hidden flex items-center justify-center p-6 sm:p-8",e),children:(0,t.jsxs)("div",{className:"w-full max-w-md space-y-6",children:[(0,t.jsxs)("div",{className:"text-center space-y-2",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Welcome back"}),(0,t.jsx)("p",{className:"text-muted-foreground text-sm",children:"Sign in to your account to continue"})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("button",{type:"button",disabled:null!==m||d,onClick:()=>x("github"),className:"inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer disabled:opacity-50",children:["github"===m?(0,t.jsx)(T.Loader2,{className:"h-4 w-4 animate-spin"}):(0,t.jsx)("svg",{className:"h-4 w-4",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,t.jsx)("path",{d:"M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"})}),"GitHub"]}),(0,t.jsxs)("button",{type:"button",disabled:null!==m||d,onClick:()=>x("google"),className:"inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer disabled:opacity-50",children:["google"===m?(0,t.jsx)(T.Loader2,{className:"h-4 w-4 animate-spin"}):(0,t.jsxs)("svg",{className:"h-4 w-4",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,t.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,t.jsx)("path",{d:"m15 9-6 6"}),(0,t.jsx)("path",{d:"m9 9 6 6"})]}),"Google"]})]}),(0,t.jsxs)("div",{className:"relative",children:[(0,t.jsx)("div",{className:"absolute inset-0 flex items-center",children:(0,t.jsx)("span",{className:"w-full border-t"})}),(0,t.jsx)("div",{className:"relative flex justify-center text-xs uppercase",children:(0,t.jsx)("span",{className:"bg-background px-2 text-muted-foreground",children:"Or continue with"})})]}),(0,t.jsxs)("form",{onSubmit:e=>{let t;e.preventDefault(),(t={},r?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r)||(t.email="Please enter a valid email address"):t.email="Email is required",i?i.length<6&&(t.password="Password must be at least 6 characters"):t.password="Password is required",l(t),0!==Object.keys(t).length)?A.toast.error("Please fix form errors before continuing"):(c(!0),setTimeout(()=>{c(!1),A.toast.success(`Welcome back, ${r}! Signed in successfully.`)},1200))},className:"space-y-3",noValidate:!0,children:[(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)("label",{className:"text-sm font-medium leading-none",children:"Email"}),(0,t.jsx)("input",{type:"email",value:r,onChange:e=>{o(e.target.value),n.email&&l(e=>({...e,email:void 0}))},placeholder:"m@example.com",className:(0,z.cn)("flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors",n.email&&"border-destructive focus-visible:ring-destructive")}),n.email&&(0,t.jsx)("p",{className:"text-xs text-destructive font-medium",children:n.email})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between",children:[(0,t.jsx)("label",{className:"text-sm font-medium leading-none",children:"Password"}),(0,t.jsx)("button",{type:"button",onClick:()=>A.toast.info("Password reset link will be sent to your email."),className:"text-xs text-muted-foreground hover:text-primary underline underline-offset-4 cursor-pointer",children:"Forgot password?"})]}),(0,t.jsx)("input",{type:"password",value:i,onChange:e=>{a(e.target.value),n.password&&l(e=>({...e,password:void 0}))},placeholder:"••••••••",className:(0,z.cn)("flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-colors",n.password&&"border-destructive focus-visible:ring-destructive")}),n.password&&(0,t.jsx)("p",{className:"text-xs text-destructive font-medium",children:n.password})]}),(0,t.jsxs)("button",{type:"submit",disabled:d,className:"inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full cursor-pointer transition-colors disabled:opacity-50",children:[d&&(0,t.jsx)(T.Loader2,{className:"h-4 w-4 animate-spin"}),d?"Signing in...":"Sign In"]})]})]}),(0,t.jsxs)("p",{className:"text-center text-sm text-muted-foreground",children:["Don't have an account?"," ",(0,t.jsx)("button",{type:"button",onClick:()=>A.toast.info("Navigate to signup page."),className:"underline underline-offset-4 hover:text-primary font-medium cursor-pointer",children:"Sign up"})]})]})})}function ee({className:e}){let[r,o]=(0,s.useState)(""),[i,a]=(0,s.useState)(""),[n,l]=(0,s.useState)(""),[d,c]=(0,s.useState)(""),[m,u]=(0,s.useState)({}),[x,p]=(0,s.useState)(!1),[b,f]=(0,s.useState)(null),g=(0,s.useMemo)(()=>(function(e){if(!e)return{score:0,label:"Enter password",color:"bg-muted"};let t=0;switch(e.length>=8&&t++,/[0-9]/.test(e)&&t++,/[A-Z]/.test(e)&&t++,/[^A-Za-z0-9]/.test(e)&&t++,t){case 1:return{score:1,label:"Weak",color:"bg-rose-500"};case 2:return{score:2,label:"Fair",color:"bg-amber-500"};case 3:return{score:3,label:"Good",color:"bg-blue-500"};case 4:return{score:4,label:"Strong",color:"bg-emerald-500"};default:return{score:1,label:"Too short",color:"bg-rose-500"}}})(d),[d]),h=e=>{f(e),setTimeout(()=>{f(null),A.toast.success(`Connected with ${"github"===e?"GitHub":"Google"} OAuth!`)},1e3)};return(0,t.jsx)("div",{className:(0,z.cn)("rounded-xl border bg-background shadow-sm overflow-hidden flex items-center justify-center p-6 sm:p-8",e),children:(0,t.jsxs)("div",{className:"w-full max-w-md space-y-6",children:[(0,t.jsxs)("div",{className:"text-center space-y-2",children:[(0,t.jsx)("h2",{className:"text-2xl font-bold tracking-tight",children:"Create an account"}),(0,t.jsx)("p",{className:"text-muted-foreground text-sm",children:"Enter your details to get started"})]}),(0,t.jsxs)("div",{className:"space-y-4",children:[(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("button",{type:"button",disabled:null!==b||x,onClick:()=>h("github"),className:"inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer disabled:opacity-50",children:["github"===b?(0,t.jsx)(T.Loader2,{className:"h-4 w-4 animate-spin"}):(0,t.jsx)("svg",{className:"h-4 w-4",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,t.jsx)("path",{d:"M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"})}),"GitHub"]}),(0,t.jsxs)("button",{type:"button",disabled:null!==b||x,onClick:()=>h("google"),className:"inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer disabled:opacity-50",children:["google"===b?(0,t.jsx)(T.Loader2,{className:"h-4 w-4 animate-spin"}):(0,t.jsxs)("svg",{className:"h-4 w-4",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[(0,t.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,t.jsx)("path",{d:"m15 9-6 6"}),(0,t.jsx)("path",{d:"m9 9 6 6"})]}),"Google"]})]}),(0,t.jsxs)("div",{className:"relative",children:[(0,t.jsx)("div",{className:"absolute inset-0 flex items-center",children:(0,t.jsx)("span",{className:"w-full border-t"})}),(0,t.jsx)("div",{className:"relative flex justify-center text-xs uppercase",children:(0,t.jsx)("span",{className:"bg-background px-2 text-muted-foreground",children:"Or continue with"})})]}),(0,t.jsxs)("form",{onSubmit:e=>{let t;e.preventDefault(),(t={},r.trim()||(t.firstName="First name is required"),n.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)||(t.email="Please enter a valid email address"):t.email="Email is required",d?d.length<8&&(t.password="Password must be at least 8 characters"):t.password="Password is required",u(t),0!==Object.keys(t).length)?A.toast.error("Please fill in all required fields"):(p(!0),setTimeout(()=>{p(!1),A.toast.success(`Account created for ${r} (${n})!`)},1200))},className:"space-y-3",noValidate:!0,children:[(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-3",children:[(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)("label",{className:"text-sm font-medium leading-none",children:"First name"}),(0,t.jsx)("input",{type:"text",value:r,onChange:e=>{o(e.target.value),m.firstName&&u(e=>({...e,firstName:void 0}))},placeholder:"John",className:(0,z.cn)("flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",m.firstName&&"border-destructive focus-visible:ring-destructive")}),m.firstName&&(0,t.jsx)("p",{className:"text-xs text-destructive font-medium",children:m.firstName})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)("label",{className:"text-sm font-medium leading-none",children:"Last name"}),(0,t.jsx)("input",{type:"text",value:i,onChange:e=>a(e.target.value),placeholder:"Doe",className:"flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"})]})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)("label",{className:"text-sm font-medium leading-none",children:"Email"}),(0,t.jsx)("input",{type:"email",value:n,onChange:e=>{l(e.target.value),m.email&&u(e=>({...e,email:void 0}))},placeholder:"m@example.com",className:(0,z.cn)("flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",m.email&&"border-destructive focus-visible:ring-destructive")}),m.email&&(0,t.jsx)("p",{className:"text-xs text-destructive font-medium",children:m.email})]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)("label",{className:"text-sm font-medium leading-none",children:"Password"}),(0,t.jsx)("input",{type:"password",value:d,onChange:e=>{c(e.target.value),m.password&&u(e=>({...e,password:void 0}))},placeholder:"••••••••",className:(0,z.cn)("flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors",m.password&&"border-destructive focus-visible:ring-destructive")}),m.password&&(0,t.jsx)("p",{className:"text-xs text-destructive font-medium",children:m.password}),(0,t.jsx)("div",{className:"flex gap-1.5 mt-2",children:[1,2,3,4].map(e=>(0,t.jsx)("div",{className:(0,z.cn)("h-1.5 flex-1 rounded-full transition-all duration-300",g.score>=e?g.color:"bg-muted")},e))}),(0,t.jsxs)("p",{className:"text-xs text-muted-foreground",children:["Password strength:"," ",(0,t.jsx)("span",{className:"font-medium text-foreground",children:g.label})]})]}),(0,t.jsxs)("button",{type:"submit",disabled:x,className:"inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full cursor-pointer transition-colors disabled:opacity-50",children:[x&&(0,t.jsx)(T.Loader2,{className:"h-4 w-4 animate-spin"}),x?"Creating Account...":"Create Account"]})]})]}),(0,t.jsxs)("p",{className:"text-center text-sm text-muted-foreground",children:["Already have an account?"," ",(0,t.jsx)("button",{type:"button",onClick:()=>A.toast.info("Navigate to sign in page."),className:"underline underline-offset-4 hover:text-primary font-medium cursor-pointer",children:"Sign in"})]})]})})}e.i(745216);var et=e.i(933377),es=e.i(271567);let er=[{id:"working",label:"Working",desc:"Active background task or code execution"},{id:"searching",label:"Searching",desc:"Querying index, web, or vector database"},{id:"solving",label:"Solving",desc:"Multi-step reasoning and deduction"},{id:"listening",label:"Listening",desc:"Awaiting audio input or voice streaming"},{id:"connecting",label:"Connecting",desc:"Establishing websocket / peer connection"},{id:"composing",label:"Composing",desc:"Streaming LLM generative response"},{id:"breathing",label:"Breathing",desc:"Idle state waiting for user prompt"}];function eo({className:e,forceMode:r}){let[o,i]=(0,s.useState)("working"),[a,n]=(0,s.useState)(1),[l,d]=(0,s.useState)(64),c="mobile"===r,m=er.find(e=>e.id===o)||er[0];return(0,t.jsx)("div",{className:(0,z.cn)("w-full max-w-4xl mx-auto space-y-6",e),children:(0,t.jsxs)("div",{className:(0,z.cn)("rounded-2xl border bg-card/60 backdrop-blur-md p-6 sm:p-8 shadow-sm flex gap-8 items-center justify-between",c?"flex-col":"flex-col md:flex-row"),children:[(0,t.jsxs)("div",{className:"flex-1 flex flex-col items-center justify-center p-6 bg-muted/20 border border-border/40 rounded-2xl min-h-[260px] w-full",children:[(0,t.jsxs)("div",{className:"relative flex items-center justify-center",children:[(0,t.jsx)("div",{className:"absolute w-32 h-32 rounded-full bg-primary/20 blur-2xl animate-pulse pointer-events-none"}),(0,t.jsx)(et.ThinkingOrb,{state:o,size:l,speed:a,theme:"auto"},`${o}-${a}-${l}`)]}),(0,t.jsxs)("div",{className:"mt-6 text-center space-y-1",children:[(0,t.jsxs)("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary",children:[(0,t.jsx)(es.Bot,{className:"h-3.5 w-3.5"}),(0,t.jsx)("span",{children:m.label})]}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:m.desc})]})]}),(0,t.jsxs)("div",{className:(0,z.cn)("flex flex-col gap-4",c?"w-full":"w-full md:w-80"),children:[(0,t.jsxs)("div",{className:"flex items-center gap-2 font-semibold text-sm",children:[(0,t.jsx)(b.Sparkles,{className:"h-4 w-4 text-primary"}),"Agent Thought States"]}),(0,t.jsx)("div",{className:"grid grid-cols-2 gap-2",children:er.map(e=>(0,t.jsx)("button",{onClick:()=>i(e.id),className:(0,z.cn)("px-3 py-2 text-xs font-medium rounded-lg text-left transition-all border cursor-pointer",o===e.id?"bg-primary text-primary-foreground border-primary shadow-xs":"bg-muted/40 text-muted-foreground border-border/60 hover:bg-muted hover:text-foreground"),children:e.label},e.id))}),(0,t.jsxs)("div",{className:"pt-2 border-t border-border/60 space-y-3",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between text-xs",children:[(0,t.jsxs)("span",{className:"text-muted-foreground",children:["Speed (",a,"x)"]}),(0,t.jsx)("div",{className:"flex gap-1.5",children:[.5,1,1.5,2].map(e=>(0,t.jsxs)("button",{onClick:()=>n(e),className:(0,z.cn)("px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer",a===e?"bg-foreground text-background":"bg-muted text-muted-foreground hover:text-foreground"),children:[e,"x"]},e))})]}),(0,t.jsxs)("div",{className:"flex items-center justify-between text-xs",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Size"}),(0,t.jsx)("div",{className:"flex gap-1.5",children:[64,20].map(e=>(0,t.jsx)("button",{onClick:()=>d(e),className:(0,z.cn)("px-2.5 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer",l===e?"bg-foreground text-background":"bg-muted text-muted-foreground hover:text-foreground"),children:64===e?"64px (Avatar)":"20px (Inline)"},e))})]})]})]})]})})}e.i(276162);var ei=e.i(131239),ea=e.i(584026);let en=(0,l.default)("crown",[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]]);function el({className:e,forceMode:r}){let[i,a]=(0,s.useState)("gold"),[n,l]=(0,s.useState)(.9),d="mobile"===r;return(0,t.jsx)("div",{className:(0,z.cn)("w-full max-w-4xl mx-auto space-y-6",e),children:(0,t.jsxs)("div",{className:(0,z.cn)("rounded-2xl border bg-card/60 backdrop-blur-md p-6 sm:p-8 shadow-sm flex gap-8 items-center justify-between",d?"flex-col":"flex-col md:flex-row"),children:[(0,t.jsxs)("div",{className:"flex-1 flex flex-col items-center justify-center p-8 bg-zinc-950 border border-zinc-800 rounded-2xl min-h-[260px] w-full text-center space-y-6",children:[(0,t.jsxs)("div",{className:"space-y-2",children:[(0,t.jsx)("span",{className:"text-xs uppercase tracking-widest text-zinc-400 font-mono font-semibold",children:"WebGL Liquid Metallic Shader"}),(0,t.jsx)("h3",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight",children:"Elevate Your Call To Actions"})]}),(0,t.jsxs)("div",{className:"flex flex-wrap items-center justify-center gap-4",children:[(0,t.jsx)(ei.MetalFx,{preset:i,strength:n,children:(0,t.jsxs)("button",{className:"h-11 px-6 rounded-xl font-medium text-sm text-white bg-zinc-900 border border-white/20 flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 active:scale-95 transition-transform",children:[(0,t.jsx)(en,{className:"w-4 h-4 text-amber-300"}),"Upgrade to Pro",(0,t.jsx)(o.ArrowRight,{className:"w-4 h-4 ml-1"})]})}),(0,t.jsx)(ei.MetalFx,{preset:"gold"===i?"silver":"gold",strength:n,children:(0,t.jsxs)("button",{className:"h-11 px-5 rounded-xl font-medium text-sm text-zinc-200 bg-zinc-900/80 border border-white/10 flex items-center gap-2 cursor-pointer shadow-md hover:scale-105 active:scale-95 transition-transform",children:[(0,t.jsx)(ea.ShieldCheck,{className:"w-4 h-4"}),"Enterprise"]})})]})]}),(0,t.jsxs)("div",{className:(0,z.cn)("flex flex-col gap-4",d?"w-full":"w-full md:w-72"),children:[(0,t.jsxs)("div",{className:"flex items-center gap-2 font-semibold text-sm",children:[(0,t.jsx)(b.Sparkles,{className:"h-4 w-4 text-amber-500"}),"Shader Customization"]}),(0,t.jsxs)("div",{className:"space-y-1.5",children:[(0,t.jsx)("label",{className:"text-xs text-muted-foreground font-medium",children:"Material Preset"}),(0,t.jsx)("div",{className:"grid grid-cols-3 gap-2",children:["gold","silver","chromatic"].map(e=>(0,t.jsx)("button",{onClick:()=>a(e),className:(0,z.cn)("px-3 py-2 text-xs font-medium rounded-lg capitalize transition-all border cursor-pointer",i===e?"bg-primary text-primary-foreground border-primary shadow-xs font-semibold":"bg-muted/40 text-muted-foreground border-border/60 hover:bg-muted hover:text-foreground"),children:e},e))})]}),(0,t.jsxs)("div",{className:"space-y-2 pt-2 border-t border-border/60",children:[(0,t.jsxs)("div",{className:"flex justify-between items-center text-xs",children:[(0,t.jsx)("span",{className:"text-muted-foreground",children:"Shine Strength"}),(0,t.jsxs)("span",{className:"font-mono font-medium",children:[Math.round(100*n),"%"]})]}),(0,t.jsx)("input",{type:"range",min:"0.2",max:"1",step:"0.05",value:n,onChange:e=>l(parseFloat(e.target.value)),className:"w-full h-1.5 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"})]})]})]})})}var ed=e.i(256302),ec=e.i(635416);function em({className:e,forceMode:r}){let[o,i]=(0,s.useState)("container");return(0,t.jsxs)("div",{className:(0,z.cn)("w-full max-w-4xl mx-auto space-y-4",e),children:[(0,t.jsxs)("div",{className:"flex items-center justify-between px-2 text-xs text-muted-foreground",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("span",{className:"w-2 h-2 rounded-full bg-emerald-500 animate-pulse"}),(0,t.jsx)("span",{children:"Sticky Stacking Context Active"})]}),(0,t.jsxs)("div",{className:"flex items-center gap-1.5 text-[11px] font-mono",children:[(0,t.jsx)("span",{children:"Scroll inside frame to see stacking effect"}),(0,t.jsx)(ec.ArrowDown,{className:"w-3.5 h-3.5 text-primary animate-bounce"})]})]}),(0,t.jsx)("div",{className:"rounded-3xl border border-border/80 bg-background shadow-2xl overflow-hidden relative",children:(0,t.jsx)("div",{className:"h-[480px] overflow-y-auto scroll-smooth",children:(0,t.jsx)(ed.StickySlides,{slideHeightClass:"h-[480px]",showIndicators:!0})})})]})}var eu=e.i(730274),ex=e.i(321207),ep=e.i(64801);let eb=(0,l.default)("check-check",[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]]);var ef=e.i(474544),eg=e.i(399847);let eh=(0,l.default)("corner-up-left",[["path",{d:"M20 20v-7a4 4 0 0 0-4-4H4",key:"1nkjon"}],["path",{d:"M9 14 4 9l5-5",key:"102s5s"}]]);var ev=e.i(573474);let ej=(0,l.default)("forward",[["path",{d:"m15 17 5-5-5-5",key:"nf172w"}],["path",{d:"M4 18v-2a4 4 0 0 1 4-4h12",key:"jmiej9"}]]);var eN=e.i(799676),ew=e.i(487486);let ey={maya:{role:"host",name:"Maya Chen",handle:"Maya",initials:"MC",avatarColor:"bg-orange-500/20 text-orange-600 dark:text-orange-400 border border-orange-500/30"},jordan:{role:"co-host",name:"Jordan Lee",handle:"Jordan",initials:"JL",avatarColor:"bg-violet-500/20 text-violet-600 dark:text-violet-400 border border-violet-500/30"},alex:{role:"guest",name:"Alex Morgan",handle:"Alex",initials:"AM",avatarColor:"bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/30"},you:{role:"co-host",name:"Sam Rivera",handle:"You",initials:"SR",avatarColor:"bg-primary text-primary-foreground"}},ek=[{emoji:"👍",label:"Thumbs up"},{emoji:"❤️",label:"Heart"},{emoji:"😂",label:"Laugh"},{emoji:"😮",label:"Surprised"},{emoji:"🙏",label:"Thanks"}],eC=[{id:1,author:"maya",text:"The new design direction is ready for our first look.",dateLabel:"Today",time:"10:42",reactions:[],forwarded:!0},{id:2,author:"maya",text:"Would love your eyes on the component micro-interactions before we share it with the team.",dateLabel:"Today",time:"10:42",reactions:[]},{id:3,author:"jordan",text:"Much calmer. The spacing and subtle borders make all the difference ✨",dateLabel:"Today",time:"10:44",reactions:[{emoji:"❤️",members:["maya","alex"]}]},{id:4,author:"you",text:"Agreed. Everything has a lot more room to breathe.",dateLabel:"Today",time:"10:46",reactions:[],delivery:"read"},{id:5,author:"alex",text:"Quick walkthrough at 2? @You would love your take on the final autocomplete and sheet flow.",dateLabel:"Today",time:"10:48",reactions:[]},{id:6,author:"you",text:"Sounds great — see you then. I'll test the keyboard navigation beforehand.",dateLabel:"Today",time:"10:49",replyTo:5,reactions:[{emoji:"👍",members:["jordan","maya"]}],delivery:"read"},{id:7,author:"maya",text:"Perfect. I’ll bring the coffee ☕",dateLabel:"Today",time:"10:50",reactions:[]}];function eS(){let[e,r]=(0,s.useState)(eC),[o,i]=(0,s.useState)(""),[a,n]=(0,s.useState)(null),[l,d]=(0,s.useState)(!1),[c,m]=(0,s.useState)("active"),[u,p]=(0,s.useState)(!1),b=(0,s.useRef)(null),f=()=>{b.current&&(b.current.scrollTop=b.current.scrollHeight)};(0,s.useEffect)(()=>{f()},[e,l]);let g=(e,t)=>{r(s=>s.map(s=>{let r;if(s.id!==e)return s;let o=s.reactions.find(e=>e.emoji===t);if(o)if(o.members.includes("you")){let e=o.members.filter(e=>"you"!==e);r=0===e.length?s.reactions.filter(e=>e.emoji!==t):s.reactions.map(s=>s.emoji===t?{...s,members:e}:s)}else r=s.reactions.map(e=>e.emoji===t?{...e,members:[...e.members,"you"]}:e);else r=[...s.reactions,{emoji:t,members:["you"]}];return{...s,reactions:r}}))};return(0,t.jsxs)("div",{className:"w-full max-w-4xl mx-auto rounded-2xl border border-border bg-card text-card-foreground shadow-xl overflow-hidden flex flex-col h-[680px]",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between px-5 py-3.5 border-b border-border bg-muted/30",children:[(0,t.jsxs)("div",{className:"flex items-center gap-3",children:[(0,t.jsxs)("div",{className:"relative",children:[(0,t.jsx)(eN.Avatar,{className:"size-10 border border-border/80",children:(0,t.jsx)(eN.AvatarFallback,{className:"bg-primary/10 text-primary font-semibold text-sm",children:"DS"})}),(0,t.jsx)("span",{className:"absolute bottom-0 right-0 size-3 rounded-full bg-emerald-500 border-2 border-background"})]}),(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsx)("h2",{className:"font-semibold text-sm text-foreground",children:"Design System Sync"}),(0,t.jsx)(ew.Badge,{variant:"outline",className:"text-[10px] px-1.5 py-0 h-4",children:"4 members"})]}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground truncate max-w-xs",children:"Maya, Jordan, Alex, and You"})]})]}),(0,t.jsx)("div",{className:"flex items-center gap-1.5 bg-muted/60 p-1 rounded-xl border border-border/60",children:[{id:"active",label:"Active"},{id:"typing",label:"Typing"},{id:"receipts",label:"Receipts"},{id:"empty",label:"Empty"}].map(e=>(0,t.jsx)("button",{onClick:()=>{var t;m(t=e.id),"active"===t?(r(eC),d(!1)):"typing"===t?(r(eC),d(!0)):"receipts"===t?(r([...eC.slice(0,2),{id:21,author:"you",text:"Sending the latest update to production…",dateLabel:"Today",time:"10:50",reactions:[],delivery:"sending"},{id:22,author:"you",text:"The release notes have been dispatched to staging.",dateLabel:"Today",time:"10:51",reactions:[],delivery:"sent"},{id:23,author:"you",text:"Delivered to all reviewers on Slack and Github.",dateLabel:"Today",time:"10:52",reactions:[],delivery:"delivered"},{id:24,author:"you",text:"Confirmed read by engineering leads.",dateLabel:"Today",time:"10:53",reactions:[],delivery:"read"}]),d(!1)):"empty"===t&&(r([]),d(!1))},className:(0,z.cn)("px-2.5 py-1 text-xs rounded-lg font-medium transition-all",c===e.id?"bg-background text-foreground shadow-xs":"text-muted-foreground hover:text-foreground"),children:e.label},e.id))})]}),(0,t.jsxs)("div",{ref:b,onScroll:e=>{let t=e.currentTarget;p(!(t.scrollHeight-t.scrollTop-t.clientHeight<40))},className:"flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 relative bg-zinc-50/40 dark:bg-zinc-950/40",children:[0===e.length?(0,t.jsxs)("div",{className:"h-full flex flex-col items-center justify-center text-center p-8 space-y-3",children:[(0,t.jsx)("div",{className:"size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center",children:(0,t.jsx)(q.Users,{className:"size-6"})}),(0,t.jsxs)("div",{className:"space-y-1",children:[(0,t.jsx)("h3",{className:"font-semibold text-sm",children:"No messages yet"}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground max-w-sm",children:"Be the first to start the sync. Send a message below to kick off the conversation!"})]})]}):e.map((s,o)=>{let i="you"===s.author,a=ey[s.author],l=s.replyTo?e.find(e=>e.id===s.replyTo):void 0;return(0,t.jsxs)("div",{className:(0,z.cn)("group relative flex gap-3 max-w-[85%] sm:max-w-[75%]",i?"ml-auto flex-row-reverse":"mr-auto"),children:[!i&&(0,t.jsx)(eN.Avatar,{className:"size-8 shrink-0 mt-0.5 border border-border",children:(0,t.jsx)(eN.AvatarFallback,{className:(0,z.cn)("text-xs font-semibold",a.avatarColor),children:a.initials})}),(0,t.jsxs)("div",{className:(0,z.cn)("space-y-1",i&&"items-end flex flex-col"),children:[(0,t.jsxs)("div",{className:(0,z.cn)("flex items-center gap-2 text-[11px] text-muted-foreground px-1",i&&"flex-row-reverse"),children:[(0,t.jsx)("span",{className:"font-medium text-foreground",children:a.name}),"guest"!==a.role&&(0,t.jsx)("span",{className:"text-[9px] uppercase tracking-wider px-1 py-0.2 rounded bg-muted text-muted-foreground font-semibold",children:a.role}),(0,t.jsx)("span",{children:s.time})]}),l&&(0,t.jsxs)("div",{className:(0,z.cn)("flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs bg-muted/60 border border-border/60 text-muted-foreground mb-1",i?"border-r-2 border-r-primary":"border-l-2 border-l-primary"),children:[(0,t.jsx)(eh,{className:"size-3 text-primary shrink-0"}),(0,t.jsxs)("span",{className:"font-semibold text-foreground",children:[ey[l.author].handle,":"]}),(0,t.jsx)("span",{className:"truncate",children:l.text})]}),(0,t.jsxs)("div",{className:(0,z.cn)("relative rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs transition-colors",i?"bg-primary text-primary-foreground rounded-tr-xs":"bg-card border border-border/80 text-foreground rounded-tl-xs",s.deletedReason&&"italic text-muted-foreground bg-muted/40 border-dashed"),children:[s.deletedReason?(0,t.jsx)("span",{children:"Message deleted"}):(0,t.jsxs)("div",{children:[s.forwarded&&(0,t.jsxs)("div",{className:"flex items-center gap-1 text-[10px] opacity-75 font-medium mb-1",children:[(0,t.jsx)(ej,{className:"size-3"}),(0,t.jsx)("span",{children:"Forwarded"})]}),(0,t.jsx)("p",{children:s.text})]}),i&&s.delivery&&(0,t.jsxs)("div",{className:"flex items-center justify-end gap-1 mt-1 text-[10px] text-primary-foreground/80",children:["sending"===s.delivery&&(0,t.jsx)(ef.Clock,{className:"size-3 animate-spin"}),"sent"===s.delivery&&(0,t.jsx)(x.Check,{className:"size-3"}),"delivered"===s.delivery&&(0,t.jsx)(eb,{className:"size-3"}),"read"===s.delivery&&(0,t.jsx)(eb,{className:"size-3 text-cyan-200"}),"failed"===s.delivery&&(0,t.jsx)(eg.AlertCircle,{className:"size-3 text-rose-300"})]})]}),s.reactions.length>0&&(0,t.jsx)("div",{className:(0,z.cn)("flex flex-wrap items-center gap-1 pt-0.5",i&&"justify-end"),children:s.reactions.map(e=>{let r=e.members.includes("you");return(0,t.jsxs)("button",{onClick:()=>g(s.id,e.emoji),className:(0,z.cn)("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border transition-all",r?"bg-primary/10 border-primary text-primary font-medium":"bg-muted/70 border-border hover:bg-muted text-muted-foreground"),children:[(0,t.jsx)("span",{children:e.emoji}),(0,t.jsx)("span",{className:"text-[10px]",children:e.members.length})]},e.emoji)})})]}),(0,t.jsxs)("div",{className:(0,z.cn)("absolute -top-3.5 hidden group-hover:flex items-center gap-0.5 bg-background border border-border rounded-full p-0.5 shadow-md z-10",i?"left-0":"right-0"),children:[ek.slice(0,3).map(e=>(0,t.jsx)("button",{onClick:()=>g(s.id,e.emoji),className:"size-6 flex items-center justify-center rounded-full hover:bg-muted text-xs transition-colors",title:e.label,children:e.emoji},e.emoji)),(0,t.jsx)("button",{onClick:()=>n(s),className:"size-6 flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors",title:"Reply",children:(0,t.jsx)(eh,{className:"size-3.5"})}),i&&!s.deletedReason&&(0,t.jsx)("button",{onClick:()=>{var e;return e=s.id,void r(t=>t.map(t=>t.id===e?{...t,text:"",reactions:[],deletedReason:"sender"}:t))},className:"size-6 flex items-center justify-center rounded-full hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500 transition-colors",title:"Delete",children:(0,t.jsx)(ev.Trash2,{className:"size-3.5"})})]})]},s.id)}),l&&(0,t.jsxs)("div",{className:"flex items-center gap-3 mr-auto animate-fade-in",children:[(0,t.jsx)(eN.Avatar,{className:"size-8 shrink-0 border border-border",children:(0,t.jsx)(eN.AvatarFallback,{className:"bg-violet-500/20 text-violet-600 text-xs font-semibold",children:"JL"})}),(0,t.jsxs)("div",{className:"rounded-2xl rounded-tl-xs px-3.5 py-2 bg-card border border-border/80 shadow-xs flex items-center gap-1.5",children:[(0,t.jsx)("span",{className:"size-1.5 rounded-full bg-muted-foreground animate-bounce"}),(0,t.jsx)("span",{className:"size-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.2s]"}),(0,t.jsx)("span",{className:"size-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.4s]"}),(0,t.jsx)("span",{className:"text-xs text-muted-foreground ml-1.5 font-medium",children:"Jordan Lee is typing..."})]})]})]}),u&&(0,t.jsx)("button",{onClick:f,className:"absolute bottom-24 right-8 size-9 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-105 transition-all",children:(0,t.jsx)(ec.ArrowDown,{className:"size-4"})}),(0,t.jsxs)("div",{className:"p-3 sm:p-4 border-t border-border bg-card",children:[a&&(0,t.jsxs)("div",{className:"flex items-center justify-between px-3 py-1.5 rounded-xl bg-muted/60 border border-border mb-2 text-xs",children:[(0,t.jsxs)("div",{className:"flex items-center gap-2 truncate",children:[(0,t.jsx)(eh,{className:"size-3.5 text-primary shrink-0"}),(0,t.jsxs)("span",{className:"font-medium text-foreground",children:["Replying to ",ey[a.author].name,":"]}),(0,t.jsx)("span",{className:"text-muted-foreground truncate max-w-sm",children:a.text})]}),(0,t.jsx)("button",{onClick:()=>n(null),className:"text-muted-foreground hover:text-foreground text-xs px-1",children:"✕"})]}),(0,t.jsxs)("form",{onSubmit:e=>{if(e&&e.preventDefault(),!o.trim())return;let t={id:Date.now(),author:"you",text:o.trim(),dateLabel:"Today",time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),replyTo:a?a.id:void 0,reactions:[],delivery:"sent"};r(e=>[...e,t]),i(""),n(null),setTimeout(()=>{r(e=>e.map(e=>e.id===t.id?{...e,delivery:"delivered"}:e))},1e3),setTimeout(()=>{r(e=>e.map(e=>e.id===t.id?{...e,delivery:"read"}:e))},2200),setTimeout(()=>{d(!0)},2800),setTimeout(()=>{d(!1);let e={id:Date.now()+1,author:"jordan",text:"Got it! Looking sharp on my screen too.",dateLabel:"Today",time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),reactions:[{emoji:"👍",members:["you"]}]};r(t=>[...t,e])},4500)},className:"flex items-center gap-2",children:[(0,t.jsx)(M.Button,{type:"button",variant:"ghost",size:"icon",className:"size-9 rounded-xl text-muted-foreground hover:text-foreground shrink-0",title:"Attach file",children:(0,t.jsx)(ep.Paperclip,{className:"size-4"})}),(0,t.jsxs)("div",{className:"relative flex-1",children:[(0,t.jsx)("input",{type:"text",value:o,onChange:e=>i(e.target.value),placeholder:a?"Write your reply...":"Write a message...",className:"w-full h-10 rounded-xl border border-input bg-background px-3.5 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"}),(0,t.jsx)("button",{type:"button",onClick:()=>i(e=>e+" ✨"),className:"absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",title:"Add sparkles",children:(0,t.jsx)(ex.Smile,{className:"size-4"})})]}),(0,t.jsx)(M.Button,{type:"submit",disabled:!o.trim(),className:"size-10 rounded-xl px-0 shrink-0 gap-1.5",children:(0,t.jsx)(eu.Send,{className:"size-4"})})]})]})]})}let eT=(0,l.default)("file-code",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}]]);var eM=e.i(604139);function ez({files:e,defaultTab:r}){let[o,i]=(0,s.useState)(r||e[0]?.name||""),[a,n]=(0,s.useState)(!1),l=e.find(e=>e.name===o)||e[0];return(0,t.jsxs)("div",{className:"rounded-2xl border bg-zinc-950 text-zinc-100 overflow-hidden shadow-xl",children:[(0,t.jsxs)("div",{className:"flex flex-wrap items-center justify-between border-b border-zinc-800 bg-zinc-900/60 px-4 py-2.5 gap-2",children:[(0,t.jsx)("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none",children:e.map(e=>(0,t.jsxs)("button",{onClick:()=>i(e.name),className:`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${o===e.name?"bg-zinc-800 text-zinc-100 font-medium shadow-sm border border-zinc-700/60":"text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"}`,children:[e.name.includes("install")||e.name.includes("Install")?(0,t.jsx)(eM.Terminal,{className:"h-3.5 w-3.5 text-amber-400"}):(0,t.jsx)(eT,{className:"h-3.5 w-3.5 text-blue-400"}),e.name]},e.name))}),(0,t.jsxs)("div",{className:"flex items-center gap-3 ml-auto",children:[(0,t.jsx)("span",{className:"text-[11px] font-mono text-zinc-400 hidden sm:inline-block",children:l?.path}),(0,t.jsx)("button",{onClick:()=>{l&&(navigator.clipboard.writeText(l.code),n(!0),setTimeout(()=>n(!1),2e3))},className:"flex items-center gap-1.5 text-xs text-zinc-300 hover:text-zinc-100 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700/80 px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0",children:a?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-400"}),(0,t.jsx)("span",{className:"text-emerald-400 font-medium",children:"Copied!"})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5 text-zinc-400"}),(0,t.jsx)("span",{children:"Copy Code"})]})})]})]}),l?.description&&(0,t.jsx)("div",{className:"bg-zinc-900/30 px-6 py-2 border-b border-zinc-800/60 text-xs text-zinc-400",children:l.description}),(0,t.jsx)("div",{className:"p-6 overflow-x-auto max-h-[560px] overflow-y-auto font-mono text-xs leading-relaxed text-zinc-300",children:(0,t.jsx)("pre",{className:"tab-size-2",children:(0,t.jsx)("code",{children:l?.code})})})]})}let eA=[{name:"interactive-checkout.tsx",path:"src/components/blocks/interactive-checkout.tsx",description:"Full component implementation with animated cart, dynamic item counters, and fully responsive layout.",code:`"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, ShoppingCart, X, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/utils";
import NumberFlow from "@number-flow/react";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  color: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface InteractiveCheckoutProps {
  products?: Product[];
  className?: string;
  forceMode?: "desktop" | "tablet" | "mobile";
}

export const defaultProducts: Product[] = [
  {
    id: "1",
    name: "Air Max 90",
    price: 129.99,
    category: "Running",
    image:
      "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/shoes-d2GWFGnVlkkUneRD3x2xDbUVHO1qMp",
    color: "Black/White",
  },
  {
    id: "2",
    name: "Ultra Boost",
    price: 179.99,
    category: "Performance",
    image:
      "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/shoes-d2GWFGnVlkkUneRD3x2xDbUVHO1qMp",
    color: "Grey/Blue",
  },
  {
    id: "3",
    name: "Classic Trainer",
    price: 89.99,
    category: "Casual",
    image:
      "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/shoes-d2GWFGnVlkkUneRD3x2xDbUVHO1qMp",
    color: "White/Red",
  },
];

function InteractiveCheckout({
  products = defaultProducts,
  className,
  forceMode,
}: InteractiveCheckoutProps) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const isMobile = forceMode === "mobile";
  const isDesktop = forceMode === "desktop";

  const addToCart = (product: Product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);
      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.id === productId) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      })
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className={cn("@container w-full max-w-4xl mx-auto", className)}>
      <div
        className={cn(
          "flex gap-6",
          isMobile
            ? "flex-col"
            : isDesktop
            ? "flex-col md:flex-row"
            : "flex-col @[720px]:flex-row"
        )}
      >
        {/* Products List */}
        <div className="flex-1 space-y-3 min-w-0">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "group",
                "p-3.5 sm:p-4 rounded-xl",
                "bg-white dark:bg-zinc-900",
                "border border-zinc-200 dark:border-zinc-800",
                "hover:border-zinc-300 dark:hover:border-zinc-700",
                "transition-all duration-200"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className={cn(
                      "relative w-12 h-12 rounded-lg overflow-hidden shrink-0",
                      "bg-zinc-100 dark:bg-zinc-800",
                      "transition-colors duration-200",
                      "group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700"
                    )}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate max-w-[120px] sm:max-w-none">
                        {product.name}
                      </h3>
                      <span className="px-2 py-0.5 text-[10px] sm:text-xs rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 shrink-0">
                        {product.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">\${product.price}</span>
                      <span>•</span>
                      <span className="truncate">{product.color}</span>
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => addToCart(product)}
                  className="gap-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={cn(
            "flex flex-col",
            "p-4 rounded-xl",
            "bg-white dark:bg-zinc-900",
            "border border-zinc-200 dark:border-zinc-800",
            isMobile
              ? "w-full min-w-0"
              : isDesktop
              ? "w-full md:w-80 md:sticky md:top-4 max-h-[32rem]"
              : "w-full @[720px]:w-80 @[720px]:sticky @[720px]:top-4 max-h-[32rem]"
          )}
        >
          <div className="flex items-center gap-2 mb-3">
            <ShoppingCart className="w-4 h-4 text-zinc-500" />
            <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              Cart ({totalItems})
            </h2>
          </div>

          <motion.div
            className={cn(
              "flex-1 overflow-y-auto",
              "min-h-0",
              "-mx-2 px-2 sm:-mx-4 sm:px-4",
              "space-y-3"
            )}
          >
            {cart.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                Your cart is empty. Add items to checkout.
              </div>
            ) : (
              <AnimatePresence initial={false} mode="popLayout">
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      opacity: { duration: 0.2 },
                      layout: { duration: 0.2 },
                    }}
                    className={cn(
                      "flex items-center gap-3",
                      "p-2.5 rounded-lg",
                      "bg-zinc-50 dark:bg-zinc-800/50",
                      "mb-3"
                    )}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                          {item.name}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer shrink-0"
                        >
                          <X className="w-3 h-3 text-zinc-400" />
                        </motion.button>
                      </div>
                      <div className="flex items-center justify-between mt-1.5 gap-2">
                        <div className="flex items-center gap-1 shrink-0">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </motion.button>
                          <motion.span
                            layout
                            className="text-xs text-zinc-600 dark:text-zinc-400 w-4 text-center font-medium"
                          >
                            {item.quantity}
                          </motion.span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 rounded-md hover:bg-zinc-200 dark:hover:bg-zinc-700 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                        </div>
                        <motion.span
                          layout
                          className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 shrink-0"
                        >
                          \${(item.price * item.quantity).toFixed(2)}
                        </motion.span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </motion.div>

          <motion.div
            layout
            className={cn(
              "pt-3 mt-3",
              "border-t border-zinc-200 dark:border-zinc-800",
              "bg-white dark:bg-zinc-900"
            )}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                Total
              </span>
              <motion.span
                layout
                className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
              >
                <NumberFlow value={totalPrice} />
              </motion.span>
            </div>
            <Button size="sm" className="w-full gap-2 cursor-pointer">
              <CreditCard className="w-4 h-4" />
              Checkout
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export { InteractiveCheckout };
export default InteractiveCheckout;`},{name:"demo.tsx",path:"src/app/checkout-example.tsx",description:"Example page showing how to import and use the InteractiveCheckout component.",code:`import { InteractiveCheckout, Product } from "@/components/blocks/interactive-checkout";

const sampleProducts: Product[] = [
  {
    id: "1",
    name: "Air Max 90",
    price: 129.99,
    category: "Running",
    image: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/shoes-d2GWFGnVlkkUneRD3x2xDbUVHO1qMp",
    color: "Black/White",
  },
  {
    id: "2",
    name: "Ultra Boost",
    price: 179.99,
    category: "Performance",
    image: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/shoes-d2GWFGnVlkkUneRD3x2xDbUVHO1qMp",
    color: "Grey/Blue",
  },
  {
    id: "3",
    name: "Classic Trainer",
    price: 89.99,
    category: "Casual",
    image: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/shoes-d2GWFGnVlkkUneRD3x2xDbUVHO1qMp",
    color: "White/Red",
  },
];

export default function CheckoutPage() {
  return (
    <div className="min-h-screen p-6 md:p-12 bg-zinc-50 dark:bg-zinc-950">
      <InteractiveCheckout products={sampleProducts} />
    </div>
  );
}`},{name:"button.tsx",path:"src/components/ui/button.tsx",description:"Required button component used inside InteractiveCheckout.",code:`import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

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
        default: "h-8 gap-1.5 px-2.5",
        xs: "h-6 gap-1 rounded-md px-2 text-xs",
        sm: "h-7 gap-1 rounded-md px-2.5 text-[0.8rem]",
        lg: "h-9 gap-1.5 px-2.5",
        icon: "size-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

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
  );
}

export { Button, buttonVariants };`},{name:"Install & Tailwind",path:"Terminal & tailwind.config.ts",description:"Dependencies and Tailwind CSS setup for interactive checkout.",code:`### 1. Install Dependencies

npm install @number-flow/react framer-motion lucide-react @base-ui/react class-variance-authority clsx tailwind-merge

# Or with pnpm:
pnpm add @number-flow/react framer-motion lucide-react @base-ui/react class-variance-authority clsx tailwind-merge

# Or with yarn:
yarn add @number-flow/react framer-motion lucide-react @base-ui/react class-variance-authority clsx tailwind-merge

---

### 2. Add Helper Utility (src/lib/utils.ts)

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

---

### 3. Tailwind CSS Support

This block uses modern responsive layout and CSS Container Queries (@container, @[720px]:flex-row).
- Tailwind v4: Works natively out of the box!
- Tailwind v3: Add @tailwindcss/container-queries plugin if you want container-query based responsiveness:
  npm install -D @tailwindcss/container-queries`}],eP=[{name:"shining-text.tsx",path:"src/components/ui/shining-text.tsx",description:"Component providing an animated gradient shimmer/sweep text effect.",code:`"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ShiningTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  duration?: number;
  shimmerColor?: string;
  className?: string;
}

export function ShiningText({
  children,
  duration = 3,
  shimmerColor,
  className,
  ...props
}: ShiningTextProps) {
  const dynamicStyle: React.CSSProperties = {
    animationDuration: \`\${duration}s\`,
    ...(shimmerColor
      ? {
          backgroundImage: \`linear-gradient(110deg, #64748b 40%, \${shimmerColor} 50%, #64748b 60%)\`,
        }
      : {}),
    ...props.style,
  };

  return (
    <span
      className={cn(
        "inline-block bg-[length:250%_100%] bg-clip-text text-transparent animate-[shining-sweep_3s_linear_infinite]",
        "bg-[linear-gradient(110deg,#64748b,45%,#0f172a,55%,#64748b)] dark:bg-[linear-gradient(110deg,#71717a,45%,#ffffff,55%,#71717a)]",
        className
      )}
      style={dynamicStyle}
      {...props}
    >
      {children}
    </span>
  );
}

export default ShiningText;`},{name:"demo.tsx",path:"src/app/shining-text-example.tsx",description:"Usage examples for ShiningText animation.",code:`import { ShiningText } from "@/components/ui/shining-text";

export default function Example() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
        Next Generation <ShiningText duration={3}>User Interface</ShiningText>
      </h1>

      <p className="text-xl text-muted-foreground">
        Crafted with <ShiningText shimmerColor="#38bdf8" duration={2.5}>Tailwind CSS</ShiningText> and React.
      </p>
    </div>
  );
}`},{name:"globals.css",path:"src/app/globals.css",description:"Keyframe animation for the shining sweep effect.",code:`/* Add to your globals.css or Tailwind config: */

@keyframes shining-sweep {
  0% {
    background-position: 200% center;
  }
  100% {
    background-position: -200% center;
  }
}`},{name:"Install",path:"Terminal",description:"Dependencies needed for Shining Text.",code:"npm install lucide-react clsx tailwind-merge"}],eR=[{name:"dashboard-01.tsx",path:"src/components/blocks/dashboard-01.tsx",description:"Complete modern dashboard layout with responsive sidebar, KPI cards, and document feed.",code:`"use client";

import React from "react";
import { LayoutDashboard, RotateCw, PieChart, FileText, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Dashboard01Props {
  className?: string;
  forceMode?: "desktop" | "tablet" | "mobile";
}

export function Dashboard01({ className, forceMode }: Dashboard01Props) {
  const isMobile = forceMode === "mobile";

  return (
    <div
      className={cn(
        "rounded-xl border bg-background shadow-sm overflow-hidden flex min-h-[480px]",
        isMobile ? "flex-col" : "flex-col md:flex-row",
        className
      )}
    >
      {/* Sidebar */}
      <div
        className={cn(
          "border-r bg-muted/20 p-4 flex flex-col gap-6",
          isMobile ? "w-full border-b border-r-0" : "w-full md:w-64"
        )}
      >
        <div className="flex items-center gap-2 font-semibold">
          <div className="h-6 w-6 rounded-full border border-foreground flex items-center justify-center">
            <div className="h-3 w-3 rounded-full bg-foreground" />
          </div>
          Acme Inc.
        </div>
        <button className="w-full rounded-md bg-foreground text-background py-2 text-sm font-medium flex items-center justify-between px-3 cursor-pointer hover:bg-foreground/90 transition-colors">
          Quick Create <span className="h-4 w-4 bg-background/20 rounded flex items-center justify-center text-[10px]">+</span>
        </button>
        <nav className="flex flex-col gap-1 text-sm font-medium text-muted-foreground">
          <a href="#" className="flex items-center gap-2 text-foreground bg-muted p-2 rounded-md">
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-2 p-2 hover:text-foreground hover:bg-muted/50 rounded-md">
            <RotateCw className="h-4 w-4" /> Lifecycle
          </a>
          <a href="#" className="flex items-center gap-2 p-2 hover:text-foreground hover:bg-muted/50 rounded-md">
            <PieChart className="h-4 w-4" /> Analytics
          </a>
          <a href="#" className="flex items-center gap-2 p-2 hover:text-foreground hover:bg-muted/50 rounded-md">
            <FileText className="h-4 w-4" /> Projects
          </a>
          <a href="#" className="flex items-center gap-2 p-2 hover:text-foreground hover:bg-muted/50 rounded-md">
            <Users className="h-4 w-4" /> Team
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col gap-6 bg-muted/5">
        <div className="flex items-center justify-between border-b pb-4">
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="flex items-center gap-2">
              <FileText className="h-4 w-4" /> Documents
            </span>
          </div>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">Q1 2026</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Total Revenue</span>
              <span className="text-emerald-500 font-semibold text-xs">+12.5%</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold">\\$1,250.00</div>
          </div>
          <div className="rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">New Customers</span>
              <span className="text-rose-500 font-semibold text-xs">-2.4%</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold">1,234</div>
          </div>
          <div className="rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Active Accounts</span>
              <span className="text-emerald-500 font-semibold text-xs">+18.2%</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold">45,678</div>
          </div>
          <div className="rounded-xl border bg-card p-5 shadow-xs flex flex-col gap-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Growth Rate</span>
              <span className="text-emerald-500 font-semibold text-xs">+4.5%</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold">4.5%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard01;`},{name:"demo.tsx",path:"src/app/dashboard-example.tsx",description:"Rendering the Dashboard01 component.",code:`import { Dashboard01 } from "@/components/blocks/dashboard-01";

export default function Page() {
  return (
    <div className="p-8">
      <Dashboard01 />
    </div>
  );
}`},{name:"Install",path:"Terminal",description:"Install dependencies.",code:"npm install lucide-react clsx tailwind-merge"}],eD=[{name:"sidebar-07.tsx",path:"src/components/blocks/sidebar-07.tsx",description:"Collapsed icon sidebar with navigation controls and content workspace.",code:`"use client";

import React from "react";
import { LayoutDashboard, Users, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Sidebar07Props {
  className?: string;
  forceMode?: "desktop" | "tablet" | "mobile";
}

export function Sidebar07({ className, forceMode }: Sidebar07Props) {
  const isMobile = forceMode === "mobile";

  return (
    <div
      className={cn(
        "rounded-xl border bg-background shadow-sm overflow-hidden flex min-h-[400px]",
        isMobile ? "flex-col" : "flex-row",
        className
      )}
    >
      <div
        className={cn(
          "border-r bg-muted/10 p-4 flex items-center gap-6",
          isMobile
            ? "w-full border-b border-r-0 flex-row justify-between"
            : "w-16 flex-col"
        )}
      >
        <div className="h-8 w-8 rounded-full border border-foreground flex items-center justify-center bg-foreground text-background font-bold text-xs shrink-0">
          A
        </div>
        <nav className={cn("flex gap-4 text-muted-foreground", isMobile ? "flex-row" : "flex-col")}>
          <button className="p-2 rounded-md bg-muted text-foreground cursor-pointer hover:bg-muted/80 transition-colors">
            <LayoutDashboard className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-md hover:bg-muted hover:text-foreground cursor-pointer transition-colors">
            <Users className="h-5 w-5" />
          </button>
          <button className="p-2 rounded-md hover:bg-muted hover:text-foreground cursor-pointer transition-colors">
            <Settings className="h-5 w-5" />
          </button>
        </nav>
      </div>
      <div className="flex-1 p-6 flex flex-col gap-4 bg-muted/5">
        <div className="flex gap-4">
          <div className="h-32 flex-1 rounded-xl border bg-card/60" />
          <div className="h-32 flex-1 rounded-xl border bg-card/60" />
          <div className="h-32 flex-1 rounded-xl border bg-card/60 hidden sm:block" />
        </div>
        <div className="flex-1 rounded-xl border bg-card/60 min-h-[140px]" />
      </div>
    </div>
  );
}

export default Sidebar07;`},{name:"Install",path:"Terminal",description:"Dependencies for Sidebar 07.",code:"npm install lucide-react clsx tailwind-merge"}],eF=[{name:"login-01.tsx",path:"src/components/blocks/login-01.tsx",description:"Complete sign-in form with OAuth providers, validation styling, and responsive layout.",code:`"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface Login01Props {
  className?: string;
  forceMode?: "desktop" | "tablet" | "mobile";
}

export function Login01({ className }: Login01Props) {
  return (
    <div className={cn("rounded-xl border bg-background shadow-sm overflow-hidden flex items-center justify-center p-6 sm:p-8", className)}>
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Welcome back</h2>
          <p className="text-muted-foreground text-sm">Sign in to your account to continue</p>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
              GitHub
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="m15 9-6 6"/>
                <path d="m9 9 6 6"/>
              </svg>
              Google
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Email</label>
              <input
                type="email"
                placeholder="m@example.com"
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium leading-none">Password</label>
                <a href="#" className="text-xs text-muted-foreground hover:text-primary underline underline-offset-4">Forgot password?</a>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full cursor-pointer transition-colors"
            >
              Sign In
            </button>
          </form>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <a href="#" className="underline underline-offset-4 hover:text-primary font-medium">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login01;`},{name:"Install",path:"Terminal",description:"Install dependencies.",code:"npm install clsx tailwind-merge"}],e$=[{name:"signup-01.tsx",path:"src/components/blocks/signup-01.tsx",description:"Complete sign-up registration form with first/last name grid, OAuth, and password strength meter.",code:`"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface Signup01Props {
  className?: string;
  forceMode?: "desktop" | "tablet" | "mobile";
}

export function Signup01({ className }: Signup01Props) {
  return (
    <div className={cn("rounded-xl border bg-background shadow-sm overflow-hidden flex items-center justify-center p-6 sm:p-8", className)}>
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Create an account</h2>
          <p className="text-muted-foreground text-sm">Enter your details to get started</p>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <button className="inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
              GitHub
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="m15 9-6 6"/>
                <path d="m9 9 6 6"/>
              </svg>
              Google
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">First name</label>
                <input
                  type="text"
                  placeholder="John"
                  className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Last name</label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Email</label>
              <input
                type="email"
                placeholder="m@example.com"
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <div className="flex gap-1 mt-2">
                <div className="h-1 flex-1 rounded-full bg-emerald-500" />
                <div className="h-1 flex-1 rounded-full bg-emerald-500" />
                <div className="h-1 flex-1 rounded-full bg-emerald-500" />
                <div className="h-1 flex-1 rounded-full bg-muted" />
              </div>
              <p className="text-xs text-muted-foreground">Password strength: Strong</p>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full cursor-pointer transition-colors"
            >
              Create Account
            </button>
          </form>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <a href="#" className="underline underline-offset-4 hover:text-primary font-medium">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup01;`},{name:"Install",path:"Terminal",description:"Install dependencies.",code:"npm install clsx tailwind-merge"}],eL=[{name:"thinking-orb.tsx",path:"src/components/ui/thinking-orb.tsx",description:"Canvas-based animated thought-orb indicator for AI and agent UIs.",code:`"use client";

import React, { useEffect, useRef } from "react";
import { resolvePreset } from "./thinking-orb/presets";
import { MODE_DRAWS } from "./thinking-orb/engine/registry";
import { useReducedMotion, useResolvedDark } from "./thinking-orb/theme";
import type { ThinkingOrbProps } from "./thinking-orb/types";

export function ThinkingOrb({
  state = "working",
  size = 64,
  theme = "auto",
  speed = 1,
  paused = false,
  style,
  ...rest
}: ThinkingOrbProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const dark = useResolvedDark(theme, ref);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = Math.min(2, (typeof devicePixelRatio !== "undefined" && devicePixelRatio) || 1);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { mode, speed: baseSpeed, opts } = resolvePreset(state, size);
    const draw = MODE_DRAWS[mode];
    const effSpeed = baseSpeed * speed;

    let animId: number;
    let start = performance.now();

    function render(now: number) {
      if (!ctx || !canvas) return;
      const t = ((now - start) / 1000) * effSpeed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      draw(ctx, t, canvas.width, canvas.height, dark, opts);
      if (!paused && !reduced) {
        animId = requestAnimationFrame(render);
      }
    }

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [state, size, dark, speed, paused, reduced]);

  return (
    <canvas
      ref={ref}
      style={{ width: size, height: size, ...style }}
      {...rest}
    />
  );
}

export default ThinkingOrb;`},{name:"demo.tsx",path:"src/app/thinking-orb-demo.tsx",description:"Usage of ThinkingOrb in an AI Assistant UI.",code:`import { ThinkingOrb } from "@/components/ui/thinking-orb";

export default function AgentStatus() {
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl border bg-card">
      <ThinkingOrb state="working" size={48} speed={1} />
      <div>
        <h4 className="text-sm font-semibold">Gemini Agent</h4>
        <p className="text-xs text-muted-foreground">Reasoning over tools & codebase…</p>
      </div>
    </div>
  );
}`},{name:"Install",path:"Terminal",description:"ThinkingOrb uses pure HTML5 canvas without external 3D libraries.",code:`npx @alvinahmad/ui add thinking-orb

# Dependencies: Pure React & Canvas (0 runtime dependencies!)`}],eI=[{name:"metal-fx.tsx",path:"src/components/ui/metal-fx.tsx",description:"WebGL liquid metallic shader effect for buttons and components.",code:`"use client";

import { forwardRef } from "react";
import { MetalFx } from "./metal-fx/MetalFx";
import type { MetalFxProps } from "./metal-fx/types";

export { MetalFx };
export default MetalFx;`},{name:"demo.tsx",path:"src/app/metal-button-demo.tsx",description:"Applying liquid gold / silver metallic shaders to call-to-action buttons.",code:`import { MetalFx } from "@/components/ui/metal-fx";

export default function MetalButtonDemo() {
  return (
    <div className="flex gap-4">
      <MetalFx preset="gold" strength={1}>
        <button className="h-11 px-6 rounded-xl font-medium text-sm text-white bg-zinc-900 border border-white/20 shadow-lg">
          Upgrade to Pro
        </button>
      </MetalFx>

      <MetalFx preset="silver" strength={0.8}>
        <button className="h-11 px-6 rounded-xl font-medium text-sm text-zinc-100 bg-zinc-900 border border-white/20 shadow-md">
          Enterprise Access
        </button>
      </MetalFx>
    </div>
  );
}`},{name:"Install",path:"Terminal",description:"Install MetalFx shader effect.",code:`npx @alvinahmad/ui add metal-fx

# Native WebGL shader (Runs on all modern browsers with hardware acceleration)`}],eV=[{name:"sticky-slides.tsx",path:"src/components/ui/sticky-slides.tsx",description:"TypeScript React component with custom slides, indicator dots, and smooth scroll.",code:`"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface StickySlideItem {
  id?: string | number;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  bgGradient?: string;
  textColor?: string;
}

export function StickySlides({ slides, slideHeightClass = "h-screen" }) {
  return (
    <div className="relative w-full">
      {slides.map((slide, index) => (
        <div
          key={slide.id || index}
          className={cn(
            "sticky top-0 w-full flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden",
            slideHeightClass,
            slide.bgGradient ? \`bg-gradient-to-b \${slide.bgGradient}\` : "bg-background",
            slide.textColor || "text-foreground"
          )}
        >
          <div className="max-w-xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-5xl font-extrabold">{slide.title}</h2>
            {slide.subtitle && <p className="text-base sm:text-lg opacity-85">{slide.subtitle}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}`},{name:"sticky-slides.jsx",path:"src/components/ui/sticky-slides.jsx",description:"Pure JavaScript JSX component.",code:`"use client";

import React from "react";

export function StickySlides({ slides, slideHeightClass = "h-screen" }) {
  return (
    <div className="relative w-full">
      {slides.map((slide, index) => (
        <div
          key={slide.id || index}
          className={\`sticky top-0 w-full flex flex-col items-center justify-center p-6 text-center \${slideHeightClass} bg-gradient-to-b \${slide.bgGradient} \${slide.textColor}\`}
        >
          <h2 className="text-4xl font-bold">{slide.title}</h2>
          {slide.subtitle && <p className="mt-2">{slide.subtitle}</p>}
        </div>
      ))}
    </div>
  );
}`},{name:"sticky-slides.ts",path:"src/components/ui/sticky-slides.ts",description:"TypeScript config definition and HTML renderer.",code:`export interface SlideData {
  title: string;
  subtitle?: string;
  bgGradient: string;
  textColor?: string;
}

export const STICKY_SLIDES_CONFIG: SlideData[] = [
  { title: "The First slide", subtitle: "Scroll Down for next slide", bgGradient: "from-green-200 to-blue-200" },
  { title: "The Second slide", subtitle: "Scroll Down for next slide", bgGradient: "from-indigo-800 to-purple-800", textColor: "text-white" },
  { title: "The Third slide", subtitle: "Scroll Down", bgGradient: "from-purple-800 to-pink-800", textColor: "text-white" },
  { title: "The Fourth slide", bgGradient: "from-blue-200 to-indigo-100", textColor: "text-slate-900" },
];`},{name:"sticky-slides.js",path:"src/components/ui/sticky-slides.js",description:"Vanilla HTML + Tailwind CSS implementation.",code:`<div class="relative">
  <div class="sticky top-0 h-screen flex flex-col items-center justify-center bg-gradient-to-b from-green-200 to-blue-200">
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
</div>`}],eO=[{name:"chat-01.tsx",path:"src/components/blocks/chat-01.tsx",description:"Complete responsive chat UI block with multi-user conversation history, delivery status receipts, thread reply, reaction chips, and interactive composer.",code:`"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Smile,
  Paperclip,
  Check,
  CheckCheck,
  Clock,
  AlertCircle,
  CornerUpLeft,
  Trash2,
  ChevronDown,
  ArrowDown,
  Users,
  Forward,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type MemberId = "maya" | "jordan" | "alex" | "you";

export interface ChatMember {
  role: "host" | "co-host" | "guest";
  name: string;
  handle: string;
  initials: string;
  avatarColor: string;
}

export const CHAT_MEMBERS: Record<MemberId, ChatMember> = {
  maya: {
    role: "host",
    name: "Maya Chen",
    handle: "Maya",
    initials: "MC",
    avatarColor: "bg-orange-500/20 text-orange-600 dark:text-orange-400 border border-orange-500/30",
  },
  jordan: {
    role: "co-host",
    name: "Jordan Lee",
    handle: "Jordan",
    initials: "JL",
    avatarColor: "bg-violet-500/20 text-violet-600 dark:text-violet-400 border border-violet-500/30",
  },
  alex: {
    role: "guest",
    name: "Alex Morgan",
    handle: "Alex",
    initials: "AM",
    avatarColor: "bg-sky-500/20 text-sky-600 dark:text-sky-400 border border-sky-500/30",
  },
  you: {
    role: "co-host",
    name: "Sam Rivera",
    handle: "You",
    initials: "SR",
    avatarColor: "bg-primary text-primary-foreground",
  },
};

export const CHAT_EMOJIS = [
  { emoji: "👍", label: "Thumbs up" },
  { emoji: "❤️", label: "Heart" },
  { emoji: "😂", label: "Laugh" },
  { emoji: "😮", label: "Surprised" },
  { emoji: "🙏", label: "Thanks" },
];

export interface ChatReaction {
  emoji: string;
  members: MemberId[];
}

export interface ChatMessage {
  id: number;
  author: MemberId;
  text: string;
  dateLabel: string;
  time: string;
  replyTo?: number;
  reactions: ChatReaction[];
  deletedReason?: "sender" | "moderator";
  forwarded?: boolean;
  delivery?: "sending" | "sent" | "delivered" | "read" | "failed";
}

export function ChatBlock() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-4xl mx-auto rounded-2xl border border-border bg-card shadow-xl overflow-hidden flex flex-col h-[640px]">
      {/* Interactive Chat Block implementation */}
    </div>
  );
}`}];e.s(["default",0,function(){let[e,l]=(0,s.useState)("Featured"),[j,N]=(0,s.useState)({shiningText:"preview",checkout:"preview",thinkingOrb:"preview",metalFx:"preview",stickySlides:"preview",chat:"preview",dashboard:"preview",sidebar:"preview",login:"preview",signup:"preview"}),[w,y]=(0,s.useState)({shiningText:"desktop",checkout:"desktop",thinkingOrb:"desktop",metalFx:"desktop",stickySlides:"desktop",chat:"desktop",dashboard:"desktop",sidebar:"desktop",login:"desktop",signup:"desktop"}),[k,C]=(0,s.useState)({}),[S,T]=(0,s.useState)({}),[M,z]=(0,s.useState)(null),A=(e,t)=>{navigator.clipboard.writeText(e),z(t),setTimeout(()=>z(null),2e3)},P=(e,t)=>{y(s=>({...s,[e]:t}))},R=e=>{C(t=>({...t,[e]:!t[e]}))},F=e=>{T(t=>({...t,[e]:(t[e]||0)+1}))},$=e=>{let t=w[e]||"desktop";return"mobile"===t?"w-full max-w-[390px] mx-auto transition-all duration-300 shadow-2xl border-2 border-border/80 rounded-[32px] overflow-hidden p-4 bg-background max-h-[640px] overflow-y-auto":"tablet"===t?"w-full max-w-[768px] mx-auto transition-all duration-300 shadow-xl border-2 border-border/60 rounded-2xl overflow-hidden p-5 bg-background":"w-full transition-all duration-300"};return(0,t.jsxs)("div",{className:"container mx-auto px-4 py-16 max-w-screen-xl",children:[(0,t.jsxs)("div",{className:"flex flex-col items-center text-center mb-16 space-y-6",children:[(0,t.jsxs)(r.default,{href:"#shining-text-block",className:"inline-flex items-center rounded-full bg-muted px-4 py-1.5 text-sm font-medium transition-colors hover:bg-muted/80",children:["✨ New Shining Text component ",(0,t.jsx)(o.ArrowRight,{className:"ml-1 h-4 w-4"})]}),(0,t.jsx)("h1",{className:"text-4xl md:text-6xl font-bold tracking-tight",children:"Building Blocks for the Web"}),(0,t.jsx)("p",{className:"text-lg md:text-xl text-muted-foreground max-w-[600px]",children:"Clean, modern building blocks. Copy and paste into your apps. Works with all React frameworks. Open Source. Free forever."}),(0,t.jsxs)("div",{className:"flex items-center gap-4 pt-4",children:[(0,t.jsx)(r.default,{href:"#blocks-grid",className:"inline-flex h-10 items-center justify-center rounded-md bg-foreground px-8 text-sm font-medium text-background shadow transition-colors hover:bg-foreground/90",children:"Browse Blocks"}),(0,t.jsx)(r.default,{href:"/components",className:"inline-flex h-10 items-center justify-center rounded-md px-8 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",children:"View Components"})]})]}),(0,t.jsxs)("div",{id:"blocks-grid",className:"flex items-center justify-between mb-8 overflow-x-auto pb-2 scroll-mt-20",children:[(0,t.jsx)("div",{role:"tablist","aria-label":"Block categories",className:"flex items-center space-x-6 text-sm font-medium",children:["Featured","Chat","AI & Agents","Text & Motion","Checkout","3D & Templates","Sidebar","Login","Signup"].map(s=>(0,t.jsx)("button",{role:"tab","aria-selected":e===s,onClick:()=>l(s),className:`py-2 transition-[color,border-color] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 rounded-sm ${e===s?"text-foreground border-b-2 border-foreground font-semibold -mb-[2px]":"text-muted-foreground hover:text-foreground"}`,children:s},s))}),(0,t.jsx)("button",{type:"button",onClick:()=>l("Featured"),className:"inline-flex items-center justify-center rounded-md bg-muted px-4 py-2 text-sm font-medium hover:bg-muted/80 shrink-0 cursor-pointer transition-[background-color,transform] duration-150 active:scale-[0.96] motion-reduce:active:scale-100 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",children:"Browse all blocks"})]}),(0,t.jsxs)("div",{className:"space-y-16",children:[("Featured"===e||"Text & Motion"===e)&&(0,t.jsxs)("div",{id:"shining-text-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,shiningText:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.shiningText?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,shiningText:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.shiningText?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(b.Sparkles,{className:"h-4 w-4 text-muted-foreground"})," Shining text with interactive sweep speed, color presets & customizable inputs"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("shiningText","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.shiningText,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.shiningText?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("shiningText","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.shiningText,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.shiningText?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("shiningText","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.shiningText,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.shiningText?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("shiningText"),"aria-label":k.shiningText?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.shiningText?"Collapse":"Expand",children:k.shiningText?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("shiningText"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add shining-text","shining-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add shining-text","shining-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.shiningText?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[480px] ${k.shiningText?"min-h-[700px]":""}`,children:(0,t.jsx)("div",{className:$("shiningText"),children:(0,t.jsx)(O,{})},S.shiningText||0)}):(0,t.jsx)(ez,{files:eP,defaultTab:"shining-text.tsx"})]}),("Featured"===e||"Checkout"===e)&&(0,t.jsxs)("div",{id:"checkout-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,checkout:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.checkout?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,checkout:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.checkout?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(p.CreditCard,{className:"h-4 w-4 text-muted-foreground"})," Interactive checkout flow with animated cart, dynamic item counters & live total price"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("checkout","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.checkout,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.checkout?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("checkout","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.checkout,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.checkout?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("checkout","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.checkout,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.checkout?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("checkout"),"aria-label":k.checkout?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.checkout?"Collapse":"Expand",children:k.checkout?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("checkout"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add interactive-checkout","checkout-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add interactive-checkout","checkout-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.checkout?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[580px] ${k.checkout?"min-h-[750px]":""}`,children:(0,t.jsx)("div",{className:$("checkout"),children:(0,t.jsx)(D,{forceMode:w.checkout})},S.checkout||0)}):(0,t.jsx)(ez,{files:eA,defaultTab:"interactive-checkout.tsx"})]}),("Featured"===e||"AI & Agents"===e||"Text & Motion"===e)&&(0,t.jsxs)("div",{id:"thinking-orb-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,thinkingOrb:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.thinkingOrb?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,thinkingOrb:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.thinkingOrb?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(b.Sparkles,{className:"h-4 w-4 text-primary"})," Dotted thought-orb loading indicators for AI & agent UIs with 9 tuned states"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("thinkingOrb","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.thinkingOrb,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.thinkingOrb?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("thinkingOrb","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.thinkingOrb,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.thinkingOrb?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("thinkingOrb","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.thinkingOrb,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.thinkingOrb?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("thinkingOrb"),"aria-label":k.thinkingOrb?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.thinkingOrb?"Collapse":"Expand",children:k.thinkingOrb?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("thinkingOrb"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add thinking-orb","orb-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add thinking-orb","orb-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.thinkingOrb?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[460px] ${k.thinkingOrb?"min-h-[650px]":""}`,children:(0,t.jsx)("div",{className:$("thinkingOrb"),children:(0,t.jsx)(eo,{forceMode:w.thinkingOrb})},S.thinkingOrb||0)}):(0,t.jsx)(ez,{files:eL,defaultTab:"thinking-orb.tsx"})]}),("Featured"===e||"Text & Motion"===e)&&(0,t.jsxs)("div",{id:"metal-fx-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,metalFx:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.metalFx?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,metalFx:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.metalFx?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(b.Sparkles,{className:"h-4 w-4 text-amber-500"})," Animated WebGL liquid metallic chrome & gold shader effect for buttons"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("metalFx","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.metalFx,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.metalFx?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("metalFx","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.metalFx,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.metalFx?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("metalFx","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.metalFx,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.metalFx?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("metalFx"),"aria-label":k.metalFx?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.metalFx?"Collapse":"Expand",children:k.metalFx?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("metalFx"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add metal-fx","metal-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add metal-fx","metal-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.metalFx?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[460px] ${k.metalFx?"min-h-[650px]":""}`,children:(0,t.jsx)("div",{className:$("metalFx"),children:(0,t.jsx)(el,{forceMode:w.metalFx})},S.metalFx||0)}):(0,t.jsx)(ez,{files:eI,defaultTab:"metal-fx.tsx"})]}),("Featured"===e||"3D & Templates"===e)&&(0,t.jsxs)("div",{id:"sticky-slides-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,stickySlides:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.stickySlides?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,stickySlides:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.stickySlides?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(h.Layers,{className:"h-4 w-4 text-emerald-400"})," Full-page sticky scroll presentation slides with CSS stacking"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("stickySlides","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.stickySlides,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.stickySlides?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("stickySlides","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.stickySlides,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.stickySlides?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("stickySlides","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.stickySlides,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.stickySlides?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("stickySlides"),"aria-label":k.stickySlides?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.stickySlides?"Collapse":"Expand",children:k.stickySlides?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("stickySlides"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add sticky-slides-block","slides-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add sticky-slides-block","slides-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.stickySlides?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[560px] ${k.stickySlides?"min-h-[750px]":""}`,children:(0,t.jsx)("div",{className:$("stickySlides"),children:(0,t.jsx)(em,{forceMode:w.stickySlides})},S.stickySlides||0)}):(0,t.jsx)(ez,{files:eV,defaultTab:"sticky-slides.tsx"})]}),("Featured"===e||"Chat"===e||"AI & Agents"===e)&&(0,t.jsxs)("div",{id:"chat-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,chat:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.chat?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,chat:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.chat?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(v.MessageSquare,{className:"h-4 w-4 text-muted-foreground"})," Composable Chat UI with delivery receipts, reactions, message replies & typing indicators"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("chat","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.chat,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.chat?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("chat","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.chat,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.chat?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("chat","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.chat,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.chat?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("chat"),"aria-label":k.chat?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.chat?"Collapse":"Expand",children:k.chat?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("chat"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/qalvinui add chat-01","chat-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/qalvinui add chat-01","chat-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.chat?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[560px] ${k.chat?"min-h-[750px]":""}`,children:(0,t.jsx)("div",{className:$("chat"),children:(0,t.jsx)(eS,{})},S.chat||0)}):(0,t.jsx)(ez,{files:eO,defaultTab:"chat-01.tsx"})]}),("Featured"===e||"Sidebar"===e)&&(0,t.jsxs)("div",{id:"dashboard-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,dashboard:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.dashboard?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,dashboard:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.dashboard?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsx)("span",{className:"text-sm font-medium hidden md:inline-block border-l pl-4 border-border text-foreground",children:"A dashboard with sidebar, summary metrics, and analytics grid"})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("dashboard","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.dashboard,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.dashboard?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("dashboard","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.dashboard,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.dashboard?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("dashboard","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.dashboard,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.dashboard?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("dashboard"),"aria-label":k.dashboard?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.dashboard?"Collapse":"Expand",children:k.dashboard?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("dashboard"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add dashboard-01","dash-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add dashboard-01","dash-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.dashboard?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-2 md:p-6 overflow-hidden ${k.dashboard?"min-h-[750px]":""}`,children:(0,t.jsx)("div",{className:$("dashboard"),children:(0,t.jsx)(W,{forceMode:w.dashboard})},S.dashboard||0)}):(0,t.jsx)(ez,{files:eR,defaultTab:"dashboard-01.tsx"})]}),("Featured"===e||"Sidebar"===e)&&(0,t.jsxs)("div",{id:"sidebar-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,sidebar:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.sidebar?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,sidebar:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.sidebar?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsx)("span",{className:"text-sm font-medium hidden md:inline-block border-l pl-4 border-border text-foreground",children:"A compact sidebar that collapses cleanly to icons"})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("sidebar","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.sidebar,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.sidebar?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("sidebar","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.sidebar,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.sidebar?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("sidebar","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.sidebar,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.sidebar?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("sidebar"),"aria-label":k.sidebar?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.sidebar?"Collapse":"Expand",children:k.sidebar?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("sidebar"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add sidebar-07","sidebar-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add sidebar-07","sidebar-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.sidebar?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-2 md:p-6 overflow-hidden ${k.sidebar?"min-h-[600px]":""}`,children:(0,t.jsx)("div",{className:$("sidebar"),children:(0,t.jsx)(K,{forceMode:w.sidebar})},S.sidebar||0)}):(0,t.jsx)(ez,{files:eD,defaultTab:"sidebar-07.tsx"})]}),("Featured"===e||"Login"===e)&&(0,t.jsxs)("div",{id:"login-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,login:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.login?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,login:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.login?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(f.Lock,{className:"h-4 w-4 text-muted-foreground"})," Modern login form with social providers and validation"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("login","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.login,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.login?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("login","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.login,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.login?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("login","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.login,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.login?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("login"),"aria-label":k.login?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.login?"Collapse":"Expand",children:k.login?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("login"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add login-01","login-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add login-01","login-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.login?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[500px] ${k.login?"min-h-[700px]":""}`,children:(0,t.jsx)("div",{className:$("login"),children:(0,t.jsx)(X,{forceMode:w.login})},S.login||0)}):(0,t.jsx)(ez,{files:eF,defaultTab:"login-01.tsx"})]}),("Featured"===e||"Signup"===e)&&(0,t.jsxs)("div",{id:"signup-block",className:"space-y-4 scroll-mt-24",children:[(0,t.jsxs)("div",{className:"flex flex-col xl:flex-row xl:items-center justify-between gap-4",children:[(0,t.jsxs)("div",{className:"flex items-center gap-4",children:[(0,t.jsxs)("div",{className:"inline-flex items-center rounded-md border bg-muted p-1",children:[(0,t.jsx)("button",{onClick:()=>N(e=>({...e,signup:"preview"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"preview"===j.signup?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,t.jsx)("button",{onClick:()=>N(e=>({...e,signup:"code"})),className:`rounded-sm px-3 py-1 text-sm font-medium transition-all cursor-pointer ${"code"===j.signup?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),(0,t.jsxs)("span",{className:"text-sm font-medium hidden md:inline-flex items-center gap-2 border-l pl-4 border-border text-foreground",children:[(0,t.jsx)(g,{className:"h-4 w-4 text-muted-foreground"})," Registration form with password strength indicator"]})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2 overflow-x-auto pb-2 xl:pb-0",children:[(0,t.jsxs)("div",{className:"hidden md:flex items-center gap-1 border-r pr-2 border-border text-muted-foreground",children:[(0,t.jsx)("button",{type:"button",onClick:()=>P("signup","desktop"),"aria-label":"Desktop preview mode","aria-pressed":"desktop"===w.signup,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"desktop"===w.signup?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Desktop View",children:(0,t.jsx)(i.Monitor,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("signup","tablet"),"aria-label":"Tablet preview mode","aria-pressed":"tablet"===w.signup,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"tablet"===w.signup?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Tablet View",children:(0,t.jsx)(a.Tablet,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>P("signup","mobile"),"aria-label":"Mobile preview mode","aria-pressed":"mobile"===w.signup,className:`p-2 rounded-md transition-[color,background-color,transform] duration-150 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 ${"mobile"===w.signup?"bg-muted text-foreground":"hover:text-foreground hover:bg-muted/50"}`,title:"Mobile View",children:(0,t.jsx)(n.Smartphone,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>R("signup"),"aria-label":k.signup?"Collapse preview":"Expand preview",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100",title:k.signup?"Collapse":"Expand",children:k.signup?(0,t.jsx)(c.Minimize2,{className:"h-4 w-4"}):(0,t.jsx)(d,{className:"h-4 w-4"})}),(0,t.jsx)("button",{type:"button",onClick:()=>F("signup"),"aria-label":"Reload preview animation",className:"p-2 hover:text-foreground rounded-md hover:bg-muted cursor-pointer transition-transform duration-150 active:rotate-180 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",title:"Reload Preview",children:(0,t.jsx)(m.RotateCw,{className:"h-4 w-4"})})]}),(0,t.jsx)("div",{className:"flex items-center gap-2 pl-2",children:(0,t.jsxs)("button",{onClick:()=>A("npx @alvinahmad/ui add signup-01","signup-cmd"),className:"inline-flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground font-mono hover:bg-muted/80 transition-colors cursor-pointer",children:[(0,t.jsx)("span",{className:"text-foreground",children:">_"})," npx @alvinahmad/ui add signup-01","signup-cmd"===M?(0,t.jsx)(x.Check,{className:"h-3.5 w-3.5 text-emerald-500"}):(0,t.jsx)(u.Copy,{className:"h-3.5 w-3.5"})]})})]})]}),"preview"===j.signup?(0,t.jsx)("div",{className:`rounded-2xl border bg-muted/10 p-4 md:p-8 flex items-center justify-center min-h-[500px] ${k.signup?"min-h-[700px]":""}`,children:(0,t.jsx)("div",{className:$("signup"),children:(0,t.jsx)(ee,{forceMode:w.signup})},S.signup||0)}):(0,t.jsx)(ez,{files:e$,defaultTab:"signup-01.tsx"})]})]})]})}],553048)}]);