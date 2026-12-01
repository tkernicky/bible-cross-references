import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{F as t,H as n,P as r,Q as i,R as a,U as o,at as s,h as c,it as l,q as u,rt as d,st as f,tt as p,w as m}from"./SiteFooter-BIcWo7q2.js";import{i as h,t as g}from"./react-DjX0U0Iu.js";import{S as _,_ as v,b as y,d as b,g as x,h as S,i as ee,l as te,p as C,r as ne,t as re,u as ie,x as ae,y as w}from"./main-OiJXeDJt.js";import{c as oe,d as se,i as ce,l as le,n as ue,o as T,r as de,s as E,t as fe,u as pe}from"./vote-weight-B2dGiQ8G.js";import{_ as me,a as he,c as ge,d as _e,f as ve,g as ye,h as D,i as O,l as k,m as be,n as A,o as xe,p as j,r as Se,s as Ce,t as we,u as Te}from"./three-CfAQ15Az.js";var M=e(h(),1),N=g();function Ee(e){let{t:r}=m(),[i,a]=(0,M.useState)(!1);return(0,N.jsxs)(`section`,{className:pe.legend,"data-open":i,"aria-label":r(`genres.label`),children:[(0,N.jsx)(`button`,{type:`button`,className:pe.toggle,"aria-label":r(i?`genres.hide`:`genres.show`),"aria-expanded":i,onClick:()=>{a(e=>!e)},children:i?(0,N.jsx)(t,{}):(0,N.jsx)(n,{})}),(0,N.jsx)(oe,{...e})]})}var P={stats:`_stats_1x0eb_1`,hint:`_hint_1x0eb_8`,touchHint:`_touchHint_1x0eb_46`,pointerHint:`_pointerHint_1x0eb_52`,secondary:`_secondary_1x0eb_71`};function F({parts:e}){return(0,N.jsx)(N.Fragment,{children:e.map((e,t)=>(0,N.jsx)(M.Fragment,{children:typeof e==`string`?e:(0,N.jsx)(`strong`,{children:e.strong})},t))})}function De({summary:e,hint:t}){let{t:n,n:r,share:i}=m(),{verseCount:a,shownLinks:o,totalLinks:s,connectedVerses:c,crossTestamentLinks:l}=e;return(0,N.jsxs)(`div`,{className:P.stats,"aria-label":n(`stats.label`),children:[(0,N.jsxs)(`span`,{children:[(0,N.jsx)(F,{parts:n(`stats.verses`)(r(a),a)}),` ·`,` `,(0,N.jsx)(F,{parts:n(`stats.links`)(r(o),o<s?r(s):null,o)})]}),(0,N.jsxs)(`span`,{className:P.secondary,children:[(0,N.jsx)(F,{parts:n(`stats.connected`)(i(c,a))}),` ·`,` `,(0,N.jsx)(F,{parts:n(`stats.crossTestament`)(r(l),l)})]}),t!==void 0&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`span`,{className:`${P.hint} ${P.pointerHint}`,children:t.pointer}),(0,N.jsx)(`span`,{className:`${P.hint} ${P.touchHint}`,children:t.touch})]})]})}var Oe=d.map(e=>e.testament===`NT`);function ke(e,t,n){let r=new Uint8Array(e.verseCount),i=0,a=0,o=e=>{r[e]===0&&(r[e]=1,i+=1)};for(let r=0;r<t.length;r+=1){let i=c(t,r),s=c(e.sources,i),l=c(e.targetStarts,i);o(s);for(let t=l;t<=c(e.targetEnds,i);t+=1)o(t);Oe[c(n,s)]!==Oe[c(n,l)]&&(a+=1)}return{verseCount:e.verseCount,shownLinks:t.length,totalLinks:e.linkCount,connectedVerses:i,crossTestamentLinks:a}}function I(e,t,n){let r=t.length,i=new Float32Array(r*2),a=new Float32Array(r*2),o=new Float32Array(r);for(let s=0;s<r;s+=1){let r=c(t,s),l=c(e.sources,r),u=c(e.targetStarts,r),d=c(e.targetEnds,r);i[s*2]=l+.5,i[s*2+1]=(u+d+1)/2,a[s*2]=c(n,l),a[s*2+1]=c(n,u),o[s]=fe(c(e.votes,r))}return{count:r,endpoints:i,genres:a,weights:o}}var Ae=6,je=450,Me=320,Ne=24;function Pe(e,t,n){let r=t===1?e*16:t===2?e*400:e;return Math.exp(-r*(n?.01:.002))}function L(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}function R(e){let[t,n]=[...e.values()];if(!t||!n)throw Error(`A pinch needs two pointers.`);return{spread:Math.max(L(t,n),1),center:{x:(t.x+n.x)/2,y:(t.y+n.y)/2}}}function Fe(e,t){let n=new Map,r=null,i=null,a=null,o=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}},s=(e,n)=>{e.previewing=!0,t.onHover?.(n,`touch`)},c=e=>{clearTimeout(e.hold),e.hold=void 0,e.previewing&&(e.previewing=!1,t.onLeave?.())},l=a=>{if(a.pointerType===`mouse`&&a.button!==0)return;e.setPointerCapture(a.pointerId);let l=o(a);if(n.set(a.pointerId,l),n.size===1){let e={start:l,time:performance.now(),touch:a.pointerType!==`mouse`,moved:!1,previewing:!1,hold:void 0};if(r=e,!e.touch)return;t.previewsAt?.(l)?s(e,l):e.hold=setTimeout(()=>{e.hold=void 0;let[t]=n.values();r===e&&!e.moved&&n.size===1&&t&&s(e,t)},350)}else r&&(r.moved=!0,c(r)),i=R(n)},u=e=>{let a=o(e),s=n.get(e.pointerId);if(!s){e.pointerType===`mouse`&&t.onHover?.(a,`mouse`);return}if(n.set(e.pointerId,a),n.size>=2){let e=R(n);i&&(t.onZoom?.(e.spread/i.spread,e.center),t.onPan?.(e.center.x-i.center.x,e.center.y-i.center.y)),i=e;return}r&&(!r.moved&&L(a,r.start)>Ae&&(r.moved=!0,r.previewing||c(r)),r.previewing?t.onHover?.(a,`touch`):r.moved&&t.onPan?.(a.x-s.x,a.y-s.y))},d=(e,s)=>{let l=n.get(e.pointerId)??o(e);if(n.delete(e.pointerId),n.size>=2){i=R(n);return}if(i=null,n.size===1)return;let u=r;if(r=null,!u)return;c(u);let d=u.touch?350:je;if(!(s&&!u.moved&&performance.now()-u.time<d))return;let f=performance.now();a&&f-a.time<Me&&L(l,a.point)<Ne?(a=null,t.onDoubleTap?.(l)):(a={point:l,time:f},t.onTap?.(l))},f=e=>{d(e,!0)},p=e=>{d(e,!1)},m=e=>{e.pointerType===`mouse`&&n.size===0&&t.onLeave?.()},h=e=>{r?.touch&&e.preventDefault()},g=e=>{if(e.preventDefault(),!e.ctrlKey&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){t.onPan?.(-e.deltaX,0);return}t.onZoom?.(Pe(e.deltaY,e.deltaMode,e.ctrlKey),o(e))};return e.addEventListener(`pointerdown`,l),e.addEventListener(`pointermove`,u),e.addEventListener(`pointerup`,f),e.addEventListener(`pointercancel`,p),e.addEventListener(`pointerleave`,m),e.addEventListener(`contextmenu`,h),e.addEventListener(`wheel`,g,{passive:!1}),()=>{r&&clearTimeout(r.hold),e.removeEventListener(`pointerdown`,l),e.removeEventListener(`pointermove`,u),e.removeEventListener(`pointerup`,f),e.removeEventListener(`pointercancel`,p),e.removeEventListener(`pointerleave`,m),e.removeEventListener(`contextmenu`,h),e.removeEventListener(`wheel`,g)}}var z=16,Ie=48,Le=58,Re=64;function ze(e,t){if(t>e*1.15){let n=Re;return{orientation:`vertical`,width:e,height:t,axisStart:Ie,axisEnd:t-z,baseline:n,maxArcHeight:Math.max(e-n-z,0)}}let n=t-Le;return{orientation:`horizontal`,width:e,height:t,axisStart:32,axisEnd:e-32,baseline:n,maxArcHeight:Math.max(n-z,0)}}function B(e,t){return(e.axisEnd-e.axisStart)/(t.end-t.start)}function Be(e,t,n){return e.axisStart+(n-t.start)*B(e,t)}function V(e,t,n){return t.start+(n-e.axisStart)/B(e,t)}function H(e,t){return e.orientation===`horizontal`?t.x:t.y}var Ve=`
  precision highp float;
  in vec3 position; // a full-screen quad in clip space
  out vec2 v_uv;
  void main() {
    v_uv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,He=`
  precision highp float;
  uniform sampler2D u_accumulated;
  uniform vec3 u_surface;
  uniform float u_ceiling;   // light at which the glow reaches full intensity
  uniform float u_dim;       // 1: normal; lower while something is focused
  in vec2 v_uv;
  out vec4 fragColor;
  void main() {
    vec3 light = texture(u_accumulated, v_uv).rgb;
    float peak = max(max(light.r, light.g), light.b);
    float intensity = clamp(log(1.0 + peak) / log(1.0 + u_ceiling), 0.0, 1.0) * u_dim;
    vec3 glow = peak > 0.0 ? light / peak * intensity : vec3(0.0);
    fragColor = vec4(u_surface + glow * (1.0 - u_surface), 1.0);
  }
`,Ue=new Se(0,0,0),We=class{#e;#t;#n;#r=new j;#i=new Te;#a=!0;constructor(e){this.#e=e;let{extensions:t}=e,n=t.has(`EXT_color_buffer_float`)||t.has(`EXT_color_buffer_half_float`);this.#t=new me(1,1,{type:n?he:be,depthBuffer:!1});let[r,i,a]=_(ae);this.#n=new k(new _e(2,2),new ve({glslVersion:O,vertexShader:Ve,fragmentShader:He,uniforms:{u_accumulated:{value:this.#t.texture},u_surface:{value:new ye(r,i,a)},u_ceiling:{value:100},u_dim:{value:1}},depthTest:!1,depthWrite:!1})),this.#n.frustumCulled=!1,this.#r.add(this.#n)}setSize(e,t){let n=this.#e.getPixelRatio();this.#t.setSize(Math.max(Math.round(e*n),1),Math.max(Math.round(t*n),1)),this.#a=!0}invalidate(){this.#a=!0}setCeiling(e){this.#o(`u_ceiling`,e)}setDim(e){this.#o(`u_dim`,e)}render(e,t){let n=this.#e;this.#a&&(this.#a=!1,n.setRenderTarget(this.#t),n.setClearColor(Ue,0),n.clear(),n.render(e,t),n.setRenderTarget(null)),n.render(this.#r,this.#i)}dispose(){this.#n.geometry.dispose(),this.#n.material.dispose(),this.#t.dispose()}#o(e,t){let n=this.#n.material.uniforms[e];n&&(n.value=t)}};function Ge(e){let t=new Float32Array(e*2*3);for(let n=0;n<e;n+=1)t[n*6]=n/e,t[n*6+3]=(n+1)/e;return new A(t,3)}function Ke(e){let t=new Float32Array((e+1)*2*3),n=new Uint16Array(e*6);for(let n=0;n<=e;n+=1){let r=n/e;t.set([r,-1,0,r,1,0],n*6)}for(let t=0;t<e;t+=1){let e=t*2;n.set([e,e+1,e+2,e+1,e+3,e+2],t*6)}return{positions:new A(t,3),index:new A(n,1)}}function qe(e,t,n,r){let i=new Ce;if(e===`line`)i.setAttribute(`position`,Ge(t));else{let e=Ke(t);i.setAttribute(`position`,e.positions),i.setIndex(e.index)}for(let[e,{array:t,itemSize:n}]of Object.entries(r))i.setAttribute(e,new xe(t,n));return i.instanceCount=n,i}function Je(e){let t=new we({canvas:e,antialias:!0,powerPreference:`high-performance`});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.setClearColor(new Se(ae),1),t}function Ye(){return y.map(([e,t,n])=>new ye(e,t,n))}var Xe=`
  precision highp float;

  uniform vec2 u_viewport;   // stage size, CSS px
  uniform vec2 u_view;       // visible window: start, end (verse units)
  uniform vec2 u_axis;       // along-axis pixel range of the window
  uniform float u_baseline;  // across-axis pixel coordinate of the axis
  uniform float u_maxHeight; // tallest arc, px
  uniform float u_vertical;  // 0: horizontal axis, arcs rise up; 1: vertical axis, arcs go right
  uniform float u_reveal;    // share of every arc drawn, from its source: the intro grows it to 1
  uniform vec3 u_palette[10];

  const float PI = 3.14159265;

  float alongOf(float verse) {
    return u_axis.x + (verse - u_view.x) / (u_view.y - u_view.x) * (u_axis.y - u_axis.x);
  }

  // Arc point at angle theta (0 at a, PI at b) in local (along, height) coordinates.
  vec2 arcLocal(float a, float b, float theta) {
    float radius = 0.5 * (b - a);
    float height = min(abs(radius), u_maxHeight);
    return vec2(0.5 * (a + b) - radius * cos(theta), height * sin(theta));
  }

  vec2 arcTangent(float a, float b, float theta) {
    float radius = 0.5 * (b - a);
    float height = min(abs(radius), u_maxHeight);
    return vec2(radius * sin(theta), height * cos(theta));
  }

  vec2 toScreen(vec2 local) {
    return u_vertical < 0.5
      ? vec2(local.x, u_baseline - local.y)
      : vec2(u_baseline + local.y, local.x);
  }

  vec2 toScreenDirection(vec2 local) {
    return u_vertical < 0.5 ? vec2(local.x, -local.y) : vec2(local.y, local.x);
  }

  vec4 toClip(vec2 px) {
    return vec4(px.x / u_viewport.x * 2.0 - 1.0, 1.0 - px.y / u_viewport.y * 2.0, 0.0, 1.0);
  }

  vec3 arcColor(vec2 genres, float t) {
    return mix(u_palette[int(genres.x + 0.5)], u_palette[int(genres.y + 0.5)], t);
  }

  // Past the revealed share, vertices collapse onto its end, so each arc grows from its source.
  float revealed(float t) {
    return min(t, u_reveal);
  }

  // The arcs also fade in while they grow.
  float revealFade() {
    return smoothstep(0.0, 0.5, u_reveal);
  }
`,Ze=`
  ${Xe}
  uniform float u_alpha;

  in vec3 position;   // x: t in [0, 1] along the arc
  in vec2 a_ends;
  in vec2 a_genres;
  in float a_weight;

  out vec4 v_color;

  void main() {
    float t = revealed(position.x);
    vec2 local = arcLocal(alongOf(a_ends.x), alongOf(a_ends.y), PI * t);
    gl_Position = toClip(toScreen(local));
    v_color = vec4(arcColor(a_genres, t), u_alpha * a_weight * revealFade());
  }
`,Qe=`
  ${Xe}
  uniform float u_alpha;
  uniform float u_width;

  in vec3 position;   // x: t in [0, 1] along the arc; y: side, -1 or 1
  in vec2 a_ends;
  in vec2 a_genres;
  in float a_weight;

  out vec4 v_color;
  out float v_side;

  void main() {
    float t = revealed(position.x);
    float a = alongOf(a_ends.x);
    float b = alongOf(a_ends.y);
    vec2 point = toScreen(arcLocal(a, b, PI * t));
    vec2 tangent = toScreenDirection(arcTangent(a, b, PI * t));
    vec2 normal = length(tangent) > 1e-4 ? normalize(vec2(-tangent.y, tangent.x)) : vec2(0.0, 1.0);
    gl_Position = toClip(point + normal * position.y * u_width * 0.5);
    v_color = vec4(arcColor(a_genres, t), u_alpha * mix(0.55, 1.0, a_weight) * revealFade());
    v_side = position.y;
  }
`,$e=`
  precision highp float;
  in vec4 v_color;
  out vec4 fragColor;
  void main() {
    fragColor = v_color;
  }
`,et=`
  precision highp float;
  in vec4 v_color;
  in float v_side;
  out vec4 fragColor;
  void main() {
    float edge = 1.0 - smoothstep(0.5, 1.0, abs(v_side));
    fragColor = vec4(v_color.rgb, v_color.a * edge);
  }
`,tt=48,nt=64;function rt(e,t){return qe(e,e===`line`?tt:nt,t.count,{a_ends:{array:t.endpoints,itemSize:2},a_genres:{array:t.genres,itemSize:2},a_weight:{array:t.weights,itemSize:1}})}var U={count:0,endpoints:new Float32Array,genres:new Float32Array,weights:new Float32Array},it=.28,at=.95,ot=.22,st=class{#e;#t;#n=new j;#r=new j;#i=new Te;#a={u_viewport:{value:new D(1,1)},u_view:{value:new D(0,1)},u_axis:{value:new D(0,1)},u_baseline:{value:0},u_maxHeight:{value:0},u_vertical:{value:0},u_reveal:{value:1},u_palette:{value:Ye()}};#o;#s;#c;#l;constructor(e){this.#e=Je(e),this.#e.autoClear=!1,this.#t=new We(this.#e),this.#o=this.#u(this.#n,`line`,2,1,1),this.#s=this.#u(this.#r,`ribbon`,1,.85,1.4),this.#c=this.#u(this.#r,`ribbon`,1,at,1.8),this.#l=this.#u(this.#r,`ribbon`,1,1,2),this.#s.renderOrder=1,this.#c.renderOrder=2,this.#l.renderOrder=3}setSize(e,t){this.#e.setSize(e,t,!1),this.#t.setSize(e,t),this.#a.u_viewport.value.set(e,t)}setLayout(e){this.#a.u_axis.value.set(e.axisStart,e.axisEnd),this.#a.u_baseline.value=e.baseline,this.#a.u_maxHeight.value=e.maxArcHeight,this.#a.u_vertical.value=+(e.orientation===`vertical`),this.#t.invalidate()}setView(e){let t=this.#a.u_view.value;(t.x!==e.start||t.y!==e.end)&&(t.set(e.start,e.end),this.#t.invalidate())}setLinks(e,t){this.#d(this.#o,e),this.#t.setCeiling(t),this.#t.invalidate()}setReveal(e){this.#a.u_reveal.value=e,this.#t.invalidate()}setDimmed(e){this.#t.setDim(e?it:1)}setHover(e){this.#d(this.#s,e??U)}setFocus(e){this.#d(this.#c,e??U)}setPreview(e){this.#d(this.#l,e??U);let t=this.#c.material.uniforms.u_alpha;t&&(t.value=e?ot:at)}render(){this.#e.clear(),this.#t.render(this.#n,this.#i),this.#e.render(this.#r,this.#i)}dispose(){for(let e of[this.#o,this.#s,this.#c,this.#l])e.geometry.dispose(),e.material.dispose();this.#t.dispose(),this.#e.dispose()}#u(e,t,n,r,i){let a=new ve({glslVersion:O,vertexShader:t===`line`?Ze:Qe,fragmentShader:t===`line`?$e:et,uniforms:{...this.#a,u_alpha:{value:r},u_width:{value:i}},transparent:!0,depthTest:!1,depthWrite:!1,blending:n}),o=rt(t,U),s=t===`line`?new ge(o,a):new k(o,a);return s.frustumCulled=!1,s.visible=!1,e.add(s),s}#d(e,t){let n=e instanceof ge?`line`:`ribbon`;e.geometry.dispose(),e.geometry=rt(n,t),e.visible=t.count>0}};function ct(e){return{start:0,end:e}}function W(e,t,n=24){let r=Math.min(Math.max(e.end-e.start,Math.min(n,t)),t),i=Math.min(Math.max(e.start,0),t-r);return{start:i,end:i+r}}function G(e,t){return Number.isFinite(e.start)&&Number.isFinite(e.end)?e:t}function lt(e,t,n,r){let i=e.end-e.start,a=Math.min(Math.max(i/t,24),r),o=n-(i>0?(n-e.start)/i:.5)*a;return G(W({start:o,end:o+a},r),e)}function K(e,t,n){return G(W({start:e.start+t,end:e.end+t},n),e)}function ut(e,t,n,r){if(t>=e.start&&n<=e.end)return e;let i=e.end-e.start,a=(t+n)/2;return G(W({start:a-i/2,end:a+i/2},r),e)}function dt(e,t,n){return G({start:e.start+(t.start-e.start)*n,end:e.end+(t.end-e.end)*n},e)}var q=`#ecebe6`,J=`#9a9890`,ft=`#3a3935`,pt=3,Y=8,mt=`11px system-ui, -apple-system, "Segoe UI", sans-serif`,ht=`600 10px system-ui, -apple-system, "Segoe UI", sans-serif`;function X(e,t,n,r,i,a){if(t.orientation===`horizontal`){e.fillRect(n,i,r-n,a-i);return}let o=2*t.baseline-a;e.fillRect(o,n,a-i,r-n)}function gt(e,t){let{layout:n,view:r,versification:i}=t;e.clearRect(0,0,n.width,n.height);let a=e=>Be(n,r,e),o=(e,t)=>t>=n.axisStart&&e<=n.axisEnd,s=e=>Math.min(Math.max(e,n.axisStart),n.axisEnd),u=n.baseline+pt,d=u+Y;e.fillStyle=ft,X(e,n,n.axisStart,n.axisEnd,n.baseline,n.baseline+1);for(let t of f){let r=i.bookRange(t.id),f=a(r.start),p=a(r.end+1);if(!o(f,p))continue;let m=+(p-f>4);e.globalAlpha=t.ordinal%2==0?1:.72,e.fillStyle=c(w,l(t.id).ordinal),X(e,n,s(f)+m,s(p)-m,u,d)}if(e.globalAlpha=1,(n.axisEnd-n.axisStart)/(r.end-r.start)*26>10){e.fillStyle=J;for(let t of f)for(let r=1;r<=i.chapterCountOf(t.id);r+=1){let o=a(i.chapterRange(t.id,r)?.start??0);o>=n.axisStart&&o<=n.axisEnd&&X(e,n,o,o+1,d+1,d+4)}}let p=(t,r,i)=>{if(!t)return;let c=a(t.start),l=a(t.end+1);if(!o(c,l))return;e.fillStyle=r;let f=(s(c)+s(l))/2,p=Math.max((s(l)-s(c))/2,i);X(e,n,f-p,f+p,u-2,d+2)};p(t.passage,`rgb(236 235 230 / 0.3)`,1.5),p(t.hover,`rgb(236 235 230 / 0.45)`,1.5),p(t.focus,q,2),_t(e,t,a),n.orientation===`horizontal`&&vt(e,t,a),yt(e,t)}function _t(e,{layout:t,versification:n,names:r,focus:i,hover:a,passage:o},s){let c=t.orientation===`horizontal`,l=t.baseline-11-8;e.font=mt,e.textBaseline=`middle`,e.textAlign=c?`center`:`right`;let u=(e,t,n)=>e!==null&&e.start<=n&&e.end>=t;for(let d of f){let f=n.bookRange(d.id),p=Math.max(s(f.start),t.axisStart),m=Math.min(s(f.end+1),t.axisEnd),h=m-p;if(h<=0)continue;let g=r[d.id].abbreviation??d.id,_=[r[d.id].name,g],v=c?_.find(t=>e.measureText(t).width+8<=h):h>=12?_.find(t=>e.measureText(t).width<=l):void 0;if(v===void 0)continue;e.fillStyle=u(i,f.start,f.end)||u(a,f.start,f.end)||u(o,f.start,f.end)?q:J;let y=(p+m)/2;c?e.fillText(v,y,t.baseline+11+12):e.fillText(v,t.baseline-11-5,y)}}function vt(e,{layout:t,versification:n,genreNames:r},i){e.font=ht,e.textAlign=`center`;let a=t.baseline+pt+Y+32;for(let o of d){let l=s(o.id),u=l[0],d=l.at(-1);if(!u||!d)continue;let f=Math.max(i(n.bookRange(u).start),t.axisStart),p=Math.min(i(n.bookRange(d).end+1),t.axisEnd),m=r[o.id].toUpperCase();if(p-f<e.measureText(m).width+16)continue;let h=(f+p)/2,g=e.measureText(m).width;e.fillStyle=c(w,o.ordinal),e.fillRect(h-g/2-12,a-1,8,2),e.fillStyle=J,e.fillText(m,h+2,a)}}function yt(e,{layout:t,view:n,versification:r}){let i=r.verseCount;if(n.end-n.start>=i-.5)return;let a=t.orientation===`horizontal`,o=a?t.width-64:t.height-64,l=e=>32+e/i*o;for(let n of d){let i=s(n.id),o=i[0],u=i.at(-1);if(!o||!u)continue;let d=l(r.bookRange(o).start),f=l(r.bookRange(u).end+1);e.fillStyle=c(w,n.ordinal),a?e.fillRect(d,6,f-d,3):e.fillRect(t.width-9,d,3,f-d)}e.strokeStyle=q,e.lineWidth=1;let u=l(n.start),f=l(n.end);a?e.strokeRect(u-.5,2.5,Math.max(f-u,3)+1,10):e.strokeRect(t.width-13.5,u-.5,10,Math.max(f-u,3)+1)}var bt=4,xt=.15,St=1.6;function Ct(e){return Math.max(e/250,20)}var wt=800,Tt=16,Et=44,Dt=900,Ot=class{#e;#t;#n;#r;#i;#a=ze(0,0);#o;#s;#c;#l=null;#u=null;#d=null;#f=null;#p=null;#m=null;#h=()=>null;#g=null;#_=`pending`;#v=null;#y=!0;#b=!1;constructor(e){this.#e=e,this.#t=new st(e.glCanvas);let t=e.overlayCanvas.getContext(`2d`);if(!t)throw Error(`Canvas 2D is not available.`);this.#n=t,this.#o=ct(e.versification.verseCount),this.#s=e.names,this.#c=e.genreNames,this.#r=new x(()=>{this.#S()}),this.#i=Fe(e.container,{onPan:(e,t)=>{this.#I(this.#a.orientation===`horizontal`?e:t)},onZoom:(e,t)=>{this.#L(e,t)},onHover:(e,t)=>{this.#T(e,t)},onLeave:()=>{this.#E()},previewsAt:e=>this.#k(e),onTap:t=>{let n=this.#w(t);n&&e.onSelect(n)},onDoubleTap:e=>{this.#R(3,e)}}),e.container.addEventListener(`keydown`,this.#B)}setSize(e,t){this.#a=ze(e,t),this.#t.setSize(e,t),this.#t.setLayout(this.#a);let n=Math.min(window.devicePixelRatio,2),r=this.#e.overlayCanvas;r.width=Math.round(e*n),r.height=Math.round(t*n),this.#n.setTransform(n,0,0,n,0,0),this.#r.request()}setLinks(e){this.#t.setLinks(e,Ct(e.count)),this.#b=e.count>0,this.#_===`pending`&&this.#b&&this.#y&&this.#x(),this.#r.request()}setLinkResolver(e){this.#h=e,this.#t.setFocus(this.#l&&e(this.#l)),this.#t.setHover(this.#u&&e(this.#u)),this.#r.request()}setFocus(e){let t=e?.start!==this.#l?.start||e?.end!==this.#l?.end;this.#l=e,this.#t.setFocus(e&&this.#h(e)),this.#t.setDimmed(e!==null),e&&t&&this.#z(ut(this.#o,e.start,e.end+1,this.#e.versification.verseCount)),this.#r.request()}setPreview(e){this.#d=e,this.#t.setPreview(e?.links??null),this.#r.request()}resetView(){this.#z(ct(this.#e.versification.verseCount))}dispose(){this.#g?.(),this.#v?.(),this.#N(),this.#r.dispose(),this.#i(),this.#e.container.removeEventListener(`keydown`,this.#B),this.#t.dispose()}#x(){if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){this.#_=`done`;return}this.#_=`running`,this.#t.setReveal(0),this.#v=v(wt,e=>{this.#t.setReveal(e),e>=1&&(this.#_=`done`,this.#v=null),this.#r.request()})}setNames(e,t){this.#s=e,this.#c=t,this.#S()}setActive(e){this.#y=e,e&&(this.#_===`pending`&&this.#b&&this.#x(),this.#r.request())}#S(){this.#y&&this.#a.width!==0&&this.#a.height!==0&&(this.#t.setView(this.#o),this.#t.render(),gt(this.#n,{layout:this.#a,view:this.#o,versification:this.#e.versification,names:this.#s,genreNames:this.#c,focus:this.#l,hover:this.#u,passage:this.#d?.passage??null}))}#C(e){let t=H(this.#a,e);if(t<this.#a.axisStart||t>this.#a.axisEnd)return null;let n=Math.floor(V(this.#a,this.#o,t));return Number.isFinite(n)?Math.min(Math.max(n,0),this.#e.versification.verseCount-1):null}#w(e){let t=this.#C(e);return t===null?null:B(this.#a,this.#o)<bt?ie(t,this.#e.versification):S(t)}#T(e,t){this.#D(e,t),t===`touch`&&(this.#f=e,this.#j())}#E(){this.#f=null,this.#N(),this.#P(null),this.#e.onHover(null)}#D(e,t){let n=this.#w(t===`touch`?this.#O(e):e);this.#P(n&&this.#F(n)),this.#e.onHover(n?{passage:n,x:e.x,y:e.y,input:t}:null)}#O(e){let{orientation:t,axisStart:n,axisEnd:r}=this.#a,i=e=>Math.min(Math.max(e,n),r-.5);return t===`horizontal`?{x:i(e.x),y:e.y}:{x:e.x,y:i(e.y)}}#k(e){let{orientation:t,baseline:n}=this.#a;return t===`horizontal`?e.y>=n-Tt:e.x<=n+Tt}#A(e){let{axisStart:t,axisEnd:n}=this.#a,r=H(this.#a,e),i=e=>Math.min(Math.max(1-e/Et,0),1)**2;return Dt*(i(n-r)-i(r-t))}#j(){let e=this.#f;e&&this.#p===null&&this.#A(e)!==0&&(this.#p=requestAnimationFrame(this.#M))}#M=e=>{this.#p=null;let t=this.#f,n=t?this.#A(t):0;if(!t||n===0){this.#m=null;return}let r=this.#m??e,i=this.#o;if(this.#I(-n*Math.min(e-r,50)/1e3),this.#D(t,`touch`),e!==r&&this.#o.start===i.start){this.#m=null;return}this.#m=e,this.#p=requestAnimationFrame(this.#M)};#N(){this.#p!==null&&cancelAnimationFrame(this.#p),this.#p=null,this.#m=null}#P(e){(e?.start!==this.#u?.start||e?.end!==this.#u?.end)&&(this.#u=e,this.#t.setHover(e&&this.#h(e)),this.#r.request())}#F(e){return e.kind===`verse`?{start:e.verse,end:e.verse}:this.#e.versification.chapterRange(e.book,e.chapter)??{start:0,end:0}}#I(e){this.#g?.();let t=-e/B(this.#a,this.#o);this.#o=K(this.#o,t,this.#e.versification.verseCount),this.#r.request()}#L(e,t){this.#g?.();let n=V(this.#a,this.#o,H(this.#a,t));this.#o=lt(this.#o,e,n,this.#e.versification.verseCount),this.#r.request()}#R(e,t){let n=V(this.#a,this.#o,H(this.#a,t));this.#z(lt(this.#o,e,n,this.#e.versification.verseCount))}#z(e){this.#g?.();let t=this.#o;this.#g=v(450,n=>{this.#o=dt(t,e,n),this.#r.request()})}#B=e=>{let t=this.#e.versification.verseCount,n=this.#o.end-this.#o.start,r={x:this.#a.width/2,y:this.#a.height/2};switch(e.key){case`ArrowLeft`:case`ArrowUp`:this.#z(K(this.#o,-n*xt,t));break;case`ArrowRight`:case`ArrowDown`:this.#z(K(this.#o,n*xt,t));break;case`+`:case`=`:this.#R(St,r);break;case`-`:case`_`:this.#R(1/St,r);break;case`0`:this.resetView();break;case`Escape`:this.#e.onClear();break;default:return}e.preventDefault()}},Z={stage:`_stage_gr8eg_1`,canvas:`_canvas_gr8eg_18`,tooltip:`_tooltip_gr8eg_25`,"tooltip-in":`_tooltip-in_gr8eg_1`,gestures:`_gestures_gr8eg_68`};function kt({data:e,active:t,linkIds:n,filter:r,focus:i,preview:a,onSelect:o}){let{t:s,books:c,locale:l}=m(),u=l.genres,d=(0,M.useRef)({books:c,genres:u}),f=(0,M.useRef)(null),p=(0,M.useRef)(null),h=(0,M.useRef)(null),g=(0,M.useRef)(null),_=ue(f),[v,y]=(0,M.useState)(null),b=(0,M.useEffectEvent)(e=>{o(e)});return(0,M.useEffect)(()=>{let t=f.current,n=p.current,r=h.current;if(!t||!n||!r)return;let i=new Ot({container:t,glCanvas:n,overlayCanvas:r,versification:e.versification,names:d.current.books,genreNames:d.current.genres,onHover:y,onSelect:e=>{b(e)},onClear:()=>{b(null)}});return g.current=i,()=>{i.dispose(),g.current=null}},[e.versification]),(0,M.useEffect)(()=>{d.current={books:c,genres:u},g.current?.setNames(c,u)},[c,u]),(0,M.useEffect)(()=>{g.current?.setActive(t)},[t]),(0,M.useEffect)(()=>{g.current?.setSize(_.width,_.height)},[_]),(0,M.useEffect)(()=>{g.current?.setLinks(I(e.crossReferences.index,n,e.verseGenres))},[e,n]),(0,M.useEffect)(()=>{let{index:t}=e.crossReferences;g.current?.setLinkResolver(n=>I(t,E(T(t,n,r,e.verseGenres)),e.verseGenres))},[e,r]),(0,M.useEffect)(()=>{g.current?.setFocus(i&&C(i,e.versification))},[i,e.versification]),(0,M.useEffect)(()=>{let t=a?.link;g.current?.setPreview(t?{links:I(e.crossReferences.index,Int32Array.of(t.id),e.verseGenres),passage:{start:t.targetStart,end:t.targetEnd}}:null)},[a,e]),(0,N.jsxs)(`div`,{ref:f,className:Z.stage,tabIndex:0,role:`application`,"aria-label":s(`arcs.stage`),children:[(0,N.jsx)(`canvas`,{ref:p,className:Z.canvas}),(0,N.jsx)(`canvas`,{ref:h,className:Z.canvas,"aria-hidden":`true`}),v&&(0,N.jsx)(Nt,{hover:v,data:e,filter:r,size:_})]})}var Q=14,At=56,$=8;function jt(e,t,n){return Math.max(t,Math.min(e,Math.max(t,n)))}function Mt(e,t,n){let{offsetWidth:r,offsetHeight:i}=e,a,o;t.input===`mouse`?(a=t.x+Q,a+r>n.width-$&&(a=t.x-Q-r),o=t.y+Q,o+i>n.height-$&&(o=t.y-Q-i)):(a=t.x-r/2,o=t.y-At-i,o<$&&(o=t.y+At)),e.style.left=`${String(jt(a,$,n.width-r-$))}px`,e.style.top=`${String(jt(o,$,n.height-i-$))}px`}function Nt({hover:e,data:t,filter:n,size:i}){let a=(0,M.useRef)(null),{versification:o,crossReferences:s,verseGenres:c}=t,{t:l,books:d,n:f}=m(),h=(0,M.useMemo)(()=>{let t=T(s.index,C(e.passage,o),n,c);return E(t).length},[s.index,e.passage,o,n,c]);return(0,M.useLayoutEffect)(()=>{a.current&&Mt(a.current,e,i)}),(0,N.jsxs)(`div`,{ref:a,className:Z.tooltip,"data-input":e.input,children:[(0,N.jsx)(`strong`,{children:b(e.passage,o,d)}),(0,N.jsx)(`span`,{children:l(`arcs.connections`)(f(h),h)}),(0,N.jsxs)(`span`,{className:Z.gestures,children:[e.input===`touch`?(0,N.jsx)(p,{}):(0,N.jsx)(r,{}),` `,l(`hint.focus`),` · `,(0,N.jsx)(u,{}),` `,l(`hint.zoom`)]})]})}var Pt={title:`Bible Cross-References`,author:`Chris Harrison and Christoph Römhild`,url:`https://www.chrisharrison.net/index.php/visualizations/BibleViz`};function Ft({data:e,active:t,passage:n,onNavigate:s,filter:c,onFilterChange:l,masthead:d,translationMenu:f,passageLinks:h,shareUrl:g}){let{t:_}=m(),{index:v}=e.crossReferences,y=(0,M.useMemo)(()=>te(v,e.verseGenres,c),[v,e.verseGenres,c]),b=(0,M.useMemo)(()=>ke(v,y,e.verseGenres),[v,y,e.verseGenres]),x=()=>{s(null)},[S,C]=(0,M.useState)(null),ie=S?.passage===n?S.connection:null;return(0,N.jsxs)(re,{masthead:d,credits:(0,N.jsx)(ne,{translation:e.translation.manifest,inspiration:Pt}),onPanelClose:x,controls:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(de,{versification:e.versification,onSelect:s}),f,(0,N.jsx)(se,{filter:c,defaults:ee,onChange:l,shownLinks:y.length,totalLinks:v.linkCount})]}),panel:n&&(0,N.jsx)(ce,{data:e,passage:n,filter:c,actions:h(n),onSelect:s,onClose:x,shareUrl:g,onPreview:e=>{C(e&&{passage:n,connection:e})}}),children:[(0,N.jsx)(kt,{data:e,active:t,linkIds:y,filter:c,focus:n,preview:ie,onSelect:s}),(0,N.jsx)(De,{summary:b,hint:{pointer:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(i,{}),` `,_(`hint.zoom`),` · `,(0,N.jsx)(a,{}),` `,_(`hint.pan`),` · `,(0,N.jsx)(r,{}),` `,_(`hint.focus`)]}),touch:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(o,{}),` `,_(`hint.hold`),` · `,(0,N.jsx)(p,{}),` `,_(`hint.focus`),` · `,(0,N.jsx)(u,{}),` `,_(`hint.zoom`)]})}}),(0,N.jsx)(Ee,{hiddenGenres:c.hiddenGenres,onToggle:e=>{l({...c,hiddenGenres:le(c.hiddenGenres,e)})}})]})}export{Ft as ArcsExplorer};