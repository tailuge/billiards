"use strict";(()=>{var ne=globalThis,ae=ne.ShadowRoot&&(ne.ShadyCSS===void 0||ne.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Me=Symbol(),_t=new WeakMap,q=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==Me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ae&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=_t.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&_t.set(t,e))}return e}toString(){return this.cssText}},Ct=n=>new q(typeof n=="string"?n:n+"",void 0,Me),f=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((s,i,a)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[a+1],n[0]);return new q(t,n,Me)},It=(n,e)=>{if(ae)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=ne.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,n.appendChild(s)}},Re=ae?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return Ct(t)})(n):n;var{is:xs,defineProperty:ws,getOwnPropertyDescriptor:ks,getOwnPropertyNames:Ss,getOwnPropertySymbols:_s,getPrototypeOf:Cs}=Object,re=globalThis,$t=re.trustedTypes,Is=$t?$t.emptyScript:"",$s=re.reactiveElementPolyfillSupport,Y=(n,e)=>n,Ne={toAttribute(n,e){switch(e){case Boolean:n=n?Is:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},Tt=(n,e)=>!xs(n,e),Et={attribute:!0,type:String,converter:Ne,reflect:!1,useDefault:!1,hasChanged:Tt};Symbol.metadata??=Symbol("metadata"),re.litPropertyMetadata??=new WeakMap;var I=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Et){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&ws(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:a}=ks(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:i,set(r){let l=i?.call(this);a?.call(this,r),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Et}static _$Ei(){if(this.hasOwnProperty(Y("elementProperties")))return;let e=Cs(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Y("properties"))){let t=this.properties,s=[...Ss(t),..._s(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(Re(i))}else e!==void 0&&t.push(Re(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return It(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let a=(s.converter?.toAttribute!==void 0?s.converter:Ne).toAttribute(t,s.type);this._$Em=e,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let a=s.getPropertyOptions(i),r=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Ne;this._$Em=i;let l=r.fromAttribute(t,a.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,s,i=!1,a){if(e!==void 0){let r=this.constructor;if(i===!1&&(a=this[e]),s??=r.getPropertyOptions(e),!((s.hasChanged??Tt)(a,t)||s.useDefault&&s.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:a},r){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),a!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,a]of s){let{wrapped:r}=a,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,a,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};I.elementStyles=[],I.shadowRootOptions={mode:"open"},I[Y("elementProperties")]=new Map,I[Y("finalized")]=new Map,$s?.({ReactiveElement:I}),(re.reactiveElementVersions??=[]).push("2.1.2");var He=globalThis,At=n=>n,oe=He.trustedTypes,Pt=oe?oe.createPolicy("lit-html",{createHTML:n=>n}):void 0,jt="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,Ot="?"+A,Es=`<${Ot}>`,N=document,V=()=>N.createComment(""),Q=n=>n===null||typeof n!="object"&&typeof n!="function",Fe=Array.isArray,Ts=n=>Fe(n)||typeof n?.[Symbol.iterator]=="function",Ue=`[ 	
\f\r]`,K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Lt=/-->/g,Mt=/>/g,M=RegExp(`>|${Ue}(?:([^\\s"'>=/]+)(${Ue}*=${Ue}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Rt=/'/g,Nt=/"/g,zt=/^(?:script|style|textarea|title)$/i,Je=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),c=Je(1),Fi=Je(2),Ji=Je(3),U=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),Ut=new WeakMap,R=N.createTreeWalker(N,129);function Dt(n,e){if(!Fe(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Pt!==void 0?Pt.createHTML(e):e}var As=(n,e)=>{let t=n.length-1,s=[],i,a=e===2?"<svg>":e===3?"<math>":"",r=K;for(let l=0;l<t;l++){let o=n[l],h,u,d=-1,p=0;for(;p<o.length&&(r.lastIndex=p,u=r.exec(o),u!==null);)p=r.lastIndex,r===K?u[1]==="!--"?r=Lt:u[1]!==void 0?r=Mt:u[2]!==void 0?(zt.test(u[2])&&(i=RegExp("</"+u[2],"g")),r=M):u[3]!==void 0&&(r=M):r===M?u[0]===">"?(r=i??K,d=-1):u[1]===void 0?d=-2:(d=r.lastIndex-u[2].length,h=u[1],r=u[3]===void 0?M:u[3]==='"'?Nt:Rt):r===Nt||r===Rt?r=M:r===Lt||r===Mt?r=K:(r=M,i=void 0);let m=r===M&&n[l+1].startsWith("/>")?" ":"";a+=r===K?o+Es:d>=0?(s.push(h),o.slice(0,d)+jt+o.slice(d)+A+m):o+A+(d===-2?l:m)}return[Dt(n,a+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},X=class n{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let a=0,r=0,l=e.length-1,o=this.parts,[h,u]=As(e,t);if(this.el=n.createElement(h,s),R.currentNode=this.el.content,t===2||t===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(i=R.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let d of i.getAttributeNames())if(d.endsWith(jt)){let p=u[r++],m=i.getAttribute(d).split(A),v=/([.?@])?(.*)/.exec(p);o.push({type:1,index:a,name:v[2],strings:m,ctor:v[1]==="."?Oe:v[1]==="?"?ze:v[1]==="@"?De:H}),i.removeAttribute(d)}else d.startsWith(A)&&(o.push({type:6,index:a}),i.removeAttribute(d));if(zt.test(i.tagName)){let d=i.textContent.split(A),p=d.length-1;if(p>0){i.textContent=oe?oe.emptyScript:"";for(let m=0;m<p;m++)i.append(d[m],V()),R.nextNode(),o.push({type:2,index:++a});i.append(d[p],V())}}}else if(i.nodeType===8)if(i.data===Ot)o.push({type:2,index:a});else{let d=-1;for(;(d=i.data.indexOf(A,d+1))!==-1;)o.push({type:7,index:a}),d+=A.length-1}a++}}static createElement(e,t){let s=N.createElement("template");return s.innerHTML=e,s}};function B(n,e,t=n,s){if(e===U)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,a=Q(e)?void 0:e._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(n),i._$AT(n,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=B(n,i._$AS(n,e.values),i,s)),e}var je=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??N).importNode(t,!0);R.currentNode=i;let a=R.nextNode(),r=0,l=0,o=s[0];for(;o!==void 0;){if(r===o.index){let h;o.type===2?h=new Z(a,a.nextSibling,this,e):o.type===1?h=new o.ctor(a,o.name,o.strings,this,e):o.type===6&&(h=new Be(a,this,e)),this._$AV.push(h),o=s[++l]}r!==o?.index&&(a=R.nextNode(),r++)}return R.currentNode=N,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},Z=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=B(this,e,t),Q(e)?e===x||e==null||e===""?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==U&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ts(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&Q(this._$AH)?this._$AA.nextSibling.data=e:this.T(N.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=X.createElement(Dt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let a=new je(i,this),r=a.u(this.options);a.p(t),this.T(r),this._$AH=a}}_$AC(e){let t=Ut.get(e.strings);return t===void 0&&Ut.set(e.strings,t=new X(e)),t}k(e){Fe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let a of e)i===t.length?t.push(s=new n(this.O(V()),this.O(V()),this,this.options)):s=t[i],s._$AI(a),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=At(e).nextSibling;At(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},H=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,a){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=a,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=x}_$AI(e,t=this,s,i){let a=this.strings,r=!1;if(a===void 0)e=B(this,e,t,0),r=!Q(e)||e!==this._$AH&&e!==U,r&&(this._$AH=e);else{let l=e,o,h;for(e=a[0],o=0;o<a.length-1;o++)h=B(this,l[s+o],t,o),h===U&&(h=this._$AH[o]),r||=!Q(h)||h!==this._$AH[o],h===x?e=x:e!==x&&(e+=(h??"")+a[o+1]),this._$AH[o]=h}r&&!i&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Oe=class extends H{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}},ze=class extends H{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}},De=class extends H{constructor(e,t,s,i,a){super(e,t,s,i,a),this.type=5}_$AI(e,t=this){if((e=B(this,e,t,0)??x)===U)return;let s=this._$AH,i=e===x&&s!==x||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,a=e!==x&&(s===x||i);i&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Be=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){B(this,e)}};var Ps=He.litHtmlPolyfillSupport;Ps?.(X,Z),(He.litHtmlVersions??=[]).push("3.3.2");var Bt=(n,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let a=t?.renderBefore??null;s._$litPart$=i=new Z(e.insertBefore(V(),a),a,void 0,t??{})}return i._$AI(n),i};var Ge=globalThis,w=class extends I{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Bt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};w._$litElement$=!0,w.finalized=!0,Ge.litElementHydrateSupport?.({LitElement:w});var Ls=Ge.litElementPolyfillSupport;Ls?.({LitElement:w});(Ge.litElementVersions??=[]).push("4.2.2");var Ms=670,le=f`(max-width: ${Ms}px)`,j=f`
  :host,
  :host([theme="light"]) {
    --bg: #f5f5f5;
    --surface: #ffffff;
    --border: #dddddd;
    --border-light: #f0f0f0;
    --text: #212121;
    --text-muted: #757575;
    --text-dim: #555555;
    --text-faint: #bbbbbb;
    --btn-bg: #ffffff;
    --btn-border: #cccccc;
    --btn-hover: #f0f0f0;
    --btn-active: #e0e0e0;
    /* Solid-action ramps: fill, hover (one step toward the edge) and edge
           (the border and the 1 px base). Each ramp stays in the same tonal
           family, so blue, green, red, purple and grey read as siblings
           rather than as five swatches borrowed from different frameworks. */
    --btn-primary: #1a63d1;
    --btn-primary-hover: #1554b3;
    --btn-primary-edge: #0e3f86;
    --btn-success: #1e7a45;
    --btn-success-hover: #176137;
    --btn-success-edge: #104a2a;
    --btn-danger: #b03c46;
    --btn-danger-hover: #932f38;
    --btn-danger-edge: #6f2229;
    --btn-muted: #69717a;
    --btn-muted-hover: #575e66;
    --btn-muted-edge: #414850;
    --btn-watch: #6b4cc0;
    --btn-watch-hover: #5a3ca6;
    --btn-watch-edge: #452c7f;
    --table-head: #f5f5f5;
    --banner-warn-bg: #fff3cd;
    --banner-warn-border: #ffc107;
    --banner-warn-text: #595959;
    --banner-decline-bg: #f8d7da;
    --banner-decline-border: #f5c6cb;
    --banner-decline-text: #721c24;
    --modal-bg: #ffffff;
    --modal-cancel: #f8f9fa;
    --link: #0055cc;
    --btn-replay-bg: #4a90d9;
    --btn-replay-border: rgba(255, 255, 255, 0.1);
  }
  :host([theme="dark"]) {
    --bg: #1a1a1a;
    --surface: #2a2a2a;
    --border: #444444;
    --border-light: #333333;
    --text: #e0e0e0;
    --text-muted: #aaaaaa;
    --text-dim: #aaaaaa;
    --text-faint: #555555;
    --btn-bg: #3a3a3a;
    --btn-border: #555555;
    --btn-hover: #444444;
    --btn-active: #505050;
    /* Same ramps lifted a step: on a dark page the fills can sit lighter
           without losing the white text, while the edges stay dark enough to
           draw the key's outline against #2a2a2a. */
    --btn-primary: #2f6fd6;
    --btn-primary-hover: #2a61bc;
    --btn-primary-edge: #1b417c;
    --btn-success: #23824c;
    --btn-success-hover: #1e7041;
    --btn-success-edge: #14502f;
    --btn-danger: #bd424c;
    --btn-danger-hover: #a5363f;
    --btn-danger-edge: #7a262e;
    --btn-muted: #70787f;
    --btn-muted-hover: #646c73;
    --btn-muted-edge: #4a5158;
    --btn-watch: #7a5ad2;
    --btn-watch-hover: #6949ba;
    --btn-watch-edge: #4c3487;
    --table-head: #333333;
    --banner-warn-bg: #3a2e00;
    --banner-warn-border: #ffc107;
    --banner-warn-text: #cccccc;
    --banner-decline-bg: #3a0a0e;
    --banner-decline-border: #7a3a3e;
    --banner-decline-text: #f5c6cb;
    --modal-bg: #2a2a2a;
    --modal-cancel: #3a3a3a;
    --link: #6ba3f5;
    --btn-replay-bg: #3a3a3a;
    --btn-replay-border: rgba(255, 255, 255, 0.2);
  }
`,an=f`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,k=f`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
  button {
    cursor: pointer;
    padding: 0.15rem 0.2rem;
    border: 1px solid var(--btn-border);
    border-radius: 4px;
    background: var(--btn-bg);
    color: var(--text);
    font: inherit;
    font-size: 0.75rem;
    transition:
      background-color 0.2s,
      opacity 0.2s;
    min-width: 24px;
    min-height: 24px;
  }
  button:hover {
    background-color: var(--btn-hover);
  }
  button:active {
    background-color: var(--btn-active);
  }
  button:focus-visible {
    outline: 2px solid #007bff;
    outline-offset: 2px;
  }
  /* A challenge is blocked while one is already pending; dimming the button
       is what says so, since the label and shape stay the same. */
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }

  /* Solid actions: challenge, accept, decline, leave, spectate.
       Each is a lit key, not a flat swatch. One vertical ramp runs from a
       14% highlight at the top to a 12% shadow at the bottom, and a 1 px
       darker edge plus a 1 px base of the same edge colour give it a bottom.
       The old version paired a weak 12%->6% wash with a coloured outer glow:
       the light had no direction and the halo bled onto the rows behind the
       button, which is what read as decoration instead of depth. Here the
       light falls one way and stops at the edge, so the button is crisp at
       24 px in a list and still has relief at full width. */
  .btn-challenge,
  .btn-accept,
  .btn-decline,
  .btn-leave,
  .btn-spectate {
    background-color: var(--btn-fill);
    background-image: linear-gradient(
      180deg,
      rgb(255 255 255 / 14%) 0%,
      rgb(255 255 255 / 3%) 48%,
      rgb(0 0 0 / 12%) 100%
    );
    border: 1px solid var(--btn-fill-edge);
    color: #fff;
    box-shadow: 0 1px 0 var(--btn-fill-edge);
    transition:
      background-color 0.12s ease,
      box-shadow 0.08s ease,
      transform 0.06s ease;
  }
  .btn-challenge:hover,
  .btn-accept:hover,
  .btn-decline:hover,
  .btn-leave:hover,
  .btn-spectate:hover {
    background-color: var(--btn-fill-hover);
  }
  /* Pressed: the key sits down onto its base and the ramp is removed, so the
       button reads as pushed in rather than as a smaller raised key. */
  .btn-challenge:active,
  .btn-accept:active,
  .btn-decline:active,
  .btn-leave:active,
  .btn-spectate:active {
    background-color: var(--btn-fill-hover);
    background-image: none;
    box-shadow:
      0 0 0 var(--btn-fill-edge),
      inset 0 1px 3px rgb(0 0 0 / 20%);
    transform: translateY(1px);
  }

  .btn-challenge {
    --btn-fill: var(--btn-primary);
    --btn-fill-hover: var(--btn-primary-hover);
    --btn-fill-edge: var(--btn-primary-edge);
  }
  .btn-accept {
    --btn-fill: var(--btn-success);
    --btn-fill-hover: var(--btn-success-hover);
    --btn-fill-edge: var(--btn-success-edge);
  }
  .btn-decline {
    --btn-fill: var(--btn-danger);
    --btn-fill-hover: var(--btn-danger-hover);
    --btn-fill-edge: var(--btn-danger-edge);
  }
  .btn-leave {
    --btn-fill: var(--btn-muted);
    --btn-fill-hover: var(--btn-muted-hover);
    --btn-fill-edge: var(--btn-muted-edge);
  }
  .btn-spectate {
    --btn-fill: var(--btn-watch);
    --btn-fill-hover: var(--btn-watch-hover);
    --btn-fill-edge: var(--btn-watch-edge);
  }

  @media (prefers-reduced-motion: reduce) {
    button {
      transition: none;
    }
  }
`,rn=f`
  :host {
    display: flex;
    flex-direction: column;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 1px;
    max-height: 148px;
    display: flex;
    flex-direction: column;
    row-gap: 2px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
    -ms-overflow-style: none;
    transition: max-height 0.3s ease;
  }
  ul::-webkit-scrollbar {
    display: none;
  }
  ul.expanded {
    /* Full height: the list takes all the space the sidebar gives it and
       scrolls only when the rows do not fit. The scrollbar stays hidden. */
    flex: 1 1 auto;
    min-height: 0;
    max-height: none;
    overflow-y: auto;
    overflow-x: hidden;
  }
  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1px 1px;
    width: 100%;
    box-sizing: border-box;
    border: 0.25px solid var(--border-light);
    border-radius: 4px;
    min-height: 28px;
  }
  li:not(.is-offline):hover {
    background: var(--btn-hover);
  }
  .user-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .user-name {
    font-weight: 500;
    font-size: 0.8rem;
    color: var(--text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .user-status {
    font-size: 0.7rem;
    color: var(--text-muted);
  }
  .actions {
    display: flex;
    gap: 0.2rem;
    flex-shrink: 0;
  }
  .empty {
    padding: 1rem;
    text-align: center;
    color: var(--text-muted);
    font-style: italic;
    font-size: 0.8rem;
  }
  .is-leaving {
    filter: grayscale(1);
    opacity: 0.6;
    pointer-events: none;
  }
  .is-offline {
    filter: grayscale(1);
    opacity: 0.35;
    transition: opacity 0.3s ease-out;
    animation: none;
    pointer-events: none;
  }
  .expand-toggle {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2px;
    cursor: pointer;
    font-size: 0.8rem;
    color: var(--text-dim);
    border-radius: 4px;
    user-select: none;
    transition: background-color 0.15s;
  }
  .expand-toggle:hover {
    background: var(--btn-hover);
  }
  @media ${le} {
    .expand-toggle {
      visibility: hidden;
      pointer-events: none;
    }
  }
`,Ht=f`
  :host {
    display: block;
  }
  .banner {
    background: var(--banner-warn-bg);
    border: 1px solid var(--banner-warn-border);
    border-radius: 6px;
    padding: 0.4rem 0.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }
  .banner .row {
    display: flex;
    gap: 0.3rem;
    justify-content: flex-end;
  }
  .details {
    font-size: 0.72rem;
    color: var(--banner-warn-text);
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
`,Ft=f`
  :host {
    display: block;
  }
  .banner {
    border-radius: 6px;
    padding: 0.4rem 0.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    border: 1px solid;
  }
  .pending {
    background: var(--banner-warn-bg);
    border-color: var(--banner-warn-border);
    color: var(--text);
  }
  .declined {
    background: var(--banner-decline-bg);
    border-color: var(--banner-decline-border);
    color: var(--banner-decline-text);
  }
  .row {
    display: flex;
    gap: 0.3rem;
    align-items: center;
    justify-content: space-between;
  }
  .details {
    font-size: 0.72rem;
  }
`,F=f`
  :host {
    display: block;
  }
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(1px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }
  .modal {
    background: var(--modal-bg);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 0.75rem 1rem;
    min-width: 240px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  }
  h3 {
    margin: 0;
    font-size: 0.95rem;
    text-align: center;
  }
  .sections {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .section {
    display: flex;
    flex-direction: column;
  }
  .section-header {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 0.4rem;
    padding: 0.15rem;
    cursor: pointer;
    background: var(--btn-bg);
    border: 1px solid var(--btn-border);
    border-radius: 4px;
    min-width: 24px;
    min-height: 24px;
    transition:
      background-color 0.15s,
      filter 0.15s;
  }
  .section-header:hover {
    background: var(--btn-hover);
  }
  .section-header.active {
    background: var(--btn-active);
    filter: brightness(1.1);
  }
  .section-header img {
    width: 32px;
    height: 32px;
    display: block;
  }
  .section-label {
    font-size: 0.8rem;
    color: var(--text);
  }
  .section-body {
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 0;
    opacity: 0;
    visibility: hidden;
    padding: 0;
    overflow: hidden;
    transition:
      max-height 0.25s ease,
      opacity 0.2s ease,
      padding 0.25s ease,
      visibility 0.25s ease;
  }
  .section-body.expanded {
    max-height: 500px;
    opacity: 1;
    visibility: visible;
    padding: 0.25rem 0 0.25rem 0;
  }
  button.rule {
    text-align: left;
    padding: 3px 0.6rem;
    font-size: 0.82rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin-left: 2.4rem;
  }
  button.rule img {
    width: 28px;
    height: 28px;
    display: block;
  }
  button.cancel {
    background: var(--modal-cancel);
    color: var(--text);
    border-color: var(--btn-border);
    padding: 0.15rem;
  }
  button.msg-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.15rem;
    background: var(--btn-bg);
    border: 1px solid var(--btn-border);
    border-radius: 4px;
    min-width: 24px;
    min-height: 24px;
  }
  button.msg-btn:hover {
    background: var(--btn-hover);
  }
  .icon-wrap {
    position: relative;
    width: 28px;
    height: 28px;
    flex-shrink: 0;
  }
  .icon-wrap img {
    width: 28px;
    height: 28px;
    display: block;
  }

  .handicap-label {
    font-size: 0.78rem;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .handicap-inline-slider {
    -webkit-appearance: none;
    appearance: none;
    flex: 1;
    height: 4px;
    min-width: 50px;
    background: var(--border);
    border-radius: 2px;
    outline: none;
    cursor: pointer;
    margin: 0 0.2rem;
  }
  .handicap-inline-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #0d6efd;
    border: 2px solid #fff;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    cursor: pointer;
  }
  .handicap-inline-slider::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #0d6efd;
    border: 2px solid #fff;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
    cursor: pointer;
  }
`,Jt=f`
  .badge {
    position: absolute;
    bottom: -3px;
    right: -3px;
    background: #7a0f1a;
    color: #fff;
    font-size: 11px;
    font-weight: normal;
    border-radius: 3px;
    padding: 0 2px;
    line-height: 1.3;
    border: 1px solid #fff;
    min-width: 0;
  }
`,Gt=f`
  :host {
    display: inline-flex;
    align-items: center;
    align-self: center;
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
    min-width: 0;
    overflow: hidden;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 0px 4px 0px 2px;
    border-radius: 4px;
    background: var(--surface);
    border: 1px solid var(--border);
    cursor: pointer;
    font-size: 1.2rem;
    color: var(--text);
    font-weight: 600;
    font-family: inherit;
    transition:
      filter 0.15s,
      box-shadow 0.15s;
    box-shadow: 0 0 10px rgba(100, 255, 131, 0.2);
    min-width: 0;
    overflow: hidden;
    max-width: 100%;
  }
  .badge:hover {
    filter: brightness(1.3);
  }
  /* Players who have not chosen a name yet keep the generated "Anon-*" name.
       A faint green aura draws the eye without being loud. It lives on
       the host because the host's own overflow: hidden would clip a shadow
       drawn by the inner .badge. */
  :host(.anon) {
    border-radius: 4px;
    box-shadow:
      0 0 3px rgba(100, 255, 131, 0.45),
      0 0 7px rgba(100, 255, 131, 0.2);
  }
  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--dot-color, #888);
  }
  input {
    background: transparent;
    border: none;
    color: inherit;
    font-size: inherit;
    font-family: inherit;
    font-weight: inherit;
    outline: none;
    padding: 0;
    width: auto;
    min-width: 0;
  }
  .pencil {
    font-size: 0.95rem;
    line-height: 1;
    opacity: 0.8;
    user-select: none;
    flex-shrink: 0;
  }
`,on=f`
  :host {
    display: block;
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 48px));
    gap: 0.1rem;
    justify-content: center;
  }
  a {
    border: none;
    background: none;
    cursor: pointer;
    padding: 0.1rem;
    border-radius: 4px;
    display: inline-block;
    text-decoration: none;
    color: inherit;
    width: 100%;
    box-sizing: border-box;
  }
  a:hover {
    background: var(--btn-hover);
  }
  .icon-wrap {
    position: relative;
    display: block;
    width: 100%;
  }
  img {
    display: block;
    width: 100%;
    height: auto;
    margin: auto;
  }
`,ln=f`
  :host {
    display: block;
    overflow-y: hidden;
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
    font-size: 0.75rem;
    color: var(--text);
    max-height: 40px;
    opacity: 0;
    transition:
      max-height 1s cubic-bezier(0.4, 0, 0.2, 1),
      opacity 0.6s ease-out 0.15s;
  }
  /* Capped rather than auto so the reveal can animate. Must clear the tallest
       layout (a 393px phone: 108px cabinet/HiScore row + 26px MOTD + 413px
       history/rankings = 547px), otherwise the bottom of the match history
       boxes is cut off by overflow-y: hidden. */
  :host(.loaded) {
    max-height: 640px;
    opacity: 1;
  }
  .tbl {
    display: inline-block;
    vertical-align: top;
    border-radius: 4px;
    margin: 0.0625rem;
    overflow: hidden;
  }
  table {
    border-collapse: collapse;
    width: auto;
  }
  th,
  td {
    border-bottom: 1px solid var(--border);
    padding: 0.05rem 0.15rem;
    text-align: left;
  }
  th {
    display: none;
  }
  caption {
    font-size: 0.8rem;
    line-height: 1.1;
    font-weight: 600;
    text-align: center;
    padding: 0;
    color: var(--text-dim);
  }
  a {
    color: var(--link);
    text-decoration: none;
  }
  .ago {
    text-align: right;
    font-size: 0.65em;
    color: var(--text-muted);
    white-space: nowrap;
    width: 1%;
  }
  .city-col {
    font-size: 0.65em;
    color: var(--text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 5rem;
  }
  .replay-col {
    text-align: right;
    width: 1%;
    white-space: nowrap;
    font-size: 0.8rem;
  }
  @media ${le} {
    .city-col {
      display: none;
    }
  }
  .loading {
    color: var(--text-muted);
    text-align: center;
    display: block;
    width: 100%;
  }
  .group {
    margin-bottom: 0.14rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.1rem;
  }
  .group-title {
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-dim);
    padding: 0.1rem 0.25rem;
    text-align: center;
  }
  .group-body {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
  }
  /* The trophy cabinet and the HiScore tables share the top row; stretch keeps
       their bottom borders level. The match history / rankings row below spans
       the full width. */
  .top-row {
    display: flex;
    align-items: stretch;
    gap: 0.1rem;
  }
  .top-row .cabinet {
    flex: 0 0 calc(230px * 0.75 - 10px);
    min-width: 0;
  }
  .top-row .hiscores {
    flex: 1 1 auto;
    min-width: 0;
    /* The column count below follows this panel's own width, so an open sidebar
         (250px taken from this column) narrows the tables even though the
         viewport is still wide. */
    container: hiscores / inline-size;
  }
  /* Narrow screens keep the cabinet beside the HiScores rather than stacking
       it above; the cabinet shrinks so the tables still get room. */
  @media ${le} {
    .top-row .cabinet {
      flex: 0 0 calc(230px * 0.5 - 10px);
    }
  }
  /* The HiScore tables sit six-across on a wide panel and three-across on a
       narrow one. A wrapping flex line breaks each item at its max-content
       width, which varies by engine (table intrinsic sizing, emoji advances) and
       by reload (the names are live), so a table randomly folds under on
       Blink/WebKit. A fixed column count decides the count up front instead of
       leaving it to measurement. */
  .top-row .hiscores .group-body {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    justify-content: space-evenly;
    justify-items: center;
  }
  /* A narrower panel keeps three tracks: six tables would leave each one too
       narrow for a name beside the score pill. The extra tables flow to a
       second row. The query reads the width of the .hiscores panel itself, so a
       sidebar that takes 250px from this column switches the tables even when
       the viewport is wide. */
  @container hiscores (max-width: 500px) {
    .top-row .hiscores .group-body {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .top-row .hiscores .tbl {
    min-width: 0;
    max-width: 128px;
    margin: 0.0625rem 0.05rem;
  }
  /* Fixed layout lets the columns shrink to the grid track instead of forcing
       the table out to its max-content width. On a 393px phone each table is
       88px, so once the trophy emoji and the 40px score column (sized for three
       digits) have taken their share the name has ~39px - not enough for "AOM"
       beside a trophy. Rows must stay on one line whatever the name, so the
       name is left to run a few pixels into the score pill instead of wrapping;
       the pill paints over the overlap, and the .tbl radius clip trims only a
       very long name. vertical-align stays middle so the name and its medal sit
       level with the score pill, which is what the cell default gives for a
       single-line row. */
  .top-row .hiscores .tbl table {
    width: 100%;
    table-layout: fixed;
  }
  .top-row .hiscores td:first-child {
    /* The player name is the longest cell, so it takes the small size: the score
       pill keeps the panel's own size and the name fits beside it. */
    font-size: 0.65rem;
    white-space: nowrap;
    vertical-align: middle;
  }
  /* The score pill is inline-block, so the cell's text alignment is what puts
       it against the right edge of the fixed 40px column. */
  .top-row .hiscores td:last-child {
    width: 40px;
    text-align: right;
  }
  /* Message of the day, full width under the cabinet and HiScore groups. A
       touch more vertical padding than .group so a single line of text does not
       sit against the border. */
  .motd-row {
    padding: 0.25rem 0.4rem;
  }
  .bottom-row {
    display: flex;
    align-items: flex-start;
    gap: 0.1rem;
  }
  /* The bottom-row groups are the last thing in the panel; their .group
       margin-bottom left a ~2px gap that made the stretched online-panel
       appear to protrude below them. */
  .bottom-row .group {
    margin-bottom: 0;
  }
  .bottom-row .recent {
    flex: 65;
    min-width: 0;
    height: 408px;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .bottom-row .recent::-webkit-scrollbar {
    display: none;
  }
  .bottom-row .top-players {
    flex: 35;
    min-width: 0;
    height: 408px;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .bottom-row .top-players::-webkit-scrollbar {
    display: none;
  }
  .bottom-row .recent .tbl,
  .bottom-row .recent table {
    width: 100%;
  }
  .bottom-row .top-players .group-body {
    flex-direction: column;
  }
  .bottom-row .top-players .tbl {
    width: 100%;
    display: block;
    box-sizing: border-box;
    margin: 0.0625rem 0;
  }
  .bottom-row .top-players .tbl table {
    width: 100%;
  }
  .bottom-row .top-players td:last-child {
    text-align: right;
  }
  .recent td:nth-child(1) {
    width: 16px;
    text-align: center;
  }
  .recent td:nth-child(2) {
    max-width: 8rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .recent td:nth-child(4) {
    width: 1%;
    white-space: nowrap;
  }
  .score {
    color: var(--text-muted);
    font-size: 0.85em;
  }
`,cn=f`
  :host {
    display: flex;
    flex-direction: column;
  }
  .panel-header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    margin-bottom: 0.25rem;
  }
  .panel-title {
    font-weight: bold;
    font-size: 0.8rem;
    color: var(--text-dim);
  }
  .user-name {
    font-size: 0.75rem;
    font-weight: 500;
    white-space: nowrap;
    color: var(--text);
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #dc3545;
    flex-shrink: 0;
  }
  .dot.blue {
    background: #3b82f6;
  }
  .dot.green {
    background: #22c55e;
  }
  .dot.on {
    background: #198754;
  }
`,dn=[j,f`
    /* No min-height: 100%: the app hugs its content so the site-links line in
       lobby.html sits directly under it instead of below a full-viewport box. */
    :host {
      display: flex;
      flex-direction: column;
      font-family: "Exo", "Exo Fallback", sans-serif;
      font-weight: 200;
      font-size: 0.85rem;
      box-sizing: border-box;
      padding: 0.25rem;
      gap: 0.2rem;
      background: var(--bg);
      color: var(--text);
      overflow-y: auto;
      scrollbar-width: none;
    }
    :host::-webkit-scrollbar {
      display: none;
    }
    app-topbar {
      width: 100%;
      max-width: 900px;
      margin: 0 auto;
    }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 0.4rem;
      overflow: hidden;
    }
    .panel-title {
      font-weight: bold;
      margin-bottom: 0.25rem;
      font-size: 0.8rem;
      color: var(--text-dim);
      text-align: center;
    }
    .info-row {
      display: flex;
      flex-direction: column;
    }
    .info-row .panel {
      overflow: visible;
    }

    main {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 230px;
      column-gap: 0.1rem;
      row-gap: 0.14rem;
      align-items: start;
    }

    .solo {
      grid-area: 1 / 1 / 2 / 2;
    }
    online-panel {
      grid-area: 1 / 2 / 2 / 3;
    }
    online-panel.panel {
      overflow-y: auto;
      max-height: calc(100vh - 6rem);
      align-self: stretch;
    }
    .arenas-row {
      grid-area: 2 / 1 / 3 / 3;
      display: flex;
      flex-direction: column;
    }
    .arenas-row .arena-col {
      min-width: 0;
      padding: 3px;
    }
    .info-row {
      grid-area: 3 / 1 / 4 / 3;
    }

    @media ${le} {
      .info-row {
        flex-direction: column;
      }
    }

    main.has-sidebar {
      grid-template-columns: 1fr 250px;
    }
    main.has-sidebar .solo {
      grid-area: 1 / 1 / 2 / 2;
    }
    main.has-sidebar online-panel {
      grid-area: 1 / 2 / 4 / 3;
      overflow-y: auto;
      align-self: stretch;
      max-height: none;
      /* Size containment keeps the panel's user rows out of the auto row
         sizing, so the grid height comes from the panels beside it and the
         expanded list scrolls inside that height instead of growing it. */
      contain: size;
    }
    main.has-sidebar .arenas-row {
      grid-area: 2 / 1 / 3 / 2;
    }
    main.has-sidebar .info-row {
      grid-area: 3 / 1 / 4 / 2;
    }
    .container {
      max-width: 900px;
      margin: 0 auto;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      flex: 1;
    }
  `];var ce=1943,de=n=>`v${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`,Rs="https://scoreboard-tailuge.vercel.app",te=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",he=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),We=he?`ws://${window.location.hostname}:80`:`wss://${te}`;var pe=he?"":"https://billiards-network.onrender.com",$=typeof window<"u"&&window.location.hostname.includes("vercel"),Wt=`${We.replace(/^ws/,"http")}/health`;var qt={connected:!1,users:[],challenges:{},currentMatch:null};function Yt(n,e){let t={...n.challenges},s=i=>i.challengerId===e.myId?i.challengeeId:i.challengerId;switch(e.type){case"CONNECTED":return{...n,connected:e.payload};case"SETTLED":return{...n,settled:e.payload};case"USERS_UPDATE":return{...n,users:e.payload};case"CHALLENGE_SENT":return{...n,challenges:{...t,[e.payload.challengeeId]:{...e.payload,status:"pending"}}};case"CHALLENGE_MSG":{let i=e.payload,a=s(i);if(i.type==="offer"){if(n.currentMatch)return n;let r=t[i.challengerId];if(r&&r.challengerId===e.myId&&r.status==="pending"&&e.myId>i.challengerId)return n;(!t[i.challengerId]||t[i.challengerId].tableId!==i.tableId)&&(t[i.challengerId]={...i,status:"pending"})}else if(i.type==="accept"&&!n.currentMatch){let r=t[a];if(!r||r.tableId!==i.tableId)return n;let l=i.options||r.options,o=i.nextTurnId||r.nextTurnId,h=e.myId===i.challengerId,u=h?i.challengeeId:i.challengerId,d=h?i.custom||{}:r.custom||{},p=h?r.recipientName:r.challengerName;return delete t[a],{...n,challenges:t,currentMatch:{tableId:i.tableId,ruleType:i.ruleType,options:l,isFirst:o===i.challengerId||o===i.challengeeId?o===e.myId:i.challengerId===e.myId,opponentId:u,opponentName:p,opponentCustom:d}}}else i.type==="decline"?t[i.challengeeId]&&(t[i.challengeeId]={...t[i.challengeeId],status:"declined"}):i.type==="cancel"&&delete t[s(i)];return{...n,challenges:t}}case"CHALLENGE_DISMISS":return delete t[e.payload],{...n,challenges:t};default:return n}}var ue=n=>{if(n==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!n)return{emoji:"\u{1F310}",title:""};let e=n.toUpperCase();return{emoji:[...e].map(s=>String.fromCodePoint(127397+s.charCodeAt(0))).join(""),title:e}},qe=he?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/",Ns=(n,e)=>e?Object.entries(e).reduce((t,[s,i])=>t+`&${encodeURIComponent(s)}=${encodeURIComponent(i)}`,n):n,Kt=(n,e,t)=>{for(let[s,i]of Object.entries(n)){let a=e?`${e}.${encodeURIComponent(s)}`:encodeURIComponent(s);i&&typeof i=="object"&&!Array.isArray(i)?Kt(i,a,t):i!=null&&t.push(`${a}=${encodeURIComponent(i)}`)}return t},Us=(n,e,t)=>e&&typeof e=="object"?Kt(e,t,[]).reduce((s,i)=>s+`&${i}`,n):n;var Vt=({tableId:n,userId:e,userName:t,ruleType:s,options:i})=>{let a=`${qe}?websocketserver=${We}&tableId=${n}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}&spectator=true`;return Ns(a,i)},Qt=({imageUrl:n,userId:e,userName:t,lod:s,flip:i,rating:a,stars:r,card:l,custom:o})=>{let h=Math.min(1,Math.max(0,Number.isFinite(a)?a:0)),u=Math.min(15,Math.max(1,Math.round(h*15))),d=r??Math.min(5,Math.max(1,Math.ceil(h*5))),p=`${qe}?ruletype=reveal&image=${encodeURIComponent(n)}&userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${s}&reds=${u}`;return l&&(p+=`&card=${encodeURIComponent(l)}`),d===1?p+="&tableSize=6":d===2?p+="&tableSize=6&freeaim=true":d===5&&(p+="&freeaim=true"),he&&(p+=`&lobbyUrl=${We}`),i&&(p+="&flip=true"),p=Us(p,o,"custom"),p},se=({imageUrl:n,state:e})=>{if(!e)return"";let t=`${qe}?ruletype=reveal&state=${encodeURIComponent(e)}`;return n&&(t+=`&image=${encodeURIComponent(n)}`),t},js=60*1e3,ee=0,Os=n=>{if(typeof navigator.canShare=="function")try{return!!navigator.canShare(n)}catch{return!1}return typeof navigator.share=="function"},zs=(n={title:document.title,url:location.href})=>Os(n)&&Date.now()>=ee;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(ee=0)});var Ds=n=>navigator.clipboard?navigator.clipboard.writeText(n).then(()=>({outcome:"copied",error:null}),e=>({outcome:"dismissed",error:e})):Promise.resolve({outcome:"dismissed",error:{name:"NoClipboard"}}),Xt=(n,e=document.title)=>{let t={title:e,url:n};if(!zs(t))return Ds(n);ee=Date.now()+js;let s;try{s=navigator.share(t)}catch(i){return ee=0,Promise.resolve({outcome:"blocked",error:i})}return s.then(()=>({outcome:"shared",error:null})).catch(i=>({outcome:i?.name==="NotAllowedError"?"blocked":"dismissed",error:i})).finally(()=>{ee=0})},Zt=async n=>{try{return(await(await fetch(`${Rs}/api/shorten`,{method:"POST",mode:"cors",headers:{"Content-Type":"application/json"},body:JSON.stringify({input:new URL(n).search})})).json()).shortUrl||n}catch(e){return console.error("reveal: could not shorten url",n,e),n}},Bs={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},Ye=n=>Bs[n]??n,Hs={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},Fs={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},Js=n=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${n}`},Gs={"-club":"\u{1F9ED}","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},Ke=n=>{if(n==="reveal")return c`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,s]of Object.entries(Gs))if(n.endsWith(t)){let i=n.slice(0,-t.length),a=Fs[i];if(a)return c`<span title="${n}" aria-label="${n}"
          >${a}${s}</span
        >`}let e=Hs[n];return e?c`<img
        src=${Js(`${e}.png`)}
        alt="${n}"
        title="${n}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:c`🎱`};var es=n=>n?.freeaim?"\u2295":Object.values(n||{})[0];var Ve=n=>{let e=Math.random().toString(36).slice(2,6);if(!n)return"a"+e;let t=n.slice(0,4),s=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+s+e},Ws=n=>/^a[0-9a-z]{4}$/.test(n),Qe="anonUserId",qs=n=>{try{return(sessionStorage.getItem(n)||"").trim()}catch{return""}},ts=(n,e)=>{try{e?sessionStorage.setItem(n,e):sessionStorage.removeItem(n)}catch{}},Ys={ko:"\uD55C"},Ze=()=>{let[n,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=Ys[(n||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(a=>/^[A-Za-z]{2}$/.test(a))||n||"en").toUpperCase().slice(0,2)}`},me=n=>(n||"").slice(0,4)==="Anon",Xe=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),s=(e.get("userName")||"").trim();$&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let i=(localStorage.getItem("userId")||"").trim(),a=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,s||(this.userName=window.name.split("-")[0]);else{let l=s||a||"";if(l){let o=i.split("-")[0].slice(0,4)===l.slice(0,4);this.clientId=i.length>2&&!i.startsWith("user-")&&!Ws(i)&&o?i:Ve(l),this.isForcedId=!1,ts(Qe,""),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}else{let o=qs(Qe);this.clientId=o.length>2?o:Ve(""),this.isForcedId=!1,this.clientId!==o&&ts(Qe,this.clientId),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}}this.userName=s||this.userName||a||Ze(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",r=>{if(r.key==="custom"){try{this.custom=JSON.parse(r.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():Ve(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},y=new Xe,J=class extends w{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),y.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),y.removeEventListener("change",this._storeListener)}};function ie(n){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${pe}/api/usage/${n}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var O=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),G=n=>new Map([...n].map(([e,t])=>[t,e])),ss=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),Ks=G(ss),Vs=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),Qs=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),is=new Map([["presence","p"],["challenge","c"],["chat","m"]]),Xs=G(is),ns=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),Zs=new Map([...ns].map(([n,e])=>[n,G(e)])),et=new Map([["sagu-eat","E"]]),as=G(et),rs=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),ei=G(rs),os=new Map([["tableId","T"],["ruleType","r"]]),ti=G(os);function si(n,e){return Object.fromEntries(Object.entries(n).map(([t,s])=>[e.get(t)??t,s]))}function ls(n,e){return O(n)?si(n,e):n}function ge(n,e){return typeof n=="string"?e.get(n)??n:n}function ii(n){return O(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>{let s=os.get(e)??e;return[s,s==="r"?ge(t,et):t]})):n}function ni(n){return O(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>{let s=e==="r"?ge(t,as):t;return[ti.get(e)??e,s]})):n}function tt(n){let e=typeof n.messageType=="string"?n.messageType:void 0,t=e!==void 0?ns.get(e):void 0,s=Object.fromEntries(Object.entries(n).map(([i,a])=>{let r=Vs.get(i)??ss.get(i)??i,l=a;return i==="meta"?l=ls(a,rs):i==="seek"?l=ii(a):i==="messageType"?l=is.get(a)??a:i==="type"?l=t?.get(a)??a:i==="ruleType"&&(l=ge(a,et)),[r,l]}));return JSON.stringify(s)}function be(n){if(!O(n))return n;let e=n.m,t=typeof e=="string"?Xs.get(e)??e:n.messageType,s=typeof t=="string"?Qs.get(t):void 0,i=typeof t=="string"?Zs.get(t):void 0;return Object.fromEntries(Object.entries(n).map(([a,r])=>{let l=s?.get(a)??Ks.get(a)??a,o=r;return a==="meta"?o=ls(r,ei):a==="s"?o=ni(r):a==="m"?o=typeof e=="string"?t:r:a==="t"?o=i?.get(r)??r:a==="r"&&(o=ge(r,as)),[l,o]}))}function ai(n){let e=/^(\d+):(\d+)$/.exec(n);if(e)return Number(e[1])*1e3+Number(e[2])*10}function st(n,e=!1,t){let s;try{s=JSON.parse(n)}catch{return n}if(!O(s))return n;e&&s.m===void 0&&s.messageType===void 0&&(s={...s,messageType:"presence"});let i=be(s);if(t!==void 0&&O(i)&&O(i.meta)){let a=ai(t);a!==void 0&&i.meta.ts===void 0&&(i={...i,meta:{...i.meta,ts:a}})}return JSON.stringify(i)}var W={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:n=>`/publish/table/${n}`,TABLE_SUBSCRIBE:n=>`/subscribe/table/${n}`},cs="ws+meta.nchan";function ri(n,e){return{messageType:"presence",type:"join",userId:n,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function oi(n){let e=[];for(let t=0;t+1<n.length;t+=2)e.push(ri(String(n[t+1]),String(n[t]??"")));return e}var fe=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let s=window.location.protocol;this.server=`${s}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,s={}){let i=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let a=tt(t),r=new AbortController,l=setTimeout(()=>r.abort(),2e4),o;try{o=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:a,keepalive:s.keepalive,signal:r.signal})}finally{clearTimeout(l)}if(!o.ok)throw new Error(`Publish failed: ${o.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>st(e,!1,t))}async publishPresence(e,t){return this.publish(W.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=tt({...e,messageType:"presence"}),s=new AbortController,i=setTimeout(()=>s.abort(),2e4),a;try{a=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:s.signal})}finally{clearTimeout(i)}if(!a.ok)throw new Error(`Presence heartbeat failed: ${a.status}`)}async publishChallenge(e,t){return this.publish(W.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(W.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,s,i){return this.publish(W.TABLE_PUBLISH(e),{...t,senderId:s},i)}async fetchPresenceSnapshot(e){let t=new AbortController,s=setTimeout(()=>t.abort(),3e3);try{let i=[];e&&i.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&i.push("s=1");let a=i.length>0?`?${i.join("&")}`:"",r=await fetch(this.getHttpUrl(`/api/online/presence${a}`),{cache:"no-store",signal:t.signal});if(!r.ok)throw new Error(`Snapshot failed: ${r.status}`);let l=await r.json();return{users:Array.isArray(l.names)?oi(l.names):l.users.map(be),challenges:(l.challenges??[]).map(be)}}finally{clearTimeout(s)}}subscribePresence(e,t){let s=`uid=${encodeURIComponent(e)}`,i=typeof document<"u"?document.referrer:"";i&&(s+=`&ref=${encodeURIComponent(i.split(/[?#]/)[0])}`);let a=`${W.PRESENCE_SUBSCRIBE}?${s}`;return this.subscribe(a,t,{assumePresence:!0})}subscribeTable(e,t,s,i){let a=`${W.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return i?.isSpectator&&(a+="&spectator=1"),this.subscribe(a,s,{wsMeta:!0})}subscribe(e,t,s){let i=this.getWsUrl(e),a=()=>new Date().toISOString().slice(11,23),r=null,l=!1,o=0,h=8e3,u=6e4,d=null,p=!0,m,v=2e4,b=null,L={stop:()=>{l=!0,d&&(clearTimeout(d),d=null),b&&(clearTimeout(b),b=null),r&&(r.close(),r=null)},ready:null,get lastEventId(){return m}},C;L.ready=new Promise(z=>{C=z});let kt=()=>{if(l)return;if(r&&r.readyState<=WebSocket.OPEN){C();return}let z=s?.wsMeta&&!p&&m?m:void 0;z&&console.log(`reconnecting at ${z}`);let St=z?ci(i,z):i,E=s?.wsMeta?new globalThis.WebSocket(St,cs):new globalThis.WebSocket(St);r=E,b&&clearTimeout(b),b=setTimeout(()=>{console.warn(`[NchanClient ${a()}] Connection to ${i} timed out after ${v}ms, forcing reconnect`),r?.close()},v),b.unref?.(),E.onmessage=D=>{let T=D.data,Ae;if(s?.wsMeta&&E.protocol===cs){let Pe=T.indexOf(`

`);if(Pe!==-1){let Le=li(T.slice(0,Pe),"id");Le&&(m=Le,Ae=Le),T=T.slice(Pe+2)}}this.record(T,Ae),t(st(T,s?.assumePresence===!0,Ae))},E.onopen=()=>{let D=!p;p=!1,o=0,d&&(clearTimeout(d),d=null),b&&(clearTimeout(b),b=null),C(),D&&L.onReconnect&&L.onReconnect()},E.onclose=D=>{if(b&&(clearTimeout(b),b=null),!l){if(o>=10){console.error(`[NchanClient ${a()}] Max reconnect attempts reached for ${i}, giving up`);return}let T=Math.min(Math.pow(2,o)*h,u);o++,d=setTimeout(kt,T),d.unref?.()}},E.onerror=D=>{console.error(`[NchanClient ${a()}] WebSocket error on ${i}:`,D),E.onerror=null,E.close()}};return kt(),L}};function li(n,e){for(let t of n.split(`
`)){let s=t.indexOf(":");if(s===-1||t.slice(0,s).trim()!==e)continue;let i=t.slice(s+1).trim();if(i)return i}}function ci(n,e){let t=n.includes("?")?"&":"?";return`${n}${t}last_event_id=${encodeURIComponent(e)}`}function ds(n){return n.type==="table:leave"&&!!n.data?.isSpectator}function ye(n){if(!n||n.trim()==="")return null;try{return JSON.parse(n)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function hs(){return Math.random().toString(36).slice(2,6)}var ve=class n{static dedupeChallenges(e){let t=new Set;for(let s of e)s.type!=="offer"&&t.add(n.interactionKey(s));return e.filter(s=>s.type!=="offer"?!0:!t.has(n.interactionKey(s)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function di(n,e){let t={...n,...e};for(let[s,i]of Object.entries(e))i===null&&delete t[s];return(n.meta||e.meta)&&(t.meta={...n.meta,...e.meta}),t}var xe=class{constructor(e,t,s={}){this.nchan=e;this.currentUser=t;this.options=s;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=s.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,s=>{this.handleIncomingMessage(s)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(s=>{console.error("Failed to refresh presence on reconnect:",s)})},await this.subscription.ready;for(let s=1;;s++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(i){let a=Math.min(Math.pow(2,s)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${s}), retrying in ${a}ms:`,i),await new Promise(r=>setTimeout(r,a))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let s=new Set(this.unsettledChallengeMessages.map(i=>i.tableId));for(let i of e.challenges)s.has(i.tableId)||this.unsettledChallengeMessages.push(i)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let s of t)this.applyPresence(s);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(s=>[s.userId,{...s,meta:{...s.meta,ts:t,origin:s.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let s=t();s&&typeof s.catch=="function"&&s.catch(i=>console.error(`[Lobby] ${e} hook failed:`,i))}catch(s){console.error(`[Lobby] ${e} hook failed:`,s)}}async challenge(e,t,s,i,a){let r=hs();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:r,options:s,nextTurnId:i,custom:a}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:r})),r}async acceptChallenge(e,t,s,i,a,r,l){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:a??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:s,options:i,nextTurnId:r,custom:l}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:s})),await this.updatePresence({tableId:s,ruleType:t,options:i})}async declineChallenge(e,t,s){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:s??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=ye(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let s=t?di(t,e):e,i=!t||this.hasMeaningfulChange(t,s);this.users.set(e.userId,s),i&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=ve.dedupeChallenges(this.unsettledChallengeMessages);for(let s of e)this.emitIfRelevant(s);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let s of t)s()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var we=class n{constructor(e,t,s,i,a=!1,r,l,o,h){this.nchan=e;this.tableId=t;this.userId=s;this.lobby=i;this.isSpectator=a;this.onClosed=o;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=h?.maxSize??1e3,this.initialRetryDelayMs=h?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=h?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(u=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(p=>p()),this.preJoinQueue.splice(0).forEach(p=>this.messageListeners.forEach(m=>m(p))),u()}}),r&&this.messageListeners.push(r),l&&this.bothJoinedListeners.push(l)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((s,i)=>{this.publishQueue.push({type:e,data:t,resolve:s,reject:i}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((s,i)=>{let a=r=>{if(this.isClosed){i(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>s()).catch(l=>{if(this.isClosed){i(l);return}let o=Math.min(Math.pow(2,r+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>a(r+1),o)})};a(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=ye(e);if(!t||!t.type)return;let s=t.meta?.msgId;if(typeof s=="string"){if(this.seenMsgIds.has(s))return;if(this.seenMsgIds.set(s,!0),this.seenMsgIds.size>n.MAX_SEEN_MSG_IDS){let i=this.seenMsgIds.keys().next().value;i!==void 0&&this.seenMsgIds.delete(i)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!ds(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let a=t.data?.id||t.senderId;a&&(this.seenIds.add(a),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&a!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(r=>r())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(i=>i(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let s=e.meta.ts;return typeof s!="number"?!1:s-t<n.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var ke=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new fe(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(i=>i.leave(e)));let s=[...this.activeTables];this.activeTables=[],await Promise.all(s.map(i=>i.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let s=(async()=>{try{let i=this.lobbyInstances.get(e.userId),a,r={...t,onReconnect:()=>{this.resumeSession(!0).catch(o=>console.error("Session resume failed after lobby reconnect:",o)),t?.onReconnect?.()},onLeave:()=>{let o=a??i;if(o){let h=this.activeLobbies.indexOf(o);h!==-1&&this.activeLobbies.splice(h,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),i)return i.currentUser=e,await i.join(),i.resumeHeartbeat(),this.activeLobbies.includes(i)||this.activeLobbies.push(i),i;let l=new xe(this.nchan,e,r);return a=l,await l.join(),this.lobbyInstances.set(e.userId,l),this.activeLobbies.push(l),l}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,s),s}async leaveLobby(e){let t=this.activeLobbies.findIndex(s=>s.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,s){let i=s?.isSpectator??!1,a=this.tableKey(e,t,i),r=this.joiningTables.get(a);if(r)return r.promise;this.assertNoTableConflict(e,t,i);let l=this.activeTables.find(p=>p.tableId===e);if(l)return Promise.resolve(l);let o=i?void 0:this.activeLobbies.find(p=>p.currentUser.userId===t),h=new we(this.nchan,e,t,o,i,s?.onMessage,s?.onBothJoined,()=>this.removeActiveTable(h));this.activeTables.push(h);let u=h.join().catch(p=>{console.error(`Table ${e} join handshake failed:`,p)});o&&u.then(async()=>{if(!h.closed)try{await o.updatePresence({tableId:e})}catch(p){console.error("Failed to update presence after table join:",p)}});let d=Promise.resolve(h).finally(()=>{this.joiningTables.delete(a)});return this.joiningTables.set(a,{tableId:e,userId:t,isSpectator:i,promise:d}),d}tableKey(e,t,s){return`${e}|${t}|${s?"s":"p"}`}assertNoTableConflict(e,t,s){for(let i of this.joiningTables.values())if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already being joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`);for(let i of this.activeTables)if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,s){return this.joinTable(e,t,{...s,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(s=>this.joinLobby(s.user,s.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(s){console.error("Failed to refresh presence during session resume:",s)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var it=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],hi={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C","Billiard hall manager":"\uB2F9\uAD6C\uC7A5 \uB9E4\uB2C8\uC800","Anonymous guest":"\uC775\uBA85 \uC190\uB2D8","Regular guest":"\uB2E8\uACE8 \uC190\uB2D8","Ramen sales":"\uB77C\uBA74 \uD310\uB9E4","Wi-Fi fee":"\uC640\uC774\uD30C\uC774 \uC0AC\uC6A9\uB8CC","Cat treats":"\uACE0\uC591\uC774 \uAC04\uC2DD","Total revenue":"\uB204\uC801 \uB9E4\uCD9C","Ramen +{amount}":"\u{1F35C} \uB77C\uBA74 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} \uC640\uC774\uD30C\uC774 -{amount}","Cat treats -{amount}":"\u{1F408} \uACE0\uC591\uC774 \uAC04\uC2DD -{amount}"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF","Billiard hall manager":"\u30D3\u30EA\u30E4\u30FC\u30C9\u5834\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC","Anonymous guest":"\u533F\u540D\u306E\u304A\u5BA2\u3055\u3093","Regular guest":"\u5E38\u9023\u306E\u304A\u5BA2\u3055\u3093","Ramen sales":"\u30E9\u30FC\u30E1\u30F3\u8CA9\u58F2","Wi-Fi fee":"Wi-Fi\u5229\u7528\u6599","Cat treats":"\u732B\u306E\u304A\u3084\u3064","Total revenue":"\u7D2F\u8A08\u58F2\u4E0A","Ramen +{amount}":"\u{1F35C} \u30E9\u30FC\u30E1\u30F3 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} Wi-Fi -{amount}","Cat treats -{amount}":"\u{1F408} \u732B\u306E\u304A\u3084\u3064 -{amount}"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},pi="locale",ui=["locale","selector_lang"];try{for(let n of ui)localStorage.removeItem(n)}catch{}var at=n=>it.some(e=>e.code===n);function mi(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get(pi)?.trim().toLowerCase()||void 0}function gi(){if(typeof navigator>"u")return;let n=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of n){let t=String(e).toLowerCase().split("-")[0];if(at(t))return t}}function bi(){let n=mi();return n?at(n)?n:"en":gi()??"en"}var nt=class{#i=bi();#e=new Set;constructor(){this.#t()}get lang(){return this.#i}get languages(){return it}t(e,t){let s=hi[this.#i]?.[e]??e;if(t)for(let[i,a]of Object.entries(t))s=s.replaceAll(`{${i}}`,String(a));return s}set(e){if(!(!at(e)||e===this.#i)){this.#i=e,this.#t();for(let t of this.#e)t(e)}}onChange(e){return this.#e.add(e),()=>this.#e.delete(e)}#t(){if(typeof document>"u")return;let{htmlLang:e}=it.find(t=>t.code===this.#i)??{};document.documentElement.lang=e??this.#i}},g=new nt,S=class extends J{connectedCallback(){super.connectedCallback(),this._i18nUnsub=g.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var Se=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),fi={raceTo:"Race to",reds:"Reds",shotClock:"Shot clock",collaboration:"Collaboration",practice:"Practice"},ps=(n,e)=>n?Object.entries(n).filter(([,t])=>!(typeof t=="boolean"&&t===!1)).map(([t,s])=>{if(t.startsWith("handicap_")){let a=t.slice(9),r=e&&a===e?"Your handicap":"Handicap";return typeof s=="boolean"?r:`${r}: ${s}`}let i=fi[t]??t;return typeof s=="boolean"?i:`${i}: ${s}`}):[],rt=class extends S{static properties={challenge:{type:Object},sent:{type:Object},myId:{type:String}};static styles=[k,Ht,Ft];render(){return this.challenge?this._incoming(this.challenge):this.sent?this._sent(this.sent):c``}_incoming(e){let t={...e.options};if(Object.keys(t).some(i=>i.startsWith("handicap_"))){let i=localStorage.getItem(`handicap_${e.ruleType}`)||"15";t["handicap_"+this.myId]=i}let s=ps(t,this.myId);return c` <div class="banner">
      <div class="details">
        ${Ke(e.ruleType)} ${g.t(Ye(e.ruleType))}
      </div>
      <strong
        >${g.t("Challenge from {name}",{name:e.challengerName})}</strong
      >
      <div class="details">${s.map(i=>c`<span>${i}</span>`)}</div>
      <div class="row">
        <button
          class="btn-accept"
          aria-label=${g.t("Accept challenge")}
          @click=${()=>Se(this,"accept")}
        >
          ${g.t("Accept")}
        </button>
        <button
          class="btn-decline"
          aria-label=${g.t("Decline challenge")}
          @click=${()=>Se(this,"decline")}
        >
          ${g.t("Decline")}
        </button>
      </div>
    </div>`}_sent(e){let t=e.status==="pending",s=ps(e.options,this.myId);return c` <div class="banner ${e.status}">
      <div class="details">
        ${Ke(e.ruleType)} ${g.t(Ye(e.ruleType))}
      </div>
      ${s.length>0?c`<div class="details">${s.map(i=>c`<span>${i}</span>`)}</div>`:""}
      <strong
        >${t?g.t("Waiting for {name} to accept.",{name:e.recipientName}):g.t("{name} declined.",{name:e.recipientName})}</strong
      >
      <div class="row">
        ${t?c`<button
                class="btn-leave"
                @click=${()=>Se(this,"cancel")}
              >
                ${g.t("Cancel")}
              </button>`:c`<button
                aria-label=${g.t("Dismiss")}
                @click=${()=>Se(this,"dismiss")}
              >
                ✕
              </button>`}
      </div>
    </div>`}};customElements.define("challenge-banner",rt);var _e=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),ot=class n extends S{static properties={userId:{type:String},userName:{type:String},_expanded:{state:!0},_handicap:{state:!0}};static styles=[k,F,Jt];static SECTIONS=[{key:"eightball",label:"Eight Ball",img:"assets/eightball.png",rules:[{id:"eightball",label:"Eight Ball",img:"assets/eightball.png"},{id:"eightball",label:"Eight Ball (Free Aim)",img:"assets/eightball.png",options:{freeaim:"true"}},{id:"eightball",label:"Eight Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"nineball",label:"Nine Ball",img:"assets/nineball.png",rules:[{id:"nineball",label:"Nine Ball",img:"assets/nineball.png"},{id:"nineball",label:"Nine Ball (Free Aim)",img:"assets/nineball.png",options:{freeaim:"true"}},{id:"nineball",label:"Nine Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"snooker",label:"Snooker",img:"assets/snooker.png",rules:[{id:"snooker",label:"3 reds",img:"assets/baby.png",options:{reds:"3",tableSize:"6"}},{id:"snooker",label:"6 reds",img:"assets/snooker.png",options:{reds:"6",tableSize:"12"}},{id:"snooker",label:"10 reds",img:"assets/snooker.png",options:{reds:"10",tableSize:"12"}},{id:"snooker",label:"15 reds",img:"assets/snooker.png",options:{reds:"15",tableSize:"12"}},{id:"snooker",label:"6 reds (Free Aim)",img:"assets/snooker.png",options:{freeaim:"true",reds:"6",tableSize:"12"}}]},{key:"threecushion",label:"Three Cushion",img:"assets/threecushion.png",rules:[{id:"threecushion",label:"Small Table (15)",img:"assets/baby.png",options:{raceTo:"15",collaboration:!0,shotClock:"60",tableSize:"5"}},{id:"threecushion",label:"Race to 7",img:"assets/threecushion.png",options:{raceTo:"7"}},{id:"threecushion",label:"Race to 25",img:"assets/threecushion.png",options:{raceTo:"25"}},{id:"threecushion",label:"Collaboration (15)",img:"assets/threecushion.png",options:{raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Race to 15 (Free Aim)",img:"assets/threecushion.png",options:{freeaim:"true",raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Traditional (10)",img:"assets/threecushion.png",options:{raceTo:"10",practice:!1,shotClock:"45"}},{id:"threecushion",label:"Handicap",img:"assets/threecushion.png",options:{handicap:!0}}]},{key:"sagu",label:"Sagu",img:"assets/sagu.png",rules:[{id:"sagu",label:"Small Table (5)",img:"assets/baby.png",options:{raceTo:"5",tableSize:"5"}},{id:"sagu",label:"Race to 5",img:"assets/sagu.png",options:{raceTo:"5"}},{id:"sagu",label:"Race to 11",img:"assets/sagu.png",options:{raceTo:"11"}},{id:"sagu",label:"Handicap",img:"assets/sagu.png",options:{handicap:!0}}]},{key:"libre",label:"Libre",img:"assets/libre.png",rules:[{id:"libre",label:"Small Table (11)",img:"assets/baby.png",options:{raceTo:"11",tableSize:"5"}},{id:"libre",label:"Race to 11",img:"assets/libre.png",options:{raceTo:"11",shotClock:"30"}},{id:"libre",label:"Race to 25",img:"assets/libre.png",options:{raceTo:"25",shotClock:"30"}},{id:"libre",label:"Free Aim (5)",img:"assets/baby.png",options:{freeaim:"true",raceTo:"5",tableSize:"5",shotClock:"20"}},{id:"libre",label:"Handicap",img:"assets/libre.png",options:{handicap:!0,shotClock:"30"}}]}];constructor(){super(),this._expanded=null,this._handicap=15}_loadHandicap(e){let t=localStorage.getItem(`handicap_${e}`);if(t!==null){let s=parseInt(t,10);if(!isNaN(s)&&s>=5&&s<=30){this._handicap=s;return}}this._handicap=15}_onHandicapChange(e){let t=parseInt(e.target.value,10);this._handicap=t,this._expanded&&localStorage.setItem(`handicap_${this._expanded}`,String(t))}_toggle(e){let t=this._expanded===e;this._expanded=t?null:e,t||n.SECTIONS.find(i=>i.key===e)?.rules.some(i=>i.options?.handicap===!0)&&this._loadHandicap(e)}render(){return this.userId?c` <div
      class="backdrop"
      @click=${e=>e.target===e.currentTarget&&_e(this,"cancel")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label=${g.t("Select game type")}
      >
        <h3>${g.t("Challenge {name}",{name:this.userName})}</h3>
        <div class="sections">
          ${n.SECTIONS.map(e=>c` <div class="section">
                <button
                  type="button"
                  class="section-header${this._expanded===e.key?" active":""}"
                  @click=${()=>this._toggle(e.key)}
                  aria-label=${e.key}
                  aria-expanded=${this._expanded===e.key}
                >
                  <img src=${e.img} alt=${e.key} />
                  <span class="section-label">${g.t(e.label)}</span>
                </button>
                <div
                  class="section-body${this._expanded===e.key?" expanded":""}"
                >
                  ${e.rules.map(t=>c` <button
                        class="rule btn-challenge"
                        @click=${()=>{let s=t.options?{...t.options}:{};s.handicap===!0&&(s.handicap=String(this._handicap)),_e(this,"confirm",{ruleType:t.id,options:s})}}
                      >
                        <span class="icon-wrap">
                          <img src=${t.img} alt=${g.t(t.label)} />
                          ${t.options&&t.options.handicap!==!0?c`<span class="badge">${es(t.options)}</span>`:""}
                        </span>
                        ${t.options?.handicap===!0?c`
                                <span class="handicap-label"
                                  >${g.t("Handicap")}
                                  (${this._handicap})</span
                                >
                                <input
                                  type="range"
                                  min="5"
                                  max="30"
                                  step="1"
                                  .value=${String(this._handicap)}
                                  @input=${this._onHandicapChange}
                                  @click=${s=>s.stopPropagation()}
                                  class="handicap-inline-slider"
                                  aria-label="Handicap level"
                                />
                              `:c`${g.t(t.label)}`}
                      </button>`)}
                </div>
              </div>`)}
        </div>
        <button
          class="msg-btn"
          type="button"
          aria-label=${g.t("Send message")}
          @click=${()=>_e(this,"message")}
        >
          💬
        </button>
        <button class="cancel" @click=${()=>_e(this,"cancel")}>
          ${g.t("Cancel")}
        </button>
      </div>
    </div>`:c``}};customElements.define("challenge-modal",ot);var Ce=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),yi=/[.,!?;:)\]}'"»]+$/,vi=(n="")=>{let e=String(n),t=[],s=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,i=0,a;for(;(a=s.exec(e))!==null;){let r=a[0].replace(yi,"");a.index>i&&t.push(e.slice(i,a.index)),t.push(c`<a
        href=${/^www\./i.test(r)?`https://${r}`:r}
        target="_blank"
        rel="noopener noreferrer"
        >${r}</a
      >`),t.push(e.slice(a.index+r.length,a.index+a[0].length)),i=a.index+a[0].length}return i<e.length&&t.push(e.slice(i)),t},lt=class extends w{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[k,F,f`
      .modal {
        min-width: 280px;
        max-width: 360px;
      }
      .thread {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        max-height: 220px;
        overflow-y: auto;
        padding: 0.2rem 0;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }
      .thread::-webkit-scrollbar {
        display: none;
      }
      .msg {
        font-size: 0.82rem;
        padding: 0.25rem 0.5rem;
        border-radius: 6px;
        max-width: 85%;
        word-break: break-word;
      }
      .msg.mine {
        align-self: flex-end;
        background: #0d6efd;
        color: #fff;
      }
      .msg.theirs {
        align-self: flex-start;
        background: var(--surface);
        border: 1px solid var(--border);
        color: var(--text);
      }
      .msg a {
        text-decoration: underline;
        overflow-wrap: anywhere;
      }
      .msg.theirs a {
        color: var(--link);
      }
      /* The "mine" bubble is solid blue, so it needs its own link colour for contrast. */
      .msg.mine a {
        color: #cfe3ff;
      }
      .compose {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        background: var(--bg);
        border: 1px solid var(--border);
        border-radius: 20px;
        padding: 3px 3px 3px 10px;
      }
      .compose input {
        flex: 1;
        border: none;
        background: transparent;
        color: var(--text);
        font: inherit;
        font-size: 0.82rem;
        outline: none;
        padding: 0.2rem 0;
      }
      .compose button {
        background: #0d6efd;
        color: #fff;
        border: none;
        border-radius: 50%;
        width: 24px;
        height: 24px;
        min-width: 24px;
        min-height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        cursor: pointer;
        font-size: 0.75rem;
        transition: background-color 0.2s;
      }
      .compose button:hover {
        background: #0b5ed7;
      }
      .empty {
        font-size: 0.78rem;
        color: var(--text-muted);
        text-align: center;
        padding: 0.5rem 0;
      }
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let s=t.senderId,i=[...this._messages.get(s)??[],t];if(this._messages=new Map(this._messages).set(s,i),s!==this.targetId){let a=(this._unread.get(s)??0)+1;this._unread=new Map(this._unread).set(s,a),Ce(this,"unread-changed",{userId:s,count:a})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),Ce(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),s=t.value.trim();if(!s||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,s);let a={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:s},r=[...this._messages.get(this.targetId)??[],a];this._messages=new Map(this._messages).set(this.targetId,r),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let s=this.shadowRoot.querySelector("input");s&&s.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let s=this.shadowRoot.querySelector(".thread");s&&(s.scrollTop=s.scrollHeight)}}}render(){if(!this.targetId)return c``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return c` <div
      class="backdrop"
      @click=${s=>s.target===s.currentTarget&&Ce(this,"close")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chat with ${this.targetName}"
      >
        <h3>💬 ${this.targetName}</h3>
        <div class="thread">
          ${t.length===0?c`<div class="empty">No messages yet</div>`:t.map(s=>c`<div
                      class="msg ${s.senderId===e?"mine":"theirs"}"
                    >
                      ${vi(s.text)}
                    </div>`)}
        </div>
        <form class="compose" @submit=${this._send}>
          <input
            type="text"
            name="message"
            placeholder="Message…"
            autocomplete="off"
            aria-label="Message text"
          />
          <button type="submit" aria-label="Send message">➤</button>
        </form>
        <button class="cancel" @click=${()=>Ce(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",lt);var xi=[{userId:"bot-clawbreak",userName:"ClawBreak",isBot:!0,meta:{country:"BOT"}},{userId:"bot-thefarjaw",userName:"TheFarJaw",isBot:!0,meta:{country:"BOT"}}],ct=class extends w{static properties={theme:{type:String,reflect:!0,attribute:"theme"},handoff:{type:Boolean},ruleType:{type:String,attribute:"rule-type"},noVersion:{type:Boolean,attribute:"no-version"}};static styles=[j,f`
      :host {
        display: contents;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 101;
        pointer-events: none;
      }
      .overlay > * {
        pointer-events: auto;
      }
      challenge-banner {
        position: fixed;
        top: 5rem;
        left: 50%;
        transform: translateX(-50%);
        width: min(26rem, calc(100vw - 1rem));
        z-index: 102;
      }
    `];#i={...qt,settled:!1};#e=null;#t;#n;#o;#l=null;#a=null;#p=new Map;#s=null;#u=null;#c=!1;constructor(){super(),this.#t=y.clientId,this.#n=y.userName;let e=new URLSearchParams(location.search),t=e.get("opponent.userId"),s=e.get("tournamentId")||e.get("arenaId")||e.get("arena");if(t&&!s){let a={},r=e.get("tableSize")||e.get("tablesize");r&&(a.tableSize=r);let l=e.get("raceTo")||e.get("raceto");l&&(a.raceTo=l);let o=e.get("shotClock")||e.get("shotclock");o&&(a.shotClock=o);let h=e.get("reds");h&&(a.reds=h);let u=e.get("freeaim");u&&(a.freeaim=u);let d=e.get("collaboration");d&&(a.collaboration=d);let p=e.get("practice");p&&(a.practice=p);let m=(e.get("acceptTableId")||"").trim(),v={opponentId:t,opponentName:e.get("opponent.userName")||t,ruleType:e.get("ruletype")||"nineball",nextTurnId:e.get("nextTurnId"),options:Object.keys(a).length>0?a:void 0};/^[\w-]{1,64}$/.test(m)?this.#u={...v,tableId:m}:this.#s=v;let b=new URL(location.href);b.searchParams.delete("opponent.userId"),b.searchParams.delete("opponent.userName");let L=[];for(let C of b.searchParams.keys())(C.startsWith("opponent.")||C.startsWith("custom."))&&L.push(C);for(let C of L)b.searchParams.delete(C);b.searchParams.delete("ruletype"),b.searchParams.delete("nextTurnId"),b.searchParams.delete("tableSize"),b.searchParams.delete("tablesize"),b.searchParams.delete("raceTo"),b.searchParams.delete("raceto"),b.searchParams.delete("shotClock"),b.searchParams.delete("shotclock"),b.searchParams.delete("reds"),b.searchParams.delete("freeaim"),b.searchParams.delete("collaboration"),b.searchParams.delete("practice"),b.searchParams.delete("acceptTableId"),history.replaceState(null,"",b)}let i=`https://${te}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(i=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`),this.#o=new ke({baseUrl:i})}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onUserChanged=e=>{this.#t=e.detail.userId,this.#n=e.detail.userName,this.#e?this.#e.updatePresence({userId:this.#t,userName:this.#n}).catch(t=>console.error("Failed to update presence:",t)):this._connect().catch(t=>console.error("Lobby connect failed:",t))},document.addEventListener("user-name-changed",this._onUserChanged),this.addEventListener("challenge",this._onListChallenge),this.addEventListener("open-chat",this._onListChat),this.addEventListener("spectate",this._onListSpectate),this._connect().catch(e=>console.error("Lobby connect failed:",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("user-name-changed",this._onUserChanged),this.removeEventListener("challenge",this._onListChallenge),this.removeEventListener("open-chat",this._onListChat),this.removeEventListener("spectate",this._onListSpectate);try{this.#e?.leave(),this.#o?.stop()}catch{}}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_onListChallenge=e=>{this.openChallenge(e.detail)};_onListChat=e=>{this.openChat(e.detail)};_onListSpectate=e=>{let t=e.detail;window.location.href=Vt({tableId:t.tableId,userId:this.#t,userName:this.#n,ruleType:t.ruleType||"nineball",options:t.options})};openChallenge(e){let t=this.#h.find(s=>s.userId===e);this.#l={userId:e,userName:t?.userName??e},this.requestUpdate()}openChat(e){let t=this.#h.find(s=>s.userId===e);this.#a={userId:e,userName:t?.userName??e},this.requestUpdate()}dispatch(e){let t=this.#i.currentMatch;this.#i=Yt(this.#i,{...e,myId:this.#t}),e.type==="CHALLENGE_MSG"&&this.#x(e.payload);let s=this.#i.currentMatch;s&&(!t||t.tableId!==s.tableId)&&this.#r("match-ready",{match:s,userId:this.#t,userName:this.#n,custom:this.localCustom}),this.#r("lobby-state",this.#i),this.requestUpdate()}#r(e,t){this.dispatchEvent?.(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#f(){if(!this.#s||!this.#i.connected)return;let e=this.#s.opponentId;!this.#d&&this.#i.users.some(t=>t.userId===e)&&this.#y(e,this.#s.ruleType,this.#s.options,this.#s.nextTurnId)}#v(){let e=this.#u;if(this.#u=null,!(!e||!this.#i.connected)){if(!this.#m.some(t=>t.userId===e.opponentId)){this.#s=e,this.#f();return}this.dispatch({type:"CHALLENGE_MSG",payload:{type:"offer",challengerId:e.opponentId,challengerName:e.opponentName,challengeeId:this.#t,ruleType:e.ruleType,tableId:e.tableId,options:e.options,nextTurnId:e.nextTurnId}}),this.#b(e.opponentId,e.nextTurnId).catch(t=>console.error("Handoff accept failed:",t))}}#x(e){if(this.#s&&(e.challengerId===this.#s.opponentId||e.challengeeId===this.#s.opponentId)&&(e.type==="decline"||e.type==="cancel")&&(this.#s=null),e.type==="offer"&&e.challengeeId===this.#t&&this.#s&&this.#s.opponentId===e.challengerId){let t=this.#s.nextTurnId;this.#s=null;let s=this.#d;s&&s.challengeeId===e.challengerId&&s.status==="pending"?this.#t<e.challengerId&&this.#b(e.challengerId,t).catch(i=>console.error("Simultaneous auto-accept failed:",i)):this.#b(e.challengerId,t).catch(i=>console.error("Auto-join accept failed:",i))}}get state(){return this.#i}get lobby(){return this.#e}get users(){return this.#i.users}get visibleUsers(){return this.#h}get myId(){return this.#t}get myName(){return this.#n}get pendingChats(){return this.#p}get#m(){return this.#i.users}get#g(){return Object.values(this.#i.challenges).find(e=>e.challengeeId===this.#t&&e.status==="pending")}get#d(){return Object.values(this.#i.challenges).find(e=>e.challengerId===this.#t)}get#h(){return[...this.#m,...xi]}get localCustom(){let e=y.getCustom();if(e.emoji===void 0||e.emoji===null){let t=this.#m.find(s=>s.userId===this.#t)?.meta?.country;if(t)return{...e,emoji:ue(t).emoji}}return e}async _connect(){this.noVersion||this.#o.setVersion(de(ce)),this.#e=await this.#o.joinLobby({messageType:"presence",type:"join",userId:this.#t,userName:this.#n,...this.ruleType?{ruleType:this.ruleType}:{}},{onChallengeSent:()=>ie("createTable"),onChallengeAccepted:()=>ie("joinTable")}),this.#r("lobby-ready",{lobby:this.#e}),this.dispatch({type:"CONNECTED",payload:!0}),this.dispatch({type:"SETTLED",payload:!1}),this.#e.onUsersChange(e=>{this.dispatch({type:"USERS_UPDATE",payload:e}),this.#r("users-change",e)}),this.#e.onChat?.(e=>{if(this.#c||!e?.text||!this.handoff)return;let t=this.#m.find(s=>s.userId===e.senderId)?.userName||e.senderId;this.#a={userId:e.senderId,userName:t},this.requestUpdate()}),this.#e.onChallenge(e=>{e.options?.tournamentId||this.#c||(this.dispatch({type:"CHALLENGE_MSG",payload:e}),this.#e.settled&&e.type==="offer"&&e.challengeeId===this.#t&&document.hidden&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("Challenge received!",{body:`${e.challengerName} challenged you to ${e.ruleType}`,icon:"/assets/threecushion.png"}))}),this.#e.onSettled(async()=>{this.dispatch({type:"SETTLED",payload:!0}),this.#u?this.#v():this.#f(),await this.updateComplete,this.querySelector?.("online-users")?.autoExpandIfSupported?.()})}async#y(e,t,s,i){this.#s&&this.#s.opponentId===e||(this.#s=null);let r=this.#h.find(o=>o.userId===e);if(r?.isBot){this.#r("bot-challenge",{user:r,ruleType:t,options:s,userId:this.#t,userName:this.#n,custom:this.localCustom});return}let l=this.#e?await this.#e.challenge(e,t,s,i,this.localCustom):"test-"+Math.random().toString(36).slice(2,4);this.dispatch({type:"CHALLENGE_SENT",payload:{challengerId:this.#t,challengeeId:e,recipientName:r?.userName||e,ruleType:t,options:s,tableId:l,nextTurnId:i}})}async#w(){this.#s=null;let e=this.#d;e?.status==="pending"&&(this.#e&&await this.#e.cancelChallenge(e.challengeeId,e.ruleType),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId}))}async#b(e,t){let s=e?this.#i.challenges[e]:this.#g;if(!s)return;let i={...s.options};if(Object.keys(i).some(a=>a.startsWith("handicap_"))){let a=localStorage.getItem(`handicap_${s.ruleType}`)||"15";i["handicap_"+this.#t]=a}this.#e&&await this.#e.acceptChallenge(s.challengerId,s.ruleType,s.tableId,i,s.challengerName,t,this.localCustom),this.dispatch({type:"CHALLENGE_MSG",payload:{type:"accept",challengerId:s.challengerId,challengerName:s.challengerName,challengeeId:this.#t,ruleType:s.ruleType,tableId:s.tableId,options:i,nextTurnId:t,custom:this.localCustom}}),this.#s=null}#k(){let e=this.#g;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[s,i]of Object.entries(e.options??{}))t.searchParams.set(s,String(i));location.href=t.toString()}async#S(){this.#s=null;let e=this.#g;e&&(this.#e&&await this.#e.declineChallenge(e.challengerId,e.ruleType,e.challengerName),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengerId}))}#_(){this.#s=null;let e=this.#d;e&&this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId})}logInfo(){let e=[...this.#h].filter(t=>t.meta?.country!=="BOT").map(t=>{let{meta:s={},...i}=t,{ts:a,...r}=s;return{...i,meta:r}});console.log("=== USERS ==="),console.log(JSON.stringify(e,null,2)),console.log("=== MY INFO ==="),console.log(JSON.stringify({myId:this.#t,myName:this.#n})),console.log("=== NCHAN RECORDED MESSAGES ==="),console.log(this.#o.recordedMessages)}pausePresence(){this.#e?.pauseHeartbeat()}resumePresence(){this.#e?.resumeHeartbeat(),this.refreshPresence()}refreshPresence(){this.#e?.syncPresence({type:"heartbeat"}).catch(e=>console.error("lobby-session: refreshPresence failed",e))}pauseMessages(){this.#c=!0,this.#a=null,this.requestUpdate()}resumeMessages(){this.#c=!1,this.requestUpdate()}render(){let e=this.#l;return c`
      <slot></slot>
      <div class="overlay">
        <challenge-banner
          .challenge=${this.#g}
          .sent=${this.#d}
          myId=${this.#t}
          @accept=${()=>this.handoff?this.#k():this.#b()}
          @decline=${()=>this.#S()}
          @cancel=${()=>this.#w()}
          @dismiss=${()=>this.#_()}
        >
        </challenge-banner>
        <challenge-modal
          .userId=${e?.userId??null}
          .userName=${e?.userName??""}
          @confirm=${t=>{let s={...t.detail.options};s.handicap&&(s["handicap_"+this.#t]=s.handicap,delete s.handicap),this.#y(e.userId,t.detail.ruleType,s),this.#l=null}}
          @message=${()=>{this.#a={userId:e.userId,userName:e.userName},this.#l=null,this.requestUpdate()}}
          @cancel=${()=>{this.#l=null,this.requestUpdate()}}
        >
        </challenge-modal>
        <message-modal
          .lobby=${this.#e}
          .paused=${this.#c}
          .targetId=${this.#a?.userId??null}
          .targetName=${this.#a?.userName??""}
          @close=${()=>{this.#a=null,this.requestUpdate()}}
          @unread-changed=${t=>{this.#p=new Map(this.#p).set(t.detail.userId,t.detail.count),this.#r("chats-change",this.#p),this.requestUpdate()}}
        >
        </message-modal>
      </div>
    `}};customElements.define("lobby-session",ct);var wi=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],us=n=>{let e=0,t=0;for(let s of n){let i=s.codePointAt(0),a=wi.find(([r,l])=>i>=r&&i<=l);a?t+=a[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},dt=class extends S{static properties={_dotColor:{state:!0}};static styles=Gt;constructor(){super(),this._clientId=y.clientId,this._name=y.userName,this._dotColor=y.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||Ze();this._name=t,y.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if($)return c``;let e=y.userName,t=me(e),s=t?g.t("Click to change name"):void 0;return this.classList.toggle("anon",t),c` <div
      class="badge"
      style="--dot-color:${this._dotColor}"
      title=${s}
      @click=${this._onBadgeClick}
    >
      <span class="dot"></span>
      <input
        size="1"
        maxlength="12"
        .value=${e}
        name="name"
        autocomplete="nickname"
        style="width: ${us(e)}"
        aria-label="Display name"
        @input=${i=>i.target.style.width=us(i.target.value)}
        @change=${i=>this._commit(i.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?c`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",dt);var ms="visits",ki=1e4,Si=n=>{if(!me(n))return 0;try{let e=Number(localStorage.getItem(ms)||0)+1;return localStorage.setItem(ms,String(e)),e}catch{return 0}},_i=n=>n>5&&n%6===0,ht=class extends S{static properties={_hint:{state:!0}};static styles=f`
    :host {
      display: contents;
    }
    .name-hint {
      position: absolute;
      top: calc(100% + 10px);
      /* The panel is 16rem wide and its point sits 75% across it, so the 4rem
         right of the point is where the badge's bottom-left corner lands. */
      right: calc(100% - 4rem);
      z-index: 3;
      width: min(16rem, calc(100vw - 1rem));
      padding: 0.5rem 0.7rem;
      background: #000;
      border: 1px solid #000;
      border-radius: 6px;
      color: #fff;
      font-size: 0.95rem;
      line-height: 1.35;
      pointer-events: none;
      /* The same green glow the anonymous badge carries, so the hint and the
         button read as one thing. */
      box-shadow:
        0 0 3px rgba(100, 255, 131, 0.45),
        0 0 7px rgba(100, 255, 131, 0.2);
    }
    /* The point: a black square turned 45 degrees, 75% across the panel, so it
       rises at the badge's bottom-left corner. It overlaps the panel by 4px,
       which hides the seam where the two shapes meet. */
    .name-hint::after {
      content: "";
      position: absolute;
      top: -5px;
      right: 25%;
      width: 8px;
      height: 8px;
      margin-right: -4px;
      background: #000;
      transform: rotate(45deg);
    }
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!$&&!e.has("nohint")&&_i(Si(y.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,ki)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?c`<div class="name-hint" role="status">
      ${g.t("Click to pick a nickname")}
    </div>`:c``}};customElements.define("name-hint",ht);var Ie=null,Ci=()=>(Ie||(Ie=fetch(`${pe}/api/arena/winners`).then(n=>n.ok?n.json():Promise.reject(new Error(String(n.status)))).then(n=>Array.isArray(n?.winners)?n.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(Ie=null,null))),Ie),pt=class extends J{static styles=f`
    :host {
      position: relative;
      display: inline-flex;
      width: 0;
      min-width: 0;
    }
    .trophy-stack {
      position: absolute;
      right: -0.1rem;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: row;
      gap: 0.05rem;
      /* stack grows leftward from the badge */
      flex-direction: row-reverse;
    }
    .trophy {
      font-size: 0.95rem;
      line-height: 1;
      user-select: none;
      text-decoration: none;
      cursor: pointer;
    }
    .trophy:hover {
      opacity: 0.8;
    }
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),$||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await Ci(),this._recheck()}_recheck(){let e=(y.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(s=>typeof s.userName=="string"&&s.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return $||!this._trophies.length?c``:c`
      <span class="trophy-stack">
        ${this._trophies.map(e=>c`
            <a
              class="trophy"
              href="lobby?arenaId=${encodeURIComponent(e.arenaId)}"
              rel="nofollow"
              title="Arena winner (${e.arenaId})"
              aria-label="Arena trophy - view arena ${e.arenaId}"
              >🏆</a
            >
          `)}
      </span>
    `}};customElements.define("trophy-item",pt);var Ii=`https://${te}/api/stats`,ut=class extends w{static styles=f`
    :host {
      display: block;
      font-family: inherit;
    }
    .loading {
      color: var(--text-muted, #757575);
      font-size: 0.85rem;
    }
    .uptime {
      font-size: 0.78rem;
      color: var(--text-muted, #757575);
      margin: 0 0 0.2rem;
      line-height: 1.3;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      columns: 3;
    }
    li {
      display: flex;
      align-items: center;
      gap: 0.1rem;
      font-size: 0.88rem;
      padding: 0.02rem 0;
      line-height: 1.25;
    }
    .count {
      color: var(--text-muted, #757575);
      font-size: 0.78rem;
    }
  `;connectedCallback(){super.connectedCallback(),fetch(Ii,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let s of Object.values(e)){let i=s.split("|")[0]||"XX";t[i]=(t[i]??0)+1}return Object.entries(t).sort((s,i)=>i[1]-s[1])}render(){if(this._err)return c`<span class="loading">Could not load stats.</span>`;if(!this._data)return c`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,s=this._countryCounts(t??{}),i=s.reduce((a,[,r])=>a+r,0);return c` <div class="uptime">
        ${i} unique
        visitors${e?c` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${s.map(([a,r])=>c`
            <li>
              ${ue(a).emoji} <span>${a}</span>
              <span class="count">${r}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",ut);var mt=class n extends S{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[k,F,f`
      .modal {
        padding: 0.7rem 1rem;
        gap: 0.3rem;
      }
      h3 {
        margin: 0 0 0.1rem;
        font-size: 0.9rem;
      }
      .burger {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0rem 0.1rem;
        color: var(--text-muted);
        line-height: 1;
        min-width: 28px;
        min-height: 32px;
      }
      .burger:hover {
        color: var(--text);
        background: none;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.82rem;
        color: var(--text);
        line-height: 1.3;
      }
      .section-title {
        font-size: 0.7rem;
        font-weight: bold;
        color: var(--text-muted);
        text-transform: uppercase;
        margin-top: 0.3rem;
        margin-bottom: 0.1rem;
        border-bottom: 1px solid var(--border-light);
        padding-bottom: 1px;
      }
      label {
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.3rem;
      }
      a {
        color: var(--link);
        text-decoration: none;
        font-size: 0.82rem;
        display: flex;
        align-items: center;
        gap: 0.4rem;
      }
      a:hover {
        text-decoration: underline;
      }
      .copied-badge {
        background: #198754;
        color: white;
        font-size: 0.65rem;
        padding: 1px 4px;
        border-radius: 4px;
        margin-left: 4px;
        animation: fadein 0.2s;
      }
      @keyframes fadein {
        from {
          opacity: 0;
          transform: translateY(5px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .lod-label {
        font-weight: bold;
        color: var(--link);
      }
      .ping {
        margin-left: auto;
        font-variant-numeric: tabular-nums;
      }

      /* Toggle Switch CSS */
      .switch {
        position: relative;
        display: inline-block !important;
        width: 30px;
        height: 16px;
        margin-left: auto;
      }
      .switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }
      /* The input is zero-sized, so the focus ring is drawn on the track. */
      .switch input:focus-visible + .slider {
        outline: 2px solid var(--link);
        outline-offset: 2px;
      }
      .slider {
        position: absolute;
        cursor: pointer;
        inset: 0;
        background-color: var(--btn-border);
        transition: 0.2s;
        border-radius: 16px;
      }
      .slider:before {
        position: absolute;
        content: "";
        height: 10px;
        width: 10px;
        left: 3px;
        bottom: 3px;
        background-color: var(--surface);
        transition: 0.2s;
        border-radius: 50%;
      }
      input:checked + .slider {
        background-color: #0d6efd;
      }
      input:checked + .slider:before {
        transform: translateX(14px);
      }

      /* Styled Quality Range Slider */
      input[type="range"] {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 4px;
        background: var(--border);
        border-radius: 2px;
        outline: none;
        margin: 0.15rem 0;
      }
      input[type="range"]::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #0d6efd;
        cursor: pointer;
        transition: transform 0.1s;
      }
      input[type="range"]::-webkit-slider-thumb:hover {
        transform: scale(1.2);
      }
      input[type="range"]::-moz-range-thumb {
        width: 14px;
        height: 14px;
        border: none;
        border-radius: 50%;
        background: #0d6efd;
        cursor: pointer;
        transition: transform 0.1s;
      }
      input[type="range"]::-moz-range-thumb:hover {
        transform: scale(1.2);
      }

      /* Customisation picker iframe overlay (80% of screen) */
      .picker-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 200;
      }
      .picker-frame {
        width: 80vw;
        height: 80vh;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
      }
      .picker-frame iframe {
        width: 100%;
        height: 100%;
        border: none;
        display: block;
      }
      .customise-btn {
        width: 4.5rem;
      }
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),s=performance.now();try{let i=await fetch(Wt,{cache:"no-store",signal:e.signal});if(!i.ok)throw new Error(`Ping failed: ${i.status}`);this._ping=`${((performance.now()-s)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let i=Math.max(0,2e3-(performance.now()-s));this._pingTimer=setTimeout(()=>this._samplePing(),i)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return c`
      <button
        class="burger"
        aria-label=${g.t("Customise settings")}
        title=${g.t("Customise settings")}
        aria-expanded="${this._open}"
        @click=${this._toggle}
      >
        &#9776;
      </button>
      ${this._open?c` <div
                class="backdrop"
                @click=${e=>e.target===e.currentTarget&&this._close()}
              >
                <div
                  class="modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label=${g.t("Settings")}
                >
                  <h3>${g.t("Settings")}</h3>

                  <div class="section-title">${g.t("Preferences")}</div>
                  <div class="row">
                    <label for="pref-dark-mode">Dark mode</label>
                    <label class="switch">
                      <input
                        id="pref-dark-mode"
                        type="checkbox"
                        .checked=${this._theme==="dark"}
                        @change=${this._setTheme}
                      />
                      <span class="slider"></span>
                    </label>
                  </div>
                  <div class="row">
                    <label for="pref-notifications">Enable notifications</label>
                    <label class="switch">
                      <input
                        id="pref-notifications"
                        type="checkbox"
                        .checked=${this._notifEnabled}
                        @change=${this._toggleNotifications}
                      />
                      <span class="slider"></span>
                    </label>
                  </div>
                  <div class="row">
                    <label for="pref-flip-x">Flip X Axis</label>
                    <label class="switch">
                      <input
                        id="pref-flip-x"
                        type="checkbox"
                        .checked=${y.flip}
                        @change=${e=>y.setFlip(e.target.checked)}
                      />
                      <span class="slider"></span>
                    </label>
                  </div>
                  <div class="row">
                    <label for="pref-proxy">Use proxy to connect</label>
                    <label class="switch">
                      <input
                        id="pref-proxy"
                        type="checkbox"
                        .checked=${y.useProxy}
                        @change=${e=>y.setUseProxy(e.target.checked)}
                      />
                      <span class="slider"></span>
                    </label>
                  </div>
                  <div class="row">
                    <span>Ping</span>
                    <span class="ping">${this._ping??"\u2014"}</span>
                  </div>

                  <div class="section-title">${g.t("Graphics")}</div>
                  <div
                    class="row"
                    style="flex-direction: column; align-items: flex-start; gap: 2px;"
                  >
                    <label for="quality-range" style="font-size: 0.75rem;"
                      >Quality:
                      <span class="lod-label"
                        >${n.LOD_LABELS[y.lod]||y.lod}</span
                      ></label
                    >
                    <input
                      id="quality-range"
                      type="range"
                      min="0"
                      max="4"
                      step="1"
                      .value=${y.lod}
                      @input=${e=>y.setLod(e.target.value)}
                    />
                  </div>

                  <div class="section-title">${g.t("Customise")}</div>
                  <div class="row">
                    <button
                      class="customise-btn"
                      @click=${()=>this._picker="cue"}
                    >
                      Cue
                    </button>
                    <button
                      class="customise-btn"
                      @click=${()=>this._picker="wall"}
                    >
                      Wall
                    </button>
                  </div>

                  <div class="section-title">${g.t("Links")}</div>
                  <div class="row">
                    <a
                      href="https://github.com/tailuge/wbilliards/releases/latest"
                      target="_blank"
                      rel="noopener"
                      >Download for Android</a
                    >
                  </div>
                  <div class="row">
                    <a
                      href="https://github.com/tailuge/tbilliards/releases/latest"
                      target="_blank"
                      rel="noopener"
                      >Download for Mac / Windows / Linux</a
                    >
                  </div>
                  <div class="row">
                    <a
                      href="#"
                      @click=${e=>{e.preventDefault(),this._share()}}
                    >
                      Share
                      ${this._copied?c`<span class="copied-badge">Copied!</span>`:""}
                    </a>
                  </div>
                  <div class="row"><a href="./arena">Arenas</a></div>
                  <div class="row">
                    <a
                      href="https://github.com/tailuge/billiards/issues"
                      target="_blank"
                      rel="noopener"
                      >Support</a
                    >
                  </div>
                  <div class="row">
                    <a
                      href="https://github.com/tailuge/billiards"
                      target="_blank"
                      rel="noopener"
                      >Contribute</a
                    >
                  </div>
                  <div class="row">
                    <a
                      href="https://billiards-network.onrender.com/usage.html"
                      target="_blank"
                      rel="noopener"
                      >Usage</a
                    >
                  </div>

                  <div>
                    <strong style="font-size:0.82rem"
                      >${g.t("Recent visitors")}</strong
                    ><stats-panel></stats-panel>
                  </div>

                  <button
                    class="cancel"
                    @click=${this._close}
                    style="margin-top: 0.4rem;"
                  >
                    Close
                  </button>
                </div>
              </div>
              ${this._picker?c`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?c`<iframe src="./cue" title="Cue"></iframe>`:c`<iframe
                                  src="./wall?userName=${encodeURIComponent(y.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",mt);var $i=typeof location<"u"&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"),gt=$i?"../lobby.html":"../lobby",Ei="../assets/threecushion.png",Ti=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},bt=class extends w{static properties={theme:{type:String,reflect:!0,attribute:"theme"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noLobbyLink:{type:Boolean,attribute:"no-lobby-link"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[j,k,f`
      :host {
        display: block;
        background: var(--bg);
        color: var(--text);
        font-family: Exo, "Exo Fallback", sans-serif;
        font-weight: 200;
        font-size: 0.85rem;
      }
      .topbar {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        flex-shrink: 0;
        position: sticky;
        top: 0;
        z-index: 2;
        padding: 0.25rem 0;
        background: var(--bg);
      }
      .topbar .logo {
        width: 32px;
        height: 32px;
        flex-shrink: 0;
        filter: grayscale(100%);
        opacity: 0.7;
      }
      .topbrand {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        text-decoration: none;
        color: inherit;
        flex-shrink: 0;
      }
      .topbrand:hover {
        opacity: 0.85;
      }
      .topbrand .logo {
        opacity: 1;
        transition: opacity 0.2s;
      }
      h1.title {
        flex: 1;
        min-width: 0;
        margin: 0;
        font-size: 1rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--text-dim);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      h1.title a {
        color: inherit;
        text-decoration: none;
      }
      h1.title a:hover {
        text-decoration: underline;
      }
      h1.title .version {
        font-size: 0.65rem;
        color: var(--text-dim);
        margin-left: 0.25rem;
        vertical-align: super;
        font-weight: 200;
      }
      .topbar user-badge {
        min-width: 0;
      }
      /* The name hint hangs off the badge. It is absolute inside this wrapper,
         so it needs no measurement: the wrap is exactly as wide as the badge. */
      .badge-wrap {
        position: relative;
        display: flex;
        min-width: 0;
      }
      .topbar settings-modal {
        flex-shrink: 0;
      }
      /* Always shown, centred over the top bar (absolute, out of the flex flow) so it never
         shoves or overlaps the trophy cups and other header controls. It is just a link to
         the lobby (which owns the challenge banner); the online count it shows on pages that
         opt in is the only thing that varies, and it glints when the figure moves. */
      .top-link {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 1;
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 26px;
        height: 26px;
        padding: 0 4px;
        background: var(--bg);
        font-size: 12px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        line-height: 1;
        text-decoration: none;
        border: 1px solid var(--border);
        border-radius: 3px;
        color: inherit;
        /* The glint sweep's colour: white on the dark theme, a dark sheen on
           the light one, where a white gradient would vanish into the page. */
        --glint-bg: linear-gradient(
          135deg,
          rgb(255 255 255 / 0%) 46%,
          rgb(255 255 255 / 90%) 50%,
          rgb(255 255 255 / 0%) 54%
        );
      }

      /* A live count that moved: the lobby's challenge glint, swept once along
         the button's border. The gradient is drawn as a 1px ring by masking out
         the content box, so it highlights the edge rather than the label. */
      .top-link::after {
        content: "";
        position: absolute;
        inset: -1px;
        padding: 1px;
        border-radius: inherit;
        background-image: var(--glint-bg);
        background-size: 200% 200%;
        background-position: 100% 100%;
        mask:
          linear-gradient(#000 0 0) content-box,
          linear-gradient(#000 0 0);
        mask-composite: exclude;
        opacity: 0;
        pointer-events: none;
      }

      :host([theme="light"]) .top-link {
        --glint-bg: linear-gradient(
          135deg,
          rgb(0 0 0 / 0%) 46%,
          rgb(0 0 0 / 45%) 50%,
          rgb(0 0 0 / 0%) 54%
        );
      }

      .top-link--glint::after {
        animation: online-glint 0.5s ease-out 1;
      }

      @keyframes online-glint {
        0% {
          opacity: 0;
          background-position: 100% 100%;
        }
        12% {
          opacity: 1;
        }
        85% {
          opacity: 1;
        }
        100% {
          opacity: 0;
          background-position: 0% 0%;
        }
      }
      .top-link:hover {
        border-color: var(--text-dim);
      }
      .top-link:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 1px;
      }
      /* The live count is Hangul plus digits: no uppercase and no tracking, so
         the phrase stays compact between the brand and the trophy rail. */
      .top-link--online {
        letter-spacing: 0;
        text-transform: none;
        white-space: nowrap;
      }
      /* The figure is the part that moves with presence, so it carries both the
         emphasis and the throb: 600 is the heaviest weight the page's Exo faces
         ship, and only the number breathes, so the surrounding 온라인 … 명 stays
         steady while the figure draws the eye. */
      .top-link--online strong {
        font-weight: 600;
        animation: online-pulse 2s ease-in-out infinite;
      }
      @keyframes online-pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.45;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .top-link--online strong {
          animation: none;
        }
        .top-link--glint::after {
          animation: none;
        }
      }
    `];constructor(){super(),this.theme=Ti(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onUsers=t=>this._applyUsers(t.detail),document.addEventListener("users-change",this._onUsers);let e=this.closest("lobby-session");e?.lobby&&this._applyUsers(e.users)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this._onUsers)}_applyUsers(e){let t=Array.isArray(e)?e.length:0,s=this._countKnown&&t!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=t,s&&this.onlineCount&&this._glint()}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,s=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,i=c`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,a=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?i:this.onlineCount?"\uB85C\uBE44":"Lobby",r=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${s} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",l=e?"top-link--online":"";return c`
      <header class="topbar">
        <a href=${gt} class="topbrand" aria-label="Billiards lobby"
          ><img src=${Ei} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${gt}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${de(ce)}</a
          >
        </h1>
        ${this.noLobbyLink?"":c`<a
                class="top-link ${l} ${this._glinting?"top-link--glint":""}"
                href=${gt}
                aria-label=${r}
                title=${r}
                @animationend=${()=>{this._glinting=!1}}
                >${a}</a
              >`}
        <trophy-item></trophy-item>
        <div class="badge-wrap">
          <user-badge></user-badge>
          ${this.nameHint?c`<name-hint></name-hint>`:""}
        </div>
        <settings-modal
          @theme-changed=${o=>this._onThemeChanged(o)}
        ></settings-modal>
      </header>
    `}};customElements.define("app-topbar",bt);ie("reveal");var Ee="reveal:collection",wt="reveal:removed",ys="reveal:deck",_=[{id:"kids",label:"K-idols",title:"K-Pot Idol",mode:"k-idols",dataId:"challenge-data"},{id:"china",label:"\u7231\u8C46",title:"C-Pot Idol",mode:"aidou",dataId:"china-data"},{id:"taipei",label:"Taipei",title:"Taipei",mode:"taipei",dataId:"taipei-data"},{id:"cars",label:"SuperCars",title:"SuperCars",mode:"supercars",dataId:"cars-data"},{id:"pokemon",label:"Pokemon",title:"Pok\xE9pot",mode:"pokepot",dataId:"pokemon-data"},{id:"starwars",label:"Star Wars",title:"Star Wars",mode:"starwars",dataId:"starwars-data"},{id:"anime",label:"\u30A2\u30CB\u30E1",title:"\u30A2\u30CB\u30E1",mode:"anime",dataId:"anime-data"},{id:"manga",label:"\u6F2B\u753B",title:"\u6F2B\u753B",mode:"manga",dataId:"manga-data"},{id:"kfood",label:"\uC57C\uC2DD \uB300\uC794\uCE58",title:"\uC57C\uC2DD \uB300\uC794\uCE58",mode:"yasik",dataId:"kfood-data"},{id:"stars",label:"Stars",title:"Stars",mode:"stars",dataId:"vogue-data"}],Te=_.reduce((n,e)=>n+$e(e.dataId).length,0)||20;function gs(n){return n.toLowerCase().replace(/[()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)}function vs(n,e){let t=gs(n);if(t)return t;try{let s=decodeURIComponent(e.split("/wiki/")[1]||"");return gs(s.replace(/_/g," "))}catch{return""}}function $e(n="challenge-data"){let e=document.getElementById(n);return e?[...e.querySelectorAll("a[data-image]")].map(s=>{let i=s.textContent.trim(),a=s.getAttribute("data-image")||"",r=s.getAttribute("href")||"",l=Number.parseFloat(s.getAttribute("data-rating")||""),o=Number.isFinite(l)?Math.min(1,Math.max(0,l)):0;return{name:i,imageUrl:a.trim(),wikipediaUrl:r.trim(),rating:o,id:vs(i,r),pokeType:s.getAttribute("data-type")||void 0,pokeNature:s.getAttribute("data-nature")||void 0}}).filter(s=>s.imageUrl):[]}function Ai(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pi(n){let e=0;for(let t=0;t<n.length;t++)e=Math.imul(31,e)+n.charCodeAt(t)|0;return e>>>0}function ft(n){if(!n.length)return n;let e=n.length,t=n.map((i,a)=>{let r=(a+1)/e;return{...i,normRating:r,stars:Math.min(5,Math.max(1,Math.ceil(r*5)))}}),s=Ai(Pi(n[0].imageUrl));for(let i=t.length-1;i>0;i--){let a=Math.floor(s()*(i+1));[t[i],t[a]]=[t[a],t[i]]}return t}function yt(){try{let n=localStorage.getItem(Ee);if(!n)return[];let e=JSON.parse(n);return Array.isArray(e)?e:[]}catch{return[]}}function vt(n){try{localStorage.setItem(Ee,JSON.stringify(n.slice(0,Te)))}catch(e){if(e&&e.name==="QuotaExceededError"){console.log("reveal: localStorage quota exceeded, evicting oldest");try{n.pop(),localStorage.setItem(Ee,JSON.stringify(n.slice(0,Te)))}catch{console.log("reveal: still over quota after eviction")}}else console.log("reveal: saveCollection failed",e)}}function Li(){try{localStorage.removeItem(Ee),localStorage.removeItem(wt)}catch(n){console.log("reveal: clearCollection failed",n)}}function Mi(){try{let n=localStorage.getItem(wt);if(!n)return[];let e=JSON.parse(n);return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}catch{return[]}}function bs(n){try{localStorage.setItem(wt,JSON.stringify(n))}catch(e){console.log("reveal: saveRemovedIds failed",e)}}function Ri(){try{let n=localStorage.getItem(ys);return _.some(e=>e.id===n)?n:_[0].id}catch{return _[0].id}}function Ni(n){try{localStorage.setItem(ys,n)}catch(e){console.log("reveal: saveDeckId failed",e)}}function Ui(){let n;try{n=new URLSearchParams(window.location.search).get("mode")}catch{return null}if(!n)return null;let e=n.trim().toLowerCase();return _.find(t=>t.mode===e)?.id??null}var ji={normal:"#9fa19f",fire:"#e62829",water:"#2980ef",electric:"#fac000",grass:"#3fa129",ice:"#3dcef3",fighting:"#ff8000",poison:"#9141cb",ground:"#915121",flying:"#81b9ef",psychic:"#ef4179",bug:"#91a119",rock:"#afa981",ghost:"#704170",dragon:"#5060e1",dark:"#624d4e",steel:"#60a1b8",fairy:"#ef70ef"};function fs(n,e=42,t=22){let s=Number.parseInt(n.replace("#",""),16),i=(s>>16&255)/255,a=(s>>8&255)/255,r=(s&255)/255,l=Math.max(i,a,r),o=l-Math.min(i,a,r),h=0;o&&(l===i?h=((a-r)/o+6)%6:l===a?h=(r-i)/o+2:h=(i-a)/o+4,h*=60);let u=Math.min(1,o/.35);return`${h.toFixed(1)} ${(e*u).toFixed(1)}% ${t}%`}async function Oi(n,{targetEdge:e=180,type:t=""}={}){let s=new Image;s.crossOrigin="anonymous";let a=await new Promise((v,b)=>{s.onload=()=>v(s),s.onerror=()=>b(new Error("image load failed")),s.src=n}),r=Math.max(a.naturalWidth,a.naturalHeight);if(!r)throw new Error("zero size image");let l=Math.min(1,e/r),o=Math.max(1,Math.round(a.naturalWidth*l)),h=Math.max(1,Math.round(a.naturalHeight*l)),u=document.createElement("canvas");u.width=o,u.height=h;let d=u.getContext("2d");if(!d)throw new Error("no 2d context");d.imageSmoothingQuality="high";let p=ji[t];if(p){let v=d.createRadialGradient(o/2,h/2,0,o/2,h/2,Math.hypot(o,h)/2);v.addColorStop(0,`hsl(${fs(p)})`),v.addColorStop(1,`hsl(${fs(p,32,8)})`),d.fillStyle=v,d.fillRect(0,0,o,h)}d.drawImage(a,0,0,o,h);let m;try{m=u.toDataURL("image/webp",.6),m.startsWith("data:image/webp")||(m=u.toDataURL("image/jpeg",.7))}catch(v){throw console.log("reveal: thumb toDataURL failed (taint?)",v),v}return m}function P(n){return n.id||vs(n.name,n.wikipediaUrl||"")}var xt=class extends w{static properties={_theme:{type:String,reflect:!0,attribute:"theme"},_flippedId:{state:!0},_sharingId:{state:!0},_sharedId:{state:!0},_completedIds:{state:!0},_removedIds:{state:!0},_collection:{state:!0},_challenges:{state:!0},_deckId:{state:!0}};static styles=[j,k,f`
      :host {
        display: block;
        box-sizing: border-box;
        padding: 0.25rem;
        background: var(--bg);
        color: var(--text);
        font-family: Exo, "Exo Fallback", sans-serif;
        font-weight: 200;
        font-size: 0.85rem;
        /* Touch behaviour only, no geometry.
           The grey flash WebKit paints over a tapped card dims the picture at the exact
           moment it turns, and every tappable thing in the deck already answers a tap
           through :active. Manipulation keeps pan and pinch-zoom but drops the
           double-tap-to-zoom wait, so a quick second tap on a neighbouring card opens that
           card instead of zooming the page.
           It sits on the host because the used touch-action for a touch that starts on a
           descendant is the intersection with its ancestors, so one declaration covers the
           whole deck. */
        -webkit-tap-highlight-color: transparent;
        touch-action: manipulation;
      }
      .container {
        max-width: 900px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }
      .intro {
        padding: 0.1rem 0 0.15rem;
        text-align: center;
      }
      .intro h2 {
        margin: 0 0 0.15rem;
        font-size: 1rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--text-dim);
        font-weight: 600;
      }
      .intro p {
        margin: 0;
        font-size: 0.78rem;
        color: var(--text-muted);
        line-height: 1.35;
      }
      .intro-head {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin: 0 0 0.15rem;
      }
      .intro-head h2 {
        margin: 0;
      }
      /* Deck chooser sits above the wall of cards, to the left of Reset deck. */
      .deck-switch {
        display: inline-flex;
        gap: 0.25rem;
      }
      .deck-btn {
        font: inherit;
        font-size: 0.72rem;
        line-height: 1.5;
        padding: 0.15rem 0.4rem;
        border: 1px solid var(--btn-border);
        border-radius: 4px;
        background: var(--btn-bg);
        color: var(--text-muted);
        cursor: pointer;
      }
      /* Every :hover below is gated on hover capability: a touch screen latches :hover after
         a tap and holds it until something else is tapped, which would leave the last card
         opened lifted out of the wall with a hard shadow on it. */
      @media (hover: hover) {
        .deck-btn:hover {
          border-color: #0d6efd;
        }
      }
      .deck-btn[aria-pressed="true"] {
        background: #0d6efd;
        border-color: #0d6efd;
        color: #fff;
      }
      .deck-btn:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 1px;
      }
      .panel {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 6px;
        padding: 0.4rem;
        /* Cards cast shadows outward — clipping them at the panel edge would flatten the deck */
        overflow: visible;
      }
      /* Deck chooser and reset, above the wall of cards */
      .deck-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 0.35rem;
      }
      .reset-btn {
        padding: 0.15rem 0.4rem;
        border: 1px solid var(--btn-border);
        border-radius: 4px;
        background: var(--btn-bg);
        color: var(--text-muted);
        font-size: 0.72rem;
      }
      @media (hover: hover) {
        .reset-btn:hover {
          background: var(--btn-hover);
          color: var(--text);
        }
      }
      .reset-btn:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 1px;
      }
      /* Dense card grid — the central element */
      .card-grid {
        display: grid;
        grid-template-columns: repeat(
          auto-fill,
          minmax(max(88px, calc((100% - 42px) / 8)), 1fr)
        );
        /* Just wide enough for the card shadows to read between neighbours */
        gap: 6px;
      }
      @media (width <= 380px) {
        .card-grid {
          grid-template-columns: repeat(
            auto-fill,
            minmax(max(76px, calc((100% - 35px) / 8)), 1fr)
          );
          gap: 5px;
        }
      }
      /* Single 3:4 flip card — front shows '?' or the picture, back shows the actions */
      .card {
        position: relative;
        aspect-ratio: 3 / 4;
        border: 1px solid var(--border);
        border-radius: 6px;
        overflow: hidden;
        background: var(--surface);
        padding: 0;
        cursor: pointer;
        perspective: 600px;
        font: inherit;
        color: inherit;
        /* A long press must not start selecting the "?" or the star row. */
        user-select: none;
        /* Layered drop shadow + a hairline top highlight, so the wall reads as a deck of
           physical cards rather than a flat grid.
           The pair after it is that stack in light-dark() colours, resolved from the
           color-scheme index.html sets on <html>: 45% black is depth under a #1a1a1a page
           and soot under a white card, so the light theme takes a wider, fainter, cool-grey
           shadow and a real white top edge instead. The plain declaration above is the
           fallback engines without light-dark() keep -- today's values, in both themes. */
        box-shadow:
          0 1px 2px rgba(0, 0, 0, 0.45),
          0 3px 7px rgba(0, 0, 0, 0.28),
          inset 0 1px 0 rgba(255, 255, 255, 0.06);
        box-shadow:
          0 1px 2px light-dark(rgba(15, 23, 42, 0.1), rgba(0, 0, 0, 0.45)),
          0 4px 10px light-dark(rgba(15, 23, 42, 0.07), rgba(0, 0, 0, 0.28)),
          inset 0 1px 0
            light-dark(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.06));
        transition:
          box-shadow 160ms ease,
          transform 160ms ease;
      }
      @media (hover: hover) {
        .card:hover {
          z-index: 1;
          transform: translateY(-1px);
          box-shadow:
            0 2px 4px rgba(0, 0, 0, 0.5),
            0 8px 18px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
          box-shadow:
            0 2px 4px light-dark(rgba(15, 23, 42, 0.12), rgba(0, 0, 0, 0.5)),
            0 10px 20px light-dark(rgba(15, 23, 42, 0.12), rgba(0, 0, 0, 0.4)),
            inset 0 1px 0
              light-dark(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.08));
        }
      }
      .card:active {
        transform: translateY(0);
        box-shadow:
          0 1px 2px rgba(0, 0, 0, 0.5),
          0 2px 5px rgba(0, 0, 0, 0.32);
        box-shadow:
          0 1px 2px light-dark(rgba(15, 23, 42, 0.16), rgba(0, 0, 0, 0.5)),
          0 2px 5px light-dark(rgba(15, 23, 42, 0.08), rgba(0, 0, 0, 0.32));
      }
      /* An open card sits proud of the wall, so it shades harder than its neighbours */
      .card.is-flipped,
      .card:focus-visible {
        z-index: 1;
        box-shadow:
          0 2px 5px rgba(0, 0, 0, 0.5),
          0 10px 22px rgba(0, 0, 0, 0.42);
        box-shadow:
          0 2px 5px light-dark(rgba(15, 23, 42, 0.14), rgba(0, 0, 0, 0.5)),
          0 12px 24px light-dark(rgba(15, 23, 42, 0.12), rgba(0, 0, 0, 0.42));
      }
      .card:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 1px;
      }
      .flip-inner {
        position: absolute;
        inset: 0;
        transform-style: preserve-3d;
        transition: transform 220ms ease;
      }
      .card.is-flipped .flip-inner {
        transform: rotateY(180deg);
      }
      @media (prefers-reduced-motion: reduce) {
        .flip-inner,
        .card {
          transition: none;
        }
        .card:hover {
          transform: none;
        }
      }
      /* The isolation below is load-bearing, not cosmetic: the front face's hint spans carry
         z-index 1 (to sit above the completed card's thumbnail and the inner vignette), and
         without a stacking context of their own those indices leak past the sibling back face.
         On a flipped card the front face is turned away — invisible, but its spans still won
         hit-testing over the Play button, so taps in the middle of that button flipped the card
         shut instead of playing. Isolating each face keeps its children's z-index inside it, and
         hit-testing then resolves to whichever face is actually towards the viewer. Probed across
         the Play button's own rectangle: every point used to resolve to the rating stars, type
         pill or nature pill on the hidden face; with this, all of them resolve to the button. */
      .face {
        position: absolute;
        inset: 0;
        isolation: isolate;
        backface-visibility: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 0.25rem;
        box-sizing: border-box;
      }
      .face-front {
        background: var(--surface);
        color: var(--text-faint);
      }
      .face-front .q {
        font-size: 1.6rem;
        font-weight: 200;
        line-height: 1;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        /* A dark halo under a pale glyph on a white card reads as a smudge, so the light
           theme's shadow is white: no halo, and the glyph stays crisp. */
        text-shadow: 0 1px 3px
          light-dark(rgba(255, 255, 255, 0.9), rgba(0, 0, 0, 0.35));
      }
      .rating {
        margin-top: 0.2rem;
        /* Tracking in em, so it scales with this 0.62rem run rather than with the root. */
        letter-spacing: 0.06em;
        /* #f5c451 on a white card is 1.6:1 -- the rating all but vanishes in the light
           theme. The light theme takes the same gold down to bronze (about 4.2:1) and
           swaps the black halo for a white one, which is what a shadow under dark ink on
           a pale ground wants to be. */
        color: #f5c451;
        color: light-dark(#a9761a, #f5c451);
        font-size: 0.62rem;
        line-height: 1;
        white-space: nowrap;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
        text-shadow: 0 1px 2px
          light-dark(rgba(255, 255, 255, 0.9), rgba(0, 0, 0, 0.75));
        z-index: 1;
      }
      /* ── Pokémon type / nature hint pills ─────────────────────────────── */
      .poke-pills {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.15rem;
        margin-top: 0.28rem;
        z-index: 1;
      }
      /* Both pills bias their padding downward. The font's ascent/descent box is symmetric, but
         a short label like "fire" or "Jolly" has no descenders, so the visible ink rides above
         the middle of the pill. Equal padding measured 2.75px above the text against 3.75px
         below; taken from the top and given to the bottom, the ink sits on the centreline. */
      .type-pill {
        padding: 0.15rem 0.32rem 0.02rem;
        border-radius: 99px;
        font-size: 0.52rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: capitalize;
        line-height: 1.55;
        opacity: 0.82;
        color: #fff;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
      }
      /* No opacity on the pill itself: fading the whole element composited --text-dim down to
         ~2.6:1 against the card surface, failing WCAG 1.4.3 (needs 4.5:1). It stays visually
         quiet via its low-alpha background instead, so the text keeps its full colour. */
      .nature-pill {
        padding: 0.1rem 0.3rem 0.02rem;
        border-radius: 99px;
        font-size: 0.48rem;
        font-weight: 400;
        line-height: 1.55;
        background: rgba(128, 128, 128, 0.18);
        color: var(--text-dim);
        border: 1px solid rgba(128, 128, 128, 0.25);
        white-space: nowrap;
        max-width: 5.5rem;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* Authentic Pokémon type colours */
      .type-pill[data-t="normal"] {
        background: #9fa19f;
      }
      .type-pill[data-t="fire"] {
        background: #e62829;
      }
      .type-pill[data-t="water"] {
        background: #2980ef;
      }
      .type-pill[data-t="electric"] {
        background: #fac000;
        color: #222;
        text-shadow: none;
      }
      .type-pill[data-t="grass"] {
        background: #3fa129;
      }
      .type-pill[data-t="ice"] {
        background: #3dcef3;
        color: #222;
        text-shadow: none;
      }
      .type-pill[data-t="fighting"] {
        background: #ff8000;
      }
      .type-pill[data-t="poison"] {
        background: #9141cb;
      }
      .type-pill[data-t="ground"] {
        background: #915121;
      }
      .type-pill[data-t="flying"] {
        background: #81b9ef;
        color: #222;
        text-shadow: none;
      }
      .type-pill[data-t="psychic"] {
        background: #ef4179;
      }
      .type-pill[data-t="bug"] {
        background: #91a119;
      }
      .type-pill[data-t="rock"] {
        background: #afa981;
      }
      .type-pill[data-t="ghost"] {
        background: #704170;
      }
      .type-pill[data-t="dragon"] {
        background: #5060e1;
      }
      .type-pill[data-t="dark"] {
        background: #624d4e;
      }
      .type-pill[data-t="steel"] {
        background: #60a1b8;
      }
      .type-pill[data-t="fairy"] {
        background: #ef70ef;
      }
      .face-front img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      /* Inner shading on the thumbnail: a hairline inner border plus a bottom vignette,
         so the picture looks set into the card. Painted over the image. */
      .face-front::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        box-shadow:
          inset 0 0 0 1px rgba(0, 0, 0, 0.18),
          inset 0 -10px 18px rgba(0, 0, 0, 0.3);
      }
      .face-back {
        background: var(--surface);
        transform: rotateY(180deg);
        box-shadow: inset 0 0 14px rgba(0, 0, 0, 0.2);
        box-shadow: inset 0 0 14px
          light-dark(rgba(15, 23, 42, 0.07), rgba(0, 0, 0, 0.2));
      }
      /* Solved back face: name centred between the four corner buttons.
         min-height/min-width are the WCAG 2.5.8 Target Size (Minimum) floor of 24px. The link
         reads as plain text -- no background or border, the padding alone carries the hit area
         -- but the box is large enough to tap. inline-block is load-bearing: padding does not
         grow the line box of an inline anchor, so without it the target stays one text line
         tall. A miss here lands on the card, which flips the card shut.

         max-height keeps a long name from pushing the Play button off the face, and it fits three
         whole lines: 3 x 1.15em of line-height plus the 0.6rem of vertical padding is 4.33em at
         this font size. Anything less (it was 3.4em) cut a three-line name -- e.g. 양념치킨
         (Yangnyeom Chicken) -- across its last line. */
      .back-name {
        display: inline-block;
        min-width: 24px;
        min-height: 24px;
        max-width: 100%;
        box-sizing: border-box;
        padding: 0.3rem 0.4rem;
        font-size: 0.68rem;
        line-height: 1.15;
        color: var(--link);
        text-decoration: none;
        text-align: center;
        overflow-wrap: anywhere;
        max-height: 4.4em;
        overflow: hidden;
        cursor: pointer;
      }
      .back-name:hover {
        text-decoration: underline;
      }
      .back-name:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 1px;
      }
      /* Primary action on a flipped card. It is the only way out of the wall into a game, so it
         is sized to be hit reliably on a phone: full card width (capped) and 32px tall, against
         the 24px minimum of WCAG 2.5.8. A miss lands on the card underneath, which flips the
         card shut — so a small target costs the player their opened card, not just a second tap. */
      .play-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.25rem;
        width: 100%;
        max-width: 5.5rem;
        min-height: 2rem;
        padding: 0.3rem 0.5rem;
        border-radius: 6px;
        border: 1px solid #0a58ca;
        background: #0d6efd;
        color: #fff;
        font: inherit;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
        box-shadow: 0 1px 2px
          light-dark(rgba(15, 23, 42, 0.18), rgba(0, 0, 0, 0.35));
        transition:
          background-color 120ms ease,
          box-shadow 120ms ease,
          transform 80ms ease;
      }
      /* Hover has to read at a glance on a 90px-wide card: a clearly lighter blue, plus a lift.
         The previous #0b5ed7 was within a hair of the resting #0d6efd, so hovering looked like
         nothing was happening. */
      @media (hover: hover) {
        .play-btn:hover {
          background: #2b7bff;
          border-color: #2b7bff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
          box-shadow: 0 2px 6px
            light-dark(rgba(15, 23, 42, 0.22), rgba(0, 0, 0, 0.45));
          transform: translateY(-1px);
        }
      }
      .play-btn:active {
        background: #0a53c4;
        border-color: #0a53c4;
        box-shadow: none;
        transform: translateY(1px) scale(0.98);
      }
      /* Outline sits on the card surface, not the blue fill, so it uses the body text colour
         (high contrast in both themes) rather than another shade of blue. */
      .play-btn:focus-visible {
        outline: 2px solid var(--text);
        outline-offset: 1px;
      }
      @media (prefers-reduced-motion: reduce) {
        .play-btn {
          transition: none;
        }
        .play-btn:hover,
        .play-btn:active {
          transform: none;
        }
      }
      /* Share/Delete/Replay sit in the top-right, bottom-left and bottom-right corners; the
         top-left stays free. */
      .corner-btn {
        position: absolute;
        width: 22px;
        height: 22px;
        border-radius: 4px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-size: 0.65rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        line-height: 1;
      }
      @media (hover: hover) {
        .corner-btn:hover {
          background: var(--bg);
        }
      }
      .corner-btn:focus-visible {
        outline: 2px solid #007bff;
        outline-offset: 1px;
      }
      .corner-btn[disabled] {
        opacity: 0.4;
        cursor: default;
      }
      /* Share confirmed: the button tints and shows a tick for two seconds */
      .corner-btn.shared {
        border-color: #198754;
        color: #198754;
      }
      .shared-tick {
        font-size: 0.8rem;
        line-height: 1;
      }
      /* Inline SVG glyphs (no icon font) sit on the button's own text colour */
      .corner-btn svg {
        width: 13px;
        height: 13px;
        display: block;
        fill: currentColor;
      }
      .corner-tr {
        top: 3px;
        right: 3px;
      }
      .corner-bl {
        bottom: 3px;
        left: 3px;
      }
      .corner-br {
        bottom: 3px;
        right: 3px;
      }
      /* The explanatory prose lives once, in the light DOM (index.html .seo-fallback). */
    `];constructor(){super(),this._theme=document.documentElement.getAttribute("theme")||"dark",this._flippedId=null,this._completedIds=new Set,this._removedIds=new Set,this._collection=[],this._challenges=[],this._deckId=_[0].id}connectedCallback(){super.connectedCallback();try{let e=localStorage.getItem("theme")||this._theme||"dark";this._theme=e,document.documentElement.setAttribute("theme",e),document.documentElement.style.colorScheme=e}catch{}this._deckId=Ui()??Ri(),this._challenges=ft($e(this._deck().dataId)),this._collection=yt(),this._completedIds=new Set(this._collection.map(e=>e.id)),this._removedIds=new Set(Mi()),this._handleReturnParam().catch(e=>console.log("reveal: handleReturnParam error",e))}_deck(){return _.find(e=>e.id===this._deckId)??_[0]}_setDeck(e){let t=_.find(i=>i.id===e)??_[0];Ni(t.id);let s=new URLSearchParams(window.location.search);s.set("mode",t.mode),this._replaceQuery(s.toString()),(t.id!==this._deckId||!this._challenges.length)&&(this._deckId=t.id,this._challenges=ft($e(t.dataId)),this._flippedId=null),this.requestUpdate()}_matchChallenge(e){for(let t of _){let s=t.id===this._deckId&&this._challenges.length?this._challenges:ft($e(t.dataId)),i=s.find(a=>a.imageUrl===e)||s.find(a=>decodeURIComponent(a.imageUrl)===e);if(i)return{ch:i,deck:t}}return null}async _handleReturnParam(){let e=new URLSearchParams(window.location.search),t=e.get("image");if(!t)return;this._stripReturnParams();let s;try{s=decodeURIComponent(t)}catch{s=t}let i=this._matchChallenge(s);if(!i){console.log("reveal: ?image= did not match any challenge, ignoring",s.slice(0,120));return}i.deck.id!==this._deckId&&this._setDeck(i.deck.id);let a=i.ch,r=P(a),l=e.get("state")||"";if(this._completedIds.has(r)){console.log("reveal: already completed",r);let d=yt(),p=d.findIndex(m=>m.id===r);if(p>=0){let[m]=d.splice(p,1);m.completedAt=Date.now(),l&&(m.state=l,m.replayUrl=se({imageUrl:m.imageUrl,state:l})),d.unshift(m),vt(d),this._collection=d,this.requestUpdate()}return}let o="";try{o=await Oi(a.imageUrl,{type:a.pokeType})}catch(d){console.log("reveal: thumb generation failed, card stays unsolved",d);return}let h={id:r,name:a.name,imageUrl:a.imageUrl,wikipediaUrl:a.wikipediaUrl,thumb:o,completedAt:Date.now(),state:l,replayUrl:se({imageUrl:a.imageUrl,state:l})},u=yt();if(u.unshift(h),u.length>Te&&(u.length=Te),vt(u),this._collection=u,this._completedIds=new Set(u.map(d=>d.id)),this._removedIds.has(r)){let d=new Set(this._removedIds);d.delete(r),bs([...d]),this._removedIds=d}this.requestUpdate()}_replaceQuery(e){history.replaceState(null,"",location.pathname+(e?`?${e}`:"")+location.hash)}_stripReturnParams(){let e=new URLSearchParams(window.location.search);!e.has("image")&&!e.has("state")||(e.delete("image"),e.delete("state"),this._replaceQuery(e.toString()))}_entryFor(e){let t=P(e);return this._collection.find(s=>s.id===t||s.imageUrl===e.imageUrl)}_replayUrlFor(e){return e?e.replayUrl||(e.state?se({imageUrl:e.imageUrl,state:e.state}):""):""}_onFlip(e){let t=P(e);this._flippedId=this._flippedId===t?null:t}_onPlay(e,t){e.stopPropagation();let s=Qt({imageUrl:t.imageUrl,userId:y.clientId,userName:y.userName,lod:y.lod,flip:y.flip,rating:t.normRating??t.rating,stars:t.stars,card:t.name,custom:y.getCustom()});window.location.href=s}async _onShare(e,t){e.stopPropagation();let s=this._entryFor(t)?.state;if(!s)return;let i=P(t);this._sharingId=i;let a=await Zt(se({state:s}));this._sharingId=null;let{outcome:r}=await Xt(a);r==="copied"&&(this._sharedId=i,setTimeout(()=>{this._sharedId=null},2e3))}_onReplay(e,t){e.stopPropagation();let s=this._replayUrlFor(this._entryFor(t));s&&window.open(s,"_blank","noopener")}_onResetClick(){let e=this._collection.length,t=this._removedIds.size;if(!e&&!t)return;let s=[];e&&s.push(`${e} revealed card${e===1?"":"s"}`),t&&s.push(`${t} deleted picture${t===1?"":"s"}`),window.confirm(`Reset deck? This clears ${s.join(" and ")}, setting every card back to unsolved.`)&&(Li(),this._collection=[],this._completedIds=new Set,this._removedIds=new Set,this._flippedId=null,console.log("reveal: deck reset"),this.requestUpdate())}_onDelete(e,t){e.stopPropagation();let s=P(t),i=this._collection.filter(r=>r.id!==s);vt(i),this._collection=i,this._completedIds=new Set(i.map(r=>r.id));let a=new Set(this._removedIds);a.add(s),bs([...a]),this._removedIds=a,this._flippedId===s&&(this._flippedId=null),console.log("reveal: deleted",s),this.requestUpdate()}_renderCard(e,t){let s=P(e),i=!!t,a=this._flippedId===s,r=["card",i?"completed":"",a?"is-flipped":""].filter(Boolean).join(" "),l=i&&!!this._replayUrlFor(t),o=e.stars,h=e.pokeNature?e.pokeNature.split(" ")[0]:"",u=[e.pokeType,h].filter(Boolean),d=u.length?`${u.join(" ")} \u2014 `:"",p=i?`${e.name} \u2014 completed, tap for actions`:`Mystery picture \u2014 ${d}play to reveal, ${o} star rating, tap to flip`;return c`
      <button
        class="${r}"
        role="button"
        aria-label="${p}"
        aria-pressed="${a?"true":"false"}"
        title="${i?e.name:"Mystery picture"}"
        @click=${()=>this._onFlip(e)}
      >
        <div class="flip-inner">
          ${i?c`<div class="face face-front">
                  <img src="${t.thumb}" alt="" loading="lazy" />
                </div>`:c`<div class="face face-front">
                  <span class="q" aria-hidden="true">?</span>
                  <span
                    class="rating"
                    role="img"
                    aria-label="${o} out of 5 stars"
                    >${"\u2605".repeat(o)}</span
                  >
                  ${e.pokeType?c`<div class="poke-pills" aria-hidden="true">
                          <span class="type-pill" data-t="${e.pokeType}"
                            >${e.pokeType}</span
                          >
                          ${h?c`<span
                                  class="nature-pill"
                                  title="${e.pokeNature}"
                                  >${h}</span
                                >`:""}
                        </div>`:""}
                </div>`}
          <div class="face face-back">
            ${i?c`
                    <a
                      class="back-name"
                      href="${e.wikipediaUrl}"
                      target="_blank"
                      rel="noopener"
                      title="View ${e.name} on Wikipedia"
                      @click=${m=>m.stopPropagation()}
                      >${e.name}</a
                    >
                    <button
                      class="corner-btn corner-tr ${this._sharedId===s?"shared":""}"
                      type="button"
                      title="Share"
                      aria-label="Share ${e.name}"
                      ?disabled=${this._sharingId===s}
                      @click=${m=>this._onShare(m,e)}
                    >
                      ${this._sharedId===s?c`<span class="shared-tick" aria-hidden="true"
                              >✓</span
                            >`:c`<svg viewBox="0 0 24 24" aria-hidden="true">
                              <path
                                d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"
                              />
                            </svg>`}
                    </button>
                    <button
                      class="corner-btn corner-bl"
                      type="button"
                      title="Remove from collection"
                      aria-label="Remove ${e.name} from collection"
                      @click=${m=>this._onDelete(m,e)}
                    >
                      ✕
                    </button>
                    <button
                      class="corner-btn corner-br"
                      type="button"
                      title="Replay"
                      aria-label="Replay ${e.name}"
                      ?disabled=${!l}
                      @click=${m=>this._onReplay(m,e)}
                    >
                      ▶
                    </button>
                  `:c`
                    <button
                      class="play-btn"
                      type="button"
                      aria-label="Play ${e.name}"
                      @click=${m=>this._onPlay(m,e)}
                    >
                      ▶ Play
                    </button>
                  `}
          </div>
        </div>
      </button>
    `}render(){let e=new Map(this._collection.map(i=>[i.id,i])),t=!!document.getElementById(this._deck().dataId),s=this._challenges.filter(i=>!this._removedIds.has(P(i)));return c`
      <div class="container">
        <lobby-session handoff>
          <app-topbar
            @theme-changed=${i=>{this._theme=i.detail}}
          ></app-topbar>
        </lobby-session>

        <section class="intro">
          <div class="intro-head">
            <h2>${this._deck().title}</h2>
          </div>
          <p>
            Play billiards to uncover hidden pictures. Each successful pot
            reveals another part of the mystery image.
          </p>
        </section>

        <section class="panel" aria-labelledby="collection-heading">
          <h2 id="collection-heading" hidden>Picture collection</h2>
          <div class="deck-footer">
            <div class="deck-switch" role="group" aria-label="Deck">
              ${_.map(i=>c`
                  <button
                    class="deck-btn"
                    type="button"
                    aria-pressed="${i.id===this._deckId?"true":"false"}"
                    title="Show the ${i.label} deck"
                    @click=${()=>this._setDeck(i.id)}
                  >
                    ${i.label}
                  </button>
                `)}
            </div>
            ${this._collection.length||this._removedIds.size?c`<button
                    class="reset-btn"
                    type="button"
                    title="Clear all revealed cards and restore deleted pictures"
                    aria-label="Reset deck — clear all revealed cards and restore the full deck"
                    @click=${this._onResetClick}
                  >
                    Reset decks
                  </button>`:""}
          </div>
          <div class="card-grid">
            ${s.length?s.map(i=>{let a=P(i),r=e.get(a);return this._renderCard(i,r)}):c`<p style="color:var(--text-muted);font-size:0.78rem">
                    ${this._challenges.length?"No pictures left \u2014 press Reset deck to restore the wall.":t?"No pictures in this deck yet.":"Loading pictures\u2026"}
                  </p>`}
          </div>
        </section>
      </div>
    `}};customElements.define("reveal-app",xt);})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
