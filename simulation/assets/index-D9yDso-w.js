(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function Ex(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var fd={exports:{}},fl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iv;function HM(){if(iv)return fl;iv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,c,f){var h=null;if(f!==void 0&&(h=""+f),c.key!==void 0&&(h=""+c.key),"key"in c){f={};for(var d in c)d!=="key"&&(f[d]=c[d])}else f=c;return c=f.ref,{$$typeof:o,type:r,key:h,ref:c!==void 0?c:null,props:f}}return fl.Fragment=e,fl.jsx=i,fl.jsxs=i,fl}var av;function GM(){return av||(av=1,fd.exports=HM()),fd.exports}var F=GM(),hd={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sv;function VM(){if(sv)return le;sv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(N){return N===null||typeof N!="object"?null:(N=M&&N[M]||N["@@iterator"],typeof N=="function"?N:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function O(N,K,gt){this.props=N,this.context=K,this.refs=x,this.updater=gt||C}O.prototype.isReactComponent={},O.prototype.setState=function(N,K){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,K,"setState")},O.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function w(){}w.prototype=O.prototype;function U(N,K,gt){this.props=N,this.context=K,this.refs=x,this.updater=gt||C}var j=U.prototype=new w;j.constructor=U,S(j,O.prototype),j.isPureReactComponent=!0;var B=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function T(N,K,gt){var dt=gt.ref;return{$$typeof:o,type:N,key:K,ref:dt!==void 0?dt:null,props:gt}}function z(N,K){return T(N.type,K,N.props)}function W(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function tt(N){var K={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(gt){return K[gt]})}var ft=/\/+/g;function lt(N,K){return typeof N=="object"&&N!==null&&N.key!=null?tt(""+N.key):K.toString(36)}function X(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(P,P):(N.status="pending",N.then(function(K){N.status==="pending"&&(N.status="fulfilled",N.value=K)},function(K){N.status==="pending"&&(N.status="rejected",N.reason=K)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function ot(N,K,gt,dt,Rt){var jt=typeof N;(jt==="undefined"||jt==="boolean")&&(N=null);var Ut=!1;if(N===null)Ut=!0;else switch(jt){case"bigint":case"string":case"number":Ut=!0;break;case"object":switch(N.$$typeof){case o:case e:Ut=!0;break;case v:return Ut=N._init,ot(Ut(N._payload),K,gt,dt,Rt)}}if(Ut)return Rt=Rt(N),Ut=dt===""?"."+lt(N,0):dt,B(Rt)?(gt="",Ut!=null&&(gt=Ut.replace(ft,"$&/")+"/"),ot(Rt,K,gt,"",function(se){return se})):Rt!=null&&(W(Rt)&&(Rt=z(Rt,gt+(Rt.key==null||N&&N.key===Rt.key?"":(""+Rt.key).replace(ft,"$&/")+"/")+Ut)),K.push(Rt)),1;Ut=0;var At=dt===""?".":dt+":";if(B(N))for(var Ft=0;Ft<N.length;Ft++)dt=N[Ft],jt=At+lt(dt,Ft),Ut+=ot(dt,K,gt,jt,Rt);else if(Ft=A(N),typeof Ft=="function")for(N=Ft.call(N),Ft=0;!(dt=N.next()).done;)dt=dt.value,jt=At+lt(dt,Ft++),Ut+=ot(dt,K,gt,jt,Rt);else if(jt==="object"){if(typeof N.then=="function")return ot(X(N),K,gt,dt,Rt);throw K=String(N),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return Ut}function $(N,K,gt){if(N==null)return N;var dt=[],Rt=0;return ot(N,dt,"","",function(jt){return K.call(gt,jt,Rt++)}),dt}function yt(N){if(N._status===-1){var K=N._result,gt=K();gt.then(function(dt){(N._status===0||N._status===-1)&&(N._status=1,N._result=dt,gt.status===void 0&&(gt.status="fulfilled",gt.value=dt))},function(dt){(N._status===0||N._status===-1)&&(N._status=2,N._result=dt,gt.status===void 0&&(gt.status="rejected",gt.reason=dt))}),N._status===-1&&(N._status=0,N._result=gt)}if(N._status===1)return N._result.default;throw N._result}var Mt=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Vt(N){var K=H.T,gt={};gt.types=K!==null?K.types:null,H.T=gt;try{var dt=N(),Rt=H.S;Rt!==null&&Rt(gt,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(P,Mt)}catch(jt){Mt(jt)}finally{K!==null&&gt.types!==null&&(K.types=gt.types),H.T=K}}function ie(N){var K=H.T;if(K!==null){var gt=K.types;gt===null?K.types=[N]:gt.indexOf(N)===-1&&gt.push(N)}else Vt(ie.bind(null,N))}var _e={map:$,forEach:function(N,K,gt){$(N,function(){K.apply(this,arguments)},gt)},count:function(N){var K=0;return $(N,function(){K++}),K},toArray:function(N){return $(N,function(K){return K})||[]},only:function(N){if(!W(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return le.Activity=_,le.Children=_e,le.Component=O,le.Fragment=i,le.Profiler=c,le.PureComponent=U,le.StrictMode=r,le.Suspense=p,le.ViewTransition=y,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,le.__COMPILER_RUNTIME={__proto__:null,c:function(N){return H.H.useMemoCache(N)}},le.addTransitionType=ie,le.cache=function(N){return function(){return N.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(N,K,gt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var dt=S({},N.props),Rt=N.key;if(K!=null)for(jt in K.key!==void 0&&(Rt=""+K.key),K)!E.call(K,jt)||jt==="key"||jt==="__self"||jt==="__source"||jt==="ref"&&K.ref===void 0||(dt[jt]=K[jt]);var jt=arguments.length-2;if(jt===1)dt.children=gt;else if(1<jt){for(var Ut=Array(jt),At=0;At<jt;At++)Ut[At]=arguments[At+2];dt.children=Ut}return T(N.type,Rt,dt)},le.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:f,_context:N},N},le.createElement=function(N,K,gt){var dt,Rt={},jt=null;if(K!=null)for(dt in K.key!==void 0&&(jt=""+K.key),K)E.call(K,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Rt[dt]=K[dt]);var Ut=arguments.length-2;if(Ut===1)Rt.children=gt;else if(1<Ut){for(var At=Array(Ut),Ft=0;Ft<Ut;Ft++)At[Ft]=arguments[Ft+2];Rt.children=At}if(N&&N.defaultProps)for(dt in Ut=N.defaultProps,Ut)Rt[dt]===void 0&&(Rt[dt]=Ut[dt]);return T(N,jt,Rt)},le.createRef=function(){return{current:null}},le.forwardRef=function(N){return{$$typeof:d,render:N}},le.isValidElement=W,le.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:yt}},le.memo=function(N,K){return{$$typeof:g,type:N,compare:K===void 0?null:K}},le.startTransition=Vt,le.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},le.use=function(N){return H.H.use(N)},le.useActionState=function(N,K,gt){return H.H.useActionState(N,K,gt)},le.useCallback=function(N,K){return H.H.useCallback(N,K)},le.useContext=function(N){return H.H.useContext(N)},le.useDebugValue=function(){},le.useDeferredValue=function(N,K){return H.H.useDeferredValue(N,K)},le.useEffect=function(N,K){return H.H.useEffect(N,K)},le.useEffectEvent=function(N){return H.H.useEffectEvent(N)},le.useId=function(){return H.H.useId()},le.useImperativeHandle=function(N,K,gt){return H.H.useImperativeHandle(N,K,gt)},le.useInsertionEffect=function(N,K){return H.H.useInsertionEffect(N,K)},le.useLayoutEffect=function(N,K){return H.H.useLayoutEffect(N,K)},le.useMemo=function(N,K){return H.H.useMemo(N,K)},le.useOptimistic=function(N,K){return H.H.useOptimistic(N,K)},le.useReducer=function(N,K,gt){return H.H.useReducer(N,K,gt)},le.useRef=function(N){return H.H.useRef(N)},le.useState=function(N){return H.H.useState(N)},le.useSyncExternalStore=function(N,K,gt){return H.H.useSyncExternalStore(N,K,gt)},le.useTransition=function(){return H.H.useTransition()},le.version="19.3.1",le}var rv;function Ip(){return rv||(rv=1,hd.exports=VM()),hd.exports}var Qt=Ip();const kM=Ex(Qt);var dd={exports:{}},hl={},pd={exports:{}},md={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ov;function XM(){return ov||(ov=1,(function(o){function e(X,ot){var $=X.length;X.push(ot);t:for(;0<$;){var yt=$-1>>>1,Mt=X[yt];if(0<c(Mt,ot))X[yt]=ot,X[$]=Mt,$=yt;else break t}}function i(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var ot=X[0],$=X.pop();if($!==ot){X[0]=$;t:for(var yt=0,Mt=X.length,Vt=Mt>>>1;yt<Vt;){var ie=2*(yt+1)-1,_e=X[ie],N=ie+1,K=X[N];if(0>c(_e,$))N<Mt&&0>c(K,_e)?(X[yt]=K,X[N]=$,yt=N):(X[yt]=_e,X[ie]=$,yt=ie);else if(N<Mt&&0>c(K,$))X[yt]=K,X[N]=$,yt=N;else break t}}return ot}function c(X,ot){var $=X.sortIndex-ot.sortIndex;return $!==0?$:X.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,_=null,y=3,M=!1,A=!1,C=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;function U(X){for(var ot=i(g);ot!==null;){if(ot.callback===null)r(g);else if(ot.startTime<=X)r(g),ot.sortIndex=ot.expirationTime,e(p,ot);else break;ot=i(g)}}function j(X){if(C=!1,U(X),!A)if(i(p)!==null)A=!0,B||(B=!0,W());else{var ot=i(g);ot!==null&&lt(j,ot.startTime-X)}}var B=!1,P=-1,H=5,E=-1;function T(){return S?!0:!(o.unstable_now()-E<H)}function z(){if(S=!1,B){var X=o.unstable_now();E=X;var ot=!0;try{t:{A=!1,C&&(C=!1,O(P),P=-1),M=!0;var $=y;try{e:{for(U(X),_=i(p);_!==null&&!(_.expirationTime>X&&T());){var yt=_.callback;if(typeof yt=="function"){_.callback=null,y=_.priorityLevel;var Mt=yt(_.expirationTime<=X);if(X=o.unstable_now(),typeof Mt=="function"){_.callback=Mt,U(X),ot=!0;break e}_===i(p)&&r(p),U(X)}else r(p);_=i(p)}if(_!==null)ot=!0;else{var Vt=i(g);Vt!==null&&lt(j,Vt.startTime-X),ot=!1}}break t}finally{_=null,y=$,M=!1}ot=void 0}}finally{ot?W():B=!1}}}var W;if(typeof w=="function")W=function(){w(z)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,ft=tt.port2;tt.port1.onmessage=z,W=function(){ft.postMessage(null)}}else W=function(){x(z,0)};function lt(X,ot){P=x(function(){X(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(X){switch(y){case 1:case 2:case 3:var ot=3;break;default:ot=y}var $=y;y=ot;try{return X()}finally{y=$}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(X,ot){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var $=y;y=X;try{return ot()}finally{y=$}},o.unstable_scheduleCallback=function(X,ot,$){var yt=o.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?yt+$:yt):$=yt,X){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=$+Mt,X={id:v++,callback:ot,priorityLevel:X,startTime:$,expirationTime:Mt,sortIndex:-1},$>yt?(X.sortIndex=$,e(g,X),i(p)===null&&X===i(g)&&(C?(O(P),P=-1):C=!0,lt(j,$-yt))):(X.sortIndex=Mt,e(p,X),A||M||(A=!0,B||(B=!0,W()))),X},o.unstable_shouldYield=T,o.unstable_wrapCallback=function(X){var ot=y;return function(){var $=y;y=ot;try{return X.apply(this,arguments)}finally{y=$}}}})(md)),md}var lv;function jM(){return lv||(lv=1,pd.exports=XM()),pd.exports}var _d={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cv;function YM(){if(cv)return Nn;cv=1;var o=Ip();function e(v){var _="https://react.dev/errors/"+v;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)_+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,_,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===h?h:""+M,children:v,containerInfo:_,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,_){if(v==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.browser=function(v){return{$$typeof:f,_reason:v}},Nn.createPortal=function(v,_){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(v,_,null,y)},Nn.flushSync=function(v){var _=p.T,y=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=_,r.p=y,r.d.f()}},Nn.preconnect=function(v,_){typeof v=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(v,_))},Nn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Nn.preinit=function(v,_){if(typeof v=="string"&&_&&typeof _.as=="string"){var y=_.as,M=g(y,_.crossOrigin),A=typeof _.integrity=="string"?_.integrity:void 0,C=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;y==="style"?r.d.S(v,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:C}):y==="script"&&r.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:C,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Nn.preinitModule=function(v,_){if(typeof v=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var y=g(_.as,_.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(v)},Nn.preload=function(v,_){if(typeof v=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var y=_.as,M=g(y,_.crossOrigin);r.d.L(v,y,{crossOrigin:M,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Nn.preloadModule=function(v,_){if(typeof v=="string")if(_){var y=g(_.as,_.crossOrigin);r.d.m(v,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:y,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(v)},Nn.requestFormReset=function(v){r.d.r(v)},Nn.unstable_batchedUpdates=function(v,_){return v(_)},Nn.useFormState=function(v,_,y){return p.H.useFormState(v,_,y)},Nn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var uv;function qM(){if(uv)return _d.exports;uv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_d.exports=YM(),_d.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv;function WM(){if(fv)return hl;fv=1;var o=jM(),e=Ip(),i=qM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return p(l),t;if(u===s)return p(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var m=!1,b=l.child;b;){if(b===a){m=!0,a=l,s=u;break}if(b===s){m=!0,s=l,a=u;break}b=b.sibling}if(!m){for(b=u.child;b;){if(b===a){m=!0,a=u,s=l;break}if(b===s){m=!0,s=u,a=l;break}b=b.sibling}if(!m)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function A(t){var n=[null,null],a=y(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,O=null;function w(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function U(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(x=t),!0):!1}function j(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),lt=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),$=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),Mt=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),ie=Symbol.for("react.legacy_hidden"),_e=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),gt=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Symbol.for("react.client.reference");function jt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case z:return"Fragment";case tt:return"Profiler";case W:return"StrictMode";case ot:return"Suspense";case $:return"SuspenseList";case Vt:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case lt:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:jt(t.type)||"Memo";case Mt:n=t._payload,t=t._init;try{return jt(t(n))}catch{}}return null}var Ut=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ft=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},G=[],$e=-1;function re(t){return{current:t}}function Kt(t){0>$e||(t.current=G[$e],G[$e]=null,$e--)}function bt(t,n){$e++,G[$e]=t.current,t.current=n}var ge=re(null),Yt=re(null),L=re(null),R=re(null);function st(t,n){switch(bt(L,n),bt(Yt,t),bt(ge,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?h0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=h0(n),t=d0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(ge),bt(ge,t)}function vt(){Kt(ge),Kt(Yt),Kt(L)}function St(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,bt(R,t)),n=ge.current;var a=d0(n,t.type);n!==a&&(bt(Yt,t),bt(ge,a))}function _t(t){Yt.current===t&&(Kt(ge),Kt(Yt)),R.current===t&&(Kt(R),Hr._currentValue=se)}var Wt,zt;function Ot(t){if(Wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",zt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+t+zt}var ve=!1;function Tt(t,n){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Lt){var Y=Lt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Lt){Y=Lt}mt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){Y=Lt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Lt){if(Lt&&Y&&typeof Lt.stack=="string")return[Lt.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),m=u[0],b=u[1];if(m&&b){var I=m.split(`
`),Z=b.split(`
`);for(l=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(s===I.length||l===Z.length)for(s=I.length-1,l=Z.length-1;1<=s&&0<=l&&I[s]!==Z[l];)l--;for(;1<=s&&0<=l;s--,l--)if(I[s]!==Z[l]){if(s!==1||l!==1)do if(s--,l--,0>l||I[s]!==Z[l]){var rt=`
`+I[s].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=s&&0<=l);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ot(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return Ot(t.type);case 16:return Ot("Lazy");case 13:return t.child!==n&&n!==null?Ot("Suspense Fallback"):Ot("Suspense");case 19:return Ot("SuspenseList");case 0:case 15:return Tt(t.type,!1);case 11:return Tt(t.type.render,!1);case 1:return Tt(t.type,!0);case 31:return Ot("Activity");case 30:return Ot("ViewTransition");default:return""}}function te(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ee=Object.prototype.hasOwnProperty,Q=o.unstable_scheduleCallback,Nt=o.unstable_cancelCallback,Dt=o.unstable_shouldYield,pe=o.unstable_requestPaint,V=o.unstable_now,It=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,Ht=o.unstable_NormalPriority,Gt=o.unstable_LowPriority,ce=o.unstable_IdlePriority,Ke=o.log,vn=o.unstable_setDisableYieldValue,Re=null,We=null;function xn(t){if(typeof Ke=="function"&&vn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Re,t)}catch{}}var On=Math.clz32?Math.clz32:yo,Al=Math.log,ta=Math.LN2;function yo(t){return t>>>=0,t===0?32:31-(Al(t)/ta|0)|0}var ms=256,_s=262144,ea=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function na(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~u,s!==0?l=Bi(s):(m&=b,m!==0?l=Bi(m):a||(a=b&~t,a!==0&&(l=Bi(a))))):(b=s&~u,b!==0?l=Bi(b):m!==0?l=Bi(m):a||(a=s&~t,a!==0&&(l=Bi(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function So(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),l=1<<s;n|=t[s],a&=~l}return n}function Bu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rl(){var t=ea;return ea<<=1,(ea&62914560)===0&&(ea=4194304),t}function Mo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Fu(t,n,a,s,l,u){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,Z=t.hiddenUpdates;for(a=m&~a;0<a;){var rt=31-On(a),mt=1<<rt;b[rt]=0,I[rt]=-1;var Y=Z[rt];if(Y!==null)for(Z[rt]=null,rt=0;rt<Y.length;rt++){var it=Y[rt];it!==null&&(it.lane&=-536870913)}a&=~mt}s!==0&&Cl(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(m&~n))}function Cl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function J(t,n){var a=n&-n;return a=(a&42)!==0?1:ct(a),(a&(t.suspendedLanes|n))!==0?0:a}function ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function et(){var t=Ft.p;return t!==0?t:(t=window.event,t===void 0?32:K0(t.type))}function Et(t,n){var a=Ft.p;try{return Ft.p=t,n()}finally{Ft.p=a}}var wt=Math.random().toString(36).slice(2),Ct="__reactFiber$"+wt,Pt="__reactProps$"+wt,ne="__reactContainer$"+wt,oe="__reactEvents$"+wt,$t="__reactListeners$"+wt,Ce="__reactHandles$"+wt,Ue="__reactResources$"+wt,je="__reactMarker$"+wt,Ve="__reactLoad$"+wt;function ye(t){delete t[Ct],delete t[Pt],delete t[$t],delete t[Ce]}function Zt(t){var n;if(n=t[Ct])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Ct]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=D0(t);t!==null;){if(a=t[Ct])return a;t=D0(t)}return n}t=a,a=t.parentNode}return null}function Qe(t){if(t=t[Ct]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Te(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function yn(t){var n=t[Ue];return n||(n=t[Ue]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[je]=!0}function Pn(t){t[Ve]=void 0}var Da=new Set,ke={};function on(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(ke[t]=n,t=0;t<n.length;t++)Da.add(n[t])}var bn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},ir={};function ia(t){return ee.call(ir,t)?!0:ee.call(An,t)?!1:bn.test(t)?ir[t]=!0:(An[t]=!0,!1)}var Ne=!1;function Jp(){var t=Ne;return Ne=!1,t}function wl(t,n,a){if(ia(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Dl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function aa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $p(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function ry(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,u.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Hu(t){if(!t._valueTracker){var n=$p(t)?"checked":"value";t._valueTracker=ry(t,n,""+t[n])}}function tm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=$p(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var oy=/[\n"\\]/g;function hi(t){return t.replace(oy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Gu(t,n,a,s,l,u,m,b){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Vu(t,ni(t.value)):Vu(t,ni(n)):a!=null?Vu(t,ni(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ni(b):t.removeAttribute("name")}function em(t,n,a,s,l,u,m,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Hu(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),Hu(t)}function Vu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function nm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function im(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ut(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Hu(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var ly=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function am(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||ly.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ne=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(am(t,l,s),Ne=!0)}else for(var u in n)n.hasOwnProperty(u)&&am(t,u,n[u])}function ku(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(t){return uy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Xu=null;function ju(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function rm(t){var n=Qe(t);if(n&&(t=n.stateNode)){var a=t[Pt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Gu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Pt]||null;if(!l)throw Error(r(90));Gu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&tm(s)}break t;case"textarea":nm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var Yu=!1;function om(t,n,a){if(Yu)return t(n,a);Yu=!0;try{var s=t(n);return s}finally{if(Yu=!1,(rr!==null||or!==null)&&(Uc(),rr&&(n=rr,t=or,or=rr=null,rm(n),t)))for(n=0;n<t.length;n++)rm(t[n])}}function Eo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Pt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qu=!1;if(sa)try{var To={};Object.defineProperty(To,"passive",{get:function(){qu=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{qu=!1}var Ua=null,Wu=null,Nl=null;function lm(){if(Nl)return Nl;var t,n=Wu,a=n.length,s,l="value"in Ua?Ua.value:Ua.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(s=1;s<=m&&n[a-s]===l[u-s];s++);return Nl=l.slice(t,1<s?1-s:void 0)}function Ll(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ol(){return!0}function cm(){return!1}function Hn(t){function n(a,s,l,u,m){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ol:cm,this.isPropagationStopped=cm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),n}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pl=Hn(Na),bo=P({},Na,{view:0,detail:0}),fy=Hn(bo),Zu,Ku,Ao,zl=P({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ju,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ao&&(Ao&&t.type==="mousemove"?(Zu=t.screenX-Ao.screenX,Ku=t.screenY-Ao.screenY):Ku=Zu=0,Ao=t),Zu)},movementY:function(t){return"movementY"in t?t.movementY:Ku}}),um=Hn(zl),hy=P({},zl,{dataTransfer:0}),dy=Hn(hy),py=P({},bo,{relatedTarget:0}),Qu=Hn(py),my=P({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),_y=Hn(my),gy=P({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),vy=Hn(gy),xy=P({},Na,{data:0}),fm=Hn(xy),yy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},My={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ey(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=My[t])?!!n[t]:!1}function Ju(){return Ey}var Ty=P({},bo,{key:function(t){if(t.key){var n=yy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Sy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ju,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),by=Hn(Ty),Ay=P({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hm=Hn(Ay),Ry=P({},Na,{submitter:0}),Cy=Hn(Ry),wy=P({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ju}),Dy=Hn(wy),Uy=P({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ny=Hn(Uy),Ly=P({},zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Oy=Hn(Ly),Py=P({},Na,{newState:0,oldState:0,source:0}),zy=Hn(Py),Iy=[9,13,27,32],$u=sa&&"CompositionEvent"in window,Ro=null;sa&&"documentMode"in document&&(Ro=document.documentMode);var By=sa&&"TextEvent"in window&&!Ro,dm=sa&&(!$u||Ro&&8<Ro&&11>=Ro),pm=" ",mm=!1;function _m(t,n){switch(t){case"keyup":return Iy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function Fy(t,n){switch(t){case"compositionend":return gm(n);case"keypress":return n.which!==32?null:(mm=!0,pm);case"textInput":return t=n.data,t===pm&&mm?null:t;default:return null}}function Hy(t,n){if(lr)return t==="compositionend"||!$u&&_m(t,n)?(t=lm(),Nl=Wu=Ua=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return dm&&n.locale!=="ko"?null:n.data;default:return null}}var Gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Gy[t.type]:n==="textarea"}function xm(t,n,a,s){rr?or?or.push(s):or=[s]:rr=s,n=Ic(n,"onChange"),0<n.length&&(a=new Pl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Co=null,wo=null;function Vy(t){r0(t,0)}function Il(t){var n=Te(t);if(tm(n))return t}function ym(t,n){if(t==="change")return n}var Sm=!1;if(sa){var tf;if(sa){var ef="oninput"in document;if(!ef){var Mm=document.createElement("div");Mm.setAttribute("oninput","return;"),ef=typeof Mm.oninput=="function"}tf=ef}else tf=!1;Sm=tf&&(!document.documentMode||9<document.documentMode)}function Em(){Co&&(Co.detachEvent("onpropertychange",Tm),wo=Co=null)}function Tm(t){if(t.propertyName==="value"&&Il(wo)){var n=[];xm(n,wo,t,ju(t)),om(Vy,n)}}function ky(t,n,a){t==="focusin"?(Em(),Co=n,wo=a,Co.attachEvent("onpropertychange",Tm)):t==="focusout"&&Em()}function Xy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Il(wo)}function jy(t,n){if(t==="click")return Il(n)}function Yy(t,n){if(t==="input"||t==="change")return Il(n)}function qy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:qy;function Do(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!ee.call(n,l)||!ii(t[l],n[l]))return!1}return!0}function nf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function bm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Am(t,n){var a=bm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=bm(a)}}function Rm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Rm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Cm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=nf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=nf(t.document)}return n}function af(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Wy=sa&&"documentMode"in document&&11>=document.documentMode,cr=null,sf=null,Uo=null,rf=!1;function wm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;rf||cr==null||cr!==nf(s)||(s=cr,"selectionStart"in s&&af(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Uo&&Do(Uo,s)||(Uo=s,s=Ic(sf,"onSelect"),0<s.length&&(n=new Pl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=cr)))}function vs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ur={animationend:vs("Animation","AnimationEnd"),animationiteration:vs("Animation","AnimationIteration"),animationstart:vs("Animation","AnimationStart"),transitionrun:vs("Transition","TransitionRun"),transitionstart:vs("Transition","TransitionStart"),transitioncancel:vs("Transition","TransitionCancel"),transitionend:vs("Transition","TransitionEnd")},of={},Dm={};sa&&(Dm=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function xs(t){if(of[t])return of[t];if(!ur[t])return t;var n=ur[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Dm)return of[t]=n[a];return t}var Um=xs("animationend"),Nm=xs("animationiteration"),Lm=xs("animationstart"),Zy=xs("transitionrun"),Ky=xs("transitionstart"),Qy=xs("transitioncancel"),Om=xs("transitionend"),Pm=new Map,lf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lf.push("scrollEnd");function bi(t,n){Pm.set(t,n),on(n,[t])}var Jy=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=Jy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function zm(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function oa(t,n){return t=zm(t),n=zm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},di=[],fr=0,cf=0;function Fl(){for(var t=fr,n=cf=fr=0;n<t;){var a=di[n];di[n++]=null;var s=di[n];di[n++]=null;var l=di[n];di[n++]=null;var u=di[n];if(di[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}u!==0&&Im(a,l,u)}}function Hl(t,n,a,s){di[fr++]=t,di[fr++]=n,di[fr++]=a,di[fr++]=s,cf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function uf(t,n,a,s){return Hl(t,n,a,s),Gl(t)}function ys(t,n){return Hl(t,null,null,n),Gl(t)}function Im(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-On(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Gl(t){if(50<$o)throw $o=0,Dc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function $y(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,s){return new $y(t,n,a,s)}function ff(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Bm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Vl(t,n,a,s,l,u){var m=0;if(s=t,typeof s=="function")ff(s)&&(m=1);else if(typeof s=="string")m=RM(t,a,ge.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Vt:return t=qn(31,a,n,l),t.elementType=Vt,t.lanes=u,t;case z:return Ss(a.children,l,u,n);case W:m=8,l|=24;break;case tt:return t=qn(12,a,n,l|2),t.elementType=tt,t.lanes=u,t;case ot:return t=qn(13,a,n,l),t.elementType=ot,t.lanes=u,t;case $:return t=qn(19,a,n,l),t.elementType=$,t.lanes=u,t;case ie:case N:return t=l|32,t=qn(30,a,n,t),t.elementType=N,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case lt:m=10;break t;case ft:m=9;break t;case X:m=11;break t;case yt:m=14;break t;case Mt:m=16,s=null;break t}m=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=qn(m,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function Ss(t,n,a,s){return t=qn(7,t,s,n),t.lanes=a,t}function hf(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function Fm(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function df(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Hm=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=Hm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:te(n)},Hm.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var dr=[],pr=0,kl=null,No=0,mi=[],_i=0,La=null,Hi=1,Gi="";function ca(t,n){dr[pr++]=No,dr[pr++]=kl,kl=t,No=n}function Gm(t,n,a){mi[_i++]=Hi,mi[_i++]=Gi,mi[_i++]=La,La=t;var s=Hi;t=Gi;var l=32-On(s)-1;s&=~(1<<l),a+=1;var u=32-On(n)+l;if(30<u){var m=l-l%5;u=(s&(1<<m)-1).toString(32),s>>=m,l-=m,Hi=1<<32-On(n)+l|a<<l|s,Gi=u+t}else Hi=1<<u|a<<l|s,Gi=t}function Xl(t){t.return!==null&&(ca(t,1),Gm(t,1,0))}function pf(t){for(;t===kl;)kl=dr[--pr],dr[pr]=null,No=dr[--pr],dr[pr]=null;for(;t===La;)La=mi[--_i],mi[_i]=null,Gi=mi[--_i],mi[_i]=null,Hi=mi[--_i],mi[_i]=null}function Vm(t,n){mi[_i++]=Hi,mi[_i++]=Gi,mi[_i++]=La,Hi=n.id,Gi=n.overflow,La=t}var Sn=null,Ye=null,xe=!1,Oa=null,gi=!1,mf=Error(r(519));function Pa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(pi(n,t)),mf}function km(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Ct]=t,n[Pt]=s,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<el.length;a++)Me(el[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),em(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),im(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||u0(n.textContent,a)?(s.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),s.onScroll!=null&&Me("scroll",n),s.onScrollEnd!=null&&Me("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||Pa(t,!0)}function jl(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Sn=Sn.return}}function mr(t){if(t!==Sn)return!1;if(!xe)return jl(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jh(t.type,t.memoizedProps)),a=!a),a&&Ye&&Pa(t),jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ye=w0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ye=w0(t)}else n===27?(n=Ye,Qa(t.type)?(t=td,td=null,Ye=t):Ye=n):Ye=Sn?xi(t.stateNode.nextSibling):null;return!0}function Ms(){Ye=Sn=null,xe=!1}function _f(){var t=Oa;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Oa=null),t}function Lo(t){Oa===null?Oa=[t]:Oa.push(t)}var gf=re(null),Es=null,ua=null;function za(t,n,a){bt(gf,n._currentValue),n._currentValue=a}function fa(t){t._currentValue=gf.current,Kt(gf)}function Yl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function vf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var m=l.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=l;for(var I=0;I<n.length;I++)if(b.context===n[I]){u.lanes|=a,b=u.alternate,b!==null&&(b.lanes|=a),Yl(u.return,a,t),s||(m=null);break t}u=b.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=a,u=m.alternate,u!==null&&(u.lanes|=a),Yl(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),Yl(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function Ts(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var b=l.type;ii(l.pendingProps.value,m.value)||(t!==null?t.push(b):t=[b])}}else if(l===R.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}l=l.return}return t!==null&&vf(n,t,a,s),n.flags|=262144,t!==null}function ql(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function bs(t){Es=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Xm(Es,t)}function Wl(t,n){return Es===null&&bs(t),Xm(t,n)}function Xm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(r(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var tS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},eS=o.unstable_scheduleCallback,nS=o.unstable_NormalPriority,ln={$$typeof:lt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xf(){return{controller:new tS,data:new Map,refCount:0}}function Oo(t){t.refCount--,t.refCount===0&&eS(nS,function(){t.controller.abort()})}function jm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Po=null;function iS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var zo=null,yf=0,As=0,_r=null;function aS(t,n){if(zo===null){var a=zo=[];yf=0,As=zh(),_r={status:"pending",value:void 0,then:function(s){a.push(s)}}}return yf++,n.then(Ym,Ym),n}function Ym(){if(--yf===0&&(Po=null,zo!==null)){_r!==null&&(_r.status="fulfilled");var t=zo;zo=null,As=0,_r=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function sS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var qm=At.S;At.S=function(t,n){if(Fg=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&aS(t,n),Po!==null)for(var a=Or;a!==null;)jm(a,Po),a=a.next;if(a=t.types,a!==null){for(var s=Or;s!==null;)jm(s,a),s=s.next;if(As!==0){s=Po,s===null&&(s=Po=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}qm!==null&&qm(t,n)};var Rs=re(null);function Sf(){var t=Rs.current;return t!==null?t:Xe.pooledCache}function Zl(t,n){n===null?bt(Rs,Rs.current):bt(Rs,n.pool)}function Wm(){var t=Sf();return t===null?null:{parent:ln._currentValue,pool:t}}var gr=Error(r(460)),Mf=Error(r(474)),Kl=Error(r(542)),Ql={then:function(){}};function Zm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Km(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jm(t),t}throw ws=n,gr}}function Cs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ws=a,gr):a}}var ws=null;function Qm(){if(ws===null)throw Error(r(459));var t=ws;return ws=null,t}function Jm(t){if(t===gr||t===Kl)throw Error(r(483))}var vr=null,Io=0;function Jl(t){var n=Io;return Io+=1,vr===null&&(vr=[]),Km(vr,t,n)}function Ia(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $l(t,n){throw n.$$typeof===H?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function $m(t){function n(q,k){if(t){var nt=q.deletions;nt===null?(q.deletions=[k],q.flags|=16):nt.push(k)}}function a(q,k){if(!t)return null;for(;k!==null;)n(q,k),k=k.sibling;return null}function s(q){for(var k=new Map;q!==null;)q.key===null?k.set(q.index,q):k.set(q.key,q),q=q.sibling;return k}function l(q,k){return q=la(q,k),q.index=0,q.sibling=null,q}function u(q,k,nt){return q.index=nt,t?(nt=q.alternate,nt!==null?(nt=nt.index,nt<k?(q.flags|=2,k):nt):(q.flags|=134217730,k)):(q.flags|=1048576,k)}function m(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function b(q,k,nt,pt){return k===null||k.tag!==6?(k=hf(nt,q.mode,pt),k.return=q,k):(k=l(k,nt),k.return=q,k)}function I(q,k,nt,pt){var Xt=nt.type;return Xt===z?(q=rt(q,k,nt.props.children,pt,nt.key),Ia(q,nt),q):k!==null&&(k.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Mt&&Cs(Xt)===k.type)?(k=l(k,nt.props),Ia(k,nt),k.return=q,k):(k=Vl(nt.type,nt.key,nt.props,null,q.mode,pt),Ia(k,nt),k.return=q,k)}function Z(q,k,nt,pt){return k===null||k.tag!==4||k.stateNode.containerInfo!==nt.containerInfo||k.stateNode.implementation!==nt.implementation?(k=df(nt,q.mode,pt),k.return=q,k):(k=l(k,nt.children||[]),k.return=q,k)}function rt(q,k,nt,pt,Xt){return k===null||k.tag!==7?(k=Ss(nt,q.mode,pt,Xt),k.return=q,k):(k=l(k,nt),k.return=q,k)}function mt(q,k,nt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=hf(""+k,q.mode,nt),k.return=q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case E:return nt=Vl(k.type,k.key,k.props,null,q.mode,nt),Ia(nt,k),nt.return=q,nt;case T:return k=df(k,q.mode,nt),k.return=q,k;case Mt:return k=Cs(k),mt(q,k,nt)}if(Ut(k)||dt(k))return k=Ss(k,q.mode,nt,null),k.return=q,k;if(typeof k.then=="function")return mt(q,Jl(k),nt);if(k.$$typeof===lt)return mt(q,Wl(q,k),nt);$l(q,k)}return null}function Y(q,k,nt,pt){var Xt=k!==null?k.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Xt!==null?null:b(q,k,""+nt,pt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case E:return nt.key===Xt?I(q,k,nt,pt):null;case T:return nt.key===Xt?Z(q,k,nt,pt):null;case Mt:return nt=Cs(nt),Y(q,k,nt,pt)}if(Ut(nt)||dt(nt))return Xt!==null?null:rt(q,k,nt,pt,null);if(typeof nt.then=="function")return Y(q,k,Jl(nt),pt);if(nt.$$typeof===lt)return Y(q,k,Wl(q,nt),pt);$l(q,nt)}return null}function it(q,k,nt,pt,Xt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return q=q.get(nt)||null,b(k,q,""+pt,Xt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case E:return q=q.get(pt.key===null?nt:pt.key)||null,I(k,q,pt,Xt);case T:return q=q.get(pt.key===null?nt:pt.key)||null,Z(k,q,pt,Xt);case Mt:return pt=Cs(pt),it(q,k,nt,pt,Xt)}if(Ut(pt)||dt(pt))return q=q.get(nt)||null,rt(k,q,pt,Xt,null);if(typeof pt.then=="function")return it(q,k,nt,Jl(pt),Xt);if(pt.$$typeof===lt)return it(q,k,nt,Wl(k,pt),Xt);$l(k,pt)}return null}function Lt(q,k,nt,pt){for(var Xt=null,Ae=null,Jt=k,ae=k=0,fn=null;Jt!==null&&ae<nt.length;ae++){Jt.index>ae?(fn=Jt,Jt=null):fn=Jt.sibling;var De=Y(q,Jt,nt[ae],pt);if(De===null){Jt===null&&(Jt=fn);break}t&&Jt&&De.alternate===null&&n(q,Jt),k=u(De,k,ae),Ae===null?Xt=De:Ae.sibling=De,Ae=De,Jt=fn}if(ae===nt.length)return a(q,Jt),xe&&ca(q,ae),Xt;if(Jt===null){for(;ae<nt.length;ae++)Jt=mt(q,nt[ae],pt),Jt!==null&&(k=u(Jt,k,ae),Ae===null?Xt=Jt:Ae.sibling=Jt,Ae=Jt);return xe&&ca(q,ae),Xt}for(Jt=s(Jt);ae<nt.length;ae++)fn=it(Jt,q,ae,nt[ae],pt),fn!==null&&(t&&(De=fn.alternate,De!==null&&Jt.delete(De.key===null?ae:De.key)),k=u(fn,k,ae),Ae===null?Xt=fn:Ae.sibling=fn,Ae=fn);return t&&Jt.forEach(function(ns){return n(q,ns)}),xe&&ca(q,ae),Xt}function qt(q,k,nt,pt){if(nt==null)throw Error(r(151));for(var Xt=null,Ae=null,Jt=k,ae=k=0,fn=null,De=nt.next();Jt!==null&&!De.done;ae++,De=nt.next()){Jt.index>ae?(fn=Jt,Jt=null):fn=Jt.sibling;var ns=Y(q,Jt,De.value,pt);if(ns===null){Jt===null&&(Jt=fn);break}t&&Jt&&ns.alternate===null&&n(q,Jt),k=u(ns,k,ae),Ae===null?Xt=ns:Ae.sibling=ns,Ae=ns,Jt=fn}if(De.done)return a(q,Jt),xe&&ca(q,ae),Xt;if(Jt===null){for(;!De.done;ae++,De=nt.next())De=mt(q,De.value,pt),De!==null&&(k=u(De,k,ae),Ae===null?Xt=De:Ae.sibling=De,Ae=De);return xe&&ca(q,ae),Xt}for(Jt=s(Jt);!De.done;ae++,De=nt.next())De=it(Jt,q,ae,De.value,pt),De!==null&&(t&&(fn=De.alternate,fn!==null&&Jt.delete(fn.key===null?ae:fn.key)),k=u(De,k,ae),Ae===null?Xt=De:Ae.sibling=De,Ae=De);return t&&Jt.forEach(function(FM){return n(q,FM)}),xe&&ca(q,ae),Xt}function fe(q,k,nt,pt){if(typeof nt=="object"&&nt!==null&&nt.type===z&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case E:t:{for(var Xt=nt.key;k!==null;){if(k.key===Xt){if(Xt=nt.type,Xt===z){if(k.tag===7){a(q,k.sibling),pt=l(k,nt.props.children),Ia(pt,nt),pt.return=q,q=pt;break t}}else if(k.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Mt&&Cs(Xt)===k.type){a(q,k.sibling),pt=l(k,nt.props),Ia(pt,nt),pt.return=q,q=pt;break t}a(q,k);break}else n(q,k);k=k.sibling}nt.type===z?(pt=Ss(nt.props.children,q.mode,pt,nt.key),Ia(pt,nt),pt.return=q,q=pt):(pt=Vl(nt.type,nt.key,nt.props,null,q.mode,pt),Ia(pt,nt),pt.return=q,q=pt)}return m(q);case T:t:{for(Xt=nt.key;k!==null;){if(k.key===Xt)if(k.tag===4&&k.stateNode.containerInfo===nt.containerInfo&&k.stateNode.implementation===nt.implementation){a(q,k.sibling),pt=l(k,nt.children||[]),pt.return=q,q=pt;break t}else{a(q,k);break}else n(q,k);k=k.sibling}pt=df(nt,q.mode,pt),pt.return=q,q=pt}return m(q);case Mt:return nt=Cs(nt),fe(q,k,nt,pt)}if(Ut(nt))return Lt(q,k,nt,pt);if(dt(nt)){if(Xt=dt(nt),typeof Xt!="function")throw Error(r(150));return nt=Xt.call(nt),qt(q,k,nt,pt)}if(typeof nt.then=="function")return fe(q,k,Jl(nt),pt);if(nt.$$typeof===lt)return fe(q,k,Wl(q,nt),pt);$l(q,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,k!==null&&k.tag===6?(a(q,k.sibling),pt=l(k,nt),pt.return=q,q=pt):(a(q,k),pt=hf(nt,q.mode,pt),pt.return=q,q=pt),m(q)):a(q,k)}return function(q,k,nt,pt){try{Io=0;var Xt=fe(q,k,nt,pt);return vr=null,Xt}catch(Jt){if(Jt===gr||Jt===Kl)throw Jt;var Ae=qn(29,Jt,null,q.mode);return Ae.lanes=pt,Ae.return=q,Ae}finally{}}}var Ds=$m(!0),t_=$m(!1),Ba=!1;function Ef(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Oe&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Gl(t),Im(t,null,a),n}return Hl(t,s,n,a),Gl(t)}function Bo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,D(t,a)}}function bf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=m:u=u.next=m,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Af=!1;function Fo(){if(Af){var t=_r;if(t!==null)throw t}}function Ho(t,n,a,s){Af=!1;var l=t.updateQueue;Ba=!1;var u=l.firstBaseUpdate,m=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var I=b,Z=I.next;I.next=null,m===null?u=Z:m.next=Z,m=I;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,b=rt.lastBaseUpdate,b!==m&&(b===null?rt.firstBaseUpdate=Z:b.next=Z,rt.lastBaseUpdate=I))}if(u!==null){var mt=l.baseState;m=0,rt=Z=I=null,b=u;do{var Y=b.lane&-536870913,it=Y!==b.lane;if(it?(be&Y)===Y:(s&Y)===Y){Y!==0&&Y===As&&(Af=!0),rt!==null&&(rt=rt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Lt=t,qt=b;Y=n;var fe=a;switch(qt.tag){case 1:if(Lt=qt.payload,typeof Lt=="function"){mt=Lt.call(fe,mt,Y);break t}mt=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=qt.payload,Y=typeof Lt=="function"?Lt.call(fe,mt,Y):Lt,Y==null)break t;mt=P({},mt,Y);break t;case 2:Ba=!0}}Y=b.callback,Y!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[Y]:it.push(Y))}else it={lane:Y,tag:b.tag,payload:b.payload,callback:b.callback,next:null},rt===null?(Z=rt=it,I=mt):rt=rt.next=it,m|=Y;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;it=b,b=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);rt===null&&(I=mt),l.baseState=I,l.firstBaseUpdate=Z,l.lastBaseUpdate=rt,u===null&&(l.shared.lanes=0),qa|=m,t.lanes=m,t.memoizedState=mt}}function e_(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function n_(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)e_(a[t],n)}var Ga=re(null),tc=re(0);function i_(t,n){t=_a,bt(tc,t),bt(Ga,n),_a=t|n.baseLanes}function Rf(){bt(tc,_a),bt(Ga,Ga.current)}function Cf(){_a=tc.current,Kt(Ga),Kt(tc)}var Cn=re(null),zn=null;function Va(t){var n=t.alternate;bt(wn,wn.current&1),bt(Cn,t),zn===null&&(n===null||Ga.current!==null||n.memoizedState!==null)&&(zn=t)}function wf(t){bt(wn,wn.current),bt(Cn,t),zn===null&&(zn=t)}function a_(t){t.tag===22?(bt(wn,wn.current),bt(Cn,t),zn===null&&(zn=t)):ka()}function ka(){bt(wn,wn.current),bt(Cn,Cn.current)}function ai(t){Kt(Cn),zn===t&&(zn=null),Kt(wn)}var wn=re(0);function Go(t,n){bt(Cn,Cn.current),bt(wn,n)}function Df(t){Kt(wn),Kt(Cn),zn===t&&(zn=null)}function ec(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jh(a)||$h(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,ue=null,Fe=null,cn=null,nc=!1,xr=!1,Us=!1,ic=0,Vo=0,yr=null,rS=0;function nn(){throw Error(r(321))}function Uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Nf(t,n,a,s,l,u){return ha=u,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?G_:V_,Us=!1,u=a(s,l),Us=!1,xr&&(u=r_(n,a,s,l)),s_(t),u}function s_(t){At.H=uc;var n=Fe!==null&&Fe.next!==null;if(ha=0,cn=Fe=ue=null,nc=!1,Vo=0,yr=null,n)throw Error(r(300));t===null||un||(t=t.dependencies,t!==null&&ql(t)&&(un=!0))}function r_(t,n,a,s){ue=t;var l=0;do{if(xr&&(yr=null),Vo=0,xr=!1,25<=l)throw Error(r(301));if(l+=1,cn=Fe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}At.H=pS,u=n(a,s)}while(xr);return u}function oS(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(ue.flags|=1024),n}function Lf(){var t=ic!==0;return ic=0,t}function Of(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Pf(t){if(nc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nc=!1}ha=0,cn=Fe=ue=null,xr=!1,Vo=ic=0,yr=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?ue.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(Fe===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=cn===null?ue.memoizedState:cn.next;if(n!==null)cn=n,Fe=t;else{if(t===null)throw ue.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},cn===null?ue.memoizedState=cn=t:cn=cn.next=t}return cn}function ac(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Vo;return Vo+=1,yr===null&&(yr=[]),t=Km(yr,t,n),n=ue,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?G_:V_),t}function sc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===K)return;if(t.$$typeof===lt)return Rn(t)}throw Error(r(438,String(t)))}function zf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ue.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ac(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=_e;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function rc(t){var n=rn();return If(n,Fe,t)}function If(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var m=l.next;l.next=u.next,u.next=m}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var b=m=null,I=null,Z=n,rt=!1;do{var mt=Z.lane&-536870913;if(mt!==Z.lane?(be&mt)===mt:(ha&mt)===mt){var Y=Z.revertLane;if(Y===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),mt===As&&(rt=!0);else if((ha&Y)===Y){Z=Z.next,Y===As&&(rt=!0);continue}else mt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},I===null?(b=I=mt,m=u):I=I.next=mt,ue.lanes|=Y,qa|=Y;mt=Z.action,Us&&a(u,mt),u=Z.hasEagerState?Z.eagerState:a(u,mt)}else Y={lane:mt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},I===null?(b=I=Y,m=u):I=I.next=Y,ue.lanes|=mt,qa|=mt;Z=Z.next}while(Z!==null&&Z!==n);if(I===null?m=u:I.next=b,!ii(u,t.memoizedState)&&(un=!0,rt&&(a=_r,a!==null)))throw a;t.memoizedState=u,t.baseState=m,t.baseQueue=I,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Bf(t){var n=rn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do u=t(u,m.action),m=m.next;while(m!==l);ii(u,n.memoizedState)||(un=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function o_(t,n,a){var s=ue,l=rn(),u=xe;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var m=!ii((Fe||l).memoizedState,a);if(m&&(l.memoizedState=a,un=!0),l=l.queue,Gf(u_.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||cn!==null&&(cn.memoizedState.tag&1)!==0,Sr(t?9:8,{destroy:void 0},c_.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Xe===null)throw Error(r(349));u||(ha&127)!==0||l_(s,n,a)}return a}function l_(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=ac(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function c_(t,n,a,s){n.value=a,n.getSnapshot=s,f_(n)&&h_(t)}function u_(t,n,a){return a(function(){f_(n)&&h_(t)})}function f_(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function h_(t){var n=ys(t,2);n!==null&&Qn(n,t,2)}function Ff(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Us){xn(!0);try{a()}finally{xn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function d_(t,n,a,s){return t.baseState=a,If(t,Fe,typeof s=="function"?s:da)}function lS(t,n,a,s,l){if(cc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){u.listeners.push(m)}};At.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,p_(n,u)):(u.next=a.next,n.pending=a.next=u)}}function p_(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=At.T,m={};m.types=u!==null?u.types:null,At.T=m;try{var b=a(l,s),I=At.S;I!==null&&I(m,b),m_(t,n,b)}catch(Z){Hf(t,n,Z)}finally{u!==null&&m.types!==null&&(u.types=m.types),At.T=u}}else try{u=a(l,s),m_(t,n,u)}catch(Z){Hf(t,n,Z)}}function m_(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){__(t,n,s)},function(s){return Hf(t,n,s)}):__(t,n,a)}function __(t,n,a){n.status="fulfilled",n.value=a,g_(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,p_(t,a)))}function Hf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,g_(n),n=n.next;while(n!==s)}t.action=null}function g_(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function v_(t,n){return n}function x_(t,n){if(xe){var a=Xe.formState;if(a!==null){t:{var s=ue;if(xe){if(Ye){e:{for(var l=Ye,u=gi;l.nodeType!==8;){if(!u){l=null;break e}if(l=xi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Ye=xi(l.nextSibling),s=l.data==="F!";break t}}Pa(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:v_,lastRenderedState:n},a.queue=s,a=B_.bind(null,ue,s),s.dispatch=a,s=Ff(!1),u=Yf.bind(null,ue,!1,s.queue),s=Gn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=lS.bind(null,ue,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function y_(t){var n=rn();return S_(n,Fe,t)}function S_(t,n,a){if(n=If(t,n,v_)[0],t=rc(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=ko(n)}catch(m){throw m===gr?Kl:m}else s=n;n=rn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,Sr(9,{destroy:void 0},cS.bind(null,l,a),null)),[s,u,t]}function cS(t,n){t.action=n}function M_(t){var n=rn(),a=Fe;if(a!==null)return S_(n,a,t);rn(),n=n.memoizedState,a=rn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Sr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ue.updateQueue,n===null&&(n=ac(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function E_(){return rn().memoizedState}function oc(t,n,a,s){var l=Gn();ue.flags|=t,l.memoizedState=Sr(1|n,{destroy:void 0},a,s===void 0?null:s)}function lc(t,n,a,s){var l=rn();s=s===void 0?null:s;var u=l.memoizedState.inst;Fe!==null&&s!==null&&Uf(s,Fe.memoizedState.deps)?l.memoizedState=Sr(n,u,a,s):(ue.flags|=t,l.memoizedState=Sr(1|n,u,a,s))}function T_(t,n){oc(8390656,8,t,n)}function Gf(t,n){lc(2048,8,t,n)}function uS(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=ac(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function b_(t){var n=rn().memoizedState;return uS({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function A_(t,n){return lc(4,2,t,n)}function R_(t,n){return lc(4,4,t,n)}function C_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function w_(t,n,a){a=a!=null?a.concat([t]):null,lc(4,4,C_.bind(null,n,t),a)}function Vf(){}function D_(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Uf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function U_(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Uf(n,s[1]))return s[0];if(s=t(),Us){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[s,n],s}function kf(t,n,a){return a===void 0||(ha&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Gg(),ue.lanes|=t,qa|=t,a)}function N_(t,n,a,s){return ii(a,n)?a:Ga.current!==null?(t=kf(t,a,s),ii(t,n)||(un=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(be&261930)===0?(un=!0,t.memoizedState=a):(t=Gg(),ue.lanes|=t,qa|=t,n)}function L_(t,n,a,s,l){var u=Ft.p;Ft.p=u!==0&&8>u?u:8;var m=At.T,b={};b.types=m!==null?m.types:null,At.T=b,Yf(t,!1,n,a);try{var I=l(),Z=At.S;if(Z!==null&&Z(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var rt=sS(I,s);Xo(t,n,rt,li(t))}else Xo(t,n,s,li(t))}catch(mt){Xo(t,n,{then:function(){},status:"rejected",reason:mt},li())}finally{Ft.p=u,m!==null&&b.types!==null&&(m.types=b.types),At.T=m}}function fS(){}function Xf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=O_(t).queue;L_(t,l,n,se,a===null?fS:function(){return P_(t),a(s)})}function O_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:se},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function P_(t){var n=O_(t);n.next===null&&(n=t.alternate.memoizedState),Xo(t,n.next.queue,{},li())}function jf(){return Rn(Hr)}function z_(){return rn().memoizedState}function I_(){return rn().memoizedState}function hS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Fa(a);var s=Ha(n,t,a);s!==null&&(Qn(s,n,a),Bo(s,n,a)),n={cache:xf()},t.payload=n;return}n=n.return}}function dS(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cc(t)?F_(n,a):(a=uf(t,n,a,s),a!==null&&(Qn(a,t,s),H_(a,n,s)))}function B_(t,n,a){var s=li();Xo(t,n,a,s)}function Xo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cc(t))F_(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var m=n.lastRenderedState,b=u(m,a);if(l.hasEagerState=!0,l.eagerState=b,ii(b,m))return Hl(t,n,l,0),Xe===null&&Fl(),!1}catch{}finally{}if(a=uf(t,n,l,s),a!==null)return Qn(a,t,s),H_(a,n,s),!0}return!1}function Yf(t,n,a,s){if(s={lane:2,revertLane:zh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},cc(t)){if(n)throw Error(r(479))}else n=uf(t,a,s,2),n!==null&&Qn(n,t,2)}function cc(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function F_(t,n){xr=nc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function H_(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,D(t,a)}}var uc={readContext:Rn,use:sc,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},G_={readContext:Rn,use:sc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:T_,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,oc(4194308,4,C_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return oc(4194308,4,t,n)},useInsertionEffect:function(t,n){oc(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(Us){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var l=a(n);if(Us){xn(!0);try{a(n)}finally{xn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=dS.bind(null,ue,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=Ff(t);var n=t.queue,a=B_.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Vf,useDeferredValue:function(t,n){var a=Gn();return kf(a,t,n)},useTransition:function(){var t=Ff(!1);return t=L_.bind(null,ue,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ue,l=Gn();if(xe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Xe===null)throw Error(r(349));(be&127)!==0||l_(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,T_(u_.bind(null,s,u,t),[t]),s.flags|=2048,Sr(9,{destroy:void 0},c_.bind(null,s,u,a,n),null),a},useId:function(){var t=Gn(),n=Xe.identifierPrefix;if(xe){var a=Gi,s=Hi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ic++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=rS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:x_,useActionState:x_,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yf.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:zf,useCacheRefresh:function(){return Gn().memoizedState=hS.bind(null,ue)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},V_={readContext:Rn,use:sc,useCallback:D_,useContext:Rn,useEffect:Gf,useImperativeHandle:w_,useInsertionEffect:A_,useLayoutEffect:R_,useMemo:U_,useReducer:rc,useRef:E_,useState:function(){return rc(da)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=rn();return N_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=rc(da)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:o_,useId:z_,useHostTransitionStatus:jf,useFormState:y_,useActionState:y_,useOptimistic:function(t,n){var a=rn();return d_(a,Fe,t,n)},useMemoCache:zf,useCacheRefresh:I_,useEffectEvent:b_},pS={readContext:Rn,use:sc,useCallback:D_,useContext:Rn,useEffect:Gf,useImperativeHandle:w_,useInsertionEffect:A_,useLayoutEffect:R_,useMemo:U_,useReducer:Bf,useRef:E_,useState:function(){return Bf(da)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=rn();return Fe===null?kf(a,t,n):N_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Bf(da)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:o_,useId:z_,useHostTransitionStatus:jf,useFormState:M_,useActionState:M_,useOptimistic:function(t,n){var a=rn();return Fe!==null?d_(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:zf,useCacheRefresh:I_,useEffectEvent:b_};function qf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),l=Fa(s);l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,s),n!==null&&(Qn(n,t,s),Bo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),l=Fa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,s),n!==null&&(Qn(n,t,s),Bo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=Fa(a);s.tag=2,n!=null&&(s.callback=n),n=Ha(t,s,a),n!==null&&(Qn(n,t,a),Bo(n,t,a))}};function k_(t,n,a,s,l,u,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,m):n.prototype&&n.prototype.isPureReactComponent?!Do(a,s)||!Do(l,u):!0}function X_(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Wf.enqueueReplaceState(n,n.state,null)}function Ns(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function j_(t){Bl(t)}function Y_(t){console.error(t)}function q_(t){Bl(t)}function fc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function W_(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Zf(t,n,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){fc(t,n)},a}function Z_(t){return t=Fa(t),t.tag=3,t}function K_(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){W_(n,a,s)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){W_(n,a,s),typeof l!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function mS(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ts(n,a,l,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Nc():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Ql?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Lh(t,s,l)),!1;case 22:return a.flags|=65536,s===Ql?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Lh(t,s,l)),!1}throw Error(r(435,a.tag))}return Lh(t,s,l),Nc(),!1}if(xe)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==mf&&(t=Error(r(422),{cause:s}),Lo(pi(t,a)))):(s!==mf&&(n=Error(r(423),{cause:s}),Lo(pi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=pi(s,a),l=Zf(t.stateNode,s,l),bf(t,l),an!==4&&(an=2)),!1;var u=Error(r(520),{cause:s});if(u=pi(u,a),Jo===null?Jo=[u]:Jo.push(u),an!==4&&(an=2),n===null)return!0;s=pi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Zf(a.stateNode,s,t),bf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Wa===null||!Wa.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Z_(l),K_(l,t,a,s),bf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Kf=Error(r(461)),un=!1;function pn(t,n,a,s){n.child=t===null?t_(n,null,a,s):Ds(n,t.child,a,s)}function Q_(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var m={};for(var b in s)b!=="ref"&&(m[b]=s[b])}else m=s;return bs(n),s=Nf(t,n,a,m,u,l),b=Lf(),t!==null&&!un?(Of(t,n,l),pa(t,n,l)):(xe&&b&&Xl(n),n.flags|=1,pn(t,n,s,l),n.child)}function J_(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!ff(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,$_(t,n,u,s,l)):(t=Vl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ah(t,l)){var m=u.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(m,s)&&t.ref===n.ref)return pa(t,n,l)}return n.flags|=1,t=la(u,s),t.ref=n.ref,t.return=n,n.child=t}function $_(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(Do(u,s)&&t.ref===n.ref)if(un=!1,n.pendingProps=s=u,ah(t,l))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,pa(t,n,l)}return Qf(t,n,a,s,l)}function tg(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return eg(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zl(n,u!==null?u.cachePool:null),u!==null?i_(n,u):Rf(),a_(n);else return s=n.lanes=536870912,eg(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(Zl(n,u.cachePool),i_(n,u),ka(),n.memoizedState=null):(t!==null&&Zl(n,null),Rf(),ka());return pn(t,n,l,a),n.child}function jo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function eg(t,n,a,s,l){var u=Sf();return u=u===null?null:{parent:ln._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Zl(n,null),Rf(),a_(n),t!==null&&Ts(t,n,s,!0),n.childLanes=l,null}function hc(t,n){return n=dc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ng(t,n,a){return Ds(n,t.child,null,a),t=hc(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function _S(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(s.mode==="hidden")return t=hc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},jo(null,t);if(wf(n),(t=Ye)?(t=C0(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,Sn=n,Ye=null)):t=null,t===null)throw Pa(n);return n.lanes=536870912,null}return hc(n,s)}var u=t.memoizedState;if(u!==null){var m=u.dehydrated;if(wf(n),l)if(n.flags&256)n.flags&=-257,n=ng(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(un||Ts(t,n,a,!1),l=(a&t.childLanes)!==0,un||l){if(Ga.current===null){if(s=Xe,s!==null&&(m=J(s,a),m!==0&&m!==u.retryLane))throw u.retryLane=m,ys(t,m),Qn(s,t,m),Kf;Nc()}n=ng(t,n,a)}else t=u.treeContext,Ye=xi(m.nextSibling),Sn=n,xe=!0,Oa=null,gi=!1,t!==null&&Vm(n,t),n=hc(n,s),n.flags|=134221824;return n}return t=la(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Qf(t,n,a,s,l){return bs(n),a=Nf(t,n,a,s,void 0,l),s=Lf(),t!==null&&!un?(Of(t,n,l),pa(t,n,l)):(xe&&s&&Xl(n),n.flags|=1,pn(t,n,a,l),n.child)}function ig(t,n,a,s,l,u){return bs(n),n.updateQueue=null,a=r_(n,s,a,l),s_(t),s=Lf(),t!==null&&!un?(Of(t,n,u),pa(t,n,u)):(xe&&s&&Xl(n),n.flags|=1,pn(t,n,a,u),n.child)}function ag(t,n,a,s,l){if(bs(n),n.stateNode===null){var u=hr,m=a.contextType;typeof m=="object"&&m!==null&&(u=Rn(m)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Wf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Ef(n),m=a.contextType,u.context=typeof m=="object"&&m!==null?Rn(m):hr,u.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(qf(n,a,m,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(m=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),m!==u.state&&Wf.enqueueReplaceState(u,u.state,null),Ho(n,s,u,l),Fo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,I=Ns(a,b);u.props=I;var Z=u.context,rt=a.contextType;m=hr,typeof rt=="object"&&rt!==null&&(m=Rn(rt));var mt=a.getDerivedStateFromProps;rt=typeof mt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,rt||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||Z!==m)&&X_(n,u,s,m),Ba=!1;var Y=n.memoizedState;u.state=Y,Ho(n,s,u,l),Fo(),Z=n.memoizedState,b||Y!==Z||Ba?(typeof mt=="function"&&(qf(n,a,mt,s),Z=n.memoizedState),(I=Ba||k_(n,a,I,s,Y,Z,m))?(rt||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Z),u.props=s,u.state=Z,u.context=m,s=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Tf(t,n),m=n.memoizedProps,rt=Ns(a,m),u.props=rt,mt=n.pendingProps,Y=u.context,Z=a.contextType,I=hr,typeof Z=="object"&&Z!==null&&(I=Rn(Z)),b=a.getDerivedStateFromProps,(Z=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==mt||Y!==I)&&X_(n,u,s,I),Ba=!1,Y=n.memoizedState,u.state=Y,Ho(n,s,u,l),Fo();var it=n.memoizedState;m!==mt||Y!==it||Ba||t!==null&&t.dependencies!==null&&ql(t.dependencies)?(typeof b=="function"&&(qf(n,a,b,s),it=n.memoizedState),(rt=Ba||k_(n,a,rt,s,Y,it,I)||t!==null&&t.dependencies!==null&&ql(t.dependencies))?(Z||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,it,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,it,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=it),u.props=s,u.state=it,u.context=I,s=rt):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,Mr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Ds(n,t.child,null,l),n.child=Ds(n,null,a,l)):pn(t,n,a,l),n.memoizedState=u.state,t=n.child):t=pa(t,n,l),t}function sg(t,n,a,s){return Ms(),n.flags|=256,pn(t,n,a,s),n.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(t){return{baseLanes:t,cachePool:Wm()}}function th(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function rg(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,m;if((m=u)||(m=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(l?Va(n):ka(),(t=Ye)?(t=C0(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Hi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,Sn=n,Ye=null)):t=null,t===null)throw Pa(n);return $h(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(ka(),l=n.mode,u=dc({mode:"hidden",children:u},l),s=Ss(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=$f(a),s.childLanes=th(t,m,a),n.memoizedState=Jf,jo(null,s)):(Va(n),eh(n,u))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return gS(t,n,u,m,s,I,b,a)}return l?(ka(),l=s.fallback,u=n.mode,b=t.child,I=b.sibling,s=la(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,I!==null?l=la(I,l):(l=Ss(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,jo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=$f(a):(u=l.cachePool,u!==null?(b=ln._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=Wm(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=th(t,m,a),n.memoizedState=Jf,jo(t.child,s)):(Va(n),a=t.child,t=a.sibling,a=la(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function eh(t,n){return n=dc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function dc(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function pc(t,n,a){return Ds(n,t.child,null,a),t=eh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function gS(t,n,a,s,l,u,m,b){if(a)return n.flags&256?(Va(n),n.flags&=-257,pc(t,n,b)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),u=l.fallback,m=n.mode,l=dc({mode:"visible",children:l.children},m),u=Ss(u,m,b,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Ds(n,t.child,null,b),l=n.child,l.memoizedState=$f(b),l.childLanes=th(t,s,b),n.memoizedState=Jf,jo(null,l));if(Va(n),$h(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var I=s.dgst;return s=I,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Lo({value:l,source:null,stack:null})),pc(t,n,b)}if(un||Ts(t,n,b,!1),s=(b&t.childLanes)!==0,un||s){if(Ga.current!==null)return pc(t,n,b);if(s=Xe,s!==null&&(l=J(s,b),l!==0&&l!==m.retryLane))throw m.retryLane=l,ys(t,l),Qn(s,t,l),Kf;return Jh(u)||Nc(),pc(t,n,b)}return Jh(u)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,Ye=xi(u.nextSibling),Sn=n,xe=!0,Oa=null,gi=!1,t!==null&&Vm(n,t),n=eh(n,l.children),n.flags|=134221824,n)}function og(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Yl(t.return,n,a)}function lg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ec(a)===null&&(n=t),t=t.sibling}return n}function mc(t,n,a,s,l,u){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=a,m.tailMode=l,m.treeForkCount=u)}function nh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ih(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var m=wn.current;if(n.flags&128)return Go(n,m),null;var b=(m&2)!==0;if(b?(m=m&1|2,n.flags|=128):m&=1,Go(n,m),l==="backwards"&&t!==null?(nh(t),pn(t,n,s,a),nh(t)):pn(t,n,s,a),s=xe?No:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&og(t,a,n);else if(t.tag===19)og(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=lg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,nh(n)),mc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ec(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}mc(n,!0,a,null,u,s);break;case"together":mc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=lg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),mc(n,!1,l,a,u,s)}return n.child}function cg(t,n,a){var s=n.pendingProps;return za(n,n.type,s.value),pn(t,n,s.children,a),n.child}function pa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ts(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=la(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=la(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ah(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ql(t)))}function vS(t,n,a){switch(n.tag){case 3:st(n,n.stateNode.containerInfo),za(n,ln,t.memoizedState.cache),Ms();break;case 27:case 5:St(n);break;case 4:st(n,n.stateNode.containerInfo);break;case 10:za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,wf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Va(n),n.flags|=128,null;s=Ts(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?rg(t,n,a):(Va(n),t=pa(t,n,a),t!==null?t.sibling:null)}Va(n);break;case 19:if(n.flags&128)return ih(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ts(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return ih(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Go(n,wn.current),s)break;return null;case 22:return n.lanes=0,tg(t,n,a,n.pendingProps);case 24:za(n,ln,t.memoizedState.cache)}return pa(t,n,a)}function ug(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!ah(t,a)&&(n.flags&128)===0)return un=!1,vS(t,n,a);un=(t.flags&131072)!==0}else un=!1,xe&&(n.flags&1048576)!==0&&Gm(n,No,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Cs(n.elementType),n.type=t,typeof t=="function")ff(t)?(s=Ns(t,s),n.tag=1,n=ag(null,n,t,s,a)):(n.tag=0,n=Qf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===X){n.tag=11,n=Q_(null,n,t,s,a);break t}else if(l===yt){n.tag=14,n=J_(null,n,t,s,a);break t}else if(l===lt){n.tag=10,n.type=t,n=cg(null,n,a);break t}}throw n=jt(t)||t,Error(r(306,n,""))}}return n;case 0:return Qf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Ns(s,n.pendingProps),ag(t,n,s,l,a);case 3:t:{if(st(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,Tf(t,n),Ho(n,s,null,a);var m=n.memoizedState;if(s=m.cache,za(n,ln,s),s!==u.cache&&vf(n,[ln],a,!0),Fo(),s=m.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=sg(t,n,s,a);break t}else if(s!==l){l=pi(Error(r(424)),n),Lo(l),n=sg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=xi(t.firstChild),Sn=n,xe=!0,Oa=null,gi=!0,a=t_(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ms(),s===l){n=pa(t,n,a);break t}pn(t,n,s,a)}n=n.child}return n;case 26:return Mr(t,n),t===null?(a=P0(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=p0(n.type,n.pendingProps,L.current,n)):n.memoizedState=P0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&xe&&(s=n.stateNode=U0(n.type,n.pendingProps,L.current),Sn=n,gi=!0,l=Ye,Qa(n.type)?(td=l,Ye=xi(s.firstChild)):Ye=l),pn(t,n,n.pendingProps.children,a),Mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((l=s=Ye)&&(s=hM(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,Sn=n,Ye=xi(s.firstChild),gi=!1,l=!0):l=!1),l||Pa(n)),St(n),l=n.type,u=n.pendingProps,m=t!==null?t.memoizedProps:null,s=u.children,jh(l,u)?s=null:m!==null&&jh(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=Nf(t,n,oS,null,null,a),Hr._currentValue=l),Mr(t,n),pn(t,n,s,a),n.child;case 6:return t===null&&xe&&((t=a=Ye)&&(a=dM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,Sn=n,Ye=null,t=!0):t=!1),t||Pa(n)),null;case 13:return rg(t,n,a);case 4:return st(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ds(n,null,s,a):pn(t,n,s,a),n.child;case 11:return Q_(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Mr(t,n),pn(t,n,s,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return cg(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,bs(n),l=Rn(l),s=s(l),n.flags|=1,pn(t,n,s,a),n.child;case 14:return J_(t,n,n.type,n.pendingProps,a);case 15:return $_(t,n,n.type,n.pendingProps,a);case 19:return ih(t,n,a);case 31:return _S(t,n,a);case 22:return tg(t,n,a,n.pendingProps);case 24:return bs(n),s=Rn(ln),t===null?(l=Sf(),l===null&&(l=Xe,u=xf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},Ef(n),za(n,ln,l)):((t.lanes&a)!==0&&(Tf(t,n),Ho(n,null,null,a),Fo()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),za(n,ln,s)):(s=u.cache,za(n,ln,s),s!==l.cache&&vf(n,[ln],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&Xl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Mr(t,n),pn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ma(t){t.flags|=4}function sh(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?F0(n,s):F0(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(jg())t.flags|=8192;else throw ws=Ql,Mf}else t.flags&=-16777217}function fg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!H0(n))if(jg())t.flags|=8192;else throw ws=Ql,Mf}function _c(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Rl():536870912,t.lanes|=n,Rr|=n)}function Yo(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function xS(t,n,a){var s=n.pendingProps;switch(pf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),fa(ln),vt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),qe(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(ma(n),u!==null?(qe(n),fg(n,u)):(qe(n),sh(n,l,null,s,a))):u?u!==t.memoizedState?(ma(n),qe(n),fg(n,u)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ma(n),qe(n),sh(n,l,t,s,a)),null;case 27:if(_t(n),a=L.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return qe(n),n.subtreeFlags&=-33554433,null}t=ge.current,mr(n)?km(n):(t=U0(l,s,a),n.stateNode=t,ma(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(_t(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return qe(n),n.subtreeFlags&=-33554433,null}if(u=ge.current,mr(n))km(n);else{var m=il(L.current);switch(u){case 1:u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=m.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}u[Ct]=n,u[Pt]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)u.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=u;t:switch(Un(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ma(n)}}return qe(n),n.subtreeFlags&=-33554433,sh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ma(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=L.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Sn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Ct]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||u0(t.nodeValue,a)),t||Pa(n,!0)}else t=il(t).createTextNode(s),t[Ct]=n,n.stateNode=t}return qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=mr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Ct]=n}else Ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return qe(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=mr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Ct]=n}else Ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),l=!1}else l=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_c(n,n.updateQueue),qe(n),null);case 4:return vt(),t===null&&Hh(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return fa(n.type),qe(n),null;case 19:if(Df(n),s=n.memoizedState,s===null)return qe(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Yo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=ec(t),u!==null){for(n.flags|=128,Yo(s,!1),t=u.updateQueue,n.updateQueue=t,_c(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Bm(a,t),a=a.sibling;return Go(n,wn.current&1|2),xe&&ca(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&V()>Cc&&(n.flags|=128,l=!0,Yo(s,!1),n.lanes=4194304)}else{if(!l)if(t=ec(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,_c(n,t),Yo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!xe)return qe(n),null}else 2*V()-s.renderingStartTime>Cc&&a!==536870912&&(n.flags|=128,l=!0,Yo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=V(),t.sibling=null,u=wn.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||xe?Go(n,u):(a=u,bt(Cn,n),bt(wn,a),zn===null&&(zn=n)),xe&&ca(n,s.treeForkCount),t}return qe(n),null;case 22:case 23:return ai(n),Cf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&_c(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Kt(Rs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(ln),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(r(156,n.tag))}function yS(t,n){switch(pf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fa(ln),vt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return _t(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Ms()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ms()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Df(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return fa(n.type),null;case 22:case 23:return ai(n),Cf(),t!==null&&Kt(Rs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return fa(ln),null;case 25:return null;default:return null}}function hg(t,n){switch(pf(n),n.tag){case 3:fa(ln),vt();break;case 26:case 27:case 5:_t(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Df(n);break;case 10:fa(n.type);break;case 22:case 23:ai(n),Cf(),t!==null&&Kt(Rs);break;case 24:fa(ln)}}function qo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,m=a.inst;s=u(),m.destroy=s}a=a.next}while(a!==l)}}catch(b){Ie(n,n.return,b)}}function Xa(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var m=s.inst,b=m.destroy;if(b!==void 0){m.destroy=void 0,l=n;var I=a,Z=b;try{Z()}catch(rt){Ie(l,I,rt)}}}s=s.next}while(s!==u)}}catch(rt){Ie(n,n.return,rt)}}function dg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{n_(n,a)}catch(s){Ie(t,t.return,s)}}}function pg(t,n,a){a.props=Ns(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ie(t,n,s)}}function Vi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=ra(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=S0(u)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new ci(t);_(t.child,!1,uM,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){Ie(t,n,b)}}function Dn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Ie(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ie(t,n,l)}else a.current=null}function gc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)R0(t.stateNode,n[a])}function mg(t){for(var n=t.return;n!==null&&(oh(n)&&R0(t.stateNode,n.stateNode),!rh(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(oh(n)&&fM(t.stateNode,n.stateNode),!rh(n));)n=n.return}function rh(t){return t.tag===5||t.tag===3||t.tag===27}function oh(t){return t&&t.tag===7&&t.stateNode!==null}function lh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Ie(t,t.return,l)}}function ch(t,n,a){try{var s=t.stateNode;YS(s,t.type,a,n),s[Pt]=n}catch(l){Ie(t,t.return,l)}}function _g(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||_g(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),gc(t,s),Ne=!0;else if(l!==4&&(l===27&&(gc(t,s),s=null,Qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(fh(t,n,a,s),t=t.sibling;t!==null;)fh(t,n,a,s),t=t.sibling}function vc(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),gc(t,s),Ne=!0;else if(l!==4&&(l===27&&(gc(t,s),s=null,Qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(vc(t,n,a,s),t=t.sibling;t!==null;)vc(t,n,a,s),t=t.sibling}function gg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Un(n,s,a),n[Ct]=t,n[Pt]=a}catch(u){Ie(t,t.return,u)}}var xc=!1,si=null;function vg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xc=!0)}var ki=null;function xg(){var t=ki;return ki=null,t}var Wn=0;function Er(t,n,a,s,l){return Wn=0,yg(t.child,n,a,s,l)}function yg(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var b=Wh(m);s.push(b),b.view&&(u=!0)}else u||Wh(m).view&&(u=!0);xc=!0,x0(m,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||yg(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function Xi(t,n){for(;t!==null;)t.tag===5?y0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Xi(t.child,n)),t=t.sibling}function yc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=oa(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||Xi(t.child,!1))}t=t.sibling}}function hh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=ra(s,a),u=oa(s.default,a.paired?s.share:s.enter);u!=="none"?Er(t,l,u,null,!1)?(yc(t),a.paired||n||Ur(t,s.onEnter)):Xi(t.child,!1):yc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hh(t,n),t=t.sibling;else yc(t)}function dh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=oa(a.default,a.share);if(u!=="none"&&(Er(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Ur(t,a.onShare)):Xi(t.child,!1)),n.delete(s),n.size===0)break}}}dh(t)}t=t.sibling}}}function ph(t){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode),s=si!==null?si.get(a):void 0,l=oa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Er(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,si.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Xi(t.child,!1)),si!==null&&dh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t),t=t.sibling;else si!==null&&dh(t)}function Sg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode);n=oa(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Sg(t);t=t.sibling}}function mh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Xi(t.child,!1))}mh(t)}t=t.sibling}}function Sc(t){if(t.tag===30)t.stateNode.paired=null,Xi(t.child,!1),mh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sc(t),t=t.sibling;else mh(t)}function Mg(t){for(t=t.child;t!==null;)t.tag===30?Xi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Mg(t),t=t.sibling}function _h(t,n,a,s,l,u,m){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&Wn<u.length){var Z=u[Wn],rt=Wh(I);(Z.view||rt.view)&&(b=!0);var mt;if(mt=(t.flags&4)===0)if(rt.clip)mt=!0;else{mt=Z.rect;var Y=rt.rect;mt=mt.y!==Y.y||mt.x!==Y.x||mt.height!==Y.height||mt.width!==Y.width}mt&&(t.flags|=4),rt.abs?rt=!Z.abs:(Z=Z.rect,rt=rt.rect,rt=Z.height!==rt.height||Z.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&x0(I,Wn===0?a:a+"_"+Wn,l),b&&(t.flags&4)!==0||(ki===null&&(ki=[]),ki.push(I,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:_h(t,n.child,a,s,l,u,m)&&(b=!0));n=n.sibling}return b}function Eg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=ra(a,s),u=oa(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;Wn=0,l=_h(s,b,l,l,u,m,!1),(t.flags&4)!==0&&l&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Eg(t);t=t.sibling}}var Mn=!1,Pe=!1,ji=!1,gh=!1,Tg=typeof WeakSet=="function"?WeakSet:Set,En=null,Yi=!1,Zo=!1,Mc=!1,vh=!1;function SS(t,n,a){if(t=t.containerInfo,kh=Gr,t=Cm(t),af(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var b=0,I=-1,Z=-1,rt=0,mt=0,Y=t,it=null;e:for(;;){for(var Lt;Y!==s||u!==0&&Y.nodeType!==3||(I=b+u),Y!==m||l!==0&&Y.nodeType!==3||(Z=b+l),Y.nodeType===3&&(b+=Y.nodeValue.length),(Lt=Y.firstChild)!==null;)it=Y,Y=Lt;for(;;){if(Y===t)break e;if(it===s&&++rt===u&&(I=b),it===m&&++mt===l&&(Z=b),(Lt=Y.nextSibling)!==null)break;Y=it,it=Y.parentNode}Y=Lt}s=I===-1||Z===-1?null:{start:I,end:Z}}else s=null}s=s||{start:0,end:0}}else s=null;for(Xh={focusedElem:t,selectionRange:s},Gr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&ph(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&vg(t),Ec(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&ph(s),Ec(a);continue}else if(s!==null&&s.memoizedState!==null){a&&vg(t),Ec(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&Sg(t),Ec(a))}}si=null}function Ec(t){for(;En!==null;){var n=En,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var m=Ns(n.type,l);a=u.getSnapshotBeforeUpdate(m,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(b){Ie(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Qh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Qh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ra(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=oa(l.default,l.update),l!=="none"&&Er(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function bg(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),s&4&&qo(5,a);break;case 1:if(qi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){Ie(a,a.return,m)}else{var l=Ns(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Ie(a,a.return,m)}}s&64&&dg(a),s&512&&Vi(a,a.return);break;case 3:if(qi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{n_(t,n)}catch(m){Ie(a,a.return,m)}}break;case 27:n===null&&s&4&&gg(a);case 26:case 5:qi(t,a),n===null&&s&4&&lh(a),s&512&&Vi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),s&4&&wg(t,a);break;case 13:qi(t,a),s&4&&Dg(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=LS.bind(null,a),pM(t,a))));break;case 22:if(s=a.memoizedState!==null||Mn,!s){var u=n!==null&&n.memoizedState!==null||Pe;n=Mn,l=Pe,Mn=s,(Pe=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ci(t,a,s)):qi(t,a),Mn=n,Pe=l}break;case 30:qi(t,a),s&512&&Vi(a,a.return);break;case 7:s&512&&Vi(a,a.return);default:qi(t,a)}}function xh(t,n){for(t=t.child;t!==null;)Ag(t,n),t=t.sibling}function Ag(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,m=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(I){Ie(t,t.return,I)}yh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(I){Ie(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?v0(b,!0):v0(t.stateNode,!1)}catch(I){Ie(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&xh(t,n);break;default:xh(t,n)}}function yh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Ag(a,s);break t;case 22:a.memoizedState===null&&yh(a,s);break t;default:yh(a,s)}}t=t.sibling}}function Rg(t){var n=t.alternate;n!==null&&(t.alternate=null,Rg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ye(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,Zn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)Cg(t,n,a),a=a.sibling}function Cg(t,n,a){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Pe||Dn(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||Dn(a,n),Wo(a);var s=Je,l=Zn;Qa(a.type)&&(Je=a.stateNode,Zn=!1),Ai(t,n,a),N0(a.stateNode,a.type,a.memoizedProps),Je=s,Zn=l;break;case 5:Pe||Dn(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),s=Je,l=Zn,Je=null,Ai(t,n,a),Je=s,Zn=l,Je!==null)if(Zn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(a.stateNode),Ne=!0}catch(u){Ie(a,n,u)}else try{Je.removeChild(a.stateNode),Ne=!0}catch(u){Ie(a,n,u)}break;case 18:Je!==null&&(Zn?(t=Je,g0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):g0(Je,a.stateNode));break;case 4:s=Je,l=Zn,Je=a.stateNode.containerInfo,Zn=!0,Ai(t,n,a),Je=s,Zn=l;break;case 0:case 11:case 14:case 15:Xa(2,a,n),Pe||Xa(4,a,n),Ai(t,n,a);break;case 1:Pe||(Dn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&pg(a,n,s)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Pe=(s=Pe)||a.memoizedState!==null,Ai(t,n,a),Pe=s;break;case 30:Dn(a,n),Ai(t,n,a);break;case 7:Pe||Dn(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function wg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){Ie(n,n.return,a)}}}function Dg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){Ie(n,n.return,a)}}function MS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Tg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Tg),n;default:throw Error(r(435,t.tag))}}function Tc(t,n){var a=MS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=OS.bind(null,t,s);s.then(l,l)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],m=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if(Qa(I.type)){Je=I.stateNode,Zn=!1;break t}break;case 5:Je=I.stateNode,Zn=!1;break t;case 3:case 4:Je=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if(Je===null)throw Error(r(160));Cg(m,b,u),Je=null,Zn=!1,m=u.alternate,m!==null&&(m.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ug(n,t,a),n=n.sibling}var Ri=null;function Ug(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var m=s[u];m.ref.impl=m.nextImpl}Vn(n,t,a),kn(t),l&4&&(Xa(3,t,t.return),qo(3,t),Xa(5,t,t.return));break;case 1:Vn(n,t,a),kn(t),l&512&&(Pe||s===null||Dn(s,s.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ri,Vn(n,t,a),kn(t),l&512&&(Pe||s===null||Dn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=p0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[je]||s[Ct]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Un(s,n,a),s[Ct]=t,Ze(s),n=s;break t;case"link":if(u=B0("link","href",l).get(n+(a.href||""))){for(m=0;m<u.length;m++)if(s=u[m],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(m,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;case"meta":if(u=B0("meta","content",l).get(n+(a.content||""))){for(m=0;m<u.length;m++)if(s=u[m],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(m,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Ct]=t,Ze(s),n=s}t.stateNode=n}else Mn||ad(u,t.type,t.stateNode);else t.stateNode=I0(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Pe||n.parentNode.removeChild(n)):l.count--,a===null?Mn||ad(u,t.type,t.stateNode):I0(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ch(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),kn(t),l&512&&(Pe||s===null||Dn(s,s.return)),s!==null&&l&4&&ch(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=ji,ji=!1,Vn(n,t,a),ji=u,kn(t),l&512&&(Pe||s===null||Dn(s,s.return)),t.flags&32){n=t.stateNode;try{sr(n,""),Ne=!0}catch(rt){Ie(t,t.return,rt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,ch(t,n,s!==null?s.memoizedProps:n)),l&1024&&(gh=!0);break;case 6:if(Vn(n,t,a),kn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(rt){Ie(t,t.return,rt)}}break;case 3:if(Ne=!1,Fc=null,u=Ri,Ri=al(n.containerInfo),Vn(n,t,a),Ri=u,kn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(rt){Ie(t,t.return,rt)}gh&&(gh=!1,Ng(t)),Ne=!1;break;case 4:l=ji,ji=Mn,s=Jp(),u=Ri,Ri=al(t.stateNode.containerInfo),Vn(n,t,a),kn(t),Ri=u,Ne&&Zo&&(Mc=!0),Ne=s,ji=l;break;case 12:Vn(n,t,a),kn(t);break;case 31:Vn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 13:Vn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Rc=V()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 22:u=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var b=Mn,I=Pe,Z=ji;Mn=b||u,ji=Z||u,Pe=I||m,Vn(n,t,a),Pe=I,ji=Z,Mn=b,kn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||m||Mn||Pe||(n=m||Pe,a=Mn,s=Pe,Mn=u||Mn,Pe=n,ja(t,2),Mn=a,Pe=s),!u&&ji||xh(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Tc(t,a))));break;case 19:Vn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 30:l&512&&(Pe||s===null||Dn(s,s.return)),l=Jp(),u=Zo,m=(a&335544064)===a,b=t.memoizedProps,Zo=m&&oa(b.default,b.update)!=="none",Vn(n,t,a),kn(t),m&&s!==null&&Ne&&(t.flags|=4),Zo=u,Ne=l;break;case 21:break;case 7:l&512&&(Pe||s===null||Dn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(_g(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(oh(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(rh(l))break;l=l.return}var m=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,I=uh(t);vc(t,I,b,m);break;case 5:var Z=a.stateNode;a.flags&32&&(sr(Z,""),a.flags&=-33);var rt=uh(t);vc(t,rt,Z,m);break;case 3:case 4:var mt=a.stateNode.containerInfo,Y=uh(t);fh(t,Y,mt,m);break;default:throw Error(r(161))}}catch(it){Ie(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ng(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Ng(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Tr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Lg(n,t),n=n.sibling;else Eg(n)}function Lg(t,n){var a=t.alternate;if(a===null)hh(t,!1);else switch(t.tag){case 3:if(vh=Yi=!1,xg(),Tr(n,t),!Yi&&!Mc){if(t=ki,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];y0(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vh=!0}ki=null;break;case 5:Tr(n,t);break;case 4:s=Yi,Yi=!1,Tr(n,t),Yi&&(Mc=!0),Yi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?hh(t,!1):Tr(n,t));break;case 30:s=Yi,l=xg(),Yi=!1,Tr(n,t),Yi&&(t.flags|=4);var u=t.memoizedProps,m=t.stateNode;n=ra(u,m),m=ra(a.memoizedProps,m);var b=oa(u.default,u.update);b==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=_h(t,a,n,m,b,u,!0),Wn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),ki=l):l!==null&&(l.push.apply(l,ki),ki=l),Yi=(t.flags&32)!==0?!0:s;break;default:Tr(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)bg(t,n.alternate,n),n=n.sibling}function ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Xa(4,a,a.return),ja(a,s);break;case 1:Dn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&pg(a,a.return,l),ja(a,s);break;case 27:(s&2)!==0&&N0(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),ja(a,s);break;case 6:Wo(a);break;case 26:Dn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Pe||l.parentNode.removeChild(l),ja(a,s);break;case 22:a.memoizedState===null&&ja(a,s);break;case 30:Dn(a,a.return),ja(a,s);break;case 7:Dn(a,a.return);default:ja(a,s)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,m=u.flags,b=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ci(l,u,a),qo(4,u);break;case 1:if(Ci(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){Ie(s,s.return,rt)}if(s=u,l=s.updateQueue,l!==null){var I=s.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)e_(Z[l],I)}catch(rt){Ie(s,s.return,rt)}}b&&m&64&&dg(u),Vi(u,u.return);break;case 27:(a&2)!==0&&gg(u);case 5:u.tag!==5&&u.tag!==27||mg(u),Ci(l,u,a),b&&s===null&&m&4&&lh(u),Vi(u,u.return);break;case 6:mg(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||Mn||ad(al(I.ownerDocument),u.type,I),Ci(l,u,a),b&&s===null&&m&4&&lh(u),Vi(u,u.return);break;case 12:Ci(l,u,a);break;case 31:Ci(l,u,a),b&&m&4&&wg(l,u);break;case 13:Ci(l,u,a),b&&m&4&&Dg(l,u);break;case 22:u.memoizedState===null&&Ci(l,u,a),Vi(u,u.return);break;case 30:Ci(l,u,a),Vi(u,u.return);break;case 7:Vi(u,u.return);default:Ci(l,u,a)}n=n.sibling}}function Sh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Oo(a))}function Mh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Oo(t))}function vi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Og(t,n,a,s),n=n.sibling;else l&&Mg(n)}function Og(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Sc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),u&2048&&qo(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),l&&vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Oo(u)));break;case 12:if(u&2048){vi(t,n,a,s),u=n.stateNode;try{var m=n.memoizedProps,b=m.id,I=m.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:m=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&Sc(b),m._visibility&2?vi(t,n,a,s):Ko(t,n)):(l&&b!==null&&b.memoizedState!==null&&Sc(n),m._visibility&2?vi(t,n,a,s):(m._visibility|=2,br(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Sh(b,n);break;case 24:vi(t,n,a,s),u&2048&&Mh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Xi(u.child,!0),Xi(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function br(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,m=n,b=a,I=s,Z=m.flags;switch(m.tag){case 0:case 11:case 15:br(u,m,b,I,l),qo(8,m);break;case 23:break;case 22:var rt=m.stateNode;m.memoizedState!==null?rt._visibility&2?br(u,m,b,I,l):Ko(u,m):(rt._visibility|=2,br(u,m,b,I,l)),l&&Z&2048&&Sh(m.alternate,m);break;case 24:br(u,m,b,I,l),l&&Z&2048&&Mh(m.alternate,m);break;default:br(u,m,b,I,l)}n=n.sibling}}function Ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Ko(a,s),l&2048&&Sh(s.alternate,s);break;case 24:Ko(a,s),l&2048&&Mh(s.alternate,s);break;default:Ko(a,s)}n=n.sibling}}var Ls=8192;function Os(t,n,a){if(t.subtreeFlags&Ls)for(t=t.child;t!==null;)Pg(t,n,a),t=t.sibling}function Pg(t,n,a){switch(t.tag){case 26:Os(t,n,a),t.flags&Ls&&(t.memoizedState!==null?CM(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&V0(a,t)));break;case 5:Os(t,n,a),t.flags&Ls&&(t=t.stateNode,(n&335544128)===n&&V0(a,t));break;case 3:case 4:var s=Ri;Ri=al(t.stateNode.containerInfo),Os(t,n,a),Ri=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ls,Ls=16777216,Os(t,n,a),Ls=s):Os(t,n,a));break;case 30:if((t.flags&Ls)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(s,l)}Os(t,n,a);break;default:Os(t,n,a)}}function zg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Bg(s,t)}zg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ig(t),t=t.sibling}function Ig(t){switch(t.tag){case 0:case 11:case 15:Qo(t),t.flags&2048&&Xa(9,t,t.return);break;case 3:Qo(t);break;case 12:Qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,bc(t)):Qo(t);break;default:Qo(t)}}function bc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Bg(s,t)}zg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Xa(8,n,n.return),bc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bc(n));break;default:bc(n)}t=t.sibling}}function Bg(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Xa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Oo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var l=s.sibling,u=s.return;if(Rg(s),s===a){En=null;break t}if(l!==null){l.return=u,En=l;break t}En=u}}}var ES={getCacheForType:function(t){var n=Rn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(ln).controller.signal}},TS=typeof WeakMap=="function"?WeakMap:Map,Oe=0,Xe=null,Se=null,be=0,ze=0,ri=null,Ya=!1,Ar=!1,Eh=!1,_a=0,an=0,qa=0,Ps=0,Ac=0,oi=0,Rr=0,Jo=null,Kn=null,Th=!1,Rc=0,Fg=0,Cc=1/0,wc=null,Wa=null,tn=0,wi=null,zs=null,Wi=0,bh=0,Ah=null,Hg=null,Cr=null,wr=null,Dr=null,$o=0,Dc=null;function li(){return(Oe&2)!==0&&be!==0?be&-be:At.T!==null?zh():et()}function Gg(){if(oi===0)if((be&536870912)===0||xe){var t=_s;_s<<=1,(_s&3932160)===0&&(_s=262144),oi=t}else oi=536870912;return t=Cn.current,t!==null&&(t.flags|=32),oi}function Ur(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=S0(ra(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,s))}}function Qn(t,n,a){(t===Xe&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(Nr(t,0),Za(t,be,oi,!1)),gs(t,a),((Oe&2)===0||t!==Xe)&&(t===Xe&&((Oe&2)===0&&(Ps|=a),an===4&&Za(t,be,oi,!1)),Zi(t))}function Vg(t,n,a){if((Oe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wa(t,n),l=s?RS(t,n):Ch(t,n,!0),u=s;do{if(l===0){Ar&&!s&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!bS(a)){l=Ch(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var b=t;l=Jo;var I=b.current.memoizedState.isDehydrated;if(I&&(Nr(b,m).flags|=256),m=Ch(b,m,!1),m!==2&&m!==6){if(Eh&&!I){b.errorRecoveryDisabledLanes|=u,Ps|=u,l=4;break t}u=Kn,Kn=l,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}l=m}if(u=!1,l!==2)continue}}if(l===1){Nr(t,0),Za(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Za(s,n,oi,!Ya);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Rc+300-V(),10<l)){if(Za(s,n,oi,!Ya),na(s,0,!0)!==0)break t;Wi=n,s.timeoutHandle=qh(kg.bind(null,s,a,Kn,wc,Th,n,oi,Ps,Rr,Ya,u,"Throttled",-0,0),l);break t}kg(s,a,Kn,wc,Th,n,oi,Ps,Rr,Ya,u,null,-0,0)}}break}while(!0);Zi(t)}function kg(t,n,a,s,l,u,m,b,I,Z,rt,mt,Y,it){t.timeoutHandle=-1;var Lt=n.subtreeFlags,qt=(u&335544064)===u;if(mt=null,(qt||Lt&8192||(Lt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},si=null,Pg(n,u,mt),qt&&(Lt=mt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=ol.bind(Lt),qt.finished.then(Lt,Lt))),Lt=(u&62914560)===u?Rc-V():(u&4194048)===u?Fg-V():0,Lt=wM(mt,Lt),Lt!==null)){Wi=u,t.cancelPendingCommit=Lt(Qg.bind(null,t,n,u,a,s,l,m,b,I,Z,rt,mt,null,Y,it)),Za(t,u,m,!Z);return}Qg(t,n,u,a,s,l,m,b,I,Z,rt,mt)}function bS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!ii(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,s){n=So(t,n),n&=~Ac,n&=~Ps,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-On(l),m=1<<u;s[u]=-1,l&=~m}a!==0&&Cl(t,a,n)}function Uc(){return(Oe&6)===0?(tl(0),!1):!0}function Rh(){if(Se!==null){if(ze===0)var t=Se.return;else t=Se,ua=Es=null,Pf(t),vr=null,Io=0,t=Se;for(;t!==null;)hg(t.alternate,t),t=t.return;Se=null}}function Nr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ZS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Rh(),Xe=t,Se=a=la(t.current,null),be=n,ze=0,ri=null,Ya=!1,Ar=wa(t,n),Eh=!1,Rr=oi=Ac=Ps=qa=an=0,Kn=Jo=null,Th=!1,_a=So(t,n),Fl(),a}function Xg(t,n){ue=null,At.H=uc,n===gr||n===Kl?(n=Qm(),ze=3):n===Mf?(n=Qm(),ze=4):ze=n===Kf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Se===null&&(an=1,fc(t,pi(n,t.current)))}function jg(){var t=Cn.current;return t===null?!0:(be&4194048)===be?zn===null:(be&62914560)===be||(be&536870912)!==0?t===zn:!1}function Yg(){var t=At.H;return At.H=uc,t===null?uc:t}function qg(){var t=At.A;return At.A=ES,t}function Nc(){an=4,Ya||(be&4194048)!==be&&Cn.current!==null||(Ar=!0),(qa&134217727)===0&&(Ps&134217727)===0||Xe===null||Za(Xe,be,oi,!1)}function Ch(t,n,a){var s=Oe;Oe|=2;var l=Yg(),u=qg();(Xe!==t||be!==n)&&(wc=null,Nr(t,n)),n=!1;var m=an;t:do try{if(ze!==0&&Se!==null){var b=Se,I=ri;switch(ze){case 8:Rh(),m=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var Z=ze;if(ze=0,ri=null,Lr(t,b,I,Z),a&&Ar){m=0;break t}break;default:Z=ze,ze=0,ri=null,Lr(t,b,I,Z)}}AS(),m=an;break}catch(rt){Xg(t,rt)}while(!0);return n&&t.shellSuspendCounter++,ua=Es=null,Oe=s,At.H=l,At.A=u,Se===null&&(Xe=null,be=0,Fl()),m}function AS(){for(;Se!==null;)Wg(Se)}function RS(t,n){var a=Oe;Oe|=2;var s=Yg(),l=qg();Xe!==t||be!==n?(wc=null,Cc=V()+500,Nr(t,n)):Ar=wa(t,n);t:do try{if(ze!==0&&Se!==null){n=Se;var u=ri;e:switch(ze){case 1:ze=0,ri=null,Lr(t,n,u,1);break;case 2:case 9:if(Zm(u)){ze=0,ri=null,Zg(n);break}n=function(){ze!==2&&ze!==9||Xe!==t||(ze=7),Zi(t)},u.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Zm(u)?(ze=0,ri=null,Zg(n)):(ze=0,ri=null,Lr(t,n,u,7));break;case 5:var m=null;switch(Se.tag){case 26:m=Se.memoizedState;case 5:case 27:var b=Se;if(m?H0(m):b.stateNode.complete){ze=0,ri=null;var I=b.sibling;if(I!==null)Se=I;else{var Z=b.return;Z!==null?(Se=Z,Lc(Z)):Se=null}break e}}ze=0,ri=null,Lr(t,n,u,5);break;case 6:ze=0,ri=null,Lr(t,n,u,6);break;case 8:Rh(),an=6;break t;default:throw Error(r(462))}}CS();break}catch(rt){Xg(t,rt)}while(!0);return ua=Es=null,At.H=s,At.A=l,Oe=a,Se!==null?0:(Xe=null,be=0,Fl(),an)}function CS(){for(;Se!==null&&!Dt();)Wg(Se)}function Wg(t){var n=ug(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Lc(t):Se=n}function Zg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=ig(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=ig(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Pf(n);var s=n;s===Sn&&(xe?(jl(s),s.tag===5&&s.stateNode!=null&&(Ye=s.stateNode)):(jl(s),xe=!0));default:hg(a,n),n=Se=Bm(n,_a),n=ug(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Lc(t):Se=n}function Lr(t,n,a,s){ua=Es=null,Pf(n),vr=null,Io=0;var l=n.return;try{if(mS(t,l,n,a,be)){an=1,fc(t,pi(a,t.current)),Se=null;return}}catch(u){if(l!==null)throw Se=l,u;an=1,fc(t,pi(a,t.current)),Se=null;return}n.flags&32768?(xe||s===1?t=!0:Ar||(be&536870912)!==0?t=!1:(Ya=t=!0,(s===2||s===9||s===3||s===6)&&(s=Cn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Kg(n,t)):Lc(n)}function Lc(t){var n=t;do{if((n.flags&32768)!==0){Kg(n,Ya);return}t=n.return;var a=xS(n.alternate,n,_a);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);an===0&&(an=5)}function Kg(t,n){do{var a=yS(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);an=6,Se=null}function Qg(t,n,a,s,l,u,m,b,I,Z,rt,mt){t.cancelPendingCommit=null;do Oc();while(tn!==0);if((Oe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Xe&&(Se=Xe=null,be=0),zs=n,wi=t,Wi=a,Ah=l,Hg=s,wS(t,n,a,m,b,I,mt)}}function wS(t,n,a,s,l,u,m){var b=n.lanes|n.childLanes;if(bh=b,b|=cf,Fu(t,a,b,s,l,u),wr=null,(a&335544064)===a?(Dr=iS(t),s=10262):(Dr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,PS(Ht,function(){return Nh(),null})):(t.callbackNode=null,t.callbackPriority=0),xc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=At.T,At.T=null,l=Ft.p,Ft.p=2,u=Oe,Oe|=4;try{SS(t,n,a)}finally{Oe=u,Ft.p=l,At.T=s}}tn=1,xc?Cr=eM(m,t.containerInfo,Dr,wh,Dh,US,Uh,Nh,DS):(wh(),Dh(),Uh())}function DS(t){if(tn!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function US(){tn===3&&(tn=0,Lg(zs,wi),tn=4)}function wh(){if(tn===1){tn=0;var t=wi,n=zs,a=Wi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=At.T,At.T=null;var l=Ft.p;Ft.p=2;var u=Oe;Oe|=4;try{Zo=Mc=!1,Ug(n,t,a),a=Xh;var m=Cm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(m!==b&&b&&b.ownerDocument&&Rm(b.ownerDocument.documentElement,b)){if(I!==null&&af(b)){var Z=I.start,rt=I.end;if(rt===void 0&&(rt=Z),"selectionStart"in b)b.selectionStart=Z,b.selectionEnd=Math.min(rt,b.value.length);else{var mt=b.ownerDocument||document,Y=mt&&mt.defaultView||window;if(Y.getSelection){var it=Y.getSelection(),Lt=b.textContent.length,qt=Math.min(I.start,Lt),fe=I.end===void 0?qt:Math.min(I.end,Lt);!it.extend&&qt>fe&&(m=fe,fe=qt,qt=m);var q=Am(b,qt),k=Am(b,fe);if(q&&k&&(it.rangeCount!==1||it.anchorNode!==q.node||it.anchorOffset!==q.offset||it.focusNode!==k.node||it.focusOffset!==k.offset)){var nt=mt.createRange();nt.setStart(q.node,q.offset),it.removeAllRanges(),qt>fe?(it.addRange(nt),it.extend(k.node,k.offset)):(nt.setEnd(k.node,k.offset),it.addRange(nt))}}}}for(mt=[],it=b;it=it.parentNode;)it.nodeType===1&&mt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<mt.length;b++){var pt=mt[b];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Gr=!!kh,Xh=kh=null}finally{Oe=u,Ft.p=l,At.T=s}}t.current=n,tn=2}}function Dh(){if(tn===2){tn=0;var t=wi,n=zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var s=Ft.p;Ft.p=2;var l=Oe;Oe|=4;try{bg(t,n.alternate,n)}finally{Oe=l,Ft.p=s,At.T=a}}tn=3}}function Uh(){if(tn===4||tn===3){tn=0;var t=Cr;Cr=null,pe();var n=wi,a=zs,s=Wi,l=Hg,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?tn=5:(tn=0,zs=wi=null,Jg(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Wa=null),ut(s),a=a.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=At.T,u=Ft.p,Ft.p=2,At.T=null;try{for(var m=n.onRecoverableError,b=0;b<l.length;b++){var I=l[b];m(I.value,{componentStack:I.stack})}}finally{At.T=a,Ft.p=u}}if(l=wr,m=Dr,Dr=null,l!==null&&(wr=null,m===null&&(m=[]),t!==null))for(I=0;I<l.length;I++)a=(0,l[I])(m),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Oc(),Zi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Dc?$o++:($o=0,Dc=n):($o=0,Dc=null),tl(0)}}function Jg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Oo(n)))}function Oc(){return Cr!==null&&(Cr.skipTransition(),Cr=null),wh(),Dh(),Uh(),Nh()}function Nh(){if(tn!==5)return!1;var t=wi,n=bh;bh=0;var a=ut(Wi),s=At.T,l=Ft.p;try{Ft.p=32>a?32:a,At.T=null,a=Ah,Ah=null;var u=wi,m=Wi;if(tn=0,zs=wi=null,Wi=0,(Oe&6)!==0)throw Error(r(331));var b=Oe;if(Oe|=4,Ig(u.current),Og(u,u.current,m,a),Oe=b,tl(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Re,u)}catch{}return!0}finally{Ft.p=l,At.T=s,Jg(t,n)}}function $g(t,n,a){n=pi(a,n),n=Zf(t.stateNode,n,2),t=Ha(t,n,2),t!==null&&(gs(t,2),Zi(t))}function Ie(t,n,a){if(t.tag===3)$g(t,t,a);else for(;n!==null;){if(n.tag===3){$g(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Wa===null||!Wa.has(s))){t=pi(a,t),a=Z_(2),s=Ha(n,a,2),s!==null&&(K_(a,s,n,t),gs(s,2),Zi(s));break}}n=n.return}}function Lh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new TS;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Eh=!0,l.add(a),t=NS.bind(null,t,n,a),n.then(t,t))}function NS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(be&a)===a&&((an===4||an===3&&(be&62914560)===be&&300>V()-Rc)&&(Oe&2)===0?Nr(t,0):Ac|=a,Rr===be&&(Rr=0)),Zi(t)}function t0(t,n){n===0&&(n=Rl()),t=ys(t,n),t!==null&&(gs(t,n),Zi(t))}function LS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),t0(t,a)}function OS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),t0(t,a)}function PS(t,n){return Q(t,n)}var Or=null,Pr=null,Oh=!1,Pc=!1,Ph=!1,Ka=0;function Zi(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Pc=!0,Oh||(Oh=!0,IS())}function tl(t,n){if(!Ph&&Pc){Ph=!0;do for(var a=!1,s=Or;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var m=s.suspendedLanes,b=s.pingedLanes;u=(1<<31-On(42|t)+1)-1,u&=l&~(m&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,a0(s,u))}else u=be,u=na(s,s===Xe?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||wa(s,u)||(a=!0,a0(s,u));s=s.next}while(a);Ph=!1}}function zS(){e0()}function e0(){Pc=Oh=!1;var t=0;Ka!==0&&WS()&&(t=Ka);for(var n=V(),a=null,s=Or;s!==null;){var l=s.next,u=n0(s,n);u===0?(s.next=null,a===null?Or=l:a.next=l,l===null&&(Pr=a)):(a=s,(t!==0||(u&3)!==0)&&(Pc=!0)),s=l}tn!==0&&tn!==5||tl(t),Ka!==0&&(Ka=0)}function n0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var m=31-On(u),b=1<<m,I=l[m];I===-1?((b&a)===0||(b&s)!==0)&&(l[m]=Bu(b,n)):I<=n&&(t.expiredLanes|=b),u&=~b}if(n=Xe,a=be,a=na(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Nt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Nt(s),ut(a)){case 2:case 8:a=xt;break;case 32:a=Ht;break;case 268435456:a=ce;break;default:a=Ht}return s=i0.bind(null,t),a=Q(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Nt(s),t.callbackPriority=2,t.callbackNode=null,2}function i0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Oc()&&t.callbackNode!==a)return null;var s=be;return s=na(t,t===Xe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Vg(t,s,n),n0(t,V()),t.callbackNode!=null&&t.callbackNode===a?i0.bind(null,t):null)}function a0(t,n){if(Oc())return null;Vg(t,n,!0)}function IS(){KS(function(){(Oe&6)!==0?Q(ht,zS):e0()})}function zh(){if(Ka===0){var t=As;t===0&&(t=ms,ms<<=1,(ms&261888)===0&&(ms=256)),Ka=t}return Ka}function s0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ul(t)}function BS(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=s0((l[Pt]||null).action),m=s.submitter;m&&(n=(n=m[Pt]||null)?s0(n.formAction):m.getAttribute("formAction"),n!==null&&(u=n,m=null));var b=new Pl("action","action",null,s,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ka!==0){var I=new FormData(l,m);Xf(a,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(b.preventDefault(),I=new FormData(l,m),Xf(a,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var Ih=0;Ih<lf.length;Ih++){var Bh=lf[Ih],FS=Bh.toLowerCase(),HS=Bh[0].toUpperCase()+Bh.slice(1);bi(FS,"on"+HS)}bi(Um,"onAnimationEnd"),bi(Nm,"onAnimationIteration"),bi(Lm,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(Zy,"onTransitionRun"),bi(Ky,"onTransitionStart"),bi(Qy,"onTransitionCancel"),bi(Om,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var el="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(el));function r0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var m=s.length-1;0<=m;m--){var b=s[m],I=b.instance,Z=b.currentTarget;if(b=b.listener,I!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Z;try{u(l)}catch(rt){Bl(rt)}l.currentTarget=null,u=I}else for(m=0;m<s.length;m++){if(b=s[m],I=b.instance,Z=b.currentTarget,b=b.listener,I!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=Z;try{u(l)}catch(rt){Bl(rt)}l.currentTarget=null,u=I}}}}function Me(t,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var s=t+"__bubble";a.has(s)||(o0(n,t,2,!1),a.add(s))}function Fh(t,n,a){var s=0;n&&(s|=4),o0(a,t,s,n)}var zc="_reactListening"+Math.random().toString(36).slice(2);function Hh(t){if(!t[zc]){t[zc]=!0,Da.forEach(function(a){a!=="selectionchange"&&(GS.has(a)||Fh(a,!1,t),Fh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[zc]||(n[zc]=!0,Fh("selectionchange",!1,n))}}function o0(t,n,a,s){switch(K0(n)){case 2:var l=LM;break;case 8:l=OM;break;default:l=rd}a=l.bind(null,n,a,t),l=void 0,!qu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Gh(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var b=s.stateNode.containerInfo;if(b===l)break;if(m===4)for(m=s.return;m!==null;){var I=m.tag;if((I===3||I===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;b!==null;){if(m=Zt(b),m===null)return;if(I=m.tag,I===5||I===6||I===26||I===27){s=u=m;continue t}b=b.parentNode}}s=s.return}om(function(){var Z=u,rt=ju(a),mt=[];t:{var Y=Pm.get(t);if(Y!==void 0){var it=Pl,Lt=t;switch(t){case"keypress":if(Ll(a)===0)break t;case"keydown":case"keyup":it=by;break;case"focusin":Lt="focus",it=Qu;break;case"focusout":Lt="blur",it=Qu;break;case"beforeblur":case"afterblur":it=Qu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=dy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=Dy;break;case Um:case Nm:case Lm:it=_y;break;case Om:it=Ny;break;case"scroll":case"scrollend":it=fy;break;case"wheel":it=Oy;break;case"copy":case"cut":case"paste":it=vy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=hm;break;case"submit":it=Cy;break;case"toggle":case"beforetoggle":it=zy}var qt=(n&4)!==0,fe=!qt&&(t==="scroll"||t==="scrollend"),q=qt?Y!==null?Y+"Capture":null:Y;qt=[];for(var k=Z,nt;k!==null;){var pt=k;if(nt=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||nt===null||q===null||(pt=Eo(k,q),pt!=null&&qt.push(nl(k,pt,nt))),fe)break;k=k.return}0<qt.length&&(Y=new it(Y,Lt,null,a,rt),mt.push({event:Y,listeners:qt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",it&&a!==Xu&&(Lt=a.relatedTarget||a.fromElement)&&(Zt(Lt)||Lt[ne]))break t;(Y||it)&&(Lt=rt.window===rt?rt:(it=rt.ownerDocument)?it.defaultView||it.parentWindow:window,Y?(it=a.relatedTarget||a.toElement,Y=Z,it=it?Zt(it):null,it!==null&&(fe=f(it),qt=it.tag,it!==fe||qt!==5&&qt!==27&&qt!==6)&&(it=null)):(Y=null,it=Z),Y!==it&&(qt=um,pt="onMouseLeave",q="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(qt=hm,pt="onPointerLeave",q="onPointerEnter",k="pointer"),fe=Y==null?Lt:Te(Y),nt=it==null?Lt:Te(it),Lt=new qt(pt,k+"leave",Y,a,rt),Lt.target=fe,Lt.relatedTarget=nt,pt=null,Zt(rt)===Z&&(qt=new qt(q,k+"enter",it,a,rt),qt.target=nt,qt.relatedTarget=fe,pt=qt),fe=pt,qt=Y&&it?B(Y,it,VS):null,Y!==null&&l0(mt,Lt,Y,qt,!1),it!==null&&fe!==null&&l0(mt,fe,it,qt,!0)))}t:{if(Y=Z?Te(Z):window,it=Y.nodeName&&Y.nodeName.toLowerCase(),it==="select"||it==="input"&&Y.type==="file")var Xt=ym;else if(vm(Y))if(Sm)Xt=Yy;else{Xt=Xy;var Ae=ky}else it=Y.nodeName,!it||it.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Z&&ku(Z.elementType)&&(Xt=ym):Xt=jy;if(Xt&&(Xt=Xt(t,Z))){xm(mt,Xt,a,rt);break t}Ae&&Ae(t,Y,Z)}switch(Ae=Z?Te(Z):window,t){case"focusin":(vm(Ae)||Ae.contentEditable==="true")&&(cr=Ae,sf=Z,Uo=null);break;case"focusout":Uo=sf=cr=null;break;case"mousedown":rf=!0;break;case"contextmenu":case"mouseup":case"dragend":rf=!1,wm(mt,a,rt);break;case"selectionchange":if(Wy)break;case"keydown":case"keyup":wm(mt,a,rt)}var Jt;if($u)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else lr?_m(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(dm&&a.locale!=="ko"&&(lr||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&lr&&(Jt=lm()):(Ua=rt,Wu="value"in Ua?Ua.value:Ua.textContent,lr=!0)),Ae=Ic(Z,ae),0<Ae.length&&(ae=new fm(ae,t,null,a,rt),mt.push({event:ae,listeners:Ae}),Jt?ae.data=Jt:(Jt=gm(a),Jt!==null&&(ae.data=Jt)))),(Jt=By?Fy(t,a):Hy(t,a))&&(ae=Ic(Z,"onBeforeInput"),0<ae.length&&(Ae=new fm("onBeforeInput","beforeinput",null,a,rt),mt.push({event:Ae,listeners:ae}),Ae.data=Jt)),BS(mt,t,Z,a,rt)}r0(mt,n)})}function nl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ic(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=Eo(t,a),l!=null&&s.unshift(nl(t,l,u)),l=Eo(t,n),l!=null&&s.push(nl(t,l,u))),t.tag===3)return s;t=t.return}return[]}function VS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function l0(t,n,a,s,l){for(var u=n._reactName,m=[];a!==null&&a!==s;){var b=a,I=b.alternate,Z=b.stateNode;if(b=b.tag,I!==null&&I===s)break;b!==5&&b!==26&&b!==27||Z===null||(I=Z,l?(Z=Eo(a,u),Z!=null&&m.unshift(nl(a,Z,I))):l||(Z=Eo(a,u),Z!=null&&m.push(nl(a,Z,I)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var kS=/\r\n?/g,XS=/\u0000|\uFFFD/g;function c0(t){return(typeof t=="string"?t:""+t).replace(kS,`
`).replace(XS,"")}function u0(t,n){return n=c0(n),c0(t)===n}function Be(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||sr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&sr(t,""+s);else return;break;case"className":Dl(t,"class",s);break;case"tabIndex":Dl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Dl(t,a,s);break;case"style":sm(t,s,u);return;case"data":if(n!=="object"){Dl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ul(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",l.name,l,null),Be(t,n,"formEncType",l.formEncType,l,null),Be(t,n,"formMethod",l.formMethod,l,null),Be(t,n,"formTarget",l.formTarget,l,null)):(Be(t,n,"encType",l.encType,l,null),Be(t,n,"method",l.method,l,null),Be(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ul(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&Me("scroll",t);return;case"onScrollEnd":s!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ul(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Me("beforetoggle",t),Me("toggle",t),wl(t,"popover",s);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":wl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cy.get(a)||a,wl(t,a,s);else return}Ne=!0}function Vh(t,n,a,s,l,u){switch(a){case"style":sm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")sr(t,s);else if(typeof s=="number"||typeof s=="bigint")sr(t,""+s);else return;break;case"onScroll":s!=null&&Me("scroll",t);return;case"onScrollEnd":s!=null&&Me("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[Pt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}Ne=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):wl(t,a,s)}return}Ne=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var m=a[u];if(m!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,u,m,a,null)}}l&&Be(t,n,"srcSet",a.srcSet,a,null),s&&Be(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var b=u=m=l=null,I=null,Z=null;for(s in a)if(a.hasOwnProperty(s)){var rt=a[s];if(rt!=null)switch(s){case"name":l=rt;break;case"type":m=rt;break;case"checked":I=rt;break;case"defaultChecked":Z=rt;break;case"value":u=rt;break;case"defaultValue":b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:Be(t,n,s,rt,a,null)}}em(t,u,b,I,Z,m,l,!1);return;case"select":Me("invalid",t),s=m=u=null;for(l in a)if(a.hasOwnProperty(l)&&(b=a[l],b!=null))switch(l){case"value":u=b;break;case"defaultValue":m=b;break;case"multiple":s=b;default:Be(t,n,l,b,a,null)}n=u,a=m,t.multiple=!!s,n!=null?ar(t,!!s,n,!1):a!=null&&ar(t,!!s,a,!0);return;case"textarea":Me("invalid",t),u=l=s=null;for(m in a)if(a.hasOwnProperty(m)&&(b=a[m],b!=null))switch(m){case"value":s=b;break;case"defaultValue":l=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:Be(t,n,m,b,a,null)}im(t,s,l,u);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(s=a[I],s!=null))switch(I){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Be(t,n,I,s,a,null)}return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(s=0;s<el.length;s++)Me(el[s],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(s=a[Z],s!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,Z,s,a,null)}return;default:if(ku(n)){for(rt in a)a.hasOwnProperty(rt)&&(s=a[rt],s!==void 0&&Vh(t,n,rt,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&Be(t,n,b,s,a,null))}var jS={};function YS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,m=null,b=null,I=null,Z=null,rt=null;for(it in a){var mt=a[it];if(a.hasOwnProperty(it)&&mt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":I=mt;default:s.hasOwnProperty(it)||Be(t,n,it,null,s,mt)}}for(var Y in s){var it=s[Y];if(mt=a[Y],s.hasOwnProperty(Y)&&(it!=null||mt!=null))switch(Y){case"type":it!==mt&&(Ne=!0),u=it;break;case"name":it!==mt&&(Ne=!0),l=it;break;case"checked":it!==mt&&(Ne=!0),Z=it;break;case"defaultChecked":it!==mt&&(Ne=!0),rt=it;break;case"value":it!==mt&&(Ne=!0),m=it;break;case"defaultValue":it!==mt&&(Ne=!0),b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:it!==mt&&Be(t,n,Y,it,s,mt)}}Gu(t,m,b,I,Z,rt,u,l);return;case"select":it=m=b=Y=null;for(u in a)if(I=a[u],a.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":it=I;default:s.hasOwnProperty(u)||Be(t,n,u,null,s,I)}for(l in s)if(u=s[l],I=a[l],s.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(Ne=!0),Y=u;break;case"defaultValue":u!==I&&(Ne=!0),b=u;break;case"multiple":u!==I&&(Ne=!0),m=u;default:u!==I&&Be(t,n,l,u,s,I)}n=b,a=m,s=it,Y!=null?ar(t,!!a,Y,!1):!!s!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":it=Y=null;for(b in a)if(l=a[b],a.hasOwnProperty(b)&&l!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Be(t,n,b,null,s,l)}for(m in s)if(l=s[m],u=a[m],s.hasOwnProperty(m)&&(l!=null||u!=null))switch(m){case"value":l!==u&&(Ne=!0),Y=l;break;case"defaultValue":l!==u&&(Ne=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Be(t,n,m,l,s,u)}nm(t,Y,it);return;case"option":for(var Lt in a)if(Y=a[Lt],a.hasOwnProperty(Lt)&&Y!=null&&!s.hasOwnProperty(Lt))switch(Lt){case"selected":t.selected=!1;break;default:Be(t,n,Lt,null,s,Y)}for(I in s)if(Y=s[I],it=a[I],s.hasOwnProperty(I)&&Y!==it&&(Y!=null||it!=null))switch(I){case"selected":Y!==it&&(Ne=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Be(t,n,I,Y,s,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)Y=a[qt],a.hasOwnProperty(qt)&&Y!=null&&!s.hasOwnProperty(qt)&&Be(t,n,qt,null,s,Y);for(Z in s)if(Y=s[Z],it=a[Z],s.hasOwnProperty(Z)&&Y!==it&&(Y!=null||it!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Be(t,n,Z,Y,s,it)}return;default:if(ku(n)){for(var fe in a)Y=a[fe],a.hasOwnProperty(fe)&&Y!==void 0&&!s.hasOwnProperty(fe)&&Vh(t,n,fe,void 0,s,Y);for(rt in s)Y=s[rt],it=a[rt],!s.hasOwnProperty(rt)||Y===it||Y===void 0&&it===void 0||Vh(t,n,rt,Y,s,it);return}}for(var q in a)Y=a[q],a.hasOwnProperty(q)&&Y!=null&&!s.hasOwnProperty(q)&&Be(t,n,q,null,s,Y);for(mt in s)Y=s[mt],it=a[mt],!s.hasOwnProperty(mt)||Y===it||Y==null&&it==null||Be(t,n,mt,Y,s,it)}function f0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,m=l.initiatorType,b=l.duration;if(u&&b&&f0(m)){for(m=0,b=l.responseEnd,s+=1;s<a.length;s++){var I=a[s],Z=I.startTime;if(Z>b)break;var rt=I.transferSize,mt=I.initiatorType;rt&&f0(mt)&&(I=I.responseEnd,m+=rt*(I<b?1:(b-Z)/(I-Z)))}if(--s,n+=8*(u+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var kh=null,Xh=null;function il(t){return t.nodeType===9?t:t.ownerDocument}function h0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function d0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function p0(t,n,a,s){return a=il(a).createElement(t),a[Ct]=s,a[Pt]=n,Un(a,t,n),Ze(a),a}function jh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yh=null;function WS(){var t=window.event;return t&&t.type==="popstate"?t===Yh?!1:(Yh=t,!0):(Yh=null,!1)}var qh=typeof setTimeout=="function"?setTimeout:void 0,ZS=typeof clearTimeout=="function"?clearTimeout:void 0,m0=typeof Promise=="function"?Promise:void 0,_0=typeof requestAnimationFrame=="function"?requestAnimationFrame:qh,KS=typeof queueMicrotask=="function"?queueMicrotask:typeof m0<"u"?function(t){return m0.resolve(null).then(t).catch(QS)}:qh;function QS(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function g0(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Vr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ed(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ed(a);for(var u=a.firstChild;u;){var m=u.nextSibling,b=u.nodeName;u[je]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=m}}else a==="body"&&ed(t.ownerDocument.body);a=l}while(a);Vr(n)}function v0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function x0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function y0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function JS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Wh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return JS(n,a,t)}function $S(t){return t.documentElement.clientHeight}function tM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function eM(t,n,a,s,l,u,m,b,I){var Z=n.nodeType===9?n:n.ownerDocument;try{var rt=Z.startViewTransition({update:function(){var Y=Z.defaultView,it=Y.navigation&&Y.navigation.transition,Lt=Z.fonts.status;s();var qt=[];if(Lt==="loaded"&&($S(Z),Z.fonts.status==="loading"&&qt.push(Z.fonts.ready)),Lt=qt.length,t!==null)for(var fe=t.suspenseyImages,q=0,k=0;k<fe.length;k++){var nt=fe[k];if(!nt.complete){var pt=nt.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<Y.innerHeight&&pt.left<Y.innerWidth){if(q+=G0(nt),q>Hc){qt.length=Lt;break}nt=new Promise(tM.bind(nt)),qt.push(nt)}}}if(0<qt.length)return Y=Promise.race([Promise.all(qt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,Y]):Y).then(u,u);if(l(),it)return it.finished.then(u,u);u()},types:a});Z.__reactViewTransition=rt;var mt=[];return rt.ready.then(function(){for(var Y=Z.documentElement.getAnimations({subtree:!0}),it=0;it<Y.length;it++){var Lt=Y[it],qt=Lt.effect,fe=qt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){mt.push(Lt),Lt=qt.getKeyframes();for(var q=fe=void 0,k=!0,nt=0;nt<Lt.length;nt++){var pt=Lt[nt],Xt=pt.width;if(fe===void 0)fe=Xt;else if(fe!==Xt){k=!1;break}if(Xt=pt.height,q===void 0)q=Xt;else if(q!==Xt){k=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}k&&fe!==void 0&&q!==void 0&&(qt.setKeyframes(Lt),k=getComputedStyle(qt.target,qt.pseudoElement),k.width!==fe||k.height!==q)&&(k=Lt[0],k.width=fe,k.height=q,k=Lt[Lt.length-1],k.width=fe,k.height=q,qt.setKeyframes(Lt))}}m()},function(Y){Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&I(Y)}finally{s(),l(),m()}}),rt.finished.finally(function(){for(var Y=0;Y<mt.length;Y++)mt[Y].cancel();Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null),b()}),rt}catch{return s(),l(),m(),null}}function Is(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Is.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Is.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Is.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function S0(t){return{name:t,group:new Is("group",t),imagePair:new Is("image-pair",t),old:new Is("old",t),new:new Is("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(E0(u,t,n,a)===-1){var m=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=zr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:l}),_(this._fragmentFiber.child,!1,nM,t,b,s)}this._eventListeners=u}};function nM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}ci.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=E0(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=zr(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,iM,t,a,l),s.splice(n,1),u!==null&&u()}};function iM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function M0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function E0(t,n,a,s){if(t.length===0)return-1;s=M0(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&M0(u.optionsOrUseCapture)===s)return l}return-1}ci.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){_(this._fragmentFiber.child,!0,T0,t,void 0,void 0)};function T0(t,n){return t.tag===6?!1:(t=S(t),mM(t,n))}ci.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,Zh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!T0(n[a],t);a--);};function Zh(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=S(t),t=il(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,aM,t,void 0,void 0))};function aM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,sM,t,void 0,void 0)};function sM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,rM,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var s=Di[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Di[n++]=s}Di.length=n}};function rM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Di=[],Kh=!1;function oM(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),Kh||(Kh=!0,_M(function(){Kh=!1;var s=Di;Di=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,lM,t,void 0,void 0),t};function lM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,Zh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=A(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),I=m&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&u&&m&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cM(t,n,a,s,l){var u=Zt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=y(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=B(a,u,j),n===null?n=!1:(_(n,!0,w,u,a),u=x,x=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=B(s,u,j),n===null?n=!1:(_(n,!0,U,u,s),u=x,O=x=null,n=u!==null)),n):!1}function b0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,Zh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=A(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),b0(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),b0(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function uM(t,n){return t=S(t),A0(t,n),!1}function A0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function R0(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var m=0,b=0;b<Di.length;b++){var I=Di[b];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(Di[m++]=I)}Di.length=m,u.observe(t)}),A0(t,n))}function fM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?oM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Qh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qh(a),ye(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function hM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[je])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function dM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function C0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function Jh(t){return t.data==="$?"||t.data==="$~"}function $h(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var td=null;function w0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function D0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function mM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function _M(t){_0(function(){_0(function(n){return t(n)})})}function U0(t,n,a){switch(n=il(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function N0(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Be(t,n,s,null,jS,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ye(t)}function ed(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ye(t)}var yi=new Map,L0=new Set;function al(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=Ft.d;Ft.d={f:gM,r:vM,D:xM,C:yM,L:SM,m:MM,X:TM,S:EM,M:bM};function gM(){var t=ga.f(),n=Uc();return t||n}function vM(t){var n=Qe(t);n!==null&&n.tag===5&&n.type==="form"?P_(n):ga.r(t)}var Ir=typeof document>"u"?null:document;function O0(t,n,a){var s=Ir;if(s&&typeof n=="string"&&n){var l=hi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),L0.has(l)||(L0.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Un(n,"link",t),Ze(n),s.head.appendChild(n)))}}function xM(t){ga.D(t),O0("dns-prefetch",t,null)}function yM(t,n){ga.C(t,n),O0("preconnect",t,n)}function SM(t,n,a){ga.L(t,n,a);var s=Ir;if(s&&t&&n){var l='link[rel="preload"][as="'+hi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+hi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+hi(a.imageSizes)+'"]')):l+='[href="'+hi(t)+'"]';var u=l;switch(n){case"style":u=Br(t);break;case"script":u=Fr(t)}if(!(yi.has(u)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(sl(u))||n==="script"&&s.querySelector(rl(u))))){var m=s.createElement("link");Un(m,"link",t),n==="style"&&(m[Ve]=!0,m.onload=m.onerror=function(){Pn(m)}),Ze(m),s.head.appendChild(m)}}}function MM(t,n){ga.m(t,n);var a=Ir;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+hi(s)+'"][href="'+hi(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Fr(t)}if(!yi.has(u)&&(t=P({rel:"modulepreload",href:t},n),yi.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(u)))return}s=a.createElement("link"),Un(s,"link",t),Ze(s),a.head.appendChild(s)}}}function EM(t,n,a){ga.S(t,n,a);var s=Ir;if(s&&t){var l=yn(s).hoistableStyles,u=Br(t);n=n||"default";var m=l.get(u);if(!m){var b={loading:0,preload:null};if(m=s.querySelector(sl(u)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(u))&&nd(t,a);var I=m=s.createElement("link");Ze(I),Un(I,"link",t),I._p=new Promise(function(Z,rt){I.onload=Z,I.onerror=rt}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Bc(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:b},l.set(u,m)}}}function TM(t,n){ga.X(t,n);var a=Ir;if(a&&t){var s=yn(a).hoistableScripts,l=Fr(t),u=s.get(l);u||(u=a.querySelector(rl(l)),u||(t=P({src:t,async:!0},n),(n=yi.get(l))&&id(t,n),u=a.createElement("script"),Ze(u),Un(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function bM(t,n){ga.M(t,n);var a=Ir;if(a&&t){var s=yn(a).hoistableScripts,l=Fr(t),u=s.get(l);u||(u=a.querySelector(rl(l)),u||(t=P({src:t,async:!0,type:"module"},n),(n=yi.get(l))&&id(t,n),u=a.createElement("script"),Ze(u),Un(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function P0(t,n,a,s){var l=(l=L.current)?al(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=yn(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var u=yn(l).hoistableStyles,m=u.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,m),(u=l.querySelector(sl(t)))?u._p||(m.instance=u,m.state.loading=5):(u=yi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,u)),AM(l,t,u,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=yn(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Br(t){return'href="'+hi(t)+'"'}function sl(t){return'link[rel="stylesheet"]['+t+"]"}function z0(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function AM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=Pn.bind(null,n),Un(n,"link",a),Ze(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fr(t){return'[src="'+hi(t)+'"]'}function rl(t){return"script[async]"+t}function I0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+hi(a.href)+'"]');if(s)return n.instance=s,Ze(s),s;var l=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ze(s),Un(s,"style",l),Bc(s,a.precedence,t),n.instance=s;case"stylesheet":l=Br(a.href);var u=t.querySelector(sl(l));if(u)return n.state.loading|=4,n.instance=u,Ze(u),u;s=z0(a),(l=yi.get(l))&&nd(s,l),u=(t.ownerDocument||t).createElement("link"),Ze(u);var m=u;return m._p=new Promise(function(b,I){m.onload=b,m.onerror=I}),Un(u,"link",s),n.state.loading|=4,Bc(u,a.precedence,t),n.instance=u;case"script":return u=Fr(a.src),(l=t.querySelector(rl(u)))?(n.instance=l,Ze(l),l):(s=a,(l=yi.get(u))&&(s=P({},a),id(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ze(l),Un(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Bc(s,a.precedence,t));return n.instance}function Bc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,m=0;m<s.length;m++){var b=s[m];if(b.dataset.precedence===n)u=b;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function id(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Fc=null;function B0(t,n,a){if(Fc===null){var s=new Map,l=Fc=new Map;l.set(a,s)}else l=Fc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[je]||u[Ct]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var m=u.getAttribute(n)||"";m=t+m;var b=s.get(m);b?b.push(u):s.set(m,[u])}}return s}function ad(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function RM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function F0(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function H0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function G0(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function V0(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=G0(n),t.suspenseyImages.push(n)),t=DM.bind(t),n.decode().then(t,t))}function CM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Br(s.href),u=n.querySelector(sl(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ol.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ze(u);return}u=n.ownerDocument||n,s=z0(s),(l=yi.get(l))&&nd(s,l),u=u.createElement("link"),Ze(u);var m=u;m._p=new Promise(function(b,I){m.onload=b,m.onerror=I}),Un(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ol.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Hc=0;function wM(t,n){return t.stylesheets&&t.count===0&&Vc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Hc===0&&(Hc=62500*qS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Hc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function k0(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Vc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ol(){this.count--,k0(this)}function DM(){this.imgCount--,k0(this)}var Gc=null;function Vc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gc=new Map,n.forEach(UM,t),Gc=null,ol.call(t))}function UM(t,n){if(!(n.state.loading&4)){var a=Gc.get(t);if(a)var s=a.get(null);else{a=new Map,Gc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var m=l[u];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),s=m)}s&&a.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),u=a.get(m)||s,u===s&&a.set(null,l),a.set(m,l),this.count++,s=ol.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:lt,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function NM(t,n,a,s,l,u,m,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mo(0),this.hiddenUpdates=Mo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function X0(t,n,a,s,l,u,m,b,I,Z,rt,mt){return t=new NM(t,n,a,m,I,Z,rt,mt,b),n=1,u===!0&&(n|=24),u=qn(3,null,null,n),t.current=u,u.stateNode=t,n=xf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Ef(u),t}function j0(t){return t?(t=hr,t):hr}function Y0(t,n,a,s,l,u){l=j0(l),s.context===null?s.context=l:s.pendingContext=l,s=Fa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Ha(t,s,n),a!==null&&(Qn(a,t,n),Bo(a,t,n))}function q0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function sd(t,n){q0(t,n),(t=t.alternate)&&q0(t,n)}function W0(t){if(t.tag===13||t.tag===31){var n=ys(t,67108864);n!==null&&Qn(n,t,67108864),sd(t,67108864)}}function Z0(t){if(t.tag===13||t.tag===31){var n=li();n=ct(n);var a=ys(t,n);a!==null&&Qn(a,t,n),sd(t,n)}}var Gr=!0;function LM(t,n,a,s){var l=At.T;At.T=null;var u=Ft.p;try{Ft.p=2,rd(t,n,a,s)}finally{Ft.p=u,At.T=l}}function OM(t,n,a,s){var l=At.T;At.T=null;var u=Ft.p;try{Ft.p=8,rd(t,n,a,s)}finally{Ft.p=u,At.T=l}}function rd(t,n,a,s){if(Gr){var l=od(s);if(l===null)Gh(t,n,s,kc,a),Q0(t,s);else if(zM(l,t,n,a,s))s.stopPropagation();else if(Q0(t,s),n&4&&-1<PM.indexOf(t)){for(;l!==null;){var u=Qe(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var m=Bi(u.pendingLanes);if(m!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;m;){var I=1<<31-On(m);b.entanglements[1]|=I,m&=~I}Zi(u),(Oe&6)===0&&(Cc=V()+500,tl(0))}}break;case 31:case 13:b=ys(u,2),b!==null&&Qn(b,u,2),Uc(),sd(u,2)}if(u=od(s),u===null&&Gh(t,n,s,kc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else Gh(t,n,s,null,a)}}function od(t){return t=ju(t),ld(t)}var kc=null;function ld(t){if(kc=null,t=Zt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return kc=t,null}function K0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(It()){case ht:return 2;case xt:return 8;case Ht:case Gt:return 32;case ce:return 268435456;default:return 32}default:return 32}}var cd=!1,Ja=null,$a=null,ts=null,ll=new Map,cl=new Map,es=[],PM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Q0(t,n){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":ll.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function ul(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Qe(n),n!==null&&W0(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function zM(t,n,a,s,l){switch(n){case"focusin":return Ja=ul(Ja,t,n,a,s,l),!0;case"dragenter":return $a=ul($a,t,n,a,s,l),!0;case"mouseover":return ts=ul(ts,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return ll.set(u,ul(ll.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,cl.set(u,ul(cl.get(u)||null,t,n,a,s,l)),!0}return!1}function J0(t){var n=Zt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Et(t.priority,function(){Z0(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Et(t.priority,function(){Z0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=od(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Xu=s,a.target.dispatchEvent(s),Xu=null}else return n=Qe(a),n!==null&&W0(n),t.blockedOn=a,!1;n.shift()}return!0}function $0(t,n,a){Xc(t)&&a.delete(n)}function IM(){cd=!1,Ja!==null&&Xc(Ja)&&(Ja=null),$a!==null&&Xc($a)&&($a=null),ts!==null&&Xc(ts)&&(ts=null),ll.forEach($0),cl.forEach($0)}function jc(t,n){t.blockedOn===n&&(t.blockedOn=null,cd||(cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,IM)))}var Yc=null;function tv(t){Yc!==t&&(Yc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yc===t&&(Yc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ld(s||a)===null)continue;break}var u=Qe(a);u!==null&&(t.splice(n,3),n-=3,Xf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Vr(t){function n(I){return jc(I,t)}Ja!==null&&jc(Ja,t),$a!==null&&jc($a,t),ts!==null&&jc(ts,t),ll.forEach(n),cl.forEach(n);for(var a=0;a<es.length;a++){var s=es[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<es.length&&(a=es[0],a.blockedOn===null);)J0(a),a.blockedOn===null&&es.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],m=l[Pt]||null;if(typeof u=="function")m||tv(a);else if(m){var b=null;if(u&&u.hasAttribute("formAction")){if(l=u,m=u[Pt]||null)b=m.formAction;else if(ld(l)!==null)continue}else b=m.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),tv(a)}}}function ev(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ud(t){this._internalRoot=t}qc.prototype.render=ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();Y0(a,s,t,n,null,null)},qc.prototype.unmount=ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Y0(t.current,2,null,t,null,null),Uc(),n[ne]=null}};function qc(t){this._internalRoot=t}qc.prototype.unstable_scheduleHydration=function(t){if(t){var n=et();t={blockedOn:null,target:t,priority:n};for(var a=0;a<es.length&&n!==0&&n<es[a].priority;a++);es.splice(a,0,t),a===0&&J0(t)}};var nv=e.version;if(nv!=="19.3.1")throw Error(r(527,nv,"19.3.1"));Ft.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var BM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{Re=Wc.inject(BM),We=Wc}catch{}}return hl.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=j_,u=Y_,m=q_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=X0(t,1,!1,null,null,a,s,null,l,u,m,ev),t[ne]=n.current,Hh(t),new ud(n)},hl.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=j_,m=Y_,b=q_,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=X0(t,1,!0,n,a??null,s,l,I,u,m,b,ev),n.context=j0(null),a=n.current,s=li(),s=ct(s),l=Fa(s),l.callback=null,Ha(a,l,s),a=s,n.current.lanes=a,gs(n,a),Zi(n),t[ne]=n.current,Hh(t),new qc(n)},hl.version="19.3.1",hl}var hv;function ZM(){if(hv)return dd.exports;hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dd.exports=WM(),dd.exports}var KM=ZM();const QM=Ex(KM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Tx=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $M={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=Qt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:c="",children:f,iconNode:h,...d},p)=>Qt.createElement("svg",{ref:p,...$M,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:Tx("lucide",c),...d},[...h.map(([g,v])=>Qt.createElement(g,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ii=(o,e)=>{const i=Qt.forwardRef(({className:r,...c},f)=>Qt.createElement(tE,{ref:f,iconNode:e,className:Tx(`lucide-${JM(o)}`,r),...c}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],nE=Ii("Activity",eE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],aE=Ii("ChevronDown",iE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],rE=Ii("ChevronUp",sE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],lE=Ii("CircleHelp",oE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],dv=Ii("Download",cE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],fE=Ii("Maximize2",uE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],dE=Ii("Pause",hE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],mE=Ii("Play",pE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],gE=Ii("RefreshCw",_E);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],xE=Ii("Server",vE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],SE=Ii("SkipForward",yE),ME="";function pv(){var e;const o=((e=localStorage.getItem("agv_twin_api_base"))==null?void 0:e.trim())||"";return o?o.replace(/\/+$/,""):ME.replace(/\/+$/,"")}function EE(o){const e=o.trim().replace(/\/+$/,"");return e?localStorage.setItem("agv_twin_api_base",e):localStorage.removeItem("agv_twin_api_base"),e}async function Ml(o,e,i){if(!o)throw new Error("No live backend API URL configured.");const r=await fetch(`${o}${e}`,{...i,headers:{"Content-Type":"application/json",...(i==null?void 0:i.headers)||{}}});if(!r.ok){const c=await r.text();throw new Error(`HTTP ${r.status}: ${c}`)}return r.json()}async function TE(){const o=await fetch("./replay/index.json");if(!o.ok)throw new Error(`Failed to load replay index (${o.status})`);return o.json()}async function mv(o,e=!1){const r=await fetch(`./replay/${o}${e?"_blocked":""}.json`);if(!r.ok)throw new Error(`Failed to load replay for ${o} (${r.status})`);return r.json()}function bE(o,e){if(e==="json")return JSON.stringify({exported_at:new Date().toISOString(),...o},null,2);const r=["agv_id,segment_id,type,start_v,end_v,speed_mps,start_step,end_step,time_s,energy_J,cum_time_s,cum_energy_J"];for(const c of o.routes)for(const f of c.segments)r.push([f.agv_id,f.segment_id,f.segment_type,`"[${f.start_vertex.join(",")}]"`,`"[${f.end_vertex.join(",")}]"`,f.speed_mps??"",f.start_step,f.end_step,f.segment_total_time_s.toFixed(4),f.segment_total_energy_J.toFixed(4),f.cumulative_time_s.toFixed(4),f.cumulative_energy_J.toFixed(4)].join(","));return r.join(`
`)}async function AE(o){return Ml(o,"/health")}async function RE(o){return Ml(o,"/api/v1/scenarios")}async function _v(o,e){return Ml(o,"/api/v1/simulations",{method:"POST",body:JSON.stringify(e)})}async function CE(o,e,i,r,c){return Ml(o,`/api/v1/simulations/${e}/block-edge`,{method:"POST",body:JSON.stringify({u:i,v:r,block_step:c})})}async function wE(o,e){return Ml(o,`/api/v1/simulations/${e}/unblock-edge`,{method:"POST"})}async function DE(o,e,i){const r=await fetch(`${o}/api/v1/simulations/${e}/export?format=${i}`);if(!r.ok)throw new Error(`Export failed: ${r.status}`);return r.text()}const gv=["#38bdf8","#fb923c","#34d399","#f472b6","#a78bfa","#facc15","#2dd4bf","#f87171","#60a5fa","#c084fc"];function Ks(o){return gv[o%gv.length]}const dl={0:0,1:Math.PI/2,2:Math.PI,3:-Math.PI/2};function bx(o,e){const i=o.waypoints;if(!i.length)return{agvId:o.agv_id,x:o.start[0],y:o.start[1],headingRad:dl[o.initial_heading]??0,waiting:!1,arrived:!1};const r=i[i.length-1];if(e>=r.step)return{agvId:o.agv_id,x:r.x,y:r.y,headingRad:dl[r.heading]??0,waiting:!1,arrived:!0};if(e<=i[0].step)return{agvId:o.agv_id,x:i[0].x,y:i[0].y,headingRad:dl[i[0].heading]??0,waiting:!1,arrived:!1};for(let c=0;c<i.length-1;c++){const f=i[c],h=i[c+1];if(e>=f.step&&e<=h.step){const d=h.step>f.step?(e-f.step)/(h.step-f.step):0,p=f.x===h.x&&f.y===h.y;return{agvId:o.agv_id,x:f.x+(h.x-f.x)*d,y:f.y+(h.y-f.y)*d,headingRad:dl[h.heading]??0,waiting:p,arrived:!1}}}return{agvId:o.agv_id,x:r.x,y:r.y,headingRad:dl[r.heading]??0,waiting:!1,arrived:!0}}function vv(o,e){return Math.abs(o.x-e.x)<(o.w+e.w)*.52&&Math.abs(o.y-e.y)<(o.h+e.h)*.55}function Ax(o,e,i,r,c){if(r==="clean")return[];const f=[],h=.88,d=.36;e.forEach((M,A)=>{const C=(M.u[0]+M.v[0])/2,S=(M.u[1]+M.v[1])/2;f.push({id:`blk_${A}`,agvId:-1,color:"#ef4444",line1:"BLOCKED",line2:`STEP ${M.block_step}`,anchorX:C,anchorY:S,x:C,y:S,w:.78,h:.34,kind:"blocked"})});const p=c!==null?c:o.length>3?0:null,g=p!==null?o.filter(M=>M.agv_id===p):o;for(const M of g){const A=Ks(M.agv_id);if(r==="summary"){f.push({id:`tot_${M.agv_id}`,agvId:M.agv_id,color:A,line1:`AGV-${M.agv_id} TIME: ${M.elapsed_time_s.toFixed(1)} s`,line2:`ENERGY: ${M.total_energy_J.toFixed(1)} J`,anchorX:M.goal[0],anchorY:M.goal[1],x:M.goal[0]+.15,y:M.goal[1]+.38,w:1.05,h:d,kind:"total"});let C=0;for(const S of M.segments)S.segment_type==="turn"&&C<2&&(C++,f.push({id:S.segment_id,agvId:M.agv_id,color:A,line1:`TIME: ${S.segment_total_time_s.toFixed(1)} s`,line2:`ENERGY: ${S.segment_total_energy_J.toFixed(1)} J`,anchorX:S.start_vertex[0],anchorY:S.start_vertex[1],x:S.start_vertex[0],y:S.start_vertex[1]-.34,w:h,h:d,kind:"turn"}))}else for(const C of M.segments){const S=(C.start_vertex[0]+C.end_vertex[0])/2,x=(C.start_vertex[1]+C.end_vertex[1])/2,O=C.segment_type==="wait"?"WAIT ":C.segment_type==="turn"?"TURN ":"";f.push({id:C.segment_id,agvId:M.agv_id,color:A,line1:`${O}TIME: ${C.segment_total_time_s.toFixed(1)} s`,line2:`ENERGY: ${C.segment_total_energy_J.toFixed(1)} J`,anchorX:S,anchorY:x,x:S,y:x+(C.segment_type==="wait"?-.32:.24),w:h,h:d,kind:C.segment_type==="wait"?"wait":C.segment_type==="turn"?"turn":"segment"})}}const v=[],_=i.map(M=>({x:M[0],y:M[1],w:.72,h:.72})),y=[[0,0],[0,.35],[0,-.35],[.55,0],[-.55,0],[.55,.38],[-.55,.38],[.55,-.38],[-.55,-.38],[0,.72],[0,-.72],[.95,0],[-.95,0]];for(const M of f){let A=M.x,C=M.y;for(const[S,x]of y){const O={x:M.x+S,y:M.y+x,w:M.w,h:M.h},w=v.some(j=>vv(O,j)),U=_.some(j=>vv(O,j));if(!w&&!U){A=O.x,C=O.y;break}}v.push({...M,x:A,y:C})}return v}const In=74,Zc=54,UE=({width:o,height:e,blockedCells:i,blockedEdges:r,routes:c,playbackStep:f,annotationMode:h,showGrid:d,showRoutes:p,showReservations:g,selectedAgv:v,onSelectAgv:_,onToggleEdgeBlock:y})=>{const[M,A]=Qt.useState(1),[C,S]=Qt.useState({x:0,y:0}),x=Qt.useRef(null),O=o*In+Zc*2,w=e*In+Zc*2,U=(E,T)=>[Zc+E*In+In*.5,Zc+(e-1-T)*In+In*.5],j=Qt.useMemo(()=>new Set(i.map(([E,T])=>`${E},${T}`)),[i]),B=Qt.useMemo(()=>Ax(c,r,i,h,v),[c,r,i,h,v]),P=Qt.useMemo(()=>{if(!g)return[];const E=Math.floor(f),T=[];for(const z of c)for(const W of z.segments)E>=W.start_step&&E<=W.end_step&&T.push({x:W.end_vertex[0],y:W.end_vertex[1],color:Ks(z.agv_id)});return T},[c,f,g]),H=Qt.useMemo(()=>{const E=[];for(let T=0;T<o;T++)for(let z=0;z<e;z++)j.has(`${T},${z}`)||(T+1<o&&!j.has(`${T+1},${z}`)&&E.push({u:[T,z],v:[T+1,z]}),z+1<e&&!j.has(`${T},${z+1}`)&&E.push({u:[T,z],v:[T,z+1]}));return E},[o,e,j]);return F.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",background:"#0d1526"},children:[F.jsxs("div",{style:{position:"absolute",top:8,right:8,zIndex:10,display:"flex",gap:4},children:[F.jsx("button",{className:"twin-btn",onClick:()=>A(E=>Math.min(2.5,E+.2)),children:"+"}),F.jsx("button",{className:"twin-btn",onClick:()=>A(E=>Math.max(.5,E-.2)),children:"-"}),F.jsx("button",{className:"twin-btn",onClick:()=>{A(1),S({x:0,y:0})},children:"Fit"})]}),F.jsx("svg",{viewBox:`0 0 ${O} ${w}`,style:{width:"100%",height:"100%",cursor:x.current?"grabbing":"grab"},onWheel:E=>{E.preventDefault(),A(T=>Math.min(2.5,Math.max(.5,T-E.deltaY*.001)))},onMouseDown:E=>{x.current={x:E.clientX-C.x,y:E.clientY-C.y}},onMouseMove:E=>{x.current&&S({x:E.clientX-x.current.x,y:E.clientY-x.current.y})},onMouseUp:()=>{x.current=null},onMouseLeave:()=>{x.current=null},children:F.jsxs("g",{transform:`translate(${C.x}, ${C.y}) scale(${M})`,children:[Array.from({length:o}).map((E,T)=>Array.from({length:e}).map((z,W)=>{const[tt,ft]=U(T,W),lt=j.has(`${T},${W}`);return F.jsxs("g",{children:[F.jsx("rect",{x:tt-In*.48,y:ft-In*.48,width:In*.96,height:In*.96,rx:6,fill:lt?"#2b364d":"#152036",stroke:d?"#263858":"none",strokeWidth:1}),lt&&F.jsx("text",{x:tt,y:ft+4,textAnchor:"middle",fontSize:10,fill:"#94a3b8",fontWeight:700,children:"SHELF"})]},`c_${T}_${W}`)})),H.map((E,T)=>{const[z,W]=U(E.u[0],E.u[1]),[tt,ft]=U(E.v[0],E.v[1]),lt=r.some(X=>X.u[0]===E.u[0]&&X.u[1]===E.u[1]&&X.v[0]===E.v[0]&&X.v[1]===E.v[1]||X.v[0]===E.u[0]&&X.v[1]===E.u[1]&&X.u[0]===E.v[0]&&X.u[1]===E.v[1]);return F.jsx("line",{x1:z,y1:W,x2:tt,y2:ft,stroke:lt?"#ef4444":"#223352",strokeWidth:lt?6:10,strokeOpacity:lt?.95:.25,strokeDasharray:lt?"6,4":void 0,style:{cursor:"pointer"},onClick:X=>{X.stopPropagation(),y(E.u,E.v)}},`e_${T}`)}),P.map((E,T)=>{const[z,W]=U(E.x,E.y);return F.jsx("rect",{x:z-In*.42,y:W-In*.42,width:In*.84,height:In*.84,rx:6,fill:E.color,fillOpacity:.16,stroke:E.color,strokeDasharray:"4,3",strokeWidth:1.5},`res_${T}`)}),p&&c.map(E=>{const T=Ks(E.agv_id),z=v!==null&&v!==E.agv_id;return F.jsxs("g",{opacity:z?.2:.95,children:[E.segments.map(W=>{if(W.segment_type==="wait")return null;const[tt,ft]=U(W.start_vertex[0],W.start_vertex[1]),[lt,X]=U(W.end_vertex[0],W.end_vertex[1]),ot=W.segment_type==="repaired"||W.segment_type==="replanned",$=f>=W.end_step;return F.jsx("line",{x1:tt,y1:ft,x2:lt,y2:X,stroke:T,strokeWidth:$?5:3.2,strokeDasharray:ot?"8,4":$?void 0:"5,4",strokeLinecap:"round"},W.segment_id)}),(()=>{const[W,tt]=U(E.start[0],E.start[1]),[ft,lt]=U(E.goal[0],E.goal[1]);return F.jsxs(F.Fragment,{children:[F.jsx("circle",{cx:W,cy:tt,r:7,fill:"none",stroke:T,strokeWidth:2}),F.jsx("rect",{x:ft-7,y:lt-7,width:14,height:14,rx:2,fill:T,fillOpacity:.28,stroke:T,strokeWidth:2})]})})()]},`rt_${E.agv_id}`)}),c.map(E=>{const T=bx(E,f),[z,W]=U(T.x,T.y),tt=Ks(E.agv_id),ft=-T.headingRad*180/Math.PI;return F.jsxs("g",{transform:`translate(${z}, ${W})`,style:{cursor:"pointer"},onClick:lt=>{lt.stopPropagation(),_(v===E.agv_id?null:E.agv_id)},children:[F.jsxs("g",{transform:`rotate(${ft})`,children:[F.jsx("rect",{x:-16,y:-12,width:32,height:24,rx:5,fill:tt,stroke:"#0b1220",strokeWidth:2}),F.jsx("polygon",{points:"10,-6 19,0 10,6",fill:"#0b1220"})]}),F.jsx("text",{x:0,y:4,textAnchor:"middle",fontSize:10,fontWeight:800,fill:"#0b1220",children:E.agv_id})]},`agv_${E.agv_id}`)}),B.map(E=>{const[T,z]=U(E.x,E.y),[W,tt]=U(E.anchorX,E.anchorY),ft=E.w*In,lt=E.h*In;return F.jsxs("g",{style:{pointerEvents:"none"},children:[(Math.abs(T-W)>4||Math.abs(z-tt)>4)&&F.jsx("line",{x1:W,y1:tt,x2:T,y2:z,stroke:E.color,strokeWidth:1.2,strokeOpacity:.7}),F.jsx("rect",{x:T-ft/2,y:z-lt/2,width:ft,height:lt,rx:4,fill:"#0b1220",fillOpacity:.92,stroke:E.color,strokeWidth:1.5}),F.jsx("text",{x:T,y:z-2,textAnchor:"middle",fontSize:9.5,fontWeight:700,fill:"#f8fafc",children:E.line1}),F.jsx("text",{x:T,y:z+10,textAnchor:"middle",fontSize:9.5,fontWeight:700,fill:"#94a3b8",children:E.line2})]},E.id)})]})})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="174",ro={ROTATE:0,DOLLY:1,PAN:2},io={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},NE=0,xv=1,LE=2,Rx=1,OE=2,Ea=3,ds=0,ti=1,Ta=2,fs=0,oo=1,yv=2,Sv=3,Mv=4,PE=5,Ys=100,zE=101,IE=102,BE=103,FE=104,HE=200,GE=201,VE=202,kE=203,Zd=204,Kd=205,XE=206,jE=207,YE=208,qE=209,WE=210,ZE=211,KE=212,QE=213,JE=214,Qd=0,Jd=1,$d=2,uo=3,tp=4,ep=5,np=6,ip=7,Cx=0,$E=1,tT=2,hs=0,eT=1,nT=2,iT=3,aT=4,sT=5,rT=6,oT=7,wx=300,fo=301,ho=302,ap=303,sp=304,Pu=306,rp=1e3,Ws=1001,op=1002,zi=1003,lT=1004,Kc=1005,Qi=1006,gd=1007,Zs=1008,Ca=1009,Dx=1010,Ux=1011,Sl=1012,Fp=1013,Js=1014,ba=1015,El=1016,Hp=1017,Gp=1018,po=1020,Nx=35902,Lx=1021,Ox=1022,Pi=1023,Px=1024,zx=1025,lo=1026,mo=1027,Ix=1028,Vp=1029,Bx=1030,kp=1031,Xp=1033,Su=33776,Mu=33777,Eu=33778,Tu=33779,lp=35840,cp=35841,up=35842,fp=35843,hp=36196,dp=37492,pp=37496,mp=37808,_p=37809,gp=37810,vp=37811,xp=37812,yp=37813,Sp=37814,Mp=37815,Ep=37816,Tp=37817,bp=37818,Ap=37819,Rp=37820,Cp=37821,bu=36492,wp=36494,Dp=36495,Fx=36283,Up=36284,Np=36285,Lp=36286,cT=3200,uT=3201,Hx=0,fT=1,us="",Mi="srgb",_o="srgb-linear",Cu="linear",He="srgb",kr=7680,Ev=519,hT=512,dT=513,pT=514,Gx=515,mT=516,_T=517,gT=518,vT=519,Tv=35044,bv="300 es",Aa=2e3,wu=2001;class nr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=Math.PI/180,Op=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]).toLowerCase()}function Ee(o,e,i){return Math.max(e,Math.min(i,o))}function xT(o,e){return(o%e+e)%e}function vd(o,e,i){return(1-i)*o+i*e}function pl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const yT={DEG2RAD:Au};class he{constructor(e=0,i=0){he.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*c+e.x,this.y=f*c+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,r,c,f,h,d,p,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,p,g)}set(e,i,r,c,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=c,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],v=r[4],_=r[7],y=r[2],M=r[5],A=r[8],C=c[0],S=c[3],x=c[6],O=c[1],w=c[4],U=c[7],j=c[2],B=c[5],P=c[8];return f[0]=h*C+d*O+p*j,f[3]=h*S+d*w+p*B,f[6]=h*x+d*U+p*P,f[1]=g*C+v*O+_*j,f[4]=g*S+v*w+_*B,f[7]=g*x+v*U+_*P,f[2]=y*C+M*O+A*j,f[5]=y*S+M*w+A*B,f[8]=y*x+M*U+A*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-r*f*v+r*d*p+c*f*g-c*h*p}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],_=v*h-d*g,y=d*p-v*f,M=g*f-h*p,A=i*_+r*y+c*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=_*C,e[1]=(c*g-v*r)*C,e[2]=(d*r-c*h)*C,e[3]=y*C,e[4]=(v*i-c*p)*C,e[5]=(c*f-d*i)*C,e[6]=M*C,e[7]=(r*p-g*i)*C,e[8]=(h*i-r*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-c*g,c*p,-c*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(xd.makeScale(e,i)),this}rotate(e){return this.premultiply(xd.makeRotation(-e)),this}translate(e,i){return this.premultiply(xd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xd=new de;function Vx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Du(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ST(){const o=Du("canvas");return o.style.display="block",o}const Av={};function Xs(o){o in Av||(Av[o]=!0,console.warn(o))}function MT(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function ET(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function TT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Rv=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bT(){const o={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(c.r=Ra(c.r),c.g=Ra(c.g),c.b=Ra(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(c.r=co(c.r),c.g=co(c.g),c.b=co(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===us?Cu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[_o]:{primaries:e,whitePoint:r,transfer:Cu,toXYZ:Rv,fromXYZ:Cv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:r,transfer:He,toXYZ:Rv,fromXYZ:Cv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),o}const Le=bT();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Xr;class AT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=Du("canvas")),Xr.width=e.width,Xr.height=e.height;const r=Xr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Du("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Ra(f[h]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ra(i[r]/255)*255):i[r]=Ra(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let RT=0;class jp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(yd(c[h].image)):f.push(yd(c[h]))}else f=yd(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function yd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?AT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let CT=0;class Yn extends nr{constructor(e=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,r=Ws,c=Ws,f=Qi,h=Zs,d=Pi,p=Ca,g=Yn.DEFAULT_ANISOTROPY,v=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=Tl(),this.name="",this.source=new jp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rp:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case op:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rp:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case op:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=wx;Yn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,c=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*c+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*c+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*c+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const p=e.elements,g=p[0],v=p[4],_=p[8],y=p[1],M=p[5],A=p[9],C=p[2],S=p[6],x=p[10];if(Math.abs(v-y)<.01&&Math.abs(_-C)<.01&&Math.abs(A-S)<.01){if(Math.abs(v+y)<.1&&Math.abs(_+C)<.1&&Math.abs(A+S)<.1&&Math.abs(g+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const w=(g+1)/2,U=(M+1)/2,j=(x+1)/2,B=(v+y)/4,P=(_+C)/4,H=(A+S)/4;return w>U&&w>j?w<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(w),c=B/r,f=P/r):U>j?U<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(U),r=B/c,f=H/c):j<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(j),r=P/f,c=H/f),this.set(r,c,f,i),this}let O=Math.sqrt((S-A)*(S-A)+(_-C)*(_-C)+(y-v)*(y-v));return Math.abs(O)<.001&&(O=1),this.x=(S-A)/O,this.y=(_-C)/O,this.z=(y-v)/O,this.w=Math.acos((g+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this.w=Ee(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this.w=Ee(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wT extends nr{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const c={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Yn(c,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new jp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $s extends wT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class kx extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class DT extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,h,d){let p=r[c+0],g=r[c+1],v=r[c+2],_=r[c+3];const y=f[h+0],M=f[h+1],A=f[h+2],C=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=_;return}if(d===1){e[i+0]=y,e[i+1]=M,e[i+2]=A,e[i+3]=C;return}if(_!==C||p!==y||g!==M||v!==A){let S=1-d;const x=p*y+g*M+v*A+_*C,O=x>=0?1:-1,w=1-x*x;if(w>Number.EPSILON){const j=Math.sqrt(w),B=Math.atan2(j,x*O);S=Math.sin(S*B)/j,d=Math.sin(d*B)/j}const U=d*O;if(p=p*S+y*U,g=g*S+M*U,v=v*S+A*U,_=_*S+C*U,S===1-d){const j=1/Math.sqrt(p*p+g*g+v*v+_*_);p*=j,g*=j,v*=j,_*=j}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,c,f,h){const d=r[c],p=r[c+1],g=r[c+2],v=r[c+3],_=f[h],y=f[h+1],M=f[h+2],A=f[h+3];return e[i]=d*A+v*_+p*M-g*y,e[i+1]=p*A+v*y+g*_-d*M,e[i+2]=g*A+v*M+d*y-p*_,e[i+3]=v*A-d*_-p*y-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),v=d(c/2),_=d(f/2),y=p(r/2),M=p(c/2),A=p(f/2);switch(h){case"XYZ":this._x=y*v*_+g*M*A,this._y=g*M*_-y*v*A,this._z=g*v*A+y*M*_,this._w=g*v*_-y*M*A;break;case"YXZ":this._x=y*v*_+g*M*A,this._y=g*M*_-y*v*A,this._z=g*v*A-y*M*_,this._w=g*v*_+y*M*A;break;case"ZXY":this._x=y*v*_-g*M*A,this._y=g*M*_+y*v*A,this._z=g*v*A+y*M*_,this._w=g*v*_-y*M*A;break;case"ZYX":this._x=y*v*_-g*M*A,this._y=g*M*_+y*v*A,this._z=g*v*A-y*M*_,this._w=g*v*_+y*M*A;break;case"YZX":this._x=y*v*_+g*M*A,this._y=g*M*_+y*v*A,this._z=g*v*A-y*M*_,this._w=g*v*_-y*M*A;break;case"XZY":this._x=y*v*_-g*M*A,this._y=g*M*_-y*v*A,this._z=g*v*A+y*M*_,this._w=g*v*_+y*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],_=i[10],y=r+d+_;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(h-c)*M}else if(r>d&&r>_){const M=2*Math.sqrt(1+r-d-_);this._w=(v-p)/M,this._x=.25*M,this._y=(c+h)/M,this._z=(f+g)/M}else if(d>_){const M=2*Math.sqrt(1+d-r-_);this._w=(f-g)/M,this._x=(c+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+_-r-d);this._w=(h-c)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=r*v+h*d+c*g-f*p,this._y=c*v+h*p+f*d-r*g,this._z=f*v+h*g+r*p-c*d,this._w=h*v-r*d-c*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,c=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+c*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=c,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*c+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),_=Math.sin((1-i)*v)/g,y=Math.sin(i*v)/g;return this._w=h*_+this._w*y,this._x=r*_+this._x*y,this._y=c*_+this._y*y,this._z=f*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,r=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(wv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(wv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*c-d*r),v=2*(d*i-f*c),_=2*(f*r-h*i);return this.x=i+p*g+h*_-d*v,this.y=r+p*v+d*g-f*_,this.z=c+p*_+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ee(this.x,e.x,i.x),this.y=Ee(this.y,e.y,i.y),this.z=Ee(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ee(this.x,e,i),this.y=Ee(this.y,e,i),this.z=Ee(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ee(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=c*p-f*d,this.y=f*h-r*p,this.z=r*d-c*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Ee(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new at,wv=new tr;class bl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ui.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ui.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ui.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ui):Ui.fromBufferAttribute(f,h),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Qc.copy(r.boundingBox)),Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),Jc.subVectors(this.max,ml),jr.subVectors(e.a,ml),Yr.subVectors(e.b,ml),qr.subVectors(e.c,ml),is.subVectors(Yr,jr),as.subVectors(qr,Yr),Bs.subVectors(jr,qr);let i=[0,-is.z,is.y,0,-as.z,as.y,0,-Bs.z,Bs.y,is.z,0,-is.x,as.z,0,-as.x,Bs.z,0,-Bs.x,-is.y,is.x,0,-as.y,as.x,0,-Bs.y,Bs.x,0];return!Md(i,jr,Yr,qr,Jc)||(i=[1,0,0,0,1,0,0,0,1],!Md(i,jr,Yr,qr,Jc))?!1:($c.crossVectors(is,as),i=[$c.x,$c.y,$c.z],Md(i,jr,Yr,qr,Jc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new at,new at,new at,new at,new at,new at,new at,new at],Ui=new at,Qc=new bl,jr=new at,Yr=new at,qr=new at,is=new at,as=new at,Bs=new at,ml=new at,Jc=new at,$c=new at,Fs=new at;function Md(o,e,i,r,c){for(let f=0,h=o.length-3;f<=h;f+=3){Fs.fromArray(o,f);const d=c.x*Math.abs(Fs.x)+c.y*Math.abs(Fs.y)+c.z*Math.abs(Fs.z),p=e.dot(Fs),g=i.dot(Fs),v=r.dot(Fs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const UT=new bl,_l=new at,Ed=new at;class zu{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):UT.setFromPoints(e).getCenter(r);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_l.subVectors(e,this.center);const i=_l.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(_l,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_l.copy(e.center).add(Ed)),this.expandByPoint(_l.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xa=new at,Td=new at,tu=new at,ss=new at,bd=new at,eu=new at,Ad=new at;class Yp{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){Td.copy(e).add(i).multiplyScalar(.5),tu.copy(i).sub(e).normalize(),ss.copy(this.origin).sub(Td);const f=e.distanceTo(i)*.5,h=-this.direction.dot(tu),d=ss.dot(this.direction),p=-ss.dot(tu),g=ss.lengthSq(),v=Math.abs(1-h*h);let _,y,M,A;if(v>0)if(_=h*p-d,y=h*d-p,A=f*v,_>=0)if(y>=-A)if(y<=A){const C=1/v;_*=C,y*=C,M=_*(_+h*y+2*d)+y*(h*_+y+2*p)+g}else y=f,_=Math.max(0,-(h*y+d)),M=-_*_+y*(y+2*p)+g;else y=-f,_=Math.max(0,-(h*y+d)),M=-_*_+y*(y+2*p)+g;else y<=-A?(_=Math.max(0,-(-h*f+d)),y=_>0?-f:Math.min(Math.max(-f,-p),f),M=-_*_+y*(y+2*p)+g):y<=A?(_=0,y=Math.min(Math.max(-f,-p),f),M=y*(y+2*p)+g):(_=Math.max(0,-(h*f+d)),y=_>0?f:Math.min(Math.max(-f,-p),f),M=-_*_+y*(y+2*p)+g);else y=h>0?-f:f,_=Math.max(0,-(h*y+d)),M=-_*_+y*(y+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),c&&c.copy(Td).addScaledVector(tu,y),M}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const r=xa.dot(this.direction),c=xa.dot(xa)-r*r,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,y=this.origin;return g>=0?(r=(e.min.x-y.x)*g,c=(e.max.x-y.x)*g):(r=(e.max.x-y.x)*g,c=(e.min.x-y.x)*g),v>=0?(f=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||f>c||((f>r||isNaN(r))&&(r=f),(h<c||isNaN(c))&&(c=h),_>=0?(d=(e.min.z-y.z)*_,p=(e.max.z-y.z)*_):(d=(e.max.z-y.z)*_,p=(e.min.z-y.z)*_),r>p||d>c)||((d>r||r!==r)&&(r=d),(p<c||c!==c)&&(c=p),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,r,c,f){bd.subVectors(i,e),eu.subVectors(r,e),Ad.crossVectors(bd,eu);let h=this.direction.dot(Ad),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ss.subVectors(this.origin,e);const p=d*this.direction.dot(eu.crossVectors(ss,eu));if(p<0)return null;const g=d*this.direction.dot(bd.cross(ss));if(g<0||p+g>h)return null;const v=-d*ss.dot(Ad);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(e,i,r,c,f,h,d,p,g,v,_,y,M,A,C,S){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,p,g,v,_,y,M,A,C,S)}set(e,i,r,c,f,h,d,p,g,v,_,y,M,A,C,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=c,x[1]=f,x[5]=h,x[9]=d,x[13]=p,x[2]=g,x[6]=v,x[10]=_,x[14]=y,x[3]=M,x[7]=A,x[11]=C,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/Wr.setFromMatrixColumn(e,0).length(),f=1/Wr.setFromMatrixColumn(e,1).length(),h=1/Wr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(c),g=Math.sin(c),v=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const y=h*v,M=h*_,A=d*v,C=d*_;i[0]=p*v,i[4]=-p*_,i[8]=g,i[1]=M+A*g,i[5]=y-C*g,i[9]=-d*p,i[2]=C-y*g,i[6]=A+M*g,i[10]=h*p}else if(e.order==="YXZ"){const y=p*v,M=p*_,A=g*v,C=g*_;i[0]=y+C*d,i[4]=A*d-M,i[8]=h*g,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=M*d-A,i[6]=C+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*v,M=p*_,A=g*v,C=g*_;i[0]=y-C*d,i[4]=-h*_,i[8]=A+M*d,i[1]=M+A*d,i[5]=h*v,i[9]=C-y*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*v,M=h*_,A=d*v,C=d*_;i[0]=p*v,i[4]=A*g-M,i[8]=y*g+C,i[1]=p*_,i[5]=C*g+y,i[9]=M*g-A,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,M=h*g,A=d*p,C=d*g;i[0]=p*v,i[4]=C-y*_,i[8]=A*_+M,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*_+A,i[10]=y-C*_}else if(e.order==="XZY"){const y=h*p,M=h*g,A=d*p,C=d*g;i[0]=p*v,i[4]=-_,i[8]=g*v,i[1]=y*_+C,i[5]=h*v,i[9]=M*_-A,i[2]=A*_-M,i[6]=d*v,i[10]=C*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(NT,e,LT)}lookAt(e,i,r){const c=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),rs.crossVectors(r,ui),rs.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),rs.crossVectors(r,ui)),rs.normalize(),nu.crossVectors(ui,rs),c[0]=rs.x,c[4]=nu.x,c[8]=ui.x,c[1]=rs.y,c[5]=nu.y,c[9]=ui.y,c[2]=rs.z,c[6]=nu.z,c[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],v=r[1],_=r[5],y=r[9],M=r[13],A=r[2],C=r[6],S=r[10],x=r[14],O=r[3],w=r[7],U=r[11],j=r[15],B=c[0],P=c[4],H=c[8],E=c[12],T=c[1],z=c[5],W=c[9],tt=c[13],ft=c[2],lt=c[6],X=c[10],ot=c[14],$=c[3],yt=c[7],Mt=c[11],Vt=c[15];return f[0]=h*B+d*T+p*ft+g*$,f[4]=h*P+d*z+p*lt+g*yt,f[8]=h*H+d*W+p*X+g*Mt,f[12]=h*E+d*tt+p*ot+g*Vt,f[1]=v*B+_*T+y*ft+M*$,f[5]=v*P+_*z+y*lt+M*yt,f[9]=v*H+_*W+y*X+M*Mt,f[13]=v*E+_*tt+y*ot+M*Vt,f[2]=A*B+C*T+S*ft+x*$,f[6]=A*P+C*z+S*lt+x*yt,f[10]=A*H+C*W+S*X+x*Mt,f[14]=A*E+C*tt+S*ot+x*Vt,f[3]=O*B+w*T+U*ft+j*$,f[7]=O*P+w*z+U*lt+j*yt,f[11]=O*H+w*W+U*X+j*Mt,f[15]=O*E+w*tt+U*ot+j*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],_=e[6],y=e[10],M=e[14],A=e[3],C=e[7],S=e[11],x=e[15];return A*(+f*p*_-c*g*_-f*d*y+r*g*y+c*d*M-r*p*M)+C*(+i*p*M-i*g*y+f*h*y-c*h*M+c*g*v-f*p*v)+S*(+i*g*_-i*d*M-f*h*_+r*h*M+f*d*v-r*g*v)+x*(-c*d*v-i*p*_+i*d*y+c*h*_-r*h*y+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],_=e[9],y=e[10],M=e[11],A=e[12],C=e[13],S=e[14],x=e[15],O=_*S*g-C*y*g+C*p*M-d*S*M-_*p*x+d*y*x,w=A*y*g-v*S*g-A*p*M+h*S*M+v*p*x-h*y*x,U=v*C*g-A*_*g+A*d*M-h*C*M-v*d*x+h*_*x,j=A*_*p-v*C*p-A*d*y+h*C*y+v*d*S-h*_*S,B=i*O+r*w+c*U+f*j;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/B;return e[0]=O*P,e[1]=(C*y*f-_*S*f-C*c*M+r*S*M+_*c*x-r*y*x)*P,e[2]=(d*S*f-C*p*f+C*c*g-r*S*g-d*c*x+r*p*x)*P,e[3]=(_*p*f-d*y*f-_*c*g+r*y*g+d*c*M-r*p*M)*P,e[4]=w*P,e[5]=(v*S*f-A*y*f+A*c*M-i*S*M-v*c*x+i*y*x)*P,e[6]=(A*p*f-h*S*f-A*c*g+i*S*g+h*c*x-i*p*x)*P,e[7]=(h*y*f-v*p*f+v*c*g-i*y*g-h*c*M+i*p*M)*P,e[8]=U*P,e[9]=(A*_*f-v*C*f-A*r*M+i*C*M+v*r*x-i*_*x)*P,e[10]=(h*C*f-A*d*f+A*r*g-i*C*g-h*r*x+i*d*x)*P,e[11]=(v*d*f-h*_*f-v*r*g+i*_*g+h*r*M-i*d*M)*P,e[12]=j*P,e[13]=(v*C*c-A*_*c+A*r*y-i*C*y-v*r*S+i*_*S)*P,e[14]=(A*d*c-h*C*c-A*r*p+i*C*p+h*r*S-i*d*S)*P,e[15]=(h*_*c-v*d*c+v*r*p-i*_*p-h*r*y+i*d*y)*P,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+r,g*d-c*p,g*p+c*d,0,g*d+c*p,v*d+r,v*p-c*h,0,g*p-c*d,v*p+c*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,h){return this.set(1,r,f,0,e,1,h,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,_=d+d,y=f*g,M=f*v,A=f*_,C=h*v,S=h*_,x=d*_,O=p*g,w=p*v,U=p*_,j=r.x,B=r.y,P=r.z;return c[0]=(1-(C+x))*j,c[1]=(M+U)*j,c[2]=(A-w)*j,c[3]=0,c[4]=(M-U)*B,c[5]=(1-(y+x))*B,c[6]=(S+O)*B,c[7]=0,c[8]=(A+w)*P,c[9]=(S-O)*P,c[10]=(1-(y+C))*P,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=Wr.set(c[0],c[1],c[2]).length();const h=Wr.set(c[4],c[5],c[6]).length(),d=Wr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ni.copy(this);const g=1/f,v=1/h,_=1/d;return Ni.elements[0]*=g,Ni.elements[1]*=g,Ni.elements[2]*=g,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=_,Ni.elements[9]*=_,Ni.elements[10]*=_,i.setFromRotationMatrix(Ni),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,c,f,h,d=Aa){const p=this.elements,g=2*f/(i-e),v=2*f/(r-c),_=(i+e)/(i-e),y=(r+c)/(r-c);let M,A;if(d===Aa)M=-(h+f)/(h-f),A=-2*h*f/(h-f);else if(d===wu)M=-h/(h-f),A=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=A,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,c,f,h,d=Aa){const p=this.elements,g=1/(i-e),v=1/(r-c),_=1/(h-f),y=(i+e)*g,M=(r+c)*v;let A,C;if(d===Aa)A=(h+f)*_,C=-2*_;else if(d===wu)A=f*_,C=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=C,p[14]=-A,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Wr=new at,Ni=new en,NT=new at(0,0,0),LT=new at(1,1,1),rs=new at,nu=new at,ui=new at,Dv=new en,Uv=new tr;class $i{constructor(e=0,i=0,r=0,c=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],p=c[1],g=c[5],v=c[9],_=c[2],y=c[6],M=c[10];switch(i){case"XYZ":this._y=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Ee(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Dv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Uv.setFromEuler(this),this.setFromQuaternion(Uv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Xx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let OT=0;const Nv=new at,Zr=new tr,ya=new en,iu=new at,gl=new at,PT=new at,zT=new tr,Lv=new at(1,0,0),Ov=new at(0,1,0),Pv=new at(0,0,1),zv={type:"added"},IT={type:"removed"},Kr={type:"childadded",child:null},Rd={type:"childremoved",child:null};class Ln extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OT++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new at,i=new $i,r=new tr,c=new at(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new en},normalMatrix:{value:new de}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Lv,e)}rotateY(e){return this.rotateOnAxis(Ov,e)}rotateZ(e){return this.rotateOnAxis(Pv,e)}translateOnAxis(e,i){return Nv.copy(e).applyQuaternion(this.quaternion),this.position.add(Nv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Lv,e)}translateY(e){return this.translateOnAxis(Ov,e)}translateZ(e){return this.translateOnAxis(Pv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?iu.copy(e):iu.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(gl,iu,this.up):ya.lookAt(iu,gl,this.up),this.quaternion.setFromRotationMatrix(ya),c&&(ya.extractRotation(c.matrixWorld),Zr.setFromRotationMatrix(ya),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zv),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(IT),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zv),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,PT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,zT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.visibility=this._visibility,c.active=this._active,c.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.geometryCount=this._geometryCount,c.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:c.boundingSphere.center.toArray(),radius:c.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:c.boundingBox.min.toArray(),max:c.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const _=p[g];f(e.shapes,_)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];c.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),_=h(e.shapes),y=h(e.skeletons),M=h(e.animations),A=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=c,r;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Ln.DEFAULT_UP=new at(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new at,Sa=new at,Cd=new at,Ma=new at,Qr=new at,Jr=new at,Iv=new at,wd=new at,Dd=new at,Ud=new at,Nd=new sn,Ld=new sn,Od=new sn;class Oi{constructor(e=new at,i=new at,r=new at){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Li.subVectors(e,i),c.cross(Li);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Li.subVectors(c,i),Sa.subVectors(r,i),Cd.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(Sa),p=Li.dot(Cd),g=Sa.dot(Sa),v=Sa.dot(Cd),_=h*g-d*d;if(_===0)return f.set(0,0,0),null;const y=1/_,M=(g*p-d*v)*y,A=(h*v-d*p)*y;return f.set(1-M-A,A,M)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,r,c,f,h,d,p){return this.getBarycoord(e,i,r,c,Ma)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ma.x),p.addScaledVector(h,Ma.y),p.addScaledVector(d,Ma.z),p)}static getInterpolatedAttribute(e,i,r,c,f,h){return Nd.setScalar(0),Ld.setScalar(0),Od.setScalar(0),Nd.fromBufferAttribute(e,i),Ld.fromBufferAttribute(e,r),Od.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Nd,f.x),h.addScaledVector(Ld,f.y),h.addScaledVector(Od,f.z),h}static isFrontFacing(e,i,r,c){return Li.subVectors(r,i),Sa.subVectors(e,i),Li.cross(Sa).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Li.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Oi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return Oi.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let h,d;Qr.subVectors(c,r),Jr.subVectors(f,r),wd.subVectors(e,r);const p=Qr.dot(wd),g=Jr.dot(wd);if(p<=0&&g<=0)return i.copy(r);Dd.subVectors(e,c);const v=Qr.dot(Dd),_=Jr.dot(Dd);if(v>=0&&_<=v)return i.copy(c);const y=p*_-v*g;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(Qr,h);Ud.subVectors(e,f);const M=Qr.dot(Ud),A=Jr.dot(Ud);if(A>=0&&M<=A)return i.copy(f);const C=M*g-p*A;if(C<=0&&g>=0&&A<=0)return d=g/(g-A),i.copy(r).addScaledVector(Jr,d);const S=v*A-M*_;if(S<=0&&_-v>=0&&M-A>=0)return Iv.subVectors(f,c),d=(_-v)/(_-v+(M-A)),i.copy(c).addScaledVector(Iv,d);const x=1/(S+C+y);return h=C*x,d=y*x,i.copy(r).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},au={h:0,s:0,l:0};function Pd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class we{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,r,c=Le.workingColorSpace){return this.r=e,this.g=i,this.b=r,Le.toWorkingColorSpace(this,c),this}setHSL(e,i,r,c=Le.workingColorSpace){if(e=xT(e,1),i=Ee(i,0,1),r=Ee(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Pd(h,f,e+1/3),this.g=Pd(h,f,e),this.b=Pd(h,f,e-1/3)}return Le.toWorkingColorSpace(this,c),this}setStyle(e,i=Mi){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Mi){const r=jx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return Le.fromWorkingColorSpace(Fn.copy(this),e),Math.round(Ee(Fn.r*255,0,255))*65536+Math.round(Ee(Fn.g*255,0,255))*256+Math.round(Ee(Fn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Fn.copy(this),i);const r=Fn.r,c=Fn.g,f=Fn.b,h=Math.max(r,c,f),d=Math.min(r,c,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const _=h-d;switch(g=v<=.5?_/(h+d):_/(2-h-d),h){case r:p=(c-f)/_+(c<f?6:0);break;case c:p=(f-r)/_+2;break;case f:p=(r-c)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Fn.copy(this),i),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Mi){Le.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,r=Fn.g,c=Fn.b;return e!==Mi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(os),this.setHSL(os.h+e,os.s+i,os.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(os),e.getHSL(au);const r=vd(os.h,au.h,i),c=vd(os.s,au.s,i),f=vd(os.l,au.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new we;we.NAMES=jx;let BT=0;class vo extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BT++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=oo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Kd,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ev,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(r.blending=this.blending),this.side!==ds&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Zd&&(r.blendSrc=this.blendSrc),this.blendDst!==Kd&&(r.blendDst=this.blendDst),this.blendEquation!==Ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ev&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=c(e.textures),h=c(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Uu extends vo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Cx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new at,su=new he;let FT=0;class Ji{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:FT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=Tv,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)su.fromBufferAttribute(this,i),su.applyMatrix3(e),this.setXY(i,su.x,su.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=pl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=pl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=pl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=pl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=pl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tv&&(e.usage=this.usage),e}}class Yx extends Ji{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class qx extends Ji{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class ei extends Ji{constructor(e,i,r){super(new Float32Array(e),i,r)}}let HT=0;const Si=new en,zd=new Ln,$r=new at,fi=new bl,vl=new bl,Tn=new at;class Ti extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HT++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vx(e)?qx:Yx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new de().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,i,r){return Si.makeTranslation(e,i,r),this.applyMatrix4(Si),this}scale(e,i,r){return Si.makeScale(e,i,r),this.applyMatrix4(Si),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ei(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];vl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(fi.min,vl.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,vl.max),fi.expandByPoint(Tn)):(fi.expandByPoint(vl.min),fi.expandByPoint(vl.max))}fi.getCenter(r);let c=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)Tn.fromBufferAttribute(d,g),p&&($r.fromBufferAttribute(e,g),Tn.add($r)),c=Math.max(c,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ji(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<r.count;H++)d[H]=new at,p[H]=new at;const g=new at,v=new at,_=new at,y=new he,M=new he,A=new he,C=new at,S=new at;function x(H,E,T){g.fromBufferAttribute(r,H),v.fromBufferAttribute(r,E),_.fromBufferAttribute(r,T),y.fromBufferAttribute(f,H),M.fromBufferAttribute(f,E),A.fromBufferAttribute(f,T),v.sub(g),_.sub(g),M.sub(y),A.sub(y);const z=1/(M.x*A.y-A.x*M.y);isFinite(z)&&(C.copy(v).multiplyScalar(A.y).addScaledVector(_,-M.y).multiplyScalar(z),S.copy(_).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(z),d[H].add(C),d[E].add(C),d[T].add(C),p[H].add(S),p[E].add(S),p[T].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let H=0,E=O.length;H<E;++H){const T=O[H],z=T.start,W=T.count;for(let tt=z,ft=z+W;tt<ft;tt+=3)x(e.getX(tt+0),e.getX(tt+1),e.getX(tt+2))}const w=new at,U=new at,j=new at,B=new at;function P(H){j.fromBufferAttribute(c,H),B.copy(j);const E=d[H];w.copy(E),w.sub(j.multiplyScalar(j.dot(E))).normalize(),U.crossVectors(B,E);const z=U.dot(p[H])<0?-1:1;h.setXYZW(H,w.x,w.y,w.z,z)}for(let H=0,E=O.length;H<E;++H){const T=O[H],z=T.start,W=T.count;for(let tt=z,ft=z+W;tt<ft;tt+=3)P(e.getX(tt+0)),P(e.getX(tt+1)),P(e.getX(tt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ji(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const c=new at,f=new at,h=new at,d=new at,p=new at,g=new at,v=new at,_=new at;if(e)for(let y=0,M=e.count;y<M;y+=3){const A=e.getX(y+0),C=e.getX(y+1),S=e.getX(y+2);c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),v.subVectors(h,f),_.subVectors(c,f),v.cross(_),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,S),d.add(v),p.add(v),g.add(v),r.setXYZ(A,d.x,d.y,d.z),r.setXYZ(C,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let y=0,M=i.count;y<M;y+=3)c.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,f),_.subVectors(c,f),v.cross(_),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,_=d.normalized,y=new g.constructor(p.length*v);let M=0,A=0;for(let C=0,S=p.length;C<S;C++){d.isInterleavedBufferAttribute?M=p[C]*d.data.stride+d.offset:M=p[C]*v;for(let x=0;x<v;x++)y[A++]=g[M++]}return new Ji(y,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ti,r=this.index.array,c=this.attributes;for(const d in c){const p=c[d],g=e(p,r);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,_=g.length;v<_;v++){const y=g[v],M=e(y,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const c={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let _=0,y=g.length;_<y;_++){const M=g[_];v.push(M.toJSON(e.data))}v.length>0&&(c[p]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const c=e.attributes;for(const g in c){const v=c[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],_=f[g];for(let y=0,M=_.length;y<M;y++)v.push(_[y].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const _=h[g];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bv=new en,Hs=new Yp,ru=new zu,Fv=new at,ou=new at,lu=new at,cu=new at,Id=new at,uu=new at,Hv=new at,fu=new at;class jn extends Ln{constructor(e=new Ti,i=new Uu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){uu.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],_=f[p];v!==0&&(Id.fromBufferAttribute(_,e),h?uu.addScaledVector(Id,v):uu.addScaledVector(Id.sub(i),v))}i.add(uu)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ru.copy(r.boundingSphere),ru.applyMatrix4(f),Hs.copy(e.ray).recast(e.near),!(ru.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ru,Fv)===null||Hs.origin.distanceToSquared(Fv)>(e.far-e.near)**2))&&(Bv.copy(f).invert(),Hs.copy(e.ray).applyMatrix4(Bv),!(r.boundingBox!==null&&Hs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Hs)))}_computeIntersections(e,i,r){let c;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,_=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,C=y.length;A<C;A++){const S=y[A],x=h[S.materialIndex],O=Math.max(S.start,M.start),w=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let U=O,j=w;U<j;U+=3){const B=d.getX(U),P=d.getX(U+1),H=d.getX(U+2);c=hu(this,x,e,r,g,v,_,B,P,H),c&&(c.faceIndex=Math.floor(U/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const A=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let S=A,x=C;S<x;S+=3){const O=d.getX(S),w=d.getX(S+1),U=d.getX(S+2);c=hu(this,h,e,r,g,v,_,O,w,U),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}else if(p!==void 0)if(Array.isArray(h))for(let A=0,C=y.length;A<C;A++){const S=y[A],x=h[S.materialIndex],O=Math.max(S.start,M.start),w=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=O,j=w;U<j;U+=3){const B=U,P=U+1,H=U+2;c=hu(this,x,e,r,g,v,_,B,P,H),c&&(c.faceIndex=Math.floor(U/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const A=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let S=A,x=C;S<x;S+=3){const O=S,w=S+1,U=S+2;c=hu(this,h,e,r,g,v,_,O,w,U),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}}}function GT(o,e,i,r,c,f,h,d){let p;if(e.side===ti?p=r.intersectTriangle(h,f,c,!0,d):p=r.intersectTriangle(c,f,h,e.side===ds,d),p===null)return null;fu.copy(d),fu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(fu);return g<i.near||g>i.far?null:{distance:g,point:fu.clone(),object:o}}function hu(o,e,i,r,c,f,h,d,p,g){o.getVertexPosition(d,ou),o.getVertexPosition(p,lu),o.getVertexPosition(g,cu);const v=GT(o,e,i,r,ou,lu,cu,Hv);if(v){const _=new at;Oi.getBarycoord(Hv,ou,lu,cu,_),c&&(v.uv=Oi.getInterpolatedAttribute(c,d,p,g,_,new he)),f&&(v.uv1=Oi.getInterpolatedAttribute(f,d,p,g,_,new he)),h&&(v.normal=Oi.getInterpolatedAttribute(h,d,p,g,_,new at),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:g,normal:new at,materialIndex:0};Oi.getNormal(ou,lu,cu,y.normal),v.face=y,v.barycoord=_}return v}class er extends Ti{constructor(e=1,i=1,r=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],_=[];let y=0,M=0;A("z","y","x",-1,-1,r,i,e,h,f,0),A("z","y","x",1,-1,r,i,-e,h,f,1),A("x","z","y",1,1,e,r,i,c,h,2),A("x","z","y",1,-1,e,r,-i,c,h,3),A("x","y","z",1,-1,e,i,r,c,f,4),A("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(p),this.setAttribute("position",new ei(g,3)),this.setAttribute("normal",new ei(v,3)),this.setAttribute("uv",new ei(_,2));function A(C,S,x,O,w,U,j,B,P,H,E){const T=U/P,z=j/H,W=U/2,tt=j/2,ft=B/2,lt=P+1,X=H+1;let ot=0,$=0;const yt=new at;for(let Mt=0;Mt<X;Mt++){const Vt=Mt*z-tt;for(let ie=0;ie<lt;ie++){const _e=ie*T-W;yt[C]=_e*O,yt[S]=Vt*w,yt[x]=ft,g.push(yt.x,yt.y,yt.z),yt[C]=0,yt[S]=0,yt[x]=B>0?1:-1,v.push(yt.x,yt.y,yt.z),_.push(ie/P),_.push(1-Mt/H),ot+=1}}for(let Mt=0;Mt<H;Mt++)for(let Vt=0;Vt<P;Vt++){const ie=y+Vt+lt*Mt,_e=y+Vt+lt*(Mt+1),N=y+(Vt+1)+lt*(Mt+1),K=y+(Vt+1)+lt*Mt;p.push(ie,_e,K),p.push(_e,N,K),$+=6}d.addGroup(M,$,E),M+=$,y+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const r=go(o[i]);for(const c in r)e[c]=r[c]}return e}function VT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Wx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const kT={clone:go,merge:Xn};var XT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends vo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XT,this.fragmentShader=jT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=VT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?i.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[c]={type:"m4",value:h.toArray()}:i.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Zx extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Aa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new at,Gv=new he,Vv=new he;class Ei extends Zx{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Op*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Op*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,i){return this.getViewBounds(e,Gv,Vv),i.subVectors(Vv,Gv)}setViewOffset(e,i,r,c,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Au*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*c/p,i-=h.offsetY*r/g,c*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class YT extends Ln{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Ei(to,eo,e,i);c.layers=this.layers,this.add(c);const f=new Ei(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new Ei(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new Ei(to,eo,e,i);d.layers=this.layers,this.add(d);const p=new Ei(to,eo,e,i);p.layers=this.layers,this.add(p);const g=new Ei(to,eo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Aa)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===wu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,h),e.setRenderTarget(r,2,c),e.render(i,d),e.setRenderTarget(r,3,c),e.render(i,p),e.setRenderTarget(r,4,c),e.render(i,g),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,c),e.render(i,v),e.setRenderTarget(_,y,M),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class Kx extends Yn{constructor(e,i,r,c,f,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:fo,super(e,i,r,c,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qT extends $s{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new Kx(c,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Qi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},c=new er(5,5,5),f=new ps({name:"CubemapFromEquirect",uniforms:go(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:fs});f.uniforms.tEquirect.value=i;const h=new jn(c,f),d=i.minFilter;return i.minFilter===Zs&&(i.minFilter=Qi),new YT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,c){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,c);e.setRenderTarget(f)}}class ao extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WT={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const C of e.hand.values()){const S=i.getJointPose(C,r),x=this._getHandJoint(g,C);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],y=v.position.distanceTo(_.position),M=.02,A=.005;g.inputState.pinching&&y>M+A?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&y<=M-A&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(WT)))}return d!==null&&(d.visible=c!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ao;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class ZT extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Fd=new at,KT=new at,QT=new de;class cs{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=Fd.subVectors(r,i).cross(KT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Fd),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||QT.getNormalMatrix(e),c=this.coplanarPoint(Fd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new zu,du=new at;class qp{constructor(e=new cs,i=new cs,r=new cs,c=new cs,f=new cs,h=new cs){this.planes=[e,i,r,c,f,h]}set(e,i,r,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Aa){const r=this.planes,c=e.elements,f=c[0],h=c[1],d=c[2],p=c[3],g=c[4],v=c[5],_=c[6],y=c[7],M=c[8],A=c[9],C=c[10],S=c[11],x=c[12],O=c[13],w=c[14],U=c[15];if(r[0].setComponents(p-f,y-g,S-M,U-x).normalize(),r[1].setComponents(p+f,y+g,S+M,U+x).normalize(),r[2].setComponents(p+h,y+v,S+A,U+O).normalize(),r[3].setComponents(p-h,y-v,S-A,U-O).normalize(),r[4].setComponents(p-d,y-_,S-C,U-w).normalize(),i===Aa)r[5].setComponents(p+d,y+_,S+C,U+w).normalize();else if(i===wu)r[5].setComponents(d,_,C,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(du.x=c.normal.x>0?e.max.x:e.min.x,du.y=c.normal.y>0?e.max.y:e.min.y,du.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(du)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nu extends vo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lu=new at,Ou=new at,kv=new en,xl=new Yp,pu=new zu,Hd=new at,Xv=new at;class Pp extends Ln{constructor(e=new Ti,i=new Nu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let c=1,f=i.count;c<f;c++)Lu.fromBufferAttribute(i,c-1),Ou.fromBufferAttribute(i,c),r[c]=r[c-1],r[c]+=Lu.distanceTo(Ou);e.setAttribute("lineDistance",new ei(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),pu.copy(r.boundingSphere),pu.applyMatrix4(c),pu.radius+=f,e.ray.intersectsSphere(pu)===!1)return;kv.copy(c).invert(),xl.copy(e.ray).applyMatrix4(kv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,v=r.index,y=r.attributes.position;if(v!==null){const M=Math.max(0,h.start),A=Math.min(v.count,h.start+h.count);for(let C=M,S=A-1;C<S;C+=g){const x=v.getX(C),O=v.getX(C+1),w=mu(this,e,xl,p,x,O,C);w&&i.push(w)}if(this.isLineLoop){const C=v.getX(A-1),S=v.getX(M),x=mu(this,e,xl,p,C,S,A-1);x&&i.push(x)}}else{const M=Math.max(0,h.start),A=Math.min(y.count,h.start+h.count);for(let C=M,S=A-1;C<S;C+=g){const x=mu(this,e,xl,p,C,C+1,C);x&&i.push(x)}if(this.isLineLoop){const C=mu(this,e,xl,p,A-1,M,A-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function mu(o,e,i,r,c,f,h){const d=o.geometry.attributes.position;if(Lu.fromBufferAttribute(d,c),Ou.fromBufferAttribute(d,f),i.distanceSqToSegment(Lu,Ou,Hd,Xv)>r)return;Hd.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Hd);if(!(g<e.near||g>e.far))return{distance:g,point:Xv.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const jv=new at,Yv=new at;class JT extends Pp{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let c=0,f=i.count;c<f;c+=2)jv.fromBufferAttribute(i,c),Yv.fromBufferAttribute(i,c+1),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+jv.distanceTo(Yv);e.setAttribute("lineDistance",new ei(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $T extends Yn{constructor(e,i,r,c,f,h,d,p,g){super(e,i,r,c,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qx extends Yn{constructor(e,i,r,c,f,h,d,p,g,v=lo){if(v!==lo&&v!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===lo&&(r=Js),r===void 0&&v===mo&&(r=po),super(null,c,f,h,d,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:zi,this.minFilter=p!==void 0?p:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Wp extends Ti{constructor(e=1,i=1,r=1,c=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const g=this;c=Math.floor(c),f=Math.floor(f);const v=[],_=[],y=[],M=[];let A=0;const C=[],S=r/2;let x=0;O(),h===!1&&(e>0&&w(!0),i>0&&w(!1)),this.setIndex(v),this.setAttribute("position",new ei(_,3)),this.setAttribute("normal",new ei(y,3)),this.setAttribute("uv",new ei(M,2));function O(){const U=new at,j=new at;let B=0;const P=(i-e)/r;for(let H=0;H<=f;H++){const E=[],T=H/f,z=T*(i-e)+e;for(let W=0;W<=c;W++){const tt=W/c,ft=tt*p+d,lt=Math.sin(ft),X=Math.cos(ft);j.x=z*lt,j.y=-T*r+S,j.z=z*X,_.push(j.x,j.y,j.z),U.set(lt,P,X).normalize(),y.push(U.x,U.y,U.z),M.push(tt,1-T),E.push(A++)}C.push(E)}for(let H=0;H<c;H++)for(let E=0;E<f;E++){const T=C[E][H],z=C[E+1][H],W=C[E+1][H+1],tt=C[E][H+1];(e>0||E!==0)&&(v.push(T,z,tt),B+=3),(i>0||E!==f-1)&&(v.push(z,W,tt),B+=3)}g.addGroup(x,B,0),x+=B}function w(U){const j=A,B=new he,P=new at;let H=0;const E=U===!0?e:i,T=U===!0?1:-1;for(let W=1;W<=c;W++)_.push(0,S*T,0),y.push(0,T,0),M.push(.5,.5),A++;const z=A;for(let W=0;W<=c;W++){const ft=W/c*p+d,lt=Math.cos(ft),X=Math.sin(ft);P.x=E*X,P.y=S*T,P.z=E*lt,_.push(P.x,P.y,P.z),y.push(0,T,0),B.x=lt*.5+.5,B.y=X*.5*T+.5,M.push(B.x,B.y),A++}for(let W=0;W<c;W++){const tt=j+W,ft=z+W;U===!0?v.push(ft,ft+1,tt):v.push(ft+1,ft,tt),H+=3}g.addGroup(x,H,U===!0?1:2),x+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zp extends Wp{constructor(e=1,i=1,r=32,c=1,f=!1,h=0,d=Math.PI*2){super(0,e,i,r,c,f,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:d}}static fromJSON(e){return new Zp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends Ti{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(c),g=d+1,v=p+1,_=e/d,y=i/p,M=[],A=[],C=[],S=[];for(let x=0;x<v;x++){const O=x*y-h;for(let w=0;w<g;w++){const U=w*_-f;A.push(U,-O,0),C.push(0,0,1),S.push(w/d),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let O=0;O<d;O++){const w=O+g*x,U=O+g*(x+1),j=O+1+g*(x+1),B=O+1+g*x;M.push(w,U,B),M.push(U,j,B)}this.setIndex(M),this.setAttribute("position",new ei(A,3)),this.setAttribute("normal",new ei(C,3)),this.setAttribute("uv",new ei(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.width,e.height,e.widthSegments,e.heightSegments)}}class _u extends vo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hx,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tb extends vo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eb extends vo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Jx extends Ln{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Gd=new en,qv=new at,Wv=new at;class nb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qp,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;qv.setFromMatrixPosition(e.matrixWorld),i.position.copy(qv),Wv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Wv),i.updateMatrixWorld(),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $x extends Zx{constructor(e=-1,i=1,r=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=c+i,p=c-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ib extends nb{constructor(){super(new $x(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ab extends Jx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new ib}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sb extends Jx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class rb extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Zv{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Ee(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ob extends JT{constructor(e=10,i=10,r=4473924,c=8947848){r=new we(r),c=new we(c);const f=i/2,h=e/i,d=e/2,p=[],g=[];for(let y=0,M=0,A=-d;y<=i;y++,A+=h){p.push(-d,0,A,d,0,A),p.push(A,0,-d,A,0,d);const C=y===f?r:c;C.toArray(g,M),M+=3,C.toArray(g,M),M+=3,C.toArray(g,M),M+=3,C.toArray(g,M),M+=3}const v=new Ti;v.setAttribute("position",new ei(p,3)),v.setAttribute("color",new ei(g,3));const _=new Nu({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class lb extends nr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Kv(o,e,i,r){const c=cb(r);switch(i){case Lx:return o*e;case Px:return o*e;case zx:return o*e*2;case Ix:return o*e/c.components*c.byteLength;case Vp:return o*e/c.components*c.byteLength;case Bx:return o*e*2/c.components*c.byteLength;case kp:return o*e*2/c.components*c.byteLength;case Ox:return o*e*3/c.components*c.byteLength;case Pi:return o*e*4/c.components*c.byteLength;case Xp:return o*e*4/c.components*c.byteLength;case Su:case Mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case cp:case fp:return Math.max(o,16)*Math.max(e,8)/4;case lp:case up:return Math.max(o,8)*Math.max(e,8)/2;case hp:case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Cp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case bu:case wp:case Dp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Fx:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function cb(o){switch(o){case Ca:case Dx:return{byteLength:1,components:1};case Sl:case Ux:case El:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case Js:case Fp:case ba:return{byteLength:4,components:1};case Nx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ty(){let o=null,e=!1,i=null,r=null;function c(f,h){i(f,h),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function ub(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,_=g.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,p,g){const v=p.array,_=p.updateRanges;if(o.bindBuffer(g,d),_.length===0)o.bufferSubData(g,0,v);else{_.sort((M,A)=>M.start-A.start);let y=0;for(let M=1;M<_.length;M++){const A=_[y],C=_[M];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++y,_[y]=C)}_.length=y+1;for(let M=0,A=_.length;M<A;M++){const C=_[M];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:c,remove:f,update:h}}var fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_b=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ob=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ib=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$b=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,i1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,y1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Z1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,aA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_A=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,EA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,wA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,UA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,NA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,PA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,FA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,HA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,VA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,me={alphahash_fragment:fb,alphahash_pars_fragment:hb,alphamap_fragment:db,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:_b,aomap_fragment:gb,aomap_pars_fragment:vb,batching_pars_vertex:xb,batching_vertex:yb,begin_vertex:Sb,beginnormal_vertex:Mb,bsdfs:Eb,iridescence_fragment:Tb,bumpmap_pars_fragment:bb,clipping_planes_fragment:Ab,clipping_planes_pars_fragment:Rb,clipping_planes_pars_vertex:Cb,clipping_planes_vertex:wb,color_fragment:Db,color_pars_fragment:Ub,color_pars_vertex:Nb,color_vertex:Lb,common:Ob,cube_uv_reflection_fragment:Pb,defaultnormal_vertex:zb,displacementmap_pars_vertex:Ib,displacementmap_vertex:Bb,emissivemap_fragment:Fb,emissivemap_pars_fragment:Hb,colorspace_fragment:Gb,colorspace_pars_fragment:Vb,envmap_fragment:kb,envmap_common_pars_fragment:Xb,envmap_pars_fragment:jb,envmap_pars_vertex:Yb,envmap_physical_pars_fragment:i1,envmap_vertex:qb,fog_vertex:Wb,fog_pars_vertex:Zb,fog_fragment:Kb,fog_pars_fragment:Qb,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:$b,lights_lambert_fragment:t1,lights_lambert_pars_fragment:e1,lights_pars_begin:n1,lights_toon_fragment:a1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:o1,lights_physical_fragment:l1,lights_physical_pars_fragment:c1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:h1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:_1,map_fragment:g1,map_pars_fragment:v1,map_particle_fragment:x1,map_particle_pars_fragment:y1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:M1,morphinstance_vertex:E1,morphcolor_vertex:T1,morphnormal_vertex:b1,morphtarget_pars_vertex:A1,morphtarget_vertex:R1,normal_fragment_begin:C1,normal_fragment_maps:w1,normal_pars_fragment:D1,normal_pars_vertex:U1,normal_vertex:N1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:I1,opaque_fragment:B1,packing:F1,premultiplied_alpha_fragment:H1,project_vertex:G1,dithering_fragment:V1,dithering_pars_fragment:k1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:q1,shadowmap_vertex:W1,shadowmask_pars_fragment:Z1,skinbase_vertex:K1,skinning_pars_vertex:Q1,skinning_vertex:J1,skinnormal_vertex:$1,specularmap_fragment:tA,specularmap_pars_fragment:eA,tonemapping_fragment:nA,tonemapping_pars_fragment:iA,transmission_fragment:aA,transmission_pars_fragment:sA,uv_pars_fragment:rA,uv_pars_vertex:oA,uv_vertex:lA,worldpos_vertex:cA,background_vert:uA,background_frag:fA,backgroundCube_vert:hA,backgroundCube_frag:dA,cube_vert:pA,cube_frag:mA,depth_vert:_A,depth_frag:gA,distanceRGBA_vert:vA,distanceRGBA_frag:xA,equirect_vert:yA,equirect_frag:SA,linedashed_vert:MA,linedashed_frag:EA,meshbasic_vert:TA,meshbasic_frag:bA,meshlambert_vert:AA,meshlambert_frag:RA,meshmatcap_vert:CA,meshmatcap_frag:wA,meshnormal_vert:DA,meshnormal_frag:UA,meshphong_vert:NA,meshphong_frag:LA,meshphysical_vert:OA,meshphysical_frag:PA,meshtoon_vert:zA,meshtoon_frag:IA,points_vert:BA,points_frag:FA,shadow_vert:HA,shadow_frag:GA,sprite_vert:VA,sprite_frag:kA},Bt={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ki={basic:{uniforms:Xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Xn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Xn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Xn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Xn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Xn([Bt.points,Bt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Xn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Xn([Bt.common,Bt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Xn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Xn([Bt.sprite,Bt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Xn([Bt.common,Bt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Xn([Bt.lights,Bt.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ki.physical={uniforms:Xn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const gu={r:0,b:0,g:0},Vs=new $i,XA=new en;function jA(o,e,i,r,c,f,h){const d=new we(0);let p=f===!0?0:1,g,v,_=null,y=0,M=null;function A(w){let U=w.isScene===!0?w.background:null;return U&&U.isTexture&&(U=(w.backgroundBlurriness>0?i:e).get(U)),U}function C(w){let U=!1;const j=A(w);j===null?x(d,p):j&&j.isColor&&(x(j,1),U=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(w,U){const j=A(U);j&&(j.isCubeTexture||j.mapping===Pu)?(v===void 0&&(v=new jn(new er(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:go(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Vs.copy(U.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),v.material.uniforms.envMap.value=j,v.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(XA.makeRotationFromEuler(Vs)),v.material.toneMapped=Le.getTransfer(j.colorSpace)!==He,(_!==j||y!==j.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,_=j,y=j.version,M=o.toneMapping),v.layers.enableAll(),w.unshift(v,v.geometry,v.material,0,0,null)):j&&j.isTexture&&(g===void 0&&(g=new jn(new Qs(2,2),new ps({name:"BackgroundMaterial",uniforms:go(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(g)),g.material.uniforms.t2D.value=j,g.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,g.material.toneMapped=Le.getTransfer(j.colorSpace)!==He,j.matrixAutoUpdate===!0&&j.updateMatrix(),g.material.uniforms.uvTransform.value.copy(j.matrix),(_!==j||y!==j.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,_=j,y=j.version,M=o.toneMapping),g.layers.enableAll(),w.unshift(g,g.geometry,g.material,0,0,null))}function x(w,U){w.getRGB(gu,Wx(o)),r.buffers.color.setClear(gu.r,gu.g,gu.b,U,h)}function O(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(w,U=1){d.set(w),p=U,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(w){p=w,x(d,p)},render:C,addToRenderList:S,dispose:O}}function YA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=y(null);let f=c,h=!1;function d(T,z,W,tt,ft){let lt=!1;const X=_(tt,W,z);f!==X&&(f=X,g(f.object)),lt=M(T,tt,W,ft),lt&&A(T,tt,W,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(lt||h)&&(h=!1,U(T,z,W,tt),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function p(){return o.createVertexArray()}function g(T){return o.bindVertexArray(T)}function v(T){return o.deleteVertexArray(T)}function _(T,z,W){const tt=W.wireframe===!0;let ft=r[T.id];ft===void 0&&(ft={},r[T.id]=ft);let lt=ft[z.id];lt===void 0&&(lt={},ft[z.id]=lt);let X=lt[tt];return X===void 0&&(X=y(p()),lt[tt]=X),X}function y(T){const z=[],W=[],tt=[];for(let ft=0;ft<i;ft++)z[ft]=0,W[ft]=0,tt[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:W,attributeDivisors:tt,object:T,attributes:{},index:null}}function M(T,z,W,tt){const ft=f.attributes,lt=z.attributes;let X=0;const ot=W.getAttributes();for(const $ in ot)if(ot[$].location>=0){const Mt=ft[$];let Vt=lt[$];if(Vt===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(Vt=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(Vt=T.instanceColor)),Mt===void 0||Mt.attribute!==Vt||Vt&&Mt.data!==Vt.data)return!0;X++}return f.attributesNum!==X||f.index!==tt}function A(T,z,W,tt){const ft={},lt=z.attributes;let X=0;const ot=W.getAttributes();for(const $ in ot)if(ot[$].location>=0){let Mt=lt[$];Mt===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(Mt=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(Mt=T.instanceColor));const Vt={};Vt.attribute=Mt,Mt&&Mt.data&&(Vt.data=Mt.data),ft[$]=Vt,X++}f.attributes=ft,f.attributesNum=X,f.index=tt}function C(){const T=f.newAttributes;for(let z=0,W=T.length;z<W;z++)T[z]=0}function S(T){x(T,0)}function x(T,z){const W=f.newAttributes,tt=f.enabledAttributes,ft=f.attributeDivisors;W[T]=1,tt[T]===0&&(o.enableVertexAttribArray(T),tt[T]=1),ft[T]!==z&&(o.vertexAttribDivisor(T,z),ft[T]=z)}function O(){const T=f.newAttributes,z=f.enabledAttributes;for(let W=0,tt=z.length;W<tt;W++)z[W]!==T[W]&&(o.disableVertexAttribArray(W),z[W]=0)}function w(T,z,W,tt,ft,lt,X){X===!0?o.vertexAttribIPointer(T,z,W,ft,lt):o.vertexAttribPointer(T,z,W,tt,ft,lt)}function U(T,z,W,tt){C();const ft=tt.attributes,lt=W.getAttributes(),X=z.defaultAttributeValues;for(const ot in lt){const $=lt[ot];if($.location>=0){let yt=ft[ot];if(yt===void 0&&(ot==="instanceMatrix"&&T.instanceMatrix&&(yt=T.instanceMatrix),ot==="instanceColor"&&T.instanceColor&&(yt=T.instanceColor)),yt!==void 0){const Mt=yt.normalized,Vt=yt.itemSize,ie=e.get(yt);if(ie===void 0)continue;const _e=ie.buffer,N=ie.type,K=ie.bytesPerElement,gt=N===o.INT||N===o.UNSIGNED_INT||yt.gpuType===Fp;if(yt.isInterleavedBufferAttribute){const dt=yt.data,Rt=dt.stride,jt=yt.offset;if(dt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<$.locationSize;Ut++)x($.location+Ut,dt.meshPerAttribute);T.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)S($.location+Ut);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let Ut=0;Ut<$.locationSize;Ut++)w($.location+Ut,Vt/$.locationSize,N,Mt,Rt*K,(jt+Vt/$.locationSize*Ut)*K,gt)}else{if(yt.isInstancedBufferAttribute){for(let dt=0;dt<$.locationSize;dt++)x($.location+dt,yt.meshPerAttribute);T.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let dt=0;dt<$.locationSize;dt++)S($.location+dt);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let dt=0;dt<$.locationSize;dt++)w($.location+dt,Vt/$.locationSize,N,Mt,Vt*K,Vt/$.locationSize*dt*K,gt)}}else if(X!==void 0){const Mt=X[ot];if(Mt!==void 0)switch(Mt.length){case 2:o.vertexAttrib2fv($.location,Mt);break;case 3:o.vertexAttrib3fv($.location,Mt);break;case 4:o.vertexAttrib4fv($.location,Mt);break;default:o.vertexAttrib1fv($.location,Mt)}}}}O()}function j(){H();for(const T in r){const z=r[T];for(const W in z){const tt=z[W];for(const ft in tt)v(tt[ft].object),delete tt[ft];delete z[W]}delete r[T]}}function B(T){if(r[T.id]===void 0)return;const z=r[T.id];for(const W in z){const tt=z[W];for(const ft in tt)v(tt[ft].object),delete tt[ft];delete z[W]}delete r[T.id]}function P(T){for(const z in r){const W=r[z];if(W[T.id]===void 0)continue;const tt=W[T.id];for(const ft in tt)v(tt[ft].object),delete tt[ft];delete W[T.id]}}function H(){E(),h=!0,f!==c&&(f=c,g(f.object))}function E(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:H,resetDefaultState:E,dispose:j,releaseStatesOfGeometry:B,releaseStatesOfProgram:P,initAttributes:C,enableAttribute:S,disableUnusedAttributes:O}}function qA(o,e,i){let r;function c(g){r=g}function f(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function h(g,v,_){_!==0&&(o.drawArraysInstanced(r,g,v,_),i.update(v,r,_))}function d(g,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,_);let M=0;for(let A=0;A<_;A++)M+=v[A];i.update(M,r,1)}function p(g,v,_,y){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<g.length;A++)h(g[A],v[A],y[A]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,v,0,y,0,_);let A=0;for(let C=0;C<_;C++)A+=v[C]*y[C];i.update(A,r,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function WA(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(P){return!(P!==Pi&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const H=P===El&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ca&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ba&&!H)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const _=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),w=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),j=A>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:O,maxVaryings:w,maxFragmentUniforms:U,vertexTextures:j,maxSamples:B}}function ZA(o){const e=this;let i=null,r=0,c=!1,f=!1;const h=new cs,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const M=_.length!==0||y||r!==0||c;return c=y,r=_.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,y){i=v(_,y,0)},this.setState=function(_,y,M){const A=_.clippingPlanes,C=_.clipIntersection,S=_.clipShadows,x=o.get(_);if(!c||A===null||A.length===0||f&&!S)f?v(null):g();else{const O=f?0:r,w=O*4;let U=x.clippingState||null;p.value=U,U=v(A,y,w,M);for(let j=0;j!==w;++j)U[j]=i[j];x.clippingState=U,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=O}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,y,M,A){const C=_!==null?_.length:0;let S=null;if(C!==0){if(S=p.value,A!==!0||S===null){const x=M+C*4,O=y.matrixWorldInverse;d.getNormalMatrix(O),(S===null||S.length<x)&&(S=new Float32Array(x));for(let w=0,U=M;w!==C;++w,U+=4)h.copy(_[w]).applyMatrix4(O,d),h.normal.toArray(S,U),S[U+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,S}}function KA(o){let e=new WeakMap;function i(h,d){return d===ap?h.mapping=fo:d===sp&&(h.mapping=ho),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===ap||d===sp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new qT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",c),i(g.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const so=4,Qv=[.125,.215,.35,.446,.526,.582],qs=20,Vd=new $x,Jv=new we;let kd=null,Xd=0,jd=0,Yd=!1;const js=(1+Math.sqrt(5))/2,no=1/js,$v=[new at(-js,no,0),new at(js,no,0),new at(-no,0,js),new at(no,0,js),new at(0,js,-no),new at(0,js,no),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],QA=new at;class tx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,c=100,f={}){const{size:h=256,position:d=QA}=f;kd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,c,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ix(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,Xd,jd),this._renderer.xr.enabled=Yd,e.scissorTest=!1,vu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===fo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Qi,minFilter:Qi,generateMipmaps:!1,type:El,format:Pi,colorSpace:_o,depthBuffer:!1},c=ex(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ex(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=JA(f)),this._blurMaterial=$A(f,e,i)}return c}_compileMaterial(e){const i=new jn(this._lodPlanes[0],e);this._renderer.compile(i,Vd)}_sceneToCubeUV(e,i,r,c,f){const p=new Ei(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,y=_.autoClear,M=_.toneMapping;_.getClearColor(Jv),_.toneMapping=hs,_.autoClear=!1;const A=new Uu({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),C=new jn(new er,A);let S=!1;const x=e.background;x?x.isColor&&(A.color.copy(x),e.background=null,S=!0):(A.color.copy(Jv),S=!0);for(let O=0;O<6;O++){const w=O%3;w===0?(p.up.set(0,g[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[O],f.y,f.z)):w===1?(p.up.set(0,0,g[O]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[O],f.z)):(p.up.set(0,g[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[O]));const U=this._cubeSize;vu(c,w*U,O>2?U:0,U,U),_.setRenderTarget(c),S&&_.render(C,p),_.render(e,p)}C.geometry.dispose(),C.material.dispose(),_.toneMapping=M,_.autoClear=y,e.background=x}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===fo||e.mapping===ho;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=ix()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nx());const f=c?this._cubemapMaterial:this._equirectMaterial,h=new jn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;vu(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Vd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=$v[(c-f-1)%$v.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,c,"latitudinal",f),this._halfBlur(h,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new jn(this._lodPlanes[c],g),y=g.uniforms,M=this._sizeLods[r]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qs-1),C=f/A,S=isFinite(f)?1+Math.floor(v*C):qs;S>qs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qs}`);const x=[];let O=0;for(let P=0;P<qs;++P){const H=P/C,E=Math.exp(-H*H/2);x.push(E),P===0?O+=E:P<S&&(O+=2*E)}for(let P=0;P<x.length;P++)x[P]=x[P]/O;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:w}=this;y.dTheta.value=A,y.mipInt.value=w-r;const U=this._sizeLods[c],j=3*U*(c>w-so?c-w+so:0),B=4*(this._cubeSize-U);vu(i,j,B,3*U,2*U),p.setRenderTarget(i),p.render(_,Vd)}}function JA(o){const e=[],i=[],r=[];let c=o;const f=o-so+1+Qv.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);i.push(d);let p=1/d;h>o-so?p=Qv[h-o+so-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),v=-g,_=1+g,y=[v,v,_,v,_,_,v,v,_,_,v,_],M=6,A=6,C=3,S=2,x=1,O=new Float32Array(C*A*M),w=new Float32Array(S*A*M),U=new Float32Array(x*A*M);for(let B=0;B<M;B++){const P=B%3*2/3-1,H=B>2?0:-1,E=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];O.set(E,C*A*B),w.set(y,S*A*B);const T=[B,B,B,B,B,B];U.set(T,x*A*B)}const j=new Ti;j.setAttribute("position",new Ji(O,C)),j.setAttribute("uv",new Ji(w,S)),j.setAttribute("faceIndex",new Ji(U,x)),e.push(j),c>so&&c--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function ex(o,e,i){const r=new $s(o,e,i);return r.texture.mapping=Pu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function vu(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function $A(o,e,i){const r=new Float32Array(qs),c=new at(0,1,0);return new ps({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Kp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function nx(){return new ps({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function ix(){return new ps({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Kp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tR(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===ap||p===sp,v=p===fo||p===ho;if(g||v){let _=e.get(d);const y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new tx(o)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new tx(o)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",f),_.texture):null}}}return d}function c(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function eR(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let c;switch(r){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(r)}return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&Xs("THREE.WebGLRenderer: "+r+" extension not supported."),c}}}function nR(o,e,i,r){const c={},f=new WeakMap;function h(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const A in y.attributes)e.remove(y.attributes[A]);y.removeEventListener("dispose",h),delete c[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(_,y){return c[y.id]===!0||(y.addEventListener("dispose",h),c[y.id]=!0,i.memory.geometries++),y}function p(_){const y=_.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function g(_){const y=[],M=_.index,A=_.attributes.position;let C=0;if(M!==null){const O=M.array;C=M.version;for(let w=0,U=O.length;w<U;w+=3){const j=O[w+0],B=O[w+1],P=O[w+2];y.push(j,B,B,P,P,j)}}else if(A!==void 0){const O=A.array;C=A.version;for(let w=0,U=O.length/3-1;w<U;w+=3){const j=w+0,B=w+1,P=w+2;y.push(j,B,B,P,P,j)}}else return;const S=new(Vx(y)?qx:Yx)(y,1);S.version=C;const x=f.get(_);x&&e.remove(x),f.set(_,S)}function v(_){const y=f.get(_);if(y){const M=_.index;M!==null&&y.version<M.version&&g(_)}else g(_);return f.get(_)}return{get:d,update:p,getWireframeAttribute:v}}function iR(o,e,i){let r;function c(y){r=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function p(y,M){o.drawElements(r,M,f,y*h),i.update(M,r,1)}function g(y,M,A){A!==0&&(o.drawElementsInstanced(r,M,f,y*h,A),i.update(M,r,A))}function v(y,M,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,A);let S=0;for(let x=0;x<A;x++)S+=M[x];i.update(S,r,1)}function _(y,M,A,C){if(A===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<y.length;x++)g(y[x]/h,M[x],C[x]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,C,0,A);let x=0;for(let O=0;O<A;O++)x+=M[O]*C[O];i.update(x,r,1)}}this.setMode=c,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function aR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function sR(o,e,i){const r=new WeakMap,c=new sn;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==_){let T=function(){H.dispose(),r.delete(d),d.removeEventListener("dispose",T)};var M=T;y!==void 0&&y.texture.dispose();const A=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],w=d.morphAttributes.color||[];let U=0;A===!0&&(U=1),C===!0&&(U=2),S===!0&&(U=3);let j=d.attributes.position.count*U,B=1;j>e.maxTextureSize&&(B=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const P=new Float32Array(j*B*4*_),H=new kx(P,j,B,_);H.type=ba,H.needsUpdate=!0;const E=U*4;for(let z=0;z<_;z++){const W=x[z],tt=O[z],ft=w[z],lt=j*B*4*z;for(let X=0;X<W.count;X++){const ot=X*E;A===!0&&(c.fromBufferAttribute(W,X),P[lt+ot+0]=c.x,P[lt+ot+1]=c.y,P[lt+ot+2]=c.z,P[lt+ot+3]=0),C===!0&&(c.fromBufferAttribute(tt,X),P[lt+ot+4]=c.x,P[lt+ot+5]=c.y,P[lt+ot+6]=c.z,P[lt+ot+7]=0),S===!0&&(c.fromBufferAttribute(ft,X),P[lt+ot+8]=c.x,P[lt+ot+9]=c.y,P[lt+ot+10]=c.z,P[lt+ot+11]=ft.itemSize===4?c.w:1)}}y={count:_,texture:H,size:new he(j,B)},r.set(d,y),d.addEventListener("dispose",T)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let A=0;for(let S=0;S<g.length;S++)A+=g[S];const C=d.morphTargetsRelative?1:1-A;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function rR(o,e,i,r){let c=new WeakMap;function f(p){const g=r.render.frame,v=p.geometry,_=e.get(p,v);if(c.get(_)!==g&&(e.update(_),c.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),c.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,g))),p.isSkinnedMesh){const y=p.skeleton;c.get(y)!==g&&(y.update(),c.set(y,g))}return _}function h(){c=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const ey=new Yn,ax=new Qx(1,1),ny=new kx,iy=new DT,ay=new Kx,sx=[],rx=[],ox=new Float32Array(16),lx=new Float32Array(9),cx=new Float32Array(4);function xo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=sx[c];if(f===void 0&&(f=new Float32Array(c),sx[c]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function gn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Iu(o,e){let i=rx[e];i===void 0&&(i=new Int32Array(e),rx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function oR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function lR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),gn(i,e)}}function cR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),gn(i,e)}}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),gn(i,e)}}function fR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),gn(i,e)}else{if(_n(i,r))return;cx.set(r),o.uniformMatrix2fv(this.addr,!1,cx),gn(i,r)}}function hR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),gn(i,e)}else{if(_n(i,r))return;lx.set(r),o.uniformMatrix3fv(this.addr,!1,lx),gn(i,r)}}function dR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),gn(i,e)}else{if(_n(i,r))return;ox.set(r),o.uniformMatrix4fv(this.addr,!1,ox),gn(i,r)}}function pR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function mR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),gn(i,e)}}function _R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),gn(i,e)}}function gR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),gn(i,e)}}function vR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function xR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),gn(i,e)}}function yR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),gn(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),gn(i,e)}}function MR(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(ax.compareFunction=Gx,f=ax):f=ey,i.setTexture2D(e||f,c)}function ER(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||iy,c)}function TR(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||ay,c)}function bR(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||ny,c)}function AR(o){switch(o){case 5126:return oR;case 35664:return lR;case 35665:return cR;case 35666:return uR;case 35674:return fR;case 35675:return hR;case 35676:return dR;case 5124:case 35670:return pR;case 35667:case 35671:return mR;case 35668:case 35672:return _R;case 35669:case 35673:return gR;case 5125:return vR;case 36294:return xR;case 36295:return yR;case 36296:return SR;case 35678:case 36198:case 36298:case 36306:case 35682:return MR;case 35679:case 36299:case 36307:return ER;case 35680:case 36300:case 36308:case 36293:return TR;case 36289:case 36303:case 36311:case 36292:return bR}}function RR(o,e){o.uniform1fv(this.addr,e)}function CR(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function wR(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function DR(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function UR(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function NR(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function LR(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function OR(o,e){o.uniform1iv(this.addr,e)}function PR(o,e){o.uniform2iv(this.addr,e)}function zR(o,e){o.uniform3iv(this.addr,e)}function IR(o,e){o.uniform4iv(this.addr,e)}function BR(o,e){o.uniform1uiv(this.addr,e)}function FR(o,e){o.uniform2uiv(this.addr,e)}function HR(o,e){o.uniform3uiv(this.addr,e)}function GR(o,e){o.uniform4uiv(this.addr,e)}function VR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTexture2D(e[h]||ey,f[h])}function kR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTexture3D(e[h]||iy,f[h])}function XR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTextureCube(e[h]||ay,f[h])}function jR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTexture2DArray(e[h]||ny,f[h])}function YR(o){switch(o){case 5126:return RR;case 35664:return CR;case 35665:return wR;case 35666:return DR;case 35674:return UR;case 35675:return NR;case 35676:return LR;case 5124:case 35670:return OR;case 35667:case 35671:return PR;case 35668:case 35672:return zR;case 35669:case 35673:return IR;case 5125:return BR;case 36294:return FR;case 36295:return HR;case 36296:return GR;case 35678:case 36198:case 36298:case 36306:case 35682:return VR;case 35679:case 36299:case 36307:return kR;case 35680:case 36300:case 36308:case 36293:return XR;case 36289:case 36303:case 36311:case 36292:return jR}}class qR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=AR(i.type)}}class WR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=YR(i.type)}}class ZR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,i[d.id],r)}}}const qd=/(\w+)(\])?(\[|\.)?/g;function ux(o,e){o.seq.push(e),o.map[e.id]=e}function KR(o,e,i){const r=o.name,c=r.length;for(qd.lastIndex=0;;){const f=qd.exec(r),h=qd.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===c){ux(i,g===void 0?new qR(d,o,e):new WR(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new ZR(d),ux(i,_)),i=_}}}class Ru{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),h=e.getUniformLocation(i,f.name);KR(f,h,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in i&&r.push(h)}return r}}function fx(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const QR=37297;let JR=0;function $R(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=c;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const hx=new de;function tC(o){Le._getMatrix(hx,Le.workingColorSpace,o);const e=`mat3( ${hx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Cu:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function dx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+$R(o.getShaderSource(e),h)}else return c}function eC(o,e){const i=tC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function nC(o,e){let i;switch(e){case eT:i="Linear";break;case nT:i="Reinhard";break;case iT:i="Cineon";break;case aT:i="ACESFilmic";break;case rT:i="AgX";break;case oT:i="Neutral";break;case sT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xu=new at;function iC(){Le.getLuminanceCoefficients(xu);const o=xu.x.toFixed(4),e=xu.y.toFixed(4),i=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function sC(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function rC(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function yl(o){return o!==""}function px(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const oC=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(o){return o.replace(oC,cC)}const lC=new Map;function cC(o,e){let i=me[e];if(i===void 0){const r=lC.get(e);if(r!==void 0)i=me[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return zp(i)}const uC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(o){return o.replace(uC,fC)}function fC(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function gx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Rx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===OE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function dC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case fo:case ho:e="ENVMAP_TYPE_CUBE";break;case Pu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function mC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Cx:e="ENVMAP_BLENDING_MULTIPLY";break;case $E:e="ENVMAP_BLENDING_MIX";break;case tT:e="ENVMAP_BLENDING_ADD";break}return e}function _C(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function gC(o,e,i,r){const c=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=hC(i),g=dC(i),v=pC(i),_=mC(i),y=_C(i),M=aC(i),A=sC(f),C=c.createProgram();let S,x,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(yl).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(yl).join(`
`),x.length>0&&(x+=`
`)):(S=[gx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),x=[gx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hs?"#define TONE_MAPPING":"",i.toneMapping!==hs?me.tonemapping_pars_fragment:"",i.toneMapping!==hs?nC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,eC("linearToOutputTexel",i.outputColorSpace),iC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yl).join(`
`)),h=zp(h),h=px(h,i),h=mx(h,i),d=zp(d),d=px(d,i),d=mx(d,i),h=_x(h),d=_x(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===bv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===bv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const w=O+S+h,U=O+x+d,j=fx(c,c.VERTEX_SHADER,w),B=fx(c,c.FRAGMENT_SHADER,U);c.attachShader(C,j),c.attachShader(C,B),i.index0AttributeName!==void 0?c.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(C,0,"position"),c.linkProgram(C);function P(z){if(o.debug.checkShaderErrors){const W=c.getProgramInfoLog(C).trim(),tt=c.getShaderInfoLog(j).trim(),ft=c.getShaderInfoLog(B).trim();let lt=!0,X=!0;if(c.getProgramParameter(C,c.LINK_STATUS)===!1)if(lt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,C,j,B);else{const ot=dx(c,j,"vertex"),$=dx(c,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(C,c.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+W+`
`+ot+`
`+$)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(tt===""||ft==="")&&(X=!1);X&&(z.diagnostics={runnable:lt,programLog:W,vertexShader:{log:tt,prefix:S},fragmentShader:{log:ft,prefix:x}})}c.deleteShader(j),c.deleteShader(B),H=new Ru(c,C),E=rC(c,C)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=c.getProgramParameter(C,QR)),T},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=JR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=j,this.fragmentShader=B,this}let vC=0;class xC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new yC(e),i.set(e,r)),r}}class yC{constructor(e){this.id=vC++,this.code=e,this.usedTimes=0}}function SC(o,e,i,r,c,f,h){const d=new Xx,p=new xC,g=new Set,v=[],_=c.logarithmicDepthBuffer,y=c.vertexTextures;let M=c.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(E){return g.add(E),E===0?"uv":`uv${E}`}function S(E,T,z,W,tt){const ft=W.fog,lt=tt.geometry,X=E.isMeshStandardMaterial?W.environment:null,ot=(E.isMeshStandardMaterial?i:e).get(E.envMap||X),$=ot&&ot.mapping===Pu?ot.image.height:null,yt=A[E.type];E.precision!==null&&(M=c.getMaxPrecision(E.precision),M!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",M,"instead."));const Mt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Vt=Mt!==void 0?Mt.length:0;let ie=0;lt.morphAttributes.position!==void 0&&(ie=1),lt.morphAttributes.normal!==void 0&&(ie=2),lt.morphAttributes.color!==void 0&&(ie=3);let _e,N,K,gt;if(yt){const Re=Ki[yt];_e=Re.vertexShader,N=Re.fragmentShader}else _e=E.vertexShader,N=E.fragmentShader,p.update(E),K=p.getVertexShaderID(E),gt=p.getFragmentShaderID(E);const dt=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),jt=tt.isInstancedMesh===!0,Ut=tt.isBatchedMesh===!0,At=!!E.map,Ft=!!E.matcap,se=!!ot,G=!!E.aoMap,$e=!!E.lightMap,re=!!E.bumpMap,Kt=!!E.normalMap,bt=!!E.displacementMap,ge=!!E.emissiveMap,Yt=!!E.metalnessMap,L=!!E.roughnessMap,R=E.anisotropy>0,st=E.clearcoat>0,vt=E.dispersion>0,St=E.iridescence>0,_t=E.sheen>0,Wt=E.transmission>0,zt=R&&!!E.anisotropyMap,Ot=st&&!!E.clearcoatMap,ve=st&&!!E.clearcoatNormalMap,Tt=st&&!!E.clearcoatRoughnessMap,kt=St&&!!E.iridescenceMap,te=St&&!!E.iridescenceThicknessMap,ee=_t&&!!E.sheenColorMap,Q=_t&&!!E.sheenRoughnessMap,Nt=!!E.specularMap,Dt=!!E.specularColorMap,pe=!!E.specularIntensityMap,V=Wt&&!!E.transmissionMap,It=Wt&&!!E.thicknessMap,ht=!!E.gradientMap,xt=!!E.alphaMap,Ht=E.alphaTest>0,Gt=!!E.alphaHash,ce=!!E.extensions;let Ke=hs;E.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ke=o.toneMapping);const vn={shaderID:yt,shaderType:E.type,shaderName:E.name,vertexShader:_e,fragmentShader:N,defines:E.defines,customVertexShaderID:K,customFragmentShaderID:gt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:M,batching:Ut,batchingColor:Ut&&tt._colorsTexture!==null,instancing:jt,instancingColor:jt&&tt.instanceColor!==null,instancingMorph:jt&&tt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:_o,alphaToCoverage:!!E.alphaToCoverage,map:At,matcap:Ft,envMap:se,envMapMode:se&&ot.mapping,envMapCubeUVHeight:$,aoMap:G,lightMap:$e,bumpMap:re,normalMap:Kt,displacementMap:y&&bt,emissiveMap:ge,normalMapObjectSpace:Kt&&E.normalMapType===fT,normalMapTangentSpace:Kt&&E.normalMapType===Hx,metalnessMap:Yt,roughnessMap:L,anisotropy:R,anisotropyMap:zt,clearcoat:st,clearcoatMap:Ot,clearcoatNormalMap:ve,clearcoatRoughnessMap:Tt,dispersion:vt,iridescence:St,iridescenceMap:kt,iridescenceThicknessMap:te,sheen:_t,sheenColorMap:ee,sheenRoughnessMap:Q,specularMap:Nt,specularColorMap:Dt,specularIntensityMap:pe,transmission:Wt,transmissionMap:V,thicknessMap:It,gradientMap:ht,opaque:E.transparent===!1&&E.blending===oo&&E.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ht,alphaHash:Gt,combine:E.combine,mapUv:At&&C(E.map.channel),aoMapUv:G&&C(E.aoMap.channel),lightMapUv:$e&&C(E.lightMap.channel),bumpMapUv:re&&C(E.bumpMap.channel),normalMapUv:Kt&&C(E.normalMap.channel),displacementMapUv:bt&&C(E.displacementMap.channel),emissiveMapUv:ge&&C(E.emissiveMap.channel),metalnessMapUv:Yt&&C(E.metalnessMap.channel),roughnessMapUv:L&&C(E.roughnessMap.channel),anisotropyMapUv:zt&&C(E.anisotropyMap.channel),clearcoatMapUv:Ot&&C(E.clearcoatMap.channel),clearcoatNormalMapUv:ve&&C(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&C(E.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&C(E.iridescenceMap.channel),iridescenceThicknessMapUv:te&&C(E.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&C(E.sheenColorMap.channel),sheenRoughnessMapUv:Q&&C(E.sheenRoughnessMap.channel),specularMapUv:Nt&&C(E.specularMap.channel),specularColorMapUv:Dt&&C(E.specularColorMap.channel),specularIntensityMapUv:pe&&C(E.specularIntensityMap.channel),transmissionMapUv:V&&C(E.transmissionMap.channel),thicknessMapUv:It&&C(E.thicknessMap.channel),alphaMapUv:xt&&C(E.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(Kt||R),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!lt.attributes.uv&&(At||xt),fog:!!ft,useFog:E.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Rt,skinning:tt.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:ie,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ke,decodeVideoTexture:At&&E.map.isVideoTexture===!0&&Le.getTransfer(E.map.colorSpace)===He,decodeVideoTextureEmissive:ge&&E.emissiveMap.isVideoTexture===!0&&Le.getTransfer(E.emissiveMap.colorSpace)===He,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ta,flipSided:E.side===ti,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ce&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&E.extensions.multiDraw===!0||Ut)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return vn.vertexUv1s=g.has(1),vn.vertexUv2s=g.has(2),vn.vertexUv3s=g.has(3),g.clear(),vn}function x(E){const T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(const z in E.defines)T.push(z),T.push(E.defines[z]);return E.isRawShaderMaterial===!1&&(O(T,E),w(T,E),T.push(o.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function O(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function w(E,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),E.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),E.push(d.mask)}function U(E){const T=A[E.type];let z;if(T){const W=Ki[T];z=kT.clone(W.uniforms)}else z=E.uniforms;return z}function j(E,T){let z;for(let W=0,tt=v.length;W<tt;W++){const ft=v[W];if(ft.cacheKey===T){z=ft,++z.usedTimes;break}}return z===void 0&&(z=new gC(o,T,E,f),v.push(z)),z}function B(E){if(--E.usedTimes===0){const T=v.indexOf(E);v[T]=v[v.length-1],v.pop(),E.destroy()}}function P(E){p.remove(E)}function H(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:U,acquireProgram:j,releaseProgram:B,releaseShaderCache:P,programs:v,dispose:H}}function MC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function c(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function EC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function vx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xx(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function h(_,y,M,A,C,S){let x=o[e];return x===void 0?(x={id:_.id,object:_,geometry:y,material:M,groupOrder:A,renderOrder:_.renderOrder,z:C,group:S},o[e]=x):(x.id=_.id,x.object=_,x.geometry=y,x.material=M,x.groupOrder=A,x.renderOrder=_.renderOrder,x.z=C,x.group=S),e++,x}function d(_,y,M,A,C,S){const x=h(_,y,M,A,C,S);M.transmission>0?r.push(x):M.transparent===!0?c.push(x):i.push(x)}function p(_,y,M,A,C,S){const x=h(_,y,M,A,C,S);M.transmission>0?r.unshift(x):M.transparent===!0?c.unshift(x):i.unshift(x)}function g(_,y){i.length>1&&i.sort(_||EC),r.length>1&&r.sort(y||vx),c.length>1&&c.sort(y||vx)}function v(){for(let _=e,y=o.length;_<y;_++){const M=o[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:d,unshift:p,finish:v,sort:g}}function TC(){let o=new WeakMap;function e(r,c){const f=o.get(r);let h;return f===void 0?(h=new xx,o.set(r,[h])):c>=f.length?(h=new xx,f.push(h)):h=f[c],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function bC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new we};break;case"SpotLight":i={position:new at,direction:new at,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new we,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new we,groundColor:new we};break;case"RectAreaLight":i={color:new we,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function AC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let RC=0;function CC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function wC(o){const e=new bC,i=AC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new at);const c=new at,f=new en,h=new en;function d(g){let v=0,_=0,y=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let M=0,A=0,C=0,S=0,x=0,O=0,w=0,U=0,j=0,B=0,P=0;g.sort(CC);for(let E=0,T=g.length;E<T;E++){const z=g[E],W=z.color,tt=z.intensity,ft=z.distance,lt=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)v+=W.r*tt,_+=W.g*tt,y+=W.b*tt;else if(z.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(z.sh.coefficients[X],tt);P++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ot=z.shadow,$=i.get(z);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,r.directionalShadow[M]=$,r.directionalShadowMap[M]=lt,r.directionalShadowMatrix[M]=z.shadow.matrix,O++}r.directional[M]=X,M++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(W).multiplyScalar(tt),X.distance=ft,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,r.spot[C]=X;const ot=z.shadow;if(z.map&&(r.spotLightMap[j]=z.map,j++,ot.updateMatrices(z),z.castShadow&&B++),r.spotLightMatrix[C]=ot.matrix,z.castShadow){const $=i.get(z);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,r.spotShadow[C]=$,r.spotShadowMap[C]=lt,U++}C++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(W).multiplyScalar(tt),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),r.rectArea[S]=X,S++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const ot=z.shadow,$=i.get(z);$.shadowIntensity=ot.intensity,$.shadowBias=ot.bias,$.shadowNormalBias=ot.normalBias,$.shadowRadius=ot.radius,$.shadowMapSize=ot.mapSize,$.shadowCameraNear=ot.camera.near,$.shadowCameraFar=ot.camera.far,r.pointShadow[A]=$,r.pointShadowMap[A]=lt,r.pointShadowMatrix[A]=z.shadow.matrix,w++}r.point[A]=X,A++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(tt),X.groundColor.copy(z.groundColor).multiplyScalar(tt),r.hemi[x]=X,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Bt.LTC_FLOAT_1,r.rectAreaLTC2=Bt.LTC_FLOAT_2):(r.rectAreaLTC1=Bt.LTC_HALF_1,r.rectAreaLTC2=Bt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=y;const H=r.hash;(H.directionalLength!==M||H.pointLength!==A||H.spotLength!==C||H.rectAreaLength!==S||H.hemiLength!==x||H.numDirectionalShadows!==O||H.numPointShadows!==w||H.numSpotShadows!==U||H.numSpotMaps!==j||H.numLightProbes!==P)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=S,r.point.length=A,r.hemi.length=x,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.pointShadow.length=w,r.pointShadowMap.length=w,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=O,r.pointShadowMatrix.length=w,r.spotLightMatrix.length=U+j-B,r.spotLightMap.length=j,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=P,H.directionalLength=M,H.pointLength=A,H.spotLength=C,H.rectAreaLength=S,H.hemiLength=x,H.numDirectionalShadows=O,H.numPointShadows=w,H.numSpotShadows=U,H.numSpotMaps=j,H.numLightProbes=P,r.version=RC++)}function p(g,v){let _=0,y=0,M=0,A=0,C=0;const S=v.matrixWorldInverse;for(let x=0,O=g.length;x<O;x++){const w=g[x];if(w.isDirectionalLight){const U=r.directional[_];U.direction.setFromMatrixPosition(w.matrixWorld),c.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(c),U.direction.transformDirection(S),_++}else if(w.isSpotLight){const U=r.spot[M];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(w.matrixWorld),c.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(c),U.direction.transformDirection(S),M++}else if(w.isRectAreaLight){const U=r.rectArea[A];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(S),h.identity(),f.copy(w.matrixWorld),f.premultiply(S),h.extractRotation(f),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),A++}else if(w.isPointLight){const U=r.point[y];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(S),y++}else if(w.isHemisphereLight){const U=r.hemi[C];U.direction.setFromMatrixPosition(w.matrixWorld),U.direction.transformDirection(S),C++}}}return{setup:d,setupView:p,state:r}}function yx(o){const e=new wC(o),i=[],r=[];function c(v){g.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function DC(o){let e=new WeakMap;function i(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new yx(o),e.set(c,[d])):f>=h.length?(d=new yx(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const UC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function LC(o,e,i){let r=new qp;const c=new he,f=new he,h=new sn,d=new tb({depthPacking:uT}),p=new eb,g={},v=i.maxTextureSize,_={[ds]:ti,[ti]:ds,[Ta]:Ta},y=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:UC,fragmentShader:NC}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const A=new Ti;A.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new jn(A,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rx;let x=this.type;this.render=function(B,P,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const E=o.getRenderTarget(),T=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),W=o.state;W.setBlending(fs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const tt=x!==Ea&&this.type===Ea,ft=x===Ea&&this.type!==Ea;for(let lt=0,X=B.length;lt<X;lt++){const ot=B[lt],$=ot.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;c.copy($.mapSize);const yt=$.getFrameExtents();if(c.multiply(yt),f.copy($.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/yt.x),c.x=f.x*yt.x,$.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/yt.y),c.y=f.y*yt.y,$.mapSize.y=f.y)),$.map===null||tt===!0||ft===!0){const Vt=this.type!==Ea?{minFilter:zi,magFilter:zi}:{};$.map!==null&&$.map.dispose(),$.map=new $s(c.x,c.y,Vt),$.map.texture.name=ot.name+".shadowMap",$.camera.updateProjectionMatrix()}o.setRenderTarget($.map),o.clear();const Mt=$.getViewportCount();for(let Vt=0;Vt<Mt;Vt++){const ie=$.getViewport(Vt);h.set(f.x*ie.x,f.y*ie.y,f.x*ie.z,f.y*ie.w),W.viewport(h),$.updateMatrices(ot,Vt),r=$.getFrustum(),U(P,H,$.camera,ot,this.type)}$.isPointLightShadow!==!0&&this.type===Ea&&O($,H),$.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(E,T,z)};function O(B,P){const H=e.update(C);y.defines.VSM_SAMPLES!==B.blurSamples&&(y.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new $s(c.x,c.y)),y.uniforms.shadow_pass.value=B.map.texture,y.uniforms.resolution.value=B.mapSize,y.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(P,null,H,y,C,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(P,null,H,M,C,null)}function w(B,P,H,E){let T=null;const z=H.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(z!==void 0)T=z;else if(T=H.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const W=T.uuid,tt=P.uuid;let ft=g[W];ft===void 0&&(ft={},g[W]=ft);let lt=ft[tt];lt===void 0&&(lt=T.clone(),ft[tt]=lt,P.addEventListener("dispose",j)),T=lt}if(T.visible=P.visible,T.wireframe=P.wireframe,E===Ea?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:_[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,H.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const W=o.properties.get(T);W.light=H}return T}function U(B,P,H,E,T){if(B.visible===!1)return;if(B.layers.test(P.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&T===Ea)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,B.matrixWorld);const tt=e.update(B),ft=B.material;if(Array.isArray(ft)){const lt=tt.groups;for(let X=0,ot=lt.length;X<ot;X++){const $=lt[X],yt=ft[$.materialIndex];if(yt&&yt.visible){const Mt=w(B,yt,E,T);B.onBeforeShadow(o,B,P,H,tt,Mt,$),o.renderBufferDirect(H,null,tt,Mt,B,$),B.onAfterShadow(o,B,P,H,tt,Mt,$)}}}else if(ft.visible){const lt=w(B,ft,E,T);B.onBeforeShadow(o,B,P,H,tt,lt,null),o.renderBufferDirect(H,null,tt,lt,B,null),B.onAfterShadow(o,B,P,H,tt,lt,null)}}const W=B.children;for(let tt=0,ft=W.length;tt<ft;tt++)U(W[tt],P,H,E,T)}function j(B){B.target.removeEventListener("dispose",j);for(const H in g){const E=g[H],T=B.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}const OC={[Qd]:Jd,[$d]:np,[tp]:ip,[uo]:ep,[Jd]:Qd,[np]:$d,[ip]:tp,[ep]:uo};function PC(o,e){function i(){let V=!1;const It=new sn;let ht=null;const xt=new sn(0,0,0,0);return{setMask:function(Ht){ht!==Ht&&!V&&(o.colorMask(Ht,Ht,Ht,Ht),ht=Ht)},setLocked:function(Ht){V=Ht},setClear:function(Ht,Gt,ce,Ke,vn){vn===!0&&(Ht*=Ke,Gt*=Ke,ce*=Ke),It.set(Ht,Gt,ce,Ke),xt.equals(It)===!1&&(o.clearColor(Ht,Gt,ce,Ke),xt.copy(It))},reset:function(){V=!1,ht=null,xt.set(-1,0,0,0)}}}function r(){let V=!1,It=!1,ht=null,xt=null,Ht=null;return{setReversed:function(Gt){if(It!==Gt){const ce=e.get("EXT_clip_control");It?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);const Ke=Ht;Ht=null,this.setClear(Ke)}It=Gt},getReversed:function(){return It},setTest:function(Gt){Gt?dt(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Gt){ht!==Gt&&!V&&(o.depthMask(Gt),ht=Gt)},setFunc:function(Gt){if(It&&(Gt=OC[Gt]),xt!==Gt){switch(Gt){case Qd:o.depthFunc(o.NEVER);break;case Jd:o.depthFunc(o.ALWAYS);break;case $d:o.depthFunc(o.LESS);break;case uo:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case ep:o.depthFunc(o.GEQUAL);break;case np:o.depthFunc(o.GREATER);break;case ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Gt}},setLocked:function(Gt){V=Gt},setClear:function(Gt){Ht!==Gt&&(It&&(Gt=1-Gt),o.clearDepth(Gt),Ht=Gt)},reset:function(){V=!1,ht=null,xt=null,Ht=null,It=!1}}}function c(){let V=!1,It=null,ht=null,xt=null,Ht=null,Gt=null,ce=null,Ke=null,vn=null;return{setTest:function(Re){V||(Re?dt(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(Re){It!==Re&&!V&&(o.stencilMask(Re),It=Re)},setFunc:function(Re,We,xn){(ht!==Re||xt!==We||Ht!==xn)&&(o.stencilFunc(Re,We,xn),ht=Re,xt=We,Ht=xn)},setOp:function(Re,We,xn){(Gt!==Re||ce!==We||Ke!==xn)&&(o.stencilOp(Re,We,xn),Gt=Re,ce=We,Ke=xn)},setLocked:function(Re){V=Re},setClear:function(Re){vn!==Re&&(o.clearStencil(Re),vn=Re)},reset:function(){V=!1,It=null,ht=null,xt=null,Ht=null,Gt=null,ce=null,Ke=null,vn=null}}}const f=new i,h=new r,d=new c,p=new WeakMap,g=new WeakMap;let v={},_={},y=new WeakMap,M=[],A=null,C=!1,S=null,x=null,O=null,w=null,U=null,j=null,B=null,P=new we(0,0,0),H=0,E=!1,T=null,z=null,W=null,tt=null,ft=null;const lt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ot=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ot>=1):$.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ot>=2);let yt=null,Mt={};const Vt=o.getParameter(o.SCISSOR_BOX),ie=o.getParameter(o.VIEWPORT),_e=new sn().fromArray(Vt),N=new sn().fromArray(ie);function K(V,It,ht,xt){const Ht=new Uint8Array(4),Gt=o.createTexture();o.bindTexture(V,Gt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ce=0;ce<ht;ce++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(It,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,Ht):o.texImage2D(It+ce,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ht);return Gt}const gt={};gt[o.TEXTURE_2D]=K(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=K(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=K(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=K(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),dt(o.DEPTH_TEST),h.setFunc(uo),re(!1),Kt(xv),dt(o.CULL_FACE),G(fs);function dt(V){v[V]!==!0&&(o.enable(V),v[V]=!0)}function Rt(V){v[V]!==!1&&(o.disable(V),v[V]=!1)}function jt(V,It){return _[V]!==It?(o.bindFramebuffer(V,It),_[V]=It,V===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=It),V===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=It),!0):!1}function Ut(V,It){let ht=M,xt=!1;if(V){ht=y.get(It),ht===void 0&&(ht=[],y.set(It,ht));const Ht=V.textures;if(ht.length!==Ht.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Gt=0,ce=Ht.length;Gt<ce;Gt++)ht[Gt]=o.COLOR_ATTACHMENT0+Gt;ht.length=Ht.length,xt=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ht)}function At(V){return A!==V?(o.useProgram(V),A=V,!0):!1}const Ft={[Ys]:o.FUNC_ADD,[zE]:o.FUNC_SUBTRACT,[IE]:o.FUNC_REVERSE_SUBTRACT};Ft[BE]=o.MIN,Ft[FE]=o.MAX;const se={[HE]:o.ZERO,[GE]:o.ONE,[VE]:o.SRC_COLOR,[Zd]:o.SRC_ALPHA,[WE]:o.SRC_ALPHA_SATURATE,[YE]:o.DST_COLOR,[XE]:o.DST_ALPHA,[kE]:o.ONE_MINUS_SRC_COLOR,[Kd]:o.ONE_MINUS_SRC_ALPHA,[qE]:o.ONE_MINUS_DST_COLOR,[jE]:o.ONE_MINUS_DST_ALPHA,[ZE]:o.CONSTANT_COLOR,[KE]:o.ONE_MINUS_CONSTANT_COLOR,[QE]:o.CONSTANT_ALPHA,[JE]:o.ONE_MINUS_CONSTANT_ALPHA};function G(V,It,ht,xt,Ht,Gt,ce,Ke,vn,Re){if(V===fs){C===!0&&(Rt(o.BLEND),C=!1);return}if(C===!1&&(dt(o.BLEND),C=!0),V!==PE){if(V!==S||Re!==E){if((x!==Ys||U!==Ys)&&(o.blendEquation(o.FUNC_ADD),x=Ys,U=Ys),Re)switch(V){case oo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case yv:o.blendFunc(o.ONE,o.ONE);break;case Sv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Mv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case oo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case yv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Sv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Mv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}O=null,w=null,j=null,B=null,P.set(0,0,0),H=0,S=V,E=Re}return}Ht=Ht||It,Gt=Gt||ht,ce=ce||xt,(It!==x||Ht!==U)&&(o.blendEquationSeparate(Ft[It],Ft[Ht]),x=It,U=Ht),(ht!==O||xt!==w||Gt!==j||ce!==B)&&(o.blendFuncSeparate(se[ht],se[xt],se[Gt],se[ce]),O=ht,w=xt,j=Gt,B=ce),(Ke.equals(P)===!1||vn!==H)&&(o.blendColor(Ke.r,Ke.g,Ke.b,vn),P.copy(Ke),H=vn),S=V,E=!1}function $e(V,It){V.side===Ta?Rt(o.CULL_FACE):dt(o.CULL_FACE);let ht=V.side===ti;It&&(ht=!ht),re(ht),V.blending===oo&&V.transparent===!1?G(fs):G(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const xt=V.stencilWrite;d.setTest(xt),xt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ge(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(V){T!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),T=V)}function Kt(V){V!==NE?(dt(o.CULL_FACE),V!==z&&(V===xv?o.cullFace(o.BACK):V===LE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),z=V}function bt(V){V!==W&&(X&&o.lineWidth(V),W=V)}function ge(V,It,ht){V?(dt(o.POLYGON_OFFSET_FILL),(tt!==It||ft!==ht)&&(o.polygonOffset(It,ht),tt=It,ft=ht)):Rt(o.POLYGON_OFFSET_FILL)}function Yt(V){V?dt(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function L(V){V===void 0&&(V=o.TEXTURE0+lt-1),yt!==V&&(o.activeTexture(V),yt=V)}function R(V,It,ht){ht===void 0&&(yt===null?ht=o.TEXTURE0+lt-1:ht=yt);let xt=Mt[ht];xt===void 0&&(xt={type:void 0,texture:void 0},Mt[ht]=xt),(xt.type!==V||xt.texture!==It)&&(yt!==ht&&(o.activeTexture(ht),yt=ht),o.bindTexture(V,It||gt[V]),xt.type=V,xt.texture=It)}function st(){const V=Mt[yt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function vt(){try{o.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{o.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{o.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{o.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{o.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{o.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{o.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{o.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{o.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{o.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(V){_e.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),_e.copy(V))}function Q(V){N.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),N.copy(V))}function Nt(V,It){let ht=g.get(It);ht===void 0&&(ht=new WeakMap,g.set(It,ht));let xt=ht.get(V);xt===void 0&&(xt=o.getUniformBlockIndex(It,V.name),ht.set(V,xt))}function Dt(V,It){const xt=g.get(It).get(V);p.get(It)!==xt&&(o.uniformBlockBinding(It,xt,V.__bindingPointIndex),p.set(It,xt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,Mt={},_={},y=new WeakMap,M=[],A=null,C=!1,S=null,x=null,O=null,w=null,U=null,j=null,B=null,P=new we(0,0,0),H=0,E=!1,T=null,z=null,W=null,tt=null,ft=null,_e.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:dt,disable:Rt,bindFramebuffer:jt,drawBuffers:Ut,useProgram:At,setBlending:G,setMaterial:$e,setFlipSided:re,setCullFace:Kt,setLineWidth:bt,setPolygonOffset:ge,setScissorTest:Yt,activeTexture:L,bindTexture:R,unbindTexture:st,compressedTexImage2D:vt,compressedTexImage3D:St,texImage2D:kt,texImage3D:te,updateUBOMapping:Nt,uniformBlockBinding:Dt,texStorage2D:ve,texStorage3D:Tt,texSubImage2D:_t,texSubImage3D:Wt,compressedTexSubImage2D:zt,compressedTexSubImage3D:Ot,scissor:ee,viewport:Q,reset:pe}}function zC(o,e,i,r,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new he,v=new WeakMap;let _;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,R){return M?new OffscreenCanvas(L,R):Du("canvas")}function C(L,R,st){let vt=1;const St=Yt(L);if((St.width>st||St.height>st)&&(vt=st/Math.max(St.width,St.height)),vt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const _t=Math.floor(vt*St.width),Wt=Math.floor(vt*St.height);_===void 0&&(_=A(_t,Wt));const zt=R?A(_t,Wt):_;return zt.width=_t,zt.height=Wt,zt.getContext("2d").drawImage(L,0,0,_t,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+_t+"x"+Wt+")."),zt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){o.generateMipmap(L)}function O(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(L,R,st,vt,St=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _t=R;if(R===o.RED&&(st===o.FLOAT&&(_t=o.R32F),st===o.HALF_FLOAT&&(_t=o.R16F),st===o.UNSIGNED_BYTE&&(_t=o.R8)),R===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.R8UI),st===o.UNSIGNED_SHORT&&(_t=o.R16UI),st===o.UNSIGNED_INT&&(_t=o.R32UI),st===o.BYTE&&(_t=o.R8I),st===o.SHORT&&(_t=o.R16I),st===o.INT&&(_t=o.R32I)),R===o.RG&&(st===o.FLOAT&&(_t=o.RG32F),st===o.HALF_FLOAT&&(_t=o.RG16F),st===o.UNSIGNED_BYTE&&(_t=o.RG8)),R===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.RG8UI),st===o.UNSIGNED_SHORT&&(_t=o.RG16UI),st===o.UNSIGNED_INT&&(_t=o.RG32UI),st===o.BYTE&&(_t=o.RG8I),st===o.SHORT&&(_t=o.RG16I),st===o.INT&&(_t=o.RG32I)),R===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),st===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),st===o.UNSIGNED_INT&&(_t=o.RGB32UI),st===o.BYTE&&(_t=o.RGB8I),st===o.SHORT&&(_t=o.RGB16I),st===o.INT&&(_t=o.RGB32I)),R===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),st===o.UNSIGNED_INT&&(_t=o.RGBA32UI),st===o.BYTE&&(_t=o.RGBA8I),st===o.SHORT&&(_t=o.RGBA16I),st===o.INT&&(_t=o.RGBA32I)),R===o.RGB&&st===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),R===o.RGBA){const Wt=St?Cu:Le.getTransfer(vt);st===o.FLOAT&&(_t=o.RGBA32F),st===o.HALF_FLOAT&&(_t=o.RGBA16F),st===o.UNSIGNED_BYTE&&(_t=Wt===He?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&e.get("EXT_color_buffer_float"),_t}function U(L,R){let st;return L?R===null||R===Js||R===po?st=o.DEPTH24_STENCIL8:R===ba?st=o.DEPTH32F_STENCIL8:R===Sl&&(st=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Js||R===po?st=o.DEPTH_COMPONENT24:R===ba?st=o.DEPTH_COMPONENT32F:R===Sl&&(st=o.DEPTH_COMPONENT16),st}function j(L,R){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==zi&&L.minFilter!==Qi?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function B(L){const R=L.target;R.removeEventListener("dispose",B),H(R),R.isVideoTexture&&v.delete(R)}function P(L){const R=L.target;R.removeEventListener("dispose",P),T(R)}function H(L){const R=r.get(L);if(R.__webglInit===void 0)return;const st=L.source,vt=y.get(st);if(vt){const St=vt[R.__cacheKey];St.usedTimes--,St.usedTimes===0&&E(L),Object.keys(vt).length===0&&y.delete(st)}r.remove(L)}function E(L){const R=r.get(L);o.deleteTexture(R.__webglTexture);const st=L.source,vt=y.get(st);delete vt[R.__cacheKey],h.memory.textures--}function T(L){const R=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(R.__webglFramebuffer[vt]))for(let St=0;St<R.__webglFramebuffer[vt].length;St++)o.deleteFramebuffer(R.__webglFramebuffer[vt][St]);else o.deleteFramebuffer(R.__webglFramebuffer[vt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[vt])}else{if(Array.isArray(R.__webglFramebuffer))for(let vt=0;vt<R.__webglFramebuffer.length;vt++)o.deleteFramebuffer(R.__webglFramebuffer[vt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let vt=0;vt<R.__webglColorRenderbuffer.length;vt++)R.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[vt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const st=L.textures;for(let vt=0,St=st.length;vt<St;vt++){const _t=r.get(st[vt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),h.memory.textures--),r.remove(st[vt])}r.remove(L)}let z=0;function W(){z=0}function tt(){const L=z;return L>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+c.maxTextures),z+=1,L}function ft(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function lt(L,R){const st=r.get(L);if(L.isVideoTexture&&bt(L),L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){const vt=L.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(st,L,R);return}}i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+R)}function X(L,R){const st=r.get(L);if(L.version>0&&st.__version!==L.version){N(st,L,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+R)}function ot(L,R){const st=r.get(L);if(L.version>0&&st.__version!==L.version){N(st,L,R);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+R)}function $(L,R){const st=r.get(L);if(L.version>0&&st.__version!==L.version){K(st,L,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+R)}const yt={[rp]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},Mt={[zi]:o.NEAREST,[lT]:o.NEAREST_MIPMAP_NEAREST,[Kc]:o.NEAREST_MIPMAP_LINEAR,[Qi]:o.LINEAR,[gd]:o.LINEAR_MIPMAP_NEAREST,[Zs]:o.LINEAR_MIPMAP_LINEAR},Vt={[hT]:o.NEVER,[vT]:o.ALWAYS,[dT]:o.LESS,[Gx]:o.LEQUAL,[pT]:o.EQUAL,[gT]:o.GEQUAL,[mT]:o.GREATER,[_T]:o.NOTEQUAL};function ie(L,R){if(R.type===ba&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Qi||R.magFilter===gd||R.magFilter===Kc||R.magFilter===Zs||R.minFilter===Qi||R.minFilter===gd||R.minFilter===Kc||R.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,yt[R.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,yt[R.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,yt[R.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Mt[R.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Mt[R.minFilter]),R.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Vt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===zi||R.minFilter!==Kc&&R.minFilter!==Zs||R.type===ba&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const st=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,c.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function _e(L,R){let st=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",B));const vt=R.source;let St=y.get(vt);St===void 0&&(St={},y.set(vt,St));const _t=ft(R);if(_t!==L.__cacheKey){St[_t]===void 0&&(St[_t]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,st=!0),St[_t].usedTimes++;const Wt=St[L.__cacheKey];Wt!==void 0&&(St[L.__cacheKey].usedTimes--,Wt.usedTimes===0&&E(R)),L.__cacheKey=_t,L.__webglTexture=St[_t].texture}return st}function N(L,R,st){let vt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(vt=o.TEXTURE_3D);const St=_e(L,R),_t=R.source;i.bindTexture(vt,L.__webglTexture,o.TEXTURE0+st);const Wt=r.get(_t);if(_t.version!==Wt.__version||St===!0){i.activeTexture(o.TEXTURE0+st);const zt=Le.getPrimaries(Le.workingColorSpace),Ot=R.colorSpace===us?null:Le.getPrimaries(R.colorSpace),ve=R.colorSpace===us||zt===Ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Tt=C(R.image,!1,c.maxTextureSize);Tt=ge(R,Tt);const kt=f.convert(R.format,R.colorSpace),te=f.convert(R.type);let ee=w(R.internalFormat,kt,te,R.colorSpace,R.isVideoTexture);ie(vt,R);let Q;const Nt=R.mipmaps,Dt=R.isVideoTexture!==!0,pe=Wt.__version===void 0||St===!0,V=_t.dataReady,It=j(R,Tt);if(R.isDepthTexture)ee=U(R.format===mo,R.type),pe&&(Dt?i.texStorage2D(o.TEXTURE_2D,1,ee,Tt.width,Tt.height):i.texImage2D(o.TEXTURE_2D,0,ee,Tt.width,Tt.height,0,kt,te,null));else if(R.isDataTexture)if(Nt.length>0){Dt&&pe&&i.texStorage2D(o.TEXTURE_2D,It,ee,Nt[0].width,Nt[0].height);for(let ht=0,xt=Nt.length;ht<xt;ht++)Q=Nt[ht],Dt?V&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Q.width,Q.height,kt,te,Q.data):i.texImage2D(o.TEXTURE_2D,ht,ee,Q.width,Q.height,0,kt,te,Q.data);R.generateMipmaps=!1}else Dt?(pe&&i.texStorage2D(o.TEXTURE_2D,It,ee,Tt.width,Tt.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Tt.width,Tt.height,kt,te,Tt.data)):i.texImage2D(o.TEXTURE_2D,0,ee,Tt.width,Tt.height,0,kt,te,Tt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Dt&&pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ee,Nt[0].width,Nt[0].height,Tt.depth);for(let ht=0,xt=Nt.length;ht<xt;ht++)if(Q=Nt[ht],R.format!==Pi)if(kt!==null)if(Dt){if(V)if(R.layerUpdates.size>0){const Ht=Kv(Q.width,Q.height,R.format,R.type);for(const Gt of R.layerUpdates){const ce=Q.data.subarray(Gt*Ht/Q.data.BYTES_PER_ELEMENT,(Gt+1)*Ht/Q.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,Gt,Q.width,Q.height,1,kt,ce)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,Tt.depth,kt,Q.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,ee,Q.width,Q.height,Tt.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,Tt.depth,kt,te,Q.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,ee,Q.width,Q.height,Tt.depth,0,kt,te,Q.data)}else{Dt&&pe&&i.texStorage2D(o.TEXTURE_2D,It,ee,Nt[0].width,Nt[0].height);for(let ht=0,xt=Nt.length;ht<xt;ht++)Q=Nt[ht],R.format!==Pi?kt!==null?Dt?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,Q.width,Q.height,kt,Q.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,ee,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?V&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Q.width,Q.height,kt,te,Q.data):i.texImage2D(o.TEXTURE_2D,ht,ee,Q.width,Q.height,0,kt,te,Q.data)}else if(R.isDataArrayTexture)if(Dt){if(pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ee,Tt.width,Tt.height,Tt.depth),V)if(R.layerUpdates.size>0){const ht=Kv(Tt.width,Tt.height,R.format,R.type);for(const xt of R.layerUpdates){const Ht=Tt.data.subarray(xt*ht/Tt.data.BYTES_PER_ELEMENT,(xt+1)*ht/Tt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Tt.width,Tt.height,1,kt,te,Ht)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,kt,te,Tt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Tt.width,Tt.height,Tt.depth,0,kt,te,Tt.data);else if(R.isData3DTexture)Dt?(pe&&i.texStorage3D(o.TEXTURE_3D,It,ee,Tt.width,Tt.height,Tt.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,kt,te,Tt.data)):i.texImage3D(o.TEXTURE_3D,0,ee,Tt.width,Tt.height,Tt.depth,0,kt,te,Tt.data);else if(R.isFramebufferTexture){if(pe)if(Dt)i.texStorage2D(o.TEXTURE_2D,It,ee,Tt.width,Tt.height);else{let ht=Tt.width,xt=Tt.height;for(let Ht=0;Ht<It;Ht++)i.texImage2D(o.TEXTURE_2D,Ht,ee,ht,xt,0,kt,te,null),ht>>=1,xt>>=1}}else if(Nt.length>0){if(Dt&&pe){const ht=Yt(Nt[0]);i.texStorage2D(o.TEXTURE_2D,It,ee,ht.width,ht.height)}for(let ht=0,xt=Nt.length;ht<xt;ht++)Q=Nt[ht],Dt?V&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,kt,te,Q):i.texImage2D(o.TEXTURE_2D,ht,ee,kt,te,Q);R.generateMipmaps=!1}else if(Dt){if(pe){const ht=Yt(Tt);i.texStorage2D(o.TEXTURE_2D,It,ee,ht.width,ht.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,te,Tt)}else i.texImage2D(o.TEXTURE_2D,0,ee,kt,te,Tt);S(R)&&x(vt),Wt.__version=_t.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function K(L,R,st){if(R.image.length!==6)return;const vt=_e(L,R),St=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+st);const _t=r.get(St);if(St.version!==_t.__version||vt===!0){i.activeTexture(o.TEXTURE0+st);const Wt=Le.getPrimaries(Le.workingColorSpace),zt=R.colorSpace===us?null:Le.getPrimaries(R.colorSpace),Ot=R.colorSpace===us||Wt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);const ve=R.isCompressedTexture||R.image[0].isCompressedTexture,Tt=R.image[0]&&R.image[0].isDataTexture,kt=[];for(let xt=0;xt<6;xt++)!ve&&!Tt?kt[xt]=C(R.image[xt],!0,c.maxCubemapSize):kt[xt]=Tt?R.image[xt].image:R.image[xt],kt[xt]=ge(R,kt[xt]);const te=kt[0],ee=f.convert(R.format,R.colorSpace),Q=f.convert(R.type),Nt=w(R.internalFormat,ee,Q,R.colorSpace),Dt=R.isVideoTexture!==!0,pe=_t.__version===void 0||vt===!0,V=St.dataReady;let It=j(R,te);ie(o.TEXTURE_CUBE_MAP,R);let ht;if(ve){Dt&&pe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,It,Nt,te.width,te.height);for(let xt=0;xt<6;xt++){ht=kt[xt].mipmaps;for(let Ht=0;Ht<ht.length;Ht++){const Gt=ht[Ht];R.format!==Pi?ee!==null?Dt?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,0,0,Gt.width,Gt.height,ee,Gt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,Nt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,0,0,Gt.width,Gt.height,ee,Q,Gt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,Nt,Gt.width,Gt.height,0,ee,Q,Gt.data)}}}else{if(ht=R.mipmaps,Dt&&pe){ht.length>0&&It++;const xt=Yt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,It,Nt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){Dt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,kt[xt].width,kt[xt].height,ee,Q,kt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Nt,kt[xt].width,kt[xt].height,0,ee,Q,kt[xt].data);for(let Ht=0;Ht<ht.length;Ht++){const ce=ht[Ht].image[xt].image;Dt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,0,0,ce.width,ce.height,ee,Q,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,Nt,ce.width,ce.height,0,ee,Q,ce.data)}}else{Dt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ee,Q,kt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Nt,ee,Q,kt[xt]);for(let Ht=0;Ht<ht.length;Ht++){const Gt=ht[Ht];Dt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,0,0,ee,Q,Gt.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,Nt,ee,Q,Gt.image[xt])}}}S(R)&&x(o.TEXTURE_CUBE_MAP),_t.__version=St.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function gt(L,R,st,vt,St,_t){const Wt=f.convert(st.format,st.colorSpace),zt=f.convert(st.type),Ot=w(st.internalFormat,Wt,zt,st.colorSpace),ve=r.get(R),Tt=r.get(st);if(Tt.__renderTarget=R,!ve.__hasExternalTextures){const kt=Math.max(1,R.width>>_t),te=Math.max(1,R.height>>_t);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,_t,Ot,kt,te,R.depth,0,Wt,zt,null):i.texImage2D(St,_t,Ot,kt,te,0,Wt,zt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,St,Tt.__webglTexture,0,re(R)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,St,Tt.__webglTexture,_t),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(L,R,st){if(o.bindRenderbuffer(o.RENDERBUFFER,L),R.depthBuffer){const vt=R.depthTexture,St=vt&&vt.isDepthTexture?vt.type:null,_t=U(R.stencilBuffer,St),Wt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,zt=re(R);Kt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,zt,_t,R.width,R.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,zt,_t,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,_t,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Wt,o.RENDERBUFFER,L)}else{const vt=R.textures;for(let St=0;St<vt.length;St++){const _t=vt[St],Wt=f.convert(_t.format,_t.colorSpace),zt=f.convert(_t.type),Ot=w(_t.internalFormat,Wt,zt,_t.colorSpace),ve=re(R);st&&Kt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,Ot,R.width,R.height):Kt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,Ot,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Ot,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=r.get(R.depthTexture);vt.__renderTarget=R,(!vt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),lt(R.depthTexture,0);const St=vt.__webglTexture,_t=re(R);if(R.depthTexture.format===lo)Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(R.depthTexture.format===mo)Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function jt(L){const R=r.get(L),st=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const vt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),vt){const St=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,vt.removeEventListener("dispose",St)};vt.addEventListener("dispose",St),R.__depthDisposeCallback=St}R.__boundDepthTexture=vt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Rt(R.__webglFramebuffer,L)}else if(st){R.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[vt]),R.__webglDepthbuffer[vt]===void 0)R.__webglDepthbuffer[vt]=o.createRenderbuffer(),dt(R.__webglDepthbuffer[vt],L,!1);else{const St=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=R.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,_t)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),dt(R.__webglDepthbuffer,L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(L,R,st){const vt=r.get(L);R!==void 0&&gt(vt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&jt(L)}function At(L){const R=L.texture,st=r.get(L),vt=r.get(R);L.addEventListener("dispose",P);const St=L.textures,_t=L.isWebGLCubeRenderTarget===!0,Wt=St.length>1;if(Wt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=R.version,h.memory.textures++),_t){st.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer[zt]=[];for(let Ot=0;Ot<R.mipmaps.length;Ot++)st.__webglFramebuffer[zt][Ot]=o.createFramebuffer()}else st.__webglFramebuffer[zt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer=[];for(let zt=0;zt<R.mipmaps.length;zt++)st.__webglFramebuffer[zt]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(Wt)for(let zt=0,Ot=St.length;zt<Ot;zt++){const ve=r.get(St[zt]);ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&Kt(L)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let zt=0;zt<St.length;zt++){const Ot=St[zt];st.__webglColorRenderbuffer[zt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[zt]);const ve=f.convert(Ot.format,Ot.colorSpace),Tt=f.convert(Ot.type),kt=w(Ot.internalFormat,ve,Tt,Ot.colorSpace,L.isXRRenderTarget===!0),te=re(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,kt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,st.__webglColorRenderbuffer[zt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(st.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),ie(o.TEXTURE_CUBE_MAP,R);for(let zt=0;zt<6;zt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ot=0;Ot<R.mipmaps.length;Ot++)gt(st.__webglFramebuffer[zt][Ot],L,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ot);else gt(st.__webglFramebuffer[zt],L,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);S(R)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Wt){for(let zt=0,Ot=St.length;zt<Ot;zt++){const ve=St[zt],Tt=r.get(ve);i.bindTexture(o.TEXTURE_2D,Tt.__webglTexture),ie(o.TEXTURE_2D,ve),gt(st.__webglFramebuffer,L,ve,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,0),S(ve)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let zt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(zt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(zt,vt.__webglTexture),ie(zt,R),R.mipmaps&&R.mipmaps.length>0)for(let Ot=0;Ot<R.mipmaps.length;Ot++)gt(st.__webglFramebuffer[Ot],L,R,o.COLOR_ATTACHMENT0,zt,Ot);else gt(st.__webglFramebuffer,L,R,o.COLOR_ATTACHMENT0,zt,0);S(R)&&x(zt),i.unbindTexture()}L.depthBuffer&&jt(L)}function Ft(L){const R=L.textures;for(let st=0,vt=R.length;st<vt;st++){const St=R[st];if(S(St)){const _t=O(L),Wt=r.get(St).__webglTexture;i.bindTexture(_t,Wt),x(_t),i.unbindTexture()}}}const se=[],G=[];function $e(L){if(L.samples>0){if(Kt(L)===!1){const R=L.textures,st=L.width,vt=L.height;let St=o.COLOR_BUFFER_BIT;const _t=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Wt=r.get(L),zt=R.length>1;if(zt)for(let Ot=0;Ot<R.length;Ot++)i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Ot=0;Ot<R.length;Ot++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),zt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ot]);const ve=r.get(R[Ot]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,st,vt,0,0,st,vt,St,o.NEAREST),p===!0&&(se.length=0,G.length=0,se.push(o.COLOR_ATTACHMENT0+Ot),L.depthBuffer&&L.resolveDepthBuffer===!1&&(se.push(_t),G.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),zt)for(let Ot=0;Ot<R.length;Ot++){i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,Wt.__webglColorRenderbuffer[Ot]);const ve=r.get(R[Ot]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Wt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,ve,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const R=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function re(L){return Math.min(c.maxSamples,L.samples)}function Kt(L){const R=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function bt(L){const R=h.render.frame;v.get(L)!==R&&(v.set(L,R),L.update())}function ge(L,R){const st=L.colorSpace,vt=L.format,St=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||st!==_o&&st!==us&&(Le.getTransfer(st)===He?(vt!==Pi||St!==Ca)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),R}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(g.width=L.naturalWidth||L.width,g.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(g.width=L.displayWidth,g.height=L.displayHeight):(g.width=L.width,g.height=L.height),g}this.allocateTextureUnit=tt,this.resetTextureUnits=W,this.setTexture2D=lt,this.setTexture2DArray=X,this.setTexture3D=ot,this.setTextureCube=$,this.rebindTextures=Ut,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Kt}function IC(o,e){function i(r,c=us){let f;const h=Le.getTransfer(c);if(r===Ca)return o.UNSIGNED_BYTE;if(r===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Nx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Dx)return o.BYTE;if(r===Ux)return o.SHORT;if(r===Sl)return o.UNSIGNED_SHORT;if(r===Fp)return o.INT;if(r===Js)return o.UNSIGNED_INT;if(r===ba)return o.FLOAT;if(r===El)return o.HALF_FLOAT;if(r===Lx)return o.ALPHA;if(r===Ox)return o.RGB;if(r===Pi)return o.RGBA;if(r===Px)return o.LUMINANCE;if(r===zx)return o.LUMINANCE_ALPHA;if(r===lo)return o.DEPTH_COMPONENT;if(r===mo)return o.DEPTH_STENCIL;if(r===Ix)return o.RED;if(r===Vp)return o.RED_INTEGER;if(r===Bx)return o.RG;if(r===kp)return o.RG_INTEGER;if(r===Xp)return o.RGBA_INTEGER;if(r===Su||r===Mu||r===Eu||r===Tu)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Su)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Su)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lp||r===cp||r===up||r===fp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===up)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hp||r===dp||r===pp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===hp||r===dp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mp||r===_p||r===gp||r===vp||r===xp||r===yp||r===Sp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===xp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Sp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ep)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bu||r===wp||r===Dp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===bu)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fx||r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===bu)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Up)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Np)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===po?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const BC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class HC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const c=new Yn,f=e.properties.get(c);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ps({vertexShader:BC,fragmentShader:FC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new jn(new Qs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GC extends nr{constructor(e,i){super();const r=this;let c=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,_=null,y=null,M=null,A=null;const C=new HC,S=i.getContextAttributes();let x=null,O=null;const w=[],U=[],j=new he;let B=null;const P=new Ei;P.viewport=new sn;const H=new Ei;H.viewport=new sn;const E=[P,H],T=new rb;let z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=w[N];return K===void 0&&(K=new Bd,w[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=w[N];return K===void 0&&(K=new Bd,w[N]=K),K.getGripSpace()},this.getHand=function(N){let K=w[N];return K===void 0&&(K=new Bd,w[N]=K),K.getHandSpace()};function tt(N){const K=U.indexOf(N.inputSource);if(K===-1)return;const gt=w[K];gt!==void 0&&(gt.update(N.inputSource,N.frame,g||h),gt.dispatchEvent({type:N.type,data:N.inputSource}))}function ft(){c.removeEventListener("select",tt),c.removeEventListener("selectstart",tt),c.removeEventListener("selectend",tt),c.removeEventListener("squeeze",tt),c.removeEventListener("squeezestart",tt),c.removeEventListener("squeezeend",tt),c.removeEventListener("end",ft),c.removeEventListener("inputsourceschange",lt);for(let N=0;N<w.length;N++){const K=U[N];K!==null&&(U[N]=null,w[N].disconnect(K))}z=null,W=null,C.reset(),e.setRenderTarget(x),M=null,y=null,_=null,c=null,O=null,_e.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(j.width,j.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){f=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(N){g=N},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return _},this.getFrame=function(){return A},this.getSession=function(){return c},this.setSession=async function(N){if(c=N,c!==null){if(x=e.getRenderTarget(),c.addEventListener("select",tt),c.addEventListener("selectstart",tt),c.addEventListener("selectend",tt),c.addEventListener("squeeze",tt),c.addEventListener("squeezestart",tt),c.addEventListener("squeezeend",tt),c.addEventListener("end",ft),c.addEventListener("inputsourceschange",lt),S.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,dt=null,Rt=null;S.depth&&(Rt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,gt=S.stencil?mo:lo,dt=S.stencil?po:Js);const jt={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};_=new XRWebGLBinding(c,i),y=_.createProjectionLayer(jt),c.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),O=new $s(y.textureWidth,y.textureHeight,{format:Pi,type:Ca,depthTexture:new Qx(y.textureWidth,y.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,i,gt),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new $s(M.framebufferWidth,M.framebufferHeight,{format:Pi,type:Ca,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await c.requestReferenceSpace(d),_e.setContext(c),_e.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function lt(N){for(let K=0;K<N.removed.length;K++){const gt=N.removed[K],dt=U.indexOf(gt);dt>=0&&(U[dt]=null,w[dt].disconnect(gt))}for(let K=0;K<N.added.length;K++){const gt=N.added[K];let dt=U.indexOf(gt);if(dt===-1){for(let jt=0;jt<w.length;jt++)if(jt>=U.length){U.push(gt),dt=jt;break}else if(U[jt]===null){U[jt]=gt,dt=jt;break}if(dt===-1)break}const Rt=w[dt];Rt&&Rt.connect(gt)}}const X=new at,ot=new at;function $(N,K,gt){X.setFromMatrixPosition(K.matrixWorld),ot.setFromMatrixPosition(gt.matrixWorld);const dt=X.distanceTo(ot),Rt=K.projectionMatrix.elements,jt=gt.projectionMatrix.elements,Ut=Rt[14]/(Rt[10]-1),At=Rt[14]/(Rt[10]+1),Ft=(Rt[9]+1)/Rt[5],se=(Rt[9]-1)/Rt[5],G=(Rt[8]-1)/Rt[0],$e=(jt[8]+1)/jt[0],re=Ut*G,Kt=Ut*$e,bt=dt/(-G+$e),ge=bt*-G;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ge),N.translateZ(bt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Rt[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Yt=Ut+bt,L=At+bt,R=re-ge,st=Kt+(dt-ge),vt=Ft*At/L*Yt,St=se*At/L*Yt;N.projectionMatrix.makePerspective(R,st,vt,St,Yt,L),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function yt(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(c===null)return;let K=N.near,gt=N.far;C.texture!==null&&(C.depthNear>0&&(K=C.depthNear),C.depthFar>0&&(gt=C.depthFar)),T.near=H.near=P.near=K,T.far=H.far=P.far=gt,(z!==T.near||W!==T.far)&&(c.updateRenderState({depthNear:T.near,depthFar:T.far}),z=T.near,W=T.far),P.layers.mask=N.layers.mask|2,H.layers.mask=N.layers.mask|4,T.layers.mask=P.layers.mask|H.layers.mask;const dt=N.parent,Rt=T.cameras;yt(T,dt);for(let jt=0;jt<Rt.length;jt++)yt(Rt[jt],dt);Rt.length===2?$(T,P,H):T.projectionMatrix.copy(P.projectionMatrix),Mt(N,T,dt)};function Mt(N,K,gt){gt===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(gt.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Op*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(N){p=N,y!==null&&(y.fixedFoveation=N),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=N)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(T)};let Vt=null;function ie(N,K){if(v=K.getViewerPose(g||h),A=K,v!==null){const gt=v.views;M!==null&&(e.setRenderTargetFramebuffer(O,M.framebuffer),e.setRenderTarget(O));let dt=!1;gt.length!==T.cameras.length&&(T.cameras.length=0,dt=!0);for(let Ut=0;Ut<gt.length;Ut++){const At=gt[Ut];let Ft=null;if(M!==null)Ft=M.getViewport(At);else{const G=_.getViewSubImage(y,At);Ft=G.viewport,Ut===0&&(e.setRenderTargetTextures(O,G.colorTexture,y.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(O))}let se=E[Ut];se===void 0&&(se=new Ei,se.layers.enable(Ut),se.viewport=new sn,E[Ut]=se),se.matrix.fromArray(At.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(At.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Ut===0&&(T.matrix.copy(se.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),dt===!0&&T.cameras.push(se)}const Rt=c.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&_){const Ut=_.getDepthInformation(gt[0]);Ut&&Ut.isValid&&Ut.texture&&C.init(e,Ut,c.renderState)}}for(let gt=0;gt<w.length;gt++){const dt=U[gt],Rt=w[gt];dt!==null&&Rt!==void 0&&Rt.update(dt,K,g||h)}Vt&&Vt(N,K),K.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:K}),A=null}const _e=new ty;_e.setAnimationLoop(ie),this.setAnimationLoop=function(N){Vt=N},this.dispose=function(){}}}const ks=new $i,VC=new en;function kC(o,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function r(S,x){x.color.getRGB(S.fogColor.value,Wx(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function c(S,x,O,w,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),_(S,x)):x.isMeshPhongMaterial?(f(S,x),v(S,x)):x.isMeshStandardMaterial?(f(S,x),y(S,x),x.isMeshPhysicalMaterial&&M(S,x,U)):x.isMeshMatcapMaterial?(f(S,x),A(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),C(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&d(S,x)):x.isPointsMaterial?p(S,x,O,w):x.isSpriteMaterial?g(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===ti&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===ti&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const O=e.get(x),w=O.envMap,U=O.envMapRotation;w&&(S.envMap.value=w,ks.copy(U),ks.x*=-1,ks.y*=-1,ks.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),S.envMapRotation.value.setFromMatrix4(VC.makeRotationFromEuler(ks)),S.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function d(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,O,w){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*O,S.scale.value=w*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function g(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function _(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function y(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,O){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ti&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function A(S,x){x.matcap&&(S.matcap.value=x.matcap)}function C(S,x){const O=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function XC(o,e,i,r){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,w){const U=w.program;r.uniformBlockBinding(O,U)}function g(O,w){let U=c[O.id];U===void 0&&(A(O),U=v(O),c[O.id]=U,O.addEventListener("dispose",S));const j=w.program;r.updateUBOMapping(O,j);const B=e.render.frame;f[O.id]!==B&&(y(O),f[O.id]=B)}function v(O){const w=_();O.__bindingPointIndex=w;const U=o.createBuffer(),j=O.__size,B=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,j,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,w,U),U}function _(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(O){const w=c[O.id],U=O.uniforms,j=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,w);for(let B=0,P=U.length;B<P;B++){const H=Array.isArray(U[B])?U[B]:[U[B]];for(let E=0,T=H.length;E<T;E++){const z=H[E];if(M(z,B,E,j)===!0){const W=z.__offset,tt=Array.isArray(z.value)?z.value:[z.value];let ft=0;for(let lt=0;lt<tt.length;lt++){const X=tt[lt],ot=C(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,W+ft,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,ft),ft+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,w,U,j){const B=O.value,P=w+"_"+U;if(j[P]===void 0)return typeof B=="number"||typeof B=="boolean"?j[P]=B:j[P]=B.clone(),!0;{const H=j[P];if(typeof B=="number"||typeof B=="boolean"){if(H!==B)return j[P]=B,!0}else if(H.equals(B)===!1)return H.copy(B),!0}return!1}function A(O){const w=O.uniforms;let U=0;const j=16;for(let P=0,H=w.length;P<H;P++){const E=Array.isArray(w[P])?w[P]:[w[P]];for(let T=0,z=E.length;T<z;T++){const W=E[T],tt=Array.isArray(W.value)?W.value:[W.value];for(let ft=0,lt=tt.length;ft<lt;ft++){const X=tt[ft],ot=C(X),$=U%j,yt=$%ot.boundary,Mt=$+yt;U+=yt,Mt!==0&&j-Mt<ot.storage&&(U+=j-Mt),W.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=U,U+=ot.storage}}}const B=U%j;return B>0&&(U+=j-B),O.__size=U,O.__cache={},this}function C(O){const w={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(w.boundary=4,w.storage=4):O.isVector2?(w.boundary=8,w.storage=8):O.isVector3||O.isColor?(w.boundary=16,w.storage=12):O.isVector4?(w.boundary=16,w.storage=16):O.isMatrix3?(w.boundary=48,w.storage=48):O.isMatrix4?(w.boundary=64,w.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),w}function S(O){const w=O.target;w.removeEventListener("dispose",S);const U=h.indexOf(w.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(c[w.id]),delete c[w.id],delete f[w.id]}function x(){for(const O in c)o.deleteBuffer(c[O]);h=[],c={},f={}}return{bind:p,update:g,dispose:x}}class jC{constructor(e={}){const{canvas:i=ST(),context:r=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const A=new Uint32Array(4),C=new Int32Array(4);let S=null,x=null;const O=[],w=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mi,this.toneMapping=hs,this.toneMappingExposure=1;const U=this;let j=!1,B=0,P=0,H=null,E=-1,T=null;const z=new sn,W=new sn;let tt=null;const ft=new we(0);let lt=0,X=i.width,ot=i.height,$=1,yt=null,Mt=null;const Vt=new sn(0,0,X,ot),ie=new sn(0,0,X,ot);let _e=!1;const N=new qp;let K=!1,gt=!1;this.transmissionResolutionScale=1;const dt=new en,Rt=new en,jt=new at,Ut=new sn,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function se(){return H===null?$:1}let G=r;function $e(D,J){return i.getContext(D,J)}try{const D={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bp}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),G===null){const J="webgl2";if(G=$e(J,D),G===null)throw $e(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let re,Kt,bt,ge,Yt,L,R,st,vt,St,_t,Wt,zt,Ot,ve,Tt,kt,te,ee,Q,Nt,Dt,pe,V;function It(){re=new eR(G),re.init(),Dt=new IC(G,re),Kt=new WA(G,re,e,Dt),bt=new PC(G,re),Kt.reverseDepthBuffer&&y&&bt.buffers.depth.setReversed(!0),ge=new aR(G),Yt=new MC,L=new zC(G,re,bt,Yt,Kt,Dt,ge),R=new KA(U),st=new tR(U),vt=new ub(G),pe=new YA(G,vt),St=new nR(G,vt,ge,pe),_t=new rR(G,St,vt,ge),ee=new sR(G,Kt,L),Tt=new ZA(Yt),Wt=new SC(U,R,st,re,Kt,pe,Tt),zt=new kC(U,Yt),Ot=new TC,ve=new DC(re),te=new jA(U,R,st,bt,_t,M,p),kt=new LC(U,_t,Kt),V=new XC(G,ge,Kt,bt),Q=new qA(G,re,ge),Nt=new iR(G,re,ge),ge.programs=Wt.programs,U.capabilities=Kt,U.extensions=re,U.properties=Yt,U.renderLists=Ot,U.shadowMap=kt,U.state=bt,U.info=ge}It();const ht=new GC(U,G);this.xr=ht,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const D=re.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=re.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(D){D!==void 0&&($=D,this.setSize(X,ot,!1))},this.getSize=function(D){return D.set(X,ot)},this.setSize=function(D,J,ct=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=D,ot=J,i.width=Math.floor(D*$),i.height=Math.floor(J*$),ct===!0&&(i.style.width=D+"px",i.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(X*$,ot*$).floor()},this.setDrawingBufferSize=function(D,J,ct){X=D,ot=J,$=ct,i.width=Math.floor(D*ct),i.height=Math.floor(J*ct),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(z)},this.getViewport=function(D){return D.copy(Vt)},this.setViewport=function(D,J,ct,ut){D.isVector4?Vt.set(D.x,D.y,D.z,D.w):Vt.set(D,J,ct,ut),bt.viewport(z.copy(Vt).multiplyScalar($).round())},this.getScissor=function(D){return D.copy(ie)},this.setScissor=function(D,J,ct,ut){D.isVector4?ie.set(D.x,D.y,D.z,D.w):ie.set(D,J,ct,ut),bt.scissor(W.copy(ie).multiplyScalar($).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(D){bt.setScissorTest(_e=D)},this.setOpaqueSort=function(D){yt=D},this.setTransparentSort=function(D){Mt=D},this.getClearColor=function(D){return D.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,ct=!0){let ut=0;if(D){let et=!1;if(H!==null){const Et=H.texture.format;et=Et===Xp||Et===kp||Et===Vp}if(et){const Et=H.texture.type,wt=Et===Ca||Et===Js||Et===Sl||Et===po||Et===Hp||Et===Gp,Ct=te.getClearColor(),Pt=te.getClearAlpha(),ne=Ct.r,oe=Ct.g,$t=Ct.b;wt?(A[0]=ne,A[1]=oe,A[2]=$t,A[3]=Pt,G.clearBufferuiv(G.COLOR,0,A)):(C[0]=ne,C[1]=oe,C[2]=$t,C[3]=Pt,G.clearBufferiv(G.COLOR,0,C))}else ut|=G.COLOR_BUFFER_BIT}J&&(ut|=G.DEPTH_BUFFER_BIT),ct&&(ut|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),te.dispose(),Ot.dispose(),ve.dispose(),Yt.dispose(),R.dispose(),st.dispose(),_t.dispose(),pe.dispose(),V.dispose(),Wt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",On),ht.removeEventListener("sessionend",Al),ta.stop()};function xt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const D=ge.autoReset,J=kt.enabled,ct=kt.autoUpdate,ut=kt.needsUpdate,et=kt.type;It(),ge.autoReset=D,kt.enabled=J,kt.autoUpdate=ct,kt.needsUpdate=ut,kt.type=et}function Gt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ce(D){const J=D.target;J.removeEventListener("dispose",ce),Ke(J)}function Ke(D){vn(D),Yt.remove(D)}function vn(D){const J=Yt.get(D).programs;J!==void 0&&(J.forEach(function(ct){Wt.releaseProgram(ct)}),D.isShaderMaterial&&Wt.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,ct,ut,et,Et){J===null&&(J=At);const wt=et.isMesh&&et.matrixWorld.determinant()<0,Ct=Bu(D,J,ct,ut,et);bt.setMaterial(ut,wt);let Pt=ct.index,ne=1;if(ut.wireframe===!0){if(Pt=St.getWireframeAttribute(ct),Pt===void 0)return;ne=2}const oe=ct.drawRange,$t=ct.attributes.position;let Ce=oe.start*ne,Ue=(oe.start+oe.count)*ne;Et!==null&&(Ce=Math.max(Ce,Et.start*ne),Ue=Math.min(Ue,(Et.start+Et.count)*ne)),Pt!==null?(Ce=Math.max(Ce,0),Ue=Math.min(Ue,Pt.count)):$t!=null&&(Ce=Math.max(Ce,0),Ue=Math.min(Ue,$t.count));const je=Ue-Ce;if(je<0||je===1/0)return;pe.setup(et,ut,Ct,ct,Pt);let Ve,ye=Q;if(Pt!==null&&(Ve=vt.get(Pt),ye=Nt,ye.setIndex(Ve)),et.isMesh)ut.wireframe===!0?(bt.setLineWidth(ut.wireframeLinewidth*se()),ye.setMode(G.LINES)):ye.setMode(G.TRIANGLES);else if(et.isLine){let Zt=ut.linewidth;Zt===void 0&&(Zt=1),bt.setLineWidth(Zt*se()),et.isLineSegments?ye.setMode(G.LINES):et.isLineLoop?ye.setMode(G.LINE_LOOP):ye.setMode(G.LINE_STRIP)}else et.isPoints?ye.setMode(G.POINTS):et.isSprite&&ye.setMode(G.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ye.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Zt=et._multiDrawStarts,Qe=et._multiDrawCounts,Te=et._multiDrawCount,yn=Pt?vt.get(Pt).bytesPerElement:1,Ze=Yt.get(ut).currentProgram.getUniforms();for(let Pn=0;Pn<Te;Pn++)Ze.setValue(G,"_gl_DrawID",Pn),ye.render(Zt[Pn]/yn,Qe[Pn])}else if(et.isInstancedMesh)ye.renderInstances(Ce,je,et.count);else if(ct.isInstancedBufferGeometry){const Zt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Qe=Math.min(ct.instanceCount,Zt);ye.renderInstances(Ce,je,Qe)}else ye.render(Ce,je)};function Re(D,J,ct){D.transparent===!0&&D.side===Ta&&D.forceSinglePass===!1?(D.side=ti,D.needsUpdate=!0,na(D,J,ct),D.side=ds,D.needsUpdate=!0,na(D,J,ct),D.side=Ta):na(D,J,ct)}this.compile=function(D,J,ct=null){ct===null&&(ct=D),x=ve.get(ct),x.init(J),w.push(x),ct.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(x.pushLight(et),et.castShadow&&x.pushShadow(et))}),D!==ct&&D.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(x.pushLight(et),et.castShadow&&x.pushShadow(et))}),x.setupLights();const ut=new Set;return D.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Et=et.material;if(Et)if(Array.isArray(Et))for(let wt=0;wt<Et.length;wt++){const Ct=Et[wt];Re(Ct,ct,et),ut.add(Ct)}else Re(Et,ct,et),ut.add(Et)}),x=w.pop(),ut},this.compileAsync=function(D,J,ct=null){const ut=this.compile(D,J,ct);return new Promise(et=>{function Et(){if(ut.forEach(function(wt){Yt.get(wt).currentProgram.isReady()&&ut.delete(wt)}),ut.size===0){et(D);return}setTimeout(Et,10)}re.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let We=null;function xn(D){We&&We(D)}function On(){ta.stop()}function Al(){ta.start()}const ta=new ty;ta.setAnimationLoop(xn),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(D){We=D,ht.setAnimationLoop(D),D===null?ta.stop():ta.start()},ht.addEventListener("sessionstart",On),ht.addEventListener("sessionend",Al),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(J),J=ht.getCamera()),D.isScene===!0&&D.onBeforeRender(U,D,J,H),x=ve.get(D,w.length),x.init(J),w.push(x),Rt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N.setFromProjectionMatrix(Rt),gt=this.localClippingEnabled,K=Tt.init(this.clippingPlanes,gt),S=Ot.get(D,O.length),S.init(),O.push(S),ht.enabled===!0&&ht.isPresenting===!0){const Et=U.xr.getDepthSensingMesh();Et!==null&&yo(Et,J,-1/0,U.sortObjects)}yo(D,J,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(yt,Mt),Ft=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Ft&&te.addToRenderList(S,D),this.info.render.frame++,K===!0&&Tt.beginShadows();const ct=x.state.shadowsArray;kt.render(ct,D,J),K===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=S.opaque,et=S.transmissive;if(x.setupLights(),J.isArrayCamera){const Et=J.cameras;if(et.length>0)for(let wt=0,Ct=Et.length;wt<Ct;wt++){const Pt=Et[wt];_s(ut,et,D,Pt)}Ft&&te.render(D);for(let wt=0,Ct=Et.length;wt<Ct;wt++){const Pt=Et[wt];ms(S,D,Pt,Pt.viewport)}}else et.length>0&&_s(ut,et,D,J),Ft&&te.render(D),ms(S,D,J);H!==null&&P===0&&(L.updateMultisampleRenderTarget(H),L.updateRenderTargetMipmap(H)),D.isScene===!0&&D.onAfterRender(U,D,J),pe.resetDefaultState(),E=-1,T=null,w.pop(),w.length>0?(x=w[w.length-1],K===!0&&Tt.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function yo(D,J,ct,ut){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||N.intersectsSprite(D)){ut&&Ut.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Rt);const wt=_t.update(D),Ct=D.material;Ct.visible&&S.push(D,wt,Ct,ct,Ut.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||N.intersectsObject(D))){const wt=_t.update(D),Ct=D.material;if(ut&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ut.copy(D.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ut.copy(wt.boundingSphere.center)),Ut.applyMatrix4(D.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ct)){const Pt=wt.groups;for(let ne=0,oe=Pt.length;ne<oe;ne++){const $t=Pt[ne],Ce=Ct[$t.materialIndex];Ce&&Ce.visible&&S.push(D,wt,Ce,ct,Ut.z,$t)}}else Ct.visible&&S.push(D,wt,Ct,ct,Ut.z,null)}}const Et=D.children;for(let wt=0,Ct=Et.length;wt<Ct;wt++)yo(Et[wt],J,ct,ut)}function ms(D,J,ct,ut){const et=D.opaque,Et=D.transmissive,wt=D.transparent;x.setupLightsView(ct),K===!0&&Tt.setGlobalState(U.clippingPlanes,ct),ut&&bt.viewport(z.copy(ut)),et.length>0&&ea(et,J,ct),Et.length>0&&ea(Et,J,ct),wt.length>0&&ea(wt,J,ct),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function _s(D,J,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new $s(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?El:Ca,minFilter:Zs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Et=x.state.transmissionRenderTarget[ut.id],wt=ut.viewport||z;Et.setSize(wt.z*U.transmissionResolutionScale,wt.w*U.transmissionResolutionScale);const Ct=U.getRenderTarget();U.setRenderTarget(Et),U.getClearColor(ft),lt=U.getClearAlpha(),lt<1&&U.setClearColor(16777215,.5),U.clear(),Ft&&te.render(ct);const Pt=U.toneMapping;U.toneMapping=hs;const ne=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),K===!0&&Tt.setGlobalState(U.clippingPlanes,ut),ea(D,ct,ut),L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et),re.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let $t=0,Ce=J.length;$t<Ce;$t++){const Ue=J[$t],je=Ue.object,Ve=Ue.geometry,ye=Ue.material,Zt=Ue.group;if(ye.side===Ta&&je.layers.test(ut.layers)){const Qe=ye.side;ye.side=ti,ye.needsUpdate=!0,Bi(je,ct,ut,Ve,ye,Zt),ye.side=Qe,ye.needsUpdate=!0,oe=!0}}oe===!0&&(L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et))}U.setRenderTarget(Ct),U.setClearColor(ft,lt),ne!==void 0&&(ut.viewport=ne),U.toneMapping=Pt}function ea(D,J,ct){const ut=J.isScene===!0?J.overrideMaterial:null;for(let et=0,Et=D.length;et<Et;et++){const wt=D[et],Ct=wt.object,Pt=wt.geometry,ne=ut===null?wt.material:ut,oe=wt.group;Ct.layers.test(ct.layers)&&Bi(Ct,J,ct,Pt,ne,oe)}}function Bi(D,J,ct,ut,et,Et){D.onBeforeRender(U,J,ct,ut,et,Et),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(U,J,ct,ut,D,Et),et.transparent===!0&&et.side===Ta&&et.forceSinglePass===!1?(et.side=ti,et.needsUpdate=!0,U.renderBufferDirect(ct,J,ut,et,D,Et),et.side=ds,et.needsUpdate=!0,U.renderBufferDirect(ct,J,ut,et,D,Et),et.side=Ta):U.renderBufferDirect(ct,J,ut,et,D,Et),D.onAfterRender(U,J,ct,ut,et,Et)}function na(D,J,ct){J.isScene!==!0&&(J=At);const ut=Yt.get(D),et=x.state.lights,Et=x.state.shadowsArray,wt=et.state.version,Ct=Wt.getParameters(D,et.state,Et,J,ct),Pt=Wt.getProgramCacheKey(Ct);let ne=ut.programs;ut.environment=D.isMeshStandardMaterial?J.environment:null,ut.fog=J.fog,ut.envMap=(D.isMeshStandardMaterial?st:R).get(D.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,ne===void 0&&(D.addEventListener("dispose",ce),ne=new Map,ut.programs=ne);let oe=ne.get(Pt);if(oe!==void 0){if(ut.currentProgram===oe&&ut.lightsStateVersion===wt)return So(D,Ct),oe}else Ct.uniforms=Wt.getUniforms(D),D.onBeforeCompile(Ct,U),oe=Wt.acquireProgram(Ct,Pt),ne.set(Pt,oe),ut.uniforms=Ct.uniforms;const $t=ut.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($t.clippingPlanes=Tt.uniform),So(D,Ct),ut.needsLights=Mo(D),ut.lightsStateVersion=wt,ut.needsLights&&($t.ambientLightColor.value=et.state.ambient,$t.lightProbe.value=et.state.probe,$t.directionalLights.value=et.state.directional,$t.directionalLightShadows.value=et.state.directionalShadow,$t.spotLights.value=et.state.spot,$t.spotLightShadows.value=et.state.spotShadow,$t.rectAreaLights.value=et.state.rectArea,$t.ltc_1.value=et.state.rectAreaLTC1,$t.ltc_2.value=et.state.rectAreaLTC2,$t.pointLights.value=et.state.point,$t.pointLightShadows.value=et.state.pointShadow,$t.hemisphereLights.value=et.state.hemi,$t.directionalShadowMap.value=et.state.directionalShadowMap,$t.directionalShadowMatrix.value=et.state.directionalShadowMatrix,$t.spotShadowMap.value=et.state.spotShadowMap,$t.spotLightMatrix.value=et.state.spotLightMatrix,$t.spotLightMap.value=et.state.spotLightMap,$t.pointShadowMap.value=et.state.pointShadowMap,$t.pointShadowMatrix.value=et.state.pointShadowMatrix),ut.currentProgram=oe,ut.uniformsList=null,oe}function wa(D){if(D.uniformsList===null){const J=D.currentProgram.getUniforms();D.uniformsList=Ru.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function So(D,J){const ct=Yt.get(D);ct.outputColorSpace=J.outputColorSpace,ct.batching=J.batching,ct.batchingColor=J.batchingColor,ct.instancing=J.instancing,ct.instancingColor=J.instancingColor,ct.instancingMorph=J.instancingMorph,ct.skinning=J.skinning,ct.morphTargets=J.morphTargets,ct.morphNormals=J.morphNormals,ct.morphColors=J.morphColors,ct.morphTargetsCount=J.morphTargetsCount,ct.numClippingPlanes=J.numClippingPlanes,ct.numIntersection=J.numClipIntersection,ct.vertexAlphas=J.vertexAlphas,ct.vertexTangents=J.vertexTangents,ct.toneMapping=J.toneMapping}function Bu(D,J,ct,ut,et){J.isScene!==!0&&(J=At),L.resetTextureUnits();const Et=J.fog,wt=ut.isMeshStandardMaterial?J.environment:null,Ct=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_o,Pt=(ut.isMeshStandardMaterial?st:R).get(ut.envMap||wt),ne=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,oe=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),$t=!!ct.morphAttributes.position,Ce=!!ct.morphAttributes.normal,Ue=!!ct.morphAttributes.color;let je=hs;ut.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(je=U.toneMapping);const Ve=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ye=Ve!==void 0?Ve.length:0,Zt=Yt.get(ut),Qe=x.state.lights;if(K===!0&&(gt===!0||D!==T)){const bn=D===T&&ut.id===E;Tt.setState(ut,D,bn)}let Te=!1;ut.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Qe.state.version||Zt.outputColorSpace!==Ct||et.isBatchedMesh&&Zt.batching===!1||!et.isBatchedMesh&&Zt.batching===!0||et.isBatchedMesh&&Zt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Zt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Zt.instancing===!1||!et.isInstancedMesh&&Zt.instancing===!0||et.isSkinnedMesh&&Zt.skinning===!1||!et.isSkinnedMesh&&Zt.skinning===!0||et.isInstancedMesh&&Zt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Zt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Zt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Zt.instancingMorph===!1&&et.morphTexture!==null||Zt.envMap!==Pt||ut.fog===!0&&Zt.fog!==Et||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Tt.numPlanes||Zt.numIntersection!==Tt.numIntersection)||Zt.vertexAlphas!==ne||Zt.vertexTangents!==oe||Zt.morphTargets!==$t||Zt.morphNormals!==Ce||Zt.morphColors!==Ue||Zt.toneMapping!==je||Zt.morphTargetsCount!==ye)&&(Te=!0):(Te=!0,Zt.__version=ut.version);let yn=Zt.currentProgram;Te===!0&&(yn=na(ut,J,et));let Ze=!1,Pn=!1,Da=!1;const ke=yn.getUniforms(),on=Zt.uniforms;if(bt.useProgram(yn.program)&&(Ze=!0,Pn=!0,Da=!0),ut.id!==E&&(E=ut.id,Pn=!0),Ze||T!==D){bt.buffers.depth.getReversed()?(dt.copy(D.projectionMatrix),ET(dt),TT(dt),ke.setValue(G,"projectionMatrix",dt)):ke.setValue(G,"projectionMatrix",D.projectionMatrix),ke.setValue(G,"viewMatrix",D.matrixWorldInverse);const An=ke.map.cameraPosition;An!==void 0&&An.setValue(G,jt.setFromMatrixPosition(D.matrixWorld)),Kt.logarithmicDepthBuffer&&ke.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&ke.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,Pn=!0,Da=!0)}if(et.isSkinnedMesh){ke.setOptional(G,et,"bindMatrix"),ke.setOptional(G,et,"bindMatrixInverse");const bn=et.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),ke.setValue(G,"boneTexture",bn.boneTexture,L))}et.isBatchedMesh&&(ke.setOptional(G,et,"batchingTexture"),ke.setValue(G,"batchingTexture",et._matricesTexture,L),ke.setOptional(G,et,"batchingIdTexture"),ke.setValue(G,"batchingIdTexture",et._indirectTexture,L),ke.setOptional(G,et,"batchingColorTexture"),et._colorsTexture!==null&&ke.setValue(G,"batchingColorTexture",et._colorsTexture,L));const dn=ct.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ee.update(et,ct,yn),(Pn||Zt.receiveShadow!==et.receiveShadow)&&(Zt.receiveShadow=et.receiveShadow,ke.setValue(G,"receiveShadow",et.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(on.envMap.value=Pt,on.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&J.environment!==null&&(on.envMapIntensity.value=J.environmentIntensity),Pn&&(ke.setValue(G,"toneMappingExposure",U.toneMappingExposure),Zt.needsLights&&Rl(on,Da),Et&&ut.fog===!0&&zt.refreshFogUniforms(on,Et),zt.refreshMaterialUniforms(on,ut,$,ot,x.state.transmissionRenderTarget[D.id]),Ru.upload(G,wa(Zt),on,L)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Ru.upload(G,wa(Zt),on,L),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&ke.setValue(G,"center",et.center),ke.setValue(G,"modelViewMatrix",et.modelViewMatrix),ke.setValue(G,"normalMatrix",et.normalMatrix),ke.setValue(G,"modelMatrix",et.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const bn=ut.uniformsGroups;for(let An=0,ir=bn.length;An<ir;An++){const ia=bn[An];V.update(ia,yn),V.bind(ia,yn)}}return yn}function Rl(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Mo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(D,J,ct){Yt.get(D.texture).__webglTexture=J,Yt.get(D.depthTexture).__webglTexture=ct;const ut=Yt.get(D);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=ct===void 0,ut.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,J){const ct=Yt.get(D);ct.__webglFramebuffer=J,ct.__useDefaultFramebuffer=J===void 0};const gs=G.createFramebuffer();this.setRenderTarget=function(D,J=0,ct=0){H=D,B=J,P=ct;let ut=!0,et=null,Et=!1,wt=!1;if(D){const Pt=Yt.get(D);if(Pt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(G.FRAMEBUFFER,null),ut=!1;else if(Pt.__webglFramebuffer===void 0)L.setupRenderTarget(D);else if(Pt.__hasExternalTextures)L.rebindTextures(D,Yt.get(D.texture).__webglTexture,Yt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const $t=D.depthTexture;if(Pt.__boundDepthTexture!==$t){if($t!==null&&Yt.has($t)&&(D.width!==$t.image.width||D.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(D)}}const ne=D.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(wt=!0);const oe=Yt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(oe[J])?et=oe[J][ct]:et=oe[J],Et=!0):D.samples>0&&L.useMultisampledRTT(D)===!1?et=Yt.get(D).__webglMultisampledFramebuffer:Array.isArray(oe)?et=oe[ct]:et=oe,z.copy(D.viewport),W.copy(D.scissor),tt=D.scissorTest}else z.copy(Vt).multiplyScalar($).floor(),W.copy(ie).multiplyScalar($).floor(),tt=_e;if(ct!==0&&(et=gs),bt.bindFramebuffer(G.FRAMEBUFFER,et)&&ut&&bt.drawBuffers(D,et),bt.viewport(z),bt.scissor(W),bt.setScissorTest(tt),Et){const Pt=Yt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Pt.__webglTexture,ct)}else if(wt){const Pt=Yt.get(D.texture),ne=J;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pt.__webglTexture,ct,ne)}else if(D!==null&&ct!==0){const Pt=Yt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,ct)}E=-1},this.readRenderTargetPixels=function(D,J,ct,ut,et,Et,wt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct){bt.bindFramebuffer(G.FRAMEBUFFER,Ct);try{const Pt=D.texture,ne=Pt.format,oe=Pt.type;if(!Kt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-ut&&ct>=0&&ct<=D.height-et&&G.readPixels(J,ct,ut,et,Dt.convert(ne),Dt.convert(oe),Et)}finally{const Pt=H!==null?Yt.get(H).__webglFramebuffer:null;bt.bindFramebuffer(G.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(D,J,ct,ut,et,Et,wt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct){const Pt=D.texture,ne=Pt.format,oe=Pt.type;if(!Kt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=D.width-ut&&ct>=0&&ct<=D.height-et){bt.bindFramebuffer(G.FRAMEBUFFER,Ct);const $t=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.bufferData(G.PIXEL_PACK_BUFFER,Et.byteLength,G.STREAM_READ),G.readPixels(J,ct,ut,et,Dt.convert(ne),Dt.convert(oe),0);const Ce=H!==null?Yt.get(H).__webglFramebuffer:null;bt.bindFramebuffer(G.FRAMEBUFFER,Ce);const Ue=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await MT(G,Ue,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$t),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Et),G.deleteBuffer($t),G.deleteSync(Ue),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,J=null,ct=0){D.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,D=arguments[1]);const ut=Math.pow(2,-ct),et=Math.floor(D.image.width*ut),Et=Math.floor(D.image.height*ut),wt=J!==null?J.x:0,Ct=J!==null?J.y:0;L.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,ct,0,0,wt,Ct,et,Et),bt.unbindTexture()};const Fu=G.createFramebuffer(),Cl=G.createFramebuffer();this.copyTextureToTexture=function(D,J,ct=null,ut=null,et=0,Et=null){D.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,D=arguments[1],J=arguments[2],Et=arguments[3]||0,ct=null),Et===null&&(et!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=et,et=0):Et=0);let wt,Ct,Pt,ne,oe,$t,Ce,Ue,je;const Ve=D.isCompressedTexture?D.mipmaps[Et]:D.image;if(ct!==null)wt=ct.max.x-ct.min.x,Ct=ct.max.y-ct.min.y,Pt=ct.isBox3?ct.max.z-ct.min.z:1,ne=ct.min.x,oe=ct.min.y,$t=ct.isBox3?ct.min.z:0;else{const dn=Math.pow(2,-et);wt=Math.floor(Ve.width*dn),Ct=Math.floor(Ve.height*dn),D.isDataArrayTexture?Pt=Ve.depth:D.isData3DTexture?Pt=Math.floor(Ve.depth*dn):Pt=1,ne=0,oe=0,$t=0}ut!==null?(Ce=ut.x,Ue=ut.y,je=ut.z):(Ce=0,Ue=0,je=0);const ye=Dt.convert(J.format),Zt=Dt.convert(J.type);let Qe;J.isData3DTexture?(L.setTexture3D(J,0),Qe=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(L.setTexture2DArray(J,0),Qe=G.TEXTURE_2D_ARRAY):(L.setTexture2D(J,0),Qe=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);const Te=G.getParameter(G.UNPACK_ROW_LENGTH),yn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ze=G.getParameter(G.UNPACK_SKIP_PIXELS),Pn=G.getParameter(G.UNPACK_SKIP_ROWS),Da=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ve.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ve.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ne),G.pixelStorei(G.UNPACK_SKIP_ROWS,oe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,$t);const ke=D.isDataArrayTexture||D.isData3DTexture,on=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){const dn=Yt.get(D),bn=Yt.get(J),An=Yt.get(dn.__renderTarget),ir=Yt.get(bn.__renderTarget);bt.bindFramebuffer(G.READ_FRAMEBUFFER,An.__webglFramebuffer),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let ia=0;ia<Pt;ia++)ke&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.get(D).__webglTexture,et,$t+ia),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.get(J).__webglTexture,Et,je+ia)),G.blitFramebuffer(ne,oe,wt,Ct,Ce,Ue,wt,Ct,G.DEPTH_BUFFER_BIT,G.NEAREST);bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(et!==0||D.isRenderTargetTexture||Yt.has(D)){const dn=Yt.get(D),bn=Yt.get(J);bt.bindFramebuffer(G.READ_FRAMEBUFFER,Fu),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Cl);for(let An=0;An<Pt;An++)ke?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.__webglTexture,et,$t+An):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,dn.__webglTexture,et),on?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,Et,je+An):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,Et),et!==0?G.blitFramebuffer(ne,oe,wt,Ct,Ce,Ue,wt,Ct,G.COLOR_BUFFER_BIT,G.NEAREST):on?G.copyTexSubImage3D(Qe,Et,Ce,Ue,je+An,ne,oe,wt,Ct):G.copyTexSubImage2D(Qe,Et,Ce,Ue,ne,oe,wt,Ct);bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Qe,Et,Ce,Ue,je,wt,Ct,Pt,ye,Zt,Ve.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(Qe,Et,Ce,Ue,je,wt,Ct,Pt,ye,Ve.data):G.texSubImage3D(Qe,Et,Ce,Ue,je,wt,Ct,Pt,ye,Zt,Ve):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Et,Ce,Ue,wt,Ct,ye,Zt,Ve.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Et,Ce,Ue,Ve.width,Ve.height,ye,Ve.data):G.texSubImage2D(G.TEXTURE_2D,Et,Ce,Ue,wt,Ct,ye,Zt,Ve);G.pixelStorei(G.UNPACK_ROW_LENGTH,Te),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),G.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Da),Et===0&&J.generateMipmaps&&G.generateMipmap(Qe),bt.unbindTexture()},this.copyTextureToTexture3D=function(D,J,ct=null,ut=null,et=0){return D.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ut=arguments[1]||null,D=arguments[2],J=arguments[3],et=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,J,ct,ut,et)},this.initRenderTarget=function(D){Yt.get(D).__webglFramebuffer===void 0&&L.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?L.setTextureCube(D,0):D.isData3DTexture?L.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?L.setTexture2DArray(D,0):L.setTexture2D(D,0),bt.unbindTexture()},this.resetState=function(){B=0,P=0,H=null,bt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const Sx={type:"change"},Qp={type:"start"},sy={type:"end"},yu=new Yp,Mx=new cs,YC=Math.cos(70*yT.DEG2RAD),mn=new at,$n=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wd=1e-6;class qC extends lb{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ro.ROTATE,MIDDLE:ro.DOLLY,RIGHT:ro.PAN},this.touches={ONE:io.ROTATE,TWO:io.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new tr,this._lastTargetPosition=new at,this._quat=new tr().setFromUnitVectors(e.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zv,this._sphericalDelta=new Zv,this._scale=1,this._panOffset=new at,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new at,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ZC.bind(this),this._onPointerDown=WC.bind(this),this._onPointerUp=KC.bind(this),this._onContextMenu=iw.bind(this),this._onMouseWheel=$C.bind(this),this._onKeyDown=tw.bind(this),this._onTouchStart=ew.bind(this),this._onTouchMove=nw.bind(this),this._onMouseDown=QC.bind(this),this._onMouseMove=JC.bind(this),this._interceptControlDown=aw.bind(this),this._interceptControlUp=sw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sx),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(r)&&isFinite(c)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),c<-Math.PI?c+=$n:c>Math.PI&&(c-=$n),r<=c?this._spherical.theta=Math.max(r,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+c)/2?Math.max(r,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new at(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new at(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(yu.origin.copy(this.object.position),yu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yu.direction))<YC?this.object.lookAt(this.target):(Mx.setFromNormalAndCoplanarPoint(this.object.up,this.target),yu.intersectPlane(Mx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wd||this._lastTargetPosition.distanceToSquared(this.target)>Wd?(this.dispatchEvent(Sx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;mn.copy(c).sub(this.target);let f=mn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),c=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=c/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._rotateStart.set(r,c)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panStart.set(r,c)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),c=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(c,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panEnd.set(r,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new he,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function WC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function ZC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function KC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sy),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function QC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ro.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case ro.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case ro.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Qp)}function JC(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function $C(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(Qp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(sy))}function tw(o){this.enabled!==!1&&this._handleKeyDown(o)}function ew(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case io.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case io.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case io.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case io.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Qp)}function nw(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function iw(o){this.enabled!==!1&&o.preventDefault()}function aw(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sw(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rw(o,e,i){const r=document.createElement("canvas");r.width=512,r.height=192;const c=r.getContext("2d");c.fillStyle="rgba(11, 18, 32, 0.94)",c.fillRect(4,4,504,184),c.strokeStyle=i,c.lineWidth=10,c.strokeRect(6,6,500,180),c.fillStyle="#f8fafc",c.font="bold 44px system-ui, sans-serif",c.textAlign="center",c.fillText(o,256,82),c.fillStyle="#cbd5e1",c.font="bold 40px system-ui, sans-serif",c.fillText(e,256,144);const f=new $T(r);return f.anisotropy=4,f}const ow=({width:o,height:e,blockedCells:i,blockedEdges:r,routes:c,playbackStep:f,annotationMode:h,showGrid:d,showRoutes:p,selectedAgv:g,cameraPreset:v})=>{const _=Qt.useRef(null),y=Qt.useRef(new Map),M=Qt.useRef(null),A=Qt.useRef(null),C=Qt.useRef(null),S=Qt.useRef(null),x=(O,w)=>[O-o/2+.5,-(w-e/2+.5)];return Qt.useEffect(()=>{const O=_.current;if(!O)return;const w=new ZT;w.background=new we("#0b1220"),M.current=w;const U=new Ei(45,O.clientWidth/Math.max(1,O.clientHeight),.1,200);U.position.set(0,Math.max(o,e)*1.15,Math.max(o,e)*.95),A.current=U;const j=new jC({antialias:!0});j.setSize(O.clientWidth,O.clientHeight),j.setPixelRatio(Math.min(window.devicePixelRatio,2)),O.innerHTML="",O.appendChild(j.domElement);const B=new qC(U,j.domElement);B.enableDamping=!0,B.maxPolarAngle=Math.PI/2-.05,C.current=B,w.add(new sb(16777215,.75));const P=new ab(16777215,.85);P.position.set(8,18,10),w.add(P);const H=new ao;w.add(H),S.current=H;let E=0;const T=()=>{E=requestAnimationFrame(T),B.update(),j.render(w,U)};T();const z=()=>{O&&(U.aspect=O.clientWidth/Math.max(1,O.clientHeight),U.updateProjectionMatrix(),j.setSize(O.clientWidth,O.clientHeight))};return window.addEventListener("resize",z),()=>{cancelAnimationFrame(E),window.removeEventListener("resize",z),B.dispose(),j.dispose()}},[o,e]),Qt.useEffect(()=>{const O=A.current,w=C.current;if(!O||!w)return;const U=Math.max(o,e);v==="top"?O.position.set(0,U*1.45,.01):v==="low"?O.position.set(U*.65,U*.42,U*.85):O.position.set(U*.8,U*1.05,U*.95),w.target.set(0,0,0),w.update()},[v,o,e]),Qt.useEffect(()=>{const O=S.current;if(!O)return;O.clear(),y.current.clear();const w=new jn(new Qs(o+.4,e+.4),new _u({color:"#152036",roughness:.9}));if(w.rotation.x=-Math.PI/2,O.add(w),d){const B=new ob(Math.max(o,e),Math.max(o,e),"#2c3f63","#1e2c47");B.position.y=.005,O.add(B)}const U=new _u({color:"#334155",roughness:.7});for(const[B,P]of i){const[H,E]=x(B,P),T=new jn(new er(.82,.75,.82),U);T.position.set(H,.375,E),O.add(T)}if(p)for(const B of c){const P=Ks(B.agv_id),H=g!==null&&g!==B.agv_id,E=B.waypoints.map(tt=>{const[ft,lt]=x(tt.x,tt.y);return new at(ft,.018,lt)});if(E.length>=2){const tt=new Pp(new Ti().setFromPoints(E),new Nu({color:P,transparent:!0,opacity:H?.2:.95}));O.add(tt)}const[T,z]=x(B.goal[0],B.goal[1]),W=new jn(new Qs(.55,.55),new Uu({color:P,transparent:!0,opacity:.35}));W.rotation.x=-Math.PI/2,W.position.set(T,.012,z),O.add(W)}Ax(c,r,i,h,g).forEach((B,P)=>{const[H,E]=x(B.x,B.y),[T,z]=x(B.anchorX,B.anchorY),W=rw(B.line1,B.line2,B.color),tt=new jn(new Qs(B.w*.95,B.h*.95),new Uu({map:W,transparent:!0,depthWrite:!1}));if(tt.rotation.x=-Math.PI/2,tt.position.set(H,.024+P*5e-4,E),O.add(tt),Math.hypot(H-T,E-z)>.08){const ft=new Pp(new Ti().setFromPoints([new at(T,.021,z),new at(H,.021,E)]),new Nu({color:B.color,transparent:!0,opacity:.7}));O.add(ft)}});for(const B of c){const P=Ks(B.agv_id),H=new ao,E=new jn(new er(.52,.22,.38),new _u({color:P,roughness:.4}));E.position.y=.14,H.add(E);const T=new jn(new Zp(.11,.22,8),new _u({color:"#0b1220"}));T.rotation.z=-Math.PI/2,T.position.set(.26,.16,0),H.add(T),O.add(H),y.current.set(B.agv_id,H)}},[o,e,i,r,c,h,d,p,g]),Qt.useEffect(()=>{for(const O of c){const w=y.current.get(O.agv_id);if(!w)continue;const U=bx(O,f),[j,B]=x(U.x,U.y);w.position.set(j,0,B),w.rotation.y=U.headingRad}},[c,f,o,e]),F.jsx("div",{ref:_,style:{width:"100%",height:"100%",minHeight:460}})},lw=()=>{var Tt,kt,te,ee;const[o,e]=Qt.useState(()=>pv()),[i,r]=Qt.useState(()=>pv()),[c,f]=Qt.useState(!1),[h,d]=Qt.useState(!1),[p,g]=Qt.useState(()=>localStorage.getItem("agv_twin_qs_seen")!=="1"),v=!o,[_,y]=Qt.useState(()=>o?"connecting":"connected"),[M,A]=Qt.useState([]),[C,S]=Qt.useState("scenario_1_heading_astar"),[x,O]=Qt.useState(!1),[w,U]=Qt.useState(null),[j,B]=Qt.useState(null),[P,H]=Qt.useState(!1),[E,T]=Qt.useState(1),[z,W]=Qt.useState("random"),[tt,ft]=Qt.useState(!1),[lt,X]=Qt.useState(.5),[ot,$]=Qt.useState(101),[yt,Mt]=Qt.useState("2d"),[Vt,ie]=Qt.useState("iso"),[_e,N]=Qt.useState("summary"),[K,gt]=Qt.useState(!0),[dt,Rt]=Qt.useState(!0),[jt,Ut]=Qt.useState(!0),[At,Ft]=Qt.useState(null),[se,G]=Qt.useState(!1),[$e,re]=Qt.useState(1),[Kt,bt]=Qt.useState(0),ge=Qt.useRef(null),Yt=Qt.useMemo(()=>!w||!w.routes.length?0:Math.max(...w.routes.map(Q=>Q.steps),1),[w]),L=()=>{g(Q=>{const Nt=!Q;return localStorage.setItem("agv_twin_qs_seen","1"),Nt})},R=Qt.useCallback(async Q=>{if(B(null),!Q){y("connected");try{const Nt=await TE();A(Nt.scenarios);const Dt=await mv("scenario_1_heading_astar",!1);U(Dt),bt(0)}catch(Nt){B(Nt instanceof Error?Nt.message:"Failed to load static replay files")}return}y("connecting");try{await AE(Q);const Nt=await RE(Q);A(Nt.scenarios),y("connected");const Dt=await _v(Q,{scenario_id:"scenario_1_heading_astar",seed:101,k_orders:1,strategy:"random",enable_repair:!1,w_t:.5,w_e:.5});U(Dt),bt(0)}catch(Nt){y("unavailable"),B(Nt instanceof Error?Nt.message:"Live backend unavailable")}},[]);Qt.useEffect(()=>{R(o)},[o,R]);const st=Qt.useCallback(async(Q,Nt)=>{H(!0),B(null),G(!1);try{const Dt=await mv(Q,Nt);U(Dt),bt(0),Ft(null)}catch(Dt){B(Dt instanceof Error?Dt.message:"Failed to load replay")}finally{H(!1)}},[]),vt=Q=>{S(Q);const Nt=Q==="scenario_5_dynamic_blockage";O(Nt);const Dt=M.find(pe=>pe.id===Q);Dt&&(T(Dt.default_k),W(Dt.default_strategy),ft(Dt.default_repair),$(Dt.default_seed)),v&&st(Q,Nt)},St=Qt.useCallback(async Q=>{const Nt=Q||C;if(v){await st(Nt,x);return}if(_==="connected"){H(!0),B(null),G(!1);try{const Dt=M.find(V=>V.id===Nt),pe=await _v(o,{scenario_id:Nt,seed:Q&&Dt?Dt.default_seed:ot,k_orders:Q&&Dt?Dt.default_k:E,strategy:Q&&Dt?Dt.default_strategy:z,enable_repair:Q&&Dt?Dt.default_repair:tt,w_t:Number(lt.toFixed(2)),w_e:Number((1-lt).toFixed(2))});U(pe),bt(0),Ft(null)}catch(Dt){B(Dt instanceof Error?Dt.message:"Planning failed")}finally{H(!1)}}},[o,v,_,C,x,st,M,ot,E,z,tt,lt]);Qt.useEffect(()=>{if(!se||!w)return;let Q=performance.now(),Nt=0;const Dt=pe=>{const V=(pe-Q)/1e3;Q=pe,bt(It=>{const ht=It+V*$e*1.5;return ht>=Yt?(G(!1),Yt):ht}),Nt=requestAnimationFrame(Dt)};return Nt=requestAnimationFrame(Dt),()=>cancelAnimationFrame(Nt)},[se,w,$e,Yt]);const _t=async()=>{if(!w)return;const Q=!x;O(Q),await st(w.scenario.id,Q)},Wt=async(Q,Nt)=>{if(w){if(v){(w.scenario.id==="scenario_5_dynamic_blockage"||w.scenario.id==="scenario_6_complete_fleet")&&await _t();return}H(!0),B(null);try{const pe=w.blocked_edges.some(V=>V.u[0]===Q[0]&&V.u[1]===Q[1]&&V.v[0]===Nt[0]&&V.v[1]===Nt[1]||V.v[0]===Q[0]&&V.v[1]===Q[1]&&V.u[0]===Nt[0]&&V.u[1]===Nt[1])?await wE(o,w.simulation_id):await CE(o,w.simulation_id,Q,Nt,Math.max(1,Math.floor(Kt)));U(pe),G(!1)}catch(Dt){B(Dt instanceof Error?Dt.message:"Edge blockage update failed")}finally{H(!1)}}},zt=async Q=>{if(w)try{const Nt=v?bE(w,Q):await DE(o,w.simulation_id,Q),Dt=new Blob([Nt],{type:Q==="json"?"application/json":"text/csv"}),pe=URL.createObjectURL(Dt),V=document.createElement("a");V.href=pe,V.download=`agv_sim_${w.scenario.id}_seed${w.config.seed}.${Q}`,V.click(),URL.revokeObjectURL(pe)}catch(Nt){B(Nt instanceof Error?Nt.message:"Export failed")}},Ot=Qt.useMemo(()=>!w||At===null?null:w.routes.find(Q=>Q.agv_id===At)||null,[w,At]),ve=(w==null?void 0:w.scenario.id)==="scenario_5_dynamic_blockage"||(w==null?void 0:w.scenario.id)==="scenario_6_complete_fleet";return F.jsxs("div",{ref:ge,className:"twin-shell",children:[F.jsxs("header",{className:"twin-topbar",children:[F.jsxs("div",{className:"twin-brand",children:[F.jsx(nE,{size:20,color:"#14b8a6"}),F.jsx("span",{children:"AGV Fleet Digital Twin"}),F.jsx("a",{href:"../index.html",className:"twin-btn",style:{textDecoration:"none",fontSize:"0.78rem"},children:"Research Site"})]}),F.jsxs("div",{className:"twin-nav-group",children:[F.jsx("select",{"aria-label":"Scenario selector",className:"twin-select",value:C,onChange:Q=>vt(Q.target.value),children:M.map(Q=>F.jsx("option",{value:Q.id,children:Q.title},Q.id))}),F.jsx("button",{className:`twin-btn ${yt==="2d"?"twin-btn-active":""}`,onClick:()=>Mt("2d"),children:"2D Map"}),F.jsx("button",{className:`twin-btn ${yt==="3d"?"twin-btn-active":""}`,onClick:()=>Mt("3d"),children:"3D Twin"}),F.jsxs("button",{className:"twin-badge",onClick:()=>f(!0),title:"Configure live FastAPI backend URL (optional)",children:[F.jsx("span",{className:`twin-dot ${v||_==="connected"?"twin-dot-ok":_==="connecting"?"twin-dot-warn":"twin-dot-err"}`}),v?"Static Replay Mode":_==="connected"?"Live API Connected":"Live API Offline"]}),F.jsx("button",{className:"twin-btn",onClick:()=>{bt(0),G(!1)},title:"Reset playback",children:F.jsx(gE,{size:14})}),F.jsx("button",{className:"twin-btn",onClick:()=>{var Q,Nt;return(Nt=(Q=ge.current)==null?void 0:Q.requestFullscreen)==null?void 0:Nt.call(Q)},title:"Fullscreen",children:F.jsx(fE,{size:14})}),F.jsxs("button",{className:"twin-btn",onClick:()=>d(!0),title:"Methodology & Assumptions",children:[F.jsx(lE,{size:14})," Help"]})]})]}),F.jsx("div",{style:{padding:"0.5rem 0.75rem 0"},children:F.jsxs("div",{style:{background:"var(--twin-surface)",border:"1px solid var(--twin-border)",borderRadius:8,padding:"0.5rem 0.75rem"},children:[F.jsxs("button",{onClick:L,style:{background:"none",border:"none",color:"var(--twin-text)",fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:0,fontSize:"0.86rem"},children:[F.jsx("span",{children:"Judge Quick Start & Definitions"}),p?F.jsx(rE,{size:16}):F.jsx(aE,{size:16})]}),p&&F.jsxs("div",{style:{marginTop:"0.5rem",fontSize:"0.8rem",color:"var(--twin-muted)",lineHeight:1.5},children:[F.jsx("p",{style:{margin:"0 0 0.4rem",color:"var(--twin-text)"},children:"This digital twin visualises routes computed by our heading-aware, time–energy Python planner across six deterministic scenarios. All physical parameters are assumed toy defaults in a discrete point-agent collision model with no hardware validation (the optional congestion penalty showed no one-shot benefit)."}),F.jsxs("p",{style:{margin:"0 0 0.4rem"},children:[F.jsx("strong",{children:"4-Step Guide:"})," (1) Pick a scenario above → (2) Press ",F.jsx("strong",{children:"Play"})," → (3) Switch ",F.jsx("strong",{children:"2D Map / 3D Twin"})," → (4) Toggle a corridor blockage in ",F.jsx("strong",{children:"Scenario 5"}),"."]}),F.jsxs("p",{style:{margin:0},children:[F.jsx("strong",{children:"Definitions:"})," ",F.jsx("strong",{children:"TIME"})," = simulated duration (s); ",F.jsx("strong",{children:"ENERGY"})," = modelled drive + turn + idle energy (J); ",F.jsx("strong",{children:"turns"})," = 90°/180° direction changes; ",F.jsx("strong",{children:"waits"})," = 1 s pause steps; ",F.jsx("strong",{children:"certified gap"})," = an upper bound on how far the plan can be from the best possible, not the true gap."]})]})]})}),F.jsxs("div",{className:"twin-main",children:[F.jsxs("aside",{className:"twin-panel",children:[F.jsx("h3",{children:"Planner & Playback"}),F.jsx("button",{className:"twin-btn twin-btn-teal",onClick:()=>St(),disabled:P,children:P?"Loading...":v?"Reload Scenario Replay":"Run Planner (algo.py)"}),F.jsxs("div",{style:{display:"flex",gap:"0.35rem"},children:[F.jsx("button",{className:"twin-btn twin-btn-primary",style:{flex:1},onClick:()=>G(Q=>!Q),disabled:!w,children:se?F.jsxs(F.Fragment,{children:[F.jsx(dE,{size:13})," Pause"]}):F.jsxs(F.Fragment,{children:[F.jsx(mE,{size:13})," Play"]})}),F.jsx("button",{className:"twin-btn",onClick:()=>bt(Q=>Math.min(Yt,Math.floor(Q)+1)),disabled:!w,title:"Step forward",children:F.jsx(SE,{size:13})})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsxs("label",{children:["Playback Step ",F.jsxs("span",{children:[Kt.toFixed(1)," / ",Yt]})]}),F.jsx("input",{type:"range",min:0,max:Math.max(1,Yt),step:.1,value:Kt,onChange:Q=>{G(!1),bt(parseFloat(Q.target.value))}})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Playback Speed"}),F.jsx("select",{className:"twin-select",value:$e,onChange:Q=>re(parseFloat(Q.target.value)),children:[.25,.5,1,2,4].map(Q=>F.jsxs("option",{value:Q,children:[Q,"x"]},Q))})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Floor Cost Labels"}),F.jsxs("select",{className:"twin-select",value:_e,onChange:Q=>N(Q.target.value),children:[F.jsx("option",{value:"summary",children:"Summary (Totals + Key Turns)"}),F.jsx("option",{value:"detailed",children:"Detailed (Every Segment)"}),F.jsx("option",{value:"clean",children:"Clean (Hide Labels)"})]})]}),F.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.35rem"},children:[F.jsx("button",{className:`twin-btn ${K?"twin-btn-active":""}`,onClick:()=>gt(Q=>!Q),children:"Grid"}),F.jsx("button",{className:`twin-btn ${dt?"twin-btn-active":""}`,onClick:()=>Rt(Q=>!Q),children:"Routes"}),F.jsx("button",{className:`twin-btn ${jt?"twin-btn-active":""}`,onClick:()=>Ut(Q=>!Q),children:"Reservations"})]}),v&&ve&&F.jsx("button",{className:"twin-btn twin-btn-active",onClick:_t,children:x?"Unblock Edge (precomputed)":"Block Corridor Edge (precomputed)"}),!v&&F.jsxs(F.Fragment,{children:[F.jsx("h3",{children:"Live Planner Parameters"}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Priority Strategy"}),F.jsxs("select",{className:"twin-select",value:z,onChange:Q=>W(Q.target.value),children:[F.jsx("option",{value:"random",children:"random (Best-of-K)"}),F.jsx("option",{value:"longest_first",children:"longest_first"}),F.jsx("option",{value:"shortest_first",children:"shortest_first"}),F.jsx("option",{value:"most_constrained",children:"most_constrained"}),F.jsx("option",{value:"mixed",children:"mixed"})]})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsxs("label",{children:["Best-of-K Orders ",F.jsx("span",{children:E})]}),F.jsx("input",{type:"range",min:1,max:20,step:1,value:E,onChange:Q=>T(parseInt(Q.target.value,10))})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsxs("label",{children:["Weights W_t / W_E ",F.jsxs("span",{children:[lt.toFixed(2)," / ",(1-lt).toFixed(2)]})]}),F.jsx("input",{type:"range",min:0,max:1,step:.05,value:lt,onChange:Q=>X(parseFloat(Q.target.value))})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Random Seed"}),F.jsx("input",{className:"twin-input",type:"number",min:0,max:999999,value:ot,onChange:Q=>$(parseInt(Q.target.value,10)||0)})]}),F.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"0.45rem",fontSize:"0.82rem",cursor:"pointer"},children:[F.jsx("input",{type:"checkbox",checked:tt,onChange:Q=>ft(Q.target.checked)}),"Enable Local Repair (repair_v3)"]})]}),F.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[F.jsxs("button",{className:"twin-btn",style:{flex:1},onClick:()=>zt("json"),disabled:!w,children:[F.jsx(dv,{size:12})," JSON"]}),F.jsxs("button",{className:"twin-btn",style:{flex:1},onClick:()=>zt("csv"),disabled:!w,children:[F.jsx(dv,{size:12})," CSV"]})]})]}),F.jsxs("section",{className:"twin-viewport-wrap",children:[F.jsxs("div",{className:"twin-viewport-bar",children:[F.jsxs("div",{children:[F.jsx("strong",{children:w?w.scenario.title:"AGV Fleet Digital Twin"}),w&&F.jsxs("span",{style:{color:"var(--twin-muted)",marginLeft:8},children:["(",w.scenario.width,"×",w.scenario.height,", Seed ",w.config.seed,")"]})]}),yt==="3d"&&F.jsxs("div",{style:{display:"flex",gap:4},children:[F.jsx("button",{className:`twin-btn ${Vt==="iso"?"twin-btn-active":""}`,onClick:()=>ie("iso"),children:"Iso"}),F.jsx("button",{className:`twin-btn ${Vt==="top"?"twin-btn-active":""}`,onClick:()=>ie("top"),children:"Top"}),F.jsx("button",{className:`twin-btn ${Vt==="low"?"twin-btn-active":""}`,onClick:()=>ie("low"),children:"Low Angle"})]})]}),v&&F.jsxs("div",{style:{padding:"0.35rem 0.75rem",background:"#112238",borderBottom:"1px solid var(--twin-border)",fontSize:"0.78rem",color:"#93c5fd"},children:["Replay of results computed by the Python planner (no live server). ",w&&w.routes.length>3?"Tap any AGV to inspect its floor labels.":""]}),j&&F.jsx("div",{className:"twin-banner",style:{margin:"0.6rem"},children:j}),F.jsxs("div",{className:"twin-canvas-box",children:[w&&yt==="2d"&&F.jsx(UE,{width:w.scenario.width,height:w.scenario.height,blockedCells:w.scenario.blocked_cells,blockedEdges:w.blocked_edges,routes:w.routes,playbackStep:Kt,annotationMode:_e,showGrid:K,showRoutes:dt,showReservations:jt,selectedAgv:At,onSelectAgv:Ft,onToggleEdgeBlock:Wt}),w&&yt==="3d"&&F.jsx(ow,{width:w.scenario.width,height:w.scenario.height,blockedCells:w.scenario.blocked_cells,blockedEdges:w.blocked_edges,routes:w.routes,playbackStep:Kt,annotationMode:_e,showGrid:K,showRoutes:dt,selectedAgv:At,cameraPreset:Vt})]})]}),F.jsxs("aside",{className:"twin-panel",children:[F.jsx("h3",{children:"Fleet Metrics [Assumed Params]"}),F.jsxs("div",{style:{fontSize:"0.74rem",color:"var(--twin-muted)"},children:[F.jsx("strong",{children:"Model version:"})," v3 unified (J_norm = 0.5·T/2.0 + 0.5·E/5.0, κ=0, quantisation idle included)"]}),w?F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"twin-kpi-grid",children:[F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"AGVs / Done"}),F.jsxs("div",{className:"twin-kpi-val",children:[w.metrics.completed_tasks,"/",w.metrics.total_agvs]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"J_norm"}),F.jsx("div",{className:"twin-kpi-val",children:((Tt=w.metrics.normalized_objective)==null?void 0:Tt.toFixed(2))??"N/A"})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Energy (J)"}),F.jsxs("div",{className:"twin-kpi-val",children:[w.metrics.estimated_energy_J.toFixed(1)," J"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Makespan (s)"}),F.jsxs("div",{className:"twin-kpi-val",children:[w.metrics.makespan_s.toFixed(1)," s"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Sum Completion"}),F.jsxs("div",{className:"twin-kpi-val",children:[w.metrics.sum_completion_s.toFixed(1)," s"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Move / Turn / Wait"}),F.jsxs("div",{className:"twin-kpi-val",style:{fontSize:"0.78rem"},children:[w.metrics.movement_time_s.toFixed(1),"/",w.metrics.turning_time_s.toFixed(1),"/",w.metrics.waiting_time_s.toFixed(1),"s"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Certified Gap"}),F.jsx("div",{className:"twin-kpi-val",children:w.metrics.feasible&&w.metrics.certified_gap_pct!==null?`${w.metrics.certified_gap_pct.toFixed(2)}%`:"N/A"})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Planner CPU Time"}),F.jsxs("div",{className:"twin-kpi-val",children:[(w.metrics.planning_runtime_s*1e3).toFixed(1)," ms"]})]})]}),w.baseline_comparison&&F.jsxs("div",{className:"twin-kpi",style:{borderColor:"#14b8a6"},children:[F.jsx("div",{className:"twin-kpi-lbl",children:"vs B1 Distance-First"}),F.jsxs("div",{style:{fontSize:"0.78rem"},children:["B1 J_norm: ",F.jsx("strong",{children:w.baseline_comparison.j_norm.toFixed(2)})," (",w.baseline_comparison.turns," turns) vs Proposed: ",F.jsx("strong",{children:(kt=w.metrics.normalized_objective)==null?void 0:kt.toFixed(2)})]})]}),w.pre_repair_j_norm!==null&&F.jsxs("div",{className:"twin-kpi",style:{borderColor:"#3b82f6"},children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Local Repair (repair_v3)"}),F.jsxs("div",{style:{fontSize:"0.78rem"},children:["Before: ",F.jsx("strong",{children:w.pre_repair_j_norm.toFixed(3)})," → After: ",F.jsx("strong",{children:(te=w.metrics.normalized_objective)==null?void 0:te.toFixed(3)})]})]}),w.pre_block_j_norm!==null&&F.jsxs("div",{className:"twin-kpi",style:{borderColor:"#f97316"},children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Dynamic Blockage Recovery"}),F.jsxs("div",{style:{fontSize:"0.78rem"},children:["Pre-block: ",F.jsx("strong",{children:w.pre_block_j_norm.toFixed(3)})," → Recovered: ",F.jsx("strong",{children:(ee=w.metrics.normalized_objective)==null?void 0:ee.toFixed(3)})]})]}),w.candidates.length>1&&F.jsxs(F.Fragment,{children:[F.jsxs("h3",{children:["Best-of-K Candidates (",w.candidates.length,")"]}),F.jsx("div",{className:"twin-event-list",style:{maxHeight:130},children:w.candidates.map(Q=>{var Nt,Dt;return F.jsxs("div",{className:"twin-event-item",style:{borderLeftColor:Q.selected?"#22c55e":Q.feasible?"#3b82f6":"#ef4444"},children:["#",Q.order_index," ",Q.selected?"[SELECTED] ":"",Q.feasible?`J=${(Nt=Q.j_norm)==null?void 0:Nt.toFixed(2)} (gap ${(Dt=Q.gap_pct)==null?void 0:Dt.toFixed(1)}%)`:"INFEASIBLE"]},Q.order_index)})})]}),Ot&&F.jsxs(F.Fragment,{children:[F.jsxs("h3",{style:{color:Ks(Ot.agv_id)},children:["AGV-",Ot.agv_id," Segments"]}),F.jsx("div",{className:"twin-event-list",style:{maxHeight:140},children:Ot.segments.map(Q=>F.jsxs("div",{className:"twin-event-item",children:[Q.segment_type.toUpperCase()," [",Q.start_vertex.join(","),"]→[",Q.end_vertex.join(","),"] · ",Q.segment_total_time_s.toFixed(1),"s · ",Q.segment_total_energy_J.toFixed(1),"J"]},Q.segment_id))})]}),F.jsx("h3",{children:"Algorithm Event Log"}),F.jsx("div",{className:"twin-event-list",children:w.events.slice(0,40).map(Q=>F.jsxs("div",{className:"twin-event-item",style:{borderLeftColor:Q.event_type.includes("REJECTED")||Q.event_type.includes("FAILED")?"#ef4444":Q.event_type.includes("BLOCKED")?"#f97316":"#14b8a6"},children:[F.jsxs("strong",{children:["[t=",Q.step,"] ",Q.event_type]}),": ",Q.message]},Q.seq))})]}):F.jsx("p",{style:{color:"var(--twin-muted)",fontSize:"0.82rem"},children:"Loading scenario replay..."})]})]}),c&&F.jsx("div",{className:"twin-modal-backdrop",onClick:()=>f(!1),children:F.jsxs("div",{className:"twin-modal",onClick:Q=>Q.stopPropagation(),children:[F.jsx("h2",{style:{marginTop:0},children:"Optional Live FastAPI Backend"}),F.jsxs("p",{style:{color:"var(--twin-muted)"},children:["By default, the simulator runs in ",F.jsx("strong",{children:"Static Replay Mode"})," using precomputed Python planner JSONs. To run custom seeds or weights live, enter a deployed FastAPI HTTPS URL (or leave empty for Static Replay Mode)."]}),F.jsx("input",{className:"twin-input",style:{width:"100%",marginBottom:"0.75rem"},placeholder:"Leave empty for Static Replay Mode",value:i,onChange:Q=>r(Q.target.value)}),F.jsxs("div",{style:{display:"flex",gap:"0.5rem",justifyContent:"flex-end"},children:[F.jsx("button",{className:"twin-btn",onClick:()=>f(!1),children:"Cancel"}),F.jsxs("button",{className:"twin-btn twin-btn-primary",onClick:()=>{const Q=EE(i);e(Q),f(!1)},children:[F.jsx(xE,{size:13})," Apply"]})]})]})}),h&&F.jsx("div",{className:"twin-modal-backdrop",onClick:()=>d(!1),children:F.jsxs("div",{className:"twin-modal",onClick:Q=>Q.stopPropagation(),children:[F.jsx("h2",{style:{marginTop:0},children:"Methodology & Honest Scope"}),F.jsxs("ul",{children:[F.jsxs("li",{children:[F.jsx("strong",{children:"Single Source of Truth:"})," All routes are computed by the Python planner (",F.jsx("code",{children:"algo.py"}),", ",F.jsx("code",{children:"energy_model.py"}),", ",F.jsx("code",{children:"reservations.py"}),", ",F.jsx("code",{children:"evaluation.py"}),")."]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Normalised Objective:"})," ",F.jsx("code",{children:"J_norm = W_t*(T/T_ref) + W_E*(E/E_ref)"})," with ",F.jsx("code",{children:"W_t + W_E = 1"}),"."]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Floor-Anchored Labels:"})," Time (s) and Energy (J) labels are attached directly to warehouse floor segments in both 2D and 3D."]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Limitations:"})," Simulation with assumed parameters, point-agent collision model, no hardware validation. Congestion penalty is an optional term that showed no one-shot benefit."]})]}),F.jsx("button",{className:"twin-btn twin-btn-primary",onClick:()=>d(!1),children:"Close"})]})})]})};QM.createRoot(document.getElementById("root")).render(F.jsx(kM.StrictMode,{children:F.jsx(lw,{})}));
