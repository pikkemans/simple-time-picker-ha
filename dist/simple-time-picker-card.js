/*! simple-time-picker-card v1.0.0 | MIT | https://github.com/pikkemans/simple-time-picker-ha */
function t(t,e,i,s,r,n){function o(t){if(void 0!==t&&"function"!=typeof t)throw new TypeError("Function expected");return t}for(var a,c=s.kind,h="getter"===c?"get":"setter"===c?"set":"value",l=!e&&t?s.static?t:t.prototype:null,d=e||(l?Object.getOwnPropertyDescriptor(l,s.name):{}),u=!1,p=i.length-1;p>=0;p--){var m={};for(var g in s)m[g]="access"===g?{}:s[g];for(var g in s.access)m.access[g]=s.access[g];m.addInitializer=function(t){if(u)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(t||null))};var f=(0,i[p])("accessor"===c?{get:d.get,set:d.set}:d[h],m);if("accessor"===c){if(void 0===f)continue;if(null===f||"object"!=typeof f)throw new TypeError("Object expected");(a=o(f.get))&&(d.get=a),(a=o(f.set))&&(d.set=a),(a=o(f.init))&&r.unshift(a)}else(a=o(f))&&("field"===c?r.unshift(a):d[h]=a)}l&&Object.defineProperty(l,s.name,d),u=!0}function e(t,e,i){for(var s=arguments.length>2,r=0;r<e.length;r++)i=s?e[r].call(t,i):e[r].call(t);return s?i:void 0}"function"==typeof SuppressedError&&SuppressedError;const i=globalThis,s=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),n=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(i,t,r)},c=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,r))(e)})(t):t,{is:h,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:u,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,g=globalThis,f=g.trustedTypes,$=f?f.emptyScript:"",_=g.reactiveElementPolyfillSupport,y=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?$:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!h(t,e),w={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let A=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);r?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=m(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...u(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(c(t))}else void 0!==t&&e.push(c(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(s)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of e){const e=document.createElement("style"),r=i.litNonce;void 0!==r&&e.setAttribute("nonce",r),e.textContent=s.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=s;const n=r.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(void 0!==t){const n=this.constructor;if(!1===s&&(r=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??b)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==r||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[y("elementProperties")]=new Map,A[y("finalized")]=new Map,_?.({ReactiveElement:A}),(g.reactiveElementVersions??=[]).push("2.1.2");const S=globalThis,E=t=>t,x=S.trustedTypes,k=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,C="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,T="?"+P,M=`<${T}>`,U=document,O=()=>U.createComment(""),D=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,H="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,j=/>/g,z=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),L=/'/g,B=/"/g,q=/^(?:script|style|textarea|title)$/i,V=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),W=V(1),F=V(2),K=Symbol.for("lit-noChange"),J=Symbol.for("lit-nothing"),Z=new WeakMap,G=U.createTreeWalker(U,129);function X(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const Y=(t,e)=>{const i=t.length-1,s=[];let r,n=2===e?"<svg>":3===e?"<math>":"",o=R;for(let e=0;e<i;e++){const i=t[e];let a,c,h=-1,l=0;for(;l<i.length&&(o.lastIndex=l,c=o.exec(i),null!==c);)l=o.lastIndex,o===R?"!--"===c[1]?o=I:void 0!==c[1]?o=j:void 0!==c[2]?(q.test(c[2])&&(r=RegExp("</"+c[2],"g")),o=z):void 0!==c[3]&&(o=z):o===z?">"===c[0]?(o=r??R,h=-1):void 0===c[1]?h=-2:(h=o.lastIndex-c[2].length,a=c[1],o=void 0===c[3]?z:'"'===c[3]?B:L):o===B||o===L?o=z:o===I||o===j?o=R:(o=z,r=void 0);const d=o===z&&t[e+1].startsWith("/>")?" ":"";n+=o===R?i+M:h>=0?(s.push(a),i.slice(0,h)+C+i.slice(h)+P+d):i+P+(-2===h?e:d)}return[X(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Q{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,n=0;const o=t.length-1,a=this.parts,[c,h]=Y(t,e);if(this.el=Q.createElement(c,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&a.length<o;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(C)){const e=h[n++],i=s.getAttribute(t).split(P),o=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:o[2],strings:i,ctor:"."===o[1]?rt:"?"===o[1]?nt:"@"===o[1]?ot:st}),s.removeAttribute(t)}else t.startsWith(P)&&(a.push({type:6,index:r}),s.removeAttribute(t));if(q.test(s.tagName)){const t=s.textContent.split(P),e=t.length-1;if(e>0){s.textContent=x?x.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],O()),G.nextNode(),a.push({type:2,index:++r});s.append(t[e],O())}}}else if(8===s.nodeType)if(s.data===T)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=s.data.indexOf(P,t+1));)a.push({type:7,index:r}),t+=P.length-1}r++}}static createElement(t,e){const i=U.createElement("template");return i.innerHTML=t,i}}function tt(t,e,i=t,s){if(e===K)return e;let r=void 0!==s?i._$Co?.[s]:i._$Cl;const n=D(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),void 0===n?r=void 0:(r=new n(t),r._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=r:i._$Cl=r),void 0!==r&&(e=tt(t,r._$AS(t,e.values),r,s)),e}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??U).importNode(e,!0);G.currentNode=s;let r=G.nextNode(),n=0,o=0,a=i[0];for(;void 0!==a;){if(n===a.index){let e;2===a.type?e=new it(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new at(r,this,t)),this._$AV.push(e),a=i[++o]}n!==a?.index&&(r=G.nextNode(),n++)}return G.currentNode=U,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class it{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=J,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=tt(this,t,e),D(t)?t===J||null==t||""===t?(this._$AH!==J&&this._$AR(),this._$AH=J):t!==this._$AH&&t!==K&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==J&&D(this._$AH)?this._$AA.nextSibling.data=t:this.T(U.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(X(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new et(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Z.get(t.strings);return void 0===e&&Z.set(t.strings,e=new Q(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const r of t)s===e.length?e.push(i=new it(this.O(O()),this.O(O()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=E(t).nextSibling;E(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class st{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=J,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=J}_$AI(t,e=this,i,s){const r=this.strings;let n=!1;if(void 0===r)t=tt(this,t,e,0),n=!D(t)||t!==this._$AH&&t!==K,n&&(this._$AH=t);else{const s=t;let o,a;for(t=r[0],o=0;o<r.length-1;o++)a=tt(this,s[i+o],e,o),a===K&&(a=this._$AH[o]),n||=!D(a)||a!==this._$AH[o],a===J?t=J:t!==J&&(t+=(a??"")+r[o+1]),this._$AH[o]=a}n&&!s&&this.j(t)}j(t){t===J?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class rt extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===J?void 0:t}}class nt extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==J)}}class ot extends st{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??J)===K)return;const i=this._$AH,s=t===J&&i!==J||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==J&&(i===J||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}}const ct=S.litHtmlPolyfillSupport;ct?.(Q,it),(S.litHtmlVersions??=[]).push("3.3.3");const ht=globalThis;class lt extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(void 0===r){const t=i?.renderBefore??null;s._$litPart$=r=new it(e.insertBefore(O(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}}lt._$litElement$=!0,lt.finalized=!0,ht.litElementHydrateSupport?.({LitElement:lt});const dt=ht.litElementPolyfillSupport;dt?.({LitElement:lt}),(ht.litElementVersions??=[]).push("4.2.2");const ut=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},mt=(t=pt,e,i)=>{const{kind:s,metadata:r}=i;let n=globalThis.litPropertyMetadata.get(r);if(void 0===n&&globalThis.litPropertyMetadata.set(r,n=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const r=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,r,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const r=this[s];e.call(this,i),this.requestUpdate(s,r,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function gt(t){return(e,i)=>"object"==typeof i?mt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ft(t){return gt({...t,state:!0,attribute:!1})}const $t=2*Math.PI;function _t(t,e,i){return Number.isFinite(t)?Math.min(i,Math.max(e,t)):e}const yt=t=>String(t).padStart(2,"0");function vt(t){return yt(_t(t,0,59))}function bt(t,e,i){const s=function(t,e){return t%e*$t/e}(t,e);return{x:Math.sin(s)*i,y:-Math.cos(s)*i}}function wt(t,e,i){if(0===t&&0===e)return 0;const s=(Math.atan2(t,-e)+$t)%$t;return Math.round(s/($t/i))%i}function At(t,e){const i=Number.isFinite(e)&&e>=1?Math.floor(e):1;return Math.round(t/i)*i%60}function St(t){return 0===t||t>12}function Et(t){return t%12}const xt=256,kt=128,Ct=104;(()=>{let i,s,r,n,o,c,h,l,d=[ut("stp-time-dial")],u=[],p=lt,m=[],g=[],f=[],$=[],_=[],y=[],v=[],b=[],w=[],A=[],S=[],E=[];(class extends p{static{s=this}static{const e="function"==typeof Symbol&&Symbol.metadata?Object.create(p[Symbol.metadata]??null):void 0;r=[gt({type:Number})],n=[gt({type:Number})],o=[gt({type:String})],c=[gt({type:Number,attribute:"minute-step"})],h=[gt({type:Boolean,reflect:!0})],l=[ft()],t(this,null,r,{kind:"accessor",name:"hour",static:!1,private:!1,access:{has:t=>"hour"in t,get:t=>t.hour,set:(t,e)=>{t.hour=e}},metadata:e},m,g),t(this,null,n,{kind:"accessor",name:"minute",static:!1,private:!1,access:{has:t=>"minute"in t,get:t=>t.minute,set:(t,e)=>{t.minute=e}},metadata:e},f,$),t(this,null,o,{kind:"accessor",name:"mode",static:!1,private:!1,access:{has:t=>"mode"in t,get:t=>t.mode,set:(t,e)=>{t.mode=e}},metadata:e},_,y),t(this,null,c,{kind:"accessor",name:"minuteStep",static:!1,private:!1,access:{has:t=>"minuteStep"in t,get:t=>t.minuteStep,set:(t,e)=>{t.minuteStep=e}},metadata:e},v,b),t(this,null,h,{kind:"accessor",name:"disabled",static:!1,private:!1,access:{has:t=>"disabled"in t,get:t=>t.disabled,set:(t,e)=>{t.disabled=e}},metadata:e},w,A),t(this,null,l,{kind:"accessor",name:"dragging",static:!1,private:!1,access:{has:t=>"dragging"in t,get:t=>t.dragging,set:(t,e)=>{t.dragging=e}},metadata:e},S,E),t(null,i={value:s},d,{kind:"class",name:s.name,metadata:e},null,u),s=i.value,e&&Object.defineProperty(s,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:e})}#t=e(this,m,0);get hour(){return this.#t}set hour(t){this.#t=t}#e=(e(this,g),e(this,f,0));get minute(){return this.#e}set minute(t){this.#e=t}#i=(e(this,$),e(this,_,"hour"));get mode(){return this.#i}set mode(t){this.#i=t}#s=(e(this,y),e(this,v,1));get minuteStep(){return this.#s}set minuteStep(t){this.#s=t}#r=(e(this,b),e(this,w,!1));get disabled(){return this.#r}set disabled(t){this.#r=t}#n=(e(this,A),e(this,S,!1));get dragging(){return this.#n}set dragging(t){this.#n=t}pointerId=(e(this,E),null);static styles=a`
    :host {
      display: block;
      /* The dial face: a subtle tonal surface derived from the theme accent,
         mirroring MD3's surface-variant without hardcoding a colour. */
      --stp-dial-face: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 12%,
        var(--card-background-color, var(--ha-card-background, #fff))
      );
      --stp-accent: var(--primary-color, #03a9f4);
    }

    :host([disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }

    svg {
      display: block;
      width: 100%;
      height: auto;
      max-width: 264px;
      margin: 0 auto;
      /* Keep the dashboard from scrolling when a drag starts on the dial. */
      touch-action: none;
      -webkit-user-select: none;
      user-select: none;
      outline: none;
      cursor: pointer;
    }

    .face {
      fill: var(--stp-dial-face);
    }

    .hand {
      stroke: var(--stp-accent);
      stroke-width: 2;
      stroke-linecap: round;
    }

    .knob {
      fill: var(--stp-accent);
    }

    .centre {
      fill: var(--stp-accent);
    }

    /* A hollow ring marks a minute that has no printed label, so the
       selection stays legible between the 5-minute marks. */
    .knob-hollow {
      fill: var(--card-background-color, var(--ha-card-background, #fff));
      stroke: var(--stp-accent);
      stroke-width: 2;
    }

    .label {
      fill: var(--primary-text-color, #212121);
      font-size: 15px;
      font-weight: 500;
      text-anchor: middle;
      dominant-baseline: central;
      font-family: var(--paper-font-body1_-_font-family, inherit);
    }

    .label.inner {
      fill: var(--secondary-text-color, #727272);
      font-size: 12.5px;
      font-weight: 400;
    }

    .label.selected {
      /* Sits on top of the accent-filled knob. */
      fill: var(--text-primary-color, #fff);
      font-weight: 500;
    }

    .tick {
      fill: var(--secondary-text-color, #727272);
      opacity: 0.55;
    }

    .hand,
    .knob,
    .knob-hollow {
      transition: all 120ms ease-out;
    }

    .dragging .hand,
    .dragging .knob,
    .dragging .knob-hollow {
      transition: none;
    }

    svg:focus-visible .face {
      /* Focus ring drawn on the face itself so it follows the circle. */
      stroke: var(--stp-accent);
      stroke-width: 2;
      stroke-dasharray: 3 3;
    }

    @media (prefers-reduced-motion: reduce) {
      .hand,
      .knob,
      .knob-hollow {
        transition: none;
      }
    }
  `;render(){const t="hour"===this.mode?this.hour:this.minute,e="hour"===this.mode?24:60;return W`
      <svg
        viewBox="0 0 ${xt} ${xt}"
        class=${this.dragging?"dragging":""}
        role="slider"
        tabindex=${this.disabled?-1:0}
        aria-label=${"hour"===this.mode?"Hour":"Minute"}
        aria-valuemin="0"
        aria-valuemax=${e-1}
        aria-valuenow=${t}
        aria-valuetext=${i=this.hour,s=this.minute,`${vt(i)}:${vt(s)}`}
        aria-disabled=${this.disabled?"true":"false"}
        @pointerdown=${this.onPointerDown}
        @pointermove=${this.onPointerMove}
        @pointerup=${this.onPointerUp}
        @pointercancel=${this.onPointerUp}
        @keydown=${this.onKeyDown}
      >
        <circle class="face" cx=${kt} cy=${kt} r=${128} />
        ${this.renderSelection()}
        ${"hour"===this.mode?this.renderHourLabels():this.renderMinuteRing()}
        <circle
          class="centre"
          cx=${kt}
          cy=${kt}
          r=${3.5}
        />
      </svg>
    `;var i,s}renderSelection(){const t="hour"===this.mode,e=t?Et(this.hour):this.minute,i=t?12:60,s=t&&St(this.hour)?62.4:Ct,{x:r,y:n}=bt(e,i,s),o=kt+r,a=kt+n,c=bt(e,i,Math.max(s-19,0)),h=!t&&this.minute%5!=0;return F`
      <line
        class="hand"
        x1=${kt}
        y1=${kt}
        x2=${kt+c.x}
        y2=${kt+c.y}
      />
      <circle
        class=${h?"knob-hollow":"knob"}
        cx=${o}
        cy=${a}
        r=${h?6.08:19}
      />
    `}renderHourLabels(){const t=[];for(let e=0;e<24;e++){const i=St(e),s=i?62.4:Ct,{x:r,y:n}=bt(Et(e),12,s),o=e===this.hour;t.push(F`
        <text
          class="label ${i?"inner":""} ${o?"selected":""}"
          x=${kt+r}
          y=${kt+n}
        >${String(e).padStart(2,"0")}</text>
      `)}return t}renderMinuteRing(){const t=[];for(let e=0;e<60;e++){const{x:i,y:s}=bt(e,60,Ct);e%5==0?t.push(F`
          <text
            class="label ${e===this.minute?"selected":""}"
            x=${kt+i}
            y=${kt+s}
          >${String(e).padStart(2,"0")}</text>
        `):e!==this.minute&&t.push(F`<circle class="tick" cx=${kt+i} cy=${kt+s} r="1.5" />`)}return t}onPointerDown(t){if(this.disabled)return;t.preventDefault();const e=t.currentTarget;e.setPointerCapture(t.pointerId),e.focus(),this.pointerId=t.pointerId,this.dragging=!0,this.applyPointer(t)}onPointerMove(t){this.dragging&&t.pointerId===this.pointerId&&(t.preventDefault(),this.applyPointer(t))}onPointerUp(t){if(!this.dragging||t.pointerId!==this.pointerId)return;t.preventDefault();const e=t.currentTarget;e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),this.dragging=!1,this.pointerId=null,this.applyPointer(t),this.commit("pointer")}applyPointer(t){const e=t.currentTarget.getBoundingClientRect();if(!e.width||!e.height)return;const i=xt/e.width,s=(t.clientX-e.left)*i-kt,r=(t.clientY-e.top)*i-kt;if("hour"===this.mode){const t=function(t,e,i){const s=wt(t,e,12);return Math.hypot(t,e)<.8*i?0===s?0:s+12:0===s?12:s}(s,r,Ct);if(t===this.hour)return;this.hour=t}else{const t=function(t,e,i){return At(wt(t,e,60),i)}(s,r,this.minuteStep);if(t===this.minute)return;this.minute=t}this.emit("dial-change")}onKeyDown(t){if(this.disabled)return;const e="hour"===this.mode,i=e?24:60,s=e?1:Math.max(1,Math.floor(this.minuteStep)||1),r=e?6:15;let n=0;switch(t.key){case"ArrowUp":case"ArrowRight":n=s;break;case"ArrowDown":case"ArrowLeft":n=-s;break;case"PageUp":n=r;break;case"PageDown":n=-r;break;case"Home":return t.preventDefault(),this.setValue(0),void this.commit("keyboard");case"End":return t.preventDefault(),this.setValue(i-1),void this.commit("keyboard");case"Enter":case" ":return t.preventDefault(),void this.emit("dial-advance");default:return}t.preventDefault();const o=e?this.hour:this.minute;this.setValue(function(t,e,i){return((t+e)%i+i)%i}(o,n,i)),this.commit("keyboard")}setValue(t){if("hour"===this.mode){if(t===this.hour)return;this.hour=t}else{const e=At(t,this.minuteStep);if(e===this.minute)return;this.minute=e}this.emit("dial-change")}commit(t){this.emit("dial-commit",t)}emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:{hour:this.hour,minute:this.minute,source:e},bubbles:!0,composed:!0}))}static{e(s,u)}})})();const Pt="input_datetime";let Tt=(()=>{let i,s,r,n,o,c,h,l,d=[ut("simple-time-picker-card")],u=[],p=lt,m=[],g=[],f=[],$=[],_=[],y=[],v=[],b=[],w=[],A=[],S=[],E=[];return class extends p{static{s=this}static{const e="function"==typeof Symbol&&Symbol.metadata?Object.create(p[Symbol.metadata]??null):void 0;r=[gt({attribute:!1})],n=[ft()],o=[ft()],c=[ft()],h=[ft()],l=[ft()],t(this,null,r,{kind:"accessor",name:"hass",static:!1,private:!1,access:{has:t=>"hass"in t,get:t=>t.hass,set:(t,e)=>{t.hass=e}},metadata:e},m,g),t(this,null,n,{kind:"accessor",name:"config",static:!1,private:!1,access:{has:t=>"config"in t,get:t=>t.config,set:(t,e)=>{t.config=e}},metadata:e},f,$),t(this,null,o,{kind:"accessor",name:"hour",static:!1,private:!1,access:{has:t=>"hour"in t,get:t=>t.hour,set:(t,e)=>{t.hour=e}},metadata:e},_,y),t(this,null,c,{kind:"accessor",name:"minute",static:!1,private:!1,access:{has:t=>"minute"in t,get:t=>t.minute,set:(t,e)=>{t.minute=e}},metadata:e},v,b),t(this,null,h,{kind:"accessor",name:"mode",static:!1,private:!1,access:{has:t=>"mode"in t,get:t=>t.mode,set:(t,e)=>{t.mode=e}},metadata:e},w,A),t(this,null,l,{kind:"accessor",name:"error",static:!1,private:!1,access:{has:t=>"error"in t,get:t=>t.error,set:(t,e)=>{t.error=e}},metadata:e},S,E),t(null,i={value:s},d,{kind:"class",name:s.name,metadata:e},null,u),s=i.value,e&&Object.defineProperty(s,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:e})}#o=e(this,m,void 0);get hass(){return this.#o}set hass(t){this.#o=t}#a=(e(this,g),e(this,f,void 0));get config(){return this.#a}set config(t){this.#a=t}#t=(e(this,$),e(this,_,0));get hour(){return this.#t}set hour(t){this.#t=t}#e=(e(this,y),e(this,v,0));get minute(){return this.#e}set minute(t){this.#e=t}#i=(e(this,b),e(this,w,"hour"));get mode(){return this.#i}set mode(t){this.#i=t}#c=(e(this,A),e(this,S,void 0));get error(){return this.#c}set error(t){this.#c=t}pending=e(this,E);lastSeenState;dirty=!1;commitTimer;static getStubConfig(t){const e=t?Object.keys(t.states).filter(t=>t.startsWith(`${Pt}.`)):[];return{type:"custom:simple-time-picker-card",entity:e.find(e=>!0===t?.states[e]?.attributes.has_time&&!0!==t?.states[e]?.attributes.has_date)??e[0]??""}}setConfig(t){if(!t?.entity)throw new Error('simple-time-picker-card: "entity" is required');if(!t.entity.startsWith(`${Pt}.`))throw new Error(`simple-time-picker-card: "entity" must be an ${Pt} time helper, got "${t.entity}"`);const e=Number(t.minute_step??1);if(!Number.isFinite(e)||e<1||e>30)throw new Error('simple-time-picker-card: "minute_step" must be a number between 1 and 30');this.config={...t,minute_step:Math.floor(e)},this.pending=void 0,this.dirty=!1,this.lastSeenState=void 0,this.error=void 0,this.mode="hour"}getCardSize(){return 7}getGridOptions(){return{columns:6,rows:"auto",min_columns:4}}willUpdate(t){(t.has("hass")||t.has("config"))&&this.syncFromEntity()}syncFromEntity(){const t=this.entity;if(!t)return;const e=t.state;if(e===this.lastSeenState)return;if("unavailable"===e||"unknown"===e)return;if(void 0!==this.pending)return void(e===this.pending&&(this.pending=void 0,this.dirty=!1,this.lastSeenState=e));if(this.dirty)return;const{hour:i,minute:s}=function(t){if("string"!=typeof t)return{hour:0,minute:0};const e=/^\s*(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?\s*$/.exec(t);return e?{hour:_t(Number(e[1]),0,23),minute:_t(Number(e[2]),0,59)}:{hour:0,minute:0}}(e);this.hour=i,this.minute=At(s,this.minuteStep),this.lastSeenState=e}get entity(){if(this.hass&&this.config?.entity)return this.hass.states[this.config.entity]}get minuteStep(){return this.config?.minute_step??1}disconnectedCallback(){super.disconnectedCallback(),void 0!==this.commitTimer&&(clearTimeout(this.commitTimer),this.commitTimer=void 0)}render(){if(!this.config)return J;const t=this.entity,e=void 0!==this.hass&&void 0===t,i=void 0!==t&&("unavailable"===t.state||"unknown"===t.state),s=this.config.name??t?.attributes.friendly_name??this.config.entity;return e?W`
        <ha-card .header=${s}>
          <div class="notice">
            Entity <code>${this.config.entity}</code> not found. Create a time
            helper in Settings → Devices &amp; services → Helpers.
          </div>
        </ha-card>
      `:W`
      <ha-card .header=${s}>
        <div class="content">
          ${this.renderDisplay(i)}
          <stp-time-dial
            .hour=${this.hour}
            .minute=${this.minute}
            .mode=${this.mode}
            .minuteStep=${this.minuteStep}
            .disabled=${i}
            @dial-change=${this.onDialChange}
            @dial-commit=${this.onDialCommit}
            @dial-advance=${this.onDialAdvance}
          ></stp-time-dial>
          ${i?W`<div class="notice">This helper is currently unavailable.</div>`:J}
          ${this.error?W`<div class="notice error">${this.error}</div>`:J}
        </div>
      </ha-card>
    `}renderDisplay(t){const e=(e,i)=>W`
      <button
        class="segment ${this.mode===e?"active":""}"
        type="button"
        ?disabled=${t}
        aria-pressed=${this.mode===e?"true":"false"}
        aria-label=${"hour"===e?"Select hour":"Select minute"}
        @click=${()=>{this.mode=e}}
      >
        ${vt(i)}
      </button>
    `;return W`
      <div class="display" role="group" aria-label="Selected time">
        ${e("hour",this.hour)}
        <span class="colon">:</span>
        ${e("minute",this.minute)}
      </div>
    `}onDialChange(t){this.dirty=!0,this.hour=t.detail.hour,this.minute=t.detail.minute}onDialAdvance(){this.mode="hour"===this.mode?"minute":"hour"}onDialCommit(t){this.hour=t.detail.hour,this.minute=t.detail.minute,void 0!==this.commitTimer&&(clearTimeout(this.commitTimer),this.commitTimer=void 0),"keyboard"!==t.detail.source?this.writeTime():this.commitTimer=window.setTimeout(()=>{this.commitTimer=void 0,this.writeTime()},400)}async writeTime(){const t=this.entity;if(!this.hass||!this.config||!t)return;const e=(i=this.hour,s=this.minute,`${yt(_t(i,0,23))}:${yt(_t(s,0,59))}:00`);var i,s;if(e===t.state)return this.pending=void 0,this.dirty=!1,void(this.lastSeenState=t.state);this.pending=e,this.error=void 0;try{await this.hass.callService(Pt,"set_datetime",{entity_id:this.config.entity,time:e})}catch(t){this.pending=void 0,this.dirty=!1,this.lastSeenState=void 0,this.error=`Could not set the time: ${t instanceof Error?t.message:String(t)}`,this.syncFromEntity()}}static styles=a`
    ha-card {
      overflow: hidden;
    }

    .content {
      padding: 0 16px 20px;
      /* The numerals size against the card, not the viewport, so the card
         stays legible in a narrow sections-grid cell as well as a wide one. */
      container-type: inline-size;
    }

    .display {
      display: flex;
      align-items: baseline;
      justify-content: center;
      gap: 2px;
      margin: 4px 0 16px;
    }

    .segment {
      /* MD3 time-input field: tonal background, 3.5rem numerals. */
      appearance: none;
      border: 2px solid transparent;
      border-radius: 8px;
      background: color-mix(
        in srgb,
        var(--primary-text-color, #212121) 8%,
        transparent
      );
      color: var(--primary-text-color, #212121);
      font-family: inherit;
      font-size: clamp(1.25rem, 18cqw, 3.25rem);
      font-weight: 400;
      line-height: 1.1;
      padding: 4px clamp(4px, 3cqw, 10px);
      cursor: pointer;
      transition: background-color 120ms ease-out, border-color 120ms ease-out,
        color 120ms ease-out;
    }

    .segment:hover:not(:disabled) {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 14%,
        transparent
      );
    }

    .segment.active {
      background: color-mix(
        in srgb,
        var(--primary-color, #03a9f4) 20%,
        transparent
      );
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }

    .segment:disabled {
      cursor: default;
      color: var(--disabled-text-color, #bdbdbd);
    }

    .segment:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }

    .colon {
      font-size: clamp(1rem, 15cqw, 3rem);
      line-height: 1.1;
      color: var(--secondary-text-color, #727272);
      padding: 0 2px;
    }

    .notice {
      margin-top: 16px;
      color: var(--secondary-text-color, #727272);
      font-size: 0.875rem;
      text-align: center;
      line-height: 1.4;
    }

    .notice.error {
      color: var(--error-color, #db4437);
    }

    code {
      font-family: var(--code-font-family, monospace);
      word-break: break-all;
    }

    @media (prefers-reduced-motion: reduce) {
      .segment {
        transition: none;
      }
    }
  `;static{e(s,u)}},s})();window.customCards=window.customCards??[],window.customCards.push({type:"simple-time-picker-card",name:"Simple Time Picker",description:"A Material Design clock dial for setting a time helper.",preview:!0,documentationURL:"https://github.com/pikkemans/simple-time-picker-ha#readme"}),console.info("%c SIMPLE-TIME-PICKER-CARD %c 1.0.0 ","color: white; background: #03a9f4; font-weight: 700;","color: #03a9f4; background: white; font-weight: 700;");export{Tt as SimpleTimePickerCard};
