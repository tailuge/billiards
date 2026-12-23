"use strict";(()=>{var He=globalThis,Fe=He.ShadowRoot&&(He.ShadyCSS===void 0||He.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,vt=Symbol(),bs=new WeakMap,Ce=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Fe&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=bs.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&bs.set(t,e))}return e}toString(){return this.cssText}},ys=a=>new Ce(typeof a=="string"?a:a+"",void 0,vt),A=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((s,i,o)=>s+(d=>{if(d._$cssResult$===!0)return d.cssText;if(typeof d=="number")return d;throw Error("Value passed to 'css' function must be a 'css' function result: "+d+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[o+1],a[0]);return new Ce(t,a,vt)},vs=(a,e)=>{if(Fe)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=He.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,a.appendChild(s)}},xt=Fe?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return ys(t)})(a):a;var{is:Ai,defineProperty:Mi,getOwnPropertyDescriptor:Pi,getOwnPropertyNames:Li,getOwnPropertySymbols:Ni,getPrototypeOf:Oi}=Object,Ye=globalThis,xs=Ye.trustedTypes,Ui=xs?xs.emptyScript:"",ji=Ye.reactiveElementPolyfillSupport,ke=(a,e)=>a,wt={toAttribute(a,e){switch(e){case Boolean:a=a?Ui:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Ss=(a,e)=>!Ai(a,e),ws={attribute:!0,type:String,converter:wt,reflect:!1,useDefault:!1,hasChanged:Ss};Symbol.metadata??=Symbol("metadata"),Ye.litPropertyMetadata??=new WeakMap;var V=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ws){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Mi(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:o}=Pi(this.prototype,e)??{get(){return this[t]},set(d){this[t]=d}};return{get:i,set(d){let f=i?.call(this);o?.call(this,d),this.requestUpdate(e,f,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ws}static _$Ei(){if(this.hasOwnProperty(ke("elementProperties")))return;let e=Oi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ke("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ke("properties"))){let t=this.properties,s=[...Li(t),...Ni(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(xt(i))}else e!==void 0&&t.push(xt(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return vs(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:wt).toAttribute(t,s.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=s.getPropertyOptions(i),d=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:wt;this._$Em=i;let f=d.fromAttribute(t,o.type);this[i]=f??this._$Ej?.get(i)??f,this._$Em=null}}requestUpdate(e,t,s,i=!1,o){if(e!==void 0){let d=this.constructor;if(i===!1&&(o=this[e]),s??=d.getPropertyOptions(e),!((s.hasChanged??Ss)(o,t)||s.useDefault&&s.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(d._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:o},d){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,d??t??this[e]),o!==!0||d!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,o]of s){let{wrapped:d}=o,f=this[i];d!==!0||this._$AL.has(i)||f===void 0||this.C(i,void 0,o,f)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};V.elementStyles=[],V.shadowRootOptions={mode:"open"},V[ke("elementProperties")]=new Map,V[ke("finalized")]=new Map,ji?.({ReactiveElement:V}),(Ye.reactiveElementVersions??=[]).push("2.1.2");var Tt=globalThis,_s=a=>a,Ge=Tt.trustedTypes,Cs=Ge?Ge.createPolicy("lit-html",{createHTML:a=>a}):void 0,Rs="$lit$",te=`lit$${Math.random().toFixed(9).slice(2)}$`,As="?"+te,Bi=`<${As}>`,oe=document,Ee=()=>oe.createComment(""),Te=a=>a===null||typeof a!="object"&&typeof a!="function",$t=Array.isArray,zi=a=>$t(a)||typeof a?.[Symbol.iterator]=="function",St=`[ 	
\f\r]`,Ie=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ks=/-->/g,Is=/>/g,ae=RegExp(`>|${St}(?:([^\\s"'>=/]+)(${St}*=${St}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Es=/'/g,Ts=/"/g,Ms=/^(?:script|style|textarea|title)$/i,Rt=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),x=Rt(1),Dn=Rt(2),Hn=Rt(3),le=Symbol.for("lit-noChange"),N=Symbol.for("lit-nothing"),$s=new WeakMap,re=oe.createTreeWalker(oe,129);function Ps(a,e){if(!$t(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Cs!==void 0?Cs.createHTML(e):e}var Di=(a,e)=>{let t=a.length-1,s=[],i,o=e===2?"<svg>":e===3?"<math>":"",d=Ie;for(let f=0;f<t;f++){let u=a[f],y,_,C=-1,w=0;for(;w<u.length&&(d.lastIndex=w,_=d.exec(u),_!==null);)w=d.lastIndex,d===Ie?_[1]==="!--"?d=ks:_[1]!==void 0?d=Is:_[2]!==void 0?(Ms.test(_[2])&&(i=RegExp("</"+_[2],"g")),d=ae):_[3]!==void 0&&(d=ae):d===ae?_[0]===">"?(d=i??Ie,C=-1):_[1]===void 0?C=-2:(C=d.lastIndex-_[2].length,y=_[1],d=_[3]===void 0?ae:_[3]==='"'?Ts:Es):d===Ts||d===Es?d=ae:d===ks||d===Is?d=Ie:(d=ae,i=void 0);let h=d===ae&&a[f+1].startsWith("/>")?" ":"";o+=d===Ie?u+Bi:C>=0?(s.push(y),u.slice(0,C)+Rs+u.slice(C)+te+h):u+te+(C===-2?f:h)}return[Ps(a,o+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},$e=class a{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let o=0,d=0,f=e.length-1,u=this.parts,[y,_]=Di(e,t);if(this.el=a.createElement(y,s),re.currentNode=this.el.content,t===2||t===3){let C=this.el.content.firstChild;C.replaceWith(...C.childNodes)}for(;(i=re.nextNode())!==null&&u.length<f;){if(i.nodeType===1){if(i.hasAttributes())for(let C of i.getAttributeNames())if(C.endsWith(Rs)){let w=_[d++],h=i.getAttribute(C).split(te),j=/([.?@])?(.*)/.exec(w);u.push({type:1,index:o,name:j[2],strings:h,ctor:j[1]==="."?Ct:j[1]==="?"?kt:j[1]==="@"?It:ge}),i.removeAttribute(C)}else C.startsWith(te)&&(u.push({type:6,index:o}),i.removeAttribute(C));if(Ms.test(i.tagName)){let C=i.textContent.split(te),w=C.length-1;if(w>0){i.textContent=Ge?Ge.emptyScript:"";for(let h=0;h<w;h++)i.append(C[h],Ee()),re.nextNode(),u.push({type:2,index:++o});i.append(C[w],Ee())}}}else if(i.nodeType===8)if(i.data===As)u.push({type:2,index:o});else{let C=-1;for(;(C=i.data.indexOf(te,C+1))!==-1;)u.push({type:7,index:o}),C+=te.length-1}o++}}static createElement(e,t){let s=oe.createElement("template");return s.innerHTML=e,s}};function me(a,e,t=a,s){if(e===le)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,o=Te(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(a),i._$AT(a,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=me(a,i._$AS(a,e.values),i,s)),e}var _t=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??oe).importNode(t,!0);re.currentNode=i;let o=re.nextNode(),d=0,f=0,u=s[0];for(;u!==void 0;){if(d===u.index){let y;u.type===2?y=new Re(o,o.nextSibling,this,e):u.type===1?y=new u.ctor(o,u.name,u.strings,this,e):u.type===6&&(y=new Et(o,this,e)),this._$AV.push(y),u=s[++f]}d!==u?.index&&(o=re.nextNode(),d++)}return re.currentNode=oe,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},Re=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=N,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=me(this,e,t),Te(e)?e===N||e==null||e===""?(this._$AH!==N&&this._$AR(),this._$AH=N):e!==this._$AH&&e!==le&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):zi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==N&&Te(this._$AH)?this._$AA.nextSibling.data=e:this.T(oe.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=$e.createElement(Ps(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new _t(i,this),d=o.u(this.options);o.p(t),this.T(d),this._$AH=o}}_$AC(e){let t=$s.get(e.strings);return t===void 0&&$s.set(e.strings,t=new $e(e)),t}k(e){$t(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let o of e)i===t.length?t.push(s=new a(this.O(Ee()),this.O(Ee()),this,this.options)):s=t[i],s._$AI(o),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=_s(e).nextSibling;_s(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ge=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,o){this.type=1,this._$AH=N,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=N}_$AI(e,t=this,s,i){let o=this.strings,d=!1;if(o===void 0)e=me(this,e,t,0),d=!Te(e)||e!==this._$AH&&e!==le,d&&(this._$AH=e);else{let f=e,u,y;for(e=o[0],u=0;u<o.length-1;u++)y=me(this,f[s+u],t,u),y===le&&(y=this._$AH[u]),d||=!Te(y)||y!==this._$AH[u],y===N?e=N:e!==N&&(e+=(y??"")+o[u+1]),this._$AH[u]=y}d&&!i&&this.j(e)}j(e){e===N?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ct=class extends ge{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===N?void 0:e}},kt=class extends ge{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==N)}},It=class extends ge{constructor(e,t,s,i,o){super(e,t,s,i,o),this.type=5}_$AI(e,t=this){if((e=me(this,e,t,0)??N)===le)return;let s=this._$AH,i=e===N&&s!==N||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,o=e!==N&&(s===N||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Et=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){me(this,e)}};var Hi=Tt.litHtmlPolyfillSupport;Hi?.($e,Re),(Tt.litHtmlVersions??=[]).push("3.3.2");var Ls=(a,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let o=t?.renderBefore??null;s._$litPart$=i=new Re(e.insertBefore(Ee(),o),o,void 0,t??{})}return i._$AI(a),i};var At=globalThis,O=class extends V{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ls(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return le}};O._$litElement$=!0,O.finalized=!0,At.litElementHydrateSupport?.({LitElement:O});var Fi=At.litElementPolyfillSupport;Fi?.({LitElement:O});(At.litElementVersions??=[]).push("4.2.2");var ce=a=>a!==null&&typeof a=="object"&&!Array.isArray(a),be=a=>new Map([...a].map(([e,t])=>[t,e])),Ns=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),Yi=be(Ns),Gi=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),Ji=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),Os=new Map([["presence","p"],["challenge","c"],["chat","m"]]),Wi=be(Os),Us=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),qi=new Map([...Us].map(([a,e])=>[a,be(e)])),Mt=new Map([["sagu-eat","E"]]),js=be(Mt),Bs=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),Ki=be(Bs),zs=new Map([["tableId","T"],["ruleType","r"]]),Vi=be(zs);function Xi(a,e){return Object.fromEntries(Object.entries(a).map(([t,s])=>[e.get(t)??t,s]))}function Ds(a,e){return ce(a)?Xi(a,e):a}function Je(a,e){return typeof a=="string"?e.get(a)??a:a}function Qi(a){return ce(a)?Object.fromEntries(Object.entries(a).map(([e,t])=>{let s=zs.get(e)??e;return[s,s==="r"?Je(t,Mt):t]})):a}function Zi(a){return ce(a)?Object.fromEntries(Object.entries(a).map(([e,t])=>{let s=e==="r"?Je(t,js):t;return[Vi.get(e)??e,s]})):a}function Pt(a){let e=typeof a.messageType=="string"?a.messageType:void 0,t=e!==void 0?Us.get(e):void 0,s=Object.fromEntries(Object.entries(a).map(([i,o])=>{let d=Gi.get(i)??Ns.get(i)??i,f=o;return i==="meta"?f=Ds(o,Bs):i==="seek"?f=Qi(o):i==="messageType"?f=Os.get(o)??o:i==="type"?f=t?.get(o)??o:i==="ruleType"&&(f=Je(o,Mt)),[d,f]}));return JSON.stringify(s)}function We(a){if(!ce(a))return a;let e=a.m,t=typeof e=="string"?Wi.get(e)??e:a.messageType,s=typeof t=="string"?Ji.get(t):void 0,i=typeof t=="string"?qi.get(t):void 0;return Object.fromEntries(Object.entries(a).map(([o,d])=>{let f=s?.get(o)??Yi.get(o)??o,u=d;return o==="meta"?u=Ds(d,Ki):o==="s"?u=Zi(d):o==="m"?u=typeof e=="string"?t:d:o==="t"?u=i?.get(d)??d:o==="r"&&(u=Je(d,js)),[f,u]}))}function en(a){let e=/^(\d+):(\d+)$/.exec(a);if(e)return Number(e[1])*1e3+Number(e[2])*10}function Lt(a,e=!1,t){let s;try{s=JSON.parse(a)}catch{return a}if(!ce(s))return a;e&&s.m===void 0&&s.messageType===void 0&&(s={...s,messageType:"presence"});let i=We(s);if(t!==void 0&&ce(i)&&ce(i.meta)){let o=en(t);o!==void 0&&i.meta.ts===void 0&&(i={...i,meta:{...i.meta,ts:o}})}return JSON.stringify(i)}var ye={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:a=>`/publish/table/${a}`,TABLE_SUBSCRIBE:a=>`/subscribe/table/${a}`},Hs="ws+meta.nchan";function tn(a,e){return{messageType:"presence",type:"join",userId:a,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function sn(a){let e=[];for(let t=0;t+1<a.length;t+=2)e.push(tn(String(a[t+1]),String(a[t]??"")));return e}var qe=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let s=window.location.protocol;this.server=`${s}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,s={}){let i=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let o=Pt(t),d=new AbortController,f=setTimeout(()=>d.abort(),2e4),u;try{u=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:o,keepalive:s.keepalive,signal:d.signal})}finally{clearTimeout(f)}if(!u.ok)throw new Error(`Publish failed: ${u.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>Lt(e,!1,t))}async publishPresence(e,t){return this.publish(ye.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=Pt({...e,messageType:"presence"}),s=new AbortController,i=setTimeout(()=>s.abort(),2e4),o;try{o=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:s.signal})}finally{clearTimeout(i)}if(!o.ok)throw new Error(`Presence heartbeat failed: ${o.status}`)}async publishChallenge(e,t){return this.publish(ye.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(ye.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,s,i){return this.publish(ye.TABLE_PUBLISH(e),{...t,senderId:s},i)}async fetchPresenceSnapshot(e){let t=new AbortController,s=setTimeout(()=>t.abort(),3e3);try{let i=[];e&&i.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&i.push("s=1");let o=i.length>0?`?${i.join("&")}`:"",d=await fetch(this.getHttpUrl(`/api/online/presence${o}`),{cache:"no-store",signal:t.signal});if(!d.ok)throw new Error(`Snapshot failed: ${d.status}`);let f=await d.json();return{users:Array.isArray(f.names)?sn(f.names):f.users.map(We),challenges:(f.challenges??[]).map(We)}}finally{clearTimeout(s)}}subscribePresence(e,t){let s=`uid=${encodeURIComponent(e)}`,i=typeof document<"u"?document.referrer:"";i&&(s+=`&ref=${encodeURIComponent(i.split(/[?#]/)[0])}`);let o=`${ye.PRESENCE_SUBSCRIBE}?${s}`;return this.subscribe(o,t,{assumePresence:!0})}subscribeTable(e,t,s,i){let o=`${ye.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return i?.isSpectator&&(o+="&spectator=1"),this.subscribe(o,s,{wsMeta:!0})}subscribe(e,t,s){let i=this.getWsUrl(e),o=()=>new Date().toISOString().slice(11,23),d=null,f=!1,u=0,y=8e3,_=6e4,C=null,w=!0,h,j=2e4,E=null,H={stop:()=>{f=!0,C&&(clearTimeout(C),C=null),E&&(clearTimeout(E),E=null),d&&(d.close(),d=null)},ready:null,get lastEventId(){return h}},B;H.ready=new Promise(Y=>{B=Y});let Q=()=>{if(f)return;if(d&&d.readyState<=WebSocket.OPEN){B();return}let Y=s?.wsMeta&&!w&&h?h:void 0;Y&&console.log(`reconnecting at ${Y}`);let we=Y?an(i,Y):i,z=s?.wsMeta?new globalThis.WebSocket(we,Hs):new globalThis.WebSocket(we);d=z,E&&clearTimeout(E),E=setTimeout(()=>{console.warn(`[NchanClient ${o()}] Connection to ${i} timed out after ${j}ms, forcing reconnect`),d?.close()},j),E.unref?.(),z.onmessage=W=>{let F=W.data,he;if(s?.wsMeta&&z.protocol===Hs){let de=F.indexOf(`

`);if(de!==-1){let se=nn(F.slice(0,de),"id");se&&(h=se,he=se),F=F.slice(de+2)}}this.record(F,he),t(Lt(F,s?.assumePresence===!0,he))},z.onopen=()=>{let W=!w;w=!1,u=0,C&&(clearTimeout(C),C=null),E&&(clearTimeout(E),E=null),B(),W&&H.onReconnect&&H.onReconnect()},z.onclose=W=>{if(E&&(clearTimeout(E),E=null),!f){if(u>=10){console.error(`[NchanClient ${o()}] Max reconnect attempts reached for ${i}, giving up`);return}let F=Math.min(Math.pow(2,u)*y,_);u++,C=setTimeout(Q,F),C.unref?.()}},z.onerror=W=>{console.error(`[NchanClient ${o()}] WebSocket error on ${i}:`,W),z.onerror=null,z.close()}};return Q(),H}};function nn(a,e){for(let t of a.split(`
`)){let s=t.indexOf(":");if(s===-1||t.slice(0,s).trim()!==e)continue;let i=t.slice(s+1).trim();if(i)return i}}function an(a,e){let t=a.includes("?")?"&":"?";return`${a}${t}last_event_id=${encodeURIComponent(e)}`}function Fs(a){return a.type==="table:leave"&&!!a.data?.isSpectator}function Ke(a){if(!a||a.trim()==="")return null;try{return JSON.parse(a)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function Ys(){return Math.random().toString(36).slice(2,6)}var Ve=class a{static dedupeChallenges(e){let t=new Set;for(let s of e)s.type!=="offer"&&t.add(a.interactionKey(s));return e.filter(s=>s.type!=="offer"?!0:!t.has(a.interactionKey(s)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function rn(a,e){let t={...a,...e};for(let[s,i]of Object.entries(e))i===null&&delete t[s];return(a.meta||e.meta)&&(t.meta={...a.meta,...e.meta}),t}var Xe=class{constructor(e,t,s={}){this.nchan=e;this.currentUser=t;this.options=s;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=s.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,s=>{this.handleIncomingMessage(s)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(s=>{console.error("Failed to refresh presence on reconnect:",s)})},await this.subscription.ready;for(let s=1;;s++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(i){let o=Math.min(Math.pow(2,s)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${s}), retrying in ${o}ms:`,i),await new Promise(d=>setTimeout(d,o))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let s=new Set(this.unsettledChallengeMessages.map(i=>i.tableId));for(let i of e.challenges)s.has(i.tableId)||this.unsettledChallengeMessages.push(i)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let s of t)this.applyPresence(s);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(s=>[s.userId,{...s,meta:{...s.meta,ts:t,origin:s.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let s=t();s&&typeof s.catch=="function"&&s.catch(i=>console.error(`[Lobby] ${e} hook failed:`,i))}catch(s){console.error(`[Lobby] ${e} hook failed:`,s)}}async challenge(e,t,s,i,o){let d=Ys();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:d,options:s,nextTurnId:i,custom:o}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:d})),d}async acceptChallenge(e,t,s,i,o,d,f){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:o??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:s,options:i,nextTurnId:d,custom:f}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:s})),await this.updatePresence({tableId:s,ruleType:t,options:i})}async declineChallenge(e,t,s){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:s??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=Ke(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let s=t?rn(t,e):e,i=!t||this.hasMeaningfulChange(t,s);this.users.set(e.userId,s),i&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=Ve.dedupeChallenges(this.unsettledChallengeMessages);for(let s of e)this.emitIfRelevant(s);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let s of t)s()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var Qe=class a{constructor(e,t,s,i,o=!1,d,f,u,y){this.nchan=e;this.tableId=t;this.userId=s;this.lobby=i;this.isSpectator=o;this.onClosed=u;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=y?.maxSize??1e3,this.initialRetryDelayMs=y?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=y?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(_=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(w=>w()),this.preJoinQueue.splice(0).forEach(w=>this.messageListeners.forEach(h=>h(w))),_()}}),d&&this.messageListeners.push(d),f&&this.bothJoinedListeners.push(f)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((s,i)=>{this.publishQueue.push({type:e,data:t,resolve:s,reject:i}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((s,i)=>{let o=d=>{if(this.isClosed){i(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>s()).catch(f=>{if(this.isClosed){i(f);return}let u=Math.min(Math.pow(2,d+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>o(d+1),u)})};o(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=Ke(e);if(!t||!t.type)return;let s=t.meta?.msgId;if(typeof s=="string"){if(this.seenMsgIds.has(s))return;if(this.seenMsgIds.set(s,!0),this.seenMsgIds.size>a.MAX_SEEN_MSG_IDS){let i=this.seenMsgIds.keys().next().value;i!==void 0&&this.seenMsgIds.delete(i)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!Fs(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let o=t.data?.id||t.senderId;o&&(this.seenIds.add(o),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&o!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(d=>d())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(i=>i(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let s=e.meta.ts;return typeof s!="number"?!1:s-t<a.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var Ze=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new qe(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(i=>i.leave(e)));let s=[...this.activeTables];this.activeTables=[],await Promise.all(s.map(i=>i.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let s=(async()=>{try{let i=this.lobbyInstances.get(e.userId),o,d={...t,onReconnect:()=>{this.resumeSession(!0).catch(u=>console.error("Session resume failed after lobby reconnect:",u)),t?.onReconnect?.()},onLeave:()=>{let u=o??i;if(u){let y=this.activeLobbies.indexOf(u);y!==-1&&this.activeLobbies.splice(y,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),i)return i.currentUser=e,await i.join(),i.resumeHeartbeat(),this.activeLobbies.includes(i)||this.activeLobbies.push(i),i;let f=new Xe(this.nchan,e,d);return o=f,await f.join(),this.lobbyInstances.set(e.userId,f),this.activeLobbies.push(f),f}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,s),s}async leaveLobby(e){let t=this.activeLobbies.findIndex(s=>s.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,s){let i=s?.isSpectator??!1,o=this.tableKey(e,t,i),d=this.joiningTables.get(o);if(d)return d.promise;this.assertNoTableConflict(e,t,i);let f=this.activeTables.find(w=>w.tableId===e);if(f)return Promise.resolve(f);let u=i?void 0:this.activeLobbies.find(w=>w.currentUser.userId===t),y=new Qe(this.nchan,e,t,u,i,s?.onMessage,s?.onBothJoined,()=>this.removeActiveTable(y));this.activeTables.push(y);let _=y.join().catch(w=>{console.error(`Table ${e} join handshake failed:`,w)});u&&_.then(async()=>{if(!y.closed)try{await u.updatePresence({tableId:e})}catch(w){console.error("Failed to update presence after table join:",w)}});let C=Promise.resolve(y).finally(()=>{this.joiningTables.delete(o)});return this.joiningTables.set(o,{tableId:e,userId:t,isSpectator:i,promise:C}),C}tableKey(e,t,s){return`${e}|${t}|${s?"s":"p"}`}assertNoTableConflict(e,t,s){for(let i of this.joiningTables.values())if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already being joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`);for(let i of this.activeTables)if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,s){return this.joinTable(e,t,{...s,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(s=>this.joinLobby(s.user,s.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(s){console.error("Failed to refresh presence during session resume:",s)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var tt=1890,st=a=>`v${Math.floor(a/100)}.${String(a%100).padStart(2,"0")}`;var Ae=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",it=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),nt=it?`ws://${window.location.hostname}:80`:`wss://${Ae}`;var Me=it?"":"https://billiards-network.onrender.com",X=typeof window<"u"&&window.location.hostname.includes("vercel"),Gs=`${nt.replace(/^ws/,"http")}/health`;function Js(){let a=typeof document<"u"?document.referrer:"";if(!a)return;let e;try{let t=new URL(a);if(t.protocol!=="http:"&&t.protocol!=="https:")return;e=t.origin+t.pathname}catch{return}fetch(`${Me}/api/referrer`,{method:"POST",mode:"cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify({page:window.location.pathname,ref:e}),keepalive:!0}).catch(()=>{})}var Ws={connected:!1,users:[],challenges:{},currentMatch:null};function qs(a,e){let t={...a.challenges},s=i=>i.challengerId===e.myId?i.challengeeId:i.challengerId;switch(e.type){case"CONNECTED":return{...a,connected:e.payload};case"SETTLED":return{...a,settled:e.payload};case"USERS_UPDATE":return{...a,users:e.payload};case"CHALLENGE_SENT":return{...a,challenges:{...t,[e.payload.challengeeId]:{...e.payload,status:"pending"}}};case"CHALLENGE_MSG":{let i=e.payload,o=s(i);if(i.type==="offer"){if(a.currentMatch)return a;let d=t[i.challengerId];if(d&&d.challengerId===e.myId&&d.status==="pending"&&e.myId>i.challengerId)return a;(!t[i.challengerId]||t[i.challengerId].tableId!==i.tableId)&&(t[i.challengerId]={...i,status:"pending"})}else if(i.type==="accept"&&!a.currentMatch){let d=t[o];if(!d||d.tableId!==i.tableId)return a;let f=i.options||d.options,u=i.nextTurnId||d.nextTurnId,y=e.myId===i.challengerId,_=y?i.challengeeId:i.challengerId,C=y?i.custom||{}:d.custom||{},w=y?d.recipientName:d.challengerName;return delete t[o],{...a,challenges:t,currentMatch:{tableId:i.tableId,ruleType:i.ruleType,options:f,isFirst:u===i.challengerId||u===i.challengeeId?u===e.myId:i.challengerId===e.myId,opponentId:_,opponentName:w,opponentCustom:C}}}else i.type==="decline"?t[i.challengeeId]&&(t[i.challengeeId]={...t[i.challengeeId],status:"declined"}):i.type==="cancel"&&delete t[s(i)];return{...a,challenges:t}}case"CHALLENGE_DISMISS":return delete t[e.payload],{...a,challenges:t};default:return a}}function Ot(a="",e="",t="",s={},i=void 0){let o={bot:{emoji:"\u{1F916}",title:"bot"},nineball:{emoji:"\u2468",title:"nineball"},eightball:{emoji:"\u{1F3B1}",title:"eightball"},snooker:{emoji:"\u{1F534}",title:"snooker"},threecushion:{emoji:"\u2462",title:"threecushion"},sagu:{emoji:"\u2463",title:"sagu"},reveal:{emoji:"\u{1F0A1}",title:"reveal"},libre:{emoji:"\u24C1",title:"libre"}},d=o[e],f=["5","6"].includes(String(s?.tableSize)),u=!!s?.freeaim,y=_=>{if(!f&&!u)return _;let C=_.emoji+(f?"\u{1F37C}":"")+(u?"\u2316":""),w=[f&&"mini",u&&"freeaim"].filter(Boolean).join(" ");return{emoji:C,title:w}};if(i)return{emoji:"\u2694\uFE0F",title:"arena"};if(t==="spectating")return{emoji:"\u{1F52D}",title:"spectator"};if(t==="playing")return y(d??{emoji:"\u{1F3AE}",title:"playing"});if(t==="available"&&e==="replay")return{emoji:"\u{1F440}",title:"replay"};if(d)return a.includes("veli")?y({emoji:"\u{1F393}",title:"study"}):a.includes("github")?y({emoji:d.emoji+"\u{1F419}",title:"github"}):a.includes("localhost")?y({emoji:d.emoji+"\u{1F3E0}",title:"localhost"}):y(d);if(e.includes("-bot")){let _=o[e.replace("-bot","")];if(_)return y({emoji:_.emoji+"\u{1F916}",title:"bot"})}if(e.includes("-exam")){let _=o[e.replace("-exam","")];if(_)return y({emoji:_.emoji+"\u{1F4DC}",title:"exam"})}if(e.includes("-speedrun")){let _=o[e.replace("-speedrun","")];if(_)return y({emoji:_.emoji+"\u{1F45F}",title:"speedrun"})}if(e.includes("-club")){let _=o[e.replace("-club","")];if(_)return y({emoji:_.emoji+"\u{1F9ED}",title:"club"})}if(e.includes("kmap"))return y({emoji:"\u{1F9ED}",title:"kmap"});if(e.includes("map")){let _=o[e.replace("map","").replace(/-$/,"")];return y({emoji:(_?_.emoji:"")+"\u{1F9ED}",title:"map"})}if(e.includes("eat")){let _=o[e.replace("eat","").replace(/-$/,"")];return y({emoji:(_?_.emoji:"")+"\u{1F35C}",title:"eat"})}return a.startsWith("/")||a.includes("workers")?{emoji:"\u{1F464}",title:"vercel"}:a.includes("github")?{emoji:"\u{1F419}",title:"github"}:a.includes("vercel")?{emoji:"\u{1F465}",title:"vercel"}:a.includes("localhost")?{emoji:"\u{1F3E0}",title:"localhost"}:o[e]??{emoji:"\u{1F3AE}",title:"external"}}var at=a=>{if(a==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!a)return{emoji:"\u{1F310}",title:""};let e=a.toUpperCase();return{emoji:[...e].map(s=>String.fromCodePoint(127397+s.charCodeAt(0))).join(""),title:e}},Ut=it?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/",et=(a,e)=>e?Object.entries(e).reduce((t,[s,i])=>t+`&${encodeURIComponent(s)}=${encodeURIComponent(i)}`,a):a,Ks=(a,e,t)=>{for(let[s,i]of Object.entries(a)){let o=e?`${e}.${encodeURIComponent(s)}`:encodeURIComponent(s);i&&typeof i=="object"&&!Array.isArray(i)?Ks(i,o,t):i!=null&&t.push(`${o}=${encodeURIComponent(i)}`)}return t},Nt=(a,e,t)=>e&&typeof e=="object"?Ks(e,t,[]).reduce((s,i)=>s+`&${i}`,a):a,Vs=(a,e,t,s,i,o)=>{if(a.absolute)return a.url;let d=a.url?`${a.url}?userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${s}`:`${Ut}?ruletype=${a.ruletype}&userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${s}`;return it&&(d+=`&lobbyUrl=${nt}`),i&&(d+="&flip=true"),d=Nt(d,o,"custom"),a.url?d:et(d,a.options)},Xs=({tableId:a,userId:e,userName:t,ruleType:s,isFirst:i,options:o,localOptions:d,bot:f,lod:u,flip:y,custom:_,opponent:C})=>{let w=`${Ut}?websocketserver=${nt}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}`;return f||(w+=`&tableId=${a}`),i&&(w+="&first=true"),f&&(w+=`&bot=${encodeURIComponent(f)}`),u!==void 0&&(w+=`&lod=${u}`),y&&(w+="&flip=true"),w=et(w,o),w=et(w,d),w=Nt(w,_,"custom"),C?.userId&&(w+=`&opponent.userId=${encodeURIComponent(C.userId)}&opponent.userName=${encodeURIComponent(C.userName||"")}`,w=Nt(w,C.custom,"opponent.custom")),w},Qs=({tableId:a,userId:e,userName:t,ruleType:s,options:i})=>{let o=`${Ut}?websocketserver=${nt}&tableId=${a}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}&spectator=true`;return et(o,i)};var Aa=60*1e3,on=0;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(on=0)});var ln={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},jt=a=>ln[a]??a,cn={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},hn={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},dn=a=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${a}`},pn={"-club":"\u{1F9ED}","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},Bt=a=>{if(a==="reveal")return x`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,s]of Object.entries(pn))if(a.endsWith(t)){let i=a.slice(0,-t.length),o=hn[i];if(o)return x`<span title="${a}" aria-label="${a}"
          >${o}${s}</span
        >`}let e=cn[a];return e?x`<img
        src=${dn(`${e}.png`)}
        alt="${a}"
        title="${a}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:x`🎱`};var Zs=a=>a?.freeaim?"\u2295":Object.values(a||{})[0];var zt=a=>{let e=Math.random().toString(36).slice(2,6);if(!a)return"a"+e;let t=a.slice(0,4),s=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+s+e},un=a=>/^a[0-9a-z]{4}$/.test(a),Dt="anonUserId",fn=a=>{try{return(sessionStorage.getItem(a)||"").trim()}catch{return""}},ei=(a,e)=>{try{e?sessionStorage.setItem(a,e):sessionStorage.removeItem(a)}catch{}},mn={ko:"\uD55C"},Ft=()=>{let[a,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=mn[(a||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(o=>/^[A-Za-z]{2}$/.test(o))||a||"en").toUpperCase().slice(0,2)}`},rt=a=>(a||"").slice(0,4)==="Anon",Ht=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),s=(e.get("userName")||"").trim();X&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let i=(localStorage.getItem("userId")||"").trim(),o=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,s||(this.userName=window.name.split("-")[0]);else{let f=s||o||"";if(f){let u=i.split("-")[0].slice(0,4)===f.slice(0,4);this.clientId=i.length>2&&!i.startsWith("user-")&&!un(i)&&u?i:zt(f),this.isForcedId=!1,ei(Dt,""),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}else{let u=fn(Dt);this.clientId=u.length>2?u:zt(""),this.isForcedId=!1,this.clientId!==u&&ei(Dt,this.clientId),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}}this.userName=s||this.userName||o||Ft(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",d=>{if(d.key==="custom"){try{this.custom=JSON.parse(d.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():zt(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},T=new Ht,ve=class extends O{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),T.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),T.removeEventListener("change",this._storeListener)}};function Pe(a){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${Me}/api/usage/${a}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var gn=670,ot=A`(max-width: ${gn}px)`,Le=A`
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
`,Ba=A`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,J=A`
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
`,za=A`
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
`,ti=A`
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
`,si=A`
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
`,xe=A`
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
`,ii=A`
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
`,ni=A`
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
`,Da=A`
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
`,Ha=A`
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
`,Fa=A`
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
`,Ya=[Le,A`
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
  `];var Yt=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],bn={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},yn="locale",vn=["locale","selector_lang"];try{for(let a of vn)localStorage.removeItem(a)}catch{}var Jt=a=>Yt.some(e=>e.code===a);function xn(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get(yn)?.trim().toLowerCase()||void 0}function wn(){if(typeof navigator>"u")return;let a=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of a){let t=String(e).toLowerCase().split("-")[0];if(Jt(t))return t}}function Sn(){let a=xn();return a?Jt(a)?a:"en":wn()??"en"}var Gt=class{#s=Sn();#e=new Set;constructor(){this.#t()}get lang(){return this.#s}get languages(){return Yt}t(e,t){let s=bn[this.#s]?.[e]??e;if(t)for(let[i,o]of Object.entries(t))s=s.replaceAll(`{${i}}`,String(o));return s}set(e){if(!(!Jt(e)||e===this.#s)){this.#s=e,this.#t();for(let t of this.#e)t(e)}}onChange(e){return this.#e.add(e),()=>this.#e.delete(e)}#t(){if(typeof document>"u")return;let{htmlLang:e}=Yt.find(t=>t.code===this.#s)??{};document.documentElement.lang=e??this.#s}},$=new Gt,D=class extends ve{connectedCallback(){super.connectedCallback(),this._i18nUnsub=$.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var lt=(a,e,t)=>a.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),_n={raceTo:"Race to",reds:"Reds",shotClock:"Shot clock",collaboration:"Collaboration",practice:"Practice"},ai=(a,e)=>a?Object.entries(a).filter(([,t])=>!(typeof t=="boolean"&&t===!1)).map(([t,s])=>{if(t.startsWith("handicap_")){let o=t.slice(9),d=e&&o===e?"Your handicap":"Handicap";return typeof s=="boolean"?d:`${d}: ${s}`}let i=_n[t]??t;return typeof s=="boolean"?i:`${i}: ${s}`}):[],Wt=class extends D{static properties={challenge:{type:Object},sent:{type:Object},myId:{type:String}};static styles=[J,ti,si];render(){return this.challenge?this._incoming(this.challenge):this.sent?this._sent(this.sent):x``}_incoming(e){let t={...e.options};if(Object.keys(t).some(i=>i.startsWith("handicap_"))){let i=localStorage.getItem(`handicap_${e.ruleType}`)||"15";t["handicap_"+this.myId]=i}let s=ai(t,this.myId);return x` <div class="banner">
      <div class="details">
        ${Bt(e.ruleType)} ${$.t(jt(e.ruleType))}
      </div>
      <strong
        >${$.t("Challenge from {name}",{name:e.challengerName})}</strong
      >
      <div class="details">${s.map(i=>x`<span>${i}</span>`)}</div>
      <div class="row">
        <button
          class="btn-accept"
          aria-label=${$.t("Accept challenge")}
          @click=${()=>lt(this,"accept")}
        >
          ${$.t("Accept")}
        </button>
        <button
          class="btn-decline"
          aria-label=${$.t("Decline challenge")}
          @click=${()=>lt(this,"decline")}
        >
          ${$.t("Decline")}
        </button>
      </div>
    </div>`}_sent(e){let t=e.status==="pending",s=ai(e.options,this.myId);return x` <div class="banner ${e.status}">
      <div class="details">
        ${Bt(e.ruleType)} ${$.t(jt(e.ruleType))}
      </div>
      ${s.length>0?x`<div class="details">${s.map(i=>x`<span>${i}</span>`)}</div>`:""}
      <strong
        >${t?$.t("Waiting for {name} to accept.",{name:e.recipientName}):$.t("{name} declined.",{name:e.recipientName})}</strong
      >
      <div class="row">
        ${t?x`<button
                class="btn-leave"
                @click=${()=>lt(this,"cancel")}
              >
                ${$.t("Cancel")}
              </button>`:x`<button
                aria-label=${$.t("Dismiss")}
                @click=${()=>lt(this,"dismiss")}
              >
                ✕
              </button>`}
      </div>
    </div>`}};customElements.define("challenge-banner",Wt);var ct=(a,e,t)=>a.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),qt=class a extends D{static properties={userId:{type:String},userName:{type:String},_expanded:{state:!0},_handicap:{state:!0}};static styles=[J,xe,ii];static SECTIONS=[{key:"eightball",label:"Eight Ball",img:"assets/eightball.png",rules:[{id:"eightball",label:"Eight Ball",img:"assets/eightball.png"},{id:"eightball",label:"Eight Ball (Free Aim)",img:"assets/eightball.png",options:{freeaim:"true"}},{id:"eightball",label:"Eight Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"nineball",label:"Nine Ball",img:"assets/nineball.png",rules:[{id:"nineball",label:"Nine Ball",img:"assets/nineball.png"},{id:"nineball",label:"Nine Ball (Free Aim)",img:"assets/nineball.png",options:{freeaim:"true"}},{id:"nineball",label:"Nine Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"snooker",label:"Snooker",img:"assets/snooker.png",rules:[{id:"snooker",label:"3 reds",img:"assets/baby.png",options:{reds:"3",tableSize:"6"}},{id:"snooker",label:"6 reds",img:"assets/snooker.png",options:{reds:"6",tableSize:"12"}},{id:"snooker",label:"10 reds",img:"assets/snooker.png",options:{reds:"10",tableSize:"12"}},{id:"snooker",label:"15 reds",img:"assets/snooker.png",options:{reds:"15",tableSize:"12"}},{id:"snooker",label:"6 reds (Free Aim)",img:"assets/snooker.png",options:{freeaim:"true",reds:"6",tableSize:"12"}}]},{key:"threecushion",label:"Three Cushion",img:"assets/threecushion.png",rules:[{id:"threecushion",label:"Small Table (15)",img:"assets/baby.png",options:{raceTo:"15",collaboration:!0,shotClock:"60",tableSize:"5"}},{id:"threecushion",label:"Race to 7",img:"assets/threecushion.png",options:{raceTo:"7"}},{id:"threecushion",label:"Race to 25",img:"assets/threecushion.png",options:{raceTo:"25"}},{id:"threecushion",label:"Collaboration (15)",img:"assets/threecushion.png",options:{raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Race to 15 (Free Aim)",img:"assets/threecushion.png",options:{freeaim:"true",raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Traditional (10)",img:"assets/threecushion.png",options:{raceTo:"10",practice:!1,shotClock:"45"}},{id:"threecushion",label:"Handicap",img:"assets/threecushion.png",options:{handicap:!0}}]},{key:"sagu",label:"Sagu",img:"assets/sagu.png",rules:[{id:"sagu",label:"Small Table (5)",img:"assets/baby.png",options:{raceTo:"5",tableSize:"5"}},{id:"sagu",label:"Race to 5",img:"assets/sagu.png",options:{raceTo:"5"}},{id:"sagu",label:"Race to 11",img:"assets/sagu.png",options:{raceTo:"11"}},{id:"sagu",label:"Handicap",img:"assets/sagu.png",options:{handicap:!0}}]},{key:"libre",label:"Libre",img:"assets/libre.png",rules:[{id:"libre",label:"Small Table (11)",img:"assets/baby.png",options:{raceTo:"11",tableSize:"5"}},{id:"libre",label:"Race to 11",img:"assets/libre.png",options:{raceTo:"11",shotClock:"30"}},{id:"libre",label:"Race to 25",img:"assets/libre.png",options:{raceTo:"25",shotClock:"30"}},{id:"libre",label:"Free Aim (5)",img:"assets/baby.png",options:{freeaim:"true",raceTo:"5",tableSize:"5",shotClock:"20"}},{id:"libre",label:"Handicap",img:"assets/libre.png",options:{handicap:!0,shotClock:"30"}}]}];constructor(){super(),this._expanded=null,this._handicap=15}_loadHandicap(e){let t=localStorage.getItem(`handicap_${e}`);if(t!==null){let s=parseInt(t,10);if(!isNaN(s)&&s>=5&&s<=30){this._handicap=s;return}}this._handicap=15}_onHandicapChange(e){let t=parseInt(e.target.value,10);this._handicap=t,this._expanded&&localStorage.setItem(`handicap_${this._expanded}`,String(t))}_toggle(e){let t=this._expanded===e;this._expanded=t?null:e,t||a.SECTIONS.find(i=>i.key===e)?.rules.some(i=>i.options?.handicap===!0)&&this._loadHandicap(e)}render(){return this.userId?x` <div
      class="backdrop"
      @click=${e=>e.target===e.currentTarget&&ct(this,"cancel")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label=${$.t("Select game type")}
      >
        <h3>${$.t("Challenge {name}",{name:this.userName})}</h3>
        <div class="sections">
          ${a.SECTIONS.map(e=>x` <div class="section">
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
                  ${e.rules.map(t=>x` <button
                        class="rule btn-challenge"
                        @click=${()=>{let s=t.options?{...t.options}:{};s.handicap===!0&&(s.handicap=String(this._handicap)),ct(this,"confirm",{ruleType:t.id,options:s})}}
                      >
                        <span class="icon-wrap">
                          <img src=${t.img} alt=${$.t(t.label)} />
                          ${t.options&&t.options.handicap!==!0?x`<span class="badge">${Zs(t.options)}</span>`:""}
                        </span>
                        ${t.options?.handicap===!0?x`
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
                                  @click=${s=>s.stopPropagation()}
                                  class="handicap-inline-slider"
                                  aria-label="Handicap level"
                                />
                              `:x`${$.t(t.label)}`}
                      </button>`)}
                </div>
              </div>`)}
        </div>
        <button
          class="msg-btn"
          type="button"
          aria-label=${$.t("Send message")}
          @click=${()=>ct(this,"message")}
        >
          💬
        </button>
        <button class="cancel" @click=${()=>ct(this,"cancel")}>
          ${$.t("Cancel")}
        </button>
      </div>
    </div>`:x``}};customElements.define("challenge-modal",qt);var ht=(a,e,t)=>a.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),Cn=/[.,!?;:)\]}'"»]+$/,kn=(a="")=>{let e=String(a),t=[],s=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,i=0,o;for(;(o=s.exec(e))!==null;){let d=o[0].replace(Cn,"");o.index>i&&t.push(e.slice(i,o.index)),t.push(x`<a
        href=${/^www\./i.test(d)?`https://${d}`:d}
        target="_blank"
        rel="noopener noreferrer"
        >${d}</a
      >`),t.push(e.slice(o.index+d.length,o.index+o[0].length)),i=o.index+o[0].length}return i<e.length&&t.push(e.slice(i)),t},Kt=class extends O{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[J,xe,A`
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
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let s=t.senderId,i=[...this._messages.get(s)??[],t];if(this._messages=new Map(this._messages).set(s,i),s!==this.targetId){let o=(this._unread.get(s)??0)+1;this._unread=new Map(this._unread).set(s,o),ht(this,"unread-changed",{userId:s,count:o})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),ht(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),s=t.value.trim();if(!s||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,s);let o={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:s},d=[...this._messages.get(this.targetId)??[],o];this._messages=new Map(this._messages).set(this.targetId,d),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let s=this.shadowRoot.querySelector("input");s&&s.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let s=this.shadowRoot.querySelector(".thread");s&&(s.scrollTop=s.scrollHeight)}}}render(){if(!this.targetId)return x``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return x` <div
      class="backdrop"
      @click=${s=>s.target===s.currentTarget&&ht(this,"close")}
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
                      ${kn(s.text)}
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
        <button class="cancel" @click=${()=>ht(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",Kt);var In=[{userId:"bot-clawbreak",userName:"ClawBreak",isBot:!0,meta:{country:"BOT"}},{userId:"bot-thefarjaw",userName:"TheFarJaw",isBot:!0,meta:{country:"BOT"}}],Vt=class extends O{static properties={theme:{type:String,reflect:!0,attribute:"theme"},handoff:{type:Boolean},ruleType:{type:String,attribute:"rule-type"},noVersion:{type:Boolean,attribute:"no-version"}};static styles=[Le,A`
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
    `];#s={...Ws,settled:!1};#e=null;#t;#n;#o;#l=null;#a=null;#p=new Map;#i=null;#u=null;#c=!1;constructor(){super(),this.#t=T.clientId,this.#n=T.userName;let e=new URLSearchParams(location.search),t=e.get("opponent.userId"),s=e.get("tournamentId")||e.get("arenaId")||e.get("arena");if(t&&!s){let o={},d=e.get("tableSize")||e.get("tablesize");d&&(o.tableSize=d);let f=e.get("raceTo")||e.get("raceto");f&&(o.raceTo=f);let u=e.get("shotClock")||e.get("shotclock");u&&(o.shotClock=u);let y=e.get("reds");y&&(o.reds=y);let _=e.get("freeaim");_&&(o.freeaim=_);let C=e.get("collaboration");C&&(o.collaboration=C);let w=e.get("practice");w&&(o.practice=w);let h=(e.get("acceptTableId")||"").trim(),j={opponentId:t,opponentName:e.get("opponent.userName")||t,ruleType:e.get("ruletype")||"nineball",nextTurnId:e.get("nextTurnId"),options:Object.keys(o).length>0?o:void 0};/^[\w-]{1,64}$/.test(h)?this.#u={...j,tableId:h}:this.#i=j;let E=new URL(location.href);E.searchParams.delete("opponent.userId"),E.searchParams.delete("opponent.userName");let H=[];for(let B of E.searchParams.keys())(B.startsWith("opponent.")||B.startsWith("custom."))&&H.push(B);for(let B of H)E.searchParams.delete(B);E.searchParams.delete("ruletype"),E.searchParams.delete("nextTurnId"),E.searchParams.delete("tableSize"),E.searchParams.delete("tablesize"),E.searchParams.delete("raceTo"),E.searchParams.delete("raceto"),E.searchParams.delete("shotClock"),E.searchParams.delete("shotclock"),E.searchParams.delete("reds"),E.searchParams.delete("freeaim"),E.searchParams.delete("collaboration"),E.searchParams.delete("practice"),E.searchParams.delete("acceptTableId"),history.replaceState(null,"",E)}let i=`https://${Ae}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(i=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`),this.#o=new Ze({baseUrl:i})}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onUserChanged=e=>{this.#t=e.detail.userId,this.#n=e.detail.userName,this.#e?this.#e.updatePresence({userId:this.#t,userName:this.#n}).catch(t=>console.error("Failed to update presence:",t)):this._connect().catch(t=>console.error("Lobby connect failed:",t))},document.addEventListener("user-name-changed",this._onUserChanged),this.addEventListener("challenge",this._onListChallenge),this.addEventListener("open-chat",this._onListChat),this.addEventListener("spectate",this._onListSpectate),this._connect().catch(e=>console.error("Lobby connect failed:",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("user-name-changed",this._onUserChanged),this.removeEventListener("challenge",this._onListChallenge),this.removeEventListener("open-chat",this._onListChat),this.removeEventListener("spectate",this._onListSpectate);try{this.#e?.leave(),this.#o?.stop()}catch{}}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_onListChallenge=e=>{this.openChallenge(e.detail)};_onListChat=e=>{this.openChat(e.detail)};_onListSpectate=e=>{let t=e.detail;window.location.href=Qs({tableId:t.tableId,userId:this.#t,userName:this.#n,ruleType:t.ruleType||"nineball",options:t.options})};openChallenge(e){let t=this.#d.find(s=>s.userId===e);this.#l={userId:e,userName:t?.userName??e},this.requestUpdate()}openChat(e){let t=this.#d.find(s=>s.userId===e);this.#a={userId:e,userName:t?.userName??e},this.requestUpdate()}dispatch(e){let t=this.#s.currentMatch;this.#s=qs(this.#s,{...e,myId:this.#t}),e.type==="CHALLENGE_MSG"&&this.#x(e.payload);let s=this.#s.currentMatch;s&&(!t||t.tableId!==s.tableId)&&this.#r("match-ready",{match:s,userId:this.#t,userName:this.#n,custom:this.localCustom}),this.#r("lobby-state",this.#s),this.requestUpdate()}#r(e,t){this.dispatchEvent?.(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#b(){if(!this.#i||!this.#s.connected)return;let e=this.#i.opponentId;!this.#h&&this.#s.users.some(t=>t.userId===e)&&this.#y(e,this.#i.ruleType,this.#i.options,this.#i.nextTurnId)}#v(){let e=this.#u;if(this.#u=null,!(!e||!this.#s.connected)){if(!this.#f.some(t=>t.userId===e.opponentId)){this.#i=e,this.#b();return}this.dispatch({type:"CHALLENGE_MSG",payload:{type:"offer",challengerId:e.opponentId,challengerName:e.opponentName,challengeeId:this.#t,ruleType:e.ruleType,tableId:e.tableId,options:e.options,nextTurnId:e.nextTurnId}}),this.#g(e.opponentId,e.nextTurnId).catch(t=>console.error("Handoff accept failed:",t))}}#x(e){if(this.#i&&(e.challengerId===this.#i.opponentId||e.challengeeId===this.#i.opponentId)&&(e.type==="decline"||e.type==="cancel")&&(this.#i=null),e.type==="offer"&&e.challengeeId===this.#t&&this.#i&&this.#i.opponentId===e.challengerId){let t=this.#i.nextTurnId;this.#i=null;let s=this.#h;s&&s.challengeeId===e.challengerId&&s.status==="pending"?this.#t<e.challengerId&&this.#g(e.challengerId,t).catch(i=>console.error("Simultaneous auto-accept failed:",i)):this.#g(e.challengerId,t).catch(i=>console.error("Auto-join accept failed:",i))}}get state(){return this.#s}get lobby(){return this.#e}get users(){return this.#s.users}get visibleUsers(){return this.#d}get myId(){return this.#t}get myName(){return this.#n}get pendingChats(){return this.#p}get#f(){return this.#s.users}get#m(){return Object.values(this.#s.challenges).find(e=>e.challengeeId===this.#t&&e.status==="pending")}get#h(){return Object.values(this.#s.challenges).find(e=>e.challengerId===this.#t)}get#d(){return[...this.#f,...In]}get localCustom(){let e=T.getCustom();if(e.emoji===void 0||e.emoji===null){let t=this.#f.find(s=>s.userId===this.#t)?.meta?.country;if(t)return{...e,emoji:at(t).emoji}}return e}async _connect(){this.noVersion||this.#o.setVersion(st(tt)),this.#e=await this.#o.joinLobby({messageType:"presence",type:"join",userId:this.#t,userName:this.#n,...this.ruleType?{ruleType:this.ruleType}:{}},{onChallengeSent:()=>Pe("createTable"),onChallengeAccepted:()=>Pe("joinTable")}),this.#r("lobby-ready",{lobby:this.#e}),this.dispatch({type:"CONNECTED",payload:!0}),this.dispatch({type:"SETTLED",payload:!1}),this.#e.onUsersChange(e=>{this.dispatch({type:"USERS_UPDATE",payload:e}),this.#r("users-change",e)}),this.#e.onChat?.(e=>{if(this.#c||!e?.text||!this.handoff)return;let t=this.#f.find(s=>s.userId===e.senderId)?.userName||e.senderId;this.#a={userId:e.senderId,userName:t},this.requestUpdate()}),this.#e.onChallenge(e=>{e.options?.tournamentId||this.#c||(this.dispatch({type:"CHALLENGE_MSG",payload:e}),this.#e.settled&&e.type==="offer"&&e.challengeeId===this.#t&&document.hidden&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("Challenge received!",{body:`${e.challengerName} challenged you to ${e.ruleType}`,icon:"/assets/threecushion.png"}))}),this.#e.onSettled(async()=>{this.dispatch({type:"SETTLED",payload:!0}),this.#u?this.#v():this.#b(),await this.updateComplete,this.querySelector?.("online-users")?.autoExpandIfSupported?.()})}async#y(e,t,s,i){this.#i&&this.#i.opponentId===e||(this.#i=null);let d=this.#d.find(u=>u.userId===e);if(d?.isBot){this.#r("bot-challenge",{user:d,ruleType:t,options:s,userId:this.#t,userName:this.#n,custom:this.localCustom});return}let f=this.#e?await this.#e.challenge(e,t,s,i,this.localCustom):"test-"+Math.random().toString(36).slice(2,4);this.dispatch({type:"CHALLENGE_SENT",payload:{challengerId:this.#t,challengeeId:e,recipientName:d?.userName||e,ruleType:t,options:s,tableId:f,nextTurnId:i}})}async#w(){this.#i=null;let e=this.#h;e?.status==="pending"&&(this.#e&&await this.#e.cancelChallenge(e.challengeeId,e.ruleType),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId}))}async#g(e,t){let s=e?this.#s.challenges[e]:this.#m;if(!s)return;let i={...s.options};if(Object.keys(i).some(o=>o.startsWith("handicap_"))){let o=localStorage.getItem(`handicap_${s.ruleType}`)||"15";i["handicap_"+this.#t]=o}this.#e&&await this.#e.acceptChallenge(s.challengerId,s.ruleType,s.tableId,i,s.challengerName,t,this.localCustom),this.dispatch({type:"CHALLENGE_MSG",payload:{type:"accept",challengerId:s.challengerId,challengerName:s.challengerName,challengeeId:this.#t,ruleType:s.ruleType,tableId:s.tableId,options:i,nextTurnId:t,custom:this.localCustom}}),this.#i=null}#S(){let e=this.#m;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[s,i]of Object.entries(e.options??{}))t.searchParams.set(s,String(i));location.href=t.toString()}async#_(){this.#i=null;let e=this.#m;e&&(this.#e&&await this.#e.declineChallenge(e.challengerId,e.ruleType,e.challengerName),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengerId}))}#C(){this.#i=null;let e=this.#h;e&&this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId})}logInfo(){let e=[...this.#d].filter(t=>t.meta?.country!=="BOT").map(t=>{let{meta:s={},...i}=t,{ts:o,...d}=s;return{...i,meta:d}});console.log("=== USERS ==="),console.log(JSON.stringify(e,null,2)),console.log("=== MY INFO ==="),console.log(JSON.stringify({myId:this.#t,myName:this.#n})),console.log("=== NCHAN RECORDED MESSAGES ==="),console.log(this.#o.recordedMessages)}pausePresence(){this.#e?.pauseHeartbeat()}resumePresence(){this.#e?.resumeHeartbeat(),this.refreshPresence()}refreshPresence(){this.#e?.syncPresence({type:"heartbeat"}).catch(e=>console.error("lobby-session: refreshPresence failed",e))}pauseMessages(){this.#c=!0,this.#a=null,this.requestUpdate()}resumeMessages(){this.#c=!1,this.requestUpdate()}render(){let e=this.#l;return x`
      <slot></slot>
      <div class="overlay">
        <challenge-banner
          .challenge=${this.#m}
          .sent=${this.#h}
          myId=${this.#t}
          @accept=${()=>this.handoff?this.#S():this.#g()}
          @decline=${()=>this.#_()}
          @cancel=${()=>this.#w()}
          @dismiss=${()=>this.#C()}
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
    `}};customElements.define("lobby-session",Vt);var En=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],ri=a=>{let e=0,t=0;for(let s of a){let i=s.codePointAt(0),o=En.find(([d,f])=>i>=d&&i<=f);o?t+=o[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},Xt=class extends D{static properties={_dotColor:{state:!0}};static styles=ni;constructor(){super(),this._clientId=T.clientId,this._name=T.userName,this._dotColor=T.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||Ft();this._name=t,T.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if(X)return x``;let e=T.userName,t=rt(e),s=t?$.t("Click to change name"):void 0;return this.classList.toggle("anon",t),x` <div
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
        style="width: ${ri(e)}"
        aria-label="Display name"
        @input=${i=>i.target.style.width=ri(i.target.value)}
        @change=${i=>this._commit(i.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?x`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",Xt);var oi="visits",Tn=1e4,$n=a=>{if(!rt(a))return 0;try{let e=Number(localStorage.getItem(oi)||0)+1;return localStorage.setItem(oi,String(e)),e}catch{return 0}},Rn=a=>a>5&&a%6===0,Qt=class extends D{static properties={_hint:{state:!0}};static styles=A`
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
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!X&&!e.has("nohint")&&Rn($n(T.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,Tn)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?x`<div class="name-hint" role="status">
      ${$.t("Click to pick a nickname")}
    </div>`:x``}};customElements.define("name-hint",Qt);var dt=null,An=()=>(dt||(dt=fetch(`${Me}/api/arena/winners`).then(a=>a.ok?a.json():Promise.reject(new Error(String(a.status)))).then(a=>Array.isArray(a?.winners)?a.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(dt=null,null))),dt),Zt=class extends ve{static styles=A`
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
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),X||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await An(),this._recheck()}_recheck(){let e=(T.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(s=>typeof s.userName=="string"&&s.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return X||!this._trophies.length?x``:x`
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
    `}};customElements.define("trophy-item",Zt);var Mn=`https://${Ae}/api/stats`,es=class extends O{static styles=A`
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
  `;connectedCallback(){super.connectedCallback(),fetch(Mn,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let s of Object.values(e)){let i=s.split("|")[0]||"XX";t[i]=(t[i]??0)+1}return Object.entries(t).sort((s,i)=>i[1]-s[1])}render(){if(this._err)return x`<span class="loading">Could not load stats.</span>`;if(!this._data)return x`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,s=this._countryCounts(t??{}),i=s.reduce((o,[,d])=>o+d,0);return x` <div class="uptime">
        ${i} unique
        visitors${e?x` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${s.map(([o,d])=>x`
            <li>
              ${at(o).emoji} <span>${o}</span>
              <span class="count">${d}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",es);var ts=class a extends D{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[J,xe,A`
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
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),s=performance.now();try{let i=await fetch(Gs,{cache:"no-store",signal:e.signal});if(!i.ok)throw new Error(`Ping failed: ${i.status}`);this._ping=`${((performance.now()-s)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let i=Math.max(0,2e3-(performance.now()-s));this._pingTimer=setTimeout(()=>this._samplePing(),i)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return x`
      <button
        class="burger"
        aria-label=${$.t("Customise settings")}
        title=${$.t("Customise settings")}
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
                        .checked=${T.flip}
                        @change=${e=>T.setFlip(e.target.checked)}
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
                        .checked=${T.useProxy}
                        @change=${e=>T.setUseProxy(e.target.checked)}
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
                        >${a.LOD_LABELS[T.lod]||T.lod}</span
                      ></label
                    >
                    <input
                      id="quality-range"
                      type="range"
                      min="0"
                      max="4"
                      step="1"
                      .value=${T.lod}
                      @input=${e=>T.setLod(e.target.value)}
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
              ${this._picker?x`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?x`<iframe src="./cue" title="Cue"></iframe>`:x`<iframe
                                  src="./wall?userName=${encodeURIComponent(T.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",ts);var Pn=typeof location<"u"&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"),ss=Pn?"../lobby.html":"../lobby",Ln="../assets/threecushion.png",Nn=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},is=class extends O{static properties={theme:{type:String,reflect:!0,attribute:"theme"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noLobbyLink:{type:Boolean,attribute:"no-lobby-link"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[Le,J,A`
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
    `];constructor(){super(),this.theme=Nn(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onUsers=t=>this._applyUsers(t.detail),document.addEventListener("users-change",this._onUsers);let e=this.closest("lobby-session");e?.lobby&&this._applyUsers(e.users)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this._onUsers)}_applyUsers(e){let t=Array.isArray(e)?e.length:0,s=this._countKnown&&t!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=t,s&&this.onlineCount&&this._glint()}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,s=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,i=x`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,o=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?i:this.onlineCount?"\uB85C\uBE44":"Lobby",d=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${s} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",f=e?"top-link--online":"";return x`
      <header class="topbar">
        <a href=${ss} class="topbrand" aria-label="Billiards lobby"
          ><img src=${Ln} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${ss}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${st(tt)}</a
          >
        </h1>
        ${this.noLobbyLink?"":x`<a
                class="top-link ${f} ${this._glinting?"top-link--glint":""}"
                href=${ss}
                aria-label=${d}
                title=${d}
                @animationend=${()=>{this._glinting=!1}}
                >${o}</a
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
    `}};customElements.define("app-topbar",is);var ns=class extends O{static properties={fill:{type:Boolean,reflect:!0},club:{type:String}};static styles=A`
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

    #insp-close {
      background: none;
      border: none;
      color: var(--snes-ui-border);
      font-family: inherit;
      font-size: 12px;
      cursor: pointer;
      padding: 0 2px;
    }

    @media (width <= 520px) {
      .snes-box {
        font-size: 11px;
        padding: 3px 6px;
      }
    }
  `;#s=null;#e=e=>this.__sync?.(e.detail);connectedCallback(){super.connectedCallback(),document.addEventListener("users-change",this.#e),this.__ready&&(this.#s=this.#t())}firstUpdated(){this.__ready=!0,this.#s=this.#t()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this.#e),this.#s?.(),this.#s=null}render(){return x`
      <div id="viewport">
        <canvas id="gameCanvas"></canvas>
        <div id="light-layer" aria-hidden="true"></div>
        <div id="name-layer" aria-hidden="true"></div>

        <!-- Compact bottom dialog box when an avatar is selected -->
        <div id="inspector" class="snes-box" role="status" aria-live="polite">
          <div class="inspector-row">
            <span id="insp-name">이름</span>
            <button id="insp-close" type="button" title="닫기">[x]</button>
          </div>
          <div class="inspector-row">
            <span id="insp-status">돌아다니는 중</span>
            <a
              id="insp-link"
              href="https://billiards.tailuge.workers.dev/lobby"
              hidden
              >플레이하려면 로비로 가세요</a
            >
          </div>
        </div>
      </div>
    `}#t(){let e=this,t=this.renderRoot,s=e.closest("lobby-session")||document.querySelector("lobby-session"),i=480,o=300,d=54,f=14,u=i-14,y=o-12,_=452,C=248,w=t.getElementById("gameCanvas"),h=w.getContext("2d",{alpha:!1});h.imageSmoothingEnabled=!1;let j=t.getElementById("name-layer"),E=t.getElementById("light-layer"),H=t.getElementById("inspector"),B=t.getElementById("insp-name"),Q=t.getElementById("insp-status"),Y=t.getElementById("insp-link"),we=t.getElementById("insp-close"),z="",W=["#f2cbb0","#e2b28f","#c9926b","#9e6a47","#f6d7c1"],F=["#3b2618","#5c3a21","#8c5828","#b88a44","#221e26","#6e2c22","#4a4e59","#a34a36"],he=["#4c7a57","#42678a","#9e4742","#b3843c","#6c527a","#3d7a78","#8f593f","#66707a","#b05c72","#59733d"],de=["#2e3440","#3d332c","#2d4035","#3b3545","#4a3f33","#2b3847"],se=["#e8e4d8","#e0b83a","#3a6bb0","#c24438","#6d458a","#d46f31","#3a7d4e","#7a2c2c","#1e1e22"],Ne=[{id:"left",x:f,y:112,w:16,h:120,side:"left"},{id:"right",x:u-16,y:112,w:16,h:120,side:"right"}],ie={x:u-56,y:y-22,w:56,h:22},pt=[{id:0,x:196,y:60,face:"up",occupant:null,bowlX:196,bowlY:36,steamOffset:.4},{id:1,x:218,y:60,face:"up",occupant:null,bowlX:218,bowlY:36,steamOffset:1.7},{id:2,x:240,y:60,face:"up",occupant:null,bowlX:240,bowlY:36,steamOffset:2.9},{id:3,x:262,y:60,face:"up",occupant:null,bowlX:262,bowlY:36,steamOffset:.9},{id:4,x:284,y:60,face:"up",occupant:null,bowlX:284,bowlY:36,steamOffset:3.4},{id:5,x:37,y:132,face:"left",occupant:null,bowlX:22,bowlY:130,steamOffset:1.1},{id:6,x:37,y:168,face:"left",occupant:null,bowlX:22,bowlY:166,steamOffset:2.3},{id:7,x:37,y:204,face:"left",occupant:null,bowlX:22,bowlY:202,steamOffset:3.8},{id:8,x:443,y:132,face:"right",occupant:null,bowlX:458,bowlY:130,steamOffset:.6},{id:9,x:443,y:168,face:"right",occupant:null,bowlX:458,bowlY:166,steamOffset:2},{id:10,x:443,y:204,face:"right",occupant:null,bowlX:458,bowlY:202,steamOffset:3.1}],pe=84,ue=44,L=[{id:0,x:58,y:96,w:pe,h:ue,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,threeBall:!0,balls:[]},{id:1,x:198,y:96,w:pe,h:ue,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:2,x:338,y:96,w:pe,h:ue,felt:"#2c6b48",feltDark:"#225438",sagu:!1,snooker:!0,balls:[]},{id:3,x:58,y:194,w:pe,h:ue,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:4,x:198,y:194,w:pe,h:ue,felt:"#2c6b48",feltDark:"#225438",sagu:!1,balls:[]},{id:5,x:338,y:194,w:pe,h:ue,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]}];L.forEach(r=>{let l=r.x+12,n=r.y+10,c=r.w-24,p=r.h-20;if(r.sagu){let m=r.threeBall?["#e8e4d8","#c93b32","#e0b83a"]:["#e8e4d8","#e0b83a","#c93b32","#c93b32"],b=r.threeBall?[[12,Math.floor(p*.3)],[c-14,Math.floor(p*.3)],[c-22,Math.floor(p*.68)]]:[[12,Math.floor(p*.3)],[18,Math.floor(p*.72)],[c-14,Math.floor(p*.28)],[c-22,Math.floor(p*.68)]];m.forEach((v,S)=>{r.balls.push({rx:b[S][0]+Math.floor(Math.random()*5)-2,ry:b[S][1]+Math.floor(Math.random()*3)-1,c:v})})}else if(r.snooker){let m="#e8e4d8",b="#1e1e22",v="#c93b32";[[12,Math.floor(p*.5),m],[c-14,Math.floor(p*.5),b],[Math.floor(c*.55),Math.floor(p*.25),v],[Math.floor(c*.55),Math.floor(p*.75),v],[Math.floor(c*.72),Math.floor(p*.5),v]].forEach(([k,R,M])=>{r.balls.push({rx:k+Math.floor(Math.random()*3)-1,ry:R+Math.floor(Math.random()*3)-1,c:M})})}else{r.balls.push({rx:14,ry:p/2,c:se[0]});let m=c-22,b=p/2,v=1;for(let S=0;S<3;S++)for(let k=0;k<=S;k++)r.balls.push({rx:m+S*4,ry:b+(k-S/2)*4,c:se[v%se.length]}),v++}r.innerX=l,r.innerY=n});let Oe=document.createElement("canvas");Oe.width=i,Oe.height=o;let g=Oe.getContext("2d");g.imageSmoothingEnabled=!1;function li(){g.fillStyle="#18100c",g.fillRect(0,0,i,o);let r=12,l=["#6e472c","#664128","#754c30","#5f3c24"];for(let n=d;n<y;n+=r){let c=f,p=n/r%2*24,m=!0;for(;c<u;){let b=m?32+p:40+(c*13+n*7)%28;m=!1;let v=l[Math.abs(c+n*3>>4)%l.length];g.fillStyle=v,g.fillRect(c,n,Math.min(b,u-c),r),g.fillStyle="rgba(255, 220, 175, 0.08)",g.fillRect(c,n,Math.min(b,u-c),1),g.fillStyle="#3d2415",g.fillRect(c,n+r-1,Math.min(b,u-c),1),g.fillStyle="#422717",g.fillRect(c,n,1,r),g.fillStyle="#2b190f",(c+n)%3===0&&(g.fillRect(c+3,n+3,1,1),g.fillRect(c+3,n+r-4,1,1)),c+=b}}g.fillStyle="#4d2f28",g.fillRect(f,8,u-f,26);for(let n=8;n<34;n+=6){let c=(n-8)/6%2===0?0:7;for(let p=f-c;p<u;p+=14){let m=(p+n)%28===0?"#5e3a31":"#4a2c25";g.fillStyle=m;let b=Math.max(p+1,f),v=Math.min(12,u-b);v>0&&g.fillRect(b,n+1,v,4)}}g.fillStyle="#3c2619",g.fillRect(f,34,u-f,20);for(let n=f+6;n<u-6;n+=22)g.fillStyle="#4e3221",g.fillRect(n,37,16,13),g.fillStyle="#2b1a10",g.fillRect(n,50,16,1);g.fillStyle="#8a6240",g.fillRect(f,33,u-f,2),g.fillStyle="rgba(0,0,0,0.38)",g.fillRect(f,d,u-f,5),g.fillStyle="#2e1c12",g.fillRect(0,0,f,o),g.fillRect(u,0,i-u,o),g.fillRect(0,0,i,8),g.fillRect(0,y,i,o-y),g.fillStyle="#6e4b32",g.fillRect(f-2,6,2,y-4),g.fillRect(u,6,2,y-4),g.fillRect(f-2,6,u-f+4,2),g.fillRect(f-2,y,u-f+4,2),di(182,28,116,24),pi(356,14,46,22),hi(418,16),g.fillStyle="#4d2b24",g.fillRect(i/2-22,y-6,44,6),g.fillStyle="#7a4438",g.fillRect(i/2-19,y-5,38,4);for(let n=0;n<Ne.length;n++){let c=Ne[n],p=Math.round(c.x),m=Math.round(c.y);g.fillStyle="rgba(0,0,0,0.34)",c.side==="left"?g.fillRect(p+c.w,m+2,4,c.h):g.fillRect(p-4,m+2,4,c.h),g.fillStyle="#382114",g.fillRect(p,m,c.w,c.h),g.fillStyle="#91633e",g.fillRect(p,m,c.w,c.h-4),g.fillStyle="#b38156",g.fillRect(p+1,m+1,c.w-2,2),g.fillRect(p+(c.side==="left"?c.w-2:1),m+1,2,c.h-6),g.fillStyle="#26150c",g.fillRect(p,m+c.h-2,c.w,2)}}let Ue=document.createElement("canvas");Ue.width=i,Ue.height=o;let je=Ue.getContext("2d");je.imageSmoothingEnabled=!1;function ci(){for(let r=0;r<L.length;r++){let l=L[r],n=l.x+l.w/2,c=l.y+l.h/2,p=l.w/2,m=je.createRadialGradient(n,c,8,n,c,p);m.addColorStop(0,"rgba(255, 224, 150, 0.24)"),m.addColorStop(.6,"rgba(255, 195, 110, 0.08)"),m.addColorStop(1,"rgba(0, 0, 0, 0)"),je.fillStyle=m,je.fillRect(n-p,c-p,p*2,p*2)}}ci();function hi(r,l){g.fillStyle="rgba(0, 0, 0, 0.36)",g.fillRect(r+2,l+38,26,3),g.fillStyle="#1c181a",g.fillRect(r,l,28,38),g.fillStyle="#b83b32",g.fillRect(r+1,l+1,26,36),g.fillStyle="#d95b52",g.fillRect(r+1,l+1,26,2),g.fillStyle="#8ea8b5",g.fillRect(r+3,l+4,22,16),g.fillStyle="#68818e",g.fillRect(r+3,l+10,22,1),g.fillRect(r+3,l+15,22,1);let p=["#e0463c","#3b82c4","#5cb85c","#f0c24b","#8e5ea2","#e67e22"];for(let m=0;m<2;m++)for(let b=0;b<5;b++)g.fillStyle=p[(m*5+b)%p.length],g.fillRect(r+4+b*4,l+6+m*5,3,4),g.fillStyle="rgba(255,255,255,0.45)",g.fillRect(r+4+b*4,l+6+m*5,1,2);g.fillStyle="#2b2528",g.fillRect(r+3,l+22,22,5),g.fillStyle="#f2c94c",g.fillRect(r+5,l+24,2,1),g.fillRect(r+9,l+24,2,1),g.fillRect(r+13,l+24,2,1),g.fillStyle="#95a5a6",g.fillRect(r+20,l+23,3,3),g.fillStyle="#181416",g.fillRect(r+4,l+29,20,7),g.fillStyle="#3a3336",g.fillRect(r+5,l+30,18,2)}function di(r,l,n,c){g.fillStyle="#382114",g.fillRect(r,l,n,c),g.fillStyle="#91633e",g.fillRect(r,l,n,10),g.fillStyle="#b38156",g.fillRect(r+1,l+1,n-2,2),g.fillStyle="#4e3221";for(let p=r+4;p<r+n-4;p+=18)g.fillRect(p,l+12,14,c-14);g.fillStyle="#26150c",g.fillRect(r,l+c-2,n,2)}function pi(r,l,n,c){g.fillStyle="#755032",g.fillRect(r,l,n,c),g.fillStyle="#203328",g.fillRect(r+2,l+2,n-4,c-4),g.fillStyle="#c9d4cc",g.fillRect(r+5,l+6,12,1),g.fillRect(r+5,l+10,8,1),g.fillRect(r+5,l+14,15,1),g.fillRect(r+28,l+6,10,1),g.fillRect(r+30,l+10,8,1)}li();function q(r,l,n=6){if(r<f+n||r>u-n||l<d+6||l>y-3||r>ie.x-n&&r<ie.x+ie.w+n&&l>ie.y-12&&l<y)return!0;for(let c=0;c<Ne.length;c++){let p=Ne[c];if(r>p.x-n&&r<p.x+p.w+n&&l>p.y-2&&l<p.y+p.h+2)return!0}for(let c=0;c<L.length;c++){let p=L[c];if(r>p.x-n&&r<p.x+p.w+n&&l>p.y-2&&l<p.y+p.h+4)return!0}return!1}function as(r,l,n=6){for(let c=0;c<L.length;c++){let p=L[c];if(r>p.x-n&&r<p.x+p.w+n&&l>p.y-2&&l<p.y+p.h+4)return p}return null}function ui(){let r=pt.filter(l=>l.occupant===null);return r.length===0?null:r[Math.floor(Math.random()*r.length)]}function Se(r){r.targetStool&&r.targetStool.occupant===r.id&&(r.targetStool.occupant=null),r.targetStool=null}function ut(r){let l=Math.floor(Math.random()*4),n=r.x+r.w/2,c=r.y+r.h/2,p="down",m=10;return l===0?(n=r.x+12+Math.random()*(r.w-24),c=r.y-m,p="down"):l===1?(n=r.x+12+Math.random()*(r.w-24),c=r.y+r.h+m,p="up"):l===2?(n=r.x-m-2,c=r.y+8+Math.random()*(r.h-16),p="right"):(n=r.x+r.w+m+2,c=r.y+8+Math.random()*(r.h-16),p="left"),{x:n,y:c,face:p}}function fi(r){return{x:r.x-10-2,y:r.y+8+Math.random()*(r.h-16),face:"right"}}function rs(){for(let r=0;r<40;r++){let l=f+14+Math.random()*(u-f-28),n=d+12+Math.random()*(y-d-22);if(!q(l,n,8))return{x:l,y:n,face:"down"}}return{x:i/2,y:o-30,face:"up"}}let U=[],mi=1,K=null;function Be(r){return r.startsWith("Anon")?"":r}function gi(r){let l={x:_+Math.random()*8-4,y:C,face:"up"},n=r.userName||r.userId||"",c=document.createElement("div");c.className="npc-tag",c.textContent=Be(n),j.appendChild(c);let p={id:mi++,userId:r.userId,name:n,ruleType:r.ruleType,origin:r.meta?.origin??"",tableId:r.tableId,options:r.options,isSpectator:r.isSpectator,tagEl:c,x:l.x,y:l.y,tx:l.x,ty:l.y,desiredFace:l.face,dir:l.face,speed:22+Math.random()*14,state:"idle",targetStool:null,statusText:"\uAD6C\uACBD \uC911",timer:1+Math.random()*3,animTime:Math.random()*10,skin:W[Math.floor(Math.random()*W.length)],hair:F[Math.floor(Math.random()*F.length)],shirt:he[Math.floor(Math.random()*he.length)],pants:de[Math.floor(Math.random()*de.length)]};return ze(p),p}function os(r){let l=0;for(let n=0;n<r.length;n++)l=l*31+r.charCodeAt(n)>>>0;return l}function ze(r){if(r.commanded=!1,Se(r),r.tableId){let n=L[os(String(r.tableId))%L.length],c=fi(n);r.tx=c.x,r.ty=c.y,r.desiredFace=c.face,r.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",r.state="walk",r.timer=4+Math.random()*4;return}if(String(r.ruleType||"").includes("threecushion")){let n=L[0],c=ut(n);r.tx=c.x,r.ty=c.y,r.desiredFace=c.face,r.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",r.state="walk",r.timer=4+Math.random()*4;return}if(String(r.ruleType||"").includes("snooker")){let n=L.find(p=>p.snooker)||L[2],c=ut(n);r.tx=c.x,r.ty=c.y,r.desiredFace=c.face,r.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",r.state="walk",r.timer=4+Math.random()*4;return}let l=Math.random();if(l<(r.ruleType==="sagu-eat"?.85:.28)){let n=ui();if(n){n.occupant=r.id,r.targetStool=n,r.tx=n.x,r.ty=n.y,r.desiredFace=n.face,r.statusText="\uAD6D\uC218 \uBA39\uC73C\uB7EC \uAC00\uB294 \uC911",r.state="to_stool",r.timer=7+Math.random()*3;return}}if(l<.78){let n=L[Math.floor(Math.random()*L.length)],c=ut(n);r.tx=c.x,r.ty=c.y,r.desiredFace=c.face,r.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911"}else{let n=rs();r.tx=n.x,r.ty=n.y,r.desiredFace=null,r.statusText="\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911"}r.state="walk",r.timer=4+Math.random()*4}function ls(r){let l=Array.isArray(r)?r:[],n=new Map(l.map(m=>[m.userId,m]));for(let m=U.length-1;m>=0;m--){let b=U[m];if(!n.has(b.userId)){if(b.state==="leaving")continue;Se(b),b.commanded=!1,b.state="leaving",b.tx=_,b.ty=C,b.desiredFace=null,b.timer=20,b.id===K&&fe(null)}}let c=new Set(U.filter(m=>m.state!=="leaving").map(m=>m.userId));for(let m of l){if(c.has(m.userId))continue;let b=gi(m);U.push(b),c.add(m.userId)}let p=new Map(U.filter(m=>m.state!=="leaving").map(m=>[m.userId,m]));for(let[m,b]of n){let v=p.get(m);if(!v)continue;let S=v.ruleType!==b.ruleType;v.ruleType=b.ruleType;let k=v.tableId!==b.tableId;v.tableId=b.tableId,(k||S)&&v.state!=="leaving"&&!v.commanded&&ze(v),v.options=b.options,v.isSpectator=b.isSpectator;let R=b.userName||b.userId||"";v.name!==R&&(v.name=R,v.tagEl.textContent=Be(R),v.id===K&&(B.textContent=Be(R)))}}let I={x:i/2,y:y-28,tx:i/2,ty:y-28,dir:"right",speed:16,state:"walk",timer:3,animTime:0};function ft(){let r=Math.random();if(r<.45){I.state="nap",I.timer=6+Math.random()*8;return}if(r<.6){I.state="idle",I.timer=2+Math.random()*2.5;return}let l=rs();I.tx=l.x,I.ty=l.y,I.state="walk",I.timer=4+Math.random()*5}function bi(r){if(I.timer-=r,I.state==="walk"){let l=I.tx-I.x,n=I.ty-I.y,c=Math.hypot(l,n);if(c<2.5||I.timer<=0)ft();else{let p=l/c*I.speed*r,m=n/c*I.speed*r;Math.abs(l)>.1&&(I.dir=l>0?"right":"left"),q(I.x+p,I.y,3)?I.timer-=.4:I.x+=p,q(I.x,I.y+m,3)?I.timer-=.4:I.y+=m,I.animTime+=r*8}}else I.animTime+=r*2.5,I.timer<=0&&ft()}ft();function fe(r){if(!r){K=null,z="",Y.hidden=!0,Q.hidden=!1,H.classList.remove("visible");return}K=r.id,Y.hidden=!0,Q.hidden=!1,B.textContent=Be(r.name);let l=(r.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":r.statusText)+(r.ruleType?" "+Ot(r.origin,r.ruleType,"",r.options).emoji:"");z=l,Q.textContent=l,H.classList.add("visible")}e.__sync=ls,Array.isArray(s?.users)&&s.users.length>0&&ls(s.users);let cs=()=>fe(null);we.addEventListener("click",cs);function yi(r){bi(r);for(let l=0;l<U.length;l++){let n=U[l];if(n.timer-=r,n.state==="walk"||n.state==="to_stool"||n.state==="leaving"){let c=n.tx-n.x,p=n.ty-n.y,m=Math.hypot(c,p);if(n.state==="leaving"&&(m<3||n.timer<=0)){Se(n),U.splice(l,1),l--,n.tagEl&&n.tagEl.parentNode&&n.tagEl.parentNode.removeChild(n.tagEl),n.id===K&&fe(null);continue}if(m<2.5||n.timer<=0)n.state==="to_stool"&&n.targetStool?m<5?(n.x=n.targetStool.x,n.y=n.targetStool.y,n.dir=n.targetStool.face,n.state="eating",n.statusText=Math.random()<.5?"\uAD6D\uC218 \uBA39\uB294 \uC911":"\uB77C\uBA74 \uD6C4\uB8E8\uB8E9",n.timer=6+Math.random()*7):(Se(n),n.state="idle",n.timer=1+Math.random()*2):(n.state="idle",n.timer=1.6+Math.random()*3.8,n.desiredFace&&(n.dir=n.desiredFace));else{let b=c/m*n.speed*r,v=p/m*n.speed*r;Math.abs(c)>Math.abs(p)?n.dir=c>0?"right":"left":n.dir=p>0?"down":"up";let S=n.state==="to_stool"?4:6;if(n.commanded||n.state==="leaving"){let k=!1;q(n.x+b,n.y,S)||(n.x+=b,k=!0),q(n.x,n.y+v,S)||(n.y+=v,k=!0),k?n.animTime+=r*7:n.timer=0}else{let k=n.speed*r,R=!q(n.x+b,n.y,S),M=!q(n.x,n.y+v,S),P=R?b:0,ee=M?v:0;if(!M){let ne=as(n.x,n.y+v,S);if(ne){let _e=n.tx<ne.x+ne.w/2?-1:1;q(n.x+_e*k,n.y,S)||(P=_e*k)}}if(!R){let ne=as(n.x+b,n.y,S);if(ne){let _e=n.ty<ne.y+ne.h/2?-1:1;q(n.x,n.y+_e*k,S)||(ee=_e*k)}}n.x+=P,n.y+=ee,P===0&&ee===0&&(n.timer-=.5),n.animTime+=r*7}}}else n.state==="eating"&&(n.animTime+=r*4.5),n.timer<=0&&ze(n);if(n.id===K){let c=(n.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":n.statusText)+(n.ruleType?" "+Ot(n.origin,n.ruleType,"",n.options).emoji:"");c!==z&&(z=c,Q.textContent=c)}}}function vi(r){let l=Math.round(r.x),n=Math.round(r.y);h.fillStyle="rgba(0,0,0,0.34)",h.fillRect(l-5,n-1,10,4),h.fillStyle="#2b190f",h.fillRect(l-3,n-4,2,5),h.fillRect(l+1,n-4,2,5),h.fillRect(l-1,n-2,2,3),h.fillStyle="#6e3428",h.fillRect(l-5,n-7,10,4),h.fillStyle="#994b3b",h.fillRect(l-4,n-8,8,4),h.fillStyle="#c2745b",h.fillRect(l-3,n-8,6,1)}function xi(r,l){let n=Math.round(r.bowlX),c=Math.round(r.bowlY);h.fillStyle="rgba(0,0,0,0.32)",h.fillRect(n-3,c+1,7,2),h.fillStyle="#b83b32",h.fillRect(n-4,c-2,8,3),h.fillStyle="#8a2720",h.fillRect(n-3,c+1,6,1),h.fillStyle="#f2ebd9",h.fillRect(n-4,c-3,8,1),h.fillStyle="#d99d43",h.fillRect(n-3,c-3,6,1),h.fillStyle="#f0d378",h.fillRect(n-2,c-3,3,1),h.fillStyle="#5c9e47",h.fillRect(n+1,c-3,1,1),h.fillStyle="#e3cca1",h.fillRect(n+1,c-4,4,1),h.fillRect(n+2,c-5,3,1);let p=(l*1.8+r.steamOffset)%3,m=Math.round(c-5-p*2.2),b=n-1+Math.round(Math.sin(l*3+r.steamOffset)),v=Math.max(0,.55-p*.18);h.fillStyle=`rgba(255, 250, 240, ${v.toFixed(2)})`,h.fillRect(b,m,1,2),p>.8&&h.fillRect(b+2,m+1,1,1)}function wi(r){let l=Math.round(r.x),n=Math.round(r.y),c=r.w,p=r.h;h.fillStyle="rgba(0, 0, 0, 0.38)",h.fillRect(l+2,n+p-1,c-4,7),h.fillStyle="#2b190f",h.fillRect(l+6,n+p-2,7,6),h.fillRect(l+c-13,n+p-2,7,6),h.fillStyle="#4d2c1b",h.fillRect(l,n,c,p),h.fillStyle="#7a492e",h.fillRect(l+1,n+1,c-2,3),h.fillStyle="#663c24",h.fillRect(l+1,n+1,3,p-2),h.fillStyle="#331c10",h.fillRect(l,n+p-4,c,4);let m=l+6,b=n+6,v=c-12,S=p-12;h.fillStyle=r.felt,h.fillRect(m,b,v,S),h.fillStyle=r.feltDark,h.fillRect(m,b,v,2),h.fillRect(m,b,2,S),h.fillStyle="rgba(255,255,255,0.14)",h.fillRect(m+14,b+2,1,S-4),r.sagu||[[m-2,b-2],[m+v/2-2,b-3],[m+v-3,b-2],[m-2,b+S-3],[m+v/2-2,b+S-2],[m+v-3,b+S-3]].forEach(([R,M])=>{h.fillStyle="#1b452d",h.fillRect(R-1,M-1,7,7),h.fillStyle="#120c09",h.fillRect(R,M,5,5)});for(let k=0;k<r.balls.length;k++){let R=r.balls[k],M=Math.round(r.innerX+R.rx),P=Math.round(r.innerY+R.ry);h.fillStyle="rgba(0,0,0,0.35)",h.fillRect(M,P+1,3,2),h.fillStyle=R.c,h.fillRect(M,P,3,2),h.fillStyle="rgba(255,255,255,0.5)",h.fillRect(M,P,1,1)}}function Si(r){let l=Math.round(r.x),n=Math.round(r.y);h.fillStyle="rgba(0, 0, 0, 0.34)",h.fillRect(l-3,n+2,3,r.h-2),h.fillStyle="#382114",h.fillRect(l,n,r.w,r.h),h.fillStyle="#91633e",h.fillRect(l,n,r.w,10),h.fillStyle="#b38156",h.fillRect(l+1,n+1,r.w-2,2),h.fillStyle="#6b472b",h.fillRect(l,n+9,r.w,1),h.fillStyle="#4e3221";for(let c=l+4;c<l+r.w-4;c+=18)h.fillRect(c,n+12,14,r.h-14);h.fillStyle="#26150c",h.fillRect(l,n+r.h-2,r.w,2),h.fillStyle="#2b2528",h.fillRect(l+6,n+2,11,6),h.fillStyle="#8ab4c9",h.fillRect(l+8,n+3,7,2),h.fillStyle="#1c2024",h.fillRect(l+23,n+3,5,5),h.fillStyle="#5cb85c",h.fillRect(l+24,n+4,3,2),h.fillStyle="#42678a",h.fillRect(l+r.w-15,n+3,10,5),h.fillStyle="#e8dfc8",h.fillRect(l+r.w-14,n+4,8,3)}let Z={name:"",canvas:null,w:0,h:0};function _i(r){let l="bold 10px 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";if(Z.name!==r){h.font=l;let b=Math.ceil(h.measureText(r).width)+4,v=13,S=document.createElement("canvas");S.width=b,S.height=v;let k=S.getContext("2d");k.font=l,k.textBaseline="middle",k.fillStyle="#bfb28f",k.fillText(r,2,v/2+1);let R=k.getImageData(0,0,b,v),M=R.data;for(let P=0;P<M.length;P+=4)M[P+3]>100?(M[P]=191,M[P+1]=178,M[P+2]=143,M[P+3]=255):M[P+3]=0;k.putImageData(R,0,0),Z.name=r,Z.canvas=S,Z.w=b,Z.h=v}let n=Z.w+8,c=Z.h+6,p=17,m=11;h.fillStyle="rgba(0, 0, 0, 0.45)",h.fillRect(p+2,m+2,n,c),h.fillStyle="#2a1c13",h.fillRect(p,m,n,c),h.fillStyle="#8a6240",h.fillRect(p,m,n,1),h.fillRect(p,m+c-1,n,1),h.fillRect(p,m,1,c),h.fillRect(p+n-1,m,1,c),h.fillStyle="#4e3221",h.fillRect(p+1,m+1,n-2,1),h.drawImage(Z.canvas,p+4,m+3)}function Ci(r){let l=Math.round(I.x),n=Math.round(I.y),c=I.dir==="right",p=I.state==="walk",m=I.state==="nap",b=Math.round(Math.sin(r*5)*1);if(h.fillStyle="rgba(0,0,0,0.32)",h.fillRect(l-5,n-1,10,2),m){h.fillStyle="#d98236",h.fillRect(l-4,n-4,8,4),h.fillStyle="#a85a1e",h.fillRect(l-3,n-4,2,1),h.fillRect(l+1,n-4,2,1),h.fillStyle="#f4e1c1",h.fillRect(l-1,n-2,3,1),h.fillStyle="#d98236",h.fillRect(l+(c?2:-4),n-5,1,1),h.fillRect(l+(c?4:-2),n-5,1,1);let v=Math.floor(r*1.5)%3;h.fillStyle="rgba(255,255,255,0.7)",h.fillRect(l+3,n-8-v*2,2,1),h.fillRect(l+5,n-9-v*2,1,1)}else{h.fillStyle="#c46e27";let v=c?l-5:l+4;h.fillRect(v,n-4+b,1,3),h.fillRect(v+(c?-1:1),n-5+b,1,2);let S=p&&Math.floor(I.animTime)%2===1?1:0;h.fillStyle="#f4e1c1",h.fillRect(l-3,n-2+S,1,2),h.fillRect(l+2,n-2-S,1,2),h.fillStyle="#d98236",h.fillRect(l-4,n-5,8,3),h.fillStyle="#a85a1e",h.fillRect(l-2,n-5,1,2),h.fillRect(l+1,n-5,1,2);let k=c?l+1:l-5;h.fillStyle="#d98236",h.fillRect(k,n-7,4,3),h.fillRect(k,n-8,1,1),h.fillRect(k+3,n-8,1,1),h.fillStyle="#1c1614",h.fillRect(c?k+3:k,n-6,1,1)}}function ki(r,l){let n=Math.round(r.x),c=Math.round(r.y),p=r.state==="walk"||r.state==="to_stool",m=r.state==="eating",b=p?Math.floor(r.animTime)%2:0,v=p&&b===1?-1:0,S=m&&Math.sin(r.animTime*2)>.25?1:0;h.fillStyle="rgba(0, 0, 0, 0.35)",h.fillRect(n-4,c-1,8,m?2:3),h.fillStyle=r.pants,m?h.fillRect(n-3,c-3,6,2):p&&b===1?(h.fillRect(n-3,c-3,2,3),h.fillRect(n+1,c-2,2,2)):(h.fillRect(n-3,c-2,2,2),h.fillRect(n+1,c-2,2,2));let k=m?-2:0;h.fillStyle=r.shirt,h.fillRect(n-4,c-8+v+k,8,6),h.fillStyle="rgba(0,0,0,0.22)",h.fillRect(n-4,c-3+v+k,8,1),h.fillRect(n-4,c-8+v+k,1,5),h.fillRect(n+3,c-8+v+k,1,5),h.fillStyle=r.skin,h.fillRect(n-4,c-14+v+k+S,8,6),h.fillStyle=r.hair;let R=c-15+v+k+S;if(r.dir==="up"?h.fillRect(n-4,R,8,6):r.dir==="down"?(h.fillRect(n-4,R,8,3),h.fillRect(n-4,R+3,1,2),h.fillRect(n+3,R+3,1,2),h.fillStyle="#1c1614",h.fillRect(n-2,R+4,1,2),h.fillRect(n+1,R+4,1,2)):r.dir==="left"?(h.fillRect(n-4,R,8,3),h.fillRect(n+1,R+3,3,4),h.fillStyle="#1c1614",h.fillRect(n-3,R+4,1,2)):(h.fillRect(n-4,R,8,3),h.fillRect(n-4,R+3,3,4),h.fillStyle="#1c1614",h.fillRect(n+2,R+4,1,2)),r.id===K){let P=Math.round(Math.sin(l*6)*1.5),ee=c-21+k+P;h.fillStyle="#18100c",h.fillRect(n-3,ee-2,6,4),h.fillStyle="#f2c94c",h.fillRect(n-2,ee-2,4,2),h.fillRect(n-1,ee,2,1),h.fillRect(n,ee+1,1,1)}}let G=[];function Ii(r){for(let l=0;l<U.length;l++){let n=U[l],c=n.id===K,p=n.state==="eating"?-2:0,m=c?n.y-24+p+Math.sin(r*6)*1.5:n.y-18+p,b=n.x/i*gt,v=m/o*ds,S=!!(s?.myId&&n.userId===s.myId);n.tagEl.style.display=n.tagEl.textContent?"block":"none",n.tagEl.className=S?c?"npc-tag me selected":"npc-tag me":c?"npc-tag selected":"npc-tag",n.tagEl.style.transform=`translate3d(${b.toFixed(1)}px, ${v.toFixed(1)}px, 0) translate(-50%, -100%)`}}function Ei(r){h.drawImage(Oe,0,0),e.club&&_i(e.club),G.length=0;for(let l=0;l<pt.length;l++){let n=pt[l];G.push({sortY:n.y-1,type:"stool",obj:n}),G.push({sortY:n.bowlY+220,type:"bowl",obj:n})}for(let l=0;l<L.length;l++){let n=L[l];G.push({sortY:n.y+n.h-2,type:"table",obj:n})}G.push({sortY:ie.y+ie.h,type:"desk",obj:ie});for(let l=0;l<U.length;l++){let n=U[l];G.push({sortY:n.y,type:"avatar",obj:n})}G.push({sortY:I.y,type:"cat",obj:I}),G.sort((l,n)=>l.sortY-n.sortY);for(let l=0;l<G.length;l++){let n=G[l];n.type==="stool"?vi(n.obj):n.type==="bowl"?xi(n.obj,r):n.type==="table"?wi(n.obj):n.type==="desk"?Si(n.obj):n.type==="cat"?Ci(r):ki(n.obj,r)}h.save(),h.globalCompositeOperation="screen",h.drawImage(Ue,0,0),h.restore(),Ii(r),Ti()}let mt=new Map;function Ti(){for(let r=0;r<L.length;r++){let l=L[r],n=!!us(l),c=mt.get(l.id);if(n&&!c&&(c=document.createElement("div"),c.className="table-light",E.appendChild(c),mt.set(l.id,c)),!n){c&&(c.remove(),mt.delete(l.id));continue}let p=l.w*gt/i;c.style.left=`${((l.x+l.w/2)/i*100).toFixed(2)}%`,c.style.top=`${((l.y+l.h/2)/o*100).toFixed(2)}%`,c.style.width=`${p.toFixed(1)}px`,c.style.height=`${p.toFixed(1)}px`}}let hs=t.getElementById("viewport"),gt=i,ds=o;function De(){let r=hs.clientWidth||e.clientWidth||window.innerWidth,l;if(e.hasAttribute("fill"))l=hs.clientHeight||e.clientHeight;else{let m=e.getBoundingClientRect().top,b=parseFloat(getComputedStyle(document.body).paddingBottom)||0;l=Math.max(0,window.innerHeight-m-b)}let n=Math.min(r/i,l/o),c=Math.floor(i*n),p=Math.floor(o*n);gt=c,ds=p,w.width=i,w.height=o,w.style.width=`${c}px`,w.style.height=`${p}px`,j.style.width=`${c}px`,j.style.height=`${p}px`,E.style.width=`${c}px`,E.style.height=`${p}px`,h.imageSmoothingEnabled=!1}let ps=new ResizeObserver(De);ps.observe(e),window.addEventListener("resize",De),De();function $i(r,l){let n=w.getBoundingClientRect(),c=(r-n.left)/n.width*i,p=(l-n.top)/n.height*o,m=null,b=14;for(let S=0;S<U.length;S++){let k=U[S],R=c-k.x,M=p-(k.y-7),P=Math.hypot(R,M);P<b&&(b=P,m=k)}if(m){fe(m);return}let v=L.find(S=>c>=S.x&&c<=S.x+S.w&&p>=S.y&&p<=S.y+S.h);if(v){let S=us(v);if(S){s.dispatchEvent(new CustomEvent("spectate",{detail:S,bubbles:!0,composed:!0}));return}fe(null),K=null,B.textContent="\uB85C\uBE44",Q.hidden=!0,Y.hidden=!1,H.classList.add("visible");return}fe(null),Ri(c,p)}function us(r){let l=s?.myId,n=s?.state?.currentMatch?.tableId,c=new Map;for(let p of U)!p.tableId||p.state==="leaving"||p.tableId===n||os(String(p.tableId))%L.length===r.id&&(c.has(p.tableId)||c.set(p.tableId,[]),c.get(p.tableId).push(p));for(let[p,m]of c){if(m.length<=1)continue;let b=m.find(v=>!v.isSpectator&&v.userId!==l);if(b)return{tableId:p,ruleType:b.ruleType,options:b.options}}return null}function Ri(r,l){let n=s?.myId,c=U.find(p=>p.userId===n);c&&(Se(c),c.commanded=!0,c.tx=Math.min(u-8,Math.max(f+8,r)),c.ty=Math.min(y-6,Math.max(d+8,l)),c.desiredFace=null,c.state="walk",c.timer=60)}let fs=r=>{r.preventDefault(),$i(r.clientX,r.clientY)};w.addEventListener("pointerdown",fs);let bt=0,yt=0,ms=!1;function gs(r){if(ms)return;let l=Math.min((r-bt)/1e3||.016,.05);bt=r,yi(l),Ei(r/1e3),yt=requestAnimationFrame(gs)}return bt=performance.now(),yt=requestAnimationFrame(gs),()=>{ms=!0,cancelAnimationFrame(yt),ps.disconnect(),window.removeEventListener("resize",De),w.removeEventListener("pointerdown",fs),we.removeEventListener("click",cs)}}};customElements.define("snes-hall",ns);Pe("map");Js();function On({ruleType:a="threecushion",raceTo:e,opponent:t=!1,club:s,emoji:i,tableSize:o}={}){let d={...T.getCustom(),emoji:i||"\u{1F1EF}\u{1F1F5}"},f={raceTo:e,club:s};return o&&(f.tableSize=o),t?Xs({tableId:"bot-"+Math.random().toString(36).slice(2,4),userId:T.clientId,userName:T.userName,ruleType:a,isFirst:!0,options:f,bot:"TheFarJaw",lod:T.lod,flip:T.flip,custom:d}):Vs({ruletype:a,options:f},T.clientId,T.userName,T.lod,T.flip,d)}window.mapGameUrl=On;})();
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
