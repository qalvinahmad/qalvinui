(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,276162,131239,e=>{"use strict";var t=e.i(843476),a=e.i(271645);let r={chromatic:{name:"chromatic",modes:{dark:{colors:["#000000","#aae8ff","#c5fe9e","#f7888d","#0d0d0d","#fffdc3","#007cff"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:1.6,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.26,vigOpacity:.6,shaderOpacity:1},light:{colors:["#ffffff","#ffffff","#ffffff","#ffb3b3","#adadad","#f5ff70","#007cff"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.24,vigOpacity:.16,shaderOpacity:1}}},silver:{name:"silver",modes:{dark:{colors:["#000000","#dedede","#747270","#e5e5e5","#0d0d0d","#ffffff","#e6e6e6"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.26,vigOpacity:.6,shaderOpacity:.88},light:{colors:["#f6f6f6","#ffffff","#ffffff","#f7f7f7","#c9c9c9","#d0d0d0","#d1d1d1"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.2,vigOpacity:.26,shaderOpacity:1}}},gold:{name:"gold",modes:{dark:{colors:["#000000","#ffffff","#ffffff","#f7d488","#0d0d0d","#fffdc3","#ffffff"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.26,vigOpacity:.6,shaderOpacity:.92},light:{colors:["#fff8e1","#fffbe0","#ffffff","#fff6d6","#d2c7a7","#dcd2bc","#f9f7e5"],alphas:[1,1,1,1,1,1,1],direction:80,speed:1.2,intensity:2,scale:2.5,softness:.18,distortion:.3,complexity:.68,shape:1,blur:1,vignette:.22,vigOpacity:.24,shaderOpacity:1}}}},i=`
  attribute vec2 a_position;
  void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`,o=`
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec3 u_color1, u_color2, u_color3, u_color4, u_color5, u_color6, u_color7;
  uniform float u_alpha1, u_alpha2, u_alpha3, u_alpha4, u_alpha5, u_alpha6, u_alpha7;
  uniform float u_intensity, u_scale, u_direction;
  uniform float u_softness, u_distortion, u_complexity, u_shape;
  uniform float u_vignette, u_vigOpacity, u_blur, u_shaderOpacity;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289v2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289((x * 34.0 + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289v2(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m; m = m * m;
    vec3 x_ = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x_) - 0.5;
    vec3 ox = floor(x_ + 0.5);
    vec3 a0 = x_ - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p, float oct) {
    float val = 0.0, amp = 0.5;
    int n = int(oct);
    for (int i = 0; i < 7; i++) {
      if (i >= n) break;
      val += amp * snoise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return val;
  }

  float nfbm(vec2 p) { return fbm(p, 3.0 + u_complexity * 4.0); }

  /* 5-stop palette used by effect 1 (Plasma) — direct port of \`palette\` from
   * the canonical engine. Stops at t = 0, 0.25, 0.5, 0.75, 1.0. */
  vec3 palette(float t) {
    t = clamp(t, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float k = 64.0;
    float w1 = u_alpha1 * exp(-k * t * t);
    float w2 = u_alpha2 * exp(-k * (t - 0.25) * (t - 0.25));
    float w3 = u_alpha3 * exp(-k * (t - 0.5)  * (t - 0.5));
    float w4 = u_alpha4 * exp(-k * (t - 0.75) * (t - 0.75));
    float w5 = u_alpha5 * exp(-k * (t - 1.0)  * (t - 1.0));
    float total = w1 + w2 + w3 + w4 + w5 + 0.0001;
    return (u_color1 * w1 + u_color2 * w2 + u_color3 * w3 +
            u_color4 * w4 + u_color5 * w5) / total;
  }

  /* Per-pixel alpha that re-introduces transparency when the user dials any
   * palette stop's alpha below 1. Same \`paletteAlpha\` from the canonical
   * engine. With every preset shipping all-1 alphas, this returns ~1 for every
   * pixel — but mirroring it keeps custom-preset behaviour identical. */
  float paletteAlpha(float t) {
    t = clamp(t, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    float k = 64.0;
    float w1 = u_alpha1 * exp(-k * t * t);
    float w2 = u_alpha2 * exp(-k * (t - 0.25) * (t - 0.25));
    float w3 = u_alpha3 * exp(-k * (t - 0.5)  * (t - 0.5));
    float w4 = u_alpha4 * exp(-k * (t - 0.75) * (t - 0.75));
    float w5 = u_alpha5 * exp(-k * (t - 1.0)  * (t - 1.0));
    float totalW = w1 + w2 + w3 + w4 + w5 + 0.0001;
    float rawW = exp(-k * t * t)
               + exp(-k * (t - 0.25) * (t - 0.25))
               + exp(-k * (t - 0.5)  * (t - 0.5))
               + exp(-k * (t - 0.75) * (t - 0.75))
               + exp(-k * (t - 1.0)  * (t - 1.0))
               + 0.0001;
    return totalW / rawW;
  }

  vec2 warp(vec2 p, float t) {
    float str = u_distortion * 2.0;
    return vec2(
      nfbm(p + vec2(t * 0.1, 0.0)),
      nfbm(p + vec2(0.0, t * 0.12) + 5.0)
    ) * str;
  }

  /* Plasma: four sine bands warped by an FBM field, mapped through the
   * 5-stop palette. Identical to effect 1 in the canonical engine. */
  vec3 computeEffect(vec2 uv, float aspect, float t, float dist, float cpx) {
    vec2 p = (uv - 0.5) * u_scale;
    p.x *= aspect;
    p += vec2(cos(u_direction), sin(u_direction)) * t * 0.15;

    float freq = 3.0 + cpx * 8.0;
    float val = 0.0;
    val += sin(p.x * freq + t);
    val += sin(p.y * freq + t * 1.3);
    val += sin((p.x + p.y) * freq * 0.7 + t * 0.7);
    val += sin(length(p) * freq * 0.8 - t * 1.5);
    vec2 w = warp(p, t);
    val += (w.x + w.y) * dist;
    val = val * 0.2 * u_intensity + 0.5;

    return palette(clamp(val, 0.0, 1.0));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float aspect = u_resolution.x / u_resolution.y;
    float t = u_time;          // JS already multiplied u_time by preset.speed.
    float dist = u_distortion;
    float cpx = u_complexity;

    /* 5-tap cross blur (center + cardinal offsets). The chromatic/silver/gold
     * presets all ship with blur=1 so this path is always active. 5 taps
     * instead of the canonical engine's 9 saves ~44% fragment work; the
     * perceptual difference is nil because the output is already soft from
     * the plasma's low spatial frequency and CSS blur on reflections. */
    vec3 col;
    if (u_blur < 0.01) {
      col = computeEffect(uv, aspect, t, dist, cpx);
    } else {
      float r = u_blur * 0.02;
      col  = computeEffect(uv,                  aspect, t, dist, cpx) * 0.4;
      col += computeEffect(uv + vec2( r, 0.0),  aspect, t, dist, cpx) * 0.15;
      col += computeEffect(uv + vec2(-r, 0.0),  aspect, t, dist, cpx) * 0.15;
      col += computeEffect(uv + vec2(0.0,  r),  aspect, t, dist, cpx) * 0.15;
      col += computeEffect(uv + vec2(0.0, -r),  aspect, t, dist, cpx) * 0.15;
    }

    /* Gamma punch — adds the contrast pop that defines the chromatic
     * highlights. From the canonical engine: \`col = pow(col, vec3(1.3))\`. */
    col = pow(col, vec3(1.3));

    /* Vignette — soft edge darkening so corners read as recessed. The 40-px
     * scale at the bottom of the formula is hard-coded in the canonical
     * engine; we keep it for visual parity. */
    float edgeDist = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));
    float vigPx = 40.0 / min(u_resolution.x, u_resolution.y);
    float vigRange = vigPx * (1.0 + u_vignette * 3.0);
    float vig = edgeDist * edgeDist / (vigRange * vigRange);
    vig = smoothstep(0.0, 1.0, vig);
    col *= mix(1.0, vig, u_vignette * u_vigOpacity);

    /* Per-pixel alpha. With all-1 alphas the formula collapses to ~1 but the
     * computation matches the canonical engine so custom presets behave the
     * same. */
    float colorAlpha = (u_alpha1 + u_alpha2 + u_alpha3 + u_alpha4 + u_alpha5) / 5.0;
    if (colorAlpha < 0.999) {
      vec3 c1d = col - u_color1, c2d = col - u_color2, c3d = col - u_color3,
           c4d = col - u_color4, c5d = col - u_color5;
      float prox1 = exp(-8.0 * dot(c1d, c1d));
      float prox2 = exp(-8.0 * dot(c2d, c2d));
      float prox3 = exp(-8.0 * dot(c3d, c3d));
      float prox4 = exp(-8.0 * dot(c4d, c4d));
      float prox5 = exp(-8.0 * dot(c5d, c5d));
      float pTotal = prox1 + prox2 + prox3 + prox4 + prox5 + 0.0001;
      colorAlpha = (prox1 * u_alpha1 + prox2 * u_alpha2 + prox3 * u_alpha3 +
                    prox4 * u_alpha4 + prox5 * u_alpha5) / pTotal;
    }
    float alpha = colorAlpha;

    /* Touch the unused-at-effect-1 uniforms so GL drivers that complain about
     * declared-but-unread uniforms (some Mali / Adreno builds do) keep them
     * live. The contribution is provably zero. */
    alpha += 0.0 * (u_softness + u_shape +
                    u_alpha6 + u_alpha7 +
                    u_color6.x + u_color7.x);

    gl_FragColor = vec4(col, alpha * u_shaderOpacity);
  }
`;function n(e,t,a){let r=e.createShader(t);if(!r)throw Error("metal-fx: gl.createShader returned null");if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);throw e.deleteShader(r),Error(`metal-fx: shader compile failed: ${t??"(no info log)"}`)}return r}let l=null,s=null,c=["u_resolution","u_time","u_color1","u_color2","u_color3","u_color4","u_color5","u_color6","u_color7","u_alpha1","u_alpha2","u_alpha3","u_alpha4","u_alpha5","u_alpha6","u_alpha7","u_intensity","u_scale","u_direction","u_softness","u_distortion","u_complexity","u_shape","u_vignette","u_vigOpacity","u_blur","u_shaderOpacity"];function d(e){e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA);let t=n(e,e.VERTEX_SHADER,i),a=n(e,e.FRAGMENT_SHADER,o),r=function(e,t,a){let r=e.createProgram();if(!r)throw Error("metal-fx: gl.createProgram returned null");if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getProgramInfoLog(r);throw e.deleteProgram(r),Error(`metal-fx: program link failed: ${t??"(no info log)"}`)}return r}(e,t,a);e.useProgram(r);let l=e.createBuffer();if(!l)throw Error("metal-fx: gl.createBuffer returned null");e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);let s=e.getAttribLocation(r,"a_position");e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,0,0);let d={};for(let t of c)d[t]=e.getUniformLocation(r,t);return{program:r,buffer:l,uniforms:d}}function h(){let e,t;if(l)return l;let a=Math.min(2,window.devicePixelRatio||1),i=Math.round(96*a),o="u">typeof OffscreenCanvas;if(o)t=(e=new OffscreenCanvas(i,i)).getContext("webgl",{alpha:!0,premultipliedAlpha:!1,antialias:!1});else{let a=document.createElement("canvas");a.width=i,a.height=i,t=a.getContext("webgl",{alpha:!0,premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0})??a.getContext("experimental-webgl"),e=a}if(!t)throw Error("metal-fx: WebGL not supported");let{program:n,buffer:c,uniforms:h}=d(t);return e.addEventListener("webglcontextlost",e=>{e.preventDefault(),l&&(l.contextLost=!0)},!1),e.addEventListener("webglcontextrestored",()=>{if(!l)return;let e=d(l.gl);l.program=e.program,l.buffer=e.buffer,l.uniforms=e.uniforms,l.presetDirty=!0,l.contextLost=!1,s?.()},!1),l={glCanvas:e,gl:t,program:n,buffer:c,uniforms:h,preset:r.chromatic.modes.dark,presetDirty:!0,contextLost:!1,useOffscreen:o,frameBitmap:null,startMs:performance.now(),pausedMs:0,pausedAtMs:null,rafId:0,dpr:a,instances:new Set,frameCount:0,glowQueue:[],glowIdx:0,glowSkip:0,glowPixels:new Uint8Array(i*i*4),glowPixelsW:i,glowPixelsH:i}}let u=0;function f(){if(!l)return;let e=performance.now();if(e-u<1500)return;u=e;let{gl:t,glCanvas:a}=l,r=a.width,i=a.height;(l.glowPixelsW!==r||l.glowPixelsH!==i)&&(l.glowPixelsW=r,l.glowPixelsH=i,l.glowPixels=new Uint8Array(r*i*4)),t.readPixels(0,0,r,i,t.RGBA,t.UNSIGNED_BYTE,l.glowPixels)}let p={bx:0,by:0};function m(e,t,a){if(!l)return p.bx=0,p.by=0,p;let{glCanvas:r}=l,i=r.width,o=r.height,n=e.dpr,s=e.cssWidth*n,c=e.cssHeight*n,d=i/(140*n)*s/e.shaderScale,h=o/(40*n)*c/e.shaderScale;d>i&&(d=i),h>o&&(h=o);let u=(o-h)/2,f=(i-d)/2+t/e.cssWidth*d,m=u+a/e.cssHeight*h;return p.bx=Math.round(f),p.by=Math.round(o-1-m),p}let x={r:0,g:0,b:0,lum:0,count:0};function g(e,t,a,r,i,o){let n=Math.max(1,0|o),l=Math.max(0,r-n),s=Math.min(t,r+n+1),c=Math.max(0,i-n),d=Math.min(a,i+n+1);x.r=0,x.g=0,x.b=0,x.lum=0,x.count=0;for(let a=c;a<d;a++){let r=a*t;for(let t=l;t<s;t++){let a=(r+t)*4;x.r+=e[a],x.g+=e[a+1],x.b+=e[a+2],x.lum+=(.2126*e[a]+.7152*e[a+1]+.0722*e[a+2])/255,x.count++}}return x}let v={r:255,g:255,b:255};function w(e,t,a,r){if(!l)return 0;f();let i=m(e,t,a),o=g(l.glowPixels,l.glowPixelsW,l.glowPixelsH,i.bx,i.by,r);return o.count>0?o.lum/o.count:0}function b(e,t){let a=!1;void 0!==t.cssWidth&&t.cssWidth!==e.cssWidth&&(e.cssWidth=t.cssWidth,a=!0),void 0!==t.cssHeight&&t.cssHeight!==e.cssHeight&&(e.cssHeight=t.cssHeight,a=!0),void 0!==t.cornerRadius&&(e.cornerRadius=t.cornerRadius),void 0!==t.scale&&(e.scale=t.scale),void 0!==t.kind&&t.kind!==e.kind&&(e.kind=t.kind,void 0===t.shaderScale&&(e.shaderScale=("circle"===t.kind?1.3:1.6)*e.scale),void 0===t.ringCssPx&&(e.ringCssPx=("circle"===t.kind?2:1)*e.scale)),void 0!==t.shaderScale&&(e.shaderScale=t.shaderScale),void 0!==t.ringCssPx&&(e.ringCssPx=t.ringCssPx),void 0!==t.opacityMul&&(e.opacityMul=t.opacityMul),void 0!==t.paused&&t.paused!==e.paused&&(e.paused=t.paused,t.paused||!l||0!==l.rafId||null!==l.pausedAtMs||l.contextLost||C()),a&&M(e)}s=()=>{l&&l.instances.size>0&&null===l.pausedAtMs&&C()},"u">typeof document&&document.addEventListener("visibilitychange",()=>{l&&null===l.pausedAtMs&&!l.contextLost&&(document.hidden?T():l.instances.size>0&&C())});let y=null;function M(e){e.dpr=window.devicePixelRatio||1;let t=Math.max(1,Math.round(e.cssWidth*e.dpr)),a=Math.max(1,Math.round(e.cssHeight*e.dpr));e.canvas.width!==t&&(e.canvas.width=t),e.canvas.height!==a&&(e.canvas.height=a)}let _=0;function k(e){if(!l)return;if(l.contextLost){l.rafId=0;return}let t=!1;for(let e of l.instances)if(e.visible&&(!e.paused||!e.everCopied)){t=!0;break}if(!t){l.rafId=0;return}if(l.rafId=requestAnimationFrame(k),!(e-_<66)){for(let t of(_=e,!function(e){if(!l)return;let{gl:t,uniforms:a,preset:r,glCanvas:i}=l,o=(e-l.startMs-l.pausedMs)/1e3*r.speed;t.viewport(0,0,i.width,i.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),l.presetDirty&&function(){if(!l)return;let{gl:e,uniforms:t,preset:a,glCanvas:r}=l;t.u_resolution&&e.uniform2f(t.u_resolution,r.width,r.height);for(let r=0;r<7;r++){let i=t[`u_color${r+1}`];if(i){let[t,o,n]=function(e){let t=e.replace("#","");return 3===t.length&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255]}(a.colors[r]);e.uniform3f(i,t,o,n)}let o=t[`u_alpha${r+1}`];o&&e.uniform1f(o,a.alphas[r])}t.u_intensity&&e.uniform1f(t.u_intensity,a.intensity),t.u_scale&&e.uniform1f(t.u_scale,a.scale),t.u_direction&&e.uniform1f(t.u_direction,a.direction*Math.PI/180),t.u_softness&&e.uniform1f(t.u_softness,a.softness),t.u_distortion&&e.uniform1f(t.u_distortion,a.distortion),t.u_complexity&&e.uniform1f(t.u_complexity,a.complexity),t.u_shape&&e.uniform1f(t.u_shape,a.shape),t.u_vignette&&e.uniform1f(t.u_vignette,a.vignette),t.u_vigOpacity&&e.uniform1f(t.u_vigOpacity,a.vigOpacity),t.u_blur&&e.uniform1f(t.u_blur,a.blur),t.u_shaderOpacity&&e.uniform1f(t.u_shaderOpacity,a.shaderOpacity),l.presetDirty=!1}(),a.u_time&&t.uniform1f(a.u_time,o),t.drawArrays(t.TRIANGLES,0,6),l.frameCount++}(e),l.useOffscreen&&(l.glowQueue.length>0&&f(),l.frameBitmap?.close(),l.frameBitmap=l.glCanvas.transferToImageBitmap()),l.instances))t.visible&&(t.paused&&t.everCopied||(!function(e){if(!l)return;let t=l.frameBitmap??l.glCanvas,a=e.dpr,r=e.canvas.width,i=e.canvas.height;if(r<1||i<1)return;let o=l.glCanvas.width,n=l.glCanvas.height,s=o/(140*a)*r/e.shaderScale,c=n/(40*a)*i/e.shaderScale;s>o&&(s=o),c>n&&(c=n);let d=Math.max(0,(o-s)/2),h=Math.max(0,(n-c)/2);if(e.ctx.clearRect(0,0,r,i),e.opacityMul<1&&(e.ctx.globalAlpha=e.opacityMul),e.ctx.drawImage(t,d,h,s,c,0,0,r,i),e.opacityMul<1&&(e.ctx.globalAlpha=1),!function(e){let{ctx:t,dpr:a,canvas:r}=e,i=e.ringCssPx*a,o=r.width,n=r.height,l=Math.max(0,(e.cornerRadius-e.ringCssPx)*a);t.save(),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.beginPath(),t.roundRect(i,i,o-2*i,n-2*i,l),t.fill(),t.restore()}(e),e.onFirstCopy){let t=e.onFirstCopy;e.onFirstCopy=void 0,t()}e.onAfterFrame?.()}(t),t.everCopied=!0));if(y&&l.glowQueue.length>0&&++l.glowSkip%1==0){let t=l.glowQueue;l.glowIdx>=t.length&&(l.glowIdx=0);let a=t[l.glowIdx];a.visible&&!a.paused&&y(a,e),l.glowIdx++}}}function C(){l&&0===l.rafId&&(l.rafId=requestAnimationFrame(k))}function T(){l&&(0!==l.rafId&&cancelAnimationFrame(l.rafId),l.rafId=0)}let S=e=>e,$=e=>e*e*(3-2*e);function R(e,t,a,r=S){return{from:e,to:t,dur:a,ease:r,startMs:-1,val:e,done:!1}}function F(e,t){e.startMs=t,e.val=e.from,e.done=!1}function O(e,t){if(e.done||e.startMs<0)return e.val;let a=Math.min(1,(t-e.startMs)/e.dur);return e.val=e.from+(e.to-e.from)*e.ease(a),a>=1&&(e.done=!0),e.val}let A=1/3*4,P=1/3*2,I=1/3*2,E=1/3*1.35,L=1/3*13;function B(e,t,a){let r=Math.max(0,Math.min(a,Math.min(e,t)/2));return 2*Math.max(0,e-2*r)+2*Math.max(0,t-2*r)+2*Math.PI*r}function W(e,t,a,r){return"circle"===r?2*Math.PI*Math.max(0,Math.min(a,Math.min(e,t)/2)):B(e,t,a)}function z(e,t,a,r,i,o,n,l){let s=l||{x:0,y:0},c=Math.max(0,Math.min(r,Math.min(t,a)/2));if("circle"===n){let r=2*Math.PI*c;if(r<=1e-4)return s.x=.5*t,s.y=.5*a,s;let n=-Math.PI/2+(e=(e%r+r)%r)/r*Math.PI*2,l=Math.max(0,c-i+o);return s.x=.5*t+l*Math.cos(n),s.y=.5*a+l*Math.sin(n),s}let d=Math.max(0,t-2*c),h=Math.max(0,a-2*c),u=Math.PI*c/2,f=2*(d+h)+4*u,p=Math.max(0,c-i+o),m=e=(e%f+f)%f;if(m<d)return s.x=c+m,s.y=i-o,s;if((m-=d)<u){let e=-Math.PI/2+Math.PI/2*(u>0?m/u:0);return s.x=t-c+p*Math.cos(e),s.y=c+p*Math.sin(e),s}if((m-=u)<h)return s.x=t-i+o,s.y=c+m,s;if((m-=h)<u){let e=Math.PI/2*(u>0?m/u:0);return s.x=t-c+p*Math.cos(e),s.y=a-c+p*Math.sin(e),s}if((m-=u)<d)return s.x=t-c-m,s.y=a-i+o,s;if((m-=d)<u){let e=Math.PI/2+Math.PI/2*(u>0?m/u:0);return s.x=c+p*Math.cos(e),s.y=a-c+p*Math.sin(e),s}if((m-=u)<h)return s.x=i-o,s.y=a-c-m,s;m-=h;let x=Math.PI+Math.PI/2*(u>0?m/u:0);return s.x=c+p*Math.cos(x),s.y=c+p*Math.sin(x),s}function H(e,t){let a=2*e/t,r="";for(let i=0;i<=t;i++){let t=-e+i*a;r+=(0===i?"M ":"L ")+t.toFixed(3)+" 0 "}return r}let N={x:0,y:0},G={x:0,y:0};function D(e,t,a){if(e===t)return a<e?0:1;let r=Math.max(0,Math.min(1,(a-e)/(t-e)));return r*r*(3-2*r)}let U=1/3,q=0,j={x:0,y:0};function Q(e,t){let a=`mfxg_${++q}`,r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("class","metal-fx-glow-svg"),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("viewBox",`0 0 ${t.width} ${t.height}`),r.innerHTML=function(e,t){let{width:a,height:r,cornerRadius:i}=e,o=e.scale??1,n="circle"===e.kind?2:1,l=Math.max(0,i-n),s=(-200*o).toFixed(0),c=(540*o).toFixed(0),d=(440*o).toFixed(0),h=`x="${s}" y="${s}" width="${c}" height="${d}"`,u=`${h} filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"`,f=e=>(e*o).toFixed(3),p=e=>(e*o).toFixed(3);return`<defs><filter id="${t}_bXl" ${u}><feGaussianBlur stdDeviation="${p(8.4)}"/></filter><filter id="${t}_bLg" ${u}><feGaussianBlur stdDeviation="${p(4.8)}"/></filter><filter id="${t}_bMd" ${u}><feGaussianBlur stdDeviation="${p(2.1)}"/></filter><filter id="${t}_bSm" ${u}><feGaussianBlur stdDeviation="${p(.9)}"/></filter><filter id="${t}_ebO" ${u}><feGaussianBlur stdDeviation="${p(I)}"/></filter><filter id="${t}_ebC" ${u}><feGaussianBlur stdDeviation="${p(E)}"/></filter><radialGradient id="${t}_fg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="white"/><stop offset="0.30" stop-color="white"/><stop offset="0.65" stop-color="#404040"/><stop offset="1" stop-color="black"/></radialGradient><mask id="${t}_fm" maskUnits="userSpaceOnUse" ${h}><rect ${h} fill="black"/><circle id="${t}_fc" cx="0" cy="0" r="${(L*o).toFixed(3)}" fill="url(#${t}_fg)"/></mask><mask id="${t}_rm" maskUnits="userSpaceOnUse" ${h}><rect ${h} fill="#808080"/><rect x="0" y="0" width="${a}" height="${r}" rx="${i}" ry="${i}" fill="white"/><rect x="${n}" y="${n}" width="${a-2*n}" height="${r-2*n}" rx="${l}" ry="${l}" fill="black"/></mask></defs><g id="${t}_h" mask="url(#${t}_rm)" opacity="0"><rect ${h} fill="none" pointer-events="none"/><g id="${t}_hI" stroke="white"><path id="${t}_pXl" stroke-width="${f(26.4)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.385" filter="url(#${t}_bXl)"/><path id="${t}_pLg" stroke-width="${f(15.6)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.595" filter="url(#${t}_bLg)"/><path id="${t}_pMd" stroke-width="${f(7.2)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.70" filter="url(#${t}_bMd)"/><path id="${t}_pSm" stroke-width="${f(3)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.70" filter="url(#${t}_bSm)"/></g></g><g id="${t}_e" mask="url(#${t}_rm)" opacity="0"><rect ${h} fill="none" pointer-events="none"/><g mask="url(#${t}_fm)"><g id="${t}_eI" stroke="white"><path id="${t}_eO" stroke-width="${f(A)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.85" filter="url(#${t}_ebO)"/><path id="${t}_eC" stroke-width="${f(P)}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="1.0" filter="url(#${t}_ebC)"/></g></g></g>`}(t,a),e.appendChild(r);let i=e=>r.querySelector(`#${a}_${e}`),o=i("h"),n=i("hI"),l=i("e"),s=i("eI"),c=i("fc"),d=W(t.width,t.height,t.cornerRadius,t.kind)/B(140,40,20),h=Math.max(1,7.8*d),u=Math.max(.6,9.13952*U*d),f=H(h,16),p=H(u,8),m=[i("pXl"),i("pLg"),i("pMd"),i("pSm")],x=[i("eO"),i("eC")];for(let e of m)e.setAttribute("d",f);for(let e of x)e.setAttribute("d",p);return n.style.transformOrigin="0 0",s.style.transformOrigin="0 0",n.style.willChange="transform",s.style.willChange="transform",n.style.transition="transform 100ms linear",s.style.transition="transform 100ms linear",o.style.willChange="opacity",l.style.willChange="opacity",o.style.transition="opacity 100ms linear",l.style.transition="opacity 100ms linear",c.style.willChange="transform",{svg:r,haloGroup:o,haloInner:n,extraGroup:l,extraInner:s,fadeCircle:c,width:t.width,height:t.height,cornerRadius:t.cornerRadius,kind:t.kind,scale:t.scale??1,perim:function(e){let t=W(e.width,e.height,e.cornerRadius,e.kind),a=1.5*(e.scale??1),r=[];for(let i=0;i<16;i++){let o=i/16*t,n=z(o,e.width,e.height,e.cornerRadius,a,0,e.kind);r.push({x:n.x,y:n.y,arc:o})}return r}(t),currentIdx:0,appearedAt:0,glowOpacity:0,relocTween:null,relocNextIdx:-1,wanderS:0,wanderTargetS:0,wanderFrames:0,tintFrom:{r:255,g:255,b:255},tintTarget:{r:255,g:255,b:255},tintTween:null,tintHoldUntil:0,lastHaloStroke:"",lastExtraStroke:""}}let X=new Set(["INPUT","TEXTAREA","SELECT","OPTION"]);function V(e,t,a,r,i,o){let n=Math.max(0,Math.min(o,.5*r,.5*i)),l=e.roundRect;"function"==typeof l?l.call(e,t,a,r,i,n):(e.moveTo(t+n,a),e.lineTo(t+r-n,a),e.quadraticCurveTo(t+r,a,t+r,a+n),e.lineTo(t+r,a+i-n),e.quadraticCurveTo(t+r,a+i,t+r-n,a+i),e.lineTo(t+n,a+i),e.quadraticCurveTo(t,a+i,t,a+i-n),e.lineTo(t,a+n),e.quadraticCurveTo(t,a,t+n,a))}function Y(e,t,a,r,i){i.flipX||i.flipY?(e.save(),i.flipX&&(e.translate(i.x+i.w,0),e.scale(-1,1)),i.flipY&&(e.translate(0,i.y+i.h),e.scale(1,-1)),e.drawImage(t,0,0,a,r,i.flipX?0:i.x,i.flipY?0:i.y,i.w,i.h),e.restore()):e.drawImage(t,0,0,a,r,i.x,i.y,i.w,i.h)}function K(e,t,a,r,i,o,n){let l=0|n;if(l<1||r<=2*l||i<=2*l){e.beginPath(),V(e,t,a,r,i,o),e.clip();return}e.beginPath(),V(e,t,a,r,i,o),V(e,t+l,a+l,r-2*l,i-2*l,Math.max(0,o-l)),e.clip("evenodd")}function J(e){let t=getComputedStyle(e),a=[parseFloat(t.borderTopLeftRadius)||0,parseFloat(t.borderTopRightRadius)||0,parseFloat(t.borderBottomRightRadius)||0,parseFloat(t.borderBottomLeftRadius)||0].filter(e=>e>0);return a.length?Math.min.apply(null,a):0}function Z(e){let t=getComputedStyle(e),a=Math.max(parseFloat(t.borderTopWidth)||0,parseFloat(t.borderRightWidth)||0,parseFloat(t.borderBottomWidth)||0,parseFloat(t.borderLeftWidth)||0),r=0,i=0,o=t.boxShadow;if(o&&"none"!==o){let e=o.replace(/rgba?\([^)]*\)/g,e=>e.replace(/,/g,"\0")).split(/,\s*/),t=1/0,a=1/0;for(let r of e){let e=r.match(/-?\d+(?:\.\d+)?px/g);if(!e||e.length<4)continue;let i=parseFloat(e[3]);i>0&&(/\binset\b/.test(r)?i<t&&(t=i):i<a&&(a=i))}Number.isFinite(t)&&(r=t),Number.isFinite(a)&&(i=a)}let n=Math.max(a,i);return{width:Math.max(a,r,i)||1,outerCssPx:n}}function ee(e){e.cornerRadius=J(e.el);let t=Z(e.el);e.hairlineWidth=t.width,e.hairlineOuterCssPx=t.outerCssPx}let et=new Set,ea=!1,er=0;function ei(){ea||(ea=!0,"u">typeof requestAnimationFrame&&requestAnimationFrame(e=>{ea=!1,e-er<66||(er=e,function(){if(0===et.size)return;let e=window.devicePixelRatio||1,t=new Map;for(let i of et){var a,r;let o,n,l,s,c,d,h,u,f=i.el.getBoundingClientRect(),p=t.get(i.anchorEl);if(p||(p=i.anchorEl.getBoundingClientRect(),t.set(i.anchorEl,p)),f.width<1||f.height<1||p.width<1||p.height<1)continue;if((Math.min((a=p).bottom,f.bottom)-Math.max(a.top,f.top)<1||Math.max(a.left-f.right,f.left-a.right,0)>32)&&!(!(Math.min((r=p).right,f.right)-Math.max(r.left,f.left)<1)&&32>=Math.max(r.top-f.bottom,f.top-r.bottom,0))){1!==i.canvas.width&&(i.canvas.width=1,i.canvas.height=1),1!==i.strokeCanvas.width&&(i.strokeCanvas.width=1,i.strokeCanvas.height=1);continue}let m=i.anchor.canvas,x=0|m.width,g=0|m.height;if(x<4||g<4)continue;let v=(p.left+p.right)*.5,w=(p.top+p.bottom)*.5,b=(f.left+f.right)*.5,y=(f.top+f.bottom)*.5,M=v-b,_=w-y,k=Math.max(p.left-f.right,f.left-p.right,0)>=Math.max(p.top-f.bottom,f.top-p.bottom,0),C=1-Math.min(1,function(e,t){let a=Math.max(e.left-t.right,t.left-e.right,0),r=Math.max(e.top-t.bottom,t.top-e.bottom,0);return Math.sqrt(a*a+r*r)}(p,f)/12),T=Math.min(3.6,(.55+.44999999999999996*(C=C*C*(3-2*C)))*1.3*.7),S=i.anchor.scale??1,$=Math.max(1,Math.round(Math.max(+S,i.hairlineWidth)*e)),R=Math.max(1,Math.round(Math.max(+S,i.hairlineWidth)*e)),F=i.hairlineOuterCssPx;i.wrap.style.inset=`${-F}px`,i.wrap.style.borderRadius=`${Math.max(0,i.cornerRadius)}px`;let O=Math.max(1,Math.round((f.width+2*F)*e)),A=Math.max(1,Math.round((f.height+2*F)*e));i.canvas.width!==O&&(i.canvas.width=O),i.canvas.height!==A&&(i.canvas.height=A),i.strokeCanvas.width!==O&&(i.strokeCanvas.width=O),i.strokeCanvas.height!==A&&(i.strokeCanvas.height=A);let P=i.ctx;P.setTransform(1,0,0,1,0,0),P.clearRect(0,0,O,A);let I=i.strokeCtx;I.setTransform(1,0,0,1,0,0),I.clearRect(0,0,O,A);let E=Math.min(12*e,Math.max(O,A));k?(o=M>0?O:0,l=M>0?O-E:E,n=.5*A,s=.5*A):(n=_>0?A:0,s=_>0?A-E:E,o=.5*O,l=.5*O);let L=P.createLinearGradient(o,n,l,s);L.addColorStop(0,"rgba(0,0,0,1)"),L.addColorStop(.5,"rgba(0,0,0,0.85)"),L.addColorStop(1,"rgba(0,0,0,0)");let B=Math.max(1,Math.round(235*Math.max(.1,x/e/140)*e)),W=!1,z=!1;if(k){let t=Math.max(p.top,f.top),a=Math.min(p.bottom,f.bottom);W=!0,c=M>0?O-B:0,d=Math.round((t-f.top+F)*e),h=B,u=Math.max(1,Math.round((a-t)*e))}else{let t=Math.max(p.left,f.left),a=Math.min(p.right,f.right);z=!0,c=Math.round((t-f.left+F)*e),d=_>0?A-B:0,h=Math.max(1,Math.round((a-t)*e)),u=B}let H={x:c,y:d,w:h,h:u,flipX:W,flipY:z},N={x:0,y:0,w:O,h:A,r:Math.max(0,i.cornerRadius*e)};!function(e,t,a,r,i,o,n,l,s,c,d){let h=Math.max(1,Math.round(24*d)),u=Math.max(0,n),f=!0;for(let n=0;n<3&&u>1e-4;n++){let n=Math.min(1,u);e.save(),function(e,t,a,r,i,o,n){if(r<=2*n||i<=2*n){e.beginPath(),V(e,t,a,r,i,o),e.clip();return}e.beginPath(),V(e,t,a,r,i,o),V(e,t+n,a+n,r-2*n,i-2*n,Math.max(0,o-n)),e.clip("evenodd")}(e,c.x,c.y,c.w,c.h,c.r,h),e.globalCompositeOperation=f?"source-over":"lighter",f=!1,e.globalAlpha=n,Y(e,t,a,r,s),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=l,e.fillRect(0,0,i,o),e.restore(),u-=n}}(P,m,x,g,O,A,Math.min(3.6,2.535*T*.35),L,H,N,e),function(e,t,a,r,i,o,n,l,s,c,d){let h=.52*l,u=!0;for(let l=0;l<3&&h>1e-4;l++){let l=Math.min(1,h);e.save(),K(e,n.x,n.y,n.w,n.h,n.r,s),e.globalCompositeOperation=u?"source-over":"lighter",u=!1,e.globalAlpha=l,Y(e,t,a,r,d),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=c,e.fillRect(0,0,i,o),e.restore(),h-=l}}(I,m,x,g,O,A,N,T,$,L,H),function(e,t,a,r,i,o,n,l){let s=e.createLinearGradient(r,i,o,n);s.addColorStop(0,`rgba(255,255,255,${l.toFixed(3)})`),s.addColorStop(.5,`rgba(255,255,255,${(.45*l).toFixed(3)})`),s.addColorStop(1,"rgba(255,255,255,0)"),e.save(),K(e,t.x,t.y,t.w,t.h,t.r,a),e.globalCompositeOperation="lighter",e.lineWidth=2*a,e.strokeStyle=s,e.beginPath(),V(e,t.x,t.y,t.w,t.h,t.r),e.stroke(),e.restore()}(I,N,R,o,n,l,s,Math.min(.85,.044*T)),P.globalCompositeOperation="source-over",I.globalCompositeOperation="source-over"}}())}))}let eo="metal-fx-styles",en=`
.metal-fx-root {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  overflow: visible;
  background: #272727;
  color: #f8f8f8;
}
.metal-fx-root[data-theme='light'] {
  background: #ffffff;
  color: #1d1d1d;
}

.metal-fx-root::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
  box-shadow: inset 0 0 50px 0 rgba(255, 255, 255, 0.02);
}
.metal-fx-root[data-theme='light']::before {
  box-shadow: inset 0 0 50px 0 rgba(0, 0, 0, 0.02);
}

.metal-fx-root::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light']::after {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
}
/* Circle variant gets a thicker outer rim than the button variant. */
.metal-fx-root[data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light'][data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.06);
}

.metal-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
}

/* The inner spacer — defines the inset geometry where the metal ring meets
   the interior (3 px for Button, 1-2 px for Circle) and carries the Circle dark
   hairline ('box-shadow: inset' rules below). Intentionally transparent so
   the wrapper's background propagates through to the punched shader centre,
   giving consumers a single surface tone to override. See "Single-surface
   background" in the file header for the rationale. */
.metal-fx-inner {
  position: absolute;
  inset: 3px;
  border-radius: inherit;
  z-index: 1;
  pointer-events: none;
}

.metal-fx-root[data-variant='button'][data-shape='pill'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 20px) - 3px);
}
.metal-fx-root[data-variant='button'][data-shape='circle'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 16px) - 3px);
}
.metal-fx-root[data-variant='circle'][data-shape='pill'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 20px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
.metal-fx-root[data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 16px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
/* Circle-variant hairline alpha — light mode.
   Source-of-truth: index.html L2261-2267. The 0.45-alpha black inset that
   reads as a single-pixel frame against the dark interior is too heavy
   on a #ffffff inner: it ends up looking like a hard 2-px black ring
   against the iridescent shader. Suppressed entirely (alpha 0) — the
   shader's own iridescent rim already defines the silhouette in light
   mode, so an extra dark hairline only competes with it. The rule is
   kept (rather than deleted) as a tunable hook in case a future variant
   wants to re-introduce a soft edge. NOTE: we keep the dark-mode inset
   and border-radius values because — unlike index.html — our renderer
   does NOT overscan the canvas in light mode, so there is no 1-px gap
   between inner element and shader to compensate for. */
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='pill'] .metal-fx-inner,
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0);
}

/* ─── Combined glow SVG (z=3) ──────────────────────────────────────────────
   Single SVG per instance that holds BOTH the wide-halo group
   (#mfx_haloTravel) and the catch-light group (#mfx_extraTravel), exactly
   mirroring canonical's _buildGlowSvgInner (index.html L8078). One
   mix-blend-mode: screen lifts the combined composite onto the shader
   ring; per-frame opacity attributes on each inner group still drive the
   independent fade-in / fade-out cycles for the halo and the catch-light.

   Why a single SVG: the circle variant anchors halo + catch-light at the same
   perimeter point, so they overlap in the bright zone. Two separately-
   screened SVGs would double-screen the overlap (A + B + C - AB - AC -
   BC + ABC instead of A + B + C - AB - AC once both groups composite
   in source-over inside one SVG and then screen against the host once).
   That overlap looked muted versus canonical specifically on the circle
   variant where both layers travel together.

   Source-of-truth opacity: #btnGlowSvg drops to 0.7 in dark and 0.2746 in
   light (index.html L632/L643). */
.metal-fx-glow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  z-index: 3;
  pointer-events: none;
  opacity: 0.7;
}
.metal-fx-root[data-theme='light'] .metal-fx-glow-svg {
  /* Light-mode 1-px overscan mirrors .btn-glow-svg in metal.html so the
     halo stays glued to the visible silhouette (the shader ring there sits
     1 px outside the host's padding box). */
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  mix-blend-mode: multiply;
  /* Source-of-truth: html[data-theme="light"] #btnGlowSvg { opacity: 0.2746 }
     → −35 % from 0.4225 from the original 0.7 dark-mode opacity. */
  opacity: 0.2746;
  filter: saturate(5.355) brightness(0.78);
}
/* Circle light-mode small variants (e.g. 36\xd736 send button): the geometrically
   shrunk halo loses density when multiplied against #ffffff. Mirror the
   canonical override at index.html L2316 — bump saturation + drop brightness
   so the small glow holds together visually. */
.metal-fx-root[data-variant='circle'][data-shape='circle'][data-theme='light'] .metal-fx-glow-svg {
  filter: saturate(7.5) brightness(0.6);
}

/* The wrapped child — hoisted into z=5 so it sits above every overlay, with
   normalized chrome so consumer button styles don't fight the metal frame. */
.metal-fx-content {
  position: relative;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  pointer-events: none;
}
.metal-fx-content > * {
  pointer-events: auto;
}
.metal-fx-root[data-normalize='true'] .metal-fx-content > * {
  background: transparent !important;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  /* Sizing: we deliberately DO NOT force \`width: 100%; height: 100%\` on the
     child here. That used to be the contract ("the wrapper is the visible
     button surface; the child stretches to fill it"), but it created a cyclic
     percentage dependency: the wrapper is \`inline-flex\` with no intrinsic
     size, .metal-fx-content is \`width/height: 100%\` of the wrapper, and the
     child was \`100%\` of .metal-fx-content. With nothing breaking the cycle,
     icon-only / class-sized children collapsed.

     The new contract: the child sizes itself (intrinsic content, CSS class,
     or inline style — all work), and the wrapper's \`inline-flex\` wraps it
     tightly. Consumers who want a metal frame BIGGER than the child (e.g.
     padding around an icon) size <MetalFx style={{ width, height }}> AND
     explicitly set width/height on the child to fill (or accept that the
     child renders at its intrinsic size, centered).

     Typography is intentionally NOT touched. We used to apply
     \`color: inherit; font: inherit;\` here to "match" the wrapper, but
     \`font: inherit\` is a shorthand that overrides font-family, font-size,
     font-weight, AND line-height on the child — which (a) shrank the
     button height (line-height changes propagate through the flex
     content box) and (b) scaled em-based icons / font-icons inside the
     child to whatever the wrapper inherited. The wrapper now stays out
     of the child's typography entirely; consumers who want typographic
     normalization can apply it themselves on the child element. */
}

[data-metal-fx-reflection] {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  overflow: hidden;
  z-index: 0;
  isolation: isolate;
}
.metal-fx-reflection-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: blur(4px) saturate(1.2) brightness(1.58);
}
.metal-fx-reflection-stroke-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: saturate(1.35) brightness(1.75);
}
/* Hosts that participate as reflection targets need positioning + isolation
   so the wrap composites only against the host (not the parent stack). The
   wrap injects these inline as well, but stating them here keeps reflections
   working on hosts that already have other inline styles applied. */
[data-metal-fx-reflect-host] {
  isolation: isolate;
}
`,el=!1;!function(){if(el||"u"<typeof document)return;if(document.getElementById(eo)){el=!0;return}let e=document.createElement("style");e.id=eo,e.textContent=en,document.head.appendChild(e),el=!0}();let es={position:"absolute",inset:0,width:"100%",height:"100%"},ec={position:"absolute",inset:3},ed={position:"absolute",inset:0,pointerEvents:"none",zIndex:3,borderRadius:"inherit"},eh=new Map;y=(e,t)=>{let a=eh.get(e);a&&function(e,t,a,r,i="dark"){var o,n,s,c;let d,h,u,{width:p,height:x,cornerRadius:b,perim:y}=e;if(0===y.length)return;let M=-1,_=e.currentIdx,k=0;for(let a=0;a<y.length;a++){let r=y[a],i=w(t,r.x,r.y,2);i>M&&(M=i,_=a),a===e.currentIdx&&(k=i)}let C=e.appearedAt>0&&a-e.appearedAt<3e3,T=.34+.51*D(.08,.32,k),S=!C&&M-k>.05;if(!e.relocTween||e.relocTween.done)if(0===e.appearedAt)e.currentIdx=_,e.appearedAt=a,e.wanderS=0,e.wanderTargetS=0,e.wanderFrames=0,e.relocTween=R(0,T,1500,$),F(e.relocTween,a);else if(e.relocTween?.done&&0===e.relocTween.to){e.currentIdx=e.relocNextIdx,e.appearedAt=a,e.wanderS=0,e.wanderTargetS=0,e.wanderFrames=0;let r=y[e.currentIdx];e.relocTween=R(0,.34+.51*D(.08,.32,w(t,r.x,r.y,2)),1500,$),F(e.relocTween,a)}else S?(e.relocNextIdx=_,e.relocTween=R(e.glowOpacity,0,1500,$),F(e.relocTween,a)):e.glowOpacity+=(T-e.glowOpacity)*.00875;e.relocTween&&(e.glowOpacity=O(e.relocTween,a)),e.glowOpacity=Math.max(0,Math.min(1,e.glowOpacity));let A=W(p,x,b,e.kind)/B(140,40,20);e.wanderFrames++>=120&&(e.wanderTargetS=15*A*(2*Math.random()-1),e.wanderFrames=0),e.wanderS+=(e.wanderTargetS-e.wanderS)*.0075;let P=y[e.currentIdx].arc+e.wanderS,I=1.5*e.scale;z(P,p,x,b,I,0,e.kind,j);let E=j.x,L=j.y,H=(z(P-.1,p,x,b,I,0,o=e.kind,N),z(P+.1,p,x,b,I,0,o,G),Math.atan2(G.y-N.y,G.x-N.x)),U=`translate(${E.toFixed(3)}px,${L.toFixed(3)}px) rotate(${H.toFixed(4)}rad)`;e.haloInner.style.transform=U,z(P,p,x,b,I,A*e.scale,e.kind,j),e.extraInner.style.transform=`translate(${j.x.toFixed(3)}px,${j.y.toFixed(3)}px) rotate(${H.toFixed(4)}rad)`,e.fadeCircle.style.transform=`translate(${j.x.toFixed(3)}px,${j.y.toFixed(3)}px)`;let q="light"===i,Q=q?function(e,t,a){if(!l)return v.r=255,v.g=255,v.b=255,v;f();let r=m(e,t,a),{glowPixels:i,glowPixelsW:o,glowPixelsH:n}=l,s=Math.max(0,r.bx-2),c=Math.min(o,r.bx+2+1),d=Math.max(0,r.by-2),h=Math.min(n,r.by+2+1),u=-1;v.r=255,v.g=255,v.b=255;for(let e=d;e<h;e++){let t=e*o;for(let e=s;e<c;e++){let a=(t+e)*4,r=i[a],o=i[a+1],n=i[a+2],l=Math.max(r,o,n),s=Math.min(r,o,n),c=(l>0?(l-s)/l:0)*(.35+l/255*.65);c>u&&(u=c,v.r=r,v.g=o,v.b=n)}}return v}(t,E,L):function(e,t,a){if(!l)return v.r=255,v.g=255,v.b=255,v;f();let r=m(e,t,a),i=g(l.glowPixels,l.glowPixelsW,l.glowPixelsH,r.bx,r.by,2);return 0===i.count?(v.r=255,v.g=255,v.b=255):(v.r=i.r/i.count,v.g=i.g/i.count,v.b=i.b/i.count),v}(t,E,L);e.tintTween?e.tintTween.done&&(q?(e.tintFrom={r:e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*e.tintTween.val,g:e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*e.tintTween.val,b:e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*e.tintTween.val},e.tintTarget={...Q},e.tintTween=R(0,1,400),F(e.tintTween,a)):a>=e.tintHoldUntil&&(e.tintFrom={...e.tintTarget},e.tintTarget={...Q},e.tintTween=R(0,1,400),F(e.tintTween,a),e.tintHoldUntil=a+2e3)):(e.tintFrom={...Q},e.tintTarget={...Q},e.tintTween=R(0,1,400),F(e.tintTween,a),e.tintHoldUntil=q?0:a+2e3),O(e.tintTween,a);let X=e.tintTween.val;if(q)d=Math.round(e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*X),h=Math.round(e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*X),u=Math.round(e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*X);else{let t=e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*X,a=e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*X,r=e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*X,i=Math.max(t,a,r)||1;d=Math.round(t/i*255),h=Math.round(a/i*255),u=Math.round(r/i*255)}let V=`rgb(${d},${h},${u})`;if(V!==e.lastHaloStroke&&(e.lastHaloStroke=V,e.haloInner.style.stroke=V),q){let t,a,r,i=(a=(t=Math.max(n=d/255,s=h/255,c=u/255))-Math.min(n,s,c),r=0,0!==a&&(r=(t===n?((s-c)/a+6)%6:t===s?(c-n)/a+2:(n-s)/a+4)/6),[r,0===t?0:a/t,t]),[o,l,f]=function(e,t,a){let r=Math.floor(6*e),i=6*e-r,o=a*(1-t),n=a*(1-i*t),l=a*(1-(1-i)*t),s=0,c=0,d=0;switch(r%6){case 0:s=a,c=l,d=o;break;case 1:s=n,c=a,d=o;break;case 2:s=o,c=a,d=l;break;case 3:s=o,c=n,d=a;break;case 4:s=l,c=o,d=a;break;case 5:s=a,c=o,d=n}return[Math.round(255*s),Math.round(255*c),Math.round(255*d)]}(i[0],Math.min(1,2.625*i[1]),Math.max(.31,1.008*i[2])),p=`rgb(${o},${l},${f})`;p!==e.lastExtraStroke&&(e.lastExtraStroke=p,e.extraInner.style.stroke=p)}else"#ffffff"!==e.lastExtraStroke&&(e.lastExtraStroke="#ffffff",e.extraInner.style.stroke="#ffffff");let Y=Math.max(0,Math.min(1,r));e.haloGroup.style.opacity=(.8*e.glowOpacity*Y).toFixed(3),e.extraGroup.style.opacity=Math.min(1,3.51*e.glowOpacity*Y).toFixed(3)}(a.handles,e,t,e.opacityMul,a.themeRef.current)};let eu=(0,a.forwardRef)(function({children:e,variant:i="button",preset:o="chromatic",theme:n="auto",strength:s=1,paused:c=!1,borderRadius:d,normalizeHostStyles:u=!0,reflectionTargets:f,disableGlow:p=!1,shaderScale:m,ringCssPx:x,scale:g=1,className:v,style:w,...y},_){let k=(0,a.useRef)(null),S=(0,a.useRef)(null),$=(0,a.useRef)(null),R=(0,a.useRef)(null),F=(0,a.useRef)(null),O=(0,a.useRef)(null),A=(0,a.useRef)("dark"),P=(0,a.useRef)(0),[I,E]=(0,a.useState)(!1),L=function(e){let[t,r]=(0,a.useState)(()=>"auto"!==e?e:window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark");return(0,a.useEffect)(()=>{if("auto"!==e)return void r(e);if(!window.matchMedia)return;let t=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>r(t.matches?"dark":"light");return a(),t.addEventListener("change",a),()=>t.removeEventListener("change",a)},[e]),t}(n);A.current=L;let B="circle"===i?"circle":"pill";(0,a.useImperativeHandle)(_,()=>k.current,[]);let W=(e,t)=>"circle"===B?Math.min(e,t)/2:Math.min("number"==typeof d?d:(()=>{let e=R.current?.firstElementChild;if(e){let t=parseFloat(getComputedStyle(e).borderTopLeftRadius);if(Number.isFinite(t)&&t>0)return t}return P.current})(),Math.min(e,t)/2);(0,a.useEffect)(()=>{let e,t,a;e=h(),a=(t=r[o]||r.chromatic)&&t.modes&&t.modes[L]?L:"dark",e.preset=t&&t.modes?t.modes[a]:r.chromatic.modes.dark,e.presetDirty=!0},[o,L]),(0,a.useEffect)(()=>{let e=F.current;e&&b(e,{paused:c})},[c]),(0,a.useEffect)(()=>{let e=F.current;if(!e)return;let t={};void 0!==m&&(t.shaderScale=m),void 0!==x&&(t.ringCssPx=x),void 0!==g&&(t.scale=g),Object.keys(t).length>0&&b(e,t)},[m,x,g]),(0,a.useLayoutEffect)(()=>{let e=S.current,t=k.current,a=$.current;if(!e||!t)return;{let e=parseFloat(getComputedStyle(t).borderTopLeftRadius);P.current=Number.isFinite(e)?e:0}let r=()=>{let e=t.getBoundingClientRect(),a=Math.max(1,Math.round(e.width)),r=Math.max(1,Math.round(e.height));return{cssWidth:a,cssHeight:r,cornerRadius:W(a,r)}},i=r();F.current=function(e){let t=h(),a=e.hostCanvas.getContext("2d",{alpha:!0});if(!a)throw Error("metal-fx: canvas 2D context unavailable");let r=e.scale??1,i={canvas:e.hostCanvas,ctx:a,cssWidth:e.cssWidth,cssHeight:e.cssHeight,cornerRadius:e.cornerRadius,kind:e.kind,ringCssPx:e.ringCssPx??("circle"===e.kind?2:1)*r,shaderScale:e.shaderScale??("circle"===e.kind?1.3:1.6)*r,opacityMul:e.opacityMul??1,visible:!0,paused:e.paused??!1,everCopied:!1,dpr:window.devicePixelRatio||1,scale:r,onAfterFrame:e.onAfterFrame,onFirstCopy:e.onFirstCopy};return M(i),t.instances.add(i),0===t.rafId&&null===t.pausedAtMs&&C(),i}({hostCanvas:e,cssWidth:i.cssWidth,cssHeight:i.cssHeight,cornerRadius:i.cornerRadius,kind:B,paused:c,shaderScale:m,ringCssPx:x,scale:g,onFirstCopy:()=>E(!0)}),t.style.setProperty("--mfx-radius",`${i.cornerRadius}px`),t.style.borderRadius=`${i.cornerRadius}px`,a&&(O.current=Q(a,{width:i.cssWidth,height:i.cssHeight,cornerRadius:i.cornerRadius,kind:B,scale:g}));let o=0,n=new ResizeObserver(()=>{0===o&&(o=requestAnimationFrame(()=>{o=0;let e=r(),i=F.current;i&&(b(i,{cssWidth:e.cssWidth,cssHeight:e.cssHeight,cornerRadius:e.cornerRadius}),t.style.setProperty("--mfx-radius",`${e.cornerRadius}px`),t.style.borderRadius=`${e.cornerRadius}px`,a&&(a.innerHTML="",O.current=Q(a,{width:e.cssWidth,height:e.cssHeight,cornerRadius:e.cornerRadius,kind:B,scale:g}),i&&O.current&&eh.set(i,{handles:O.current,themeRef:A})))}))});n.observe(t);let s=null;if("u">typeof IntersectionObserver&&(s=new IntersectionObserver(e=>{let t=F.current;if(t)for(let r of e){var a;t.visible=a=r.isIntersecting,a&&l&&0===l.rafId&&null===l.pausedAtMs&&!l.contextLost&&C()}},{rootMargin:"64px"})).observe(t),F.current&&O.current){var d;eh.set(F.current,{handles:O.current,themeRef:A}),d=F.current,l&&(l.glowQueue.includes(d)||l.glowQueue.push(d))}return()=>{n.disconnect(),s?.disconnect(),0!==o&&cancelAnimationFrame(o);let e=F.current;e&&(eh.delete(e),function(e){if(!l)return;let t=l.glowQueue.indexOf(e);-1!==t&&l.glowQueue.splice(t,1)}(e),function(e){if(!l)return;l.instances.delete(e);let t=l.glowQueue.indexOf(e);-1!==t&&l.glowQueue.splice(t,1),0===l.instances.size&&(T(),function(){if(!l)return;let{gl:e,program:t,buffer:a,frameBitmap:r}=l;try{r?.close(),e.deleteBuffer(a),e.deleteProgram(t),e.getExtension("WEBGL_lose_context")?.loseContext()}catch{}l=null}())}(e)),F.current=null,O.current=null,a&&(a.innerHTML="")}},[B]),(0,a.useEffect)(()=>{let e=F.current;e&&b(e,{opacityMul:Math.max(0,Math.min(1,s))})},[s,i]),(0,a.useEffect)(()=>{let e=F.current,t=k.current;if(!e||!t||!f||"dark"!==L)return;e.onAfterFrame=ei;let a=f.flatMap(e=>e.current?[e.current]:[]);for(let r of a)!function(e,t,a){if("u"<typeof document||X.has(e.tagName))return;for(let t of et)if(t.el===e)return t;let r=document.createElement("div");r.setAttribute("data-metal-fx-reflection",""),r.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="metal-fx-reflection-canvas";let o=i.getContext("2d",{alpha:!0});if(!o)return;let n=document.createElement("canvas");n.className="metal-fx-reflection-stroke-canvas";let l=n.getContext("2d",{alpha:!0});if(!l)return;r.appendChild(i),r.appendChild(n);let s=getComputedStyle(e),c=!1;"static"===s.position&&(e.style.position="relative",c=!0);let d=!1;"isolate"!==s.isolation&&(e.style.isolation="isolate",d=!0),e.setAttribute("data-metal-fx-reflect-host",""),e.insertBefore(r,e.firstChild);let h=Z(e),u={el:e,anchor:t,anchorEl:a,wrap:r,canvas:i,ctx:o,strokeCanvas:n,strokeCtx:l,cornerRadius:J(e),hairlineWidth:h.width,hairlineOuterCssPx:h.outerCssPx,appliedPositionRelative:c,appliedIsolation:d,resizeObserver:null,mutationObserver:null};"u">typeof ResizeObserver&&(u.resizeObserver=new ResizeObserver(()=>ee(u)),u.resizeObserver.observe(u.el)),"u">typeof MutationObserver&&(u.mutationObserver=new MutationObserver(()=>ee(u)),u.mutationObserver.observe(u.el,{attributes:!0,attributeFilter:["style","class"]})),et.add(u)}(r,e,t);return()=>{for(let t of(e.onAfterFrame=void 0,a))!function(e){for(let t of et)if(t.el===e){t.resizeObserver?.disconnect(),t.resizeObserver=null,t.mutationObserver?.disconnect(),t.mutationObserver=null,t.canvas.width=0,t.canvas.height=0,t.strokeCanvas.width=0,t.strokeCanvas.height=0,t.wrap.parentNode===t.el&&t.el.removeChild(t.wrap),t.el.removeAttribute("data-metal-fx-reflect-host"),t.appliedPositionRelative&&(t.el.style.position=""),t.appliedIsolation&&(t.el.style.isolation=""),et.delete(t);return}}(t)}},[f,L]),(0,a.useEffect)(()=>{let e=k.current,t=F.current;if(!e||!t)return;let a=W(t.cssWidth,t.cssHeight);b(t,{cornerRadius:a}),e.style.setProperty("--mfx-radius",`${a}px`),e.style.borderRadius=`${a}px`},[d,L,i,B]);let z=(0,a.useMemo)(()=>({...w,"--mfx-strength":String(Math.min(1,Math.max(0,s))),opacity:+!!I,visibility:I?"visible":"hidden",transition:I?"opacity 0.15s ease-out":"none"}),[w,s,I]);return(0,t.jsxs)("div",{...y,ref:k,className:v?`metal-fx-root ${v}`:"metal-fx-root","data-variant":i,"data-shape":B,"data-theme":L,"data-paused":c?"true":void 0,"data-normalize":u?"true":"false",style:z,children:[(0,t.jsx)("canvas",{ref:S,className:"metal-fx-canvas",style:es}),(0,t.jsx)("div",{className:"metal-fx-inner","aria-hidden":"true",style:ec}),(0,t.jsx)("div",{ref:$,"aria-hidden":"true",style:{...ed,display:p?"none":void 0}}),(0,t.jsx)("div",{ref:R,className:"metal-fx-content",children:e})]})});eu.displayName="MetalFx",e.s(["MetalFx",0,eu],131239),e.s([],276162)}]);