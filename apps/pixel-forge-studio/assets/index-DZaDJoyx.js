(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const _=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Xe=n=>Math.round(_(n,0,255));function V(n,e,t,r=255){return(Xe(n)<<24|Xe(e)<<16|Xe(t)<<8|Xe(r))>>>0}function Ne(n){return[n>>>24,n>>>16&255,n>>>8&255,n&255]}function $(n){if(!/^#?(?:[\da-f]{6}|[\da-f]{8})$/i.test(n))throw new Error("Expected a six- or eight-digit hex color.");const e=n.replace("#","");return Number.parseInt(e.length===6?e+"ff":e,16)}const ae=n=>"#"+(n>>>8).toString(16).padStart(6,"0");function ye(n,e){return V((n>>>24)+e,(n>>>16&255)+e,(n>>>8&255)+e,n&255)}function rr(n,e,t=1){const r=(e&255)/255*_(t);if(r===0)return n;if(r===1)return e;const i=(n&255)/255*(1-r),a=r+i,o=s=>((e>>>s&255)*r+(n>>>s&255)*i)/a;return V(o(24),o(16),o(8),a*255)}class L{constructor(e,t,r){if(this.width=e,this.height=t,!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||e<1||t<1||e*t>16777216)throw new RangeError("Invalid image dimensions.");if(r&&r.length!==e*t*4)throw new RangeError("Invalid RGBA length.");this.data=r?new Uint8ClampedArray(r):new Uint8ClampedArray(e*t*4)}width;height;data;clone(){return new L(this.width,this.height,this.data)}inside(e,t){return Number.isInteger(e)&&Number.isInteger(t)&&e>=0&&t>=0&&e<this.width&&t<this.height}get(e,t){if(!this.inside(e,t))return 0;const r=(t*this.width+e)*4;return(this.data[r]<<24|this.data[r+1]<<16|this.data[r+2]<<8|this.data[r+3])>>>0}set(e,t,r){if(!this.inside(e,t))return;const i=(t*this.width+e)*4;this.data[i]=r>>>24,this.data[i+1]=r>>>16&255,this.data[i+2]=r>>>8&255,this.data[i+3]=r&255}rect(e,t,r,i,a){for(let o=Math.max(0,t);o<Math.min(this.height,t+i);o++)for(let s=Math.max(0,e);s<Math.min(this.width,e+r);s++)this.set(s,o,a)}blit(e,t=0,r=0,i=1){for(let a=Math.max(0,-r);a<Math.min(e.height,this.height-r);a++)for(let o=Math.max(0,-t);o<Math.min(e.width,this.width-t);o++){const s=e.get(o,a);s&255&&this.set(t+o,r+a,rr(this.get(t+o,r+a),s,i))}return this}crop(e,t,r,i){return new L(r,i).blit(this,-e,-t)}}function U(n,e,t=0){let r=Math.imul(n+t,668265261)^Math.imul(e,374761393);return r=Math.imul(r^r>>>15,2246822507),((r^r>>>13)>>>0)/4294967296}function ne(n,e,t=0){if(!n.length||!Number.isInteger(e)||e<1)throw new Error("A sheet needs images and a positive column count.");const{width:r,height:i}=n[0],a=Math.ceil(n.length/e),o=new L(e*(r+t)-t,a*(i+t)-t);return n.forEach((s,d)=>{if(s.width!==r||s.height!==i)throw new Error("Mismatched sheet cells.");o.blit(s,d%e*(r+t),Math.floor(d/e)*(i+t))}),o}function vn(n,e,t){let r=Math.round(n.x),i=Math.round(n.y);const a=Math.round(e.x),o=Math.round(e.y),s=Math.abs(a-r),d=r<a?1:-1,f=-Math.abs(o-i),h=i<o?1:-1;let p=s+f;for(;;){if(t(r,i),r===a&&i===o)return;const u=p*2;u>=f&&(p+=f,r+=d),u<=s&&(p+=s,i+=h)}}function re(n,e,t,r){vn(e,t,(i,a)=>n.set(i,a,r))}function ie(n,e,t,r,i=!1){let a=Math.min(e.x,t.x),o=Math.max(e.x,t.x),s=Math.min(e.y,t.y),d=Math.max(e.y,t.y);if(a===o||s===d){re(n,e,t,r);return}let f=o-a,h=d-s;const p=h&1;let u=4*(1-f)*h*h,c=4*(p+1)*f*f,g=u+c+p*f*f;s+=Math.floor((h+1)/2),d=s-p,f=8*f*f,h=8*h*h;const m=(v,y,b)=>{i?n.rect(v,b,y-v+1,1,r):(n.set(v,b,r),n.set(y,b,r))};do{m(a,o,s),m(a,o,d);const v=2*g;v<=c&&(s++,d--,c+=f,g+=c),(v>=u||2*g>c)&&(a++,o--,u+=h,g+=u)}while(a<=o);for(;s-d<ir(e,t);)m(a-1,o+1,s++),m(a-1,o+1,d--)}const ir=(n,e)=>Math.abs(n.y-e.y);function ar(n,e,t){if(!n.inside(e.x,e.y))return 0;const r=n.get(e.x,e.y);if(t===r)return 0;const i=[e.y*n.width+e.x];n.set(e.x,e.y,t);const a=(o,s)=>{n.inside(o,s)&&n.get(o,s)===r&&(n.set(o,s,t),i.push(s*n.width+o))};for(let o=0;o<i.length;o++){const s=i[o],d=s%n.width,f=Math.floor(s/n.width);a(d-1,f),a(d+1,f),a(d,f-1),a(d,f+1)}return i.length}function or(n){const e=[];for(const t of n){const r=e.at(-1),i=e.at(-2);r&&r.x===t.x&&r.y===t.y||(i&&r&&Math.abs(i.x-t.x)===1&&Math.abs(i.y-t.y)===1&&Math.abs(i.x-r.x)+Math.abs(i.y-r.y)===1&&Math.abs(r.x-t.x)+Math.abs(r.y-t.y)===1&&e.pop(),e.push(t))}return e}function sr(n,e){const t=n.clone();for(let r=0;r<n.height;r++)for(let i=0;i<n.width;i++)!(n.get(i,r)&255)&&(n.get(i-1,r)|n.get(i+1,r)|n.get(i,r-1)|n.get(i,r+1))&255&&t.set(i,r,e);return t}function lr(n,e=26){const t=n.clone();for(let r=0;r<n.height;r++)for(let i=0;i<n.width;i++){const a=n.get(i,r);if(!(a&255))continue;const o=!(n.get(i-1,r)&255)||!(n.get(i,r-1)&255),s=!(n.get(i+1,r)&255)||!(n.get(i,r+1)&255);t.set(i,r,ye(a,(Number(o)-Number(s))*e))}return t}function yn(n,e=7,t=34){if(!Number.isInteger(e)||e<2||e>64)throw new RangeError("Ramp needs 2–64 colors.");const[r,i,a,o]=Ne(n),s=r/255,d=i/255,f=a/255,h=Math.max(s,d,f),p=Math.min(s,d,f),u=h-p,c=(h+p)/2,g=u?u/(1-Math.abs(2*c-1)):0,m=u?h===s?(d-f)/u:h===d?2+(f-s)/u:4+(s-d)/u:0;return Array.from({length:e},(v,y)=>{const b=y*2/(e-1)-1,k=b<0?c*(1+b*.72):c+(1-c)*b*.72,C=((m*60-b*t)%360+360)%360/360,x=g*Math.min(k,1-k),P=I=>{const j=(I+C*12)%12;return 255*(k-x*Math.max(-1,Math.min(j-3,9-j,1)))};return V(P(0),P(8),P(4),o)})}const cr=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function hr(n,e,t){if(!e.length)throw new Error("Select at least one palette color.");const r=e.map(Ne),i=Float32Array.from(n.data),a=n.clone();for(let o=0;o<n.height;o++)for(let s=0;s<n.width;s++){const d=4*(o*n.width+s),f=i[d+3];if(!f)continue;const h=t==="bayer"?(cr[o%4*4+s%4]-7.5)*4:0,p=[0,1,2].map(g=>_(i[d+g]+h,0,255));let u=r[0],c=1/0;for(const g of r){const m=(p[0]-g[0])**2+(p[1]-g[1])**2+(p[2]-g[2])**2;m<c&&(c=m,u=g)}if(a.set(s,o,V(u[0],u[1],u[2],f)),t==="floyd")for(const[g,m,v]of[[1,0,7],[-1,1,3],[0,1,5],[1,1,1]]){const y=s+g,b=o+m;if(!n.inside(y,b))continue;const k=(b*n.width+y)*4;if(i[k+3])for(let C=0;C<3;C++)i[k+C]=i[k+C]+(i[d+C]-u[C])*v/16}}return a}const bn=[4,8,16,32],Qe=[0,1,2];function ut(n){const e=[255,255,255],t=[0,0,0];let r=0;for(const i of n){r+=i.weight;for(const a of Qe)e[a]=Math.min(e[a],i.rgb[a]),t[a]=Math.max(t[a],i.rgb[a])}return{samples:n,weight:r,low:e,high:t}}function ft(n,e){return n.high[e]-n.low[e]}const gt=Array.from({length:256},(n,e)=>{const t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4});function dr(n){const[e,t,r]=Ne(n),i=.2126*gt[e]+.7152*gt[t]+.0722*gt[r],a=Math.max(e,t,r),o=a-Math.min(e,t,r),s=o?a===e?((t-r)/o+6)%6:a===t?2+(r-e)/o:4+(e-t)/o:-1;return{color:n,band:Math.floor(Math.cbrt(i)*64),L:i,hue:s}}function pr(n,e){if(!bn.includes(e))throw new RangeError("Choose 4, 8, 16 or 32 colors.");const{data:t}=n;if(t.length%4!==0)throw new Error("Palette extraction requires RGBA data.");const r=new Float64Array(32768*4),i=new Set;for(let o=0;o<t.length;o+=4){const s=t[o+3];if(!s)continue;const d=t[o],f=t[o+1],h=t[o+2];i.size<=e&&i.add(d<<16|f<<8|h);const p=(d>>3<<10|f>>3<<5|h>>3)*4;r[p]=r[p]+s,r[p+1]=r[p+1]+d*s,r[p+2]=r[p+2]+f*s,r[p+3]=r[p+3]+h*s}let a;if(i.size<=e)a=[...i].map(o=>(o<<8|255)>>>0);else{const o=[];for(let h=0;h<r.length;h+=4){const p=r[h];p&&o.push({rgb:[r[h+1]/p,r[h+2]/p,r[h+3]/p],weight:p})}if(o.length<e){const h=new Map;for(let p=0;p<t.length;p+=4){const u=t[p+3];if(!u)continue;const c=t[p]<<16|t[p+1]<<8|t[p+2];h.set(c,(h.get(c)??0)+u)}o.splice(0,o.length);for(const[p,u]of h)o.push({rgb:[p>>>16,p>>>8&255,p&255],weight:u});o.sort((p,u)=>p.rgb[0]-u.rgb[0]||p.rgb[1]-u.rgb[1]||p.rgb[2]-u.rgb[2])}const s=[ut(o)];for(;s.length<e;){let h=-1,p=0,u=0;for(const[v,y]of s.entries()){if(y.samples.length<2)continue;const b=Qe.reduce((C,x)=>ft(y,C)>=ft(y,x)?C:x),k=ft(y,b)*Math.sqrt(y.weight);k<=h||(h=k,p=v,u=b)}if(h<0)break;const c=s[p];c.samples.sort((v,y)=>v.rgb[u]-y.rgb[u]);let g=c.samples[0].weight,m=1;for(;m<c.samples.length-1&&g<c.weight/2;)g+=c.samples[m++].weight;s.splice(p,1,ut(c.samples.slice(0,m)),ut(c.samples.slice(m)))}const d=new Set,f=({rgb:h})=>V(...h);a=s.map(({samples:h,weight:p})=>{const u=[0,0,0];for(const m of h)for(const v of Qe)u[v]+=m.rgb[v]*m.weight;const c=[u[0]/p,u[1]/p,u[2]/p];let g=V(...c);if(d.has(g)){const m=y=>Qe.reduce((b,k)=>b+(y.rgb[k]-c[k])**2,0),v=h.reduce((y,b)=>d.has(f(b))?y:!y||m(b)<m(y)?b:y,void 0);g=f(v??o.find(y=>!d.has(f(y))))}return d.add(g),g})}return a.map(dr).sort((o,s)=>o.band-s.band||o.hue-s.hue||o.L-s.L||o.color-s.color).map(({color:o})=>o)}function xn(n,e=5,t=26){return n.map(r=>yn(r,e,t))}function ur(n){return n.map(e=>ae(e).slice(1)).join(`
`)+(n.length?`
`:"")}function fr(n,e){const t=e.replace(/[\x00-\x1f\x7f]/g," ").trim()||"Pixel Forge",r=n.map(i=>{const[a,o,s]=Ne(i);return`${a}	${o}	${s}	${ae(i)}`});return["GIMP Palette","Name: "+t,"Columns: 8","#",...r,""].join(`
`)}class Vt{constructor(e,t=60){if(this.capacity=t,t<2)throw new Error("History requires room for undo.");this.states=[e]}capacity;states;cursor=0;get current(){return this.states[this.cursor]}get canUndo(){return this.cursor>0}get canRedo(){return this.cursor+1<this.states.length}push(e){return Object.is(e,this.current)?!1:(this.states.splice(this.cursor+1,1/0,e),this.states.length>this.capacity&&this.states.shift(),this.cursor=this.states.length-1,!0)}undo(){return this.canUndo&&this.cursor--,this.current}redo(){return this.canRedo&&this.cursor++,this.current}}const kn=["idle","walk","bounce","slash","particles"];function gr(n,e,t){if(e<2)return 0;const r=t==="loop"?e:2*e-2,i=(Math.floor(n)%r+r)%r;return i<e?i:r-i}function mr(n){let e=n.width,t=n.height,r=-1,i=-1;for(let a=0;a<n.height;a++)for(let o=0;o<n.width;o++)n.get(o,a)&255&&(e=Math.min(e,o),r=Math.max(r,o),t=Math.min(t,a),i=Math.max(i,a));return{left:e,right:r,top:t,bottom:i}}function rt(n,e,t=47){const r=e==="walk"?4:e==="particles"?12:8,{left:i,right:a,top:o,bottom:s}=mr(n),d=a-i+1,f=s-o+1,h=(i+a)/2;return Array.from({length:r},(p,u)=>{const c=new L(n.width,n.height);if(a<i)return c;const g=u*2*Math.PI/r,m=Math.sin(g);let v=1,y=1,b=0,k=0;if(e==="idle"&&(y=1-(1-Math.cos(g))*.045,v=1+(1-Math.cos(g))*.018),e==="walk"&&(b=u%2,k=Math.round(m*d*.045)),e==="bounce"){const x=(1-Math.cos(g))/2;b=Math.round(x*Math.max(2,f*.24)),v=1.14-x*.22,y=.82+x*.24}e==="slash"&&(k=Math.round(m*d*.18),y=1-Math.max(0,m)*.12),e==="particles"&&(b=Math.round(m*Math.max(1,f*.045))),v=Math.min(v,n.width/d),y=Math.min(y,n.height/f);const C=_(s-b,Math.ceil(f*y)-1,n.height-1);for(let x=0;x<c.height;x++){const P=Math.round(s+(x-C)/y);if(P<o||P>s)continue;const I=(s-P)/Math.max(1,f-1),j=Math.round(k*I);for(let S=0;S<c.width;S++){let A=Math.round(h+(S-h-j)/v),T=P;if(e==="walk"&&I<.34){const E=A<h?-1:1;A-=Math.round(E*m*(.34-I)*d*.42),T+=Math.round(Math.max(0,E*m)*(.34-I)*f*.36)}c.set(S,x,n.get(A,T))}}if(e==="slash"&&u>0&&u<6){const x=-2.6+u*.69,P=Math.min(c.width,c.height)*.44,I=(s+o)/2;for(let j=0;j<22;j++){const S=j/21,A=x-.95+S*.95,T=Math.sin(S*Math.PI)*P*.2;re(c,{x:h+Math.cos(A)*P,y:I+Math.sin(A)*P},{x:h+Math.cos(A)*(P-T),y:I+Math.sin(A)*(P-T)},S>.7?V(255,242,184):V(108,226,212,185+S*50))}}if(e==="particles")for(let x=0;x<10;x++){const P=(u/r+U(x,2,t))%1,I=Math.round(h+(U(x,1,t)-.5)*c.width*.8+Math.sin(P*6+x)*2),j=Math.round(s-P*(c.height-2)),S=Math.sin(P*Math.PI),A=V(255,145+S*75,66+S*45,S*255);c.set(I,j,A),S>.88&&c.set(I+1,j,V(248,193,95,140))}return c})}function wr(n,e){const t=n[e],r=new L(t.width,t.height);if(n.length>1){const i=n[(e-1+n.length)%n.length];for(let a=0;a<r.height;a++)for(let o=0;o<r.width;o++){const s=i.get(o,a)&255;s&&r.set(o,a,V(104,201,226,s*.4))}}return r.blit(t)}const vr=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];function Pt(n){let e=n&255;for(const t of[1,3,5,7]){const r=1<<t-1|1<<(t+1)%8;(e&r)!==r&&(e&=~(1<<t))}return e}const de=Object.freeze([...new Set(Array.from({length:256},(n,e)=>Pt(e)))].sort((n,e)=>n-e)),yr=new Map(de.map((n,e)=>[n,e])),jt=["center","edge","corner","inner"],br={bevel:2,outline:!0,overhang:2,noise:12,rounding:6};function xr(n,e,t){const r=Pt(e),i=n.center.width,a=new L(i,i),o=Math.min(i/2-1,Math.max(1,t.rounding)),s=Math.max(1,Math.floor(o*.45)),d=s+Math.floor(t.overhang*U(0,5,13));for(let f=0;f<i;f++)for(let h=0;h<i;h++){const p=h*2>=i,u=f*2>=i,c=p?i-h-1:h,g=u?i-f-1:f,m=p?4:64,v=u?16:1,y=u?p?8:32:p?2:128,b=!(r&m),k=!(r&v);let C=1/0,x="center",P=h,I=f,j=k&&u&&g<=c||b&&p&&c<g;if(b||k){const q=k&&(!b||g<=c),B=q?g:c,R=q?h:f,F=q?c:g,D=t.overhang*U(Math.floor(F/3),5,13);if(C=B-s-Math.floor(D),x="edge",P=R,I=B,b&&k&&c<o&&g<o){const G=o-s-Math.hypot(o-c-.5,o-g-.5);C=Math.min(C,G),x="corner",P=c,I=g}}else r&y||(C=Math.hypot(c,g)-d,x="inner",P=c,I=g);if(c===0&&!b&&(k||!(r&y))?(C=g-d,x="edge",P=0,I=g,j=u):g===0&&!k&&(b||!(r&y))&&(C=c-d,x="edge",P=0,I=c,j=p),C<0)continue;const S=Math.max(3,t.bevel+t.overhang+2),A=p&&!b&&c===0?0:h,T=u&&!k&&g===0?0:f;let E=C<S?n[x].get(P,I):n.center.get(A,T);E&255&&(C<1&&t.outline?E=V((E>>>24)*.42,(E>>>16&255)*.48,(E>>>8&255)*.52,E&255):C<t.bevel+1&&(E=ye(E,(j?-10:12)*(1-C/(t.bevel+1)))),t.noise&&(E=ye(E,(U(c,g,31)-.5)*t.noise*.5)),a.set(h,f,E))}return a}function Mn(n,e){const t=n.center.width;if(t<4||jt.some(r=>n[r].width!==t||n[r].height!==t))throw new Error("Masters must be equal square images.");return de.map(r=>xr(n,r,e))}function kr(n){if(!n.length||!n[0]?.length||n.some(e=>e.length!==n[0].length))throw new Error("Map rows must have equal widths.");return{width:n[0].length,height:n.length,cells:Uint8Array.from(n.join(""),e=>+(e==="#"))}}function te(n,e,t){return e>=0&&t>=0&&e<n.width&&t<n.height&&n.cells[t*n.width+e]===1}function It(n,e,t){if(!te(n,e,t))return-1;let r=0;return vr.forEach(([i,a],o)=>{te(n,e+i,t+a)&&(r|=1<<o)}),yr.get(Pt(r))}function Mr(n,e){const t=e[0].width,r=new L(n.width*t,n.height*t);for(let i=0;i<n.height;i++)for(let a=0;a<n.width;a++){const o=It(n,a,i);o>=0&&r.blit(e[o],a*t,i*t)}return r}const lt=["forest","dungeon","cyber","knight"],ct={forest:{name:"Lush Forest Grass",short:"Forest grass",kind:"Terrain",palette:["203c35","36523b","527143","69964e","92b65f","bfd579","7d6350","feae74"]},dungeon:{name:"Dungeon Stone Bricks",short:"Dungeon stone",kind:"Terrain",palette:["242239","383447","50485a","706879","968795","c4abb2","769685","e8b975"]},cyber:{name:"Cyberpunk Neon Metal",short:"Neon metal",kind:"Terrain",palette:["171b30","242642","373754","57516f","429caa","8bebe0","cf629d","ffb273"]},knight:{name:"Hero Knight Sprite",short:"Hero knight",kind:"Sprite",palette:["25283d","3a405b","586b85","91a6b9","dce3d4","40918e","e6845c","ffcd89"]}},Et=n=>ct[n].palette.map($),Ee=(n,e,t,r)=>n.set((e+n.width)%n.width,(t+n.height)%n.height,r);function Sr(n){const e=new L(32,32),t=[$("6f994f"),$("759e51"),$("7fa453"),$("85a956")];for(let r=0;r<32;r++)for(let i=0;i<32;i++){const a=Math.sin((i+.55*Math.sin(r*Math.PI/8))*Math.PI/8)+Math.cos((r+i)*Math.PI/16);e.set(i,r,t[a<-.7?0:a<0?1:a<.9?2:3])}for(let r=0;r<52;r++){const i=Math.floor(U(r,1,4)*32),a=Math.floor(U(r,2,4)*32),o=r%4?$("97b55c"):n[2];Ee(e,i,a,o),Ee(e,i+1,a,o),r%3===0&&(Ee(e,i-1,a+1,$("6b9149")),Ee(e,i+2,a-1,n[4])),r%19===0&&(Ee(e,i,a-1,$("bcc374")),Ee(e,i+1,a-2,$("d3cf83")))}return e}function $r(){const n=new L(32,32),e=["58546a","69647b","756d7c","615b73","696072","807484"].map($);for(let t=0;t<32;t++)for(let r=0;r<32;r++){const i=Math.floor(t/8),a=i%2*8,o=Math.floor((r+a)/16)%2,s=(r+a)%16,d=t%8;let f=e[(i*3+o*5)%e.length];d===7||s===15?f=$("302e40"):d===0&&s>0&&s<14?f=ye(f,24):d===6||s===14?f=ye(f,-17):s===0?f=ye(f,-8):d===2&&(s+i*5)%13<4&&(f=ye(f,9)),U(r,t,12)>.93&&(f=ye(f,5)),n.set(r,t,f)}return re(n,{x:4,y:8},{x:7,y:11},$("484555")),n.rect(7,11,3,1,$("484555")),n.rect(18,23,4,1,$("667362")),n}function Cr(){const n=new L(32,32),e=Et("cyber");n.rect(0,0,32,32,e[0]),n.rect(1,1,30,30,e[3]),n.rect(2,2,28,28,e[2]),n.rect(4,4,14,10,$("47465e")),n.rect(5,5,12,1,e[3]);for(let t=5;t<17;t+=3)re(n,{x:t,y:11},{x:t+2,y:8},e[0]);n.rect(22,4,5,18,e[1]),n.rect(23,6,2,7,e[4]),n.rect(23,6,1,4,e[5]),re(n,{x:3,y:22},{x:10,y:22},e[4]),re(n,{x:10,y:22},{x:15,y:17},e[4]),n.rect(15,17,5,1,e[4]),n.rect(4,26,8,1,e[6]),n.rect(16,25,4,2,e[7]);for(const t of[2,28])for(const r of[2,28])n.set(t,r,$("9593a0")),n.set(t+1,r+1,e[0]);return n}function Pr(){const n=new L(32,32),e=$("242638"),t=$("839aad"),r=$("d2ded9"),i=$("566780"),a=$("3c455d"),o=$("d67050"),s=$("f4bc7b"),d=$("63c6bc"),f=["           aa      ","          abba     ","       aabbcca     ","      adbbba       ","     adddddda      ","    adeeeeeeeda    ","    aeffeeeeeda    ","   aefffeeegddea   ","   affgghhhghhha   ","   aeghhiiiihhha   ","   aeggghhhgggda   ","    aeegggggdda    ","     aeeegggda     ","    aabbbbcbaa     ","  aabbccbbbddeea   "," abbbabbbdeeffeda  ","abba adbdeeeedgdeda"," aa adeedgddddgddda","    aefegggddgdddda","   adeeggggggaaddda","   aegaaaacaadaada ","    aacccccca aaaa ","     adggggdda     ","     adggaggda     ","    adgga aggda    ","   adeeda addeea   ","   aeffea aeefea   ","   aaaaaa aaaaaa   "],h={a:e,b:o,c:s,d:a,e:t,f:r,g:i,h:$("29394b"),i:d};return f.forEach((p,u)=>[...p].forEach((c,g)=>{h[c]&&n.set(5+g,2+u,h[c])})),re(n,{x:3,y:6},{x:7,y:20},e),re(n,{x:2,y:5},{x:6,y:18},r),re(n,{x:3,y:6},{x:7,y:18},t),re(n,{x:3,y:20},{x:9,y:18},s),n.rect(6,20,2,3,a),n.set(7,23,s),ie(n,{x:20,y:17},{x:29,y:27},e,!0),ie(n,{x:21,y:18},{x:28,y:26},t,!0),ie(n,{x:22,y:19},{x:27,y:25},$("39706e"),!0),n.rect(24,20,2,5,s),n.rect(23,21,4,1,s),n}function Sn(n){const e=Et(n),t=n==="forest"?Sr(e):n==="dungeon"?$r():n==="cyber"?Cr():Pr(),r=t.clone(),i=t.clone(),a=t.clone();for(let o=0;o<32;o++)for(let s=0;s<32;s++){const d=Math.floor(U(Math.floor(Math.min(s,31-s)/2),2,7)*3);o<2+d?r.set(s,o,e[n==="forest"?2:1]):o===2+d&&r.set(s,o,e[n==="forest"?5:4]),s+o<12&&(s+o+d)%4<2&&i.set(s,o,e[n==="forest"?4:3]);const f=Math.hypot(s,o);f<8?a.set(s,o,e[1]):f<9.5&&a.set(s,o,e[4])}return{center:t,edge:r,corner:i,inner:a}}const jr=["............","....###.....","..######..#.",".##########.",".###..####..","..#######...","...###...##.","............"],Ir=["............","..###..###..","..########..","..##..####..","...#####....",".#########..",".###...###..","............"],Er=["............","..###...##..","..########..",".####..###..",".####.####..","...######...","...##..###..","............"],Ar=n=>kr(n==="dungeon"?Ir:n==="cyber"?Er:jr),Oe=["243c35","33503d","3b6143","4d7948","66954c","8db45c","b3cb70"].map($),Lr=["363b43","454646","58504a","705f50","88765c","a59169"].map($),ue=["302e40","423c50","534a60","695d73","837386","a18e9c"].map($),Ae=["1d2033","29283d","373249","51435f","665775","a4809d"].map($);function $n(n,e,t,r){const i=$("506e42");ie(n,{x:e-Math.round(r/2),y:t-2},{x:e+Math.round(r/2),y:t+2},i,!0)}function Cn(n,e,t,r,i){const a=Math.round(r),o=Math.round(r*.34),s=t-a;$n(n,e+2,t,o*2),n.rect(e-2,t-12,5,13,$("463f36")),n.rect(e-1,t-9,2,10,$("916d48"));for(let d=0;d<4;d++){const f=s+Math.round(a*(3-d)*.145),h=Math.round(a*(.4-d*.045)),p=Math.round(o*(1-d*.185));for(let u=0;u<=h;u++){const c=Math.round((u/h)**.78*p);for(let g=-c;g<=c;g++){const m=Math.abs(Math.floor((g+p+d)/3)%3-1),v=Math.floor(Math.abs(g)/Math.max(1,p)*3),y=f+u-v+m,b=Math.floor((g+u*.55+i%7)/4)%3;let k=g<-c*.23?4:g<c*.3?3:2;b===0&&u>h*.3&&k++,u>h-3&&(k-=2),g<=-c+2&&u%7<5&&k++,(u===h||g===c)&&(k=1),n.set(e+g,y,Oe[Math.max(0,Math.min(6,k))])}}}n.rect(e-1,s,2,5,Oe[5]),n.set(e-2,s+5,Oe[6])}function et(n,e,t,r,i){const a=i?ue:["414d43","59614f","747a64","979a79","b7b791","cdd0a0"].map($),o=r,s=Math.max(4,Math.round(r*.64));for(let d=0;d<s;d++){const f=d/s,h=Math.round((f<.4?.42-f:(f-.65)*.6)*o*.55);for(let p=Math.max(0,h);p<o-Math.max(0,h);p++){const u=d>=s-1?0:p>o*.72-d*.12?1:d<s*.3&&p<o*.7?4:p+d*.8<o*.75?3:2;n.set(e-Math.floor(o/2)+p,t-s+d,a[u])}}}function Pn(n,e,t,r){for(let i=0;i<6;i++){const a=e+Math.floor(U(i,4,r)*10)-5,o=t+Math.floor(U(i,3,r)*7)-3;n.rect(a,o,1,3,Oe[2]);const s=i%3?$("e6dfa5"):$("eb976d");n.rect(a-1,o-1,3,1,s),n.set(a,o-2,s),n.set(a,o-1,$("f8cd72"))}}function Tr(n,e,t,r){const i=$("453e36");$n(n,e+3,t,25),n.rect(e-2,t-19,5,20,i),n.rect(e-1,t-10,2,10,$("8c6e4e"));const a=["2e473a","415d3e","5a7b46","789849","98ae53","b1bf66"].map($);for(const[o,s,d]of[[-8,-22,9],[7,-22,10],[-1,-30,12],[4,-27,9]])for(let f=-d;f<=d;f++)for(let h=-d;h<=d;h++){const p=U(Math.floor((h+20)/3),Math.floor((f+20)/3),r),u=Math.hypot(h/d,f/d);if(u>.88+.16*p)continue;const c=2.7-(.65*h+f)/d*2+(p-.5)*1.8;n.set(e+o+h,t+s+f,a[u>.94&&f>-1?0:Math.max(0,Math.min(5,Math.floor(c)))])}}function Dr(n,e,t){for(const[r,i,a]of[[0,0,6],[5,3,4],[-5,4,3]])n.rect(e+r,t+i-2,2,3,$("e2cca1")),n.rect(e+r-2,t+i-4,a,2,$("b95d48")),n.rect(e+r-1,t+i-5,a-2,2,$("e5875d")),n.set(e+r,t+i-5,$("f8d8a0"))}function Fr(n,e,t,r){const i=["285957","317371","428f87","62afa0","89cbb3","c3e5cb"].map($);ie(n,{x:e-11,y:t-22},{x:e+8,y:t-13},$("426a52"),!0),ie(n,{x:e-9,y:t-21},{x:e+7,y:t-15},i[2],!0);const a=24+r%5;ie(n,{x:e-11,y:t+a-3},{x:e+13,y:t+a+2},i[0],!0),ie(n,{x:e-8,y:t+a-3},{x:e+10,y:t+a+1},i[3],!0);for(let o=-17;o<=a;o++){const s=o<0?Math.round(Math.sin((o+17)/17*Math.PI)*2):0,d=o<0?3+Math.floor((o+17)/5):Math.max(3,6-Math.floor(o/10));for(let f=-d;f<=d;f++){const h=(f+d+r)%5;let p=o<0?f===-d?1:2+ +((f-o)%6===0):h<2?4:h===2?2:3;(o===0||o===1||o===a-1)&&h!==2&&(p=5),n.set(e+s+f,t+o,i[p])}}n.rect(e-7,t+a,5,1,i[5]),n.rect(e+2,t+a+1,4,1,i[4])}function zr(n,e,t,r){const i=["473e36","68513d","8b6848","ae875b","c7a16e"].map($);n.rect(e-6,t,13,r-t+1,i[0]);for(let a=t+1;a<r;a++){const o=(a-t)%4;n.rect(e-5,a,11,1,i[o===0?1:o===1?4:3]),o===2&&n.rect(e-4+a%3,a,3,1,i[2])}for(const a of[-7,6]){n.rect(e+a,t-2,2,r-t+3,i[1]);for(const o of[t,t+Math.floor((r-t)/2),r])n.rect(e+a-1,o-4,4,5,i[1]),n.rect(e+a-1,o-5,4,2,i[4])}}function jn(n,e,t,r){const i=14+r%9;n.rect(e-7,t-3,15,4,ue[0]),n.rect(e-5,t-i,11,i-2,ue[2]),n.rect(e-4,t-i,3,i-2,ue[4]),n.rect(e-7,t-i-4,15,5,ue[3]),n.rect(e-6,t-i-4,13,1,ue[5]),n.rect(e-3,t-2,10,1,ue[4]),n.rect(e+1,t-i+3,2,4,ue[1]),r%2&&(n.rect(e-2,t-i-8,5,4,$("654844")),ie(n,{x:e-2,y:t-i-15},{x:e+3,y:t-i-8},$("ec8c53"),!0),n.rect(e,t-i-12,2,4,$("ffe196")))}function In(n,e,t,r){const i=r%3?$("71d5cd"):$("ed7fb1");n.rect(e-7,t-4,14,5,Ae[0]),n.rect(e-5,t-14,10,12,Ae[3]),n.rect(e-5,t-15,10,2,Ae[5]),n.rect(e-3,t-12,6,5,Ae[0]),n.rect(e-2,t-11,4,2,i),n.rect(e+1,t-22,1,7,Ae[4]),n.set(e+1,t-22,i)}function En(n,e,t,r=!0){const i=Mr(n,e);if(!r)return i;const a=new L(i.width,i.height),o=e[0].width,s=t==="forest"?Lr:t==="dungeon"?ue:Ae;for(let h=0;h<i.height;h++)for(let p=0;p<i.width;p++){if(!(i.get(p,h)&255)||i.get(p,h+1)&255)continue;const c=10+Math.floor(U(Math.floor(p/8),Math.floor(h/o),21)*5)+Math.floor(U(Math.floor(p/3),21)*3);for(let g=1;g<=c;g++){const m=Math.floor((p+Math.floor(g/5))/6);let v=1+Math.floor(U(m,Math.floor(h/o),11)*4);g<3||g>=c-1?v=0:((p+Math.floor(g/4))%9<2||g>c*.78)&&v--,a.set(p,h+g,s[Math.max(0,v)])}if(t==="forest"&&p%19<4){const g=3+Math.round(U(Math.floor(p/4),h,19)*6);for(let m=0;m<g;m++)a.set(p,h+m+1,Oe[(p+m)%4===0?4:2])}}a.blit(i);let d=!1,f=!1;for(let h=0;h<n.height;h++)for(let p=0;p<n.width;p++){if(t==="forest"&&!f&&!te(n,p,h)&&!te(n,p-1,h)&&te(n,p+1,h)&&te(n,p,h-1)&&te(n,p,h+1)&&(zr(a,p*o+Math.floor(o/2),h*o-4,(h+1)*o+4),f=!0),!te(n,p,h))continue;const u=53*h+p*7,c=U(p,h,19),g=p*o+Math.round(o*(.28+.42*U(p,h,7))),m=h*o+Math.round(o*(.53+.23*U(p,h,8)));if(t==="forest")if(!d&&p%6===4&&!te(n,p,h+1)&&te(n,p-1,h)&&te(n,p,h-1)){let v=h*o+o-1;for(;v>m&&!(i.get(g,v)&255);)v--;Fr(a,g,v,u),d=!0}else c>.86?Tr(a,g,m,u):c>.65||p===4&&h===1?Cn(a,g,m,Math.round(o*(1.02+U(p,h,3)*.63)),u):c>.47?(et(a,g,m,12+u%9,!1),et(a,g+9,m+2,7,!1)):c<.14?Dr(a,g,m):c<.38&&Pn(a,g,m,u);else t==="dungeon"?c>.69?jn(a,g,m,u):c<.25&&et(a,g,m,9,!0):c>.66&&In(a,g,m,u)}return a}function Nr(n,e){const t=new L(176,63);if(n==="knight"){const r=[$("343747"),$("414452")];for(let a=0;a<t.height;a++)for(let o=0;o<t.width;o++)t.set(o,a,r[(Math.floor(o/8)+Math.floor(a/8))%2]);const i=[e,rt(e,"walk")[1],rt(e,"slash")[3]];for(const[a,o]of[21,72,122].entries())ie(t,{x:o+4,y:46},{x:o+30,y:50},$("252738"),!0),t.blit(i[a],o,16);return t}for(let r=0;r<t.height;r+=32)for(let i=0;i<t.width;i+=32)t.blit(e,i,r);for(let r=0;r<11;r++){const i=Math.round(U(r,1,20)*t.width),a=8+r*6;n==="forest"?r%3===0?Cn(t,i,a,28+r*2,r):r%3===1?et(t,i,a,13,!1):Pn(t,i,a,r):n==="dungeon"&&r%3===0?jn(t,i,a,r):n==="cyber"&&r%4===0&&In(t,i,a,r)}return t}const Ce=n=>n?"directx":"opengl",it=n=>n==="directx"?-1:1,An=(n,e,t,r)=>V((n+1)*127.5,(e+1)*127.5,(t+1)*127.5,r),Ur={source:"luminance",kernel:"sobel",strength:4,bevel:5,invertY:!1};function Yt(n,e,t,r,i){let a=0;r[0]=0,i[0]=-1/0,i[1]=1/0;for(let o=1;o<e;o++){let s;do{const d=r[a];if(s=(n[o]+o*o-(n[d]+d*d))/(2*(o-d)),s>i[a])break;a--}while(a>=0);r[++a]=o,i[a]=s,i[a+1]=1/0}a=0;for(let o=0;o<e;o++){for(;i[a+1]<o;)a++;const s=r[a];t[o]=(o-s)**2+n[s]}}function At(n,e,t=5,r){const i=n.width,a=n.height,o=new Float32Array(i*a);if(e!=="distance"){if(e==="paint"&&(!r||r.width!==i||r.height!==a))throw new Error("Depth paint must match the color image.");const m=(e==="paint"?r:n).data;for(let v=0;v<o.length;v++){const y=v*4;o[v]=(.2126*m[y]+.7152*m[y+1]+.0722*m[y+2])/255*(n.data[y+3]/255)}return o}const s=i+2,d=a+2,f=Math.max(s,d),h=new Float64Array(s*d),p=new Float64Array(f),u=new Float64Array(f),c=new Int32Array(f),g=new Float64Array(f+1);for(let m=0;m<d;m++){for(let v=0;v<s;v++)p[v]=n.get(v-1,m-1)&255?1e12:0;Yt(p,s,u,c,g),h.set(u.subarray(0,s),m*s)}for(let m=1;m<=i;m++){for(let v=0;v<d;v++)p[v]=h[v*s+m];Yt(p,d,u,c,g);for(let v=1;v<=a;v++)o[(v-1)*i+m-1]=_(Math.sqrt(u[v])/Math.max(.1,t))}return o}function Lt(n,e){if(n.length!==e.width*e.height)throw new Error("Height field has the wrong dimensions.");const t=new L(e.width,e.height);return n.forEach((r,i)=>t.set(i%e.width,Math.floor(i/e.width),V(r*255,r*255,r*255,e.data[i*4+3]))),t}function Ln(n,e,t){const{width:r,height:i}=n;if(e.length!==r*i)throw new Error("Height field has the wrong dimensions.");const a=new L(r,i),o=new Float32Array(r*i*3),s=(u,c)=>e[_(c,0,i-1)*r+_(u,0,r-1)],d=t.kernel==="sobel"?1:3,f=t.kernel==="sobel"?2:10,h=t.strength/(2*(2*d+f)),p="convention"in t?it(t.convention):it(Ce(t.invertY));for(let u=0;u<i;u++)for(let c=0;c<r;c++){const g=d*(s(c+1,u-1)-s(c-1,u-1)+s(c+1,u+1)-s(c-1,u+1))+f*(s(c+1,u)-s(c-1,u)),m=d*(s(c-1,u+1)-s(c-1,u-1)+s(c+1,u+1)-s(c+1,u-1))+f*(s(c,u+1)-s(c,u-1)),v=-g*h,y=m*h*p,b=Math.hypot(v,y,1),k=u*r+c;o[k*3]=v/b,o[k*3+1]=y/b,o[k*3+2]=1/b,a.set(c,u,An(v/b,y/b,1/b,n.data[k*4+3]))}return{width:r,height:i,vectors:o,image:a}}function Tn(){return{x:.32,y:.25,z:.34,color:$("ffe3b9"),intensity:.76,falloff:.85,ambient:.34,specular:.4,moon:{x:.73,y:.29,z:.48,color:$("86b8ff"),intensity:.54,falloff:.7},rim:{angle:145,intensity:.3}}}function $e(n){return[n,n.moon]}function Br(n,e,t,r){const{width:i,height:a}=n;if(e.width!==i||e.height!==a||e.vectors.length!==i*a*3)throw new Error("Normals must match the color image.");const o=new L(i,a),s=Math.max(i,a),d=$e(t).filter(c=>c.intensity>0).map(c=>({x:c.x*(i-1),y:c.y*(a-1),z:c.z*s,intensity:c.intensity,reach:c.falloff*s,tint:Ne(c.color).map(g=>g/255)})),f=t.rim.angle*Math.PI/180,h=Math.cos(f),p=Math.sin(f),u=it(r);for(let c=0;c<i*a;c++){const g=c*4,m=n.data[g+3];if(!m)continue;const v=e.vectors[c*3],y=e.vectors[c*3+1]*u,b=e.vectors[c*3+2],k=Math.max(0,v*h+y*p)*t.rim.intensity,C=n.data[g],x=n.data[g+1],P=n.data[g+2],I=t.ambient+k;let j=C*I,S=x*I,A=P*I;for(const T of d){const E=T.x-c%i,q=Math.floor(c/i)-T.y,B=Math.hypot(E,q,T.z),R=Math.max(0,(v*E+y*q+b*T.z)/B);if(!R)continue;const F=T.z+B,D=Math.hypot(E,q,F),G=255*t.specular*Math.max(0,(v*E+y*q+b*F)/D)**24,Y=T.intensity/(1+(B/T.reach)**2);j+=Y*T.tint[0]*(C*R+G),S+=Y*T.tint[1]*(x*R+G),A+=Y*T.tint[2]*(P*R+G)}o.data[g]=j,o.data[g+1]=S,o.data[g+2]=A,o.data[g+3]=m}return o}const Ye=n=>({center:n("center"),edge:n("edge"),corner:n("corner"),inner:n("inner")});function qe(){if(typeof crypto.randomUUID=="function")return crypto.randomUUID();const n=crypto.getRandomValues(new Uint8Array(16));n[6]=n[6]&15|64,n[8]=n[8]&63|128;const e=Array.from(n,t=>t.toString(16).padStart(2,"0")).join("");return[e.slice(0,8),e.slice(8,12),e.slice(12,16),e.slice(16,20),e.slice(20)].join("-")}function Me(n,e="starter-"+n,t=ct[n].name){const r=Sn(n);return{id:e,name:t,pack:n,base:r,ink:Ye(()=>new L(32,32)),layers:{base:{visible:!0,opacity:1},ink:{visible:!0,opacity:1}},scenery:!0,palette:Et(n),map:Ar(n),material:{...br,overhang:n==="forest"?2:0},normal:{...Ur},depth:Lt(At(r.center,"luminance"),r.center),frames:rt(r.center,"idle"),fps:8,motion:"idle",playback:"loop",light:Tn(),cliffHeight:16}}function Tt(n){return Ye(e=>{const t=n.base[e].width,r=new L(t,t);return n.layers.base.visible&&r.blit(n.base[e],0,0,n.layers.base.opacity),n.layers.ink.visible&&r.blit(n.ink[e],0,0,n.layers.ink.opacity),r})}function tt(n){let e="";for(let t=0;t<n.length;t+=8192)e+=String.fromCharCode(...Array.from({length:Math.min(8192,n.length-t)},(r,i)=>n[t+i]));return btoa(e)}function Zt(n){return Object.fromEntries(jt.map(e=>[e,tt(n[e].data)]))}function Se(n){return JSON.stringify({version:1,...n,size:n.base.center.width,base:Zt(n.base),ink:Zt(n.ink),depth:tt(n.depth.data),frames:n.frames.map(e=>tt(e.data)),map:{...n.map,cells:tt(n.map.cells)}},(e,t)=>t&&typeof t=="object"&&!Array.isArray(t)?Object.fromEntries(Object.entries(t).sort(([r],[i])=>r<i?-1:r>i?1:0)):t)}function K(n){if(!n||typeof n!="object"||Array.isArray(n))throw new Error("Invalid project field.");return n}function N(n,e,t,r=!1){if(typeof n!="number"||!Number.isFinite(n)||n<e||n>t||r&&!Number.isInteger(n))throw new Error("Project number is outside its allowed range.");return n}function We(n){if(typeof n!="boolean")throw new Error("Invalid project switch.");return n}function Le(n,e){if(!e.includes(n))throw new Error("Unrecognized project setting.");return n}function Fe(n,e){if(typeof n!="string"||!n.trim()||n.length>e)throw new Error("Invalid project name or identifier.");return n}function Kt(n,e){if(typeof n!="string"||n.length!==Math.ceil(e/3)*4)throw new Error("Damaged project pixel data.");const t=atob(n);if(t.length!==e)throw new Error("Truncated project pixel data.");return Uint8Array.from(t,r=>r.charCodeAt(0))}function nt(n){if(n.length>5e6)throw new Error("Project exceeds the 5 MB import limit.");const e=K(JSON.parse(n));if(e.version!==1)throw new Error("Unsupported project version.");const t=N(e.size,8,64,!0),r=y=>new L(t,t,Kt(y,t*t*4)),i=y=>Ye(b=>r(K(y)[b])),a=K(e.layers),o=y=>({visible:We(K(y).visible),opacity:N(K(y).opacity,0,1)}),s=K(e.light),d=K(e.normal),f=K(e.material),h=K(e.map),p=Tn(),u=(y,b)=>({x:N(y.x,0,1),y:N(y.y,0,1),z:N(y.z,.02,3),color:N(y.color,0,4294967295,!0),intensity:y.intensity===void 0?b.intensity:N(y.intensity,0,2),falloff:y.falloff===void 0?b.falloff:N(y.falloff,.1,3)}),c=s.rim===void 0?null:K(s.rim),g=N(h.width,1,32,!0),m=N(h.height,1,32,!0),v=Kt(h.cells,g*m);if(v.some(y=>y!==0&&y!==1))throw new Error("Invalid tilemap cell.");if(!Array.isArray(e.frames)||!e.frames.length||e.frames.length>32)throw new Error("A project supports 1–32 frames.");if(!Array.isArray(e.palette)||!e.palette.length||e.palette.length>64)throw new Error("A palette supports 1–64 colors.");return{id:Fe(e.id,100),name:Fe(e.name,80),pack:Le(e.pack,lt),base:i(e.base),ink:i(e.ink),layers:{base:o(a.base),ink:o(a.ink)},scenery:We(e.scenery),palette:e.palette.map(y=>N(y,0,4294967295,!0)),map:{width:g,height:m,cells:v},material:{bevel:N(f.bevel,0,10,!0),outline:We(f.outline),overhang:N(f.overhang,0,8,!0),rounding:N(f.rounding,1,16,!0),noise:N(f.noise,0,100,!0)},normal:{source:Le(d.source,["luminance","distance","paint"]),kernel:Le(d.kernel,["sobel","scharr"]),strength:N(d.strength,0,32),bevel:N(d.bevel,1,32),invertY:We(d.invertY)},depth:r(e.depth),frames:e.frames.map(r),motion:Le(e.motion,kn),fps:N(e.fps,1,30,!0),playback:Le(e.playback,["loop","ping-pong"]),light:{...u(s,p),ambient:N(s.ambient,0,1),specular:N(s.specular,0,2),moon:s.moon===void 0?p.moon:u(K(s.moon),p.moon),rim:c?{angle:N(c.angle,0,360),intensity:N(c.intensity,0,2)}:p.rim},cliffHeight:e.cliffHeight===void 0?16:N(e.cliffHeight,8,24,!0)}}const Te="pixelforge:v1:project:";class Rr{constructor(e){this.storage=e}storage;load(e){const t=this.storage.getItem(Te+e);if(!t)return null;const r=K(JSON.parse(t));return{project:nt(Fe(r.document,5e6)),revision:Fe(r.revision,100)}}save(e,t){return this.saveDocument(e,Se(e),t)}saveDocument(e,t,r){const i=Te+e.id,a=this.storage.getItem(i);if((a?K(JSON.parse(a)).revision:null)!==r)throw new Error("This project changed in another tab. Save a copy to keep both versions.");const o=qe();return this.storage.setItem(i,JSON.stringify({id:e.id,name:e.name,pack:e.pack,modified:Date.now(),revision:o,document:t})),o}list(){const e=[];for(let t=0;t<this.storage.length;t++){const r=this.storage.key(t);if(r?.startsWith(Te))try{const i=K(JSON.parse(this.storage.getItem(r)));e.push({id:r.slice(Te.length),name:Fe(i.name,80),pack:Le(i.pack,lt),modified:N(i.modified,0,Number.MAX_SAFE_INTEGER),revision:Fe(i.revision,100)})}catch{}}return e.sort((t,r)=>r.modified-t.modified)}remove(e,t){if(t&&this.load(e)?.revision!==t)throw new Error("This saved project changed. Reopen the library before deleting it.");this.storage.removeItem(Te+e)}}async function Xt(n,e){return globalThis.navigator?.locks?navigator.locks.request(Te+n,e):e()}function Gr(n,e,t){const r=Me(n,qe(),e);return r.base=Ye(()=>new L(t,t)),r.ink=Ye(()=>new L(t,t)),r.depth=new L(t,t),r.map.cells.fill(0),r.frames=[new L(t,t)],r.scenery=!1,r}const Hr="EC",Or="jc6sEytS1sAFZ0OWSZgPcmEom8wqqbJ_o6FTxt7i31U",qr="nBvPUhytALcwtaMhrOnKc5zkWW28ptZkJC6gq912fPc",_r="P-256",Vr={kty:Hr,x:Or,y:qr,crv:_r},Yr=null;function Wt(n){if(!/^[A-Za-z0-9_-]+$/.test(n))throw new Error("Invalid key encoding.");const e=atob(n.replaceAll("-","+").replaceAll("_","/")),t=btoa(e).replace(/=+$/,"").replaceAll("+","-").replaceAll("/","_");if(n!==t)throw new Error("Noncanonical key encoding.");return Uint8Array.from(e,r=>r.charCodeAt(0))}async function Jt(n,e,t=Date.now()){try{if(typeof n!="string"||n.length>4096||!Number.isFinite(t))return null;const[r,i,a,...o]=n.trim().split(".");if(r!=="PF1"&&r!=="PF2"||!i||!a||o.length)return null;const s=e??(r==="PF2"?Yr:Vr);if(!s)return null;const d=Wt(a);if(d.length!==64)return null;const f=Wt(i),h=r==="PF2"?{name:"Ed25519"}:{name:"ECDSA",namedCurve:"P-256"},p=await crypto.subtle.importKey("jwk",s,h,!1,["verify"]);if(!await crypto.subtle.verify(r==="PF2"?h:{name:"ECDSA",hash:"SHA-256"},p,d,new TextEncoder().encode(i)))return null;const u=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(f));if(!u||typeof u!="object"||Array.isArray(u))return null;const c=u;return c.product!=="pixel-forge-studio"||c.tier!=="pro"||typeof c.customer!="string"||!c.customer.trim()||c.customer.length>160||/[\x00-\x1f\x7f\uD800-\uDFFF]/u.test(c.customer)||c.expires!==null&&(typeof c.expires!="number"||!Number.isSafeInteger(c.expires)||c.expires<=t||c.expires>864e13)?null:{product:c.product,tier:c.tier,customer:c.customer,expires:c.expires}}catch{return null}}function Qt(n){return null}var oe=Uint8Array,Q=Uint16Array,Dt=Int32Array,Ft=new oe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),zt=new oe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),en=new oe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Dn=function(n,e){for(var t=new Q(31),r=0;r<31;++r)t[r]=e+=1<<n[r-1];for(var i=new Dt(t[30]),r=1;r<30;++r)for(var a=t[r];a<t[r+1];++a)i[a]=a-t[r]<<5|r;return{b:t,r:i}},Fn=Dn(Ft,2),Zr=Fn.b,yt=Fn.r;Zr[28]=258,yt[258]=28;var Kr=Dn(zt,0),tn=Kr.r,bt=new Q(32768);for(var z=0;z<32768;++z){var we=(z&43690)>>1|(z&21845)<<1;we=(we&52428)>>2|(we&13107)<<2,we=(we&61680)>>4|(we&3855)<<4,bt[z]=((we&65280)>>8|(we&255)<<8)>>1}var _e=(function(n,e,t){for(var r=n.length,i=0,a=new Q(e);i<r;++i)n[i]&&++a[n[i]-1];var o=new Q(e);for(i=1;i<e;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(t){s=new Q(1<<e);var d=15-e;for(i=0;i<r;++i)if(n[i])for(var f=i<<4|n[i],h=e-n[i],p=o[n[i]-1]++<<h,u=p|(1<<h)-1;p<=u;++p)s[bt[p]>>d]=f}else for(s=new Q(r),i=0;i<r;++i)n[i]&&(s[i]=bt[o[n[i]-1]++]>>15-n[i]);return s}),je=new oe(288);for(var z=0;z<144;++z)je[z]=8;for(var z=144;z<256;++z)je[z]=9;for(var z=256;z<280;++z)je[z]=7;for(var z=280;z<288;++z)je[z]=8;var at=new oe(32);for(var z=0;z<32;++z)at[z]=5;var Xr=_e(je,9,0),Wr=_e(at,5,0),zn=function(n){return(n+7)/8|0},Jr=function(n,e,t){return(t==null||t>n.length)&&(t=n.length),new oe(n.subarray(e,t))},pe=function(n,e,t){t<<=e&7;var r=e/8|0;n[r]|=t,n[r+1]|=t>>8},Ue=function(n,e,t){t<<=e&7;var r=e/8|0;n[r]|=t,n[r+1]|=t>>8,n[r+2]|=t>>16},mt=function(n,e){for(var t=[],r=0;r<n.length;++r)n[r]&&t.push({s:r,f:n[r]});var i=t.length,a=t.slice();if(!i)return{t:Un,l:0};if(i==1){var o=new oe(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(x,P){return x.f-P.f}),t.push({s:-1,f:25001});var s=t[0],d=t[1],f=0,h=1,p=2;for(t[0]={s:-1,f:s.f+d.f,l:s,r:d};h!=i-1;)s=t[t[f].f<t[p].f?f++:p++],d=t[f!=h&&t[f].f<t[p].f?f++:p++],t[h++]={s:-1,f:s.f+d.f,l:s,r:d};for(var u=a[0].s,r=1;r<i;++r)a[r].s>u&&(u=a[r].s);var c=new Q(u+1),g=xt(t[h-1],c,0);if(g>e){var r=0,m=0,v=g-e,y=1<<v;for(a.sort(function(P,I){return c[I.s]-c[P.s]||P.f-I.f});r<i;++r){var b=a[r].s;if(c[b]>e)m+=y-(1<<g-c[b]),c[b]=e;else break}for(m>>=v;m>0;){var k=a[r].s;c[k]<e?m-=1<<e-c[k]++-1:++r}for(;r>=0&&m;--r){var C=a[r].s;c[C]==e&&(--c[C],++m)}g=e}return{t:new oe(c),l:g}},xt=function(n,e,t){return n.s==-1?Math.max(xt(n.l,e,t+1),xt(n.r,e,t+1)):e[n.s]=t},nn=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Q(++e),r=0,i=n[0],a=1,o=function(d){t[r++]=d},s=1;s<=e;++s)if(n[s]==i&&s!=e)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=n[s]}return{c:t.subarray(0,r),n:e}},Be=function(n,e){for(var t=0,r=0;r<e.length;++r)t+=n[r]*e[r];return t},Nn=function(n,e,t){var r=t.length,i=zn(e+2);n[i]=r&255,n[i+1]=r>>8,n[i+2]=n[i]^255,n[i+3]=n[i+1]^255;for(var a=0;a<r;++a)n[i+a+4]=t[a];return(i+4+r)*8},rn=function(n,e,t,r,i,a,o,s,d,f,h){pe(e,h++,t),++i[256];for(var p=mt(i,15),u=p.t,c=p.l,g=mt(a,15),m=g.t,v=g.l,y=nn(u),b=y.c,k=y.n,C=nn(m),x=C.c,P=C.n,I=new Q(19),j=0;j<b.length;++j)++I[b[j]&31];for(var j=0;j<x.length;++j)++I[x[j]&31];for(var S=mt(I,7),A=S.t,T=S.l,E=19;E>4&&!A[en[E-1]];--E);var q=f+5<<3,B=Be(i,je)+Be(a,at)+o,R=Be(i,u)+Be(a,m)+o+14+3*E+Be(I,A)+2*I[16]+3*I[17]+7*I[18];if(d>=0&&q<=B&&q<=R)return Nn(e,h,n.subarray(d,d+f));var F,D,G,Y;if(pe(e,h,1+(R<B)),h+=2,R<B){F=_e(u,c,0),D=u,G=_e(m,v,0),Y=m;var Ie=_e(A,T,0);pe(e,h,k-257),pe(e,h+5,P-1),pe(e,h+10,E-4),h+=14;for(var j=0;j<E;++j)pe(e,h+3*j,A[en[j]]);h+=3*E;for(var ee=[b,x],xe=0;xe<2;++xe)for(var X=ee[xe],j=0;j<X.length;++j){var W=X[j]&31;pe(e,h,Ie[W]),h+=A[W],W>15&&(pe(e,h,X[j]>>5&127),h+=X[j]>>12)}}else F=Xr,D=je,G=Wr,Y=at;for(var j=0;j<s;++j){var H=r[j];if(H>255){var W=H>>18&31;Ue(e,h,F[W+257]),h+=D[W+257],W>7&&(pe(e,h,H>>23&31),h+=Ft[W]);var me=H&31;Ue(e,h,G[me]),h+=Y[me],me>3&&(Ue(e,h,H>>5&8191),h+=zt[me])}else Ue(e,h,F[H]),h+=D[H]}return Ue(e,h,F[256]),h+D[256]},Qr=new Dt([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Un=new oe(0),ei=function(n,e,t,r,i,a){var o=a.z||n.length,s=new oe(r+o+5*(1+Math.ceil(o/7e3))+i),d=s.subarray(r,s.length-i),f=a.l,h=(a.r||0)&7;if(e){h&&(d[0]=a.r>>3);for(var p=Qr[e-1],u=p>>13,c=p&8191,g=(1<<t)-1,m=a.p||new Q(32768),v=a.h||new Q(g+1),y=Math.ceil(t/3),b=2*y,k=function(pt){return(n[pt]^n[pt+1]<<y^n[pt+2]<<b)&g},C=new Dt(25e3),x=new Q(288),P=new Q(32),I=0,j=0,S=a.i||0,A=0,T=a.w||0,E=0;S+2<o;++S){var q=k(S),B=S&32767,R=v[q];if(m[B]=R,v[q]=B,T<=S){var F=o-S;if((I>7e3||A>24576)&&(F>423||!f)){h=rn(n,d,0,C,x,P,j,A,E,S-E,h),A=I=j=0,E=S;for(var D=0;D<286;++D)x[D]=0;for(var D=0;D<30;++D)P[D]=0}var G=2,Y=0,Ie=c,ee=B-R&32767;if(F>2&&q==k(S-ee))for(var xe=Math.min(u,F)-1,X=Math.min(32767,S),W=Math.min(258,F);ee<=X&&--Ie&&B!=R;){if(n[S+G]==n[S+G-ee]){for(var H=0;H<W&&n[S+H]==n[S+H-ee];++H);if(H>G){if(G=H,Y=ee,H>xe)break;for(var me=Math.min(ee,H-2),Ke=0,D=0;D<me;++D){var ht=S-ee+D&32767,nr=m[ht],Ot=ht-nr&32767;Ot>Ke&&(Ke=Ot,R=ht)}}}B=R,R=m[B],ee+=B-R&32767}if(Y){C[A++]=268435456|yt[G]<<18|tn[Y];var qt=yt[G]&31,_t=tn[Y]&31;j+=Ft[qt]+zt[_t],++x[257+qt],++P[_t],T=S+G,++I}else C[A++]=n[S],++x[n[S]]}}for(S=Math.max(S,T);S<o;++S)C[A++]=n[S],++x[n[S]];h=rn(n,d,f,C,x,P,j,A,E,S-E,h),f||(a.r=h&7|d[h/8|0]<<3,h-=7,a.h=v,a.p=m,a.i=S,a.w=T)}else{for(var S=a.w||0;S<o+f;S+=65535){var dt=S+65535;dt>=o&&(d[h/8|0]=f,dt=o),h=Nn(d,h+1,n.subarray(S,dt))}a.i=o}return Jr(s,0,r+zn(h)+i)},Bn=function(){var n=1,e=0;return{p:function(t){for(var r=n,i=e,a=t.length|0,o=0;o!=a;){for(var s=Math.min(o+2655,a);o<s;++o)i+=r+=t[o];r=(r&65535)+15*(r>>16),i=(i&65535)+15*(i>>16)}n=r,e=i},d:function(){return n%=65521,e%=65521,(n&255)<<24|(n&65280)<<8|(e&255)<<8|e>>8}}},Rn=function(n,e,t,r,i){if(!i&&(i={l:1},e.dictionary)){var a=e.dictionary.subarray(-32768),o=new oe(a.length+n.length);o.set(a),o.set(n,a.length),n=o,i.w=a.length}return ei(n,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,r,i)},Gn=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},ti=function(n,e){var t=e.level,r=t==0?0:t<6?1:t==9?3:2;if(n[0]=120,n[1]=r<<6|(e.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,e.dictionary){var i=Bn();i.p(e.dictionary),Gn(n,2,i.d())}};function ni(n,e){return Rn(n,e||{},0,0)}function ri(n,e){e||(e={});var t=Bn();t.p(n);var r=Rn(n,e,e.dictionary?6:2,4);return ti(r,e),Gn(r,r.length-4,t.d()),r}var ii=typeof TextDecoder<"u"&&new TextDecoder,ai=0;try{ii.decode(Un,{stream:!0}),ai=1}catch{}const kt=new TextEncoder,Hn=Uint8Array.of(137,80,78,71,13,10,26,10),oi=Uint32Array.from({length:256},(n,e)=>{let t=e;for(let r=0;r<8;r++)t=t&1?3988292384^t>>>1:t>>>1;return t>>>0});function Nt(n){let e=4294967295;for(const t of n)e=oi[(e^t)&255]^e>>>8;return(e^4294967295)>>>0}function be(n){const e=new Uint8Array(n.reduce((r,i)=>r+i.length,0));let t=0;for(const r of n)e.set(r,t),t+=r.length;return e}function ot(n){const e=new Uint8Array(4);return new DataView(e.buffer).setUint32(0,n,!1),e}function wt(n,e){const t=be([kt.encode(n),e]);return be([ot(e.length),t,ot(Nt(t))])}function fe(n){const e=be([ot(n.width),ot(n.height),Uint8Array.of(8,6,0,0,0)]),t=n.width*4,r=new Uint8Array((t+1)*n.height);for(let i=0;i<n.height;i++)r.set(n.data.subarray(i*t,(i+1)*t),i*(t+1)+1);return be([Hn,wt("IHDR",e),wt("IDAT",ri(r,{level:6})),wt("IEND",new Uint8Array)])}function an(n){const e=[],t=[];let r=0,i=0;const a=new Set,o=Object.entries(n);if(o.length>=65535)throw new Error("ZIP32 file count exceeded.");for(const[h,p]of o){if(!h||h.startsWith("/")||h.includes("\\")||h.includes(":")||h.split("/").some(I=>!I||/[ .]$/.test(I)||/^(?:con|prn|aux|nul|(?:lpt|com)[1-9¹²³])(?:\.|$)/i.test(I))||/[\x00-\x1f\x7f<>|?*"]|[\uD800-\uDFFF]/u.test(h))throw new Error("Unsafe ZIP path.");const u=h.normalize("NFC").toLowerCase();if(a.has(u))throw new Error("Duplicate ZIP path.");a.add(u);const c=kt.encode(h),g=typeof p=="string"?kt.encode(p):p;if(c.length>65535)throw new Error("ZIP path is too long.");if(g.length>=4294967295)throw new Error("ZIP32 entry size exceeded.");const m=/\.png$/i.test(h)?g:ni(g,{level:6}),v=m.length<g.length,y=v?m:g,b=Nt(g),k=new Uint8Array(26),C=new DataView(k.buffer);C.setUint16(0,20,!0),C.setUint16(2,2048,!0),C.setUint16(4,v?8:0,!0),C.setUint16(8,33,!0),C.setUint32(10,b,!0),C.setUint32(14,y.length,!0),C.setUint32(18,g.length,!0),C.setUint16(22,c.length,!0);const x=be([Uint8Array.of(80,75,3,4),k,c]);e.push(x,y);const P=new Uint8Array(14);if(new DataView(P.buffer).setUint32(10,r,!0),t.push(be([Uint8Array.of(80,75,1,2,20,0),k,P,c])),r+=x.length+y.length,i+=46+c.length,r+i+22>=4294967295)throw new Error("ZIP32 size exceeded.")}for(const h of a)for(let p=h.indexOf("/");p!==-1;p=h.indexOf("/",p+1))if(a.has(h.slice(0,p)))throw new Error("ZIP file and directory paths overlap.");const s=be(t),d=new Uint8Array(22),f=new DataView(d.buffer);return f.setUint32(0,101010256,!0),f.setUint16(8,o.length,!0),f.setUint16(10,o.length,!0),f.setUint32(12,s.length,!0),f.setUint32(16,r,!0),be([...e,s,d])}const ge=32,se=16,Ve=3,Pe=["flat","block","ramp-ne","ramp-se","ramp-sw","ramp-nw"],ve=[[16,0],[32,8],[16,16],[0,8]],on=1/Math.sqrt(5),sn=-2/Math.sqrt(5);function On(n,e,t,r="opengl"){if(!Number.isInteger(t)||t<8||t>24)throw new RangeError("Cliff height must be 8–24 px.");const i=e.filter(d=>(d&255)>0),a=new Map,o=(d,f)=>{const h=Math.floor(_(d,0,.999999)*n.width),p=Math.floor(_(f,0,.999999)*n.height),u=n.get(h,p);return u&255?u:i[Math.floor(i.length/2)]??2191223039},s=(d,f)=>{let h=a.get(d);if(!h){const p=yn(d,7,18),u=c=>(c|255)>>>0;h=[u(p[1]),u(p[2]),u(d)],a.set(d,h)}return h[f]};return Object.fromEntries(Pe.map(d=>{const f=new L(ge,se+t),h=new L(f.width,f.height),p=8,u={flat:[0,0,0,0],block:[t,t,t,t],"ramp-ne":[p,p,0,0],"ramp-se":[0,p,p,0],"ramp-sw":[0,0,p,p],"ramp-nw":[p,0,0,p]}[d],c=([x,P],I)=>[x,P+t-I],g=[c(ve[0],0),c(ve[1],0),c(ve[2],0),c(ve[3],0)],m=[c(ve[0],u[0]),c(ve[1],u[1]),c(ve[2],u[2]),c(ve[3],u[3])],v=(x,P,I,j)=>{const[S,A,T]=P,E=Math.hypot(S,A,T),q=An(S/E,it(r)*A/E,T/E,255),B=Math.min(...x.map(F=>F[1])),R=Math.max(...x.map(F=>F[1]));for(let F=B;F<R;F++)for(let D=0;D<ge;D++){const G=D+.5,Y=F+.5,Ie=x.map(([X,W],H)=>{const[me,Ke]=x[(H+1)%4];return(me-X)*(Y-W)-(Ke-W)*(G-X)});if(!Ie.every(X=>X>=0)&&!Ie.every(X=>X<=0))continue;const[ee,xe]=j(G,Y);f.set(D,F,s(o(ee,xe),I)),h.set(D,F,q)}};(u[2]||u[3])&&v([m[2],m[3],g[3],g[2]],[-on,sn,0],1,(x,P)=>[x/16,P/f.height]),(u[1]||u[2])&&v([m[1],m[2],g[2],g[1]],[on,sn,0],0,(x,P)=>[(x-16)/16,P/f.height]);const y=u[1]-u[0],b=u[3]-u[0],k=8-y,C=8-b;return v(m,[(b-y)/32,(y+b)/16,1],2,(x,P)=>{const I=(x-16)/16,j=(P-m[0][1]+C*I)/(k+C);return[j,j-I]}),[d,{color:f,normal:h}]}))}function si(n){return{color:ne(Pe.map(e=>n[e].color),Ve),normal:ne(Pe.map(e=>n[e].normal),Ve)}}function li(n,e,t){const r=n.flat.color.height,i=r-se,a=new L(ge*3,se*3);for(let o=0;o<3;o++)for(let s=0;s<3;s++){const d=32+(s-o)*16,f=(s+o)*8-i,h=s===2&&o===2,p=n[h?e:"flat"].color;if(a.blit(p,d,f),t&&!h){const u=f+r-se;for(let c=0;c<se;c++){const g=Math.max(0,15-2*Math.min(c,se-1-c));for(const m of[g,g+1,ge-g-2,ge-g-1]){const v=p.get(m,r-se+c);if(!(v&255))continue;const[y,b,k]=Ne(v);a.set(d+m,u+c,V(y*.68,b*.68,k*.68))}}}}return a}const le=8,qn=["top_side","top_right_corner","right_side","bottom_right_corner","bottom_side","bottom_left_corner","left_side","top_left_corner"],_n=n=>[...n].filter(e=>{const t=e.codePointAt(0);return t>=32&&t!==65534&&t!==65535&&!(t>=55296&&t<=57343)}).join(""),Mt=n=>_n(n).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll("'","&apos;"),ln=de.map(n=>"blob_"+n.toString(16).padStart(2,"0"));function ci(n,e){const t=['[gd_resource type="TileSet" load_steps=3 format=3]',"",'[ext_resource type="Texture2D" path="tiles.png" id="1_tex"]',"",'[sub_resource type="TileSetAtlasSource" id="Atlas_terrain"]','texture = ExtResource("1_tex")',`texture_region_size = Vector2i(${n}, ${n})`];return de.forEach((r,i)=>{const a=`${i%le}:${Math.floor(i/le)}/0`;t.push(a+" = 0",a+"/terrain_set = 0",a+"/terrain = 0"),qn.forEach((o,s)=>{r&1<<s&&t.push(`${a}/terrains_peering_bit/${o} = 0`)})}),t.push("","[resource]",`tile_size = Vector2i(${n}, ${n})`,"terrain_set_0/mode = 0",`terrain_set_0/terrain_0/name = ${JSON.stringify(_n(e))}`,"terrain_set_0/terrain_0/color = Color(0.48, 0.7, 0.35, 1)",'sources/0 = SubResource("Atlas_terrain")',""),t.join(`
`)}function hi(n,e){const t=de.length,r=t-1;return`<?xml version="1.0" encoding="UTF-8"?>
<tileset version="1.10" name="${Mt(e)}" tilewidth="${n}" tileheight="${n}" tilecount="${t}" columns="${le}">
 <image source="tiles.png" width="${le*n}" height="${Math.ceil(t/le)*n}"/>
 <wangsets>
  <wangset name="Blob terrain" type="mixed" tile="${r}">
   <wangcolor name="${Mt(e)}" color="#84a95c" tile="${r}" probability="1"/>
   <wangcolor name="Exterior" color="#45494d" tile="0" probability="1"/>
${de.map((i,a)=>`   <wangtile tileid="${a}" wangid="${qn.map((o,s)=>i&1<<s?1:2).join(",")}"/>`).join(`
`)}
  </wangset>
 </wangsets>
</tileset>
`}function di(n,e){const t=Array.from({length:e.height},(r,i)=>Array.from({length:e.width},(a,o)=>It(e,o,i)+1).join(","));return`<?xml version="1.0" encoding="UTF-8"?>
<map version="1.10" orientation="orthogonal" renderorder="right-down" width="${e.width}" height="${e.height}" tilewidth="${n}" tileheight="${n}" infinite="0" nextlayerid="2" nextobjectid="1">
 <tileset firstgid="1" source="terrain.tsx"/>
 <layer id="1" name="Terrain" width="${e.width}" height="${e.height}"><data encoding="csv">
${t.join(`,
`)}
 </data></layer>
</map>
`}function pi(n,e,t){const r=se+n;return`<?xml version="1.0" encoding="UTF-8"?>
<tileset version="1.10" name="${Mt(e)} Isometric" tilewidth="${ge}" tileheight="${r}" tilecount="${Pe.length}" columns="${Ve}" objectalignment="bottom">
 <grid orientation="isometric" width="${ge}" height="${se}"/>
 <properties>
  <property name="normalMap" type="file" value="isometric.normal.png"/>
  <property name="normalConvention" value="${t}"/>
 </properties>
 <image source="isometric.png" width="${ge*Ve}" height="${r*Math.ceil(Pe.length/Ve)}"/>
${Pe.map((i,a)=>` <tile id="${a}"><properties><property name="form" value="${i}"/></properties></tile>`).join(`
`)}
</tileset>
`}function ui(){return`<?xml version="1.0" encoding="UTF-8"?>
<map version="1.10" orientation="isometric" width="3" height="3" tilewidth="${ge}" tileheight="${se}" infinite="0" nextlayerid="2" nextobjectid="1">
 <tileset firstgid="1" source="isometric.tsx"/>
 <layer id="1" name="Isometric gallery" width="3" height="3"><data encoding="csv">
1,1,3,
1,2,4,
5,6,1
 </data></layer>
</map>
`}function cn(n,e,t,r,i){const a=Object.fromEntries(e.map((o,s)=>[o,{frame:{x:s%r*t,y:Math.floor(s/r)*t,w:t,h:t},rotated:!1,trimmed:!1,spriteSourceSize:{x:0,y:0,w:t,h:t},sourceSize:{w:t,h:t},...i?{duration:Math.round(1e3/i.fps)}:{}}]));return JSON.stringify({frames:a,meta:{app:"Pixel Forge Studio",version:"1.0",image:n,format:"RGBA8888",size:{w:r*t,h:Math.ceil(e.length/r)*t},scale:"1",...i?{frameTags:[{name:i.name,from:0,to:e.length-1,direction:i.mode==="loop"?"forward":"pingpong"}]}:{}}},null,2)}function hn(n,e,t,r){const i=Math.ceil(e.length/r);return JSON.stringify({version:1,texture:n,pixelsPerUnit:t,sprites:e.map((a,o)=>({name:a,x:o%r*t,y:(i-1-Math.floor(o/r))*t,width:t,height:t,pivotX:.5,pivotY:.5}))},null,2)}const fi=`// Requires Unity's 2D Sprite package. Select a .slices.json asset, then use Assets > Pixel Forge.\r
using System;\r
using System.IO;\r
using System.Linq;\r
using UnityEditor;\r
using UnityEditor.U2D;\r
using UnityEditor.U2D.Sprites;\r
using UnityEngine;\r
using UnityEngine.U2D;\r
\r
namespace PixelForgeStudio {\r
    public static class PixelForgeImporter {\r
        [Serializable] private class Slice { public string name; public int x, y, width, height; public float pivotX, pivotY; }\r
        [Serializable] private class Manifest { public string texture; public int pixelsPerUnit; public Slice[] sprites; }\r
\r
        [MenuItem("Assets/Pixel Forge/Apply slices and build Sprite Atlas", true)]\r
        private static bool CanImport() => AssetDatabase.GetAssetPath(Selection.activeObject).EndsWith(".slices.json", StringComparison.OrdinalIgnoreCase);\r
\r
        [MenuItem("Assets/Pixel Forge/Apply slices and build Sprite Atlas")]\r
        private static void Import() {\r
            var source = AssetDatabase.GetAssetPath(Selection.activeObject);\r
            var manifest = JsonUtility.FromJson<Manifest>(File.ReadAllText(source));\r
            var folder = Path.GetDirectoryName(source).Replace('\\\\', '/');\r
            var path = folder + "/" + manifest.texture;\r
            var importer = AssetImporter.GetAtPath(path) as TextureImporter;\r
            if (importer == null) throw new InvalidDataException("Missing atlas texture: " + path);\r
            importer.textureType = TextureImporterType.Sprite;\r
            importer.spriteImportMode = SpriteImportMode.Multiple;\r
            importer.spritePixelsPerUnit = manifest.pixelsPerUnit;\r
            importer.filterMode = FilterMode.Point;\r
            importer.textureCompression = TextureImporterCompression.Uncompressed;\r
            importer.mipmapEnabled = false;\r
            importer.SaveAndReimport();\r
\r
            var factories = new SpriteDataProviderFactories();\r
            factories.Init();\r
            var data = factories.GetSpriteEditorDataProviderFromObject(importer);\r
            data.InitSpriteEditorDataProvider();\r
            var previous = data.GetSpriteRects().ToDictionary(rect => rect.name, rect => rect.spriteID);\r
            var rects = manifest.sprites.Select(s => new SpriteRect {\r
                name = s.name, rect = new Rect(s.x, s.y, s.width, s.height),\r
                alignment = SpriteAlignment.Custom, pivot = new Vector2(s.pivotX, s.pivotY),\r
                spriteID = previous.TryGetValue(s.name, out var guid) ? guid : GUID.Generate()\r
            }).ToArray();\r
            data.SetSpriteRects(rects);\r
            data.GetDataProvider<ISpriteNameFileIdDataProvider>().SetNameFileIdPairs(rects.Select(r => new SpriteNameFileIdPair(r.name, r.spriteID)).ToList());\r
            data.Apply();\r
            importer.SaveAndReimport();\r
\r
            var atlasPath = folder + "/" + Path.GetFileNameWithoutExtension(manifest.texture) + ".spriteatlas";\r
            var atlas = AssetDatabase.LoadAssetAtPath<SpriteAtlas>(atlasPath);\r
            if (atlas == null) { atlas = new SpriteAtlas(); AssetDatabase.CreateAsset(atlas, atlasPath); }\r
            var texture = AssetDatabase.LoadAssetAtPath<Texture2D>(path);\r
            if (!atlas.GetPackables().Contains(texture)) atlas.Add(new UnityEngine.Object[] { texture });\r
            var settings = atlas.GetTextureSettings(); settings.filterMode = FilterMode.Point; settings.generateMipMaps = false;\r
            atlas.SetTextureSettings(settings);\r
            var packing = atlas.GetPackingSettings(); packing.enableRotation = false; packing.enableTightPacking = false;\r
            atlas.SetPackingSettings(packing);\r
            EditorUtility.SetDirty(atlas);\r
            AssetDatabase.SaveAssets();\r
            Selection.activeObject = atlas;\r
        }\r
    }\r
}\r
`,gi=["complete","godot","tiled","unity","atlas"];function mi(n,{convention:e=Ce(n.normal.invertY),swatch:t="center"}={},r=!0){return Vn(n,Tt(n)[t],e,r)}function Vn(n,e,t,r){const{color:i,normal:a}=si(On(e,n.palette,n.cliffHeight,t)),o={"isometric.png":fe(i),"isometric.normal.png":fe(a)};return r&&(o["isometric.tsx"]=pi(n.cliffHeight,n.name,t),o["isometric.tmx"]=ui()),o}function wi(n,e,t={}){const r=t.convention??Ce(n.normal.invertY),i=Tt(n),a=Mn(i,n.material),o=i.center.width,s=a.map(c=>At(c,n.normal.source,n.normal.bevel,n.depth)),d=a.map((c,g)=>Ln(c,s[g],{...n.normal,convention:r}).image),f=n.frames.map((c,g)=>"frame_"+String(g+1).padStart(2,"0")),h=Math.min(n.frames.length,8),p={"tiles.png":fe(ne(a,le)),"tiles.normal.png":fe(ne(d,le)),"tiles.height.png":fe(ne(a.map((c,g)=>Lt(s[g],c)),le)),"animation.png":fe(ne(n.frames,h)),"animation.json":cn("animation.png",f,o,h,{fps:n.fps,mode:n.playback,name:n.motion}),"tiles.json":cn("tiles.png",ln,o,le),"scene.png":fe(En(n.map,a,n.pack,n.scenery)),"master.png":fe(i.center),...Vn(n,i[t.swatch??"center"],r,e==="tiled"||e==="complete")};(e==="godot"||e==="complete")&&(p["terrain.tres"]=ci(o,n.name)),(e==="tiled"||e==="complete")&&(p["terrain.tsx"]=hi(o,n.name),p["sandbox.tmx"]=di(o,n.map)),(e==="unity"||e==="complete")&&(p["tiles.slices.json"]=hn("tiles.png",ln,o,le),p["animation.slices.json"]=hn("animation.png",f,o,h),p["Editor/PixelForgeImporter.cs"]=fi);const u=[n.name,"",`47 canonical Blob tiles, ${o} px, 8 columns. The last atlas cell is padding.`,`Animation: ${n.frames.length} frames at ${n.fps} FPS, ${n.playback}. Frame tags and durations are in animation.json.`,"Normal maps use tangent space. Green points "+(r==="directx"?"down (DirectX).":"up (OpenGL)."),`Isometric atlas: 6 forms, 32 × 16 px footprint, ${n.cliffHeight} px cliff. Color and normal sheets share layout.`,"Set texture filtering to nearest/point and disable mipmaps for crisp pixels."];return"terrain.tres"in p&&u.push("Godot 4: copy terrain.tres and tiles.png together into the project. Assign the TileSet to a TileMapLayer and paint its terrain. For empty borders disable ignore_empty_terrains in scripted terrain painting."),"terrain.tsx"in p&&u.push("Tiled: open sandbox.tmx to edit the painted layout. The mixed Wang set has interior and Exterior colors. Exterior preserves the isolated tile. Empty cells in the map use GID 0.","Tiled: open isometric.tmx for the six isometric forms, or add isometric.tsx to a 32 × 16 px isometric map."),"tiles.slices.json"in p&&u.push("Unity 2022.3+ with 2D Sprite: copy the PNG, .slices.json and Editor folder under Assets. Install the importer only once. Select each .slices.json, then Assets > Pixel Forge > Apply slices and build Sprite Atlas."),p["Readme.txt"]=u.join(`
`)+`
`,p}class dn{constructor(e){this.project=e}project;masters;tileset;terrainScene;previewAtlas;surfaceCache=new Map;lighting;iso;clear(){this.masters=void 0,this.tileset=void 0,this.previewAtlas=void 0,this.iso=void 0,this.mapChanged(),this.normalsChanged()}mapChanged(){this.terrainScene=void 0}normalsChanged(){this.surfaceCache.clear(),this.lighting=void 0}get colors(){return this.masters??=Tt(this.project())}get tiles(){return this.tileset??=Mn(this.colors,this.project().material)}get map(){const e=this.project();return this.terrainScene??=En(e.map,this.tiles,e.pack,e.scenery)}get atlas(){return this.previewAtlas??=ne(this.tiles,8,2)}calculate(e){const t=this.project(),r=At(e,t.normal.source,t.normal.bevel,t.depth),i=Ce(t.normal.invertY);return{albedo:e,normal:Ln(e,r,{...t.normal,convention:i}),height:Lt(r,e)}}surface(e){const t=[e.lightTarget,e.lightTarget==="master"?e.swatch:e.lightTarget==="tile"?e.tile:e.lightTarget==="frame"?e.frame:0].join("/"),r=this.surfaceCache.get(t);if(r)return r;let i;if(e.lightTarget==="atlas"){const a=this.tiles.map(p=>this.calculate(p)),o=this.colors.center.width,s=ne(this.tiles,8),d=ne(a.map(p=>p.height),8),f=ne(a.map(p=>p.normal.image),8),h=new Float32Array(s.width*s.height*3);a.forEach((p,u)=>{for(let c=0;c<o;c++){const g=((Math.floor(u/8)*o+c)*s.width+u%8*o)*3;h.set(p.normal.vectors.subarray(c*o*3,(c+1)*o*3),g)}}),i={albedo:s,height:d,normal:{image:f,vectors:h,width:s.width,height:s.height}}}else{const a=e.lightTarget==="master"?this.colors[e.swatch]:e.lightTarget==="tile"?this.tiles[e.tile]:this.project().frames[e.frame];i=this.calculate(a)}return this.surfaceCache.set(t,i),i}source(e){const t=this.project();switch(e.view){case"map":return this.map;case"master":return this.colors[e.swatch];case"atlas":return this.atlas;case"iso":{const r=[e.swatch,t.cliffHeight,t.normal.invertY,...t.palette].join("/");this.iso?.key!==r&&(this.iso={key:r,tiles:On(this.colors[e.swatch],t.palette,t.cliffHeight,Ce(t.normal.invertY)),previews:new Map});const i=e.isoKind+"/"+e.grid,a=this.iso.previews.get(i);if(a)return a;const o=li(this.iso.tiles,e.isoKind,e.grid);return this.iso.previews.set(i,o),o}case"depth":return t.depth;case"frame":return e.onion&&!e.playing?wr(t.frames,e.frame):t.frames[e.frame];case"height":return this.surface(e).height;case"normal":return this.surface(e).normal.image;case"lit":{const r=this.surface(e),{albedo:i,normal:a}=r,o=t.light,s=JSON.stringify(o);if(this.lighting?.surface===r&&this.lighting.settings===s)return this.lighting.image;const d=Br(i,a,o,Ce(t.normal.invertY));return this.lighting={surface:r,settings:s,image:d},d}}}}function De(n,e){n.width=e.width,n.height=e.height,n.getContext("2d").putImageData(new ImageData(e.data,e.width,e.height),0,0)}class vi{constructor(e,t,r){this.canvas=e,this.state=t,this.zoomReadout=r;const i=getComputedStyle(document.documentElement);this.theme=Object.fromEntries(["ruler","ruler-text","ruler-tick","pixel-grid","cursor"].map(a=>[a,i.getPropertyValue("--"+a).trim()])),this.observer=new ResizeObserver(()=>this.request()),this.observer.observe(e),this.request()}canvas;state;zoomReadout;scratch=document.createElement("canvas");observer;scale=1;left=0;top=0;raf=0;lastImage;theme;dispose(){this.observer.disconnect(),cancelAnimationFrame(this.raf)}invalidate(){this.lastImage=void 0,this.request()}request(){this.raf||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.draw()}))}point(e,t){const r=this.canvas.getBoundingClientRect();return{x:Math.floor((e-r.left-this.left)/this.scale),y:Math.floor((t-r.top-this.top)/this.scale)}}draw(){const e=this.state(),t=this.canvas,r=t.getContext("2d"),i=t.clientWidth,a=t.clientHeight;if(i<1||a<1)return;const o=window.devicePixelRatio||1;(t.width!==Math.round(i*o)||t.height!==Math.round(a*o))&&(t.width=Math.round(i*o),t.height=Math.round(a*o)),r.setTransform(o,0,0,o,0,0),r.clearRect(0,0,i,a);const s=18,d=e.image,f=Math.max(.08,Math.min((i-s-16)/d.width,(a-s-12)/d.height));this.scale=f*e.camera.zoom,this.left=Math.round(s+(i-s-d.width*this.scale)/2+e.camera.panX),this.top=Math.round(s+(a-s-d.height*this.scale)/2+e.camera.panY),this.zoomReadout(Math.round(this.scale*100)),d!==this.lastImage&&(De(this.scratch,d),this.lastImage=d),r.imageSmoothingEnabled=!1,r.drawImage(this.scratch,this.left,this.top,d.width*this.scale,d.height*this.scale);const h=e.view==="map"?e.size:e.view==="atlas"?e.size+2:1,p=h*this.scale;if(e.grid&&e.view!=="iso"&&p>=3){r.strokeStyle=this.theme["pixel-grid"],r.lineWidth=.75,r.beginPath();for(let g=0;g<=d.width;g+=h){const m=this.left+g*this.scale;r.moveTo(m,this.top),r.lineTo(m,this.top+d.height*this.scale)}for(let g=0;g<=d.height;g+=h){const m=this.top+g*this.scale;r.moveTo(this.left,m),r.lineTo(this.left+d.width*this.scale,m)}r.stroke()}const u=e.cursor;if(u&&d.inside(u.x,u.y)&&["map","master","frame","depth","atlas","lit"].includes(e.view)){r.strokeStyle=this.theme.cursor,r.lineWidth=1.25;const g=Math.floor(u.x/h)*h,m=Math.floor(u.y/h)*h;r.strokeRect(this.left+g*this.scale+.5,this.top+m*this.scale+.5,Math.max(1,p-1),Math.max(1,p-1))}e.view==="lit"&&e.lights.forEach((g,m)=>{const v=this.left+(g.x*(d.width-1)+.5)*this.scale,y=this.top+(g.y*(d.height-1)+.5)*this.scale;r.strokeStyle="#1a1a1a",r.lineWidth=4,r.beginPath(),r.arc(v,y,7,0,2*Math.PI);for(let b=0;b<4;b++){const k=b*Math.PI/2;r.moveTo(v+Math.cos(k)*10,y+Math.sin(k)*10),r.lineTo(v+Math.cos(k)*14,y+Math.sin(k)*14)}r.stroke(),r.strokeStyle=ae(g.color),r.lineWidth=m===e.activeLight?2.5:1.5,r.stroke()}),r.fillStyle=this.theme.ruler,r.fillRect(0,0,i,s),r.fillRect(0,0,s,a),r.font="9px ui-monospace, monospace",r.fillStyle=this.theme["ruler-text"],r.strokeStyle=this.theme["ruler-tick"],r.lineWidth=1;let c=1;for(;c*this.scale<42;)c*=2;for(let g=Math.ceil((s-this.left)/this.scale/c)*c;g<=(i-this.left)/this.scale;g+=c){const m=Math.round(this.left+g*this.scale)+.5;r.fillText(String(g),m+3,11),r.beginPath(),r.moveTo(m,13),r.lineTo(m,s),r.stroke()}for(let g=Math.ceil((s-this.top)/this.scale/c)*c;g<=(a-this.top)/this.scale;g+=c){const m=Math.round(this.top+g*this.scale)+.5;r.save(),r.translate(11,m-2),r.rotate(-Math.PI/2),r.fillText(String(g),0,0),r.restore(),r.beginPath(),r.moveTo(13,m),r.lineTo(s,m),r.stroke()}}}const Ut="biubiu.lang",yi={"app.title":"Pixel Forge Studio","app.description":"Paint pixel terrain, build 47-tile atlases, animate sprites and export game-ready assets in an offline-first studio.","brand.name":"Pixel Forge","brand.sub":"Studio","brand.aria":"Pixel Forge Studio workspace","nav.aria":"Main navigation","nav.studio":"Workspace","nav.projects":"Projects","nav.product":"Product","header.shortcuts":"Keyboard shortcuts","header.proEdition":"Pro edition","header.freeEdition":"Free edition","header.export":"Export","lang.switchAria":"Switch interface language to 中文","lang.switchTitle":"Switch to 简体中文","pack.forest.name":"Lush Forest Grass","pack.forest.short":"Forest grass","pack.dungeon.name":"Dungeon Stone Bricks","pack.dungeon.short":"Dungeon stone","pack.cyber.name":"Cyberpunk Neon Metal","pack.cyber.short":"Neon metal","pack.knight.name":"Hero Knight Sprite","pack.knight.short":"Hero knight","pack.kind.Terrain":"Terrain project","pack.kind.Sprite":"Sprite project","pack.openTitle":"Open {name}","doc.rename":"Rename project","doc.copySuffix":" copy","saved.starter":"Starter project","saved.saving":"Saving…","saved.saved":"Saved locally","saved.unsaved":"Unsaved changes","saved.unavailable":"Local storage unavailable","mode.aria":"Studio mode","mode.terrain":"Terrain","mode.light":"Lighting","mode.animation":"Animation","view.aria":"Canvas view","view.map":"Map sandbox","view.master":"Master swatch","view.atlas":"Tile atlas","view.iso":"Isometric","view.frame":"Animation frame","view.lit":"Lit preview","view.normal":"Normal map","view.height":"Height map","view.depth":"Depth paint","action.undo":"Undo (Ctrl+Z)","action.redo":"Redo (Ctrl+Shift+Z)","tool.aria":"Drawing tools","tool.brush":"Pencil","tool.eraser":"Eraser","tool.fill":"Flood fill","tool.line":"Line","tool.ellipse":"Ellipse","tool.pick":"Eyedropper","tool.hand":"Pan","tool.foreground":"Foreground color","hint.map":"Paint cells to connect terrain","hint.atlas":"Select a tile to inspect its mask","hint.lit":"Drag either colored light","hint.iso":"Choose a form to preview it on the grid","hint.surface":"Inspect the generated surface","hint.depth":"Paint grayscale depth","hint.frame":"Edit the current animation frame","hint.master":"Paint the active master layer","stage.aria.iso":"Isometric preview grid","stage.aria.lit":"Lit preview. Drag either light or use the arrow keys and Enter to place the selected light.","stage.aria.canvas":"{view} pixel canvas. Use the arrow keys to move and Enter to apply the current tool.","status.grid":"Toggle grid (G)","status.zoomOut":"Zoom out","status.zoomIn":"Zoom in","status.fit":"Fit canvas","shelf.title":"Starter projects","shelf.openLibrary":"Open library","foot.localWorkspace":"Local workspace","foot.mask":"Mask 0x{hex}","foot.blobMask":"Blob mask 0x{hex}","foot.emptyCell":"Empty cell","foot.mapCells":"{width} × {height} map cells","inspector.cap":"Inspector","inspector.tabsAria":"Inspector panels","tab.terrain":"Auto-tile","tab.light":"Lighting","tab.animation":"Animation","tab.layers":"Layers","tab.palette":"Palette","tab.export":"Export studio","inspect.title.iso":"Isometric terrain","inspect.title.blob":"Blob auto-tile","inspect.tag.neighbors":"8-neighbor","terrain.masterSwatches":"Master swatches","terrain.paintSwatchTitle":"Paint {name} master","swatch.center":"Center","swatch.edge":"Edge","swatch.corner":"Corner","swatch.inner":"Inner","terrain.isoGrid":"Isometric grid","terrain.previewForm":"Preview form","iso.flat":"Flat","iso.block":"Cliff block","iso.ramp-ne":"Ramp ↗","iso.ramp-se":"Ramp ↘","iso.ramp-sw":"Ramp ↙","iso.ramp-nw":"Ramp ↖","terrain.cliffHeight":"Cliff height","terrain.showDiamondEdges":"Show diamond edges","terrain.downloadIsoBundle":"Download isometric bundle","terrain.materialSettings":"Material settings","terrain.bevel":"Bevel width","terrain.rounding":"Corner radius","terrain.overhang":"Moss overhang","terrain.noise":"Pixel noise","terrain.edgeOutline":"Edge outline","terrain.tileAtlas":"Tile atlas","terrain.tileCount":"47 tiles","terrain.inspectAtlasAria":"Inspect all 47 generated tiles","light.surface":"Surface","light.previewAsset":"Preview asset","light.target.master":"Master swatch","light.target.tile":"Selected Blob tile","light.target.atlas":"Entire tile atlas","light.target.frame":"Current animation frame","light.neighborMask":"Neighbor mask","light.heightSource":"Height source","light.source.luminance":"Luminance","light.source.distance":"Alpha distance field","light.source.paint":"Custom depth paint","light.gradientKernel":"Gradient kernel","light.normalStrength":"Normal strength","light.distanceBevel":"Distance bevel","light.editDepthPaint":"Edit depth paint","light.brushHeight":"Brush height","light.normalY":"Normal Y","light.convention.opengl":"OpenGL (+Y up)","light.convention.directx":"DirectX (−Y down)","light.ambientAndRim":"Ambient and rim","light.ambient":"Ambient","light.rimIntensity":"Rim intensity","light.rimAngle":"Rim direction","light.specular":"Specular","light.torch":"Warm torch","light.moon":"Cool moonlight","light.selectTorch":"Select warm torch","light.selectMoon":"Select cool moonlight","light.color":"Light color","light.intensity":"Intensity","light.falloff":"Falloff radius","light.elevation":"Elevation","anim.timeline":"Timeline","anim.play":"Play","anim.pause":"Pause","anim.addFrame":"Add blank frame","anim.dupFrame":"Duplicate frame","anim.removeFrame":"Remove current frame","anim.selectFrameAria":"Select frame {n}","anim.moveEarlier":"Move earlier","anim.moveLater":"Move later","anim.fps":"Playback speed","anim.fpsUnit":" FPS","anim.playback":"Playback","anim.playback.loop":"Loop","anim.playback.pingpong":"Ping-pong","anim.onion":"Onion skin","anim.importPng":"Import PNG into frame","anim.procedural":"Procedural animation","anim.generator":"Generator","motion.idle":"Idle breathing","motion.walk":"Four-step walk","motion.bounce":"Squash & stretch","motion.slash":"Slash smear","motion.particles":"Floating embers","anim.generatorHint":"Generate a timeline from the center master. Undo restores the previous frames.","anim.generate":"Generate frames","layers.title":"Master layers","layers.ink":"Detail ink","layers.base":"Base pixels","layers.hide":"Hide {layer}","layers.show":"Show {layer}","layers.opacity":"Layer opacity","layers.perfect":"Pixel-perfect strokes","layers.importPng":"Import PNG into layer","layers.sceneryTitle":"Map scenery","layers.showScenery":"Show scene dressing","layers.sceneryHint":"Props and cliffs appear in the map preview and scene PNG.","palette.aria":"Project palette","palette.selectColor":"Select color {hex}","palette.colors":"Project colors","palette.foreground":"Foreground","palette.addColor":"Add to palette","palette.pngRef":"PNG reference","palette.targetSize":"Target palette size","palette.extractPng":"Extract palette from PNG","palette.downloadGpl":"Download GPL","palette.downloadHex":"Download HEX","palette.hueRamp":"Hue-shift ramp","palette.hueShift":"Hue shift","palette.useRamp":"Use ramp as palette","palette.passes":"Pixel passes","palette.passesHint":"Apply to the active layer or animation frame.","palette.floyd":"Floyd–Steinberg dither","palette.bayer":"Bayer ordered dither","palette.outline":"Outline in foreground color","palette.shade":"Auto-shade","export.targetLabel":"Export target","export.target.complete":"Complete bundle","export.target.godot":"Godot 4","export.target.tiled":"Tiled","export.target.unity":"Unity","export.target.atlas":"JSON atlas","export.currentArtwork":"Current artwork","export.downloadCanvasPng":"Download canvas PNG","export.currentHint":"Saves the current view at its native resolution.","export.engineBundle":"Game-engine bundle","export.bundleHint":"47 terrain sprites, six isometric forms, normal and height atlases, {frames} animation frames and engine metadata.","export.reviewExport":"Review export","export.backupTitle":"Project backup","export.downloadEditable":"Download editable project","modal.export":"Export artwork","modal.license":"Studio Pro","modal.new":"New project","modal.rename":"Project settings","modal.delete":"Delete project?","modal.shortcuts":"Keyboard shortcuts","modal.close":"Close dialog","modal.export.terrainTiles":"47 terrain tiles","modal.export.animFrames":"{count} animation frames","modal.export.fileTiles":"Tiles, normals and height PNGs","modal.export.fileIso":"Isometric sheet and normals","modal.export.fileAnim":"Animation sheet and JSON atlas","modal.export.fileMetaComplete":"Godot, Tiled and Unity resources","modal.export.fileMetaTarget":"{target} metadata","modal.export.canvasPng":"Canvas PNG","modal.export.downloadZip":"Download ZIP","modal.export.unlockPro":"Unlock Pro export","modal.export.sampleZip":"Download forest sample ZIP","modal.license.activatedFor":"Activated for {customer}.","modal.license.validThrough":"Valid through {date}","modal.license.lifetimeLicense":"Lifetime license","modal.license.remove":"Remove from this browser","modal.license.openExport":"Open export studio","modal.license.sub":"Export your artwork with complete terrain definitions, normal maps and sprite slices.","modal.license.lifetime":"Lifetime","modal.license.buyLifetime":"Buy lifetime","modal.license.perMo":" / mo","modal.license.monthly":"Monthly","modal.license.subscribe":"Subscribe","modal.license.keyLabel":"License key","modal.license.keyHint":"Paste the signed key supplied with your purchase.","modal.license.keyInvalid":"This key is invalid or expired. Check the complete key from your order.","modal.license.trySample":"Try sample ZIP","modal.license.activate":"Activate Pro","modal.new.nameLabel":"Project name","modal.new.defaultName":"Untitled terrain","modal.new.materialLabel":"Starting material","modal.new.blankCanvas":"Blank canvas","modal.new.sizeLabel":"Canvas size","modal.new.cancel":"Cancel","modal.new.create":"Create project","modal.rename.copy":"Save a copy","modal.rename.save":"Save name","modal.rename.backup":"Download editable backup","modal.delete.confirm":"Remove “{name}” from this browser? Download a backup first if you need to keep the project.","modal.delete.action":"Delete project","shortcut.grid":"Grid","shortcut.undo":"Undo","shortcut.redo":"Redo","shortcut.save":"Save","shortcut.pan":"Pan canvas","shortcut.panKey":"Space + drag","shortcut.erase":"Erase","shortcut.eraseKey":"Right drag","shortcut.zoom":"Zoom","shortcut.zoomKey":"Wheel","shortcut.play":"Play timeline","shortcut.paint":"Keyboard paint","shortcut.paintKey":"Arrows, Enter","library.title":"Project library","library.sub":"Artwork saved in this browser.","library.import":"Import project","library.new":"New project","library.starters":"Starter projects","library.saved":"Saved projects","library.deleteAria":"Delete {name}","library.empty":"Your first edit saves a project here. Open a starter or create a blank canvas.","product.heroTitleLine1":"Build worlds,","product.heroTitleLine2":"pixel by pixel.","product.heroSub":"Paint terrain, light sprites and export game-ready art in your browser.","product.openStudio":"Open studio","product.downloadSample":"Download sample pack","product.openStarter":"Open a starter project","product.freeTitle":"Free studio","product.freeBody":"Pixel editing, 47-tile synthesis, dynamic light, animation and local projects. Export your canvas as PNG.","product.startEditing":"Start editing","product.proTitle":"Studio Pro","product.proBody":"Export complete Godot, Unity and Tiled packs with isometric tiles, matching normals and sliced animations.","product.priceLifetime":"lifetime","product.priceMonthly":"monthly","product.proOptions":"Studio Pro options","confirm.unsavedLeave":"This project has unsaved edits. Leave without saving them?","toast.inspectMask":"Inspecting Blob mask 0x{hex}","toast.showLayerPass":"Show the active layer before applying a pass.","toast.showLayerPaint":"Show the active layer before painting.","toast.zipDownloaded":"ZIP bundle downloaded.","toast.pngDownloaded":"Canvas PNG downloaded.","toast.backupDownloaded":"Editable project downloaded.","toast.paletteDownloaded":"Palette downloaded.","toast.isoDownloaded":"Isometric bundle downloaded.","toast.proRemoved":"Pro key removed from this browser.","toast.proActivated":"Studio Pro activated.","toast.enterName":"Enter a project name.","toast.projectImported":"Project imported.","toast.pngImported":"PNG imported at pixel resolution.","toast.paletteExtracted":"Extracted {count} palette colors.","error.generic":"The operation could not be completed.","error.projectMissing":"This project is no longer saved in this browser.","error.storageUnavailable":"Storage is unavailable. Download an editable backup from Project settings.","error.importTooLarge":"Project exceeds the 5 MB import limit.","error.showLayerImport":"Show the active layer before importing artwork.","error.projectChangedImport":"The active project changed during import.","error.noVisiblePixels":"The reference PNG has no visible pixels."},bi={"app.title":"像素工坊 · Pixel Forge Studio","app.description":"离线优先像素美术工作室：绘制像素地形、生成 47-Tile 自动瓦片图集、制作精灵动画并导出游戏引擎资产。","brand.name":"像素工坊","brand.sub":"Pixel Forge","brand.aria":"像素工坊工作区","nav.aria":"主导航","nav.studio":"工作区","nav.projects":"项目库","nav.product":"产品介绍","header.shortcuts":"快捷键","header.proEdition":"Pro 专业版","header.freeEdition":"免费版","header.export":"导出","lang.switchAria":"切换界面语言为 English","lang.switchTitle":"切换至 English","pack.forest.name":"茂密森林草地","pack.forest.short":"森林草地","pack.dungeon.name":"地牢石砖","pack.dungeon.short":"地牢石砖","pack.cyber.name":"赛博霓虹金属","pack.cyber.short":"霓虹金属","pack.knight.name":"英雄骑士精灵","pack.knight.short":"英雄骑士","pack.kind.Terrain":"地形项目","pack.kind.Sprite":"精灵项目","pack.openTitle":"打开 {name}","doc.rename":"重命名项目","doc.copySuffix":" 副本","saved.starter":"内置示例项目","saved.saving":"正在保存…","saved.saved":"已保存至本地","saved.unsaved":"有未保存更改","saved.unavailable":"本地存储不可用","mode.aria":"工作室模式","mode.terrain":"地形","mode.light":"光照","mode.animation":"动画","view.aria":"画布视图","view.map":"地图沙盒","view.master":"母版绘制","view.atlas":"瓦片图集","view.iso":"2:1 等距","view.frame":"动画帧","view.lit":"光照预览","view.normal":"法线贴图","view.height":"高度图","view.depth":"深度绘制","action.undo":"撤销 (Ctrl+Z)","action.redo":"重做 (Ctrl+Shift+Z)","tool.aria":"绘图工具","tool.brush":"铅笔","tool.eraser":"橡皮擦","tool.fill":"油漆桶填充","tool.line":"直线","tool.ellipse":"椭圆","tool.pick":"吸管取色","tool.hand":"抓手平移","tool.foreground":"前景色","hint.map":"绘制单元格以自动拼接地形","hint.atlas":"点击任意瓦片查看其掩码","hint.lit":"拖动任意彩色光源调整打光","hint.iso":"选择等距形态在网格中预览","hint.surface":"检视生成的表面贴图","hint.depth":"使用灰度画笔绘制深度","hint.frame":"编辑当前精灵动画帧","hint.master":"绘制当前选中的母版图层","stage.aria.iso":"2:1 等距预览网格","stage.aria.lit":"光照预览画布。可拖动任意光源，或使用方向键与 Enter 定位选中光源。","stage.aria.canvas":"{view}像素画布。使用方向键移动光标，按 Enter 应用当前工具。","status.grid":"切换网格 (G)","status.zoomOut":"缩小","status.zoomIn":"放大","status.fit":"适配画布","shelf.title":"精选示例项目","shelf.openLibrary":"打开项目库","foot.localWorkspace":"本地离线工作区","foot.mask":"掩码 0x{hex}","foot.blobMask":"Blob 掩码 0x{hex}","foot.emptyCell":"空单元格","foot.mapCells":"{width} × {height} 地图网格","inspector.cap":"属性检查器","inspector.tabsAria":"检查器面板","tab.terrain":"47-Tile 自动瓦片","tab.light":"法线与光照","tab.animation":"精灵动画","tab.layers":"图层管理","tab.palette":"调色板与色相偏移","tab.export":"导出工作室","inspect.title.iso":"2:1 等距地形","inspect.title.blob":"47-Tile 自动瓦片","inspect.tag.neighbors":"8 邻域","terrain.masterSwatches":"母版样本","terrain.paintSwatchTitle":"绘制{name}母版","swatch.center":"中心","swatch.edge":"边缘","swatch.corner":"外角","swatch.inner":"内角","terrain.isoGrid":"2:1 等距网格","terrain.previewForm":"预览形态","iso.flat":"平地","iso.block":"崖壁方块","iso.ramp-ne":"斜坡 ↗","iso.ramp-se":"斜坡 ↘","iso.ramp-sw":"斜坡 ↙","iso.ramp-nw":"斜坡 ↖","terrain.cliffHeight":"崖壁高度","terrain.showDiamondEdges":"显示菱形网格线","terrain.downloadIsoBundle":"下载等距资产 ZIP","terrain.materialSettings":"材质参数","terrain.bevel":"倒角宽度","terrain.rounding":"圆角半径","terrain.overhang":"苔藓悬垂","terrain.noise":"像素噪点","terrain.edgeOutline":"边缘描边","terrain.tileAtlas":"47-Tile 图集","terrain.tileCount":"47 块瓦片","terrain.inspectAtlasAria":"查看全部 47 块生成的瓦片","light.surface":"表面与法线","light.previewAsset":"预览对象","light.target.master":"母版样本","light.target.tile":"选中 Blob 瓦片","light.target.atlas":"完整 47-Tile 图集","light.target.frame":"当前动画帧","light.neighborMask":"邻域掩码","light.heightSource":"高度来源","light.source.luminance":"亮度估算","light.source.distance":"Alpha 距离场","light.source.paint":"手绘灰度深度","light.gradientKernel":"梯度算子","light.normalStrength":"法线强度","light.distanceBevel":"距离倒角","light.editDepthPaint":"编辑深度贴图","light.brushHeight":"画笔高度","light.normalY":"法线 Y 轴约定","light.convention.opengl":"OpenGL (+Y 向上)","light.convention.directx":"DirectX (−Y 向下)","light.ambientAndRim":"环境光与轮廓光","light.ambient":"环境光","light.rimIntensity":"轮廓光强度","light.rimAngle":"轮廓光方向","light.specular":"高光强度","light.torch":"暖色火把光","light.moon":"冷色月光","light.selectTorch":"选中暖色火把光","light.selectMoon":"选中冷色月光","light.color":"光源颜色","light.intensity":"光照强度","light.falloff":"衰减半径","light.elevation":"光源高度","anim.timeline":"时间轴","anim.play":"播放","anim.pause":"暂停","anim.addFrame":"新增空白帧","anim.dupFrame":"复制当前帧","anim.removeFrame":"删除当前帧","anim.selectFrameAria":"选择第 {n} 帧","anim.moveEarlier":"前移一帧","anim.moveLater":"后移一帧","anim.fps":"播放帧率","anim.fpsUnit":" FPS","anim.playback":"播放模式","anim.playback.loop":"循环播放","anim.playback.pingpong":"往返播放 (Ping-pong)","anim.onion":"洋葱皮参考","anim.importPng":"导入 PNG 到当前帧","anim.procedural":"程序化动画生成","anim.generator":"动作预设","motion.idle":"待机呼吸","motion.walk":"四帧行走","motion.bounce":"挤压与拉伸","motion.slash":"挥砍残影","motion.particles":"飘浮火星","anim.generatorHint":"基于中心母版自动生成帧序列，随时可撤销恢复原帧。","anim.generate":"生成动画帧","layers.title":"母版图层","layers.ink":"细节描边层","layers.base":"基础像素层","layers.hide":"隐藏{layer}","layers.show":"显示{layer}","layers.opacity":"图层不透明度","layers.perfect":"像素完美笔触","layers.importPng":"导入 PNG 到图层","layers.sceneryTitle":"地图场景装饰","layers.showScenery":"显示场景点缀","layers.sceneryHint":"悬崖与装饰道具将呈现在地图预览与导出的场景 PNG 中。","palette.aria":"项目调色板","palette.selectColor":"选择颜色 {hex}","palette.colors":"项目调色板","palette.foreground":"前景色","palette.addColor":"加入调色板","palette.pngRef":"PNG 参考提取","palette.targetSize":"目标色数","palette.extractPng":"从 PNG 提取调色板","palette.downloadGpl":"下载 GPL","palette.downloadHex":"下载 HEX","palette.hueRamp":"色相偏移色阶","palette.hueShift":"色相偏移","palette.useRamp":"将色阶设为调色板","palette.passes":"像素滤镜处理","palette.passesHint":"作用于当前活动图层或动画帧。","palette.floyd":"Floyd–Steinberg 抖动","palette.bayer":"Bayer 有序抖动","palette.outline":"前景色自动描边","palette.shade":"自动明暗着色","export.targetLabel":"导出目标引擎","export.target.complete":"全引擎完整资产包","export.target.godot":"Godot 4","export.target.tiled":"Tiled","export.target.unity":"Unity","export.target.atlas":"JSON 图集","export.currentArtwork":"当前画面","export.downloadCanvasPng":"下载画布 PNG","export.currentHint":"按原生像素分辨率导出当前视图。","export.engineBundle":"游戏引擎资产包","export.bundleHint":"包含 47 块地形瓦片、6 种 2:1 等距形态、法线与高度图集、{frames} 帧精灵动画及引擎元数据。","export.reviewExport":"打开导出工作室","export.backupTitle":"项目备份","export.downloadEditable":"下载可编辑项目文件","modal.export":"导出作品","modal.license":"Studio Pro 授权","modal.new":"新建项目","modal.rename":"项目设置","modal.delete":"确认删除项目？","modal.shortcuts":"键盘快捷键","modal.close":"关闭弹窗","modal.export.terrainTiles":"47-Tile 地形瓦片","modal.export.animFrames":"{count} 帧动画","modal.export.fileTiles":"瓦片、法线与高度图 PNG","modal.export.fileIso":"2:1 等距图集与法线贴图","modal.export.fileAnim":"精灵动画图集与 JSON 描述","modal.export.fileMetaComplete":"Godot、Tiled 与 Unity 引擎资源","modal.export.fileMetaTarget":"{target} 引擎元数据","modal.export.canvasPng":"导出画布 PNG","modal.export.downloadZip":"下载 ZIP","modal.export.unlockPro":"解锁 Pro 导出","modal.export.sampleZip":"下载森林示例 ZIP","modal.license.activatedFor":"已为 {customer} 激活 Pro 专业版。","modal.license.validThrough":"有效期至 {date}","modal.license.lifetimeLicense":"永久授权","modal.license.remove":"从当前浏览器移除","modal.license.openExport":"打开导出工作室","modal.license.sub":"导出包含完整地形定义、法线贴图与精灵切片的引擎资产包。","modal.license.lifetime":"终身买断","modal.license.buyLifetime":"购买终身版","modal.license.perMo":" / 月","modal.license.monthly":"按月订阅","modal.license.subscribe":"立即订阅","modal.license.keyLabel":"授权密钥","modal.license.keyHint":"请粘贴订单附带的签名授权密钥。","modal.license.keyInvalid":"密钥无效或已过期，请核对订单中的完整密钥。","modal.license.trySample":"试用示例 ZIP","modal.license.activate":"激活 Pro","modal.new.nameLabel":"项目名称","modal.new.defaultName":"未命名地形","modal.new.materialLabel":"初始材质","modal.new.blankCanvas":"空白画布","modal.new.sizeLabel":"画布尺寸 (px)","modal.new.cancel":"取消","modal.new.create":"创建项目","modal.rename.copy":"另存为副本","modal.rename.save":"保存名称","modal.rename.backup":"下载可编辑备份 (.pforge)","modal.delete.confirm":"确定要从当前浏览器移除“{name}”吗？如需保留请先下载项目备份。","modal.delete.action":"删除项目","shortcut.grid":"显示/隐藏网格","shortcut.undo":"撤销","shortcut.redo":"重做","shortcut.save":"保存","shortcut.pan":"平移画布","shortcut.panKey":"Space + 拖动","shortcut.erase":"擦除","shortcut.eraseKey":"右键拖动","shortcut.zoom":"缩放画布","shortcut.zoomKey":"滚轮","shortcut.play":"播放/暂停时间轴","shortcut.paint":"键盘绘制","shortcut.paintKey":"方向键 / Enter","library.title":"项目库","library.sub":"保存在当前浏览器本地的像素作品。","library.import":"导入项目","library.new":"新建项目","library.starters":"精选示例项目","library.saved":"已保存项目","library.deleteAria":"删除 {name}","library.empty":"完成首次编辑后项目会自动保存在此处。你可以打开示例项目或新建空白画布。","product.heroTitleLine1":"一像素一格，","product.heroTitleLine2":"筑造你的世界。","product.heroSub":"直接在浏览器中绘制地形、为精灵实时打光并导出游戏引擎就绪资产。","product.openStudio":"进入工作室","product.downloadSample":"下载示例资产包","product.openStarter":"选择一个示例快速开始","product.freeTitle":"免费工作室","product.freeBody":"完整像素绘制、47-Tile 自动瓦片合成、动态多光源预览、精灵动画与本地项目库，支持导出画布 PNG。","product.startEditing":"开始创作","product.proTitle":"Studio Pro 专业版","product.proBody":"一键导出适配 Godot、Unity 与 Tiled 的完整资产包，含 2:1 等距瓦片、匹配法线贴图与切片动画。","product.priceLifetime":"终身","product.priceMonthly":"按月","product.proOptions":"查看 Pro 方案","confirm.unsavedLeave":"当前项目有未保存的编辑，确定不保存直接离开吗？","toast.inspectMask":"正在检视 Blob 掩码 0x{hex}","toast.showLayerPass":"应用像素滤镜前请先显示当前图层。","toast.showLayerPaint":"绘制前请先显示当前图层。","toast.zipDownloaded":"ZIP 资产包已下载。","toast.pngDownloaded":"画布 PNG 已下载。","toast.backupDownloaded":"可编辑项目文件已下载。","toast.paletteDownloaded":"调色板文件已下载。","toast.isoDownloaded":"2:1 等距资产包已下载。","toast.proRemoved":"已从当前浏览器移除 Pro 授权密钥。","toast.proActivated":"Studio Pro 专业版已激活。","toast.enterName":"请输入项目名称。","toast.projectImported":"项目已导入。","toast.pngImported":"已按像素分辨率导入 PNG。","toast.paletteExtracted":"已提取 {count} 种调色板颜色。","error.generic":"无法完成此操作。","error.projectMissing":"此项目已不再保存在当前浏览器中。","error.storageUnavailable":"本地存储不可用，请从“项目设置”下载可编辑备份。","error.importTooLarge":"项目文件超过 5 MB 导入上限。","error.showLayerImport":"导入图片前请先显示当前图层。","error.projectChangedImport":"导入过程中活动项目发生了切换。","error.noVisiblePixels":"参考 PNG 中没有可见像素。"},St={zh:bi,en:yi},pn={"Import a PNG up to 4096 × 4096 pixels and 16 MB.":"请导入不超过 4096 × 4096 像素且小于 16 MB 的 PNG 图片。","PNG data is corrupt or incomplete.":"PNG 数据已损坏或不完整。","Choose a PNG image.":"请选择有效的 PNG 图片文件。","This project changed in another tab. Save a copy to keep both versions.":"此项目已在其他标签页中修改。请另存为副本以保留两个版本。","This saved project changed. Reopen the library before deleting it.":"此已保存项目已发生变更，请重新打开项目库后再删除。","Project exceeds the 5 MB import limit.":"项目文件超过 5 MB 导入上限。","Unsupported project version.":"不支持的项目文件版本。","Damaged project pixel data.":"项目像素数据已损坏。","Truncated project pixel data.":"项目像素数据不完整。","Invalid project field.":"项目字段格式无效。","Project number is outside its allowed range.":"项目数值超出允许范围。","Invalid project switch.":"项目开关值无效。","Unrecognized project setting.":"无法识别的项目设置。","Invalid project name or identifier.":"项目名称或标识无效。","Invalid tilemap cell.":"地图网格数据无效。","A project supports 1–32 frames.":"单个项目支持 1–32 帧动画。","A palette supports 1–64 colors.":"调色板支持 1–64 种颜色。"};let he="zh";const xi=new Set;function st(n){if(!n)return null;const e=n.trim().toLowerCase();return e==="zh"||e==="zh-cn"||e==="zh-hans"?"zh":e==="en"||e==="en-us"||e==="en-gb"?"en":null}function Yn(){try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function ki(n){const e=typeof location<"u"?location.search:"";if(e){const r=st(new URLSearchParams(e).get("lang"));if(r)return r}const t=Yn();if(t)try{const r=st(t.getItem(Ut));if(r)return r}catch{}return"zh"}function Zn(n,e=typeof document<"u"?document:null){if(!e)return;e.documentElement&&(e.documentElement.lang=n==="zh"?"zh-CN":"en"),e.title=l("app.title",void 0,n);const t=e.querySelector?.('meta[name="description"]');t&&(t.content=l("app.description",void 0,n))}function Mi(n){return he=ki(),Zn(he,void 0),he}function $t(){return he}function Kn(n,e){const t=st(n)??"zh";if(he=t,e?.persist!==!1){const r=e&&"storage"in e?e.storage:Yn();if(r)try{r.setItem(Ut,t)}catch{}}Zn(t,e&&"doc"in e?e.doc:void 0);for(const r of xi)r(t);return t}function Si(n){return Kn(he==="zh"?"en":"zh",n)}function l(n,e,t=he){const r=St[t][n]??St.en[n];return e?r.replace(/\{(\w+)\}/g,(i,a)=>a in e?String(e[a]):`{${a}}`):r}function Xn(n=he){return n==="zh"?"zh-CN":"en-US"}function ze(n,e=he){const t=ct[n.pack].name,r=St.zh[`pack.${n.pack}.name`];return n.name===t||n.name===r?l(`pack.${n.pack}.name`,void 0,e):n.name}function $i(n,e=he){return n instanceof Error?e==="zh"&&n.message in pn?pn[n.message]:n.message:l("error.generic",void 0,e)}class Ci{constructor(e,t){this.host=e,this.viewport=t;const r=t.canvas;r.addEventListener("pointerdown",i=>this.down(i)),r.addEventListener("pointermove",i=>this.move(i)),r.addEventListener("pointerup",i=>this.end(i,!1)),r.addEventListener("pointercancel",i=>this.end(i,!0)),r.addEventListener("lostpointercapture",i=>this.end(i,!0)),r.addEventListener("pointerleave",()=>{this.gesture||(e.cursor=null,e.updateCoords(),t.request())}),r.addEventListener("contextmenu",i=>i.preventDefault()),r.addEventListener("wheel",i=>{i.preventDefault(),e.zoom(i.deltaY<0?1.15:1/1.15)},{passive:!1}),r.addEventListener("keydown",i=>this.key(i))}host;viewport;gesture=null;get image(){return this.host.graphics.source(this.host.state)}setCursor(e){this.host.cursor=e,this.host.updateCoords()}cell(e){const t=this.host.state.view==="map"?this.host.project.base.center.width:1;return{x:Math.floor(e.x/t),y:Math.floor(e.y/t)}}target(){const e=this.host,t=e.project,r=e.state;if(r.view==="map"){const i=new L(t.map.width,t.map.height);return t.map.cells.forEach((a,o)=>{a&&i.set(o%i.width,Math.floor(o/i.width),4294967295)}),i}return r.view==="depth"?t.depth:r.view==="frame"?t.frames[r.frame]:t[r.layer][r.swatch]}sync(e){const t=this.host;if(t.state.view==="map"){const r=e.target;t.project.map.cells.forEach((i,a)=>t.project.map.cells[a]=r.data[a*4+3]>0?1:0),t.graphics.mapChanged()}else t.graphics.clear();this.viewport.invalidate()}down(e){if(this.gesture||e.button>2)return;const t=this.viewport.canvas,r=this.viewport.point(e.clientX,e.clientY);e.preventDefault(),t.focus({preventScroll:!0});const i=e.button===1||this.host.space||this.host.state.tool==="hand";this.begin(r,e.pointerId,e.button===2,i,{x:e.clientX,y:e.clientY}),this.gesture&&t.setPointerCapture(e.pointerId)}begin(e,t,r,i,a){const o=this.host,s=o.state;if(i){this.gesture={id:t,type:"pan",start:a,previous:a,tool:"hand",points:[],color:0};return}if(!this.image.inside(e.x,e.y))return;if(this.setCursor(e),s.view==="lit"){const[c,g]=$e(o.project.light),{width:m,height:v}=o.graphics.surface(s).albedo,y=({x:P,y:I})=>Math.hypot(e.x-P*(m-1),e.y-I*(v-1)),b=y(c),k=y(g),C=t<0||Math.abs(b-k)<.5?s.activeLight:b<k?0:1,x=C===0?c:g;s.activeLight=C,this.gesture={id:t,type:"light",start:e,previous:e,tool:"hand",points:[],color:0,lightIndex:C,oldLight:{x:x.x,y:x.y}},this.moveLight(e,C);return}if(s.view==="normal"||s.view==="height"||s.view==="iso")return;if(s.view==="atlas"){const c=o.project.base.center.width,g=c+2,m=Math.floor(e.y/g)*8+Math.floor(e.x/g);m<47&&e.x%g<c&&e.y%g<c&&o.selectTile(m);return}if(s.tool==="pick"&&!r){const c=this.image.get(e.x,e.y);s.view==="depth"?s.depthValue=c>>>24:c&255&&(s.ink=c),s.tool="brush",o.render();return}if(s.view==="master"&&!o.project.layers[s.layer].visible){o.toast(l("toast.showLayerPaint"));return}s.view==="frame"&&o.pause();const d=this.cell(e),f=this.target(),h=r?"eraser":s.tool,p=h==="eraser"?0:s.view==="map"?4294967295:s.view==="depth"?V(s.depthValue,s.depthValue,s.depthValue):s.ink,u={id:t,type:"draw",start:d,previous:d,original:f.clone(),target:f,tool:h,points:[],color:p};this.gesture=u,this.apply(u,d)}moveLight(e,t){const r=this.host,i=r.graphics.surface(r.state).albedo,a=$e(r.project.light)[t];a.x=_(e.x/Math.max(1,i.width-1)),a.y=_(e.y/Math.max(1,i.height-1)),this.viewport.request()}apply(e,t){const r=e.target,i={x:_(t.x,0,r.width-1),y:_(t.y,0,r.height-1)};if(e.tool==="fill")e.points.length||(ar(r,e.start,e.color),e.points.push(e.start));else if(e.tool==="line"||e.tool==="ellipse")r.data.set(e.original.data),e.tool==="line"?re(r,e.start,i,e.color):ie(r,e.start,i,e.color);else{vn(e.previous,i,(o,s)=>{const d=e.points.at(-1);(d?.x!==o||d.y!==s)&&e.points.push({x:o,y:s})}),r.data.set(e.original.data);const a=this.host.state.perfect&&this.host.state.view!=="map"?or(e.points):e.points;for(const o of a)r.set(o.x,o.y,e.color)}e.previous=i,this.sync(e)}move(e){const t=this.gesture;if(t&&e.pointerId!==t.id)return;const r=this.viewport.point(e.clientX,e.clientY);if(t?.type==="pan"){this.host.camera.panX+=e.clientX-t.previous.x,this.host.camera.panY+=e.clientY-t.previous.y,t.previous={x:e.clientX,y:e.clientY},this.viewport.request();return}this.setCursor(r),t?.type==="draw"?this.apply(t,this.cell(r)):t?.type==="light"?this.moveLight(r,t.lightIndex):this.viewport.request()}end(e,t){if(this.gesture?.id!==e.pointerId)return;!t&&this.gesture.type==="draw"&&this.apply(this.gesture,this.cell(this.viewport.point(e.clientX,e.clientY)));const r=this.gesture.type==="pan";this.finish(t),r||this.host.render()}finish(e){const t=this.gesture;t&&(this.gesture=null,e&&t.type==="draw"&&(t.target.data.set(t.original.data),this.sync(t)),e&&t.type==="light"&&Object.assign($e(this.host.project.light)[t.lightIndex],t.oldLight),!e&&t.type!=="pan"&&this.host.commit())}key(e){if(e.ctrlKey||e.metaKey||e.altKey)return;const t=this.host,r=t.state.view==="map"?t.project.base.center.width:1,i=$e(t.project.light)[t.state.activeLight],a=t.cursor??(t.state.view==="lit"?{x:Math.round(i.x*(this.image.width-1)),y:Math.round(i.y*(this.image.height-1))}:{x:Math.floor(this.image.width/2),y:Math.floor(this.image.height/2)}),s={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];s?(e.preventDefault(),this.setCursor({x:_(a.x+s[0]*r,0,this.image.width-1),y:_(a.y+s[1]*r,0,this.image.height-1)}),this.viewport.request()):e.key==="Enter"&&(e.preventDefault(),this.begin(a,-1,e.shiftKey,!1,a),this.finish(!1),t.render(),this.viewport.canvas.ownerDocument.querySelector("#stage")?.focus())}}function Pi(n,e){const t=n.base.center.width;return It(n.map,Math.floor(e.x/t),Math.floor(e.y/t))}const Wn=16777216,un=4096,Ct="Import a PNG up to 4096 × 4096 pixels and 16 MB.",J="PNG data is corrupt or incomplete.",ji=new Map([[0,[1,2,4,8,16]],[2,[8,16]],[3,[1,2,4,8]],[4,[8,16]],[6,[8,16]]]),Ii=[1,0,3,1,2,0,4],Ei=[[0,0,8,8],[4,0,8,8],[0,4,4,8],[2,0,4,4],[0,2,2,4],[1,0,2,2],[0,1,1,2]];function Ai(n){if(n.length>Wn)throw new Error(Ct);if(!Hn.every((u,c)=>u===n[c]))throw new Error("Choose a PNG image.");const e=new DataView(n.buffer,n.byteOffset,n.byteLength);let t=0,r=0,i=-1,a=0,o=!1,s=!1,d=0,f=0,h=!1,p=0;for(let u=8;u+12<=n.length;){const c=e.getUint32(u),g=u+c+8;if(g+4>n.length)throw new Error(J);const m=String.fromCharCode(...n.subarray(u+4,u+8));if(!/^[A-Za-z]{2}[A-Z][A-Za-z]$/.test(m)||Nt(n.subarray(u+4,g))!==e.getUint32(g))throw new Error(J);const v=u+8;if(u===8){if(m!=="IHDR"||c!==13)throw new Error(J);if(t=e.getUint32(v),r=e.getUint32(v+4),!t||!r||t>un||r>un)throw new Error(Ct);if(a=n[v+8],i=n[v+9],!ji.get(i)?.includes(a)||n[v+10]!==0||n[v+11]!==0||n[v+12]>1)throw new Error(J);o=n[v+12]===1}else if(m==="PLTE"){if(s||d||i===0||i===4||!c||c%3||c>3*(i===3?2**a:256))throw new Error(J);s=!0}else if(m==="IDAT"){if(h||i===3&&!s)throw new Error(J);d||=u,f=g+4,p+=c}else if(m==="IEND"){if(!p||c||g+4!==n.length)throw new Error(J);const y=Ii[i]*a,k=(o?Ei:[[0,0,1,1]]).flatMap(([C,x,P,I])=>{const j=Math.ceil((t-C)/P),S=Math.ceil((r-x)/I);return j>0&&S>0?[{rows:S,stride:1+Math.ceil(j*y/8)}]:[]});return{width:t,height:r,bytes:n,data:e,dataStart:d,dataEnd:f,scanlines:k}}else if(m[0]===m[0].toUpperCase())throw new Error(J);d&&m!=="IDAT"&&(h=!0),u=g+4}throw new Error(J)}function*Li({bytes:n,data:e,dataStart:t,dataEnd:r}){for(let a=t;a<r;){const o=a+8+e.getUint32(a);for(let s=a+8;s<o;s+=16384)yield n.subarray(s,Math.min(s+16384,o));a=o+4}}async function Ti(n){const{scanlines:e}=n,t=Li(n),i=new ReadableStream({pull(d){const f=t.next();f.done?d.close():d.enqueue(f.value)}}).pipeThrough(new DecompressionStream("deflate")).getReader();let a=0,o=0,s=0;try{for(;;){const{done:d,value:f}=await i.read();if(d)break;for(;s<f.length;){const h=e[a];if(!h||f[s]>4)throw new Error(J);s+=h.stride,++o===h.rows&&(o=0,a++)}s-=f.length}if(a!==e.length||s!==0)throw new Error(J)}finally{await i.cancel().catch(()=>{}),i.releaseLock()}}async function fn(n,e){if(n.size>Wn)throw new Error(Ct);const t=Ai(new Uint8Array(await n.arrayBuffer()));let r;try{await Ti(t),r=await createImageBitmap(n,{imageOrientation:"none"})}catch{throw new Error(J)}try{if(r.width!==t.width||r.height!==t.height)throw new Error(J);const i=e===void 0?1:Math.min(1,e/r.width,e/r.height),a=Math.max(1,Math.round(r.width*i)),o=Math.max(1,Math.round(r.height*i)),s=document.createElement("canvas");s.width=e??a,s.height=e??o;const d=s.getContext("2d",{willReadFrequently:!0});return d.imageSmoothingEnabled=!1,d.drawImage(r,Math.floor((s.width-a)/2),Math.floor((s.height-o)/2),a,o),new L(s.width,s.height,d.getImageData(0,0,s.width,s.height).data)}finally{r.close()}}const Di=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-box"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
  <path d="m3.3 7 8.7 5 8.7-5" />
  <path d="M12 22V12" />
</svg>
`,Fi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-brush"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
  <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
</svg>
`,zi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,Ni=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,Ui=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,Bi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,Ri=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
</svg>
`,Gi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-clapperboard"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
  <path d="m6.2 5.3 3.1 3.9" />
  <path d="m12.4 3.4 3.1 4" />
  <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
</svg>
`,Hi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,Oi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-cpu"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="16" x="4" y="4" rx="2" />
  <rect width="6" height="6" x="9" y="9" rx="1" />
  <path d="M15 2v2" />
  <path d="M15 20v2" />
  <path d="M2 15h2" />
  <path d="M2 9h2" />
  <path d="M20 15h2" />
  <path d="M20 9h2" />
  <path d="M9 2v2" />
  <path d="M9 20v2" />
</svg>
`,qi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <polyline points="7 10 12 15 17 10" />
  <line x1="12" x2="12" y1="15" y2="3" />
</svg>
`,_i=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-eraser"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
  <path d="M22 21H7" />
  <path d="m5 11 9 9" />
</svg>
`,Vi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,Yi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`,Zi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-film"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M7 3v18" />
  <path d="M3 7.5h4" />
  <path d="M3 12h18" />
  <path d="M3 16.5h4" />
  <path d="M17 3v18" />
  <path d="M17 7.5h4" />
  <path d="M17 16.5h4" />
</svg>
`,Ki=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-focus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="3" />
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
</svg>
`,Xi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-folder-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
</svg>
`,Wi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-frame"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="22" x2="2" y1="6" y2="6" />
  <line x1="22" x2="2" y1="18" y2="18" />
  <line x1="6" x2="6" y1="2" y2="22" />
  <line x1="18" x2="18" y1="2" y2="22" />
</svg>
`,Ji=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-gem"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 3h12l4 6-10 13L2 9Z" />
  <path d="M11 3 8 9l4 13 4-13-3-6" />
  <path d="M2 9h20" />
</svg>
`,Qi=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-grid-2x2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18" />
  <path d="M3 12h18" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
</svg>
`,ea=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-grid-3x3"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
  <path d="M3 15h18" />
  <path d="M9 3v18" />
  <path d="M15 3v18" />
</svg>
`,ta=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-hand"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
  <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
  <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
</svg>
`,na=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-hard-drive"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="22" x2="2" y1="12" y2="12" />
  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  <line x1="6" x2="6.01" y1="16" y2="16" />
  <line x1="10" x2="10.01" y1="16" y2="16" />
</svg>
`,ra=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-image"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  <circle cx="9" cy="9" r="2" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
</svg>
`,ia=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-key-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,aa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-keyboard"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 8h.01" />
  <path d="M12 12h.01" />
  <path d="M14 8h.01" />
  <path d="M16 12h.01" />
  <path d="M18 8h.01" />
  <path d="M6 8h.01" />
  <path d="M7 16h10" />
  <path d="M8 12h.01" />
  <rect width="20" height="16" x="2" y="4" rx="2" />
</svg>
`,oa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-layers"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
</svg>
`,sa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`,la=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-mountain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
</svg>
`,ca=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-mouse-pointer-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
</svg>
`,ha=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-package-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22v-9" />
  <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" />
  <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" />
  <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z" />
</svg>
`,da=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-paint-bucket"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" />
  <path d="m5 2 5 5" />
  <path d="M2 13h15" />
  <path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z" />
</svg>
`,pa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-palette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
</svg>
`,ua=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-pause"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="4" width="4" height="16" rx="1" />
  <rect x="6" y="4" width="4" height="16" rx="1" />
</svg>
`,fa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,ga=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-pipette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m2 22 1-1h3l9-9" />
  <path d="M3 21v-3l9-9" />
  <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
</svg>
`,ma=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polygon points="6 3 20 12 6 21 6 3" />
</svg>
`,wa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,va=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-redo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 14 5-5-5-5" />
  <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" />
</svg>
`,ya=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-settings-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 7h-9" />
  <path d="M14 17H5" />
  <circle cx="17" cy="17" r="3" />
  <circle cx="7" cy="7" r="3" />
</svg>
`,ba=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-slash"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 2 2 22" />
</svg>
`,xa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-sliders-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="21" x2="14" y1="4" y2="4" />
  <line x1="10" x2="3" y1="4" y2="4" />
  <line x1="21" x2="12" y1="12" y2="12" />
  <line x1="8" x2="3" y1="12" y2="12" />
  <line x1="21" x2="16" y1="20" y2="20" />
  <line x1="12" x2="3" y1="20" y2="20" />
  <line x1="14" x2="14" y1="2" y2="6" />
  <line x1="8" x2="8" y1="10" y2="14" />
  <line x1="16" x2="16" y1="18" y2="22" />
</svg>
`,ka=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  <path d="M20 3v4" />
  <path d="M22 5h-4" />
  <path d="M4 17v2" />
  <path d="M5 18H3" />
</svg>
`,Ma=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`,Sa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-swatch-book"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" />
  <path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7" />
  <path d="M 7 17h.01" />
  <path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8" />
</svg>
`,$a=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-sword"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
  <line x1="13" x2="19" y1="19" y2="13" />
  <line x1="16" x2="20" y1="16" y2="20" />
  <line x1="19" x2="21" y1="21" y2="19" />
</svg>
`,Ca=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 6h18" />
  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  <line x1="10" x2="10" y1="11" y2="17" />
  <line x1="14" x2="14" y1="11" y2="17" />
</svg>
`,Pa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-tree-pine"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z" />
  <path d="M12 22v-3" />
</svg>
`,ja=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`,Ia=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <polyline points="17 8 12 3 7 8" />
  <line x1="12" x2="12" y1="3" y2="15" />
</svg>
`,Ea=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-wand-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
  <path d="m14 7 3 3" />
  <path d="M5 6v4" />
  <path d="M19 14v4" />
  <path d="M10 2v2" />
  <path d="M7 8H3" />
  <path d="M21 16h-4" />
  <path d="M11 3H9" />
</svg>
`,Aa=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,La={box:Di,brush:Fi,check:zi,"chevron-down":Ni,"chevron-left":Ui,"chevron-right":Bi,circle:Ri,clapperboard:Gi,copy:Hi,cpu:Oi,download:qi,eraser:_i,eye:Vi,"eye-off":Yi,film:Zi,focus:Ki,"folder-open":Xi,frame:Wi,gem:Ji,"grid-2x2":Qi,"grid-3x3":ea,hand:ta,"hard-drive":na,image:ra,"key-round":ia,keyboard:aa,layers:oa,minus:sa,mountain:la,"mouse-pointer-2":ca,"package-open":ha,"paint-bucket":da,palette:pa,pause:ua,pencil:fa,pipette:ga,play:ma,plus:wa,"redo-2":va,"settings-2":ya,slash:ba,"sliders-horizontal":xa,sparkles:ka,sun:Ma,"swatch-book":Sa,sword:$a,"trash-2":Ca,"tree-pine":Pa,"undo-2":ja,upload:Ia,"wand-sparkles":Ea,x:Aa},Z=n=>La[n].replace("<svg",'<svg aria-hidden="true" focusable="false"'),w=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");function M(n,e,t={}){return`<button type="button" data-action="${w(n)}" class="btn ${t.style??""} ${t.short?"icon-btn":""} ${t.active?"is-active":""}" ${t.active!==void 0?`aria-pressed="${t.active}"`:""} title="${w(t.title??e)}" ${t.disabled?"disabled":""} aria-label="${w(e)}">${t.icon?Z(t.icon):""}${t.short?"":`<span>${w(e)}</span>`}</button>`}function O(n,e,t,r,i,a=1,o=""){return`<label class="slider-row"><span>${w(e)}</span><output data-value="${n}">${t}${o}</output><input type="range" data-setting="${n}" aria-label="${w(e)}" min="${r}" max="${i}" step="${a}" value="${t}" data-unit="${o}"></label>`}function Ze(n,e,t){return`<label class="toggle-row"><span>${w(e)}</span><input data-setting="${n}" type="checkbox" ${t?"checked":""}><i aria-hidden="true"></i></label>`}function ce(n,e,t,r){return`<label class="form-field"><span>${w(e)}</span><select data-setting="${n}">${t.map(([i,a])=>`<option value="${w(i)}" ${i===r?"selected":""}>${w(a)}</option>`).join("")}</select></label>`}const Bt={forest:"tree-pine",dungeon:"gem",cyber:"cpu",knight:"sword"};function Rt(n){return`<div class="gallery">${lt.map(e=>`<button type="button" class="pack-card ${e===n?"chosen":""}" data-action="starter:${e}" title="${w(l("pack.openTitle",{name:l(`pack.${e}.name`)}))}"><canvas data-print="${e}" aria-hidden="true"></canvas><span class="pack-caption">${Z(Bt[e])}<span>${w(l(`pack.${e}.short`))}</span>${e===n?Z("check"):""}</span></button>`).join("")}</div>`}const Jn=["terrain","light","animation","layers","palette","export"],Gt=["brush","eraser","fill","line","ellipse","pick","hand"],Ht={brush:["Pencil","pencil","B"],eraser:["Eraser","eraser","E"],fill:["Flood fill","paint-bucket","F"],line:["Line","slash","L"],ellipse:["Ellipse","circle","O"],pick:["Eyedropper","pipette","I"],hand:["Pan","hand","H"]},Qn={terrain:["Auto-tile","grid-2x2"],light:["Lighting","sun"],animation:["Animation","clapperboard"],layers:["Layers","layers"],palette:["Palette","palette"],export:["Export studio","package-open"]};function Ta(n,e,t=$t()){const r=`<img src="./forge.svg" alt="" width="29" height="29"><strong>${w(l("brand.name",void 0,t))}</strong><span class="brand-studio">${w(l("brand.sub",void 0,t))}</span>`;return`<header class="app-header"><div class="top-inner"><button class="brand" data-action="page:studio" aria-label="${w(l("brand.aria",void 0,t))}">${r}</button>
    <nav class="top-nav" aria-label="${w(l("nav.aria",void 0,t))}">${["studio","projects","product"].map(i=>M("page:"+i,l(`nav.${i}`,void 0,t),{active:n===i,style:"nav-link"})).join("")}</nav>
    <div class="top-actions">${M("shortcuts",l("header.shortcuts",void 0,t),{icon:"keyboard",short:!0,style:"subtle desktop-only"})}
    <button type="button" class="btn lang-toggle" data-action="lang-toggle" data-lang-toggle data-lang="${t}" aria-label="${w(l("lang.switchAria",void 0,t))}" title="${w(l("lang.switchTitle",void 0,t))}"><span class="lang-opt ${t==="zh"?"is-current":""}">中文</span><span class="lang-sep" aria-hidden="true">/</span><span class="lang-opt ${t==="en"?"is-current":""}">EN</span></button>
    ${M("license",l(e?"header.proEdition":"header.freeEdition",void 0,t),{icon:e?"sparkles":"key-round",style:"edition"})}
    ${M("export-modal",l("header.export",void 0,t),{icon:"download",style:"primary"})}</div></div></header>`}const Da={map:"mountain",master:"pencil",atlas:"grid-3x3",iso:"box",lit:"sun",normal:"box",height:"layers",depth:"pencil",frame:"film"};function er(n){return l(`view.${n}`)}function Fa(n){return(["lit","normal","height","depth"].includes(n.view)?["lit","normal","height","depth"]:n.view==="frame"?["frame","master"]:["map","master","atlas","iso"]).map(t=>M("view:"+t,er(t),{icon:Da[t],active:n.view===t,style:"view-tab"})).join("")}function gn(n,e){return`<div class="color-strip" aria-label="${w(l("palette.aria"))}">${n.map(t=>`<button class="chip ${t===e?"chosen":""}" data-action="color:${t}" style="--chip:${ae(t)}" aria-label="${w(l("palette.selectColor",{hex:ae(t)}))}" title="${ae(t)}"></button>`).join("")}</div>`}function za({state:n,project:e}){return`<section class="section"><h3>${w(l("palette.colors"))}</h3>${gn(e.palette,n.ink)}
  <label class="color-input">${w(l("palette.foreground"))} <span>${ae(n.ink)}</span><input type="color" data-setting="ink" value="${ae(n.ink)}"></label>
  ${M("add-color",l("palette.addColor"),{icon:"plus",disabled:e.palette.includes(n.ink)||e.palette.length>=64})}</section>
  <section class="section"><h3>${w(l("palette.pngRef"))}</h3>
  ${ce("paletteSize",l("palette.targetSize"),bn.map(t=>[String(t),String(t)]),String(n.paletteSize))}
  ${M("palette-reference",l("palette.extractPng"),{icon:"upload"})}
  <div class="row">${M("palette:gpl",l("palette.downloadGpl"))}${M("palette:hex",l("palette.downloadHex"))}</div></section>
  <section class="section"><h3>${w(l("palette.hueRamp"))}</h3>${O("hue",l("palette.hueShift"),n.hue,-90,90,1,"°")}
  ${gn(xn([n.ink],7,n.hue)[0],n.ink)}${M("use-ramp",l("palette.useRamp"),{icon:"swatch-book"})}</section>
  <section class="section"><h3>${w(l("palette.passes"))}</h3><p class="hint">${w(l("palette.passesHint"))}</p><div class="stack">
  ${M("pass:floyd",l("palette.floyd"))}${M("pass:bayer",l("palette.bayer"))}${M("pass:outline",l("palette.outline"))}${M("pass:shade",l("palette.shade"))}</div></section>`}function Na({project:n,state:e}){return`<section class="section"><div class="section-head"><h3>${w(l("terrain.masterSwatches"))}</h3><span class="measure">${n.base.center.width} px</span></div><div class="swatch-grid">
  ${jt.map(t=>{const r=l(`swatch.${t}`);return`<button type="button" class="swatch ${t===e.swatch?"chosen":""}" data-action="swatch:${t}" title="${w(l("terrain.paintSwatchTitle",{name:r}))}"><span class="swatch-pic"><canvas data-swatch="${t}"></canvas></span><span>${w(r)}</span></button>`}).join("")}</div></section>
  ${e.view==="iso"?`<section class="section"><div class="section-head"><h3>${w(l("terrain.isoGrid"))}</h3><span class="measure">32 × 16 px</span></div>
  ${ce("isoKind",l("terrain.previewForm"),Pe.map(t=>[t,l(`iso.${t}`)]),e.isoKind)}
  ${O("cliffHeight",l("terrain.cliffHeight"),n.cliffHeight,8,24,1," px")}
  ${Ze("isoGrid",l("terrain.showDiamondEdges"),e.grid)}
  ${M("iso-export",l("terrain.downloadIsoBundle"),{icon:"download"})}</section>`:""}
  <section class="section"><div class="section-head"><h3>${w(l("terrain.materialSettings"))}</h3>${Z("settings-2")}</div>
  ${O("bevel",l("terrain.bevel"),n.material.bevel,0,10,1," px")}${O("rounding",l("terrain.rounding"),n.material.rounding,1,16,1," px")}
  ${O("overhang",l("terrain.overhang"),n.material.overhang,0,8,1," px")}${O("noise",l("terrain.noise"),n.material.noise,0,100,1,"%")}
  ${Ze("outline",l("terrain.edgeOutline"),n.material.outline)}</section>
  <section class="section"><div class="section-head"><h3>${w(l("terrain.tileAtlas"))}</h3><span class="measure">${w(l("terrain.tileCount"))}</span></div>
  <button class="atlas-link" data-action="view:atlas" aria-label="${w(l("terrain.inspectAtlasAria"))}"><canvas data-atlas></canvas></button></section>`}function mn(n,e,t){const r=l(t===0?"light.torch":"light.moon"),i=l(t===0?"light.selectTorch":"light.selectMoon"),a=t===0?"torch":"moon";return`<section class="section"><div class="section-head"><h3>${w(r)}</h3>${M("light:"+t,i,{icon:"sun",short:!0,active:e})}</div>
  <label class="color-input">${w(l("light.color"))} <input type="color" data-setting="${a}:color" value="${ae(n.color)}"></label>
  ${O(a+":intensity",l("light.intensity"),Math.round(n.intensity*100),0,200,1,"%")}
  ${O(a+":falloff",l("light.falloff"),Math.round(n.falloff*100),10,300,1,"%")}
  ${O(a+":z",l("light.elevation"),Math.round(n.z*100),2,300,1,"%")}</section>`}function Ua({project:n,state:e}){return`<section class="section"><h3>${w(l("light.surface"))}</h3>
  ${ce("lightTarget",l("light.previewAsset"),[["master",l("light.target.master")],["tile",l("light.target.tile")],["atlas",l("light.target.atlas")],["frame",l("light.target.frame")]],e.lightTarget)}
  ${e.lightTarget==="tile"?ce("selectedTile",l("light.neighborMask"),de.map((t,r)=>[String(r),"0x"+t.toString(16).padStart(2,"0").toUpperCase()]),String(e.tile)):""}
  ${ce("source",l("light.heightSource"),[["luminance",l("light.source.luminance")],["distance",l("light.source.distance")],["paint",l("light.source.paint")]],n.normal.source)}
  ${ce("kernel",l("light.gradientKernel"),[["sobel","Sobel"],["scharr","Scharr"]],n.normal.kernel)}
  ${O("strength",l("light.normalStrength"),n.normal.strength,0,32,.5)}
  ${n.normal.source==="distance"?O("normalBevel",l("light.distanceBevel"),n.normal.bevel,1,32,1," px"):""}
  ${n.normal.source==="paint"?M("view:depth",l("light.editDepthPaint"),{icon:"pencil"}):""}
  ${e.view==="depth"?O("depthValue",l("light.brushHeight"),e.depthValue,0,255):""}
  ${ce("normalConvention",l("light.normalY"),[["opengl",l("light.convention.opengl")],["directx",l("light.convention.directx")]],Ce(n.normal.invertY))}</section>
  <section class="section"><h3>${w(l("light.ambientAndRim"))}</h3>
  ${O("ambient",l("light.ambient"),Math.round(n.light.ambient*100),0,100,1,"%")}
  ${O("rimIntensity",l("light.rimIntensity"),Math.round(n.light.rim.intensity*100),0,200,1,"%")}
  ${O("rimAngle",l("light.rimAngle"),n.light.rim.angle,0,360,1,"°")}
  ${O("specular",l("light.specular"),Math.round(n.light.specular*100),0,200,1,"%")}</section>
  ${mn(n.light,e.activeLight===0,0)}${mn(n.light.moon,e.activeLight===1,1)}`}function Ba({project:n,state:e}){return`<section class="section"><h3>${w(l("anim.timeline"))}</h3><div class="timeline-tools">
  ${M("play",l(e.playing?"anim.pause":"anim.play"),{icon:e.playing?"pause":"play",style:"play-btn"})}<span data-frame-number class="measure">${e.frame+1} / ${n.frames.length}</span>
  ${M("frame-add",l("anim.addFrame"),{icon:"plus",short:!0,disabled:n.frames.length>=32})}${M("frame-dup",l("anim.dupFrame"),{icon:"copy",short:!0,disabled:n.frames.length>=32})}
  ${M("frame-remove",l("anim.removeFrame"),{icon:"trash-2",short:!0,disabled:n.frames.length<=1})}</div>
  <div class="timeline">${n.frames.map((t,r)=>`<button data-action="frame:${r}" class="frame-btn ${e.frame===r?"chosen":""}" aria-label="${w(l("anim.selectFrameAria",{n:r+1}))}"><canvas data-frame="${r}"></canvas><span>${r+1}</span></button>`).join("")}</div>
  <div class="row">${M("frame-left",l("anim.moveEarlier"),{icon:"chevron-left",disabled:e.frame===0})}${M("frame-right",l("anim.moveLater"),{icon:"chevron-right",disabled:e.frame===n.frames.length-1})}</div>
  ${O("fps",l("anim.fps"),n.fps,1,30,1,l("anim.fpsUnit"))}${ce("playback",l("anim.playback"),[["loop",l("anim.playback.loop")],["ping-pong",l("anim.playback.pingpong")]],n.playback)}
  ${Ze("onion",l("anim.onion"),e.onion)}${M("import-png",l("anim.importPng"),{icon:"upload"})}</section>
  <section class="section"><h3>${w(l("anim.procedural"))}</h3>${ce("motion",l("anim.generator"),kn.map(t=>[t,l(`motion.${t}`)]),e.generator)}
  <p class="hint">${w(l("anim.generatorHint"))}</p>${M("generate",l("anim.generate"),{icon:"wand-sparkles"})}</section>`}function Ra({project:n,state:e}){return`<section class="section"><h3>${w(l("layers.title"))}</h3><div class="layer-list">
  ${["ink","base"].map(t=>{const r=l(`layers.${t}`);return`<div class="layer-line ${e.layer===t?"chosen":""}">${M("layer:"+t,r,{icon:t==="ink"?"pencil":"layers",active:t===e.layer})}
  ${M("visible:"+t,l(n.layers[t].visible?"layers.hide":"layers.show",{layer:r}),{icon:n.layers[t].visible?"eye":"eye-off",short:!0})}</div>`}).join("")}</div>
  ${O("opacity",l("layers.opacity"),Math.round(n.layers[e.layer].opacity*100),0,100,1,"%")}${Ze("perfect",l("layers.perfect"),e.perfect)}${M("import-png",l("layers.importPng"),{icon:"upload"})}</section>
  <section class="section"><h3>${w(l("layers.sceneryTitle"))}</h3>${Ze("scenery",l("layers.showScenery"),n.scenery)}<p class="hint">${w(l("layers.sceneryHint"))}</p></section>`}function tr(n){return ce("target",l("export.targetLabel"),gi.map(e=>[e,l(`export.target.${e}`)]),n.target)}function Ga({project:n,state:e}){return`<section class="section"><h3>${w(l("export.currentArtwork"))}</h3>${M("png",l("export.downloadCanvasPng"),{icon:"image"})}
  <p class="hint">${w(l("export.currentHint"))}</p></section><section class="section"><h3>${w(l("export.engineBundle"))}</h3>${tr(e)}
  <p class="hint">${w(l("export.bundleHint",{frames:n.frames.length}))}</p>
  ${M("export-modal",l("export.reviewExport"),{icon:"package-open"})}</section>
  <section class="section"><h3>${w(l("export.backupTitle"))}</h3>${M("backup",l("export.downloadEditable"),{icon:"download"})}</section>`}function Ha(n){const e=n.state,t={terrain:Na,light:Ua,animation:Ba,layers:Ra,palette:za,export:Ga}[e.tab](n),r=e.view==="iso"&&e.tab==="terrain"?l("inspect.title.iso"):e.tab==="terrain"?l("inspect.title.blob"):l(`tab.${e.tab}`);return`<aside class="inspector"><div class="panel-cap"><span>${Z("sliders-horizontal")}${w(l("inspector.cap"))}</span></div>
  <nav class="inspect-tabs" aria-label="${w(l("inspector.tabsAria"))}">${Jn.map(i=>M("tab:"+i,l(`tab.${i}`),{icon:Qn[i][1],active:i===e.tab,short:!0})).join("")}</nav>
  <div class="inspector-scroll"><div class="inspect-title"><h2>${w(r)}</h2>${e.tab==="terrain"&&e.view!=="iso"?`<span class="mini-tag">${w(l("inspect.tag.neighbors"))}</span>`:""}</div>${t}</div></aside>`}function Oa(n){const e=n.project,t=n.state,r=e.base.center.width,i=t.tab==="animation"||t.view==="frame"?"animation":["lit","normal","height","depth"].includes(t.view)?"light":"terrain",a=t.view==="map"?l("hint.map"):t.view==="atlas"?l("hint.atlas"):t.view==="lit"?l("hint.lit"):t.view==="iso"?l("hint.iso"):t.view==="normal"||t.view==="height"?l("hint.surface"):t.view==="depth"?l("hint.depth"):t.view==="frame"?l("hint.frame"):l("hint.master"),o=t.view==="iso"?l("stage.aria.iso"):t.view==="lit"?l("stage.aria.lit"):l("stage.aria.canvas",{view:er(t.view)});return`<main class="workspace">
    <div class="doc-bar"><div class="doc-id"><div class="doc-title"><h1>${w(ze(e))}</h1>${M("rename",l("doc.rename"),{icon:"chevron-down",short:!0,style:"subtle"})}</div>
    <div class="doc-meta"><span>${Z(Bt[e.pack])}${w(l(`pack.kind.${ct[e.pack].kind}`))}</span><i></i><span>${r} × ${r} px</span><i></i><span>${Z("hard-drive")}<span data-saved data-saved-state="${t.saved}">${w(l(`saved.${t.saved}`))}</span></span></div></div>
    <nav class="mode-bar" aria-label="${w(l("mode.aria"))}">${["terrain","light","animation"].map(s=>M("mode:"+s,l(`mode.${s}`),{icon:Qn[s][1],active:i===s})).join("")}</nav></div>
    <div class="studio-grid"><div class="work-column"><section class="editor-panel"><div class="canvas-bar"><nav aria-label="${w(l("view.aria"))}">${Fa(t)}</nav><div class="canvas-actions">
    ${M("undo",l("action.undo"),{icon:"undo-2",short:!0,disabled:!n.canUndo})}${M("redo",l("action.redo"),{icon:"redo-2",short:!0,disabled:!n.canRedo})}</div></div>
    <div class="work-surface"><div class="tool-rail" role="toolbar" aria-label="${w(l("tool.aria"))}">${Gt.map(s=>{const[,d,f]=Ht[s],h=l(`tool.${s}`);return M("tool:"+s,h,{icon:d,short:!0,active:t.tool===s,title:`${h} (${f})`})}).join("")}
    <span class="rail-divider"></span><label title="${w(l("tool.foreground"))}" class="rail-color" style="--chip:${ae(t.ink)}"><input type="color" data-setting="ink" aria-label="${w(l("tool.foreground"))}" value="${ae(t.ink)}"></label></div>
    <div class="board"><canvas id="stage" tabindex="0" aria-label="${w(o)}" class="tool-${t.tool}"></canvas></div></div>
    <div class="canvas-status"><div class="status-hint">${Z(t.view==="lit"?"sun":"mouse-pointer-2")}<span>${w(a)}</span></div><span class="measure coords" data-coords>—, —</span><div class="zoom-tools">
    ${M("grid",l("status.grid"),{icon:"grid-3x3",active:t.grid,short:!0})}${M("zoom-out",l("status.zoomOut"),{icon:"minus",short:!0})}<span class="measure" data-zoom>100%</span>
    ${M("zoom-in",l("status.zoomIn"),{icon:"plus",short:!0})}${M("fit",l("status.fit"),{icon:"focus",short:!0})}</div></div></section>
    <section class="starter-shelf"><div class="shelf-head"><h2>${w(l("shelf.title"))}</h2>${M("page:projects",l("shelf.openLibrary"),{icon:"folder-open",style:"text-action"})}</div>${Rt(e.pack)}</section></div>
    ${Ha(n)}</div><footer class="workspace-foot"><span>${Z("hard-drive")}${w(l("foot.localWorkspace"))}</span><span data-foot>${w(t.view==="atlas"?l("foot.mask",{hex:de[t.tile].toString(16).padStart(2,"0").toUpperCase()}):l("foot.mapCells",{width:e.map.width,height:e.map.height}))}</span></footer></main>`}function qa(n,e){const t=Xn();return`<main class="library-page"><div class="page-title"><div><h1>${w(l("library.title"))}</h1><p class="sub">${w(l("library.sub"))}</p></div><div class="row">${M("import",l("library.import"),{icon:"upload"})}${M("new",l("library.new"),{icon:"plus",style:"primary"})}</div></div>
  <section class="library-section"><h2>${w(l("library.starters"))}</h2>${Rt()}</section><section class="library-section"><h2>${w(l("library.saved"))}</h2>
  ${e?`<p class="error">${w(e)}</p>`:""}
  ${n.length?`<div class="saved-list">${n.map(r=>{const i=ze(r);return`<div class="saved-row"><button class="saved-name" data-action="open:${w(r.id)}">${Z(Bt[r.pack])}<span>${w(i)}</span></button><time>${w(new Date(r.modified).toLocaleDateString(t))}</time>${M("delete:"+r.id,l("library.deleteAria",{name:i}),{icon:"trash-2",short:!0})}</div>`}).join("")}</div>`:`<p class="empty">${w(l("library.empty"))}</p>`}</section></main>`}function _a(){return`<main class="product-page"><section class="product-hero"><div class="hero-text"><h1>${w(l("product.heroTitleLine1"))}<br>${w(l("product.heroTitleLine2"))}</h1><p>${w(l("product.heroSub"))}</p><div class="row">${M("page:studio",l("product.openStudio"),{icon:"pencil",style:"primary"})}${M("sample",l("product.downloadSample"),{icon:"download"})}</div></div><div class="hero-art"><canvas data-hero></canvas></div></section>
  <section class="product-shelf"><div class="shelf-head"><h2>${w(l("product.openStarter"))}</h2></div>${Rt()}</section><section class="offers"><div><h2>${w(l("product.freeTitle"))}</h2><p>${w(l("product.freeBody"))}</p>${M("page:studio",l("product.startEditing"),{icon:"pencil"})}</div>
  <div><h2>${w(l("product.proTitle"))}</h2><p>${w(l("product.proBody"))}</p><p class="price">$29 <small>${w(l("product.priceLifetime"))}</small> &nbsp; / &nbsp; $9 <small>${w(l("product.priceMonthly"))}</small></p>${M("license",l("product.proOptions"),{icon:"key-round"})}</div></section></main>`}function Va(n,e,t,r,i){const a=l(`modal.${n}`);let o="";if(n==="export")o=`<div class="export-preview"><canvas data-export-preview></canvas><div><strong>${w(ze(e))}</strong><span>${w(l("modal.export.terrainTiles"))}</span><span>${w(l("modal.export.animFrames",{count:e.frames.length}))}</span></div></div>
    ${tr(t)}<div class="file-list"><span>${Z("grid-3x3")}${w(l("modal.export.fileTiles"))}</span><span>${Z("box")}${w(l("modal.export.fileIso"))}</span><span>${Z("film")}${w(l("modal.export.fileAnim"))}</span>
    <span>${Z("package-open")}${w(t.target==="complete"?l("modal.export.fileMetaComplete"):l("modal.export.fileMetaTarget",{target:l(`export.target.${t.target}`)}))}</span></div>
    <div class="dialog-actions">${M("png",l("modal.export.canvasPng"),{icon:"image"})}${M("download-pack",l(t.pro?"modal.export.downloadZip":"modal.export.unlockPro"),{icon:t.pro?"download":"key-round",style:"primary"})}</div>
    <div class="dialog-foot">${M("sample",l("modal.export.sampleZip"),{icon:"download",style:"text-action"})}</div>`;else if(n==="license"){const s=Qt("lifetime"),d=Qt("monthly");o=r?`<p class="sub">${w(l("modal.license.activatedFor",{customer:r.customer}))}</p><div class="license-info">${Z("key-round")}${w(r.expires?l("modal.license.validThrough",{date:new Date(r.expires).toLocaleDateString(Xn())}):l("modal.license.lifetimeLicense"))}</div>
      <div class="dialog-actions">${M("deactivate",l("modal.license.remove"))}${M("export-modal",l("modal.license.openExport"),{icon:"package-open",style:"primary"})}</div>`:`<p class="sub">${w(l("modal.license.sub"))}</p>
      <div class="plan-prices"><div><strong>$29</strong><span>${w(l("modal.license.lifetime"))}</span>${s?`<a class="checkout" href="${w(s)}" target="_blank" rel="noopener">${w(l("modal.license.buyLifetime"))}</a>`:""}</div>
      <div><strong>$9<small>${w(l("modal.license.perMo"))}</small></strong><span>${w(l("modal.license.monthly"))}</span>${d?`<a class="checkout" href="${w(d)}" target="_blank" rel="noopener">${w(l("modal.license.subscribe"))}</a>`:""}</div></div>
      <form data-form="license"><label class="form-field"><span>${w(l("modal.license.keyLabel"))}</span><textarea name="key" required rows="3" maxlength="4096" spellcheck="false" autocapitalize="off"></textarea></label>
      <p class="hint" data-form-note>${w(l("modal.license.keyHint"))}</p>
      <div class="dialog-actions">${M("sample",l("modal.license.trySample"),{icon:"download"})}<button class="btn primary" type="submit">${w(l("modal.license.activate"))}</button></div></form>`}else n==="new"?o=`<form data-form="new"><label class="form-field"><span>${w(l("modal.new.nameLabel"))}</span><input name="name" value="${w(l("modal.new.defaultName"))}" required maxlength="80"></label>
    <label class="form-field"><span>${w(l("modal.new.materialLabel"))}</span><select name="pack"><option value="blank">${w(l("modal.new.blankCanvas"))}</option>${lt.map(s=>`<option value="${s}">${w(l(`pack.${s}.name`))}</option>`).join("")}</select></label>
    <label class="form-field" data-size-field><span>${w(l("modal.new.sizeLabel"))}</span><select name="size"><option>16</option><option selected>32</option><option>64</option></select></label>
    <div class="dialog-actions">${M("close",l("modal.new.cancel"))}<button class="btn primary" type="submit">${w(l("modal.new.create"))}</button></div></form>`:n==="rename"?o=`<form data-form="rename"><label class="form-field"><span>${w(l("modal.new.nameLabel"))}</span><input name="name" required maxlength="80" value="${w(ze(e))}"></label>
    <div class="dialog-actions">${M("copy-project",l("modal.rename.copy"),{icon:"copy"})}<button class="btn primary" type="submit">${w(l("modal.rename.save"))}</button></div></form>
    <div class="dialog-foot">${M("backup",l("modal.rename.backup"),{icon:"download",style:"text-action"})}</div>`:n==="delete"?o=`<p class="sub">${w(l("modal.delete.confirm",{name:i}))}</p>
    <div class="dialog-actions">${M("close",l("modal.new.cancel"))}${M("confirm-delete",l("modal.delete.action"),{icon:"trash-2",style:"danger"})}</div>`:o=`<dl class="shortcuts">${[...Gt.map(s=>[l(`tool.${s}`),Ht[s][2]]),[l("shortcut.grid"),"G"],[l("shortcut.undo"),"Ctrl / ⌘ Z"],[l("shortcut.redo"),"Ctrl / ⌘ Shift Z"],[l("shortcut.save"),"Ctrl / ⌘ S"],[l("shortcut.pan"),l("shortcut.panKey")],[l("shortcut.erase"),l("shortcut.eraseKey")],[l("shortcut.zoom"),l("shortcut.zoomKey")],[l("shortcut.play"),"Space"],[l("shortcut.paint"),l("shortcut.paintKey")]].map(([s,d])=>`<div><dt>${w(s)}</dt><dd><kbd>${w(d)}</kbd></dd></div>`).join("")}</dl>`;return`<div class="dialog-head"><h2 id="dialog-title">${w(a)}</h2>${M("close",l("modal.close"),{icon:"x",short:!0})}</div><div class="dialog-body">${o}</div>`}const Je="pixelforge:last",vt="pixelforge:license",wn=n=>{try{return localStorage.getItem(n)}catch{return null}},Re=(n,e)=>{try{localStorage.setItem(n,e)}catch{}},ke=n=>$i(n),Ge=n=>n.normalize("NFKC").replace(/[^\p{L}\p{N}_-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,80)||"pixel-forge";function He(n,e,t){const r=typeof e=="string"?e:new Uint8Array(e),i=URL.createObjectURL(new Blob([r],{type:t})),a=document.createElement("a");a.href=i,a.download=n,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),2e4)}class Ya{constructor(e){this.root=e,Mi();try{this.store=new Rr(localStorage);const t=wn(Je),r=t?this.store.load(t):null;r&&this.replace(r.project,r.revision)}catch(t){this.storageError=t,this.state.saved="unavailable"}this.readRoute(),this.render(),window.addEventListener("storage",t=>{if(t.key!==Ut)return;const r=st(t.newValue);r&&r!==$t()&&(Kn(r,{persist:!1}),this.render())}),e.addEventListener("click",t=>{const r=t.target.closest("[data-action]");r?.dataset.action&&this.dispatch(r.dataset.action).catch(i=>this.toast(ke(i)))}),e.addEventListener("input",t=>this.setting(t,!1)),e.addEventListener("change",t=>this.setting(t,!0)),e.addEventListener("submit",t=>{t.preventDefault(),this.submit(t.target).catch(r=>this.toast(ke(r)))}),window.addEventListener("hashchange",()=>{this.pause(),this.readRoute(),this.close(),this.render()}),window.addEventListener("keydown",t=>this.shortcut(t)),window.addEventListener("keyup",t=>{t.code==="Space"&&(this.space=!1)}),window.addEventListener("blur",()=>this.space=!1),window.addEventListener("beforeunload",t=>{this.unsaved&&(t.preventDefault(),t.returnValue="")}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state.playing&&(this.pause(),this.render())}),this.checkLicense().then(()=>{this.state.pro&&this.render()})}root;project=Me("forest");state={tab:"terrain",view:"map",swatch:"center",frame:0,tile:46,onion:!1,playing:!1,lightTarget:"master",isoKind:"block",paletteSize:8,activeLight:0,layer:"base",tool:"brush",ink:$("bfd579"),perfect:!0,grid:!1,hue:32,depthValue:180,target:"complete",generator:"idle",pro:!1,saved:"starter"};graphics=new dn(()=>this.project);camera={zoom:1,panX:0,panY:0};cursor=null;space=!1;history=new Vt(Se(this.project));page="studio";store=null;writes={revision:null,pending:Promise.resolve(),latest:0};unsaved=!1;viewport;modal=null;deleting=null;entitlement=null;token=wn(vt)??"";prints=new Map;playbackRaf=0;toastTimer=0;storageError=null;hero;readRoute(){const[e,t]=location.hash.slice(1).split("/");this.page=e==="projects"||e==="product"?e:"studio",this.page==="studio"&&Jn.includes(t)&&this.setTab(t)}route(){const e="#"+(this.page==="studio"?"studio/"+this.state.tab:this.page);location.hash!==e&&history.pushState(null,"",e)}replace(e,t){this.pause(),this.project=e,this.writes={revision:t,pending:Promise.resolve(),latest:0},this.unsaved=!1,this.history=new Vt(Se(e)),this.graphics.clear(),this.resetCamera(),Object.assign(this.state,{swatch:"center",frame:0,tile:46,tool:"brush",layer:"base",generator:e.motion,isoKind:"block",activeLight:0,ink:e.palette.at(-3)??e.palette[0],saved:t?"saved":"starter",tab:e.pack==="knight"?"animation":"terrain",view:e.pack==="knight"?"frame":"map"}),this.cursor=null}canLeave(){return!this.unsaved||confirm(l("confirm.unsavedLeave"))}openProject(e,t){if(!this.canLeave())return;const r=this.store?.load(e);if(!r&&!t)throw new Error(l("error.projectMissing"));this.replace(r?.project??Me(t),r?.revision??null),this.page="studio",r&&Re(Je,e),this.close(),this.route(),this.render()}updateSavedLabel(){const e=this.root.querySelector("[data-saved]");e&&(e.textContent=l(`saved.${this.state.saved}`),e.dataset.savedState=this.state.saved)}save(e=Se(this.project)){const{id:t,name:r,pack:i}=this.project,a=this.writes,o=++a.latest;this.unsaved=!0,this.state.saved="saving",this.updateSavedLabel(),a.pending=a.pending.then(async()=>{if(o===a.latest){if(!this.store)throw new Error(l("error.storageUnavailable"));a.revision=await Xt(t,()=>this.store.saveDocument({id:t,name:r,pack:i},e,a.revision)),this.writes===a&&o===a.latest&&(this.unsaved=!1,this.storageError=null,this.state.saved="saved",Re(Je,t))}}).catch(s=>{this.writes===a&&(this.unsaved=!0,this.storageError=s,this.state.saved="unsaved",this.toast(ke(s)))}).finally(()=>{this.updateSavedLabel()})}commit(){const e=Se(this.project);this.history.push(e)&&this.save(e)}restore(e){(e?!this.history.canRedo:!this.history.canUndo)||(this.pause(),this.project=nt(e?this.history.redo():this.history.undo()),this.graphics.clear(),this.state.frame=Math.min(this.state.frame,this.project.frames.length-1),this.save(),this.render())}resetCamera(){Object.assign(this.camera,{zoom:1,panX:0,panY:0})}zoom(e){this.camera.zoom=_(this.camera.zoom*e,.2,16),this.viewport?.request()}setView(e){this.pause(),this.state.view=e,this.cursor=null,this.resetCamera(),e==="depth"&&(this.project.normal.source="paint")}setTab(e){this.state.tab=e,e==="light"?["lit","height","depth","normal"].includes(this.state.view)||this.setView("lit"):e==="animation"?this.setView("frame"):e==="terrain"?["map","master","atlas","iso"].includes(this.state.view)||this.setView("map"):e==="layers"?this.setView("master"):e==="palette"&&!["frame","master"].includes(this.state.view)&&this.setView("master")}switchView(e){this.setView(e),["normal","height","lit","depth"].includes(e)&&(this.state.tab="light"),e==="frame"&&(this.state.tab="animation"),(e==="map"||e==="atlas"||e==="iso")&&(this.state.tab="terrain"),e==="master"&&this.state.tab==="animation"&&(this.state.tab="layers"),e==="depth"&&this.commit(),this.route(),this.render()}selectTile(e){this.state.tile=e,this.state.lightTarget="tile",this.state.tab="light",this.setView("lit"),this.route(),this.render(),this.toast(l("toast.inspectMask",{hex:de[e].toString(16).toUpperCase().padStart(2,"0")}))}updateCoords(){const e=this.root.querySelector("[data-coords]"),t=this.cursor;if(e&&(e.textContent=t?`${t.x}, ${t.y}`:"—, —"),t&&this.state.view==="map"){const r=Pi(this.project,t),i=this.root.querySelector("[data-foot]");i&&(i.textContent=r<0?l("foot.emptyCell"):l("foot.blobMask",{hex:de[r].toString(16).padStart(2,"0").toUpperCase()}))}}imageCanvases(){for(const t of this.root.querySelectorAll("canvas[data-print]")){const r=t.dataset.print;let i=this.prints.get(r);i||(i=Nr(r,Sn(r).center),this.prints.set(r,i)),De(t,i)}for(const t of this.root.querySelectorAll("canvas[data-swatch]"))De(t,this.graphics.colors[t.dataset.swatch]);for(const t of this.root.querySelectorAll("canvas[data-frame]"))De(t,this.project.frames[Number(t.dataset.frame)]);for(const t of this.root.querySelectorAll("canvas[data-atlas],canvas[data-export-preview]"))De(t,this.graphics.atlas);const e=this.root.querySelector("[data-hero]");if(e){if(!this.hero){const t=Me("forest");this.hero=new dn(()=>t).map}De(e,this.hero)}}render(){const e=document.activeElement,t=e?.dataset.action,r=e?.dataset.setting,i=this.root.querySelector(".inspector-scroll")?.scrollTop??0,a=this.root.dataset.tab;this.viewport?.dispose(),this.viewport=void 0;let o=[];if(this.page==="projects")try{o=this.store?.list()??[]}catch(u){this.storageError=u}const s={project:this.project,state:this.state,canUndo:this.history.canUndo,canRedo:this.history.canRedo},d=this.storageError?ke(this.storageError):null,f=this.page==="studio"?Oa(s):this.page==="product"?_a():qa(o,d);this.root.innerHTML=Ta(this.page,this.state.pro,$t())+f+'<dialog id="modal" aria-labelledby="dialog-title"></dialog><div id="toast" role="status" aria-live="polite"></div><input hidden type="file" data-file accept=".pforge,.json,application/json"><input hidden type="file" data-png accept="image/png"><input hidden type="file" data-reference accept="image/png">',this.root.dataset.tab=this.state.tab;const h=this.root.querySelector("#stage");h&&(this.viewport=new vi(h,()=>({image:this.graphics.source(this.state),size:this.project.base.center.width,grid:this.state.grid,view:this.state.view,camera:this.camera,cursor:this.cursor,lights:$e(this.project.light),activeLight:this.state.activeLight}),u=>{const c=this.root.querySelector("[data-zoom]");c&&(c.textContent=u+"%")}),new Ci(this,this.viewport),this.updateCoords());const p=this.root.querySelector(".inspector-scroll");if(p&&a===this.state.tab&&(p.scrollTop=i),this.modal&&this.showModal(),this.imageCanvases(),!this.modal){const u=r?`[data-setting="${CSS.escape(r)}"]`:t?`[data-action="${CSS.escape(t)}"]`:e?.id==="stage"?"#stage":"";u&&this.root.querySelector(u)?.focus({preventScroll:!0})}d&&this.unsaved&&this.toast(d)}toast(e){const t=this.root.querySelector("#toast");t&&(t.textContent=e,t.classList.add("visible"),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>t.classList.remove("visible"),3800))}dialog(){return this.root.querySelector("#modal")}showModal(){if(!this.modal)return;const e=this.dialog();e.innerHTML=Va(this.modal,this.project,this.state,this.entitlement,this.deleting?ze(this.deleting):""),e.open||e.showModal(),e.oncancel=()=>{this.modal=null},e.onclick=t=>{if(t.target===e){const r=e.getBoundingClientRect();(t.clientX<r.left||t.clientX>r.right||t.clientY<r.top||t.clientY>r.bottom)&&this.close()}},e.querySelector('input[name="name"],textarea[name="key"]')?.focus(),this.imageCanvases()}openModal(e){this.state.playing&&(this.pause(),this.render()),this.modal=e,this.showModal()}close(){this.modal=null;const e=this.root.querySelector("#modal");e?.open&&e.close()}pause(){this.state.playing=!1,cancelAnimationFrame(this.playbackRaf)}play(){if(this.state.playing){this.pause(),this.render();return}this.state.view="frame",this.state.playing=!0,this.render();const e=performance.now(),t=this.state.frame,r=i=>{if(!this.state.playing)return;const a=this.project,o=gr(t+Math.floor((i-e)*a.fps/1e3),a.frames.length,a.playback);if(o!==this.state.frame){this.state.frame=o,this.viewport?.request(),this.root.querySelectorAll(".frame-btn").forEach((d,f)=>d.classList.toggle("chosen",f===o));const s=this.root.querySelector("[data-frame-number]");s&&(s.textContent=o+1+" / "+a.frames.length)}this.playbackRaf=requestAnimationFrame(r)};this.playbackRaf=requestAnimationFrame(r)}changeFrame(e){this.pause();const t=this.project,r=this.state,i=r.frame,a=t.frames;if(e==="add"||e==="dup"){if(a.length>=32)return;a.splice(i+1,0,e==="dup"?a[i].clone():new L(t.base.center.width,t.base.center.height)),r.frame++}else if(e==="remove"){if(a.length<2)return;a.splice(i,1),r.frame=Math.min(i,a.length-1)}else{const o=i+(e==="left"?-1:1);if(o<0||o>=a.length)return;[a[i],a[o]]=[a[o],a[i]],r.frame=o}this.graphics.normalsChanged(),this.commit(),this.render()}pass(e){const t=this.state,r=this.project,i=t.view==="frame";if(!i&&(this.setView("master"),!r.layers[t.layer].visible)){this.toast(l("toast.showLayerPass"));return}const a=i?r.frames[t.frame]:r[t.layer][t.swatch],o=e==="outline"?sr(a,t.ink):e==="shade"?lr(a):hr(a,r.palette,e==="floyd"?"floyd":"bayer");i?r.frames[t.frame]=o:r[t.layer][t.swatch]=o,this.graphics.clear(),this.commit(),this.render()}async checkLicense(){return this.entitlement=this.token?await Jt(this.token):null,this.state.pro=!!this.entitlement,this.state.pro}async exportPack(e){if(!e&&!await this.checkLicense()){this.openModal("license");return}const t=e?Me("forest"):this.project,r=e?"complete":this.state.target;He(Ge(t.name)+(e?"-sample":"-"+r)+".zip",an(wi(t,r,e?{}:{swatch:this.state.swatch})),"application/zip"),this.close(),this.toast(l("toast.zipDownloaded"))}exportPng(){const e=this.state,t=e.view==="atlas"?ne(this.graphics.tiles,8):e.view==="frame"?this.project.frames[e.frame]:this.graphics.source(e);He(Ge(this.project.name)+"-"+e.view+".png",fe(t),"image/png"),this.close(),this.toast(l("toast.pngDownloaded"))}backup(){He(Ge(this.project.name)+".pforge",Se(this.project),"application/json"),this.toast(l("toast.backupDownloaded"))}async dispatch(e){const t=e.indexOf(":"),r=t<0?e:e.slice(0,t),i=t<0?"":e.slice(t+1),a=this.state,o=this.project;switch(["starter","open","copy-project","confirm-delete","page"].includes(r)&&await this.writes.pending,r){case"lang-toggle":Si(),this.render();return;case"page":this.pause(),this.page=i,this.close(),this.route(),this.render();return;case"new":case"rename":case"shortcuts":case"license":this.openModal(r);return;case"export-modal":this.openModal("export");return;case"close":this.close();return;case"starter":this.openProject("starter-"+i,i);return;case"open":this.openProject(i);return;case"import":this.root.querySelector("[data-file]")?.click();return;case"import-png":this.pause(),this.root.querySelector("[data-png]")?.click();return;case"palette-reference":this.root.querySelector("[data-reference]")?.click();return;case"delete":this.deleting=this.store?.list().find(s=>s.id===i)??null,this.deleting&&this.openModal("delete");return;case"confirm-delete":if(this.deleting){const s=this.deleting;await Xt(s.id,()=>this.store?.remove(s.id,s.revision)),o.id===s.id&&(this.replace(Me("forest"),null),Re(Je,"")),this.deleting=null}this.close(),this.render();return;case"copy-project":{const s=this.dialog().querySelector('input[name="name"]')?.value.trim()||ze(o),d=nt(Se(o)),f=l("doc.copySuffix");d.id=qe(),d.name=s.slice(0,80-f.length)+f,this.replace(d,null),this.save(),this.close(),this.render();return}case"tab":case"mode":this.pause(),this.setTab(i),this.route(),this.render();return;case"view":this.switchView(i);return;case"swatch":a.swatch=i,this.switchView(a.view==="iso"?"iso":"master");return;case"light":a.activeLight=i==="1"?1:0,this.cursor=null,this.render();return;case"tool":a.tool=i,this.render();return;case"color":a.ink=Number(i),this.render();return;case"layer":a.layer=i,this.switchView("master");return;case"visible":{const s=o.layers[i];s.visible=!s.visible,this.graphics.clear(),this.commit(),this.render();return}case"undo":this.restore(!1);return;case"redo":this.restore(!0);return;case"zoom-in":this.zoom(1.25);return;case"zoom-out":this.zoom(.8);return;case"fit":this.resetCamera(),this.viewport?.request();return;case"grid":a.grid=!a.grid,this.render();return;case"add-color":!o.palette.includes(a.ink)&&o.palette.length<64&&o.palette.push(a.ink),this.commit(),this.render();return;case"use-ramp":o.palette=xn([a.ink],7,a.hue)[0],this.commit(),this.render();return;case"palette":(i==="gpl"||i==="hex")&&(He(Ge(o.name)+"."+i,i==="gpl"?fr(o.palette,o.name):ur(o.palette),"text/plain"),this.toast(l("toast.paletteDownloaded")));return;case"pass":this.pass(i);return;case"frame":this.pause(),a.frame=Number(i),this.switchView("frame");return;case"play":this.play();return;case"frame-add":case"frame-dup":case"frame-remove":case"frame-left":case"frame-right":this.changeFrame(r.slice(6));return;case"generate":this.pause(),o.motion=a.generator,o.frames=rt(this.graphics.colors.center,o.motion),a.frame=0,a.view="frame",this.graphics.normalsChanged(),this.commit(),this.render();return;case"png":this.exportPng();return;case"download-pack":await this.exportPack(!1);return;case"iso-export":if(!await this.checkLicense()){this.openModal("license");return}He(Ge(o.name)+"-isometric.zip",an(mi(o,{swatch:a.swatch})),"application/zip"),this.toast(l("toast.isoDownloaded"));return;case"sample":await this.exportPack(!0);return;case"backup":this.backup();return;case"deactivate":this.token="",Re(vt,""),await this.checkLicense(),this.close(),this.render(),this.toast(l("toast.proRemoved"));return}}async submit(e){const t=new FormData(e),r=String(t.get("name")??"").trim().slice(0,80);if(e.dataset.form==="license"){const i=String(t.get("key")??"").trim(),a=await Jt(i);if(!a){const o=e.querySelector("[data-form-note]");o.classList.add("error"),o.textContent=l("modal.license.keyInvalid");return}this.token=i,this.entitlement=a,this.state.pro=!0,Re(vt,i),this.modal="export",this.render(),this.toast(l("toast.proActivated"));return}if(!r){this.toast(l("toast.enterName"));return}if(e.dataset.form==="rename")this.project.name=r,this.commit();else if(e.dataset.form==="new"){if(await this.writes.pending,!this.canLeave())return;const i=String(t.get("pack")),a=i==="blank"?Gr("forest",r,Number(t.get("size"))):Me(i,qe(),r);this.replace(a,null),i==="blank"&&this.setView("master"),this.save(),this.page="studio",this.route()}this.close(),this.render()}async importFile(e){if(e.size>5e6)throw new Error(l("error.importTooLarge"));const t=nt(await e.text());await this.writes.pending,this.canLeave()&&(t.id=qe(),this.replace(t,null),this.save(),this.page="studio",this.route(),this.render(),this.toast(l("toast.projectImported")))}async placePng(e){const t=this.project,{view:r,frame:i,layer:a,swatch:o}=this.state;if(r!=="frame"&&!t.layers[a].visible)throw new Error(l("error.showLayerImport"));const s=await fn(e,t.base.center.width);if(this.project!==t)throw new Error(l("error.projectChangedImport"));r==="frame"?t.frames[i]=s:t[a][o]=s,this.graphics.clear(),this.commit(),this.render(),this.toast(l("toast.pngImported"))}async referencePalette(e){const t=this.project,r=this.state.paletteSize,i=pr(await fn(e),r);if(this.project!==t)throw new Error(l("error.projectChangedImport"));if(!i.length)throw new Error(l("error.noVisiblePixels"));t.palette=i,this.state.ink=i[0],this.commit(),this.render(),this.toast(l("toast.paletteExtracted",{count:i.length}))}setting(e,t){const r=e.target;if(t&&r instanceof HTMLInputElement&&r.hasAttribute("data-png")){const c=r.files?.[0];c&&this.placePng(c).catch(g=>this.toast(ke(g))),r.value="";return}if(t&&r instanceof HTMLInputElement&&r.hasAttribute("data-reference")){const c=r.files?.[0];c&&this.referencePalette(c).catch(g=>this.toast(ke(g))),r.value="";return}if(t&&r instanceof HTMLInputElement&&r.hasAttribute("data-file")){const c=r.files?.[0];c&&this.importFile(c).catch(g=>this.toast(ke(g))),r.value="";return}if(r.name==="pack"&&this.modal==="new"){const c=this.dialog().querySelector("[data-size-field]");c&&(c.hidden=r.value!=="blank");return}const i=r.dataset.setting;if(!i)return;const a=this.project,o=this.state,s=r.value,d=Number(s),f=r instanceof HTMLInputElement&&r.checked;if(!t&&r.tagName==="SELECT")return;const[h,p]=i.split(":");switch(i){case"target":if(o.target=s,this.modal){this.showModal();return}break;case"ink":o.ink=$(s);break;case"hue":o.hue=d;break;case"paletteSize":o.paletteSize=d;break;case"isoKind":o.isoKind=s;break;case"cliffHeight":a.cliffHeight=d;break;case"isoGrid":o.grid=f;break;case"perfect":o.perfect=f;break;case"onion":o.onion=f;break;case"depthValue":o.depthValue=d;break;case"bevel":case"rounding":case"overhang":case"noise":a.material[i]=d,this.graphics.clear();break;case"outline":a.material.outline=f,this.graphics.clear();break;case"scenery":a.scenery=f,this.graphics.mapChanged();break;case"opacity":a.layers[o.layer].opacity=d/100,this.graphics.clear();break;case"lightTarget":o.lightTarget=s,this.setView("lit");break;case"selectedTile":o.tile=d;break;case"source":a.normal.source=s,o.view==="depth"&&s!=="paint"&&this.setView("lit"),this.graphics.normalsChanged();break;case"kernel":a.normal.kernel=s,this.graphics.normalsChanged();break;case"strength":a.normal.strength=d,this.graphics.normalsChanged();break;case"normalBevel":a.normal.bevel=d,this.graphics.normalsChanged();break;case"normalConvention":a.normal.invertY=s==="directx",this.graphics.normalsChanged();break;case"ambient":case"specular":a.light[i]=d/100;break;case"rimIntensity":a.light.rim.intensity=d/100;break;case"rimAngle":a.light.rim.angle=d;break;case"fps":a.fps=d;break;case"playback":a.playback=s;break;case"motion":o.generator=s;break;default:if(h!=="torch"&&h!=="moon")return;const c=$e(a.light)[h==="torch"?0:1];if(p==="color")c.color=$(s);else if(p==="z"||p==="intensity"||p==="falloff")c[p]=d/100;else return}const u=r.parentElement?.querySelector("output");u&&(u.value=s+(r.dataset.unit??"")),t?(this.commit(),this.render()):this.viewport?.request()}shortcut(e){if(this.modal||this.page!=="studio"||e.target instanceof Element&&e.target.closest('input,select,textarea,[contenteditable="true"]'))return;const t=e.key.toLowerCase(),r=e.ctrlKey||e.metaKey;if(r&&t==="z"){e.preventDefault(),this.restore(e.shiftKey);return}if(r&&t==="y"){e.preventDefault(),this.restore(!0);return}if(r&&t==="s"){e.preventDefault(),this.save(),this.render();return}if(r||e.altKey)return;if(e.code==="Space"){if(e.target instanceof HTMLButtonElement)return;e.preventDefault(),this.state.view==="frame"&&!e.repeat?this.play():this.space=!0;return}if(t==="g"){this.state.grid=!this.state.grid,this.render();return}if(t==="?"){this.openModal("shortcuts");return}const i=Gt.find(a=>Ht[a][2].toLowerCase()===t);i&&(this.state.tool=i,this.render())}}new Ya(document.querySelector("#app"));location.protocol!=="file:"&&"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
