"use strict";(()=>{var ge=globalThis,be=ge.ShadowRoot&&(ge.ShadyCSS===void 0||ge.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tt=Symbol(),ts=new WeakMap,ne=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(be&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=ts.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&ts.set(t,e))}return e}toString(){return this.cssText}},ss=n=>new ne(typeof n=="string"?n:n+"",void 0,tt),b=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((s,i,a)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[a+1],n[0]);return new ne(t,n,tt)},is=(n,e)=>{if(be)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=ge.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,n.appendChild(s)}},st=be?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return ss(t)})(n):n;var{is:di,defineProperty:hi,getOwnPropertyDescriptor:pi,getOwnPropertyNames:ui,getOwnPropertySymbols:mi,getPrototypeOf:gi}=Object,fe=globalThis,ns=fe.trustedTypes,bi=ns?ns.emptyScript:"",fi=fe.reactiveElementPolyfillSupport,ae=(n,e)=>n,it={toAttribute(n,e){switch(e){case Boolean:n=n?bi:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},rs=(n,e)=>!di(n,e),as={attribute:!0,type:String,converter:it,reflect:!1,useDefault:!1,hasChanged:rs};Symbol.metadata??=Symbol("metadata"),fe.litPropertyMetadata??=new WeakMap;var A=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=as){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&hi(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:a}=pi(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:i,set(r){let c=i?.call(this);a?.call(this,r),this.requestUpdate(e,c,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??as}static _$Ei(){if(this.hasOwnProperty(ae("elementProperties")))return;let e=gi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ae("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ae("properties"))){let t=this.properties,s=[...ui(t),...mi(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(st(i))}else e!==void 0&&t.push(st(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return is(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let a=(s.converter?.toAttribute!==void 0?s.converter:it).toAttribute(t,s.type);this._$Em=e,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let a=s.getPropertyOptions(i),r=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:it;this._$Em=i;let c=r.fromAttribute(t,a.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(e,t,s,i=!1,a){if(e!==void 0){let r=this.constructor;if(i===!1&&(a=this[e]),s??=r.getPropertyOptions(e),!((s.hasChanged??rs)(a,t)||s.useDefault&&s.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:a},r){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),a!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,a]of s){let{wrapped:r}=a,c=this[i];r!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,a,c)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[ae("elementProperties")]=new Map,A[ae("finalized")]=new Map,fi?.({ReactiveElement:A}),(fe.reactiveElementVersions??=[]).push("2.1.2");var at=globalThis,os=n=>n,ye=at.trustedTypes,ls=ye?ye.createPolicy("lit-html",{createHTML:n=>n}):void 0,rt="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,ot="?"+P,yi=`<${ot}>`,B=document,oe=()=>B.createComment(""),le=n=>n===null||typeof n!="object"&&typeof n!="function",lt=Array.isArray,ms=n=>lt(n)||typeof n?.[Symbol.iterator]=="function",nt=`[ 	
\f\r]`,re=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,cs=/-->/g,ds=/>/g,O=RegExp(`>|${nt}(?:([^\\s"'>=/]+)(${nt}*=${nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),hs=/'/g,ps=/"/g,gs=/^(?:script|style|textarea|title)$/i,ct=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),o=ct(1),Bn=ct(2),zn=ct(3),T=Symbol.for("lit-noChange"),S=Symbol.for("lit-nothing"),us=new WeakMap,j=B.createTreeWalker(B,129);function bs(n,e){if(!lt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ls!==void 0?ls.createHTML(e):e}var fs=(n,e)=>{let t=n.length-1,s=[],i,a=e===2?"<svg>":e===3?"<math>":"",r=re;for(let c=0;c<t;c++){let l=n[c],d,u,h=-1,m=0;for(;m<l.length&&(r.lastIndex=m,u=r.exec(l),u!==null);)m=r.lastIndex,r===re?u[1]==="!--"?r=cs:u[1]!==void 0?r=ds:u[2]!==void 0?(gs.test(u[2])&&(i=RegExp("</"+u[2],"g")),r=O):u[3]!==void 0&&(r=O):r===O?u[0]===">"?(r=i??re,h=-1):u[1]===void 0?h=-2:(h=r.lastIndex-u[2].length,d=u[1],r=u[3]===void 0?O:u[3]==='"'?ps:hs):r===ps||r===hs?r=O:r===cs||r===ds?r=re:(r=O,i=void 0);let y=r===O&&n[c+1].startsWith("/>")?" ":"";a+=r===re?l+yi:h>=0?(s.push(d),l.slice(0,h)+rt+l.slice(h)+P+y):l+P+(h===-2?c:y)}return[bs(n,a+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},ce=class n{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let a=0,r=0,c=e.length-1,l=this.parts,[d,u]=fs(e,t);if(this.el=n.createElement(d,s),j.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=j.nextNode())!==null&&l.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(rt)){let m=u[r++],y=i.getAttribute(h).split(P),w=/([.?@])?(.*)/.exec(m);l.push({type:1,index:a,name:w[2],strings:y,ctor:w[1]==="."?_e:w[1]==="?"?we:w[1]==="@"?xe:D}),i.removeAttribute(h)}else h.startsWith(P)&&(l.push({type:6,index:a}),i.removeAttribute(h));if(gs.test(i.tagName)){let h=i.textContent.split(P),m=h.length-1;if(m>0){i.textContent=ye?ye.emptyScript:"";for(let y=0;y<m;y++)i.append(h[y],oe()),j.nextNode(),l.push({type:2,index:++a});i.append(h[m],oe())}}}else if(i.nodeType===8)if(i.data===ot)l.push({type:2,index:a});else{let h=-1;for(;(h=i.data.indexOf(P,h+1))!==-1;)l.push({type:7,index:a}),h+=P.length-1}a++}}static createElement(e,t){let s=B.createElement("template");return s.innerHTML=e,s}};function z(n,e,t=n,s){if(e===T)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,a=le(e)?void 0:e._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(n),i._$AT(n,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=z(n,i._$AS(n,e.values),i,s)),e}var ve=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??B).importNode(t,!0);j.currentNode=i;let a=j.nextNode(),r=0,c=0,l=s[0];for(;l!==void 0;){if(r===l.index){let d;l.type===2?d=new q(a,a.nextSibling,this,e):l.type===1?d=new l.ctor(a,l.name,l.strings,this,e):l.type===6&&(d=new Se(a,this,e)),this._$AV.push(d),l=s[++c]}r!==l?.index&&(a=j.nextNode(),r++)}return j.currentNode=B,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},q=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=z(this,e,t),le(e)?e===S||e==null||e===""?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==T&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ms(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&le(this._$AH)?this._$AA.nextSibling.data=e:this.T(B.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=ce.createElement(bs(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let a=new ve(i,this),r=a.u(this.options);a.p(t),this.T(r),this._$AH=a}}_$AC(e){let t=us.get(e.strings);return t===void 0&&us.set(e.strings,t=new ce(e)),t}k(e){lt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let a of e)i===t.length?t.push(s=new n(this.O(oe()),this.O(oe()),this,this.options)):s=t[i],s._$AI(a),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=os(e).nextSibling;os(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},D=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,a){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=a,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=S}_$AI(e,t=this,s,i){let a=this.strings,r=!1;if(a===void 0)e=z(this,e,t,0),r=!le(e)||e!==this._$AH&&e!==T,r&&(this._$AH=e);else{let c=e,l,d;for(e=a[0],l=0;l<a.length-1;l++)d=z(this,c[s+l],t,l),d===T&&(d=this._$AH[l]),r||=!le(d)||d!==this._$AH[l],d===S?e=S:e!==S&&(e+=(d??"")+a[l+1]),this._$AH[l]=d}r&&!i&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},_e=class extends D{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}},we=class extends D{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}},xe=class extends D{constructor(e,t,s,i,a){super(e,t,s,i,a),this.type=5}_$AI(e,t=this){if((e=z(this,e,t,0)??S)===T)return;let s=this._$AH,i=e===S&&s!==S||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,a=e!==S&&(s===S||i);i&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Se=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){z(this,e)}},ys={M:rt,P,A:ot,C:1,L:fs,R:ve,D:ms,V:z,I:q,H:D,N:we,U:xe,B:_e,F:Se},vi=at.litHtmlPolyfillSupport;vi?.(ce,q),(at.litHtmlVersions??=[]).push("3.3.2");var vs=(n,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let a=t?.renderBefore??null;s._$litPart$=i=new q(e.insertBefore(oe(),a),a,void 0,t??{})}return i._$AI(n),i};var dt=globalThis,v=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=vs(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return T}};v._$litElement$=!0,v.finalized=!0,dt.litElementHydrateSupport?.({LitElement:v});var _i=dt.litElementPolyfillSupport;_i?.({LitElement:v});(dt.litElementVersions??=[]).push("4.2.2");var Ie=1994,ke=n=>`v${Math.floor(n/100)}.${String(n%100).padStart(2,"0")}`,W="https://scoreboard-tailuge.vercel.app",H=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",de=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),V=de?`ws://${window.location.hostname}:80`:`wss://${H}`,_s=de?"./active.html":"https://billiards-network.onrender.com/active.html",I=de?"":"https://billiards-network.onrender.com",$=typeof window<"u"&&window.location.hostname.includes("vercel"),ws=`${V.replace(/^ws/,"http")}/health`;var Ce=250,ht=new Map;function Ee(n){if(!n)return Promise.resolve(null);let e=ht.get(n);if(e)return e;let t=fetch(`${I}/api/arena/${encodeURIComponent(n)}`).then(s=>s.json().then(i=>{if(!s.ok){let a=new Error(i.error||`Unable to load Arena (${s.status})`);throw a.status=s.status,a}return i})).finally(()=>ht.delete(n));return ht.set(n,t),t}var xs=n=>{let e=Math.floor((Date.now()-n)/1e3);if(e<60)return`${e}s ago`;let t=Math.floor(e/60);if(t<60)return`${t}m ago`;let s=Math.floor(t/60);return s<24?`${s}h ago`:`${Math.floor(s/24)}d ago`},Ss={connected:!1,users:[],challenges:{},currentMatch:null};function $s(n,e){let t={...n.challenges},s=i=>i.challengerId===e.myId?i.challengeeId:i.challengerId;switch(e.type){case"CONNECTED":return{...n,connected:e.payload};case"SETTLED":return{...n,settled:e.payload};case"USERS_UPDATE":return{...n,users:e.payload};case"CHALLENGE_SENT":return{...n,challenges:{...t,[e.payload.challengeeId]:{...e.payload,status:"pending"}}};case"CHALLENGE_MSG":{let i=e.payload,a=s(i);if(i.type==="offer"){if(n.currentMatch)return n;let r=t[i.challengerId];if(r&&r.challengerId===e.myId&&r.status==="pending"&&e.myId>i.challengerId)return n;(!t[i.challengerId]||t[i.challengerId].tableId!==i.tableId)&&(t[i.challengerId]={...i,status:"pending"})}else if(i.type==="accept"&&!n.currentMatch){let r=t[a];if(!r||r.tableId!==i.tableId)return n;let c=i.options||r.options,l=i.nextTurnId||r.nextTurnId,d=e.myId===i.challengerId,u=d?i.challengeeId:i.challengerId,h=d?i.custom||{}:r.custom||{},m=d?r.recipientName:r.challengerName;return delete t[a],{...n,challenges:t,currentMatch:{tableId:i.tableId,ruleType:i.ruleType,options:c,isFirst:l===i.challengerId||l===i.challengeeId?l===e.myId:i.challengerId===e.myId,opponentId:u,opponentName:m,opponentCustom:h}}}else i.type==="decline"?t[i.challengeeId]&&(t[i.challengeeId]={...t[i.challengeeId],status:"declined"}):i.type==="cancel"&&delete t[s(i)];return{...n,challenges:t}}case"CHALLENGE_DISMISS":return delete t[e.payload],{...n,challenges:t};default:return n}}function ut(n="",e="",t="",s={},i=void 0){let a={bot:{emoji:"\u{1F916}",title:"bot"},nineball:{emoji:"\u2468",title:"nineball"},eightball:{emoji:"\u{1F3B1}",title:"eightball"},snooker:{emoji:"\u{1F534}",title:"snooker"},threecushion:{emoji:"\u2462",title:"threecushion"},sagu:{emoji:"\u2463",title:"sagu"},reveal:{emoji:"\u{1F0A1}",title:"reveal"},snes:{emoji:"\u{1F454}",title:"snes"},libre:{emoji:"\u24C1",title:"libre"}},r=a[e],c=["5","6"].includes(String(s?.tableSize)),l=!!s?.freeaim,d=u=>{if(!c&&!l)return u;let h=u.emoji+(c?"\u{1F37C}":"")+(l?"\u2316":""),m=[c&&"mini",l&&"freeaim"].filter(Boolean).join(" ");return{emoji:h,title:m}};if(i)return{emoji:"\u2694\uFE0F",title:"arena"};if(t==="spectating")return{emoji:"\u{1F52D}",title:"spectator"};if(t==="playing")return d(r??{emoji:"\u{1F3AE}",title:"playing"});if(t==="available"&&e==="replay")return{emoji:"\u{1F440}",title:"replay"};if(r)return n.includes("veli")?d({emoji:"\u{1F393}",title:"study"}):n.includes("github")?d({emoji:r.emoji+"\u{1F419}",title:"github"}):n.includes("localhost")?d({emoji:r.emoji+"\u{1F3E0}",title:"localhost"}):d(r);if(e.includes("-bot")){let u=a[e.replace("-bot","")];if(u)return d({emoji:u.emoji+"\u{1F916}",title:"bot"})}if(e.includes("-exam")){let u=a[e.replace("-exam","")];if(u)return d({emoji:u.emoji+"\u{1F4DC}",title:"exam"})}if(e.includes("-speedrun")){let u=a[e.replace("-speedrun","")];if(u)return d({emoji:u.emoji+"\u{1F45F}",title:"speedrun"})}if(e.includes("-club")){let u=a[e.replace("-club","")];if(u)return d({emoji:u.emoji+"\u{1F9ED}",title:"club"})}if(e.includes("kmap"))return d({emoji:"\u{1F9ED}",title:"kmap"});if(e.includes("map")){let u=a[e.replace("map","").replace(/-$/,"")];return d({emoji:(u?u.emoji:"")+"\u{1F9ED}",title:"map"})}if(e.includes("eat")){let u=a[e.replace("eat","").replace(/-$/,"")];return d({emoji:(u?u.emoji:"")+"\u{1F35C}",title:"eat"})}return n.startsWith("/")||n.includes("workers")?{emoji:"\u{1F464}",title:"vercel"}:n.includes("github")?{emoji:"\u{1F419}",title:"github"}:n.includes("vercel")?{emoji:"\u{1F465}",title:"vercel"}:n.includes("localhost")?{emoji:"\u{1F3E0}",title:"localhost"}:a[e]??{emoji:"\u{1F3AE}",title:"external"}}var C=n=>{if(n==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!n)return{emoji:"\u{1F310}",title:""};let e=n.toUpperCase();return{emoji:[...e].map(s=>String.fromCodePoint(127397+s.charCodeAt(0))).join(""),title:e}},mt=de?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/",$e=(n,e)=>e?Object.entries(e).reduce((t,[s,i])=>t+`&${encodeURIComponent(s)}=${encodeURIComponent(i)}`,n):n,Is=(n,e,t)=>{for(let[s,i]of Object.entries(n)){let a=e?`${e}.${encodeURIComponent(s)}`:encodeURIComponent(s);i&&typeof i=="object"&&!Array.isArray(i)?Is(i,a,t):i!=null&&t.push(`${a}=${encodeURIComponent(i)}`)}return t},pt=(n,e,t)=>e&&typeof e=="object"?Is(e,t,[]).reduce((s,i)=>s+`&${i}`,n):n,ks=(n,e,t,s,i,a)=>{if(n.absolute)return n.url;let r=n.url?`${n.url}?userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${s}`:`${mt}?ruletype=${n.ruletype}&userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${s}`;return de&&(r+=`&lobbyUrl=${V}`),i&&(r+="&flip=true"),r=pt(r,a,"custom"),n.url?r:$e(r,n.options)},F=({tableId:n,userId:e,userName:t,ruleType:s,isFirst:i,options:a,localOptions:r,bot:c,lod:l,flip:d,custom:u,opponent:h})=>{let m=`${mt}?websocketserver=${V}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}`;return c||(m+=`&tableId=${n}`),i&&(m+="&first=true"),c&&(m+=`&bot=${encodeURIComponent(c)}`),l!==void 0&&(m+=`&lod=${l}`),d&&(m+="&flip=true"),m=$e(m,a),m=$e(m,r),m=pt(m,u,"custom"),h?.userId&&(m+=`&opponent.userId=${encodeURIComponent(h.userId)}&opponent.userName=${encodeURIComponent(h.userName||"")}`,m=pt(m,h.custom,"opponent.custom")),m},Cs=({tableId:n,userId:e,userName:t,ruleType:s,options:i})=>{let a=`${mt}?websocketserver=${V}&tableId=${n}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}&spectator=true`;return $e(a,i)};var ea=60*1e3,wi=0;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(wi=0)});var xi={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},he=n=>xi[n]??n,Si={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},$i={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},Ii=n=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${n}`},ki={"-club":"\u{1F9ED}","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},R=n=>{if(n==="reveal")return o`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,s]of Object.entries(ki))if(n.endsWith(t)){let i=n.slice(0,-t.length),a=$i[i];if(a)return o`<span title="${n}" aria-label="${n}"
          >${a}${s}</span
        >`}let e=Si[n];return e?o`<img
        src=${Ii(`${e}.png`)}
        alt="${n}"
        title="${n}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:o`🎱`},Te=(n,e={})=>o`<span title="${n}">
    ${R(n)}${e?.freeaim?"\u2316":""}${Number(e?.tableSize)<10?"\u{1F37C}":""}
  </span>`,Ae=n=>["\u{1F3C6}","\u{1F948}","\u{1F949}","\u{1F396}\uFE0F"][n]??"",Pe=n=>n?.freeaim?"\u2295":Object.values(n||{})[0],gt=(n,e,t)=>`${n}&userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}`;var bt=n=>{let e=Math.random().toString(36).slice(2,6);if(!n)return"a"+e;let t=n.slice(0,4),s=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+s+e},Ci=n=>/^a[0-9a-z]{4}$/.test(n),ft="anonUserId",Ei=n=>{try{return(sessionStorage.getItem(n)||"").trim()}catch{return""}},Es=(n,e)=>{try{e?sessionStorage.setItem(n,e):sessionStorage.removeItem(n)}catch{}},Ti={ko:"\uD55C"},vt=()=>{let[n,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=Ti[(n||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(a=>/^[A-Za-z]{2}$/.test(a))||n||"en").toUpperCase().slice(0,2)}`},Q=n=>(n||"").slice(0,4)==="Anon",yt=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),s=(e.get("userName")||"").trim();$&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let i=(localStorage.getItem("userId")||"").trim(),a=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,s||(this.userName=window.name.split("-")[0]);else{let c=s||a||"";if(c){let l=i.split("-")[0].slice(0,4)===c.slice(0,4);this.clientId=i.length>2&&!i.startsWith("user-")&&!Ci(i)&&l?i:bt(c),this.isForcedId=!1,Es(ft,""),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}else{let l=Ei(ft);this.clientId=l.length>2?l:bt(""),this.isForcedId=!1,this.clientId!==l&&Es(ft,this.clientId),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}}this.userName=s||this.userName||a||vt(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",r=>{if(r.key==="custom"){try{this.custom=JSON.parse(r.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():bt(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},p=new yt,K=class extends v{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),p.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),p.removeEventListener("change",this._storeListener)}};var _t=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],Ai={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C","Billiard hall manager":"\uB2F9\uAD6C\uC7A5 \uB9E4\uB2C8\uC800","Anonymous guest":"\uC775\uBA85 \uC190\uB2D8","Regular guest":"\uB2E8\uACE8 \uC190\uB2D8","Ramen sales":"\uB77C\uBA74 \uD310\uB9E4","Wi-Fi fee":"\uC640\uC774\uD30C\uC774 \uC0AC\uC6A9\uB8CC","Cat treats":"\uACE0\uC591\uC774 \uAC04\uC2DD","Total revenue":"\uB204\uC801 \uB9E4\uCD9C","Ramen +{amount}":"\u{1F35C} \uB77C\uBA74 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} \uC640\uC774\uD30C\uC774 -{amount}","Cat treats -{amount}":"\u{1F408} \uACE0\uC591\uC774 \uAC04\uC2DD -{amount}"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF","Billiard hall manager":"\u30D3\u30EA\u30E4\u30FC\u30C9\u5834\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC","Anonymous guest":"\u533F\u540D\u306E\u304A\u5BA2\u3055\u3093","Regular guest":"\u5E38\u9023\u306E\u304A\u5BA2\u3055\u3093","Ramen sales":"\u30E9\u30FC\u30E1\u30F3\u8CA9\u58F2","Wi-Fi fee":"Wi-Fi\u5229\u7528\u6599","Cat treats":"\u732B\u306E\u304A\u3084\u3064","Total revenue":"\u7D2F\u8A08\u58F2\u4E0A","Ramen +{amount}":"\u{1F35C} \u30E9\u30FC\u30E1\u30F3 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} Wi-Fi -{amount}","Cat treats -{amount}":"\u{1F408} \u732B\u306E\u304A\u3084\u3064 -{amount}"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},Pi="locale",Li=["locale","selector_lang"];try{for(let n of Li)localStorage.removeItem(n)}catch{}var xt=n=>_t.some(e=>e.code===n);function Ni(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get(Pi)?.trim().toLowerCase()||void 0}function Mi(){if(typeof navigator>"u")return;let n=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of n){let t=String(e).toLowerCase().split("-")[0];if(xt(t))return t}}function Ri(){let n=Ni();return n?xt(n)?n:"en":Mi()??"en"}var wt=class{#e=Ri();#t=new Set;constructor(){this.#s()}get lang(){return this.#e}get languages(){return _t}t(e,t){let s=Ai[this.#e]?.[e]??e;if(t)for(let[i,a]of Object.entries(t))s=s.replaceAll(`{${i}}`,String(a));return s}set(e){if(!(!xt(e)||e===this.#e)){this.#e=e,this.#s();for(let t of this.#t)t(e)}}onChange(e){return this.#t.add(e),()=>this.#t.delete(e)}#s(){if(typeof document>"u")return;let{htmlLang:e}=_t.find(t=>t.code===this.#e)??{};document.documentElement.lang=e??this.#e}},g=new wt,_=class extends K{connectedCallback(){super.connectedCallback(),this._i18nUnsub=g.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var Ui=670,Le=b`(max-width: ${Ui}px)`,L=b`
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
`,la=b`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,x=b`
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
`,Ts=b`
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
  @media ${Le} {
    .expand-toggle {
      visibility: hidden;
      pointer-events: none;
    }
  }
`,As=b`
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
`,Ps=b`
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
`,X=b`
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
`,Ne=b`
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
`,Ls=b`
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
`,Ns=b`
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
`,Ms=b`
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
  @media ${Le} {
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
  @media ${Le} {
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
`,Rs=b`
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
`,Us=[L,b`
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

    @media ${Le} {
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
  `];function pe(n){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${I}/api/usage/${n}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var G=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),Z=n=>new Map([...n].map(([e,t])=>[t,e])),Os=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),Oi=Z(Os),ji=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),Bi=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),js=new Map([["presence","p"],["challenge","c"],["chat","m"]]),zi=Z(js),Bs=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),Di=new Map([...Bs].map(([n,e])=>[n,Z(e)])),St=new Map([["sagu-eat","E"]]),zs=Z(St),Ds=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),Hi=Z(Ds),Hs=new Map([["tableId","T"],["ruleType","r"]]),Fi=Z(Hs);function Gi(n,e){return Object.fromEntries(Object.entries(n).map(([t,s])=>[e.get(t)??t,s]))}function Fs(n,e){return G(n)?Gi(n,e):n}function Me(n,e){return typeof n=="string"?e.get(n)??n:n}function Ji(n){return G(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>{let s=Hs.get(e)??e;return[s,s==="r"?Me(t,St):t]})):n}function Yi(n){return G(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>{let s=e==="r"?Me(t,zs):t;return[Fi.get(e)??e,s]})):n}function $t(n){let e=typeof n.messageType=="string"?n.messageType:void 0,t=e!==void 0?Bs.get(e):void 0,s=Object.fromEntries(Object.entries(n).map(([i,a])=>{let r=ji.get(i)??Os.get(i)??i,c=a;return i==="meta"?c=Fs(a,Ds):i==="seek"?c=Ji(a):i==="messageType"?c=js.get(a)??a:i==="type"?c=t?.get(a)??a:i==="ruleType"&&(c=Me(a,St)),[r,c]}));return JSON.stringify(s)}function Re(n){if(!G(n))return n;let e=n.m,t=typeof e=="string"?zi.get(e)??e:n.messageType,s=typeof t=="string"?Bi.get(t):void 0,i=typeof t=="string"?Di.get(t):void 0;return Object.fromEntries(Object.entries(n).map(([a,r])=>{let c=s?.get(a)??Oi.get(a)??a,l=r;return a==="meta"?l=Fs(r,Hi):a==="s"?l=Yi(r):a==="m"?l=typeof e=="string"?t:r:a==="t"?l=i?.get(r)??r:a==="r"&&(l=Me(r,zs)),[c,l]}))}function qi(n){let e=/^(\d+):(\d+)$/.exec(n);if(e)return Number(e[1])*1e3+Number(e[2])*10}function It(n,e=!1,t){let s;try{s=JSON.parse(n)}catch{return n}if(!G(s))return n;e&&s.m===void 0&&s.messageType===void 0&&(s={...s,messageType:"presence"});let i=Re(s);if(t!==void 0&&G(i)&&G(i.meta)){let a=qi(t);a!==void 0&&i.meta.ts===void 0&&(i={...i,meta:{...i.meta,ts:a}})}return JSON.stringify(i)}var ee={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:n=>`/publish/table/${n}`,TABLE_SUBSCRIBE:n=>`/subscribe/table/${n}`},Gs="ws+meta.nchan";function Wi(n,e){return{messageType:"presence",type:"join",userId:n,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function Vi(n){let e=[];for(let t=0;t+1<n.length;t+=2)e.push(Wi(String(n[t+1]),String(n[t]??"")));return e}var Ue=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let s=window.location.protocol;this.server=`${s}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,s={}){let i=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let a=$t(t),r=new AbortController,c=setTimeout(()=>r.abort(),2e4),l;try{l=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:a,keepalive:s.keepalive,signal:r.signal})}finally{clearTimeout(c)}if(!l.ok)throw new Error(`Publish failed: ${l.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>It(e,!1,t))}async publishPresence(e,t){return this.publish(ee.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=$t({...e,messageType:"presence"}),s=new AbortController,i=setTimeout(()=>s.abort(),2e4),a;try{a=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:s.signal})}finally{clearTimeout(i)}if(!a.ok)throw new Error(`Presence heartbeat failed: ${a.status}`)}async publishChallenge(e,t){return this.publish(ee.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(ee.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,s,i){return this.publish(ee.TABLE_PUBLISH(e),{...t,senderId:s},i)}async fetchPresenceSnapshot(e){let t=new AbortController,s=setTimeout(()=>t.abort(),3e3);try{let i=[];e&&i.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&i.push("s=1");let a=i.length>0?`?${i.join("&")}`:"",r=await fetch(this.getHttpUrl(`/api/online/presence${a}`),{cache:"no-store",signal:t.signal});if(!r.ok)throw new Error(`Snapshot failed: ${r.status}`);let c=await r.json();return{users:Array.isArray(c.names)?Vi(c.names):c.users.map(Re),challenges:(c.challenges??[]).map(Re)}}finally{clearTimeout(s)}}subscribePresence(e,t){let s=`uid=${encodeURIComponent(e)}`,i=typeof document<"u"?document.referrer:"";i&&(s+=`&ref=${encodeURIComponent(i.split(/[?#]/)[0])}`);let a=`${ee.PRESENCE_SUBSCRIBE}?${s}`;return this.subscribe(a,t,{assumePresence:!0})}subscribeTable(e,t,s,i){let a=`${ee.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return i?.isSpectator&&(a+="&spectator=1"),this.subscribe(a,s,{wsMeta:!0})}subscribe(e,t,s){let i=this.getWsUrl(e),a=()=>new Date().toISOString().slice(11,23),r=null,c=!1,l=0,d=8e3,u=6e4,h=null,m=!0,y,w=2e4,f=null,E={stop:()=>{c=!0,h&&(clearTimeout(h),h=null),f&&(clearTimeout(f),f=null),r&&(r.close(),r=null)},ready:null,get lastEventId(){return y}},k;E.ready=new Promise(J=>{k=J});let Zt=()=>{if(c)return;if(r&&r.readyState<=WebSocket.OPEN){k();return}let J=s?.wsMeta&&!m&&y?y:void 0;J&&console.log(`reconnecting at ${J}`);let es=J?Qi(i,J):i,N=s?.wsMeta?new globalThis.WebSocket(es,Gs):new globalThis.WebSocket(es);r=N,f&&clearTimeout(f),f=setTimeout(()=>{console.warn(`[NchanClient ${a()}] Connection to ${i} timed out after ${w}ms, forcing reconnect`),r?.close()},w),f.unref?.(),N.onmessage=Y=>{let M=Y.data,Xe;if(s?.wsMeta&&N.protocol===Gs){let Ze=M.indexOf(`

`);if(Ze!==-1){let et=Ki(M.slice(0,Ze),"id");et&&(y=et,Xe=et),M=M.slice(Ze+2)}}this.record(M,Xe),t(It(M,s?.assumePresence===!0,Xe))},N.onopen=()=>{let Y=!m;m=!1,l=0,h&&(clearTimeout(h),h=null),f&&(clearTimeout(f),f=null),k(),Y&&E.onReconnect&&E.onReconnect()},N.onclose=Y=>{if(f&&(clearTimeout(f),f=null),!c){if(l>=10){console.error(`[NchanClient ${a()}] Max reconnect attempts reached for ${i}, giving up`);return}let M=Math.min(Math.pow(2,l)*d,u);l++,h=setTimeout(Zt,M),h.unref?.()}},N.onerror=Y=>{console.error(`[NchanClient ${a()}] WebSocket error on ${i}:`,Y),N.onerror=null,N.close()}};return Zt(),E}};function Ki(n,e){for(let t of n.split(`
`)){let s=t.indexOf(":");if(s===-1||t.slice(0,s).trim()!==e)continue;let i=t.slice(s+1).trim();if(i)return i}}function Qi(n,e){let t=n.includes("?")?"&":"?";return`${n}${t}last_event_id=${encodeURIComponent(e)}`}function Js(n){return n.type==="table:leave"&&!!n.data?.isSpectator}function Ys(n,e){return n.userId!==e&&!n.tableId&&!n.seek}function qs(n,e){return!!n.tableId&&!n.isSpectator&&n.tableId!==e}function Oe(n){return n.tableId?n.isSpectator?"spectating":"playing":"available"}function je(n){let e=new Map;for(let t of n)t.tableId&&(e.has(t.tableId)||e.set(t.tableId,{tableId:t.tableId,players:[],ruleType:t.ruleType}),e.get(t.tableId).players.push({id:t.userId,name:t.userName}));return Array.from(e.values())}function Be(n){if(!n||n.trim()==="")return null;try{return JSON.parse(n)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function Ws(){return Math.random().toString(36).slice(2,6)}var ze=class n{static dedupeChallenges(e){let t=new Set;for(let s of e)s.type!=="offer"&&t.add(n.interactionKey(s));return e.filter(s=>s.type!=="offer"?!0:!t.has(n.interactionKey(s)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function Xi(n,e){let t={...n,...e};for(let[s,i]of Object.entries(e))i===null&&delete t[s];return(n.meta||e.meta)&&(t.meta={...n.meta,...e.meta}),t}var De=class{constructor(e,t,s={}){this.nchan=e;this.currentUser=t;this.options=s;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=s.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,s=>{this.handleIncomingMessage(s)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(s=>{console.error("Failed to refresh presence on reconnect:",s)})},await this.subscription.ready;for(let s=1;;s++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(i){let a=Math.min(Math.pow(2,s)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${s}), retrying in ${a}ms:`,i),await new Promise(r=>setTimeout(r,a))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let s=new Set(this.unsettledChallengeMessages.map(i=>i.tableId));for(let i of e.challenges)s.has(i.tableId)||this.unsettledChallengeMessages.push(i)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let s of t)this.applyPresence(s);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(s=>[s.userId,{...s,meta:{...s.meta,ts:t,origin:s.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let s=t();s&&typeof s.catch=="function"&&s.catch(i=>console.error(`[Lobby] ${e} hook failed:`,i))}catch(s){console.error(`[Lobby] ${e} hook failed:`,s)}}async challenge(e,t,s,i,a){let r=Ws();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:r,options:s,nextTurnId:i,custom:a}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:r})),r}async acceptChallenge(e,t,s,i,a,r,c){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:a??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:s,options:i,nextTurnId:r,custom:c}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:s})),await this.updatePresence({tableId:s,ruleType:t,options:i})}async declineChallenge(e,t,s){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:s??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=Be(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let s=t?Xi(t,e):e,i=!t||this.hasMeaningfulChange(t,s);this.users.set(e.userId,s),i&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=ze.dedupeChallenges(this.unsettledChallengeMessages);for(let s of e)this.emitIfRelevant(s);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let s of t)s()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var He=class n{constructor(e,t,s,i,a=!1,r,c,l,d){this.nchan=e;this.tableId=t;this.userId=s;this.lobby=i;this.isSpectator=a;this.onClosed=l;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=d?.maxSize??1e3,this.initialRetryDelayMs=d?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=d?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(u=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(m=>m()),this.preJoinQueue.splice(0).forEach(m=>this.messageListeners.forEach(y=>y(m))),u()}}),r&&this.messageListeners.push(r),c&&this.bothJoinedListeners.push(c)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((s,i)=>{this.publishQueue.push({type:e,data:t,resolve:s,reject:i}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((s,i)=>{let a=r=>{if(this.isClosed){i(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>s()).catch(c=>{if(this.isClosed){i(c);return}let l=Math.min(Math.pow(2,r+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>a(r+1),l)})};a(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=Be(e);if(!t||!t.type)return;let s=t.meta?.msgId;if(typeof s=="string"){if(this.seenMsgIds.has(s))return;if(this.seenMsgIds.set(s,!0),this.seenMsgIds.size>n.MAX_SEEN_MSG_IDS){let i=this.seenMsgIds.keys().next().value;i!==void 0&&this.seenMsgIds.delete(i)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!Js(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let a=t.data?.id||t.senderId;a&&(this.seenIds.add(a),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&a!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(r=>r())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(i=>i(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let s=e.meta.ts;return typeof s!="number"?!1:s-t<n.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var Fe=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new Ue(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(i=>i.leave(e)));let s=[...this.activeTables];this.activeTables=[],await Promise.all(s.map(i=>i.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let s=(async()=>{try{let i=this.lobbyInstances.get(e.userId),a,r={...t,onReconnect:()=>{this.resumeSession(!0).catch(l=>console.error("Session resume failed after lobby reconnect:",l)),t?.onReconnect?.()},onLeave:()=>{let l=a??i;if(l){let d=this.activeLobbies.indexOf(l);d!==-1&&this.activeLobbies.splice(d,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),i)return i.currentUser=e,await i.join(),i.resumeHeartbeat(),this.activeLobbies.includes(i)||this.activeLobbies.push(i),i;let c=new De(this.nchan,e,r);return a=c,await c.join(),this.lobbyInstances.set(e.userId,c),this.activeLobbies.push(c),c}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,s),s}async leaveLobby(e){let t=this.activeLobbies.findIndex(s=>s.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,s){let i=s?.isSpectator??!1,a=this.tableKey(e,t,i),r=this.joiningTables.get(a);if(r)return r.promise;this.assertNoTableConflict(e,t,i);let c=this.activeTables.find(m=>m.tableId===e);if(c)return Promise.resolve(c);let l=i?void 0:this.activeLobbies.find(m=>m.currentUser.userId===t),d=new He(this.nchan,e,t,l,i,s?.onMessage,s?.onBothJoined,()=>this.removeActiveTable(d));this.activeTables.push(d);let u=d.join().catch(m=>{console.error(`Table ${e} join handshake failed:`,m)});l&&u.then(async()=>{if(!d.closed)try{await l.updatePresence({tableId:e})}catch(m){console.error("Failed to update presence after table join:",m)}});let h=Promise.resolve(d).finally(()=>{this.joiningTables.delete(a)});return this.joiningTables.set(a,{tableId:e,userId:t,isSpectator:i,promise:h}),h}tableKey(e,t,s){return`${e}|${t}|${s?"s":"p"}`}assertNoTableConflict(e,t,s){for(let i of this.joiningTables.values())if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already being joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`);for(let i of this.activeTables)if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,s){return this.joinTable(e,t,{...s,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(s=>this.joinLobby(s.user,s.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(s){console.error("Failed to refresh presence during session resume:",s)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var Ge=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),Zi={raceTo:"Race to",reds:"Reds",shotClock:"Shot clock",collaboration:"Collaboration",practice:"Practice"},Vs=(n,e)=>n?Object.entries(n).filter(([,t])=>!(typeof t=="boolean"&&t===!1)).map(([t,s])=>{if(t.startsWith("handicap_")){let a=t.slice(9),r=e&&a===e?"Your handicap":"Handicap";return typeof s=="boolean"?r:`${r}: ${s}`}let i=Zi[t]??t;return typeof s=="boolean"?i:`${i}: ${s}`}):[],kt=class extends _{static properties={challenge:{type:Object},sent:{type:Object},myId:{type:String}};static styles=[x,As,Ps];render(){return this.challenge?this._incoming(this.challenge):this.sent?this._sent(this.sent):o``}_incoming(e){let t={...e.options};if(Object.keys(t).some(i=>i.startsWith("handicap_"))){let i=localStorage.getItem(`handicap_${e.ruleType}`)||"15";t["handicap_"+this.myId]=i}let s=Vs(t,this.myId);return o` <div class="banner">
      <div class="details">
        ${R(e.ruleType)} ${g.t(he(e.ruleType))}
      </div>
      <strong
        >${g.t("Challenge from {name}",{name:e.challengerName})}</strong
      >
      <div class="details">${s.map(i=>o`<span>${i}</span>`)}</div>
      <div class="row">
        <button
          class="btn-accept"
          aria-label=${g.t("Accept challenge")}
          @click=${()=>Ge(this,"accept")}
        >
          ${g.t("Accept")}
        </button>
        <button
          class="btn-decline"
          aria-label=${g.t("Decline challenge")}
          @click=${()=>Ge(this,"decline")}
        >
          ${g.t("Decline")}
        </button>
      </div>
    </div>`}_sent(e){let t=e.status==="pending",s=Vs(e.options,this.myId);return o` <div class="banner ${e.status}">
      <div class="details">
        ${R(e.ruleType)} ${g.t(he(e.ruleType))}
      </div>
      ${s.length>0?o`<div class="details">${s.map(i=>o`<span>${i}</span>`)}</div>`:""}
      <strong
        >${t?g.t("Waiting for {name} to accept.",{name:e.recipientName}):g.t("{name} declined.",{name:e.recipientName})}</strong
      >
      <div class="row">
        ${t?o`<button
                class="btn-leave"
                @click=${()=>Ge(this,"cancel")}
              >
                ${g.t("Cancel")}
              </button>`:o`<button
                aria-label=${g.t("Dismiss")}
                @click=${()=>Ge(this,"dismiss")}
              >
                ✕
              </button>`}
      </div>
    </div>`}};customElements.define("challenge-banner",kt);var Je=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),Ct=class n extends _{static properties={userId:{type:String},userName:{type:String},_expanded:{state:!0},_handicap:{state:!0}};static styles=[x,X,Ne];static SECTIONS=[{key:"eightball",label:"Eight Ball",img:"assets/eightball.png",rules:[{id:"eightball",label:"Eight Ball",img:"assets/eightball.png"},{id:"eightball",label:"Eight Ball (Free Aim)",img:"assets/eightball.png",options:{freeaim:"true"}},{id:"eightball",label:"Eight Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"nineball",label:"Nine Ball",img:"assets/nineball.png",rules:[{id:"nineball",label:"Nine Ball",img:"assets/nineball.png"},{id:"nineball",label:"Nine Ball (Free Aim)",img:"assets/nineball.png",options:{freeaim:"true"}},{id:"nineball",label:"Nine Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"snooker",label:"Snooker",img:"assets/snooker.png",rules:[{id:"snooker",label:"3 reds",img:"assets/baby.png",options:{reds:"3",tableSize:"6"}},{id:"snooker",label:"6 reds",img:"assets/snooker.png",options:{reds:"6",tableSize:"12"}},{id:"snooker",label:"10 reds",img:"assets/snooker.png",options:{reds:"10",tableSize:"12"}},{id:"snooker",label:"15 reds",img:"assets/snooker.png",options:{reds:"15",tableSize:"12"}},{id:"snooker",label:"6 reds (Free Aim)",img:"assets/snooker.png",options:{freeaim:"true",reds:"6",tableSize:"12"}}]},{key:"threecushion",label:"Three Cushion",img:"assets/threecushion.png",rules:[{id:"threecushion",label:"Small Table (15)",img:"assets/baby.png",options:{raceTo:"15",collaboration:!0,shotClock:"60",tableSize:"5"}},{id:"threecushion",label:"Race to 7",img:"assets/threecushion.png",options:{raceTo:"7"}},{id:"threecushion",label:"Race to 25",img:"assets/threecushion.png",options:{raceTo:"25"}},{id:"threecushion",label:"Collaboration (15)",img:"assets/threecushion.png",options:{raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Race to 15 (Free Aim)",img:"assets/threecushion.png",options:{freeaim:"true",raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Traditional (10)",img:"assets/threecushion.png",options:{raceTo:"10",practice:!1,shotClock:"45"}},{id:"threecushion",label:"Handicap",img:"assets/threecushion.png",options:{handicap:!0}}]},{key:"sagu",label:"Sagu",img:"assets/sagu.png",rules:[{id:"sagu",label:"Small Table (5)",img:"assets/baby.png",options:{raceTo:"5",tableSize:"5"}},{id:"sagu",label:"Race to 5",img:"assets/sagu.png",options:{raceTo:"5"}},{id:"sagu",label:"Race to 11",img:"assets/sagu.png",options:{raceTo:"11"}},{id:"sagu",label:"Handicap",img:"assets/sagu.png",options:{handicap:!0}}]},{key:"libre",label:"Libre",img:"assets/libre.png",rules:[{id:"libre",label:"Small Table (11)",img:"assets/baby.png",options:{raceTo:"11",tableSize:"5"}},{id:"libre",label:"Race to 11",img:"assets/libre.png",options:{raceTo:"11",shotClock:"30"}},{id:"libre",label:"Race to 25",img:"assets/libre.png",options:{raceTo:"25",shotClock:"30"}},{id:"libre",label:"Free Aim (5)",img:"assets/baby.png",options:{freeaim:"true",raceTo:"5",tableSize:"5",shotClock:"20"}},{id:"libre",label:"Handicap",img:"assets/libre.png",options:{handicap:!0,shotClock:"30"}}]}];constructor(){super(),this._expanded=null,this._handicap=15}_loadHandicap(e){let t=localStorage.getItem(`handicap_${e}`);if(t!==null){let s=parseInt(t,10);if(!isNaN(s)&&s>=5&&s<=30){this._handicap=s;return}}this._handicap=15}_onHandicapChange(e){let t=parseInt(e.target.value,10);this._handicap=t,this._expanded&&localStorage.setItem(`handicap_${this._expanded}`,String(t))}_toggle(e){let t=this._expanded===e;this._expanded=t?null:e,t||n.SECTIONS.find(i=>i.key===e)?.rules.some(i=>i.options?.handicap===!0)&&this._loadHandicap(e)}render(){return this.userId?o` <div
      class="backdrop"
      @click=${e=>e.target===e.currentTarget&&Je(this,"cancel")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label=${g.t("Select game type")}
      >
        <h3>${g.t("Challenge {name}",{name:this.userName})}</h3>
        <div class="sections">
          ${n.SECTIONS.map(e=>o` <div class="section">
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
                  ${e.rules.map(t=>o` <button
                        class="rule btn-challenge"
                        @click=${()=>{let s=t.options?{...t.options}:{};s.handicap===!0&&(s.handicap=String(this._handicap)),Je(this,"confirm",{ruleType:t.id,options:s})}}
                      >
                        <span class="icon-wrap">
                          <img src=${t.img} alt=${g.t(t.label)} />
                          ${t.options&&t.options.handicap!==!0?o`<span class="badge">${Pe(t.options)}</span>`:""}
                        </span>
                        ${t.options?.handicap===!0?o`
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
                              `:o`${g.t(t.label)}`}
                      </button>`)}
                </div>
              </div>`)}
        </div>
        <button
          class="msg-btn"
          type="button"
          aria-label=${g.t("Send message")}
          @click=${()=>Je(this,"message")}
        >
          💬
        </button>
        <button class="cancel" @click=${()=>Je(this,"cancel")}>
          ${g.t("Cancel")}
        </button>
      </div>
    </div>`:o``}};customElements.define("challenge-modal",Ct);var Ye=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),en=/[.,!?;:)\]}'"»]+$/,tn=(n="")=>{let e=String(n),t=[],s=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,i=0,a;for(;(a=s.exec(e))!==null;){let r=a[0].replace(en,"");a.index>i&&t.push(e.slice(i,a.index)),t.push(o`<a
        href=${/^www\./i.test(r)?`https://${r}`:r}
        target="_blank"
        rel="noopener noreferrer"
        >${r}</a
      >`),t.push(e.slice(a.index+r.length,a.index+a[0].length)),i=a.index+a[0].length}return i<e.length&&t.push(e.slice(i)),t},Et=class extends v{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[x,X,b`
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
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let s=t.senderId,i=[...this._messages.get(s)??[],t];if(this._messages=new Map(this._messages).set(s,i),s!==this.targetId){let a=(this._unread.get(s)??0)+1;this._unread=new Map(this._unread).set(s,a),Ye(this,"unread-changed",{userId:s,count:a})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),Ye(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),s=t.value.trim();if(!s||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,s);let a={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:s},r=[...this._messages.get(this.targetId)??[],a];this._messages=new Map(this._messages).set(this.targetId,r),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let s=this.shadowRoot.querySelector("input");s&&s.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let s=this.shadowRoot.querySelector(".thread");s&&(s.scrollTop=s.scrollHeight)}}}render(){if(!this.targetId)return o``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return o` <div
      class="backdrop"
      @click=${s=>s.target===s.currentTarget&&Ye(this,"close")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chat with ${this.targetName}"
      >
        <h3>💬 ${this.targetName}</h3>
        <div class="thread">
          ${t.length===0?o`<div class="empty">No messages yet</div>`:t.map(s=>o`<div
                      class="msg ${s.senderId===e?"mine":"theirs"}"
                    >
                      ${tn(s.text)}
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
        <button class="cancel" @click=${()=>Ye(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",Et);var ue=[{userId:"bot-clawbreak",userName:"ClawBreak",isBot:!0,meta:{country:"BOT"}},{userId:"bot-thefarjaw",userName:"TheFarJaw",isBot:!0,meta:{country:"BOT"}}],Tt=class extends v{static properties={theme:{type:String,reflect:!0,attribute:"theme"},handoff:{type:Boolean},ruleType:{type:String,attribute:"rule-type"},noVersion:{type:Boolean,attribute:"no-version"}};static styles=[L,b`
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
    `];#e={...Ss,settled:!1};#t=null;#s;#n;#o;#l=null;#a=null;#p=new Map;#i=null;#u=null;#c=!1;constructor(){super(),this.#s=p.clientId,this.#n=p.userName;let e=new URLSearchParams(location.search),t=e.get("opponent.userId"),s=e.get("tournamentId")||e.get("arenaId")||e.get("arena");if(t&&!s){let a={},r=e.get("tableSize")||e.get("tablesize");r&&(a.tableSize=r);let c=e.get("raceTo")||e.get("raceto");c&&(a.raceTo=c);let l=e.get("shotClock")||e.get("shotclock");l&&(a.shotClock=l);let d=e.get("reds");d&&(a.reds=d);let u=e.get("freeaim");u&&(a.freeaim=u);let h=e.get("collaboration");h&&(a.collaboration=h);let m=e.get("practice");m&&(a.practice=m);let y=(e.get("acceptTableId")||"").trim(),w={opponentId:t,opponentName:e.get("opponent.userName")||t,ruleType:e.get("ruletype")||"nineball",nextTurnId:e.get("nextTurnId"),options:Object.keys(a).length>0?a:void 0};/^[\w-]{1,64}$/.test(y)?this.#u={...w,tableId:y}:this.#i=w;let f=new URL(location.href);f.searchParams.delete("opponent.userId"),f.searchParams.delete("opponent.userName");let E=[];for(let k of f.searchParams.keys())(k.startsWith("opponent.")||k.startsWith("custom."))&&E.push(k);for(let k of E)f.searchParams.delete(k);f.searchParams.delete("ruletype"),f.searchParams.delete("nextTurnId"),f.searchParams.delete("tableSize"),f.searchParams.delete("tablesize"),f.searchParams.delete("raceTo"),f.searchParams.delete("raceto"),f.searchParams.delete("shotClock"),f.searchParams.delete("shotclock"),f.searchParams.delete("reds"),f.searchParams.delete("freeaim"),f.searchParams.delete("collaboration"),f.searchParams.delete("practice"),f.searchParams.delete("acceptTableId"),history.replaceState(null,"",f)}let i=`https://${H}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(i=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`),this.#o=new Fe({baseUrl:i})}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onUserChanged=e=>{this.#s=e.detail.userId,this.#n=e.detail.userName,this.#t?this.#t.updatePresence({userId:this.#s,userName:this.#n}).catch(t=>console.error("Failed to update presence:",t)):this._connect().catch(t=>console.error("Lobby connect failed:",t))},document.addEventListener("user-name-changed",this._onUserChanged),this.addEventListener("challenge",this._onListChallenge),this.addEventListener("open-chat",this._onListChat),this.addEventListener("spectate",this._onListSpectate),this._connect().catch(e=>console.error("Lobby connect failed:",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("user-name-changed",this._onUserChanged),this.removeEventListener("challenge",this._onListChallenge),this.removeEventListener("open-chat",this._onListChat),this.removeEventListener("spectate",this._onListSpectate);try{this.#t?.leave(),this.#o?.stop()}catch{}}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_onListChallenge=e=>{this.openChallenge(e.detail)};_onListChat=e=>{this.openChat(e.detail)};_onListSpectate=e=>{let t=e.detail;window.location.href=Cs({tableId:t.tableId,userId:this.#s,userName:this.#n,ruleType:t.ruleType||"nineball",options:t.options})};openChallenge(e){let t=this.#h.find(s=>s.userId===e);this.#l={userId:e,userName:t?.userName??e},this.requestUpdate()}openChat(e){let t=this.#h.find(s=>s.userId===e);this.#a={userId:e,userName:t?.userName??e},this.requestUpdate()}dispatch(e){let t=this.#e.currentMatch;this.#e=$s(this.#e,{...e,myId:this.#s}),e.type==="CHALLENGE_MSG"&&this.#_(e.payload);let s=this.#e.currentMatch;s&&(!t||t.tableId!==s.tableId)&&this.#r("match-ready",{match:s,userId:this.#s,userName:this.#n,custom:this.localCustom}),this.#r("lobby-state",this.#e),this.requestUpdate()}#r(e,t){this.dispatchEvent?.(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#f(){if(!this.#i||!this.#e.connected)return;let e=this.#i.opponentId;!this.#d&&this.#e.users.some(t=>t.userId===e)&&this.#y(e,this.#i.ruleType,this.#i.options,this.#i.nextTurnId)}#v(){let e=this.#u;if(this.#u=null,!(!e||!this.#e.connected)){if(!this.#m.some(t=>t.userId===e.opponentId)){this.#i=e,this.#f();return}this.dispatch({type:"CHALLENGE_MSG",payload:{type:"offer",challengerId:e.opponentId,challengerName:e.opponentName,challengeeId:this.#s,ruleType:e.ruleType,tableId:e.tableId,options:e.options,nextTurnId:e.nextTurnId}}),this.#b(e.opponentId,e.nextTurnId).catch(t=>console.error("Handoff accept failed:",t))}}#_(e){if(this.#i&&(e.challengerId===this.#i.opponentId||e.challengeeId===this.#i.opponentId)&&(e.type==="decline"||e.type==="cancel")&&(this.#i=null),e.type==="offer"&&e.challengeeId===this.#s&&this.#i&&this.#i.opponentId===e.challengerId){let t=this.#i.nextTurnId;this.#i=null;let s=this.#d;s&&s.challengeeId===e.challengerId&&s.status==="pending"?this.#s<e.challengerId&&this.#b(e.challengerId,t).catch(i=>console.error("Simultaneous auto-accept failed:",i)):this.#b(e.challengerId,t).catch(i=>console.error("Auto-join accept failed:",i))}}get state(){return this.#e}get lobby(){return this.#t}get users(){return this.#e.users}get visibleUsers(){return this.#h}get myId(){return this.#s}get myName(){return this.#n}get pendingChats(){return this.#p}get#m(){return this.#e.users}get#g(){return Object.values(this.#e.challenges).find(e=>e.challengeeId===this.#s&&e.status==="pending")}get#d(){return Object.values(this.#e.challenges).find(e=>e.challengerId===this.#s)}get#h(){return[...this.#m,...ue]}get localCustom(){let e=p.getCustom();if(e.emoji===void 0||e.emoji===null){let t=this.#m.find(s=>s.userId===this.#s)?.meta?.country;if(t)return{...e,emoji:C(t).emoji}}return e}async _connect(){this.noVersion||this.#o.setVersion(ke(Ie)),this.#t=await this.#o.joinLobby({messageType:"presence",type:"join",userId:this.#s,userName:this.#n,...this.ruleType?{ruleType:this.ruleType}:{}},{onChallengeSent:()=>pe("createTable"),onChallengeAccepted:()=>pe("joinTable")}),this.#r("lobby-ready",{lobby:this.#t}),this.dispatch({type:"CONNECTED",payload:!0}),this.dispatch({type:"SETTLED",payload:!1}),this.#t.onUsersChange(e=>{this.dispatch({type:"USERS_UPDATE",payload:e}),this.#r("users-change",e)}),this.#t.onChat?.(e=>{if(this.#c||!e?.text||!this.handoff)return;let t=this.#m.find(s=>s.userId===e.senderId)?.userName||e.senderId;this.#a={userId:e.senderId,userName:t},this.requestUpdate()}),this.#t.onChallenge(e=>{e.options?.tournamentId||this.#c||(this.dispatch({type:"CHALLENGE_MSG",payload:e}),this.#t.settled&&e.type==="offer"&&e.challengeeId===this.#s&&document.hidden&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("Challenge received!",{body:`${e.challengerName} challenged you to ${e.ruleType}`,icon:"/assets/threecushion.png"}))}),this.#t.onSettled(async()=>{this.dispatch({type:"SETTLED",payload:!0}),this.#u?this.#v():this.#f(),await this.updateComplete,this.querySelector?.("online-users")?.autoExpandIfSupported?.()})}async#y(e,t,s,i){this.#i&&this.#i.opponentId===e||(this.#i=null);let r=this.#h.find(l=>l.userId===e);if(r?.isBot){this.#r("bot-challenge",{user:r,ruleType:t,options:s,userId:this.#s,userName:this.#n,custom:this.localCustom});return}let c=this.#t?await this.#t.challenge(e,t,s,i,this.localCustom):"test-"+Math.random().toString(36).slice(2,4);this.dispatch({type:"CHALLENGE_SENT",payload:{challengerId:this.#s,challengeeId:e,recipientName:r?.userName||e,ruleType:t,options:s,tableId:c,nextTurnId:i}})}async#w(){this.#i=null;let e=this.#d;e?.status==="pending"&&(this.#t&&await this.#t.cancelChallenge(e.challengeeId,e.ruleType),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId}))}async#b(e,t){let s=e?this.#e.challenges[e]:this.#g;if(!s)return;let i={...s.options};if(Object.keys(i).some(a=>a.startsWith("handicap_"))){let a=localStorage.getItem(`handicap_${s.ruleType}`)||"15";i["handicap_"+this.#s]=a}this.#t&&await this.#t.acceptChallenge(s.challengerId,s.ruleType,s.tableId,i,s.challengerName,t,this.localCustom),this.dispatch({type:"CHALLENGE_MSG",payload:{type:"accept",challengerId:s.challengerId,challengerName:s.challengerName,challengeeId:this.#s,ruleType:s.ruleType,tableId:s.tableId,options:i,nextTurnId:t,custom:this.localCustom}}),this.#i=null}#x(){let e=this.#g;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[s,i]of Object.entries(e.options??{}))t.searchParams.set(s,String(i));location.href=t.toString()}async#S(){this.#i=null;let e=this.#g;e&&(this.#t&&await this.#t.declineChallenge(e.challengerId,e.ruleType,e.challengerName),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengerId}))}#$(){this.#i=null;let e=this.#d;e&&this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId})}logInfo(){let e=[...this.#h].filter(t=>t.meta?.country!=="BOT").map(t=>{let{meta:s={},...i}=t,{ts:a,...r}=s;return{...i,meta:r}});console.log("=== USERS ==="),console.log(JSON.stringify(e,null,2)),console.log("=== MY INFO ==="),console.log(JSON.stringify({myId:this.#s,myName:this.#n})),console.log("=== NCHAN RECORDED MESSAGES ==="),console.log(this.#o.recordedMessages)}pausePresence(){this.#t?.pauseHeartbeat()}resumePresence(){this.#t?.resumeHeartbeat(),this.refreshPresence()}refreshPresence(){this.#t?.syncPresence({type:"heartbeat"}).catch(e=>console.error("lobby-session: refreshPresence failed",e))}pauseMessages(){this.#c=!0,this.#a=null,this.requestUpdate()}resumeMessages(){this.#c=!1,this.requestUpdate()}render(){let e=this.#l;return o`
      <slot></slot>
      <div class="overlay">
        <challenge-banner
          .challenge=${this.#g}
          .sent=${this.#d}
          myId=${this.#s}
          @accept=${()=>this.handoff?this.#x():this.#b()}
          @decline=${()=>this.#S()}
          @cancel=${()=>this.#w()}
          @dismiss=${()=>this.#$()}
        >
        </challenge-banner>
        <challenge-modal
          .userId=${e?.userId??null}
          .userName=${e?.userName??""}
          @confirm=${t=>{let s={...t.detail.options};s.handicap&&(s["handicap_"+this.#s]=s.handicap,delete s.handicap),this.#y(e.userId,t.detail.ruleType,s),this.#l=null}}
          @message=${()=>{this.#a={userId:e.userId,userName:e.userName},this.#l=null,this.requestUpdate()}}
          @cancel=${()=>{this.#l=null,this.requestUpdate()}}
        >
        </challenge-modal>
        <message-modal
          .lobby=${this.#t}
          .paused=${this.#c}
          .targetId=${this.#a?.userId??null}
          .targetName=${this.#a?.userName??""}
          @close=${()=>{this.#a=null,this.requestUpdate()}}
          @unread-changed=${t=>{this.#p=new Map(this.#p).set(t.detail.userId,t.detail.count),this.#r("chats-change",this.#p),this.requestUpdate()}}
        >
        </message-modal>
      </div>
    `}};customElements.define("lobby-session",Tt);var sn=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],Ks=n=>{let e=0,t=0;for(let s of n){let i=s.codePointAt(0),a=sn.find(([r,c])=>i>=r&&i<=c);a?t+=a[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},At=class extends _{static properties={_dotColor:{state:!0}};static styles=Ls;constructor(){super(),this._clientId=p.clientId,this._name=p.userName,this._dotColor=p.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||vt();this._name=t,p.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if($)return o``;let e=p.userName,t=Q(e),s=t?g.t("Click to change name"):void 0;return this.classList.toggle("anon",t),o` <div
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
        style="width: ${Ks(e)}"
        aria-label="Display name"
        @input=${i=>i.target.style.width=Ks(i.target.value)}
        @change=${i=>this._commit(i.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?o`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",At);var Qs="visits",nn=1e4,an=n=>{if(!Q(n))return 0;try{let e=Number(localStorage.getItem(Qs)||0)+1;return localStorage.setItem(Qs,String(e)),e}catch{return 0}},rn=n=>n>2&&n%3===0,Pt=class extends _{static properties={_hint:{state:!0}};static styles=b`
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
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!$&&!e.has("nohint")&&rn(an(p.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,nn)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?o`<div class="name-hint" role="status">
      ${g.t("Click to pick a nickname")}
    </div>`:o``}};customElements.define("name-hint",Pt);var qe=null,on=()=>(qe||(qe=fetch(`${I}/api/arena/winners`).then(n=>n.ok?n.json():Promise.reject(new Error(String(n.status)))).then(n=>Array.isArray(n?.winners)?n.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(qe=null,null))),qe),Lt=class extends K{static styles=b`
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
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),$||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await on(),this._recheck()}_recheck(){let e=(p.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(s=>typeof s.userName=="string"&&s.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return $||!this._trophies.length?o``:o`
      <span class="trophy-stack">
        ${this._trophies.map(e=>o`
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
    `}};customElements.define("trophy-item",Lt);var ln=`https://${H}/api/stats`,Nt=class extends v{static styles=b`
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
  `;connectedCallback(){super.connectedCallback(),fetch(ln,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let s of Object.values(e)){let i=s.split("|")[0]||"XX";t[i]=(t[i]??0)+1}return Object.entries(t).sort((s,i)=>i[1]-s[1])}render(){if(this._err)return o`<span class="loading">Could not load stats.</span>`;if(!this._data)return o`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,s=this._countryCounts(t??{}),i=s.reduce((a,[,r])=>a+r,0);return o` <div class="uptime">
        ${i} unique
        visitors${e?o` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${s.map(([a,r])=>o`
            <li>
              ${C(a).emoji} <span>${a}</span>
              <span class="count">${r}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",Nt);var Mt=class n extends _{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[x,X,b`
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
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),s=performance.now();try{let i=await fetch(ws,{cache:"no-store",signal:e.signal});if(!i.ok)throw new Error(`Ping failed: ${i.status}`);this._ping=`${((performance.now()-s)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let i=Math.max(0,2e3-(performance.now()-s));this._pingTimer=setTimeout(()=>this._samplePing(),i)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return o`
      <button
        class="burger"
        aria-label=${g.t("Customise settings")}
        title=${g.t("Customise settings")}
        aria-expanded="${this._open}"
        @click=${this._toggle}
      >
        &#9776;
      </button>
      ${this._open?o` <div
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
                        .checked=${p.flip}
                        @change=${e=>p.setFlip(e.target.checked)}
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
                        .checked=${p.useProxy}
                        @change=${e=>p.setUseProxy(e.target.checked)}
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
                        >${n.LOD_LABELS[p.lod]||p.lod}</span
                      ></label
                    >
                    <input
                      id="quality-range"
                      type="range"
                      min="0"
                      max="4"
                      step="1"
                      .value=${p.lod}
                      @input=${e=>p.setLod(e.target.value)}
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
                      ${this._copied?o`<span class="copied-badge">Copied!</span>`:""}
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
              ${this._picker?o`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?o`<iframe src="./cue" title="Cue"></iframe>`:o`<iframe
                                  src="./wall?userName=${encodeURIComponent(p.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",Mt);var cn=typeof location<"u"&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"),Rt=cn?"../lobby.html":"../lobby",dn="../assets/threecushion.png",hn=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},Ut=class extends v{static properties={theme:{type:String,reflect:!0,attribute:"theme"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noLobbyLink:{type:Boolean,attribute:"no-lobby-link"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[L,x,b`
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
    `];constructor(){super(),this.theme=hn(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onUsers=t=>this._applyUsers(t.detail),document.addEventListener("users-change",this._onUsers);let e=this.closest("lobby-session");e?.lobby&&this._applyUsers(e.users)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this._onUsers)}_applyUsers(e){let t=Array.isArray(e)?e.length:0,s=this._countKnown&&t!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=t,s&&this.onlineCount&&this._glint()}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,s=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,i=o`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,a=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?i:this.onlineCount?"\uB85C\uBE44":"Lobby",r=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${s} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",c=e?"top-link--online":"";return o`
      <header class="topbar">
        <a href=${Rt} class="topbrand" aria-label="Billiards lobby"
          ><img src=${dn} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${Rt}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${ke(Ie)}</a
          >
        </h1>
        ${this.noLobbyLink?"":o`<a
                class="top-link ${c} ${this._glinting?"top-link--glint":""}"
                href=${Rt}
                aria-label=${r}
                title=${r}
                @animationend=${()=>{this._glinting=!1}}
                >${a}</a
              >`}
        <trophy-item></trophy-item>
        <div class="badge-wrap">
          <user-badge></user-badge>
          ${this.nameHint?o`<name-hint></name-hint>`:""}
        </div>
        <settings-modal
          @theme-changed=${l=>this._onThemeChanged(l)}
        ></settings-modal>
      </header>
    `}};customElements.define("app-topbar",Ut);var pn=[{label:"Nine Ball",img:"assets/nineball.png",ruletype:"nineball"},{label:"Snooker 6r",img:"assets/snooker.png",ruletype:"snooker",options:{reds:"6",tableSize:"12"}},{label:"Libre",img:"assets/libre.png",ruletype:"libre",options:{raceTo:"11"}},{label:"3-Cushion 5ft",img:"assets/baby.png",ruletype:"threecushion",options:{raceTo:"15",tableSize:"5"}},{label:"Snooker",img:"assets/snooker.png",ruletype:"snooker",options:{reds:"15",tableSize:"12"}},{label:"3-Cushion (7)",img:"assets/threecushion.png",ruletype:"threecushion",options:{raceTo:"7"}},{label:"Speedrun",img:"assets/speedrun.png",url:"speedrun/"},{label:"3-Cushion analysis",img:"assets/drill.png",url:"https://velikodimov.github.io/billiards/dist/index.html?ruletype=threecushion&practice&drill",absolute:!0},{label:"Sagu Challenge",img:"assets/food.png",url:"https://billiards.tailuge.workers.dev/challenge"},{label:"3-Cushion (30)",img:"assets/threecushion.png",ruletype:"threecushion",options:{raceTo:"30"}},{label:"Billiard collections",img:"assets/reveal.png",url:"https://billiards.tailuge.workers.dev/reveal",absolute:!0},{label:"Sagu (5)",img:"assets/sagu.png",ruletype:"sagu",options:{raceTo:"5"}},{label:"Trickshot",img:"assets/practice.png",url:"https://billiards.tailuge.workers.dev/practice"},{label:"Research",img:"assets/research.png",url:"https://billiards.tailuge.workers.dev/diagrams/three"},{label:"Eight Ball",img:"assets/eightball.png",ruletype:"eightball"},{label:"Exam",img:"assets/cert.png",url:"exam/",absolute:!0}],Ot=class extends _{static styles=[Ns,Ne];#e=[...pn].sort(()=>Math.random()-.5);render(){let{clientId:e,userName:t,lod:s,flip:i}=p;return o`<div class="grid">
      ${this.#e.map(a=>o` <a
            href=${ks(a,e,t,s,i,p.getCustom())}
            title=${g.t(a.label)}
            aria-label="Play ${a.label}"
          >
            <span class="icon-wrap">
              <img src=${a.img} alt=${a.label} />
              ${a.options?o`<span class="badge">${Pe(a.options)}</span>`:""}
            </span>
          </a>`)}
    </div>`}};customElements.define("solo-panel",Ot);var jt=class extends v{static properties={url:{type:String},color:{type:String},label:{type:String},prefix:{type:String},prefixTitle:{type:String},ariaLabel:{type:String}};static styles=b`
    :host {
      display: inline-block;
      vertical-align: middle;
      margin: 0;
      padding: 0;
      line-height: 0;
    }
    .pill {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-width: 32px;
      height: 16px;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.15s ease-in-out;
      border: 1px solid var(--btn-replay-border, rgba(255, 255, 255, 0.1));
      background-color: var(--btn-replay-bg, #4a90d9);
      margin: 0;
      padding: 0 3px;
      font-size: 0.7rem;
      color: white;
      font-family: inherit;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
    }
    .pill:hover {
      filter: brightness(1.25);
      transform: scale(1.08);
    }
    .prefix {
      font-size: 1rem;
      line-height: 1;
    }
    .prefix:hover {
      text-decoration: underline dotted;
    }
    svg {
      width: 10px;
      height: 10px;
      fill: white;
      flex-shrink: 0;
    }
  `;render(){let e=this.color?`background-color: ${this.color}`:"",t=this.prefix?o`<span class="prefix" title=${this.prefixTitle}
          >${this.prefix}</span
        >`:"";return o`
      <a
        class="pill"
        href=${this.url}
        rel="nofollow"
        aria-label=${this.ariaLabel}
        style=${e}
      >
        ${t} ${this.label?o`<span>${this.label}</span>`:""}
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
      </a>
    `}};customElements.define("replay-button",jt);var We={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ve=n=>(...e)=>({_$litDirective$:n,values:e}),te=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,s){this._$Ct=e,this._$AM=t,this._$Ci=s}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var me=class extends te{constructor(e){if(super(e),this.it=S,e.type!==We.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===S||e==null)return this._t=void 0,this.it=e;if(e===T)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};me.directiveName="unsafeHTML",me.resultType=1;var Xs=Ve(me);var un=['This game is free to play and open source on <a href="https://github.com/tailuge/billiards" target="_blank">GitHub</a>',"Choose graphics settings in options menu top right.",'Masse trick shot replay: <a href="https://scoreboard-tailuge.vercel.app/api/replay/534?lod=4" rel="nofollow">here</a>.','Congratulations to player KKB for excelent <a href="https://scoreboard-tailuge.vercel.app/api/replay/1186" rel="nofollow">century</a> break!',"You can change your name by clicking on your user badge at the top right of the screen.","You can flip aim direction in options menu top right.","Invite a friend to play, share link in settings panel.","Draw lines for three cushion and positional play instruction with mouse right-click.",'Do you know <a href="https://www.youtube.com/watch?v=ArNBvY1uEUo" target="_blank">Three Cushion</a> billiards rules? The ultimate game.','Thank you for playing snooker, pool and three cushion at <a href="https://github.com/tailuge/billiards" target="_blank">tailuge/billiards</a>.','Try the snooker and three cushion <a href="./exam/">exams</a>.'],mn=['\uC774 \uAC8C\uC784\uC740 \uBB34\uB8CC\uB85C \uD50C\uB808\uC774\uD560 \uC218 \uC788\uC73C\uBA70 <a href="https://github.com/tailuge/billiards" target="_blank" rel="noopener">GitHub</a>\uC5D0\uC11C \uC624\uD508 \uC18C\uC2A4\uB85C \uC81C\uACF5\uB429\uB2C8\uB2E4.',"\uC624\uB978\uCABD \uC0C1\uB2E8 \uC635\uC158 \uBA54\uB274\uC5D0\uC11C \uADF8\uB798\uD53D \uC124\uC815\uC744 \uC120\uD0DD\uD558\uC138\uC694.","\uD654\uBA74 \uC6B0\uCE21 \uC0C1\uB2E8\uC758 \uC0AC\uC6A9\uC790 \uC774\uB984\uC744 \uD074\uB9AD\uD558\uC5EC \uBCC0\uACBD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",'\uC0AC\uAD6C <a href="./exam/sagu">\uC2DC\uD5D8</a> \uD6C8\uB828\uC744 \uD574\uBCF4\uC138\uC694.','\uB9C8\uC74C\uC528 \uC88B\uC740 \uBD84, <a href="https://cafe.naver.com/3cushion" target="_blank" rel="noopener">\uB124\uC774\uBC84 3\uCFE0\uC158 \uCE74\uD398</a>\uC5D0 \uC81C \uAC8C\uC784\uC744 \uC18C\uAC1C\uD574 \uC8FC\uC2E4 \uC218 \uC788\uC744\uAE4C\uC694?','\uB2F9\uAD6C\uB97C \uC0AC\uB791\uD558\uB294 \uC5EC\uB7EC\uBD84, <a href="https://cafe.naver.com/8440566" target="_blank" rel="noopener">\uB124\uC774\uBC84 \uB2F9\uAD6C \uCE74\uD398</a>\uC5D0 \uC81C \uBB34\uB8CC \uC628\uB77C\uC778 \uB2F9\uAD6C \uAC8C\uC784\uC744 \uB110\uB9AC \uC54C\uB824\uC8FC\uC138\uC694.',"\uD568\uAED8 \uD50C\uB808\uC774\uD558\uB294 \uC0AC\uB78C\uC774 \uD55C \uBA85\uC529 \uB298\uC5B4\uB0A0 \uB54C\uB9C8\uB2E4 \uC774 \uD504\uB85C\uC81D\uD2B8\uB3C4 \uC870\uAE08\uC529 \uB354 \uBC1C\uC804\uD569\uB2C8\uB2E4."],gn=n=>n==="ko"?mn:un,Bt=class extends v{static styles=b`
    :host {
      display: block;
      text-align: center;
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    a {
      color: var(--link);
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
  `;constructor(){super(),this._pick=Math.random()}connectedCallback(){super.connectedCallback(),this._i18nUnsub=g.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}render(){let e=gn(g.lang),t=e[Math.min(e.length-1,Math.floor(this._pick*e.length))];return o`${Xs(t)}`}};customElements.define("motd-panel",Bt);var bn=n=>n==="threecushion:traditional"?"Traditional":he(n).split(" ")[0],fn=n=>new Date(n).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}),yn=n=>{let e=t=>t!=null?` ${t}`:"";return`Replay ${n.ruleType} match: ${n.winner}${e(n.winnerScore)}`+(n.loser?` vs ${n.loser}${e(n.loserScore)}`:"")+`, ${fn(n.timestamp)}`},vn=n=>typeof n.club=="string"&&n.club?o`<span
        role="img"
        title="Map challenge at ${n.club}"
        aria-label="Map challenge at ${n.club}"
        >🧭</span
      >`:R(n.ruleType),Zs=n=>typeof n.club=="string"&&n.club?` @ ${n.club}`:"",_n=n=>typeof n.club=="string"&&n.club?o` <a
          class="club-link"
          href="./map/"
          title="Show ${n.club} on the map"
          aria-label="Show ${n.club} on the map"
          >@</a
        >
        ${n.club}`:"",ei=n=>typeof n.card=="string"&&n.card?` \u{1F513} ${n.card}`:"",wn=n=>typeof n.card=="string"&&n.card?o` <a
          class="card-lock"
          href="./reveal/"
          title="Open the reveal gallery"
          aria-label="Open the reveal gallery"
          >🔓</a
        >
        ${n.card}`:"",xn=n=>{let e=t=>t!=null?` (${t})`:"";return n.winner+ei(n)+Zs(n)+e(n.winnerScore)+(n.loser?` vs ${n.loser}${e(n.loserScore)}`:"")},zt=class extends _{static styles=Ms;connectedCallback(){if(super.connectedCallback(),$){this.classList.add("loaded");return}let e=this._fontsReady(),t=()=>e.then(()=>{this.classList.add("loaded"),this.requestUpdate()});fetch(`${I}/api/summary`,{mode:"cors"}).then(s=>s.json()).then(s=>{this._data=s,t()}).catch(()=>{this._err=!0,t()})}_fontsReady(){let e=document.fonts;return e?.load?Promise.all([e.load("200 1rem 'Exo'"),e.load("600 1rem 'Exo'")]).catch(()=>{}):Promise.resolve()}render(){return $?o`<span class="loading"
        >We have moved
        <a href="https://billiards.tailuge.workers.dev/lobby"
          >Play online here</a
        ></span
      >`:o` <div class="top-row">
        <div class="group hiscores">
          <div class="group-body">${this._hiscores()}</div>
        </div>
      </div>
      <div class="group motd-row"><motd-panel></motd-panel></div>
      ${this._bottomRow()}`}_hiscores(){if(this._err)return o`<span class="loading">Could not load scores.</span>`;if(!this._data)return o`<span class="loading">Connecting to server…</span>`;let{hiscores:e}=this._data;return Object.keys(e).filter(s=>s!=="eightball").map(s=>o`
        <div class="tbl">
          <table>
            <caption>
              <a
                href="${W}/leaderboard"
                target="_blank"
                rel="noopener nofollow"
                style="font-weight:200;font-size:0.75rem"
                >${R(s)} ${bn(s)}</a
              >
            </caption>
            <tr>
              <th>Name</th>
              <th></th>
            </tr>
            ${e[s].slice(0,4).map((i,a)=>o`<tr>
                  <td>${Ae(a)} ${i.name}</td>
                  <td>
                    <replay-button
                      url="${gt(`${W}/api/rank/${i.id}?ruletype=${s}&lod=${p.lod}`,p.clientId,p.userName)}"
                      label="${i.score}"
                      .ariaLabel=${`Replay ${s} HiScore #${a+1}: ${i.name} ${i.score}`}
                    ></replay-button>
                  </td>
                </tr>`)}
          </table>
        </div>
      `)}_bottomRow(){if(this._err||!this._data)return"";let{topPlayers:e,recentMatches:t}=this._data,s=Object.keys(e);return o` <div class="bottom-row">
      <div class="group recent">
        <div class="group-body">
          <div class="tbl">
            <table>
              <tr>
                <th>Rule</th>
                <th>Match</th>
                <th>Ago</th>
                <th class="city-col">City</th>
                <th></th>
              </tr>
              ${t.map(i=>o`<tr>
                    <td>${vn(i)}</td>
                    <td title="${Zs(i)||ei(i)?xn(i):""}">
                      ${i.arenaId?"\u2694\uFE0F":""}${i.loser?i.tableSize!=null&&i.tableSize<10?"\u{1F37C}":"\u{1F396}\uFE0F":""}${i.freeaim===!0?"\u2316":""}${i.berserk===!0||i.berserk==="true"?"\u{1F680}":""}${i.winner}${wn(i)}${_n(i)}${i.winnerScore!=null?o`<span class="score">(${i.winnerScore})</span>`:""}${i.loser?o` vs ${i.loser}${i.loserScore!=null?o`<span class="score">(${i.loserScore})</span>`:""}`:""}
                    </td>
                    <td class="ago">${xs(i.timestamp)}</td>
                    <td class="city-col">${i.locationCity??""}</td>
                    <td class="replay-col">
                      <replay-button
                        prefix="${C(i.locationCountry).emoji}"
                        prefixTitle="${C(i.locationCountry).title}"
                        .ariaLabel=${yn(i)}
                        url="${gt(`${W}/api/match-replay?id=${i.id}&lod=${p.lod}`,p.clientId,p.userName)}"
                      ></replay-button>
                    </td>
                  </tr>`)}
            </table>
          </div>
        </div>
      </div>
      <div class="group top-players">
        <div class="group-body">
          ${s.map(i=>o`
              <div class="tbl">
                <table>
                  <caption>
                    <a
                      href="${W}/elo"
                      target="_blank"
                      rel="noopener nofollow"
                      >${R(i)}
                      <span style="font-size:0.75rem;font-weight:200"
                        >${g.t("Rankings")}</span
                      ></a
                    >
                  </caption>
                  <tr>
                    <th>Name</th>
                    <th>Score</th>
                  </tr>
                  <!-- A player can lead several rules, which repeats the trophy and
                                      name in each table, so the link name carries the rule too.
                                      Score is the Glicko rating itself. The server sorts these
                                      rows by conservative rating (rating - 2*RD after inactivity
                                      decay), so the scores shown are not necessarily descending. -->
                  ${e[i].slice(0,4).map((a,r)=>o`<tr>
                        <td>
                          <a
                            href="${W}/player/${encodeURIComponent(a.name)}?ruleType=${i}"
                            rel="nofollow"
                            aria-label="${Ae(r)} ${a.name}, ${i} rankings"
                            >${Ae(r)} ${a.name}</a
                          >
                        </td>
                        <td>${Math.round(a.rating)}</td>
                      </tr>`)}
                </table>
              </div>
            `)}
        </div>
      </div>
    </div>`}};customElements.define("info-panel",zt);var Dt=class extends _{static styles=[x,Rs];static properties={_state:{state:!0}};#e=null;connectedCallback(){super.connectedCallback(),this.#e=this.closest("lobby-session"),this._onState=e=>{this._state=e.detail},this.#e?.addEventListener("lobby-state",this._onState),this.#e?.state&&(this._state=this.#e.state)}disconnectedCallback(){super.disconnectedCallback(),this.#e?.removeEventListener("lobby-state",this._onState)}_openActiveTables=()=>{let e=this._state?.users??[],s=je(e).map(i=>i.tableId).map(i=>"active="+encodeURIComponent(i)).join("&");window.open(_s+(s?"?"+s:""),"_blank","noopener")};_info=()=>{this.#e?.logInfo?.()};render(){let e=this._state,t=e?.connected,s=e?.settled,i=this.#e?.myId,a=[...e?.users??[],...ue].filter(r=>r.userId!==i).length;return o` <div class="panel-header">
        <span
          class="dot ${t?s?"green":"blue":""}"
          role="status"
          aria-label="${t?s?"Settled":"Connecting":"Disconnected"}"
          @click=${this._openActiveTables}
          style="cursor:pointer"
        ></span>
        <span class="panel-title" @click=${this._info}
          >${g.t("Play Online")} (${a})</span
        >
      </div>
      <slot></slot>`}};customElements.define("online-panel",Dt);var Ke=class{#e=[];#t;#s;constructor(e=15e3,t=()=>Date.now()){this.#t=e,this.#s=t}update(e){let t=new Set(e.map(s=>s.userId));for(let s of this.#e)s.status==="online"&&!t.has(s.userId)&&(s.status="offline",s.offlineSince=this.#s());for(let s of e){let i=this.#e.find(a=>a.status==="online"&&a.userId===s.userId);i?i.user=s:this.#n(s)}return this.getSlots()}getSlots(){return[...this.#e]}reset(){this.#e=[]}#n(e){let t=this.#s(),s=this.#e.find(r=>r.userId===e.userId);if(s){s.status="online",s.offlineSince=null,s.user=e;return}let i=null,a=0;for(let r of this.#e)if(r.status==="offline"){let c=t-r.offlineSince;c>this.#t&&c>a&&(i=r,a=c)}if(i){i.userId=e.userId,i.status="online",i.offlineSince=null,i.user=e;return}this.#e.push({userId:e.userId,status:"online",offlineSince:null,user:e})}};var{I:Sn}=ys,ti=n=>n;var si=()=>document.createComment(""),se=(n,e,t)=>{let s=n._$AA.parentNode,i=e===void 0?n._$AB:e._$AA;if(t===void 0){let a=s.insertBefore(si(),i),r=s.insertBefore(si(),i);t=new Sn(a,r,n,n.options)}else{let a=t._$AB.nextSibling,r=t._$AM,c=r!==n;if(c){let l;t._$AQ?.(n),t._$AM=n,t._$AP!==void 0&&(l=n._$AU)!==r._$AU&&t._$AP(l)}if(a!==i||c){let l=t._$AA;for(;l!==a;){let d=ti(l).nextSibling;ti(s).insertBefore(l,i),l=d}}}return t},U=(n,e,t=n)=>(n._$AI(e,t),n),$n={},ii=(n,e=$n)=>n._$AH=e,ni=n=>n._$AH,Qe=n=>{n._$AR(),n._$AA.remove()};var ai=(n,e,t)=>{let s=new Map;for(let i=e;i<=t;i++)s.set(n[i],i);return s},ri=Ve(class extends te{constructor(n){if(super(n),n.type!==We.CHILD)throw Error("repeat() can only be used in text expressions")}dt(n,e,t){let s;t===void 0?t=e:e!==void 0&&(s=e);let i=[],a=[],r=0;for(let c of n)i[r]=s?s(c,r):r,a[r]=t(c,r),r++;return{values:a,keys:i}}render(n,e,t){return this.dt(n,e,t).values}update(n,[e,t,s]){let i=ni(n),{values:a,keys:r}=this.dt(e,t,s);if(!Array.isArray(i))return this.ut=r,a;let c=this.ut??=[],l=[],d,u,h=0,m=i.length-1,y=0,w=a.length-1;for(;h<=m&&y<=w;)if(i[h]===null)h++;else if(i[m]===null)m--;else if(c[h]===r[y])l[y]=U(i[h],a[y]),h++,y++;else if(c[m]===r[w])l[w]=U(i[m],a[w]),m--,w--;else if(c[h]===r[w])l[w]=U(i[h],a[w]),se(n,l[w+1],i[h]),h++,w--;else if(c[m]===r[y])l[y]=U(i[m],a[y]),se(n,i[h],i[m]),m--,y++;else if(d===void 0&&(d=ai(r,y,w),u=ai(c,h,m)),d.has(c[h]))if(d.has(c[m])){let f=u.get(r[y]),E=f!==void 0?i[f]:null;if(E===null){let k=se(n,i[h]);U(k,a[y]),l[y]=k}else l[y]=U(E,a[y]),se(n,i[h],E),i[f]=null;y++}else Qe(i[m]),m--;else Qe(i[h]),h++;for(;y<=w;){let f=se(n,l[w+1]);U(f,a[y]),l[y++]=f}for(;h<=m;){let f=i[h++];f!==null&&Qe(f)}return this.ut=r,ii(n,l),T}});var ie=(n,e,t)=>n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),oi=n=>o` <span class="loc-city">${n.meta?.city}</span>
    <span class="loc-ver">${n.meta?.version}</span>`,Ht=class extends _{static properties={slots:{type:Array},users:{type:Array},myId:{type:String},myName:{type:String},tableId:{type:String},isChallengePending:{type:Boolean},challenges:{type:Object},pendingChats:{type:Object}};#e=!1;static styles=[x,Ts,b`
      @keyframes throb {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.35;
        }
      }
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      li {
        animation: fadeIn 0.2s ease-out;
        anchor-scope: --user-name;
      }
      .btn-chat {
        animation: throb 2s ease-in-out infinite;
        font-size: 1rem;
        border: none;
        background: none;
        padding: 0 0.2rem;
      }
      .name-wrap {
        position: relative;
        display: inline-block;
        anchor-name: --user-name;
      }
      .user-name {
        overflow: visible;
      }
      .loc-tip {
        position: absolute;
        bottom: calc(100% + 4px);
        left: 50%;
        transform: translateX(-50%);
        background: #222;
        color: #fff;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.75rem;
        text-align: center;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s ease;
        z-index: 100;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
      }
      @supports (anchor-name: --user-name) {
        .loc-tip {
          position: fixed;
          position-anchor: --user-name;
          position-area: left center;
          position-try-fallbacks: flip-inline, flip-block;
          margin-right: 6px;
          bottom: auto;
          left: auto;
          transform: none;
        }
      }
      /* nowrap moved off the tooltip and onto its lines: the two parts stack, but neither
           wraps mid-word on a long city or version string. */
      .loc-city,
      .loc-ver {
        display: block;
        white-space: nowrap;
      }
      .name-wrap:hover .loc-tip {
        opacity: 1;
        transition: opacity 0.2s ease 4s;
      }
      .status-link {
        text-decoration: none;
        color: inherit;
      }
    `];_renderStatus(e){return o`<span aria-label="${e.title}" role="img"
      >${e.emoji}</span
    >`}async autoExpandIfSupported(){if(this.#e)return;if((this.slots||[]).filter(t=>t.status==="online").length>4){await this.updateComplete;let t=this.renderRoot.querySelector(".expand-toggle");t&&getComputedStyle(t).visibility!=="hidden"&&(this.#e=!0,ie(this,"user-list-toggle",{expanded:this.#e}),this.requestUpdate())}}#t(){this.#e=!this.#e,ie(this,"user-list-toggle",{expanded:this.#e}),this.requestUpdate()}render(){let e=this.slots||[];if(e.filter(i=>i.status==="online").length===0)return o`<div class="empty">
        No other players online yet. Invite a friend!
      </div>`;let s=new Set(je(this.users||[]).filter(i=>i.players.length>1).map(i=>i.tableId));return o` <ul
        class="${this.#e?"expanded":""}"
        role="list"
        aria-label="Online players"
      >
        ${ri(e,(i,a)=>a,(i,a)=>this._rowSlot(i,a,s))}
      </ul>
      <div class="expand-toggle" @click=${this.#t}>
        ${this.#e?"\u25B2":"\u25BC"}
      </div>`}_rowSlot(e,t,s){if(e.status==="offline"){let i=e.user,a=ut(i.meta?.origin??"",i.ruleType??"",Oe(i),i.options,i.arenaId);return o` <li class="is-offline" aria-label="${i.userName}">
        <div class="user-info">
          <span class="user-name">
            <span title="${C(i.meta?.country).title}"
              >${C(i.meta?.country).emoji}</span
            >
            <span class="name-wrap"
              >${i.userName}<span class="loc-tip">${oi(i)}</span></span
            >
            ${this._renderStatus(a)}
          </span>
        </div>
      </li>`}return this._row(e.user,s)}_row(e,t){let s=this.pendingChats?.get(e.userId)>0,a=!(this.challenges?.[e.userId]?.challengerId===e.userId)&&(e.isBot||Ys(e,this.myId)),r=!e.isBot&&Oe(e)==="playing"&&qs(e,this.tableId)&&t.has(e.tableId),c=ut(e.meta?.origin??"",e.ruleType??"",Oe(e),e.options,e.arenaId),l=s?o`<button
          class="btn-chat"
          aria-label="Unread message from ${e.userName}"
          @click=${()=>ie(this,"open-chat",e.userId)}
        >
          💬
        </button>`:r?o`<button
            class="btn-spectate"
            aria-label="Spectate ${e.userName}'s game"
            @click=${()=>ie(this,"spectate",e)}
          >
            ${g.t("Spectate")}
          </button>`:a?o`<button
              class="btn-challenge"
              aria-label=${g.t("Challenge {name}",{name:e.userName})}
              ?disabled=${this.isChallengePending}
              @click=${()=>$?window.location.href="https://billiards.tailuge.workers.dev/lobby":ie(this,"challenge",e.userId)}
            >
              ${g.t("Challenge")}
            </button>`:o``;return o` <li aria-label="${e.userName}">
      <div class="user-info">
        <span
          class="user-name"
          @click=${()=>ie(this,"open-chat",e.userId)}
          style="cursor: pointer"
          ><span title="${C(e.meta?.country).title}"
            >${C(e.meta?.country).emoji}</span
          >
          <span class="name-wrap"
            >${e.userName}<span class="loc-tip">${oi(e)}</span></span
          >
          ${this._renderStatus(c)}</span
        >
      </div>
      <div class="actions">${l}</div>
    </li>`}};customElements.define("user-list",Ht);var Ft=class extends v{static properties={sidebar:{type:Boolean},_slots:{state:!0},_users:{state:!0},_state:{state:!0},_pendingChats:{state:!0}};static styles=b`
    :host {
      display: flex;
      flex-direction: column;
    }
    :host([sidebar]) {
      flex: 1 1 auto;
      min-height: 0;
    }
    :host([sidebar]) user-list {
      flex: 1 1 auto;
      min-height: 0;
    }
  `;#e=new Ke;#t=null;constructor(){super(),this._slots=[],this._users=[],this._state=null,this._pendingChats=new Map}connectedCallback(){super.connectedCallback(),this.#t=this.closest("lobby-session"),this._onUsers=e=>this.#s(e.detail),this._onState=e=>{this._state=e.detail},this._onChats=e=>{this._pendingChats=e.detail},this._onUserName=()=>this.requestUpdate(),this.#t?.addEventListener("users-change",this._onUsers),this.#t?.addEventListener("lobby-state",this._onState),this.#t?.addEventListener("chats-change",this._onChats),document.addEventListener("user-name-changed",this._onUserName),this.#t&&(this.#t.state&&(this._state=this.#t.state),this._pendingChats=this.#t.pendingChats,this.#t.lobby&&this.#s(this.#t.users))}disconnectedCallback(){super.disconnectedCallback(),this.#t?.removeEventListener("users-change",this._onUsers),this.#t?.removeEventListener("lobby-state",this._onState),this.#t?.removeEventListener("chats-change",this._onChats),document.removeEventListener("user-name-changed",this._onUserName)}#s(e){this._users=Array.isArray(e)?e:[];let t=p.clientId,s=[...this._users,...ue].filter(i=>i.userId!==t);this.#e.update(s),this._slots=this.#e.getSlots()}async autoExpandIfSupported(){await this.updateComplete,this.renderRoot.querySelector("user-list")?.autoExpandIfSupported()}render(){let e=p.clientId,t=p.userName,s=this._state??{},i=s.challenges??{},a=Object.values(i).find(r=>r.challengerId===e&&r.status==="pending");return o`
      <user-list
        .slots=${this._slots}
        .users=${this._users}
        myId=${e}
        myName=${t}
        tableId=${s.currentMatch?.tableId||""}
        .isChallengePending=${!!a}
        .challenges=${i}
        .pendingChats=${this._pendingChats}
      ></user-list>
    `}};customElements.define("online-users",Ft);var In=5,li=1800*1e3,kn=n=>(Math.floor(n/li)+1)*li,Cn=[{name:"Nine Ball Mini Hourly Arena",ruleType:"nineball",options:{tableSize:"6",freeaim:"true"}},{name:"Eight Ball Mini Hourly Arena",ruleType:"eightball",options:{tableSize:"6",freeaim:"true"}},{name:"Snooker Mini Hourly Arena",ruleType:"snooker",options:{tableSize:"6",reds:"3",freeaim:"true"}},{name:"Sagu Mini Hourly Arena",ruleType:"sagu",options:{raceTo:"5",tableSize:"5",shotClock:"10"}}],En=[{name:"Sagu Mini Night Arena",ruleType:"sagu",options:{raceTo:"5",tableSize:"5",shotClock:"10"}},{name:"Sagu Night Arena",ruleType:"sagu",options:{raceTo:"5",shotClock:"10"}}],Tn=b`
  .arena-list {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }
  .arena-item {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.25rem;
    border: 1px solid var(--border);
    border-radius: 4px;
    text-decoration: none;
    color: var(--text);
  }
  .arena-item.completed {
    opacity: 0.8;
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
  }
  .arena-item-main {
    min-width: 0;
    flex: 1;
  }
  .arena-item-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .arena-item-name {
    font-weight: 400;
  }
  .arena-item-meta {
    color: var(--text-muted);
    font-size: 0.72rem;
    font-weight: 400;
    white-space: nowrap;
  }
  .arena-winner {
    margin-left: auto;
    max-width: 35%;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--text-muted);
    font-size: 0.72rem;
    white-space: nowrap;
    flex-shrink: 0;
  }
  /* Sizing only: the fill, edge and press come from .btn-challenge in
       SHARED_STYLES, so the lobby strip and the arena page's list share one
       button instead of a hand-copied second version. */
  .arena-join {
    cursor: pointer;
    font: inherit;
    font-size: 0.75rem;
    padding: 0.15rem 0.4rem;
    flex-shrink: 0;
  }
  .arena-join:focus-visible {
    outline: 2px solid #1e3a8a;
    outline-offset: 2px;
  }
  .empty {
    color: var(--text-muted);
    text-align: center;
    padding: 0.5rem 0;
  }
`,An=(n,e=!1,t=null,s=!0)=>{let i=`lobby.html?tournamentId=${encodeURIComponent(n.id)}`,a=r=>{t?(r.preventDefault(),r.stopPropagation(),t(n.id)):r.currentTarget instanceof HTMLButtonElement&&(r.preventDefault(),window.location.href=r.currentTarget.closest("a").href)};return o`<a
    class="arena-item ${e?"completed":""}"
    href=${i}
    @click=${a}
  >
    <div class="arena-item-main">
      <div class="arena-item-title">
        <span class="arena-item-name"
          >${Te(n.ruleType,n.options)}${n.creatorName?o` · ${n.creatorName}`:""}</span
        ><span class="arena-item-meta">
          👥︎ ${n.players.length} · ⏰︎ ${e?"ended":"ends"}
          ${new Date(n.endTime).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}</span
        >
      </div>
    </div>
    ${e&&n.winner?o`<span class="arena-winner" title="Winner: ${n.winner}">🏆 ${n.winner}</span>`:""}
    ${e||!s?"":o`<button class="arena-join btn-challenge" type="button" @click=${a}>${g.t("Open")}</button>`}
  </a>`},Gt=class extends _{static properties={heading:{type:String},_arenas:{state:!0},_error:{state:!0},selectable:{type:Boolean}};static styles=[x,Tn,b`
      :host {
        display: block;
      }
      h2.title {
        margin: 0 0 0.25rem;
        font-size: 0.8rem;
        font-weight: 600;
      }
      .error {
        color: var(--text-muted);
        font-size: 0.75rem;
        text-align: center;
        padding: 0.5rem 0;
      }
    `];constructor(){super(),this.heading="",this._arenas=[],this._error="",this.selectable=!1}connectedCallback(){super.connectedCallback(),this._load()}async load(){await this._load()}async _load(){try{let e=await fetch(`${I}/api/arena`),t=await e.json();if(!e.ok)throw new Error(t.error||`Unable to load Arenas (${e.status})`);let s=Date.now();if(!(t.arenas||[]).some(a=>a.endTime>s&&a.status!=="finished")){let a=kn(s);if(Math.floor((a-s)/6e4)>=In){let c=new Date(a),l=String(c.getUTCHours()).padStart(2,"0"),d=String(c.getUTCMinutes()).padStart(2,"0"),u=`${String(c.getUTCDate()).padStart(2,"0")}${l}${d}`,h=c.getUTCMinutes()>=30?1:0,y=new Date(s).getUTCHours()<8?En:Cn,w=(2*c.getUTCHours()+h)%y.length,f=y[w];if(await fetch(`${I}/api/arena`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:`a-${u}`,creatorId:"hourly-arena",creatorName:f.name,ruleType:f.ruleType,options:f.options,endTime:a})}),e=await fetch(`${I}/api/arena`),t=await e.json(),!e.ok)throw new Error(t.error||`Unable to reload Arenas (${e.status})`)}}this._arenas=(t.arenas||[]).sort((a,r)=>r.createdAt-a.createdAt),this._error="",this.dispatchEvent(new CustomEvent("arenas-loaded",{detail:{arenas:this._arenas},bubbles:!0,composed:!0}))}catch(e){this._error=e.message||"Unable to load Arenas."}}get _activeArenas(){let e=Date.now();return this._arenas.filter(t=>t.endTime>e&&t.status!=="finished")}_onSelect(e){this.dispatchEvent(new CustomEvent("arena-select",{detail:{arenaId:e},bubbles:!0,composed:!0}))}render(){let e=this._activeArenas;return o`
      ${this.heading?o`<h2 class="title">${this.heading}</h2>`:""}
      ${this._error&&!e.length?o`<div class="error">Could not load arenas.</div>`:e.length?o`<div class="arena-list" aria-label="Active Arenas">
                ${e.map(t=>An(t,!1,this.selectable?s=>this._onSelect(s):null))}
              </div>`:o`<div class="empty">No active Arenas.</div>`}
    `}};customElements.define("active-arenas",Gt);var Jt=class extends v{static properties={arenaId:{type:String},_messages:{state:!0},_hidden:{state:!0}};static styles=[x,b`
      :host {
        display: block;
        font-size: 0.8rem;
      }
      .chat {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 6px;
        padding: 2px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .title {
        margin: 0 0 0.5rem;
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--text);
      }
      .chat {
        contain: layout style;
      }
      .messages {
        display: flex;
        flex-direction: column;
        gap: 2px;
        flex: 1 1 auto;
        min-height: 3rem;
        max-height: 10rem;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: var(--border) transparent;
      }
      .messages::-webkit-scrollbar {
        width: 4px;
      }
      .messages::-webkit-scrollbar-thumb {
        background: var(--border);
        border-radius: 2px;
      }
      .messages.hidden {
        display: none;
      }
      .msg {
        color: var(--text);
        white-space: pre-wrap;
        word-break: break-word;
        line-height: 1.4;
      }
      .input-row {
        display: flex;
        gap: 2px;
      }
      .input-row.hidden {
        display: none;
      }
      input {
        flex: 1;
        min-width: 0;
        background: var(--bg);
        border: 1px solid var(--border);
        border-radius: 4px;
        color: var(--text);
        font: inherit;
        font-size: 0.8rem;
        padding: 0.15rem 0.3rem;
      }
      input:focus {
        outline: 2px solid #007bff;
        outline-offset: 1px;
      }
    `];constructor(){super(),this.arenaId="",this._messages=[],this._hidden=!1,this._ws=null}connectedCallback(){super.connectedCallback()}updated(e){e.has("arenaId")&&this.arenaId&&(this._ws?.close(),this._messages=[],this._connect()),(e.has("_messages")||e.has("_hidden")&&!this._hidden)&&this._scheduleScrollToBottom()}_scheduleScrollToBottom(){this._scrollRaf||(this._scrollRaf=requestAnimationFrame(()=>{this._scrollRaf=0,this._scrollToBottom()}))}_scrollToBottom(){if(this._hidden)return;let e=this.renderRoot.querySelector(".messages");e&&(e.scrollTop=e.scrollHeight)}disconnectedCallback(){super.disconnectedCallback(),this._ws?.close(),this._scrollRaf&&(cancelAnimationFrame(this._scrollRaf),this._scrollRaf=0)}_connect(){let e=`${V}/subscribe/arena/${encodeURIComponent(this.arenaId)}`;this._ws=new WebSocket(e),this._ws.onmessage=t=>{try{let i=JSON.parse(t.data).message??t.data;this._messages=[...this._messages.slice(-4),String(i)]}catch{this._messages=[...this._messages.slice(-4),t.data]}}}_send(){let e=this.renderRoot.querySelector("input"),t=e.value.trim();if(!t||!this.arenaId)return;let s=location.hostname==="localhost"||location.hostname==="127.0.0.1"?`http://${location.hostname}:8080`:`https://${H}`;fetch(`${s}/publish/arena/${encodeURIComponent(this.arenaId)}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t})}),e.value=""}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&this._send())}_onInput(){this._scrollToBottom()}render(){return o`
      <div class="chat">
        <div class="header">
          <button
            @click=${()=>this._hidden=!this._hidden}
            aria-label="toggle chat"
          >
            ${this._hidden?"\u25B8":"\u25BE"}
          </button>
        </div>
        <div class="messages ${this._hidden?"hidden":""}">
          ${this._messages.map(e=>o`<div class="msg">${e}</div>`)}
        </div>
        <div class="input-row ${this._hidden?"hidden":""}">
          <input
            maxlength="120"
            placeholder="message…"
            @keydown=${this._onKeydown}
            @input=${this._onInput}
          />
          <button @click=${this._send}>send</button>
        </div>
      </div>
    `}};customElements.define("arena-chat",Jt);var Yt=class extends v{static properties={standings:{attribute:!1}};static styles=[x,b`
      :host {
        display: block;
      }
      .podium {
        display: flex;
        align-items: flex-end;
        justify-content: center;
        gap: 0.35rem;
        height: 148px;
        padding: 0.25rem 0.5rem 0;
      }
      .step {
        min-width: 0;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
      }
      .player {
        width: 100%;
        min-width: 0;
        text-align: center;
        margin-bottom: 0.3rem;
      }
      .medal {
        font-size: 1.25rem;
        line-height: 1;
      }
      .name {
        display: block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.72rem;
        font-weight: 600;
      }
      .score {
        display: block;
        color: var(--text-muted);
        font-size: 0.65rem;
        white-space: nowrap;
      }
      .block {
        width: 100%;
        border-radius: 5px 5px 0 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-size: 1rem;
        font-weight: 800;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
        box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.35);
      }
      .gold .block {
        height: 76px;
        background: linear-gradient(180deg, #ffe066, #ffb703);
      }
      .silver .block {
        height: 54px;
        background: linear-gradient(180deg, #e2e8f0, #94a3b8);
      }
      .bronze .block {
        height: 38px;
        background: linear-gradient(180deg, #fde68a, #cd7f32);
      }
      .empty {
        color: var(--text-muted);
        font-size: 0.75rem;
        text-align: center;
        padding: 1rem;
      }
    `];constructor(){super(),this.standings=[]}render(){let e=[this.standings[1],this.standings[0],this.standings[2]],t=["silver","gold","bronze"],s=["\u{1F948}","\u{1F3C6}","\u{1F949}"];return this.standings.length?o`<div class="podium" aria-label="Top three final standings">
      ${e.map((i,a)=>i?o` <div class="step ${t[a]}">
              <div class="player">
                <div class="medal" aria-hidden="true">${s[a]}</div>
                <span class="name" title=${i.name}>${i.name}</span>
                <span class="score">${i.points} pts</span>
              </div>
              <div
                class="block"
                aria-label="Place ${a===0?2:a===1?1:3}"
              >
                ${a===0?2:a===1?1:3}
              </div>
            </div>`:o`<div class="step ${t[a]}" aria-hidden="true">
              <div class="block"></div>
            </div>`)}
    </div>`:o`<div class="empty">No final standings available.</div>`}};customElements.define("arena-podium",Yt);var qt=class extends v{static properties={standings:{attribute:!1},players:{attribute:!1},onlineUsers:{attribute:!1},expired:{type:Boolean},countdown:{type:String}};static styles=[b`
      :host {
        display: block;
      }
      .leaderboard-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.25rem;
      }
      .title {
        margin: 0;
        font-size: 0.8rem;
        font-weight: 600;
      }
      .meta {
        color: var(--text-dim);
        font-size: 0.75rem;
        line-height: 1.7;
      }
      .countdown {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--text-dim);
        font-variant-numeric: tabular-nums;
      }
      .players-scroll {
        max-height: 14.85rem;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: var(--border) transparent;
      }
      .players {
        width: 100%;
        border-collapse: collapse;
      }
      thead {
        position: sticky;
        top: 0;
        background: transparent;
        z-index: 1;
      }
      th,
      td {
        height: 1.35rem;
        box-sizing: border-box;
        padding: 0.15rem 0.25rem;
        border-bottom: none;
        line-height: 1.2;
        text-align: right;
      }
      th {
        color: var(--text);
        font-size: 0.7rem;
      }
      th:first-child,
      td:first-child,
      th:nth-child(2),
      td:nth-child(2) {
        text-align: left;
      }
      th:first-child,
      td:first-child {
        width: 2rem;
      }
      .online-dot {
        display: inline-block;
        width: 0.45rem;
        height: 0.45rem;
        margin-right: 0.3rem;
        border-radius: 50%;
        background: #198754;
        vertical-align: middle;
      }
      .empty {
        color: var(--text-muted);
        text-align: center;
        padding: 1rem 0;
      }
    `];constructor(){super(),this.standings=[],this.players=[],this.onlineUsers=[],this.expired=!1,this.countdown=""}render(){return o`
      <div class="leaderboard-header">
        <h2 class="title">
          ${this.expired?"Final standings":"Leaderboard"}
        </h2>
        ${this.countdown?o`<div class="countdown" aria-label="Time remaining">${this.countdown}</div>`:""}
      </div>
      ${this.expired?o`<arena-podium .standings=${this.standings}></arena-podium>`:""}
      ${this.standings.length?o`<div class="players-scroll">
              <table class="players">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Player</th>
                    <th>Points</th>
                    <th>Wins</th>
                    <th>Games</th>
                  </tr>
                </thead>
                <tbody>
                  ${this.standings.map((e,t)=>{let s=this.players.find(a=>a.playerId===e.playerId),i=Pn(e.playerId)?!0:this.onlineUsers.some(a=>a.userId===e.playerId);return o`<tr>
                      <td>#${t+1}</td>
                      <td>
                        ${i?o`<span class="online-dot" role="img" aria-label="Online" title="Online"></span>`:""}
                        ${e.name}${s?.active===!1?" (left)":""}
                      </td>
                      <td>${e.points}</td>
                      <td>${e.wins}</td>
                      <td>${e.games}</td>
                    </tr>`})}
                </tbody>
              </table>
            </div>`:o`<div class="empty">No players have joined yet.</div>`}
    `}};function Pn(n){return["bot-thefarjaw","bot-clawbreak"].includes(n)}customElements.define("arena-leaderboard",qt);var Ln=new Set(["bot-thefarjaw","bot-clawbreak"]),Nn={"bot-thefarjaw":"TheFarJaw","bot-clawbreak":"ClawBreak"},Wt=n=>Ln.has(n),Vt=10,Mn=5,ci=2e3,Kt=class extends _{static properties={arenaId:{type:String},lobby:{type:Object},theme:{type:String,reflect:!0},_arena:{state:!0},_leaderboard:{state:!0},_onlineUsers:{state:!0},_busy:{state:!0},_error:{state:!0},_pairingState:{state:!0},_pairingCountdown:{state:!0},_pairedName:{state:!0},_berserk:{state:!0}};static styles=[L,x,b`
      :host {
        display: block;
        box-sizing: border-box;
        background: var(--surface);
        color: var(--text);
        font-family: "Exo", sans-serif;
        font-size: 0.85rem;
      }
      .container {
        max-width: 900px;
        margin: 0 auto;
      }
      .topbar {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        margin-bottom: 0.4rem;
      }
      .logo {
        width: 32px;
        height: 32px;
        opacity: 0.7;
      }
      h1 {
        flex: 1;
        margin: 0;
        font-size: 1rem;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--text-dim);
      }
      h1 a {
        color: inherit;
        text-decoration: none;
      }
      .panel {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 6px;
        padding: 2px;
        margin-bottom: 2px;
      }
      .container > .panel:last-child {
        margin-bottom: 0;
      }
      .title {
        margin: 0 0 2px;
        font-size: 0.8rem;
        font-weight: 600;
      }
      .meta {
        color: var(--text-dim);
        font-size: 0.75rem;
        line-height: 1.7;
        white-space: nowrap;
      }
      .error {
        padding: 2px;
        color: #721c24;
        background: #f8d7da;
        border: 1px solid #f5c6cb;
        border-radius: 4px;
      }
      .actions {
        display: flex;
        gap: 2px;
        margin-top: 2px;
      }
      .actions button {
        flex: 1;
        padding: 0.25rem;
      }
      .countdown {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--text-dim);
        font-variant-numeric: tabular-nums;
      }

      /* Pairing overlay — sits above the table, does not replace it */
      .pairing-overlay {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 2px;
        padding: 2px;
        margin-bottom: 2px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 6px;
        font-size: 0.85rem;
      }
      .pairing-overlay.active {
        border-color: var(--accent, #0d6efd);
        box-shadow:
          0 0 0 1px var(--accent, #0d6efd),
          0 0 8px rgba(13, 110, 253, 0.25);
      }
      .pairing-tick {
        font-size: 1.4rem;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: var(--accent, #4a9eff);
        min-width: 1.6rem;
        text-align: center;
        line-height: 1;
      }
      .pairing-label {
        flex: 1;
        font-weight: 600;
      }
      .pairing-hint {
        color: var(--text-muted);
        font-size: 0.75rem;
      }
      .pairing-result {
        font-weight: 600;
      }
      .pairing-berserk {
        flex: 0 0 auto;
        padding: 0.35rem 0.5rem;
      }
      .pairing-berserk[aria-pressed="true"] {
        background: #fd7e14;
        border-color: #fd7e14;
        color: #fff;
        box-shadow: 0 0 0 1px rgba(253, 126, 20, 0.35);
      }
      .pairing-berserk[aria-pressed="true"]:hover {
        background: #e96b02;
        border-color: #e96b02;
      }
      .panel-heading {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      .panel-heading .title {
        flex: 1;
      }
    `];constructor(){super(),this.arenaId="",this.lobby=null,this.theme=document.documentElement.getAttribute("theme")||localStorage.getItem("theme")||"dark",this._arena=null,this._leaderboard=[],this._onlineUsers=[],this._busy=!1,this._theme=this.theme,document.documentElement.setAttribute("theme",this._theme),document.documentElement.style.colorScheme=this._theme,this._lobby=null,this._lobbyWired=!1,this._error="",this._timer=null,this._staleRefetchedPlayers=new Set,this._lastLoadedArenaId=null,this._pairingState=null,this._pairingCountdown=Vt,this._pairedName="",this._berserk=!1,this._pairingInterval=null,this._pairingTimeout=null,this._pendingArenaChallenge=null}connectedCallback(){super.connectedCallback(),this._load(),this.lobby&&this._setupLobby(),this._timer=setInterval(()=>{this._arena&&this.requestUpdate()},1e3)}updated(e){e.has("lobby")&&this.lobby&&this._setupLobby(),e.has("arenaId")&&this.arenaId&&this.arenaId!==this._lastLoadedArenaId&&this._load()}disconnectedCallback(){this._timer&&(clearInterval(this._timer),this._timer=null),this._cancelPairing(),this._pendingArenaChallenge=null,this._lobbyWired=!1,super.disconnectedCallback()}_isExpired(){return!!(this._arena&&this._arena.endTime&&Date.now()>=this._arena.endTime)}get _localCustom(){let e=p.getCustom();return(e.emoji===void 0||e.emoji===null)&&this._onlineUsers.find(s=>s.userId===p.clientId)?.meta?.country==="BOT"?{...e,emoji:"\u{1F916}"}:e}_getCountdownText(){if(!this._arena||!this._arena.endTime)return"";let e=Math.max(0,this._arena.endTime-Date.now());if(e<=0||this._arena.status==="finished")return"00:00";let t=Math.floor(e/1e3),s=Math.floor(t/60),i=t%60;if(s>=60){let a=Math.floor(s/60),r=s%60;return`${String(a).padStart(2,"0")}:${String(r).padStart(2,"0")}:${String(i).padStart(2,"0")}`}return`${String(s).padStart(2,"0")}:${String(i).padStart(2,"0")}`}_setupLobby(){!this.lobby||this._lobbyWired||(this._lobby=this.lobby,this._lobbyWired=!0,this._syncArenaPresence(),this._lobby.onUsersChange(e=>{this._onlineUsers=[...e,{userId:p.clientId,userName:p.userName,custom:this._localCustom}],this._checkStaleArenaPresence()}),this._lobby.onChallenge(e=>{e.type==="offer"?this._handleIncomingChallenge(e):this._handleArenaChallengeMessage(e)}))}_isArenaReturnRedirect(){let e=new URLSearchParams(window.location.search);return e.get("opponent.userId")?!!(e.get("tournamentId")||e.get("arenaId")||e.get("arena")):!1}async _handleIncomingChallenge(e){if(e.type!=="offer"||e.challengeeId!==p.clientId)return;let t=this._berserk,s=this._isArenaReturnRedirect();if(s)try{t||(t=localStorage.getItem("arenaBerserk")==="true"),localStorage.removeItem("arenaBerserk")}catch{}let i=this._pairingState==="counting";if(this._cancelPairing(),e.options?.tournamentId!==this.arenaId){i&&this.requestUpdate();return}let a=this._arena?.players?.some(r=>r.playerId===p.clientId&&r.active!==!1);if(!a&&s){if(this._arena||await this._load(),!this._arena?.players?.some(c=>c.playerId===p.clientId&&c.active!==!1)){let c=(p.userName||"").trim();if(!c||/^(anonymous|anon)$/i.test(c)){i&&this.requestUpdate();return}try{await this._mutate("join",{playerId:p.clientId,name:c})}catch(d){console.error("Arena auto-join failed:",d),i&&this.requestUpdate();return}if(!this._arena?.players?.some(d=>d.playerId===p.clientId&&d.active!==!1)){i&&this.requestUpdate();return}}}else if(!a){i&&this.requestUpdate();return}await this._acceptArenaChallenge(e,t)}_handleArenaChallengeMessage(e){let t=this._pendingArenaChallenge;if(!t||e.challengerId!==p.clientId||e.challengeeId!==t.opponentId)return;if(e.type==="decline"||e.type==="cancel"){this._pendingArenaChallenge=null;return}if(e.type!=="accept")return;if(!t.tableId){t.earlyAccept=e;return}if(e.tableId!==t.tableId)return;this._pendingArenaChallenge=null;let s=e.ruleType||t.ruleType,i=e.options||t.options,a=e.nextTurnId?e.nextTurnId===p.clientId:!0,r=F({tableId:e.tableId,userId:p.clientId,userName:p.userName,ruleType:s,isFirst:a,options:i,localOptions:t.berserk?{berserk:"true"}:void 0,lod:p.lod,flip:p.flip,custom:this._localCustom,opponent:{userId:t.opponentId,userName:t.opponentName,custom:t.opponentCustom}});window.location.href=r}async _acceptArenaChallenge(e,t=this._berserk){if(!this._lobby)return;let s=e.ruleType||this._arena?.ruleType||"nineball",i=e.options||this._arena?.options||{};try{t?localStorage.setItem("arenaBerserk","true"):localStorage.removeItem("arenaBerserk")}catch{}try{await this._lobby.acceptChallenge(e.challengerId,s,e.tableId,i,e.challengerName,void 0,this._localCustom)}catch(c){console.error("Arena auto-accept failed:",c);return}let a=e.nextTurnId?e.nextTurnId===p.clientId:!1,r=F({tableId:e.tableId,userId:p.clientId,userName:p.userName,ruleType:s,isFirst:a,options:i,localOptions:t?{berserk:"true"}:void 0,lod:p.lod,flip:p.flip,custom:this._localCustom,opponent:{userId:e.challengerId,userName:e.challengerName||"",custom:e.custom}});setTimeout(()=>{window.location.href=r},Ce)}async _load(){if(this.arenaId){this._busy=!0,this._error="";try{let e=await Ee(this.arenaId);this._arena=e.arena,this._leaderboard=e.leaderboard||[],this.arenaId!==this._lastLoadedArenaId&&(this._staleRefetchedPlayers.clear(),this._lastLoadedArenaId=this.arenaId),await this._syncArenaPresence()}catch(e){this._error=e.message||"Unable to load Arena."}finally{this._busy=!1,this._checkStaleArenaPresence()}}}async _join(){let e=(p.userName||"").trim();if(Q(e)){window.alert("You must change name, Anonymous is not a valid arena name");return}await this._mutate("join",{playerId:p.clientId,name:e})}async _leave(){if(this._cancelPairing(),this._lobby)try{await this._lobby.updatePresence({arenaId:void 0})}catch(e){console.error("Failed to clear arena presence:",e)}await this._mutate("leave",{playerId:p.clientId})}async _syncArenaPresence(){if(!this._lobby||!this._arena)return;let e=this._arena.players?.find(t=>t.playerId===p.clientId);try{await this._lobby.updatePresence({arenaId:e?.active!==!1&&e?this.arenaId:void 0,type:"heartbeat"})}catch(t){console.error("Failed to update Arena presence:",t)}}_checkStaleArenaPresence(){if(!this._arena||!this._lobby)return;let e=this._onlineUsers.find(t=>t.userId!==p.clientId&&t.arenaId===this.arenaId&&!this._staleRefetchedPlayers.has(t.userId)&&!this._arena.players?.some(s=>s.playerId===t.userId));e&&this._refetchArenaFor(e.userId)}_refetchArenaFor(e){this._busy||this._staleRefetchedPlayers.has(e)||(this._staleRefetchedPlayers.add(e),this._load())}async _mutate(e,t){this._busy=!0,this._error="";try{let s=await fetch(`${I}/api/arena/${encodeURIComponent(this.arenaId)}/${e}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),i=await s.json();if(!s.ok)throw new Error(i.error||`${e} failed (${s.status})`);await this._load()}catch(s){this._error=s.message||`Unable to ${e} Arena.`,this._busy=!1,this._checkStaleArenaPresence()}}_getPairingCandidates(){let e=p.clientId,t=[],s=[],i=[];for(let a of this._leaderboard){if(a.playerId===e)continue;let r=Wt(a.playerId),c=this._arena?.players?.find(m=>m.playerId===a.playerId),l=this._onlineUsers.find(m=>m.userId===a.playerId),d=!r&&!!l?.tableId,u=c?.active!==!1&&(r||!!(l&&!d)),h={playerId:a.playerId,name:a.name,playing:d,bot:r,available:u};i.push(h),u&&(r?s.push(a):t.push(a))}return{candidates:t.length>0?t:s,diagnostics:i}}_findEligibleOpponents(){return this._getPairingCandidates().candidates}_startPairing(){this._pairingState!=="counting"&&(this._pairingState="counting",this._pairingCountdown=this._getPairingCandidates().candidates.some(e=>!Wt(e.playerId))?Mn:Vt,this._pairedName="",this._pairingInterval=setInterval(()=>this._onPairingTick(),1e3))}_cancelPairing(){this._pairingInterval&&(clearInterval(this._pairingInterval),this._pairingInterval=null),this._pairingTimeout&&(clearTimeout(this._pairingTimeout),this._pairingTimeout=null),this._pairingState=null,this._pairingCountdown=Vt,this._pairedName="",this._berserk=!1}_onPairingTick(){let e=this._arena,t=p.clientId,s=e?.players?.some(a=>a.playerId===t&&a.active!==!1),i=e?.status==="active"&&Date.now()<(e?.endTime||0);if(!s||!i){this._cancelPairing();return}if(this._pairingCountdown-=1,this._pairingCountdown<=0){clearInterval(this._pairingInterval),this._pairingInterval=null,this._executePairing();return}this.requestUpdate()}_getOpponentHistory(){if(!this.arenaId)return[];try{let e=localStorage.getItem(`arena_opponents_${this.arenaId}`);return e?JSON.parse(e):[]}catch{return[]}}_recordOpponentHistory(e){if(!(!this.arenaId||!e))try{let t=this._getOpponentHistory();t.push(e),t.length>10&&t.shift(),localStorage.setItem(`arena_opponents_${this.arenaId}`,JSON.stringify(t))}catch(t){console.error("Failed to save opponent history:",t)}}async _executePairing(){let e=this._berserk;this._berserk=!1;let{candidates:t,diagnostics:s}=this._getPairingCandidates();if(t.length===0){console.log("[Arena pairing]",{candidates:s,choice:null}),this._pairingState="no-opponent",this._pairingTimeout=setTimeout(()=>this._cancelPairing(),ci);return}let i=this._getOpponentHistory(),a={};for(let u of i)a[u]=(a[u]||0)+1;let r=1/0;for(let u of t){let h=a[u.playerId]||0;h<r&&(r=h)}let c=t.filter(u=>(a[u.playerId]||0)===r),l=c[Math.floor(Math.random()*c.length)];this._recordOpponentHistory(l.playerId);let d=s.find(u=>u.playerId===l.playerId);console.log("[Arena pairing]",{candidates:s,choice:d}),this._pairedName=l.name,this._pairingState="paired";try{await this._initiateChallenge(l,e)}catch(u){console.error("Pairing challenge failed:",u)}this._pairingTimeout=setTimeout(()=>this._cancelPairing(),ci)}async _initiateChallenge(e,t=this._berserk){let s=this._arena,i=s?.ruleType||"nineball",a=s?.options||{},r=s?.id||"";if(Wt(e.playerId)){let d=Nn[e.playerId]||e.name,u="arena-bot-"+Math.random().toString(36).slice(2,4),h=F({tableId:u,userId:p.clientId,userName:p.userName,ruleType:i,isFirst:!0,options:a,bot:d,lod:p.lod,custom:this._localCustom,opponent:{userId:e.playerId,userName:e.name,custom:e.custom},flip:p.flip,localOptions:t?{berserk:"true"}:void 0});window.location.href=h+`&tournamentId=${encodeURIComponent(r)}`;return}if(!this._lobby){console.error("Pairing: no lobby connection");return}let c={...a,tournamentId:r},l={opponentId:e.playerId,opponentName:e.name,opponentCustom:e.custom||this._onlineUsers.find(d=>d.userId===e.playerId)?.custom,ruleType:i,options:c,berserk:t,tableId:null,earlyAccept:null};this._pendingArenaChallenge=l;try{let d=await this._lobby.challenge(e.playerId,i,c,void 0,this._localCustom);if(l.tableId=d,l.earlyAccept){let u=l.earlyAccept;l.earlyAccept=null,this._handleArenaChallengeMessage(u)}}catch(d){throw this._pendingArenaChallenge===l&&(this._pendingArenaChallenge=null),d}}_renderPairingOverlay(){return this._pairingState==="counting"?o` <div
        class="pairing-overlay active"
        role="status"
        aria-live="polite"
      >
        <div
          class="pairing-tick"
          aria-label="Seconds remaining: ${this._pairingCountdown}"
        >
          ${this._pairingCountdown}
        </div>
        <div class="pairing-label">Pairing…</div>
        <div class="pairing-hint">Finding an opponent</div>
        <button
          class="pairing-berserk"
          type="button"
          title="Half shot time for DOUBLE points"
          aria-pressed=${this._berserk}
          @click=${()=>{this._berserk=!this._berserk}}
        >
          ${g.t("Berserk")} 🚀
        </button>
        <button type="button" @click=${this._cancelPairing}>
          ${g.t("Cancel")}
        </button>
      </div>`:this._pairingState==="paired"?o` <div
        class="pairing-overlay active"
        role="status"
        aria-live="assertive"
      >
        <div class="pairing-result">Paired with ${this._pairedName}</div>
      </div>`:this._pairingState==="no-opponent"?o` <div
        class="pairing-overlay"
        role="status"
        aria-live="assertive"
      >
        <div class="pairing-result">No available opponents</div>
      </div>`:null}render(){let e=this._arena,t=p.clientId,s=e?.players?.find(h=>h.playerId===t),i=!!s,a=s?.active!==!1,r=this._isExpired(),c=e?.status==="active"&&!r,l=i&&a&&c&&this._pairingState===null,d=this._pairingState!==null,u=this._renderPairingOverlay();return o`<div class="container">
      ${this._error?o`<div class="error" role="alert">${this._error}</div>`:""}
      ${!e&&!this._error?o`<section class="panel"><div class="empty">Loading Arena…</div></section>`:""}
      ${e?o` <section class="panel">
                <div class="meta">
                  Status: ${r?"complete":e.status} ·
                  ${e.durationMinutes} minutes · ${e.players.length}
                  participant${e.players.length===1?"":"s"} ·
                  ${r?"Ended":"Ends"}:
                  ${new Date(e.endTime).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}
                </div>
                ${r?"":o`<div class="actions">
                        <button
                          type="button"
                          ?disabled=${this._busy||d}
                          @click=${this._load}
                        >
                          ${g.t("Refresh")}
                        </button>
                        ${i&&a?o`<button
                                class="btn-leave"
                                type="button"
                                ?disabled=${this._busy}
                                @click=${this._leave}
                              >
                                ${g.t("Leave Arena")}
                              </button>`:o`<button
                                class="btn-accept"
                                type="button"
                                ?disabled=${this._busy||!c}
                                title="Joining arena makes you available for pairing"
                                @click=${this._join}
                              >
                                ${g.t("Join Arena")}
                              </button>`}
                        ${l?o`<button
                                class="btn-challenge"
                                type="button"
                                title="Seek available opponent"
                                @click=${this._startPairing}
                              >
                                ${g.t("Pair")}
                              </button>`:""}
                      </div>`}
              </section>
              <section class="panel">
                ${u}
                <arena-leaderboard
                  .standings=${this._leaderboard}
                  .players=${e.players}
                  .onlineUsers=${this._onlineUsers}
                  .expired=${r}
                  countdown=${this._getCountdownText()}
                ></arena-leaderboard>
              </section>`:""}
    </div>`}};customElements.define("arena-view",Kt);var Qt=class extends _{static properties={arenaId:{type:String},lobby:{type:Object},theme:{type:String,reflect:!0},_arenaName:{state:!0}};static styles=[L,x,b`
      :host {
        display: block;
      }
      .panel-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 0;
        margin-bottom: 2px;
        gap: 0.5rem;
      }
      .arena-title {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--text);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        flex: 1;
        min-width: 0;
      }
      .loading {
        color: var(--text-muted);
        font-size: 0.75rem;
      }
      .manage-link {
        font-size: 0.75rem;
        color: var(--text-muted);
        text-decoration: none;
        flex-shrink: 0;
      }
      .manage-link:hover {
        text-decoration: underline;
        color: var(--text);
      }
      .btn-close {
        background: transparent;
        border: 1px solid var(--border);
        border-radius: 4px;
        color: var(--text);
        cursor: pointer;
        padding: 0.15rem 0.4rem;
        font: inherit;
        font-size: 0.8rem;
        flex-shrink: 0;
      }
      .btn-close:hover {
        background: var(--surface-hover, rgba(255, 255, 255, 0.08));
      }
      .content {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
    `];constructor(){super(),this.arenaId="",this.lobby=null,this.theme="",this._arenaName=""}connectedCallback(){super.connectedCallback(),this._loadArenaName()}updated(e){e.has("arenaId")&&this.arenaId&&this._loadArenaName()}async _loadArenaName(){if(this.arenaId)try{let e=await Ee(this.arenaId);if(e.arena){let t=e.arena,s=t.creatorName?o`${Te(t.ruleType,t.options)}
            ${t.creatorName}`:"Arena";this._arenaName=s}}catch(e){e.status?this._arenaName="Arena no longer available":console.error("Failed to load arena name:",e)}}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){return o`
      <div class="panel-bar">
        <div class="arena-title">
          ${this._arenaName||o`<span class="loading">Loading...</span>`}
        </div>
        <a class="manage-link" href="arena">Manage Arenas ↗</a>
        <button
          type="button"
          class="btn-close"
          @click=${this._close}
          aria-label=${g.t("Close Arena")}
        >
          ✕ ${g.t("Close")}
        </button>
      </div>
      <div class="content">
        <arena-view
          .arenaId=${this.arenaId}
          .lobby=${this.lobby}
          .theme=${this.theme}
        ></arena-view>
        <arena-chat .arenaId=${this.arenaId}></arena-chat>
      </div>
    `}};customElements.define("arena-panel",Qt);pe("lobby");var Xt=class extends _{static properties={_theme:{type:String,reflect:!0,attribute:"theme"},_sidebarOpen:{type:Boolean},_activeArenaId:{state:!0},_lobby:{state:!0}};static styles=Us;constructor(){super(),console.log("URL:",window.location.href),console.log("Search params:",Object.fromEntries(new URLSearchParams(window.location.search))),this._theme=document.documentElement.getAttribute("theme")||"light",this._sidebarOpen=!1;let e=new URLSearchParams(window.location.search);this._activeArenaId=e.get("tournamentId")||e.get("arenaId")||e.get("arena")||null,this._lobby=null,this._gameLaunchScheduled=!1,this.addEventListener("user-list-toggle",t=>{this._sidebarOpen=t.detail.expanded}),this.addEventListener("arena-select",t=>{this._activeArenaId=t.detail.arenaId;let s=new URL(window.location.href);s.searchParams.set("tournamentId",t.detail.arenaId),window.history.replaceState({},"",s.pathname+s.search),this._scrollToArenaPanel("nearest")}),this.addEventListener("lobby-ready",t=>{this._lobby=t.detail?.lobby??null}),window.addEventListener("popstate",()=>{let t=new URLSearchParams(window.location.search),s=t.get("tournamentId")||t.get("arenaId")||t.get("arena")||null;s!==this._activeArenaId&&(this._activeArenaId=s)})}firstUpdated(){super.firstUpdated(),this._activeArenaId&&this._scrollToArenaPanel("start")}_scrollToArenaPanel(e){requestAnimationFrame(()=>{this.shadowRoot.querySelector(".arenas-row")?.scrollIntoView({behavior:"smooth",block:e})})}_closeArenaPanel=()=>{this._activeArenaId=null;let e=new URL(window.location.href);(e.searchParams.has("tournamentId")||e.searchParams.has("arenaId")||e.searchParams.has("arena"))&&(e.searchParams.delete("tournamentId"),e.searchParams.delete("arenaId"),e.searchParams.delete("arena"),e.searchParams.delete("opponent.userId"),e.searchParams.delete("opponent.userName"),e.searchParams.delete("ruletype"),e.searchParams.delete("nextTurnId"),window.history.replaceState({},"",e.pathname+(e.search?e.search:"")))};get _session(){return this.shadowRoot.querySelector("lobby-session")}_launchMatch=e=>{if(this._gameLaunchScheduled)return;let{match:t,userId:s,userName:i,custom:a}=e.detail;if(!t?.tableId)return;this._gameLaunchScheduled=!0;let r=F({tableId:t.tableId,userId:s,userName:i,ruleType:t.ruleType||"standard",isFirst:!!t.isFirst,options:t.options,lod:p.lod,flip:p.flip,custom:a,opponent:t.opponentId?{userId:t.opponentId,userName:t.opponentName,custom:t.opponentCustom}:void 0});setTimeout(()=>{window.location.href=r},Ce)};_launchBot=e=>{let{user:t,ruleType:s,options:i,userId:a,userName:r,custom:c}=e.detail;if(!t)return;let l="bot-"+Math.random().toString(36).slice(2,4);window.location.href=F({tableId:l,userId:a,userName:r,ruleType:s,isFirst:!0,options:i,bot:t.userName,lod:p.lod,flip:p.flip,custom:c})};render(){return o`
      <lobby-session
        @match-ready=${this._launchMatch}
        @bot-challenge=${this._launchBot}
      >
        <app-topbar
          no-lobby-link
          name-hint
          @theme-changed=${e=>{this._theme=e.detail}}
        ></app-topbar>
        <div class="container">
          <main class="${this._sidebarOpen?"has-sidebar":""}">
            <div class="solo">
              <div class="panel">
                <div class="panel-title">${g.t("Solo Practice")}</div>
                <solo-panel></solo-panel>
              </div>
            </div>
            <online-panel class="panel">
              <online-users ?sidebar=${this._sidebarOpen}></online-users>
            </online-panel>
            <div class="arenas-row">
              <div class="arena-col panel">
                ${this._activeArenaId?o`<arena-panel
                        .arenaId=${this._activeArenaId}
                        .lobby=${this._lobby||this._session?.lobby}
                        .theme=${this._theme}
                        @close=${this._closeArenaPanel}
                      ></arena-panel>`:o`<active-arenas selectable></active-arenas>`}
              </div>
            </div>
            <div class="info-row"><info-panel></info-panel></div>
          </main>
        </div>
      </lobby-session>
    `}};customElements.define("lobby-app",Xt);})();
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
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
lit-html/directives/repeat.js:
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

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
