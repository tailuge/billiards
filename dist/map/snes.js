"use strict";(()=>{var Xe=globalThis,Qe=Xe.ShadowRoot&&(Xe.ShadyCSS===void 0||Xe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Tt=Symbol(),Ds=new WeakMap,Le=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==Tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Qe&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=Ds.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&Ds.set(t,e))}return e}toString(){return this.cssText}},Fs=o=>new Le(typeof o=="string"?o:o+"",void 0,Tt),R=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((s,n,d)=>s+(p=>{if(p._$cssResult$===!0)return p.cssText;if(typeof p=="number")return p;throw Error("Value passed to 'css' function must be a 'css' function result: "+p+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+o[d+1],o[0]);return new Le(t,o,Tt)},Hs=(o,e)=>{if(Qe)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),n=Xe.litNonce;n!==void 0&&s.setAttribute("nonce",n),s.textContent=t.cssText,o.appendChild(s)}},$t=Qe?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return Fs(t)})(o):o;var{is:li,defineProperty:ci,getOwnPropertyDescriptor:di,getOwnPropertyNames:hi,getOwnPropertySymbols:pi,getPrototypeOf:ui}=Object,Ze=globalThis,Ys=Ze.trustedTypes,fi=Ys?Ys.emptyScript:"",mi=Ze.reactiveElementPolyfillSupport,Pe=(o,e)=>o,Rt={toAttribute(o,e){switch(e){case Boolean:o=o?fi:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Gs=(o,e)=>!li(o,e),Ws={attribute:!0,type:String,converter:Rt,reflect:!1,useDefault:!1,hasChanged:Gs};Symbol.metadata??=Symbol("metadata"),Ze.litPropertyMetadata??=new WeakMap;var ee=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ws){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),n=this.getPropertyDescriptor(e,s,t);n!==void 0&&ci(this.prototype,e,n)}}static getPropertyDescriptor(e,t,s){let{get:n,set:d}=di(this.prototype,e)??{get(){return this[t]},set(p){this[t]=p}};return{get:n,set(p){let b=n?.call(this);d?.call(this,p),this.requestUpdate(e,b,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ws}static _$Ei(){if(this.hasOwnProperty(Pe("elementProperties")))return;let e=ui(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Pe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Pe("properties"))){let t=this.properties,s=[...hi(t),...pi(t)];for(let n of s)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,n]of t)this.elementProperties.set(s,n)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let n=this._$Eu(t,s);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let n of s)t.unshift($t(n))}else e!==void 0&&t.push($t(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Hs(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,s);if(n!==void 0&&s.reflect===!0){let d=(s.converter?.toAttribute!==void 0?s.converter:Rt).toAttribute(t,s.type);this._$Em=e,d==null?this.removeAttribute(n):this.setAttribute(n,d),this._$Em=null}}_$AK(e,t){let s=this.constructor,n=s._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let d=s.getPropertyOptions(n),p=typeof d.converter=="function"?{fromAttribute:d.converter}:d.converter?.fromAttribute!==void 0?d.converter:Rt;this._$Em=n;let b=p.fromAttribute(t,d.type);this[n]=b??this._$Ej?.get(n)??b,this._$Em=null}}requestUpdate(e,t,s,n=!1,d){if(e!==void 0){let p=this.constructor;if(n===!1&&(d=this[e]),s??=p.getPropertyOptions(e),!((s.hasChanged??Gs)(d,t)||s.useDefault&&s.reflect&&d===this._$Ej?.get(e)&&!this.hasAttribute(p._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:n,wrapped:d},p){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,p??t??this[e]),d!==!0||p!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,d]of this._$Ep)this[n]=d;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[n,d]of s){let{wrapped:p}=d,b=this[n];p!==!0||this._$AL.has(n)||b===void 0||this.C(n,void 0,d,b)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[Pe("elementProperties")]=new Map,ee[Pe("finalized")]=new Map,mi?.({ReactiveElement:ee}),(Ze.reactiveElementVersions??=[]).push("2.1.2");var Ut=globalThis,Js=o=>o,et=Ut.trustedTypes,Ks=et?et.createPolicy("lit-html",{createHTML:o=>o}):void 0,en="$lit$",oe=`lit$${Math.random().toFixed(9).slice(2)}$`,tn="?"+oe,gi=`<${tn}>`,fe=document,Oe=()=>fe.createComment(""),Ue=o=>o===null||typeof o!="object"&&typeof o!="function",jt=Array.isArray,bi=o=>jt(o)||typeof o?.[Symbol.iterator]=="function",At=`[ 	
\f\r]`,Ne=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qs=/-->/g,Vs=/>/g,pe=RegExp(`>|${At}(?:([^\\s"'>=/]+)(${At}*=${At}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xs=/'/g,Qs=/"/g,sn=/^(?:script|style|textarea|title)$/i,Bt=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),x=Bt(1),xa=Bt(2),Sa=Bt(3),me=Symbol.for("lit-noChange"),U=Symbol.for("lit-nothing"),Zs=new WeakMap,ue=fe.createTreeWalker(fe,129);function nn(o,e){if(!jt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ks!==void 0?Ks.createHTML(e):e}var yi=(o,e)=>{let t=o.length-1,s=[],n,d=e===2?"<svg>":e===3?"<math>":"",p=Ne;for(let b=0;b<t;b++){let u=o[b],w,C,k=-1,_=0;for(;_<u.length&&(p.lastIndex=_,C=p.exec(u),C!==null);)_=p.lastIndex,p===Ne?C[1]==="!--"?p=qs:C[1]!==void 0?p=Vs:C[2]!==void 0?(sn.test(C[2])&&(n=RegExp("</"+C[2],"g")),p=pe):C[3]!==void 0&&(p=pe):p===pe?C[0]===">"?(p=n??Ne,k=-1):C[1]===void 0?k=-2:(k=p.lastIndex-C[2].length,w=C[1],p=C[3]===void 0?pe:C[3]==='"'?Qs:Xs):p===Qs||p===Xs?p=pe:p===qs||p===Vs?p=Ne:(p=pe,n=void 0);let c=p===pe&&o[b+1].startsWith("/>")?" ":"";d+=p===Ne?u+gi:k>=0?(s.push(w),u.slice(0,k)+en+u.slice(k)+oe+c):u+oe+(k===-2?b:c)}return[nn(o,d+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},je=class o{constructor({strings:e,_$litType$:t},s){let n;this.parts=[];let d=0,p=0,b=e.length-1,u=this.parts,[w,C]=yi(e,t);if(this.el=o.createElement(w,s),ue.currentNode=this.el.content,t===2||t===3){let k=this.el.content.firstChild;k.replaceWith(...k.childNodes)}for(;(n=ue.nextNode())!==null&&u.length<b;){if(n.nodeType===1){if(n.hasAttributes())for(let k of n.getAttributeNames())if(k.endsWith(en)){let _=C[p++],c=n.getAttribute(k).split(oe),B=/([.?@])?(.*)/.exec(_);u.push({type:1,index:d,name:B[2],strings:c,ctor:B[1]==="."?Lt:B[1]==="?"?Pt:B[1]==="@"?Nt:_e}),n.removeAttribute(k)}else k.startsWith(oe)&&(u.push({type:6,index:d}),n.removeAttribute(k));if(sn.test(n.tagName)){let k=n.textContent.split(oe),_=k.length-1;if(_>0){n.textContent=et?et.emptyScript:"";for(let c=0;c<_;c++)n.append(k[c],Oe()),ue.nextNode(),u.push({type:2,index:++d});n.append(k[_],Oe())}}}else if(n.nodeType===8)if(n.data===tn)u.push({type:2,index:d});else{let k=-1;for(;(k=n.data.indexOf(oe,k+1))!==-1;)u.push({type:7,index:d}),k+=oe.length-1}d++}}static createElement(e,t){let s=fe.createElement("template");return s.innerHTML=e,s}};function ke(o,e,t=o,s){if(e===me)return e;let n=s!==void 0?t._$Co?.[s]:t._$Cl,d=Ue(e)?void 0:e._$litDirective$;return n?.constructor!==d&&(n?._$AO?.(!1),d===void 0?n=void 0:(n=new d(o),n._$AT(o,t,s)),s!==void 0?(t._$Co??=[])[s]=n:t._$Cl=n),n!==void 0&&(e=ke(o,n._$AS(o,e.values),n,s)),e}var Mt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,n=(e?.creationScope??fe).importNode(t,!0);ue.currentNode=n;let d=ue.nextNode(),p=0,b=0,u=s[0];for(;u!==void 0;){if(p===u.index){let w;u.type===2?w=new Be(d,d.nextSibling,this,e):u.type===1?w=new u.ctor(d,u.name,u.strings,this,e):u.type===6&&(w=new Ot(d,this,e)),this._$AV.push(w),u=s[++b]}p!==u?.index&&(d=ue.nextNode(),p++)}return ue.currentNode=fe,n}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},Be=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,n){this.type=2,this._$AH=U,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ke(this,e,t),Ue(e)?e===U||e==null||e===""?(this._$AH!==U&&this._$AR(),this._$AH=U):e!==this._$AH&&e!==me&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):bi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==U&&Ue(this._$AH)?this._$AA.nextSibling.data=e:this.T(fe.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,n=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=je.createElement(nn(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===n)this._$AH.p(t);else{let d=new Mt(n,this),p=d.u(this.options);d.p(t),this.T(p),this._$AH=d}}_$AC(e){let t=Zs.get(e.strings);return t===void 0&&Zs.set(e.strings,t=new je(e)),t}k(e){jt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,n=0;for(let d of e)n===t.length?t.push(s=new o(this.O(Oe()),this.O(Oe()),this,this.options)):s=t[n],s._$AI(d),n++;n<t.length&&(this._$AR(s&&s._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=Js(e).nextSibling;Js(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},_e=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,n,d){this.type=1,this._$AH=U,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=d,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=U}_$AI(e,t=this,s,n){let d=this.strings,p=!1;if(d===void 0)e=ke(this,e,t,0),p=!Ue(e)||e!==this._$AH&&e!==me,p&&(this._$AH=e);else{let b=e,u,w;for(e=d[0],u=0;u<d.length-1;u++)w=ke(this,b[s+u],t,u),w===me&&(w=this._$AH[u]),p||=!Ue(w)||w!==this._$AH[u],w===U?e=U:e!==U&&(e+=(w??"")+d[u+1]),this._$AH[u]=w}p&&!n&&this.j(e)}j(e){e===U?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Lt=class extends _e{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===U?void 0:e}},Pt=class extends _e{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==U)}},Nt=class extends _e{constructor(e,t,s,n,d){super(e,t,s,n,d),this.type=5}_$AI(e,t=this){if((e=ke(this,e,t,0)??U)===me)return;let s=this._$AH,n=e===U&&s!==U||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,d=e!==U&&(s===U||n);n&&this.element.removeEventListener(this.name,this,s),d&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ot=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){ke(this,e)}};var vi=Ut.litHtmlPolyfillSupport;vi?.(je,Be),(Ut.litHtmlVersions??=[]).push("3.3.2");var an=(o,e,t)=>{let s=t?.renderBefore??e,n=s._$litPart$;if(n===void 0){let d=t?.renderBefore??null;s._$litPart$=n=new Be(e.insertBefore(Oe(),d),d,void 0,t??{})}return n._$AI(o),n};var zt=globalThis,j=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=an(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return me}};j._$litElement$=!0,j.finalized=!0,zt.litElementHydrateSupport?.({LitElement:j});var wi=zt.litElementPolyfillSupport;wi?.({LitElement:j});(zt.litElementVersions??=[]).push("4.2.2");var ge=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),Ee=o=>new Map([...o].map(([e,t])=>[t,e])),on=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),xi=Ee(on),Si=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),Ci=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),rn=new Map([["presence","p"],["challenge","c"],["chat","m"]]),ki=Ee(rn),ln=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),_i=new Map([...ln].map(([o,e])=>[o,Ee(e)])),Dt=new Map([["sagu-eat","E"]]),cn=Ee(Dt),dn=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),Ei=Ee(dn),hn=new Map([["tableId","T"],["ruleType","r"]]),Ii=Ee(hn);function Ti(o,e){return Object.fromEntries(Object.entries(o).map(([t,s])=>[e.get(t)??t,s]))}function pn(o,e){return ge(o)?Ti(o,e):o}function tt(o,e){return typeof o=="string"?e.get(o)??o:o}function $i(o){return ge(o)?Object.fromEntries(Object.entries(o).map(([e,t])=>{let s=hn.get(e)??e;return[s,s==="r"?tt(t,Dt):t]})):o}function Ri(o){return ge(o)?Object.fromEntries(Object.entries(o).map(([e,t])=>{let s=e==="r"?tt(t,cn):t;return[Ii.get(e)??e,s]})):o}function Ft(o){let e=typeof o.messageType=="string"?o.messageType:void 0,t=e!==void 0?ln.get(e):void 0,s=Object.fromEntries(Object.entries(o).map(([n,d])=>{let p=Si.get(n)??on.get(n)??n,b=d;return n==="meta"?b=pn(d,dn):n==="seek"?b=$i(d):n==="messageType"?b=rn.get(d)??d:n==="type"?b=t?.get(d)??d:n==="ruleType"&&(b=tt(d,Dt)),[p,b]}));return JSON.stringify(s)}function st(o){if(!ge(o))return o;let e=o.m,t=typeof e=="string"?ki.get(e)??e:o.messageType,s=typeof t=="string"?Ci.get(t):void 0,n=typeof t=="string"?_i.get(t):void 0;return Object.fromEntries(Object.entries(o).map(([d,p])=>{let b=s?.get(d)??xi.get(d)??d,u=p;return d==="meta"?u=pn(p,Ei):d==="s"?u=Ri(p):d==="m"?u=typeof e=="string"?t:p:d==="t"?u=n?.get(p)??p:d==="r"&&(u=tt(p,cn)),[b,u]}))}function Ai(o){let e=/^(\d+):(\d+)$/.exec(o);if(e)return Number(e[1])*1e3+Number(e[2])*10}function Ht(o,e=!1,t){let s;try{s=JSON.parse(o)}catch{return o}if(!ge(s))return o;e&&s.m===void 0&&s.messageType===void 0&&(s={...s,messageType:"presence"});let n=st(s);if(t!==void 0&&ge(n)&&ge(n.meta)){let d=Ai(t);d!==void 0&&n.meta.ts===void 0&&(n={...n,meta:{...n.meta,ts:d}})}return JSON.stringify(n)}var Ie={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:o=>`/publish/table/${o}`,TABLE_SUBSCRIBE:o=>`/subscribe/table/${o}`},un="ws+meta.nchan";function Mi(o,e){return{messageType:"presence",type:"join",userId:o,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function Li(o){let e=[];for(let t=0;t+1<o.length;t+=2)e.push(Mi(String(o[t+1]),String(o[t]??"")));return e}var nt=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let s=window.location.protocol;this.server=`${s}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,s={}){let n=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let d=Ft(t),p=new AbortController,b=setTimeout(()=>p.abort(),2e4),u;try{u=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:d,keepalive:s.keepalive,signal:p.signal})}finally{clearTimeout(b)}if(!u.ok)throw new Error(`Publish failed: ${u.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>Ht(e,!1,t))}async publishPresence(e,t){return this.publish(Ie.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=Ft({...e,messageType:"presence"}),s=new AbortController,n=setTimeout(()=>s.abort(),2e4),d;try{d=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:s.signal})}finally{clearTimeout(n)}if(!d.ok)throw new Error(`Presence heartbeat failed: ${d.status}`)}async publishChallenge(e,t){return this.publish(Ie.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(Ie.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,s,n){return this.publish(Ie.TABLE_PUBLISH(e),{...t,senderId:s},n)}async fetchPresenceSnapshot(e){let t=new AbortController,s=setTimeout(()=>t.abort(),3e3);try{let n=[];e&&n.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&n.push("s=1");let d=n.length>0?`?${n.join("&")}`:"",p=await fetch(this.getHttpUrl(`/api/online/presence${d}`),{cache:"no-store",signal:t.signal});if(!p.ok)throw new Error(`Snapshot failed: ${p.status}`);let b=await p.json();return{users:Array.isArray(b.names)?Li(b.names):b.users.map(st),challenges:(b.challenges??[]).map(st)}}finally{clearTimeout(s)}}subscribePresence(e,t){let s=`uid=${encodeURIComponent(e)}`,n=typeof document<"u"?document.referrer:"";n&&(s+=`&ref=${encodeURIComponent(n.split(/[?#]/)[0])}`);let d=`${Ie.PRESENCE_SUBSCRIBE}?${s}`;return this.subscribe(d,t,{assumePresence:!0})}subscribeTable(e,t,s,n){let d=`${Ie.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return n?.isSpectator&&(d+="&spectator=1"),this.subscribe(d,s,{wsMeta:!0})}subscribe(e,t,s){let n=this.getWsUrl(e),d=()=>new Date().toISOString().slice(11,23),p=null,b=!1,u=0,w=8e3,C=6e4,k=null,_=!0,c,B=2e4,T=null,Y={stop:()=>{b=!0,k&&(clearTimeout(k),k=null),T&&(clearTimeout(T),T=null),p&&(p.close(),p=null)},ready:null,get lastEventId(){return c}},G;Y.ready=new Promise(q=>{G=q});let Fe=()=>{if(b)return;if(p&&p.readyState<=WebSocket.OPEN){G();return}let q=s?.wsMeta&&!_&&c?c:void 0;q&&console.log(`reconnecting at ${q}`);let ye=q?Ni(n,q):n,D=s?.wsMeta?new globalThis.WebSocket(ye,un):new globalThis.WebSocket(ye);p=D,T&&clearTimeout(T),T=setTimeout(()=>{console.warn(`[NchanClient ${d()}] Connection to ${n} timed out after ${B}ms, forcing reconnect`),p?.close()},B),T.unref?.(),D.onmessage=F=>{let J=F.data,ve;if(s?.wsMeta&&D.protocol===un){let se=J.indexOf(`

`);if(se!==-1){let re=Pi(J.slice(0,se),"id");re&&(c=re,ve=re),J=J.slice(se+2)}}this.record(J,ve),t(Ht(J,s?.assumePresence===!0,ve))},D.onopen=()=>{let F=!_;_=!1,u=0,k&&(clearTimeout(k),k=null),T&&(clearTimeout(T),T=null),G(),F&&Y.onReconnect&&Y.onReconnect()},D.onclose=F=>{if(T&&(clearTimeout(T),T=null),!b){if(u>=10){console.error(`[NchanClient ${d()}] Max reconnect attempts reached for ${n}, giving up`);return}let J=Math.min(Math.pow(2,u)*w,C);u++,k=setTimeout(Fe,J),k.unref?.()}},D.onerror=F=>{console.error(`[NchanClient ${d()}] WebSocket error on ${n}:`,F),D.onerror=null,D.close()}};return Fe(),Y}};function Pi(o,e){for(let t of o.split(`
`)){let s=t.indexOf(":");if(s===-1||t.slice(0,s).trim()!==e)continue;let n=t.slice(s+1).trim();if(n)return n}}function Ni(o,e){let t=o.includes("?")?"&":"?";return`${o}${t}last_event_id=${encodeURIComponent(e)}`}function fn(o){return o.type==="table:leave"&&!!o.data?.isSpectator}function it(o){if(!o||o.trim()==="")return null;try{return JSON.parse(o)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function mn(){return Math.random().toString(36).slice(2,6)}var at=class o{static dedupeChallenges(e){let t=new Set;for(let s of e)s.type!=="offer"&&t.add(o.interactionKey(s));return e.filter(s=>s.type!=="offer"?!0:!t.has(o.interactionKey(s)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function Oi(o,e){let t={...o,...e};for(let[s,n]of Object.entries(e))n===null&&delete t[s];return(o.meta||e.meta)&&(t.meta={...o.meta,...e.meta}),t}var ot=class{constructor(e,t,s={}){this.nchan=e;this.currentUser=t;this.options=s;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=s.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,s=>{this.handleIncomingMessage(s)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(s=>{console.error("Failed to refresh presence on reconnect:",s)})},await this.subscription.ready;for(let s=1;;s++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(n){let d=Math.min(Math.pow(2,s)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${s}), retrying in ${d}ms:`,n),await new Promise(p=>setTimeout(p,d))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let s=new Set(this.unsettledChallengeMessages.map(n=>n.tableId));for(let n of e.challenges)s.has(n.tableId)||this.unsettledChallengeMessages.push(n)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let s of t)this.applyPresence(s);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(s=>[s.userId,{...s,meta:{...s.meta,ts:t,origin:s.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let s=t();s&&typeof s.catch=="function"&&s.catch(n=>console.error(`[Lobby] ${e} hook failed:`,n))}catch(s){console.error(`[Lobby] ${e} hook failed:`,s)}}async challenge(e,t,s,n,d){let p=mn();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:p,options:s,nextTurnId:n,custom:d}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:p})),p}async acceptChallenge(e,t,s,n,d,p,b){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:d??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:s,options:n,nextTurnId:p,custom:b}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:s})),await this.updatePresence({tableId:s,ruleType:t,options:n})}async declineChallenge(e,t,s){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:s??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=it(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let s=t?Oi(t,e):e,n=!t||this.hasMeaningfulChange(t,s);this.users.set(e.userId,s),n&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=at.dedupeChallenges(this.unsettledChallengeMessages);for(let s of e)this.emitIfRelevant(s);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let s of t)s()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var rt=class o{constructor(e,t,s,n,d=!1,p,b,u,w){this.nchan=e;this.tableId=t;this.userId=s;this.lobby=n;this.isSpectator=d;this.onClosed=u;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=w?.maxSize??1e3,this.initialRetryDelayMs=w?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=w?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(C=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(_=>_()),this.preJoinQueue.splice(0).forEach(_=>this.messageListeners.forEach(c=>c(_))),C()}}),p&&this.messageListeners.push(p),b&&this.bothJoinedListeners.push(b)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((s,n)=>{this.publishQueue.push({type:e,data:t,resolve:s,reject:n}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((s,n)=>{let d=p=>{if(this.isClosed){n(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>s()).catch(b=>{if(this.isClosed){n(b);return}let u=Math.min(Math.pow(2,p+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>d(p+1),u)})};d(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=it(e);if(!t||!t.type)return;let s=t.meta?.msgId;if(typeof s=="string"){if(this.seenMsgIds.has(s))return;if(this.seenMsgIds.set(s,!0),this.seenMsgIds.size>o.MAX_SEEN_MSG_IDS){let n=this.seenMsgIds.keys().next().value;n!==void 0&&this.seenMsgIds.delete(n)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!fn(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let d=t.data?.id||t.senderId;d&&(this.seenIds.add(d),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&d!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(p=>p())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(n=>n(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let s=e.meta.ts;return typeof s!="number"?!1:s-t<o.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var lt=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new nt(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(n=>n.leave(e)));let s=[...this.activeTables];this.activeTables=[],await Promise.all(s.map(n=>n.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let s=(async()=>{try{let n=this.lobbyInstances.get(e.userId),d,p={...t,onReconnect:()=>{this.resumeSession(!0).catch(u=>console.error("Session resume failed after lobby reconnect:",u)),t?.onReconnect?.()},onLeave:()=>{let u=d??n;if(u){let w=this.activeLobbies.indexOf(u);w!==-1&&this.activeLobbies.splice(w,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),n)return n.currentUser=e,await n.join(),n.resumeHeartbeat(),this.activeLobbies.includes(n)||this.activeLobbies.push(n),n;let b=new ot(this.nchan,e,p);return d=b,await b.join(),this.lobbyInstances.set(e.userId,b),this.activeLobbies.push(b),b}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,s),s}async leaveLobby(e){let t=this.activeLobbies.findIndex(s=>s.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,s){let n=s?.isSpectator??!1,d=this.tableKey(e,t,n),p=this.joiningTables.get(d);if(p)return p.promise;this.assertNoTableConflict(e,t,n);let b=this.activeTables.find(_=>_.tableId===e);if(b)return Promise.resolve(b);let u=n?void 0:this.activeLobbies.find(_=>_.currentUser.userId===t),w=new rt(this.nchan,e,t,u,n,s?.onMessage,s?.onBothJoined,()=>this.removeActiveTable(w));this.activeTables.push(w);let C=w.join().catch(_=>{console.error(`Table ${e} join handshake failed:`,_)});u&&C.then(async()=>{if(!w.closed)try{await u.updatePresence({tableId:e})}catch(_){console.error("Failed to update presence after table join:",_)}});let k=Promise.resolve(w).finally(()=>{this.joiningTables.delete(d)});return this.joiningTables.set(d,{tableId:e,userId:t,isSpectator:n,promise:k}),k}tableKey(e,t,s){return`${e}|${t}|${s?"s":"p"}`}assertNoTableConflict(e,t,s){for(let n of this.joiningTables.values())if(n.tableId===e&&(n.userId!==t||n.isSpectator!==s))throw new Error(`Table ${e} is already being joined as ${n.isSpectator?"spectator":"player"} ${n.userId}; cannot also join as ${s?"spectator":"player"} ${t}`);for(let n of this.activeTables)if(n.tableId===e&&(n.userId!==t||n.isSpectator!==s))throw new Error(`Table ${e} is already joined as ${n.isSpectator?"spectator":"player"} ${n.userId}; cannot also join as ${s?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,s){return this.joinTable(e,t,{...s,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(s=>this.joinLobby(s.user,s.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(s){console.error("Failed to refresh presence during session resume:",s)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var ct=1985,dt=o=>`v${Math.floor(o/100)}.${String(o%100).padStart(2,"0")}`;var ze=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",Yt=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),gn=Yt?`ws://${window.location.hostname}:80`:`wss://${ze}`;var ht=Yt?"":"https://billiards-network.onrender.com",te=typeof window<"u"&&window.location.hostname.includes("vercel"),bn=`${gn.replace(/^ws/,"http")}/health`;var yn={connected:!1,users:[],challenges:{},currentMatch:null};function vn(o,e){let t={...o.challenges},s=n=>n.challengerId===e.myId?n.challengeeId:n.challengerId;switch(e.type){case"CONNECTED":return{...o,connected:e.payload};case"SETTLED":return{...o,settled:e.payload};case"USERS_UPDATE":return{...o,users:e.payload};case"CHALLENGE_SENT":return{...o,challenges:{...t,[e.payload.challengeeId]:{...e.payload,status:"pending"}}};case"CHALLENGE_MSG":{let n=e.payload,d=s(n);if(n.type==="offer"){if(o.currentMatch)return o;let p=t[n.challengerId];if(p&&p.challengerId===e.myId&&p.status==="pending"&&e.myId>n.challengerId)return o;(!t[n.challengerId]||t[n.challengerId].tableId!==n.tableId)&&(t[n.challengerId]={...n,status:"pending"})}else if(n.type==="accept"&&!o.currentMatch){let p=t[d];if(!p||p.tableId!==n.tableId)return o;let b=n.options||p.options,u=n.nextTurnId||p.nextTurnId,w=e.myId===n.challengerId,C=w?n.challengeeId:n.challengerId,k=w?n.custom||{}:p.custom||{},_=w?p.recipientName:p.challengerName;return delete t[d],{...o,challenges:t,currentMatch:{tableId:n.tableId,ruleType:n.ruleType,options:b,isFirst:u===n.challengerId||u===n.challengeeId?u===e.myId:n.challengerId===e.myId,opponentId:C,opponentName:_,opponentCustom:k}}}else n.type==="decline"?t[n.challengeeId]&&(t[n.challengeeId]={...t[n.challengeeId],status:"declined"}):n.type==="cancel"&&delete t[s(n)];return{...o,challenges:t}}case"CHALLENGE_DISMISS":return delete t[e.payload],{...o,challenges:t};default:return o}}function Wt(o="",e="",t="",s={},n=void 0){let d={bot:{emoji:"\u{1F916}",title:"bot"},nineball:{emoji:"\u2468",title:"nineball"},eightball:{emoji:"\u{1F3B1}",title:"eightball"},snooker:{emoji:"\u{1F534}",title:"snooker"},threecushion:{emoji:"\u2462",title:"threecushion"},sagu:{emoji:"\u2463",title:"sagu"},reveal:{emoji:"\u{1F0A1}",title:"reveal"},snes:{emoji:"\u{1F454}",title:"snes"},libre:{emoji:"\u24C1",title:"libre"}},p=d[e],b=["5","6"].includes(String(s?.tableSize)),u=!!s?.freeaim,w=C=>{if(!b&&!u)return C;let k=C.emoji+(b?"\u{1F37C}":"")+(u?"\u2316":""),_=[b&&"mini",u&&"freeaim"].filter(Boolean).join(" ");return{emoji:k,title:_}};if(n)return{emoji:"\u2694\uFE0F",title:"arena"};if(t==="spectating")return{emoji:"\u{1F52D}",title:"spectator"};if(t==="playing")return w(p??{emoji:"\u{1F3AE}",title:"playing"});if(t==="available"&&e==="replay")return{emoji:"\u{1F440}",title:"replay"};if(p)return o.includes("veli")?w({emoji:"\u{1F393}",title:"study"}):o.includes("github")?w({emoji:p.emoji+"\u{1F419}",title:"github"}):o.includes("localhost")?w({emoji:p.emoji+"\u{1F3E0}",title:"localhost"}):w(p);if(e.includes("-bot")){let C=d[e.replace("-bot","")];if(C)return w({emoji:C.emoji+"\u{1F916}",title:"bot"})}if(e.includes("-exam")){let C=d[e.replace("-exam","")];if(C)return w({emoji:C.emoji+"\u{1F4DC}",title:"exam"})}if(e.includes("-speedrun")){let C=d[e.replace("-speedrun","")];if(C)return w({emoji:C.emoji+"\u{1F45F}",title:"speedrun"})}if(e.includes("-club")){let C=d[e.replace("-club","")];if(C)return w({emoji:C.emoji+"\u{1F9ED}",title:"club"})}if(e.includes("kmap"))return w({emoji:"\u{1F9ED}",title:"kmap"});if(e.includes("map")){let C=d[e.replace("map","").replace(/-$/,"")];return w({emoji:(C?C.emoji:"")+"\u{1F9ED}",title:"map"})}if(e.includes("eat")){let C=d[e.replace("eat","").replace(/-$/,"")];return w({emoji:(C?C.emoji:"")+"\u{1F35C}",title:"eat"})}return o.startsWith("/")||o.includes("workers")?{emoji:"\u{1F464}",title:"vercel"}:o.includes("github")?{emoji:"\u{1F419}",title:"github"}:o.includes("vercel")?{emoji:"\u{1F465}",title:"vercel"}:o.includes("localhost")?{emoji:"\u{1F3E0}",title:"localhost"}:d[e]??{emoji:"\u{1F3AE}",title:"external"}}var be=o=>{if(o==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!o)return{emoji:"\u{1F310}",title:""};let e=o.toUpperCase();return{emoji:[...e].map(s=>String.fromCodePoint(127397+s.charCodeAt(0))).join(""),title:e}},Ui=Yt?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/",ji=(o,e)=>e?Object.entries(e).reduce((t,[s,n])=>t+`&${encodeURIComponent(s)}=${encodeURIComponent(n)}`,o):o;var wn=({tableId:o,userId:e,userName:t,ruleType:s,options:n})=>{let d=`${Ui}?websocketserver=${gn}&tableId=${o}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}&spectator=true`;return ji(d,n)};var po=60*1e3,Bi=0;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(Bi=0)});var zi={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},Gt=o=>zi[o]??o,Di={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},Fi={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},Hi=o=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${o}`},Yi={"-club":"\u{1F9ED}","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},Jt=o=>{if(o==="reveal")return x`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,s]of Object.entries(Yi))if(o.endsWith(t)){let n=o.slice(0,-t.length),d=Fi[n];if(d)return x`<span title="${o}" aria-label="${o}"
          >${d}${s}</span
        >`}let e=Di[o];return e?x`<img
        src=${Hi(`${e}.png`)}
        alt="${o}"
        title="${o}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:x`🎱`};var xn=o=>o?.freeaim?"\u2295":Object.values(o||{})[0];var Kt=o=>{let e=Math.random().toString(36).slice(2,6);if(!o)return"a"+e;let t=o.slice(0,4),s=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+s+e},Wi=o=>/^a[0-9a-z]{4}$/.test(o),qt="anonUserId",Gi=o=>{try{return(sessionStorage.getItem(o)||"").trim()}catch{return""}},Sn=(o,e)=>{try{e?sessionStorage.setItem(o,e):sessionStorage.removeItem(o)}catch{}},Ji={ko:"\uD55C"},Xt=()=>{let[o,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=Ji[(o||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(d=>/^[A-Za-z]{2}$/.test(d))||o||"en").toUpperCase().slice(0,2)}`},pt=o=>(o||"").slice(0,4)==="Anon",Vt=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),s=(e.get("userName")||"").trim();te&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let n=(localStorage.getItem("userId")||"").trim(),d=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,s||(this.userName=window.name.split("-")[0]);else{let b=s||d||"";if(b){let u=n.split("-")[0].slice(0,4)===b.slice(0,4);this.clientId=n.length>2&&!n.startsWith("user-")&&!Wi(n)&&u?n:Kt(b),this.isForcedId=!1,Sn(qt,""),this.clientId!==n&&localStorage.setItem("userId",this.clientId)}else{let u=Gi(qt);this.clientId=u.length>2?u:Kt(""),this.isForcedId=!1,this.clientId!==u&&Sn(qt,this.clientId),this.clientId!==n&&localStorage.setItem("userId",this.clientId)}}this.userName=s||this.userName||d||Xt(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",p=>{if(p.key==="custom"){try{this.custom=JSON.parse(p.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():Kt(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},A=new Vt,Te=class extends j{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),A.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),A.removeEventListener("change",this._storeListener)}};function Qt(o){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${ht}/api/usage/${o}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var Ki=670,ut=R`(max-width: ${Ki}px)`,De=R`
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
`,wo=R`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,X=R`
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
`,xo=R`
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
  @media ${ut} {
    .expand-toggle {
      visibility: hidden;
      pointer-events: none;
    }
  }
`,Cn=R`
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
`,kn=R`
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
`,_n=R`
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
`,En=R`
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
`,So=R`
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
`,Co=R`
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
  @media ${ut} {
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
  @media ${ut} {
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
`,ko=R`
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
`,_o=[De,R`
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

    @media ${ut} {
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
  `];var Zt=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],qi={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C","Billiard hall manager":"\uB2F9\uAD6C\uC7A5 \uB9E4\uB2C8\uC800","Anonymous guest":"\uC775\uBA85 \uC190\uB2D8","Regular guest":"\uB2E8\uACE8 \uC190\uB2D8","Ramen sales":"\uB77C\uBA74 \uD310\uB9E4","Wi-Fi fee":"\uC640\uC774\uD30C\uC774 \uC0AC\uC6A9\uB8CC","Cat treats":"\uACE0\uC591\uC774 \uAC04\uC2DD","Total revenue":"\uB204\uC801 \uB9E4\uCD9C","Ramen +{amount}":"\u{1F35C} \uB77C\uBA74 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} \uC640\uC774\uD30C\uC774 -{amount}","Cat treats -{amount}":"\u{1F408} \uACE0\uC591\uC774 \uAC04\uC2DD -{amount}"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF","Billiard hall manager":"\u30D3\u30EA\u30E4\u30FC\u30C9\u5834\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC","Anonymous guest":"\u533F\u540D\u306E\u304A\u5BA2\u3055\u3093","Regular guest":"\u5E38\u9023\u306E\u304A\u5BA2\u3055\u3093","Ramen sales":"\u30E9\u30FC\u30E1\u30F3\u8CA9\u58F2","Wi-Fi fee":"Wi-Fi\u5229\u7528\u6599","Cat treats":"\u732B\u306E\u304A\u3084\u3064","Total revenue":"\u7D2F\u8A08\u58F2\u4E0A","Ramen +{amount}":"\u{1F35C} \u30E9\u30FC\u30E1\u30F3 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} Wi-Fi -{amount}","Cat treats -{amount}":"\u{1F408} \u732B\u306E\u304A\u3084\u3064 -{amount}"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},Vi="locale",Xi=["locale","selector_lang"];try{for(let o of Xi)localStorage.removeItem(o)}catch{}var ts=o=>Zt.some(e=>e.code===o);function Qi(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get(Vi)?.trim().toLowerCase()||void 0}function Zi(){if(typeof navigator>"u")return;let o=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of o){let t=String(e).toLowerCase().split("-")[0];if(ts(t))return t}}function ea(){let o=Qi();return o?ts(o)?o:"en":Zi()??"en"}var es=class{#s=ea();#e=new Set;constructor(){this.#t()}get lang(){return this.#s}get languages(){return Zt}t(e,t){let s=qi[this.#s]?.[e]??e;if(t)for(let[n,d]of Object.entries(t))s=s.replaceAll(`{${n}}`,String(d));return s}set(e){if(!(!ts(e)||e===this.#s)){this.#s=e,this.#t();for(let t of this.#e)t(e)}}onChange(e){return this.#e.add(e),()=>this.#e.delete(e)}#t(){if(typeof document>"u")return;let{htmlLang:e}=Zt.find(t=>t.code===this.#s)??{};document.documentElement.lang=e??this.#s}},E=new es,H=class extends Te{connectedCallback(){super.connectedCallback(),this._i18nUnsub=E.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var ft=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),ta={raceTo:"Race to",reds:"Reds",shotClock:"Shot clock",collaboration:"Collaboration",practice:"Practice"},In=(o,e)=>o?Object.entries(o).filter(([,t])=>!(typeof t=="boolean"&&t===!1)).map(([t,s])=>{if(t.startsWith("handicap_")){let d=t.slice(9),p=e&&d===e?"Your handicap":"Handicap";return typeof s=="boolean"?p:`${p}: ${s}`}let n=ta[t]??t;return typeof s=="boolean"?n:`${n}: ${s}`}):[],ss=class extends H{static properties={challenge:{type:Object},sent:{type:Object},myId:{type:String}};static styles=[X,Cn,kn];render(){return this.challenge?this._incoming(this.challenge):this.sent?this._sent(this.sent):x``}_incoming(e){let t={...e.options};if(Object.keys(t).some(n=>n.startsWith("handicap_"))){let n=localStorage.getItem(`handicap_${e.ruleType}`)||"15";t["handicap_"+this.myId]=n}let s=In(t,this.myId);return x` <div class="banner">
      <div class="details">
        ${Jt(e.ruleType)} ${E.t(Gt(e.ruleType))}
      </div>
      <strong
        >${E.t("Challenge from {name}",{name:e.challengerName})}</strong
      >
      <div class="details">${s.map(n=>x`<span>${n}</span>`)}</div>
      <div class="row">
        <button
          class="btn-accept"
          aria-label=${E.t("Accept challenge")}
          @click=${()=>ft(this,"accept")}
        >
          ${E.t("Accept")}
        </button>
        <button
          class="btn-decline"
          aria-label=${E.t("Decline challenge")}
          @click=${()=>ft(this,"decline")}
        >
          ${E.t("Decline")}
        </button>
      </div>
    </div>`}_sent(e){let t=e.status==="pending",s=In(e.options,this.myId);return x` <div class="banner ${e.status}">
      <div class="details">
        ${Jt(e.ruleType)} ${E.t(Gt(e.ruleType))}
      </div>
      ${s.length>0?x`<div class="details">${s.map(n=>x`<span>${n}</span>`)}</div>`:""}
      <strong
        >${t?E.t("Waiting for {name} to accept.",{name:e.recipientName}):E.t("{name} declined.",{name:e.recipientName})}</strong
      >
      <div class="row">
        ${t?x`<button
                class="btn-leave"
                @click=${()=>ft(this,"cancel")}
              >
                ${E.t("Cancel")}
              </button>`:x`<button
                aria-label=${E.t("Dismiss")}
                @click=${()=>ft(this,"dismiss")}
              >
                ✕
              </button>`}
      </div>
    </div>`}};customElements.define("challenge-banner",ss);var mt=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),ns=class o extends H{static properties={userId:{type:String},userName:{type:String},_expanded:{state:!0},_handicap:{state:!0}};static styles=[X,$e,_n];static SECTIONS=[{key:"eightball",label:"Eight Ball",img:"assets/eightball.png",rules:[{id:"eightball",label:"Eight Ball",img:"assets/eightball.png"},{id:"eightball",label:"Eight Ball (Free Aim)",img:"assets/eightball.png",options:{freeaim:"true"}},{id:"eightball",label:"Eight Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"nineball",label:"Nine Ball",img:"assets/nineball.png",rules:[{id:"nineball",label:"Nine Ball",img:"assets/nineball.png"},{id:"nineball",label:"Nine Ball (Free Aim)",img:"assets/nineball.png",options:{freeaim:"true"}},{id:"nineball",label:"Nine Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"snooker",label:"Snooker",img:"assets/snooker.png",rules:[{id:"snooker",label:"3 reds",img:"assets/baby.png",options:{reds:"3",tableSize:"6"}},{id:"snooker",label:"6 reds",img:"assets/snooker.png",options:{reds:"6",tableSize:"12"}},{id:"snooker",label:"10 reds",img:"assets/snooker.png",options:{reds:"10",tableSize:"12"}},{id:"snooker",label:"15 reds",img:"assets/snooker.png",options:{reds:"15",tableSize:"12"}},{id:"snooker",label:"6 reds (Free Aim)",img:"assets/snooker.png",options:{freeaim:"true",reds:"6",tableSize:"12"}}]},{key:"threecushion",label:"Three Cushion",img:"assets/threecushion.png",rules:[{id:"threecushion",label:"Small Table (15)",img:"assets/baby.png",options:{raceTo:"15",collaboration:!0,shotClock:"60",tableSize:"5"}},{id:"threecushion",label:"Race to 7",img:"assets/threecushion.png",options:{raceTo:"7"}},{id:"threecushion",label:"Race to 25",img:"assets/threecushion.png",options:{raceTo:"25"}},{id:"threecushion",label:"Collaboration (15)",img:"assets/threecushion.png",options:{raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Race to 15 (Free Aim)",img:"assets/threecushion.png",options:{freeaim:"true",raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Traditional (10)",img:"assets/threecushion.png",options:{raceTo:"10",practice:!1,shotClock:"45"}},{id:"threecushion",label:"Handicap",img:"assets/threecushion.png",options:{handicap:!0}}]},{key:"sagu",label:"Sagu",img:"assets/sagu.png",rules:[{id:"sagu",label:"Small Table (5)",img:"assets/baby.png",options:{raceTo:"5",tableSize:"5"}},{id:"sagu",label:"Race to 5",img:"assets/sagu.png",options:{raceTo:"5"}},{id:"sagu",label:"Race to 11",img:"assets/sagu.png",options:{raceTo:"11"}},{id:"sagu",label:"Handicap",img:"assets/sagu.png",options:{handicap:!0}}]},{key:"libre",label:"Libre",img:"assets/libre.png",rules:[{id:"libre",label:"Small Table (11)",img:"assets/baby.png",options:{raceTo:"11",tableSize:"5"}},{id:"libre",label:"Race to 11",img:"assets/libre.png",options:{raceTo:"11",shotClock:"30"}},{id:"libre",label:"Race to 25",img:"assets/libre.png",options:{raceTo:"25",shotClock:"30"}},{id:"libre",label:"Free Aim (5)",img:"assets/baby.png",options:{freeaim:"true",raceTo:"5",tableSize:"5",shotClock:"20"}},{id:"libre",label:"Handicap",img:"assets/libre.png",options:{handicap:!0,shotClock:"30"}}]}];constructor(){super(),this._expanded=null,this._handicap=15}_loadHandicap(e){let t=localStorage.getItem(`handicap_${e}`);if(t!==null){let s=parseInt(t,10);if(!isNaN(s)&&s>=5&&s<=30){this._handicap=s;return}}this._handicap=15}_onHandicapChange(e){let t=parseInt(e.target.value,10);this._handicap=t,this._expanded&&localStorage.setItem(`handicap_${this._expanded}`,String(t))}_toggle(e){let t=this._expanded===e;this._expanded=t?null:e,t||o.SECTIONS.find(n=>n.key===e)?.rules.some(n=>n.options?.handicap===!0)&&this._loadHandicap(e)}render(){return this.userId?x` <div
      class="backdrop"
      @click=${e=>e.target===e.currentTarget&&mt(this,"cancel")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label=${E.t("Select game type")}
      >
        <h3>${E.t("Challenge {name}",{name:this.userName})}</h3>
        <div class="sections">
          ${o.SECTIONS.map(e=>x` <div class="section">
                <button
                  type="button"
                  class="section-header${this._expanded===e.key?" active":""}"
                  @click=${()=>this._toggle(e.key)}
                  aria-label=${e.key}
                  aria-expanded=${this._expanded===e.key}
                >
                  <img src=${e.img} alt=${e.key} />
                  <span class="section-label">${E.t(e.label)}</span>
                </button>
                <div
                  class="section-body${this._expanded===e.key?" expanded":""}"
                >
                  ${e.rules.map(t=>x` <button
                        class="rule btn-challenge"
                        @click=${()=>{let s=t.options?{...t.options}:{};s.handicap===!0&&(s.handicap=String(this._handicap)),mt(this,"confirm",{ruleType:t.id,options:s})}}
                      >
                        <span class="icon-wrap">
                          <img src=${t.img} alt=${E.t(t.label)} />
                          ${t.options&&t.options.handicap!==!0?x`<span class="badge">${xn(t.options)}</span>`:""}
                        </span>
                        ${t.options?.handicap===!0?x`
                                <span class="handicap-label"
                                  >${E.t("Handicap")}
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
                              `:x`${E.t(t.label)}`}
                      </button>`)}
                </div>
              </div>`)}
        </div>
        <button
          class="msg-btn"
          type="button"
          aria-label=${E.t("Send message")}
          @click=${()=>mt(this,"message")}
        >
          💬
        </button>
        <button class="cancel" @click=${()=>mt(this,"cancel")}>
          ${E.t("Cancel")}
        </button>
      </div>
    </div>`:x``}};customElements.define("challenge-modal",ns);var gt=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),sa=/[.,!?;:)\]}'"»]+$/,na=(o="")=>{let e=String(o),t=[],s=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,n=0,d;for(;(d=s.exec(e))!==null;){let p=d[0].replace(sa,"");d.index>n&&t.push(e.slice(n,d.index)),t.push(x`<a
        href=${/^www\./i.test(p)?`https://${p}`:p}
        target="_blank"
        rel="noopener noreferrer"
        >${p}</a
      >`),t.push(e.slice(d.index+p.length,d.index+d[0].length)),n=d.index+d[0].length}return n<e.length&&t.push(e.slice(n)),t},is=class extends j{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[X,$e,R`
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
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let s=t.senderId,n=[...this._messages.get(s)??[],t];if(this._messages=new Map(this._messages).set(s,n),s!==this.targetId){let d=(this._unread.get(s)??0)+1;this._unread=new Map(this._unread).set(s,d),gt(this,"unread-changed",{userId:s,count:d})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),gt(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),s=t.value.trim();if(!s||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,s);let d={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:s},p=[...this._messages.get(this.targetId)??[],d];this._messages=new Map(this._messages).set(this.targetId,p),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let s=this.shadowRoot.querySelector("input");s&&s.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let s=this.shadowRoot.querySelector(".thread");s&&(s.scrollTop=s.scrollHeight)}}}render(){if(!this.targetId)return x``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return x` <div
      class="backdrop"
      @click=${s=>s.target===s.currentTarget&&gt(this,"close")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chat with ${this.targetName}"
      >
        <h3>💬 ${this.targetName}</h3>
        <div class="thread">
          ${t.length===0?x`<div class="empty">No messages yet</div>`:t.map(s=>x`<div
                      class="msg ${s.senderId===e?"mine":"theirs"}"
                    >
                      ${na(s.text)}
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
        <button class="cancel" @click=${()=>gt(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",is);var ia=[{userId:"bot-clawbreak",userName:"ClawBreak",isBot:!0,meta:{country:"BOT"}},{userId:"bot-thefarjaw",userName:"TheFarJaw",isBot:!0,meta:{country:"BOT"}}],as=class extends j{static properties={theme:{type:String,reflect:!0,attribute:"theme"},handoff:{type:Boolean},ruleType:{type:String,attribute:"rule-type"},noVersion:{type:Boolean,attribute:"no-version"}};static styles=[De,R`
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
    `];#s={...yn,settled:!1};#e=null;#t;#i;#r;#l=null;#a=null;#d=new Map;#n=null;#h=null;#p=!1;constructor(){super(),this.#t=A.clientId,this.#i=A.userName;let e=new URLSearchParams(location.search),t=e.get("opponent.userId"),s=e.get("tournamentId")||e.get("arenaId")||e.get("arena");if(t&&!s){let d={},p=e.get("tableSize")||e.get("tablesize");p&&(d.tableSize=p);let b=e.get("raceTo")||e.get("raceto");b&&(d.raceTo=b);let u=e.get("shotClock")||e.get("shotclock");u&&(d.shotClock=u);let w=e.get("reds");w&&(d.reds=w);let C=e.get("freeaim");C&&(d.freeaim=C);let k=e.get("collaboration");k&&(d.collaboration=k);let _=e.get("practice");_&&(d.practice=_);let c=(e.get("acceptTableId")||"").trim(),B={opponentId:t,opponentName:e.get("opponent.userName")||t,ruleType:e.get("ruletype")||"nineball",nextTurnId:e.get("nextTurnId"),options:Object.keys(d).length>0?d:void 0};/^[\w-]{1,64}$/.test(c)?this.#h={...B,tableId:c}:this.#n=B;let T=new URL(location.href);T.searchParams.delete("opponent.userId"),T.searchParams.delete("opponent.userName");let Y=[];for(let G of T.searchParams.keys())(G.startsWith("opponent.")||G.startsWith("custom."))&&Y.push(G);for(let G of Y)T.searchParams.delete(G);T.searchParams.delete("ruletype"),T.searchParams.delete("nextTurnId"),T.searchParams.delete("tableSize"),T.searchParams.delete("tablesize"),T.searchParams.delete("raceTo"),T.searchParams.delete("raceto"),T.searchParams.delete("shotClock"),T.searchParams.delete("shotclock"),T.searchParams.delete("reds"),T.searchParams.delete("freeaim"),T.searchParams.delete("collaboration"),T.searchParams.delete("practice"),T.searchParams.delete("acceptTableId"),history.replaceState(null,"",T)}let n=`https://${ze}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(n=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`),this.#r=new lt({baseUrl:n})}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onUserChanged=e=>{this.#t=e.detail.userId,this.#i=e.detail.userName,this.#e?this.#e.updatePresence({userId:this.#t,userName:this.#i}).catch(t=>console.error("Failed to update presence:",t)):this._connect().catch(t=>console.error("Lobby connect failed:",t))},document.addEventListener("user-name-changed",this._onUserChanged),this.addEventListener("challenge",this._onListChallenge),this.addEventListener("open-chat",this._onListChat),this.addEventListener("spectate",this._onListSpectate),this._connect().catch(e=>console.error("Lobby connect failed:",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("user-name-changed",this._onUserChanged),this.removeEventListener("challenge",this._onListChallenge),this.removeEventListener("open-chat",this._onListChat),this.removeEventListener("spectate",this._onListSpectate);try{this.#e?.leave(),this.#r?.stop()}catch{}}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_onListChallenge=e=>{this.openChallenge(e.detail)};_onListChat=e=>{this.openChat(e.detail)};_onListSpectate=e=>{let t=e.detail;window.location.href=wn({tableId:t.tableId,userId:this.#t,userName:this.#i,ruleType:t.ruleType||"nineball",options:t.options})};openChallenge(e){let t=this.#g.find(s=>s.userId===e);this.#l={userId:e,userName:t?.userName??e},this.requestUpdate()}openChat(e){let t=this.#g.find(s=>s.userId===e);this.#a={userId:e,userName:t?.userName??e},this.requestUpdate()}dispatch(e){let t=this.#s.currentMatch;this.#s=vn(this.#s,{...e,myId:this.#t}),e.type==="CHALLENGE_MSG"&&this.#u(e.payload);let s=this.#s.currentMatch;s&&(!t||t.tableId!==s.tableId)&&this.#c("match-ready",{match:s,userId:this.#t,userName:this.#i,custom:this.localCustom}),this.#c("lobby-state",this.#s),this.requestUpdate()}#c(e,t){this.dispatchEvent?.(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#f(){if(!this.#n||!this.#s.connected)return;let e=this.#n.opponentId;!this.#m&&this.#s.users.some(t=>t.userId===e)&&this.#w(e,this.#n.ruleType,this.#n.options,this.#n.nextTurnId)}#b(){let e=this.#h;if(this.#h=null,!(!e||!this.#s.connected)){if(!this.#o.some(t=>t.userId===e.opponentId)){this.#n=e,this.#f();return}this.dispatch({type:"CHALLENGE_MSG",payload:{type:"offer",challengerId:e.opponentId,challengerName:e.opponentName,challengeeId:this.#t,ruleType:e.ruleType,tableId:e.tableId,options:e.options,nextTurnId:e.nextTurnId}}),this.#v(e.opponentId,e.nextTurnId).catch(t=>console.error("Handoff accept failed:",t))}}#u(e){if(this.#n&&(e.challengerId===this.#n.opponentId||e.challengeeId===this.#n.opponentId)&&(e.type==="decline"||e.type==="cancel")&&(this.#n=null),e.type==="offer"&&e.challengeeId===this.#t&&this.#n&&this.#n.opponentId===e.challengerId){let t=this.#n.nextTurnId;this.#n=null;let s=this.#m;s&&s.challengeeId===e.challengerId&&s.status==="pending"?this.#t<e.challengerId&&this.#v(e.challengerId,t).catch(n=>console.error("Simultaneous auto-accept failed:",n)):this.#v(e.challengerId,t).catch(n=>console.error("Auto-join accept failed:",n))}}get state(){return this.#s}get lobby(){return this.#e}get users(){return this.#s.users}get visibleUsers(){return this.#g}get myId(){return this.#t}get myName(){return this.#i}get pendingChats(){return this.#d}get#o(){return this.#s.users}get#y(){return Object.values(this.#s.challenges).find(e=>e.challengeeId===this.#t&&e.status==="pending")}get#m(){return Object.values(this.#s.challenges).find(e=>e.challengerId===this.#t)}get#g(){return[...this.#o,...ia]}get localCustom(){let e=A.getCustom();if(e.emoji===void 0||e.emoji===null){let t=this.#o.find(s=>s.userId===this.#t)?.meta?.country;if(t)return{...e,emoji:be(t).emoji}}return e}async _connect(){this.noVersion||this.#r.setVersion(dt(ct)),this.#e=await this.#r.joinLobby({messageType:"presence",type:"join",userId:this.#t,userName:this.#i,...this.ruleType?{ruleType:this.ruleType}:{}},{onChallengeSent:()=>Qt("createTable"),onChallengeAccepted:()=>Qt("joinTable")}),this.#c("lobby-ready",{lobby:this.#e}),this.dispatch({type:"CONNECTED",payload:!0}),this.dispatch({type:"SETTLED",payload:!1}),this.#e.onUsersChange(e=>{this.dispatch({type:"USERS_UPDATE",payload:e}),this.#c("users-change",e)}),this.#e.onChat?.(e=>{if(this.#p||!e?.text||!this.handoff)return;let t=this.#o.find(s=>s.userId===e.senderId)?.userName||e.senderId;this.#a={userId:e.senderId,userName:t},this.requestUpdate()}),this.#e.onChallenge(e=>{e.options?.tournamentId||this.#p||(this.dispatch({type:"CHALLENGE_MSG",payload:e}),this.#e.settled&&e.type==="offer"&&e.challengeeId===this.#t&&document.hidden&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("Challenge received!",{body:`${e.challengerName} challenged you to ${e.ruleType}`,icon:"/assets/threecushion.png"}))}),this.#e.onSettled(async()=>{this.dispatch({type:"SETTLED",payload:!0}),this.#h?this.#b():this.#f(),await this.updateComplete,this.querySelector?.("online-users")?.autoExpandIfSupported?.()})}async#w(e,t,s,n){this.#n&&this.#n.opponentId===e||(this.#n=null);let p=this.#g.find(u=>u.userId===e);if(p?.isBot){this.#c("bot-challenge",{user:p,ruleType:t,options:s,userId:this.#t,userName:this.#i,custom:this.localCustom});return}let b=this.#e?await this.#e.challenge(e,t,s,n,this.localCustom):"test-"+Math.random().toString(36).slice(2,4);this.dispatch({type:"CHALLENGE_SENT",payload:{challengerId:this.#t,challengeeId:e,recipientName:p?.userName||e,ruleType:t,options:s,tableId:b,nextTurnId:n}})}async#x(){this.#n=null;let e=this.#m;e?.status==="pending"&&(this.#e&&await this.#e.cancelChallenge(e.challengeeId,e.ruleType),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId}))}async#v(e,t){let s=e?this.#s.challenges[e]:this.#y;if(!s)return;let n={...s.options};if(Object.keys(n).some(d=>d.startsWith("handicap_"))){let d=localStorage.getItem(`handicap_${s.ruleType}`)||"15";n["handicap_"+this.#t]=d}this.#e&&await this.#e.acceptChallenge(s.challengerId,s.ruleType,s.tableId,n,s.challengerName,t,this.localCustom),this.dispatch({type:"CHALLENGE_MSG",payload:{type:"accept",challengerId:s.challengerId,challengerName:s.challengerName,challengeeId:this.#t,ruleType:s.ruleType,tableId:s.tableId,options:n,nextTurnId:t,custom:this.localCustom}}),this.#n=null}#S(){let e=this.#y;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[s,n]of Object.entries(e.options??{}))t.searchParams.set(s,String(n));location.href=t.toString()}async#C(){this.#n=null;let e=this.#y;e&&(this.#e&&await this.#e.declineChallenge(e.challengerId,e.ruleType,e.challengerName),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengerId}))}#k(){this.#n=null;let e=this.#m;e&&this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId})}logInfo(){let e=[...this.#g].filter(t=>t.meta?.country!=="BOT").map(t=>{let{meta:s={},...n}=t,{ts:d,...p}=s;return{...n,meta:p}});console.log("=== USERS ==="),console.log(JSON.stringify(e,null,2)),console.log("=== MY INFO ==="),console.log(JSON.stringify({myId:this.#t,myName:this.#i})),console.log("=== NCHAN RECORDED MESSAGES ==="),console.log(this.#r.recordedMessages)}pausePresence(){this.#e?.pauseHeartbeat()}resumePresence(){this.#e?.resumeHeartbeat(),this.refreshPresence()}refreshPresence(){this.#e?.syncPresence({type:"heartbeat"}).catch(e=>console.error("lobby-session: refreshPresence failed",e))}pauseMessages(){this.#p=!0,this.#a=null,this.requestUpdate()}resumeMessages(){this.#p=!1,this.requestUpdate()}render(){let e=this.#l;return x`
      <slot></slot>
      <div class="overlay">
        <challenge-banner
          .challenge=${this.#y}
          .sent=${this.#m}
          myId=${this.#t}
          @accept=${()=>this.handoff?this.#S():this.#v()}
          @decline=${()=>this.#C()}
          @cancel=${()=>this.#x()}
          @dismiss=${()=>this.#k()}
        >
        </challenge-banner>
        <challenge-modal
          .userId=${e?.userId??null}
          .userName=${e?.userName??""}
          @confirm=${t=>{let s={...t.detail.options};s.handicap&&(s["handicap_"+this.#t]=s.handicap,delete s.handicap),this.#w(e.userId,t.detail.ruleType,s),this.#l=null}}
          @message=${()=>{this.#a={userId:e.userId,userName:e.userName},this.#l=null,this.requestUpdate()}}
          @cancel=${()=>{this.#l=null,this.requestUpdate()}}
        >
        </challenge-modal>
        <message-modal
          .lobby=${this.#e}
          .paused=${this.#p}
          .targetId=${this.#a?.userId??null}
          .targetName=${this.#a?.userName??""}
          @close=${()=>{this.#a=null,this.requestUpdate()}}
          @unread-changed=${t=>{this.#d=new Map(this.#d).set(t.detail.userId,t.detail.count),this.#c("chats-change",this.#d),this.requestUpdate()}}
        >
        </message-modal>
      </div>
    `}};customElements.define("lobby-session",as);var aa=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],Tn=o=>{let e=0,t=0;for(let s of o){let n=s.codePointAt(0),d=aa.find(([p,b])=>n>=p&&n<=b);d?t+=d[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},os=class extends H{static properties={_dotColor:{state:!0}};static styles=En;constructor(){super(),this._clientId=A.clientId,this._name=A.userName,this._dotColor=A.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||Xt();this._name=t,A.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if(te)return x``;let e=A.userName,t=pt(e),s=t?E.t("Click to change name"):void 0;return this.classList.toggle("anon",t),x` <div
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
        style="width: ${Tn(e)}"
        aria-label="Display name"
        @input=${n=>n.target.style.width=Tn(n.target.value)}
        @change=${n=>this._commit(n.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?x`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",os);var $n="visits",oa=1e4,ra=o=>{if(!pt(o))return 0;try{let e=Number(localStorage.getItem($n)||0)+1;return localStorage.setItem($n,String(e)),e}catch{return 0}},la=o=>o>2&&o%3===0,rs=class extends H{static properties={_hint:{state:!0}};static styles=R`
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
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!te&&!e.has("nohint")&&la(ra(A.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,oa)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?x`<div class="name-hint" role="status">
      ${E.t("Click to pick a nickname")}
    </div>`:x``}};customElements.define("name-hint",rs);var bt=null,ca=()=>(bt||(bt=fetch(`${ht}/api/arena/winners`).then(o=>o.ok?o.json():Promise.reject(new Error(String(o.status)))).then(o=>Array.isArray(o?.winners)?o.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(bt=null,null))),bt),ls=class extends Te{static styles=R`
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
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),te||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await ca(),this._recheck()}_recheck(){let e=(A.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(s=>typeof s.userName=="string"&&s.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return te||!this._trophies.length?x``:x`
      <span class="trophy-stack">
        ${this._trophies.map(e=>x`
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
    `}};customElements.define("trophy-item",ls);var da=`https://${ze}/api/stats`,cs=class extends j{static styles=R`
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
  `;connectedCallback(){super.connectedCallback(),fetch(da,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let s of Object.values(e)){let n=s.split("|")[0]||"XX";t[n]=(t[n]??0)+1}return Object.entries(t).sort((s,n)=>n[1]-s[1])}render(){if(this._err)return x`<span class="loading">Could not load stats.</span>`;if(!this._data)return x`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,s=this._countryCounts(t??{}),n=s.reduce((d,[,p])=>d+p,0);return x` <div class="uptime">
        ${n} unique
        visitors${e?x` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${s.map(([d,p])=>x`
            <li>
              ${be(d).emoji} <span>${d}</span>
              <span class="count">${p}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",cs);var ds=class o extends H{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[X,$e,R`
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
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),s=performance.now();try{let n=await fetch(bn,{cache:"no-store",signal:e.signal});if(!n.ok)throw new Error(`Ping failed: ${n.status}`);this._ping=`${((performance.now()-s)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let n=Math.max(0,2e3-(performance.now()-s));this._pingTimer=setTimeout(()=>this._samplePing(),n)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return x`
      <button
        class="burger"
        aria-label=${E.t("Customise settings")}
        title=${E.t("Customise settings")}
        aria-expanded="${this._open}"
        @click=${this._toggle}
      >
        &#9776;
      </button>
      ${this._open?x` <div
                class="backdrop"
                @click=${e=>e.target===e.currentTarget&&this._close()}
              >
                <div
                  class="modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label=${E.t("Settings")}
                >
                  <h3>${E.t("Settings")}</h3>

                  <div class="section-title">${E.t("Preferences")}</div>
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

                  <div class="section-title">${E.t("Graphics")}</div>
                  <div
                    class="row"
                    style="flex-direction: column; align-items: flex-start; gap: 2px;"
                  >
                    <label for="quality-range" style="font-size: 0.75rem;"
                      >Quality:
                      <span class="lod-label"
                        >${o.LOD_LABELS[A.lod]||A.lod}</span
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

                  <div class="section-title">${E.t("Customise")}</div>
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

                  <div class="section-title">${E.t("Links")}</div>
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
                      ${this._copied?x`<span class="copied-badge">Copied!</span>`:""}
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
                      >${E.t("Recent visitors")}</strong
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
              ${this._picker?x`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?x`<iframe src="./cue" title="Cue"></iframe>`:x`<iframe
                                  src="./wall?userName=${encodeURIComponent(A.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",ds);var ha=typeof location<"u"&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"),hs=ha?"../lobby.html":"../lobby",pa="../assets/threecushion.png",ua=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},ps=class extends j{static properties={theme:{type:String,reflect:!0,attribute:"theme"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noLobbyLink:{type:Boolean,attribute:"no-lobby-link"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[De,X,R`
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
    `];constructor(){super(),this.theme=ua(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onUsers=t=>this._applyUsers(t.detail),document.addEventListener("users-change",this._onUsers);let e=this.closest("lobby-session");e?.lobby&&this._applyUsers(e.users)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this._onUsers)}_applyUsers(e){let t=Array.isArray(e)?e.length:0,s=this._countKnown&&t!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=t,s&&this.onlineCount&&this._glint()}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,s=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,n=x`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,d=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?n:this.onlineCount?"\uB85C\uBE44":"Lobby",p=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${s} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",b=e?"top-link--online":"";return x`
      <header class="topbar">
        <a href=${hs} class="topbrand" aria-label="Billiards lobby"
          ><img src=${pa} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${hs}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${dt(ct)}</a
          >
        </h1>
        ${this.noLobbyLink?"":x`<a
                class="top-link ${b} ${this._glinting?"top-link--glint":""}"
                href=${hs}
                aria-label=${p}
                title=${p}
                @animationend=${()=>{this._glinting=!1}}
                >${d}</a
              >`}
        <trophy-item></trophy-item>
        <div class="badge-wrap">
          <user-badge></user-badge>
          ${this.nameHint?x`<name-hint></name-hint>`:""}
        </div>
        <settings-modal
          @theme-changed=${u=>this._onThemeChanged(u)}
        ></settings-modal>
      </header>
    `}};customElements.define("app-topbar",ps);var us=class extends j{static properties={fill:{type:Boolean,reflect:!0},club:{type:String}};static styles=R`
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
  `;#s=null;#e=e=>{this.__sync&&(this.__sync(e.detail,!this.__seeded),this.__seeded=!0)};connectedCallback(){super.connectedCallback(),document.addEventListener("users-change",this.#e),this.__ready&&(this.#s=this.#t())}firstUpdated(){this.__ready=!0,this.#s=this.#t()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this.#e),this.#s?.(),this.#s=null}render(){return x`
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
    `}#t(){let e=this,t=this.renderRoot,s=e.closest("lobby-session")||e.getRootNode().querySelector?.("lobby-session")||document.querySelector("lobby-session"),n=480,d=300,p=54,b=14,u=n-14,w=d-12,C=u-6,k=242,_=t.getElementById("gameCanvas"),c=_.getContext("2d",{alpha:!1});c.imageSmoothingEnabled=!1;let B=t.getElementById("name-layer"),T=t.getElementById("light-layer"),Y=t.getElementById("flags-layer"),G=new Set;function Fe(a){if(!a)return;let r=String(a).toUpperCase();if(G.has(r))return;G.add(r);let i=be(r),l=document.createElement("span");l.textContent=i.emoji,i.title&&(l.title=i.title),Y.appendChild(l)}let q=t.getElementById("inspector"),ye=t.getElementById("insp-name"),D=t.getElementById("insp-status"),F=t.getElementById("insp-place"),J=t.getElementById("insp-link"),ve=t.getElementById("insp-close"),se=t.getElementById("spectate-overlay"),re=t.getElementById("spectate-choices"),ms=t.getElementById("spectate-close"),He="",ne=null,gs=["#f2cbb0","#e2b28f","#c9926b","#9e6a47","#f6d7c1"],bs=["#3b2618","#5c3a21","#8c5828","#b88a44","#221e26","#6e2c22","#4a4e59","#a34a36"],ys=["#4c7a57","#42678a","#9e4742","#b3843c","#6c527a","#3d7a78","#8f593f","#66707a","#b05c72","#59733d"],vs=["#2e3440","#3d332c","#2d4035","#3b3545","#4a3f33","#2b3847"],yt=["#e8e4d8","#e0b83a","#3a6bb0","#c24438","#6d458a","#d46f31","#3a7d4e","#7a2c2c","#1e1e22"],Ye=[{id:"left",x:b,y:112,w:16,h:120,side:"left"},{id:"right",x:u-16,y:112,w:16,h:120,side:"right"}],z={x:u-56,y:w-22,w:56,h:22},vt=[{id:0,x:196,y:60,face:"up",occupant:null,bowlX:196,bowlY:36,steamOffset:.4},{id:1,x:218,y:60,face:"up",occupant:null,bowlX:218,bowlY:36,steamOffset:1.7},{id:2,x:240,y:60,face:"up",occupant:null,bowlX:240,bowlY:36,steamOffset:2.9},{id:3,x:262,y:60,face:"up",occupant:null,bowlX:262,bowlY:36,steamOffset:.9},{id:4,x:284,y:60,face:"up",occupant:null,bowlX:284,bowlY:36,steamOffset:3.4},{id:5,x:37,y:132,face:"left",occupant:null,bowlX:22,bowlY:130,steamOffset:1.1},{id:6,x:37,y:168,face:"left",occupant:null,bowlX:22,bowlY:166,steamOffset:2.3},{id:7,x:37,y:204,face:"left",occupant:null,bowlX:22,bowlY:202,steamOffset:3.8},{id:8,x:443,y:132,face:"right",occupant:null,bowlX:458,bowlY:130,steamOffset:.6},{id:9,x:443,y:168,face:"right",occupant:null,bowlX:458,bowlY:166,steamOffset:2},{id:10,x:443,y:204,face:"right",occupant:null,bowlX:458,bowlY:202,steamOffset:3.1}],we=84,xe=44,O=[{id:0,x:58,y:96,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,threeBall:!0,balls:[]},{id:1,x:198,y:96,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:2,x:338,y:96,w:we,h:xe,felt:"#2c6b48",feltDark:"#225438",sagu:!1,snooker:!0,balls:[]},{id:3,x:58,y:194,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:4,x:198,y:194,w:we,h:xe,felt:"#2c6b48",feltDark:"#225438",sagu:!1,balls:[]},{id:5,x:338,y:194,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]}];O.forEach(a=>{let r=a.x+12,i=a.y+10,l=a.w-24,h=a.h-20;if(a.sagu){let m=a.threeBall?["#e8e4d8","#c93b32","#e0b83a"]:["#e8e4d8","#e0b83a","#c93b32","#c93b32"],g=a.threeBall?[[12,Math.floor(h*.3)],[l-14,Math.floor(h*.3)],[l-22,Math.floor(h*.68)]]:[[12,Math.floor(h*.3)],[18,Math.floor(h*.72)],[l-14,Math.floor(h*.28)],[l-22,Math.floor(h*.68)]];m.forEach((y,v)=>{a.balls.push({rx:g[v][0]+Math.floor(Math.random()*5)-2,ry:g[v][1]+Math.floor(Math.random()*3)-1,c:y})})}else if(a.snooker){let m=Math.floor(h*.5);[[Math.floor(l*.32),Math.floor(h*.7),"#e8e4d8"],[Math.floor(l*.58),Math.floor(h*.3),"#c93b32"],[10,Math.floor(h*.28),"#e0b83a"],[10,Math.floor(h*.72),"#4fbf6a"],[10,m,"#8a5a2b"],[Math.floor(l*.5),m,"#2f6fd0"],[Math.floor(l*.7),m,"#e88ab0"],[l-12,m,"#1e1e22"]].forEach(([y,v,S])=>{a.balls.push({rx:y+Math.floor(Math.random()*3)-1,ry:v+Math.floor(Math.random()*3)-1,c:S})})}else{a.balls.push({rx:14,ry:h/2,c:yt[0]});let m=l-22,g=h/2,y=1;for(let v=0;v<3;v++)for(let S=0;S<=v;S++)a.balls.push({rx:m+v*4,ry:g+(S-v/2)*4,c:yt[y%yt.length]}),y++}a.innerX=r,a.innerY=i});let We=document.createElement("canvas");We.width=n,We.height=d;let f=We.getContext("2d");f.imageSmoothingEnabled=!1;function Pn(){f.fillStyle="#18100c",f.fillRect(0,0,n,d);let a=12,r=["#6e472c","#664128","#754c30","#5f3c24"];for(let i=p;i<w;i+=a){let l=b,h=i/a%2*24,m=!0;for(;l<u;){let g=m?32+h:40+(l*13+i*7)%28;m=!1;let y=r[Math.abs(l+i*3>>4)%r.length];f.fillStyle=y,f.fillRect(l,i,Math.min(g,u-l),a),f.fillStyle="rgba(255, 220, 175, 0.08)",f.fillRect(l,i,Math.min(g,u-l),1),f.fillStyle="#3d2415",f.fillRect(l,i+a-1,Math.min(g,u-l),1),f.fillStyle="#422717",f.fillRect(l,i,1,a),f.fillStyle="#2b190f",(l+i)%3===0&&(f.fillRect(l+3,i+3,1,1),f.fillRect(l+3,i+a-4,1,1)),l+=g}}f.fillStyle="#4d2f28",f.fillRect(b,8,u-b,26);for(let i=8;i<34;i+=6){let l=(i-8)/6%2===0?0:7;for(let h=b-l;h<u;h+=14){let m=(h+i)%28===0?"#5e3a31":"#4a2c25";f.fillStyle=m;let g=Math.max(h+1,b),y=Math.min(12,u-g);y>0&&f.fillRect(g,i+1,y,4)}}f.fillStyle="#3c2619",f.fillRect(b,34,u-b,20);for(let i=b+6;i<u-6;i+=22)f.fillStyle="#4e3221",f.fillRect(i,37,16,13),f.fillStyle="#2b1a10",f.fillRect(i,50,16,1);f.fillStyle="#8a6240",f.fillRect(b,33,u-b,2),f.fillStyle="rgba(0,0,0,0.38)",f.fillRect(b,p,u-b,5),f.fillStyle="#2e1c12",f.fillRect(0,0,b,d),f.fillRect(u,0,n-u,d),f.fillRect(0,0,n,8),f.fillRect(0,w,n,d-w),f.fillStyle="#6e4b32",f.fillRect(b-2,6,2,w-4),f.fillRect(u,6,2,w-4),f.fillRect(b-2,6,u-b+4,2),f.fillRect(b-2,w,u-b+4,2),Un(182,28,116,24),jn(356,14,46,22),On(418,16),f.fillStyle="#4d2b24",f.fillRect(n/2-22,w-6,44,6),f.fillStyle="#7a4438",f.fillRect(n/2-19,w-5,38,4);for(let i=0;i<Ye.length;i++){let l=Ye[i],h=Math.round(l.x),m=Math.round(l.y);f.fillStyle="rgba(0,0,0,0.34)",l.side==="left"?f.fillRect(h+l.w,m+2,4,l.h):f.fillRect(h-4,m+2,4,l.h),f.fillStyle="#382114",f.fillRect(h,m,l.w,l.h),f.fillStyle="#91633e",f.fillRect(h,m,l.w,l.h-4),f.fillStyle="#b38156",f.fillRect(h+1,m+1,l.w-2,2),f.fillRect(h+(l.side==="left"?l.w-2:1),m+1,2,l.h-6),f.fillStyle="#26150c",f.fillRect(h,m+l.h-2,l.w,2)}}let Ge=document.createElement("canvas");Ge.width=n,Ge.height=d;let Q=Ge.getContext("2d");Q.imageSmoothingEnabled=!1;function Nn(){for(let a=0;a<O.length;a++){let r=O[a],i=r.x+r.w/2,l=r.y+r.h/2,h=r.w/2,m=Q.createRadialGradient(i,l,8,i,l,h);m.addColorStop(0,"rgba(255, 224, 150, 0.24)"),m.addColorStop(.6,"rgba(255, 195, 110, 0.08)"),m.addColorStop(1,"rgba(0, 0, 0, 0)"),Q.save(),Q.beginPath(),Q.rect(r.x,r.y,r.w,r.h-2),Q.clip(),Q.fillStyle=m,Q.fillRect(i-h,l-h,h*2,h*2),Q.restore()}}Nn();function On(a,r){f.fillStyle="rgba(0, 0, 0, 0.36)",f.fillRect(a+2,r+38,26,3),f.fillStyle="#1c181a",f.fillRect(a,r,28,38),f.fillStyle="#b83b32",f.fillRect(a+1,r+1,26,36),f.fillStyle="#d95b52",f.fillRect(a+1,r+1,26,2),f.fillStyle="#8ea8b5",f.fillRect(a+3,r+4,22,16),f.fillStyle="#68818e",f.fillRect(a+3,r+10,22,1),f.fillRect(a+3,r+15,22,1);let h=["#e0463c","#3b82c4","#5cb85c","#f0c24b","#8e5ea2","#e67e22"];for(let m=0;m<2;m++)for(let g=0;g<5;g++)f.fillStyle=h[(m*5+g)%h.length],f.fillRect(a+4+g*4,r+6+m*5,3,4),f.fillStyle="rgba(255,255,255,0.45)",f.fillRect(a+4+g*4,r+6+m*5,1,2);f.fillStyle="#2b2528",f.fillRect(a+3,r+22,22,5),f.fillStyle="#f2c94c",f.fillRect(a+5,r+24,2,1),f.fillRect(a+9,r+24,2,1),f.fillRect(a+13,r+24,2,1),f.fillStyle="#95a5a6",f.fillRect(a+20,r+23,3,3),f.fillStyle="#181416",f.fillRect(a+4,r+29,20,7),f.fillStyle="#3a3336",f.fillRect(a+5,r+30,18,2)}function Un(a,r,i,l){f.fillStyle="#382114",f.fillRect(a,r,i,l),f.fillStyle="#91633e",f.fillRect(a,r,i,10),f.fillStyle="#b38156",f.fillRect(a+1,r+1,i-2,2),f.fillStyle="#4e3221";for(let h=a+4;h<a+i-4;h+=18)f.fillRect(h,r+12,14,l-14);f.fillStyle="#26150c",f.fillRect(a,r+l-2,i,2)}function jn(a,r,i,l){f.fillStyle="#755032",f.fillRect(a,r,i,l),f.fillStyle="#203328",f.fillRect(a+2,r+2,i-4,l-4),f.fillStyle="#c9d4cc",f.fillRect(a+5,r+6,12,1),f.fillRect(a+5,r+10,8,1),f.fillRect(a+5,r+14,15,1),f.fillRect(a+28,r+6,10,1),f.fillRect(a+30,r+10,8,1)}Pn();function Z(a,r,i=6){if(a<b+i||a>u-i||r<p+6||r>w-3||a>z.x-i&&a<z.x+z.w+i&&r>z.y-2&&r<w)return!0;for(let l=0;l<Ye.length;l++){let h=Ye[l];if(a>h.x-i&&a<h.x+h.w+i&&r>h.y-2&&r<h.y+h.h+2)return!0}for(let l=0;l<O.length;l++){let h=O[l];if(a>h.x-i&&a<h.x+h.w+i&&r>h.y-2&&r<h.y+h.h+4)return!0}return!1}function ws(a,r,i=6){for(let l=0;l<O.length;l++){let h=O[l];if(a>h.x-i&&a<h.x+h.w+i&&r>h.y-2&&r<h.y+h.h+4)return h}return null}function Bn(){let a=vt.filter(r=>r.occupant===null);return a.length===0?null:a[Math.floor(Math.random()*a.length)]}function Re(a){a.targetStool&&a.targetStool.occupant===a.id&&(a.targetStool.occupant=null),a.targetStool=null}function Je(a){let r=Math.floor(Math.random()*4),i=a.x+a.w/2,l=a.y+a.h/2,h="down",m=10;return r===0?(i=a.x+12+Math.random()*(a.w-24),l=a.y-m,h="down"):r===1?(i=a.x+12+Math.random()*(a.w-24),l=a.y+a.h+m,h="up"):r===2?(i=a.x-m-2,l=a.y+8+Math.random()*(a.h-16),h="right"):(i=a.x+a.w+m+2,l=a.y+8+Math.random()*(a.h-16),h="left"),{x:i,y:l,face:h}}function xs(){for(let a=0;a<40;a++){let r=b+14+Math.random()*(u-b-28),i=p+12+Math.random()*(w-p-22);if(!Z(r,i,8))return{x:r,y:i,face:"down"}}return{x:n/2,y:d-30,face:"up"}}let N=[],zn=1,V=null;function le(a){return a.startsWith("Anon")?"":a}function Dn(a){let r={x:C-Math.random()*4,y:k,face:"left"},i=a.userName||a.userId||"",l=document.createElement("div");return l.className="npc-tag",l.textContent=le(i),B.appendChild(l),{id:zn++,userId:a.userId,name:i,ruleType:a.ruleType,origin:a.meta?.origin??"",country:a.meta?.country??"",city:a.meta?.city??"",tableId:a.tableId,options:a.options,isSpectator:a.isSpectator,tagEl:l,x:r.x,y:r.y,tx:r.x,ty:r.y,desiredFace:r.face,dir:r.face,speed:22+Math.random()*14,state:"idle",targetStool:null,statusText:"\uAD6C\uACBD \uC911",timer:1+Math.random()*3,animTime:Math.random()*10,skin:gs[Math.floor(Math.random()*gs.length)],hair:bs[Math.floor(Math.random()*bs.length)],shirt:ys[Math.floor(Math.random()*ys.length)],pants:vs[Math.floor(Math.random()*vs.length)]}}function Ss(a){let r=String(a||"").toLowerCase();return r.includes("eat")?"pocket":r.includes("threecushion")||r.includes("libre")||r.includes("sagu")?"carom":"pocket"}function wt(a){let r=String(a||"").toLowerCase();if(Ss(r)==="carom")return O.filter(l=>l.sagu);let i=r.includes("snooker");return O.filter(l=>!l.sagu).sort((l,h)=>{let m=!!l.snooker===i?0:1,g=!!h.snooker===i?0:1;return m-g})}function Cs(a){return String(a||"").toLowerCase().includes("threecushion")}function ks(){return O.find(a=>a.sagu&&a.threeBall)||O[0]}function xt(){let a=new Map;for(let l of N){if(!l.tableId||l.state==="leaving")continue;let h=String(l.tableId);a.has(h)||a.set(h,l.ruleType)}let r=new Map,i=new Map;for(let l of[...a.keys()].sort()){let h=a.get(l),m=Cs(h)?ks():_s(wt(h),i);r.set(l,m),i.set(m.id,(i.get(m.id)||0)+1)}return r}function _s(a,r){let i=a[0],l=1/0;for(let h of a){let m=r.get(h.id)||0;m<l&&(i=h,l=m)}return i}function Fn(a,r){return xt().get(String(a))||wt(r)[0]}function Es(a){if(Cs(a))return ks();let r=new Map;for(let i of xt().values())r.set(i.id,(r.get(i.id)||0)+1);return _s(wt(a),r)}function Ke(a){if(a.commanded=!1,Re(a),a.tableId){let l=Fn(a.tableId,a.ruleType),h=Je(l);a.tx=h.x,a.ty=h.y,a.desiredFace=h.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}let r=String(a.ruleType||"").toLowerCase();if(!r.includes("eat")&&Ss(r)==="carom"){let l=Es(r),h=Je(l);a.tx=h.x,a.ty=h.y,a.desiredFace=h.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}if(r.includes("snooker")){let l=Es(r),h=Je(l);a.tx=h.x,a.ty=h.y,a.desiredFace=h.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}let i=Math.random();if(i<(a.ruleType==="sagu-eat"?.85:.28)){let l=Bn();if(l){l.occupant=a.id,a.targetStool=l,a.tx=l.x,a.ty=l.y,a.desiredFace=l.face,a.statusText="\uAD6D\uC218 \uBA39\uC73C\uB7EC \uAC00\uB294 \uC911",a.state="to_stool",a.timer=7+Math.random()*3;return}}if(i<.78){let l=O[Math.floor(Math.random()*O.length)],h=Je(l);a.tx=h.x,a.ty=h.y,a.desiredFace=h.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911"}else{let l=xs();a.tx=l.x,a.ty=l.y,a.desiredFace=null,a.statusText="\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911"}a.state="walk",a.timer=4+Math.random()*4}function Is(a,r=!1){let i=Array.isArray(a)?a:[],l=new Map(i.map(g=>[g.userId,g]));for(let g=N.length-1;g>=0;g--){let y=N[g];if(!l.has(y.userId)){if(y.state==="leaving")continue;Re(y),y.commanded=!1,y.state="leaving",y.tx=C,y.ty=k,y.desiredFace=null,y.timer=20,y.id===V&&ce(null)}}let h=new Set(N.filter(g=>g.state!=="leaving").map(g=>g.userId));for(let g of i){if(h.has(g.userId))continue;Fe(g.meta?.country);let y=Dn(g);N.push(y),Ke(y),h.add(g.userId),r||document.dispatchEvent(new CustomEvent("hall-avatar-enter",{detail:{userId:g.userId,name:y.name,named:le(y.name)!=="",country:g.meta?.country,users:h.size},bubbles:!0,composed:!0}))}ne&&Ls();let m=new Map(N.filter(g=>g.state!=="leaving").map(g=>[g.userId,g]));for(let[g,y]of l){let v=m.get(g);if(!v)continue;let S=v.ruleType!==y.ruleType;v.ruleType=y.ruleType;let $=v.tableId!==y.tableId;v.tableId=y.tableId,($||S)&&v.state!=="leaving"&&!v.commanded&&Ke(v),v.options=y.options,v.isSpectator=y.isSpectator;let P=y.meta?.country??"",L=y.meta?.city??"";(v.country!==P||v.city!==L)&&(v.country=P,v.city=L,v.id===V&&$s(v));let W=y.userName||y.userId||"";v.name!==W&&(v.name=W,v.tagEl.textContent=le(W),v.id===V&&(ye.textContent=le(W)))}}let I={x:n/2,y:w-28,tx:n/2,ty:w-28,dir:"right",speed:16,state:"walk",timer:3,animTime:0};function St(){let a=Math.random();if(a<.45){I.state="nap",I.timer=6+Math.random()*8;return}if(a<.6){I.state="idle",I.timer=2+Math.random()*2.5;return}let r=xs();I.tx=r.x,I.ty=r.y,I.state="walk",I.timer=4+Math.random()*5}function Hn(a){if(I.timer-=a,I.state==="walk"){let r=I.tx-I.x,i=I.ty-I.y,l=Math.hypot(r,i);if(l<2.5||I.timer<=0)St();else{let h=r/l*I.speed*a,m=i/l*I.speed*a;Math.abs(r)>.1&&(I.dir=r>0?"right":"left"),Z(I.x+h,I.y,3)?I.timer-=.4:I.x+=h,Z(I.x,I.y+m,3)?I.timer-=.4:I.y+=m,I.animTime+=a*8}}else I.animTime+=a*2.5,I.timer<=0&&St()}St();let Ae=document.createElement("div");Ae.className="speech-bubble",Ae.textContent="\uC5B4\uC11C\uC624\uC138\uC694!",B.appendChild(Ae);let M={name:"\uC720\uD0A4 (\uC9C1\uC6D0)",x:z.x-10,y:z.y+16,bowTimer:0,cooldown:0,status:"\uC785\uAD6C \uC778\uC0AC \uB300\uAE30 \uC911",bubbleEl:Ae};function Ts(){M.bowTimer=2.2,M.cooldown=4.5,M.status="\uC778\uC0AC \uC911 (\uC5B4\uC11C\uC624\uC138\uC694!)"}function Yn(a){if(M.cooldown>0&&(M.cooldown-=a),M.bowTimer>0){M.bowTimer-=a,M.bowTimer<=0&&(M.status="\uC785\uAD6C \uC778\uC0AC \uB300\uAE30 \uC911");return}if(M.cooldown<=0)for(let r=0;r<N.length;r++){let i=N[r];if(i.state!=="leaving"&&(Math.hypot(i.x-M.x,i.y-M.y)<34||Math.hypot(i.x-C,i.y-k)<20)){Ts();break}}}function ce(a){if(!a){V=null,He="",J.hidden=!0,D.hidden=!1,F.hidden=!0,q.classList.remove("visible");return}V=a.id,J.hidden=!0,D.hidden=!1,ye.textContent=le(a.name),$s(a);let r=(a.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":a.statusText)+(a.ruleType?" "+Wt(a.origin,a.ruleType,"",a.options).emoji:"");He=r,D.textContent=r,q.classList.add("visible")}function $s(a){let r=a.country||"",i=a.city||"";if(F.textContent="",!r&&!i){F.hidden=!0;return}if(r){let l=be(r),h=document.createElement("span");h.textContent=l.emoji,l.title&&(h.title=l.title),F.appendChild(h)}if(i){r&&F.appendChild(document.createTextNode(" "));let l=document.createElement("span");l.textContent=i,F.appendChild(l)}F.hidden=!1}e.__sync=Is,e.__seeded=!1,Array.isArray(s?.users)&&s.users.length>0&&(Is(s.users,!0),e.__seeded=!0);let Rs=()=>ce(null);ve.addEventListener("click",Rs);function Wn(a){Hn(a),Yn(a);for(let r=0;r<N.length;r++){let i=N[r];if(i.timer-=a,i.state==="walk"||i.state==="to_stool"||i.state==="leaving"){let l=i.tx-i.x,h=i.ty-i.y,m=Math.hypot(l,h);if(i.state==="leaving"&&(m<3||i.timer<=0)){Re(i),N.splice(r,1),r--,i.tagEl&&i.tagEl.parentNode&&i.tagEl.parentNode.removeChild(i.tagEl),i.id===V&&ce(null);continue}if(m<2.5||i.timer<=0)i.state==="to_stool"&&i.targetStool?m<5?(i.x=i.targetStool.x,i.y=i.targetStool.y,i.dir=i.targetStool.face,i.state="eating",i.statusText=Math.random()<.5?"\uAD6D\uC218 \uBA39\uB294 \uC911":"\uB77C\uBA74 \uD6C4\uB8E8\uB8E9",i.timer=6+Math.random()*7,document.dispatchEvent(new CustomEvent("hall-avatar-eat",{detail:{userId:i.userId,name:i.name,named:le(i.name)!=="",users:N.filter(g=>g.state!=="leaving").length},bubbles:!0,composed:!0}))):(Re(i),i.state="idle",i.timer=1+Math.random()*2):(i.state="idle",i.timer=1.6+Math.random()*3.8,i.desiredFace&&(i.dir=i.desiredFace));else{let g=l/m*i.speed*a,y=h/m*i.speed*a;Math.abs(l)>Math.abs(h)?i.dir=l>0?"right":"left":i.dir=h>0?"down":"up";let v=i.state==="to_stool"?4:6;if(i.commanded||i.state==="leaving"){let S=!1;Z(i.x+g,i.y,v)||(i.x+=g,S=!0),Z(i.x,i.y+y,v)||(i.y+=y,S=!0),S?i.animTime+=a*7:i.timer=0}else{let S=i.speed*a,$=!Z(i.x+g,i.y,v),P=!Z(i.x,i.y+y,v),L=$?g:0,W=P?y:0;if(!P){let he=ws(i.x,i.y+y,v);if(he){let Me=i.tx<he.x+he.w/2?-1:1;Z(i.x+Me*S,i.y,v)||(L=Me*S)}}if(!$){let he=ws(i.x+g,i.y,v);if(he){let Me=i.ty<he.y+he.h/2?-1:1;Z(i.x,i.y+Me*S,v)||(W=Me*S)}}i.x+=L,i.y+=W,L===0&&W===0&&(i.timer-=.5),i.animTime+=a*7}}}else i.state==="eating"&&(i.animTime+=a*4.5),i.timer<=0&&Ke(i);if(i.id===V){let l=(i.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":i.statusText)+(i.ruleType?" "+Wt(i.origin,i.ruleType,"",i.options).emoji:"");l!==He&&(He=l,D.textContent=l)}}}function Gn(a){let r=Math.round(a.x),i=Math.round(a.y);c.fillStyle="rgba(0,0,0,0.34)",c.fillRect(r-5,i-1,10,4),c.fillStyle="#2b190f",c.fillRect(r-3,i-4,2,5),c.fillRect(r+1,i-4,2,5),c.fillRect(r-1,i-2,2,3),c.fillStyle="#6e3428",c.fillRect(r-5,i-7,10,4),c.fillStyle="#994b3b",c.fillRect(r-4,i-8,8,4),c.fillStyle="#c2745b",c.fillRect(r-3,i-8,6,1)}function Jn(a,r){let i=Math.round(a.bowlX),l=Math.round(a.bowlY);c.fillStyle="rgba(0,0,0,0.32)",c.fillRect(i-3,l+1,7,2),c.fillStyle="#b83b32",c.fillRect(i-4,l-2,8,3),c.fillStyle="#8a2720",c.fillRect(i-3,l+1,6,1),c.fillStyle="#f2ebd9",c.fillRect(i-4,l-3,8,1),c.fillStyle="#d99d43",c.fillRect(i-3,l-3,6,1),c.fillStyle="#f0d378",c.fillRect(i-2,l-3,3,1),c.fillStyle="#5c9e47",c.fillRect(i+1,l-3,1,1),c.fillStyle="#e3cca1",c.fillRect(i+1,l-4,4,1),c.fillRect(i+2,l-5,3,1);let h=(r*1.8+a.steamOffset)%3,m=Math.round(l-5-h*2.2),g=i-1+Math.round(Math.sin(r*3+a.steamOffset)),y=Math.max(0,.55-h*.18);c.fillStyle=`rgba(255, 250, 240, ${y.toFixed(2)})`,c.fillRect(g,m,1,2),h>.8&&c.fillRect(g+2,m+1,1,1)}function Kn(a){let r=Math.round(a.x),i=Math.round(a.y),l=a.w,h=a.h;c.fillStyle="rgba(0, 0, 0, 0.38)",c.fillRect(r+2,i+h-1,l-4,7),c.fillStyle="#2b190f",c.fillRect(r+6,i+h-2,7,6),c.fillRect(r+l-13,i+h-2,7,6),c.fillStyle="#4d2c1b",c.fillRect(r,i,l,h),c.fillStyle="#7a492e",c.fillRect(r+1,i+1,l-2,3),c.fillStyle="#663c24",c.fillRect(r+1,i+1,3,h-2),c.fillStyle="#331c10",c.fillRect(r,i+h-4,l,4);let m=r+6,g=i+6,y=l-12,v=h-12;c.fillStyle=a.felt,c.fillRect(m,g,y,v),c.fillStyle=a.feltDark,c.fillRect(m,g,y,2),c.fillRect(m,g,2,v),c.fillStyle="rgba(255,255,255,0.14)",c.fillRect(m+14,g+2,1,v-4),a.sagu||[[m-2,g-2],[m+y/2-2,g-3],[m+y-3,g-2],[m-2,g+v-3],[m+y/2-2,g+v-2],[m+y-3,g+v-3]].forEach(([$,P])=>{c.fillStyle="#1b452d",c.fillRect($-1,P-1,7,7),c.fillStyle="#120c09",c.fillRect($,P,5,5)});for(let S=0;S<a.balls.length;S++){let $=a.balls[S],P=Math.round(a.innerX+$.rx),L=Math.round(a.innerY+$.ry);c.fillStyle="rgba(0,0,0,0.35)",c.fillRect(P,L+1,3,2),c.fillStyle=$.c,c.fillRect(P,L,3,2),c.fillStyle="rgba(255,255,255,0.5)",c.fillRect(P,L,1,1)}}function qn(a){let r=Math.round(a.x),i=Math.round(a.y);c.fillStyle="rgba(0, 0, 0, 0.34)",c.fillRect(r-3,i+2,3,a.h-2),c.fillStyle="#382114",c.fillRect(r,i,a.w,a.h),c.fillStyle="#91633e",c.fillRect(r,i,a.w,10),c.fillStyle="#b38156",c.fillRect(r+1,i+1,a.w-2,2),c.fillStyle="#6b472b",c.fillRect(r,i+9,a.w,1),c.fillStyle="#4e3221";for(let l=r+4;l<r+a.w-4;l+=18)c.fillRect(l,i+12,14,a.h-14);c.fillStyle="#26150c",c.fillRect(r,i+a.h-2,a.w,2),c.fillStyle="#2b2528",c.fillRect(r+6,i+2,11,6),c.fillStyle="#8ab4c9",c.fillRect(r+8,i+3,7,2),c.fillStyle="#1c2024",c.fillRect(r+23,i+3,5,5),c.fillStyle="#5cb85c",c.fillRect(r+24,i+4,3,2),c.fillStyle="#42678a",c.fillRect(r+a.w-15,i+3,10,5),c.fillStyle="#e8dfc8",c.fillRect(r+a.w-14,i+4,8,3)}let ie={name:"",canvas:null,w:0,h:0};function Vn(a){let r="bold 10px 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";if(ie.name!==a){c.font=r;let g=Math.ceil(c.measureText(a).width)+4,y=13,v=document.createElement("canvas");v.width=g,v.height=y;let S=v.getContext("2d");S.font=r,S.textBaseline="middle",S.fillStyle="#bfb28f",S.fillText(a,2,y/2+1);let $=S.getImageData(0,0,g,y),P=$.data;for(let L=0;L<P.length;L+=4)P[L+3]>100?(P[L]=191,P[L+1]=178,P[L+2]=143,P[L+3]=255):P[L+3]=0;S.putImageData($,0,0),ie.name=a,ie.canvas=v,ie.w=g,ie.h=y}let i=ie.w+8,l=ie.h+6,h=17,m=11;c.fillStyle="rgba(0, 0, 0, 0.45)",c.fillRect(h+2,m+2,i,l),c.fillStyle="#2a1c13",c.fillRect(h,m,i,l),c.fillStyle="#8a6240",c.fillRect(h,m,i,1),c.fillRect(h,m+l-1,i,1),c.fillRect(h,m,1,l),c.fillRect(h+i-1,m,1,l),c.fillStyle="#4e3221",c.fillRect(h+1,m+1,i-2,1),c.drawImage(ie.canvas,h+4,m+3)}function Xn(a){let r=Math.round(I.x),i=Math.round(I.y),l=I.dir==="right",h=I.state==="walk",m=I.state==="nap",g=Math.round(Math.sin(a*5)*1);if(c.fillStyle="rgba(0,0,0,0.32)",c.fillRect(r-5,i-1,10,2),m){c.fillStyle="#d98236",c.fillRect(r-4,i-4,8,4),c.fillStyle="#a85a1e",c.fillRect(r-3,i-4,2,1),c.fillRect(r+1,i-4,2,1),c.fillStyle="#f4e1c1",c.fillRect(r-1,i-2,3,1),c.fillStyle="#d98236",c.fillRect(r+(l?2:-4),i-5,1,1),c.fillRect(r+(l?4:-2),i-5,1,1);let y=Math.floor(a*1.5)%3;c.fillStyle="rgba(255,255,255,0.7)",c.fillRect(r+3,i-8-y*2,2,1),c.fillRect(r+5,i-9-y*2,1,1)}else{c.fillStyle="#c46e27";let y=l?r-5:r+4;c.fillRect(y,i-4+g,1,3),c.fillRect(y+(l?-1:1),i-5+g,1,2);let v=h&&Math.floor(I.animTime)%2===1?1:0;c.fillStyle="#f4e1c1",c.fillRect(r-3,i-2+v,1,2),c.fillRect(r+2,i-2-v,1,2),c.fillStyle="#d98236",c.fillRect(r-4,i-5,8,3),c.fillStyle="#a85a1e",c.fillRect(r-2,i-5,1,2),c.fillRect(r+1,i-5,1,2);let S=l?r+1:r-5;c.fillStyle="#d98236",c.fillRect(S,i-7,4,3),c.fillRect(S,i-8,1,1),c.fillRect(S+3,i-8,1,1),c.fillStyle="#1c1614",c.fillRect(l?S+3:S,i-6,1,1)}}function Qn(){let a=Math.round(M.x),r=Math.round(M.y),i=M.bowTimer>0?3:0;c.fillStyle="rgba(0,0,0,0.35)",c.fillRect(a-4,r,8,3),c.fillStyle="#f2cfb3",c.fillRect(a-2,r-3,1,2),c.fillRect(a+1,r-3,1,2),c.fillStyle="#3a232b",c.fillRect(a-2,r-1,2,1),c.fillRect(a+1,r-1,2,1),c.fillStyle="#7a2c40",c.fillRect(a-4,r-5+i,8,3),c.fillStyle="#91364d",c.fillRect(a-3,r-6+i,6,1),c.fillStyle="#b8546a",c.fillRect(a-3,r-10+i,6,4),c.fillStyle="#fff6f0",c.fillRect(a-2,r-9+i,4,3),c.fillStyle="#f29cb0",c.fillRect(a-1,r-10+i,2,1),c.fillStyle="#f5d8c1",c.fillRect(a-3,r-15+i,6,5),c.fillStyle="#f0a6ab",c.fillRect(a-2,r-12+i,1,1),c.fillRect(a+1,r-12+i,1,1),c.fillStyle="#2b1d1b",c.fillRect(a-4,r-16+i,8,3),c.fillRect(a-4,r-13+i,1,6),c.fillRect(a+3,r-13+i,1,6),c.fillRect(a-3,r-15+i,1,2),c.fillStyle="#f28da3",c.fillRect(a+2,r-16+i,2,2)}function Zn(a,r){let i=Math.round(a.x),l=Math.round(a.y),h=a.state==="walk"||a.state==="to_stool",m=a.state==="eating",g=h?Math.floor(a.animTime)%2:0,y=h&&g===1?-1:0,v=m&&Math.sin(a.animTime*2)>.25?1:0;c.fillStyle="rgba(0, 0, 0, 0.35)",c.fillRect(i-4,l-1,8,m?2:3),c.fillStyle=a.pants,m?c.fillRect(i-3,l-3,6,2):h&&g===1?(c.fillRect(i-3,l-3,2,3),c.fillRect(i+1,l-2,2,2)):(c.fillRect(i-3,l-2,2,2),c.fillRect(i+1,l-2,2,2));let S=m?-2:0;c.fillStyle=a.shirt,c.fillRect(i-4,l-8+y+S,8,6),c.fillStyle="rgba(0,0,0,0.22)",c.fillRect(i-4,l-3+y+S,8,1),c.fillRect(i-4,l-8+y+S,1,5),c.fillRect(i+3,l-8+y+S,1,5),c.fillStyle=a.skin,c.fillRect(i-4,l-14+y+S+v,8,6),c.fillStyle=a.hair;let $=l-15+y+S+v;if(a.dir==="up"?c.fillRect(i-4,$,8,6):a.dir==="down"?(c.fillRect(i-4,$,8,3),c.fillRect(i-4,$+3,1,2),c.fillRect(i+3,$+3,1,2),c.fillStyle="#1c1614",c.fillRect(i-2,$+4,1,2),c.fillRect(i+1,$+4,1,2)):a.dir==="left"?(c.fillRect(i-4,$,8,3),c.fillRect(i+1,$+3,3,4),c.fillStyle="#1c1614",c.fillRect(i-3,$+4,1,2)):(c.fillRect(i-4,$,8,3),c.fillRect(i-4,$+3,3,4),c.fillStyle="#1c1614",c.fillRect(i+2,$+4,1,2)),a.id===V){let L=Math.round(Math.sin(r*6)*1.5),W=l-21+S+L;c.fillStyle="#18100c",c.fillRect(i-3,W-2,6,4),c.fillStyle="#f2c94c",c.fillRect(i-2,W-2,4,2),c.fillRect(i-1,W,2,1),c.fillRect(i,W+1,1,1)}}let K=[];function ei(a){for(let r=0;r<N.length;r++){let i=N[r],l=i.id===V,h=i.state==="eating"?-2:0,m=l?i.y-24+h+Math.sin(a*6)*1.5:i.y-18+h,g=i.x/n*Ce,y=m/d*qe,v=!!(s?.myId&&i.userId===s.myId);i.tagEl.style.display=i.tagEl.textContent?"block":"none",i.tagEl.className=v?l?"npc-tag me selected":"npc-tag me":l?"npc-tag selected":"npc-tag",i.tagEl.style.transform=`translate3d(${g.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`}if(M.bowTimer>0){let r=M.x/n*Ce,i=(M.y-20)/d*qe;M.bubbleEl.style.display="block",M.bubbleEl.style.transform=`translate3d(${r.toFixed(1)}px, ${i.toFixed(1)}px, 0) translate(-50%, -100%)`}else M.bubbleEl.style.display="none"}function ti(a){c.drawImage(We,0,0),e.club&&Vn(e.club),K.length=0;for(let r=0;r<vt.length;r++){let i=vt[r];K.push({sortY:i.y-1,type:"stool",obj:i}),K.push({sortY:i.bowlY+220,type:"bowl",obj:i})}for(let r=0;r<O.length;r++){let i=O[r];K.push({sortY:i.y+i.h-2,type:"table",obj:i})}K.push({sortY:z.y+z.h,type:"desk",obj:z});for(let r=0;r<N.length;r++){let i=N[r];K.push({sortY:i.y,type:"avatar",obj:i})}K.push({sortY:I.y,type:"cat",obj:I}),K.push({sortY:M.y,type:"staff",obj:M}),K.sort((r,i)=>r.sortY-i.sortY);for(let r=0;r<K.length;r++){let i=K[r];i.type==="stool"?Gn(i.obj):i.type==="bowl"?Jn(i.obj,a):i.type==="table"?Kn(i.obj):i.type==="desk"?qn(i.obj):i.type==="cat"?Xn(a):i.type==="staff"?Qn():Zn(i.obj,a)}c.save(),c.globalCompositeOperation="screen",c.drawImage(Ge,0,0),c.restore(),ei(a),si()}let Ct=new Map;function si(){for(let a=0;a<O.length;a++){let r=O[a],i=!!ai(r),l=Ct.get(r.id);if(i&&!l&&(l=document.createElement("div"),l.className="table-light",T.appendChild(l),Ct.set(r.id,l)),!i){l&&(l.remove(),Ct.delete(r.id));continue}let h=r.w*Ce/n,m=(r.h-2)*Ce/n;l.style.left=`${((r.x+r.w/2)/n*100).toFixed(2)}%`,l.style.top=`${((r.y+(r.h-2)/2)/d*100).toFixed(2)}%`,l.style.width=`${h.toFixed(1)}px`,l.style.height=`${m.toFixed(1)}px`}}let Se=t.getElementById("viewport"),Ce=n,qe=d;function Ve(){return document.fullscreenElement===Se||t.fullscreenElement===Se}function ni(){let a=_.getBoundingClientRect();if(!Ve())return a;let r=Math.min(a.width/n,a.height/d),i=n*r,l=d*r;return{left:a.left+(a.width-i)/2,top:a.top+(a.height-l)/2,width:i,height:l}}function ae(){if(Ve()){let m=window.innerWidth,g=window.innerHeight,y=Math.min(m/n,g/d),v=Math.floor(n*y),S=Math.floor(d*y);Ce=v,qe=S,_.width=n,_.height=d,_.style.width=`${m}px`,_.style.height=`${g}px`,B.style.width=`${v}px`,B.style.height=`${S}px`,T.style.width=`${v}px`,T.style.height=`${S}px`,Y.style.width=`${v}px`,Y.style.height=`${S}px`,c.imageSmoothingEnabled=!1,ne&&_t(ne);return}let a=Se.clientWidth||e.clientWidth||window.innerWidth,r;if(e.hasAttribute("fill"))r=Se.clientHeight||e.clientHeight;else{let m=e.getBoundingClientRect().top,g=parseFloat(getComputedStyle(document.body).paddingBottom)||0;r=Math.max(0,window.innerHeight-m-g)}let i=Math.min(a/n,r/d),l=Math.floor(n*i),h=Math.floor(d*i);Ce=l,qe=h,_.width=n,_.height=d,_.style.width=`${l}px`,_.style.height=`${h}px`,B.style.width=`${l}px`,B.style.height=`${h}px`,T.style.width=`${l}px`,T.style.height=`${h}px`,Y.style.width=`${l}px`,Y.style.height=`${h}px`,c.imageSmoothingEnabled=!1,ne&&_t(ne)}let As=new ResizeObserver(ae);As.observe(e),window.addEventListener("resize",ae),document.addEventListener("fullscreenchange",ae),t.addEventListener("fullscreenchange",ae),ae();function ii(a,r){let i=ni(),l=(a-i.left)/i.width*n,h=(r-i.top)/i.height*d,m=null,g=14;for(let v=0;v<N.length;v++){let S=N[v],$=l-S.x,P=h-(S.y-7),L=Math.hypot($,P);L<g&&(g=L,m=S)}if(m){ce(m);return}if(Math.hypot(l-I.x,h-(I.y-4))<10){document.dispatchEvent(new CustomEvent("hall-cat-feed",{bubbles:!0,composed:!0}));return}if(Math.hypot(l-M.x,h-(M.y-8))<12){M.cooldown<=0&&Ts();return}if(l>=z.x&&l<=z.x+z.w&&h>=z.y&&h<=z.y+z.h){window.location.pathname.endsWith("/snes.html")||window.location.pathname.endsWith("/map/snes")||(window.location.href="/map/snes");return}let y=O.find(v=>l>=v.x&&l<=v.x+v.w&&h>=v.y&&h<=v.y+v.h);if(y){let v=kt(y);if(v.length===1){de(),Ms(v[0]);return}if(v.length>1){ce(null),oi(y);return}de(),ce(null),V=null,ye.textContent="\uB85C\uBE44",D.hidden=!0,J.hidden=!1,q.classList.add("visible");return}de(),ce(null),ri(l,h)}function Ms(a){s.dispatchEvent(new CustomEvent("spectate",{detail:a,bubbles:!0,composed:!0}))}function kt(a){let r=s?.myId,i=s?.state?.currentMatch?.tableId,l=xt(),h=new Map;for(let g of N){if(!g.tableId||g.state==="leaving"||g.tableId===i)continue;let y=l.get(String(g.tableId));!y||y.id!==a.id||(h.has(g.tableId)||h.set(g.tableId,[]),h.get(g.tableId).push(g))}let m=[];for(let[g,y]of h){if(y.length<=1)continue;let v=y.find($=>!$.isSpectator&&$.userId!==r);if(!v)continue;let S=y.filter($=>!$.isSpectator&&$.userId!==r).map($=>le($.name)||$.userId||"?");m.push({tableId:g,ruleType:v.ruleType,options:v.options,names:S})}return m}function ai(a){return kt(a)[0]||null}function oi(a){ne=a,Ls()}function de(){ne=null,se.classList.remove("visible"),re.replaceChildren()}function _t(a){let r=_.getBoundingClientRect(),i=Se.getBoundingClientRect(),l=r.left-i.left+(a.x+a.w/2)/n*r.width,h=r.top-i.top+(a.y+a.h/2)/d*r.height;se.style.left=`${Math.round(l)}px`,se.style.top=`${Math.round(h)}px`}function Ls(){let a=ne;if(!a)return;let r=kt(a);if(r.length===0){de();return}re.replaceChildren();for(let i of r){let l=document.createElement("button");l.type="button",l.className="spectate-choice",l.textContent=i.names.join(" vs ")||i.tableId,l.addEventListener("click",()=>{de(),Ms(i)}),re.appendChild(l)}_t(a),se.classList.add("visible")}function ri(a,r){let i=s?.myId,l=N.find(h=>h.userId===i);l&&(Re(l),l.commanded=!0,l.tx=Math.min(u-8,Math.max(b+8,a)),l.ty=Math.min(w-6,Math.max(p+8,r)),l.desiredFace=null,l.state="walk",l.timer=60)}let Ps=a=>{a.preventDefault(),ii(a.clientX,a.clientY)};_.addEventListener("pointerdown",Ps);function Ns(){let a=t.exitFullscreen?t.exitFullscreen():document.exitFullscreen();Promise.resolve(a).catch(()=>{})}let Os=()=>{if(Ve()){Ns();return}Se.requestFullscreen().catch(()=>{})};_.addEventListener("dblclick",Os);let Us=a=>{a.key==="Escape"&&Ve()&&Ns()};document.addEventListener("keydown",Us);let js=()=>de();ms.addEventListener("click",js);let Et=0,It=0,Bs=!1;function zs(a){if(Bs)return;let r=Math.min((a-Et)/1e3||.016,.05);Et=a,Wn(r),ti(a/1e3),It=requestAnimationFrame(zs)}return Et=performance.now(),It=requestAnimationFrame(zs),()=>{Bs=!0,cancelAnimationFrame(It),As.disconnect(),window.removeEventListener("resize",ae),document.removeEventListener("fullscreenchange",ae),t.removeEventListener("fullscreenchange",ae),_.removeEventListener("pointerdown",Ps),_.removeEventListener("dblclick",Os),document.removeEventListener("keydown",Us),ve.removeEventListener("click",Rs),ms.removeEventListener("click",js),Ae.remove(),de()}}};customElements.define("snes-hall",us);var fa=64,ma=45e3,Rn=400,An={ja:{money:o=>`\xA5${o.toLocaleString("ja-JP")}`,pop:o=>`\xA5${o.toLocaleString("ja-JP")}`},ko:{money:o=>`\u20A9${o.toLocaleString("ko-KR")}`,pop:o=>`${o.toLocaleString("ko-KR")}\uC6D0`}};function Mn(){return An[E.lang]??An.ko}var fs=class extends H{static properties={amount:{type:Number},namedAmount:{type:Number,attribute:"named-amount"},foodAmount:{type:Number,attribute:"food-amount"},storageKey:{type:String,attribute:"storage-key"},cooldown:{type:Number},label:{type:String},userName:{state:!0},anon:{state:!0},named:{state:!0},food:{state:!0},wifi:{state:!0},cat:{state:!0}};static styles=R`
    :host {
      display: block;
      min-width: 100px;
      color: #f4ebd8;
      font-family:
        "Malgun Gothic", "Apple SD Gothic Neo", "Noto Sans KR", "Courier New",
        sans-serif;
      color-scheme: dark;
    }

    .box {
      position: relative;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 2px;
      height: 100%;
      padding: 7px 12px;
      background: #1f2427;
      border: 1px solid #343b3f;
      border-radius: var(--won-radius, 12px);
      box-shadow: 0 18px 36px -30px #000;
      line-height: 1.3;
      white-space: nowrap;
    }

    .label {
      font-size: 11px;
      color: #c9d6c5;
      letter-spacing: 0.5px;
    }

    .rows {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1rem;
      font-size: 13px;
    }

    .row .name {
      color: #c9d6c5;
    }

    .row .value {
      font-weight: bold;
      color: #f2c94c;
    }

    .row.food .value {
      color: #ffb36b;
    }

    .row.cost .value {
      color: #ff8a8a;
    }

    .row.total {
      margin-top: 1px;
      padding-top: 4px;
      border-top: 1px solid #6e5a44;
      font-size: 15px;
    }

    .row.total .name {
      color: #f4ebd8;
    }

    /* Page note slotted into the panel: it wraps like normal text, unlike
       the nowrap total rows above it. */
    ::slotted(*) {
      white-space: normal;
    }

    /* Pops sit inside .rows and start at its bottom edge, on the total
       line, then rise up through the rows. */
    .pop {
      position: absolute;
      right: 0;
      bottom: 0;
      color: #f2c94c;
      font-size: 13px;
      font-weight: bold;
      pointer-events: none;
      animation: rise 3600ms ease-out forwards;
    }

    .pop.food {
      color: #ffb36b;
    }

    /* Costs fall downward from the top of the rows, the mirror of income
       rising from the total line. */
    .pop.wifi,
    .pop.cat {
      top: 0;
      bottom: auto;
      font-weight: normal;
      animation-name: fall;
    }

    .pop.wifi {
      color: #9fc2ff;
    }

    .pop.cat {
      color: #ffd27a;
    }

    @keyframes rise {
      from {
        opacity: 1;
        transform: translateY(0);
      }
      to {
        opacity: 0;
        transform: translateY(-90px);
      }
    }

    @keyframes fall {
      from {
        opacity: 1;
        transform: translateY(0);
      }
      to {
        opacity: 0;
        transform: translateY(45px);
      }
    }
  `;#s=new Map;#e=new Set;#t=0;#i=0;#r=e=>this.#p(e.detail);#l=e=>this.#c(e.detail);#a=()=>{this.#u("cat",Rn),this.#o(Rn,"cat")};#d=e=>{e.key===this.storageKey&&this.#h()};#n=()=>{this.userName=A.userName||""};constructor(){super(),this.amount=3600,this.namedAmount=24e3,this.foodAmount=1800,this.storageKey="billiards:hall-won:v1",this.cooldown=6e4,this.label="",this.userName=A.userName||"",this.anon=0,this.named=0,this.food=0,this.wifi=0,this.cat=0}connectedCallback(){super.connectedCallback(),this.#h(),this.#i||(this.#i=Date.now()),document.addEventListener("hall-avatar-enter",this.#r),document.addEventListener("hall-avatar-eat",this.#l),document.addEventListener("hall-cat-feed",this.#a),window.addEventListener("storage",this.#d),A.addEventListener("change",this.#n)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("hall-avatar-enter",this.#r),document.removeEventListener("hall-avatar-eat",this.#l),document.removeEventListener("hall-cat-feed",this.#a),window.removeEventListener("storage",this.#d),A.removeEventListener("change",this.#n)}#h(){let{anon:e,named:t,food:s,wifi:n,cat:d}=Ln(this.storageKey);this.anon=e,this.named=t,this.food=s,this.wifi=n,this.cat=d}#p(e){this.#f(e),e?.country&&this.#e.add(String(e.country).toUpperCase()),this.#b();let t=e?.userId;if(!t)return;let s=Date.now(),n=this.#s.get(t);if(n!==void 0&&s-n<this.cooldown)return;this.#s.set(t,s);let d=!!e?.named,p=d?this.namedAmount:this.amount;this.#u(d?"named":"anon",p),this.#o(p)}#c(e){this.#f(e),this.#b(),this.#u("food",this.foodAmount),this.#o(this.foodAmount,"food")}#f(e){Number.isFinite(e?.users)&&(this.#t=e.users)}#b(){let e=Date.now();if(e-this.#i<ma||(this.#i=e,this.#t<=0))return;let t=this.#e.size+1,s=Math.round(fa*this.#t*this.#t/t);this.#u("wifi",s),this.#o(s,"wifi")}#u(e,t){let s=Ln(this.storageKey),n={anon:s.anon+(e==="anon"?t:0),named:s.named+(e==="named"?t:0),food:s.food+(e==="food"?t:0),wifi:s.wifi+(e==="wifi"?t:0),cat:s.cat+(e==="cat"?t:0)};ga(this.storageKey,n),this.anon=n.anon,this.named=n.named,this.food=n.food,this.wifi=n.wifi,this.cat=n.cat}#o(e,t=""){let s=document.createElement("span");s.className=t?`pop ${t}`:"pop";let n=Mn().pop(e),d={food:E.t("Ramen +{amount}",{amount:n}),wifi:E.t("Wi-Fi -{amount}",{amount:n}),cat:E.t("Cat treats -{amount}",{amount:n})};s.textContent=d[t]??`+${n}`,this.renderRoot.querySelector(".rows")?.appendChild(s),s.addEventListener("animationend",()=>s.remove()),setTimeout(()=>s.remove(),4800)}render(){let e=this.anon+this.named+this.food-this.wifi-this.cat,t=Mn().money,s=this.label||E.t("Billiard hall manager");return x`
      <div class="box" role="status" aria-live="polite">
        <span class="label">${s} : ${this.userName}</span>
        <div class="rows">
          <div class="row">
            <span class="name">👥 ${E.t("Anonymous guest")}</span>
            <span class="value">${t(this.anon)}</span>
          </div>
          <div class="row">
            <span class="name">👧 ${E.t("Regular guest")}</span>
            <span class="value">${t(this.named)}</span>
          </div>
          <div class="row food">
            <span class="name">🍜 ${E.t("Ramen sales")}</span>
            <span class="value">${t(this.food)}</span>
          </div>
          <div class="row cost">
            <span class="name">📡 ${E.t("Wi-Fi fee")}</span>
            <span class="value">-${t(this.wifi)}</span>
          </div>
          <div class="row cost">
            <span class="name">🐈 ${E.t("Cat treats")}</span>
            <span class="value">-${t(this.cat)}</span>
          </div>
          <div class="row total">
            <span class="name">${E.t("Total revenue")}</span>
            <span class="value">${t(e)}</span>
          </div>
        </div>
        <slot></slot>
      </div>
    `}};function Ln(o){let e={anon:0,named:0,food:0,wifi:0,cat:0};try{let t=JSON.parse(localStorage.getItem(o)||"null");if(!t||typeof t!="object")return e;let s=n=>Number.isFinite(n)?n:0;return Number.isFinite(t.anon)||Number.isFinite(t.named)||Number.isFinite(t.food)||Number.isFinite(t.wifi)||Number.isFinite(t.cat)?{anon:s(t.anon),named:s(t.named),food:s(t.food),wifi:s(t.wifi),cat:s(t.cat)}:{anon:s(t.enter??t.total),named:0,food:0,wifi:0,cat:0}}catch{return e}}function ga(o,{anon:e,named:t,food:s,wifi:n,cat:d}){try{localStorage.setItem(o,JSON.stringify({total:e+t+s-n-d,anon:e,named:t,food:s,wifi:n,cat:d,updatedAt:Date.now()}))}catch{}}customElements.define("won-counter",fs);})();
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
