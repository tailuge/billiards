"use strict";(()=>{var Ze=globalThis,et=Ze.ShadowRoot&&(Ze.ShadyCSS===void 0||Ze.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Mt=Symbol(),Ws=new WeakMap,Le=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==Mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(et&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=Ws.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&Ws.set(t,e))}return e}toString(){return this.cssText}},Gs=o=>new Le(typeof o=="string"?o:o+"",void 0,Mt),A=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((s,i,c)=>s+(h=>{if(h._$cssResult$===!0)return h.cssText;if(typeof h=="number")return h;throw Error("Value passed to 'css' function must be a 'css' function result: "+h+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[c+1],o[0]);return new Le(t,o,Mt)},Js=(o,e)=>{if(et)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=Ze.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,o.appendChild(s)}},Lt=et?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return Gs(t)})(o):o;var{is:mn,defineProperty:gn,getOwnPropertyDescriptor:bn,getOwnPropertyNames:yn,getOwnPropertySymbols:vn,getPrototypeOf:wn}=Object,tt=globalThis,Ks=tt.trustedTypes,xn=Ks?Ks.emptyScript:"",Sn=tt.reactiveElementPolyfillSupport,Pe=(o,e)=>o,Pt={toAttribute(o,e){switch(e){case Boolean:o=o?xn:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Vs=(o,e)=>!mn(o,e),qs={attribute:!0,type:String,converter:Pt,reflect:!1,useDefault:!1,hasChanged:Vs};Symbol.metadata??=Symbol("metadata"),tt.litPropertyMetadata??=new WeakMap;var ee=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=qs){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&gn(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:c}=bn(this.prototype,e)??{get(){return this[t]},set(h){this[t]=h}};return{get:i,set(h){let f=i?.call(this);c?.call(this,h),this.requestUpdate(e,f,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??qs}static _$Ei(){if(this.hasOwnProperty(Pe("elementProperties")))return;let e=wn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Pe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Pe("properties"))){let t=this.properties,s=[...yn(t),...vn(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(Lt(i))}else e!==void 0&&t.push(Lt(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Js(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let c=(s.converter?.toAttribute!==void 0?s.converter:Pt).toAttribute(t,s.type);this._$Em=e,c==null?this.removeAttribute(i):this.setAttribute(i,c),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let c=s.getPropertyOptions(i),h=typeof c.converter=="function"?{fromAttribute:c.converter}:c.converter?.fromAttribute!==void 0?c.converter:Pt;this._$Em=i;let f=h.fromAttribute(t,c.type);this[i]=f??this._$Ej?.get(i)??f,this._$Em=null}}requestUpdate(e,t,s,i=!1,c){if(e!==void 0){let h=this.constructor;if(i===!1&&(c=this[e]),s??=h.getPropertyOptions(e),!((s.hasChanged??Vs)(c,t)||s.useDefault&&s.reflect&&c===this._$Ej?.get(e)&&!this.hasAttribute(h._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:c},h){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,h??t??this[e]),c!==!0||h!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,c]of this._$Ep)this[i]=c;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,c]of s){let{wrapped:h}=c,f=this[i];h!==!0||this._$AL.has(i)||f===void 0||this.C(i,void 0,c,f)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[Pe("elementProperties")]=new Map,ee[Pe("finalized")]=new Map,Sn?.({ReactiveElement:ee}),(tt.reactiveElementVersions??=[]).push("2.1.2");var Dt=globalThis,Xs=o=>o,st=Dt.trustedTypes,Qs=st?st.createPolicy("lit-html",{createHTML:o=>o}):void 0,ni="$lit$",oe=`lit$${Math.random().toFixed(9).slice(2)}$`,ai="?"+oe,Cn=`<${ai}>`,fe=document,Oe=()=>fe.createComment(""),Ue=o=>o===null||typeof o!="object"&&typeof o!="function",Ft=Array.isArray,kn=o=>Ft(o)||typeof o?.[Symbol.iterator]=="function",Nt=`[ 	
\f\r]`,Ne=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zs=/-->/g,ei=/>/g,pe=RegExp(`>|${Nt}(?:([^\\s"'>=/]+)(${Nt}*=${Nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ti=/'/g,si=/"/g,oi=/^(?:script|style|textarea|title)$/i,Ht=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),S=Ht(1),Ia=Ht(2),Ta=Ht(3),me=Symbol.for("lit-noChange"),U=Symbol.for("lit-nothing"),ii=new WeakMap,ue=fe.createTreeWalker(fe,129);function ri(o,e){if(!Ft(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qs!==void 0?Qs.createHTML(e):e}var _n=(o,e)=>{let t=o.length-1,s=[],i,c=e===2?"<svg>":e===3?"<math>":"",h=Ne;for(let f=0;f<t;f++){let u=o[f],w,C,k=-1,x=0;for(;x<u.length&&(h.lastIndex=x,C=h.exec(u),C!==null);)x=h.lastIndex,h===Ne?C[1]==="!--"?h=Zs:C[1]!==void 0?h=ei:C[2]!==void 0?(oi.test(C[2])&&(i=RegExp("</"+C[2],"g")),h=pe):C[3]!==void 0&&(h=pe):h===pe?C[0]===">"?(h=i??Ne,k=-1):C[1]===void 0?k=-2:(k=h.lastIndex-C[2].length,w=C[1],h=C[3]===void 0?pe:C[3]==='"'?si:ti):h===si||h===ti?h=pe:h===Zs||h===ei?h=Ne:(h=pe,i=void 0);let d=h===pe&&o[f+1].startsWith("/>")?" ":"";c+=h===Ne?u+Cn:k>=0?(s.push(w),u.slice(0,k)+ni+u.slice(k)+oe+d):u+oe+(k===-2?f:d)}return[ri(o,c+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},je=class o{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let c=0,h=0,f=e.length-1,u=this.parts,[w,C]=_n(e,t);if(this.el=o.createElement(w,s),ue.currentNode=this.el.content,t===2||t===3){let k=this.el.content.firstChild;k.replaceWith(...k.childNodes)}for(;(i=ue.nextNode())!==null&&u.length<f;){if(i.nodeType===1){if(i.hasAttributes())for(let k of i.getAttributeNames())if(k.endsWith(ni)){let x=C[h++],d=i.getAttribute(k).split(oe),B=/([.?@])?(.*)/.exec(x);u.push({type:1,index:c,name:B[2],strings:d,ctor:B[1]==="."?Ut:B[1]==="?"?jt:B[1]==="@"?Bt:_e}),i.removeAttribute(k)}else k.startsWith(oe)&&(u.push({type:6,index:c}),i.removeAttribute(k));if(oi.test(i.tagName)){let k=i.textContent.split(oe),x=k.length-1;if(x>0){i.textContent=st?st.emptyScript:"";for(let d=0;d<x;d++)i.append(k[d],Oe()),ue.nextNode(),u.push({type:2,index:++c});i.append(k[x],Oe())}}}else if(i.nodeType===8)if(i.data===ai)u.push({type:2,index:c});else{let k=-1;for(;(k=i.data.indexOf(oe,k+1))!==-1;)u.push({type:7,index:c}),k+=oe.length-1}c++}}static createElement(e,t){let s=fe.createElement("template");return s.innerHTML=e,s}};function ke(o,e,t=o,s){if(e===me)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,c=Ue(e)?void 0:e._$litDirective$;return i?.constructor!==c&&(i?._$AO?.(!1),c===void 0?i=void 0:(i=new c(o),i._$AT(o,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=ke(o,i._$AS(o,e.values),i,s)),e}var Ot=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??fe).importNode(t,!0);ue.currentNode=i;let c=ue.nextNode(),h=0,f=0,u=s[0];for(;u!==void 0;){if(h===u.index){let w;u.type===2?w=new Be(c,c.nextSibling,this,e):u.type===1?w=new u.ctor(c,u.name,u.strings,this,e):u.type===6&&(w=new zt(c,this,e)),this._$AV.push(w),u=s[++f]}h!==u?.index&&(c=ue.nextNode(),h++)}return ue.currentNode=fe,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},Be=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=U,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ke(this,e,t),Ue(e)?e===U||e==null||e===""?(this._$AH!==U&&this._$AR(),this._$AH=U):e!==this._$AH&&e!==me&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):kn(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==U&&Ue(this._$AH)?this._$AA.nextSibling.data=e:this.T(fe.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=je.createElement(ri(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let c=new Ot(i,this),h=c.u(this.options);c.p(t),this.T(h),this._$AH=c}}_$AC(e){let t=ii.get(e.strings);return t===void 0&&ii.set(e.strings,t=new je(e)),t}k(e){Ft(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let c of e)i===t.length?t.push(s=new o(this.O(Oe()),this.O(Oe()),this,this.options)):s=t[i],s._$AI(c),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=Xs(e).nextSibling;Xs(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},_e=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,c){this.type=1,this._$AH=U,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=c,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=U}_$AI(e,t=this,s,i){let c=this.strings,h=!1;if(c===void 0)e=ke(this,e,t,0),h=!Ue(e)||e!==this._$AH&&e!==me,h&&(this._$AH=e);else{let f=e,u,w;for(e=c[0],u=0;u<c.length-1;u++)w=ke(this,f[s+u],t,u),w===me&&(w=this._$AH[u]),h||=!Ue(w)||w!==this._$AH[u],w===U?e=U:e!==U&&(e+=(w??"")+c[u+1]),this._$AH[u]=w}h&&!i&&this.j(e)}j(e){e===U?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ut=class extends _e{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===U?void 0:e}},jt=class extends _e{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==U)}},Bt=class extends _e{constructor(e,t,s,i,c){super(e,t,s,i,c),this.type=5}_$AI(e,t=this){if((e=ke(this,e,t,0)??U)===me)return;let s=this._$AH,i=e===U&&s!==U||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,c=e!==U&&(s===U||i);i&&this.element.removeEventListener(this.name,this,s),c&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},zt=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){ke(this,e)}};var En=Dt.litHtmlPolyfillSupport;En?.(je,Be),(Dt.litHtmlVersions??=[]).push("3.3.2");var li=(o,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let c=t?.renderBefore??null;s._$litPart$=i=new Be(e.insertBefore(Oe(),c),c,void 0,t??{})}return i._$AI(o),i};var Yt=globalThis,j=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=li(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return me}};j._$litElement$=!0,j.finalized=!0,Yt.litElementHydrateSupport?.({LitElement:j});var In=Yt.litElementPolyfillSupport;In?.({LitElement:j});(Yt.litElementVersions??=[]).push("4.2.2");var ge=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),Ee=o=>new Map([...o].map(([e,t])=>[t,e])),ci=new Map([["messageType","m"],["type","t"],["ruleType","r"],["tableId","T"],["arenaId","A"],["options","o"],["custom","z"],["seek","s"],["isSpectator","S"],["isLeaving","L"],["nextTurnId","w"],["text","b"],["senderId","u"],["data","D"]]),Tn=Ee(ci),$n=new Map([["userId","u"],["challengerId","u"],["senderId","u"],["userName","n"],["challengerName","n"],["challengeeId","e"],["opponentId","e"],["recipientId","e"]]),Rn=new Map([["presence",new Map([["u","userId"],["n","userName"],["e","opponentId"]])],["challenge",new Map([["u","challengerId"],["n","challengerName"],["e","challengeeId"]])],["chat",new Map([["u","senderId"],["e","recipientId"]])]]),di=new Map([["presence","p"],["challenge","c"],["chat","m"]]),An=Ee(di),hi=new Map([["presence",new Map([["join","j"],["heartbeat","h"],["leave","l"]])],["challenge",new Map([["offer","o"],["accept","a"],["decline","d"],["cancel","x"]])]]),Mn=new Map([...hi].map(([o,e])=>[o,Ee(e)])),Wt=new Map([["sagu-eat","E"]]),pi=Ee(Wt),ui=new Map([["ts","t"],["msgId","i"],["ua","u"],["origin","o"],["country","c"],["city","y"],["version","v"]]),Ln=Ee(ui),fi=new Map([["tableId","T"],["ruleType","r"]]),Pn=Ee(fi);function Nn(o,e){return Object.fromEntries(Object.entries(o).map(([t,s])=>[e.get(t)??t,s]))}function mi(o,e){return ge(o)?Nn(o,e):o}function it(o,e){return typeof o=="string"?e.get(o)??o:o}function On(o){return ge(o)?Object.fromEntries(Object.entries(o).map(([e,t])=>{let s=fi.get(e)??e;return[s,s==="r"?it(t,Wt):t]})):o}function Un(o){return ge(o)?Object.fromEntries(Object.entries(o).map(([e,t])=>{let s=e==="r"?it(t,pi):t;return[Pn.get(e)??e,s]})):o}function Gt(o){let e=typeof o.messageType=="string"?o.messageType:void 0,t=e!==void 0?hi.get(e):void 0,s=Object.fromEntries(Object.entries(o).map(([i,c])=>{let h=$n.get(i)??ci.get(i)??i,f=c;return i==="meta"?f=mi(c,ui):i==="seek"?f=On(c):i==="messageType"?f=di.get(c)??c:i==="type"?f=t?.get(c)??c:i==="ruleType"&&(f=it(c,Wt)),[h,f]}));return JSON.stringify(s)}function nt(o){if(!ge(o))return o;let e=o.m,t=typeof e=="string"?An.get(e)??e:o.messageType,s=typeof t=="string"?Rn.get(t):void 0,i=typeof t=="string"?Mn.get(t):void 0;return Object.fromEntries(Object.entries(o).map(([c,h])=>{let f=s?.get(c)??Tn.get(c)??c,u=h;return c==="meta"?u=mi(h,Ln):c==="s"?u=Un(h):c==="m"?u=typeof e=="string"?t:h:c==="t"?u=i?.get(h)??h:c==="r"&&(u=it(h,pi)),[f,u]}))}function jn(o){let e=/^(\d+):(\d+)$/.exec(o);if(e)return Number(e[1])*1e3+Number(e[2])*10}function Jt(o,e=!1,t){let s;try{s=JSON.parse(o)}catch{return o}if(!ge(s))return o;e&&s.m===void 0&&s.messageType===void 0&&(s={...s,messageType:"presence"});let i=nt(s);if(t!==void 0&&ge(i)&&ge(i.meta)){let c=jn(t);c!==void 0&&i.meta.ts===void 0&&(i={...i,meta:{...i.meta,ts:c}})}return JSON.stringify(i)}var Ie={PRESENCE_PUBLISH:"/publish/presence/lobby",PRESENCE_SUBSCRIBE:"/subscribe/presence/lobby",TABLE_PUBLISH:o=>`/publish/table/${o}`,TABLE_SUBSCRIBE:o=>`/subscribe/table/${o}`},gi="ws+meta.nchan";function Bn(o,e){return{messageType:"presence",type:"join",userId:o,userName:e,tableId:"",arenaId:"",ruleType:"",options:{},meta:{ts:Date.now()}}}function zn(o){let e=[];for(let t=0;t+1<o.length;t+=2)e.push(Bn(String(o[t+1]),String(o[t]??"")));return e}var at=class{constructor(e,t){this._recordedMessages=[];if(this.slimPresence=t?.slimPresence??!1,this.server=e.replace(/\/$/,""),!this.server.includes("://"))if(typeof window<"u"){let s=window.location.protocol;this.server=`${s}//${this.server}`}else this.server=`http://${this.server}`}setVersion(e){this.version=e}getWsUrl(e){return this.server.replace(/^http/,"ws")+e}getHttpUrl(e){return this.server+e}async publish(e,t,s={}){let i=this.getHttpUrl(e);this.version&&(t.meta={...t.meta,version:this.version});let c=Gt(t),h=new AbortController,f=setTimeout(()=>h.abort(),2e4),u;try{u=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:c,keepalive:s.keepalive,signal:h.signal})}finally{clearTimeout(f)}if(!u.ok)throw new Error(`Publish failed: ${u.status}`)}record(e,t){this._recordedMessages.push({raw:e,id:t})}get recordedMessages(){return this._recordedMessages.map(({raw:e,id:t})=>Jt(e,!1,t))}async publishPresence(e,t){return this.publish(Ie.PRESENCE_PUBLISH,{...e,messageType:"presence"},t)}async publishPresenceHeartbeat(e){let t=Gt({...e,messageType:"presence"}),s=new AbortController,i=setTimeout(()=>s.abort(),2e4),c;try{c=await fetch(this.getHttpUrl("/api/presence/heartbeat"),{method:"POST",headers:{"Content-Type":"application/json"},body:t,signal:s.signal})}finally{clearTimeout(i)}if(!c.ok)throw new Error(`Presence heartbeat failed: ${c.status}`)}async publishChallenge(e,t){return this.publish(Ie.PRESENCE_PUBLISH,{...e,messageType:"challenge"},t)}async publishChat(e,t){return this.publish(Ie.PRESENCE_PUBLISH,{...e,messageType:"chat"},t)}async publishTable(e,t,s,i){return this.publish(Ie.TABLE_PUBLISH(e),{...t,senderId:s},i)}async fetchPresenceSnapshot(e){let t=new AbortController,s=setTimeout(()=>t.abort(),3e3);try{let i=[];e&&i.push(`uid=${encodeURIComponent(e)}`),this.slimPresence&&i.push("s=1");let c=i.length>0?`?${i.join("&")}`:"",h=await fetch(this.getHttpUrl(`/api/online/presence${c}`),{cache:"no-store",signal:t.signal});if(!h.ok)throw new Error(`Snapshot failed: ${h.status}`);let f=await h.json();return{users:Array.isArray(f.names)?zn(f.names):f.users.map(nt),challenges:(f.challenges??[]).map(nt)}}finally{clearTimeout(s)}}subscribePresence(e,t){let s=`uid=${encodeURIComponent(e)}`,i=typeof document<"u"?document.referrer:"";i&&(s+=`&ref=${encodeURIComponent(i.split(/[?#]/)[0])}`);let c=`${Ie.PRESENCE_SUBSCRIBE}?${s}`;return this.subscribe(c,t,{assumePresence:!0})}subscribeTable(e,t,s,i){let c=`${Ie.TABLE_SUBSCRIBE(e)}?uid=${encodeURIComponent(t)}`;return i?.isSpectator&&(c+="&spectator=1"),this.subscribe(c,s,{wsMeta:!0})}subscribe(e,t,s){let i=this.getWsUrl(e),c=()=>new Date().toISOString().slice(11,23),h=null,f=!1,u=0,w=8e3,C=6e4,k=null,x=!0,d,B=2e4,$=null,Y={stop:()=>{f=!0,k&&(clearTimeout(k),k=null),$&&(clearTimeout($),$=null),h&&(h.close(),h=null)},ready:null,get lastEventId(){return d}},G;Y.ready=new Promise(q=>{G=q});let Ye=()=>{if(f)return;if(h&&h.readyState<=WebSocket.OPEN){G();return}let q=s?.wsMeta&&!x&&d?d:void 0;q&&console.log(`reconnecting at ${q}`);let ye=q?Fn(i,q):i,D=s?.wsMeta?new globalThis.WebSocket(ye,gi):new globalThis.WebSocket(ye);h=D,$&&clearTimeout($),$=setTimeout(()=>{console.warn(`[NchanClient ${c()}] Connection to ${i} timed out after ${B}ms, forcing reconnect`),h?.close()},B),$.unref?.(),D.onmessage=F=>{let J=F.data,ve;if(s?.wsMeta&&D.protocol===gi){let se=J.indexOf(`

`);if(se!==-1){let re=Dn(J.slice(0,se),"id");re&&(d=re,ve=re),J=J.slice(se+2)}}this.record(J,ve),t(Jt(J,s?.assumePresence===!0,ve))},D.onopen=()=>{let F=!x;x=!1,u=0,k&&(clearTimeout(k),k=null),$&&(clearTimeout($),$=null),G(),F&&Y.onReconnect&&Y.onReconnect()},D.onclose=F=>{if($&&(clearTimeout($),$=null),!f){if(u>=10){console.error(`[NchanClient ${c()}] Max reconnect attempts reached for ${i}, giving up`);return}let J=Math.min(Math.pow(2,u)*w,C);u++,k=setTimeout(Ye,J),k.unref?.()}},D.onerror=F=>{console.error(`[NchanClient ${c()}] WebSocket error on ${i}:`,F),D.onerror=null,D.close()}};return Ye(),Y}};function Dn(o,e){for(let t of o.split(`
`)){let s=t.indexOf(":");if(s===-1||t.slice(0,s).trim()!==e)continue;let i=t.slice(s+1).trim();if(i)return i}}function Fn(o,e){let t=o.includes("?")?"&":"?";return`${o}${t}last_event_id=${encodeURIComponent(e)}`}function bi(o){return o.type==="table:leave"&&!!o.data?.isSpectator}function ot(o){if(!o||o.trim()==="")return null;try{return JSON.parse(o)}catch(e){return console.error("Failed to parse Nchan message:",e),null}}function yi(){return Math.random().toString(36).slice(2,6)}var rt=class o{static dedupeChallenges(e){let t=new Set;for(let s of e)s.type!=="offer"&&t.add(o.interactionKey(s));return e.filter(s=>s.type!=="offer"?!0:!t.has(o.interactionKey(s)))}static interactionKey(e){return[e.challengerId,e.challengeeId].sort().join(":")}};function Hn(o,e){let t={...o,...e};for(let[s,i]of Object.entries(e))i===null&&delete t[s];return(o.meta||e.meta)&&(t.meta={...o.meta,...e.meta}),t}var lt=class{constructor(e,t,s={}){this.nchan=e;this.currentUser=t;this.options=s;this.users=new Map;this.listeners=[];this.challengeListeners=[];this.chatListeners=[];this.pendingChallenges=[];this.subscription=null;this.isJoined=!1;this.presenceMessageCount=0;this.isJoining=!1;this.settledListeners=[];this.isSettled=!1;this.joinBufferedPresence=[];this.unsettledChallengeMessages=[];this.heartbeatInterval=s.heartbeatInterval||12e4}presenceFrame(e={}){let t={...this.currentUser,...e};return t.tableId||(t.tableId=""),t.arenaId||(t.arenaId=""),t}onChat(e){this.chatListeners.push(e)}async sendChat(e,t){await this.nchan.publishChat({senderId:this.currentUser.userId,recipientId:e,text:t})}async join(){if(this.isJoined)return;this.isJoining=!0,this.subscription=this.nchan.subscribePresence(this.currentUser.userId,s=>{this.handleIncomingMessage(s)}),this.subscription.onReconnect=()=>{this.resumeHeartbeat(),this.options.onReconnect?this.options.onReconnect():this.syncPresence({type:"heartbeat"}).then(()=>this.refreshSnapshot()).catch(s=>{console.error("Failed to refresh presence on reconnect:",s)})},await this.subscription.ready;for(let s=1;;s++)try{await this.nchan.publishPresence(this.presenceFrame());break}catch(i){let c=Math.min(Math.pow(2,s)*4e3,3e4);console.warn(`[Lobby] Initial presence publish failed (attempt ${s}), retrying in ${c}ms:`,i),await new Promise(h=>setTimeout(h,c))}let e=await this.fetchSnapshot(this.currentUser.userId);if(e&&this.setUsers(e.users),e){let s=new Set(this.unsettledChallengeMessages.map(i=>i.tableId));for(let i of e.challenges)s.has(i.tableId)||this.unsettledChallengeMessages.push(i)}let t=this.joinBufferedPresence;this.joinBufferedPresence=[];for(let s of t)this.applyPresence(s);this.isJoining=!1,this.fireSettled(),this.startHeartbeat(),this.isJoined=!0}async refreshSnapshot(){let e=await this.fetchSnapshot();e&&this.setUsers(e.users)}async fetchSnapshot(e){try{return await this.nchan.fetchPresenceSnapshot(e)}catch(t){return console.warn("[Lobby] Presence snapshot failed:",t),null}}setUsers(e){let t=Date.now();this.users=new Map(e.map(s=>[s.userId,{...s,meta:{...s.meta,ts:t,origin:s.meta?.origin??"/"}}])),this.notifyListeners()}pauseHeartbeat(){this.stopHeartbeat()}resumeHeartbeat(){this.startHeartbeat()}startHeartbeat(){this.stopHeartbeat();let e=!0,t=()=>{this.heartbeatTimer=setTimeout(async()=>{try{await this.syncPresence({type:"heartbeat"})}catch{}this.heartbeatTimer!==void 0&&t()},e?3e3:this.heartbeatInterval),this.heartbeatTimer.unref?.(),e=!1};t()}stopHeartbeat(){this.heartbeatTimer&&(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0)}get settled(){return this.isSettled}onSettled(e){this.isSettled?e():this.settledListeners.push(e)}onUsersChange(e){this.listeners.push(e),e(this.getUsersList())}getUsers(){return this.getUsersList()}offUsersChange(e){this.listeners=this.listeners.filter(t=>t!==e)}async updatePresence(e){this.currentUser={...this.currentUser,...e},await this.syncPresence({type:"heartbeat"})}async syncPresence(e={}){if(this.presenceMessageCount++,this.presenceMessageCount>=60){await this.leave();return}let t=this.presenceFrame(e);t.type==="heartbeat"?await this.nchan.publishPresenceHeartbeat(t):await this.nchan.publishPresence(t)}safeEmit(e,t){try{let s=t();s&&typeof s.catch=="function"&&s.catch(i=>console.error(`[Lobby] ${e} hook failed:`,i))}catch(s){console.error(`[Lobby] ${e} hook failed:`,s)}}async challenge(e,t,s,i,c){let h=yi();return await this.nchan.publishChallenge({type:"offer",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t,tableId:h,options:s,nextTurnId:i,custom:c}),this.safeEmit("onChallengeSent",()=>this.options.onChallengeSent?.({challengeeId:e,ruleType:t,tableId:h})),h}async acceptChallenge(e,t,s,i,c,h,f){await this.nchan.publishChallenge({type:"accept",challengerId:e,challengerName:c??e,challengeeId:this.currentUser.userId,ruleType:t,tableId:s,options:i,nextTurnId:h,custom:f}),this.safeEmit("onChallengeAccepted",()=>this.options.onChallengeAccepted?.({challengerId:e,ruleType:t,tableId:s})),await this.updatePresence({tableId:s,ruleType:t,options:i})}async declineChallenge(e,t,s){await this.nchan.publishChallenge({type:"decline",challengerId:e,challengerName:s??e,challengeeId:this.currentUser.userId,ruleType:t})}async cancelChallenge(e,t){await this.nchan.publishChallenge({type:"cancel",challengerId:this.currentUser.userId,challengerName:this.currentUser.userName,challengeeId:e,ruleType:t})}onChallenge(e){this.challengeListeners.push(e),this.pendingChallenges.forEach(t=>e(t))}async leave(e={}){this.stopHeartbeat(),this.subscription?.stop();try{await this.nchan.publishPresence({type:"leave",userId:this.currentUser.userId},{keepalive:e.isTeardown})}catch(t){console.error("Error leaving lobby:",t)}this.users.clear(),this.pendingChallenges=[],this.presenceMessageCount=0,this.clearSettleState(),this.notifyListeners(),this.isJoined=!1,this.options.onLeave?.()}handleIncomingMessage(e){let t=ot(e);t&&(t.messageType==="presence"?this.handlePresenceUpdate(t):t.messageType==="challenge"?this.handleChallenge(t):t.messageType==="chat"&&this.handleChat(t))}handlePresenceUpdate(e){if(e.meta={...e.meta,ts:Date.now(),origin:e.meta?.origin??"/"},this.isJoining){this.joinBufferedPresence.push(e);return}this.applyPresence(e)}applyPresence(e){let t=this.users.get(e.userId);if(e.type==="leave"){t&&(this.users.delete(e.userId),this.notifyListeners());return}let s=t?Hn(t,e):e,i=!t||this.hasMeaningfulChange(t,s);this.users.set(e.userId,s),i&&this.notifyListeners()}handleChallenge(e){if(this.isJoining){this.unsettledChallengeMessages.push(e);return}this.emitIfRelevant(e)}emitIfRelevant(e){e.type==="offer"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.type==="cancel"?e.challengeeId===this.currentUser.userId&&this.emitChallenge(e):e.challengerId===this.currentUser.userId&&this.emitChallenge(e)}emitChallenge(e){this.pendingChallenges.push(e),this.challengeListeners.forEach(t=>t(e))}handleChat(e){e.recipientId===this.currentUser.userId&&this.chatListeners.forEach(t=>t(e))}notifyListeners(){let e=this.getUsersList();this.listeners.forEach(t=>t(e))}getUsersList(){return Array.from(this.users.values()).sort((e,t)=>Number(e.userName.startsWith("Anon"))-Number(t.userName.startsWith("Anon"))||e.userName.localeCompare(t.userName))}hasMeaningfulChange(e,t){return e.userName!==t.userName||e.tableId!==t.tableId||e.arenaId!==t.arenaId||e.ruleType!==t.ruleType||e.opponentId!==t.opponentId||e.isSpectator!==t.isSpectator||JSON.stringify(e.seek)!==JSON.stringify(t.seek)||JSON.stringify(e.options)!==JSON.stringify(t.options)}fireSettled(){if(this.isSettled)return;this.isSettled=!0;let e=rt.dedupeChallenges(this.unsettledChallengeMessages);for(let s of e)this.emitIfRelevant(s);this.unsettledChallengeMessages=[];let t=[...this.settledListeners];this.settledListeners=[];for(let s of t)s()}clearSettleState(){this.isJoining=!1,this.isSettled=!1,this.settledListeners=[],this.unsettledChallengeMessages=[],this.joinBufferedPresence=[]}};var ct=class o{constructor(e,t,s,i,c=!1,h,f,u,w){this.nchan=e;this.tableId=t;this.userId=s;this.lobby=i;this.isSpectator=c;this.onClosed=u;this.subscription=null;this.isJoined=!1;this.isClosed=!1;this.socketEstablished=!1;this.publishQueue=[];this.flushing=!1;this.flushPromise=null;this.retryAttempt=0;this.joinPromise=null;this.messageListeners=[];this.spectatorListeners=[];this.opponentLeftListeners=[];this.opponentRejoinedListeners=[];this.opponentLeft=!1;this.bothJoinedListeners=[];this.bothJoinedResolved=!1;this.seenIds=new Set;this.opponentJoinTs=new Map;this.preJoinQueue=[];this.seenMsgIds=new Map;this.maxOutboxSize=w?.maxSize??1e3,this.initialRetryDelayMs=w?.initialRetryDelayMs??4e3,this.maxRetryDelayMs=w?.maxRetryDelayMs??3e4,this.bothJoined=new Promise(C=>{this.resolveBothJoined=()=>{if(this.bothJoinedResolved)return;this.bothJoinedResolved=!0,this.bothJoinedListeners.forEach(x=>x()),this.preJoinQueue.splice(0).forEach(x=>this.messageListeners.forEach(d=>d(x))),C()}}),h&&this.messageListeners.push(h),f&&this.bothJoinedListeners.push(f)}static{this.MAX_SEEN_MSG_IDS=8192}static{this.AUTO_LEAVE_GRACE_MS=1e3}get closed(){return this.isClosed}join(){return this.isClosed?Promise.reject(new Error(`Cannot join table ${this.tableId}: table is closed`)):this.isJoined?Promise.resolve():this.joinPromise?this.joinPromise:(this.joinPromise=this.doJoin().finally(()=>{this.joinPromise=null}),this.joinPromise)}async doJoin(){if(!this.isClosed){this.subscription=this.nchan.subscribeTable(this.tableId,this.userId,e=>{this.handleIncomingMessage(e)},{isSpectator:this.isSpectator}),this.subscription.onReconnect=()=>this.handleReconnect();try{await this.subscription.ready}catch(e){throw this.subscription.stop(),e}if(this.socketEstablished=!0,this.isClosed){this.subscription.stop();return}if(!this.isSpectator)try{await this.publishControl("joined",{id:this.userId})}catch(e){throw this.subscription.stop(),e}if(this.isClosed){this.subscription?.stop();return}this.isJoined=!0}}publish(e,t){return this.isClosed?Promise.reject(new Error(`Cannot publish to table ${this.tableId}: table is closed`)):this.publishQueue.length>=this.maxOutboxSize?Promise.reject(new Error(`Table ${this.tableId} publish queue is full (max ${this.maxOutboxSize})`)):new Promise((s,i)=>{this.publishQueue.push({type:e,data:t,resolve:s,reject:i}),this.flush()})}handleReconnect(){this.isClosed||!this.isJoined||(this.isSpectator||this.publishControl("joined",{id:this.userId}).catch(e=>{console.error(`Table ${this.tableId} re-announced joined failed:`,e)}),this.flush())}publishControl(e,t){return new Promise((s,i)=>{let c=h=>{if(this.isClosed){i(new Error(`Cannot publish control message to closed table ${this.tableId}`));return}this.nchan.publishTable(this.tableId,{type:e,data:t},this.userId).then(()=>s()).catch(f=>{if(this.isClosed){i(f);return}let u=Math.min(Math.pow(2,h+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);setTimeout(()=>c(h+1),u)})};c(0)})}flush(){return this.flushing&&this.flushPromise?this.flushPromise:(this.flushing=!0,this.flushPromise=this.runFlush().finally(()=>{this.flushing=!1,this.flushPromise=null,this.publishQueue.length>0&&!this.isClosed&&this.flush()}),this.flushPromise)}async runFlush(){for(;this.publishQueue.length>0&&!this.isClosed;){if(!this.socketEstablished&&this.joinPromise)try{await this.joinPromise}catch{}if(this.isClosed)break;let e=this.publishQueue.shift();try{await this.nchan.publishTable(this.tableId,{type:e.type,data:e.data},this.userId),this.retryAttempt=0,e.resolve()}catch(t){if(this.isClosed){e.reject(t);return}this.publishQueue.unshift(e),await this.delay(this.nextRetryDelay())}}}nextRetryDelay(){let e=Math.min(Math.pow(2,this.retryAttempt+1)*this.initialRetryDelayMs,this.maxRetryDelayMs);return this.retryAttempt++,e}delay(e){return new Promise(t=>setTimeout(t,e))}onOpponentLeft(e){this.opponentLeftListeners.push(e),this.opponentLeft&&e()}onOpponentRejoined(e){this.opponentRejoinedListeners.push(e)}onSpectatorChange(e){this.spectatorListeners.push(e)}async leave(e={}){if(!this.isClosed){if(this.isClosed=!0,!e.isTeardown)try{await this.nchan.publishTable(this.tableId,{type:"table:leave",data:this.isSpectator?{isSpectator:!0}:{}},this.userId),await new Promise(t=>setTimeout(t,100))}catch(t){console.error("Error leaving table:",t)}this.lobby&&await this.lobby.updatePresence({tableId:void 0}),this.socketEstablished&&this.subscription?.stop(),this.messageListeners=[],this.spectatorListeners=[],this.opponentLeftListeners=[],this.opponentRejoinedListeners=[],this.opponentJoinTs.clear(),this.isJoined=!1,this.joinPromise=null,this.rejectQueuedPublishes(),this.onClosed?.()}}rejectQueuedPublishes(){for(;this.publishQueue.length>0;)this.publishQueue.shift().reject(new Error(`Table ${this.tableId} publish cancelled: table closed`))}handleIncomingMessage(e){let t=ot(e);if(!t||!t.type)return;let s=t.meta?.msgId;if(typeof s=="string"){if(this.seenMsgIds.has(s))return;if(this.seenMsgIds.set(s,!0),this.seenMsgIds.size>o.MAX_SEEN_MSG_IDS){let i=this.seenMsgIds.keys().next().value;i!==void 0&&this.seenMsgIds.delete(i)}}if(t.type==="table:leave"){t.senderId!==this.userId&&!bi(t)&&!this.isStaleAutoLeave(t)&&this.notifyOpponentLeft();return}if(t.type==="joined"){t.senderId!==this.userId&&typeof t.meta?.ts=="number"&&this.opponentJoinTs.set(t.senderId,t.meta.ts);let c=t.data?.id||t.senderId;c&&(this.seenIds.add(c),this.seenIds.size>=2&&this.resolveBothJoined(),this.bothJoinedResolved&&c!==this.userId&&this.opponentLeft&&(this.opponentLeft=!1,this.opponentRejoinedListeners.forEach(h=>h())));return}if(!this.isSpectator&&!this.bothJoinedResolved){this.preJoinQueue.push(t);return}this.messageListeners.forEach(i=>i(t))}isStaleAutoLeave(e){if(e.meta?.origin!=="internal")return!1;let t=this.opponentJoinTs.get(e.senderId);if(t===void 0)return!1;let s=e.meta.ts;return typeof s!="number"?!1:s-t<o.AUTO_LEAVE_GRACE_MS}notifyOpponentLeft(){this.opponentLeft||(this.opponentLeft=!0,this.opponentLeftListeners.forEach(e=>e()))}};var dt=class{constructor(e){this.activeLobbies=[];this.lobbyInstances=new Map;this.activeTables=[];this.joiningTables=new Map;this.lobbyConfigs=new Map;this.isStarted=!1;this.listenersAttached=!1;this.resumePromise=null;this.stopPromise=null;this.joiningLobbies=new Map;this.handlePageHide=()=>{this.stop({isTeardown:!0})};this.handlePageShow=async e=>{e.persisted&&await this.resumeSession()};this.handleVisibilityChange=async()=>{document.visibilityState==="hidden"?this.activeLobbies.forEach(e=>e.pauseHeartbeat()):document.visibilityState==="visible"&&await this.resumeSession()};this.nchan=e.nchan??new at(e.baseUrl,{slimPresence:e.slimPresence})}setVersion(e){this.nchan.setVersion(e)}get recordedMessages(){return this.nchan.recordedMessages}start(){typeof window<"u"&&!this.listenersAttached&&(window.addEventListener("pagehide",this.handlePageHide),window.addEventListener("pageshow",this.handlePageShow),document.addEventListener("visibilitychange",this.handleVisibilityChange),this.listenersAttached=!0),!this.isStarted&&(this.isStarted=!0)}async stop(e={}){return this.stopPromise?this.stopPromise:(this.stopPromise=(async()=>{try{this.isStarted=!1;let t=[...this.activeLobbies];this.activeLobbies=[],await Promise.all(t.map(i=>i.leave(e)));let s=[...this.activeTables];this.activeTables=[],await Promise.all(s.map(i=>i.leave(e)))}finally{this.stopPromise=null}})(),this.stopPromise)}async joinLobby(e,t){if(this.start(),this.joiningLobbies.has(e.userId))return this.joiningLobbies.get(e.userId);let s=(async()=>{try{let i=this.lobbyInstances.get(e.userId),c,h={...t,onReconnect:()=>{this.resumeSession(!0).catch(u=>console.error("Session resume failed after lobby reconnect:",u)),t?.onReconnect?.()},onLeave:()=>{let u=c??i;if(u){let w=this.activeLobbies.indexOf(u);w!==-1&&this.activeLobbies.splice(w,1)}}};if(this.lobbyConfigs.set(e.userId,{user:e,options:t}),i)return i.currentUser=e,await i.join(),i.resumeHeartbeat(),this.activeLobbies.includes(i)||this.activeLobbies.push(i),i;let f=new lt(this.nchan,e,h);return c=f,await f.join(),this.lobbyInstances.set(e.userId,f),this.activeLobbies.push(f),f}finally{this.joiningLobbies.delete(e.userId)}})();return this.joiningLobbies.set(e.userId,s),s}async leaveLobby(e){let t=this.activeLobbies.findIndex(s=>s.currentUser.userId===e);t!==-1&&(await this.activeLobbies[t].leave(),this.activeLobbies.splice(t,1)),this.lobbyInstances.delete(e),this.lobbyConfigs.delete(e)}async joinTable(e,t,s){let i=s?.isSpectator??!1,c=this.tableKey(e,t,i),h=this.joiningTables.get(c);if(h)return h.promise;this.assertNoTableConflict(e,t,i);let f=this.activeTables.find(x=>x.tableId===e);if(f)return Promise.resolve(f);let u=i?void 0:this.activeLobbies.find(x=>x.currentUser.userId===t),w=new ct(this.nchan,e,t,u,i,s?.onMessage,s?.onBothJoined,()=>this.removeActiveTable(w));this.activeTables.push(w);let C=w.join().catch(x=>{console.error(`Table ${e} join handshake failed:`,x)});u&&C.then(async()=>{if(!w.closed)try{await u.updatePresence({tableId:e})}catch(x){console.error("Failed to update presence after table join:",x)}});let k=Promise.resolve(w).finally(()=>{this.joiningTables.delete(c)});return this.joiningTables.set(c,{tableId:e,userId:t,isSpectator:i,promise:k}),k}tableKey(e,t,s){return`${e}|${t}|${s?"s":"p"}`}assertNoTableConflict(e,t,s){for(let i of this.joiningTables.values())if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already being joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`);for(let i of this.activeTables)if(i.tableId===e&&(i.userId!==t||i.isSpectator!==s))throw new Error(`Table ${e} is already joined as ${i.isSpectator?"spectator":"player"} ${i.userId}; cannot also join as ${s?"spectator":"player"} ${t}`)}removeActiveTable(e){let t=this.activeTables.indexOf(e);t!==-1&&this.activeTables.splice(t,1)}async spectateTable(e,t,s){return this.joinTable(e,t,{...s,isSpectator:!0})}async resumeSession(e=!1){return this.resumePromise?this.resumePromise:(this.resumePromise=(async()=>{try{if(this.stopPromise&&await this.stopPromise,!this.isStarted&&this.lobbyConfigs.size>0){this.isStarted=!0;let t=Array.from(this.lobbyConfigs.values());await Promise.all(t.map(s=>this.joinLobby(s.user,s.options)));return}await Promise.all(this.activeLobbies.map(async t=>{t.resumeHeartbeat();try{await t.syncPresence({type:"heartbeat"}),e&&await t.refreshSnapshot()}catch(s){console.error("Failed to refresh presence during session resume:",s)}}))}finally{this.resumePromise=null}})(),this.resumePromise)}};var pt=1992,ut=o=>`v${Math.floor(o/100)}.${String(o%100).padStart(2,"0")}`;var ze=typeof localStorage<"u"&&localStorage.getItem("useProxy")==="true"?"nchanproxy.tailuge.workers.dev":"billiards-network.onrender.com",ft=typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),mt=ft?`ws://${window.location.hostname}:80`:`wss://${ze}`;var De=ft?"":"https://billiards-network.onrender.com",te=typeof window<"u"&&window.location.hostname.includes("vercel"),vi=`${mt.replace(/^ws/,"http")}/health`;function wi(){let o=typeof document<"u"?document.referrer:"";if(!o)return;let e;try{let t=new URL(o);if(t.protocol!=="http:"&&t.protocol!=="https:")return;e=t.origin+t.pathname}catch{return}fetch(`${De}/api/referrer`,{method:"POST",mode:"cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify({page:window.location.pathname,ref:e}),keepalive:!0}).catch(()=>{})}var xi={connected:!1,users:[],challenges:{},currentMatch:null};function Si(o,e){let t={...o.challenges},s=i=>i.challengerId===e.myId?i.challengeeId:i.challengerId;switch(e.type){case"CONNECTED":return{...o,connected:e.payload};case"SETTLED":return{...o,settled:e.payload};case"USERS_UPDATE":return{...o,users:e.payload};case"CHALLENGE_SENT":return{...o,challenges:{...t,[e.payload.challengeeId]:{...e.payload,status:"pending"}}};case"CHALLENGE_MSG":{let i=e.payload,c=s(i);if(i.type==="offer"){if(o.currentMatch)return o;let h=t[i.challengerId];if(h&&h.challengerId===e.myId&&h.status==="pending"&&e.myId>i.challengerId)return o;(!t[i.challengerId]||t[i.challengerId].tableId!==i.tableId)&&(t[i.challengerId]={...i,status:"pending"})}else if(i.type==="accept"&&!o.currentMatch){let h=t[c];if(!h||h.tableId!==i.tableId)return o;let f=i.options||h.options,u=i.nextTurnId||h.nextTurnId,w=e.myId===i.challengerId,C=w?i.challengeeId:i.challengerId,k=w?i.custom||{}:h.custom||{},x=w?h.recipientName:h.challengerName;return delete t[c],{...o,challenges:t,currentMatch:{tableId:i.tableId,ruleType:i.ruleType,options:f,isFirst:u===i.challengerId||u===i.challengeeId?u===e.myId:i.challengerId===e.myId,opponentId:C,opponentName:x,opponentCustom:k}}}else i.type==="decline"?t[i.challengeeId]&&(t[i.challengeeId]={...t[i.challengeeId],status:"declined"}):i.type==="cancel"&&delete t[s(i)];return{...o,challenges:t}}case"CHALLENGE_DISMISS":return delete t[e.payload],{...o,challenges:t};default:return o}}function qt(o="",e="",t="",s={},i=void 0){let c={bot:{emoji:"\u{1F916}",title:"bot"},nineball:{emoji:"\u2468",title:"nineball"},eightball:{emoji:"\u{1F3B1}",title:"eightball"},snooker:{emoji:"\u{1F534}",title:"snooker"},threecushion:{emoji:"\u2462",title:"threecushion"},sagu:{emoji:"\u2463",title:"sagu"},reveal:{emoji:"\u{1F0A1}",title:"reveal"},snes:{emoji:"\u{1F454}",title:"snes"},libre:{emoji:"\u24C1",title:"libre"}},h=c[e],f=["5","6"].includes(String(s?.tableSize)),u=!!s?.freeaim,w=C=>{if(!f&&!u)return C;let k=C.emoji+(f?"\u{1F37C}":"")+(u?"\u2316":""),x=[f&&"mini",u&&"freeaim"].filter(Boolean).join(" ");return{emoji:k,title:x}};if(i)return{emoji:"\u2694\uFE0F",title:"arena"};if(t==="spectating")return{emoji:"\u{1F52D}",title:"spectator"};if(t==="playing")return w(h??{emoji:"\u{1F3AE}",title:"playing"});if(t==="available"&&e==="replay")return{emoji:"\u{1F440}",title:"replay"};if(h)return o.includes("veli")?w({emoji:"\u{1F393}",title:"study"}):o.includes("github")?w({emoji:h.emoji+"\u{1F419}",title:"github"}):o.includes("localhost")?w({emoji:h.emoji+"\u{1F3E0}",title:"localhost"}):w(h);if(e.includes("-bot")){let C=c[e.replace("-bot","")];if(C)return w({emoji:C.emoji+"\u{1F916}",title:"bot"})}if(e.includes("-exam")){let C=c[e.replace("-exam","")];if(C)return w({emoji:C.emoji+"\u{1F4DC}",title:"exam"})}if(e.includes("-speedrun")){let C=c[e.replace("-speedrun","")];if(C)return w({emoji:C.emoji+"\u{1F45F}",title:"speedrun"})}if(e.includes("-club")){let C=c[e.replace("-club","")];if(C)return w({emoji:C.emoji+"\u{1F9ED}",title:"club"})}if(e.includes("kmap"))return w({emoji:"\u{1F9ED}",title:"kmap"});if(e.includes("map")){let C=c[e.replace("map","").replace(/-$/,"")];return w({emoji:(C?C.emoji:"")+"\u{1F9ED}",title:"map"})}if(e.includes("eat")){let C=c[e.replace("eat","").replace(/-$/,"")];return w({emoji:(C?C.emoji:"")+"\u{1F35C}",title:"eat"})}return o.startsWith("/")||o.includes("workers")?{emoji:"\u{1F464}",title:"vercel"}:o.includes("github")?{emoji:"\u{1F419}",title:"github"}:o.includes("vercel")?{emoji:"\u{1F465}",title:"vercel"}:o.includes("localhost")?{emoji:"\u{1F3E0}",title:"localhost"}:c[e]??{emoji:"\u{1F3AE}",title:"external"}}var be=o=>{if(o==="BOT")return{emoji:"\u{1F916}",title:"BOT"};if(!o)return{emoji:"\u{1F310}",title:""};let e=o.toUpperCase();return{emoji:[...e].map(s=>String.fromCodePoint(127397+s.charCodeAt(0))).join(""),title:e}},Vt=ft?`http://${window.location.hostname}:8080/`:"https://billiards.tailuge.workers.dev/",ht=(o,e)=>e?Object.entries(e).reduce((t,[s,i])=>t+`&${encodeURIComponent(s)}=${encodeURIComponent(i)}`,o):o,Ci=(o,e,t)=>{for(let[s,i]of Object.entries(o)){let c=e?`${e}.${encodeURIComponent(s)}`:encodeURIComponent(s);i&&typeof i=="object"&&!Array.isArray(i)?Ci(i,c,t):i!=null&&t.push(`${c}=${encodeURIComponent(i)}`)}return t},Kt=(o,e,t)=>e&&typeof e=="object"?Ci(e,t,[]).reduce((s,i)=>s+`&${i}`,o):o,ki=(o,e,t,s,i,c)=>{if(o.absolute)return o.url;let h=o.url?`${o.url}?userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${s}`:`${Vt}?ruletype=${o.ruletype}&userId=${encodeURIComponent(e)}&userName=${encodeURIComponent(t)}&lod=${s}`;return ft&&(h+=`&lobbyUrl=${mt}`),i&&(h+="&flip=true"),h=Kt(h,c,"custom"),o.url?h:ht(h,o.options)},_i=({tableId:o,userId:e,userName:t,ruleType:s,isFirst:i,options:c,localOptions:h,bot:f,lod:u,flip:w,custom:C,opponent:k})=>{let x=`${Vt}?websocketserver=${mt}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}`;return f||(x+=`&tableId=${o}`),i&&(x+="&first=true"),f&&(x+=`&bot=${encodeURIComponent(f)}`),u!==void 0&&(x+=`&lod=${u}`),w&&(x+="&flip=true"),x=ht(x,c),x=ht(x,h),x=Kt(x,C,"custom"),k?.userId&&(x+=`&opponent.userId=${encodeURIComponent(k.userId)}&opponent.userName=${encodeURIComponent(k.userName||"")}`,x=Kt(x,k.custom,"opponent.custom")),x},Ei=({tableId:o,userId:e,userName:t,ruleType:s,options:i})=>{let c=`${Vt}?websocketserver=${mt}&tableId=${o}&userName=${encodeURIComponent(t)}&userId=${e}&ruletype=${s}&spectator=true`;return ht(c,i)};var yo=60*1e3,Yn=0;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden||(Yn=0)});var Wn={eightball:"Eight Ball",nineball:"Nine Ball",snooker:"Snooker",threecushion:"Three Cushion","threecushion:traditional":"Three Cushion (Traditional)",sagu:"Sagu",libre:"Libre"},Xt=o=>Wn[o]??o,Gn={eightball:"eightball",snooker:"snooker",threecushion:"threecushion","threecushion:traditional":"threecushion",nineball:"nineball",sagu:"sagu",libre:"libre"},Jn={eightball:"\u{1F3B1}",snooker:"\u{1F534}",threecushion:"\u2462",nineball:"\u2468",sagu:"\u2463"},Kn=o=>{let t=(typeof location>"u"?"":location.pathname.replace(/[^/]*$/,"")).split("/").filter(Boolean).length;return`${"../".repeat(t)}assets/${o}`},qn={"-club":"\u{1F9ED}","-bot":"\u{1F916}","-exam":"\u{1F4DC}","-speedrun":"\u{1F45F}"},Qt=o=>{if(o==="reveal")return S`<span title="reveal" aria-label="reveal">🂡</span>`;for(let[t,s]of Object.entries(qn))if(o.endsWith(t)){let i=o.slice(0,-t.length),c=Jn[i];if(c)return S`<span title="${o}" aria-label="${o}"
          >${c}${s}</span
        >`}let e=Gn[o];return e?S`<img
        src=${Kn(`${e}.png`)}
        alt="${o}"
        title="${o}"
        width="18"
        height="18"
        style="vertical-align:middle"
      />`:S`🎱`};var Ii=o=>o?.freeaim?"\u2295":Object.values(o||{})[0];var Zt=o=>{let e=Math.random().toString(36).slice(2,6);if(!o)return"a"+e;let t=o.slice(0,4),s=/Tauri/i.test(navigator.userAgent)?"-t-":"-";return t+s+e},Vn=o=>/^a[0-9a-z]{4}$/.test(o),es="anonUserId",Xn=o=>{try{return(sessionStorage.getItem(o)||"").trim()}catch{return""}},Ti=(o,e)=>{try{e?sessionStorage.setItem(o,e):sessionStorage.removeItem(o)}catch{}},Qn={ko:"\uD55C"},ss=()=>{let[o,...e]=(navigator.languages?.[0]||navigator.language||"en").split("-"),t=Qn[(o||"").toLowerCase()];return t?`Anon-${t}`:`Anon-${(e.find(c=>/^[A-Za-z]{2}$/.test(c))||o||"en").toUpperCase().slice(0,2)}`},gt=o=>(o||"").slice(0,4)==="Anon",ts=class extends EventTarget{constructor(){super();let e=new URLSearchParams(window.location.search),t=(e.get("userId")||"").trim(),s=(e.get("userName")||"").trim();te&&(localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("custom"));let i=(localStorage.getItem("userId")||"").trim(),c=(localStorage.getItem("userName")||"").trim();if(t.length>2)this.clientId=t,this.isForcedId=!0;else if(window.self!==window.top&&(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.name.includes("-"))this.clientId=window.name,this.isForcedId=!0,s||(this.userName=window.name.split("-")[0]);else{let f=s||c||"";if(f){let u=i.split("-")[0].slice(0,4)===f.slice(0,4);this.clientId=i.length>2&&!i.startsWith("user-")&&!Vn(i)&&u?i:Zt(f),this.isForcedId=!1,Ti(es,""),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}else{let u=Xn(es);this.clientId=u.length>2?u:Zt(""),this.isForcedId=!1,this.clientId!==u&&Ti(es,this.clientId),this.clientId!==i&&localStorage.setItem("userId",this.clientId)}}this.userName=s||this.userName||c||ss(),this.lod=localStorage.getItem("lod")||"4",this.flip=localStorage.getItem("flip")==="true",this.useProxy=localStorage.getItem("useProxy")==="true";try{this.custom=JSON.parse(localStorage.getItem("custom"))||{}}catch{this.custom={}}window.addEventListener("storage",h=>{if(h.key==="custom"){try{this.custom=JSON.parse(h.newValue)||{}}catch{this.custom={}}this.dispatchEvent(new Event("change"))}}),console.log("UserStore identity:",this.userName,this.clientId)}setUseProxy(e){this.useProxy=!!e,localStorage.setItem("useProxy",this.useProxy),this.dispatchEvent(new Event("change")),window.location.reload()}set(e,t){this.clientId=e.trim().length>2?e.trim():Zt(t),this.userName=t.trim(),localStorage.setItem("userId",this.clientId),localStorage.setItem("userName",this.userName),this.dispatchEvent(new Event("change"))}setLod(e){this.lod=e,localStorage.setItem("lod",e),this.dispatchEvent(new Event("change"))}setFlip(e){this.flip=!!e,localStorage.setItem("flip",this.flip),this.dispatchEvent(new Event("change"))}getCustom(){return{...this.custom}}setCustom(e,t){this.custom={...this.custom,[e]:t},localStorage.setItem("custom",JSON.stringify(this.custom)),this.dispatchEvent(new Event("change"))}},I=new ts,Te=class extends j{connectedCallback(){super.connectedCallback(),this._storeListener=()=>this.requestUpdate(),I.addEventListener("change",this._storeListener)}disconnectedCallback(){super.disconnectedCallback(),I.removeEventListener("change",this._storeListener)}};function Fe(o){if(["localhost","127.0.0.1"].includes(globalThis.location?.hostname))return;let e=`${De}/api/usage/${o}`;fetch(e,{method:"PUT",mode:"cors"}).then(t=>{t.ok||console.error("HTTP error:",t.status,t.statusText)}).catch(t=>console.error("Fetch error for",e,t))}var Zn=670,bt=A`(max-width: ${Zn}px)`,He=A`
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
`,Eo=A`
  :host {
    font-family: "Exo", "Exo Fallback", sans-serif;
    font-weight: 200;
  }
`,X=A`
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
`,Io=A`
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
  @media ${bt} {
    .expand-toggle {
      visibility: hidden;
      pointer-events: none;
    }
  }
`,$i=A`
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
`,Ri=A`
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
`,$e=A`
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
`,Ai=A`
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
`,Mi=A`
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
`,To=A`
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
`,$o=A`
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
  @media ${bt} {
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
  @media ${bt} {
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
`,Ro=A`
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
`,Ao=[He,A`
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

    @media ${bt} {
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
  `];var is=[{code:"en",label:"English"},{code:"es",label:"Espa\xF1ol"},{code:"ko",label:"\uD55C\uAD6D\uC5B4"},{code:"ja",label:"\u65E5\u672C\u8A9E"},{code:"tr",label:"T\xFCrk\xE7e"},{code:"zh",label:"\u7E41\u9AD4\u4E2D\u6587",htmlLang:"zh-Hant"}],ea={es:{"Play Solo":"Jugar solo","Play Online":"Jugar en l\xEDnea","Solo Practice":"Pr\xE1ctica en solitario",Spectate:"Observar","Challenge {name}":"Desafiar a {name}",PLAY:"JUGAR",Cancel:"Cancelar",Accept:"Aceptar",Decline:"Rechazar",Challenge:"Desaf\xEDo","Challenge from {name}":"Desaf\xEDo de {name}","Waiting for {name} to accept.":"Esperando a que {name} acepte.","{name} declined.":"{name} rechaz\xF3 el desaf\xEDo.","Accept challenge":"Aceptar desaf\xEDo","Decline challenge":"Rechazar desaf\xEDo",Dismiss:"Cerrar","Select game type":"Seleccionar tipo de juego","Select game variant":"Seleccionar variante de juego","Game type":"Tipo de juego","{game} variant":"Variante de {game}","Table:":"Mesa:","Full size":"Tama\xF1o completo",Mini:"Mini","Shot time:":"Tiempo de tiro:","Rule:":"Regla:","Aim:":"Punter\xEDa:",Free:"Libre",Assist:"Asistida","Free aim":"Punter\xEDa libre","Aim assist":"Punter\xEDa asistida","Send message":"Enviar mensaje",Language:"Idioma","Eight Ball":"Bola 8","Nine Ball":"Bola 9",Snooker:"Snooker","Three Cushion":"Tres bandas",Sagu:"Sagu",Libre:"Libre","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"Tres bandas 5ft","3-Cushion (7)":"Tres bandas (7)","3-Cushion (30)":"Tres bandas (30)","3-Cushion analysis":"An\xE1lisis de tres bandas","Sagu Challenge":"Desaf\xEDo Sagu","Sagu (5)":"Sagu (5)","Billiard collections":"Colecciones de billar",Speedrun:"Contrarreloj",Trickshot:"Fantas\xEDa",Research:"Investigaci\xF3n",Exam:"Examen","Reds 3":"Rojas 3","Reds 6":"Rojas 6","Reds 10":"Rojas 10","Reds 15":"Rojas 15","3 reds":"Rojas 3","6 reds":"Rojas 6","10 reds":"Rojas 10","15 reds":"Rojas 15","Race to 7":"A 7 puntos","Race to 15":"Carrera a 15","Race to 25":"A 25 puntos","Race to 5":"Carrera a 5","Race to 11":"Carrera a 11","Use these parameters":"Usar estos par\xE1metros","Click to change name":"Clic para cambiar el nombre","Click to pick a nickname":"Haz clic para elegir un apodo","Customise settings":"Personalizar ajustes",Settings:"Ajustes",Preferences:"Preferencias",Graphics:"Gr\xE1ficos",Customise:"Personalizar",Links:"Enlaces","Recent visitors":"Visitantes recientes",HiScore:"R\xE9cord",Rankings:"Clasificaci\xF3n","Trophy Cabinet":"Vitrina de trofeos","Small Table (15)":"Mesa peque\xF1a (15)","Small Table (11)":"Mesa peque\xF1a (11)","Small Table (5)":"Mesa peque\xF1a (5)","Collaboration (15)":"Cooperativo (15)","Race to 15 (Free Aim)":"A 15 puntos (Tiro libre)","Free Aim (5)":"Punter\xEDa libre (5)","Eight Ball (Free Aim)":"Bola 8 (Punter\xEDa libre)","Eight Ball Mini (Free Aim)":"Bola 8 Mini (Punter\xEDa libre)","Nine Ball (Free Aim)":"Bola 9 (Punter\xEDa libre)","Nine Ball Mini (Free Aim)":"Bola 9 Mini (Punter\xEDa libre)","6 reds (Free Aim)":"Rojas 6 (Punter\xEDa libre)","Traditional (10)":"Tradicional (10)",Handicap:"Puntuaci\xF3n personalizada",Open:"Abrir",Close:"Cerrar","Close Arena":"Cerrar arena","Join Arena":"Unirse a la arena","Leave Arena":"Salir de la arena",Refresh:"Actualizar",Pair:"Emparejar",Berserk:"Berserk"},ko:{"Play Solo":"\uD63C\uC790 \uD50C\uB808\uC774","Play Online":"\uC628\uB77C\uC778 \uD50C\uB808\uC774","Solo Practice":"\uD63C\uC790 \uC5F0\uC2B5",Spectate:"\uAD00\uC804","Challenge {name}":"{name}\uC5D0\uAC8C \uB300\uACB0 \uC2E0\uCCAD",PLAY:"\uD50C\uB808\uC774",Cancel:"\uCDE8\uC18C",Accept:"\uC218\uB77D",Decline:"\uAC70\uC808",Challenge:"\uB3C4\uC804","Challenge from {name}":"{name}\uB2D8\uC758 \uB3C4\uC804","Waiting for {name} to accept.":"{name}\uB2D8\uC758 \uC218\uB77D\uC744 \uAE30\uB2E4\uB9AC\uB294 \uC911.","{name} declined.":"{name}\uB2D8\uC774 \uAC70\uC808\uD588\uC2B5\uB2C8\uB2E4.","Accept challenge":"\uB3C4\uC804 \uC218\uB77D","Decline challenge":"\uB3C4\uC804 \uAC70\uC808",Dismiss:"\uB2EB\uAE30","Select game type":"\uAC8C\uC784 \uC720\uD615 \uC120\uD0DD","Select game variant":"\uAC8C\uC784 \uBCC0\uD615 \uC120\uD0DD","Game type":"\uAC8C\uC784 \uC885\uB958","{game} variant":"{game} \uBCC0\uD615","Table:":"\uD14C\uC774\uBE14:","Full size":"\uC804\uCCB4 \uD06C\uAE30",Mini:"\uBBF8\uB2C8","Shot time:":"\uC0F7 \uC2DC\uAC04:","Rule:":"\uADDC\uCE59:","Aim:":"\uC870\uC900:",Free:"\uC790\uC720",Assist:"\uBCF4\uC870","Free aim":"\uC790\uC720 \uC870\uC900","Aim assist":"\uC870\uC900 \uBCF4\uC870","Send message":"\uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",Language:"\uC5B8\uC5B4","Eight Ball":"\uC5D0\uC774\uD2B8\uBCFC","Nine Ball":"\uB098\uC778\uBCFC",Snooker:"\uC2A4\uB204\uCEE4","Three Cushion":"\uC4F0\uB9AC\uCFE0\uC158",Sagu:"\uC0AC\uAD6C",Libre:"\uB9AC\uBE0C\uB808","Snooker 6r":"\uC2A4\uB204\uCEE4 6r","3-Cushion 5ft":"\uC4F0\uB9AC\uCFE0\uC158 5ft","3-Cushion (7)":"\uC4F0\uB9AC\uCFE0\uC158 (7)","3-Cushion (30)":"\uC4F0\uB9AC\uCFE0\uC158 (30)","3-Cushion analysis":"\uC4F0\uB9AC\uCFE0\uC158 \uBD84\uC11D","Sagu Challenge":"\uC0AC\uAD6C \uB3C4\uC804","Sagu (5)":"\uC0AC\uAD6C (5)","Billiard collections":"\uB2F9\uAD6C \uCEEC\uB809\uC158",Speedrun:"\uC2A4\uD53C\uB4DC\uB7F0",Trickshot:"\uD2B8\uB9AD\uC0F7",Research:"\uC5F0\uAD6C",Exam:"\uC2DC\uD5D8","Reds 3":"\uBE68\uAC04\uACF5 3","Reds 6":"\uBE68\uAC04\uACF5 6","Reds 10":"\uBE68\uAC04\uACF5 10","Reds 15":"\uBE68\uAC04\uACF5 15","3 reds":"\uBE68\uAC04\uACF5 3","6 reds":"\uBE68\uAC04\uACF5 6","10 reds":"\uBE68\uAC04\uACF5 10","15 reds":"\uBE68\uAC04\uACF5 15","Race to 7":"7\uC810 \uC120\uCDE8","Race to 15":"15\uC810 \uC120\uCDE8","Race to 25":"25\uC810 \uC120\uCDE8","Race to 5":"5\uC810 \uC120\uCDE8","Race to 11":"11\uC810 \uC120\uCDE8","Use these parameters":"\uC774 \uC124\uC815\uC73C\uB85C \uC2DC\uC791","Click to change name":"\uD074\uB9AD\uD558\uC5EC \uC774\uB984 \uBCC0\uACBD","Click to pick a nickname":"\uB20C\uB7EC\uC11C \uB2C9\uB124\uC784 \uC815\uD574 \uBCF4\uC138\uC694","Customise settings":"\uC124\uC815 \uBCC0\uACBD",Settings:"\uC124\uC815",Preferences:"\uD658\uACBD\uC124\uC815",Graphics:"\uADF8\uB798\uD53D",Customise:"\uC0AC\uC6A9\uC790 \uC9C0\uC815",Links:"\uB9C1\uD06C","Recent visitors":"\uCD5C\uADFC \uBC29\uBB38\uC790",HiScore:"\uD558\uC774\uC2A4\uCF54\uC5B4",Rankings:"\uB7AD\uD0B9","Trophy Cabinet":"\uD2B8\uB85C\uD53C \uC9C4\uC5F4\uC7A5","Small Table (15)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (15)","Small Table (11)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (11)","Small Table (5)":"\uBBF8\uB2C8 \uD14C\uC774\uBE14 (5)","Collaboration (15)":"\uD611\uB825\uC804 (15)","Race to 15 (Free Aim)":"15\uC810 \uC120\uCDE8 (\uC790\uC720 \uC870\uC900)","Free Aim (5)":"\uC790\uC720 \uC870\uC900 (5)","Eight Ball (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC (\uC790\uC720 \uC870\uC900)","Eight Ball Mini (Free Aim)":"\uC5D0\uC774\uD2B8\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","Nine Ball (Free Aim)":"\uB098\uC778\uBCFC (\uC790\uC720 \uC870\uC900)","Nine Ball Mini (Free Aim)":"\uB098\uC778\uBCFC \uBBF8\uB2C8 (\uC790\uC720 \uC870\uC900)","6 reds (Free Aim)":"\uBE68\uAC04\uACF5 6 (\uC790\uC720 \uC870\uC900)","Traditional (10)":"\uC815\uC2DD \uADDC\uCE59 (10)",Handicap:"\uD578\uB514\uCEA1",Open:"\uC5F4\uAE30",Close:"\uB2EB\uAE30","Close Arena":"\uC544\uB808\uB098 \uB2EB\uAE30","Join Arena":"\uC544\uB808\uB098 \uCC38\uAC00","Leave Arena":"\uC544\uB808\uB098 \uB098\uAC00\uAE30",Refresh:"\uC0C8\uB85C\uACE0\uCE68",Pair:"\uC0C1\uB300 \uCC3E\uAE30",Berserk:"\uBC84\uC11C\uD06C","Billiard hall manager":"\uB2F9\uAD6C\uC7A5 \uB9E4\uB2C8\uC800","Anonymous guest":"\uC775\uBA85 \uC190\uB2D8","Regular guest":"\uB2E8\uACE8 \uC190\uB2D8","Ramen sales":"\uB77C\uBA74 \uD310\uB9E4","Wi-Fi fee":"\uC640\uC774\uD30C\uC774 \uC0AC\uC6A9\uB8CC","Cat treats":"\uACE0\uC591\uC774 \uAC04\uC2DD","Total revenue":"\uB204\uC801 \uB9E4\uCD9C","Ramen +{amount}":"\u{1F35C} \uB77C\uBA74 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} \uC640\uC774\uD30C\uC774 -{amount}","Cat treats -{amount}":"\u{1F408} \uACE0\uC591\uC774 \uAC04\uC2DD -{amount}"},ja:{"Play Solo":"\u3072\u3068\u308A\u3067\u30D7\u30EC\u30A4","Play Online":"\u30AA\u30F3\u30E9\u30A4\u30F3\u3067\u30D7\u30EC\u30A4","Solo Practice":"\u30BD\u30ED\u7DF4\u7FD2",Spectate:"\u89B3\u6226","Challenge {name}":"{name}\u306B\u6311\u6226",PLAY:"\u30D7\u30EC\u30A4",Cancel:"\u30AD\u30E3\u30F3\u30BB\u30EB",Accept:"\u627F\u8A8D",Decline:"\u62D2\u5426",Challenge:"\u5BFE\u6226\u7533\u8FBC\u307F","Challenge from {name}":"{name}\u304B\u3089\u306E\u6311\u6226","Waiting for {name} to accept.":"{name}\u306E\u627F\u8A8D\u5F85\u3061\u3067\u3059\u3002","{name} declined.":"{name}\u304C\u62D2\u5426\u3057\u307E\u3057\u305F\u3002","Accept challenge":"\u6311\u6226\u3092\u627F\u8A8D","Decline challenge":"\u6311\u6226\u3092\u62D2\u5426",Dismiss:"\u9589\u3058\u308B","Select game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E\u3092\u9078\u629E","Select game variant":"\u30B2\u30FC\u30E0\u306E\u30D0\u30EA\u30A2\u30F3\u30C8\u3092\u9078\u629E","Game type":"\u30B2\u30FC\u30E0\u306E\u7A2E\u985E","{game} variant":"{game}\u306E\u30D0\u30EA\u30A2\u30F3\u30C8","Table:":"\u30C6\u30FC\u30D6\u30EB:","Full size":"\u30D5\u30EB\u30B5\u30A4\u30BA",Mini:"\u30DF\u30CB","Shot time:":"\u30B7\u30E7\u30C3\u30C8\u6642\u9593:","Rule:":"\u30EB\u30FC\u30EB:","Aim:":"\u30A8\u30A4\u30E0:",Free:"\u30D5\u30EA\u30FC",Assist:"\u30A2\u30B7\u30B9\u30C8","Free aim":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0","Aim assist":"\u30A8\u30A4\u30E0\u30A2\u30B7\u30B9\u30C8","Send message":"\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u308B",Language:"\u8A00\u8A9E","Eight Ball":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB","Nine Ball":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB",Snooker:"\u30B9\u30CC\u30FC\u30AB\u30FC","Three Cushion":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3",Sagu:"\u56DB\u7403",Libre:"\u30EA\u30D6\u30EC","Snooker 6r":"\u30B9\u30CC\u30FC\u30AB\u30FC 6r","3-Cushion 5ft":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 5ft","3-Cushion (7)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (7)","3-Cushion (30)":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3 (30)","3-Cushion analysis":"\u30B9\u30EA\u30FC\u30AF\u30C3\u30B7\u30E7\u30F3\u5206\u6790","Sagu Challenge":"\u56DB\u3064\u7403\u30C1\u30E3\u30EC\u30F3\u30B8","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u30D3\u30EA\u30E4\u30FC\u30C9\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",Speedrun:"\u30B9\u30D4\u30FC\u30C9\u30E9\u30F3",Trickshot:"\u30C8\u30EA\u30C3\u30AF\u30B7\u30E7\u30C3\u30C8",Research:"\u7814\u7A76",Exam:"\u691C\u5B9A","Reds 3":"\u8D64\u7403 3","Reds 6":"\u8D64\u7403 6","Reds 10":"\u8D64\u7403 10","Reds 15":"\u8D64\u7403 15","3 reds":"\u8D64\u7403 3","6 reds":"\u8D64\u7403 6","10 reds":"\u8D64\u7403 10","15 reds":"\u8D64\u7403 15","Race to 7":"7\u70B9\u5148\u53D6","Race to 15":"15\u70B9\u5148\u53D6","Race to 25":"25\u70B9\u5148\u53D6","Race to 5":"5\u70B9\u5148\u53D6","Race to 11":"11\u70B9\u5148\u53D6","Use these parameters":"\u3053\u306E\u8A2D\u5B9A\u3067\u958B\u59CB","Click to change name":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u540D\u524D\u3092\u5909\u66F4","Click to pick a nickname":"\u30AF\u30EA\u30C3\u30AF\u3057\u3066\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u3092\u9078\u307C\u3046","Customise settings":"\u8A2D\u5B9A\u3092\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Settings:"\u8A2D\u5B9A",Preferences:"\u74B0\u5883\u8A2D\u5B9A",Graphics:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9",Customise:"\u30AB\u30B9\u30BF\u30DE\u30A4\u30BA",Links:"\u30EA\u30F3\u30AF","Recent visitors":"\u6700\u8FD1\u306E\u8A2A\u554F\u8005",HiScore:"\u30CF\u30A4\u30B9\u30B3\u30A2",Rankings:"\u30E9\u30F3\u30AD\u30F3\u30B0","Trophy Cabinet":"\u30C8\u30ED\u30D5\u30A3\u30FC\u30AD\u30E3\u30D3\u30CD\u30C3\u30C8","Small Table (15)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (15)","Small Table (11)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (11)","Small Table (5)":"\u30DF\u30CB\u30C6\u30FC\u30D6\u30EB (5)","Collaboration (15)":"\u5354\u529B\u6226 (15)","Race to 15 (Free Aim)":"15\u70B9\u5148\u53D6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Free Aim (5)":"\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0 (5)","Eight Ball (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Eight Ball Mini (Free Aim)":"\u30A8\u30A4\u30C8\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Nine Ball Mini (Free Aim)":"\u30CA\u30A4\u30F3\u30DC\u30FC\u30EB \u30DF\u30CB\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","6 reds (Free Aim)":"\u8D64\u7403 6\uFF08\u30D5\u30EA\u30FC\u30A8\u30A4\u30E0\uFF09","Traditional (10)":"\u901A\u5E38\u30EB\u30FC\u30EB (10)",Handicap:"\u76EE\u6A19\u70B9\u6570\u8A2D\u5B9A",Open:"\u958B\u304F",Close:"\u9589\u3058\u308B","Close Arena":"\u30A2\u30EA\u30FC\u30CA\u3092\u9589\u3058\u308B","Join Arena":"\u30A2\u30EA\u30FC\u30CA\u306B\u53C2\u52A0","Leave Arena":"\u30A2\u30EA\u30FC\u30CA\u304B\u3089\u9000\u51FA",Refresh:"\u66F4\u65B0",Pair:"\u5BFE\u6226\u76F8\u624B\u3092\u63A2\u3059",Berserk:"\u30D0\u30FC\u30B5\u30FC\u30AF","Billiard hall manager":"\u30D3\u30EA\u30E4\u30FC\u30C9\u5834\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC","Anonymous guest":"\u533F\u540D\u306E\u304A\u5BA2\u3055\u3093","Regular guest":"\u5E38\u9023\u306E\u304A\u5BA2\u3055\u3093","Ramen sales":"\u30E9\u30FC\u30E1\u30F3\u8CA9\u58F2","Wi-Fi fee":"Wi-Fi\u5229\u7528\u6599","Cat treats":"\u732B\u306E\u304A\u3084\u3064","Total revenue":"\u7D2F\u8A08\u58F2\u4E0A","Ramen +{amount}":"\u{1F35C} \u30E9\u30FC\u30E1\u30F3 +{amount}","Wi-Fi -{amount}":"\u{1F4E1} Wi-Fi -{amount}","Cat treats -{amount}":"\u{1F408} \u732B\u306E\u304A\u3084\u3064 -{amount}"},tr:{"Play Solo":"Tek Oyna","Play Online":"\xC7evrimi\xE7i Oyna","Solo Practice":"Solo Pratik",Spectate:"\u0130zle","Challenge {name}":"{name} ile D\xFCello",PLAY:"OYNA",Cancel:"\u0130ptal",Accept:"Kabul Et",Decline:"Reddet",Challenge:"D\xFCello","Challenge from {name}":"{name} d\xFCello teklif etti","Waiting for {name} to accept.":"{name} kabul edene kadar bekleniyor.","{name} declined.":"{name} reddetti.","Accept challenge":"D\xFCelloyu kabul et","Decline challenge":"D\xFCelloyu reddet",Dismiss:"Kapat","Select game type":"Oyun t\xFCr\xFCn\xFC se\xE7","Select game variant":"Oyun varyant\u0131 se\xE7","Game type":"Oyun t\xFCr\xFC","{game} variant":"{game} varyant\u0131","Table:":"Masa:","Full size":"Tam boy",Mini:"Mini","Shot time:":"At\u0131\u015F s\xFCresi:","Rule:":"Kural:","Aim:":"Ni\u015Fan:",Free:"Serbest",Assist:"Yard\u0131ml\u0131","Free aim":"Serbest ni\u015Fan","Aim assist":"Ni\u015Fan yard\u0131m\u0131","Send message":"Mesaj g\xF6nder",Language:"Dil","Eight Ball":"Sekiz Top","Nine Ball":"Dokuz Top",Snooker:"Snooker","Three Cushion":"\xDC\xE7 Bant",Sagu:"Sagu",Libre:"Serbest","Snooker 6r":"Snooker 6r","3-Cushion 5ft":"\xDC\xE7 Bant 5ft","3-Cushion (7)":"\xDC\xE7 Bant (7)","3-Cushion (30)":"\xDC\xE7 Bant (30)","3-Cushion analysis":"\xDC\xE7 Bant analizi","Sagu Challenge":"Sagu Challenge","Sagu (5)":"Sagu (5)","Billiard collections":"Bilardo koleksiyonlar\u0131",Speedrun:"Speedrun",Trickshot:"Trickshot",Research:"Ara\u015Ft\u0131rma",Exam:"S\u0131nav","Reds 3":"3 K\u0131rm\u0131z\u0131","Reds 6":"6 K\u0131rm\u0131z\u0131","Reds 10":"10 K\u0131rm\u0131z\u0131","Reds 15":"15 K\u0131rm\u0131z\u0131","3 reds":"3 K\u0131rm\u0131z\u0131","6 reds":"6 K\u0131rm\u0131z\u0131","10 reds":"10 K\u0131rm\u0131z\u0131","15 reds":"15 K\u0131rm\u0131z\u0131","Race to 7":"7 Say\u0131ya Ula\u015F","Race to 15":"15 Say\u0131ya","Race to 25":"25 Say\u0131ya Ula\u015F","Race to 5":"5 Say\u0131ya","Race to 11":"11 Say\u0131ya","Use these parameters":"Bu ayarlarla ba\u015Fla","Click to change name":"\u0130smi de\u011Fi\u015Ftirmek i\xE7in t\u0131klay\u0131n","Click to pick a nickname":"T\u0131klay\u0131p bir takma ad se\xE7","Customise settings":"Ayarlar\u0131 \xF6zelle\u015Ftir",Settings:"Ayarlar",Preferences:"Tercihler",Graphics:"Grafikler",Customise:"\xD6zelle\u015Ftir",Links:"Ba\u011Flant\u0131lar","Recent visitors":"Son ziyaret\xE7iler",HiScore:"Rekor",Rankings:"S\u0131ralama","Trophy Cabinet":"Kupa Dolab\u0131","Small Table (15)":"K\xFC\xE7\xFCk Masa (15)","Small Table (11)":"K\xFC\xE7\xFCk Masa (11)","Small Table (5)":"K\xFC\xE7\xFCk Masa (5)","Collaboration (15)":"\u0130\u015Fbirli\u011Fi (15)","Race to 15 (Free Aim)":"15 Say\u0131ya Ula\u015F (Serbest Ni\u015Fan)","Free Aim (5)":"Serbest Ni\u015Fan (5)","Eight Ball (Free Aim)":"Sekiz Top (Serbest Ni\u015Fan)","Eight Ball Mini (Free Aim)":"Sekiz Top Mini (Serbest Ni\u015Fan)","Nine Ball (Free Aim)":"Dokuz Top (Serbest Ni\u015Fan)","Nine Ball Mini (Free Aim)":"Dokuz Top Mini (Serbest Ni\u015Fan)","6 reds (Free Aim)":"6 K\u0131rm\u0131z\u0131 (Serbest Ni\u015Fan)","Traditional (10)":"Geleneksel (10)",Handicap:"Hedef Puan\u0131",Open:"A\xE7",Close:"Kapat","Close Arena":"Arenay\u0131 kapat","Join Arena":"Arenaya Kat\u0131l","Leave Arena":"Arenadan Ayr\u0131l",Refresh:"Yenile",Pair:"E\u015Fle\u015F",Berserk:"Berserk"},zh:{"Play Solo":"\u55AE\u4EBA\u7DF4\u7FD2","Play Online":"\u7DDA\u4E0A\u5C0D\u6230","Solo Practice":"\u55AE\u4EBA\u7DF4\u7FD2",Spectate:"\u89C0\u6230","Challenge {name}":"\u6311\u6230 {name}",PLAY:"\u958B\u59CB",Cancel:"\u53D6\u6D88",Accept:"\u63A5\u53D7",Decline:"\u62D2\u7D55",Challenge:"\u6311\u6230","Challenge from {name}":"{name} \u7684\u6311\u6230","Waiting for {name} to accept.":"\u7B49\u5F85 {name} \u63A5\u53D7\u3002","{name} declined.":"{name} \u62D2\u7D55\u4E86\u3002","Accept challenge":"\u63A5\u53D7\u6311\u6230","Decline challenge":"\u62D2\u7D55\u6311\u6230",Dismiss:"\u95DC\u9589","Select game type":"\u9078\u64C7\u7403\u985E","Select game variant":"\u9078\u64C7\u73A9\u6CD5","Game type":"\u7403\u985E","{game} variant":"{game} \u73A9\u6CD5","Table:":"\u7403\u684C\uFF1A","Full size":"\u6A19\u6E96\u684C",Mini:"\u8FF7\u4F60","Shot time:":"\u51FA\u687F\u6642\u9593\uFF1A","Rule:":"\u898F\u5247\uFF1A","Aim:":"\u7784\u6E96\uFF1A",Free:"\u81EA\u7531",Assist:"\u8F14\u52A9","Free aim":"\u81EA\u7531\u7784\u6E96","Aim assist":"\u7784\u6E96\u8F14\u52A9","Send message":"\u50B3\u9001\u8A0A\u606F",Language:"\u8A9E\u8A00","Eight Ball":"\u516B\u865F\u7403","Nine Ball":"\u4E5D\u865F\u7403",Snooker:"\u65AF\u8AFE\u514B","Three Cushion":"\u4E09\u9846\u661F",Sagu:"\u56DB\u7403",Libre:"\u81EA\u7531\u7403","Snooker 6r":"\u65AF\u8AFE\u514B 6r","3-Cushion 5ft":"\u4E09\u9846\u661F 5ft","3-Cushion (7)":"\u4E09\u9846\u661F (7)","3-Cushion (30)":"\u4E09\u9846\u661F (30)","3-Cushion analysis":"\u4E09\u9846\u661F\u5206\u6790","Sagu Challenge":"\u56DB\u7403\u6311\u6230","Sagu (5)":"\u56DB\u7403 (5)","Billiard collections":"\u649E\u7403\u6536\u85CF",Speedrun:"\u901F\u901A",Trickshot:"\u82B1\u5F0F\u64CA\u7403",Research:"\u7814\u7A76",Exam:"\u6AA2\u5B9A","Reds 3":"\u7D05\u7403 3","Reds 6":"\u7D05\u7403 6","Reds 10":"\u7D05\u7403 10","Reds 15":"\u7D05\u7403 15","3 reds":"\u7D05\u7403 3","6 reds":"\u7D05\u7403 6","10 reds":"\u7D05\u7403 10","15 reds":"\u7D05\u7403 15","Race to 7":"\u6436 7 \u5206","Race to 15":"\u6436 15","Race to 25":"\u6436 25 \u5206","Race to 5":"\u6436 5","Race to 11":"\u6436 11","Use these parameters":"\u4F7F\u7528\u9019\u4E9B\u8A2D\u5B9A","Click to change name":"\u9EDE\u64CA\u4FEE\u6539\u540D\u7A31","Click to pick a nickname":"\u9EDE\u4E00\u4E0B\u9078\u500B\u66B1\u7A31","Customise settings":"\u81EA\u8A02\u8A2D\u5B9A",Settings:"\u8A2D\u5B9A",Preferences:"\u504F\u597D\u8A2D\u5B9A",Graphics:"\u5716\u5F62",Customise:"\u81EA\u8A02",Links:"\u9023\u7D50","Recent visitors":"\u6700\u8FD1\u8A2A\u5BA2",HiScore:"\u6700\u9AD8\u5206",Rankings:"\u6392\u540D","Trophy Cabinet":"\u734E\u76C3\u6AC3","Small Table (15)":"\u8FF7\u4F60\u7403\u684C (15)","Small Table (11)":"\u8FF7\u4F60\u7403\u684C (11)","Small Table (5)":"\u8FF7\u4F60\u7403\u684C (5)","Collaboration (15)":"\u5408\u4F5C\u6A21\u5F0F (15)","Race to 15 (Free Aim)":"\u6436 15 \u5206\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Free Aim (5)":"\u81EA\u7531\u7784\u6E96 (5)","Eight Ball (Free Aim)":"\u516B\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Eight Ball Mini (Free Aim)":"\u516B\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball (Free Aim)":"\u4E5D\u865F\u7403\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Nine Ball Mini (Free Aim)":"\u4E5D\u865F\u7403 \u8FF7\u4F60\uFF08\u81EA\u7531\u7784\u6E96\uFF09","6 reds (Free Aim)":"\u7D05\u7403 6\uFF08\u81EA\u7531\u7784\u6E96\uFF09","Traditional (10)":"\u6A19\u6E96\u898F\u5247 (10)",Handicap:"\u8B93\u5206\u5236",Open:"\u958B\u555F",Close:"\u95DC\u9589","Close Arena":"\u95DC\u9589\u7AF6\u6280\u5834","Join Arena":"\u52A0\u5165\u7AF6\u6280\u5834","Leave Arena":"\u96E2\u958B\u7AF6\u6280\u5834",Refresh:"\u91CD\u65B0\u6574\u7406",Pair:"\u914D\u5C0D",Berserk:"\u72C2\u6230"}},ta="locale",sa=["locale","selector_lang"];try{for(let o of sa)localStorage.removeItem(o)}catch{}var as=o=>is.some(e=>e.code===o);function ia(){if(!(typeof location>"u"))return new URLSearchParams(location.search).get(ta)?.trim().toLowerCase()||void 0}function na(){if(typeof navigator>"u")return;let o=navigator.languages?.length?navigator.languages:[navigator.language];for(let e of o){let t=String(e).toLowerCase().split("-")[0];if(as(t))return t}}function aa(){let o=ia();return o?as(o)?o:"en":na()??"en"}var ns=class{#s=aa();#e=new Set;constructor(){this.#t()}get lang(){return this.#s}get languages(){return is}t(e,t){let s=ea[this.#s]?.[e]??e;if(t)for(let[i,c]of Object.entries(t))s=s.replaceAll(`{${i}}`,String(c));return s}set(e){if(!(!as(e)||e===this.#s)){this.#s=e,this.#t();for(let t of this.#e)t(e)}}onChange(e){return this.#e.add(e),()=>this.#e.delete(e)}#t(){if(typeof document>"u")return;let{htmlLang:e}=is.find(t=>t.code===this.#s)??{};document.documentElement.lang=e??this.#s}},E=new ns,H=class extends Te{connectedCallback(){super.connectedCallback(),this._i18nUnsub=E.onChange(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this._i18nUnsub?.()}};var yt=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),oa={raceTo:"Race to",reds:"Reds",shotClock:"Shot clock",collaboration:"Collaboration",practice:"Practice"},Li=(o,e)=>o?Object.entries(o).filter(([,t])=>!(typeof t=="boolean"&&t===!1)).map(([t,s])=>{if(t.startsWith("handicap_")){let c=t.slice(9),h=e&&c===e?"Your handicap":"Handicap";return typeof s=="boolean"?h:`${h}: ${s}`}let i=oa[t]??t;return typeof s=="boolean"?i:`${i}: ${s}`}):[],os=class extends H{static properties={challenge:{type:Object},sent:{type:Object},myId:{type:String}};static styles=[X,$i,Ri];render(){return this.challenge?this._incoming(this.challenge):this.sent?this._sent(this.sent):S``}_incoming(e){let t={...e.options};if(Object.keys(t).some(i=>i.startsWith("handicap_"))){let i=localStorage.getItem(`handicap_${e.ruleType}`)||"15";t["handicap_"+this.myId]=i}let s=Li(t,this.myId);return S` <div class="banner">
      <div class="details">
        ${Qt(e.ruleType)} ${E.t(Xt(e.ruleType))}
      </div>
      <strong
        >${E.t("Challenge from {name}",{name:e.challengerName})}</strong
      >
      <div class="details">${s.map(i=>S`<span>${i}</span>`)}</div>
      <div class="row">
        <button
          class="btn-accept"
          aria-label=${E.t("Accept challenge")}
          @click=${()=>yt(this,"accept")}
        >
          ${E.t("Accept")}
        </button>
        <button
          class="btn-decline"
          aria-label=${E.t("Decline challenge")}
          @click=${()=>yt(this,"decline")}
        >
          ${E.t("Decline")}
        </button>
      </div>
    </div>`}_sent(e){let t=e.status==="pending",s=Li(e.options,this.myId);return S` <div class="banner ${e.status}">
      <div class="details">
        ${Qt(e.ruleType)} ${E.t(Xt(e.ruleType))}
      </div>
      ${s.length>0?S`<div class="details">${s.map(i=>S`<span>${i}</span>`)}</div>`:""}
      <strong
        >${t?E.t("Waiting for {name} to accept.",{name:e.recipientName}):E.t("{name} declined.",{name:e.recipientName})}</strong
      >
      <div class="row">
        ${t?S`<button
                class="btn-leave"
                @click=${()=>yt(this,"cancel")}
              >
                ${E.t("Cancel")}
              </button>`:S`<button
                aria-label=${E.t("Dismiss")}
                @click=${()=>yt(this,"dismiss")}
              >
                ✕
              </button>`}
      </div>
    </div>`}};customElements.define("challenge-banner",os);var vt=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),rs=class o extends H{static properties={userId:{type:String},userName:{type:String},_expanded:{state:!0},_handicap:{state:!0}};static styles=[X,$e,Ai];static SECTIONS=[{key:"eightball",label:"Eight Ball",img:"assets/eightball.png",rules:[{id:"eightball",label:"Eight Ball",img:"assets/eightball.png"},{id:"eightball",label:"Eight Ball (Free Aim)",img:"assets/eightball.png",options:{freeaim:"true"}},{id:"eightball",label:"Eight Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"nineball",label:"Nine Ball",img:"assets/nineball.png",rules:[{id:"nineball",label:"Nine Ball",img:"assets/nineball.png"},{id:"nineball",label:"Nine Ball (Free Aim)",img:"assets/nineball.png",options:{freeaim:"true"}},{id:"nineball",label:"Nine Ball Mini (Free Aim)",img:"assets/baby.png",options:{freeaim:"true",tableSize:"6"}}]},{key:"snooker",label:"Snooker",img:"assets/snooker.png",rules:[{id:"snooker",label:"3 reds",img:"assets/baby.png",options:{reds:"3",tableSize:"6"}},{id:"snooker",label:"6 reds",img:"assets/snooker.png",options:{reds:"6",tableSize:"12"}},{id:"snooker",label:"10 reds",img:"assets/snooker.png",options:{reds:"10",tableSize:"12"}},{id:"snooker",label:"15 reds",img:"assets/snooker.png",options:{reds:"15",tableSize:"12"}},{id:"snooker",label:"6 reds (Free Aim)",img:"assets/snooker.png",options:{freeaim:"true",reds:"6",tableSize:"12"}}]},{key:"threecushion",label:"Three Cushion",img:"assets/threecushion.png",rules:[{id:"threecushion",label:"Small Table (15)",img:"assets/baby.png",options:{raceTo:"15",collaboration:!0,shotClock:"60",tableSize:"5"}},{id:"threecushion",label:"Race to 7",img:"assets/threecushion.png",options:{raceTo:"7"}},{id:"threecushion",label:"Race to 25",img:"assets/threecushion.png",options:{raceTo:"25"}},{id:"threecushion",label:"Collaboration (15)",img:"assets/threecushion.png",options:{raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Race to 15 (Free Aim)",img:"assets/threecushion.png",options:{freeaim:"true",raceTo:"15",collaboration:!0,shotClock:"60"}},{id:"threecushion",label:"Traditional (10)",img:"assets/threecushion.png",options:{raceTo:"10",practice:!1,shotClock:"45"}},{id:"threecushion",label:"Handicap",img:"assets/threecushion.png",options:{handicap:!0}}]},{key:"sagu",label:"Sagu",img:"assets/sagu.png",rules:[{id:"sagu",label:"Small Table (5)",img:"assets/baby.png",options:{raceTo:"5",tableSize:"5"}},{id:"sagu",label:"Race to 5",img:"assets/sagu.png",options:{raceTo:"5"}},{id:"sagu",label:"Race to 11",img:"assets/sagu.png",options:{raceTo:"11"}},{id:"sagu",label:"Handicap",img:"assets/sagu.png",options:{handicap:!0}}]},{key:"libre",label:"Libre",img:"assets/libre.png",rules:[{id:"libre",label:"Small Table (11)",img:"assets/baby.png",options:{raceTo:"11",tableSize:"5"}},{id:"libre",label:"Race to 11",img:"assets/libre.png",options:{raceTo:"11",shotClock:"30"}},{id:"libre",label:"Race to 25",img:"assets/libre.png",options:{raceTo:"25",shotClock:"30"}},{id:"libre",label:"Free Aim (5)",img:"assets/baby.png",options:{freeaim:"true",raceTo:"5",tableSize:"5",shotClock:"20"}},{id:"libre",label:"Handicap",img:"assets/libre.png",options:{handicap:!0,shotClock:"30"}}]}];constructor(){super(),this._expanded=null,this._handicap=15}_loadHandicap(e){let t=localStorage.getItem(`handicap_${e}`);if(t!==null){let s=parseInt(t,10);if(!isNaN(s)&&s>=5&&s<=30){this._handicap=s;return}}this._handicap=15}_onHandicapChange(e){let t=parseInt(e.target.value,10);this._handicap=t,this._expanded&&localStorage.setItem(`handicap_${this._expanded}`,String(t))}_toggle(e){let t=this._expanded===e;this._expanded=t?null:e,t||o.SECTIONS.find(i=>i.key===e)?.rules.some(i=>i.options?.handicap===!0)&&this._loadHandicap(e)}render(){return this.userId?S` <div
      class="backdrop"
      @click=${e=>e.target===e.currentTarget&&vt(this,"cancel")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label=${E.t("Select game type")}
      >
        <h3>${E.t("Challenge {name}",{name:this.userName})}</h3>
        <div class="sections">
          ${o.SECTIONS.map(e=>S` <div class="section">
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
                  ${e.rules.map(t=>S` <button
                        class="rule btn-challenge"
                        @click=${()=>{let s=t.options?{...t.options}:{};s.handicap===!0&&(s.handicap=String(this._handicap)),vt(this,"confirm",{ruleType:t.id,options:s})}}
                      >
                        <span class="icon-wrap">
                          <img src=${t.img} alt=${E.t(t.label)} />
                          ${t.options&&t.options.handicap!==!0?S`<span class="badge">${Ii(t.options)}</span>`:""}
                        </span>
                        ${t.options?.handicap===!0?S`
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
                              `:S`${E.t(t.label)}`}
                      </button>`)}
                </div>
              </div>`)}
        </div>
        <button
          class="msg-btn"
          type="button"
          aria-label=${E.t("Send message")}
          @click=${()=>vt(this,"message")}
        >
          💬
        </button>
        <button class="cancel" @click=${()=>vt(this,"cancel")}>
          ${E.t("Cancel")}
        </button>
      </div>
    </div>`:S``}};customElements.define("challenge-modal",rs);var wt=(o,e,t)=>o.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0})),ra=/[.,!?;:)\]}'"»]+$/,la=(o="")=>{let e=String(o),t=[],s=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+)/gi,i=0,c;for(;(c=s.exec(e))!==null;){let h=c[0].replace(ra,"");c.index>i&&t.push(e.slice(i,c.index)),t.push(S`<a
        href=${/^www\./i.test(h)?`https://${h}`:h}
        target="_blank"
        rel="noopener noreferrer"
        >${h}</a
      >`),t.push(e.slice(c.index+h.length,c.index+c[0].length)),i=c.index+c[0].length}return i<e.length&&t.push(e.slice(i)),t},ls=class extends j{static properties={lobby:{type:Object},paused:{type:Boolean},targetId:{type:String},targetName:{type:String},_messages:{state:!0},_unread:{state:!0}};static styles=[X,$e,A`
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
    `];constructor(){super(),this._messages=new Map,this._unread=new Map,this._lobbyBound=!1}willUpdate(e){e.has("lobby")&&this.lobby&&!this._lobbyBound&&(this._lobbyBound=!0,this.lobby.onChat(t=>{if(this.paused)return;let s=t.senderId,i=[...this._messages.get(s)??[],t];if(this._messages=new Map(this._messages).set(s,i),s!==this.targetId){let c=(this._unread.get(s)??0)+1;this._unread=new Map(this._unread).set(s,c),wt(this,"unread-changed",{userId:s,count:c})}this.requestUpdate()})),e.has("targetId")&&this.targetId&&this._unread.has(this.targetId)&&(this._unread=new Map(this._unread).set(this.targetId,0),wt(this,"unread-changed",{userId:this.targetId,count:0}))}_send(e){e.preventDefault();let t=this.shadowRoot.querySelector("input"),s=t.value.trim();if(!s||!this.lobby||!this.targetId)return;this.lobby.sendChat(this.targetId,s);let c={messageType:"chat",senderId:this.lobby.currentUser.userId,recipientId:this.targetId,text:s},h=[...this._messages.get(this.targetId)??[],c];this._messages=new Map(this._messages).set(this.targetId,h),t.value="",this.requestUpdate()}updated(e){if(e.has("targetId")){let t=this.shadowRoot.querySelector(".thread");t&&(t.scrollTop=t.scrollHeight);let s=this.shadowRoot.querySelector("input");s&&s.focus()}else if(e.has("_messages")){let t=e.get("_messages");if(this._messages.get(this.targetId)!==t?.get(this.targetId)){let s=this.shadowRoot.querySelector(".thread");s&&(s.scrollTop=s.scrollHeight)}}}render(){if(!this.targetId)return S``;let e=this.lobby?.currentUser?.userId,t=this._messages.get(this.targetId)??[];return S` <div
      class="backdrop"
      @click=${s=>s.target===s.currentTarget&&wt(this,"close")}
    >
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Chat with ${this.targetName}"
      >
        <h3>💬 ${this.targetName}</h3>
        <div class="thread">
          ${t.length===0?S`<div class="empty">No messages yet</div>`:t.map(s=>S`<div
                      class="msg ${s.senderId===e?"mine":"theirs"}"
                    >
                      ${la(s.text)}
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
        <button class="cancel" @click=${()=>wt(this,"close")}>
          Close
        </button>
      </div>
    </div>`}};customElements.define("message-modal",ls);var ca=[{userId:"bot-clawbreak",userName:"ClawBreak",isBot:!0,meta:{country:"BOT"}},{userId:"bot-thefarjaw",userName:"TheFarJaw",isBot:!0,meta:{country:"BOT"}}],cs=class extends j{static properties={theme:{type:String,reflect:!0,attribute:"theme"},handoff:{type:Boolean},ruleType:{type:String,attribute:"rule-type"},noVersion:{type:Boolean,attribute:"no-version"}};static styles=[He,A`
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
    `];#s={...xi,settled:!1};#e=null;#t;#n;#r;#l=null;#a=null;#d=new Map;#i=null;#h=null;#p=!1;constructor(){super(),this.#t=I.clientId,this.#n=I.userName;let e=new URLSearchParams(location.search),t=e.get("opponent.userId"),s=e.get("tournamentId")||e.get("arenaId")||e.get("arena");if(t&&!s){let c={},h=e.get("tableSize")||e.get("tablesize");h&&(c.tableSize=h);let f=e.get("raceTo")||e.get("raceto");f&&(c.raceTo=f);let u=e.get("shotClock")||e.get("shotclock");u&&(c.shotClock=u);let w=e.get("reds");w&&(c.reds=w);let C=e.get("freeaim");C&&(c.freeaim=C);let k=e.get("collaboration");k&&(c.collaboration=k);let x=e.get("practice");x&&(c.practice=x);let d=(e.get("acceptTableId")||"").trim(),B={opponentId:t,opponentName:e.get("opponent.userName")||t,ruleType:e.get("ruletype")||"nineball",nextTurnId:e.get("nextTurnId"),options:Object.keys(c).length>0?c:void 0};/^[\w-]{1,64}$/.test(d)?this.#h={...B,tableId:d}:this.#i=B;let $=new URL(location.href);$.searchParams.delete("opponent.userId"),$.searchParams.delete("opponent.userName");let Y=[];for(let G of $.searchParams.keys())(G.startsWith("opponent.")||G.startsWith("custom."))&&Y.push(G);for(let G of Y)$.searchParams.delete(G);$.searchParams.delete("ruletype"),$.searchParams.delete("nextTurnId"),$.searchParams.delete("tableSize"),$.searchParams.delete("tablesize"),$.searchParams.delete("raceTo"),$.searchParams.delete("raceto"),$.searchParams.delete("shotClock"),$.searchParams.delete("shotclock"),$.searchParams.delete("reds"),$.searchParams.delete("freeaim"),$.searchParams.delete("collaboration"),$.searchParams.delete("practice"),$.searchParams.delete("acceptTableId"),history.replaceState(null,"",$)}let i=`https://${ze}`;(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&(i=`${location.protocol==="https:"?"https:":"http:"}//${location.host}`),this.#r=new dt({baseUrl:i})}connectedCallback(){super.connectedCallback(),this._syncTheme(),this._onThemeChanged=()=>this._syncTheme(),document.addEventListener("theme-changed",this._onThemeChanged),this._onUserChanged=e=>{this.#t=e.detail.userId,this.#n=e.detail.userName,this.#e?this.#e.updatePresence({userId:this.#t,userName:this.#n}).catch(t=>console.error("Failed to update presence:",t)):this._connect().catch(t=>console.error("Lobby connect failed:",t))},document.addEventListener("user-name-changed",this._onUserChanged),this.addEventListener("challenge",this._onListChallenge),this.addEventListener("open-chat",this._onListChat),this.addEventListener("spectate",this._onListSpectate),this._connect().catch(e=>console.error("Lobby connect failed:",e))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("theme-changed",this._onThemeChanged),document.removeEventListener("user-name-changed",this._onUserChanged),this.removeEventListener("challenge",this._onListChallenge),this.removeEventListener("open-chat",this._onListChat),this.removeEventListener("spectate",this._onListSpectate);try{this.#e?.leave(),this.#r?.stop()}catch{}}_syncTheme(){let e=null;try{e=localStorage.getItem("theme")}catch{}this.theme=document.documentElement.getAttribute("theme")||e||"dark"}_onListChallenge=e=>{this.openChallenge(e.detail)};_onListChat=e=>{this.openChat(e.detail)};_onListSpectate=e=>{let t=e.detail;window.location.href=Ei({tableId:t.tableId,userId:this.#t,userName:this.#n,ruleType:t.ruleType||"nineball",options:t.options})};openChallenge(e){let t=this.#g.find(s=>s.userId===e);this.#l={userId:e,userName:t?.userName??e},this.requestUpdate()}openChat(e){let t=this.#g.find(s=>s.userId===e);this.#a={userId:e,userName:t?.userName??e},this.requestUpdate()}dispatch(e){let t=this.#s.currentMatch;this.#s=Si(this.#s,{...e,myId:this.#t}),e.type==="CHALLENGE_MSG"&&this.#u(e.payload);let s=this.#s.currentMatch;s&&(!t||t.tableId!==s.tableId)&&this.#c("match-ready",{match:s,userId:this.#t,userName:this.#n,custom:this.localCustom}),this.#c("lobby-state",this.#s),this.requestUpdate()}#c(e,t){this.dispatchEvent?.(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#f(){if(!this.#i||!this.#s.connected)return;let e=this.#i.opponentId;!this.#m&&this.#s.users.some(t=>t.userId===e)&&this.#w(e,this.#i.ruleType,this.#i.options,this.#i.nextTurnId)}#b(){let e=this.#h;if(this.#h=null,!(!e||!this.#s.connected)){if(!this.#o.some(t=>t.userId===e.opponentId)){this.#i=e,this.#f();return}this.dispatch({type:"CHALLENGE_MSG",payload:{type:"offer",challengerId:e.opponentId,challengerName:e.opponentName,challengeeId:this.#t,ruleType:e.ruleType,tableId:e.tableId,options:e.options,nextTurnId:e.nextTurnId}}),this.#v(e.opponentId,e.nextTurnId).catch(t=>console.error("Handoff accept failed:",t))}}#u(e){if(this.#i&&(e.challengerId===this.#i.opponentId||e.challengeeId===this.#i.opponentId)&&(e.type==="decline"||e.type==="cancel")&&(this.#i=null),e.type==="offer"&&e.challengeeId===this.#t&&this.#i&&this.#i.opponentId===e.challengerId){let t=this.#i.nextTurnId;this.#i=null;let s=this.#m;s&&s.challengeeId===e.challengerId&&s.status==="pending"?this.#t<e.challengerId&&this.#v(e.challengerId,t).catch(i=>console.error("Simultaneous auto-accept failed:",i)):this.#v(e.challengerId,t).catch(i=>console.error("Auto-join accept failed:",i))}}get state(){return this.#s}get lobby(){return this.#e}get users(){return this.#s.users}get visibleUsers(){return this.#g}get myId(){return this.#t}get myName(){return this.#n}get pendingChats(){return this.#d}get#o(){return this.#s.users}get#y(){return Object.values(this.#s.challenges).find(e=>e.challengeeId===this.#t&&e.status==="pending")}get#m(){return Object.values(this.#s.challenges).find(e=>e.challengerId===this.#t)}get#g(){return[...this.#o,...ca]}get localCustom(){let e=I.getCustom();if(e.emoji===void 0||e.emoji===null){let t=this.#o.find(s=>s.userId===this.#t)?.meta?.country;if(t)return{...e,emoji:be(t).emoji}}return e}async _connect(){this.noVersion||this.#r.setVersion(ut(pt)),this.#e=await this.#r.joinLobby({messageType:"presence",type:"join",userId:this.#t,userName:this.#n,...this.ruleType?{ruleType:this.ruleType}:{}},{onChallengeSent:()=>Fe("createTable"),onChallengeAccepted:()=>Fe("joinTable")}),this.#c("lobby-ready",{lobby:this.#e}),this.dispatch({type:"CONNECTED",payload:!0}),this.dispatch({type:"SETTLED",payload:!1}),this.#e.onUsersChange(e=>{this.dispatch({type:"USERS_UPDATE",payload:e}),this.#c("users-change",e)}),this.#e.onChat?.(e=>{if(this.#p||!e?.text||!this.handoff)return;let t=this.#o.find(s=>s.userId===e.senderId)?.userName||e.senderId;this.#a={userId:e.senderId,userName:t},this.requestUpdate()}),this.#e.onChallenge(e=>{e.options?.tournamentId||this.#p||(this.dispatch({type:"CHALLENGE_MSG",payload:e}),this.#e.settled&&e.type==="offer"&&e.challengeeId===this.#t&&document.hidden&&typeof Notification<"u"&&Notification.permission==="granted"&&new Notification("Challenge received!",{body:`${e.challengerName} challenged you to ${e.ruleType}`,icon:"/assets/threecushion.png"}))}),this.#e.onSettled(async()=>{this.dispatch({type:"SETTLED",payload:!0}),this.#h?this.#b():this.#f(),await this.updateComplete,this.querySelector?.("online-users")?.autoExpandIfSupported?.()})}async#w(e,t,s,i){this.#i&&this.#i.opponentId===e||(this.#i=null);let h=this.#g.find(u=>u.userId===e);if(h?.isBot){this.#c("bot-challenge",{user:h,ruleType:t,options:s,userId:this.#t,userName:this.#n,custom:this.localCustom});return}let f=this.#e?await this.#e.challenge(e,t,s,i,this.localCustom):"test-"+Math.random().toString(36).slice(2,4);this.dispatch({type:"CHALLENGE_SENT",payload:{challengerId:this.#t,challengeeId:e,recipientName:h?.userName||e,ruleType:t,options:s,tableId:f,nextTurnId:i}})}async#x(){this.#i=null;let e=this.#m;e?.status==="pending"&&(this.#e&&await this.#e.cancelChallenge(e.challengeeId,e.ruleType),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId}))}async#v(e,t){let s=e?this.#s.challenges[e]:this.#y;if(!s)return;let i={...s.options};if(Object.keys(i).some(c=>c.startsWith("handicap_"))){let c=localStorage.getItem(`handicap_${s.ruleType}`)||"15";i["handicap_"+this.#t]=c}this.#e&&await this.#e.acceptChallenge(s.challengerId,s.ruleType,s.tableId,i,s.challengerName,t,this.localCustom),this.dispatch({type:"CHALLENGE_MSG",payload:{type:"accept",challengerId:s.challengerId,challengerName:s.challengerName,challengeeId:this.#t,ruleType:s.ruleType,tableId:s.tableId,options:i,nextTurnId:t,custom:this.localCustom}}),this.#i=null}#S(){let e=this.#y;if(!e)return;let t=new URL("../lobby",location.href);t.searchParams.set("action","join"),t.searchParams.set("acceptTableId",e.tableId),t.searchParams.set("ruletype",e.ruleType),t.searchParams.set("opponent.userId",e.challengerId),t.searchParams.set("opponent.userName",e.challengerName||e.challengerId),e.nextTurnId&&t.searchParams.set("nextTurnId",e.nextTurnId);for(let[s,i]of Object.entries(e.options??{}))t.searchParams.set(s,String(i));location.href=t.toString()}async#C(){this.#i=null;let e=this.#y;e&&(this.#e&&await this.#e.declineChallenge(e.challengerId,e.ruleType,e.challengerName),this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengerId}))}#k(){this.#i=null;let e=this.#m;e&&this.dispatch({type:"CHALLENGE_DISMISS",payload:e.challengeeId})}logInfo(){let e=[...this.#g].filter(t=>t.meta?.country!=="BOT").map(t=>{let{meta:s={},...i}=t,{ts:c,...h}=s;return{...i,meta:h}});console.log("=== USERS ==="),console.log(JSON.stringify(e,null,2)),console.log("=== MY INFO ==="),console.log(JSON.stringify({myId:this.#t,myName:this.#n})),console.log("=== NCHAN RECORDED MESSAGES ==="),console.log(this.#r.recordedMessages)}pausePresence(){this.#e?.pauseHeartbeat()}resumePresence(){this.#e?.resumeHeartbeat(),this.refreshPresence()}refreshPresence(){this.#e?.syncPresence({type:"heartbeat"}).catch(e=>console.error("lobby-session: refreshPresence failed",e))}pauseMessages(){this.#p=!0,this.#a=null,this.requestUpdate()}resumeMessages(){this.#p=!1,this.requestUpdate()}render(){let e=this.#l;return S`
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
    `}};customElements.define("lobby-session",cs);var da=[[4352,4447,1],[11904,42191,1],[44032,55203,1],[63744,64255,1],[65040,65135,1],[65280,65376,1],[65504,65510,1],[127744,129791,1.25],[131072,195103,1]],Pi=o=>{let e=0,t=0;for(let s of o){let i=s.codePointAt(0),c=da.find(([h,f])=>i>=h&&i<=f);c?t+=c[2]:e++}return!e&&!t&&(e=1),`calc(${e}ch + ${+t.toFixed(2)}em)`},ds=class extends H{static properties={_dotColor:{state:!0}};static styles=Mi;constructor(){super(),this._clientId=I.clientId,this._name=I.userName,this._dotColor=I.isForcedId?"#9fca10ff":"#4caf50"}_commit(e){let t=e.trim().slice(0,12)||ss();this._name=t,I.set(this._clientId,t),this.dispatchEvent(new CustomEvent("user-name-changed",{bubbles:!0,composed:!0,detail:{userId:this._clientId,userName:t}}))}_onBadgeClick(e){let t=this.renderRoot?.querySelector("input");t&&e.target!==t&&t.focus()}_onKeydown(e){e.key==="Enter"&&(e.preventDefault(),!(e.isComposing||e.keyCode===229)&&e.target.blur())}render(){if(te)return S``;let e=I.userName,t=gt(e),s=t?E.t("Click to change name"):void 0;return this.classList.toggle("anon",t),S` <div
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
        style="width: ${Pi(e)}"
        aria-label="Display name"
        @input=${i=>i.target.style.width=Pi(i.target.value)}
        @change=${i=>this._commit(i.target.value)}
        @keydown=${this._onKeydown}
      />
      ${t?S`<span class="pencil">🖉</span>`:""}
    </div>`}};customElements.define("user-badge",ds);var Ni="visits",ha=1e4,pa=o=>{if(!gt(o))return 0;try{let e=Number(localStorage.getItem(Ni)||0)+1;return localStorage.setItem(Ni,String(e)),e}catch{return 0}},ua=o=>o>2&&o%3===0,hs=class extends H{static properties={_hint:{state:!0}};static styles=A`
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
  `;constructor(){super(),this._hint=!1}connectedCallback(){if(super.connectedCallback(),!this._counted){this._counted=!0;let e=new URLSearchParams(window.location.search);this._hint=!te&&!e.has("nohint")&&ua(pa(I.userName)),this._hint&&(this._timer=setTimeout(()=>this._hint=!1,ha)),this._onNameChanged=()=>this._hint=!1,window.addEventListener("user-name-changed",this._onNameChanged)}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._timer),this._onNameChanged&&window.removeEventListener("user-name-changed",this._onNameChanged)}render(){return this._hint?S`<div class="name-hint" role="status">
      ${E.t("Click to pick a nickname")}
    </div>`:S``}};customElements.define("name-hint",hs);var xt=null,fa=()=>(xt||(xt=fetch(`${De}/api/arena/winners`).then(o=>o.ok?o.json():Promise.reject(new Error(String(o.status)))).then(o=>Array.isArray(o?.winners)?o.winners.filter(e=>e&&typeof e=="object"&&typeof e.userName=="string"):[]).catch(()=>(xt=null,null))),xt),ps=class extends Te{static styles=A`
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
  `;constructor(){super(),this._trophies=[],this._trophyCheckedFor=null,this._winners=null,this._observer=null,this._idleTimer=null,this._started=!1}connectedCallback(){super.connectedCallback(),te||this._startLazy()}disconnectedCallback(){this._observer?.disconnect(),this._observer=null,this._idleTimer&&(clearTimeout(this._idleTimer),this._idleTimer=null),super.disconnectedCallback()}_startLazy(){this._started||(this._started=!0,typeof IntersectionObserver<"u"?(this._observer=new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&(this._observer.disconnect(),this._observer=null,this._load())}),this._observer.observe(this)):this._whenIdle(()=>this._load()))}_whenIdle(e){typeof requestIdleCallback=="function"?requestIdleCallback(()=>e()):this._idleTimer=setTimeout(e,200)}async _load(){this._winners=await fa(),this._recheck()}_recheck(){let e=(I.userName||"").trim();if(!e||!this._winners){this._trophies.length&&(this._trophies=[],this.requestUpdate());return}if(this._trophyCheckedFor===e)return;this._trophyCheckedFor=e;let t=this._winners.filter(s=>typeof s.userName=="string"&&s.userName.trim()===e);JSON.stringify(t)!==JSON.stringify(this._trophies)&&(this._trophies=t,this.requestUpdate())}willUpdate(){this._recheck()}render(){return te||!this._trophies.length?S``:S`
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
    `}};customElements.define("trophy-item",ps);var ma=`https://${ze}/api/stats`,us=class extends j{static styles=A`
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
  `;connectedCallback(){super.connectedCallback(),fetch(ma,{mode:"cors"}).then(e=>e.json()).then(e=>{this._data=e,this.requestUpdate()}).catch(()=>{this._err=!0,this.requestUpdate()})}_formatUptime(e){if(!e)return"";let t=[];return e.days&&t.push(`${e.days}d`),e.hours&&t.push(`${e.hours}h`),e.mins!==void 0&&t.push(`${e.mins}m`),t.join(" ")}_countryCounts(e){let t={};for(let s of Object.values(e)){let i=s.split("|")[0]||"XX";t[i]=(t[i]??0)+1}return Object.entries(t).sort((s,i)=>i[1]-s[1])}render(){if(this._err)return S`<span class="loading">Could not load stats.</span>`;if(!this._data)return S`<span class="loading">Loading…</span>`;let{uptime:e,ip_cache:t}=this._data,s=this._countryCounts(t??{}),i=s.reduce((c,[,h])=>c+h,0);return S` <div class="uptime">
        ${i} unique
        visitors${e?S` in <a href="https://billiards-network.onrender.com/dashboard.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">⏱</a> ${this._formatUptime(e)}`:""}
      </div>
      <ul>
        ${s.map(([c,h])=>S`
            <li>
              ${be(c).emoji} <span>${c}</span>
              <span class="count">${h}</span>
            </li>
          `)}
      </ul>`}};customElements.define("stats-panel",us);var fs=class o extends H{static properties={_open:{state:!0},_notifEnabled:{state:!0},_copied:{state:!0},_picker:{state:!0},_ping:{state:!0}};static LOD_LABELS=["pixelated","polygons","high poly","shaders","antialiased"];static styles=[X,$e,A`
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
    `];constructor(){super(),this._open=!1,this._copied=!1,this._picker=null,this._theme=document.documentElement.getAttribute("theme")||"light",this._notifEnabled=typeof Notification<"u"&&Notification.permission==="granted",this._ping=null,this._pingTimer=null,this._pingSamples=0,this._onKeydown=this._onKeydown.bind(this),this._onMessage=this._onMessage.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeydown),window.addEventListener("message",this._onMessage)}disconnectedCallback(){this._stopPing(),super.disconnectedCallback(),window.removeEventListener("keydown",this._onKeydown),window.removeEventListener("message",this._onMessage)}_onMessage(e){e.data?.type==="done"&&(this._picker=null)}_onKeydown(e){e.key==="Escape"&&(this._picker?this._picker=null:this._open&&this._close())}_toggle(e){e.stopPropagation(),this._open=!this._open,this._open?this._startPing():this._stopPing()}_close(){this._open=!1,this._picker=null,this._stopPing()}_startPing(){this._stopPing(),this._ping=null,this._samplePing()}_stopPing(){this._pingTimer&&(clearTimeout(this._pingTimer),this._pingTimer=null),this._pingSamples=0}async _samplePing(){let e=new AbortController,t=setTimeout(()=>e.abort(),2e3),s=performance.now();try{let i=await fetch(vi,{cache:"no-store",signal:e.signal});if(!i.ok)throw new Error(`Ping failed: ${i.status}`);this._ping=`${((performance.now()-s)/1e3).toFixed(2)} sec`}catch{this._ping="\u2014"}finally{clearTimeout(t)}if(this._pingSamples++,this._open&&this._pingSamples<20){let i=Math.max(0,2e3-(performance.now()-s));this._pingTimer=setTimeout(()=>this._samplePing(),i)}else this._pingTimer=null}_setTheme(e){let t=e.target.checked?"dark":"light";this._theme=t,document.documentElement.setAttribute("theme",t),localStorage.setItem("theme",t),this.dispatchEvent(new CustomEvent("theme-changed",{detail:t,bubbles:!0,composed:!0}))}_share(){navigator.share&&/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)?navigator.share({title:document.title,url:location.href}):navigator.clipboard.writeText(location.href).then(()=>{this._copied=!0,setTimeout(()=>{this._copied=!1},2e3)})}async _toggleNotifications(e){if(e.target.checked&&typeof Notification<"u"){let t=await Notification.requestPermission();this._notifEnabled=t==="granted"}else this._notifEnabled=!1;this.requestUpdate()}render(){return S`
      <button
        class="burger"
        aria-label=${E.t("Customise settings")}
        title=${E.t("Customise settings")}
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
                        .checked=${I.flip}
                        @change=${e=>I.setFlip(e.target.checked)}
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
                        .checked=${I.useProxy}
                        @change=${e=>I.setUseProxy(e.target.checked)}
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
                        >${o.LOD_LABELS[I.lod]||I.lod}</span
                      ></label
                    >
                    <input
                      id="quality-range"
                      type="range"
                      min="0"
                      max="4"
                      step="1"
                      .value=${I.lod}
                      @input=${e=>I.setLod(e.target.value)}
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
              ${this._picker?S`
                      <div
                        class="picker-backdrop"
                        @click=${e=>e.target===e.currentTarget&&(this._picker=null)}
                      >
                        <div class="picker-frame">
                          ${this._picker==="cue"?S`<iframe src="./cue" title="Cue"></iframe>`:S`<iframe
                                  src="./wall?userName=${encodeURIComponent(I.userName)}"
                                  title="Wall"
                                ></iframe>`}
                        </div>
                      </div>
                    `:""}`:""}
    `}};customElements.define("settings-modal",fs);var ga=typeof location<"u"&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"),ms=ga?"../lobby.html":"../lobby",ba="../assets/threecushion.png",ya=()=>{try{return localStorage.getItem("theme")||"dark"}catch{return"dark"}},gs=class extends j{static properties={theme:{type:String,reflect:!0,attribute:"theme"},onlineCount:{type:Boolean,attribute:"online-count"},nameHint:{type:Boolean,attribute:"name-hint"},noLobbyLink:{type:Boolean,attribute:"no-lobby-link"},_onlineUsers:{state:!0},_glinting:{state:!0}};static styles=[He,X,A`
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
    `];constructor(){super(),this.theme=ya(),this._onlineUsers=0,this._glinting=!1,this._countKnown=!1}connectedCallback(){super.connectedCallback(),this._applyTheme(this.theme),this._onUsers=t=>this._applyUsers(t.detail),document.addEventListener("users-change",this._onUsers);let e=this.closest("lobby-session");e?.lobby&&this._applyUsers(e.users)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this._onUsers)}_applyUsers(e){let t=Array.isArray(e)?e.length:0,s=this._countKnown&&t!==this._onlineUsers;this._countKnown=!0,this._onlineUsers=t,s&&this.onlineCount&&this._glint()}_applyTheme(e){let t=e||"dark";this.theme=t,document.documentElement.setAttribute("theme",t),document.documentElement.style.colorScheme=t}_onThemeChanged(e){this._applyTheme(e.detail),this.dispatchEvent(new CustomEvent("theme-changed",{detail:this.theme,bubbles:!0,composed:!0}))}async _glint(){this._glinting&&(this._glinting=!1,await this.updateComplete),this._glinting=!0}render(){let e=this.onlineCount&&this._onlineUsers>0,t=e&&this._onlineUsers%2===1,s=`\uC628\uB77C\uC778 ${this._onlineUsers}\uBA85`,i=S`온라인&nbsp;<strong>${this._onlineUsers}</strong>명`,c=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694!":e?i:this.onlineCount?"\uB85C\uBE44":"Lobby",h=t?"\uD63C\uC790 \uBA39\uC9C0 \uB9D0\uACE0 \uAC19\uC774 \uBA39\uC5B4\uC694! \u2014 \uB85C\uBE44 \uC5F4\uAE30":e?`${s} \u2014 \uB85C\uBE44 \uC5F4\uAE30`:this.onlineCount?"\uB85C\uBE44 \uC5F4\uAE30":"Back to the lobby",f=e?"top-link--online":"";return S`
      <header class="topbar">
        <a href=${ms} class="topbrand" aria-label="Billiards lobby"
          ><img src=${ba} class="logo" alt=""
        /></a>
        <h1 class="title">
          <a href=${ms}>Billiards</a
          ><a
            href="https://github.com/tailuge/billiards"
            target="_blank"
            rel="noopener"
            class="version"
            >${ut(pt)}</a
          >
        </h1>
        ${this.noLobbyLink?"":S`<a
                class="top-link ${f} ${this._glinting?"top-link--glint":""}"
                href=${ms}
                aria-label=${h}
                title=${h}
                @animationend=${()=>{this._glinting=!1}}
                >${c}</a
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
    `}};customElements.define("app-topbar",gs);var bs=class extends j{static properties={fill:{type:Boolean,reflect:!0},club:{type:String}};static styles=A`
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
  `;#s=null;#e=e=>{this.__sync&&(this.__sync(e.detail,!this.__seeded),this.__seeded=!0)};connectedCallback(){super.connectedCallback(),document.addEventListener("users-change",this.#e),this.__ready&&(this.#s=this.#t())}firstUpdated(){this.__ready=!0,this.#s=this.#t()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("users-change",this.#e),this.#s?.(),this.#s=null}render(){return S`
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
    `}#t(){let e=this,t=this.renderRoot,s=e.closest("lobby-session")||e.getRootNode().querySelector?.("lobby-session")||document.querySelector("lobby-session"),i=480,c=300,h=54,f=14,u=i-14,w=c-12,C=u-6,k=242,x=t.getElementById("gameCanvas"),d=x.getContext("2d",{alpha:!1});d.imageSmoothingEnabled=!1;let B=t.getElementById("name-layer"),$=t.getElementById("light-layer"),Y=t.getElementById("flags-layer"),G=new Set;function Ye(a){if(!a)return;let r=String(a).toUpperCase();if(G.has(r))return;G.add(r);let n=be(r),l=document.createElement("span");l.textContent=n.emoji,n.title&&(l.title=n.title),Y.appendChild(l)}let q=t.getElementById("inspector"),ye=t.getElementById("insp-name"),D=t.getElementById("insp-status"),F=t.getElementById("insp-place"),J=t.getElementById("insp-link"),ve=t.getElementById("insp-close"),se=t.getElementById("spectate-overlay"),re=t.getElementById("spectate-choices"),vs=t.getElementById("spectate-close"),We="",ie=null,ws=["#f2cbb0","#e2b28f","#c9926b","#9e6a47","#f6d7c1"],xs=["#3b2618","#5c3a21","#8c5828","#b88a44","#221e26","#6e2c22","#4a4e59","#a34a36"],Ss=["#4c7a57","#42678a","#9e4742","#b3843c","#6c527a","#3d7a78","#8f593f","#66707a","#b05c72","#59733d"],Cs=["#2e3440","#3d332c","#2d4035","#3b3545","#4a3f33","#2b3847"],St=["#e8e4d8","#e0b83a","#3a6bb0","#c24438","#6d458a","#d46f31","#3a7d4e","#7a2c2c","#1e1e22"],Ge=[{id:"left",x:f,y:112,w:16,h:120,side:"left"},{id:"right",x:u-16,y:112,w:16,h:120,side:"right"}],z={x:u-56,y:w-22,w:56,h:22},Ct=[{id:0,x:196,y:60,face:"up",occupant:null,bowlX:196,bowlY:36,steamOffset:.4},{id:1,x:218,y:60,face:"up",occupant:null,bowlX:218,bowlY:36,steamOffset:1.7},{id:2,x:240,y:60,face:"up",occupant:null,bowlX:240,bowlY:36,steamOffset:2.9},{id:3,x:262,y:60,face:"up",occupant:null,bowlX:262,bowlY:36,steamOffset:.9},{id:4,x:284,y:60,face:"up",occupant:null,bowlX:284,bowlY:36,steamOffset:3.4},{id:5,x:37,y:132,face:"left",occupant:null,bowlX:22,bowlY:130,steamOffset:1.1},{id:6,x:37,y:168,face:"left",occupant:null,bowlX:22,bowlY:166,steamOffset:2.3},{id:7,x:37,y:204,face:"left",occupant:null,bowlX:22,bowlY:202,steamOffset:3.8},{id:8,x:443,y:132,face:"right",occupant:null,bowlX:458,bowlY:130,steamOffset:.6},{id:9,x:443,y:168,face:"right",occupant:null,bowlX:458,bowlY:166,steamOffset:2},{id:10,x:443,y:204,face:"right",occupant:null,bowlX:458,bowlY:202,steamOffset:3.1}],we=84,xe=44,O=[{id:0,x:58,y:96,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,threeBall:!0,balls:[]},{id:1,x:198,y:96,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:2,x:338,y:96,w:we,h:xe,felt:"#2c6b48",feltDark:"#225438",sagu:!1,snooker:!0,balls:[]},{id:3,x:58,y:194,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]},{id:4,x:198,y:194,w:we,h:xe,felt:"#2c6b48",feltDark:"#225438",sagu:!1,balls:[]},{id:5,x:338,y:194,w:we,h:xe,felt:"#2e5e7a",feltDark:"#234a61",sagu:!0,balls:[]}];O.forEach(a=>{let r=a.x+12,n=a.y+10,l=a.w-24,p=a.h-20;if(a.sagu){let g=a.threeBall?["#e8e4d8","#c93b32","#e0b83a"]:["#e8e4d8","#e0b83a","#c93b32","#c93b32"],b=a.threeBall?[[12,Math.floor(p*.3)],[l-14,Math.floor(p*.3)],[l-22,Math.floor(p*.68)]]:[[12,Math.floor(p*.3)],[18,Math.floor(p*.72)],[l-14,Math.floor(p*.28)],[l-22,Math.floor(p*.68)]];g.forEach((y,v)=>{a.balls.push({rx:b[v][0]+Math.floor(Math.random()*5)-2,ry:b[v][1]+Math.floor(Math.random()*3)-1,c:y})})}else if(a.snooker){let g=Math.floor(p*.5);[[Math.floor(l*.32),Math.floor(p*.7),"#e8e4d8"],[Math.floor(l*.58),Math.floor(p*.3),"#c93b32"],[10,Math.floor(p*.28),"#e0b83a"],[10,Math.floor(p*.72),"#4fbf6a"],[10,g,"#8a5a2b"],[Math.floor(l*.5),g,"#2f6fd0"],[Math.floor(l*.7),g,"#e88ab0"],[l-12,g,"#1e1e22"]].forEach(([y,v,_])=>{a.balls.push({rx:y+Math.floor(Math.random()*3)-1,ry:v+Math.floor(Math.random()*3)-1,c:_})})}else{a.balls.push({rx:14,ry:p/2,c:St[0]});let g=l-22,b=p/2,y=1;for(let v=0;v<3;v++)for(let _=0;_<=v;_++)a.balls.push({rx:g+v*4,ry:b+(_-v/2)*4,c:St[y%St.length]}),y++}a.innerX=r,a.innerY=n});let Je=document.createElement("canvas");Je.width=i,Je.height=c;let m=Je.getContext("2d");m.imageSmoothingEnabled=!1;function zi(){m.fillStyle="#18100c",m.fillRect(0,0,i,c);let a=12,r=["#6e472c","#664128","#754c30","#5f3c24"];for(let n=h;n<w;n+=a){let l=f,p=n/a%2*24,g=!0;for(;l<u;){let b=g?32+p:40+(l*13+n*7)%28;g=!1;let y=r[Math.abs(l+n*3>>4)%r.length];m.fillStyle=y,m.fillRect(l,n,Math.min(b,u-l),a),m.fillStyle="rgba(255, 220, 175, 0.08)",m.fillRect(l,n,Math.min(b,u-l),1),m.fillStyle="#3d2415",m.fillRect(l,n+a-1,Math.min(b,u-l),1),m.fillStyle="#422717",m.fillRect(l,n,1,a),m.fillStyle="#2b190f",(l+n)%3===0&&(m.fillRect(l+3,n+3,1,1),m.fillRect(l+3,n+a-4,1,1)),l+=b}}m.fillStyle="#4d2f28",m.fillRect(f,8,u-f,26);for(let n=8;n<34;n+=6){let l=(n-8)/6%2===0?0:7;for(let p=f-l;p<u;p+=14){let g=(p+n)%28===0?"#5e3a31":"#4a2c25";m.fillStyle=g;let b=Math.max(p+1,f),y=Math.min(12,u-b);y>0&&m.fillRect(b,n+1,y,4)}}m.fillStyle="#3c2619",m.fillRect(f,34,u-f,20);for(let n=f+6;n<u-6;n+=22)m.fillStyle="#4e3221",m.fillRect(n,37,16,13),m.fillStyle="#2b1a10",m.fillRect(n,50,16,1);m.fillStyle="#8a6240",m.fillRect(f,33,u-f,2),m.fillStyle="rgba(0,0,0,0.38)",m.fillRect(f,h,u-f,5),m.fillStyle="#2e1c12",m.fillRect(0,0,f,c),m.fillRect(u,0,i-u,c),m.fillRect(0,0,i,8),m.fillRect(0,w,i,c-w),m.fillStyle="#6e4b32",m.fillRect(f-2,6,2,w-4),m.fillRect(u,6,2,w-4),m.fillRect(f-2,6,u-f+4,2),m.fillRect(f-2,w,u-f+4,2),Hi(182,28,116,24),Yi(356,14,46,22),Fi(418,16),m.fillStyle="#4d2b24",m.fillRect(i/2-22,w-6,44,6),m.fillStyle="#7a4438",m.fillRect(i/2-19,w-5,38,4);for(let n=0;n<Ge.length;n++){let l=Ge[n],p=Math.round(l.x),g=Math.round(l.y);m.fillStyle="rgba(0,0,0,0.34)",l.side==="left"?m.fillRect(p+l.w,g+2,4,l.h):m.fillRect(p-4,g+2,4,l.h),m.fillStyle="#382114",m.fillRect(p,g,l.w,l.h),m.fillStyle="#91633e",m.fillRect(p,g,l.w,l.h-4),m.fillStyle="#b38156",m.fillRect(p+1,g+1,l.w-2,2),m.fillRect(p+(l.side==="left"?l.w-2:1),g+1,2,l.h-6),m.fillStyle="#26150c",m.fillRect(p,g+l.h-2,l.w,2)}}let Ke=document.createElement("canvas");Ke.width=i,Ke.height=c;let Q=Ke.getContext("2d");Q.imageSmoothingEnabled=!1;function Di(){for(let a=0;a<O.length;a++){let r=O[a],n=r.x+r.w/2,l=r.y+r.h/2,p=r.w/2,g=Q.createRadialGradient(n,l,8,n,l,p);g.addColorStop(0,"rgba(255, 224, 150, 0.24)"),g.addColorStop(.6,"rgba(255, 195, 110, 0.08)"),g.addColorStop(1,"rgba(0, 0, 0, 0)"),Q.save(),Q.beginPath(),Q.rect(r.x,r.y,r.w,r.h-2),Q.clip(),Q.fillStyle=g,Q.fillRect(n-p,l-p,p*2,p*2),Q.restore()}}Di();function Fi(a,r){m.fillStyle="rgba(0, 0, 0, 0.36)",m.fillRect(a+2,r+38,26,3),m.fillStyle="#1c181a",m.fillRect(a,r,28,38),m.fillStyle="#b83b32",m.fillRect(a+1,r+1,26,36),m.fillStyle="#d95b52",m.fillRect(a+1,r+1,26,2),m.fillStyle="#8ea8b5",m.fillRect(a+3,r+4,22,16),m.fillStyle="#68818e",m.fillRect(a+3,r+10,22,1),m.fillRect(a+3,r+15,22,1);let p=["#e0463c","#3b82c4","#5cb85c","#f0c24b","#8e5ea2","#e67e22"];for(let g=0;g<2;g++)for(let b=0;b<5;b++)m.fillStyle=p[(g*5+b)%p.length],m.fillRect(a+4+b*4,r+6+g*5,3,4),m.fillStyle="rgba(255,255,255,0.45)",m.fillRect(a+4+b*4,r+6+g*5,1,2);m.fillStyle="#2b2528",m.fillRect(a+3,r+22,22,5),m.fillStyle="#f2c94c",m.fillRect(a+5,r+24,2,1),m.fillRect(a+9,r+24,2,1),m.fillRect(a+13,r+24,2,1),m.fillStyle="#95a5a6",m.fillRect(a+20,r+23,3,3),m.fillStyle="#181416",m.fillRect(a+4,r+29,20,7),m.fillStyle="#3a3336",m.fillRect(a+5,r+30,18,2)}function Hi(a,r,n,l){m.fillStyle="#382114",m.fillRect(a,r,n,l),m.fillStyle="#91633e",m.fillRect(a,r,n,10),m.fillStyle="#b38156",m.fillRect(a+1,r+1,n-2,2),m.fillStyle="#4e3221";for(let p=a+4;p<a+n-4;p+=18)m.fillRect(p,r+12,14,l-14);m.fillStyle="#26150c",m.fillRect(a,r+l-2,n,2)}function Yi(a,r,n,l){m.fillStyle="#755032",m.fillRect(a,r,n,l),m.fillStyle="#203328",m.fillRect(a+2,r+2,n-4,l-4),m.fillStyle="#c9d4cc",m.fillRect(a+5,r+6,12,1),m.fillRect(a+5,r+10,8,1),m.fillRect(a+5,r+14,15,1),m.fillRect(a+28,r+6,10,1),m.fillRect(a+30,r+10,8,1)}zi();function Z(a,r,n=6){if(a<f+n||a>u-n||r<h+6||r>w-3||a>z.x-n&&a<z.x+z.w+n&&r>z.y-2&&r<w)return!0;for(let l=0;l<Ge.length;l++){let p=Ge[l];if(a>p.x-n&&a<p.x+p.w+n&&r>p.y-2&&r<p.y+p.h+2)return!0}for(let l=0;l<O.length;l++){let p=O[l];if(a>p.x-n&&a<p.x+p.w+n&&r>p.y-2&&r<p.y+p.h+4)return!0}return!1}function ks(a,r,n=6){for(let l=0;l<O.length;l++){let p=O[l];if(a>p.x-n&&a<p.x+p.w+n&&r>p.y-2&&r<p.y+p.h+4)return p}return null}function Wi(){let a=Ct.filter(r=>r.occupant===null);return a.length===0?null:a[Math.floor(Math.random()*a.length)]}function Re(a){a.targetStool&&a.targetStool.occupant===a.id&&(a.targetStool.occupant=null),a.targetStool=null}function qe(a){let r=Math.floor(Math.random()*4),n=a.x+a.w/2,l=a.y+a.h/2,p="down",g=10;return r===0?(n=a.x+12+Math.random()*(a.w-24),l=a.y-g,p="down"):r===1?(n=a.x+12+Math.random()*(a.w-24),l=a.y+a.h+g,p="up"):r===2?(n=a.x-g-2,l=a.y+8+Math.random()*(a.h-16),p="right"):(n=a.x+a.w+g+2,l=a.y+8+Math.random()*(a.h-16),p="left"),{x:n,y:l,face:p}}function _s(){for(let a=0;a<40;a++){let r=f+14+Math.random()*(u-f-28),n=h+12+Math.random()*(w-h-22);if(!Z(r,n,8))return{x:r,y:n,face:"down"}}return{x:i/2,y:c-30,face:"up"}}let N=[],Gi=1,V=null;function le(a){return a.startsWith("Anon")?"":a}function Ji(a){let r={x:C-Math.random()*4,y:k,face:"left"},n=a.userName||a.userId||"",l=document.createElement("div");return l.className="npc-tag",l.textContent=le(n),B.appendChild(l),{id:Gi++,userId:a.userId,name:n,ruleType:a.ruleType,origin:a.meta?.origin??"",country:a.meta?.country??"",city:a.meta?.city??"",tableId:a.tableId,options:a.options,isSpectator:a.isSpectator,tagEl:l,x:r.x,y:r.y,tx:r.x,ty:r.y,desiredFace:r.face,dir:r.face,speed:22+Math.random()*14,state:"idle",targetStool:null,statusText:"\uAD6C\uACBD \uC911",timer:1+Math.random()*3,animTime:Math.random()*10,skin:ws[Math.floor(Math.random()*ws.length)],hair:xs[Math.floor(Math.random()*xs.length)],shirt:Ss[Math.floor(Math.random()*Ss.length)],pants:Cs[Math.floor(Math.random()*Cs.length)]}}function Es(a){let r=String(a||"").toLowerCase();return r.includes("eat")?"pocket":r.includes("threecushion")||r.includes("libre")||r.includes("sagu")?"carom":"pocket"}function kt(a){let r=String(a||"").toLowerCase();if(Es(r)==="carom")return O.filter(l=>l.sagu);let n=r.includes("snooker");return O.filter(l=>!l.sagu).sort((l,p)=>{let g=!!l.snooker===n?0:1,b=!!p.snooker===n?0:1;return g-b})}function Is(a){return String(a||"").toLowerCase().includes("threecushion")}function Ts(){return O.find(a=>a.sagu&&a.threeBall)||O[0]}function _t(){let a=new Map;for(let l of N){if(!l.tableId||l.state==="leaving")continue;let p=String(l.tableId);a.has(p)||a.set(p,l.ruleType)}let r=new Map,n=new Map;for(let l of[...a.keys()].sort()){let p=a.get(l),g=Is(p)?Ts():$s(kt(p),n);r.set(l,g),n.set(g.id,(n.get(g.id)||0)+1)}return r}function $s(a,r){let n=a[0],l=1/0;for(let p of a){let g=r.get(p.id)||0;g<l&&(n=p,l=g)}return n}function Ki(a,r){return _t().get(String(a))||kt(r)[0]}function Rs(a){if(Is(a))return Ts();let r=new Map;for(let n of _t().values())r.set(n.id,(r.get(n.id)||0)+1);return $s(kt(a),r)}function Ve(a){if(a.commanded=!1,Re(a),a.tableId){let l=Ki(a.tableId,a.ruleType),p=qe(l);a.tx=p.x,a.ty=p.y,a.desiredFace=p.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}let r=String(a.ruleType||"").toLowerCase();if(!r.includes("eat")&&Es(r)==="carom"){let l=Rs(r),p=qe(l);a.tx=p.x,a.ty=p.y,a.desiredFace=p.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}if(r.includes("snooker")){let l=Rs(r),p=qe(l);a.tx=p.x,a.ty=p.y,a.desiredFace=p.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911",a.state="walk",a.timer=4+Math.random()*4;return}let n=Math.random();if(n<(a.ruleType==="sagu-eat"?.85:.28)){let l=Wi();if(l){l.occupant=a.id,a.targetStool=l,a.tx=l.x,a.ty=l.y,a.desiredFace=l.face,a.statusText="\uAD6D\uC218 \uBA39\uC73C\uB7EC \uAC00\uB294 \uC911",a.state="to_stool",a.timer=7+Math.random()*3;return}}if(n<.78){let l=O[Math.floor(Math.random()*O.length)],p=qe(l);a.tx=p.x,a.ty=p.y,a.desiredFace=p.face,a.statusText=Math.random()<.5?"\uAC01\uB3C4 \uC7A1\uB294 \uC911":"\uAC8C\uC784 \uAD6C\uACBD \uC911"}else{let l=_s();a.tx=l.x,a.ty=l.y,a.desiredFace=null,a.statusText="\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911"}a.state="walk",a.timer=4+Math.random()*4}function As(a,r=!1){let n=Array.isArray(a)?a:[],l=new Map(n.map(b=>[b.userId,b]));for(let b=N.length-1;b>=0;b--){let y=N[b];if(!l.has(y.userId)){if(y.state==="leaving")continue;Re(y),y.commanded=!1,y.state="leaving",y.tx=C,y.ty=k,y.desiredFace=null,y.timer=20,y.id===V&&ce(null)}}let p=new Set(N.filter(b=>b.state!=="leaving").map(b=>b.userId));for(let b of n){if(p.has(b.userId))continue;Ye(b.meta?.country);let y=Ji(b);N.push(y),Ve(y),p.add(b.userId),r||document.dispatchEvent(new CustomEvent("hall-avatar-enter",{detail:{userId:b.userId,name:y.name,named:le(y.name)!=="",country:b.meta?.country,users:p.size},bubbles:!0,composed:!0}))}ie&&Us();let g=new Map(N.filter(b=>b.state!=="leaving").map(b=>[b.userId,b]));for(let[b,y]of l){let v=g.get(b);if(!v)continue;let _=v.ruleType!==y.ruleType;v.ruleType=y.ruleType;let R=v.tableId!==y.tableId;v.tableId=y.tableId,(R||_)&&v.state!=="leaving"&&!v.commanded&&Ve(v),v.options=y.options,v.isSpectator=y.isSpectator;let P=y.meta?.country??"",L=y.meta?.city??"";(v.country!==P||v.city!==L)&&(v.country=P,v.city=L,v.id===V&&Ls(v));let W=y.userName||y.userId||"";v.name!==W&&(v.name=W,v.tagEl.textContent=le(W),v.id===V&&(ye.textContent=le(W)))}}let T={x:i/2,y:w-28,tx:i/2,ty:w-28,dir:"right",speed:16,state:"walk",timer:3,animTime:0};function Et(){let a=Math.random();if(a<.45){T.state="nap",T.timer=6+Math.random()*8;return}if(a<.6){T.state="idle",T.timer=2+Math.random()*2.5;return}let r=_s();T.tx=r.x,T.ty=r.y,T.state="walk",T.timer=4+Math.random()*5}function qi(a){if(T.timer-=a,T.state==="walk"){let r=T.tx-T.x,n=T.ty-T.y,l=Math.hypot(r,n);if(l<2.5||T.timer<=0)Et();else{let p=r/l*T.speed*a,g=n/l*T.speed*a;Math.abs(r)>.1&&(T.dir=r>0?"right":"left"),Z(T.x+p,T.y,3)?T.timer-=.4:T.x+=p,Z(T.x,T.y+g,3)?T.timer-=.4:T.y+=g,T.animTime+=a*8}}else T.animTime+=a*2.5,T.timer<=0&&Et()}Et();let Ae=document.createElement("div");Ae.className="speech-bubble",Ae.textContent="\uC5B4\uC11C\uC624\uC138\uC694!",B.appendChild(Ae);let M={name:"\uC720\uD0A4 (\uC9C1\uC6D0)",x:z.x-10,y:z.y+16,bowTimer:0,cooldown:0,status:"\uC785\uAD6C \uC778\uC0AC \uB300\uAE30 \uC911",bubbleEl:Ae};function Ms(){M.bowTimer=2.2,M.cooldown=4.5,M.status="\uC778\uC0AC \uC911 (\uC5B4\uC11C\uC624\uC138\uC694!)"}function Vi(a){if(M.cooldown>0&&(M.cooldown-=a),M.bowTimer>0){M.bowTimer-=a,M.bowTimer<=0&&(M.status="\uC785\uAD6C \uC778\uC0AC \uB300\uAE30 \uC911");return}if(M.cooldown<=0)for(let r=0;r<N.length;r++){let n=N[r];if(n.state!=="leaving"&&(Math.hypot(n.x-M.x,n.y-M.y)<34||Math.hypot(n.x-C,n.y-k)<20)){Ms();break}}}function ce(a){if(!a){V=null,We="",J.hidden=!0,D.hidden=!1,F.hidden=!0,q.classList.remove("visible");return}V=a.id,J.hidden=!0,D.hidden=!1,ye.textContent=le(a.name),Ls(a);let r=(a.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":a.statusText)+(a.ruleType?" "+qt(a.origin,a.ruleType,"",a.options).emoji:"");We=r,D.textContent=r,q.classList.add("visible")}function Ls(a){let r=a.country||"",n=a.city||"";if(F.textContent="",!r&&!n){F.hidden=!0;return}if(r){let l=be(r),p=document.createElement("span");p.textContent=l.emoji,l.title&&(p.title=l.title),F.appendChild(p)}if(n){r&&F.appendChild(document.createTextNode(" "));let l=document.createElement("span");l.textContent=n,F.appendChild(l)}F.hidden=!1}e.__sync=As,e.__seeded=!1,Array.isArray(s?.users)&&s.users.length>0&&(As(s.users,!0),e.__seeded=!0);let Ps=()=>ce(null);ve.addEventListener("click",Ps);function Xi(a){qi(a),Vi(a);for(let r=0;r<N.length;r++){let n=N[r];if(n.timer-=a,n.state==="walk"||n.state==="to_stool"||n.state==="leaving"){let l=n.tx-n.x,p=n.ty-n.y,g=Math.hypot(l,p);if(n.state==="leaving"&&(g<3||n.timer<=0)){Re(n),N.splice(r,1),r--,n.tagEl&&n.tagEl.parentNode&&n.tagEl.parentNode.removeChild(n.tagEl),n.id===V&&ce(null);continue}if(g<2.5||n.timer<=0)n.state==="to_stool"&&n.targetStool?g<5?(n.x=n.targetStool.x,n.y=n.targetStool.y,n.dir=n.targetStool.face,n.state="eating",n.statusText=Math.random()<.5?"\uAD6D\uC218 \uBA39\uB294 \uC911":"\uB77C\uBA74 \uD6C4\uB8E8\uB8E9",n.timer=6+Math.random()*7,document.dispatchEvent(new CustomEvent("hall-avatar-eat",{detail:{userId:n.userId,name:n.name,named:le(n.name)!=="",users:N.filter(b=>b.state!=="leaving").length},bubbles:!0,composed:!0}))):(Re(n),n.state="idle",n.timer=1+Math.random()*2):(n.state="idle",n.timer=1.6+Math.random()*3.8,n.desiredFace&&(n.dir=n.desiredFace));else{let b=l/g*n.speed*a,y=p/g*n.speed*a;Math.abs(l)>Math.abs(p)?n.dir=l>0?"right":"left":n.dir=p>0?"down":"up";let v=n.state==="to_stool"?4:6;if(n.commanded||n.state==="leaving"){let _=!1;Z(n.x+b,n.y,v)||(n.x+=b,_=!0),Z(n.x,n.y+y,v)||(n.y+=y,_=!0),_?n.animTime+=a*7:n.timer=0}else{let _=n.speed*a,R=!Z(n.x+b,n.y,v),P=!Z(n.x,n.y+y,v),L=R?b:0,W=P?y:0;if(!P){let he=ks(n.x,n.y+y,v);if(he){let Me=n.tx<he.x+he.w/2?-1:1;Z(n.x+Me*_,n.y,v)||(L=Me*_)}}if(!R){let he=ks(n.x+b,n.y,v);if(he){let Me=n.ty<he.y+he.h/2?-1:1;Z(n.x,n.y+Me*_,v)||(W=Me*_)}}n.x+=L,n.y+=W,L===0&&W===0&&(n.timer-=.5),n.animTime+=a*7}}}else n.state==="eating"&&(n.animTime+=a*4.5),n.timer<=0&&Ve(n);if(n.id===V){let l=(n.state==="walk"?"\uB3CC\uC544\uB2E4\uB2C8\uB294 \uC911":n.statusText)+(n.ruleType?" "+qt(n.origin,n.ruleType,"",n.options).emoji:"");l!==We&&(We=l,D.textContent=l)}}}function Qi(a){let r=Math.round(a.x),n=Math.round(a.y);d.fillStyle="rgba(0,0,0,0.34)",d.fillRect(r-5,n-1,10,4),d.fillStyle="#2b190f",d.fillRect(r-3,n-4,2,5),d.fillRect(r+1,n-4,2,5),d.fillRect(r-1,n-2,2,3),d.fillStyle="#6e3428",d.fillRect(r-5,n-7,10,4),d.fillStyle="#994b3b",d.fillRect(r-4,n-8,8,4),d.fillStyle="#c2745b",d.fillRect(r-3,n-8,6,1)}function Zi(a,r){let n=Math.round(a.bowlX),l=Math.round(a.bowlY);d.fillStyle="rgba(0,0,0,0.32)",d.fillRect(n-3,l+1,7,2),d.fillStyle="#b83b32",d.fillRect(n-4,l-2,8,3),d.fillStyle="#8a2720",d.fillRect(n-3,l+1,6,1),d.fillStyle="#f2ebd9",d.fillRect(n-4,l-3,8,1),d.fillStyle="#d99d43",d.fillRect(n-3,l-3,6,1),d.fillStyle="#f0d378",d.fillRect(n-2,l-3,3,1),d.fillStyle="#5c9e47",d.fillRect(n+1,l-3,1,1),d.fillStyle="#e3cca1",d.fillRect(n+1,l-4,4,1),d.fillRect(n+2,l-5,3,1);let p=(r*1.8+a.steamOffset)%3,g=Math.round(l-5-p*2.2),b=n-1+Math.round(Math.sin(r*3+a.steamOffset)),y=Math.max(0,.55-p*.18);d.fillStyle=`rgba(255, 250, 240, ${y.toFixed(2)})`,d.fillRect(b,g,1,2),p>.8&&d.fillRect(b+2,g+1,1,1)}function en(a){let r=Math.round(a.x),n=Math.round(a.y),l=a.w,p=a.h;d.fillStyle="rgba(0, 0, 0, 0.38)",d.fillRect(r+2,n+p-1,l-4,7),d.fillStyle="#2b190f",d.fillRect(r+6,n+p-2,7,6),d.fillRect(r+l-13,n+p-2,7,6),d.fillStyle="#4d2c1b",d.fillRect(r,n,l,p),d.fillStyle="#7a492e",d.fillRect(r+1,n+1,l-2,3),d.fillStyle="#663c24",d.fillRect(r+1,n+1,3,p-2),d.fillStyle="#331c10",d.fillRect(r,n+p-4,l,4);let g=r+6,b=n+6,y=l-12,v=p-12;d.fillStyle=a.felt,d.fillRect(g,b,y,v),d.fillStyle=a.feltDark,d.fillRect(g,b,y,2),d.fillRect(g,b,2,v),d.fillStyle="rgba(255,255,255,0.14)",d.fillRect(g+14,b+2,1,v-4),a.sagu||[[g-2,b-2],[g+y/2-2,b-3],[g+y-3,b-2],[g-2,b+v-3],[g+y/2-2,b+v-2],[g+y-3,b+v-3]].forEach(([R,P])=>{d.fillStyle="#1b452d",d.fillRect(R-1,P-1,7,7),d.fillStyle="#120c09",d.fillRect(R,P,5,5)});for(let _=0;_<a.balls.length;_++){let R=a.balls[_],P=Math.round(a.innerX+R.rx),L=Math.round(a.innerY+R.ry);d.fillStyle="rgba(0,0,0,0.35)",d.fillRect(P,L+1,3,2),d.fillStyle=R.c,d.fillRect(P,L,3,2),d.fillStyle="rgba(255,255,255,0.5)",d.fillRect(P,L,1,1)}}function tn(a){let r=Math.round(a.x),n=Math.round(a.y);d.fillStyle="rgba(0, 0, 0, 0.34)",d.fillRect(r-3,n+2,3,a.h-2),d.fillStyle="#382114",d.fillRect(r,n,a.w,a.h),d.fillStyle="#91633e",d.fillRect(r,n,a.w,10),d.fillStyle="#b38156",d.fillRect(r+1,n+1,a.w-2,2),d.fillStyle="#6b472b",d.fillRect(r,n+9,a.w,1),d.fillStyle="#4e3221";for(let l=r+4;l<r+a.w-4;l+=18)d.fillRect(l,n+12,14,a.h-14);d.fillStyle="#26150c",d.fillRect(r,n+a.h-2,a.w,2),d.fillStyle="#2b2528",d.fillRect(r+6,n+2,11,6),d.fillStyle="#8ab4c9",d.fillRect(r+8,n+3,7,2),d.fillStyle="#1c2024",d.fillRect(r+23,n+3,5,5),d.fillStyle="#5cb85c",d.fillRect(r+24,n+4,3,2),d.fillStyle="#42678a",d.fillRect(r+a.w-15,n+3,10,5),d.fillStyle="#e8dfc8",d.fillRect(r+a.w-14,n+4,8,3)}let ne={name:"",canvas:null,w:0,h:0};function sn(a){let r="bold 10px 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";if(ne.name!==a){d.font=r;let b=Math.ceil(d.measureText(a).width)+4,y=13,v=document.createElement("canvas");v.width=b,v.height=y;let _=v.getContext("2d");_.font=r,_.textBaseline="middle",_.fillStyle="#bfb28f",_.fillText(a,2,y/2+1);let R=_.getImageData(0,0,b,y),P=R.data;for(let L=0;L<P.length;L+=4)P[L+3]>100?(P[L]=191,P[L+1]=178,P[L+2]=143,P[L+3]=255):P[L+3]=0;_.putImageData(R,0,0),ne.name=a,ne.canvas=v,ne.w=b,ne.h=y}let n=ne.w+8,l=ne.h+6,p=17,g=11;d.fillStyle="rgba(0, 0, 0, 0.45)",d.fillRect(p+2,g+2,n,l),d.fillStyle="#2a1c13",d.fillRect(p,g,n,l),d.fillStyle="#8a6240",d.fillRect(p,g,n,1),d.fillRect(p,g+l-1,n,1),d.fillRect(p,g,1,l),d.fillRect(p+n-1,g,1,l),d.fillStyle="#4e3221",d.fillRect(p+1,g+1,n-2,1),d.drawImage(ne.canvas,p+4,g+3)}function nn(a){let r=Math.round(T.x),n=Math.round(T.y),l=T.dir==="right",p=T.state==="walk",g=T.state==="nap",b=Math.round(Math.sin(a*5)*1);if(d.fillStyle="rgba(0,0,0,0.32)",d.fillRect(r-5,n-1,10,2),g){d.fillStyle="#d98236",d.fillRect(r-4,n-4,8,4),d.fillStyle="#a85a1e",d.fillRect(r-3,n-4,2,1),d.fillRect(r+1,n-4,2,1),d.fillStyle="#f4e1c1",d.fillRect(r-1,n-2,3,1),d.fillStyle="#d98236",d.fillRect(r+(l?2:-4),n-5,1,1),d.fillRect(r+(l?4:-2),n-5,1,1);let y=Math.floor(a*1.5)%3;d.fillStyle="rgba(255,255,255,0.7)",d.fillRect(r+3,n-8-y*2,2,1),d.fillRect(r+5,n-9-y*2,1,1)}else{d.fillStyle="#c46e27";let y=l?r-5:r+4;d.fillRect(y,n-4+b,1,3),d.fillRect(y+(l?-1:1),n-5+b,1,2);let v=p&&Math.floor(T.animTime)%2===1?1:0;d.fillStyle="#f4e1c1",d.fillRect(r-3,n-2+v,1,2),d.fillRect(r+2,n-2-v,1,2),d.fillStyle="#d98236",d.fillRect(r-4,n-5,8,3),d.fillStyle="#a85a1e",d.fillRect(r-2,n-5,1,2),d.fillRect(r+1,n-5,1,2);let _=l?r+1:r-5;d.fillStyle="#d98236",d.fillRect(_,n-7,4,3),d.fillRect(_,n-8,1,1),d.fillRect(_+3,n-8,1,1),d.fillStyle="#1c1614",d.fillRect(l?_+3:_,n-6,1,1)}}function an(){let a=Math.round(M.x),r=Math.round(M.y),n=M.bowTimer>0?3:0;d.fillStyle="rgba(0,0,0,0.35)",d.fillRect(a-4,r,8,3),d.fillStyle="#f2cfb3",d.fillRect(a-2,r-3,1,2),d.fillRect(a+1,r-3,1,2),d.fillStyle="#3a232b",d.fillRect(a-2,r-1,2,1),d.fillRect(a+1,r-1,2,1),d.fillStyle="#7a2c40",d.fillRect(a-4,r-5+n,8,3),d.fillStyle="#91364d",d.fillRect(a-3,r-6+n,6,1),d.fillStyle="#b8546a",d.fillRect(a-3,r-10+n,6,4),d.fillStyle="#fff6f0",d.fillRect(a-2,r-9+n,4,3),d.fillStyle="#f29cb0",d.fillRect(a-1,r-10+n,2,1),d.fillStyle="#f5d8c1",d.fillRect(a-3,r-15+n,6,5),d.fillStyle="#f0a6ab",d.fillRect(a-2,r-12+n,1,1),d.fillRect(a+1,r-12+n,1,1),d.fillStyle="#2b1d1b",d.fillRect(a-4,r-16+n,8,3),d.fillRect(a-4,r-13+n,1,6),d.fillRect(a+3,r-13+n,1,6),d.fillRect(a-3,r-15+n,1,2),d.fillStyle="#f28da3",d.fillRect(a+2,r-16+n,2,2)}function on(a,r){let n=Math.round(a.x),l=Math.round(a.y),p=a.state==="walk"||a.state==="to_stool",g=a.state==="eating",b=p?Math.floor(a.animTime)%2:0,y=p&&b===1?-1:0,v=g&&Math.sin(a.animTime*2)>.25?1:0;d.fillStyle="rgba(0, 0, 0, 0.35)",d.fillRect(n-4,l-1,8,g?2:3),d.fillStyle=a.pants,g?d.fillRect(n-3,l-3,6,2):p&&b===1?(d.fillRect(n-3,l-3,2,3),d.fillRect(n+1,l-2,2,2)):(d.fillRect(n-3,l-2,2,2),d.fillRect(n+1,l-2,2,2));let _=g?-2:0;d.fillStyle=a.shirt,d.fillRect(n-4,l-8+y+_,8,6),d.fillStyle="rgba(0,0,0,0.22)",d.fillRect(n-4,l-3+y+_,8,1),d.fillRect(n-4,l-8+y+_,1,5),d.fillRect(n+3,l-8+y+_,1,5),d.fillStyle=a.skin,d.fillRect(n-4,l-14+y+_+v,8,6),d.fillStyle=a.hair;let R=l-15+y+_+v;if(a.dir==="up"?d.fillRect(n-4,R,8,6):a.dir==="down"?(d.fillRect(n-4,R,8,3),d.fillRect(n-4,R+3,1,2),d.fillRect(n+3,R+3,1,2),d.fillStyle="#1c1614",d.fillRect(n-2,R+4,1,2),d.fillRect(n+1,R+4,1,2)):a.dir==="left"?(d.fillRect(n-4,R,8,3),d.fillRect(n+1,R+3,3,4),d.fillStyle="#1c1614",d.fillRect(n-3,R+4,1,2)):(d.fillRect(n-4,R,8,3),d.fillRect(n-4,R+3,3,4),d.fillStyle="#1c1614",d.fillRect(n+2,R+4,1,2)),a.id===V){let L=Math.round(Math.sin(r*6)*1.5),W=l-21+_+L;d.fillStyle="#18100c",d.fillRect(n-3,W-2,6,4),d.fillStyle="#f2c94c",d.fillRect(n-2,W-2,4,2),d.fillRect(n-1,W,2,1),d.fillRect(n,W+1,1,1)}}let K=[];function rn(a){for(let r=0;r<N.length;r++){let n=N[r],l=n.id===V,p=n.state==="eating"?-2:0,g=l?n.y-24+p+Math.sin(a*6)*1.5:n.y-18+p,b=n.x/i*Ce,y=g/c*Xe,v=!!(s?.myId&&n.userId===s.myId);n.tagEl.style.display=n.tagEl.textContent?"block":"none",n.tagEl.className=v?l?"npc-tag me selected":"npc-tag me":l?"npc-tag selected":"npc-tag",n.tagEl.style.transform=`translate3d(${b.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`}if(M.bowTimer>0){let r=M.x/i*Ce,n=(M.y-20)/c*Xe;M.bubbleEl.style.display="block",M.bubbleEl.style.transform=`translate3d(${r.toFixed(1)}px, ${n.toFixed(1)}px, 0) translate(-50%, -100%)`}else M.bubbleEl.style.display="none"}function ln(a){d.drawImage(Je,0,0),e.club&&sn(e.club),K.length=0;for(let r=0;r<Ct.length;r++){let n=Ct[r];K.push({sortY:n.y-1,type:"stool",obj:n}),K.push({sortY:n.bowlY+220,type:"bowl",obj:n})}for(let r=0;r<O.length;r++){let n=O[r];K.push({sortY:n.y+n.h-2,type:"table",obj:n})}K.push({sortY:z.y+z.h,type:"desk",obj:z});for(let r=0;r<N.length;r++){let n=N[r];K.push({sortY:n.y,type:"avatar",obj:n})}K.push({sortY:T.y,type:"cat",obj:T}),K.push({sortY:M.y,type:"staff",obj:M}),K.sort((r,n)=>r.sortY-n.sortY);for(let r=0;r<K.length;r++){let n=K[r];n.type==="stool"?Qi(n.obj):n.type==="bowl"?Zi(n.obj,a):n.type==="table"?en(n.obj):n.type==="desk"?tn(n.obj):n.type==="cat"?nn(a):n.type==="staff"?an():on(n.obj,a)}d.save(),d.globalCompositeOperation="screen",d.drawImage(Ke,0,0),d.restore(),rn(a),cn()}let It=new Map;function cn(){for(let a=0;a<O.length;a++){let r=O[a],n=!!pn(r),l=It.get(r.id);if(n&&!l&&(l=document.createElement("div"),l.className="table-light",$.appendChild(l),It.set(r.id,l)),!n){l&&(l.remove(),It.delete(r.id));continue}let p=r.w*Ce/i,g=(r.h-2)*Ce/i;l.style.left=`${((r.x+r.w/2)/i*100).toFixed(2)}%`,l.style.top=`${((r.y+(r.h-2)/2)/c*100).toFixed(2)}%`,l.style.width=`${p.toFixed(1)}px`,l.style.height=`${g.toFixed(1)}px`}}let Se=t.getElementById("viewport"),Ce=i,Xe=c;function Qe(){return document.fullscreenElement===Se||t.fullscreenElement===Se}function dn(){let a=x.getBoundingClientRect();if(!Qe())return a;let r=Math.min(a.width/i,a.height/c),n=i*r,l=c*r;return{left:a.left+(a.width-n)/2,top:a.top+(a.height-l)/2,width:n,height:l}}function ae(){if(Qe()){let g=window.innerWidth,b=window.innerHeight,y=Math.min(g/i,b/c),v=Math.floor(i*y),_=Math.floor(c*y);Ce=v,Xe=_,x.width=i,x.height=c,x.style.width=`${g}px`,x.style.height=`${b}px`,B.style.width=`${v}px`,B.style.height=`${_}px`,$.style.width=`${v}px`,$.style.height=`${_}px`,Y.style.width=`${v}px`,Y.style.height=`${_}px`,d.imageSmoothingEnabled=!1,ie&&$t(ie);return}let a=Se.clientWidth||e.clientWidth||window.innerWidth,r;if(e.hasAttribute("fill"))r=Se.clientHeight||e.clientHeight;else{let g=e.getBoundingClientRect().top,b=parseFloat(getComputedStyle(document.body).paddingBottom)||0;r=Math.max(0,window.innerHeight-g-b)}let n=Math.min(a/i,r/c),l=Math.floor(i*n),p=Math.floor(c*n);Ce=l,Xe=p,x.width=i,x.height=c,x.style.width=`${l}px`,x.style.height=`${p}px`,B.style.width=`${l}px`,B.style.height=`${p}px`,$.style.width=`${l}px`,$.style.height=`${p}px`,Y.style.width=`${l}px`,Y.style.height=`${p}px`,d.imageSmoothingEnabled=!1,ie&&$t(ie)}let Ns=new ResizeObserver(ae);Ns.observe(e),window.addEventListener("resize",ae),document.addEventListener("fullscreenchange",ae),t.addEventListener("fullscreenchange",ae),ae();function hn(a,r){let n=dn(),l=(a-n.left)/n.width*i,p=(r-n.top)/n.height*c,g=null,b=14;for(let v=0;v<N.length;v++){let _=N[v],R=l-_.x,P=p-(_.y-7),L=Math.hypot(R,P);L<b&&(b=L,g=_)}if(g){ce(g);return}if(Math.hypot(l-T.x,p-(T.y-4))<10){document.dispatchEvent(new CustomEvent("hall-cat-feed",{bubbles:!0,composed:!0}));return}if(Math.hypot(l-M.x,p-(M.y-8))<12){M.cooldown<=0&&Ms();return}if(l>=z.x&&l<=z.x+z.w&&p>=z.y&&p<=z.y+z.h){window.location.pathname.endsWith("/snes.html")||window.location.pathname.endsWith("/map/snes")||(window.location.href="/map/snes");return}let y=O.find(v=>l>=v.x&&l<=v.x+v.w&&p>=v.y&&p<=v.y+v.h);if(y){let v=Tt(y);if(v.length===1){de(),Os(v[0]);return}if(v.length>1){ce(null),un(y);return}de(),ce(null),V=null,ye.textContent="\uB85C\uBE44",D.hidden=!0,J.hidden=!1,q.classList.add("visible");return}de(),ce(null),fn(l,p)}function Os(a){s.dispatchEvent(new CustomEvent("spectate",{detail:a,bubbles:!0,composed:!0}))}function Tt(a){let r=s?.myId,n=s?.state?.currentMatch?.tableId,l=_t(),p=new Map;for(let b of N){if(!b.tableId||b.state==="leaving"||b.tableId===n)continue;let y=l.get(String(b.tableId));!y||y.id!==a.id||(p.has(b.tableId)||p.set(b.tableId,[]),p.get(b.tableId).push(b))}let g=[];for(let[b,y]of p){if(y.length<=1)continue;let v=y.find(R=>!R.isSpectator&&R.userId!==r);if(!v)continue;let _=y.filter(R=>!R.isSpectator&&R.userId!==r).map(R=>le(R.name)||R.userId||"?");g.push({tableId:b,ruleType:v.ruleType,options:v.options,names:_})}return g}function pn(a){return Tt(a)[0]||null}function un(a){ie=a,Us()}function de(){ie=null,se.classList.remove("visible"),re.replaceChildren()}function $t(a){let r=x.getBoundingClientRect(),n=Se.getBoundingClientRect(),l=r.left-n.left+(a.x+a.w/2)/i*r.width,p=r.top-n.top+(a.y+a.h/2)/c*r.height;se.style.left=`${Math.round(l)}px`,se.style.top=`${Math.round(p)}px`}function Us(){let a=ie;if(!a)return;let r=Tt(a);if(r.length===0){de();return}re.replaceChildren();for(let n of r){let l=document.createElement("button");l.type="button",l.className="spectate-choice",l.textContent=n.names.join(" vs ")||n.tableId,l.addEventListener("click",()=>{de(),Os(n)}),re.appendChild(l)}$t(a),se.classList.add("visible")}function fn(a,r){let n=s?.myId,l=N.find(p=>p.userId===n);l&&(Re(l),l.commanded=!0,l.tx=Math.min(u-8,Math.max(f+8,a)),l.ty=Math.min(w-6,Math.max(h+8,r)),l.desiredFace=null,l.state="walk",l.timer=60)}let js=a=>{a.preventDefault(),hn(a.clientX,a.clientY)};x.addEventListener("pointerdown",js);function Bs(){let a=t.exitFullscreen?t.exitFullscreen():document.exitFullscreen();Promise.resolve(a).catch(()=>{})}let zs=()=>{if(Qe()){Bs();return}Se.requestFullscreen().catch(()=>{})};x.addEventListener("dblclick",zs);let Ds=a=>{a.key==="Escape"&&Qe()&&Bs()};document.addEventListener("keydown",Ds);let Fs=()=>de();vs.addEventListener("click",Fs);let Rt=0,At=0,Hs=!1;function Ys(a){if(Hs)return;let r=Math.min((a-Rt)/1e3||.016,.05);Rt=a,Xi(r),ln(a/1e3),At=requestAnimationFrame(Ys)}return Rt=performance.now(),At=requestAnimationFrame(Ys),()=>{Hs=!0,cancelAnimationFrame(At),Ns.disconnect(),window.removeEventListener("resize",ae),document.removeEventListener("fullscreenchange",ae),t.removeEventListener("fullscreenchange",ae),x.removeEventListener("pointerdown",js),x.removeEventListener("dblclick",zs),document.removeEventListener("keydown",Ds),ve.removeEventListener("click",Ps),vs.removeEventListener("click",Fs),Ae.remove(),de()}}};customElements.define("snes-hall",bs);var va=64,wa=45e3,Oi=400,Ui={ja:{money:o=>`\xA5${o.toLocaleString("ja-JP")}`,pop:o=>`\xA5${o.toLocaleString("ja-JP")}`},ko:{money:o=>`\u20A9${o.toLocaleString("ko-KR")}`,pop:o=>`${o.toLocaleString("ko-KR")}\uC6D0`}};function ji(){return Ui[E.lang]??Ui.ko}var ys=class extends H{static properties={amount:{type:Number},namedAmount:{type:Number,attribute:"named-amount"},foodAmount:{type:Number,attribute:"food-amount"},storageKey:{type:String,attribute:"storage-key"},cooldown:{type:Number},label:{type:String},userName:{state:!0},anon:{state:!0},named:{state:!0},food:{state:!0},wifi:{state:!0},cat:{state:!0}};static styles=A`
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
  `;#s=new Map;#e=new Set;#t=0;#n=0;#r=e=>this.#p(e.detail);#l=e=>this.#c(e.detail);#a=()=>{this.#u("cat",Oi),this.#o(Oi,"cat")};#d=e=>{e.key===this.storageKey&&this.#h()};#i=()=>{this.userName=I.userName||""};constructor(){super(),this.amount=3600,this.namedAmount=24e3,this.foodAmount=1800,this.storageKey="billiards:hall-won:v1",this.cooldown=6e4,this.label="",this.userName=I.userName||"",this.anon=0,this.named=0,this.food=0,this.wifi=0,this.cat=0}connectedCallback(){super.connectedCallback(),this.#h(),this.#n||(this.#n=Date.now()),document.addEventListener("hall-avatar-enter",this.#r),document.addEventListener("hall-avatar-eat",this.#l),document.addEventListener("hall-cat-feed",this.#a),window.addEventListener("storage",this.#d),I.addEventListener("change",this.#i)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("hall-avatar-enter",this.#r),document.removeEventListener("hall-avatar-eat",this.#l),document.removeEventListener("hall-cat-feed",this.#a),window.removeEventListener("storage",this.#d),I.removeEventListener("change",this.#i)}#h(){let{anon:e,named:t,food:s,wifi:i,cat:c}=Bi(this.storageKey);this.anon=e,this.named=t,this.food=s,this.wifi=i,this.cat=c}#p(e){this.#f(e),e?.country&&this.#e.add(String(e.country).toUpperCase()),this.#b();let t=e?.userId;if(!t)return;let s=Date.now(),i=this.#s.get(t);if(i!==void 0&&s-i<this.cooldown)return;this.#s.set(t,s);let c=!!e?.named,h=c?this.namedAmount:this.amount;this.#u(c?"named":"anon",h),this.#o(h)}#c(e){this.#f(e),this.#b(),this.#u("food",this.foodAmount),this.#o(this.foodAmount,"food")}#f(e){Number.isFinite(e?.users)&&(this.#t=e.users)}#b(){let e=Date.now();if(e-this.#n<wa||(this.#n=e,this.#t<=0))return;let t=this.#e.size+1,s=Math.round(va*this.#t*this.#t/t);this.#u("wifi",s),this.#o(s,"wifi")}#u(e,t){let s=Bi(this.storageKey),i={anon:s.anon+(e==="anon"?t:0),named:s.named+(e==="named"?t:0),food:s.food+(e==="food"?t:0),wifi:s.wifi+(e==="wifi"?t:0),cat:s.cat+(e==="cat"?t:0)};xa(this.storageKey,i),this.anon=i.anon,this.named=i.named,this.food=i.food,this.wifi=i.wifi,this.cat=i.cat}#o(e,t=""){let s=document.createElement("span");s.className=t?`pop ${t}`:"pop";let i=ji().pop(e),c={food:E.t("Ramen +{amount}",{amount:i}),wifi:E.t("Wi-Fi -{amount}",{amount:i}),cat:E.t("Cat treats -{amount}",{amount:i})};s.textContent=c[t]??`+${i}`,this.renderRoot.querySelector(".rows")?.appendChild(s),s.addEventListener("animationend",()=>s.remove()),setTimeout(()=>s.remove(),4800)}render(){let e=this.anon+this.named+this.food-this.wifi-this.cat,t=ji().money,s=this.label||E.t("Billiard hall manager");return S`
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
    `}};function Bi(o){let e={anon:0,named:0,food:0,wifi:0,cat:0};try{let t=JSON.parse(localStorage.getItem(o)||"null");if(!t||typeof t!="object")return e;let s=i=>Number.isFinite(i)?i:0;return Number.isFinite(t.anon)||Number.isFinite(t.named)||Number.isFinite(t.food)||Number.isFinite(t.wifi)||Number.isFinite(t.cat)?{anon:s(t.anon),named:s(t.named),food:s(t.food),wifi:s(t.wifi),cat:s(t.cat)}:{anon:s(t.enter??t.total),named:0,food:0,wifi:0,cat:0}}catch{return e}}function xa(o,{anon:e,named:t,food:s,wifi:i,cat:c}){try{localStorage.setItem(o,JSON.stringify({total:e+t+s-i-c,anon:e,named:t,food:s,wifi:i,cat:c,updatedAt:Date.now()}))}catch{}}customElements.define("won-counter",ys);Fe("map");wi();function Sa({ruleType:o="threecushion",raceTo:e,opponent:t=!1,club:s,emoji:i,tableSize:c}={}){let h={...I.getCustom(),emoji:i||"\u{1F1EF}\u{1F1F5}"},f={raceTo:e,club:s};return c&&(f.tableSize=c),t?_i({tableId:"bot-"+Math.random().toString(36).slice(2,4),userId:I.clientId,userName:I.userName,ruleType:o,isFirst:!0,options:f,bot:"TheFarJaw",lod:I.lod,flip:I.flip,custom:h}):ki({ruletype:o,options:f},I.clientId,I.userName,I.lod,I.flip,h)}window.mapGameUrl=Sa;})();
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
