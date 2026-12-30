"use strict";(()=>{var it=globalThis,st=it.ShadowRoot&&(it.ShadyCSS===void 0||it.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ot=Symbol(),es=new WeakMap,Ue=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Ot)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(st&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=es.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&es.set(t,e))}return e}toString(){return this.cssText}},ts=a=>new Ue(typeof a=="string"?a:a+"",void 0,Ot),R=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((i,s,l)=>i+(h=>{if(h._$cssResult$===!0)return h.cssText;if(typeof h=="number")return h;throw Error("Value passed to 'css' function must be a 'css' function result: "+h+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[l+1],a[0]);return new Ue(t,a,Ot)},is=(a,e)=>{if(st)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=it.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,a.appendChild(i)}},jt=st?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return ts(t)})(a):a;var{is:Cn,defineProperty:In,getOwnPropertyDescriptor:En,getOwnPropertyNames:Tn,getOwnPropertySymbols:$n,getPrototypeOf:Rn}=Object,nt=globalThis,ss=nt.trustedTypes,An=ss?ss.emptyScript:"",Mn=nt.reactiveElementPolyfillSupport,Oe=(a,e)=>a,zt={toAttribute(a,e){switch(e){case Boolean:a=a?An:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},as=(a,e)=>!Cn(a,e),ns={attribute:!0,type:String,converter:zt,reflect:!1,useDefault:!1,hasChanged:as};Symbol.metadata??=Symbol("metadata"),nt.litPropertyMetadata??=new WeakMap;var te=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ns){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&In(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:l}=En(this.prototype,e)??{get(){return this[t]},set(h){this[t]=h}};return{get:s,set(h){let f=s?.call(this);l?.call(this,h),this.requestUpdate(e,f,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ns}static _$Ei(){if(this.hasOwnProperty(Oe("elementProperties")))return;let e=Rn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Oe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Oe("properties"))){let t=this.properties,i=[...Tn(t),...$n(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(jt(s))}else e!==void 0&&t.push(jt(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return is(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let l=(i.converter?.toAttribute!==void 0?i.converter:zt).toAttribute(t,i.type);this._$Em=e,l==null?this.removeAttribute(s):this.setAttribute(s,l),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let l=i.getPropertyOptions(s),h=typeof l.converter=="function"?{fromAttribute:l.converter}:l.converter?.fromAttribute!==void 0?l.converter:zt;this._$Em=s;let f=h.fromAttribute(t,l.type);this[s]=f??this._$Ej?.get(s)??f,this._$Em=null}}requestUpdate(e,t,i,s=!1,l){if(e!==void 0){let h=this.constructor;if(s===!1&&(l=this[e]),i??=h.getPropertyOptions(e),!((i.hasChanged??as)(l,t)||i.useDefault&&i.reflect&&l===this._$Ej?.get(e)&&!this.hasAttribute(h._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:l},h){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,h??t??this[e]),l!==!0||h!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,l]of this._$Ep)this[s]=l;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,l]of i){let{wrapped:h}=l,f=this[s];h!==!0||this._$AL.has(s)||f===void 0||this.C(s,void 0,l,f)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};te.elementStyles=[],te.shadowRootOptions={mode:"open"},te[Oe("elementProperties")]=new Map,te[Oe("finalized")]=new Map,Mn?.({ReactiveElement:te}),(nt.reactiveElementVersions??=[]).push("2.1.2");var Gt=globalThis,os=a=>a,at=Gt.trustedTypes,rs=at?at.createPolicy("lit-html",{createHTML:a=>a}):void 0,us="$lit$",re=`lit$${Math.random().toFixed(9).slice(2)}$`,fs="?"+re,Pn=`<${fs}>`,ge=document,ze=()=>ge.createComment(""),Be=a=>a===null||typeof a!="object"&&typeof a!="function",Jt=Array.isArray,Ln=a=>Jt(a)||typeof a?.[Symbol.iterator]=="function",Bt=`[ 	
\f\r]`,je=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ls=/-->/g,cs=/>/g,fe=RegExp(`>|${Bt}(?:([^\\s"'>=/]+)(${Bt}*=${Bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ds=/'/g,hs=/"/g,ms=/^(?:script|style|textarea|title)$/i,qt=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),S=qt(1),qa=qt(2),Ka=qt(3),be=Symbol.for("lit-noChange"),z=Symbol.for("lit-nothing"),ps=new WeakMap,me=ge.createTreeWalker(ge,129);function gs(a,e){if(!Jt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return rs!==void 0?rs.createHTML(e):e}var Nn=(a,e)=>{let t=a.length-1,i=[],s,l=e===2?"<svg>":e===3?"<math>":"",h=je;for(let f=0;f<t;f++){let u=a[f],y,k,w=-1,_=0;for(;_<u.length&&(h.lastIndex=_,k=h.exec(u),k!==null);)_=h.lastIndex,h===je?k[1]==="!--"?h=ls:k[1]!==void 0?h=cs:k[2]!==void 0?(ms.test(k[2])&&(s=RegExp("</"+k[2],"g")),h=fe):k[3]!==void 0&&(h=fe):h===fe?k[0]===">"?(h=s??je,w=-1):k[1]===void 0?w=-2:(w=h.lastIndex-k[2].length,y=k[1],h=k[3]===void 0?fe:k[3]==='"'?hs:ds):h===hs||h===ds?h=fe:h===ls||h===cs?h=je:(h=fe,s=void 0);let c=h===fe&&a[f+1].startsWith("/>")?" ":"";l+=h===je?u+Pn:w>=0?(i.push(y),u.slice(0,w)+us+u.slice(w)+re+c):u+re+(w===-2?f:c)}return[gs(a,l+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},De=class a{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let l=0,h=0,f=e.length-1,u=this.parts,[y,k]=Nn(e,t);if(this.el=a.createElement(y,i),me.currentNode=this.el.content,t===2||t===3){let w=this.el.content.firstChild;w.replaceWith(...w.childNodes)}for(;(s=me.nextNode())!==null&&u.length<f;){if(s.nodeType===1){if(s.hasAttributes())for(let w of s.getAttributeNames())if(w.endsWith(us)){let _=k[h++],c=s.getAttribute(w).split(re),M=/([.?@])?(.*)/.exec(_);u.push({type:1,index:l,name:M[2],strings:c,ctor:M[1]==="."?Ft:M[1]==="?"?Ht:M[1]==="@"?Yt:Te}),s.removeAttribute(w)}else w.startsWith(re)&&(u.push({type:6,index:l}),s.removeAttribute(w));if(ms.test(s.tagName)){let w=s.textContent.split(re),_=w.length-1;if(_>0){s.textContent=at?at.emptyScript:"";for(let c=0;c<_;c++)s.append(w[c],ze()),me.nextNode(),u.push({type:2,index:++l});s.append(w[_],ze())}}}else if(s.nodeType===8)if(s.data===fs)u.push({type:2,index:l});else{let w=-1;for(;(w=s.data.indexOf(re,w+1))!==-1;)u.push({type:7,index:l}),w+=re.length-1}l++}}static createElement(e,t){let i=ge.createElement("template");return i.innerHTML=e,i}};function Ee(a,e,t=a,i){if(e===be)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,l=Be(e)?void 0:e._$litDirective$;return s?.constructor!==l&&(s?._$AO?.(!1),l===void 0?s=void 0:(s=new l(a),s._$AT(a,t,i)),i!==void 0?(t._$Co??=[])[i]=s:t._$Cl=s),s!==void 0&&(e=Ee(a,s._$AS(a,e.values),s,i)),e}var Dt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??ge).importNode(t,!0);me.currentNode=s;let l=me.nextNode(),h=0,f=0,u=i[0];for(;u!==void 0;){if(h===u.index){let y;u.type===2?y=new Fe(l,l.nextSibling,this,e):u.type===1?y=new u.ctor(l,u.name,u.strings,this,e):u.type===6&&(y=new Wt(l,this,e)),this._$AV.push(y),u=i[++f]}h!==u?.index&&(l=me.nextNode(),h++)}return me.currentNode=ge,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},Fe=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=z,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Ee(this,e,t),Be(e)?e===z||e==null||e===""?(this._$AH!==z&&this._$AR(),this._$AH=z):e!==this._$AH&&e!==be&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ln(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==z&&Be(this._$AH)?this._$AA.nextSibling.data=e:this.T(ge.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=De.createElement(gs(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let l=new Dt(s,this),h=l.u(this.options);l.p(t),this.T(h),this._$AH=l}}_$AC(e){let t=ps.get(e.strings);return t===void 0&&ps.set(e.strings,t=new De(e)),t}k(e){Jt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let l of e)s===t.length?t.push(i=new a(this.O(ze()),this.O(ze()),this,this.options)):i=t[s],i._$AI(l),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=os(e).nextSibling;os(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Te=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,l){this.type=1,this._$AH=z,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=l,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=z}_$AI(e,t=this,i,s){let l=this.strings,h=!1;if(l===void 0)e=Ee(this,e,t,0),h=!Be(e)||e!==this._$AH&&e!==be,h&&(this._$AH=e);else{let f=e,u,y;for(e=l[0],u=0;u<l.length-1;u++)y=Ee(this,f[i+u],t,u),y===be&&(y=this._$AH[u]),h||=!Be(y)||y!==this._$AH[u],y===z?e=z:e!==z&&(e+=(y??"")+l[u+1]),this._$AH[u]=y}h&&!s&&this.j(e)}j(e){e===z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ft=class extends Te{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===z?void 0:e}},Ht=class extends Te{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==z)}},Yt=class extends Te{constructor(e,t,i,s,l){super(e,t,i,s,l),this.type=5}_$AI(e,t=this){if((e=Ee(this,e,t,0)??z)===be)return;let i=this._$AH,s=e===z&&i!==z||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,l=e!==z&&(i===z||s);s&&this.element.removeEventListener(this.name,this,i),l&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Wt=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Ee(this,e)}};var Un=Gt.litHtmlPolyfillSupport;Un?.(De,Fe),(Gt.litHtmlVersions??=[]).push("3.3.2");var bs=(a,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let l=t?.renderBefore??null;i._$litPart$=s=new Fe(e.insertBefore(ze(),l),l,void 0,t??{})}return s._$AI(a),s};var Kt=globalThis,O=class extends te{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=bs(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return be}};O._$litElement$=!0,O.finalized=!0,Kt.litElementHydrateSupport?.({LitElement:O});var On=Kt.litElementPolyfillSupport;On?.({LitElement:O});(Kt.litElementVersions??=[]).push("4.2.2");var jn=670,ot=R`(max-width: ${jn}px)`,ye=R`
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
`,co=R`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,J=R`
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
`,ho=R`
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
  @media ${ot} {
    .expand-toggle {
      visibility: hidden;
      pointer-events: none;
    }
  }
`,ys=R`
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
`,vs=R`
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
`,$e=R`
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
`,xs=R`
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
`,ws=R`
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
`,po=R`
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
`,uo=R`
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
  @media ${ot} {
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
  @media ${ot} {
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
`,fo=R`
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
`,mo=[ye,R`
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

    @media ${ot} {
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
  `];var rt=1992,lt=a=>`v${Math.floor(a/100)}.${String(a%100).padStart(2,"0")}`,zn="https://scoreboard-tailuge.vercel.app",Ye=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",ct=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),Vt=ct?`ws://${window.location.hostname}:80`:`wss://${Ye}`;var dt=ct?"":"https://billiards-network.onrender.com",ie=typeof window<"u"&&window.location.hostname.includes("vercel"),Ss=`${Vt.replace(/^ws/,"http")}/health`;var ks={connected:!1,users:[],challenges:{},currentMatch:null};function _s(a,e){let t={...a.challenges},i=s=>s.challengerId===e.myId?s.challengeeId:s.challengerId;switch(e.type){case"CONNECTED":return{...a,connected:e.payload};case"SETTLED":return{...a,settled:e.payload};case"USERS_UPDATE":return{...a,users:e.payload};case"CHALLENGE_SENT":return{...a,challenges:{...t,[e.payload.challengeeId]:{...e.payload,status:"pending"}}};case"CHALLENGE_MSG":{let s=e.payload,l=i(s);if(s.type==="offer"){if(a.currentMatch)return a;let h=t[s.challengerId];if(h&&h.challengerId===e.myId&&h.status==="pending"&&e.myId>s.challengerId)return a;(!t[s.challengerId]||t[s.challengerId].tableId!==s.tableId)&&(t[s.challengerId]={...s,status:"pending"})}else if(s.type==="accept"&&!a.currentMatch){let h=t[l];if(!h||h.tableId!==s.tableId)return a;let f=s.options||h.options,u=s.nextTurnId||h.nextTurnId,y=e.myId===s.challengerId,k=y?s.challengeeId:s.challengerId,w=y?s.custom||{}:h.custom||{},_=y?h.recipientName:h.challengerName;return delete t[l],{...a,challenges:t,currentMatch:{tableId:s.tableId,ruleType:s.ruleType,options:f,isFirst:u===s.challengerId||u===s.challengeeId?u===e.myId:s.challengerId===e.myId,opponentId:k,opponentName:_,opponentCustom:w}}}else s.type==="decline"?t[s.challengeeId]&&(t[s.challengeeId]={...t[s.challengeeId],status:"declined"}):s.type==="cancel"&&delete t[i(s)];return{...a,challenges:t}}case"CHALLENGE_DISMISS":return delete t[e.payload],{...a,challenges:t};default:return a}}function Xt(a="",e="",t="",i={},s=void 0){let l={bot:{emoji:"\u{1F916}",title:"bot"},nineball:{emoji:"\u2468",title:"nineball"},eightball:{emoji:"\u{1F3B1}",title:"eightball"},snooker:{emoji:"\u{1F534}",title:"snooker"},threecushion:{emoji:"\u2462",title:"threecushion"},sagu:{emoji:"\u2463",title:"sagu"},reveal:{emoji:"\u{1F0A1}",title:"reveal"},snes:{emoji:"\u{1F454}",title:"snes"},libre:{emoji:"\u24C1",title:"libre"}},h=l[e],f=["5","6"].includes(String(i?.tableSize)),u=!!i?.freeaim,y=k=>{if(!f&&!u)return k;let w=k.emoji+(f?"\u{1F37C}":"")+(u?"\u2316":""),_=[f&&"mini",u&&"freeaim"].filter(Boolean).join(" ");return{emoji:w,title:_}};if(s)return{emoji:"\u2694\uFE0F",title:"arena"};if(t==="spectating")return{emoji:"\u{1F52D}",title:"spectator"};if(t==="playing")return y(h??{emoji:"\u{1F3AE}",title:"playing"});if(t==="available"&&e==="replay")return{emoji:"\u{1F440}",title:"replay"};if(h)return a.includes("veli")?y({emoji:"\u{1F393}",title:"study"}):a.includes("github")?y({emoji:h.emoji+"\u{1F419}",title:"github"}):a.includes("localhost")?y({emoji:h.emoji+"\u{1F3E0}",title:"localhost"}):y(h);if(e.includes("-bot")){let k=l[e.replace("-bot","")];if(k)return y({emoji:k.emoji+"\u{1F916}",title:"bot"})}if(e.includes("-exam")){let k=l[e.replace("-exam","")];if(k)return y({emoji:k.emoji+"\u{1F4DC}",title:"exam"})}if(e.includes("-speedrun")){let k=l[e.replace("-speedrun","")];if(k)return y({emoji:k.emoji+"\u{1F45F}",title:"speedrun"})}if(e.includes("-club")){let k=l[e.replace("-club","")];if(k)return y({emoji:k.emoji+"\u{1F9ED}",title:"club"})}if(e.includes("kmap"))return y({emoji:"\u{1F9ED}",title:"kmap"});if(e.includes("map")){let k=l[e.replace("map","").replace(/-$/,"")];return y({emoji:(k?k.emoji:"")+"\u{1F9ED}",title:"map"})}if(e.includes("eat")){let k=l[e.replace("eat","").replace(/-$/,"")];return y({emoji:(k?k.emoji:"")+"\u{1F35C}",title:"eat"})}return a.startsWith("/")||a.includes("workers")?{emoji:"\u{1F464}",title:"vercel"}:a.includes("github")?{emoji:"\u{1F419}",title:"github"}:a.includes("vercel")?{emoji:"\u{1F465}",title:"vercel"}:a.includes("localhost")?{emoji:"\u{1F3E0}",title:"localhost"}:l[e]??{emoji:"\u{1F3AE}",title:"external"}}var ve=a=>{if(a==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!a)return{emoji:"\u{1F310}",title:""};let e=a.toUpperCase();return{emoji:[...e].map(i=>String.fromCodePoint(127397+i.charCodeAt(0))).join(""),title:e}},Qt=ct?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/",Bn=(a,e)=>e?Object.entries(e).reduce((t,[i,s])=>t+`&${encodeURIComponent(i)}=${encodeURIComponent(s)}`,a):a,Cs=(a,e,t)=>{for(let[i,s]of Object.entries(a)){let l=e?`${e}.${encodeURIComponent(i)}`:encodeURIComponent(i);s&&typeof s=="object"&&!Array.isArray(s)?Cs(s,l,t):s!=null&&t.push(`${l}=${encodeURIComponent(s)}`)}return t},Dn=(a,e,t)=>e&&typeof e=="object"?Cs(e,t,[]).reduce((i,s)=>i+`&${s}`,a):a;var Is=({tableId:a,userId:e,userName:t,ruleType:i,options:s})=>{let l=`${Qt}?websocketserver=${Vt}&tableId=${a}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${i}&spectator=true`;return Bn(l,s)},Es=({imageUrl:a,userId:e,userName:t,lod:i,flip:s,rating:l,stars:h,card:f,custom:u})=>{let y=Math.min(1,Math.max(0,Number.isFinite(l)?l:0)),k=Math.min(15,Math.max(1,Math.round(y*15))),w=h??Math.min(5,Math.max(1,Math.ceil(y*5))),_=`${Qt}?ruletype=reveal&image=${encodeURIComponent(a)}&userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${i}&reds=${k}`;return f&&(_+=`&card=${encodeURIComponent(f)}`),w===1?_+="&tableSize=6":w===2?_+="&tableSize=6&freeaim=true":w===5&&(_+="&freeaim=true"),ct&&(_+=`&lobbyUrl=${Vt}`),s&&(_+="&flip=true"),_=Dn(_,u,"custom"),_},We=({imageUrl:a,state:e})=>{if(!e)return"";let t=`${Qt}?ruletype=reveal&state=${encodeURIComponent(e)}`;return a&&(t+=`&image=${encodeURIComponent(a)}`),t},Fn=60*1e3,He=0,Hn=a=>{if(typeof navigator.canShare=="function")try{return!!navigator.canShare(a)}catch{return!1}return typeof navigator.share=="function"},Yn=(a={title:document.title,url:location.href})=>Hn(a)&&Date.now()>=He;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(He=0)});var Wn=a=>navigator.clipboard?navigator.clipboard.writeText(a).then(()=>({outcome:"copied",error:null}),e=>({outcome:"dismissed",error:e})):Promise.resolve({outcome:"dismissed",error:{name:"NoClipboard"}}),Ts=(a,e=document.title)=>{let t={title:e,url:a};if(!Yn(t))return Wn(a);He=Date.now()+Fn;let i;try{i=navigator.share(t)}catch(s){return He=0,Promise.resolve({outcome:"blocked",error:s})}return i.then(()=>({outcome:"shared",error:null})).catch(s=>({outcome:s?.name==="NotAllowedError"?"blocked":"dismissed",error:s})).finally(()=>{He=0})},$s=async a=>{try{return(await(await fetch(`${zn}/api/shorten`,{method:"POST",mode:"cors",headers:{"Content-Type":"application/json"},body:JSON.stringify({input:new URL(a).search})})).json()).shortUrl||a}catch(e){return console.error("reveal: could not shorten url",a,e),a}},Gn={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},Zt=a=>Gn[a]??a,Jn={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},qn={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},Kn=a=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${a}`},Vn={"-club":"\u{1F9ED}","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},ei=a=>{if(a==="reveal")return S`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,i]of Object.entries(Vn))if(a.endsWith(t)){let s=a.slice(0,-t.length),l=qn[s];if(l)return S`<span title="${a}" aria-label="${a}"
          >${l}${i}</span
        >`}let e=Jn[a];return e?S`<img
        src=${Kn(`${e}.png`)}
        alt="${a}"
        title="${a}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:S`🎱`};var Rs=a=>a?.freeaim?"\u2295":Object.values(a||{})[0];var ti=a=>{let e=Math.random().toString(36).slice(2,6);if(!a)return"a"+e;let t=a.slice(0,4),i=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+i+e},Xn=a=>/^a[0-9a-z]{4}$/.test(a),ii="anonUserId",Qn=a=>{try{return(sessionStorage.getItem(a)||"").trim()}catch{return""}},As=(a,e)=>{try{e?sessionStorage.setItem(a,e):sessionStorage.removeItem(a)}catch{}},Zn={ko:"\uD55C"},ni=()=>{let[a,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=Zn[(a||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(l=>/^[A-Za-z]{2}$/.test(l))||a||"en").toUpperCase().slice(0,2)}`},ht=a=>(a||"").slice(0,4)==="Anon",si=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),i=(e.get("userName")||"").trim();ie&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let s=(localStorage.getItem("userId")||"").trim(),l=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,i||(this.userName=window.name.split("-")[0]);else{let f=i||l||"";if(f){let u=s.split("-")[0].slice(0,4)===f.slice(0,4);this.clientId=s.length>2&&!s.startsWith("user-")&&!Xn(s)&&u?s:ti(f),this.isForcedId=!1,As(ii,""),this.clientId!==s&&localStorage.setItem("userId",this.clientId)}else{let u=Qn(ii);this.clientId=u.length>2?u:ti(""),this.isForcedId=!1,this.clientId!==u&&As(ii,this.clientId),this.clientId!==s&&localStorage.setItem("userId",this.clientId)}}this.userName=i||this.userName||l||ni(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",h=>{if(h.key==="custom"){try{this.custom=JSON.parse(h.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():ti(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},A=new si,Re=class extends O{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),A.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),A.removeEventListener("change",this._storeListener)}};function Ge(a){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${dt}/api/usage/${a}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var xe=a=>a!==null&&typeof a=="object"&&!Array.isArray(a),Ae=a=>new Map([...a].map(([e,t])=>[t,e])),Ms=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),ea=Ae(Ms),ta=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),ia=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),Ps=new Map([["presence","p"],["challenge","c"],["chat","m"]]),sa=Ae(Ps),Ls=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),na=new Map([...Ls].map(([a,e])=>[a,Ae(e)])),ai=new Map([["sagu-eat","E"]]),Ns=Ae(ai),Us=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),aa=Ae(Us),Os=new Map([["tableId","T"],["ruleType","r"]]),oa=Ae(Os);function ra(a,e){return Object.fromEntries(Object.entries(a).map(([t,i])=>[e.get(t)??t,i]))}function js(a,e){return xe(a)?ra(a,e):a}function pt(a,e){return typeof a=="string"?e.get(a)??a:a}function la(a){return xe(a)?Object.fromEntries(Object.entries(a).map(([e,t])=>{let i=Os.get(e)??e;return[i,i==="r"?pt(t,ai):t]})):a}function ca(a){return xe(a)?Object.fromEntries(Object.entries(a).map(([e,t])=>{let i=e==="r"?pt(t,Ns):t;return[oa.get(e)??e,i]})):a}function oi(a){let e=typeof a.messageType=="string"?a.messageType:void 0,t=e!==void 0?Ls.get(e):void 0,i=Object.fromEntries(Object.entries(a).map(([s,l])=>{let h=ta.get(s)??Ms.get(s)??s,f=l;return s==="meta"?f=js(l,Us):s==="seek"?f=la(l):s==="messageType"?f=Ps.get(l)??l:s==="type"?f=t?.get(l)??l:s==="ruleType"&&(f=pt(l,ai)),[h,f]}));return JSON.stringify(i)}function ut(a){if(!xe(a))return a;let e=a.m,t=typeof e=="string"?sa.get(e)??e:a.messageType,i=typeof t=="string"?ia.get(t):void 0,s=typeof t=="string"?na.get(t):void 0;return Object.fromEntries(Object.entries(a).map(([l,h])=>{let f=i?.get(l)??ea.get(l)??l,u=h;return l==="meta"?u=js(h,aa):l==="s"?u=ca(h):l==="m"?u=typeof e=="string"?t:h:l==="t"?u=s?.get(h)??h:l==="r"&&(u=pt(h,Ns)),[f,u]}))}function da(a){let e=/^(\d+):(\d+)$/.exec(a);if(e)return Number(e[1])*1e3+Number(e[2])*10}function ri(a,e=!1,t){let i;try{i=JSON.parse(a)}catch{return a}if(!xe(i))return a;e&&i.m===void 0&&i.messageType===void 0&&(i={...i,messageType:"presence"});let s=ut(i);if(t!==void 0&&xe(s)&&xe(s.meta)){let l=da(t);l!==void 0&&s.meta.ts===void 0&&(s={...s,meta:{...s.meta,ts:l}})}return JSON.stringify(s)}var Me={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:a=>`/publish/table/${a}`,TABLE_SUBSCRIBE:a=>`/subscribe/table/${a}`},zs="ws+meta.nchan";function ha(a,e){return{messageType:"presence",type:"join",userId:a,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function pa(a){let e=[];for(let t=0;t+1<a.length;t+=2)e.push(ha(String(a[t+1]),String(a[t]??"")));return e}var ft=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let i=window.location.protocol;this.server=`${i}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,i={}){let s=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let l=oi(t),h=new AbortController,f=setTimeout(()=>h.abort(),2e4),u;try{u=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json"},body:l,keepalive:i.keepalive,signal:h.signal})}finally{clearTimeout(f)}if(!u.ok)throw new Error(`Publish failed: ${u.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>ri(e,!1,t))}async publishPresence(e,t){return this.publish(Me.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=oi({...e,messageType:"presence"}),i=new AbortController,s=setTimeout(()=>i.abort(),2e4),l;try{l=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:i.signal})}finally{clearTimeout(s)}if(!l.ok)throw new Error(`Presence heartbeat failed: ${l.status}`)}async publishChallenge(e,t){return this.publish(Me.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(Me.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,i,s){return this.publish(Me.TABLE_PUBLISH(e),{...t,senderId:i},s)}async fetchPresenceSnapshot(e){let t=new AbortController,i=setTimeout(()=>t.abort(),3e3);try{let s=[];e&&s.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&s.push("s=1");let l=s.length>0?`?${s.join("&")}`:"",h=await fetch(this.getHttpUrl(`/api/online/presence${l}`),{cache:"no-store",signal:t.signal});if(!h.ok)throw new Error(`Snapshot failed: ${h.status}`);let f=await h.json();return{users:Array.isArray(f.names)?pa(f.names):f.users.map(ut),challenges:(f.challenges??[]).map(ut)}}finally{clearTimeout(i)}}subscribePresence(e,t){let i=`uid=${encodeURIComponent(e)}`,s=typeof document<"u"?document.referrer:"";s&&(i+=`&ref=${encodeURIComponent(s.split(/[?#]/)[0])}`);let l=`${Me.PRESENCE_SUBSCRIBE}?${i}`;return this.subscribe(l,t,{assumePresence:!0})}subscribeTable(e,t,i,s){let l=`${Me.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return s?.isSpectator&&(l+="&spectator=1"),this.subscribe(l,i,{wsMeta:!0})}subscribe(e,t,i){let s=this.getWsUrl(e),l=()=>new Date().toISOString().slice(11,23),h=null,f=!1,u=0,y=8e3,k=6e4,w=null,_=!0,c,M=2e4,I=null,H={stop:()=>{f=!0,w&&(clearTimeout(w),w=null),I&&(clearTimeout(I),I=null),h&&(h.close(),h=null)},ready:null,get lastEventId(){return c}},W;H.ready=new Promise(X=>{W=X});let Je=()=>{if(f)return;if(h&&h.readyState<=WebSocket.OPEN){W();return}let X=i?.wsMeta&&!_&&c?c:void 0;X&&console.log(`reconnecting at ${X}`);let we=X?fa(s,X):s,D=i?.wsMeta?new globalThis.WebSocket(we,zs):new globalThis.WebSocket(we);h=D,I&&clearTimeout(I),I=setTimeout(()=>{console.warn(`[NchanClient ${l()}] Connection to ${s} timed out after ${M}ms, forcing reconnect`),h?.close()},M),I.unref?.(),D.onmessage=F=>{let G=F.data,Se;if(i?.wsMeta&&D.protocol===zs){let se=G.indexOf(`

`);if(se!==-1){let ce=ua(G.slice(0,se),"id");ce&&(c=ce,Se=ce),G=G.slice(se+2)}}this.record(G,Se),t(ri(G,i?.assumePresence===!0,Se))},D.onopen=()=>{let F=!_;_=!1,u=0,w&&(clearTimeout(w),w=null),I&&(clearTimeout(I),I=null),W(),F&&H.onReconnect&&H.onReconnect()},D.onclose=F=>{if(I&&(clearTimeout(I),I=null),!f){if(u>=10){console.error(`[NchanClient ${l()}] Max reconnect attempts reached for ${s}, giving up`);return}let G=Math.min(Math.pow(2,u)*y,k);u++,w=setTimeout(Je,G),w.unref?.()}},D.onerror=F=>{console.error(`[NchanClient ${l()}] WebSocket error on ${s}:`,F),D.onerror=null,D.close()}};return Je(),H}};function ua(a,e){for(let t of a.split(`
`)){let i=t.indexOf(":");if(i===-1||t.slice(0,i).trim()!==e)continue;let s=t.slice(i+1).trim();if(s)return s}}function fa(a,e){let t=a.includes("?")?"&":"?";return`${a}${t}last_event_id=${encodeURIComponent(e)}`}function Bs(a){return a.type==="table:leave"&&!!a.data?.isSpectator}function mt(a){if(!a||a.trim()==="")return null;try{return JSON.parse(a)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function Ds(){return Math.random().toString(36).slice(2,6)}var gt=class a{static dedupeChallenges(e){let t=new Set;for(let i of e)i.type!=="offer"&&t.add(a.interactionKey(i));return e.filter(i=>i.type!=="offer"?!0:!t.has(a.interactionKey(i)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function ma(a,e){let t={...a,...e};for(let[i,s]of Object.entries(e))s===null&&delete t[i];return(a.meta||e.meta)&&(t.meta={...a.meta,...e.meta}),t}var bt=class{constructor(e,t,i={}){this.nchan=e;this.currentUser=t;this.options=i;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=i.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,i=>{this.handleIncomingMessage(i)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(i=>{console.error("Failed to refresh presence on reconnect:",i)})},await this.subscription.ready;for(let i=1;;i++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(s){let l=Math.min(Math.pow(2,i)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${i}), retrying in ${l}ms:`,s),await new Promise(h=>setTimeout(h,l))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let i=new Set(this.unsettledChallengeMessages.map(s=>s.tableId));for(let s of e.challenges)i.has(s.tableId)||this.unsettledChallengeMessages.push(s)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let i of t)this.applyPresence(i);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(i=>[i.userId,{...i,meta:{...i.meta,ts:t,origin:i.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let i=t();i&&typeof i.catch=="function"&&i.catch(s=>console.error(`[Lobby] ${e} hook failed:`,s))}catch(i){console.error(`[Lobby] ${e} hook failed:`,i)}}async challenge(e,t,i,s,l){let h=Ds();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:h,options:i,nextTurnId:s,custom:l}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:h})),h}async acceptChallenge(e,t,i,s,l,h,f){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:l??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:i,options:s,nextTurnId:h,custom:f}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:i})),await this.updatePresence({tableId:i,ruleType:t,options:s})}async declineChallenge(e,t,i){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:i??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=mt(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let i=t?ma(t,e):e,s=!t||this.hasMeaningfulChange(t,i);this.users.set(e.userId,i),s&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=gt.dedupeChallenges(this.unsettledChallengeMessages);for(let i of e)this.emitIfRelevant(i);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let i of t)i()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var yt=class a{constructor(e,t,i,s,l=!1,h,f,u,y){this.nchan=e;this.tableId=t;this.userId=i;this.lobby=s;this.isSpectator=l;this.onClosed=u;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=y?.maxSize??1e3,this.initialRetryDelayMs=y?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=y?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(k=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(_=>_()),this.preJoinQueue.splice(0).forEach(_=>this.messageListeners.forEach(c=>c(_))),k()}}),h&&this.messageListeners.push(h),f&&this.bothJoinedListeners.push(f)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((i,s)=>{this.publishQueue.push({type:e,data:t,resolve:i,reject:s}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((i,s)=>{let l=h=>{if(this.isClosed){s(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>i()).catch(f=>{if(this.isClosed){s(f);return}let u=Math.min(Math.pow(2,h+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>l(h+1),u)})};l(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=mt(e);if(!t||!t.type)return;let i=t.meta?.msgId;if(typeof i=="string"){if(this.seenMsgIds.has(i))return;if(this.seenMsgIds.set(i,!0),this.seenMsgIds.size>a.MAX_SEEN_MSG_IDS){let s=this.seenMsgIds.keys().next().value;s!==void 0&&this.seenMsgIds.delete(s)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!Bs(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let l=t.data?.id||t.senderId;l&&(this.seenIds.add(l),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&l!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(h=>h())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(s=>s(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let i=e.meta.ts;return typeof i!="number"?!1:i-t<a.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var vt=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new ft(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(s=>s.leave(e)));let i=[...this.activeTables];this.activeTables=[],await Promise.all(i.map(s=>s.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let i=(async()=>{try{let s=this.lobbyInstances.get(e.userId),l,h={...t,onReconnect:()=>{this.resumeSession(!0).catch(u=>console.error("Session resume failed after lobby reconnect:",u)),t?.onReconnect?.()},onLeave:()=>{let u=l??s;if(u){let y=this.activeLobbies.indexOf(u);y!==-1&&this.activeLobbies.splice(y,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),s)return s.currentUser=e,await s.join(),s.resumeHeartbeat(),this.activeLobbies.includes(s)||this.activeLobbies.push(s),s;let f=new bt(this.nchan,e,h);return l=f,await f.join(),this.lobbyInstances.set(e.userId,f),this.activeLobbies.push(f),f}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,i),i}async leaveLobby(e){let t=this.activeLobbies.findIndex(i=>i.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,i){let s=i?.isSpectator??!1,l=this.tableKey(e,t,s),h=this.joiningTables.get(l);if(h)return h.promise;this.assertNoTableConflict(e,t,s);let f=this.activeTables.find(_=>_.tableId===e);if(f)return Promise.resolve(f);let u=s?void 0:this.activeLobbies.find(_=>_.currentUser.userId===t),y=new yt(this.nchan,e,t,u,s,i?.onMessage,i?.onBothJoined,()=>this.removeActiveTable(y));this.activeTables.push(y);let k=y.join().catch(_=>{console.error(`Table ${e} join handshake failed:`,_)});u&&k.then(async()=>{if(!y.closed)try{await u.updatePresence({tableId:e})}catch(_){console.error("Failed to update presence after table join:",_)}});let w=Promise.resolve(y).finally(()=>{this.joiningTables.delete(l)});return this.joiningTables.set(l,{tableId:e,userId:t,isSpectator:s,promise:w}),w}tableKey(e,t,i){return`${e}|${t}|${i?"s":"p"}`}assertNoTableConflict(e,t,i){for(let s of this.joiningTables.values())if(s.tableId===e&&(s.userId!==t||s.isSpectator!==i))throw new Error(`Table ${e} is already being joined as ${s.isSpectator?"spectator":"player"} ${s.userId}; cannot also join as ${i?"spectator":"player"} ${t}`);for(let s of this.activeTables)if(s.tableId===e&&(s.userId!==t||s.isSpectator!==i))throw new Error(`Table ${e} is already joined as ${s.isSpectator?"spectator":"player"} ${s.userId}; cannot also join as ${i?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,i){return this.joinTable(e,t,{...i,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(i=>this.joinLobby(i.user,i.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(i){console.error("Failed to refresh presence during session resume:",i)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var li=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],ga={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C","Billiard hall manager":"\uB2F9\uAD6C\uC7A5 \uB9E4\uB2C8\uC800","Anonymous guest":"\uC775\uBA85 \uC190\uB2D8","Regular guest":"\uB2E8\uACE8 \uC190\uB2D8","Ramen sales":"\uB77C\uBA74 \uD310\uB9E4","Wi-Fi fee":"\uC640\uC774\uD30C\uC774 \uC0AC\uC6A9\uB8CC","Cat treats":"\uACE0\uC591\uC774 \uAC04\uC2DD","Total revenue":"\uB204\uC801 \uB9E4\uCD9C","Ramen +{amount}":"\u{1F35C} \uB77C\uBA74 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} \uC640\uC774\uD30C\uC774 -{amount}","Cat treats -{amount}":"\u{1F408} \uACE0\uC591\uC774 \uAC04\uC2DD -{amount}"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF","Billiard hall manager":"\u30D3\u30EA\u30E4\u30FC\u30C9\u5834\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC","Anonymous guest":"\u533F\u540D\u306E\u304A\u5BA2\u3055\u3093","Regular guest":"\u5E38\u9023\u306E\u304A\u5BA2\u3055\u3093","Ramen sales":"\u30E9\u30FC\u30E1\u30F3\u8CA9\u58F2","Wi-Fi fee":"Wi-Fi\u5229\u7528\u6599","Cat treats":"\u732B\u306E\u304A\u3084\u3064","Total revenue":"\u7D2F\u8A08\u58F2\u4E0A","Ramen +{amount}":"\u{1F35C} \u30E9\u30FC\u30E1\u30F3 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} Wi-Fi -{amount}","Cat treats -{amount}":"\u{1F408} \u732B\u306E\u304A\u3084\u3064 -{amount}"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},ba="locale",ya=["locale","selector_lang"];try{for(let a of ya)localStorage.removeItem(a)}catch{}var di=a=>li.some(e=>e.code===a);function va(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get(ba)?.trim().toLowerCase()||void 0}function xa(){if(typeof navigator>"u")return;let a=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of a){let t=String(e).toLowerCase().split("-")[0];if(di(t))return t}}function wa(){let a=va();return a?di(a)?a:"en":xa()??"en"}var ci=class{#i=wa();#e=new Set;constructor(){this.#t()}get lang(){return this.#i}get languages(){return li}t(e,t){let i=ga[this.#i]?.[e]??e;if(t)for(let[s,l]of Object.entries(t))i=i.replaceAll(`{${s}}`,String(l));return i}set(e){if(!(!di(e)||e===this.#i)){this.#i=e,this.#t();for(let t of this.#e)t(e)}}onChange(e){return this.#e.add(e),()=>this.#e.delete(e)}#t(){if(typeof document>"u")return;let{htmlLang:e}=li.find(t=>t.code===this.#i)??{};document.documentElement.lang=e??this.#i}},$=new ci,q=class extends Re{connectedCallback(){super.connectedCallback(),this._i18nUnsub=$.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var xt=(a,e,t)=>a.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),Sa={raceTo:"Race to",reds:"Reds",shotClock:"Shot clock",collaboration:"Collaboration",practice:"Practice"},Fs=(a,e)=>a?Object.entries(a).filter(([,t])=>!(typeof t=="boolean"&&t===!1)).map(([t,i])=>{if(t.startsWith("handicap_")){let l=t.slice(9),h=e&&l===e?"Your handicap":"Handicap";return typeof i=="boolean"?h:`${h}: ${i}`}let s=Sa[t]??t;return typeof i=="boolean"?s:`${s}: ${i}`}):[],hi=class extends q{static properties={challenge:{type:Object},sent:{type:Object},myId:{type:String}};static styles=[J,ys,vs];render(){return this.challenge?this._incoming(this.challenge):this.sent?this._sent(this.sent):S``}_incoming(e){let t={...e.options};if(Object.keys(t).some(s=>s.startsWith("handicap_"))){let s=localStorage.getItem(`handicap_${e.ruleType}`)||"15";t["handicap_"+this.myId]=s}let i=Fs(t,this.myId);return S` <div class="banner">
      <div class="details">
        ${ei(e.ruleType)} ${$.t(Zt(e.ruleType))}
      </div>
      <strong
        >${$.t("Challenge from {name}",{name:e.challengerName})}</strong
      >
      <div class="details">${i.map(s=>S`<span>${s}</span>`)}</div>
      <div class="row">
        <button
          class="btn-accept"
          aria-label=${$.t("Accept challenge")}
          @click=${()=>xt(this,"accept")}
        >
          ${$.t("Accept")}
        </button>
        <button
          class="btn-decline"
          aria-label=${$.t("Decline challenge")}
          @click=${()=>xt(this,"decline")}
        >
          ${$.t("Decline")}
        </button>
      </div>
    </div>`}_sent(e){let t=e.status==="pending",i=Fs(e.options,this.myId);return S` <div class="banner ${e.status}">
      <div class="details">
        ${ei(e.ruleType)} ${$.t(Zt(e.ruleType))}
      </div>
      ${i.length>0?S`<div class="details">${i.map(s=>S`<span>${s}</span>`)}</div>`:""}
      <strong
        >${t?$.t("Waiting for {name} to accept.",{name:e.recipientName}):$.t("{name} declined.",{name:e.recipientName})}</strong
      >
      <div class="row">
        ${t?S`<button
                class="btn-leave"
                @click=${()=>xt(this,"cancel")}
              >
                ${$.t("Cancel")}
              </button>`:S`<button
                aria-label=${$.t("Dismiss")}
                @click=${()=>xt(this,"dismiss")}
              >
                ✕
              </button>`}
      </div>
    </div>`}};customElements.define("challenge-banner",hi);var wt=(a,e,t)=>a.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),pi=class a extends q{static properties={userId:{type:String},userName:{type:String},_expanded:{state:!0},_handicap:{state:!0}};static styles=[J,$e,xs];static SECTIONS=[{key:"eightball",label:"Eight Ball",img:"assets/eightball.png",rules:[{id:"eightball",label:"Eight Ball",img:"assets/eightball.png"},{id:"eightball",label:"Eight Ball (Free Aim)",img:"assets/eightball.png",options:{freeaim:"true"}},{id:"eightball",label:"Eight Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"nineball",label:"Nine Ball",img:"assets/nineball.png",rules:[{id:"nineball",label:"Nine Ball",img:"assets/nineball.png"},{id:"nineball",label:"Nine Ball (Free Aim)",img:"assets/nineball.png",options:{freeaim:"true"}},{id:"nineball",label:"Nine Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"snooker",label:"Snooker",img:"assets/snooker.png",rules:[{id:"snooker",label:"3 reds",img:"assets/baby.png",options:{reds:"3",tableSize:"6"}},{id:"snooker",label:"6 reds",img:"assets/snooker.png",options:{reds:"6",tableSize:"12"}},{id:"snooker",label:"10 reds",img:"assets/snooker.png",options:{reds:"10",tableSize:"12"}},{id:"snooker",label:"15 reds",img:"assets/snooker.png",options:{reds:"15",tableSize:"12"}},{id:"snooker",label:"6 reds (Free Aim)",img:"assets/snooker.png",options:{freeaim:"true",reds:"6",tableSize:"12"}}]},{key:"threecushion",label:"Three Cushion",img:"assets/threecushion.png",rules:[{id:"threecushion",label:"Small Table (15)",img:"assets/baby.png",options:{raceTo:"15",collaboration:!0,shotClock:"60",tableSize:"5"}},{id:"threecushion",label:"Race to 7",img:"assets/threecushion.png",options:{raceTo:"7"}},{id:"threecushion",label:"Race to 25",img:"assets/threecushion.png",options:{raceTo:"25"}},{id:"threecushion",label:"Collaboration (15)",img:"assets/threecushion.png",options:{raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Race to 15 (Free Aim)",img:"assets/threecushion.png",options:{freeaim:"true",raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Traditional (10)",img:"assets/threecushion.png",options:{raceTo:"10",practice:!1,shotClock:"45"}},{id:"threecushion",label:"Handicap",img:"assets/threecushion.png",options:{handicap:!0}}]},{key:"sagu",label:"Sagu",img:"assets/sagu.png",rules:[{id:"sagu",label:"Small Table (5)",img:"assets/baby.png",options:{raceTo:"5",tableSize:"5"}},{id:"sagu",label:"Race to 5",img:"assets/sagu.png",options:{raceTo:"5"}},{id:"sagu",label:"Race to 11",img:"assets/sagu.png",options:{raceTo:"11"}},{id:"sagu",label:"Handicap",img:"assets/sagu.png",options:{handicap:!0}}]},{key:"libre",label:"Libre",img:"assets/libre.png",rules:[{id:"libre",label:"Small Table (11)",img:"assets/baby.png",options:{raceTo:"11",tableSize:"5"}},{id:"libre",label:"Race to 11",img:"assets/libre.png",options:{raceTo:"11",shotClock:"30"}},{id:"libre",label:"Race to 25",img:"assets/libre.png",options:{raceTo:"25",shotClock:"30"}},{id:"libre",label:"Free Aim (5)",img:"assets/baby.png",options:{freeaim:"true",raceTo:"5",tableSize:"5",shotClock:"20"}},{id:"libre",label:"Handicap",img:"assets/libre.png",options:{handicap:!0,shotClock:"30"}}]}];constructor(){super(),this._expanded=null,this._handicap=15}_loadHandicap(e){let t=localStorage.getItem(`handicap_${e}`);if(t!==null){let i=parseInt(t,10);if(!isNaN(i)&&i>=5&&i<=30){this._handicap=i;return}}this._handicap=15}_onHandicapChange(e){let t=parseInt(e.target.value,10);this._handicap=t,this._expanded&&localStorage.setItem(`handicap_${this._expanded}`,String(t))}_toggle(e){let t=this._expanded===e;this._expanded=t?null:e,t||a.SECTIONS.find(s=>s.key===e)?.rules.some(s=>s.options?.handicap===!0)&&this._loadHandicap(e)}render(){return this.userId?S` <div
      class="backdrop"
      @click=${e=>e.target===e.currentTarget&&wt(this,"cancel")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label=${$.t("Select game type")}
      >
        <h3>${$.t("Challenge {name}",{name:this.userName})}</h3>
        <div class="sections">
          ${a.SECTIONS.map(e=>S` <div class="section">
                <button
                  type="button"
                  class="section-header${this._expanded===e.key?" active":""}"
                  @click=${()=>this._toggle(e.key)}
                  aria-label=${e.key}
                  aria-expanded=${this._expanded===e.key}
                >
                  <img src=${e.img} alt=${e.key} />
                  <span class="section-label">${$.t(e.label)}</span>
                </button>
                <div
                  class="section-body${this._expanded===e.key?" expanded":""}"
                >
                  ${e.rules.map(t=>S` <button
                        class="rule btn-challenge"
                        @click=${()=>{let i=t.options?{...t.options}:{};i.handicap===!0&&(i.handicap=String(this._handicap)),wt(this,"confirm",{ruleType:t.id,options:i})}}
                      >
                        <span class="icon-wrap">
                          <img src=${t.img} alt=${$.t(t.label)} />
                          ${t.options&&t.options.handicap!==!0?S`<span class="badge">${Rs(t.options)}</span>`:""}
                        </span>
                        ${t.options?.handicap===!0?S`
                                <span class="handicap-label"
                                  >${$.t("Handicap")}
                                  (${this._handicap})</span
                                >
                                <input
                                  type="range"
                                  min="5"
                                  max="30"
                                  step="1"
                                  .value=${String(this._handicap)}
                                  @input=${this._onHandicapChange}
                                  @click=${i=>i.stopPropagation()}
                                  class="handicap-inline-slider"
                                  aria-label="Handicap level"
                                />
                              `:S`${$.t(t.label)}`}
                      </button>`)}
                </div>
              </div>`)}
        </div>
        <button
          class="msg-btn"
          type="button"
          aria-label=${$.t("Send message")}
          @click=${()=>wt(this,"message")}
        >
          💬
        </button>
        <button class="cancel" @click=${()=>wt(this,"cancel")}>
          ${$.t("Cancel")}
        </button>
      </div>
    </div>`:S``}};customElements.define("challenge-modal",pi);var St=(a,e,t)=>a.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),ka=/[.,!?;:)\]}'"»]+$/,_a=(a="")=>{let e=String(a),t=[],i=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,s=0,l;for(;(l=i.exec(e))!==null;){let h=l[0].replace(ka,"");l.index>s&&t.push(e.slice(s,l.index)),t.push(S`<a
        href=${/^www\./i.test(h)?`https://${h}`:h}
        target="_blank"
        rel="noopener noreferrer"
        >${h}</a
      >`),t.push(e.slice(l.index+h.length,l.index+l[0].length)),s=l.index+l[0].length}return s<e.length&&t.push(e.slice(s)),t},ui=class extends O{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[J,$e,R`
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
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let i=t.senderId,s=[...this._messages.get(i)??[],t];if(this._messages=new Map(this._messages).set(i,s),i!==this.targetId){let l=(this._unread.get(i)??0)+1;this._unread=new Map(this._unread).set(i,l),St(this,"unread-changed",{userId:i,count:l})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),St(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),i=t.value.trim();if(!i||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,i);let l={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:i},h=[...this._messages.get(this.targetId)??[],l];this._messages=new Map(this._messages).set(this.targetId,h),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let i=this.shadowRoot.querySelector("input");i&&i.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let i=this.shadowRoot.querySelector(".thread");i&&(i.scrollTop=i.scrollHeight)}}}render(){if(!this.targetId)return S``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return S` <div
      class="backdrop"
      @click=${i=>i.target===i.currentTarget&&St(this,"close")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chat with ${this.targetName}"
      >
        <h3>💬 ${this.targetName}</h3>
        <div class="thread">
          ${t.length===0?S`<div class="empty">No messages yet</div>`:t.map(i=>S`<div
                      class="msg ${i.senderId===e?"mine":"theirs"}"
                    >
                      ${_a(i.text)}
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
        <button class="cancel" @click=${()=>St(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",ui);var Ca=[{userId:"bot-clawbreak",userName:"ClawBreak",isBot:!0,meta:{country:"BOT"}},{userId:"bot-thefarjaw",userName:"TheFarJaw",isBot:!0,meta:{country:"BOT"}}],fi=class extends O{static properties={theme:{type:String,reflect:!0,attribute:"theme"},handoff:{type:Boolean},ruleType:{type:String,attribute:"rule-type"},noVersion:{type:Boolean,attribute:"no-version"}};static styles=[ye,R`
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
    `];#i={...ks,settled:!1};#e=null;#t;#n;#r;#l=null;#a=null;#p=new Map;#s=null;#u=null;#c=!1;constructor(){super(),this.#t=A.clientId,this.#n=A.userName;let e=new URLSearchParams(location.search),t=e.get("opponent.userId"),i=e.get("tournamentId")||e.get("arenaId")||e.get("arena");if(t&&!i){let l={},h=e.get("tableSize")||e.get("tablesize");h&&(l.tableSize=h);let f=e.get("raceTo")||e.get("raceto");f&&(l.raceTo=f);let u=e.get("shotClock")||e.get("shotclock");u&&(l.shotClock=u);let y=e.get("reds");y&&(l.reds=y);let k=e.get("freeaim");k&&(l.freeaim=k);let w=e.get("collaboration");w&&(l.collaboration=w);let _=e.get("practice");_&&(l.practice=_);let c=(e.get("acceptTableId")||"").trim(),M={opponentId:t,opponentName:e.get("opponent.userName")||t,ruleType:e.get("ruletype")||"nineball",nextTurnId:e.get("nextTurnId"),options:Object.keys(l).length>0?l:void 0};/^[\w-]{1,64}$/.test(c)?this.#u={...M,tableId:c}:this.#s=M;let I=new URL(location.href);I.searchParams.delete("opponent.userId"),I.searchParams.delete("opponent.userName");let H=[];for(let W of I.searchParams.keys())(W.startsWith("opponent.")||W.startsWith("custom."))&&H.push(W);for(let W of H)I.searchParams.delete(W);I.searchParams.delete("ruletype"),I.searchParams.delete("nextTurnId"),I.searchParams.delete("tableSize"),I.searchParams.delete("tablesize"),I.searchParams.delete("raceTo"),I.searchParams.delete("raceto"),I.searchParams.delete("shotClock"),I.searchParams.delete("shotclock"),I.searchParams.delete("reds"),I.searchParams.delete("freeaim"),I.searchParams.delete("collaboration"),I.searchParams.delete("practice"),I.searchParams.delete("acceptTableId"),history.replaceState(null,"",I)}let s=`https://${Ye}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(s=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`),this.#r=new vt({baseUrl:s})}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onUserChanged=e=>{this.#t=e.detail.userId,this.#n=e.detail.userName,this.#e?this.#e.updatePresence({userId:this.#t,userName:this.#n}).catch(t=>console.error("Failed to update presence:",t)):this._connect().catch(t=>console.error("Lobby connect failed:",t))},document.addEventListener("user-name-changed",this._onUserChanged),this.addEventListener("challenge",this._onListChallenge),this.addEventListener("open-chat",this._onListChat),this.addEventListener("spectate",this._onListSpectate),this._connect().catch(e=>console.error("Lobby connect failed:",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("user-name-changed",this._onUserChanged),this.removeEventListener("challenge",this._onListChallenge),this.removeEventListener("open-chat",this._onListChat),this.removeEventListener("spectate",this._onListSpectate);try{this.#e?.leave(),this.#r?.stop()}catch{}}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_onListChallenge=e=>{this.openChallenge(e.detail)};_onListChat=e=>{this.openChat(e.detail)};_onListSpectate=e=>{let t=e.detail;window.location.href=Is({tableId:t.tableId,userId:this.#t,userName:this.#n,ruleType:t.ruleType||"nineball",options:t.options})};openChallenge(e){let t=this.#h.find(i=>i.userId===e);this.#l={userId:e,userName:t?.userName??e},this.requestUpdate()}openChat(e){let t=this.#h.find(i=>i.userId===e);this.#a={userId:e,userName:t?.userName??e},this.requestUpdate()}dispatch(e){let t=this.#i.currentMatch;this.#i=_s(this.#i,{...e,myId:this.#t}),e.type==="CHALLENGE_MSG"&&this.#x(e.payload);let i=this.#i.currentMatch;i&&(!t||t.tableId!==i.tableId)&&this.#o("match-ready",{match:i,userId:this.#t,userName:this.#n,custom:this.localCustom}),this.#o("lobby-state",this.#i),this.requestUpdate()}#o(e,t){this.dispatchEvent?.(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#b(){if(!this.#s||!this.#i.connected)return;let e=this.#s.opponentId;!this.#d&&this.#i.users.some(t=>t.userId===e)&&this.#y(e,this.#s.ruleType,this.#s.options,this.#s.nextTurnId)}#v(){let e=this.#u;if(this.#u=null,!(!e||!this.#i.connected)){if(!this.#f.some(t=>t.userId===e.opponentId)){this.#s=e,this.#b();return}this.dispatch({type:"CHALLENGE_MSG",payload:{type:"offer",challengerId:e.opponentId,challengerName:e.opponentName,challengeeId:this.#t,ruleType:e.ruleType,tableId:e.tableId,options:e.options,nextTurnId:e.nextTurnId}}),this.#g(e.opponentId,e.nextTurnId).catch(t=>console.error("Handoff accept failed:",t))}}#x(e){if(this.#s&&(e.challengerId===this.#s.opponentId||e.challengeeId===this.#s.opponentId)&&(e.type==="decline"||e.type==="cancel")&&(this.#s=null),e.type==="offer"&&e.challengeeId===this.#t&&this.#s&&this.#s.opponentId===e.challengerId){let t=this.#s.nextTurnId;this.#s=null;let i=this.#d;i&&i.challengeeId===e.challengerId&&i.status==="pending"?this.#t<e.challengerId&&this.#g(e.challengerId,t).catch(s=>console.error("Simultaneous auto-accept failed:",s)):this.#g(e.challengerId,t).catch(s=>console.error("Auto-join accept failed:",s))}}get state(){return this.#i}get lobby(){return this.#e}get users(){return this.#i.users}get visibleUsers(){return this.#h}get myId(){return this.#t}get myName(){return this.#n}get pendingChats(){return this.#p}get#f(){return this.#i.users}get#m(){return Object.values(this.#i.challenges).find(e=>e.challengeeId===this.#t&&e.status==="pending")}get#d(){return Object.values(this.#i.challenges).find(e=>e.challengerId===this.#t)}get#h(){return[...this.#f,...Ca]}get localCustom(){let e=A.getCustom();if(e.emoji===void 0||e.emoji===null){let t=this.#f.find(i=>i.userId===this.#t)?.meta?.country;if(t)return{...e,emoji:ve(t).emoji}}return e}async _connect(){this.noVersion||this.#r.setVersion(lt(rt)),this.#e=await this.#r.joinLobby({messageType:"presence",type:"join",userId:this.#t,userName:this.#n,...this.ruleType?{ruleType:this.ruleType}:{}},{onChallengeSent:()=>Ge("createTable"),onChallengeAccepted:()=>Ge("joinTable")}),this.#o("lobby-ready",{lobby:this.#e}),this.dispatch({type:"CONNECTED",payload:!0}),this.dispatch({type:"SETTLED",payload:!1}),this.#e.onUsersChange(e=>{this.dispatch({type:"USERS_UPDATE",payload:e}),this.#o("users-change",e)}),this.#e.onChat?.(e=>{if(this.#c||!e?.text||!this.handoff)return;let t=this.#f.find(i=>i.userId===e.senderId)?.userName||e.senderId;this.#a={userId:e.senderId,userName:t},this.requestUpdate()}),this.#e.onChallenge(e=>{e.options?.tournamentId||this.#c||(this.dispatch({type:"CHALLENGE_MSG",payload:e}),this.#e.settled&&e.type==="offer"&&e.challengeeId===this.#t&&document.hidden&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("Challenge received!",{body:`${e.challengerName} challenged you to ${e.ruleType}`,icon:"/assets/threecushion.png"}))}),this.#e.onSettled(async()=>{this.dispatch({type:"SETTLED",payload:!0}),this.#u?this.#v():this.#b(),await this.updateComplete,this.querySelector?.("online-users")?.autoExpandIfSupported?.()})}async#y(e,t,i,s){this.#s&&this.#s.opponentId===e||(this.#s=null);let h=this.#h.find(u=>u.userId===e);if(h?.isBot){this.#o("bot-challenge",{user:h,ruleType:t,options:i,userId:this.#t,userName:this.#n,custom:this.localCustom});return}let f=this.#e?await this.#e.challenge(e,t,i,s,this.localCustom):"test-"+Math.random().toString(36).slice(2,4);this.dispatch({type:"CHALLENGE_SENT",payload:{challengerId:this.#t,challengeeId:e,recipientName:h?.userName||e,ruleType:t,options:i,tableId:f,nextTurnId:s}})}async#w(){this.#s=null;let e=this.#d;e?.status==="pending"&&(this.#e&&await this.#e.cancelChallenge(e.challengeeId,e.ruleType),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId}))}async#g(e,t){let i=e?this.#i.challenges[e]:this.#m;if(!i)return;let s={...i.options};if(Object.keys(s).some(l=>l.startsWith("handicap_"))){let l=localStorage.getItem(`handicap_${i.ruleType}`)||"15";s["handicap_"+this.#t]=l}this.#e&&await this.#e.acceptChallenge(i.challengerId,i.ruleType,i.tableId,s,i.challengerName,t,this.localCustom),this.dispatch({type:"CHALLENGE_MSG",payload:{type:"accept",challengerId:i.challengerId,challengerName:i.challengerName,challengeeId:this.#t,ruleType:i.ruleType,tableId:i.tableId,options:s,nextTurnId:t,custom:this.localCustom}}),this.#s=null}#S(){let e=this.#m;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[i,s]of Object.entries(e.options??{}))t.searchParams.set(i,String(s));location.href=t.toString()}async#k(){this.#s=null;let e=this.#m;e&&(this.#e&&await this.#e.declineChallenge(e.challengerId,e.ruleType,e.challengerName),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengerId}))}#_(){this.#s=null;let e=this.#d;e&&this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId})}logInfo(){let e=[...this.#h].filter(t=>t.meta?.country!=="BOT").map(t=>{let{meta:i={},...s}=t,{ts:l,...h}=i;return{...s,meta:h}});console.log("=== USERS ==="),console.log(JSON.stringify(e,null,2)),console.log("=== MY INFO ==="),console.log(JSON.stringify({myId:this.#t,myName:this.#n})),console.log("=== NCHAN RECORDED MESSAGES ==="),console.log(this.#r.recordedMessages)}pausePresence(){this.#e?.pauseHeartbeat()}resumePresence(){this.#e?.resumeHeartbeat(),this.refreshPresence()}refreshPresence(){this.#e?.syncPresence({type:"heartbeat"}).catch(e=>console.error("lobby-session: refreshPresence failed",e))}pauseMessages(){this.#c=!0,this.#a=null,this.requestUpdate()}resumeMessages(){this.#c=!1,this.requestUpdate()}render(){let e=this.#l;return S`
      <slot></slot>
      <div class="overlay">
        <challenge-banner
          .challenge=${this.#m}
          .sent=${this.#d}
          myId=${this.#t}
          @accept=${()=>this.handoff?this.#S():this.#g()}
          @decline=${()=>this.#k()}
          @cancel=${()=>this.#w()}
          @dismiss=${()=>this.#_()}
        >
        </challenge-banner>
        <challenge-modal
          .userId=${e?.userId??null}
          .userName=${e?.userName??""}
          @confirm=${t=>{let i={...t.detail.options};i.handicap&&(i["handicap_"+this.#t]=i.handicap,delete i.handicap),this.#y(e.userId,t.detail.ruleType,i),this.#l=null}}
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
          @unread-changed=${t=>{this.#p=new Map(this.#p).set(t.detail.userId,t.detail.count),this.#o("chats-change",this.#p),this.requestUpdate()}}
        >
        </message-modal>
      </div>
    `}};customElements.define("lobby-session",fi);var Ia=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],Hs=a=>{let e=0,t=0;for(let i of a){let s=i.codePointAt(0),l=Ia.find(([h,f])=>s>=h&&s<=f);l?t+=l[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},mi=class extends q{static properties={_dotColor:{state:!0}};static styles=ws;constructor(){super(),this._clientId=A.clientId,this._name=A.userName,this._dotColor=A.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||ni();this._name=t,A.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if(ie)return S``;let e=A.userName,t=ht(e),i=t?$.t("Click to change name"):void 0;return this.classList.toggle("anon",t),S` <div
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
        style="width: ${Hs(e)}"
        aria-label="Display name"
        @input=${s=>s.target.style.width=Hs(s.target.value)}
        @change=${s=>this._commit(s.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?S`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",mi);var Ys="visits",Ea=1e4,Ta=a=>{if(!ht(a))return 0;try{let e=Number(localStorage.getItem(Ys)||0)+1;return localStorage.setItem(Ys,String(e)),e}catch{return 0}},$a=a=>a>2&&a%3===0,gi=class extends q{static properties={_hint:{state:!0}};static styles=R`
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
    /* The same border glint the online count sweeps: the gradient is drawn as a
       1px ring by masking out the content box. ::after is the bubble's point,
       so the ring uses ::before. */
    .name-hint::before {
      content: "";
      position: absolute;
      inset: -1px;
      padding: 1px;
      border-radius: inherit;
      background-image: linear-gradient(
        135deg,
        rgb(255 255 255 / 0%) 46%,
        rgb(255 255 255 / 90%) 50%,
        rgb(255 255 255 / 0%) 54%
      );
      background-size: 200% 200%;
      background-position: 100% 100%;
      mask:
        linear-gradient(#000 0 0) content-box,
        linear-gradient(#000 0 0);
      mask-composite: exclude;
      opacity: 0;
      pointer-events: none;
      animation: name-hint-glint 1.5s ease-out 1;
    }
    @keyframes name-hint-glint {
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
    @media (prefers-reduced-motion: reduce) {
      .name-hint::before {
        animation: none;
      }
    }
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!ie&&!e.has("nohint")&&$a(Ta(A.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,Ea)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?S`<div class="name-hint" role="status">
      ${$.t("Click to pick a nickname")}
    </div>`:S``}};customElements.define("name-hint",gi);var kt=null,Ra=()=>(kt||(kt=fetch(`${dt}/api/arena/winners`).then(a=>a.ok?a.json():Promise.reject(new Error(String(a.status)))).then(a=>Array.isArray(a?.winners)?a.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(kt=null,null))),kt),bi=class extends Re{static styles=R`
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
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),ie||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await Ra(),this._recheck()}_recheck(){let e=(A.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(i=>typeof i.userName=="string"&&i.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return ie||!this._trophies.length?S``:S`
      <span class="trophy-stack">
        ${this._trophies.map(e=>S`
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
    `}};customElements.define("trophy-item",bi);var Aa=`https://${Ye}/api/stats`,yi=class extends O{static styles=R`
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
  `;connectedCallback(){super.connectedCallback(),fetch(Aa,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let i of Object.values(e)){let s=i.split("|")[0]||"XX";t[s]=(t[s]??0)+1}return Object.entries(t).sort((i,s)=>s[1]-i[1])}render(){if(this._err)return S`<span class="loading">Could not load stats.</span>`;if(!this._data)return S`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,i=this._countryCounts(t??{}),s=i.reduce((l,[,h])=>l+h,0);return S` <div class="uptime">
        ${s} unique
        visitors${e?S` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${i.map(([l,h])=>S`
            <li>
              ${ve(l).emoji} <span>${l}</span>
              <span class="count">${h}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",yi);var vi=class a extends q{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[J,$e,R`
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
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),i=performance.now();try{let s=await fetch(Ss,{cache:"no-store",signal:e.signal});if(!s.ok)throw new Error(`Ping failed: ${s.status}`);this._ping=`${((performance.now()-i)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let s=Math.max(0,2e3-(performance.now()-i));this._pingTimer=setTimeout(()=>this._samplePing(),s)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return S`
      <button
        class="burger"
        aria-label=${$.t("Customise settings")}
        title=${$.t("Customise settings")}
        aria-expanded="${this._open}"
        @click=${this._toggle}
      >
        &#9776;
      </button>
      ${this._open?S` <div
                class="backdrop"
                @click=${e=>e.target===e.currentTarget&&this._close()}
              >
                <div
                  class="modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label=${$.t("Settings")}
                >
                  <h3>${$.t("Settings")}</h3>

                  <div class="section-title">${$.t("Preferences")}</div>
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
                        .checked=${A.flip}
                        @change=${e=>A.setFlip(e.target.checked)}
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
                        .checked=${A.useProxy}
                        @change=${e=>A.setUseProxy(e.target.checked)}
                      />
                      <span class="slider"></span>
                    </label>
                  </div>
                  <div class="row">
                    <span>Ping</span>
                    <span class="ping">${this._ping??"\u2014"}</span>
                  </div>

                  <div class="section-title">${$.t("Graphics")}</div>
                  <div
                    class="row"
                    style="flex-direction: column; align-items: flex-start; gap: 2px;"
                  >
                    <label for="quality-range" style="font-size: 0.75rem;"
                      >Quality:
                      <span class="lod-label"
                        >${a.LOD_LABELS[A.lod]||A.lod}</span
                      ></label
                    >
                    <input
                      id="quality-range"
                      type="range"
                      min="0"
                      max="4"
                      step="1"
                      .value=${A.lod}
                      @input=${e=>A.setLod(e.target.value)}
                    />
                  </div>

                  <div class="section-title">${$.t("Customise")}</div>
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

                  <div class="section-title">${$.t("Links")}</div>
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
                      ${this._copied?S`<span class="copied-badge">Copied!</span>`:""}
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
                      >${$.t("Recent visitors")}</strong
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
              ${this._picker?S`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?S`<iframe src="./cue" title="Cue"></iframe>`:S`<iframe
                                  src="./wall?userName=${encodeURIComponent(A.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",vi);var Ma=typeof location<"u"&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"),xi=Ma?"../lobby.html":"../lobby",Pa="../assets/threecushion.png",La=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},wi=class extends O{static properties={theme:{type:String,reflect:!0,attribute:"theme"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noLobbyLink:{type:Boolean,attribute:"no-lobby-link"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[ye,J,R`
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
    `];constructor(){super(),this.theme=La(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onUsers=t=>this._applyUsers(t.detail),document.addEventListener("users-change",this._onUsers);let e=this.closest("lobby-session");e?.lobby&&this._applyUsers(e.users)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this._onUsers)}_applyUsers(e){let t=Array.isArray(e)?e.length:0,i=this._countKnown&&t!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=t,i&&this.onlineCount&&this._glint()}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,i=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,s=S`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,l=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?s:this.onlineCount?"\uB85C\uBE44":"Lobby",h=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${i} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",f=e?"top-link--online":"";return S`
      <header class="topbar">
        <a href=${xi} class="topbrand" aria-label="Billiards lobby"
          ><img src=${Pa} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${xi}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${lt(rt)}</a
          >
        </h1>
        ${this.noLobbyLink?"":S`<a
                class="top-link ${f} ${this._glinting?"top-link--glint":""}"
                href=${xi}
                aria-label=${h}
                title=${h}
                @animationend=${()=>{this._glinting=!1}}
                >${l}</a
              >`}
        <trophy-item></trophy-item>
        <div class="badge-wrap">
          <user-badge></user-badge>
          ${this.nameHint?S`<name-hint></name-hint>`:""}
        </div>
        <settings-modal
          @theme-changed=${u=>this._onThemeChanged(u)}
        ></settings-modal>
      </header>
    `}};customElements.define("app-topbar",wi);var Si=class extends O{static properties={fill:{type:Boolean,reflect:!0},club:{type:String}};static styles=R`
    :host {
      box-sizing: border-box;
      --snes-bg: #120d0a;
      --snes-ui-bg: rgb(20 14 18 / 92%);
      --snes-ui-border: #d8c8a8;
      --snes-ui-border-inner: #6e5a44;
      --snes-text: #f4ebd8;
      --snes-accent: #f2c94c;
      position: relative;
      display: block;
      overflow: hidden;
      border: 1px solid #343b3f;
      border-radius: 12px;
      background: var(--snes-bg);
      box-shadow: 0 18px 36px -30px #000;
      color: var(--snes-text);
      font-family:
        "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Courier New",
        sans-serif;
      color-scheme: dark;
    }

    #viewport {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle at center, #231812 0%, #100b08 100%);
    }

    canvas {
      display: block;
      max-width: 100%;
      max-height: 100%;
      image-rendering: pixelated;
      image-rendering: crisp-edges;
      box-shadow:
        0 12px 40px rgb(0 0 0 / 85%),
        0 0 0 2px #3b2a1e;
      cursor: pointer;
      touch-action: none;
    }

    /* Fullscreen viewport: fill the screen, keep the 16:10 picture centred
       with black bars. The overlay layers stay inside the viewport so names,
       flags and the dialog boxes remain visible. Other page elements are
       hidden by the browser. */
    #viewport:fullscreen {
      background: #000;
    }

    #viewport:fullscreen canvas {
      max-width: none;
      max-height: none;
      object-fit: contain;
      background: #000;
      cursor: default;
    }

    /* Crisp native-resolution overlay layer for floating NPC names */
    #name-layer {
      position: absolute;
      top: 50%;
      left: 50%;
      pointer-events: none;
      overflow: hidden;
      z-index: 5;
      transform: translate(-50%, -50%);
    }

    /* Crisp overlay for the light of active (spectatable) tables */
    #light-layer {
      position: absolute;
      top: 50%;
      left: 50%;
      pointer-events: none;
      overflow: visible;
      z-index: 4;
      transform: translate(-50%, -50%);
    }

    .table-light {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: none;
      mix-blend-mode: screen;
      background: radial-gradient(
        ellipse at center,
        rgba(255, 232, 175, 0.24) 0%,
        rgba(255, 232, 175, 0.24) 24%,
        rgba(255, 214, 138, 0.16) 24%,
        rgba(255, 214, 138, 0.16) 46%,
        rgba(255, 196, 108, 0.09) 46%,
        rgba(255, 196, 108, 0.09) 70%,
        rgba(255, 180, 90, 0.04) 70%,
        rgba(255, 180, 90, 0.04) 88%,
        rgba(255, 180, 90, 0) 88%
      );
    }

    .npc-tag {
      position: absolute;
      left: 0;
      top: 0;
      display: none;
      transform: translate(-50%, -100%);
      padding: 2px 4px 0;
      font-size: 11px;
      font-weight: bold;
      line-height: 1.2;
      white-space: nowrap;
      color: var(--snes-text);
      background: rgb(18 12 16 / 90%);
      border: 1px solid var(--snes-ui-border);
      border-radius: 2px;
      will-change: transform;
    }

    .npc-tag.me {
      color: var(--snes-accent);
    }

    .npc-tag.selected {
      border-color: var(--snes-accent);
      color: var(--snes-accent);
      z-index: 6;
    }

    .speech-bubble {
      position: absolute;
      left: 0;
      top: 0;
      display: none;
      opacity: 0.5;
      transform: translate(-50%, -100%);
      padding: 2px 6px;
      font-size: 11px;
      line-height: 1.2;
      white-space: nowrap;
      color: #f5e6d0;
      background: rgb(34 24 18 / 90%);
      border: 1px solid rgb(232 142 162 / 70%);
      border-radius: 4px;
      text-shadow: 0 1px 1px rgb(0 0 0 / 85%);
      box-shadow: 0 2px 5px rgb(0 0 0 / 35%);
      will-change: transform;
      z-index: 7;
    }

    .speech-bubble::after {
      content: "";
      position: absolute;
      bottom: -4px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 4px 4px 0;
      border-style: solid;
      border-color: rgb(34 24 18 / 90%) transparent transparent;
    }

    .snes-box {
      pointer-events: auto;
      background: var(--snes-ui-bg);
      border: 2px solid var(--snes-ui-border);
      box-shadow:
        inset 0 0 0 2px var(--snes-ui-border-inner),
        0 4px 0 rgb(0 0 0 / 55%);
      border-radius: 3px;
      padding: 4px 8px;
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      line-height: 1.2;
      letter-spacing: 0.5px;
    }

    /* Compact corner readout for selected avatar */
    #inspector {
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      pointer-events: auto;
      z-index: 10;
      min-width: 210px;
      max-width: 92%;
      display: none;
      flex-direction: column;
      gap: 2px;
      padding: 6px 10px;
    }

    #inspector.visible {
      display: flex;
    }

    .inspector-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }

    #insp-name {
      color: var(--snes-accent);
      font-weight: bold;
      font-size: 13px;
    }

    #insp-status {
      color: #c9d6c5;
      font-size: 11px;
      text-transform: uppercase;
    }

    #insp-link {
      color: var(--snes-accent);
      font-size: 12px;
      text-decoration: underline;
    }

    #insp-link[hidden],
    #insp-status[hidden] {
      display: none;
    }

    #insp-place {
      color: var(--snes-text);
      font-size: 11px;
    }

    #insp-place[hidden] {
      display: none;
    }

    #insp-close {
      background: none;
      border: none;
      color: var(--snes-ui-border);
      font-family: inherit;
      font-size: 12px;
      cursor: pointer;
      padding: 0 2px;
    }

    /* Choice overlay when several games share the same table */
    #spectate-overlay {
      position: absolute;
      z-index: 11;
      display: none;
      flex-direction: column;
      gap: 4px;
      min-width: 170px;
      max-width: 260px;
      transform: translate(-50%, -50%);
    }

    #spectate-overlay.visible {
      display: flex;
    }

    .spectate-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      color: var(--snes-accent);
      font-weight: bold;
      font-size: 12px;
    }

    #spectate-close {
      background: none;
      border: none;
      color: var(--snes-ui-border);
      font-family: inherit;
      font-size: 12px;
      cursor: pointer;
      padding: 0 2px;
    }

    .spectate-choice {
      background: rgb(46 34 26 / 90%);
      border: 1px solid var(--snes-ui-border-inner);
      border-radius: 2px;
      color: var(--snes-text);
      font-family: inherit;
      font-size: 12px;
      text-align: left;
      padding: 4px 6px;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .spectate-choice:hover,
    .spectate-choice:focus-visible {
      border-color: var(--snes-accent);
      color: var(--snes-accent);
    }

    /* Compact row of player flags seen since page load, inside the floor's
       bottom-left corner. The layer matches the canvas box; padding keeps
       the flags off the wall border. */
    #flags-layer {
      position: absolute;
      top: 50%;
      left: 50%;
      box-sizing: border-box;
      z-index: 5;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      gap: 1px;
      padding: 0 0 3% 3.5%;
      font-size: min(11px, 2.2vw);
      line-height: 1;
      pointer-events: none;
      overflow: hidden;
      transform: translate(-50%, -50%);
    }

    @media (width <= 520px) {
      .snes-box {
        font-size: 11px;
        padding: 3px 6px;
      }
    }
  `;#i=null;#e=e=>{this.__sync&&(this.__sync(e.detail,!this.__seeded),this.__seeded=!0)};connectedCallback(){super.connectedCallback(),document.addEventListener("users-change",this.#e),this.__ready&&(this.#i=this.#t())}firstUpdated(){this.__ready=!0,this.#i=this.#t()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this.#e),this.#i?.(),this.#i=null}render(){return S`
      <div id="viewport">
        <canvas id="gameCanvas"></canvas>
        <div id="light-layer" aria-hidden="true"></div>
        <div id="name-layer" aria-hidden="true"></div>
        <div id="flags-layer" aria-hidden="true"></div>

        <!-- Compact bottom dialog box when an avatar is selected -->
        <div
          id="spectate-overlay"
          class="snes-box"
          role="dialog"
          aria-label="관찰할 게임 선택"
        >
          <div class="spectate-head">
            <span>관찰할 게임 선택</span>
            <button id="spectate-close" type="button" title="닫기">[x]</button>
          </div>
          <div id="spectate-choices"></div>
        </div>

        <div id="inspector" class="snes-box" role="status" aria-live="polite">
          <div class="inspector-row">
            <span id="insp-name">이름</span>
            <button id="insp-close" type="button" title="닫기">[x]</button>
          </div>
          <div class="inspector-row">
            <span id="insp-status">돌아다니는 중</span>
            <span id="insp-place" hidden></span>
          </div>
          <div class="inspector-row">
            <a
              id="insp-link"
              href="https://billiards.tailuge.workers.dev/lobby"
              hidden
              >플레이하려면 로비로 가세요</a
            >
          </div>
        </div>
      </div>
    `}#t(){let e=this,t=this.renderRoot,i=e.closest("lobby-session")||e.getRootNode().querySelector?.("lobby-session")||document.querySelector("lobby-session"),s=480,l=300,h=54,f=14,u=s-14,y=l-12,k=u-6,w=242,_=t.getElementById("gameCanvas"),c=_.getContext("2d",{alpha:!1});c.imageSmoothingEnabled=!1;let M=t.getElementById("name-layer"),I=t.getElementById("light-layer"),H=t.getElementById("flags-layer"),W=new Set;function Je(o){if(!o)return;let r=String(o).toUpperCase();if(W.has(r))return;W.add(r);let n=ve(r),d=document.createElement("span");d.textContent=n.emoji,n.title&&(d.title=n.title),H.appendChild(d)}let X=t.getElementById("inspector"),we=t.getElementById("insp-name"),D=t.getElementById("insp-status"),F=t.getElementById("insp-place"),G=t.getElementById("insp-link"),Se=t.getElementById("insp-close"),se=t.getElementById("spectate-overlay"),ce=t.getElementById("spectate-choices"),Ti=t.getElementById("spectate-close"),qe="",ne=null,$i=["#f2cbb0","#e2b28f","#c9926b","#9e6a47","#f6d7c1"],Ri=["#3b2618","#5c3a21","#8c5828","#b88a44","#221e26","#6e2c22","#4a4e59","#a34a36"],Ai=["#4c7a57","#42678a","#9e4742","#b3843c","#6c527a","#3d7a78","#8f593f","#66707a","#b05c72","#59733d"],Mi=["#2e3440","#3d332c","#2d4035","#3b3545","#4a3f33","#2b3847"],Et=["#e8e4d8","#e0b83a","#3a6bb0","#c24438","#6d458a","#d46f31","#3a7d4e","#7a2c2c","#1e1e22"],Ke=[{id:"left",x:f,y:112,w:16,h:120,side:"left"},{id:"right",x:u-16,y:112,w:16,h:120,side:"right"}],B={x:u-56,y:y-22,w:56,h:22},Tt=[{id:0,x:196,y:60,face:"up",occupant:null,bowlX:196,bowlY:36,steamOffset:.4},{id:1,x:218,y:60,face:"up",occupant:null,bowlX:218,bowlY:36,steamOffset:1.7},{id:2,x:240,y:60,face:"up",occupant:null,bowlX:240,bowlY:36,steamOffset:2.9},{id:3,x:262,y:60,face:"up",occupant:null,bowlX:262,bowlY:36,steamOffset:.9},{id:4,x:284,y:60,face:"up",occupant:null,bowlX:284,bowlY:36,steamOffset:3.4},{id:5,x:37,y:132,face:"left",occupant:null,bowlX:22,bowlY:130,steamOffset:1.1},{id:6,x:37,y:168,face:"left",occupant:null,bowlX:22,bowlY:166,steamOffset:2.3},{id:7,x:37,y:204,face:"left",occupant:null,bowlX:22,bowlY:202,steamOffset:3.8},{id:8,x:443,y:132,face:"right",occupant:null,bowlX:458,bowlY:130,steamOffset:.6},{id:9,x:443,y:168,face:"right",occupant:null,bowlX:458,bowlY:166,steamOffset:2},{id:10,x:443,y:204,face:"right",occupant:null,bowlX:458,bowlY:202,steamOffset:3.1}],ke=84,_e=44,j=[{id:0,x:58,y:96,w:ke,h:_e,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,threeBall:!0,balls:[]},{id:1,x:198,y:96,w:ke,h:_e,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:2,x:338,y:96,w:ke,h:_e,felt:"#2c6b48",feltDark:"#225438",sagu:!1,snooker:!0,balls:[]},{id:3,x:58,y:194,w:ke,h:_e,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:4,x:198,y:194,w:ke,h:_e,felt:"#2c6b48",feltDark:"#225438",sagu:!1,balls:[]},{id:5,x:338,y:194,w:ke,h:_e,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]}];j.forEach(o=>{let r=o.x+12,n=o.y+10,d=o.w-24,p=o.h-20;if(o.sagu){let g=o.threeBall?["#e8e4d8","#c93b32","#e0b83a"]:["#e8e4d8","#e0b83a","#c93b32","#c93b32"],b=o.threeBall?[[12,Math.floor(p*.3)],[d-14,Math.floor(p*.3)],[d-22,Math.floor(p*.68)]]:[[12,Math.floor(p*.3)],[18,Math.floor(p*.72)],[d-14,Math.floor(p*.28)],[d-22,Math.floor(p*.68)]];g.forEach((v,x)=>{o.balls.push({rx:b[x][0]+Math.floor(Math.random()*5)-2,ry:b[x][1]+Math.floor(Math.random()*3)-1,c:v})})}else if(o.snooker){let g=Math.floor(p*.5);[[Math.floor(d*.32),Math.floor(p*.7),"#e8e4d8"],[Math.floor(d*.58),Math.floor(p*.3),"#c93b32"],[10,Math.floor(p*.28),"#e0b83a"],[10,Math.floor(p*.72),"#4fbf6a"],[10,g,"#8a5a2b"],[Math.floor(d*.5),g,"#2f6fd0"],[Math.floor(d*.7),g,"#e88ab0"],[d-12,g,"#1e1e22"]].forEach(([v,x,C])=>{o.balls.push({rx:v+Math.floor(Math.random()*3)-1,ry:x+Math.floor(Math.random()*3)-1,c:C})})}else{o.balls.push({rx:14,ry:p/2,c:Et[0]});let g=d-22,b=p/2,v=1;for(let x=0;x<3;x++)for(let C=0;C<=x;C++)o.balls.push({rx:g+x*4,ry:b+(C-x/2)*4,c:Et[v%Et.length]}),v++}o.innerX=r,o.innerY=n});let Ve=document.createElement("canvas");Ve.width=s,Ve.height=l;let m=Ve.getContext("2d");m.imageSmoothingEnabled=!1;function Vs(){m.fillStyle="#18100c",m.fillRect(0,0,s,l);let o=12,r=["#6e472c","#664128","#754c30","#5f3c24"];for(let n=h;n<y;n+=o){let d=f,p=n/o%2*24,g=!0;for(;d<u;){let b=g?32+p:40+(d*13+n*7)%28;g=!1;let v=r[Math.abs(d+n*3>>4)%r.length];m.fillStyle=v,m.fillRect(d,n,Math.min(b,u-d),o),m.fillStyle="rgba(255, 220, 175, 0.08)",m.fillRect(d,n,Math.min(b,u-d),1),m.fillStyle="#3d2415",m.fillRect(d,n+o-1,Math.min(b,u-d),1),m.fillStyle="#422717",m.fillRect(d,n,1,o),m.fillStyle="#2b190f",(d+n)%3===0&&(m.fillRect(d+3,n+3,1,1),m.fillRect(d+3,n+o-4,1,1)),d+=b}}m.fillStyle="#4d2f28",m.fillRect(f,8,u-f,26);for(let n=8;n<34;n+=6){let d=(n-8)/6%2===0?0:7;for(let p=f-d;p<u;p+=14){let g=(p+n)%28===0?"#5e3a31":"#4a2c25";m.fillStyle=g;let b=Math.max(p+1,f),v=Math.min(12,u-b);v>0&&m.fillRect(b,n+1,v,4)}}m.fillStyle="#3c2619",m.fillRect(f,34,u-f,20);for(let n=f+6;n<u-6;n+=22)m.fillStyle="#4e3221",m.fillRect(n,37,16,13),m.fillStyle="#2b1a10",m.fillRect(n,50,16,1);m.fillStyle="#8a6240",m.fillRect(f,33,u-f,2),m.fillStyle="rgba(0,0,0,0.38)",m.fillRect(f,h,u-f,5),m.fillStyle="#2e1c12",m.fillRect(0,0,f,l),m.fillRect(u,0,s-u,l),m.fillRect(0,0,s,8),m.fillRect(0,y,s,l-y),m.fillStyle="#6e4b32",m.fillRect(f-2,6,2,y-4),m.fillRect(u,6,2,y-4),m.fillRect(f-2,6,u-f+4,2),m.fillRect(f-2,y,u-f+4,2),Zs(182,28,116,24),en(356,14,46,22),Qs(418,16),m.fillStyle="#4d2b24",m.fillRect(s/2-22,y-6,44,6),m.fillStyle="#7a4438",m.fillRect(s/2-19,y-5,38,4);for(let n=0;n<Ke.length;n++){let d=Ke[n],p=Math.round(d.x),g=Math.round(d.y);m.fillStyle="rgba(0,0,0,0.34)",d.side==="left"?m.fillRect(p+d.w,g+2,4,d.h):m.fillRect(p-4,g+2,4,d.h),m.fillStyle="#382114",m.fillRect(p,g,d.w,d.h),m.fillStyle="#91633e",m.fillRect(p,g,d.w,d.h-4),m.fillStyle="#b38156",m.fillRect(p+1,g+1,d.w-2,2),m.fillRect(p+(d.side==="left"?d.w-2:1),g+1,2,d.h-6),m.fillStyle="#26150c",m.fillRect(p,g+d.h-2,d.w,2)}}let Xe=document.createElement("canvas");Xe.width=s,Xe.height=l;let Z=Xe.getContext("2d");Z.imageSmoothingEnabled=!1;function Xs(){for(let o=0;o<j.length;o++){let r=j[o],n=r.x+r.w/2,d=r.y+r.h/2,p=r.w/2,g=Z.createRadialGradient(n,d,8,n,d,p);g.addColorStop(0,"rgba(255, 224, 150, 0.24)"),g.addColorStop(.6,"rgba(255, 195, 110, 0.08)"),g.addColorStop(1,"rgba(0, 0, 0, 0)"),Z.save(),Z.beginPath(),Z.rect(r.x,r.y,r.w,r.h-2),Z.clip(),Z.fillStyle=g,Z.fillRect(n-p,d-p,p*2,p*2),Z.restore()}}Xs();function Qs(o,r){m.fillStyle="rgba(0, 0, 0, 0.36)",m.fillRect(o+2,r+38,26,3),m.fillStyle="#1c181a",m.fillRect(o,r,28,38),m.fillStyle="#b83b32",m.fillRect(o+1,r+1,26,36),m.fillStyle="#d95b52",m.fillRect(o+1,r+1,26,2),m.fillStyle="#8ea8b5",m.fillRect(o+3,r+4,22,16),m.fillStyle="#68818e",m.fillRect(o+3,r+10,22,1),m.fillRect(o+3,r+15,22,1);let p=["#e0463c","#3b82c4","#5cb85c","#f0c24b","#8e5ea2","#e67e22"];for(let g=0;g<2;g++)for(let b=0;b<5;b++)m.fillStyle=p[(g*5+b)%p.length],m.fillRect(o+4+b*4,r+6+g*5,3,4),m.fillStyle="rgba(255,255,255,0.45)",m.fillRect(o+4+b*4,r+6+g*5,1,2);m.fillStyle="#2b2528",m.fillRect(o+3,r+22,22,5),m.fillStyle="#f2c94c",m.fillRect(o+5,r+24,2,1),m.fillRect(o+9,r+24,2,1),m.fillRect(o+13,r+24,2,1),m.fillStyle="#95a5a6",m.fillRect(o+20,r+23,3,3),m.fillStyle="#181416",m.fillRect(o+4,r+29,20,7),m.fillStyle="#3a3336",m.fillRect(o+5,r+30,18,2)}function Zs(o,r,n,d){m.fillStyle="#382114",m.fillRect(o,r,n,d),m.fillStyle="#91633e",m.fillRect(o,r,n,10),m.fillStyle="#b38156",m.fillRect(o+1,r+1,n-2,2),m.fillStyle="#4e3221";for(let p=o+4;p<o+n-4;p+=18)m.fillRect(p,r+12,14,d-14);m.fillStyle="#26150c",m.fillRect(o,r+d-2,n,2)}function en(o,r,n,d){m.fillStyle="#755032",m.fillRect(o,r,n,d),m.fillStyle="#203328",m.fillRect(o+2,r+2,n-4,d-4),m.fillStyle="#c9d4cc",m.fillRect(o+5,r+6,12,1),m.fillRect(o+5,r+10,8,1),m.fillRect(o+5,r+14,15,1),m.fillRect(o+28,r+6,10,1),m.fillRect(o+30,r+10,8,1)}Vs();function ee(o,r,n=6){if(o<f+n||o>u-n||r<h+6||r>y-3||o>B.x-n&&o<B.x+B.w+n&&r>B.y-2&&r<y)return!0;for(let d=0;d<Ke.length;d++){let p=Ke[d];if(o>p.x-n&&o<p.x+p.w+n&&r>p.y-2&&r<p.y+p.h+2)return!0}for(let d=0;d<j.length;d++){let p=j[d];if(o>p.x-n&&o<p.x+p.w+n&&r>p.y-2&&r<p.y+p.h+4)return!0}return!1}function Pi(o,r,n=6){for(let d=0;d<j.length;d++){let p=j[d];if(o>p.x-n&&o<p.x+p.w+n&&r>p.y-2&&r<p.y+p.h+4)return p}return null}function tn(){let o=Tt.filter(r=>r.occupant===null);return o.length===0?null:o[Math.floor(Math.random()*o.length)]}function Pe(o){o.targetStool&&o.targetStool.occupant===o.id&&(o.targetStool.occupant=null),o.targetStool=null}function Qe(o){let r=Math.floor(Math.random()*4),n=o.x+o.w/2,d=o.y+o.h/2,p="down",g=10;return r===0?(n=o.x+12+Math.random()*(o.w-24),d=o.y-g,p="down"):r===1?(n=o.x+12+Math.random()*(o.w-24),d=o.y+o.h+g,p="up"):r===2?(n=o.x-g-2,d=o.y+8+Math.random()*(o.h-16),p="right"):(n=o.x+o.w+g+2,d=o.y+8+Math.random()*(o.h-16),p="left"),{x:n,y:d,face:p}}function Li(){for(let o=0;o<40;o++){let r=f+14+Math.random()*(u-f-28),n=h+12+Math.random()*(y-h-22);if(!ee(r,n,8))return{x:r,y:n,face:"down"}}return{x:s/2,y:l-30,face:"up"}}let U=[],sn=1,Q=null;function de(o){return o.startsWith("Anon")?"":o}function nn(o){let r={x:k-Math.random()*4,y:w,face:"left"},n=o.userName||o.userId||"",d=document.createElement("div");return d.className="npc-tag",d.textContent=de(n),M.appendChild(d),{id:sn++,userId:o.userId,name:n,ruleType:o.ruleType,origin:o.meta?.origin??"",country:o.meta?.country??"",city:o.meta?.city??"",tableId:o.tableId,options:o.options,isSpectator:o.isSpectator,tagEl:d,x:r.x,y:r.y,tx:r.x,ty:r.y,desiredFace:r.face,dir:r.face,speed:22+Math.random()*14,state:"idle",targetStool:null,statusText:"\uAD6C\uACBD \uC911",timer:1+Math.random()*3,animTime:Math.random()*10,skin:$i[Math.floor(Math.random()*$i.length)],hair:Ri[Math.floor(Math.random()*Ri.length)],shirt:Ai[Math.floor(Math.random()*Ai.length)],pants:Mi[Math.floor(Math.random()*Mi.length)]}}function Ni(o){let r=String(o||"").toLowerCase();return r.includes("eat")?"pocket":r.includes("threecushion")||r.includes("libre")||r.includes("sagu")?"carom":"pocket"}function $t(o){let r=String(o||"").toLowerCase();if(Ni(r)==="carom")return j.filter(d=>d.sagu);let n=r.includes("snooker");return j.filter(d=>!d.sagu).sort((d,p)=>{let g=!!d.snooker===n?0:1,b=!!p.snooker===n?0:1;return g-b})}function Ui(o){return String(o||"").toLowerCase().includes("threecushion")}function Oi(){return j.find(o=>o.sagu&&o.threeBall)||j[0]}function Rt(){let o=new Map;for(let d of U){if(!d.tableId||d.state==="leaving")continue;let p=String(d.tableId);o.has(p)||o.set(p,d.ruleType)}let r=new Map,n=new Map;for(let d of[...o.keys()].sort()){let p=o.get(d),g=Ui(p)?Oi():ji($t(p),n);r.set(d,g),n.set(g.id,(n.get(g.id)||0)+1)}return r}function ji(o,r){let n=o[0],d=1/0;for(let p of o){let g=r.get(p.id)||0;g<d&&(n=p,d=g)}return n}function an(o,r){return Rt().get(String(o))||$t(r)[0]}function zi(o){if(Ui(o))return Oi();let r=new Map;for(let n of Rt().values())r.set(n.id,(r.get(n.id)||0)+1);return ji($t(o),r)}function Ze(o){if(o.commanded=!1,Pe(o),o.tableId){let d=an(o.tableId,o.ruleType),p=Qe(d);o.tx=p.x,o.ty=p.y,o.desiredFace=p.face,o.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",o.state="walk",o.timer=4+Math.random()*4;return}let r=String(o.ruleType||"").toLowerCase();if(!r.includes("eat")&&Ni(r)==="carom"){let d=zi(r),p=Qe(d);o.tx=p.x,o.ty=p.y,o.desiredFace=p.face,o.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",o.state="walk",o.timer=4+Math.random()*4;return}if(r.includes("snooker")){let d=zi(r),p=Qe(d);o.tx=p.x,o.ty=p.y,o.desiredFace=p.face,o.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",o.state="walk",o.timer=4+Math.random()*4;return}let n=Math.random();if(n<(o.ruleType==="sagu-eat"?.85:.28)){let d=tn();if(d){d.occupant=o.id,o.targetStool=d,o.tx=d.x,o.ty=d.y,o.desiredFace=d.face,o.statusText="\uAD6D\uC218 \uBA39\uC73C\uB7EC \uAC00\uB294 \uC911",o.state="to_stool",o.timer=7+Math.random()*3;return}}if(n<.78){let d=j[Math.floor(Math.random()*j.length)],p=Qe(d);o.tx=p.x,o.ty=p.y,o.desiredFace=p.face,o.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911"}else{let d=Li();o.tx=d.x,o.ty=d.y,o.desiredFace=null,o.statusText="\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911"}o.state="walk",o.timer=4+Math.random()*4}function Bi(o,r=!1){let n=Array.isArray(o)?o:[],d=new Map(n.map(b=>[b.userId,b]));for(let b=U.length-1;b>=0;b--){let v=U[b];if(!d.has(v.userId)){if(v.state==="leaving")continue;Pe(v),v.commanded=!1,v.state="leaving",v.tx=k,v.ty=w,v.desiredFace=null,v.timer=20,v.id===Q&&he(null)}}let p=new Set(U.filter(b=>b.state!=="leaving").map(b=>b.userId));for(let b of n){if(p.has(b.userId))continue;Je(b.meta?.country);let v=nn(b);U.push(v),Ze(v),p.add(b.userId),r||document.dispatchEvent(new CustomEvent("hall-avatar-enter",{detail:{userId:b.userId,name:v.name,named:de(v.name)!=="",country:b.meta?.country,users:p.size},bubbles:!0,composed:!0}))}ne&&Gi();let g=new Map(U.filter(b=>b.state!=="leaving").map(b=>[b.userId,b]));for(let[b,v]of d){let x=g.get(b);if(!x)continue;let C=x.ruleType!==v.ruleType;x.ruleType=v.ruleType;let T=x.tableId!==v.tableId;x.tableId=v.tableId,(T||C)&&x.state!=="leaving"&&!x.commanded&&Ze(x),x.options=v.options,x.isSpectator=v.isSpectator;let N=v.meta?.country??"",L=v.meta?.city??"";(x.country!==N||x.city!==L)&&(x.country=N,x.city=L,x.id===Q&&Fi(x));let Y=v.userName||v.userId||"";x.name!==Y&&(x.name=Y,x.tagEl.textContent=de(Y),x.id===Q&&(we.textContent=de(Y)))}}let E={x:s/2,y:y-28,tx:s/2,ty:y-28,dir:"right",speed:16,state:"walk",timer:3,animTime:0};function At(){let o=Math.random();if(o<.45){E.state="nap",E.timer=6+Math.random()*8;return}if(o<.6){E.state="idle",E.timer=2+Math.random()*2.5;return}let r=Li();E.tx=r.x,E.ty=r.y,E.state="walk",E.timer=4+Math.random()*5}function on(o){if(E.timer-=o,E.state==="walk"){let r=E.tx-E.x,n=E.ty-E.y,d=Math.hypot(r,n);if(d<2.5||E.timer<=0)At();else{let p=r/d*E.speed*o,g=n/d*E.speed*o;Math.abs(r)>.1&&(E.dir=r>0?"right":"left"),ee(E.x+p,E.y,3)?E.timer-=.4:E.x+=p,ee(E.x,E.y+g,3)?E.timer-=.4:E.y+=g,E.animTime+=o*8}}else E.animTime+=o*2.5,E.timer<=0&&At()}At();let Le=document.createElement("div");Le.className="speech-bubble",Le.textContent="\uC5B4\uC11C\uC624\uC138\uC694!",M.appendChild(Le);let P={name:"\uC720\uD0A4 (\uC9C1\uC6D0)",x:B.x-10,y:B.y+16,bowTimer:0,cooldown:0,status:"\uC785\uAD6C \uC778\uC0AC \uB300\uAE30 \uC911",bubbleEl:Le};function Di(){P.bowTimer=2.2,P.cooldown=4.5,P.status="\uC778\uC0AC \uC911 (\uC5B4\uC11C\uC624\uC138\uC694!)"}function rn(o){if(P.cooldown>0&&(P.cooldown-=o),P.bowTimer>0){P.bowTimer-=o,P.bowTimer<=0&&(P.status="\uC785\uAD6C \uC778\uC0AC \uB300\uAE30 \uC911");return}if(P.cooldown<=0)for(let r=0;r<U.length;r++){let n=U[r];if(n.state!=="leaving"&&(Math.hypot(n.x-P.x,n.y-P.y)<34||Math.hypot(n.x-k,n.y-w)<20)){Di();break}}}function he(o){if(!o){Q=null,qe="",G.hidden=!0,D.hidden=!1,F.hidden=!0,X.classList.remove("visible");return}Q=o.id,G.hidden=!0,D.hidden=!1,we.textContent=de(o.name),Fi(o);let r=(o.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":o.statusText)+(o.ruleType?" "+Xt(o.origin,o.ruleType,"",o.options).emoji:"");qe=r,D.textContent=r,X.classList.add("visible")}function Fi(o){let r=o.country||"",n=o.city||"";if(F.textContent="",!r&&!n){F.hidden=!0;return}if(r){let d=ve(r),p=document.createElement("span");p.textContent=d.emoji,d.title&&(p.title=d.title),F.appendChild(p)}if(n){r&&F.appendChild(document.createTextNode(" "));let d=document.createElement("span");d.textContent=n,F.appendChild(d)}F.hidden=!1}e.__sync=Bi,e.__seeded=!1,Array.isArray(i?.users)&&i.users.length>0&&(Bi(i.users,!0),e.__seeded=!0);let Hi=()=>he(null);Se.addEventListener("click",Hi);function ln(o){on(o),rn(o);for(let r=0;r<U.length;r++){let n=U[r];if(n.timer-=o,n.state==="walk"||n.state==="to_stool"||n.state==="leaving"){let d=n.tx-n.x,p=n.ty-n.y,g=Math.hypot(d,p);if(n.state==="leaving"&&(g<3||n.timer<=0)){Pe(n),U.splice(r,1),r--,n.tagEl&&n.tagEl.parentNode&&n.tagEl.parentNode.removeChild(n.tagEl),n.id===Q&&he(null);continue}if(g<2.5||n.timer<=0)n.state==="to_stool"&&n.targetStool?g<5?(n.x=n.targetStool.x,n.y=n.targetStool.y,n.dir=n.targetStool.face,n.state="eating",n.statusText=Math.random()<.5?"\uAD6D\uC218 \uBA39\uB294 \uC911":"\uB77C\uBA74 \uD6C4\uB8E8\uB8E9",n.timer=6+Math.random()*7,document.dispatchEvent(new CustomEvent("hall-avatar-eat",{detail:{userId:n.userId,name:n.name,named:de(n.name)!=="",users:U.filter(b=>b.state!=="leaving").length},bubbles:!0,composed:!0}))):(Pe(n),n.state="idle",n.timer=1+Math.random()*2):(n.state="idle",n.timer=1.6+Math.random()*3.8,n.desiredFace&&(n.dir=n.desiredFace));else{let b=d/g*n.speed*o,v=p/g*n.speed*o;Math.abs(d)>Math.abs(p)?n.dir=d>0?"right":"left":n.dir=p>0?"down":"up";let x=n.state==="to_stool"?4:6;if(n.commanded||n.state==="leaving"){let C=!1;ee(n.x+b,n.y,x)||(n.x+=b,C=!0),ee(n.x,n.y+v,x)||(n.y+=v,C=!0),C?n.animTime+=o*7:n.timer=0}else{let C=n.speed*o,T=!ee(n.x+b,n.y,x),N=!ee(n.x,n.y+v,x),L=T?b:0,Y=N?v:0;if(!N){let ue=Pi(n.x,n.y+v,x);if(ue){let Ne=n.tx<ue.x+ue.w/2?-1:1;ee(n.x+Ne*C,n.y,x)||(L=Ne*C)}}if(!T){let ue=Pi(n.x+b,n.y,x);if(ue){let Ne=n.ty<ue.y+ue.h/2?-1:1;ee(n.x,n.y+Ne*C,x)||(Y=Ne*C)}}n.x+=L,n.y+=Y,L===0&&Y===0&&(n.timer-=.5),n.animTime+=o*7}}}else n.state==="eating"&&(n.animTime+=o*4.5),n.timer<=0&&Ze(n);if(n.id===Q){let d=(n.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":n.statusText)+(n.ruleType?" "+Xt(n.origin,n.ruleType,"",n.options).emoji:"");d!==qe&&(qe=d,D.textContent=d)}}}function cn(o){let r=Math.round(o.x),n=Math.round(o.y);c.fillStyle="rgba(0,0,0,0.34)",c.fillRect(r-5,n-1,10,4),c.fillStyle="#2b190f",c.fillRect(r-3,n-4,2,5),c.fillRect(r+1,n-4,2,5),c.fillRect(r-1,n-2,2,3),c.fillStyle="#6e3428",c.fillRect(r-5,n-7,10,4),c.fillStyle="#994b3b",c.fillRect(r-4,n-8,8,4),c.fillStyle="#c2745b",c.fillRect(r-3,n-8,6,1)}function dn(o,r){let n=Math.round(o.bowlX),d=Math.round(o.bowlY);c.fillStyle="rgba(0,0,0,0.32)",c.fillRect(n-3,d+1,7,2),c.fillStyle="#b83b32",c.fillRect(n-4,d-2,8,3),c.fillStyle="#8a2720",c.fillRect(n-3,d+1,6,1),c.fillStyle="#f2ebd9",c.fillRect(n-4,d-3,8,1),c.fillStyle="#d99d43",c.fillRect(n-3,d-3,6,1),c.fillStyle="#f0d378",c.fillRect(n-2,d-3,3,1),c.fillStyle="#5c9e47",c.fillRect(n+1,d-3,1,1),c.fillStyle="#e3cca1",c.fillRect(n+1,d-4,4,1),c.fillRect(n+2,d-5,3,1);let p=(r*1.8+o.steamOffset)%3,g=Math.round(d-5-p*2.2),b=n-1+Math.round(Math.sin(r*3+o.steamOffset)),v=Math.max(0,.55-p*.18);c.fillStyle=`rgba(255, 250, 240, ${v.toFixed(2)})`,c.fillRect(b,g,1,2),p>.8&&c.fillRect(b+2,g+1,1,1)}function hn(o){let r=Math.round(o.x),n=Math.round(o.y),d=o.w,p=o.h;c.fillStyle="rgba(0, 0, 0, 0.38)",c.fillRect(r+2,n+p-1,d-4,7),c.fillStyle="#2b190f",c.fillRect(r+6,n+p-2,7,6),c.fillRect(r+d-13,n+p-2,7,6),c.fillStyle="#4d2c1b",c.fillRect(r,n,d,p),c.fillStyle="#7a492e",c.fillRect(r+1,n+1,d-2,3),c.fillStyle="#663c24",c.fillRect(r+1,n+1,3,p-2),c.fillStyle="#331c10",c.fillRect(r,n+p-4,d,4);let g=r+6,b=n+6,v=d-12,x=p-12;c.fillStyle=o.felt,c.fillRect(g,b,v,x),c.fillStyle=o.feltDark,c.fillRect(g,b,v,2),c.fillRect(g,b,2,x),c.fillStyle="rgba(255,255,255,0.14)",c.fillRect(g+14,b+2,1,x-4),o.sagu||[[g-2,b-2],[g+v/2-2,b-3],[g+v-3,b-2],[g-2,b+x-3],[g+v/2-2,b+x-2],[g+v-3,b+x-3]].forEach(([T,N])=>{c.fillStyle="#1b452d",c.fillRect(T-1,N-1,7,7),c.fillStyle="#120c09",c.fillRect(T,N,5,5)});for(let C=0;C<o.balls.length;C++){let T=o.balls[C],N=Math.round(o.innerX+T.rx),L=Math.round(o.innerY+T.ry);c.fillStyle="rgba(0,0,0,0.35)",c.fillRect(N,L+1,3,2),c.fillStyle=T.c,c.fillRect(N,L,3,2),c.fillStyle="rgba(255,255,255,0.5)",c.fillRect(N,L,1,1)}}function pn(o){let r=Math.round(o.x),n=Math.round(o.y);c.fillStyle="rgba(0, 0, 0, 0.34)",c.fillRect(r-3,n+2,3,o.h-2),c.fillStyle="#382114",c.fillRect(r,n,o.w,o.h),c.fillStyle="#91633e",c.fillRect(r,n,o.w,10),c.fillStyle="#b38156",c.fillRect(r+1,n+1,o.w-2,2),c.fillStyle="#6b472b",c.fillRect(r,n+9,o.w,1),c.fillStyle="#4e3221";for(let d=r+4;d<r+o.w-4;d+=18)c.fillRect(d,n+12,14,o.h-14);c.fillStyle="#26150c",c.fillRect(r,n+o.h-2,o.w,2),c.fillStyle="#2b2528",c.fillRect(r+6,n+2,11,6),c.fillStyle="#8ab4c9",c.fillRect(r+8,n+3,7,2),c.fillStyle="#1c2024",c.fillRect(r+23,n+3,5,5),c.fillStyle="#5cb85c",c.fillRect(r+24,n+4,3,2),c.fillStyle="#42678a",c.fillRect(r+o.w-15,n+3,10,5),c.fillStyle="#e8dfc8",c.fillRect(r+o.w-14,n+4,8,3)}let ae={name:"",canvas:null,w:0,h:0};function un(o){let r="bold 10px 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";if(ae.name!==o){c.font=r;let b=Math.ceil(c.measureText(o).width)+4,v=13,x=document.createElement("canvas");x.width=b,x.height=v;let C=x.getContext("2d");C.font=r,C.textBaseline="middle",C.fillStyle="#bfb28f",C.fillText(o,2,v/2+1);let T=C.getImageData(0,0,b,v),N=T.data;for(let L=0;L<N.length;L+=4)N[L+3]>100?(N[L]=191,N[L+1]=178,N[L+2]=143,N[L+3]=255):N[L+3]=0;C.putImageData(T,0,0),ae.name=o,ae.canvas=x,ae.w=b,ae.h=v}let n=ae.w+8,d=ae.h+6,p=17,g=11;c.fillStyle="rgba(0, 0, 0, 0.45)",c.fillRect(p+2,g+2,n,d),c.fillStyle="#2a1c13",c.fillRect(p,g,n,d),c.fillStyle="#8a6240",c.fillRect(p,g,n,1),c.fillRect(p,g+d-1,n,1),c.fillRect(p,g,1,d),c.fillRect(p+n-1,g,1,d),c.fillStyle="#4e3221",c.fillRect(p+1,g+1,n-2,1),c.drawImage(ae.canvas,p+4,g+3)}function fn(o){let r=Math.round(E.x),n=Math.round(E.y),d=E.dir==="right",p=E.state==="walk",g=E.state==="nap",b=Math.round(Math.sin(o*5)*1);if(c.fillStyle="rgba(0,0,0,0.32)",c.fillRect(r-5,n-1,10,2),g){c.fillStyle="#d98236",c.fillRect(r-4,n-4,8,4),c.fillStyle="#a85a1e",c.fillRect(r-3,n-4,2,1),c.fillRect(r+1,n-4,2,1),c.fillStyle="#f4e1c1",c.fillRect(r-1,n-2,3,1),c.fillStyle="#d98236",c.fillRect(r+(d?2:-4),n-5,1,1),c.fillRect(r+(d?4:-2),n-5,1,1);let v=Math.floor(o*1.5)%3;c.fillStyle="rgba(255,255,255,0.7)",c.fillRect(r+3,n-8-v*2,2,1),c.fillRect(r+5,n-9-v*2,1,1)}else{c.fillStyle="#c46e27";let v=d?r-5:r+4;c.fillRect(v,n-4+b,1,3),c.fillRect(v+(d?-1:1),n-5+b,1,2);let x=p&&Math.floor(E.animTime)%2===1?1:0;c.fillStyle="#f4e1c1",c.fillRect(r-3,n-2+x,1,2),c.fillRect(r+2,n-2-x,1,2),c.fillStyle="#d98236",c.fillRect(r-4,n-5,8,3),c.fillStyle="#a85a1e",c.fillRect(r-2,n-5,1,2),c.fillRect(r+1,n-5,1,2);let C=d?r+1:r-5;c.fillStyle="#d98236",c.fillRect(C,n-7,4,3),c.fillRect(C,n-8,1,1),c.fillRect(C+3,n-8,1,1),c.fillStyle="#1c1614",c.fillRect(d?C+3:C,n-6,1,1)}}function mn(){let o=Math.round(P.x),r=Math.round(P.y),n=P.bowTimer>0?3:0;c.fillStyle="rgba(0,0,0,0.35)",c.fillRect(o-4,r,8,3),c.fillStyle="#f2cfb3",c.fillRect(o-2,r-3,1,2),c.fillRect(o+1,r-3,1,2),c.fillStyle="#3a232b",c.fillRect(o-2,r-1,2,1),c.fillRect(o+1,r-1,2,1),c.fillStyle="#7a2c40",c.fillRect(o-4,r-5+n,8,3),c.fillStyle="#91364d",c.fillRect(o-3,r-6+n,6,1),c.fillStyle="#b8546a",c.fillRect(o-3,r-10+n,6,4),c.fillStyle="#fff6f0",c.fillRect(o-2,r-9+n,4,3),c.fillStyle="#f29cb0",c.fillRect(o-1,r-10+n,2,1),c.fillStyle="#f5d8c1",c.fillRect(o-3,r-15+n,6,5),c.fillStyle="#f0a6ab",c.fillRect(o-2,r-12+n,1,1),c.fillRect(o+1,r-12+n,1,1),c.fillStyle="#2b1d1b",c.fillRect(o-4,r-16+n,8,3),c.fillRect(o-4,r-13+n,1,6),c.fillRect(o+3,r-13+n,1,6),c.fillRect(o-3,r-15+n,1,2),c.fillStyle="#f28da3",c.fillRect(o+2,r-16+n,2,2)}function gn(o,r){let n=Math.round(o.x),d=Math.round(o.y),p=o.state==="walk"||o.state==="to_stool",g=o.state==="eating",b=p?Math.floor(o.animTime)%2:0,v=p&&b===1?-1:0,x=g&&Math.sin(o.animTime*2)>.25?1:0;c.fillStyle="rgba(0, 0, 0, 0.35)",c.fillRect(n-4,d-1,8,g?2:3),c.fillStyle=o.pants,g?c.fillRect(n-3,d-3,6,2):p&&b===1?(c.fillRect(n-3,d-3,2,3),c.fillRect(n+1,d-2,2,2)):(c.fillRect(n-3,d-2,2,2),c.fillRect(n+1,d-2,2,2));let C=g?-2:0;c.fillStyle=o.shirt,c.fillRect(n-4,d-8+v+C,8,6),c.fillStyle="rgba(0,0,0,0.22)",c.fillRect(n-4,d-3+v+C,8,1),c.fillRect(n-4,d-8+v+C,1,5),c.fillRect(n+3,d-8+v+C,1,5),c.fillStyle=o.skin,c.fillRect(n-4,d-14+v+C+x,8,6),c.fillStyle=o.hair;let T=d-15+v+C+x;if(o.dir==="up"?c.fillRect(n-4,T,8,6):o.dir==="down"?(c.fillRect(n-4,T,8,3),c.fillRect(n-4,T+3,1,2),c.fillRect(n+3,T+3,1,2),c.fillStyle="#1c1614",c.fillRect(n-2,T+4,1,2),c.fillRect(n+1,T+4,1,2)):o.dir==="left"?(c.fillRect(n-4,T,8,3),c.fillRect(n+1,T+3,3,4),c.fillStyle="#1c1614",c.fillRect(n-3,T+4,1,2)):(c.fillRect(n-4,T,8,3),c.fillRect(n-4,T+3,3,4),c.fillStyle="#1c1614",c.fillRect(n+2,T+4,1,2)),o.id===Q){let L=Math.round(Math.sin(r*6)*1.5),Y=d-21+C+L;c.fillStyle="#18100c",c.fillRect(n-3,Y-2,6,4),c.fillStyle="#f2c94c",c.fillRect(n-2,Y-2,4,2),c.fillRect(n-1,Y,2,1),c.fillRect(n,Y+1,1,1)}}let V=[];function bn(o){for(let r=0;r<U.length;r++){let n=U[r],d=n.id===Q,p=n.state==="eating"?-2:0,g=d?n.y-24+p+Math.sin(o*6)*1.5:n.y-18+p,b=n.x/s*Ie,v=g/l*et,x=!!(i?.myId&&n.userId===i.myId);n.tagEl.style.display=n.tagEl.textContent?"block":"none",n.tagEl.className=x?d?"npc-tag me selected":"npc-tag me":d?"npc-tag selected":"npc-tag",n.tagEl.style.transform=`translate3d(${b.toFixed(1)}px, ${v.toFixed(1)}px, 0) translate(-50%, -100%)`}if(P.bowTimer>0){let r=P.x/s*Ie,n=(P.y-20)/l*et;P.bubbleEl.style.display="block",P.bubbleEl.style.transform=`translate3d(${r.toFixed(1)}px, ${n.toFixed(1)}px, 0) translate(-50%, -100%)`}else P.bubbleEl.style.display="none"}function yn(o){c.drawImage(Ve,0,0),e.club&&un(e.club),V.length=0;for(let r=0;r<Tt.length;r++){let n=Tt[r];V.push({sortY:n.y-1,type:"stool",obj:n}),V.push({sortY:n.bowlY+220,type:"bowl",obj:n})}for(let r=0;r<j.length;r++){let n=j[r];V.push({sortY:n.y+n.h-2,type:"table",obj:n})}V.push({sortY:B.y+B.h,type:"desk",obj:B});for(let r=0;r<U.length;r++){let n=U[r];V.push({sortY:n.y,type:"avatar",obj:n})}V.push({sortY:E.y,type:"cat",obj:E}),V.push({sortY:P.y,type:"staff",obj:P}),V.sort((r,n)=>r.sortY-n.sortY);for(let r=0;r<V.length;r++){let n=V[r];n.type==="stool"?cn(n.obj):n.type==="bowl"?dn(n.obj,o):n.type==="table"?hn(n.obj):n.type==="desk"?pn(n.obj):n.type==="cat"?fn(o):n.type==="staff"?mn():gn(n.obj,o)}c.save(),c.globalCompositeOperation="screen",c.drawImage(Xe,0,0),c.restore(),bn(o),vn()}let Mt=new Map;function vn(){for(let o=0;o<j.length;o++){let r=j[o],n=!!Sn(r),d=Mt.get(r.id);if(n&&!d&&(d=document.createElement("div"),d.className="table-light",I.appendChild(d),Mt.set(r.id,d)),!n){d&&(d.remove(),Mt.delete(r.id));continue}let p=r.w*Ie/s,g=(r.h-2)*Ie/s;d.style.left=`${((r.x+r.w/2)/s*100).toFixed(2)}%`,d.style.top=`${((r.y+(r.h-2)/2)/l*100).toFixed(2)}%`,d.style.width=`${p.toFixed(1)}px`,d.style.height=`${g.toFixed(1)}px`}}let Ce=t.getElementById("viewport"),Ie=s,et=l;function tt(){return document.fullscreenElement===Ce||t.fullscreenElement===Ce}function xn(){let o=_.getBoundingClientRect();if(!tt())return o;let r=Math.min(o.width/s,o.height/l),n=s*r,d=l*r;return{left:o.left+(o.width-n)/2,top:o.top+(o.height-d)/2,width:n,height:d}}function oe(){if(tt()){let g=window.innerWidth,b=window.innerHeight,v=Math.min(g/s,b/l),x=Math.floor(s*v),C=Math.floor(l*v);Ie=x,et=C,_.width=s,_.height=l,_.style.width=`${g}px`,_.style.height=`${b}px`,M.style.width=`${x}px`,M.style.height=`${C}px`,I.style.width=`${x}px`,I.style.height=`${C}px`,H.style.width=`${x}px`,H.style.height=`${C}px`,c.imageSmoothingEnabled=!1,ne&&Lt(ne);return}let o=Ce.clientWidth||e.clientWidth||window.innerWidth,r;if(e.hasAttribute("fill"))r=Ce.clientHeight||e.clientHeight;else{let g=e.getBoundingClientRect().top,b=parseFloat(getComputedStyle(document.body).paddingBottom)||0;r=Math.max(0,window.innerHeight-g-b)}let n=Math.min(o/s,r/l),d=Math.floor(s*n),p=Math.floor(l*n);Ie=d,et=p,_.width=s,_.height=l,_.style.width=`${d}px`,_.style.height=`${p}px`,M.style.width=`${d}px`,M.style.height=`${p}px`,I.style.width=`${d}px`,I.style.height=`${p}px`,H.style.width=`${d}px`,H.style.height=`${p}px`,c.imageSmoothingEnabled=!1,ne&&Lt(ne)}let Yi=new ResizeObserver(oe);Yi.observe(e),window.addEventListener("resize",oe),document.addEventListener("fullscreenchange",oe),t.addEventListener("fullscreenchange",oe),oe();function wn(o,r){let n=xn(),d=(o-n.left)/n.width*s,p=(r-n.top)/n.height*l,g=null,b=14;for(let x=0;x<U.length;x++){let C=U[x],T=d-C.x,N=p-(C.y-7),L=Math.hypot(T,N);L<b&&(b=L,g=C)}if(g){he(g);return}if(Math.hypot(d-E.x,p-(E.y-4))<10){document.dispatchEvent(new CustomEvent("hall-cat-feed",{bubbles:!0,composed:!0}));return}if(Math.hypot(d-P.x,p-(P.y-8))<12){P.cooldown<=0&&Di();return}if(d>=B.x&&d<=B.x+B.w&&p>=B.y&&p<=B.y+B.h){window.location.pathname.endsWith("/snes.html")||window.location.pathname.endsWith("/map/snes")||(window.location.href="/map/snes");return}let v=j.find(x=>d>=x.x&&d<=x.x+x.w&&p>=x.y&&p<=x.y+x.h);if(v){let x=Pt(v);if(x.length===1){pe(),Wi(x[0]);return}if(x.length>1){he(null),kn(v);return}pe(),he(null),Q=null,we.textContent="\uB85C\uBE44",D.hidden=!0,G.hidden=!1,X.classList.add("visible");return}pe(),he(null),_n(d,p)}function Wi(o){i.dispatchEvent(new CustomEvent("spectate",{detail:o,bubbles:!0,composed:!0}))}function Pt(o){let r=i?.myId,n=i?.state?.currentMatch?.tableId,d=Rt(),p=new Map;for(let b of U){if(!b.tableId||b.state==="leaving"||b.tableId===n)continue;let v=d.get(String(b.tableId));!v||v.id!==o.id||(p.has(b.tableId)||p.set(b.tableId,[]),p.get(b.tableId).push(b))}let g=[];for(let[b,v]of p){if(v.length<=1)continue;let x=v.find(T=>!T.isSpectator&&T.userId!==r);if(!x)continue;let C=v.filter(T=>!T.isSpectator&&T.userId!==r).map(T=>de(T.name)||T.userId||"?");g.push({tableId:b,ruleType:x.ruleType,options:x.options,names:C})}return g}function Sn(o){return Pt(o)[0]||null}function kn(o){ne=o,Gi()}function pe(){ne=null,se.classList.remove("visible"),ce.replaceChildren()}function Lt(o){let r=_.getBoundingClientRect(),n=Ce.getBoundingClientRect(),d=r.left-n.left+(o.x+o.w/2)/s*r.width,p=r.top-n.top+(o.y+o.h/2)/l*r.height;se.style.left=`${Math.round(d)}px`,se.style.top=`${Math.round(p)}px`}function Gi(){let o=ne;if(!o)return;let r=Pt(o);if(r.length===0){pe();return}ce.replaceChildren();for(let n of r){let d=document.createElement("button");d.type="button",d.className="spectate-choice",d.textContent=n.names.join(" vs ")||n.tableId,d.addEventListener("click",()=>{pe(),Wi(n)}),ce.appendChild(d)}Lt(o),se.classList.add("visible")}function _n(o,r){let n=i?.myId,d=U.find(p=>p.userId===n);d&&(Pe(d),d.commanded=!0,d.tx=Math.min(u-8,Math.max(f+8,o)),d.ty=Math.min(y-6,Math.max(h+8,r)),d.desiredFace=null,d.state="walk",d.timer=60)}let Ji=o=>{o.preventDefault(),wn(o.clientX,o.clientY)};_.addEventListener("pointerdown",Ji);function qi(){let o=t.exitFullscreen?t.exitFullscreen():document.exitFullscreen();Promise.resolve(o).catch(()=>{})}let Ki=()=>{if(tt()){qi();return}Ce.requestFullscreen().catch(()=>{})};_.addEventListener("dblclick",Ki);let Vi=o=>{o.key==="Escape"&&tt()&&qi()};document.addEventListener("keydown",Vi);let Xi=()=>pe();Ti.addEventListener("click",Xi);let Nt=0,Ut=0,Qi=!1;function Zi(o){if(Qi)return;let r=Math.min((o-Nt)/1e3||.016,.05);Nt=o,ln(r),yn(o/1e3),Ut=requestAnimationFrame(Zi)}return Nt=performance.now(),Ut=requestAnimationFrame(Zi),()=>{Qi=!0,cancelAnimationFrame(Ut),Yi.disconnect(),window.removeEventListener("resize",oe),document.removeEventListener("fullscreenchange",oe),t.removeEventListener("fullscreenchange",oe),_.removeEventListener("pointerdown",Ji),_.removeEventListener("dblclick",Ki),document.removeEventListener("keydown",Vi),Se.removeEventListener("click",Hi),Ti.removeEventListener("click",Xi),Le.remove(),pe()}}};customElements.define("snes-hall",Si);Ge("reveal");var Ct="reveal:collection",Ei="reveal:removed",qs="reveal:deck",K=[{id:"kids",label:"K-idols",title:"K-Pot Idol",mode:"k-idols",dataId:"challenge-data"},{id:"china",label:"\u7231\u8C46",title:"C-Pot Idol",mode:"aidou",dataId:"china-data"},{id:"taipei",label:"Taipei",title:"Taipei",mode:"taipei",dataId:"taipei-data"},{id:"cars",label:"SuperCars",title:"SuperCars",mode:"supercars",dataId:"cars-data"},{id:"pokemon",label:"Pokemon",title:"Pok\xE9pot",mode:"pokepot",dataId:"pokemon-data"},{id:"starwars",label:"Star Wars",title:"Star Wars",mode:"starwars",dataId:"starwars-data"},{id:"anime",label:"\u30A2\u30CB\u30E1",title:"\u30A2\u30CB\u30E1",mode:"anime",dataId:"anime-data"},{id:"manga",label:"\u6F2B\u753B",title:"\u6F2B\u753B",mode:"manga",dataId:"manga-data"},{id:"kfood",label:"\uC57C\uC2DD \uB300\uC794\uCE58",title:"\uC57C\uC2DD \uB300\uC794\uCE58",mode:"yasik",dataId:"kfood-data"},{id:"stars",label:"Stars",title:"Stars",mode:"stars",dataId:"vogue-data"}],It=K.reduce((a,e)=>a+_t(e.dataId).length,0)||20;function Ws(a){return a.toLowerCase().replace(/[()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48)}function Ks(a,e){let t=Ws(a);if(t)return t;try{let i=decodeURIComponent(e.split("/wiki/")[1]||"");return Ws(i.replace(/_/g," "))}catch{return""}}function _t(a="challenge-data"){let e=document.getElementById(a);return e?[...e.querySelectorAll("a[data-image]")].map(i=>{let s=i.textContent.trim(),l=i.getAttribute("data-image")||"",h=i.getAttribute("href")||"",f=Number.parseFloat(i.getAttribute("data-rating")||""),u=Number.isFinite(f)?Math.min(1,Math.max(0,f)):0;return{name:s,imageUrl:l.trim(),wikipediaUrl:h.trim(),rating:u,id:Ks(s,h),pokeType:i.getAttribute("data-type")||void 0,pokeNature:i.getAttribute("data-nature")||void 0}}).filter(i=>i.imageUrl):[]}function Na(a){return()=>{a|=0,a=a+1831565813|0;let e=Math.imul(a^a>>>15,1|a);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ua(a){let e=0;for(let t=0;t<a.length;t++)e=Math.imul(31,e)+a.charCodeAt(t)|0;return e>>>0}function ki(a){if(!a.length)return a;let e=a.length,t=a.map((s,l)=>{let h=(l+1)/e;return{...s,normRating:h,stars:Math.min(5,Math.max(1,Math.ceil(h*5)))}}),i=Na(Ua(a[0].imageUrl));for(let s=t.length-1;s>0;s--){let l=Math.floor(i()*(s+1));[t[s],t[l]]=[t[l],t[s]]}return t}function _i(){try{let a=localStorage.getItem(Ct);if(!a)return[];let e=JSON.parse(a);return Array.isArray(e)?e:[]}catch{return[]}}function Ci(a){try{localStorage.setItem(Ct,JSON.stringify(a.slice(0,It)))}catch(e){if(e&&e.name==="QuotaExceededError"){console.log("reveal: localStorage quota exceeded, evicting oldest");try{a.pop(),localStorage.setItem(Ct,JSON.stringify(a.slice(0,It)))}catch{console.log("reveal: still over quota after eviction")}}else console.log("reveal: saveCollection failed",e)}}function Oa(){try{localStorage.removeItem(Ct),localStorage.removeItem(Ei)}catch(a){console.log("reveal: clearCollection failed",a)}}function ja(){try{let a=localStorage.getItem(Ei);if(!a)return[];let e=JSON.parse(a);return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}catch{return[]}}function Gs(a){try{localStorage.setItem(Ei,JSON.stringify(a))}catch(e){console.log("reveal: saveRemovedIds failed",e)}}function za(){try{let a=localStorage.getItem(qs);return K.some(e=>e.id===a)?a:K[0].id}catch{return K[0].id}}function Ba(a){try{localStorage.setItem(qs,a)}catch(e){console.log("reveal: saveDeckId failed",e)}}function Da(){let a;try{a=new URLSearchParams(window.location.search).get("mode")}catch{return null}if(!a)return null;let e=a.trim().toLowerCase();return K.find(t=>t.mode===e)?.id??null}var Fa={normal:"#9fa19f",fire:"#e62829",water:"#2980ef",electric:"#fac000",grass:"#3fa129",ice:"#3dcef3",fighting:"#ff8000",poison:"#9141cb",ground:"#915121",flying:"#81b9ef",psychic:"#ef4179",bug:"#91a119",rock:"#afa981",ghost:"#704170",dragon:"#5060e1",dark:"#624d4e",steel:"#60a1b8",fairy:"#ef70ef"};function Js(a,e=42,t=22){let i=Number.parseInt(a.replace("#",""),16),s=(i>>16&255)/255,l=(i>>8&255)/255,h=(i&255)/255,f=Math.max(s,l,h),u=f-Math.min(s,l,h),y=0;u&&(f===s?y=((l-h)/u+6)%6:f===l?y=(h-s)/u+2:y=(s-l)/u+4,y*=60);let k=Math.min(1,u/.35);return`${y.toFixed(1)} ${(e*k).toFixed(1)}% ${t}%`}async function Ha(a,{targetEdge:e=180,type:t=""}={}){let i=new Image;i.crossOrigin="anonymous";let l=await new Promise((M,I)=>{i.onload=()=>M(i),i.onerror=()=>I(new Error("image load failed")),i.src=a}),h=Math.max(l.naturalWidth,l.naturalHeight);if(!h)throw new Error("zero size image");let f=Math.min(1,e/h),u=Math.max(1,Math.round(l.naturalWidth*f)),y=Math.max(1,Math.round(l.naturalHeight*f)),k=document.createElement("canvas");k.width=u,k.height=y;let w=k.getContext("2d");if(!w)throw new Error("no 2d context");w.imageSmoothingQuality="high";let _=Fa[t];if(_){let M=w.createRadialGradient(u/2,y/2,0,u/2,y/2,Math.hypot(u,y)/2);M.addColorStop(0,`hsl(${Js(_)})`),M.addColorStop(1,`hsl(${Js(_,32,8)})`),w.fillStyle=M,w.fillRect(0,0,u,y)}w.drawImage(l,0,0,u,y);let c;try{c=k.toDataURL("image/webp",.6),c.startsWith("data:image/webp")||(c=k.toDataURL("image/jpeg",.7))}catch(M){throw console.log("reveal: thumb toDataURL failed (taint?)",M),M}return c}function le(a){return a.id||Ks(a.name,a.wikipediaUrl||"")}var Ii=class extends O{static properties={_theme:{type:String,reflect:!0,attribute:"theme"},_flippedId:{state:!0},_sharingId:{state:!0},_sharedId:{state:!0},_completedIds:{state:!0},_removedIds:{state:!0},_collection:{state:!0},_challenges:{state:!0},_deckId:{state:!0}};static styles=[ye,J,R`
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
        margin: 0;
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
        align-items: baseline;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin: 0;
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
        padding: 2px;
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
      /* SNES hall below the cards, with the instructions panel slotted on
         its right. Laid out like the map page: the hall at 290x181 on the
         left, stacked on narrow screens. */
      .hall-row {
        display: flex;
        align-items: flex-start;
        gap: 2px;
      }
      .hall-row snes-hall {
        display: block;
        flex: 0 0 auto;
        align-self: flex-start;
        width: min(100%, 290px);
        height: auto;
        aspect-ratio: 480 / 300;
        border-radius: 4px;
      }
      .hall-row .manager-col {
        box-sizing: border-box;
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        min-width: 100px;

        /* Same height as the 290x181 hall; the instructions panel inside
           fills this box and scrolls its own text. */
        height: 11.328125rem;
        overflow: hidden;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
        border: 0;
      }
      @media (width <= 700px) {
        /* Hide the tagline on narrow screens to save vertical space. */
        .intro p {
          display: none;
        }
        .hall-row {
          flex-direction: column;
          align-items: center;
        }
        .hall-row snes-hall {
          align-self: stretch;
          width: 100%;
        }
        .hall-row .manager-col {
          flex: 0 0 auto;
          width: 100%;
        }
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
    `];constructor(){super(),this._theme=document.documentElement.getAttribute("theme")||"dark",this._flippedId=null,this._completedIds=new Set,this._removedIds=new Set,this._collection=[],this._challenges=[],this._deckId=K[0].id}connectedCallback(){super.connectedCallback();try{let e=localStorage.getItem("theme")||this._theme||"dark";this._theme=e,document.documentElement.setAttribute("theme",e),document.documentElement.style.colorScheme=e}catch{}this._deckId=Da()??za(),this._challenges=ki(_t(this._deck().dataId)),this._collection=_i(),this._completedIds=new Set(this._collection.map(e=>e.id)),this._removedIds=new Set(ja()),this._handleReturnParam().catch(e=>console.log("reveal: handleReturnParam error",e))}_deck(){return K.find(e=>e.id===this._deckId)??K[0]}_setDeck(e){let t=K.find(s=>s.id===e)??K[0];Ba(t.id);let i=new URLSearchParams(window.location.search);i.set("mode",t.mode),this._replaceQuery(i.toString()),(t.id!==this._deckId||!this._challenges.length)&&(this._deckId=t.id,this._challenges=ki(_t(t.dataId)),this._flippedId=null),this.requestUpdate()}_matchChallenge(e){for(let t of K){let i=t.id===this._deckId&&this._challenges.length?this._challenges:ki(_t(t.dataId)),s=i.find(l=>l.imageUrl===e)||i.find(l=>decodeURIComponent(l.imageUrl)===e);if(s)return{ch:s,deck:t}}return null}async _handleReturnParam(){let e=new URLSearchParams(window.location.search),t=e.get("image");if(!t)return;this._stripReturnParams();let i;try{i=decodeURIComponent(t)}catch{i=t}let s=this._matchChallenge(i);if(!s){console.log("reveal: ?image= did not match any challenge, ignoring",i.slice(0,120));return}s.deck.id!==this._deckId&&this._setDeck(s.deck.id);let l=s.ch,h=le(l),f=e.get("state")||"";if(this._completedIds.has(h)){console.log("reveal: already completed",h);let w=_i(),_=w.findIndex(c=>c.id===h);if(_>=0){let[c]=w.splice(_,1);c.completedAt=Date.now(),f&&(c.state=f,c.replayUrl=We({imageUrl:c.imageUrl,state:f})),w.unshift(c),Ci(w),this._collection=w,this.requestUpdate()}return}let u="";try{u=await Ha(l.imageUrl,{type:l.pokeType})}catch(w){console.log("reveal: thumb generation failed, card stays unsolved",w);return}let y={id:h,name:l.name,imageUrl:l.imageUrl,wikipediaUrl:l.wikipediaUrl,thumb:u,completedAt:Date.now(),state:f,replayUrl:We({imageUrl:l.imageUrl,state:f})},k=_i();if(k.unshift(y),k.length>It&&(k.length=It),Ci(k),this._collection=k,this._completedIds=new Set(k.map(w=>w.id)),this._removedIds.has(h)){let w=new Set(this._removedIds);w.delete(h),Gs([...w]),this._removedIds=w}this.requestUpdate()}_replaceQuery(e){history.replaceState(null,"",location.pathname+(e?`?${e}`:"")+location.hash)}_stripReturnParams(){let e=new URLSearchParams(window.location.search);!e.has("image")&&!e.has("state")||(e.delete("image"),e.delete("state"),this._replaceQuery(e.toString()))}_entryFor(e){let t=le(e);return this._collection.find(i=>i.id===t||i.imageUrl===e.imageUrl)}_replayUrlFor(e){return e?e.replayUrl||(e.state?We({imageUrl:e.imageUrl,state:e.state}):""):""}_onFlip(e){let t=le(e);this._flippedId=this._flippedId===t?null:t}_onPlay(e,t){e.stopPropagation();let i=Es({imageUrl:t.imageUrl,userId:A.clientId,userName:A.userName,lod:A.lod,flip:A.flip,rating:t.normRating??t.rating,stars:t.stars,card:t.name,custom:A.getCustom()});window.location.href=i}async _onShare(e,t){e.stopPropagation();let i=this._entryFor(t)?.state;if(!i)return;let s=le(t);this._sharingId=s;let l=await $s(We({state:i}));this._sharingId=null;let{outcome:h}=await Ts(l);h==="copied"&&(this._sharedId=s,setTimeout(()=>{this._sharedId=null},2e3))}_onReplay(e,t){e.stopPropagation();let i=this._replayUrlFor(this._entryFor(t));i&&window.open(i,"_blank","noopener")}_onResetClick(){let e=this._collection.length,t=this._removedIds.size;if(!e&&!t)return;let i=[];e&&i.push(`${e} revealed card${e===1?"":"s"}`),t&&i.push(`${t} deleted picture${t===1?"":"s"}`),window.confirm(`Reset deck? This clears ${i.join(" and ")}, setting every card back to unsolved.`)&&(Oa(),this._collection=[],this._completedIds=new Set,this._removedIds=new Set,this._flippedId=null,console.log("reveal: deck reset"),this.requestUpdate())}_onDelete(e,t){e.stopPropagation();let i=le(t),s=this._collection.filter(h=>h.id!==i);Ci(s),this._collection=s,this._completedIds=new Set(s.map(h=>h.id));let l=new Set(this._removedIds);l.add(i),Gs([...l]),this._removedIds=l,this._flippedId===i&&(this._flippedId=null),console.log("reveal: deleted",i),this.requestUpdate()}_renderCard(e,t){let i=le(e),s=!!t,l=this._flippedId===i,h=["card",s?"completed":"",l?"is-flipped":""].filter(Boolean).join(" "),f=s&&!!this._replayUrlFor(t),u=e.stars,y=e.pokeNature?e.pokeNature.split(" ")[0]:"",k=[e.pokeType,y].filter(Boolean),w=k.length?`${k.join(" ")} \u2014 `:"",_=s?`${e.name} \u2014 completed, tap for actions`:`Mystery picture \u2014 ${w}play to reveal, ${u} star rating, tap to flip`;return S`
      <button
        class="${h}"
        role="button"
        aria-label="${_}"
        aria-pressed="${l?"true":"false"}"
        title="${s?e.name:"Mystery picture"}"
        @click=${()=>this._onFlip(e)}
      >
        <div class="flip-inner">
          ${s?S`<div class="face face-front">
                  <img src="${t.thumb}" alt="" loading="lazy" />
                </div>`:S`<div class="face face-front">
                  <span class="q" aria-hidden="true">?</span>
                  <span
                    class="rating"
                    role="img"
                    aria-label="${u} out of 5 stars"
                    >${"\u2605".repeat(u)}</span
                  >
                  ${e.pokeType?S`<div class="poke-pills" aria-hidden="true">
                          <span class="type-pill" data-t="${e.pokeType}"
                            >${e.pokeType}</span
                          >
                          ${y?S`<span
                                  class="nature-pill"
                                  title="${e.pokeNature}"
                                  >${y}</span
                                >`:""}
                        </div>`:""}
                </div>`}
          <div class="face face-back">
            ${s?S`
                    <a
                      class="back-name"
                      href="${e.wikipediaUrl}"
                      target="_blank"
                      rel="noopener"
                      title="View ${e.name} on Wikipedia"
                      @click=${c=>c.stopPropagation()}
                      >${e.name}</a
                    >
                    <button
                      class="corner-btn corner-tr ${this._sharedId===i?"shared":""}"
                      type="button"
                      title="Share"
                      aria-label="Share ${e.name}"
                      ?disabled=${this._sharingId===i}
                      @click=${c=>this._onShare(c,e)}
                    >
                      ${this._sharedId===i?S`<span class="shared-tick" aria-hidden="true"
                              >✓</span
                            >`:S`<svg viewBox="0 0 24 24" aria-hidden="true">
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
                      @click=${c=>this._onDelete(c,e)}
                    >
                      ✕
                    </button>
                    <button
                      class="corner-btn corner-br"
                      type="button"
                      title="Replay"
                      aria-label="Replay ${e.name}"
                      ?disabled=${!f}
                      @click=${c=>this._onReplay(c,e)}
                    >
                      ▶
                    </button>
                  `:S`
                    <button
                      class="play-btn"
                      type="button"
                      aria-label="Play ${e.name}"
                      @click=${c=>this._onPlay(c,e)}
                    >
                      ▶ Play
                    </button>
                  `}
          </div>
        </div>
      </button>
    `}render(){let e=new Map(this._collection.map(s=>[s.id,s])),t=!!document.getElementById(this._deck().dataId),i=this._challenges.filter(s=>!this._removedIds.has(le(s)));return S`
      <div class="container">
        <lobby-session handoff>
          <app-topbar
            @theme-changed=${s=>{this._theme=s.detail}}
          ></app-topbar>
        </lobby-session>

        <section class="intro">
          <div class="intro-head">
            <h2>${this._deck().title}</h2>
            <p>
              Play billiards to uncover hidden pictures. Each successful pot
              reveals another part of the mystery image.
            </p>
          </div>
        </section>

        <section class="panel" aria-labelledby="collection-heading">
          <h2 id="collection-heading" hidden>Picture collection</h2>
          <div class="deck-footer">
            <div class="deck-switch" role="group" aria-label="Deck">
              ${K.map(s=>S`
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
            ${this._collection.length||this._removedIds.size?S`<button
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
            ${i.length?i.map(s=>{let l=le(s),h=e.get(l);return this._renderCard(s,h)}):S`<p style="color:var(--text-muted);font-size:0.78rem">
                    ${this._challenges.length?"No pictures left \u2014 press Reset deck to restore the wall.":t?"No pictures in this deck yet.":"Loading pictures\u2026"}
                  </p>`}
          </div>
        </section>

        <div class="hall-row">
          <snes-hall fill aria-describedby="hall-desc"></snes-hall>
          <div class="manager-col">
            <slot name="instructions"></slot>
          </div>
        </div>
        <p class="sr-only" lang="ko" id="hall-desc">
          실시간 온라인 당구장 – 다른 이용자들이 온라인 당구장에서 함께 게임을
          즐기는 모습을 확인해 보세요.
        </p>
      </div>
    `}};customElements.define("reveal-app",Ii);})();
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
