"use strict";(()=>{var He=globalThis,Fe=He.ShadowRoot&&(He.ShadyCSS===void 0||He.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,vt=Symbol(),ks=new WeakMap,Ie=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Fe&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=ks.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&ks.set(t,e))}return e}toString(){return this.cssText}},Es=o=>new Ie(typeof o=="string"?o:o+"",void 0,vt),$=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((s,i,r)=>s+(h=>{if(h._$cssResult$===!0)return h.cssText;if(typeof h=="number")return h;throw Error("Value passed to 'css' function must be a 'css' function result: "+h+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[r+1],o[0]);return new Ie(t,o,vt)},Is=(o,e)=>{if(Fe)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=He.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,o.appendChild(s)}},xt=Fe?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return Es(t)})(o):o;var{is:zi,defineProperty:Di,getOwnPropertyDescriptor:Hi,getOwnPropertyNames:Fi,getOwnPropertySymbols:Yi,getPrototypeOf:Gi}=Object,Ye=globalThis,Ts=Ye.trustedTypes,Ji=Ts?Ts.emptyScript:"",Wi=Ye.reactiveElementPolyfillSupport,Te=(o,e)=>o,wt={toAttribute(o,e){switch(e){case Boolean:o=o?Ji:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Rs=(o,e)=>!zi(o,e),$s={attribute:!0,type:String,converter:wt,reflect:!1,useDefault:!1,hasChanged:Rs};Symbol.metadata??=Symbol("metadata"),Ye.litPropertyMetadata??=new WeakMap;var Q=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$s){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Di(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:r}=Hi(this.prototype,e)??{get(){return this[t]},set(h){this[t]=h}};return{get:i,set(h){let m=i?.call(this);r?.call(this,h),this.requestUpdate(e,m,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$s}static _$Ei(){if(this.hasOwnProperty(Te("elementProperties")))return;let e=Gi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Te("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Te("properties"))){let t=this.properties,s=[...Fi(t),...Yi(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(xt(i))}else e!==void 0&&t.push(xt(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Is(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:wt).toAttribute(t,s.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),h=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:wt;this._$Em=i;let m=h.fromAttribute(t,r.type);this[i]=m??this._$Ej?.get(i)??m,this._$Em=null}}requestUpdate(e,t,s,i=!1,r){if(e!==void 0){let h=this.constructor;if(i===!1&&(r=this[e]),s??=h.getPropertyOptions(e),!((s.hasChanged??Rs)(r,t)||s.useDefault&&s.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(h._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:r},h){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,h??t??this[e]),r!==!0||h!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:h}=r,m=this[i];h!==!0||this._$AL.has(i)||m===void 0||this.C(i,void 0,r,m)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Q.elementStyles=[],Q.shadowRootOptions={mode:"open"},Q[Te("elementProperties")]=new Map,Q[Te("finalized")]=new Map,Wi?.({ReactiveElement:Q}),(Ye.reactiveElementVersions??=[]).push("2.1.2");var Tt=globalThis,As=o=>o,Ge=Tt.trustedTypes,Ms=Ge?Ge.createPolicy("lit-html",{createHTML:o=>o}):void 0,js="$lit$",ie=`lit$${Math.random().toFixed(9).slice(2)}$`,Bs="?"+ie,Ki=`<${Bs}>`,he=document,Re=()=>he.createComment(""),Ae=o=>o===null||typeof o!="object"&&typeof o!="function",$t=Array.isArray,qi=o=>$t(o)||typeof o?.[Symbol.iterator]=="function",St=`[ 	
\f\r]`,$e=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ls=/-->/g,Ps=/>/g,ce=RegExp(`>|${St}(?:([^\\s"'>=/]+)(${St}*=${St}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ns=/'/g,Os=/"/g,zs=/^(?:script|style|textarea|title)$/i,Rt=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),w=Rt(1),ea=Rt(2),ta=Rt(3),pe=Symbol.for("lit-noChange"),O=Symbol.for("lit-nothing"),Us=new WeakMap,de=he.createTreeWalker(he,129);function Ds(o,e){if(!$t(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ms!==void 0?Ms.createHTML(e):e}var Vi=(o,e)=>{let t=o.length-1,s=[],i,r=e===2?"<svg>":e===3?"<math>":"",h=$e;for(let m=0;m<t;m++){let u=o[m],x,C,_=-1,k=0;for(;k<u.length&&(h.lastIndex=k,C=h.exec(u),C!==null);)k=h.lastIndex,h===$e?C[1]==="!--"?h=Ls:C[1]!==void 0?h=Ps:C[2]!==void 0?(zs.test(C[2])&&(i=RegExp("</"+C[2],"g")),h=ce):C[3]!==void 0&&(h=ce):h===ce?C[0]===">"?(h=i??$e,_=-1):C[1]===void 0?_=-2:(_=h.lastIndex-C[2].length,x=C[1],h=C[3]===void 0?ce:C[3]==='"'?Os:Ns):h===Os||h===Ns?h=ce:h===Ls||h===Ps?h=$e:(h=ce,i=void 0);let d=h===ce&&o[m+1].startsWith("/>")?" ":"";r+=h===$e?u+Ki:_>=0?(s.push(x),u.slice(0,_)+js+u.slice(_)+ie+d):u+ie+(_===-2?m:d)}return[Ds(o,r+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},Me=class o{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let r=0,h=0,m=e.length-1,u=this.parts,[x,C]=Vi(e,t);if(this.el=o.createElement(x,s),de.currentNode=this.el.content,t===2||t===3){let _=this.el.content.firstChild;_.replaceWith(..._.childNodes)}for(;(i=de.nextNode())!==null&&u.length<m;){if(i.nodeType===1){if(i.hasAttributes())for(let _ of i.getAttributeNames())if(_.endsWith(js)){let k=C[h++],d=i.getAttribute(_).split(ie),j=/([.?@])?(.*)/.exec(k);u.push({type:1,index:r,name:j[2],strings:d,ctor:j[1]==="."?_t:j[1]==="?"?kt:j[1]==="@"?Et:ve}),i.removeAttribute(_)}else _.startsWith(ie)&&(u.push({type:6,index:r}),i.removeAttribute(_));if(zs.test(i.tagName)){let _=i.textContent.split(ie),k=_.length-1;if(k>0){i.textContent=Ge?Ge.emptyScript:"";for(let d=0;d<k;d++)i.append(_[d],Re()),de.nextNode(),u.push({type:2,index:++r});i.append(_[k],Re())}}}else if(i.nodeType===8)if(i.data===Bs)u.push({type:2,index:r});else{let _=-1;for(;(_=i.data.indexOf(ie,_+1))!==-1;)u.push({type:7,index:r}),_+=ie.length-1}r++}}static createElement(e,t){let s=he.createElement("template");return s.innerHTML=e,s}};function ye(o,e,t=o,s){if(e===pe)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,r=Ae(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(o),i._$AT(o,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=ye(o,i._$AS(o,e.values),i,s)),e}var Ct=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??he).importNode(t,!0);de.currentNode=i;let r=de.nextNode(),h=0,m=0,u=s[0];for(;u!==void 0;){if(h===u.index){let x;u.type===2?x=new Le(r,r.nextSibling,this,e):u.type===1?x=new u.ctor(r,u.name,u.strings,this,e):u.type===6&&(x=new It(r,this,e)),this._$AV.push(x),u=s[++m]}h!==u?.index&&(r=de.nextNode(),h++)}return de.currentNode=he,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},Le=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=O,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ye(this,e,t),Ae(e)?e===O||e==null||e===""?(this._$AH!==O&&this._$AR(),this._$AH=O):e!==this._$AH&&e!==pe&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):qi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==O&&Ae(this._$AH)?this._$AA.nextSibling.data=e:this.T(he.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=Me.createElement(Ds(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Ct(i,this),h=r.u(this.options);r.p(t),this.T(h),this._$AH=r}}_$AC(e){let t=Us.get(e.strings);return t===void 0&&Us.set(e.strings,t=new Me(e)),t}k(e){$t(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let r of e)i===t.length?t.push(s=new o(this.O(Re()),this.O(Re()),this,this.options)):s=t[i],s._$AI(r),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=As(e).nextSibling;As(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ve=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,r){this.type=1,this._$AH=O,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=O}_$AI(e,t=this,s,i){let r=this.strings,h=!1;if(r===void 0)e=ye(this,e,t,0),h=!Ae(e)||e!==this._$AH&&e!==pe,h&&(this._$AH=e);else{let m=e,u,x;for(e=r[0],u=0;u<r.length-1;u++)x=ye(this,m[s+u],t,u),x===pe&&(x=this._$AH[u]),h||=!Ae(x)||x!==this._$AH[u],x===O?e=O:e!==O&&(e+=(x??"")+r[u+1]),this._$AH[u]=x}h&&!i&&this.j(e)}j(e){e===O?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},_t=class extends ve{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===O?void 0:e}},kt=class extends ve{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==O)}},Et=class extends ve{constructor(e,t,s,i,r){super(e,t,s,i,r),this.type=5}_$AI(e,t=this){if((e=ye(this,e,t,0)??O)===pe)return;let s=this._$AH,i=e===O&&s!==O||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,r=e!==O&&(s===O||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},It=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){ye(this,e)}};var Xi=Tt.litHtmlPolyfillSupport;Xi?.(Me,Le),(Tt.litHtmlVersions??=[]).push("3.3.2");var Hs=(o,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let r=t?.renderBefore??null;s._$litPart$=i=new Le(e.insertBefore(Re(),r),r,void 0,t??{})}return i._$AI(o),i};var At=globalThis,N=class extends Q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Hs(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return pe}};N._$litElement$=!0,N.finalized=!0,At.litElementHydrateSupport?.({LitElement:N});var Qi=At.litElementPolyfillSupport;Qi?.({LitElement:N});(At.litElementVersions??=[]).push("4.2.2");var ue=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),xe=o=>new Map([...o].map(([e,t])=>[t,e])),Fs=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),Zi=xe(Fs),en=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),tn=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),Ys=new Map([["presence","p"],["challenge","c"],["chat","m"]]),sn=xe(Ys),Gs=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),nn=new Map([...Gs].map(([o,e])=>[o,xe(e)])),Mt=new Map([["sagu-eat","E"]]),Js=xe(Mt),Ws=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),an=xe(Ws),Ks=new Map([["tableId","T"],["ruleType","r"]]),on=xe(Ks);function rn(o,e){return Object.fromEntries(Object.entries(o).map(([t,s])=>[e.get(t)??t,s]))}function qs(o,e){return ue(o)?rn(o,e):o}function Je(o,e){return typeof o=="string"?e.get(o)??o:o}function ln(o){return ue(o)?Object.fromEntries(Object.entries(o).map(([e,t])=>{let s=Ks.get(e)??e;return[s,s==="r"?Je(t,Mt):t]})):o}function cn(o){return ue(o)?Object.fromEntries(Object.entries(o).map(([e,t])=>{let s=e==="r"?Je(t,Js):t;return[on.get(e)??e,s]})):o}function Lt(o){let e=typeof o.messageType=="string"?o.messageType:void 0,t=e!==void 0?Gs.get(e):void 0,s=Object.fromEntries(Object.entries(o).map(([i,r])=>{let h=en.get(i)??Fs.get(i)??i,m=r;return i==="meta"?m=qs(r,Ws):i==="seek"?m=ln(r):i==="messageType"?m=Ys.get(r)??r:i==="type"?m=t?.get(r)??r:i==="ruleType"&&(m=Je(r,Mt)),[h,m]}));return JSON.stringify(s)}function We(o){if(!ue(o))return o;let e=o.m,t=typeof e=="string"?sn.get(e)??e:o.messageType,s=typeof t=="string"?tn.get(t):void 0,i=typeof t=="string"?nn.get(t):void 0;return Object.fromEntries(Object.entries(o).map(([r,h])=>{let m=s?.get(r)??Zi.get(r)??r,u=h;return r==="meta"?u=qs(h,an):r==="s"?u=cn(h):r==="m"?u=typeof e=="string"?t:h:r==="t"?u=i?.get(h)??h:r==="r"&&(u=Je(h,Js)),[m,u]}))}function dn(o){let e=/^(\d+):(\d+)$/.exec(o);if(e)return Number(e[1])*1e3+Number(e[2])*10}function Pt(o,e=!1,t){let s;try{s=JSON.parse(o)}catch{return o}if(!ue(s))return o;e&&s.m===void 0&&s.messageType===void 0&&(s={...s,messageType:"presence"});let i=We(s);if(t!==void 0&&ue(i)&&ue(i.meta)){let r=dn(t);r!==void 0&&i.meta.ts===void 0&&(i={...i,meta:{...i.meta,ts:r}})}return JSON.stringify(i)}var we={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:o=>`/publish/table/${o}`,TABLE_SUBSCRIBE:o=>`/subscribe/table/${o}`},Vs="ws+meta.nchan";function hn(o,e){return{messageType:"presence",type:"join",userId:o,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function pn(o){let e=[];for(let t=0;t+1<o.length;t+=2)e.push(hn(String(o[t+1]),String(o[t]??"")));return e}var Ke=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let s=window.location.protocol;this.server=`${s}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,s={}){let i=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let r=Lt(t),h=new AbortController,m=setTimeout(()=>h.abort(),2e4),u;try{u=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:r,keepalive:s.keepalive,signal:h.signal})}finally{clearTimeout(m)}if(!u.ok)throw new Error(`Publish failed: ${u.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>Pt(e,!1,t))}async publishPresence(e,t){return this.publish(we.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=Lt({...e,messageType:"presence"}),s=new AbortController,i=setTimeout(()=>s.abort(),2e4),r;try{r=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:s.signal})}finally{clearTimeout(i)}if(!r.ok)throw new Error(`Presence heartbeat failed: ${r.status}`)}async publishChallenge(e,t){return this.publish(we.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(we.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,s,i){return this.publish(we.TABLE_PUBLISH(e),{...t,senderId:s},i)}async fetchPresenceSnapshot(e){let t=new AbortController,s=setTimeout(()=>t.abort(),3e3);try{let i=[];e&&i.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&i.push("s=1");let r=i.length>0?`?${i.join("&")}`:"",h=await fetch(this.getHttpUrl(`/api/online/presence${r}`),{cache:"no-store",signal:t.signal});if(!h.ok)throw new Error(`Snapshot failed: ${h.status}`);let m=await h.json();return{users:Array.isArray(m.names)?pn(m.names):m.users.map(We),challenges:(m.challenges??[]).map(We)}}finally{clearTimeout(s)}}subscribePresence(e,t){let s=`uid=${encodeURIComponent(e)}`,i=typeof document<"u"?document.referrer:"";i&&(s+=`&ref=${encodeURIComponent(i.split(/[?#]/)[0])}`);let r=`${we.PRESENCE_SUBSCRIBE}?${s}`;return this.subscribe(r,t,{assumePresence:!0})}subscribeTable(e,t,s,i){let r=`${we.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return i?.isSpectator&&(r+="&spectator=1"),this.subscribe(r,s,{wsMeta:!0})}subscribe(e,t,s){let i=this.getWsUrl(e),r=()=>new Date().toISOString().slice(11,23),h=null,m=!1,u=0,x=8e3,C=6e4,_=null,k=!0,d,j=2e4,I=null,Y={stop:()=>{m=!0,_&&(clearTimeout(_),_=null),I&&(clearTimeout(I),I=null),h&&(h.close(),h=null)},ready:null,get lastEventId(){return d}},z;Y.ready=new Promise(B=>{z=B});let ee=()=>{if(m)return;if(h&&h.readyState<=WebSocket.OPEN){z();return}let B=s?.wsMeta&&!k&&d?d:void 0;B&&console.log(`reconnecting at ${B}`);let fe=B?fn(i,B):i,G=s?.wsMeta?new globalThis.WebSocket(fe,Vs):new globalThis.WebSocket(fe);h=G,I&&clearTimeout(I),I=setTimeout(()=>{console.warn(`[NchanClient ${r()}] Connection to ${i} timed out after ${j}ms, forcing reconnect`),h?.close()},j),I.unref?.(),G.onmessage=J=>{let H=J.data,me;if(s?.wsMeta&&G.protocol===Vs){let te=H.indexOf(`

`);if(te!==-1){let W=un(H.slice(0,te),"id");W&&(d=W,me=W),H=H.slice(te+2)}}this.record(H,me),t(Pt(H,s?.assumePresence===!0,me))},G.onopen=()=>{let J=!k;k=!1,u=0,_&&(clearTimeout(_),_=null),I&&(clearTimeout(I),I=null),z(),J&&Y.onReconnect&&Y.onReconnect()},G.onclose=J=>{if(I&&(clearTimeout(I),I=null),!m){if(u>=10){console.error(`[NchanClient ${r()}] Max reconnect attempts reached for ${i}, giving up`);return}let H=Math.min(Math.pow(2,u)*x,C);u++,_=setTimeout(ee,H),_.unref?.()}},G.onerror=J=>{console.error(`[NchanClient ${r()}] WebSocket error on ${i}:`,J),G.onerror=null,G.close()}};return ee(),Y}};function un(o,e){for(let t of o.split(`
`)){let s=t.indexOf(":");if(s===-1||t.slice(0,s).trim()!==e)continue;let i=t.slice(s+1).trim();if(i)return i}}function fn(o,e){let t=o.includes("?")?"&":"?";return`${o}${t}last_event_id=${encodeURIComponent(e)}`}function Xs(o){return o.type==="table:leave"&&!!o.data?.isSpectator}function qe(o){if(!o||o.trim()==="")return null;try{return JSON.parse(o)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function Qs(){return Math.random().toString(36).slice(2,6)}var Ve=class o{static dedupeChallenges(e){let t=new Set;for(let s of e)s.type!=="offer"&&t.add(o.interactionKey(s));return e.filter(s=>s.type!=="offer"?!0:!t.has(o.interactionKey(s)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function mn(o,e){let t={...o,...e};for(let[s,i]of Object.entries(e))i===null&&delete t[s];return(o.meta||e.meta)&&(t.meta={...o.meta,...e.meta}),t}var Xe=class{constructor(e,t,s={}){this.nchan=e;this.currentUser=t;this.options=s;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=s.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,s=>{this.handleIncomingMessage(s)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(s=>{console.error("Failed to refresh presence on reconnect:",s)})},await this.subscription.ready;for(let s=1;;s++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(i){let r=Math.min(Math.pow(2,s)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${s}), retrying in ${r}ms:`,i),await new Promise(h=>setTimeout(h,r))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let s=new Set(this.unsettledChallengeMessages.map(i=>i.tableId));for(let i of e.challenges)s.has(i.tableId)||this.unsettledChallengeMessages.push(i)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let s of t)this.applyPresence(s);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(s=>[s.userId,{...s,meta:{...s.meta,ts:t,origin:s.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let s=t();s&&typeof s.catch=="function"&&s.catch(i=>console.error(`[Lobby] ${e} hook failed:`,i))}catch(s){console.error(`[Lobby] ${e} hook failed:`,s)}}async challenge(e,t,s,i,r){let h=Qs();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:h,options:s,nextTurnId:i,custom:r}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:h})),h}async acceptChallenge(e,t,s,i,r,h,m){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:r??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:s,options:i,nextTurnId:h,custom:m}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:s})),await this.updatePresence({tableId:s,ruleType:t,options:i})}async declineChallenge(e,t,s){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:s??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=qe(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let s=t?mn(t,e):e,i=!t||this.hasMeaningfulChange(t,s);this.users.set(e.userId,s),i&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=Ve.dedupeChallenges(this.unsettledChallengeMessages);for(let s of e)this.emitIfRelevant(s);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let s of t)s()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var Qe=class o{constructor(e,t,s,i,r=!1,h,m,u,x){this.nchan=e;this.tableId=t;this.userId=s;this.lobby=i;this.isSpectator=r;this.onClosed=u;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=x?.maxSize??1e3,this.initialRetryDelayMs=x?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=x?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(C=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(k=>k()),this.preJoinQueue.splice(0).forEach(k=>this.messageListeners.forEach(d=>d(k))),C()}}),h&&this.messageListeners.push(h),m&&this.bothJoinedListeners.push(m)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((s,i)=>{this.publishQueue.push({type:e,data:t,resolve:s,reject:i}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((s,i)=>{let r=h=>{if(this.isClosed){i(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>s()).catch(m=>{if(this.isClosed){i(m);return}let u=Math.min(Math.pow(2,h+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>r(h+1),u)})};r(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=qe(e);if(!t||!t.type)return;let s=t.meta?.msgId;if(typeof s=="string"){if(this.seenMsgIds.has(s))return;if(this.seenMsgIds.set(s,!0),this.seenMsgIds.size>o.MAX_SEEN_MSG_IDS){let i=this.seenMsgIds.keys().next().value;i!==void 0&&this.seenMsgIds.delete(i)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!Xs(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let r=t.data?.id||t.senderId;r&&(this.seenIds.add(r),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&r!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(h=>h())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(i=>i(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let s=e.meta.ts;return typeof s!="number"?!1:s-t<o.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var Ze=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new Ke(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(i=>i.leave(e)));let s=[...this.activeTables];this.activeTables=[],await Promise.all(s.map(i=>i.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let s=(async()=>{try{let i=this.lobbyInstances.get(e.userId),r,h={...t,onReconnect:()=>{this.resumeSession(!0).catch(u=>console.error("Session resume failed after lobby reconnect:",u)),t?.onReconnect?.()},onLeave:()=>{let u=r??i;if(u){let x=this.activeLobbies.indexOf(u);x!==-1&&this.activeLobbies.splice(x,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),i)return i.currentUser=e,await i.join(),i.resumeHeartbeat(),this.activeLobbies.includes(i)||this.activeLobbies.push(i),i;let m=new Xe(this.nchan,e,h);return r=m,await m.join(),this.lobbyInstances.set(e.userId,m),this.activeLobbies.push(m),m}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,s),s}async leaveLobby(e){let t=this.activeLobbies.findIndex(s=>s.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,s){let i=s?.isSpectator??!1,r=this.tableKey(e,t,i),h=this.joiningTables.get(r);if(h)return h.promise;this.assertNoTableConflict(e,t,i);let m=this.activeTables.find(k=>k.tableId===e);if(m)return Promise.resolve(m);let u=i?void 0:this.activeLobbies.find(k=>k.currentUser.userId===t),x=new Qe(this.nchan,e,t,u,i,s?.onMessage,s?.onBothJoined,()=>this.removeActiveTable(x));this.activeTables.push(x);let C=x.join().catch(k=>{console.error(`Table ${e} join handshake failed:`,k)});u&&C.then(async()=>{if(!x.closed)try{await u.updatePresence({tableId:e})}catch(k){console.error("Failed to update presence after table join:",k)}});let _=Promise.resolve(x).finally(()=>{this.joiningTables.delete(r)});return this.joiningTables.set(r,{tableId:e,userId:t,isSpectator:i,promise:_}),_}tableKey(e,t,s){return`${e}|${t}|${s?"s":"p"}`}assertNoTableConflict(e,t,s){for(let i of this.joiningTables.values())if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already being joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`);for(let i of this.activeTables)if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,s){return this.joinTable(e,t,{...s,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(s=>this.joinLobby(s.user,s.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(s){console.error("Failed to refresh presence during session resume:",s)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var et=1914,tt=o=>`v${Math.floor(o/100)}.${String(o%100).padStart(2,"0")}`;var Pe=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",Nt=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),Zs=Nt?`ws://${window.location.hostname}:80`:`wss://${Pe}`;var st=Nt?"":"https://billiards-network.onrender.com",Z=typeof window<"u"&&window.location.hostname.includes("vercel"),ei=`${Zs.replace(/^ws/,"http")}/health`;var ti={connected:!1,users:[],challenges:{},currentMatch:null};function si(o,e){let t={...o.challenges},s=i=>i.challengerId===e.myId?i.challengeeId:i.challengerId;switch(e.type){case"CONNECTED":return{...o,connected:e.payload};case"SETTLED":return{...o,settled:e.payload};case"USERS_UPDATE":return{...o,users:e.payload};case"CHALLENGE_SENT":return{...o,challenges:{...t,[e.payload.challengeeId]:{...e.payload,status:"pending"}}};case"CHALLENGE_MSG":{let i=e.payload,r=s(i);if(i.type==="offer"){if(o.currentMatch)return o;let h=t[i.challengerId];if(h&&h.challengerId===e.myId&&h.status==="pending"&&e.myId>i.challengerId)return o;(!t[i.challengerId]||t[i.challengerId].tableId!==i.tableId)&&(t[i.challengerId]={...i,status:"pending"})}else if(i.type==="accept"&&!o.currentMatch){let h=t[r];if(!h||h.tableId!==i.tableId)return o;let m=i.options||h.options,u=i.nextTurnId||h.nextTurnId,x=e.myId===i.challengerId,C=x?i.challengeeId:i.challengerId,_=x?i.custom||{}:h.custom||{},k=x?h.recipientName:h.challengerName;return delete t[r],{...o,challenges:t,currentMatch:{tableId:i.tableId,ruleType:i.ruleType,options:m,isFirst:u===i.challengerId||u===i.challengeeId?u===e.myId:i.challengerId===e.myId,opponentId:C,opponentName:k,opponentCustom:_}}}else i.type==="decline"?t[i.challengeeId]&&(t[i.challengeeId]={...t[i.challengeeId],status:"declined"}):i.type==="cancel"&&delete t[s(i)];return{...o,challenges:t}}case"CHALLENGE_DISMISS":return delete t[e.payload],{...o,challenges:t};default:return o}}function Ot(o="",e="",t="",s={},i=void 0){let r={bot:{emoji:"\u{1F916}",title:"bot"},nineball:{emoji:"\u2468",title:"nineball"},eightball:{emoji:"\u{1F3B1}",title:"eightball"},snooker:{emoji:"\u{1F534}",title:"snooker"},threecushion:{emoji:"\u2462",title:"threecushion"},sagu:{emoji:"\u2463",title:"sagu"},reveal:{emoji:"\u{1F0A1}",title:"reveal"},libre:{emoji:"\u24C1",title:"libre"}},h=r[e],m=["5","6"].includes(String(s?.tableSize)),u=!!s?.freeaim,x=C=>{if(!m&&!u)return C;let _=C.emoji+(m?"\u{1F37C}":"")+(u?"\u2316":""),k=[m&&"mini",u&&"freeaim"].filter(Boolean).join(" ");return{emoji:_,title:k}};if(i)return{emoji:"\u2694\uFE0F",title:"arena"};if(t==="spectating")return{emoji:"\u{1F52D}",title:"spectator"};if(t==="playing")return x(h??{emoji:"\u{1F3AE}",title:"playing"});if(t==="available"&&e==="replay")return{emoji:"\u{1F440}",title:"replay"};if(h)return o.includes("veli")?x({emoji:"\u{1F393}",title:"study"}):o.includes("github")?x({emoji:h.emoji+"\u{1F419}",title:"github"}):o.includes("localhost")?x({emoji:h.emoji+"\u{1F3E0}",title:"localhost"}):x(h);if(e.includes("-bot")){let C=r[e.replace("-bot","")];if(C)return x({emoji:C.emoji+"\u{1F916}",title:"bot"})}if(e.includes("-exam")){let C=r[e.replace("-exam","")];if(C)return x({emoji:C.emoji+"\u{1F4DC}",title:"exam"})}if(e.includes("-speedrun")){let C=r[e.replace("-speedrun","")];if(C)return x({emoji:C.emoji+"\u{1F45F}",title:"speedrun"})}if(e.includes("-club")){let C=r[e.replace("-club","")];if(C)return x({emoji:C.emoji+"\u{1F9ED}",title:"club"})}if(e.includes("kmap"))return x({emoji:"\u{1F9ED}",title:"kmap"});if(e.includes("map")){let C=r[e.replace("map","").replace(/-$/,"")];return x({emoji:(C?C.emoji:"")+"\u{1F9ED}",title:"map"})}if(e.includes("eat")){let C=r[e.replace("eat","").replace(/-$/,"")];return x({emoji:(C?C.emoji:"")+"\u{1F35C}",title:"eat"})}return o.startsWith("/")||o.includes("workers")?{emoji:"\u{1F464}",title:"vercel"}:o.includes("github")?{emoji:"\u{1F419}",title:"github"}:o.includes("vercel")?{emoji:"\u{1F465}",title:"vercel"}:o.includes("localhost")?{emoji:"\u{1F3E0}",title:"localhost"}:r[e]??{emoji:"\u{1F3AE}",title:"external"}}var Se=o=>{if(o==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!o)return{emoji:"\u{1F310}",title:""};let e=o.toUpperCase();return{emoji:[...e].map(s=>String.fromCodePoint(127397+s.charCodeAt(0))).join(""),title:e}},gn=Nt?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/",bn=(o,e)=>e?Object.entries(e).reduce((t,[s,i])=>t+`&${encodeURIComponent(s)}=${encodeURIComponent(i)}`,o):o;var ii=({tableId:o,userId:e,userName:t,ruleType:s,options:i})=>{let r=`${gn}?websocketserver=${Zs}&tableId=${o}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}&spectator=true`;return bn(r,i)};var Ya=60*1e3,yn=0;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(yn=0)});var vn={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},Ut=o=>vn[o]??o,xn={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},wn={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},Sn=o=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${o}`},Cn={"-club":"\u{1F9ED}","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},jt=o=>{if(o==="reveal")return w`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,s]of Object.entries(Cn))if(o.endsWith(t)){let i=o.slice(0,-t.length),r=wn[i];if(r)return w`<span title="${o}" aria-label="${o}"
          >${r}${s}</span
        >`}let e=xn[o];return e?w`<img
        src=${Sn(`${e}.png`)}
        alt="${o}"
        title="${o}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:w`🎱`};var ni=o=>o?.freeaim?"\u2295":Object.values(o||{})[0];var Bt=o=>{let e=Math.random().toString(36).slice(2,6);if(!o)return"a"+e;let t=o.slice(0,4),s=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+s+e},_n=o=>/^a[0-9a-z]{4}$/.test(o),zt="anonUserId",kn=o=>{try{return(sessionStorage.getItem(o)||"").trim()}catch{return""}},ai=(o,e)=>{try{e?sessionStorage.setItem(o,e):sessionStorage.removeItem(o)}catch{}},En={ko:"\uD55C"},Ht=()=>{let[o,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=En[(o||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(r=>/^[A-Za-z]{2}$/.test(r))||o||"en").toUpperCase().slice(0,2)}`},it=o=>(o||"").slice(0,4)==="Anon",Dt=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),s=(e.get("userName")||"").trim();Z&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let i=(localStorage.getItem("userId")||"").trim(),r=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,s||(this.userName=window.name.split("-")[0]);else{let m=s||r||"";if(m){let u=i.split("-")[0].slice(0,4)===m.slice(0,4);this.clientId=i.length>2&&!i.startsWith("user-")&&!_n(i)&&u?i:Bt(m),this.isForcedId=!1,ai(zt,""),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}else{let u=kn(zt);this.clientId=u.length>2?u:Bt(""),this.isForcedId=!1,this.clientId!==u&&ai(zt,this.clientId),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}}this.userName=s||this.userName||r||Ht(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",h=>{if(h.key==="custom"){try{this.custom=JSON.parse(h.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():Bt(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},A=new Dt,Ce=class extends N{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),A.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),A.removeEventListener("change",this._storeListener)}};function Ft(o){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${st}/api/usage/${o}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var In=670,nt=$`(max-width: ${In}px)`,Ne=$`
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
`,Qa=$`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,V=$`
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
`,Za=$`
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
  @media ${nt} {
    .expand-toggle {
      visibility: hidden;
      pointer-events: none;
    }
  }
`,oi=$`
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
`,ri=$`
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
`,_e=$`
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
`,li=$`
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
`,ci=$`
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
`,eo=$`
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
`,to=$`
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
  @media ${nt} {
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
  @media ${nt} {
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
`,so=$`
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
`,io=[Ne,$`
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

    @media ${nt} {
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
  `];var Yt=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],Tn={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},$n="locale",Rn=["locale","selector_lang"];try{for(let o of Rn)localStorage.removeItem(o)}catch{}var Jt=o=>Yt.some(e=>e.code===o);function An(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get($n)?.trim().toLowerCase()||void 0}function Mn(){if(typeof navigator>"u")return;let o=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of o){let t=String(e).toLowerCase().split("-")[0];if(Jt(t))return t}}function Ln(){let o=An();return o?Jt(o)?o:"en":Mn()??"en"}var Gt=class{#s=Ln();#e=new Set;constructor(){this.#t()}get lang(){return this.#s}get languages(){return Yt}t(e,t){let s=Tn[this.#s]?.[e]??e;if(t)for(let[i,r]of Object.entries(t))s=s.replaceAll(`{${i}}`,String(r));return s}set(e){if(!(!Jt(e)||e===this.#s)){this.#s=e,this.#t();for(let t of this.#e)t(e)}}onChange(e){return this.#e.add(e),()=>this.#e.delete(e)}#t(){if(typeof document>"u")return;let{htmlLang:e}=Yt.find(t=>t.code===this.#s)??{};document.documentElement.lang=e??this.#s}},T=new Gt,F=class extends Ce{connectedCallback(){super.connectedCallback(),this._i18nUnsub=T.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var at=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),Pn={raceTo:"Race to",reds:"Reds",shotClock:"Shot clock",collaboration:"Collaboration",practice:"Practice"},di=(o,e)=>o?Object.entries(o).filter(([,t])=>!(typeof t=="boolean"&&t===!1)).map(([t,s])=>{if(t.startsWith("handicap_")){let r=t.slice(9),h=e&&r===e?"Your handicap":"Handicap";return typeof s=="boolean"?h:`${h}: ${s}`}let i=Pn[t]??t;return typeof s=="boolean"?i:`${i}: ${s}`}):[],Wt=class extends F{static properties={challenge:{type:Object},sent:{type:Object},myId:{type:String}};static styles=[V,oi,ri];render(){return this.challenge?this._incoming(this.challenge):this.sent?this._sent(this.sent):w``}_incoming(e){let t={...e.options};if(Object.keys(t).some(i=>i.startsWith("handicap_"))){let i=localStorage.getItem(`handicap_${e.ruleType}`)||"15";t["handicap_"+this.myId]=i}let s=di(t,this.myId);return w` <div class="banner">
      <div class="details">
        ${jt(e.ruleType)} ${T.t(Ut(e.ruleType))}
      </div>
      <strong
        >${T.t("Challenge from {name}",{name:e.challengerName})}</strong
      >
      <div class="details">${s.map(i=>w`<span>${i}</span>`)}</div>
      <div class="row">
        <button
          class="btn-accept"
          aria-label=${T.t("Accept challenge")}
          @click=${()=>at(this,"accept")}
        >
          ${T.t("Accept")}
        </button>
        <button
          class="btn-decline"
          aria-label=${T.t("Decline challenge")}
          @click=${()=>at(this,"decline")}
        >
          ${T.t("Decline")}
        </button>
      </div>
    </div>`}_sent(e){let t=e.status==="pending",s=di(e.options,this.myId);return w` <div class="banner ${e.status}">
      <div class="details">
        ${jt(e.ruleType)} ${T.t(Ut(e.ruleType))}
      </div>
      ${s.length>0?w`<div class="details">${s.map(i=>w`<span>${i}</span>`)}</div>`:""}
      <strong
        >${t?T.t("Waiting for {name} to accept.",{name:e.recipientName}):T.t("{name} declined.",{name:e.recipientName})}</strong
      >
      <div class="row">
        ${t?w`<button
                class="btn-leave"
                @click=${()=>at(this,"cancel")}
              >
                ${T.t("Cancel")}
              </button>`:w`<button
                aria-label=${T.t("Dismiss")}
                @click=${()=>at(this,"dismiss")}
              >
                ✕
              </button>`}
      </div>
    </div>`}};customElements.define("challenge-banner",Wt);var ot=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),Kt=class o extends F{static properties={userId:{type:String},userName:{type:String},_expanded:{state:!0},_handicap:{state:!0}};static styles=[V,_e,li];static SECTIONS=[{key:"eightball",label:"Eight Ball",img:"assets/eightball.png",rules:[{id:"eightball",label:"Eight Ball",img:"assets/eightball.png"},{id:"eightball",label:"Eight Ball (Free Aim)",img:"assets/eightball.png",options:{freeaim:"true"}},{id:"eightball",label:"Eight Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"nineball",label:"Nine Ball",img:"assets/nineball.png",rules:[{id:"nineball",label:"Nine Ball",img:"assets/nineball.png"},{id:"nineball",label:"Nine Ball (Free Aim)",img:"assets/nineball.png",options:{freeaim:"true"}},{id:"nineball",label:"Nine Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"snooker",label:"Snooker",img:"assets/snooker.png",rules:[{id:"snooker",label:"3 reds",img:"assets/baby.png",options:{reds:"3",tableSize:"6"}},{id:"snooker",label:"6 reds",img:"assets/snooker.png",options:{reds:"6",tableSize:"12"}},{id:"snooker",label:"10 reds",img:"assets/snooker.png",options:{reds:"10",tableSize:"12"}},{id:"snooker",label:"15 reds",img:"assets/snooker.png",options:{reds:"15",tableSize:"12"}},{id:"snooker",label:"6 reds (Free Aim)",img:"assets/snooker.png",options:{freeaim:"true",reds:"6",tableSize:"12"}}]},{key:"threecushion",label:"Three Cushion",img:"assets/threecushion.png",rules:[{id:"threecushion",label:"Small Table (15)",img:"assets/baby.png",options:{raceTo:"15",collaboration:!0,shotClock:"60",tableSize:"5"}},{id:"threecushion",label:"Race to 7",img:"assets/threecushion.png",options:{raceTo:"7"}},{id:"threecushion",label:"Race to 25",img:"assets/threecushion.png",options:{raceTo:"25"}},{id:"threecushion",label:"Collaboration (15)",img:"assets/threecushion.png",options:{raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Race to 15 (Free Aim)",img:"assets/threecushion.png",options:{freeaim:"true",raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Traditional (10)",img:"assets/threecushion.png",options:{raceTo:"10",practice:!1,shotClock:"45"}},{id:"threecushion",label:"Handicap",img:"assets/threecushion.png",options:{handicap:!0}}]},{key:"sagu",label:"Sagu",img:"assets/sagu.png",rules:[{id:"sagu",label:"Small Table (5)",img:"assets/baby.png",options:{raceTo:"5",tableSize:"5"}},{id:"sagu",label:"Race to 5",img:"assets/sagu.png",options:{raceTo:"5"}},{id:"sagu",label:"Race to 11",img:"assets/sagu.png",options:{raceTo:"11"}},{id:"sagu",label:"Handicap",img:"assets/sagu.png",options:{handicap:!0}}]},{key:"libre",label:"Libre",img:"assets/libre.png",rules:[{id:"libre",label:"Small Table (11)",img:"assets/baby.png",options:{raceTo:"11",tableSize:"5"}},{id:"libre",label:"Race to 11",img:"assets/libre.png",options:{raceTo:"11",shotClock:"30"}},{id:"libre",label:"Race to 25",img:"assets/libre.png",options:{raceTo:"25",shotClock:"30"}},{id:"libre",label:"Free Aim (5)",img:"assets/baby.png",options:{freeaim:"true",raceTo:"5",tableSize:"5",shotClock:"20"}},{id:"libre",label:"Handicap",img:"assets/libre.png",options:{handicap:!0,shotClock:"30"}}]}];constructor(){super(),this._expanded=null,this._handicap=15}_loadHandicap(e){let t=localStorage.getItem(`handicap_${e}`);if(t!==null){let s=parseInt(t,10);if(!isNaN(s)&&s>=5&&s<=30){this._handicap=s;return}}this._handicap=15}_onHandicapChange(e){let t=parseInt(e.target.value,10);this._handicap=t,this._expanded&&localStorage.setItem(`handicap_${this._expanded}`,String(t))}_toggle(e){let t=this._expanded===e;this._expanded=t?null:e,t||o.SECTIONS.find(i=>i.key===e)?.rules.some(i=>i.options?.handicap===!0)&&this._loadHandicap(e)}render(){return this.userId?w` <div
      class="backdrop"
      @click=${e=>e.target===e.currentTarget&&ot(this,"cancel")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label=${T.t("Select game type")}
      >
        <h3>${T.t("Challenge {name}",{name:this.userName})}</h3>
        <div class="sections">
          ${o.SECTIONS.map(e=>w` <div class="section">
                <button
                  type="button"
                  class="section-header${this._expanded===e.key?" active":""}"
                  @click=${()=>this._toggle(e.key)}
                  aria-label=${e.key}
                  aria-expanded=${this._expanded===e.key}
                >
                  <img src=${e.img} alt=${e.key} />
                  <span class="section-label">${T.t(e.label)}</span>
                </button>
                <div
                  class="section-body${this._expanded===e.key?" expanded":""}"
                >
                  ${e.rules.map(t=>w` <button
                        class="rule btn-challenge"
                        @click=${()=>{let s=t.options?{...t.options}:{};s.handicap===!0&&(s.handicap=String(this._handicap)),ot(this,"confirm",{ruleType:t.id,options:s})}}
                      >
                        <span class="icon-wrap">
                          <img src=${t.img} alt=${T.t(t.label)} />
                          ${t.options&&t.options.handicap!==!0?w`<span class="badge">${ni(t.options)}</span>`:""}
                        </span>
                        ${t.options?.handicap===!0?w`
                                <span class="handicap-label"
                                  >${T.t("Handicap")}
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
                              `:w`${T.t(t.label)}`}
                      </button>`)}
                </div>
              </div>`)}
        </div>
        <button
          class="msg-btn"
          type="button"
          aria-label=${T.t("Send message")}
          @click=${()=>ot(this,"message")}
        >
          💬
        </button>
        <button class="cancel" @click=${()=>ot(this,"cancel")}>
          ${T.t("Cancel")}
        </button>
      </div>
    </div>`:w``}};customElements.define("challenge-modal",Kt);var rt=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),Nn=/[.,!?;:)\]}'"»]+$/,On=(o="")=>{let e=String(o),t=[],s=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,i=0,r;for(;(r=s.exec(e))!==null;){let h=r[0].replace(Nn,"");r.index>i&&t.push(e.slice(i,r.index)),t.push(w`<a
        href=${/^www\./i.test(h)?`https://${h}`:h}
        target="_blank"
        rel="noopener noreferrer"
        >${h}</a
      >`),t.push(e.slice(r.index+h.length,r.index+r[0].length)),i=r.index+r[0].length}return i<e.length&&t.push(e.slice(i)),t},qt=class extends N{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[V,_e,$`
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
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let s=t.senderId,i=[...this._messages.get(s)??[],t];if(this._messages=new Map(this._messages).set(s,i),s!==this.targetId){let r=(this._unread.get(s)??0)+1;this._unread=new Map(this._unread).set(s,r),rt(this,"unread-changed",{userId:s,count:r})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),rt(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),s=t.value.trim();if(!s||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,s);let r={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:s},h=[...this._messages.get(this.targetId)??[],r];this._messages=new Map(this._messages).set(this.targetId,h),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let s=this.shadowRoot.querySelector("input");s&&s.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let s=this.shadowRoot.querySelector(".thread");s&&(s.scrollTop=s.scrollHeight)}}}render(){if(!this.targetId)return w``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return w` <div
      class="backdrop"
      @click=${s=>s.target===s.currentTarget&&rt(this,"close")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chat with ${this.targetName}"
      >
        <h3>💬 ${this.targetName}</h3>
        <div class="thread">
          ${t.length===0?w`<div class="empty">No messages yet</div>`:t.map(s=>w`<div
                      class="msg ${s.senderId===e?"mine":"theirs"}"
                    >
                      ${On(s.text)}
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
        <button class="cancel" @click=${()=>rt(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",qt);var Un=[{userId:"bot-clawbreak",userName:"ClawBreak",isBot:!0,meta:{country:"BOT"}},{userId:"bot-thefarjaw",userName:"TheFarJaw",isBot:!0,meta:{country:"BOT"}}],Vt=class extends N{static properties={theme:{type:String,reflect:!0,attribute:"theme"},handoff:{type:Boolean},ruleType:{type:String,attribute:"rule-type"},noVersion:{type:Boolean,attribute:"no-version"}};static styles=[Ne,$`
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
    `];#s={...ti,settled:!1};#e=null;#t;#n;#r;#l=null;#a=null;#c=new Map;#i=null;#h=null;#d=!1;constructor(){super(),this.#t=A.clientId,this.#n=A.userName;let e=new URLSearchParams(location.search),t=e.get("opponent.userId"),s=e.get("tournamentId")||e.get("arenaId")||e.get("arena");if(t&&!s){let r={},h=e.get("tableSize")||e.get("tablesize");h&&(r.tableSize=h);let m=e.get("raceTo")||e.get("raceto");m&&(r.raceTo=m);let u=e.get("shotClock")||e.get("shotclock");u&&(r.shotClock=u);let x=e.get("reds");x&&(r.reds=x);let C=e.get("freeaim");C&&(r.freeaim=C);let _=e.get("collaboration");_&&(r.collaboration=_);let k=e.get("practice");k&&(r.practice=k);let d=(e.get("acceptTableId")||"").trim(),j={opponentId:t,opponentName:e.get("opponent.userName")||t,ruleType:e.get("ruletype")||"nineball",nextTurnId:e.get("nextTurnId"),options:Object.keys(r).length>0?r:void 0};/^[\w-]{1,64}$/.test(d)?this.#h={...j,tableId:d}:this.#i=j;let I=new URL(location.href);I.searchParams.delete("opponent.userId"),I.searchParams.delete("opponent.userName");let Y=[];for(let z of I.searchParams.keys())(z.startsWith("opponent.")||z.startsWith("custom."))&&Y.push(z);for(let z of Y)I.searchParams.delete(z);I.searchParams.delete("ruletype"),I.searchParams.delete("nextTurnId"),I.searchParams.delete("tableSize"),I.searchParams.delete("tablesize"),I.searchParams.delete("raceTo"),I.searchParams.delete("raceto"),I.searchParams.delete("shotClock"),I.searchParams.delete("shotclock"),I.searchParams.delete("reds"),I.searchParams.delete("freeaim"),I.searchParams.delete("collaboration"),I.searchParams.delete("practice"),I.searchParams.delete("acceptTableId"),history.replaceState(null,"",I)}let i=`https://${Pe}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(i=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`),this.#r=new Ze({baseUrl:i})}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onUserChanged=e=>{this.#t=e.detail.userId,this.#n=e.detail.userName,this.#e?this.#e.updatePresence({userId:this.#t,userName:this.#n}).catch(t=>console.error("Failed to update presence:",t)):this._connect().catch(t=>console.error("Lobby connect failed:",t))},document.addEventListener("user-name-changed",this._onUserChanged),this.addEventListener("challenge",this._onListChallenge),this.addEventListener("open-chat",this._onListChat),this.addEventListener("spectate",this._onListSpectate),this._connect().catch(e=>console.error("Lobby connect failed:",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("user-name-changed",this._onUserChanged),this.removeEventListener("challenge",this._onListChallenge),this.removeEventListener("open-chat",this._onListChat),this.removeEventListener("spectate",this._onListSpectate);try{this.#e?.leave(),this.#r?.stop()}catch{}}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_onListChallenge=e=>{this.openChallenge(e.detail)};_onListChat=e=>{this.openChat(e.detail)};_onListSpectate=e=>{let t=e.detail;window.location.href=ii({tableId:t.tableId,userId:this.#t,userName:this.#n,ruleType:t.ruleType||"nineball",options:t.options})};openChallenge(e){let t=this.#g.find(s=>s.userId===e);this.#l={userId:e,userName:t?.userName??e},this.requestUpdate()}openChat(e){let t=this.#g.find(s=>s.userId===e);this.#a={userId:e,userName:t?.userName??e},this.requestUpdate()}dispatch(e){let t=this.#s.currentMatch;this.#s=si(this.#s,{...e,myId:this.#t}),e.type==="CHALLENGE_MSG"&&this.#u(e.payload);let s=this.#s.currentMatch;s&&(!t||t.tableId!==s.tableId)&&this.#o("match-ready",{match:s,userId:this.#t,userName:this.#n,custom:this.localCustom}),this.#o("lobby-state",this.#s),this.requestUpdate()}#o(e,t){this.dispatchEvent?.(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#f(){if(!this.#i||!this.#s.connected)return;let e=this.#i.opponentId;!this.#m&&this.#s.users.some(t=>t.userId===e)&&this.#x(e,this.#i.ruleType,this.#i.options,this.#i.nextTurnId)}#p(){let e=this.#h;if(this.#h=null,!(!e||!this.#s.connected)){if(!this.#b.some(t=>t.userId===e.opponentId)){this.#i=e,this.#f();return}this.dispatch({type:"CHALLENGE_MSG",payload:{type:"offer",challengerId:e.opponentId,challengerName:e.opponentName,challengeeId:this.#t,ruleType:e.ruleType,tableId:e.tableId,options:e.options,nextTurnId:e.nextTurnId}}),this.#v(e.opponentId,e.nextTurnId).catch(t=>console.error("Handoff accept failed:",t))}}#u(e){if(this.#i&&(e.challengerId===this.#i.opponentId||e.challengeeId===this.#i.opponentId)&&(e.type==="decline"||e.type==="cancel")&&(this.#i=null),e.type==="offer"&&e.challengeeId===this.#t&&this.#i&&this.#i.opponentId===e.challengerId){let t=this.#i.nextTurnId;this.#i=null;let s=this.#m;s&&s.challengeeId===e.challengerId&&s.status==="pending"?this.#t<e.challengerId&&this.#v(e.challengerId,t).catch(i=>console.error("Simultaneous auto-accept failed:",i)):this.#v(e.challengerId,t).catch(i=>console.error("Auto-join accept failed:",i))}}get state(){return this.#s}get lobby(){return this.#e}get users(){return this.#s.users}get visibleUsers(){return this.#g}get myId(){return this.#t}get myName(){return this.#n}get pendingChats(){return this.#c}get#b(){return this.#s.users}get#y(){return Object.values(this.#s.challenges).find(e=>e.challengeeId===this.#t&&e.status==="pending")}get#m(){return Object.values(this.#s.challenges).find(e=>e.challengerId===this.#t)}get#g(){return[...this.#b,...Un]}get localCustom(){let e=A.getCustom();if(e.emoji===void 0||e.emoji===null){let t=this.#b.find(s=>s.userId===this.#t)?.meta?.country;if(t)return{...e,emoji:Se(t).emoji}}return e}async _connect(){this.noVersion||this.#r.setVersion(tt(et)),this.#e=await this.#r.joinLobby({messageType:"presence",type:"join",userId:this.#t,userName:this.#n,...this.ruleType?{ruleType:this.ruleType}:{}},{onChallengeSent:()=>Ft("createTable"),onChallengeAccepted:()=>Ft("joinTable")}),this.#o("lobby-ready",{lobby:this.#e}),this.dispatch({type:"CONNECTED",payload:!0}),this.dispatch({type:"SETTLED",payload:!1}),this.#e.onUsersChange(e=>{this.dispatch({type:"USERS_UPDATE",payload:e}),this.#o("users-change",e)}),this.#e.onChat?.(e=>{if(this.#d||!e?.text||!this.handoff)return;let t=this.#b.find(s=>s.userId===e.senderId)?.userName||e.senderId;this.#a={userId:e.senderId,userName:t},this.requestUpdate()}),this.#e.onChallenge(e=>{e.options?.tournamentId||this.#d||(this.dispatch({type:"CHALLENGE_MSG",payload:e}),this.#e.settled&&e.type==="offer"&&e.challengeeId===this.#t&&document.hidden&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("Challenge received!",{body:`${e.challengerName} challenged you to ${e.ruleType}`,icon:"/assets/threecushion.png"}))}),this.#e.onSettled(async()=>{this.dispatch({type:"SETTLED",payload:!0}),this.#h?this.#p():this.#f(),await this.updateComplete,this.querySelector?.("online-users")?.autoExpandIfSupported?.()})}async#x(e,t,s,i){this.#i&&this.#i.opponentId===e||(this.#i=null);let h=this.#g.find(u=>u.userId===e);if(h?.isBot){this.#o("bot-challenge",{user:h,ruleType:t,options:s,userId:this.#t,userName:this.#n,custom:this.localCustom});return}let m=this.#e?await this.#e.challenge(e,t,s,i,this.localCustom):"test-"+Math.random().toString(36).slice(2,4);this.dispatch({type:"CHALLENGE_SENT",payload:{challengerId:this.#t,challengeeId:e,recipientName:h?.userName||e,ruleType:t,options:s,tableId:m,nextTurnId:i}})}async#w(){this.#i=null;let e=this.#m;e?.status==="pending"&&(this.#e&&await this.#e.cancelChallenge(e.challengeeId,e.ruleType),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId}))}async#v(e,t){let s=e?this.#s.challenges[e]:this.#y;if(!s)return;let i={...s.options};if(Object.keys(i).some(r=>r.startsWith("handicap_"))){let r=localStorage.getItem(`handicap_${s.ruleType}`)||"15";i["handicap_"+this.#t]=r}this.#e&&await this.#e.acceptChallenge(s.challengerId,s.ruleType,s.tableId,i,s.challengerName,t,this.localCustom),this.dispatch({type:"CHALLENGE_MSG",payload:{type:"accept",challengerId:s.challengerId,challengerName:s.challengerName,challengeeId:this.#t,ruleType:s.ruleType,tableId:s.tableId,options:i,nextTurnId:t,custom:this.localCustom}}),this.#i=null}#S(){let e=this.#y;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[s,i]of Object.entries(e.options??{}))t.searchParams.set(s,String(i));location.href=t.toString()}async#C(){this.#i=null;let e=this.#y;e&&(this.#e&&await this.#e.declineChallenge(e.challengerId,e.ruleType,e.challengerName),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengerId}))}#_(){this.#i=null;let e=this.#m;e&&this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId})}logInfo(){let e=[...this.#g].filter(t=>t.meta?.country!=="BOT").map(t=>{let{meta:s={},...i}=t,{ts:r,...h}=s;return{...i,meta:h}});console.log("=== USERS ==="),console.log(JSON.stringify(e,null,2)),console.log("=== MY INFO ==="),console.log(JSON.stringify({myId:this.#t,myName:this.#n})),console.log("=== NCHAN RECORDED MESSAGES ==="),console.log(this.#r.recordedMessages)}pausePresence(){this.#e?.pauseHeartbeat()}resumePresence(){this.#e?.resumeHeartbeat(),this.refreshPresence()}refreshPresence(){this.#e?.syncPresence({type:"heartbeat"}).catch(e=>console.error("lobby-session: refreshPresence failed",e))}pauseMessages(){this.#d=!0,this.#a=null,this.requestUpdate()}resumeMessages(){this.#d=!1,this.requestUpdate()}render(){let e=this.#l;return w`
      <slot></slot>
      <div class="overlay">
        <challenge-banner
          .challenge=${this.#y}
          .sent=${this.#m}
          myId=${this.#t}
          @accept=${()=>this.handoff?this.#S():this.#v()}
          @decline=${()=>this.#C()}
          @cancel=${()=>this.#w()}
          @dismiss=${()=>this.#_()}
        >
        </challenge-banner>
        <challenge-modal
          .userId=${e?.userId??null}
          .userName=${e?.userName??""}
          @confirm=${t=>{let s={...t.detail.options};s.handicap&&(s["handicap_"+this.#t]=s.handicap,delete s.handicap),this.#x(e.userId,t.detail.ruleType,s),this.#l=null}}
          @message=${()=>{this.#a={userId:e.userId,userName:e.userName},this.#l=null,this.requestUpdate()}}
          @cancel=${()=>{this.#l=null,this.requestUpdate()}}
        >
        </challenge-modal>
        <message-modal
          .lobby=${this.#e}
          .paused=${this.#d}
          .targetId=${this.#a?.userId??null}
          .targetName=${this.#a?.userName??""}
          @close=${()=>{this.#a=null,this.requestUpdate()}}
          @unread-changed=${t=>{this.#c=new Map(this.#c).set(t.detail.userId,t.detail.count),this.#o("chats-change",this.#c),this.requestUpdate()}}
        >
        </message-modal>
      </div>
    `}};customElements.define("lobby-session",Vt);var jn=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],hi=o=>{let e=0,t=0;for(let s of o){let i=s.codePointAt(0),r=jn.find(([h,m])=>i>=h&&i<=m);r?t+=r[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},Xt=class extends F{static properties={_dotColor:{state:!0}};static styles=ci;constructor(){super(),this._clientId=A.clientId,this._name=A.userName,this._dotColor=A.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||Ht();this._name=t,A.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if(Z)return w``;let e=A.userName,t=it(e),s=t?T.t("Click to change name"):void 0;return this.classList.toggle("anon",t),w` <div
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
        style="width: ${hi(e)}"
        aria-label="Display name"
        @input=${i=>i.target.style.width=hi(i.target.value)}
        @change=${i=>this._commit(i.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?w`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",Xt);var pi="visits",Bn=1e4,zn=o=>{if(!it(o))return 0;try{let e=Number(localStorage.getItem(pi)||0)+1;return localStorage.setItem(pi,String(e)),e}catch{return 0}},Dn=o=>o>5&&o%6===0,Qt=class extends F{static properties={_hint:{state:!0}};static styles=$`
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
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!Z&&!e.has("nohint")&&Dn(zn(A.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,Bn)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?w`<div class="name-hint" role="status">
      ${T.t("Click to pick a nickname")}
    </div>`:w``}};customElements.define("name-hint",Qt);var lt=null,Hn=()=>(lt||(lt=fetch(`${st}/api/arena/winners`).then(o=>o.ok?o.json():Promise.reject(new Error(String(o.status)))).then(o=>Array.isArray(o?.winners)?o.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(lt=null,null))),lt),Zt=class extends Ce{static styles=$`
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
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),Z||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await Hn(),this._recheck()}_recheck(){let e=(A.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(s=>typeof s.userName=="string"&&s.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return Z||!this._trophies.length?w``:w`
      <span class="trophy-stack">
        ${this._trophies.map(e=>w`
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
    `}};customElements.define("trophy-item",Zt);var Fn=`https://${Pe}/api/stats`,es=class extends N{static styles=$`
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
  `;connectedCallback(){super.connectedCallback(),fetch(Fn,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let s of Object.values(e)){let i=s.split("|")[0]||"XX";t[i]=(t[i]??0)+1}return Object.entries(t).sort((s,i)=>i[1]-s[1])}render(){if(this._err)return w`<span class="loading">Could not load stats.</span>`;if(!this._data)return w`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,s=this._countryCounts(t??{}),i=s.reduce((r,[,h])=>r+h,0);return w` <div class="uptime">
        ${i} unique
        visitors${e?w` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${s.map(([r,h])=>w`
            <li>
              ${Se(r).emoji} <span>${r}</span>
              <span class="count">${h}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",es);var ts=class o extends F{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[V,_e,$`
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
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),s=performance.now();try{let i=await fetch(ei,{cache:"no-store",signal:e.signal});if(!i.ok)throw new Error(`Ping failed: ${i.status}`);this._ping=`${((performance.now()-s)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let i=Math.max(0,2e3-(performance.now()-s));this._pingTimer=setTimeout(()=>this._samplePing(),i)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return w`
      <button
        class="burger"
        aria-label=${T.t("Customise settings")}
        title=${T.t("Customise settings")}
        aria-expanded="${this._open}"
        @click=${this._toggle}
      >
        &#9776;
      </button>
      ${this._open?w` <div
                class="backdrop"
                @click=${e=>e.target===e.currentTarget&&this._close()}
              >
                <div
                  class="modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label=${T.t("Settings")}
                >
                  <h3>${T.t("Settings")}</h3>

                  <div class="section-title">${T.t("Preferences")}</div>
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

                  <div class="section-title">${T.t("Graphics")}</div>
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

                  <div class="section-title">${T.t("Customise")}</div>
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

                  <div class="section-title">${T.t("Links")}</div>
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
                      ${this._copied?w`<span class="copied-badge">Copied!</span>`:""}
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
                      >${T.t("Recent visitors")}</strong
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
              ${this._picker?w`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?w`<iframe src="./cue" title="Cue"></iframe>`:w`<iframe
                                  src="./wall?userName=${encodeURIComponent(A.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",ts);var Yn=typeof location<"u"&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"),ss=Yn?"../lobby.html":"../lobby",Gn="../assets/threecushion.png",Jn=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},is=class extends N{static properties={theme:{type:String,reflect:!0,attribute:"theme"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noLobbyLink:{type:Boolean,attribute:"no-lobby-link"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[Ne,V,$`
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
    `];constructor(){super(),this.theme=Jn(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onUsers=t=>this._applyUsers(t.detail),document.addEventListener("users-change",this._onUsers);let e=this.closest("lobby-session");e?.lobby&&this._applyUsers(e.users)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this._onUsers)}_applyUsers(e){let t=Array.isArray(e)?e.length:0,s=this._countKnown&&t!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=t,s&&this.onlineCount&&this._glint()}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,s=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,i=w`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,r=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?i:this.onlineCount?"\uB85C\uBE44":"Lobby",h=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${s} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",m=e?"top-link--online":"";return w`
      <header class="topbar">
        <a href=${ss} class="topbrand" aria-label="Billiards lobby"
          ><img src=${Gn} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${ss}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${tt(et)}</a
          >
        </h1>
        ${this.noLobbyLink?"":w`<a
                class="top-link ${m} ${this._glinting?"top-link--glint":""}"
                href=${ss}
                aria-label=${h}
                title=${h}
                @animationend=${()=>{this._glinting=!1}}
                >${r}</a
              >`}
        <trophy-item></trophy-item>
        <div class="badge-wrap">
          <user-badge></user-badge>
          ${this.nameHint?w`<name-hint></name-hint>`:""}
        </div>
        <settings-modal
          @theme-changed=${u=>this._onThemeChanged(u)}
        ></settings-modal>
      </header>
    `}};customElements.define("app-topbar",is);var ns=class extends N{static properties={fill:{type:Boolean,reflect:!0},club:{type:String}};static styles=$`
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
      border-radius: 50%;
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

    @media (width <= 520px) {
      .snes-box {
        font-size: 11px;
        padding: 3px 6px;
      }
    }
  `;#s=null;#e=e=>{this.__sync&&(this.__sync(e.detail,!this.__seeded),this.__seeded=!0)};connectedCallback(){super.connectedCallback(),document.addEventListener("users-change",this.#e),this.__ready&&(this.#s=this.#t())}firstUpdated(){this.__ready=!0,this.#s=this.#t()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this.#e),this.#s?.(),this.#s=null}render(){return w`
      <div id="viewport">
        <canvas id="gameCanvas"></canvas>
        <div id="light-layer" aria-hidden="true"></div>
        <div id="name-layer" aria-hidden="true"></div>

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
    `}#t(){let e=this,t=this.renderRoot,s=e.closest("lobby-session")||document.querySelector("lobby-session"),i=480,r=300,h=54,m=14,u=i-14,x=r-12,C=u-6,_=242,k=t.getElementById("gameCanvas"),d=k.getContext("2d",{alpha:!1});d.imageSmoothingEnabled=!1;let j=t.getElementById("name-layer"),I=t.getElementById("light-layer"),Y=t.getElementById("inspector"),z=t.getElementById("insp-name"),ee=t.getElementById("insp-status"),B=t.getElementById("insp-place"),fe=t.getElementById("insp-link"),G=t.getElementById("insp-close"),J=t.getElementById("spectate-overlay"),H=t.getElementById("spectate-choices"),me=t.getElementById("spectate-close"),te="",W=null,os=["#f2cbb0","#e2b28f","#c9926b","#9e6a47","#f6d7c1"],rs=["#3b2618","#5c3a21","#8c5828","#b88a44","#221e26","#6e2c22","#4a4e59","#a34a36"],ls=["#4c7a57","#42678a","#9e4742","#b3843c","#6c527a","#3d7a78","#8f593f","#66707a","#b05c72","#59733d"],cs=["#2e3440","#3d332c","#2d4035","#3b3545","#4a3f33","#2b3847"],ct=["#e8e4d8","#e0b83a","#3a6bb0","#c24438","#6d458a","#d46f31","#3a7d4e","#7a2c2c","#1e1e22"],Oe=[{id:"left",x:m,y:112,w:16,h:120,side:"left"},{id:"right",x:u-16,y:112,w:16,h:120,side:"right"}],ne={x:u-56,y:x-22,w:56,h:22},dt=[{id:0,x:196,y:60,face:"up",occupant:null,bowlX:196,bowlY:36,steamOffset:.4},{id:1,x:218,y:60,face:"up",occupant:null,bowlX:218,bowlY:36,steamOffset:1.7},{id:2,x:240,y:60,face:"up",occupant:null,bowlX:240,bowlY:36,steamOffset:2.9},{id:3,x:262,y:60,face:"up",occupant:null,bowlX:262,bowlY:36,steamOffset:.9},{id:4,x:284,y:60,face:"up",occupant:null,bowlX:284,bowlY:36,steamOffset:3.4},{id:5,x:37,y:132,face:"left",occupant:null,bowlX:22,bowlY:130,steamOffset:1.1},{id:6,x:37,y:168,face:"left",occupant:null,bowlX:22,bowlY:166,steamOffset:2.3},{id:7,x:37,y:204,face:"left",occupant:null,bowlX:22,bowlY:202,steamOffset:3.8},{id:8,x:443,y:132,face:"right",occupant:null,bowlX:458,bowlY:130,steamOffset:.6},{id:9,x:443,y:168,face:"right",occupant:null,bowlX:458,bowlY:166,steamOffset:2},{id:10,x:443,y:204,face:"right",occupant:null,bowlX:458,bowlY:202,steamOffset:3.1}],ge=84,be=44,P=[{id:0,x:58,y:96,w:ge,h:be,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,threeBall:!0,balls:[]},{id:1,x:198,y:96,w:ge,h:be,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:2,x:338,y:96,w:ge,h:be,felt:"#2c6b48",feltDark:"#225438",sagu:!1,snooker:!0,balls:[]},{id:3,x:58,y:194,w:ge,h:be,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:4,x:198,y:194,w:ge,h:be,felt:"#2c6b48",feltDark:"#225438",sagu:!1,balls:[]},{id:5,x:338,y:194,w:ge,h:be,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]}];P.forEach(a=>{let c=a.x+12,n=a.y+10,l=a.w-24,p=a.h-20;if(a.sagu){let g=a.threeBall?["#e8e4d8","#c93b32","#e0b83a"]:["#e8e4d8","#e0b83a","#c93b32","#c93b32"],b=a.threeBall?[[12,Math.floor(p*.3)],[l-14,Math.floor(p*.3)],[l-22,Math.floor(p*.68)]]:[[12,Math.floor(p*.3)],[18,Math.floor(p*.72)],[l-14,Math.floor(p*.28)],[l-22,Math.floor(p*.68)]];g.forEach((y,v)=>{a.balls.push({rx:b[v][0]+Math.floor(Math.random()*5)-2,ry:b[v][1]+Math.floor(Math.random()*3)-1,c:y})})}else if(a.snooker){let g="#e8e4d8",b="#1e1e22",y="#c93b32";[[12,Math.floor(p*.5),g],[l-14,Math.floor(p*.5),b],[Math.floor(l*.55),Math.floor(p*.25),y],[Math.floor(l*.55),Math.floor(p*.75),y],[Math.floor(l*.72),Math.floor(p*.5),y]].forEach(([S,R,M])=>{a.balls.push({rx:S+Math.floor(Math.random()*3)-1,ry:R+Math.floor(Math.random()*3)-1,c:M})})}else{a.balls.push({rx:14,ry:p/2,c:ct[0]});let g=l-22,b=p/2,y=1;for(let v=0;v<3;v++)for(let S=0;S<=v;S++)a.balls.push({rx:g+v*4,ry:b+(S-v/2)*4,c:ct[y%ct.length]}),y++}a.innerX=c,a.innerY=n});let Ue=document.createElement("canvas");Ue.width=i,Ue.height=r;let f=Ue.getContext("2d");f.imageSmoothingEnabled=!1;function mi(){f.fillStyle="#18100c",f.fillRect(0,0,i,r);let a=12,c=["#6e472c","#664128","#754c30","#5f3c24"];for(let n=h;n<x;n+=a){let l=m,p=n/a%2*24,g=!0;for(;l<u;){let b=g?32+p:40+(l*13+n*7)%28;g=!1;let y=c[Math.abs(l+n*3>>4)%c.length];f.fillStyle=y,f.fillRect(l,n,Math.min(b,u-l),a),f.fillStyle="rgba(255, 220, 175, 0.08)",f.fillRect(l,n,Math.min(b,u-l),1),f.fillStyle="#3d2415",f.fillRect(l,n+a-1,Math.min(b,u-l),1),f.fillStyle="#422717",f.fillRect(l,n,1,a),f.fillStyle="#2b190f",(l+n)%3===0&&(f.fillRect(l+3,n+3,1,1),f.fillRect(l+3,n+a-4,1,1)),l+=b}}f.fillStyle="#4d2f28",f.fillRect(m,8,u-m,26);for(let n=8;n<34;n+=6){let l=(n-8)/6%2===0?0:7;for(let p=m-l;p<u;p+=14){let g=(p+n)%28===0?"#5e3a31":"#4a2c25";f.fillStyle=g;let b=Math.max(p+1,m),y=Math.min(12,u-b);y>0&&f.fillRect(b,n+1,y,4)}}f.fillStyle="#3c2619",f.fillRect(m,34,u-m,20);for(let n=m+6;n<u-6;n+=22)f.fillStyle="#4e3221",f.fillRect(n,37,16,13),f.fillStyle="#2b1a10",f.fillRect(n,50,16,1);f.fillStyle="#8a6240",f.fillRect(m,33,u-m,2),f.fillStyle="rgba(0,0,0,0.38)",f.fillRect(m,h,u-m,5),f.fillStyle="#2e1c12",f.fillRect(0,0,m,r),f.fillRect(u,0,i-u,r),f.fillRect(0,0,i,8),f.fillRect(0,x,i,r-x),f.fillStyle="#6e4b32",f.fillRect(m-2,6,2,x-4),f.fillRect(u,6,2,x-4),f.fillRect(m-2,6,u-m+4,2),f.fillRect(m-2,x,u-m+4,2),yi(182,28,116,24),vi(356,14,46,22),bi(418,16),f.fillStyle="#4d2b24",f.fillRect(i/2-22,x-6,44,6),f.fillStyle="#7a4438",f.fillRect(i/2-19,x-5,38,4);for(let n=0;n<Oe.length;n++){let l=Oe[n],p=Math.round(l.x),g=Math.round(l.y);f.fillStyle="rgba(0,0,0,0.34)",l.side==="left"?f.fillRect(p+l.w,g+2,4,l.h):f.fillRect(p-4,g+2,4,l.h),f.fillStyle="#382114",f.fillRect(p,g,l.w,l.h),f.fillStyle="#91633e",f.fillRect(p,g,l.w,l.h-4),f.fillStyle="#b38156",f.fillRect(p+1,g+1,l.w-2,2),f.fillRect(p+(l.side==="left"?l.w-2:1),g+1,2,l.h-6),f.fillStyle="#26150c",f.fillRect(p,g+l.h-2,l.w,2)}}let je=document.createElement("canvas");je.width=i,je.height=r;let Be=je.getContext("2d");Be.imageSmoothingEnabled=!1;function gi(){for(let a=0;a<P.length;a++){let c=P[a],n=c.x+c.w/2,l=c.y+c.h/2,p=c.w/2,g=Be.createRadialGradient(n,l,8,n,l,p);g.addColorStop(0,"rgba(255, 224, 150, 0.24)"),g.addColorStop(.6,"rgba(255, 195, 110, 0.08)"),g.addColorStop(1,"rgba(0, 0, 0, 0)"),Be.fillStyle=g,Be.fillRect(n-p,l-p,p*2,p*2)}}gi();function bi(a,c){f.fillStyle="rgba(0, 0, 0, 0.36)",f.fillRect(a+2,c+38,26,3),f.fillStyle="#1c181a",f.fillRect(a,c,28,38),f.fillStyle="#b83b32",f.fillRect(a+1,c+1,26,36),f.fillStyle="#d95b52",f.fillRect(a+1,c+1,26,2),f.fillStyle="#8ea8b5",f.fillRect(a+3,c+4,22,16),f.fillStyle="#68818e",f.fillRect(a+3,c+10,22,1),f.fillRect(a+3,c+15,22,1);let p=["#e0463c","#3b82c4","#5cb85c","#f0c24b","#8e5ea2","#e67e22"];for(let g=0;g<2;g++)for(let b=0;b<5;b++)f.fillStyle=p[(g*5+b)%p.length],f.fillRect(a+4+b*4,c+6+g*5,3,4),f.fillStyle="rgba(255,255,255,0.45)",f.fillRect(a+4+b*4,c+6+g*5,1,2);f.fillStyle="#2b2528",f.fillRect(a+3,c+22,22,5),f.fillStyle="#f2c94c",f.fillRect(a+5,c+24,2,1),f.fillRect(a+9,c+24,2,1),f.fillRect(a+13,c+24,2,1),f.fillStyle="#95a5a6",f.fillRect(a+20,c+23,3,3),f.fillStyle="#181416",f.fillRect(a+4,c+29,20,7),f.fillStyle="#3a3336",f.fillRect(a+5,c+30,18,2)}function yi(a,c,n,l){f.fillStyle="#382114",f.fillRect(a,c,n,l),f.fillStyle="#91633e",f.fillRect(a,c,n,10),f.fillStyle="#b38156",f.fillRect(a+1,c+1,n-2,2),f.fillStyle="#4e3221";for(let p=a+4;p<a+n-4;p+=18)f.fillRect(p,c+12,14,l-14);f.fillStyle="#26150c",f.fillRect(a,c+l-2,n,2)}function vi(a,c,n,l){f.fillStyle="#755032",f.fillRect(a,c,n,l),f.fillStyle="#203328",f.fillRect(a+2,c+2,n-4,l-4),f.fillStyle="#c9d4cc",f.fillRect(a+5,c+6,12,1),f.fillRect(a+5,c+10,8,1),f.fillRect(a+5,c+14,15,1),f.fillRect(a+28,c+6,10,1),f.fillRect(a+30,c+10,8,1)}mi();function X(a,c,n=6){if(a<m+n||a>u-n||c<h+6||c>x-3||a>ne.x-n&&a<ne.x+ne.w+n&&c>ne.y-2&&c<x)return!0;for(let l=0;l<Oe.length;l++){let p=Oe[l];if(a>p.x-n&&a<p.x+p.w+n&&c>p.y-2&&c<p.y+p.h+2)return!0}for(let l=0;l<P.length;l++){let p=P[l];if(a>p.x-n&&a<p.x+p.w+n&&c>p.y-2&&c<p.y+p.h+4)return!0}return!1}function ds(a,c,n=6){for(let l=0;l<P.length;l++){let p=P[l];if(a>p.x-n&&a<p.x+p.w+n&&c>p.y-2&&c<p.y+p.h+4)return p}return null}function xi(){let a=dt.filter(c=>c.occupant===null);return a.length===0?null:a[Math.floor(Math.random()*a.length)]}function ke(a){a.targetStool&&a.targetStool.occupant===a.id&&(a.targetStool.occupant=null),a.targetStool=null}function ht(a){let c=Math.floor(Math.random()*4),n=a.x+a.w/2,l=a.y+a.h/2,p="down",g=10;return c===0?(n=a.x+12+Math.random()*(a.w-24),l=a.y-g,p="down"):c===1?(n=a.x+12+Math.random()*(a.w-24),l=a.y+a.h+g,p="up"):c===2?(n=a.x-g-2,l=a.y+8+Math.random()*(a.h-16),p="right"):(n=a.x+a.w+g+2,l=a.y+8+Math.random()*(a.h-16),p="left"),{x:n,y:l,face:p}}function wi(a){return{x:a.x-10-2,y:a.y+8+Math.random()*(a.h-16),face:"right"}}function hs(){for(let a=0;a<40;a++){let c=m+14+Math.random()*(u-m-28),n=h+12+Math.random()*(x-h-22);if(!X(c,n,8))return{x:c,y:n,face:"down"}}return{x:i/2,y:r-30,face:"up"}}let U=[],Si=1,K=null;function ae(a){return a.startsWith("Anon")?"":a}function Ci(a){let c={x:C-Math.random()*4,y:_,face:"left"},n=a.userName||a.userId||"",l=document.createElement("div");l.className="npc-tag",l.textContent=ae(n),j.appendChild(l);let p={id:Si++,userId:a.userId,name:n,ruleType:a.ruleType,origin:a.meta?.origin??"",country:a.meta?.country??"",city:a.meta?.city??"",tableId:a.tableId,options:a.options,isSpectator:a.isSpectator,tagEl:l,x:c.x,y:c.y,tx:c.x,ty:c.y,desiredFace:c.face,dir:c.face,speed:22+Math.random()*14,state:"idle",targetStool:null,statusText:"\uAD6C\uACBD \uC911",timer:1+Math.random()*3,animTime:Math.random()*10,skin:os[Math.floor(Math.random()*os.length)],hair:rs[Math.floor(Math.random()*rs.length)],shirt:ls[Math.floor(Math.random()*ls.length)],pants:cs[Math.floor(Math.random()*cs.length)]};return ze(p),p}function ps(a){let c=0;for(let n=0;n<a.length;n++)c=c*31+a.charCodeAt(n)>>>0;return c}function ze(a){if(a.commanded=!1,ke(a),a.tableId){let n=P[ps(String(a.tableId))%P.length],l=wi(n);a.tx=l.x,a.ty=l.y,a.desiredFace=l.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}if(String(a.ruleType||"").includes("threecushion")){let n=P[0],l=ht(n);a.tx=l.x,a.ty=l.y,a.desiredFace=l.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}if(String(a.ruleType||"").includes("snooker")){let n=P.find(p=>p.snooker)||P[2],l=ht(n);a.tx=l.x,a.ty=l.y,a.desiredFace=l.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}let c=Math.random();if(c<(a.ruleType==="sagu-eat"?.85:.28)){let n=xi();if(n){n.occupant=a.id,a.targetStool=n,a.tx=n.x,a.ty=n.y,a.desiredFace=n.face,a.statusText="\uAD6D\uC218 \uBA39\uC73C\uB7EC \uAC00\uB294 \uC911",a.state="to_stool",a.timer=7+Math.random()*3;return}}if(c<.78){let n=P[Math.floor(Math.random()*P.length)],l=ht(n);a.tx=l.x,a.ty=l.y,a.desiredFace=l.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911"}else{let n=hs();a.tx=n.x,a.ty=n.y,a.desiredFace=null,a.statusText="\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911"}a.state="walk",a.timer=4+Math.random()*4}function us(a,c=!1){let n=Array.isArray(a)?a:[],l=new Map(n.map(b=>[b.userId,b]));for(let b=U.length-1;b>=0;b--){let y=U[b];if(!l.has(y.userId)){if(y.state==="leaving")continue;ke(y),y.commanded=!1,y.state="leaving",y.tx=C,y.ty=_,y.desiredFace=null,y.timer=20,y.id===K&&oe(null)}}let p=new Set(U.filter(b=>b.state!=="leaving").map(b=>b.userId));for(let b of n){if(p.has(b.userId))continue;let y=Ci(b);U.push(y),p.add(b.userId),c||document.dispatchEvent(new CustomEvent("hall-avatar-enter",{detail:{userId:b.userId,name:y.name,named:ae(y.name)!=="",users:p.size},bubbles:!0,composed:!0}))}W&&xs();let g=new Map(U.filter(b=>b.state!=="leaving").map(b=>[b.userId,b]));for(let[b,y]of l){let v=g.get(b);if(!v)continue;let S=v.ruleType!==y.ruleType;v.ruleType=y.ruleType;let R=v.tableId!==y.tableId;v.tableId=y.tableId,(R||S)&&v.state!=="leaving"&&!v.commanded&&ze(v),v.options=y.options,v.isSpectator=y.isSpectator;let M=y.meta?.country??"",L=y.meta?.city??"";(v.country!==M||v.city!==L)&&(v.country=M,v.city=L,v.id===K&&fs(v));let D=y.userName||y.userId||"";v.name!==D&&(v.name=D,v.tagEl.textContent=ae(D),v.id===K&&(z.textContent=ae(D)))}}let E={x:i/2,y:x-28,tx:i/2,ty:x-28,dir:"right",speed:16,state:"walk",timer:3,animTime:0};function pt(){let a=Math.random();if(a<.45){E.state="nap",E.timer=6+Math.random()*8;return}if(a<.6){E.state="idle",E.timer=2+Math.random()*2.5;return}let c=hs();E.tx=c.x,E.ty=c.y,E.state="walk",E.timer=4+Math.random()*5}function _i(a){if(E.timer-=a,E.state==="walk"){let c=E.tx-E.x,n=E.ty-E.y,l=Math.hypot(c,n);if(l<2.5||E.timer<=0)pt();else{let p=c/l*E.speed*a,g=n/l*E.speed*a;Math.abs(c)>.1&&(E.dir=c>0?"right":"left"),X(E.x+p,E.y,3)?E.timer-=.4:E.x+=p,X(E.x,E.y+g,3)?E.timer-=.4:E.y+=g,E.animTime+=a*8}}else E.animTime+=a*2.5,E.timer<=0&&pt()}pt();function oe(a){if(!a){K=null,te="",fe.hidden=!0,ee.hidden=!1,B.hidden=!0,Y.classList.remove("visible");return}K=a.id,fe.hidden=!0,ee.hidden=!1,z.textContent=ae(a.name),fs(a);let c=(a.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":a.statusText)+(a.ruleType?" "+Ot(a.origin,a.ruleType,"",a.options).emoji:"");te=c,ee.textContent=c,Y.classList.add("visible")}function fs(a){let c=a.country||"",n=a.city||"";if(B.textContent="",!c&&!n){B.hidden=!0;return}if(c){let l=Se(c),p=document.createElement("span");p.textContent=l.emoji,l.title&&(p.title=l.title),B.appendChild(p)}if(n){c&&B.appendChild(document.createTextNode(" "));let l=document.createElement("span");l.textContent=n,B.appendChild(l)}B.hidden=!1}e.__sync=us,e.__seeded=!1,Array.isArray(s?.users)&&s.users.length>0&&(us(s.users,!0),e.__seeded=!0);let ms=()=>oe(null);G.addEventListener("click",ms);function ki(a){_i(a);for(let c=0;c<U.length;c++){let n=U[c];if(n.timer-=a,n.state==="walk"||n.state==="to_stool"||n.state==="leaving"){let l=n.tx-n.x,p=n.ty-n.y,g=Math.hypot(l,p);if(n.state==="leaving"&&(g<3||n.timer<=0)){ke(n),U.splice(c,1),c--,n.tagEl&&n.tagEl.parentNode&&n.tagEl.parentNode.removeChild(n.tagEl),n.id===K&&oe(null);continue}if(g<2.5||n.timer<=0)n.state==="to_stool"&&n.targetStool?g<5?(n.x=n.targetStool.x,n.y=n.targetStool.y,n.dir=n.targetStool.face,n.state="eating",n.statusText=Math.random()<.5?"\uAD6D\uC218 \uBA39\uB294 \uC911":"\uB77C\uBA74 \uD6C4\uB8E8\uB8E9",n.timer=6+Math.random()*7,document.dispatchEvent(new CustomEvent("hall-avatar-eat",{detail:{userId:n.userId,name:n.name,named:ae(n.name)!=="",users:U.filter(b=>b.state!=="leaving").length},bubbles:!0,composed:!0}))):(ke(n),n.state="idle",n.timer=1+Math.random()*2):(n.state="idle",n.timer=1.6+Math.random()*3.8,n.desiredFace&&(n.dir=n.desiredFace));else{let b=l/g*n.speed*a,y=p/g*n.speed*a;Math.abs(l)>Math.abs(p)?n.dir=l>0?"right":"left":n.dir=p>0?"down":"up";let v=n.state==="to_stool"?4:6;if(n.commanded||n.state==="leaving"){let S=!1;X(n.x+b,n.y,v)||(n.x+=b,S=!0),X(n.x,n.y+y,v)||(n.y+=y,S=!0),S?n.animTime+=a*7:n.timer=0}else{let S=n.speed*a,R=!X(n.x+b,n.y,v),M=!X(n.x,n.y+y,v),L=R?b:0,D=M?y:0;if(!M){let le=ds(n.x,n.y+y,v);if(le){let Ee=n.tx<le.x+le.w/2?-1:1;X(n.x+Ee*S,n.y,v)||(L=Ee*S)}}if(!R){let le=ds(n.x+b,n.y,v);if(le){let Ee=n.ty<le.y+le.h/2?-1:1;X(n.x,n.y+Ee*S,v)||(D=Ee*S)}}n.x+=L,n.y+=D,L===0&&D===0&&(n.timer-=.5),n.animTime+=a*7}}}else n.state==="eating"&&(n.animTime+=a*4.5),n.timer<=0&&ze(n);if(n.id===K){let l=(n.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":n.statusText)+(n.ruleType?" "+Ot(n.origin,n.ruleType,"",n.options).emoji:"");l!==te&&(te=l,ee.textContent=l)}}}function Ei(a){let c=Math.round(a.x),n=Math.round(a.y);d.fillStyle="rgba(0,0,0,0.34)",d.fillRect(c-5,n-1,10,4),d.fillStyle="#2b190f",d.fillRect(c-3,n-4,2,5),d.fillRect(c+1,n-4,2,5),d.fillRect(c-1,n-2,2,3),d.fillStyle="#6e3428",d.fillRect(c-5,n-7,10,4),d.fillStyle="#994b3b",d.fillRect(c-4,n-8,8,4),d.fillStyle="#c2745b",d.fillRect(c-3,n-8,6,1)}function Ii(a,c){let n=Math.round(a.bowlX),l=Math.round(a.bowlY);d.fillStyle="rgba(0,0,0,0.32)",d.fillRect(n-3,l+1,7,2),d.fillStyle="#b83b32",d.fillRect(n-4,l-2,8,3),d.fillStyle="#8a2720",d.fillRect(n-3,l+1,6,1),d.fillStyle="#f2ebd9",d.fillRect(n-4,l-3,8,1),d.fillStyle="#d99d43",d.fillRect(n-3,l-3,6,1),d.fillStyle="#f0d378",d.fillRect(n-2,l-3,3,1),d.fillStyle="#5c9e47",d.fillRect(n+1,l-3,1,1),d.fillStyle="#e3cca1",d.fillRect(n+1,l-4,4,1),d.fillRect(n+2,l-5,3,1);let p=(c*1.8+a.steamOffset)%3,g=Math.round(l-5-p*2.2),b=n-1+Math.round(Math.sin(c*3+a.steamOffset)),y=Math.max(0,.55-p*.18);d.fillStyle=`rgba(255, 250, 240, ${y.toFixed(2)})`,d.fillRect(b,g,1,2),p>.8&&d.fillRect(b+2,g+1,1,1)}function Ti(a){let c=Math.round(a.x),n=Math.round(a.y),l=a.w,p=a.h;d.fillStyle="rgba(0, 0, 0, 0.38)",d.fillRect(c+2,n+p-1,l-4,7),d.fillStyle="#2b190f",d.fillRect(c+6,n+p-2,7,6),d.fillRect(c+l-13,n+p-2,7,6),d.fillStyle="#4d2c1b",d.fillRect(c,n,l,p),d.fillStyle="#7a492e",d.fillRect(c+1,n+1,l-2,3),d.fillStyle="#663c24",d.fillRect(c+1,n+1,3,p-2),d.fillStyle="#331c10",d.fillRect(c,n+p-4,l,4);let g=c+6,b=n+6,y=l-12,v=p-12;d.fillStyle=a.felt,d.fillRect(g,b,y,v),d.fillStyle=a.feltDark,d.fillRect(g,b,y,2),d.fillRect(g,b,2,v),d.fillStyle="rgba(255,255,255,0.14)",d.fillRect(g+14,b+2,1,v-4),a.sagu||[[g-2,b-2],[g+y/2-2,b-3],[g+y-3,b-2],[g-2,b+v-3],[g+y/2-2,b+v-2],[g+y-3,b+v-3]].forEach(([R,M])=>{d.fillStyle="#1b452d",d.fillRect(R-1,M-1,7,7),d.fillStyle="#120c09",d.fillRect(R,M,5,5)});for(let S=0;S<a.balls.length;S++){let R=a.balls[S],M=Math.round(a.innerX+R.rx),L=Math.round(a.innerY+R.ry);d.fillStyle="rgba(0,0,0,0.35)",d.fillRect(M,L+1,3,2),d.fillStyle=R.c,d.fillRect(M,L,3,2),d.fillStyle="rgba(255,255,255,0.5)",d.fillRect(M,L,1,1)}}function $i(a){let c=Math.round(a.x),n=Math.round(a.y);d.fillStyle="rgba(0, 0, 0, 0.34)",d.fillRect(c-3,n+2,3,a.h-2),d.fillStyle="#382114",d.fillRect(c,n,a.w,a.h),d.fillStyle="#91633e",d.fillRect(c,n,a.w,10),d.fillStyle="#b38156",d.fillRect(c+1,n+1,a.w-2,2),d.fillStyle="#6b472b",d.fillRect(c,n+9,a.w,1),d.fillStyle="#4e3221";for(let l=c+4;l<c+a.w-4;l+=18)d.fillRect(l,n+12,14,a.h-14);d.fillStyle="#26150c",d.fillRect(c,n+a.h-2,a.w,2),d.fillStyle="#2b2528",d.fillRect(c+6,n+2,11,6),d.fillStyle="#8ab4c9",d.fillRect(c+8,n+3,7,2),d.fillStyle="#1c2024",d.fillRect(c+23,n+3,5,5),d.fillStyle="#5cb85c",d.fillRect(c+24,n+4,3,2),d.fillStyle="#42678a",d.fillRect(c+a.w-15,n+3,10,5),d.fillStyle="#e8dfc8",d.fillRect(c+a.w-14,n+4,8,3)}let se={name:"",canvas:null,w:0,h:0};function Ri(a){let c="bold 10px 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";if(se.name!==a){d.font=c;let b=Math.ceil(d.measureText(a).width)+4,y=13,v=document.createElement("canvas");v.width=b,v.height=y;let S=v.getContext("2d");S.font=c,S.textBaseline="middle",S.fillStyle="#bfb28f",S.fillText(a,2,y/2+1);let R=S.getImageData(0,0,b,y),M=R.data;for(let L=0;L<M.length;L+=4)M[L+3]>100?(M[L]=191,M[L+1]=178,M[L+2]=143,M[L+3]=255):M[L+3]=0;S.putImageData(R,0,0),se.name=a,se.canvas=v,se.w=b,se.h=y}let n=se.w+8,l=se.h+6,p=17,g=11;d.fillStyle="rgba(0, 0, 0, 0.45)",d.fillRect(p+2,g+2,n,l),d.fillStyle="#2a1c13",d.fillRect(p,g,n,l),d.fillStyle="#8a6240",d.fillRect(p,g,n,1),d.fillRect(p,g+l-1,n,1),d.fillRect(p,g,1,l),d.fillRect(p+n-1,g,1,l),d.fillStyle="#4e3221",d.fillRect(p+1,g+1,n-2,1),d.drawImage(se.canvas,p+4,g+3)}function Ai(a){let c=Math.round(E.x),n=Math.round(E.y),l=E.dir==="right",p=E.state==="walk",g=E.state==="nap",b=Math.round(Math.sin(a*5)*1);if(d.fillStyle="rgba(0,0,0,0.32)",d.fillRect(c-5,n-1,10,2),g){d.fillStyle="#d98236",d.fillRect(c-4,n-4,8,4),d.fillStyle="#a85a1e",d.fillRect(c-3,n-4,2,1),d.fillRect(c+1,n-4,2,1),d.fillStyle="#f4e1c1",d.fillRect(c-1,n-2,3,1),d.fillStyle="#d98236",d.fillRect(c+(l?2:-4),n-5,1,1),d.fillRect(c+(l?4:-2),n-5,1,1);let y=Math.floor(a*1.5)%3;d.fillStyle="rgba(255,255,255,0.7)",d.fillRect(c+3,n-8-y*2,2,1),d.fillRect(c+5,n-9-y*2,1,1)}else{d.fillStyle="#c46e27";let y=l?c-5:c+4;d.fillRect(y,n-4+b,1,3),d.fillRect(y+(l?-1:1),n-5+b,1,2);let v=p&&Math.floor(E.animTime)%2===1?1:0;d.fillStyle="#f4e1c1",d.fillRect(c-3,n-2+v,1,2),d.fillRect(c+2,n-2-v,1,2),d.fillStyle="#d98236",d.fillRect(c-4,n-5,8,3),d.fillStyle="#a85a1e",d.fillRect(c-2,n-5,1,2),d.fillRect(c+1,n-5,1,2);let S=l?c+1:c-5;d.fillStyle="#d98236",d.fillRect(S,n-7,4,3),d.fillRect(S,n-8,1,1),d.fillRect(S+3,n-8,1,1),d.fillStyle="#1c1614",d.fillRect(l?S+3:S,n-6,1,1)}}function Mi(a,c){let n=Math.round(a.x),l=Math.round(a.y),p=a.state==="walk"||a.state==="to_stool",g=a.state==="eating",b=p?Math.floor(a.animTime)%2:0,y=p&&b===1?-1:0,v=g&&Math.sin(a.animTime*2)>.25?1:0;d.fillStyle="rgba(0, 0, 0, 0.35)",d.fillRect(n-4,l-1,8,g?2:3),d.fillStyle=a.pants,g?d.fillRect(n-3,l-3,6,2):p&&b===1?(d.fillRect(n-3,l-3,2,3),d.fillRect(n+1,l-2,2,2)):(d.fillRect(n-3,l-2,2,2),d.fillRect(n+1,l-2,2,2));let S=g?-2:0;d.fillStyle=a.shirt,d.fillRect(n-4,l-8+y+S,8,6),d.fillStyle="rgba(0,0,0,0.22)",d.fillRect(n-4,l-3+y+S,8,1),d.fillRect(n-4,l-8+y+S,1,5),d.fillRect(n+3,l-8+y+S,1,5),d.fillStyle=a.skin,d.fillRect(n-4,l-14+y+S+v,8,6),d.fillStyle=a.hair;let R=l-15+y+S+v;if(a.dir==="up"?d.fillRect(n-4,R,8,6):a.dir==="down"?(d.fillRect(n-4,R,8,3),d.fillRect(n-4,R+3,1,2),d.fillRect(n+3,R+3,1,2),d.fillStyle="#1c1614",d.fillRect(n-2,R+4,1,2),d.fillRect(n+1,R+4,1,2)):a.dir==="left"?(d.fillRect(n-4,R,8,3),d.fillRect(n+1,R+3,3,4),d.fillStyle="#1c1614",d.fillRect(n-3,R+4,1,2)):(d.fillRect(n-4,R,8,3),d.fillRect(n-4,R+3,3,4),d.fillStyle="#1c1614",d.fillRect(n+2,R+4,1,2)),a.id===K){let L=Math.round(Math.sin(c*6)*1.5),D=l-21+S+L;d.fillStyle="#18100c",d.fillRect(n-3,D-2,6,4),d.fillStyle="#f2c94c",d.fillRect(n-2,D-2,4,2),d.fillRect(n-1,D,2,1),d.fillRect(n,D+1,1,1)}}let q=[];function Li(a){for(let c=0;c<U.length;c++){let n=U[c],l=n.id===K,p=n.state==="eating"?-2:0,g=l?n.y-24+p+Math.sin(a*6)*1.5:n.y-18+p,b=n.x/i*mt,y=g/r*gs,v=!!(s?.myId&&n.userId===s.myId);n.tagEl.style.display=n.tagEl.textContent?"block":"none",n.tagEl.className=v?l?"npc-tag me selected":"npc-tag me":l?"npc-tag selected":"npc-tag",n.tagEl.style.transform=`translate3d(${b.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`}}function Pi(a){d.drawImage(Ue,0,0),e.club&&Ri(e.club),q.length=0;for(let c=0;c<dt.length;c++){let n=dt[c];q.push({sortY:n.y-1,type:"stool",obj:n}),q.push({sortY:n.bowlY+220,type:"bowl",obj:n})}for(let c=0;c<P.length;c++){let n=P[c];q.push({sortY:n.y+n.h-2,type:"table",obj:n})}q.push({sortY:ne.y+ne.h,type:"desk",obj:ne});for(let c=0;c<U.length;c++){let n=U[c];q.push({sortY:n.y,type:"avatar",obj:n})}q.push({sortY:E.y,type:"cat",obj:E}),q.sort((c,n)=>c.sortY-n.sortY);for(let c=0;c<q.length;c++){let n=q[c];n.type==="stool"?Ei(n.obj):n.type==="bowl"?Ii(n.obj,a):n.type==="table"?Ti(n.obj):n.type==="desk"?$i(n.obj):n.type==="cat"?Ai(a):Mi(n.obj,a)}d.save(),d.globalCompositeOperation="screen",d.drawImage(je,0,0),d.restore(),Li(a),Ni()}let ut=new Map;function Ni(){for(let a=0;a<P.length;a++){let c=P[a],n=!!Ui(c),l=ut.get(c.id);if(n&&!l&&(l=document.createElement("div"),l.className="table-light",I.appendChild(l),ut.set(c.id,l)),!n){l&&(l.remove(),ut.delete(c.id));continue}let p=c.w*mt/i;l.style.left=`${((c.x+c.w/2)/i*100).toFixed(2)}%`,l.style.top=`${((c.y+c.h/2)/r*100).toFixed(2)}%`,l.style.width=`${p.toFixed(1)}px`,l.style.height=`${(p*.62).toFixed(1)}px`}}let ft=t.getElementById("viewport"),mt=i,gs=r;function De(){let a=ft.clientWidth||e.clientWidth||window.innerWidth,c;if(e.hasAttribute("fill"))c=ft.clientHeight||e.clientHeight;else{let g=e.getBoundingClientRect().top,b=parseFloat(getComputedStyle(document.body).paddingBottom)||0;c=Math.max(0,window.innerHeight-g-b)}let n=Math.min(a/i,c/r),l=Math.floor(i*n),p=Math.floor(r*n);mt=l,gs=p,k.width=i,k.height=r,k.style.width=`${l}px`,k.style.height=`${p}px`,j.style.width=`${l}px`,j.style.height=`${p}px`,I.style.width=`${l}px`,I.style.height=`${p}px`,d.imageSmoothingEnabled=!1,W&&vs(W)}let bs=new ResizeObserver(De);bs.observe(e),window.addEventListener("resize",De),De();function Oi(a,c){let n=k.getBoundingClientRect(),l=(a-n.left)/n.width*i,p=(c-n.top)/n.height*r,g=null,b=14;for(let v=0;v<U.length;v++){let S=U[v],R=l-S.x,M=p-(S.y-7),L=Math.hypot(R,M);L<b&&(b=L,g=S)}if(g){oe(g);return}if(Math.hypot(l-E.x,p-(E.y-4))<10){document.dispatchEvent(new CustomEvent("hall-cat-feed",{bubbles:!0,composed:!0}));return}let y=P.find(v=>l>=v.x&&l<=v.x+v.w&&p>=v.y&&p<=v.y+v.h);if(y){let v=gt(y);if(v.length===1){re(),ys(v[0]);return}if(v.length>1){oe(null),ji(y);return}re(),oe(null),K=null,z.textContent="\uB85C\uBE44",ee.hidden=!0,fe.hidden=!1,Y.classList.add("visible");return}re(),oe(null),Bi(l,p)}function ys(a){s.dispatchEvent(new CustomEvent("spectate",{detail:a,bubbles:!0,composed:!0}))}function gt(a){let c=s?.myId,n=s?.state?.currentMatch?.tableId,l=new Map;for(let g of U)!g.tableId||g.state==="leaving"||g.tableId===n||ps(String(g.tableId))%P.length===a.id&&(l.has(g.tableId)||l.set(g.tableId,[]),l.get(g.tableId).push(g));let p=[];for(let[g,b]of l){if(b.length<=1)continue;let y=b.find(S=>!S.isSpectator&&S.userId!==c);if(!y)continue;let v=b.filter(S=>!S.isSpectator&&S.userId!==c).map(S=>ae(S.name)||S.userId||"?");p.push({tableId:g,ruleType:y.ruleType,options:y.options,names:v})}return p}function Ui(a){return gt(a)[0]||null}function ji(a){W=a,xs()}function re(){W=null,J.classList.remove("visible"),H.replaceChildren()}function vs(a){let c=k.getBoundingClientRect(),n=ft.getBoundingClientRect(),l=c.left-n.left+(a.x+a.w/2)/i*c.width,p=c.top-n.top+(a.y+a.h/2)/r*c.height;J.style.left=`${Math.round(l)}px`,J.style.top=`${Math.round(p)}px`}function xs(){let a=W;if(!a)return;let c=gt(a);if(c.length===0){re();return}H.replaceChildren();for(let n of c){let l=document.createElement("button");l.type="button",l.className="spectate-choice",l.textContent=n.names.join(" vs ")||n.tableId,l.addEventListener("click",()=>{re(),ys(n)}),H.appendChild(l)}vs(a),J.classList.add("visible")}function Bi(a,c){let n=s?.myId,l=U.find(p=>p.userId===n);l&&(ke(l),l.commanded=!0,l.tx=Math.min(u-8,Math.max(m+8,a)),l.ty=Math.min(x-6,Math.max(h+8,c)),l.desiredFace=null,l.state="walk",l.timer=60)}let ws=a=>{a.preventDefault(),Oi(a.clientX,a.clientY)};k.addEventListener("pointerdown",ws);let Ss=()=>re();me.addEventListener("click",Ss);let bt=0,yt=0,Cs=!1;function _s(a){if(Cs)return;let c=Math.min((a-bt)/1e3||.016,.05);bt=a,ki(c),Pi(a/1e3),yt=requestAnimationFrame(_s)}return bt=performance.now(),yt=requestAnimationFrame(_s),()=>{Cs=!0,cancelAnimationFrame(yt),bs.disconnect(),window.removeEventListener("resize",De),k.removeEventListener("pointerdown",ws),G.removeEventListener("click",ms),me.removeEventListener("click",Ss),re()}}};customElements.define("snes-hall",ns);var Wn=32,Kn=12e4,ui=400,as=class extends N{static properties={amount:{type:Number},namedAmount:{type:Number,attribute:"named-amount"},foodAmount:{type:Number,attribute:"food-amount"},storageKey:{type:String,attribute:"storage-key"},cooldown:{type:Number},label:{type:String},userName:{state:!0},anon:{state:!0},named:{state:!0},food:{state:!0},wifi:{state:!0},cat:{state:!0}};static styles=$`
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

    /* Pops sit inside .rows so top: 0 lines them up with the first
       category row on the left. */
    .pop {
      position: absolute;
      right: 0;
      top: 0;
      color: #f2c94c;
      font-size: 13px;
      font-weight: bold;
      pointer-events: none;
      animation: rise 3600ms ease-out forwards;
    }

    .pop.food {
      color: #ffb36b;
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
        transform: translateY(-20px);
      }
    }
  `;#s=new Map;#e=0;#t=0;#n=e=>this.#h(e.detail);#r=e=>this.#d(e.detail);#l=()=>{this.#p("cat",ui),this.#u(ui,"cat")};#a=e=>{e.key===this.storageKey&&this.#i()};#c=()=>{this.userName=A.userName||""};constructor(){super(),this.amount=3600,this.namedAmount=24e3,this.foodAmount=1800,this.storageKey="billiards:hall-won:v1",this.cooldown=6e4,this.label="\uB2F9\uAD6C\uC7A5 \uB9E4\uB2C8\uC800",this.userName=A.userName||"",this.anon=0,this.named=0,this.food=0,this.wifi=0,this.cat=0}connectedCallback(){super.connectedCallback(),this.#i(),this.#t||(this.#t=Date.now()),document.addEventListener("hall-avatar-enter",this.#n),document.addEventListener("hall-avatar-eat",this.#r),document.addEventListener("hall-cat-feed",this.#l),window.addEventListener("storage",this.#a),A.addEventListener("change",this.#c)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("hall-avatar-enter",this.#n),document.removeEventListener("hall-avatar-eat",this.#r),document.removeEventListener("hall-cat-feed",this.#l),window.removeEventListener("storage",this.#a),A.removeEventListener("change",this.#c)}#i(){let{anon:e,named:t,food:s,wifi:i,cat:r}=fi(this.storageKey);this.anon=e,this.named=t,this.food=s,this.wifi=i,this.cat=r}#h(e){this.#o(e),this.#f();let t=e?.userId;if(!t)return;let s=Date.now(),i=this.#s.get(t);if(i!==void 0&&s-i<this.cooldown)return;this.#s.set(t,s);let r=!!e?.named,h=r?this.namedAmount:this.amount;this.#p(r?"named":"anon",h),this.#u(h)}#d(e){this.#o(e),this.#f(),this.#p("food",this.foodAmount),this.#u(this.foodAmount,"food")}#o(e){Number.isFinite(e?.users)&&(this.#e=e.users)}#f(){let e=Date.now();if(e-this.#t<Kn||(this.#t=e,this.#e<=0))return;let t=Wn*this.#e*this.#e;this.#p("wifi",t),this.#u(t,"wifi")}#p(e,t){let s=fi(this.storageKey),i={anon:s.anon+(e==="anon"?t:0),named:s.named+(e==="named"?t:0),food:s.food+(e==="food"?t:0),wifi:s.wifi+(e==="wifi"?t:0),cat:s.cat+(e==="cat"?t:0)};qn(this.storageKey,i),this.anon=i.anon,this.named=i.named,this.food=i.food,this.wifi=i.wifi,this.cat=i.cat}#u(e,t=""){let s=document.createElement("span");s.className=t?`pop ${t}`:"pop";let i=e.toLocaleString("ko-KR"),r={food:`\u{1F35C} \uB77C\uBA74 +${i}\uC6D0`,wifi:`\u{1F4E1} \uC640\uC774\uD30C\uC774 -${i}\uC6D0`,cat:`\u{1F431} \uACE0\uC591\uC774 \uAC04\uC2DD -${i}\uC6D0`};s.textContent=r[t]??`+${i}\uC6D0`,this.renderRoot.querySelector(".rows")?.appendChild(s),s.addEventListener("animationend",()=>s.remove()),setTimeout(()=>s.remove(),4800)}render(){let e=this.anon+this.named+this.food-this.wifi-this.cat;return w`
      <div class="box" role="status" aria-live="polite">
        <span class="label">${this.label} : ${this.userName}</span>
        <div class="rows">
          <div class="row">
            <span class="name">👥 익명 손님</span>
            <span class="value">₩${this.anon.toLocaleString("ko-KR")}</span>
          </div>
          <div class="row">
            <span class="name">👧 단골 손님</span>
            <span class="value">₩${this.named.toLocaleString("ko-KR")}</span>
          </div>
          <div class="row food">
            <span class="name">🍜 라면 판매</span>
            <span class="value">₩${this.food.toLocaleString("ko-KR")}</span>
          </div>
          <div class="row cost">
            <span class="name">📡 와이파이 사용료</span>
            <span class="value">-₩${this.wifi.toLocaleString("ko-KR")}</span>
          </div>
          <div class="row cost">
            <span class="name">🐱 고양이 간식</span>
            <span class="value">-₩${this.cat.toLocaleString("ko-KR")}</span>
          </div>
          <div class="row total">
            <span class="name">누적 매출</span>
            <span class="value">₩${e.toLocaleString("ko-KR")}</span>
          </div>
        </div>
      </div>
    `}};function fi(o){let e={anon:0,named:0,food:0,wifi:0,cat:0};try{let t=JSON.parse(localStorage.getItem(o)||"null");if(!t||typeof t!="object")return e;let s=i=>Number.isFinite(i)?i:0;return Number.isFinite(t.anon)||Number.isFinite(t.named)||Number.isFinite(t.food)||Number.isFinite(t.wifi)||Number.isFinite(t.cat)?{anon:s(t.anon),named:s(t.named),food:s(t.food),wifi:s(t.wifi),cat:s(t.cat)}:{anon:s(t.enter??t.total),named:0,food:0,wifi:0,cat:0}}catch{return e}}function qn(o,{anon:e,named:t,food:s,wifi:i,cat:r}){try{localStorage.setItem(o,JSON.stringify({total:e+t+s-i-r,anon:e,named:t,food:s,wifi:i,cat:r,updatedAt:Date.now()}))}catch{}}customElements.define("won-counter",as);})();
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
