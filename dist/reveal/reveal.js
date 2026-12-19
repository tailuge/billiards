"use strict";(()=>{var te=globalThis,ie=te.ShadowRoot&&(te.ShadyCSS===void 0||te.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,$e=Symbol(),mt=new WeakMap,q=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==$e)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ie&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=mt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&mt.set(t,e))}return e}toString(){return this.cssText}},gt=n=>new q(typeof n=="string"?n:n+"",void 0,$e),f=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((i,s,r)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new q(t,n,$e)},ft=(n,e)=>{if(ie)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=te.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,n.appendChild(i)}},Ee=ie?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return gt(t)})(n):n;var{is:li,defineProperty:ci,getOwnPropertyDescriptor:di,getOwnPropertyNames:hi,getOwnPropertySymbols:pi,getPrototypeOf:ui}=Object,se=globalThis,bt=se.trustedTypes,mi=bt?bt.emptyScript:"",gi=se.reactiveElementPolyfillSupport,G=(n,e)=>n,Te={toAttribute(n,e){switch(e){case Boolean:n=n?mi:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},vt=(n,e)=>!li(n,e),yt={attribute:!0,type:String,converter:Te,reflect:!1,useDefault:!1,hasChanged:vt};Symbol.metadata??=Symbol("metadata"),se.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=yt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&ci(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:r}=di(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:s,set(a){let l=s?.call(this);r?.call(this,a),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??yt}static _$Ei(){if(this.hasOwnProperty(G("elementProperties")))return;let e=ui(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(G("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(G("properties"))){let t=this.properties,i=[...hi(t),...pi(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(Ee(s))}else e!==void 0&&t.push(Ee(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ft(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:Te).toAttribute(t,i.type);this._$Em=e,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Te;this._$Em=s;let l=a.fromAttribute(t,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(e,t,i,s=!1,r){if(e!==void 0){let a=this.constructor;if(s===!1&&(r=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??vt)(r,t)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:r},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),r!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:a}=r,l=this[s];a!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[G("elementProperties")]=new Map,_[G("finalized")]=new Map,gi?.({ReactiveElement:_}),(se.reactiveElementVersions??=[]).push("2.1.2");var Ne=globalThis,xt=n=>n,ne=Ne.trustedTypes,wt=ne?ne.createPolicy("lit-html",{createHTML:n=>n}):void 0,$t="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Et="?"+$,fi=`<${Et}>`,R=document,K=()=>R.createComment(""),W=n=>n===null||typeof n!="object"&&typeof n!="function",je=Array.isArray,bi=n=>je(n)||typeof n?.[Symbol.iterator]=="function",Ae=`[ 	
\f\r]`,Y=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,kt=/-->/g,_t=/>/g,P=RegExp(`>|${Ae}(?:([^\\s"'>=/]+)(${Ae}*=${Ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),St=/'/g,Ct=/"/g,Tt=/^(?:script|style|textarea|title)$/i,Oe=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),d=Oe(1),$s=Oe(2),Es=Oe(3),L=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),It=new WeakMap,M=R.createTreeWalker(R,129);function At(n,e){if(!je(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return wt!==void 0?wt.createHTML(e):e}var yi=(n,e)=>{let t=n.length-1,i=[],s,r=e===2?"<svg>":e===3?"<math>":"",a=Y;for(let l=0;l<t;l++){let o=n[l],h,u,c=-1,p=0;for(;p<o.length&&(a.lastIndex=p,u=a.exec(o),u!==null);)p=a.lastIndex,a===Y?u[1]==="!--"?a=kt:u[1]!==void 0?a=_t:u[2]!==void 0?(Tt.test(u[2])&&(s=RegExp("</"+u[2],"g")),a=P):u[3]!==void 0&&(a=P):a===P?u[0]===">"?(a=s??Y,c=-1):u[1]===void 0?c=-2:(c=a.lastIndex-u[2].length,h=u[1],a=u[3]===void 0?P:u[3]==='"'?Ct:St):a===Ct||a===St?a=P:a===kt||a===_t?a=Y:(a=P,s=void 0);let m=a===P&&n[l+1].startsWith("/>")?" ":"";r+=a===Y?o+fi:c>=0?(i.push(h),o.slice(0,c)+$t+o.slice(c)+$+m):o+$+(c===-2?l:m)}return[At(n,r+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},V=class n{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let r=0,a=0,l=e.length-1,o=this.parts,[h,u]=yi(e,t);if(this.el=n.createElement(h,i),M.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(s=M.nextNode())!==null&&o.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let c of s.getAttributeNames())if(c.endsWith($t)){let p=u[a++],m=s.getAttribute(c).split($),x=/([.?@])?(.*)/.exec(p);o.push({type:1,index:r,name:x[2],strings:m,ctor:x[1]==="."?Me:x[1]==="?"?Re:x[1]==="@"?Le:B}),s.removeAttribute(c)}else c.startsWith($)&&(o.push({type:6,index:r}),s.removeAttribute(c));if(Tt.test(s.tagName)){let c=s.textContent.split($),p=c.length-1;if(p>0){s.textContent=ne?ne.emptyScript:"";for(let m=0;m<p;m++)s.append(c[m],K()),M.nextNode(),o.push({type:2,index:++r});s.append(c[p],K())}}}else if(s.nodeType===8)if(s.data===Et)o.push({type:2,index:r});else{let c=-1;for(;(c=s.data.indexOf($,c+1))!==-1;)o.push({type:7,index:r}),c+=$.length-1}r++}}static createElement(e,t){let i=R.createElement("template");return i.innerHTML=e,i}};function D(n,e,t=n,i){if(e===L)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,r=W(e)?void 0:e._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,t,i)),i!==void 0?(t._$Co??=[])[i]=s:t._$Cl=s),s!==void 0&&(e=D(n,s._$AS(n,e.values),s,i)),e}var Pe=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??R).importNode(t,!0);M.currentNode=s;let r=M.nextNode(),a=0,l=0,o=i[0];for(;o!==void 0;){if(a===o.index){let h;o.type===2?h=new Q(r,r.nextSibling,this,e):o.type===1?h=new o.ctor(r,o.name,o.strings,this,e):o.type===6&&(h=new Ue(r,this,e)),this._$AV.push(h),o=i[++l]}a!==o?.index&&(r=M.nextNode(),a++)}return M.currentNode=R,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},Q=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=D(this,e,t),W(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==L&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):bi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&W(this._$AH)?this._$AA.nextSibling.data=e:this.T(R.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=V.createElement(At(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new Pe(s,this),a=r.u(this.options);r.p(t),this.T(a),this._$AH=r}}_$AC(e){let t=It.get(e.strings);return t===void 0&&It.set(e.strings,t=new V(e)),t}k(e){je(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let r of e)s===t.length?t.push(i=new n(this.O(K()),this.O(K()),this,this.options)):i=t[s],i._$AI(r),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=xt(e).nextSibling;xt(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},B=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,r){this.type=1,this._$AH=y,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=y}_$AI(e,t=this,i,s){let r=this.strings,a=!1;if(r===void 0)e=D(this,e,t,0),a=!W(e)||e!==this._$AH&&e!==L,a&&(this._$AH=e);else{let l=e,o,h;for(e=r[0],o=0;o<r.length-1;o++)h=D(this,l[i+o],t,o),h===L&&(h=this._$AH[o]),a||=!W(h)||h!==this._$AH[o],h===y?e=y:e!==y&&(e+=(h??"")+r[o+1]),this._$AH[o]=h}a&&!s&&this.j(e)}j(e){e===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Me=class extends B{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===y?void 0:e}},Re=class extends B{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==y)}},Le=class extends B{constructor(e,t,i,s,r){super(e,t,i,s,r),this.type=5}_$AI(e,t=this){if((e=D(this,e,t,0)??y)===L)return;let i=this._$AH,s=e===y&&i!==y||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==y&&(i===y||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ue=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){D(this,e)}};var vi=Ne.litHtmlPolyfillSupport;vi?.(V,Q),(Ne.litHtmlVersions??=[]).push("3.3.2");var Pt=(n,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let r=t?.renderBefore??null;i._$litPart$=s=new Q(e.insertBefore(K(),r),r,void 0,t??{})}return s._$AI(n),s};var ze=globalThis,v=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Pt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}};v._$litElement$=!0,v.finalized=!0,ze.litElementHydrateSupport?.({LitElement:v});var xi=ze.litElementPolyfillSupport;xi?.({LitElement:v});(ze.litElementVersions??=[]).push("4.2.2");var wi=670,re=f`(max-width: ${wi}px)`,U=f`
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
`,Hs=f`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,E=f`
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
`,Fs=f`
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
  @media ${re} {
    .expand-toggle {
      visibility: hidden;
      pointer-events: none;
    }
  }
`,Js=f`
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
`,qs=f`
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
`,ae=f`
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
`,Gs=f`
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
`,Mt=f`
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
`,Ys=f`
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
`,Ks=f`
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
  @media ${re} {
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
  @media ${re} {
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
`,Ws=f`
  :host {
    display: flex;
    flex-direction: column;
  }
  :host([sidebar]) user-list {
    flex: 1 1 auto;
    min-height: 0;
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
`,Vs=[U,f`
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
    h1 {
      font-size: 1rem;
      color: var(--text-dim);
      text-align: left;
      margin: 0;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      flex-shrink: 0;
    }
    h1 a {
      color: inherit;
      text-decoration: none;
    }
    h1 a:hover {
      text-decoration: underline;
    }
    h1 .version {
      font-size: 0.65rem;
      color: var(--text-dim);
      margin-left: 0.25rem;
      vertical-align: super;
      font-weight: 200;
    }
    .topbar {
      display: flex;
      align-items: center;
      flex-shrink: 0;
      gap: 0.4rem;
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
    .topbar h1 {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .topbar settings-modal {
      flex-shrink: 0;
    }
    .topbar user-badge {
      min-width: 0;
    }
    /* The name hint hangs off the badge. It is absolute inside this wrapper, so
       it needs no measurement: the wrap is exactly as wide as the badge. */
    .badge-wrap {
      position: relative;
      display: flex;
      min-width: 0;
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

    @media ${re} {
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
  `];var De=1815,Be=n=>`v${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`,ki="https://scoreboard-tailuge.vercel.app",N=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",oe=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),Rt=oe?`ws://${window.location.hostname}:80`:`wss://${N}`;var le=oe?"":"https://billiards-network.onrender.com",S=typeof window<"u"&&window.location.hostname.includes("vercel"),Lt=`${Rt.replace(/^ws/,"http")}/health`;var Ut=n=>{if(n==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!n)return{emoji:"\u{1F310}",title:""};let e=n.toUpperCase();return{emoji:[...e].map(i=>String.fromCodePoint(127397+i.charCodeAt(0))).join(""),title:e}},Nt=oe?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/";var jt=(n,e,t)=>{for(let[i,s]of Object.entries(n)){let r=e?`${e}.${encodeURIComponent(i)}`:encodeURIComponent(i);s&&typeof s=="object"&&!Array.isArray(s)?jt(s,r,t):s!=null&&t.push(`${r}=${encodeURIComponent(s)}`)}return t},_i=(n,e,t)=>e&&typeof e=="object"?jt(e,t,[]).reduce((i,s)=>i+`&${s}`,n):n;var Ot=({imageUrl:n,userId:e,userName:t,lod:i,flip:s,rating:r,stars:a,card:l,custom:o})=>{let h=Math.min(1,Math.max(0,Number.isFinite(r)?r:0)),u=Math.min(15,Math.max(1,Math.round(h*15))),c=a??Math.min(5,Math.max(1,Math.ceil(h*5))),p=`${Nt}?ruletype=reveal&image=${encodeURIComponent(n)}&userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${i}&reds=${u}`;return l&&(p+=`&card=${encodeURIComponent(l)}`),c===1?p+="&tableSize=6":c===2?p+="&tableSize=6&freeaim=true":c===5&&(p+="&freeaim=true"),oe&&(p+=`&lobbyUrl=${Rt}`),s&&(p+="&flip=true"),p=_i(p,o,"custom"),p},Z=({imageUrl:n,state:e})=>{if(!e)return"";let t=`${Nt}?ruletype=reveal&state=${encodeURIComponent(e)}`;return n&&(t+=`&image=${encodeURIComponent(n)}`),t},Si=60*1e3,X=0,Ci=n=>{if(typeof navigator.canShare=="function")try{return!!navigator.canShare(n)}catch{return!1}return typeof navigator.share=="function"},Ii=(n={title:document.title,url:location.href})=>Ci(n)&&Date.now()>=X;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(X=0)});var $i=n=>navigator.clipboard?navigator.clipboard.writeText(n).then(()=>({outcome:"copied",error:null}),e=>({outcome:"dismissed",error:e})):Promise.resolve({outcome:"dismissed",error:{name:"NoClipboard"}}),zt=(n,e=document.title)=>{let t={title:e,url:n};if(!Ii(t))return $i(n);X=Date.now()+Si;let i;try{i=navigator.share(t)}catch(s){return X=0,Promise.resolve({outcome:"blocked",error:s})}return i.then(()=>({outcome:"shared",error:null})).catch(s=>({outcome:s?.name==="NotAllowedError"?"blocked":"dismissed",error:s})).finally(()=>{X=0})},Dt=async n=>{try{return(await(await fetch(`${ki}/api/shorten`,{method:"POST",mode:"cors",headers:{"Content-Type":"application/json"},body:JSON.stringify({input:new URL(n).search})})).json()).shortUrl||n}catch(e){return console.error("reveal: could not shorten url",n,e),n}},Ei={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},Bt=n=>Ei[n]??n,Ti={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},Ai={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},Pi=n=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${n}`},Mi={"-club":"\u26E9\uFE0F","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},Ht=n=>{if(n==="reveal")return d`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,i]of Object.entries(Mi))if(n.endsWith(t)){let s=n.slice(0,-t.length),r=Ai[s];if(r)return d`<span title="${n}" aria-label="${n}"
          >${r}${i}</span
        >`}let e=Ti[n];return e?d`<img
        src=${Pi(`${e}.png`)}
        alt="${n}"
        title="${n}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:d`🎱`};var He=n=>{let e=Math.random().toString(36).slice(2,6);if(!n)return"a"+e;let t=n.slice(0,4),i=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+i+e},Ri=n=>/^a[0-9a-z]{4}$/.test(n),Fe="anonUserId",Li=n=>{try{return(sessionStorage.getItem(n)||"").trim()}catch{return""}},Ft=(n,e)=>{try{e?sessionStorage.setItem(n,e):sessionStorage.removeItem(n)}catch{}},Ui={ko:"\uD55C"},qe=()=>{let[n,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=Ui[(n||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(r=>/^[A-Za-z]{2}$/.test(r))||n||"en").toUpperCase().slice(0,2)}`},ce=n=>(n||"").slice(0,4)==="Anon",Je=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),i=(e.get("userName")||"").trim();S&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let s=(localStorage.getItem("userId")||"").trim(),r=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,i||(this.userName=window.name.split("-")[0]);else{let l=i||r||"";if(l){let o=s.split("-")[0].slice(0,4)===l.slice(0,4);this.clientId=s.length>2&&!s.startsWith("user-")&&!Ri(s)&&o?s:He(l),this.isForcedId=!1,Ft(Fe,""),this.clientId!==s&&localStorage.setItem("userId",this.clientId)}else{let o=Li(Fe);this.clientId=o.length>2?o:He(""),this.isForcedId=!1,this.clientId!==o&&Ft(Fe,this.clientId),this.clientId!==s&&localStorage.setItem("userId",this.clientId)}}this.userName=i||this.userName||r||qe(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",a=>{if(a.key==="custom"){try{this.custom=JSON.parse(a.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():He(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},g=new Je,H=class extends v{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),g.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),g.removeEventListener("change",this._storeListener)}};function Jt(n){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${le}/api/usage/${n}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var j=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),F=n=>new Map([...n].map(([e,t])=>[t,e])),qt=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),Ni=F(qt),ji=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),Oi=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),Gt=new Map([["presence","p"],["challenge","c"],["chat","m"]]),zi=F(Gt),Yt=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),Di=new Map([...Yt].map(([n,e])=>[n,F(e)])),Ge=new Map([["sagu-eat","E"]]),Kt=F(Ge),Wt=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),Bi=F(Wt),Vt=new Map([["tableId","T"],["ruleType","r"]]),Hi=F(Vt);function Fi(n,e){return Object.fromEntries(Object.entries(n).map(([t,i])=>[e.get(t)??t,i]))}function Qt(n,e){return j(n)?Fi(n,e):n}function de(n,e){return typeof n=="string"?e.get(n)??n:n}function Ji(n){return j(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>{let i=Vt.get(e)??e;return[i,i==="r"?de(t,Ge):t]})):n}function qi(n){return j(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>{let i=e==="r"?de(t,Kt):t;return[Hi.get(e)??e,i]})):n}function Ye(n){let e=typeof n.messageType=="string"?n.messageType:void 0,t=e!==void 0?Yt.get(e):void 0,i=Object.fromEntries(Object.entries(n).map(([s,r])=>{let a=ji.get(s)??qt.get(s)??s,l=r;return s==="meta"?l=Qt(r,Wt):s==="seek"?l=Ji(r):s==="messageType"?l=Gt.get(r)??r:s==="type"?l=t?.get(r)??r:s==="ruleType"&&(l=de(r,Ge)),[a,l]}));return JSON.stringify(i)}function he(n){if(!j(n))return n;let e=n.m,t=typeof e=="string"?zi.get(e)??e:n.messageType,i=typeof t=="string"?Oi.get(t):void 0,s=typeof t=="string"?Di.get(t):void 0;return Object.fromEntries(Object.entries(n).map(([r,a])=>{let l=i?.get(r)??Ni.get(r)??r,o=a;return r==="meta"?o=Qt(a,Bi):r==="s"?o=qi(a):r==="m"?o=typeof e=="string"?t:a:r==="t"?o=s?.get(a)??a:r==="r"&&(o=de(a,Kt)),[l,o]}))}function Gi(n){let e=/^(\d+):(\d+)$/.exec(n);if(e)return Number(e[1])*1e3+Number(e[2])*10}function Ke(n,e=!1,t){let i;try{i=JSON.parse(n)}catch{return n}if(!j(i))return n;e&&i.m===void 0&&i.messageType===void 0&&(i={...i,messageType:"presence"});let s=he(i);if(t!==void 0&&j(s)&&j(s.meta)){let r=Gi(t);r!==void 0&&s.meta.ts===void 0&&(s={...s,meta:{...s.meta,ts:r}})}return JSON.stringify(s)}var J={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:n=>`/publish/table/${n}`,TABLE_SUBSCRIBE:n=>`/subscribe/table/${n}`},Xt="ws+meta.nchan";function Yi(n,e){return{messageType:"presence",type:"join",userId:n,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function Ki(n){let e=[];for(let t=0;t+1<n.length;t+=2)e.push(Yi(String(n[t+1]),String(n[t]??"")));return e}var pe=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let i=window.location.protocol;this.server=`${i}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,i={}){let s=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let r=Ye(t),a=new AbortController,l=setTimeout(()=>a.abort(),2e4),o;try{o=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json"},body:r,keepalive:i.keepalive,signal:a.signal})}finally{clearTimeout(l)}if(!o.ok)throw new Error(`Publish failed: ${o.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>Ke(e,!1,t))}async publishPresence(e,t){return this.publish(J.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=Ye({...e,messageType:"presence"}),i=new AbortController,s=setTimeout(()=>i.abort(),2e4),r;try{r=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:i.signal})}finally{clearTimeout(s)}if(!r.ok)throw new Error(`Presence heartbeat failed: ${r.status}`)}async publishChallenge(e,t){return this.publish(J.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(J.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,i,s){return this.publish(J.TABLE_PUBLISH(e),{...t,senderId:i},s)}async fetchPresenceSnapshot(e){let t=new AbortController,i=setTimeout(()=>t.abort(),3e3);try{let s=[];e&&s.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&s.push("s=1");let r=s.length>0?`?${s.join("&")}`:"",a=await fetch(this.getHttpUrl(`/api/online/presence${r}`),{cache:"no-store",signal:t.signal});if(!a.ok)throw new Error(`Snapshot failed: ${a.status}`);let l=await a.json();return{users:Array.isArray(l.names)?Ki(l.names):l.users.map(he),challenges:(l.challenges??[]).map(he)}}finally{clearTimeout(i)}}subscribePresence(e,t){let i=`uid=${encodeURIComponent(e)}`,s=typeof document<"u"?document.referrer:"";s&&(i+=`&ref=${encodeURIComponent(s.split(/[?#]/)[0])}`);let r=`${J.PRESENCE_SUBSCRIBE}?${i}`;return this.subscribe(r,t,{assumePresence:!0})}subscribeTable(e,t,i,s){let r=`${J.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return s?.isSpectator&&(r+="&spectator=1"),this.subscribe(r,i,{wsMeta:!0})}subscribe(e,t,i){let s=this.getWsUrl(e),r=()=>new Date().toISOString().slice(11,23),a=null,l=!1,o=0,h=8e3,u=6e4,c=null,p=!0,m,x=2e4,w=null,ee={stop:()=>{l=!0,c&&(clearTimeout(c),c=null),w&&(clearTimeout(w),w=null),a&&(a.close(),a=null)},ready:null,get lastEventId(){return m}},_e;ee.ready=new Promise(O=>{_e=O});let pt=()=>{if(l)return;if(a&&a.readyState<=WebSocket.OPEN){_e();return}let O=i?.wsMeta&&!p&&m?m:void 0;O&&console.log(`reconnecting at ${O}`);let ut=O?Vi(s,O):s,C=i?.wsMeta?new globalThis.WebSocket(ut,Xt):new globalThis.WebSocket(ut);a=C,w&&clearTimeout(w),w=setTimeout(()=>{console.warn(`[NchanClient ${r()}] Connection to ${s} timed out after ${x}ms, forcing reconnect`),a?.close()},x),w.unref?.(),C.onmessage=z=>{let I=z.data,Se;if(i?.wsMeta&&C.protocol===Xt){let Ce=I.indexOf(`

`);if(Ce!==-1){let Ie=Wi(I.slice(0,Ce),"id");Ie&&(m=Ie,Se=Ie),I=I.slice(Ce+2)}}this.record(I,Se),t(Ke(I,i?.assumePresence===!0,Se))},C.onopen=()=>{let z=!p;p=!1,o=0,c&&(clearTimeout(c),c=null),w&&(clearTimeout(w),w=null),_e(),z&&ee.onReconnect&&ee.onReconnect()},C.onclose=z=>{if(w&&(clearTimeout(w),w=null),!l){if(o>=10){console.error(`[NchanClient ${r()}] Max reconnect attempts reached for ${s}, giving up`);return}let I=Math.min(Math.pow(2,o)*h,u);o++,c=setTimeout(pt,I),c.unref?.()}},C.onerror=z=>{console.error(`[NchanClient ${r()}] WebSocket error on ${s}:`,z),C.onerror=null,C.close()}};return pt(),ee}};function Wi(n,e){for(let t of n.split(`
`)){let i=t.indexOf(":");if(i===-1||t.slice(0,i).trim()!==e)continue;let s=t.slice(i+1).trim();if(s)return s}}function Vi(n,e){let t=n.includes("?")?"&":"?";return`${n}${t}last_event_id=${encodeURIComponent(e)}`}function Zt(n){return n.type==="table:leave"&&!!n.data?.isSpectator}function ue(n){if(!n||n.trim()==="")return null;try{return JSON.parse(n)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function ei(){return"xxxxxxxx".replace(/x/g,()=>Math.floor(Math.random()*16).toString(16))}var me=class n{static dedupeChallenges(e){let t=new Set;for(let i of e)i.type!=="offer"&&t.add(n.interactionKey(i));return e.filter(i=>i.type!=="offer"?!0:!t.has(n.interactionKey(i)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function Qi(n,e){let t={...n,...e};for(let[i,s]of Object.entries(e))s===null&&delete t[i];return(n.meta||e.meta)&&(t.meta={...n.meta,...e.meta}),t}var ge=class{constructor(e,t,i={}){this.nchan=e;this.currentUser=t;this.options=i;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=i.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,i=>{this.handleIncomingMessage(i)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(i=>{console.error("Failed to refresh presence on reconnect:",i)})},await this.subscription.ready;for(let i=1;;i++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(s){let r=Math.min(Math.pow(2,i)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${i}), retrying in ${r}ms:`,s),await new Promise(a=>setTimeout(a,r))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let i=new Set(this.unsettledChallengeMessages.map(s=>s.tableId));for(let s of e.challenges)i.has(s.tableId)||this.unsettledChallengeMessages.push(s)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let i of t)this.applyPresence(i);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(i=>[i.userId,{...i,meta:{...i.meta,ts:t,origin:i.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let i=t();i&&typeof i.catch=="function"&&i.catch(s=>console.error(`[Lobby] ${e} hook failed:`,s))}catch(i){console.error(`[Lobby] ${e} hook failed:`,i)}}async challenge(e,t,i,s,r){let a=ei();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:a,options:i,nextTurnId:s,custom:r}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:a})),a}async acceptChallenge(e,t,i,s,r,a,l){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:r??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:i,options:s,nextTurnId:a,custom:l}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:i})),await this.updatePresence({tableId:i,ruleType:t,options:s})}async declineChallenge(e,t,i){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:i??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=ue(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let i=t?Qi(t,e):e,s=!t||this.hasMeaningfulChange(t,i);this.users.set(e.userId,i),s&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=me.dedupeChallenges(this.unsettledChallengeMessages);for(let i of e)this.emitIfRelevant(i);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let i of t)i()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var fe=class n{constructor(e,t,i,s,r=!1,a,l,o,h){this.nchan=e;this.tableId=t;this.userId=i;this.lobby=s;this.isSpectator=r;this.onClosed=o;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=h?.maxSize??1e3,this.initialRetryDelayMs=h?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=h?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(u=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(p=>p()),this.preJoinQueue.splice(0).forEach(p=>this.messageListeners.forEach(m=>m(p))),u()}}),a&&this.messageListeners.push(a),l&&this.bothJoinedListeners.push(l)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((i,s)=>{this.publishQueue.push({type:e,data:t,resolve:i,reject:s}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((i,s)=>{let r=a=>{if(this.isClosed){s(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>i()).catch(l=>{if(this.isClosed){s(l);return}let o=Math.min(Math.pow(2,a+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>r(a+1),o)})};r(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=ue(e);if(!t||!t.type)return;let i=t.meta?.msgId;if(typeof i=="string"){if(this.seenMsgIds.has(i))return;if(this.seenMsgIds.set(i,!0),this.seenMsgIds.size>n.MAX_SEEN_MSG_IDS){let s=this.seenMsgIds.keys().next().value;s!==void 0&&this.seenMsgIds.delete(s)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!Zt(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let r=t.data?.id||t.senderId;r&&(this.seenIds.add(r),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&r!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(a=>a())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(s=>s(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let i=e.meta.ts;return typeof i!="number"?!1:i-t<n.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var be=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new pe(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(s=>s.leave(e)));let i=[...this.activeTables];this.activeTables=[],await Promise.all(i.map(s=>s.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let i=(async()=>{try{let s=this.lobbyInstances.get(e.userId),r,a={...t,onReconnect:()=>{this.resumeSession(!0).catch(o=>console.error("Session resume failed after lobby reconnect:",o)),t?.onReconnect?.()},onLeave:()=>{let o=r??s;if(o){let h=this.activeLobbies.indexOf(o);h!==-1&&this.activeLobbies.splice(h,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),s)return s.currentUser=e,await s.join(),s.resumeHeartbeat(),this.activeLobbies.includes(s)||this.activeLobbies.push(s),s;let l=new ge(this.nchan,e,a);return r=l,await l.join(),this.lobbyInstances.set(e.userId,l),this.activeLobbies.push(l),l}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,i),i}async leaveLobby(e){let t=this.activeLobbies.findIndex(i=>i.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,i){let s=i?.isSpectator??!1,r=this.tableKey(e,t,s),a=this.joiningTables.get(r);if(a)return a.promise;this.assertNoTableConflict(e,t,s);let l=this.activeTables.find(p=>p.tableId===e);if(l)return Promise.resolve(l);let o=s?void 0:this.activeLobbies.find(p=>p.currentUser.userId===t),h=new fe(this.nchan,e,t,o,s,i?.onMessage,i?.onBothJoined,()=>this.removeActiveTable(h));this.activeTables.push(h);let u=h.join().catch(p=>{console.error(`Table ${e} join handshake failed:`,p)});o&&u.then(async()=>{if(!h.closed)try{await o.updatePresence({tableId:e})}catch(p){console.error("Failed to update presence after table join:",p)}});let c=Promise.resolve(h).finally(()=>{this.joiningTables.delete(r)});return this.joiningTables.set(r,{tableId:e,userId:t,isSpectator:s,promise:c}),c}tableKey(e,t,i){return`${e}|${t}|${i?"s":"p"}`}assertNoTableConflict(e,t,i){for(let s of this.joiningTables.values())if(s.tableId===e&&(s.userId!==t||s.isSpectator!==i))throw new Error(`Table ${e} is already being joined as ${s.isSpectator?"spectator":"player"} ${s.userId}; cannot also join as ${i?"spectator":"player"} ${t}`);for(let s of this.activeTables)if(s.tableId===e&&(s.userId!==t||s.isSpectator!==i))throw new Error(`Table ${e} is already joined as ${s.isSpectator?"spectator":"player"} ${s.userId}; cannot also join as ${i?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,i){return this.joinTable(e,t,{...i,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(i=>this.joinLobby(i.user,i.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(i){console.error("Failed to refresh presence during session resume:",i)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var We=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],Xi={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},Zi="locale",es=["locale","selector_lang"];try{for(let n of es)localStorage.removeItem(n)}catch{}var Qe=n=>We.some(e=>e.code===n);function ts(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get(Zi)?.trim().toLowerCase()||void 0}function is(){if(typeof navigator>"u")return;let n=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of n){let t=String(e).toLowerCase().split("-")[0];if(Qe(t))return t}}function ss(){let n=ts();return n?Qe(n)?n:"en":is()??"en"}var Ve=class{#e=ss();#t=new Set;constructor(){this.#i()}get lang(){return this.#e}get languages(){return We}t(e,t){let i=Xi[this.#e]?.[e]??e;if(t)for(let[s,r]of Object.entries(t))i=i.replaceAll(`{${s}}`,String(r));return i}set(e){if(!(!Qe(e)||e===this.#e)){this.#e=e,this.#i();for(let t of this.#t)t(e)}}onChange(e){return this.#t.add(e),()=>this.#t.delete(e)}#i(){if(typeof document>"u")return;let{htmlLang:e}=We.find(t=>t.code===this.#e)??{};document.documentElement.lang=e??this.#e}},b=new Ve,T=class extends H{connectedCallback(){super.connectedCallback(),this._i18nUnsub=b.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var ns=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],ti=n=>{let e=0,t=0;for(let i of n){let s=i.codePointAt(0),r=ns.find(([a,l])=>s>=a&&s<=l);r?t+=r[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},Xe=class extends T{static properties={_dotColor:{state:!0}};static styles=Mt;constructor(){super(),this._clientId=g.clientId,this._name=g.userName,this._dotColor=g.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||qe();this._name=t,g.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if(S)return d``;let e=g.userName,t=ce(e),i=t?b.t("Click to change name"):void 0;return this.classList.toggle("anon",t),d` <div
      class="badge"
      style="--dot-color:${this._dotColor}"
      title=${i}
      @click=${this._onBadgeClick}
    >
      <span class="dot"></span>
      <input
        size="1"
        maxlength="12"
        .value=${e}
        name="name"
        autocomplete="nickname"
        style="width: ${ti(e)}"
        aria-label="Display name"
        @input=${s=>s.target.style.width=ti(s.target.value)}
        @change=${s=>this._commit(s.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?d`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",Xe);var ii="visits",rs=1e4,as=n=>{if(!ce(n))return 0;try{let e=Number(localStorage.getItem(ii)||0)+1;return localStorage.setItem(ii,String(e)),e}catch{return 0}},os=n=>n>5&&n%6===0,Ze=class extends T{static properties={_hint:{state:!0}};static styles=f`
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
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!S&&!e.has("nohint")&&os(as(g.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,rs)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?d`<div class="name-hint" role="status">
      ${b.t("Click to pick a nickname")}
    </div>`:d``}};customElements.define("name-hint",Ze);var ye=null,ls=()=>(ye||(ye=fetch(`${le}/api/arena/winners`).then(n=>n.ok?n.json():Promise.reject(new Error(String(n.status)))).then(n=>Array.isArray(n?.winners)?n.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(ye=null,null))),ye),et=class extends H{static styles=f`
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
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),S||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await ls(),this._recheck()}_recheck(){let e=(g.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(i=>typeof i.userName=="string"&&i.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return S||!this._trophies.length?d``:d`
      <span class="trophy-stack">
        ${this._trophies.map(e=>d`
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
    `}};customElements.define("trophy-item",et);var cs=`https://${N}/api/stats`,tt=class extends v{static styles=f`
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
  `;connectedCallback(){super.connectedCallback(),fetch(cs,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let i of Object.values(e)){let s=i.split("|")[0]||"XX";t[s]=(t[s]??0)+1}return Object.entries(t).sort((i,s)=>s[1]-i[1])}render(){if(this._err)return d`<span class="loading">Could not load stats.</span>`;if(!this._data)return d`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,i=this._countryCounts(t??{}),s=i.reduce((r,[,a])=>r+a,0);return d` <div class="uptime">
        ${s} unique
        visitors${e?d` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${i.map(([r,a])=>d`
            <li>
              ${Ut(r).emoji} <span>${r}</span>
              <span class="count">${a}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",tt);var it=class n extends T{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[E,ae,f`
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
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),i=performance.now();try{let s=await fetch(Lt,{cache:"no-store",signal:e.signal});if(!s.ok)throw new Error(`Ping failed: ${s.status}`);this._ping=`${((performance.now()-i)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let s=Math.max(0,2e3-(performance.now()-i));this._pingTimer=setTimeout(()=>this._samplePing(),s)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return d`
      <button
        class="burger"
        aria-label=${b.t("Customise settings")}
        title=${b.t("Customise settings")}
        aria-expanded="${this._open}"
        @click=${this._toggle}
      >
        &#9776;
      </button>
      ${this._open?d` <div
                class="backdrop"
                @click=${e=>e.target===e.currentTarget&&this._close()}
              >
                <div
                  class="modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label=${b.t("Settings")}
                >
                  <h3>${b.t("Settings")}</h3>

                  <div class="section-title">${b.t("Preferences")}</div>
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
                        .checked=${g.flip}
                        @change=${e=>g.setFlip(e.target.checked)}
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
                        .checked=${g.useProxy}
                        @change=${e=>g.setUseProxy(e.target.checked)}
                      />
                      <span class="slider"></span>
                    </label>
                  </div>
                  <div class="row">
                    <span>Ping</span>
                    <span class="ping">${this._ping??"\u2014"}</span>
                  </div>

                  <div class="section-title">${b.t("Graphics")}</div>
                  <div
                    class="row"
                    style="flex-direction: column; align-items: flex-start; gap: 2px;"
                  >
                    <label for="quality-range" style="font-size: 0.75rem;"
                      >Quality:
                      <span class="lod-label"
                        >${n.LOD_LABELS[g.lod]||g.lod}</span
                      ></label
                    >
                    <input
                      id="quality-range"
                      type="range"
                      min="0"
                      max="4"
                      step="1"
                      .value=${g.lod}
                      @input=${e=>g.setLod(e.target.value)}
                    />
                  </div>

                  <div class="section-title">${b.t("Customise")}</div>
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

                  <div class="section-title">${b.t("Links")}</div>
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
                      ${this._copied?d`<span class="copied-badge">Copied!</span>`:""}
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
                      >${b.t("Recent visitors")}</strong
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
              ${this._picker?d`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?d`<iframe src="./cue" title="Cue"></iframe>`:d`<iframe
                                  src="./wall?userName=${encodeURIComponent(g.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",it);var st="../lobby",ds="../assets/threecushion.png",hs=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},nt=class extends v{static properties={theme:{type:String,reflect:!0,attribute:"theme"},ruleType:{type:String,attribute:"rule-type"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noVersion:{type:Boolean,attribute:"no-version"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[U,E,f`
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
    `];constructor(){super(),this.theme=hs(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1,this._lobby=null,this._client=null}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onNameChanged=e=>this._updatePresence(e),document.addEventListener("user-name-changed",this._onNameChanged),this._connectPresence().catch(e=>console.error("topbar presence failed",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("user-name-changed",this._onNameChanged);try{this._lobby?.leave()}catch{}try{this._client?.stop()}catch{}}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _connectPresence(){let t=`https://${typeof N<"u"&&N?N:"billiards-network.onrender.com"}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(t=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`);let i=new be({baseUrl:t,slimPresence:!0});this.noVersion||i.setVersion(Be(De)),this._client=i;let s=await i.joinLobby({messageType:"presence",type:"join",userId:g.clientId,userName:g.userName,...this.ruleType?{ruleType:this.ruleType}:{}});this._lobby=s,s.onUsersChange(r=>{let a=r.length,l=this._countKnown&&a!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=a,l&&this.onlineCount&&this._glint()}),this.dispatchEvent(new CustomEvent("lobby-ready",{detail:{lobby:s},bubbles:!0,composed:!0}))}get lobby(){return this._lobby}refreshPresence(){this._lobby?.syncPresence({type:"heartbeat"}).catch(e=>console.error("topbar: refreshPresence failed",e))}pausePresence(){this._lobby?.pauseHeartbeat()}resumePresence(){this._lobby?.resumeHeartbeat(),this.refreshPresence()}pauseMessages(){let e=document.querySelector("remote-inbox");e&&(e.paused=!0)}resumeMessages(){let e=document.querySelector("remote-inbox");e&&(e.paused=!1)}_updatePresence(e){if(!this._lobby)return;let t=e.detail||{},i=t.userName||g.userName,s=t.userId||g.clientId;this._lobby.updatePresence({userId:s,userName:i}).catch(r=>console.error("topbar: updatePresence failed",r))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,i=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,s=d`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,r=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?s:this.onlineCount?"\uB85C\uBE44":"Lobby",a=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${i} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",l=e?"top-link--online":"";return d`
      <header class="topbar">
        <a href=${st} class="topbrand" aria-label="Billiards lobby"
          ><img src=${ds} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${st}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${Be(De)}</a
          >
        </h1>
        <a
          class="top-link ${l} ${this._glinting?"top-link--glint":""}"
          href=${st}
          aria-label=${a}
          title=${a}
          @animationend=${()=>{this._glinting=!1}}
          >${r}</a
        >
        <trophy-item></trophy-item>
        <div class="badge-wrap">
          <user-badge></user-badge>
          ${this.nameHint?d`<name-hint></name-hint>`:""}
        </div>
        <settings-modal
          @theme-changed=${o=>this._onThemeChanged(o)}
        ></settings-modal>
      </header>
    `}};customElements.define("app-topbar",nt);var ve=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),ps=/[.,!?;:)\]}'"»]+$/,us=(n="")=>{let e=String(n),t=[],i=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,s=0,r;for(;(r=i.exec(e))!==null;){let a=r[0].replace(ps,"");r.index>s&&t.push(e.slice(s,r.index)),t.push(d`<a
        href=${/^www\./i.test(a)?`https://${a}`:a}
        target="_blank"
        rel="noopener noreferrer"
        >${a}</a
      >`),t.push(e.slice(r.index+a.length,r.index+r[0].length)),s=r.index+r[0].length}return s<e.length&&t.push(e.slice(s)),t},rt=class extends v{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[E,ae,f`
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
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let i=t.senderId,s=[...this._messages.get(i)??[],t];if(this._messages=new Map(this._messages).set(i,s),i!==this.targetId){let r=(this._unread.get(i)??0)+1;this._unread=new Map(this._unread).set(i,r),ve(this,"unread-changed",{userId:i,count:r})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),ve(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),i=t.value.trim();if(!i||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,i);let r={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:i},a=[...this._messages.get(this.targetId)??[],r];this._messages=new Map(this._messages).set(this.targetId,a),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let i=this.shadowRoot.querySelector("input");i&&i.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let i=this.shadowRoot.querySelector(".thread");i&&(i.scrollTop=i.scrollHeight)}}}render(){if(!this.targetId)return d``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return d` <div
      class="backdrop"
      @click=${i=>i.target===i.currentTarget&&ve(this,"close")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chat with ${this.targetName}"
      >
        <h3>💬 ${this.targetName}</h3>
        <div class="thread">
          ${t.length===0?d`<div class="empty">No messages yet</div>`:t.map(i=>d`<div
                      class="msg ${i.senderId===e?"mine":"theirs"}"
                    >
                      ${us(i.text)}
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
        <button class="cancel" @click=${()=>ve(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",rt);var at=class extends v{static properties={theme:{type:String,reflect:!0,attribute:"theme"},paused:{type:Boolean},_lobby:{state:!0},_chat:{state:!0},_challenge:{state:!0}};static styles=[U,f`
      /* Out of flow, so mounting it never adds a gap inside a page's flex column, and above
       the challenge page's full-screen game overlay (z-index 100). */
      :host {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 101;
        pointer-events: none;
      }
      /* The modal takes the clicks; the host stays transparent to them. */
      message-modal {
        pointer-events: auto;
      }
      /* Incoming challenge: one small card, just who and which game. */
      .backdrop {
        position: fixed;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        background: rgb(0 0 0 / 40%);
        pointer-events: auto;
      }
      .modal {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        min-width: 220px;
        max-width: calc(100vw - 2rem);
        padding: 0.9rem 1.1rem;
        border: 1px solid var(--border);
        border-radius: 12px;
        background: var(--modal-bg);
        color: var(--text);
        text-align: center;
        box-shadow: 0 10px 30px rgb(0 0 0 / 30%);
      }
      h3 {
        margin: 0;
        font-size: 0.95rem;
      }
      .rule {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.85rem;
      }
      .row {
        display: flex;
        gap: 0.4rem;
        justify-content: center;
      }
      button {
        padding: 0.3rem 0.9rem;
        border: none;
        border-radius: 4px;
        color: #fff;
        font: inherit;
        font-size: 0.8rem;
        cursor: pointer;
      }
      .accept {
        background: #198754;
      }
      .accept:hover {
        background: #157347;
      }
      .decline {
        background: #bb2d3b;
      }
      .decline:hover {
        background: #a52834;
      }
    `];constructor(){super(),this.paused=!1,this._lobby=null,this._chat=null,this._challenge=null}willUpdate(e){e.has("paused")&&this.paused&&(this._chat=null,this._challenge=null)}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onLobbyReady=t=>this._bind(t.detail?.lobby),document.addEventListener("lobby-ready",this._onLobbyReady);let e=document.querySelector("app-topbar")?.lobby;e&&this._bind(e)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("lobby-ready",this._onLobbyReady)}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_bind(e){!e||e===this._lobby||(this._lobby=e,e.onChat(t=>this._open(t)),e.onChallenge(t=>this._onChallenge(t)))}_onChallenge(e){this.paused||e.challengeeId===g.clientId&&(e.type==="offer"?e.options?.tournamentId||(this._challenge=e):this._challenge?.challengerId===e.challengerId&&(this._challenge=null))}_title(e){return b.t("Challenge from {name}",{name:e.challengerName||e.challengerId})}_accept(){let e=this._challenge;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[i,s]of Object.entries(e.options??{}))t.searchParams.set(i,String(s));location.href=t.toString()}_decline(){let e=this._challenge;e&&(this._challenge=null,this._lobby?.declineChallenge(e.challengerId,e.ruleType,e.challengerName).catch(t=>console.error("remote-inbox: decline failed",t)))}_open(e){if(this.paused||!e?.text)return;let t=(this._lobby?.getUsers?.()??[]).find(i=>i.userId===e.senderId)?.userName||e.senderId;this._chat={userId:e.senderId,name:t}}render(){let e=this._challenge;return d`
      <message-modal
        .lobby=${this._lobby}
        .paused=${this.paused}
        .targetId=${this._chat?.userId??null}
        .targetName=${this._chat?.name??""}
        @close=${()=>{this._chat=null}}
      ></message-modal>
      ${e?d`
              <div
                class="backdrop"
                @click=${t=>t.target===t.currentTarget&&this._decline()}
              >
                <div
                  class="modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label=${this._title(e)}
                >
                  <h3>${this._title(e)}</h3>
                  <p class="rule">
                    ${Ht(e.ruleType)} ${b.t(Bt(e.ruleType))}
                  </p>
                  <div class="row">
                    <button class="accept" @click=${()=>this._accept()}>
                      ${b.t("Accept")}
                    </button>
                    <button class="decline" @click=${()=>this._decline()}>
                      ${b.t("Decline")}
                    </button>
                  </div>
                </div>
              </div>
            `:""}
    `}};customElements.define("remote-inbox",at);Jt("reveal");var we="reveal:collection",ht="reveal:removed",ai="reveal:deck",k=[{id:"kids",label:"K-idols",title:"K-Pot Idol",mode:"k-idols",dataId:"challenge-data"},{id:"china",label:"\u7231\u8C46",title:"C-Pot Idol",mode:"aidou",dataId:"china-data"},{id:"taipei",label:"Taipei",title:"Taipei",mode:"taipei",dataId:"taipei-data"},{id:"cars",label:"SuperCars",title:"SuperCars",mode:"supercars",dataId:"cars-data"},{id:"pokemon",label:"Pokemon",title:"Pok\xE9pot",mode:"pokepot",dataId:"pokemon-data"},{id:"starwars",label:"Star Wars",title:"Star Wars",mode:"starwars",dataId:"starwars-data"},{id:"anime",label:"\u30A2\u30CB\u30E1",title:"\u30A2\u30CB\u30E1",mode:"anime",dataId:"anime-data"},{id:"manga",label:"\u6F2B\u753B",title:"\u6F2B\u753B",mode:"manga",dataId:"manga-data"},{id:"kfood",label:"\uC57C\uC2DD \uB300\uC794\uCE58",title:"\uC57C\uC2DD \uB300\uC794\uCE58",mode:"yasik",dataId:"kfood-data"},{id:"stars",label:"Stars",title:"Stars",mode:"stars",dataId:"vogue-data"}],ke=k.reduce((n,e)=>n+xe(e.dataId).length,0)||20;function si(n){return n.toLowerCase().replace(/[()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)}function oi(n,e){let t=si(n);if(t)return t;try{let i=decodeURIComponent(e.split("/wiki/")[1]||"");return si(i.replace(/_/g," "))}catch{return""}}function xe(n="challenge-data"){let e=document.getElementById(n);return e?[...e.querySelectorAll("a[data-image]")].map(i=>{let s=i.textContent.trim(),r=i.getAttribute("data-image")||"",a=i.getAttribute("href")||"",l=Number.parseFloat(i.getAttribute("data-rating")||""),o=Number.isFinite(l)?Math.min(1,Math.max(0,l)):0;return{name:s,imageUrl:r.trim(),wikipediaUrl:a.trim(),rating:o,id:oi(s,a),pokeType:i.getAttribute("data-type")||void 0,pokeNature:i.getAttribute("data-nature")||void 0}}).filter(i=>i.imageUrl):[]}function ms(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gs(n){let e=0;for(let t=0;t<n.length;t++)e=Math.imul(31,e)+n.charCodeAt(t)|0;return e>>>0}function ot(n){if(!n.length)return n;let e=n.length,t=n.map((s,r)=>{let a=(r+1)/e;return{...s,normRating:a,stars:Math.min(5,Math.max(1,Math.ceil(a*5)))}}),i=ms(gs(n[0].imageUrl));for(let s=t.length-1;s>0;s--){let r=Math.floor(i()*(s+1));[t[s],t[r]]=[t[r],t[s]]}return t}function lt(){try{let n=localStorage.getItem(we);if(!n)return[];let e=JSON.parse(n);return Array.isArray(e)?e:[]}catch{return[]}}function ct(n){try{localStorage.setItem(we,JSON.stringify(n.slice(0,ke)))}catch(e){if(e&&e.name==="QuotaExceededError"){console.log("reveal: localStorage quota exceeded, evicting oldest");try{n.pop(),localStorage.setItem(we,JSON.stringify(n.slice(0,ke)))}catch{console.log("reveal: still over quota after eviction")}}else console.log("reveal: saveCollection failed",e)}}function fs(){try{localStorage.removeItem(we),localStorage.removeItem(ht)}catch(n){console.log("reveal: clearCollection failed",n)}}function bs(){try{let n=localStorage.getItem(ht);if(!n)return[];let e=JSON.parse(n);return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}catch{return[]}}function ni(n){try{localStorage.setItem(ht,JSON.stringify(n))}catch(e){console.log("reveal: saveRemovedIds failed",e)}}function ys(){try{let n=localStorage.getItem(ai);return k.some(e=>e.id===n)?n:k[0].id}catch{return k[0].id}}function vs(n){try{localStorage.setItem(ai,n)}catch(e){console.log("reveal: saveDeckId failed",e)}}function xs(){let n;try{n=new URLSearchParams(window.location.search).get("mode")}catch{return null}if(!n)return null;let e=n.trim().toLowerCase();return k.find(t=>t.mode===e)?.id??null}var ws={normal:"#9fa19f",fire:"#e62829",water:"#2980ef",electric:"#fac000",grass:"#3fa129",ice:"#3dcef3",fighting:"#ff8000",poison:"#9141cb",ground:"#915121",flying:"#81b9ef",psychic:"#ef4179",bug:"#91a119",rock:"#afa981",ghost:"#704170",dragon:"#5060e1",dark:"#624d4e",steel:"#60a1b8",fairy:"#ef70ef"};function ri(n,e=42,t=22){let i=Number.parseInt(n.replace("#",""),16),s=(i>>16&255)/255,r=(i>>8&255)/255,a=(i&255)/255,l=Math.max(s,r,a),o=l-Math.min(s,r,a),h=0;o&&(l===s?h=((r-a)/o+6)%6:l===r?h=(a-s)/o+2:h=(s-r)/o+4,h*=60);let u=Math.min(1,o/.35);return`${h.toFixed(1)} ${(e*u).toFixed(1)}% ${t}%`}async function ks(n,{targetEdge:e=180,type:t=""}={}){let i=new Image;i.crossOrigin="anonymous";let r=await new Promise((x,w)=>{i.onload=()=>x(i),i.onerror=()=>w(new Error("image load failed")),i.src=n}),a=Math.max(r.naturalWidth,r.naturalHeight);if(!a)throw new Error("zero size image");let l=Math.min(1,e/a),o=Math.max(1,Math.round(r.naturalWidth*l)),h=Math.max(1,Math.round(r.naturalHeight*l)),u=document.createElement("canvas");u.width=o,u.height=h;let c=u.getContext("2d");if(!c)throw new Error("no 2d context");c.imageSmoothingQuality="high";let p=ws[t];if(p){let x=c.createRadialGradient(o/2,h/2,0,o/2,h/2,Math.hypot(o,h)/2);x.addColorStop(0,`hsl(${ri(p)})`),x.addColorStop(1,`hsl(${ri(p,32,8)})`),c.fillStyle=x,c.fillRect(0,0,o,h)}c.drawImage(r,0,0,o,h);let m;try{m=u.toDataURL("image/webp",.6),m.startsWith("data:image/webp")||(m=u.toDataURL("image/jpeg",.7))}catch(x){throw console.log("reveal: thumb toDataURL failed (taint?)",x),x}return m}function A(n){return n.id||oi(n.name,n.wikipediaUrl||"")}var dt=class extends v{static properties={_theme:{type:String,reflect:!0,attribute:"theme"},_flippedId:{state:!0},_sharingId:{state:!0},_sharedId:{state:!0},_completedIds:{state:!0},_removedIds:{state:!0},_collection:{state:!0},_challenges:{state:!0},_deckId:{state:!0}};static styles=[U,E,f`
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
    `];constructor(){super(),this._theme=document.documentElement.getAttribute("theme")||"dark",this._flippedId=null,this._completedIds=new Set,this._removedIds=new Set,this._collection=[],this._challenges=[],this._deckId=k[0].id}connectedCallback(){super.connectedCallback();try{let e=localStorage.getItem("theme")||this._theme||"dark";this._theme=e,document.documentElement.setAttribute("theme",e),document.documentElement.style.colorScheme=e}catch{}this._deckId=xs()??ys(),this._challenges=ot(xe(this._deck().dataId)),this._collection=lt(),this._completedIds=new Set(this._collection.map(e=>e.id)),this._removedIds=new Set(bs()),this._handleReturnParam().catch(e=>console.log("reveal: handleReturnParam error",e))}_deck(){return k.find(e=>e.id===this._deckId)??k[0]}_setDeck(e){let t=k.find(s=>s.id===e)??k[0];vs(t.id);let i=new URLSearchParams(window.location.search);i.set("mode",t.mode),this._replaceQuery(i.toString()),(t.id!==this._deckId||!this._challenges.length)&&(this._deckId=t.id,this._challenges=ot(xe(t.dataId)),this._flippedId=null),this.requestUpdate()}_matchChallenge(e){for(let t of k){let i=t.id===this._deckId&&this._challenges.length?this._challenges:ot(xe(t.dataId)),s=i.find(r=>r.imageUrl===e)||i.find(r=>decodeURIComponent(r.imageUrl)===e);if(s)return{ch:s,deck:t}}return null}async _handleReturnParam(){let e=new URLSearchParams(window.location.search),t=e.get("image");if(!t)return;this._stripReturnParams();let i;try{i=decodeURIComponent(t)}catch{i=t}let s=this._matchChallenge(i);if(!s){console.log("reveal: ?image= did not match any challenge, ignoring",i.slice(0,120));return}s.deck.id!==this._deckId&&this._setDeck(s.deck.id);let r=s.ch,a=A(r),l=e.get("state")||"";if(this._completedIds.has(a)){console.log("reveal: already completed",a);let c=lt(),p=c.findIndex(m=>m.id===a);if(p>=0){let[m]=c.splice(p,1);m.completedAt=Date.now(),l&&(m.state=l,m.replayUrl=Z({imageUrl:m.imageUrl,state:l})),c.unshift(m),ct(c),this._collection=c,this.requestUpdate()}return}let o="";try{o=await ks(r.imageUrl,{type:r.pokeType})}catch(c){console.log("reveal: thumb generation failed, card stays unsolved",c);return}let h={id:a,name:r.name,imageUrl:r.imageUrl,wikipediaUrl:r.wikipediaUrl,thumb:o,completedAt:Date.now(),state:l,replayUrl:Z({imageUrl:r.imageUrl,state:l})},u=lt();if(u.unshift(h),u.length>ke&&(u.length=ke),ct(u),this._collection=u,this._completedIds=new Set(u.map(c=>c.id)),this._removedIds.has(a)){let c=new Set(this._removedIds);c.delete(a),ni([...c]),this._removedIds=c}this.requestUpdate()}_replaceQuery(e){history.replaceState(null,"",location.pathname+(e?`?${e}`:"")+location.hash)}_stripReturnParams(){let e=new URLSearchParams(window.location.search);!e.has("image")&&!e.has("state")||(e.delete("image"),e.delete("state"),this._replaceQuery(e.toString()))}_entryFor(e){let t=A(e);return this._collection.find(i=>i.id===t||i.imageUrl===e.imageUrl)}_replayUrlFor(e){return e?e.replayUrl||(e.state?Z({imageUrl:e.imageUrl,state:e.state}):""):""}_onFlip(e){let t=A(e);this._flippedId=this._flippedId===t?null:t}_onPlay(e,t){e.stopPropagation();let i=Ot({imageUrl:t.imageUrl,userId:g.clientId,userName:g.userName,lod:g.lod,flip:g.flip,rating:t.normRating??t.rating,stars:t.stars,card:t.name,custom:g.getCustom()});window.location.href=i}async _onShare(e,t){e.stopPropagation();let i=this._entryFor(t)?.state;if(!i)return;let s=A(t);this._sharingId=s;let r=await Dt(Z({state:i}));this._sharingId=null;let{outcome:a}=await zt(r);a==="copied"&&(this._sharedId=s,setTimeout(()=>{this._sharedId=null},2e3))}_onReplay(e,t){e.stopPropagation();let i=this._replayUrlFor(this._entryFor(t));i&&window.open(i,"_blank","noopener")}_onResetClick(){let e=this._collection.length,t=this._removedIds.size;if(!e&&!t)return;let i=[];e&&i.push(`${e} revealed card${e===1?"":"s"}`),t&&i.push(`${t} deleted picture${t===1?"":"s"}`),window.confirm(`Reset deck? This clears ${i.join(" and ")}, setting every card back to unsolved.`)&&(fs(),this._collection=[],this._completedIds=new Set,this._removedIds=new Set,this._flippedId=null,console.log("reveal: deck reset"),this.requestUpdate())}_onDelete(e,t){e.stopPropagation();let i=A(t),s=this._collection.filter(a=>a.id!==i);ct(s),this._collection=s,this._completedIds=new Set(s.map(a=>a.id));let r=new Set(this._removedIds);r.add(i),ni([...r]),this._removedIds=r,this._flippedId===i&&(this._flippedId=null),console.log("reveal: deleted",i),this.requestUpdate()}_renderCard(e,t){let i=A(e),s=!!t,r=this._flippedId===i,a=["card",s?"completed":"",r?"is-flipped":""].filter(Boolean).join(" "),l=s&&!!this._replayUrlFor(t),o=e.stars,h=e.pokeNature?e.pokeNature.split(" ")[0]:"",u=[e.pokeType,h].filter(Boolean),c=u.length?`${u.join(" ")} \u2014 `:"",p=s?`${e.name} \u2014 completed, tap for actions`:`Mystery picture \u2014 ${c}play to reveal, ${o} star rating, tap to flip`;return d`
      <button
        class="${a}"
        role="button"
        aria-label="${p}"
        aria-pressed="${r?"true":"false"}"
        title="${s?e.name:"Mystery picture"}"
        @click=${()=>this._onFlip(e)}
      >
        <div class="flip-inner">
          ${s?d`<div class="face face-front">
                  <img src="${t.thumb}" alt="" loading="lazy" />
                </div>`:d`<div class="face face-front">
                  <span class="q" aria-hidden="true">?</span>
                  <span
                    class="rating"
                    role="img"
                    aria-label="${o} out of 5 stars"
                    >${"\u2605".repeat(o)}</span
                  >
                  ${e.pokeType?d`<div class="poke-pills" aria-hidden="true">
                          <span class="type-pill" data-t="${e.pokeType}"
                            >${e.pokeType}</span
                          >
                          ${h?d`<span
                                  class="nature-pill"
                                  title="${e.pokeNature}"
                                  >${h}</span
                                >`:""}
                        </div>`:""}
                </div>`}
          <div class="face face-back">
            ${s?d`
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
                      class="corner-btn corner-tr ${this._sharedId===i?"shared":""}"
                      type="button"
                      title="Share"
                      aria-label="Share ${e.name}"
                      ?disabled=${this._sharingId===i}
                      @click=${m=>this._onShare(m,e)}
                    >
                      ${this._sharedId===i?d`<span class="shared-tick" aria-hidden="true"
                              >✓</span
                            >`:d`<svg viewBox="0 0 24 24" aria-hidden="true">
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
                  `:d`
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
    `}render(){let e=new Map(this._collection.map(s=>[s.id,s])),t=!!document.getElementById(this._deck().dataId),i=this._challenges.filter(s=>!this._removedIds.has(A(s)));return d`
      <div class="container">
        <app-topbar
          @theme-changed=${s=>{this._theme=s.detail}}
        ></app-topbar>
        <remote-inbox></remote-inbox>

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
              ${k.map(s=>d`
                  <button
                    class="deck-btn"
                    type="button"
                    aria-pressed="${s.id===this._deckId?"true":"false"}"
                    title="Show the ${s.label} deck"
                    @click=${()=>this._setDeck(s.id)}
                  >
                    ${s.label}
                  </button>
                `)}
            </div>
            ${this._collection.length||this._removedIds.size?d`<button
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
            ${i.length?i.map(s=>{let r=A(s),a=e.get(r);return this._renderCard(s,a)}):d`<p style="color:var(--text-muted);font-size:0.78rem">
                    ${this._challenges.length?"No pictures left \u2014 press Reset deck to restore the wall.":t?"No pictures in this deck yet.":"Loading pictures\u2026"}
                  </p>`}
          </div>
        </section>
      </div>
    `}};customElements.define("reveal-app",dt);})();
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
