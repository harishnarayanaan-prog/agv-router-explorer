(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();function Mx(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var fd={exports:{}},fl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iv;function FM(){if(iv)return fl;iv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,c,f){var h=null;if(f!==void 0&&(h=""+f),c.key!==void 0&&(h=""+c.key),"key"in c){f={};for(var d in c)d!=="key"&&(f[d]=c[d])}else f=c;return c=f.ref,{$$typeof:o,type:r,key:h,ref:c!==void 0?c:null,props:f}}return fl.Fragment=e,fl.jsx=i,fl.jsxs=i,fl}var av;function HM(){return av||(av=1,fd.exports=FM()),fd.exports}var F=HM(),hd={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sv;function GM(){if(sv)return oe;sv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),E=Symbol.iterator;function M(U){return U===null||typeof U!="object"?null:(U=E&&U[E]||U["@@iterator"],typeof U=="function"?U:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function L(U,$,_t){this.props=U,this.context=$,this.refs=y,this.updater=_t||C}L.prototype.isReactComponent={},L.prototype.setState=function(U,$){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,$,"setState")},L.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function O(){}O.prototype=L.prototype;function D(U,$,_t){this.props=U,this.context=$,this.refs=y,this.updater=_t||C}var j=D.prototype=new O;j.constructor=D,S(j,L.prototype),j.isPureReactComponent=!0;var B=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},b=Object.prototype.hasOwnProperty;function T(U,$,_t){var ht=_t.ref;return{$$typeof:o,type:U,key:$,ref:ht!==void 0?ht:null,props:_t}}function I(U,$){return T(U.type,$,U.props)}function W(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function et(U){var $={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(_t){return $[_t]})}var ft=/\/+/g;function ct(U,$){return typeof U=="object"&&U!==null&&U.key!=null?et(""+U.key):$.toString(36)}function X(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(P,P):(U.status="pending",U.then(function($){U.status==="pending"&&(U.status="fulfilled",U.value=$)},function($){U.status==="pending"&&(U.status="rejected",U.reason=$)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function ot(U,$,_t,ht,At){var Ht=typeof U;(Ht==="undefined"||Ht==="boolean")&&(U=null);var Ut=!1;if(U===null)Ut=!0;else switch(Ht){case"bigint":case"string":case"number":Ut=!0;break;case"object":switch(U.$$typeof){case o:case e:Ut=!0;break;case v:return Ut=U._init,ot(Ut(U._payload),$,_t,ht,At)}}if(Ut)return At=At(U),Ut=ht===""?"."+ct(U,0):ht,B(At)?(_t="",Ut!=null&&(_t=Ut.replace(ft,"$&/")+"/"),ot(At,$,_t,"",function(ee){return ee})):At!=null&&(W(At)&&(At=I(At,_t+(At.key==null||U&&U.key===At.key?"":(""+At.key).replace(ft,"$&/")+"/")+Ut)),$.push(At)),1;Ut=0;var Ct=ht===""?".":ht+":";if(B(U))for(var Pt=0;Pt<U.length;Pt++)ht=U[Pt],Ht=Ct+ct(ht,Pt),Ut+=ot(ht,$,_t,Ht,At);else if(Pt=M(U),typeof Pt=="function")for(U=Pt.call(U),Pt=0;!(ht=U.next()).done;)ht=ht.value,Ht=Ct+ct(ht,Pt++),Ut+=ot(ht,$,_t,Ht,At);else if(Ht==="object"){if(typeof U.then=="function")return ot(X(U),$,_t,ht,At);throw $=String(U),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.")}return Ut}function J(U,$,_t){if(U==null)return U;var ht=[],At=0;return ot(U,ht,"","",function(Ht){return $.call(_t,Ht,At++)}),ht}function yt(U){if(U._status===-1){var $=U._result,_t=$();_t.then(function(ht){(U._status===0||U._status===-1)&&(U._status=1,U._result=ht,_t.status===void 0&&(_t.status="fulfilled",_t.value=ht))},function(ht){(U._status===0||U._status===-1)&&(U._status=2,U._result=ht,_t.status===void 0&&(_t.status="rejected",_t.reason=ht))}),U._status===-1&&(U._status=0,U._result=_t)}if(U._status===1)return U._result.default;throw U._result}var St=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var $=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent($))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function kt(U){var $=H.T,_t={};_t.types=$!==null?$.types:null,H.T=_t;try{var ht=U(),At=H.S;At!==null&&At(_t,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(P,St)}catch(Ht){St(Ht)}finally{$!==null&&_t.types!==null&&($.types=_t.types),H.T=$}}function te(U){var $=H.T;if($!==null){var _t=$.types;_t===null?$.types=[U]:_t.indexOf(U)===-1&&_t.push(U)}else kt(te.bind(null,U))}var ve={map:J,forEach:function(U,$,_t){J(U,function(){$.apply(this,arguments)},_t)},count:function(U){var $=0;return J(U,function(){$++}),$},toArray:function(U){return J(U,function($){return $})||[]},only:function(U){if(!W(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return oe.Activity=_,oe.Children=ve,oe.Component=L,oe.Fragment=i,oe.Profiler=c,oe.PureComponent=D,oe.StrictMode=r,oe.Suspense=p,oe.ViewTransition=x,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,oe.__COMPILER_RUNTIME={__proto__:null,c:function(U){return H.H.useMemoCache(U)}},oe.addTransitionType=te,oe.cache=function(U){return function(){return U.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(U,$,_t){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var ht=S({},U.props),At=U.key;if($!=null)for(Ht in $.key!==void 0&&(At=""+$.key),$)!b.call($,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&$.ref===void 0||(ht[Ht]=$[Ht]);var Ht=arguments.length-2;if(Ht===1)ht.children=_t;else if(1<Ht){for(var Ut=Array(Ht),Ct=0;Ct<Ht;Ct++)Ut[Ct]=arguments[Ct+2];ht.children=Ut}return T(U.type,At,ht)},oe.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:f,_context:U},U},oe.createElement=function(U,$,_t){var ht,At={},Ht=null;if($!=null)for(ht in $.key!==void 0&&(Ht=""+$.key),$)b.call($,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(At[ht]=$[ht]);var Ut=arguments.length-2;if(Ut===1)At.children=_t;else if(1<Ut){for(var Ct=Array(Ut),Pt=0;Pt<Ut;Pt++)Ct[Pt]=arguments[Pt+2];At.children=Ct}if(U&&U.defaultProps)for(ht in Ut=U.defaultProps,Ut)At[ht]===void 0&&(At[ht]=Ut[ht]);return T(U,Ht,At)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(U){return{$$typeof:d,render:U}},oe.isValidElement=W,oe.lazy=function(U){return{$$typeof:v,_payload:{_status:-1,_result:U},_init:yt}},oe.memo=function(U,$){return{$$typeof:g,type:U,compare:$===void 0?null:$}},oe.startTransition=kt,oe.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},oe.use=function(U){return H.H.use(U)},oe.useActionState=function(U,$,_t){return H.H.useActionState(U,$,_t)},oe.useCallback=function(U,$){return H.H.useCallback(U,$)},oe.useContext=function(U){return H.H.useContext(U)},oe.useDebugValue=function(){},oe.useDeferredValue=function(U,$){return H.H.useDeferredValue(U,$)},oe.useEffect=function(U,$){return H.H.useEffect(U,$)},oe.useEffectEvent=function(U){return H.H.useEffectEvent(U)},oe.useId=function(){return H.H.useId()},oe.useImperativeHandle=function(U,$,_t){return H.H.useImperativeHandle(U,$,_t)},oe.useInsertionEffect=function(U,$){return H.H.useInsertionEffect(U,$)},oe.useLayoutEffect=function(U,$){return H.H.useLayoutEffect(U,$)},oe.useMemo=function(U,$){return H.H.useMemo(U,$)},oe.useOptimistic=function(U,$){return H.H.useOptimistic(U,$)},oe.useReducer=function(U,$,_t){return H.H.useReducer(U,$,_t)},oe.useRef=function(U){return H.H.useRef(U)},oe.useState=function(U){return H.H.useState(U)},oe.useSyncExternalStore=function(U,$,_t){return H.H.useSyncExternalStore(U,$,_t)},oe.useTransition=function(){return H.H.useTransition()},oe.version="19.3.1",oe}var rv;function Ip(){return rv||(rv=1,hd.exports=GM()),hd.exports}var Zt=Ip();const VM=Mx(Zt);var dd={exports:{}},hl={},pd={exports:{}},md={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ov;function kM(){return ov||(ov=1,(function(o){function e(X,ot){var J=X.length;X.push(ot);t:for(;0<J;){var yt=J-1>>>1,St=X[yt];if(0<c(St,ot))X[yt]=ot,X[J]=St,J=yt;else break t}}function i(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var ot=X[0],J=X.pop();if(J!==ot){X[0]=J;t:for(var yt=0,St=X.length,kt=St>>>1;yt<kt;){var te=2*(yt+1)-1,ve=X[te],U=te+1,$=X[U];if(0>c(ve,J))U<St&&0>c($,ve)?(X[yt]=$,X[U]=J,yt=U):(X[yt]=ve,X[te]=J,yt=te);else if(U<St&&0>c($,J))X[yt]=$,X[U]=J,yt=U;else break t}}return ot}function c(X,ot){var J=X.sortIndex-ot.sortIndex;return J!==0?J:X.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,_=null,x=3,E=!1,M=!1,C=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(X){for(var ot=i(g);ot!==null;){if(ot.callback===null)r(g);else if(ot.startTime<=X)r(g),ot.sortIndex=ot.expirationTime,e(p,ot);else break;ot=i(g)}}function j(X){if(C=!1,D(X),!M)if(i(p)!==null)M=!0,B||(B=!0,W());else{var ot=i(g);ot!==null&&ct(j,ot.startTime-X)}}var B=!1,P=-1,H=5,b=-1;function T(){return S?!0:!(o.unstable_now()-b<H)}function I(){if(S=!1,B){var X=o.unstable_now();b=X;var ot=!0;try{t:{M=!1,C&&(C=!1,L(P),P=-1),E=!0;var J=x;try{e:{for(D(X),_=i(p);_!==null&&!(_.expirationTime>X&&T());){var yt=_.callback;if(typeof yt=="function"){_.callback=null,x=_.priorityLevel;var St=yt(_.expirationTime<=X);if(X=o.unstable_now(),typeof St=="function"){_.callback=St,D(X),ot=!0;break e}_===i(p)&&r(p),D(X)}else r(p);_=i(p)}if(_!==null)ot=!0;else{var kt=i(g);kt!==null&&ct(j,kt.startTime-X),ot=!1}}break t}finally{_=null,x=J,E=!1}ot=void 0}}finally{ot?W():B=!1}}}var W;if(typeof O=="function")W=function(){O(I)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,ft=et.port2;et.port1.onmessage=I,W=function(){ft.postMessage(null)}}else W=function(){y(I,0)};function ct(X,ot){P=y(function(){X(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(X){switch(x){case 1:case 2:case 3:var ot=3;break;default:ot=x}var J=x;x=ot;try{return X()}finally{x=J}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(X,ot){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var J=x;x=X;try{return ot()}finally{x=J}},o.unstable_scheduleCallback=function(X,ot,J){var yt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?yt+J:yt):J=yt,X){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=J+St,X={id:v++,callback:ot,priorityLevel:X,startTime:J,expirationTime:St,sortIndex:-1},J>yt?(X.sortIndex=J,e(g,X),i(p)===null&&X===i(g)&&(C?(L(P),P=-1):C=!0,ct(j,J-yt))):(X.sortIndex=St,e(p,X),M||E||(M=!0,B||(B=!0,W()))),X},o.unstable_shouldYield=T,o.unstable_wrapCallback=function(X){var ot=x;return function(){var J=x;x=ot;try{return X.apply(this,arguments)}finally{x=J}}}})(md)),md}var lv;function XM(){return lv||(lv=1,pd.exports=kM()),pd.exports}var _d={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cv;function jM(){if(cv)return Nn;cv=1;var o=Ip();function e(v){var _="https://react.dev/errors/"+v;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)_+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,_,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:E==null?null:E===h?h:""+E,children:v,containerInfo:_,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,_){if(v==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.browser=function(v){return{$$typeof:f,_reason:v}},Nn.createPortal=function(v,_){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(v,_,null,x)},Nn.flushSync=function(v){var _=p.T,x=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=_,r.p=x,r.d.f()}},Nn.preconnect=function(v,_){typeof v=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(v,_))},Nn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Nn.preinit=function(v,_){if(typeof v=="string"&&_&&typeof _.as=="string"){var x=_.as,E=g(x,_.crossOrigin),M=typeof _.integrity=="string"?_.integrity:void 0,C=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;x==="style"?r.d.S(v,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:E,integrity:M,fetchPriority:C}):x==="script"&&r.d.X(v,{crossOrigin:E,integrity:M,fetchPriority:C,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},Nn.preinitModule=function(v,_){if(typeof v=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var x=g(_.as,_.crossOrigin);r.d.M(v,{crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(v)},Nn.preload=function(v,_){if(typeof v=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var x=_.as,E=g(x,_.crossOrigin);r.d.L(v,x,{crossOrigin:E,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},Nn.preloadModule=function(v,_){if(typeof v=="string")if(_){var x=g(_.as,_.crossOrigin);r.d.m(v,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(v)},Nn.requestFormReset=function(v){r.d.r(v)},Nn.unstable_batchedUpdates=function(v,_){return v(_)},Nn.useFormState=function(v,_,x){return p.H.useFormState(v,_,x)},Nn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var uv;function YM(){if(uv)return _d.exports;uv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_d.exports=jM(),_d.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv;function qM(){if(fv)return hl;fv=1;var o=XM(),e=Ip(),i=YM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return p(l),t;if(u===s)return p(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var m=!1,A=l.child;A;){if(A===a){m=!0,a=l,s=u;break}if(A===s){m=!0,s=l,a=u;break}A=A.sibling}if(!m){for(A=u.child;A;){if(A===a){m=!0,a=u,s=l;break}if(A===s){m=!0,s=u,a=l;break}A=A.sibling}if(!m)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function M(t){var n=[null,null],a=x(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,L=null;function O(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function D(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(y=t),!0):!1}function j(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),b=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),et=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),ve=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),$=Symbol.for("react.recoverable"),_t=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var At=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===At?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case et:return"Profiler";case W:return"StrictMode";case ot:return"Suspense";case J:return"SuspenseList";case kt:return"Activity";case U:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case ct:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:Ht(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Ht(t(n))}catch{}}return null}var Ut=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ee={pending:!1,data:null,method:null,action:null},V=[],je=-1;function ae(t){return{current:t}}function Kt(t){0>je||(t.current=V[je],V[je]=null,je--)}function Rt(t,n){je++,V[je]=t.current,t.current=n}var _e=ae(null),Yt=ae(null),N=ae(null),R=ae(null);function st(t,n){switch(Rt(N,n),Rt(Yt,t),Rt(_e,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?h0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=h0(n),t=d0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(_e),Rt(_e,t)}function gt(){Kt(_e),Kt(Yt),Kt(N)}function xt(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,Rt(R,t)),n=_e.current;var a=d0(n,t.type);n!==a&&(Rt(Yt,t),Rt(_e,a))}function G(t){Yt.current===t&&(Kt(_e),Kt(Yt)),R.current===t&&(Kt(R),Hr._currentValue=ee)}var Mt,Et;function wt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",Et=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+Et}var Qt=!1;function bt(t,n){if(!t||Qt)return"";Qt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Lt){var q=Lt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Lt){q=Lt}mt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){q=Lt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Lt){if(Lt&&q&&typeof Lt.stack=="string")return[Lt.stack,q.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),m=u[0],A=u[1];if(m&&A){var z=m.split(`
`),K=A.split(`
`);for(l=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(s===z.length||l===K.length)for(s=z.length-1,l=K.length-1;1<=s&&0<=l&&z[s]!==K[l];)l--;for(;1<=s&&0<=l;s--,l--)if(z[s]!==K[l]){if(s!==1||l!==1)do if(s--,l--,0>l||z[s]!==K[l]){var rt=`
`+z[s].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=s&&0<=l);break}}}finally{Qt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?wt(a):""}function Gt(t,n){switch(t.tag){case 26:case 27:case 5:return wt(t.type);case 16:return wt("Lazy");case 13:return t.child!==n&&n!==null?wt("Suspense Fallback"):wt("Suspense");case 19:return wt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return wt("Activity");case 30:return wt("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Gt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var se=Object.prototype.hasOwnProperty,Xt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,ce=o.unstable_shouldYield,Be=o.unstable_requestPaint,Y=o.unstable_now,It=o.unstable_getCurrentPriorityLevel,dt=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Bt=o.unstable_NormalPriority,Ft=o.unstable_LowPriority,le=o.unstable_IdlePriority,Qe=o.log,vn=o.unstable_setDisableYieldValue,Ae=null,Ze=null;function xn(t){if(typeof Qe=="function"&&vn(t),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Ae,t)}catch{}}var On=Math.clz32?Math.clz32:yo,Al=Math.log,$i=Math.LN2;function yo(t){return t>>>=0,t===0?32:31-(Al(t)/$i|0)|0}var ms=256,_s=262144,ta=4194304;function Ii(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var A=s&134217727;return A!==0?(s=A&~u,s!==0?l=Ii(s):(m&=A,m!==0?l=Ii(m):a||(a=A&~t,a!==0&&(l=Ii(a))))):(A=s&~u,A!==0?l=Ii(A):m!==0?l=Ii(m):a||(a=s&~t,a!==0&&(l=Ii(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function So(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),l=1<<s;n|=t[s],a&=~l}return n}function Bu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rl(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function Mo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Fu(t,n,a,s,l,u){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,z=t.expirationTimes,K=t.hiddenUpdates;for(a=m&~a;0<a;){var rt=31-On(a),mt=1<<rt;A[rt]=0,z[rt]=-1;var q=K[rt];if(q!==null)for(K[rt]=null,rt=0;rt<q.length;rt++){var it=q[rt];it!==null&&(it.lane&=-536870913)}a&=~mt}s!==0&&Cl(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(m&~n))}function Cl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function w(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:lt(a),(a&(t.suspendedLanes|n))!==0?0:a}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=Pt.p;return t!==0?t:(t=window.event,t===void 0?32:K0(t.type))}function Tt(t,n){var a=Pt.p;try{return Pt.p=t,n()}finally{Pt.p=a}}var Nt=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Nt,Ot="__reactProps$"+Nt,$t="__reactContainer$"+Nt,re="__reactEvents$"+Nt,Jt="__reactListeners$"+Nt,Re="__reactHandles$"+Nt,De="__reactResources$"+Nt,Ye="__reactMarker$"+Nt,Ve="__reactLoad$"+Nt;function xe(t){delete t[Dt],delete t[Ot],delete t[Jt],delete t[Re]}function qt(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=D0(t);t!==null;){if(a=t[Dt])return a;t=D0(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[Dt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function yn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[Ye]=!0}function Pn(t){t[Ve]=void 0}var Da=new Set,ke={};function on(t,n){dn(t,n),dn(t+"Capture",n)}function dn(t,n){for(ke[t]=n,t=0;t<n.length;t++)Da.add(n[t])}var bn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},ir={};function na(t){return se.call(ir,t)?!0:se.call(An,t)?!1:bn.test(t)?ir[t]=!0:(An[t]=!0,!1)}var Ue=!1;function Jp(){var t=Ue;return Ue=!1,t}function wl(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Dl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function $p(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function sy(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,u.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Hu(t){if(!t._valueTracker){var n=$p(t)?"checked":"value";t._valueTracker=sy(t,n,""+t[n])}}function tm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=$p(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var ry=/[\n"\\]/g;function hi(t){return t.replace(ry,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Gu(t,n,a,s,l,u,m,A){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Vu(t,ni(t.value)):Vu(t,ni(n)):a!=null?Vu(t,ni(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ni(A):t.removeAttribute("name")}function em(t,n,a,s,l,u,m,A){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Hu(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=A?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),Hu(t)}function Vu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function nm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function im(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ut(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Hu(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var oy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function am(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||oy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ue=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(am(t,l,s),Ue=!0)}else for(var u in n)n.hasOwnProperty(u)&&am(t,u,n[u])}function ku(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ly=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(t){return cy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var Xu=null;function ju(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function rm(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(Gu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Ot]||null;if(!l)throw Error(r(90));Gu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&tm(s)}break t;case"textarea":nm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var Yu=!1;function om(t,n,a){if(Yu)return t(n,a);Yu=!0;try{var s=t(n);return s}finally{if(Yu=!1,(rr!==null||or!==null)&&(Uc(),rr&&(n=rr,t=or,or=rr=null,rm(n),t)))for(n=0;n<t.length;n++)rm(t[n])}}function Eo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Ot]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qu=!1;if(aa)try{var To={};Object.defineProperty(To,"passive",{get:function(){qu=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{qu=!1}var Ua=null,Wu=null,Nl=null;function lm(){if(Nl)return Nl;var t,n=Wu,a=n.length,s,l="value"in Ua?Ua.value:Ua.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(s=1;s<=m&&n[a-s]===l[u-s];s++);return Nl=l.slice(t,1<s?1-s:void 0)}function Ll(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ol(){return!0}function cm(){return!1}function Hn(t){function n(a,s,l,u,m){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(u):u[A]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ol:cm,this.isPropagationStopped=cm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),n}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pl=Hn(Na),bo=P({},Na,{view:0,detail:0}),uy=Hn(bo),Zu,Ku,Ao,zl=P({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ju,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ao&&(Ao&&t.type==="mousemove"?(Zu=t.screenX-Ao.screenX,Ku=t.screenY-Ao.screenY):Ku=Zu=0,Ao=t),Zu)},movementY:function(t){return"movementY"in t?t.movementY:Ku}}),um=Hn(zl),fy=P({},zl,{dataTransfer:0}),hy=Hn(fy),dy=P({},bo,{relatedTarget:0}),Qu=Hn(dy),py=P({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),my=Hn(py),_y=P({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gy=Hn(_y),vy=P({},Na,{data:0}),fm=Hn(vy),xy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function My(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Sy[t])?!!n[t]:!1}function Ju(){return My}var Ey=P({},bo,{key:function(t){if(t.key){var n=xy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ju,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ty=Hn(Ey),by=P({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hm=Hn(by),Ay=P({},Na,{submitter:0}),Ry=Hn(Ay),Cy=P({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ju}),wy=Hn(Cy),Dy=P({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),Uy=Hn(Dy),Ny=P({},zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ly=Hn(Ny),Oy=P({},Na,{newState:0,oldState:0,source:0}),Py=Hn(Oy),zy=[9,13,27,32],$u=aa&&"CompositionEvent"in window,Ro=null;aa&&"documentMode"in document&&(Ro=document.documentMode);var Iy=aa&&"TextEvent"in window&&!Ro,dm=aa&&(!$u||Ro&&8<Ro&&11>=Ro),pm=" ",mm=!1;function _m(t,n){switch(t){case"keyup":return zy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function By(t,n){switch(t){case"compositionend":return gm(n);case"keypress":return n.which!==32?null:(mm=!0,pm);case"textInput":return t=n.data,t===pm&&mm?null:t;default:return null}}function Fy(t,n){if(lr)return t==="compositionend"||!$u&&_m(t,n)?(t=lm(),Nl=Wu=Ua=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return dm&&n.locale!=="ko"?null:n.data;default:return null}}var Hy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Hy[t.type]:n==="textarea"}function xm(t,n,a,s){rr?or?or.push(s):or=[s]:rr=s,n=Ic(n,"onChange"),0<n.length&&(a=new Pl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Co=null,wo=null;function Gy(t){r0(t,0)}function Il(t){var n=Ee(t);if(tm(n))return t}function ym(t,n){if(t==="change")return n}var Sm=!1;if(aa){var tf;if(aa){var ef="oninput"in document;if(!ef){var Mm=document.createElement("div");Mm.setAttribute("oninput","return;"),ef=typeof Mm.oninput=="function"}tf=ef}else tf=!1;Sm=tf&&(!document.documentMode||9<document.documentMode)}function Em(){Co&&(Co.detachEvent("onpropertychange",Tm),wo=Co=null)}function Tm(t){if(t.propertyName==="value"&&Il(wo)){var n=[];xm(n,wo,t,ju(t)),om(Gy,n)}}function Vy(t,n,a){t==="focusin"?(Em(),Co=n,wo=a,Co.attachEvent("onpropertychange",Tm)):t==="focusout"&&Em()}function ky(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Il(wo)}function Xy(t,n){if(t==="click")return Il(n)}function jy(t,n){if(t==="input"||t==="change")return Il(n)}function Yy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:Yy;function Do(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!se.call(n,l)||!ii(t[l],n[l]))return!1}return!0}function nf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function bm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Am(t,n){var a=bm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=bm(a)}}function Rm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Rm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Cm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=nf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=nf(t.document)}return n}function af(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var qy=aa&&"documentMode"in document&&11>=document.documentMode,cr=null,sf=null,Uo=null,rf=!1;function wm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;rf||cr==null||cr!==nf(s)||(s=cr,"selectionStart"in s&&af(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Uo&&Do(Uo,s)||(Uo=s,s=Ic(sf,"onSelect"),0<s.length&&(n=new Pl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=cr)))}function vs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ur={animationend:vs("Animation","AnimationEnd"),animationiteration:vs("Animation","AnimationIteration"),animationstart:vs("Animation","AnimationStart"),transitionrun:vs("Transition","TransitionRun"),transitionstart:vs("Transition","TransitionStart"),transitioncancel:vs("Transition","TransitionCancel"),transitionend:vs("Transition","TransitionEnd")},of={},Dm={};aa&&(Dm=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function xs(t){if(of[t])return of[t];if(!ur[t])return t;var n=ur[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Dm)return of[t]=n[a];return t}var Um=xs("animationend"),Nm=xs("animationiteration"),Lm=xs("animationstart"),Wy=xs("transitionrun"),Zy=xs("transitionstart"),Ky=xs("transitioncancel"),Om=xs("transitionend"),Pm=new Map,lf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lf.push("scrollEnd");function bi(t,n){Pm.set(t,n),on(n,[t])}var Qy=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=Qy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function zm(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ra(t,n){return t=zm(t),n=zm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},di=[],fr=0,cf=0;function Fl(){for(var t=fr,n=cf=fr=0;n<t;){var a=di[n];di[n++]=null;var s=di[n];di[n++]=null;var l=di[n];di[n++]=null;var u=di[n];if(di[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}u!==0&&Im(a,l,u)}}function Hl(t,n,a,s){di[fr++]=t,di[fr++]=n,di[fr++]=a,di[fr++]=s,cf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function uf(t,n,a,s){return Hl(t,n,a,s),Gl(t)}function ys(t,n){return Hl(t,null,null,n),Gl(t)}function Im(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-On(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Gl(t){if(50<$o)throw $o=0,Dc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function Jy(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,s){return new Jy(t,n,a,s)}function ff(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Bm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Vl(t,n,a,s,l,u){var m=0;if(s=t,typeof s=="function")ff(s)&&(m=1);else if(typeof s=="string")m=AM(t,a,_e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case kt:return t=qn(31,a,n,l),t.elementType=kt,t.lanes=u,t;case I:return Ss(a.children,l,u,n);case W:m=8,l|=24;break;case et:return t=qn(12,a,n,l|2),t.elementType=et,t.lanes=u,t;case ot:return t=qn(13,a,n,l),t.elementType=ot,t.lanes=u,t;case J:return t=qn(19,a,n,l),t.elementType=J,t.lanes=u,t;case te:case U:return t=l|32,t=qn(30,a,n,t),t.elementType=U,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ct:m=10;break t;case ft:m=9;break t;case X:m=11;break t;case yt:m=14;break t;case St:m=16,s=null;break t}m=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=qn(m,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function Ss(t,n,a,s){return t=qn(7,t,s,n),t.lanes=a,t}function hf(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function Fm(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function df(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Hm=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=Hm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},Hm.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var dr=[],pr=0,kl=null,No=0,mi=[],_i=0,La=null,Fi=1,Hi="";function la(t,n){dr[pr++]=No,dr[pr++]=kl,kl=t,No=n}function Gm(t,n,a){mi[_i++]=Fi,mi[_i++]=Hi,mi[_i++]=La,La=t;var s=Fi;t=Hi;var l=32-On(s)-1;s&=~(1<<l),a+=1;var u=32-On(n)+l;if(30<u){var m=l-l%5;u=(s&(1<<m)-1).toString(32),s>>=m,l-=m,Fi=1<<32-On(n)+l|a<<l|s,Hi=u+t}else Fi=1<<u|a<<l|s,Hi=t}function Xl(t){t.return!==null&&(la(t,1),Gm(t,1,0))}function pf(t){for(;t===kl;)kl=dr[--pr],dr[pr]=null,No=dr[--pr],dr[pr]=null;for(;t===La;)La=mi[--_i],mi[_i]=null,Hi=mi[--_i],mi[_i]=null,Fi=mi[--_i],mi[_i]=null}function Vm(t,n){mi[_i++]=Fi,mi[_i++]=Hi,mi[_i++]=La,Fi=n.id,Hi=n.overflow,La=t}var Sn=null,qe=null,me=!1,Oa=null,gi=!1,mf=Error(r(519));function Pa(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(pi(n,t)),mf}function km(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Dt]=t,n[Ot]=s,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<el.length;a++)Se(el[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),em(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),im(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||u0(n.textContent,a)?(s.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),s.onScroll!=null&&Se("scroll",n),s.onScrollEnd!=null&&Se("scrollend",n),s.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||Pa(t,!0)}function jl(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Sn=Sn.return}}function mr(t){if(t!==Sn)return!1;if(!me)return jl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jh(t.type,t.memoizedProps)),a=!a),a&&qe&&Pa(t),jl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=w0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));qe=w0(t)}else n===27?(n=qe,Qa(t.type)?(t=td,td=null,qe=t):qe=n):qe=Sn?xi(t.stateNode.nextSibling):null;return!0}function Ms(){qe=Sn=null,me=!1}function _f(){var t=Oa;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Oa=null),t}function Lo(t){Oa===null?Oa=[t]:Oa.push(t)}var gf=ae(null),Es=null,ca=null;function za(t,n,a){Rt(gf,n._currentValue),n._currentValue=a}function ua(t){t._currentValue=gf.current,Kt(gf)}function Yl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function vf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var m=l.child;u=u.firstContext;t:for(;u!==null;){var A=u;u=l;for(var z=0;z<n.length;z++)if(A.context===n[z]){u.lanes|=a,A=u.alternate,A!==null&&(A.lanes|=a),Yl(u.return,a,t),s||(m=null);break t}u=A.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=a,u=m.alternate,u!==null&&(u.lanes|=a),Yl(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),Yl(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function Ts(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var A=l.type;ii(l.pendingProps.value,m.value)||(t!==null?t.push(A):t=[A])}}else if(l===R.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}l=l.return}return t!==null&&vf(n,t,a,s),n.flags|=262144,t!==null}function ql(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function bs(t){Es=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Xm(Es,t)}function Wl(t,n){return Es===null&&bs(t),Xm(t,n)}function Xm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ca===null){if(t===null)throw Error(r(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return a}var $y=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},tS=o.unstable_scheduleCallback,eS=o.unstable_NormalPriority,ln={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xf(){return{controller:new $y,data:new Map,refCount:0}}function Oo(t){t.refCount--,t.refCount===0&&tS(eS,function(){t.controller.abort()})}function jm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Po=null;function nS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var zo=null,yf=0,As=0,_r=null;function iS(t,n){if(zo===null){var a=zo=[];yf=0,As=zh(),_r={status:"pending",value:void 0,then:function(s){a.push(s)}}}return yf++,n.then(Ym,Ym),n}function Ym(){if(--yf===0&&(Po=null,zo!==null)){_r!==null&&(_r.status="fulfilled");var t=zo;zo=null,As=0,_r=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function aS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var qm=Ct.S;Ct.S=function(t,n){if(Fg=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&iS(t,n),Po!==null)for(var a=Or;a!==null;)jm(a,Po),a=a.next;if(a=t.types,a!==null){for(var s=Or;s!==null;)jm(s,a),s=s.next;if(As!==0){s=Po,s===null&&(s=Po=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}qm!==null&&qm(t,n)};var Rs=ae(null);function Sf(){var t=Rs.current;return t!==null?t:Xe.pooledCache}function Zl(t,n){n===null?Rt(Rs,Rs.current):Rt(Rs,n.pool)}function Wm(){var t=Sf();return t===null?null:{parent:ln._currentValue,pool:t}}var gr=Error(r(460)),Mf=Error(r(474)),Kl=Error(r(542)),Ql={then:function(){}};function Zm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Km(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Jm(t),t}throw ws=n,gr}}function Cs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ws=a,gr):a}}var ws=null;function Qm(){if(ws===null)throw Error(r(459));var t=ws;return ws=null,t}function Jm(t){if(t===gr||t===Kl)throw Error(r(483))}var vr=null,Io=0;function Jl(t){var n=Io;return Io+=1,vr===null&&(vr=[]),Km(vr,t,n)}function Ia(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $l(t,n){throw n.$$typeof===H?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function $m(t){function n(Z,k){if(t){var nt=Z.deletions;nt===null?(Z.deletions=[k],Z.flags|=16):nt.push(k)}}function a(Z,k){if(!t)return null;for(;k!==null;)n(Z,k),k=k.sibling;return null}function s(Z){for(var k=new Map;Z!==null;)Z.key===null?k.set(Z.index,Z):k.set(Z.key,Z),Z=Z.sibling;return k}function l(Z,k){return Z=oa(Z,k),Z.index=0,Z.sibling=null,Z}function u(Z,k,nt){return Z.index=nt,t?(nt=Z.alternate,nt!==null?(nt=nt.index,nt<k?(Z.flags|=2,k):nt):(Z.flags|=134217730,k)):(Z.flags|=1048576,k)}function m(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function A(Z,k,nt,pt){return k===null||k.tag!==6?(k=hf(nt,Z.mode,pt),k.return=Z,k):(k=l(k,nt),k.return=Z,k)}function z(Z,k,nt,pt){var Vt=nt.type;return Vt===I?(Z=rt(Z,k,nt.props.children,pt,nt.key),Ia(Z,nt),Z):k!==null&&(k.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===St&&Cs(Vt)===k.type)?(k=l(k,nt.props),Ia(k,nt),k.return=Z,k):(k=Vl(nt.type,nt.key,nt.props,null,Z.mode,pt),Ia(k,nt),k.return=Z,k)}function K(Z,k,nt,pt){return k===null||k.tag!==4||k.stateNode.containerInfo!==nt.containerInfo||k.stateNode.implementation!==nt.implementation?(k=df(nt,Z.mode,pt),k.return=Z,k):(k=l(k,nt.children||[]),k.return=Z,k)}function rt(Z,k,nt,pt,Vt){return k===null||k.tag!==7?(k=Ss(nt,Z.mode,pt,Vt),k.return=Z,k):(k=l(k,nt),k.return=Z,k)}function mt(Z,k,nt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=hf(""+k,Z.mode,nt),k.return=Z,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case b:return nt=Vl(k.type,k.key,k.props,null,Z.mode,nt),Ia(nt,k),nt.return=Z,nt;case T:return k=df(k,Z.mode,nt),k.return=Z,k;case St:return k=Cs(k),mt(Z,k,nt)}if(Ut(k)||ht(k))return k=Ss(k,Z.mode,nt,null),k.return=Z,k;if(typeof k.then=="function")return mt(Z,Jl(k),nt);if(k.$$typeof===ct)return mt(Z,Wl(Z,k),nt);$l(Z,k)}return null}function q(Z,k,nt,pt){var Vt=k!==null?k.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Vt!==null?null:A(Z,k,""+nt,pt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case b:return nt.key===Vt?z(Z,k,nt,pt):null;case T:return nt.key===Vt?K(Z,k,nt,pt):null;case St:return nt=Cs(nt),q(Z,k,nt,pt)}if(Ut(nt)||ht(nt))return Vt!==null?null:rt(Z,k,nt,pt,null);if(typeof nt.then=="function")return q(Z,k,Jl(nt),pt);if(nt.$$typeof===ct)return q(Z,k,Wl(Z,nt),pt);$l(Z,nt)}return null}function it(Z,k,nt,pt,Vt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Z=Z.get(nt)||null,A(k,Z,""+pt,Vt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case b:return Z=Z.get(pt.key===null?nt:pt.key)||null,z(k,Z,pt,Vt);case T:return Z=Z.get(pt.key===null?nt:pt.key)||null,K(k,Z,pt,Vt);case St:return pt=Cs(pt),it(Z,k,nt,pt,Vt)}if(Ut(pt)||ht(pt))return Z=Z.get(nt)||null,rt(k,Z,pt,Vt,null);if(typeof pt.then=="function")return it(Z,k,nt,Jl(pt),Vt);if(pt.$$typeof===ct)return it(Z,k,nt,Wl(k,pt),Vt);$l(k,pt)}return null}function Lt(Z,k,nt,pt){for(var Vt=null,be=null,Wt=k,ie=k=0,fn=null;Wt!==null&&ie<nt.length;ie++){Wt.index>ie?(fn=Wt,Wt=null):fn=Wt.sibling;var we=q(Z,Wt,nt[ie],pt);if(we===null){Wt===null&&(Wt=fn);break}t&&Wt&&we.alternate===null&&n(Z,Wt),k=u(we,k,ie),be===null?Vt=we:be.sibling=we,be=we,Wt=fn}if(ie===nt.length)return a(Z,Wt),me&&la(Z,ie),Vt;if(Wt===null){for(;ie<nt.length;ie++)Wt=mt(Z,nt[ie],pt),Wt!==null&&(k=u(Wt,k,ie),be===null?Vt=Wt:be.sibling=Wt,be=Wt);return me&&la(Z,ie),Vt}for(Wt=s(Wt);ie<nt.length;ie++)fn=it(Wt,Z,ie,nt[ie],pt),fn!==null&&(t&&(we=fn.alternate,we!==null&&Wt.delete(we.key===null?ie:we.key)),k=u(fn,k,ie),be===null?Vt=fn:be.sibling=fn,be=fn);return t&&Wt.forEach(function(ns){return n(Z,ns)}),me&&la(Z,ie),Vt}function jt(Z,k,nt,pt){if(nt==null)throw Error(r(151));for(var Vt=null,be=null,Wt=k,ie=k=0,fn=null,we=nt.next();Wt!==null&&!we.done;ie++,we=nt.next()){Wt.index>ie?(fn=Wt,Wt=null):fn=Wt.sibling;var ns=q(Z,Wt,we.value,pt);if(ns===null){Wt===null&&(Wt=fn);break}t&&Wt&&ns.alternate===null&&n(Z,Wt),k=u(ns,k,ie),be===null?Vt=ns:be.sibling=ns,be=ns,Wt=fn}if(we.done)return a(Z,Wt),me&&la(Z,ie),Vt;if(Wt===null){for(;!we.done;ie++,we=nt.next())we=mt(Z,we.value,pt),we!==null&&(k=u(we,k,ie),be===null?Vt=we:be.sibling=we,be=we);return me&&la(Z,ie),Vt}for(Wt=s(Wt);!we.done;ie++,we=nt.next())we=it(Wt,Z,ie,we.value,pt),we!==null&&(t&&(fn=we.alternate,fn!==null&&Wt.delete(fn.key===null?ie:fn.key)),k=u(we,k,ie),be===null?Vt=we:be.sibling=we,be=we);return t&&Wt.forEach(function(BM){return n(Z,BM)}),me&&la(Z,ie),Vt}function fe(Z,k,nt,pt){if(typeof nt=="object"&&nt!==null&&nt.type===I&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case b:t:{for(var Vt=nt.key;k!==null;){if(k.key===Vt){if(Vt=nt.type,Vt===I){if(k.tag===7){a(Z,k.sibling),pt=l(k,nt.props.children),Ia(pt,nt),pt.return=Z,Z=pt;break t}}else if(k.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===St&&Cs(Vt)===k.type){a(Z,k.sibling),pt=l(k,nt.props),Ia(pt,nt),pt.return=Z,Z=pt;break t}a(Z,k);break}else n(Z,k);k=k.sibling}nt.type===I?(pt=Ss(nt.props.children,Z.mode,pt,nt.key),Ia(pt,nt),pt.return=Z,Z=pt):(pt=Vl(nt.type,nt.key,nt.props,null,Z.mode,pt),Ia(pt,nt),pt.return=Z,Z=pt)}return m(Z);case T:t:{for(Vt=nt.key;k!==null;){if(k.key===Vt)if(k.tag===4&&k.stateNode.containerInfo===nt.containerInfo&&k.stateNode.implementation===nt.implementation){a(Z,k.sibling),pt=l(k,nt.children||[]),pt.return=Z,Z=pt;break t}else{a(Z,k);break}else n(Z,k);k=k.sibling}pt=df(nt,Z.mode,pt),pt.return=Z,Z=pt}return m(Z);case St:return nt=Cs(nt),fe(Z,k,nt,pt)}if(Ut(nt))return Lt(Z,k,nt,pt);if(ht(nt)){if(Vt=ht(nt),typeof Vt!="function")throw Error(r(150));return nt=Vt.call(nt),jt(Z,k,nt,pt)}if(typeof nt.then=="function")return fe(Z,k,Jl(nt),pt);if(nt.$$typeof===ct)return fe(Z,k,Wl(Z,nt),pt);$l(Z,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,k!==null&&k.tag===6?(a(Z,k.sibling),pt=l(k,nt),pt.return=Z,Z=pt):(a(Z,k),pt=hf(nt,Z.mode,pt),pt.return=Z,Z=pt),m(Z)):a(Z,k)}return function(Z,k,nt,pt){try{Io=0;var Vt=fe(Z,k,nt,pt);return vr=null,Vt}catch(Wt){if(Wt===gr||Wt===Kl)throw Wt;var be=qn(29,Wt,null,Z.mode);return be.lanes=pt,be.return=Z,be}finally{}}}var Ds=$m(!0),t_=$m(!1),Ba=!1;function Ef(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Gl(t),Im(t,null,a),n}return Hl(t,s,n,a),Gl(t)}function Bo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,w(t,a)}}function bf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=m:u=u.next=m,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Af=!1;function Fo(){if(Af){var t=_r;if(t!==null)throw t}}function Ho(t,n,a,s){Af=!1;var l=t.updateQueue;Ba=!1;var u=l.firstBaseUpdate,m=l.lastBaseUpdate,A=l.shared.pending;if(A!==null){l.shared.pending=null;var z=A,K=z.next;z.next=null,m===null?u=K:m.next=K,m=z;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,A=rt.lastBaseUpdate,A!==m&&(A===null?rt.firstBaseUpdate=K:A.next=K,rt.lastBaseUpdate=z))}if(u!==null){var mt=l.baseState;m=0,rt=K=z=null,A=u;do{var q=A.lane&-536870913,it=q!==A.lane;if(it?(Te&q)===q:(s&q)===q){q!==0&&q===As&&(Af=!0),rt!==null&&(rt=rt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Lt=t,jt=A;q=n;var fe=a;switch(jt.tag){case 1:if(Lt=jt.payload,typeof Lt=="function"){mt=Lt.call(fe,mt,q);break t}mt=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=jt.payload,q=typeof Lt=="function"?Lt.call(fe,mt,q):Lt,q==null)break t;mt=P({},mt,q);break t;case 2:Ba=!0}}q=A.callback,q!==null&&(t.flags|=64,it&&(t.flags|=8192),it=l.callbacks,it===null?l.callbacks=[q]:it.push(q))}else it={lane:q,tag:A.tag,payload:A.payload,callback:A.callback,next:null},rt===null?(K=rt=it,z=mt):rt=rt.next=it,m|=q;if(A=A.next,A===null){if(A=l.shared.pending,A===null)break;it=A,A=it.next,it.next=null,l.lastBaseUpdate=it,l.shared.pending=null}}while(!0);rt===null&&(z=mt),l.baseState=z,l.firstBaseUpdate=K,l.lastBaseUpdate=rt,u===null&&(l.shared.lanes=0),qa|=m,t.lanes=m,t.memoizedState=mt}}function e_(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function n_(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)e_(a[t],n)}var Ga=ae(null),tc=ae(0);function i_(t,n){t=ma,Rt(tc,t),Rt(Ga,n),ma=t|n.baseLanes}function Rf(){Rt(tc,ma),Rt(Ga,Ga.current)}function Cf(){ma=tc.current,Kt(Ga),Kt(tc)}var Cn=ae(null),zn=null;function Va(t){var n=t.alternate;Rt(wn,wn.current&1),Rt(Cn,t),zn===null&&(n===null||Ga.current!==null||n.memoizedState!==null)&&(zn=t)}function wf(t){Rt(wn,wn.current),Rt(Cn,t),zn===null&&(zn=t)}function a_(t){t.tag===22?(Rt(wn,wn.current),Rt(Cn,t),zn===null&&(zn=t)):ka()}function ka(){Rt(wn,wn.current),Rt(Cn,Cn.current)}function ai(t){Kt(Cn),zn===t&&(zn=null),Kt(wn)}var wn=ae(0);function Go(t,n){Rt(Cn,Cn.current),Rt(wn,n)}function Df(t){Kt(wn),Kt(Cn),zn===t&&(zn=null)}function ec(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jh(a)||$h(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,ue=null,Fe=null,cn=null,nc=!1,xr=!1,Us=!1,ic=0,Vo=0,yr=null,sS=0;function nn(){throw Error(r(321))}function Uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Nf(t,n,a,s,l,u){return fa=u,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?G_:V_,Us=!1,u=a(s,l),Us=!1,xr&&(u=r_(n,a,s,l)),s_(t),u}function s_(t){Ct.H=uc;var n=Fe!==null&&Fe.next!==null;if(fa=0,cn=Fe=ue=null,nc=!1,Vo=0,yr=null,n)throw Error(r(300));t===null||un||(t=t.dependencies,t!==null&&ql(t)&&(un=!0))}function r_(t,n,a,s){ue=t;var l=0;do{if(xr&&(yr=null),Vo=0,xr=!1,25<=l)throw Error(r(301));if(l+=1,cn=Fe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Ct.H=dS,u=n(a,s)}while(xr);return u}function rS(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(ue.flags|=1024),n}function Lf(){var t=ic!==0;return ic=0,t}function Of(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Pf(t){if(nc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nc=!1}fa=0,cn=Fe=ue=null,xr=!1,Vo=ic=0,yr=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?ue.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(Fe===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=cn===null?ue.memoizedState:cn.next;if(n!==null)cn=n,Fe=t;else{if(t===null)throw ue.alternate===null?Error(r(467)):Error(r(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},cn===null?ue.memoizedState=cn=t:cn=cn.next=t}return cn}function ac(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Vo;return Vo+=1,yr===null&&(yr=[]),t=Km(yr,t,n),n=ue,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?G_:V_),t}function sc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===$)return;if(t.$$typeof===ct)return Rn(t)}throw Error(r(438,String(t)))}function zf(t){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ue.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ac(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ve;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function rc(t){var n=rn();return If(n,Fe,t)}function If(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var m=l.next;l.next=u.next,u.next=m}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var A=m=null,z=null,K=n,rt=!1;do{var mt=K.lane&-536870913;if(mt!==K.lane?(Te&mt)===mt:(fa&mt)===mt){var q=K.revertLane;if(q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),mt===As&&(rt=!0);else if((fa&q)===q){K=K.next,q===As&&(rt=!0);continue}else mt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},z===null?(A=z=mt,m=u):z=z.next=mt,ue.lanes|=q,qa|=q;mt=K.action,Us&&a(u,mt),u=K.hasEagerState?K.eagerState:a(u,mt)}else q={lane:mt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},z===null?(A=z=q,m=u):z=z.next=q,ue.lanes|=mt,qa|=mt;K=K.next}while(K!==null&&K!==n);if(z===null?m=u:z.next=A,!ii(u,t.memoizedState)&&(un=!0,rt&&(a=_r,a!==null)))throw a;t.memoizedState=u,t.baseState=m,t.baseQueue=z,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Bf(t){var n=rn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do u=t(u,m.action),m=m.next;while(m!==l);ii(u,n.memoizedState)||(un=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function o_(t,n,a){var s=ue,l=rn(),u=me;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var m=!ii((Fe||l).memoizedState,a);if(m&&(l.memoizedState=a,un=!0),l=l.queue,Gf(u_.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||cn!==null&&(cn.memoizedState.tag&1)!==0,Sr(t?9:8,{destroy:void 0},c_.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Xe===null)throw Error(r(349));u||(fa&127)!==0||l_(s,n,a)}return a}function l_(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=ac(),ue.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function c_(t,n,a,s){n.value=a,n.getSnapshot=s,f_(n)&&h_(t)}function u_(t,n,a){return a(function(){f_(n)&&h_(t)})}function f_(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function h_(t){var n=ys(t,2);n!==null&&Qn(n,t,2)}function Ff(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Us){xn(!0);try{a()}finally{xn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function d_(t,n,a,s){return t.baseState=a,If(t,Fe,typeof s=="function"?s:ha)}function oS(t,n,a,s,l){if(cc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){u.listeners.push(m)}};Ct.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,p_(n,u)):(u.next=a.next,n.pending=a.next=u)}}function p_(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=Ct.T,m={};m.types=u!==null?u.types:null,Ct.T=m;try{var A=a(l,s),z=Ct.S;z!==null&&z(m,A),m_(t,n,A)}catch(K){Hf(t,n,K)}finally{u!==null&&m.types!==null&&(u.types=m.types),Ct.T=u}}else try{u=a(l,s),m_(t,n,u)}catch(K){Hf(t,n,K)}}function m_(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){__(t,n,s)},function(s){return Hf(t,n,s)}):__(t,n,a)}function __(t,n,a){n.status="fulfilled",n.value=a,g_(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,p_(t,a)))}function Hf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,g_(n),n=n.next;while(n!==s)}t.action=null}function g_(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function v_(t,n){return n}function x_(t,n){if(me){var a=Xe.formState;if(a!==null){t:{var s=ue;if(me){if(qe){e:{for(var l=qe,u=gi;l.nodeType!==8;){if(!u){l=null;break e}if(l=xi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){qe=xi(l.nextSibling),s=l.data==="F!";break t}}Pa(s)}s=!1}s&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:v_,lastRenderedState:n},a.queue=s,a=B_.bind(null,ue,s),s.dispatch=a,s=Ff(!1),u=Yf.bind(null,ue,!1,s.queue),s=Gn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=oS.bind(null,ue,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function y_(t){var n=rn();return S_(n,Fe,t)}function S_(t,n,a){if(n=If(t,n,v_)[0],t=rc(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=ko(n)}catch(m){throw m===gr?Kl:m}else s=n;n=rn();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,Sr(9,{destroy:void 0},lS.bind(null,l,a),null)),[s,u,t]}function lS(t,n){t.action=n}function M_(t){var n=rn(),a=Fe;if(a!==null)return S_(n,a,t);rn(),n=n.memoizedState,a=rn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Sr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ue.updateQueue,n===null&&(n=ac(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function E_(){return rn().memoizedState}function oc(t,n,a,s){var l=Gn();ue.flags|=t,l.memoizedState=Sr(1|n,{destroy:void 0},a,s===void 0?null:s)}function lc(t,n,a,s){var l=rn();s=s===void 0?null:s;var u=l.memoizedState.inst;Fe!==null&&s!==null&&Uf(s,Fe.memoizedState.deps)?l.memoizedState=Sr(n,u,a,s):(ue.flags|=t,l.memoizedState=Sr(1|n,u,a,s))}function T_(t,n){oc(8390656,8,t,n)}function Gf(t,n){lc(2048,8,t,n)}function cS(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=ac(),ue.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function b_(t){var n=rn().memoizedState;return cS({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function A_(t,n){return lc(4,2,t,n)}function R_(t,n){return lc(4,4,t,n)}function C_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function w_(t,n,a){a=a!=null?a.concat([t]):null,lc(4,4,C_.bind(null,n,t),a)}function Vf(){}function D_(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Uf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function U_(t,n){var a=rn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Uf(n,s[1]))return s[0];if(s=t(),Us){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[s,n],s}function kf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Gg(),ue.lanes|=t,qa|=t,a)}function N_(t,n,a,s){return ii(a,n)?a:Ga.current!==null?(t=kf(t,a,s),ii(t,n)||(un=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Te&261930)===0?(un=!0,t.memoizedState=a):(t=Gg(),ue.lanes|=t,qa|=t,n)}function L_(t,n,a,s,l){var u=Pt.p;Pt.p=u!==0&&8>u?u:8;var m=Ct.T,A={};A.types=m!==null?m.types:null,Ct.T=A,Yf(t,!1,n,a);try{var z=l(),K=Ct.S;if(K!==null&&K(A,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var rt=aS(z,s);Xo(t,n,rt,li(t))}else Xo(t,n,s,li(t))}catch(mt){Xo(t,n,{then:function(){},status:"rejected",reason:mt},li())}finally{Pt.p=u,m!==null&&A.types!==null&&(m.types=A.types),Ct.T=m}}function uS(){}function Xf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=O_(t).queue;L_(t,l,n,ee,a===null?uS:function(){return P_(t),a(s)})}function O_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ee,baseState:ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:ee},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function P_(t){var n=O_(t);n.next===null&&(n=t.alternate.memoizedState),Xo(t,n.next.queue,{},li())}function jf(){return Rn(Hr)}function z_(){return rn().memoizedState}function I_(){return rn().memoizedState}function fS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Fa(a);var s=Ha(n,t,a);s!==null&&(Qn(s,n,a),Bo(s,n,a)),n={cache:xf()},t.payload=n;return}n=n.return}}function hS(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cc(t)?F_(n,a):(a=uf(t,n,a,s),a!==null&&(Qn(a,t,s),H_(a,n,s)))}function B_(t,n,a){var s=li();Xo(t,n,a,s)}function Xo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cc(t))F_(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var m=n.lastRenderedState,A=u(m,a);if(l.hasEagerState=!0,l.eagerState=A,ii(A,m))return Hl(t,n,l,0),Xe===null&&Fl(),!1}catch{}finally{}if(a=uf(t,n,l,s),a!==null)return Qn(a,t,s),H_(a,n,s),!0}return!1}function Yf(t,n,a,s){if(s={lane:2,revertLane:zh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},cc(t)){if(n)throw Error(r(479))}else n=uf(t,a,s,2),n!==null&&Qn(n,t,2)}function cc(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function F_(t,n){xr=nc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function H_(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,w(t,a)}}var uc={readContext:Rn,use:sc,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},G_={readContext:Rn,use:sc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:T_,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,oc(4194308,4,C_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return oc(4194308,4,t,n)},useInsertionEffect:function(t,n){oc(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var s=t();if(Us){xn(!0);try{t()}finally{xn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Gn();if(a!==void 0){var l=a(n);if(Us){xn(!0);try{a(n)}finally{xn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=hS.bind(null,ue,t),[s.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=Ff(t);var n=t.queue,a=B_.bind(null,ue,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Vf,useDeferredValue:function(t,n){var a=Gn();return kf(a,t,n)},useTransition:function(){var t=Ff(!1);return t=L_.bind(null,ue,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ue,l=Gn();if(me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Xe===null)throw Error(r(349));(Te&127)!==0||l_(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,T_(u_.bind(null,s,u,t),[t]),s.flags|=2048,Sr(9,{destroy:void 0},c_.bind(null,s,u,a,n),null),a},useId:function(){var t=Gn(),n=Xe.identifierPrefix;if(me){var a=Hi,s=Fi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ic++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=sS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:x_,useActionState:x_,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yf.bind(null,ue,!0,a),a.dispatch=n,[t,n]},useMemoCache:zf,useCacheRefresh:function(){return Gn().memoizedState=fS.bind(null,ue)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},V_={readContext:Rn,use:sc,useCallback:D_,useContext:Rn,useEffect:Gf,useImperativeHandle:w_,useInsertionEffect:A_,useLayoutEffect:R_,useMemo:U_,useReducer:rc,useRef:E_,useState:function(){return rc(ha)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=rn();return N_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=rc(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:o_,useId:z_,useHostTransitionStatus:jf,useFormState:y_,useActionState:y_,useOptimistic:function(t,n){var a=rn();return d_(a,Fe,t,n)},useMemoCache:zf,useCacheRefresh:I_,useEffectEvent:b_},dS={readContext:Rn,use:sc,useCallback:D_,useContext:Rn,useEffect:Gf,useImperativeHandle:w_,useInsertionEffect:A_,useLayoutEffect:R_,useMemo:U_,useReducer:Bf,useRef:E_,useState:function(){return Bf(ha)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=rn();return Fe===null?kf(a,t,n):N_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=Bf(ha)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:o_,useId:z_,useHostTransitionStatus:jf,useFormState:M_,useActionState:M_,useOptimistic:function(t,n){var a=rn();return Fe!==null?d_(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:zf,useCacheRefresh:I_,useEffectEvent:b_};function qf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),l=Fa(s);l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,s),n!==null&&(Qn(n,t,s),Bo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),l=Fa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,s),n!==null&&(Qn(n,t,s),Bo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=Fa(a);s.tag=2,n!=null&&(s.callback=n),n=Ha(t,s,a),n!==null&&(Qn(n,t,a),Bo(n,t,a))}};function k_(t,n,a,s,l,u,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,m):n.prototype&&n.prototype.isPureReactComponent?!Do(a,s)||!Do(l,u):!0}function X_(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Wf.enqueueReplaceState(n,n.state,null)}function Ns(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function j_(t){Bl(t)}function Y_(t){console.error(t)}function q_(t){Bl(t)}function fc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function W_(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Zf(t,n,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){fc(t,n)},a}function Z_(t){return t=Fa(t),t.tag=3,t}function K_(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){W_(n,a,s)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){W_(n,a,s),typeof l!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function pS(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ts(n,a,l,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Nc():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Ql?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Lh(t,s,l)),!1;case 22:return a.flags|=65536,s===Ql?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Lh(t,s,l)),!1}throw Error(r(435,a.tag))}return Lh(t,s,l),Nc(),!1}if(me)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==mf&&(t=Error(r(422),{cause:s}),Lo(pi(t,a)))):(s!==mf&&(n=Error(r(423),{cause:s}),Lo(pi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=pi(s,a),l=Zf(t.stateNode,s,l),bf(t,l),an!==4&&(an=2)),!1;var u=Error(r(520),{cause:s});if(u=pi(u,a),Jo===null?Jo=[u]:Jo.push(u),an!==4&&(an=2),n===null)return!0;s=pi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Zf(a.stateNode,s,t),bf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Wa===null||!Wa.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Z_(l),K_(l,t,a,s),bf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Kf=Error(r(461)),un=!1;function pn(t,n,a,s){n.child=t===null?t_(n,null,a,s):Ds(n,t.child,a,s)}function Q_(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var m={};for(var A in s)A!=="ref"&&(m[A]=s[A])}else m=s;return bs(n),s=Nf(t,n,a,m,u,l),A=Lf(),t!==null&&!un?(Of(t,n,l),da(t,n,l)):(me&&A&&Xl(n),n.flags|=1,pn(t,n,s,l),n.child)}function J_(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!ff(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,$_(t,n,u,s,l)):(t=Vl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!ah(t,l)){var m=u.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(m,s)&&t.ref===n.ref)return da(t,n,l)}return n.flags|=1,t=oa(u,s),t.ref=n.ref,t.return=n,n.child=t}function $_(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(Do(u,s)&&t.ref===n.ref)if(un=!1,n.pendingProps=s=u,ah(t,l))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,da(t,n,l)}return Qf(t,n,a,s,l)}function tg(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return eg(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Zl(n,u!==null?u.cachePool:null),u!==null?i_(n,u):Rf(),a_(n);else return s=n.lanes=536870912,eg(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(Zl(n,u.cachePool),i_(n,u),ka(),n.memoizedState=null):(t!==null&&Zl(n,null),Rf(),ka());return pn(t,n,l,a),n.child}function jo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function eg(t,n,a,s,l){var u=Sf();return u=u===null?null:{parent:ln._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Zl(n,null),Rf(),a_(n),t!==null&&Ts(t,n,s,!0),n.childLanes=l,null}function hc(t,n){return n=dc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ng(t,n,a){return Ds(n,t.child,null,a),t=hc(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function mS(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(s.mode==="hidden")return t=hc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},jo(null,t);if(wf(n),(t=qe)?(t=C0(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,Sn=n,qe=null)):t=null,t===null)throw Pa(n);return n.lanes=536870912,null}return hc(n,s)}var u=t.memoizedState;if(u!==null){var m=u.dehydrated;if(wf(n),l)if(n.flags&256)n.flags&=-257,n=ng(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(un||Ts(t,n,a,!1),l=(a&t.childLanes)!==0,un||l){if(Ga.current===null){if(s=Xe,s!==null&&(m=Q(s,a),m!==0&&m!==u.retryLane))throw u.retryLane=m,ys(t,m),Qn(s,t,m),Kf;Nc()}n=ng(t,n,a)}else t=u.treeContext,qe=xi(m.nextSibling),Sn=n,me=!0,Oa=null,gi=!1,t!==null&&Vm(n,t),n=hc(n,s),n.flags|=134221824;return n}return t=oa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Qf(t,n,a,s,l){return bs(n),a=Nf(t,n,a,s,void 0,l),s=Lf(),t!==null&&!un?(Of(t,n,l),da(t,n,l)):(me&&s&&Xl(n),n.flags|=1,pn(t,n,a,l),n.child)}function ig(t,n,a,s,l,u){return bs(n),n.updateQueue=null,a=r_(n,s,a,l),s_(t),s=Lf(),t!==null&&!un?(Of(t,n,u),da(t,n,u)):(me&&s&&Xl(n),n.flags|=1,pn(t,n,a,u),n.child)}function ag(t,n,a,s,l){if(bs(n),n.stateNode===null){var u=hr,m=a.contextType;typeof m=="object"&&m!==null&&(u=Rn(m)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Wf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},Ef(n),m=a.contextType,u.context=typeof m=="object"&&m!==null?Rn(m):hr,u.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(qf(n,a,m,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(m=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),m!==u.state&&Wf.enqueueReplaceState(u,u.state,null),Ho(n,s,u,l),Fo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var A=n.memoizedProps,z=Ns(a,A);u.props=z;var K=u.context,rt=a.contextType;m=hr,typeof rt=="object"&&rt!==null&&(m=Rn(rt));var mt=a.getDerivedStateFromProps;rt=typeof mt=="function"||typeof u.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,rt||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(A||K!==m)&&X_(n,u,s,m),Ba=!1;var q=n.memoizedState;u.state=q,Ho(n,s,u,l),Fo(),K=n.memoizedState,A||q!==K||Ba?(typeof mt=="function"&&(qf(n,a,mt,s),K=n.memoizedState),(z=Ba||k_(n,a,z,s,q,K,m))?(rt||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=K),u.props=s,u.state=K,u.context=m,s=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,Tf(t,n),m=n.memoizedProps,rt=Ns(a,m),u.props=rt,mt=n.pendingProps,q=u.context,K=a.contextType,z=hr,typeof K=="object"&&K!==null&&(z=Rn(K)),A=a.getDerivedStateFromProps,(K=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==mt||q!==z)&&X_(n,u,s,z),Ba=!1,q=n.memoizedState,u.state=q,Ho(n,s,u,l),Fo();var it=n.memoizedState;m!==mt||q!==it||Ba||t!==null&&t.dependencies!==null&&ql(t.dependencies)?(typeof A=="function"&&(qf(n,a,A,s),it=n.memoizedState),(rt=Ba||k_(n,a,rt,s,q,it,z)||t!==null&&t.dependencies!==null&&ql(t.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,it,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,it,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=it),u.props=s,u.state=it,u.context=z,s=rt):(typeof u.componentDidUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,Mr(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=Ds(n,t.child,null,l),n.child=Ds(n,null,a,l)):pn(t,n,a,l),n.memoizedState=u.state,t=n.child):t=da(t,n,l),t}function sg(t,n,a,s){return Ms(),n.flags|=256,pn(t,n,a,s),n.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(t){return{baseLanes:t,cachePool:Wm()}}function th(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function rg(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,m;if((m=u)||(m=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(l?Va(n):ka(),(t=qe)?(t=C0(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=Fm(t),a.return=n,n.child=a,Sn=n,qe=null)):t=null,t===null)throw Pa(n);return $h(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(ka(),l=n.mode,u=dc({mode:"hidden",children:u},l),s=Ss(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=$f(a),s.childLanes=th(t,m,a),n.memoizedState=Jf,jo(null,s)):(Va(n),eh(n,u))}var A=t.memoizedState;if(A!==null){var z=A.dehydrated;if(z!==null)return _S(t,n,u,m,s,z,A,a)}return l?(ka(),l=s.fallback,u=n.mode,A=t.child,z=A.sibling,s=oa(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,z!==null?l=oa(z,l):(l=Ss(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,jo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=$f(a):(u=l.cachePool,u!==null?(A=ln._currentValue,u=u.parent!==A?{parent:A,pool:A}:u):u=Wm(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=th(t,m,a),n.memoizedState=Jf,jo(t.child,s)):(Va(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function eh(t,n){return n=dc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function dc(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function pc(t,n,a){return Ds(n,t.child,null,a),t=eh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function _S(t,n,a,s,l,u,m,A){if(a)return n.flags&256?(Va(n),n.flags&=-257,pc(t,n,A)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),u=l.fallback,m=n.mode,l=dc({mode:"visible",children:l.children},m),u=Ss(u,m,A,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Ds(n,t.child,null,A),l=n.child,l.memoizedState=$f(A),l.childLanes=th(t,s,A),n.memoizedState=Jf,jo(null,l));if(Va(n),$h(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Lo({value:l,source:null,stack:null})),pc(t,n,A)}if(un||Ts(t,n,A,!1),s=(A&t.childLanes)!==0,un||s){if(Ga.current!==null)return pc(t,n,A);if(s=Xe,s!==null&&(l=Q(s,A),l!==0&&l!==m.retryLane))throw m.retryLane=l,ys(t,l),Qn(s,t,l),Kf;return Jh(u)||Nc(),pc(t,n,A)}return Jh(u)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,qe=xi(u.nextSibling),Sn=n,me=!0,Oa=null,gi=!1,t!==null&&Vm(n,t),n=eh(n,l.children),n.flags|=134221824,n)}function og(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Yl(t.return,n,a)}function lg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ec(a)===null&&(n=t),t=t.sibling}return n}function mc(t,n,a,s,l,u){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=a,m.tailMode=l,m.treeForkCount=u)}function nh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ih(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var m=wn.current;if(n.flags&128)return Go(n,m),null;var A=(m&2)!==0;if(A?(m=m&1|2,n.flags|=128):m&=1,Go(n,m),l==="backwards"&&t!==null?(nh(t),pn(t,n,s,a),nh(t)):pn(t,n,s,a),s=me?No:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&og(t,a,n);else if(t.tag===19)og(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=lg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,nh(n)),mc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ec(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}mc(n,!0,a,null,u,s);break;case"together":mc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=lg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),mc(n,!1,l,a,u,s)}return n.child}function cg(t,n,a){var s=n.pendingProps;return za(n,n.type,s.value),pn(t,n,s.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ts(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ah(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ql(t)))}function gS(t,n,a){switch(n.tag){case 3:st(n,n.stateNode.containerInfo),za(n,ln,t.memoizedState.cache),Ms();break;case 27:case 5:xt(n);break;case 4:st(n,n.stateNode.containerInfo);break;case 10:za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,wf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Va(n),n.flags|=128,null;s=Ts(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?rg(t,n,a):(Va(n),t=da(t,n,a),t!==null?t.sibling:null)}Va(n);break;case 19:if(n.flags&128)return ih(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ts(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return ih(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Go(n,wn.current),s)break;return null;case 22:return n.lanes=0,tg(t,n,a,n.pendingProps);case 24:za(n,ln,t.memoizedState.cache)}return da(t,n,a)}function ug(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!ah(t,a)&&(n.flags&128)===0)return un=!1,gS(t,n,a);un=(t.flags&131072)!==0}else un=!1,me&&(n.flags&1048576)!==0&&Gm(n,No,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Cs(n.elementType),n.type=t,typeof t=="function")ff(t)?(s=Ns(t,s),n.tag=1,n=ag(null,n,t,s,a)):(n.tag=0,n=Qf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===X){n.tag=11,n=Q_(null,n,t,s,a);break t}else if(l===yt){n.tag=14,n=J_(null,n,t,s,a);break t}else if(l===ct){n.tag=10,n.type=t,n=cg(null,n,a);break t}}throw n=Ht(t)||t,Error(r(306,n,""))}}return n;case 0:return Qf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Ns(s,n.pendingProps),ag(t,n,s,l,a);case 3:t:{if(st(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,Tf(t,n),Ho(n,s,null,a);var m=n.memoizedState;if(s=m.cache,za(n,ln,s),s!==u.cache&&vf(n,[ln],a,!0),Fo(),s=m.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=sg(t,n,s,a);break t}else if(s!==l){l=pi(Error(r(424)),n),Lo(l),n=sg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=xi(t.firstChild),Sn=n,me=!0,Oa=null,gi=!0,a=t_(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ms(),s===l){n=da(t,n,a);break t}pn(t,n,s,a)}n=n.child}return n;case 26:return Mr(t,n),t===null?(a=P0(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=p0(n.type,n.pendingProps,N.current,n)):n.memoizedState=P0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xt(n),t===null&&me&&(s=n.stateNode=U0(n.type,n.pendingProps,N.current),Sn=n,gi=!0,l=qe,Qa(n.type)?(td=l,qe=xi(s.firstChild)):qe=l),pn(t,n,n.pendingProps.children,a),Mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((l=s=qe)&&(s=fM(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,Sn=n,qe=xi(s.firstChild),gi=!1,l=!0):l=!1),l||Pa(n)),xt(n),l=n.type,u=n.pendingProps,m=t!==null?t.memoizedProps:null,s=u.children,jh(l,u)?s=null:m!==null&&jh(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=Nf(t,n,rS,null,null,a),Hr._currentValue=l),Mr(t,n),pn(t,n,s,a),n.child;case 6:return t===null&&me&&((t=a=qe)&&(a=hM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,Sn=n,qe=null,t=!0):t=!1),t||Pa(n)),null;case 13:return rg(t,n,a);case 4:return st(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ds(n,null,s,a):pn(t,n,s,a),n.child;case 11:return Q_(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Mr(t,n),pn(t,n,s,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return cg(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,bs(n),l=Rn(l),s=s(l),n.flags|=1,pn(t,n,s,a),n.child;case 14:return J_(t,n,n.type,n.pendingProps,a);case 15:return $_(t,n,n.type,n.pendingProps,a);case 19:return ih(t,n,a);case 31:return mS(t,n,a);case 22:return tg(t,n,a,n.pendingProps);case 24:return bs(n),s=Rn(ln),t===null?(l=Sf(),l===null&&(l=Xe,u=xf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},Ef(n),za(n,ln,l)):((t.lanes&a)!==0&&(Tf(t,n),Ho(n,null,null,a),Fo()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),za(n,ln,s)):(s=u.cache,za(n,ln,s),s!==l.cache&&vf(n,[ln],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Xl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Mr(t,n),pn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function pa(t){t.flags|=4}function sh(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?F0(n,s):F0(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(jg())t.flags|=8192;else throw ws=Ql,Mf}else t.flags&=-16777217}function fg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!H0(n))if(jg())t.flags|=8192;else throw ws=Ql,Mf}function _c(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Rl():536870912,t.lanes|=n,Rr|=n)}function Yo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function We(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function vS(t,n,a){var s=n.pendingProps;switch(pf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ua(ln),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),We(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(pa(n),u!==null?(We(n),fg(n,u)):(We(n),sh(n,l,null,s,a))):u?u!==t.memoizedState?(pa(n),We(n),fg(n,u)):(We(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&pa(n),We(n),sh(n,l,t,s,a)),null;case 27:if(G(n),a=N.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return We(n),n.subtreeFlags&=-33554433,null}t=_e.current,mr(n)?km(n):(t=U0(l,s,a),n.stateNode=t,pa(n))}return We(n),n.subtreeFlags&=-33554433,null;case 5:if(G(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return We(n),n.subtreeFlags&=-33554433,null}if(u=_e.current,mr(n))km(n);else{var m=il(N.current);switch(u){case 1:u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=m.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}u[Dt]=n,u[Ot]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)u.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=u;t:switch(Un(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&pa(n)}}return We(n),n.subtreeFlags&=-33554433,sh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&pa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=N.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Sn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||u0(t.nodeValue,a)),t||Pa(n,!0)}else t=il(t).createTextNode(s),t[Dt]=n,n.stateNode=t}return We(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=mr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Dt]=n}else Ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return We(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=mr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Dt]=n}else Ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),l=!1}else l=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_c(n,n.updateQueue),We(n),null);case 4:return gt(),t===null&&Hh(n.stateNode.containerInfo),n.flags|=67108864,We(n),null;case 10:return ua(n.type),We(n),null;case 19:if(Df(n),s=n.memoizedState,s===null)return We(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Yo(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=ec(t),u!==null){for(n.flags|=128,Yo(s,!1),t=u.updateQueue,n.updateQueue=t,_c(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Bm(a,t),a=a.sibling;return Go(n,wn.current&1|2),me&&la(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&Y()>Cc&&(n.flags|=128,l=!0,Yo(s,!1),n.lanes=4194304)}else{if(!l)if(t=ec(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,_c(n,t),Yo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!me)return We(n),null}else 2*Y()-s.renderingStartTime>Cc&&a!==536870912&&(n.flags|=128,l=!0,Yo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Y(),t.sibling=null,u=wn.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||me?Go(n,u):(a=u,Rt(Cn,n),Rt(wn,a),zn===null&&(zn=n)),me&&la(n,s.treeForkCount),t}return We(n),null;case 22:case 23:return ai(n),Cf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&_c(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Kt(Rs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ua(ln),We(n),null;case 25:return null;case 30:return n.flags|=33554432,We(n),null}throw Error(r(156,n.tag))}function xS(t,n){switch(pf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(ln),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return G(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Ms()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ms()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Df(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return ua(n.type),null;case 22:case 23:return ai(n),Cf(),t!==null&&Kt(Rs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(ln),null;case 25:return null;default:return null}}function hg(t,n){switch(pf(n),n.tag){case 3:ua(ln),gt();break;case 26:case 27:case 5:G(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Df(n);break;case 10:ua(n.type);break;case 22:case 23:ai(n),Cf(),t!==null&&Kt(Rs);break;case 24:ua(ln)}}function qo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,m=a.inst;s=u(),m.destroy=s}a=a.next}while(a!==l)}}catch(A){ze(n,n.return,A)}}function Xa(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var m=s.inst,A=m.destroy;if(A!==void 0){m.destroy=void 0,l=n;var z=a,K=A;try{K()}catch(rt){ze(l,z,rt)}}}s=s.next}while(s!==u)}}catch(rt){ze(n,n.return,rt)}}function dg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{n_(n,a)}catch(s){ze(t,t.return,s)}}}function pg(t,n,a){a.props=Ns(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ze(t,n,s)}}function Gi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=sa(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=S0(u)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new ci(t);_(t.child,!1,cM,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(A){ze(t,n,A)}}function Dn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){ze(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){ze(t,n,l)}else a.current=null}function gc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)R0(t.stateNode,n[a])}function mg(t){for(var n=t.return;n!==null&&(oh(n)&&R0(t.stateNode,n.stateNode),!rh(n));)n=n.return}function Wo(t){for(var n=t.return;n!==null&&(oh(n)&&uM(t.stateNode,n.stateNode),!rh(n));)n=n.return}function rh(t){return t.tag===5||t.tag===3||t.tag===27}function oh(t){return t&&t.tag===7&&t.stateNode!==null}function lh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){ze(t,t.return,l)}}function ch(t,n,a){try{var s=t.stateNode;jS(s,t.type,a,n),s[Ot]=n}catch(l){ze(t,t.return,l)}}function _g(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||_g(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi)),gc(t,s),Ue=!0;else if(l!==4&&(l===27&&(gc(t,s),s=null,Qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(fh(t,n,a,s),t=t.sibling;t!==null;)fh(t,n,a,s),t=t.sibling}function vc(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),gc(t,s),Ue=!0;else if(l!==4&&(l===27&&(gc(t,s),s=null,Qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(vc(t,n,a,s),t=t.sibling;t!==null;)vc(t,n,a,s),t=t.sibling}function gg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Un(n,s,a),n[Dt]=t,n[Ot]=a}catch(u){ze(t,t.return,u)}}var xc=!1,si=null;function vg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xc=!0)}var Vi=null;function xg(){var t=Vi;return Vi=null,t}var Wn=0;function Er(t,n,a,s,l){return Wn=0,yg(t.child,n,a,s,l)}function yg(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var A=Wh(m);s.push(A),A.view&&(u=!0)}else u||Wh(m).view&&(u=!0);xc=!0,x0(m,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||yg(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function ki(t,n){for(;t!==null;)t.tag===5?y0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function yc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(yc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function hh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=sa(s,a),u=ra(s.default,a.paired?s.share:s.enter);u!=="none"?Er(t,l,u,null,!1)?(yc(t),a.paired||n||Ur(t,s.onEnter)):ki(t.child,!1):yc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hh(t,n),t=t.sibling;else yc(t)}function dh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=ra(a.default,a.share);if(u!=="none"&&(Er(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Ur(t,a.onShare)):ki(t.child,!1)),n.delete(s),n.size===0)break}}}dh(t)}t=t.sibling}}}function ph(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),s=si!==null?si.get(a):void 0,l=ra(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(Er(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,si.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):ki(t.child,!1)),si!==null&&dh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t),t=t.sibling;else si!==null&&dh(t)}function Sg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Sg(t);t=t.sibling}}function mh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}mh(t)}t=t.sibling}}function Sc(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),mh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Sc(t),t=t.sibling;else mh(t)}function Mg(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&Mg(t),t=t.sibling}function _h(t,n,a,s,l,u,m){for(var A=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&Wn<u.length){var K=u[Wn],rt=Wh(z);(K.view||rt.view)&&(A=!0);var mt;if(mt=(t.flags&4)===0)if(rt.clip)mt=!0;else{mt=K.rect;var q=rt.rect;mt=mt.y!==q.y||mt.x!==q.x||mt.height!==q.height||mt.width!==q.width}mt&&(t.flags|=4),rt.abs?rt=!K.abs:(K=K.rect,rt=rt.rect,rt=K.height!==rt.height||K.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&x0(z,Wn===0?a:a+"_"+Wn,l),A&&(t.flags&4)!==0||(Vi===null&&(Vi=[]),Vi.push(z,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:_h(t,n.child,a,s,l,u,m)&&(A=!0));n=n.sibling}return A}function Eg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=sa(a,s),u=ra(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var A=t.child;Wn=0,l=_h(s,A,l,l,u,m,!1),(t.flags&4)!==0&&l&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Eg(t);t=t.sibling}}var Mn=!1,Oe=!1,Xi=!1,gh=!1,Tg=typeof WeakSet=="function"?WeakSet:Set,En=null,ji=!1,Zo=!1,Mc=!1,vh=!1;function yS(t,n,a){if(t=t.containerInfo,kh=Gr,t=Cm(t),af(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var A=0,z=-1,K=-1,rt=0,mt=0,q=t,it=null;e:for(;;){for(var Lt;q!==s||u!==0&&q.nodeType!==3||(z=A+u),q!==m||l!==0&&q.nodeType!==3||(K=A+l),q.nodeType===3&&(A+=q.nodeValue.length),(Lt=q.firstChild)!==null;)it=q,q=Lt;for(;;){if(q===t)break e;if(it===s&&++rt===u&&(z=A),it===m&&++mt===l&&(K=A),(Lt=q.nextSibling)!==null)break;q=it,it=q.parentNode}q=Lt}s=z===-1||K===-1?null:{start:z,end:K}}else s=null}s=s||{start:0,end:0}}else s=null;for(Xh={focusedElem:t,selectionRange:s},Gr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&ph(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&vg(t),Ec(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&ph(s),Ec(a);continue}else if(s!==null&&s.memoizedState!==null){a&&vg(t),Ec(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&Sg(t),Ec(a))}}si=null}function Ec(t){for(;En!==null;){var n=En,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var m=Ns(n.type,l);a=u.getSnapshotBeforeUpdate(m,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(A){ze(n,n.return,A)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Qh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Qh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=sa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ra(l.default,l.update),l!=="none"&&Er(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function bg(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Yi(t,a),s&4&&qo(5,a);break;case 1:if(Yi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){ze(a,a.return,m)}else{var l=Ns(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){ze(a,a.return,m)}}s&64&&dg(a),s&512&&Gi(a,a.return);break;case 3:if(Yi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{n_(t,n)}catch(m){ze(a,a.return,m)}}break;case 27:n===null&&s&4&&gg(a);case 26:case 5:Yi(t,a),n===null&&s&4&&lh(a),s&512&&Gi(a,a.return);break;case 12:Yi(t,a);break;case 31:Yi(t,a),s&4&&wg(t,a);break;case 13:Yi(t,a),s&4&&Dg(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=NS.bind(null,a),dM(t,a))));break;case 22:if(s=a.memoizedState!==null||Mn,!s){var u=n!==null&&n.memoizedState!==null||Oe;n=Mn,l=Oe,Mn=s,(Oe=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ci(t,a,s)):Yi(t,a),Mn=n,Oe=l}break;case 30:Yi(t,a),s&512&&Gi(a,a.return);break;case 7:s&512&&Gi(a,a.return);default:Yi(t,a)}}function xh(t,n){for(t=t.child;t!==null;)Ag(t,n),t=t.sibling}function Ag(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,m=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(z){ze(t,t.return,z)}yh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(z){ze(t,t.return,z)}break;case 18:try{var A=t.stateNode;n?v0(A,!0):v0(t.stateNode,!1)}catch(z){ze(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&xh(t,n);break;default:xh(t,n)}}function yh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Ag(a,s);break t;case 22:a.memoizedState===null&&yh(a,s);break t;default:yh(a,s)}}t=t.sibling}}function Rg(t){var n=t.alternate;n!==null&&(t.alternate=null,Rg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&xe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Zn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)Cg(t,n,a),a=a.sibling}function Cg(t,n,a){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Oe||Dn(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||Dn(a,n),Wo(a);var s=$e,l=Zn;Qa(a.type)&&($e=a.stateNode,Zn=!1),Ai(t,n,a),N0(a.stateNode,a.type,a.memoizedProps),$e=s,Zn=l;break;case 5:Oe||Dn(a,n),Wo(a);case 6:if(a.tag===6&&Wo(a),s=$e,l=Zn,$e=null,Ai(t,n,a),$e=s,Zn=l,$e!==null)if(Zn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ue=!0}catch(u){ze(a,n,u)}else try{$e.removeChild(a.stateNode),Ue=!0}catch(u){ze(a,n,u)}break;case 18:$e!==null&&(Zn?(t=$e,g0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):g0($e,a.stateNode));break;case 4:s=$e,l=Zn,$e=a.stateNode.containerInfo,Zn=!0,Ai(t,n,a),$e=s,Zn=l;break;case 0:case 11:case 14:case 15:Xa(2,a,n),Oe||Xa(4,a,n),Ai(t,n,a);break;case 1:Oe||(Dn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&pg(a,n,s)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Oe=(s=Oe)||a.memoizedState!==null,Ai(t,n,a),Oe=s;break;case 30:Dn(a,n),Ai(t,n,a);break;case 7:Oe||Dn(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function wg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){ze(n,n.return,a)}}}function Dg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){ze(n,n.return,a)}}function SS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Tg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Tg),n;default:throw Error(r(435,t.tag))}}function Tc(t,n){var a=SS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=LS.bind(null,t,s);s.then(l,l)}})}function Vn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],m=t,A=n,z=A;t:for(;z!==null;){switch(z.tag){case 27:if(Qa(z.type)){$e=z.stateNode,Zn=!1;break t}break;case 5:$e=z.stateNode,Zn=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,Zn=!0;break t}z=z.return}if($e===null)throw Error(r(160));Cg(m,A,u),$e=null,Zn=!1,m=u.alternate,m!==null&&(m.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ug(n,t,a),n=n.sibling}var Ri=null;function Ug(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var m=s[u];m.ref.impl=m.nextImpl}Vn(n,t,a),kn(t),l&4&&(Xa(3,t,t.return),qo(3,t),Xa(5,t,t.return));break;case 1:Vn(n,t,a),kn(t),l&512&&(Oe||s===null||Dn(s,s.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ri,Vn(n,t,a),kn(t),l&512&&(Oe||s===null||Dn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Mn)t.stateNode=p0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ye]||s[Dt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Un(s,n,a),s[Dt]=t,Ke(s),n=s;break t;case"link":if(u=B0("link","href",l).get(n+(a.href||""))){for(m=0;m<u.length;m++)if(s=u[m],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(m,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;case"meta":if(u=B0("meta","content",l).get(n+(a.content||""))){for(m=0;m<u.length;m++)if(s=u[m],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(m,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Dt]=t,Ke(s),n=s}t.stateNode=n}else Mn||ad(u,t.type,t.stateNode);else t.stateNode=I0(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Oe||n.parentNode.removeChild(n)):l.count--,a===null?Mn||ad(u,t.type,t.stateNode):I0(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ch(t,t.memoizedProps,s.memoizedProps);break;case 27:Vn(n,t,a),kn(t),l&512&&(Oe||s===null||Dn(s,s.return)),s!==null&&l&4&&ch(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=Xi,Xi=!1,Vn(n,t,a),Xi=u,kn(t),l&512&&(Oe||s===null||Dn(s,s.return)),t.flags&32){n=t.stateNode;try{sr(n,""),Ue=!0}catch(rt){ze(t,t.return,rt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,ch(t,n,s!==null?s.memoizedProps:n)),l&1024&&(gh=!0);break;case 6:if(Vn(n,t,a),kn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(rt){ze(t,t.return,rt)}}break;case 3:if(Ue=!1,Fc=null,u=Ri,Ri=al(n.containerInfo),Vn(n,t,a),Ri=u,kn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(rt){ze(t,t.return,rt)}gh&&(gh=!1,Ng(t)),Ue=!1;break;case 4:l=Xi,Xi=Mn,s=Jp(),u=Ri,Ri=al(t.stateNode.containerInfo),Vn(n,t,a),kn(t),Ri=u,Ue&&Zo&&(Mc=!0),Ue=s,Xi=l;break;case 12:Vn(n,t,a),kn(t);break;case 31:Vn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 13:Vn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Rc=Y()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 22:u=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var A=Mn,z=Oe,K=Xi;Mn=A||u,Xi=K||u,Oe=z||m,Vn(n,t,a),Oe=z,Xi=K,Mn=A,kn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||m||Mn||Oe||(n=m||Oe,a=Mn,s=Oe,Mn=u||Mn,Oe=n,ja(t,2),Mn=a,Oe=s),!u&&Xi||xh(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Tc(t,a))));break;case 19:Vn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Tc(t,n)));break;case 30:l&512&&(Oe||s===null||Dn(s,s.return)),l=Jp(),u=Zo,m=(a&335544064)===a,A=t.memoizedProps,Zo=m&&ra(A.default,A.update)!=="none",Vn(n,t,a),kn(t),m&&s!==null&&Ue&&(t.flags|=4),Zo=u,Ue=l;break;case 21:break;case 7:l&512&&(Oe||s===null||Dn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Vn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(_g(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(oh(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(rh(l))break;l=l.return}var m=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,z=uh(t);vc(t,z,A,m);break;case 5:var K=a.stateNode;a.flags&32&&(sr(K,""),a.flags&=-33);var rt=uh(t);vc(t,rt,K,m);break;case 3:case 4:var mt=a.stateNode.containerInfo,q=uh(t);fh(t,q,mt,m);break;default:throw Error(r(161))}}catch(it){ze(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ng(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Ng(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Tr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Lg(n,t),n=n.sibling;else Eg(n)}function Lg(t,n){var a=t.alternate;if(a===null)hh(t,!1);else switch(t.tag){case 3:if(vh=ji=!1,xg(),Tr(n,t),!ji&&!Mc){if(t=Vi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];y0(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vh=!0}Vi=null;break;case 5:Tr(n,t);break;case 4:s=ji,ji=!1,Tr(n,t),ji&&(Mc=!0),ji=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?hh(t,!1):Tr(n,t));break;case 30:s=ji,l=xg(),ji=!1,Tr(n,t),ji&&(t.flags|=4);var u=t.memoizedProps,m=t.stateNode;n=sa(u,m),m=sa(a.memoizedProps,m);var A=ra(u.default,u.update);A==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=_h(t,a,n,m,A,u,!0),Wn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Vi=l):l!==null&&(l.push.apply(l,Vi),Vi=l),ji=(t.flags&32)!==0?!0:s;break;default:Tr(n,t)}}function Yi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)bg(t,n.alternate,n),n=n.sibling}function ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Xa(4,a,a.return),ja(a,s);break;case 1:Dn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&pg(a,a.return,l),ja(a,s);break;case 27:(s&2)!==0&&N0(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||Wo(a),ja(a,s);break;case 6:Wo(a);break;case 26:Dn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Oe||l.parentNode.removeChild(l),ja(a,s);break;case 22:a.memoizedState===null&&ja(a,s);break;case 30:Dn(a,a.return),ja(a,s);break;case 7:Dn(a,a.return);default:ja(a,s)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,m=u.flags,A=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ci(l,u,a),qo(4,u);break;case 1:if(Ci(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){ze(s,s.return,rt)}if(s=u,l=s.updateQueue,l!==null){var z=s.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)e_(K[l],z)}catch(rt){ze(s,s.return,rt)}}A&&m&64&&dg(u),Gi(u,u.return);break;case 27:(a&2)!==0&&gg(u);case 5:u.tag!==5&&u.tag!==27||mg(u),Ci(l,u,a),A&&s===null&&m&4&&lh(u),Gi(u,u.return);break;case 6:mg(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||Mn||ad(al(z.ownerDocument),u.type,z),Ci(l,u,a),A&&s===null&&m&4&&lh(u),Gi(u,u.return);break;case 12:Ci(l,u,a);break;case 31:Ci(l,u,a),A&&m&4&&wg(l,u);break;case 13:Ci(l,u,a),A&&m&4&&Dg(l,u);break;case 22:u.memoizedState===null&&Ci(l,u,a),Gi(u,u.return);break;case 30:Ci(l,u,a),Gi(u,u.return);break;case 7:Gi(u,u.return);default:Ci(l,u,a)}n=n.sibling}}function Sh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Oo(a))}function Mh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Oo(t))}function vi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Og(t,n,a,s),n=n.sibling;else l&&Mg(n)}function Og(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Sc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),u&2048&&qo(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),l&&vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Oo(u)));break;case 12:if(u&2048){vi(t,n,a,s),u=n.stateNode;try{var m=n.memoizedProps,A=m.id,z=m.onPostCommit;typeof z=="function"&&z(A,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(K){ze(n,n.return,K)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:m=n.stateNode,A=n.alternate,n.memoizedState!==null?(l&&A!==null&&A.memoizedState===null&&Sc(A),m._visibility&2?vi(t,n,a,s):Ko(t,n)):(l&&A!==null&&A.memoizedState!==null&&Sc(n),m._visibility&2?vi(t,n,a,s):(m._visibility|=2,br(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Sh(A,n);break;case 24:vi(t,n,a,s),u&2048&&Mh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(ki(u.child,!0),ki(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function br(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,m=n,A=a,z=s,K=m.flags;switch(m.tag){case 0:case 11:case 15:br(u,m,A,z,l),qo(8,m);break;case 23:break;case 22:var rt=m.stateNode;m.memoizedState!==null?rt._visibility&2?br(u,m,A,z,l):Ko(u,m):(rt._visibility|=2,br(u,m,A,z,l)),l&&K&2048&&Sh(m.alternate,m);break;case 24:br(u,m,A,z,l),l&&K&2048&&Mh(m.alternate,m);break;default:br(u,m,A,z,l)}n=n.sibling}}function Ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Ko(a,s),l&2048&&Sh(s.alternate,s);break;case 24:Ko(a,s),l&2048&&Mh(s.alternate,s);break;default:Ko(a,s)}n=n.sibling}}var Ls=8192;function Os(t,n,a){if(t.subtreeFlags&Ls)for(t=t.child;t!==null;)Pg(t,n,a),t=t.sibling}function Pg(t,n,a){switch(t.tag){case 26:Os(t,n,a),t.flags&Ls&&(t.memoizedState!==null?RM(a,Ri,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&V0(a,t)));break;case 5:Os(t,n,a),t.flags&Ls&&(t=t.stateNode,(n&335544128)===n&&V0(a,t));break;case 3:case 4:var s=Ri;Ri=al(t.stateNode.containerInfo),Os(t,n,a),Ri=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ls,Ls=16777216,Os(t,n,a),Ls=s):Os(t,n,a));break;case 30:if((t.flags&Ls)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(s,l)}Os(t,n,a);break;default:Os(t,n,a)}}function zg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Bg(s,t)}zg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ig(t),t=t.sibling}function Ig(t){switch(t.tag){case 0:case 11:case 15:Qo(t),t.flags&2048&&Xa(9,t,t.return);break;case 3:Qo(t);break;case 12:Qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,bc(t)):Qo(t);break;default:Qo(t)}}function bc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,Bg(s,t)}zg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Xa(8,n,n.return),bc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bc(n));break;default:bc(n)}t=t.sibling}}function Bg(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:Xa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Oo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var l=s.sibling,u=s.return;if(Rg(s),s===a){En=null;break t}if(l!==null){l.return=u,En=l;break t}En=u}}}var MS={getCacheForType:function(t){var n=Rn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(ln).controller.signal}},ES=typeof WeakMap=="function"?WeakMap:Map,Le=0,Xe=null,ye=null,Te=0,Pe=0,ri=null,Ya=!1,Ar=!1,Eh=!1,ma=0,an=0,qa=0,Ps=0,Ac=0,oi=0,Rr=0,Jo=null,Kn=null,Th=!1,Rc=0,Fg=0,Cc=1/0,wc=null,Wa=null,tn=0,wi=null,zs=null,qi=0,bh=0,Ah=null,Hg=null,Cr=null,wr=null,Dr=null,$o=0,Dc=null;function li(){return(Le&2)!==0&&Te!==0?Te&-Te:Ct.T!==null?zh():tt()}function Gg(){if(oi===0)if((Te&536870912)===0||me){var t=_s;_s<<=1,(_s&3932160)===0&&(_s=262144),oi=t}else oi=536870912;return t=Cn.current,t!==null&&(t.flags|=32),oi}function Ur(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=S0(sa(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,s))}}function Qn(t,n,a){(t===Xe&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Nr(t,0),Za(t,Te,oi,!1)),gs(t,a),((Le&2)===0||t!==Xe)&&(t===Xe&&((Le&2)===0&&(Ps|=a),an===4&&Za(t,Te,oi,!1)),Wi(t))}function Vg(t,n,a){if((Le&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wa(t,n),l=s?AS(t,n):Ch(t,n,!0),u=s;do{if(l===0){Ar&&!s&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!TS(a)){l=Ch(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var A=t;l=Jo;var z=A.current.memoizedState.isDehydrated;if(z&&(Nr(A,m).flags|=256),m=Ch(A,m,!1),m!==2&&m!==6){if(Eh&&!z){A.errorRecoveryDisabledLanes|=u,Ps|=u,l=4;break t}u=Kn,Kn=l,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}l=m}if(u=!1,l!==2)continue}}if(l===1){Nr(t,0),Za(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Za(s,n,oi,!Ya);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Rc+300-Y(),10<l)){if(Za(s,n,oi,!Ya),ea(s,0,!0)!==0)break t;qi=n,s.timeoutHandle=qh(kg.bind(null,s,a,Kn,wc,Th,n,oi,Ps,Rr,Ya,u,"Throttled",-0,0),l);break t}kg(s,a,Kn,wc,Th,n,oi,Ps,Rr,Ya,u,null,-0,0)}}break}while(!0);Wi(t)}function kg(t,n,a,s,l,u,m,A,z,K,rt,mt,q,it){t.timeoutHandle=-1;var Lt=n.subtreeFlags,jt=(u&335544064)===u;if(mt=null,(jt||Lt&8192||(Lt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},si=null,Pg(n,u,mt),jt&&(Lt=mt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=ol.bind(Lt),jt.finished.then(Lt,Lt))),Lt=(u&62914560)===u?Rc-Y():(u&4194048)===u?Fg-Y():0,Lt=CM(mt,Lt),Lt!==null)){qi=u,t.cancelPendingCommit=Lt(Qg.bind(null,t,n,u,a,s,l,m,A,z,K,rt,mt,null,q,it)),Za(t,u,m,!K);return}Qg(t,n,u,a,s,l,m,A,z,K,rt,mt)}function TS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!ii(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,s){n=So(t,n),n&=~Ac,n&=~Ps,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-On(l),m=1<<u;s[u]=-1,l&=~m}a!==0&&Cl(t,a,n)}function Uc(){return(Le&6)===0?(tl(0),!1):!0}function Rh(){if(ye!==null){if(Pe===0)var t=ye.return;else t=ye,ca=Es=null,Pf(t),vr=null,Io=0,t=ye;for(;t!==null;)hg(t.alternate,t),t=t.return;ye=null}}function Nr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,WS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),qi=0,Rh(),Xe=t,ye=a=oa(t.current,null),Te=n,Pe=0,ri=null,Ya=!1,Ar=wa(t,n),Eh=!1,Rr=oi=Ac=Ps=qa=an=0,Kn=Jo=null,Th=!1,ma=So(t,n),Fl(),a}function Xg(t,n){ue=null,Ct.H=uc,n===gr||n===Kl?(n=Qm(),Pe=3):n===Mf?(n=Qm(),Pe=4):Pe=n===Kf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,ye===null&&(an=1,fc(t,pi(n,t.current)))}function jg(){var t=Cn.current;return t===null?!0:(Te&4194048)===Te?zn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===zn:!1}function Yg(){var t=Ct.H;return Ct.H=uc,t===null?uc:t}function qg(){var t=Ct.A;return Ct.A=MS,t}function Nc(){an=4,Ya||(Te&4194048)!==Te&&Cn.current!==null||(Ar=!0),(qa&134217727)===0&&(Ps&134217727)===0||Xe===null||Za(Xe,Te,oi,!1)}function Ch(t,n,a){var s=Le;Le|=2;var l=Yg(),u=qg();(Xe!==t||Te!==n)&&(wc=null,Nr(t,n)),n=!1;var m=an;t:do try{if(Pe!==0&&ye!==null){var A=ye,z=ri;switch(Pe){case 8:Rh(),m=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var K=Pe;if(Pe=0,ri=null,Lr(t,A,z,K),a&&Ar){m=0;break t}break;default:K=Pe,Pe=0,ri=null,Lr(t,A,z,K)}}bS(),m=an;break}catch(rt){Xg(t,rt)}while(!0);return n&&t.shellSuspendCounter++,ca=Es=null,Le=s,Ct.H=l,Ct.A=u,ye===null&&(Xe=null,Te=0,Fl()),m}function bS(){for(;ye!==null;)Wg(ye)}function AS(t,n){var a=Le;Le|=2;var s=Yg(),l=qg();Xe!==t||Te!==n?(wc=null,Cc=Y()+500,Nr(t,n)):Ar=wa(t,n);t:do try{if(Pe!==0&&ye!==null){n=ye;var u=ri;e:switch(Pe){case 1:Pe=0,ri=null,Lr(t,n,u,1);break;case 2:case 9:if(Zm(u)){Pe=0,ri=null,Zg(n);break}n=function(){Pe!==2&&Pe!==9||Xe!==t||(Pe=7),Wi(t)},u.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:Zm(u)?(Pe=0,ri=null,Zg(n)):(Pe=0,ri=null,Lr(t,n,u,7));break;case 5:var m=null;switch(ye.tag){case 26:m=ye.memoizedState;case 5:case 27:var A=ye;if(m?H0(m):A.stateNode.complete){Pe=0,ri=null;var z=A.sibling;if(z!==null)ye=z;else{var K=A.return;K!==null?(ye=K,Lc(K)):ye=null}break e}}Pe=0,ri=null,Lr(t,n,u,5);break;case 6:Pe=0,ri=null,Lr(t,n,u,6);break;case 8:Rh(),an=6;break t;default:throw Error(r(462))}}RS();break}catch(rt){Xg(t,rt)}while(!0);return ca=Es=null,Ct.H=s,Ct.A=l,Le=a,ye!==null?0:(Xe=null,Te=0,Fl(),an)}function RS(){for(;ye!==null&&!ce();)Wg(ye)}function Wg(t){var n=ug(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Lc(t):ye=n}function Zg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=ig(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=ig(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Pf(n);var s=n;s===Sn&&(me?(jl(s),s.tag===5&&s.stateNode!=null&&(qe=s.stateNode)):(jl(s),me=!0));default:hg(a,n),n=ye=Bm(n,ma),n=ug(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Lc(t):ye=n}function Lr(t,n,a,s){ca=Es=null,Pf(n),vr=null,Io=0;var l=n.return;try{if(pS(t,l,n,a,Te)){an=1,fc(t,pi(a,t.current)),ye=null;return}}catch(u){if(l!==null)throw ye=l,u;an=1,fc(t,pi(a,t.current)),ye=null;return}n.flags&32768?(me||s===1?t=!0:Ar||(Te&536870912)!==0?t=!1:(Ya=t=!0,(s===2||s===9||s===3||s===6)&&(s=Cn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Kg(n,t)):Lc(n)}function Lc(t){var n=t;do{if((n.flags&32768)!==0){Kg(n,Ya);return}t=n.return;var a=vS(n.alternate,n,ma);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);an===0&&(an=5)}function Kg(t,n){do{var a=xS(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);an=6,ye=null}function Qg(t,n,a,s,l,u,m,A,z,K,rt,mt){t.cancelPendingCommit=null;do Oc();while(tn!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Xe&&(ye=Xe=null,Te=0),zs=n,wi=t,qi=a,Ah=l,Hg=s,CS(t,n,a,m,A,z,mt)}}function CS(t,n,a,s,l,u,m){var A=n.lanes|n.childLanes;if(bh=A,A|=cf,Fu(t,a,A,s,l,u),wr=null,(a&335544064)===a?(Dr=nS(t),s=10262):(Dr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,OS(Bt,function(){return Nh(),null})):(t.callbackNode=null,t.callbackPriority=0),xc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Ct.T,Ct.T=null,l=Pt.p,Pt.p=2,u=Le,Le|=4;try{yS(t,n,a)}finally{Le=u,Pt.p=l,Ct.T=s}}tn=1,xc?Cr=tM(m,t.containerInfo,Dr,wh,Dh,DS,Uh,Nh,wS):(wh(),Dh(),Uh())}function wS(t){if(tn!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function DS(){tn===3&&(tn=0,Lg(zs,wi),tn=4)}function wh(){if(tn===1){tn=0;var t=wi,n=zs,a=qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Ct.T,Ct.T=null;var l=Pt.p;Pt.p=2;var u=Le;Le|=4;try{Zo=Mc=!1,Ug(n,t,a),a=Xh;var m=Cm(t.containerInfo),A=a.focusedElem,z=a.selectionRange;if(m!==A&&A&&A.ownerDocument&&Rm(A.ownerDocument.documentElement,A)){if(z!==null&&af(A)){var K=z.start,rt=z.end;if(rt===void 0&&(rt=K),"selectionStart"in A)A.selectionStart=K,A.selectionEnd=Math.min(rt,A.value.length);else{var mt=A.ownerDocument||document,q=mt&&mt.defaultView||window;if(q.getSelection){var it=q.getSelection(),Lt=A.textContent.length,jt=Math.min(z.start,Lt),fe=z.end===void 0?jt:Math.min(z.end,Lt);!it.extend&&jt>fe&&(m=fe,fe=jt,jt=m);var Z=Am(A,jt),k=Am(A,fe);if(Z&&k&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==k.node||it.focusOffset!==k.offset)){var nt=mt.createRange();nt.setStart(Z.node,Z.offset),it.removeAllRanges(),jt>fe?(it.addRange(nt),it.extend(k.node,k.offset)):(nt.setEnd(k.node,k.offset),it.addRange(nt))}}}}for(mt=[],it=A;it=it.parentNode;)it.nodeType===1&&mt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<mt.length;A++){var pt=mt[A];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Gr=!!kh,Xh=kh=null}finally{Le=u,Pt.p=l,Ct.T=s}}t.current=n,tn=2}}function Dh(){if(tn===2){tn=0;var t=wi,n=zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var s=Pt.p;Pt.p=2;var l=Le;Le|=4;try{bg(t,n.alternate,n)}finally{Le=l,Pt.p=s,Ct.T=a}}tn=3}}function Uh(){if(tn===4||tn===3){tn=0;var t=Cr;Cr=null,Be();var n=wi,a=zs,s=qi,l=Hg,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?tn=5:(tn=0,zs=wi=null,Jg(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Wa=null),ut(s),a=a.stateNode,Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Ct.T,u=Pt.p,Pt.p=2,Ct.T=null;try{for(var m=n.onRecoverableError,A=0;A<l.length;A++){var z=l[A];m(z.value,{componentStack:z.stack})}}finally{Ct.T=a,Pt.p=u}}if(l=wr,m=Dr,Dr=null,l!==null&&(wr=null,m===null&&(m=[]),t!==null))for(z=0;z<l.length;z++)a=(0,l[z])(m),a!==void 0&&t.finished.finally(a);(qi&3)!==0&&Oc(),Wi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Dc?$o++:($o=0,Dc=n):($o=0,Dc=null),tl(0)}}function Jg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Oo(n)))}function Oc(){return Cr!==null&&(Cr.skipTransition(),Cr=null),wh(),Dh(),Uh(),Nh()}function Nh(){if(tn!==5)return!1;var t=wi,n=bh;bh=0;var a=ut(qi),s=Ct.T,l=Pt.p;try{Pt.p=32>a?32:a,Ct.T=null,a=Ah,Ah=null;var u=wi,m=qi;if(tn=0,zs=wi=null,qi=0,(Le&6)!==0)throw Error(r(331));var A=Le;if(Le|=4,Ig(u.current),Og(u,u.current,m,a),Le=A,tl(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Ae,u)}catch{}return!0}finally{Pt.p=l,Ct.T=s,Jg(t,n)}}function $g(t,n,a){n=pi(a,n),n=Zf(t.stateNode,n,2),t=Ha(t,n,2),t!==null&&(gs(t,2),Wi(t))}function ze(t,n,a){if(t.tag===3)$g(t,t,a);else for(;n!==null;){if(n.tag===3){$g(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Wa===null||!Wa.has(s))){t=pi(a,t),a=Z_(2),s=Ha(n,a,2),s!==null&&(K_(a,s,n,t),gs(s,2),Wi(s));break}}n=n.return}}function Lh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new ES;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Eh=!0,l.add(a),t=US.bind(null,t,n,a),n.then(t,t))}function US(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(Te&a)===a&&((an===4||an===3&&(Te&62914560)===Te&&300>Y()-Rc)&&(Le&2)===0?Nr(t,0):Ac|=a,Rr===Te&&(Rr=0)),Wi(t)}function t0(t,n){n===0&&(n=Rl()),t=ys(t,n),t!==null&&(gs(t,n),Wi(t))}function NS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),t0(t,a)}function LS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),t0(t,a)}function OS(t,n){return Xt(t,n)}var Or=null,Pr=null,Oh=!1,Pc=!1,Ph=!1,Ka=0;function Wi(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Pc=!0,Oh||(Oh=!0,zS())}function tl(t,n){if(!Ph&&Pc){Ph=!0;do for(var a=!1,s=Or;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var m=s.suspendedLanes,A=s.pingedLanes;u=(1<<31-On(42|t)+1)-1,u&=l&~(m&~A),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,a0(s,u))}else u=Te,u=ea(s,s===Xe?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||wa(s,u)||(a=!0,a0(s,u));s=s.next}while(a);Ph=!1}}function PS(){e0()}function e0(){Pc=Oh=!1;var t=0;Ka!==0&&qS()&&(t=Ka);for(var n=Y(),a=null,s=Or;s!==null;){var l=s.next,u=n0(s,n);u===0?(s.next=null,a===null?Or=l:a.next=l,l===null&&(Pr=a)):(a=s,(t!==0||(u&3)!==0)&&(Pc=!0)),s=l}tn!==0&&tn!==5||tl(t),Ka!==0&&(Ka=0)}function n0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var m=31-On(u),A=1<<m,z=l[m];z===-1?((A&a)===0||(A&s)!==0)&&(l[m]=Bu(A,n)):z<=n&&(t.expiredLanes|=A),u&=~A}if(n=Xe,a=Te,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ge(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ge(s),ut(a)){case 2:case 8:a=vt;break;case 32:a=Bt;break;case 268435456:a=le;break;default:a=Bt}return s=i0.bind(null,t),a=Xt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ge(s),t.callbackPriority=2,t.callbackNode=null,2}function i0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Oc()&&t.callbackNode!==a)return null;var s=Te;return s=ea(t,t===Xe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Vg(t,s,n),n0(t,Y()),t.callbackNode!=null&&t.callbackNode===a?i0.bind(null,t):null)}function a0(t,n){if(Oc())return null;Vg(t,n,!0)}function zS(){ZS(function(){(Le&6)!==0?Xt(dt,PS):e0()})}function zh(){if(Ka===0){var t=As;t===0&&(t=ms,ms<<=1,(ms&261888)===0&&(ms=256)),Ka=t}return Ka}function s0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ul(t)}function IS(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=s0((l[Ot]||null).action),m=s.submitter;m&&(n=(n=m[Ot]||null)?s0(n.formAction):m.getAttribute("formAction"),n!==null&&(u=n,m=null));var A=new Pl("action","action",null,s,l);t.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ka!==0){var z=new FormData(l,m);Xf(a,{pending:!0,data:z,method:l.method,action:u},null,z)}}else typeof u=="function"&&(A.preventDefault(),z=new FormData(l,m),Xf(a,{pending:!0,data:z,method:l.method,action:u},u,z))},currentTarget:l}]})}}for(var Ih=0;Ih<lf.length;Ih++){var Bh=lf[Ih],BS=Bh.toLowerCase(),FS=Bh[0].toUpperCase()+Bh.slice(1);bi(BS,"on"+FS)}bi(Um,"onAnimationEnd"),bi(Nm,"onAnimationIteration"),bi(Lm,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(Wy,"onTransitionRun"),bi(Zy,"onTransitionStart"),bi(Ky,"onTransitionCancel"),bi(Om,"onTransitionEnd"),dn("onMouseEnter",["mouseout","mouseover"]),dn("onMouseLeave",["mouseout","mouseover"]),dn("onPointerEnter",["pointerout","pointerover"]),dn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var el="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),HS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(el));function r0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var m=s.length-1;0<=m;m--){var A=s[m],z=A.instance,K=A.currentTarget;if(A=A.listener,z!==u&&l.isPropagationStopped())break t;u=A,l.currentTarget=K;try{u(l)}catch(rt){Bl(rt)}l.currentTarget=null,u=z}else for(m=0;m<s.length;m++){if(A=s[m],z=A.instance,K=A.currentTarget,A=A.listener,z!==u&&l.isPropagationStopped())break t;u=A,l.currentTarget=K;try{u(l)}catch(rt){Bl(rt)}l.currentTarget=null,u=z}}}}function Se(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var s=t+"__bubble";a.has(s)||(o0(n,t,2,!1),a.add(s))}function Fh(t,n,a){var s=0;n&&(s|=4),o0(a,t,s,n)}var zc="_reactListening"+Math.random().toString(36).slice(2);function Hh(t){if(!t[zc]){t[zc]=!0,Da.forEach(function(a){a!=="selectionchange"&&(HS.has(a)||Fh(a,!1,t),Fh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[zc]||(n[zc]=!0,Fh("selectionchange",!1,n))}}function o0(t,n,a,s){switch(K0(n)){case 2:var l=NM;break;case 8:l=LM;break;default:l=rd}a=l.bind(null,n,a,t),l=void 0,!qu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Gh(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var A=s.stateNode.containerInfo;if(A===l)break;if(m===4)for(m=s.return;m!==null;){var z=m.tag;if((z===3||z===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;A!==null;){if(m=qt(A),m===null)return;if(z=m.tag,z===5||z===6||z===26||z===27){s=u=m;continue t}A=A.parentNode}}s=s.return}om(function(){var K=u,rt=ju(a),mt=[];t:{var q=Pm.get(t);if(q!==void 0){var it=Pl,Lt=t;switch(t){case"keypress":if(Ll(a)===0)break t;case"keydown":case"keyup":it=Ty;break;case"focusin":Lt="focus",it=Qu;break;case"focusout":Lt="blur",it=Qu;break;case"beforeblur":case"afterblur":it=Qu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=wy;break;case Um:case Nm:case Lm:it=my;break;case Om:it=Uy;break;case"scroll":case"scrollend":it=uy;break;case"wheel":it=Ly;break;case"copy":case"cut":case"paste":it=gy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=hm;break;case"submit":it=Ry;break;case"toggle":case"beforetoggle":it=Py}var jt=(n&4)!==0,fe=!jt&&(t==="scroll"||t==="scrollend"),Z=jt?q!==null?q+"Capture":null:q;jt=[];for(var k=K,nt;k!==null;){var pt=k;if(nt=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||nt===null||Z===null||(pt=Eo(k,Z),pt!=null&&jt.push(nl(k,pt,nt))),fe)break;k=k.return}0<jt.length&&(q=new it(q,Lt,null,a,rt),mt.push({event:q,listeners:jt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",it&&a!==Xu&&(Lt=a.relatedTarget||a.fromElement)&&(qt(Lt)||Lt[$t]))break t;(q||it)&&(Lt=rt.window===rt?rt:(it=rt.ownerDocument)?it.defaultView||it.parentWindow:window,q?(it=a.relatedTarget||a.toElement,q=K,it=it?qt(it):null,it!==null&&(fe=f(it),jt=it.tag,it!==fe||jt!==5&&jt!==27&&jt!==6)&&(it=null)):(q=null,it=K),q!==it&&(jt=um,pt="onMouseLeave",Z="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(jt=hm,pt="onPointerLeave",Z="onPointerEnter",k="pointer"),fe=q==null?Lt:Ee(q),nt=it==null?Lt:Ee(it),Lt=new jt(pt,k+"leave",q,a,rt),Lt.target=fe,Lt.relatedTarget=nt,pt=null,qt(rt)===K&&(jt=new jt(Z,k+"enter",it,a,rt),jt.target=nt,jt.relatedTarget=fe,pt=jt),fe=pt,jt=q&&it?B(q,it,GS):null,q!==null&&l0(mt,Lt,q,jt,!1),it!==null&&fe!==null&&l0(mt,fe,it,jt,!0)))}t:{if(q=K?Ee(K):window,it=q.nodeName&&q.nodeName.toLowerCase(),it==="select"||it==="input"&&q.type==="file")var Vt=ym;else if(vm(q))if(Sm)Vt=jy;else{Vt=ky;var be=Vy}else it=q.nodeName,!it||it.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?K&&ku(K.elementType)&&(Vt=ym):Vt=Xy;if(Vt&&(Vt=Vt(t,K))){xm(mt,Vt,a,rt);break t}be&&be(t,q,K)}switch(be=K?Ee(K):window,t){case"focusin":(vm(be)||be.contentEditable==="true")&&(cr=be,sf=K,Uo=null);break;case"focusout":Uo=sf=cr=null;break;case"mousedown":rf=!0;break;case"contextmenu":case"mouseup":case"dragend":rf=!1,wm(mt,a,rt);break;case"selectionchange":if(qy)break;case"keydown":case"keyup":wm(mt,a,rt)}var Wt;if($u)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else lr?_m(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(dm&&a.locale!=="ko"&&(lr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&lr&&(Wt=lm()):(Ua=rt,Wu="value"in Ua?Ua.value:Ua.textContent,lr=!0)),be=Ic(K,ie),0<be.length&&(ie=new fm(ie,t,null,a,rt),mt.push({event:ie,listeners:be}),Wt?ie.data=Wt:(Wt=gm(a),Wt!==null&&(ie.data=Wt)))),(Wt=Iy?By(t,a):Fy(t,a))&&(ie=Ic(K,"onBeforeInput"),0<ie.length&&(be=new fm("onBeforeInput","beforeinput",null,a,rt),mt.push({event:be,listeners:ie}),be.data=Wt)),IS(mt,t,K,a,rt)}r0(mt,n)})}function nl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ic(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=Eo(t,a),l!=null&&s.unshift(nl(t,l,u)),l=Eo(t,n),l!=null&&s.push(nl(t,l,u))),t.tag===3)return s;t=t.return}return[]}function GS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function l0(t,n,a,s,l){for(var u=n._reactName,m=[];a!==null&&a!==s;){var A=a,z=A.alternate,K=A.stateNode;if(A=A.tag,z!==null&&z===s)break;A!==5&&A!==26&&A!==27||K===null||(z=K,l?(K=Eo(a,u),K!=null&&m.unshift(nl(a,K,z))):l||(K=Eo(a,u),K!=null&&m.push(nl(a,K,z)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var VS=/\r\n?/g,kS=/\u0000|\uFFFD/g;function c0(t){return(typeof t=="string"?t:""+t).replace(VS,`
`).replace(kS,"")}function u0(t,n){return n=c0(n),c0(t)===n}function Ie(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||sr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&sr(t,""+s);else return;break;case"className":Dl(t,"class",s);break;case"tabIndex":Dl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Dl(t,a,s);break;case"style":sm(t,s,u);return;case"data":if(n!=="object"){Dl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ul(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",l.name,l,null),Ie(t,n,"formEncType",l.formEncType,l,null),Ie(t,n,"formMethod",l.formMethod,l,null),Ie(t,n,"formTarget",l.formTarget,l,null)):(Ie(t,n,"encType",l.encType,l,null),Ie(t,n,"method",l.method,l,null),Ie(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ul(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Bi);return;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ul(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Se("beforetoggle",t),Se("toggle",t),wl(t,"popover",s);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":wl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=ly.get(a)||a,wl(t,a,s);else return}Ue=!0}function Vh(t,n,a,s,l,u){switch(a){case"style":sm(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")sr(t,s);else if(typeof s=="number"||typeof s=="bigint")sr(t,""+s);else return;break;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Bi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}Ue=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):wl(t,a,s)}return}Ue=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var m=a[u];if(m!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,u,m,a,null)}}l&&Ie(t,n,"srcSet",a.srcSet,a,null),s&&Ie(t,n,"src",a.src,a,null);return;case"input":Se("invalid",t);var A=u=m=l=null,z=null,K=null;for(s in a)if(a.hasOwnProperty(s)){var rt=a[s];if(rt!=null)switch(s){case"name":l=rt;break;case"type":m=rt;break;case"checked":z=rt;break;case"defaultChecked":K=rt;break;case"value":u=rt;break;case"defaultValue":A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(r(137,n));break;default:Ie(t,n,s,rt,a,null)}}em(t,u,A,z,K,m,l,!1);return;case"select":Se("invalid",t),s=m=u=null;for(l in a)if(a.hasOwnProperty(l)&&(A=a[l],A!=null))switch(l){case"value":u=A;break;case"defaultValue":m=A;break;case"multiple":s=A;default:Ie(t,n,l,A,a,null)}n=u,a=m,t.multiple=!!s,n!=null?ar(t,!!s,n,!1):a!=null&&ar(t,!!s,a,!0);return;case"textarea":Se("invalid",t),u=l=s=null;for(m in a)if(a.hasOwnProperty(m)&&(A=a[m],A!=null))switch(m){case"value":s=A;break;case"defaultValue":l=A;break;case"children":u=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:Ie(t,n,m,A,a,null)}im(t,s,l,u);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(s=a[z],s!=null))switch(z){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ie(t,n,z,s,a,null)}return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(s=0;s<el.length;s++)Se(el[s],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(s=a[K],s!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ie(t,n,K,s,a,null)}return;default:if(ku(n)){for(rt in a)a.hasOwnProperty(rt)&&(s=a[rt],s!==void 0&&Vh(t,n,rt,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&Ie(t,n,A,s,a,null))}var XS={};function jS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,m=null,A=null,z=null,K=null,rt=null;for(it in a){var mt=a[it];if(a.hasOwnProperty(it)&&mt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":z=mt;default:s.hasOwnProperty(it)||Ie(t,n,it,null,s,mt)}}for(var q in s){var it=s[q];if(mt=a[q],s.hasOwnProperty(q)&&(it!=null||mt!=null))switch(q){case"type":it!==mt&&(Ue=!0),u=it;break;case"name":it!==mt&&(Ue=!0),l=it;break;case"checked":it!==mt&&(Ue=!0),K=it;break;case"defaultChecked":it!==mt&&(Ue=!0),rt=it;break;case"value":it!==mt&&(Ue=!0),m=it;break;case"defaultValue":it!==mt&&(Ue=!0),A=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(r(137,n));break;default:it!==mt&&Ie(t,n,q,it,s,mt)}}Gu(t,m,A,z,K,rt,u,l);return;case"select":it=m=A=q=null;for(u in a)if(z=a[u],a.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":it=z;default:s.hasOwnProperty(u)||Ie(t,n,u,null,s,z)}for(l in s)if(u=s[l],z=a[l],s.hasOwnProperty(l)&&(u!=null||z!=null))switch(l){case"value":u!==z&&(Ue=!0),q=u;break;case"defaultValue":u!==z&&(Ue=!0),A=u;break;case"multiple":u!==z&&(Ue=!0),m=u;default:u!==z&&Ie(t,n,l,u,s,z)}n=A,a=m,s=it,q!=null?ar(t,!!a,q,!1):!!s!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":it=q=null;for(A in a)if(l=a[A],a.hasOwnProperty(A)&&l!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ie(t,n,A,null,s,l)}for(m in s)if(l=s[m],u=a[m],s.hasOwnProperty(m)&&(l!=null||u!=null))switch(m){case"value":l!==u&&(Ue=!0),q=l;break;case"defaultValue":l!==u&&(Ue=!0),it=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Ie(t,n,m,l,s,u)}nm(t,q,it);return;case"option":for(var Lt in a)if(q=a[Lt],a.hasOwnProperty(Lt)&&q!=null&&!s.hasOwnProperty(Lt))switch(Lt){case"selected":t.selected=!1;break;default:Ie(t,n,Lt,null,s,q)}for(z in s)if(q=s[z],it=a[z],s.hasOwnProperty(z)&&q!==it&&(q!=null||it!=null))switch(z){case"selected":q!==it&&(Ue=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ie(t,n,z,q,s,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)q=a[jt],a.hasOwnProperty(jt)&&q!=null&&!s.hasOwnProperty(jt)&&Ie(t,n,jt,null,s,q);for(K in s)if(q=s[K],it=a[K],s.hasOwnProperty(K)&&q!==it&&(q!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(r(137,n));break;default:Ie(t,n,K,q,s,it)}return;default:if(ku(n)){for(var fe in a)q=a[fe],a.hasOwnProperty(fe)&&q!==void 0&&!s.hasOwnProperty(fe)&&Vh(t,n,fe,void 0,s,q);for(rt in s)q=s[rt],it=a[rt],!s.hasOwnProperty(rt)||q===it||q===void 0&&it===void 0||Vh(t,n,rt,q,s,it);return}}for(var Z in a)q=a[Z],a.hasOwnProperty(Z)&&q!=null&&!s.hasOwnProperty(Z)&&Ie(t,n,Z,null,s,q);for(mt in s)q=s[mt],it=a[mt],!s.hasOwnProperty(mt)||q===it||q==null&&it==null||Ie(t,n,mt,q,s,it)}function f0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function YS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,m=l.initiatorType,A=l.duration;if(u&&A&&f0(m)){for(m=0,A=l.responseEnd,s+=1;s<a.length;s++){var z=a[s],K=z.startTime;if(K>A)break;var rt=z.transferSize,mt=z.initiatorType;rt&&f0(mt)&&(z=z.responseEnd,m+=rt*(z<A?1:(A-K)/(z-K)))}if(--s,n+=8*(u+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var kh=null,Xh=null;function il(t){return t.nodeType===9?t:t.ownerDocument}function h0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function d0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function p0(t,n,a,s){return a=il(a).createElement(t),a[Dt]=s,a[Ot]=n,Un(a,t,n),Ke(a),a}function jh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yh=null;function qS(){var t=window.event;return t&&t.type==="popstate"?t===Yh?!1:(Yh=t,!0):(Yh=null,!1)}var qh=typeof setTimeout=="function"?setTimeout:void 0,WS=typeof clearTimeout=="function"?clearTimeout:void 0,m0=typeof Promise=="function"?Promise:void 0,_0=typeof requestAnimationFrame=="function"?requestAnimationFrame:qh,ZS=typeof queueMicrotask=="function"?queueMicrotask:typeof m0<"u"?function(t){return m0.resolve(null).then(t).catch(KS)}:qh;function KS(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function g0(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Vr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ed(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ed(a);for(var u=a.firstChild;u;){var m=u.nextSibling,A=u.nodeName;u[Ye]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=m}}else a==="body"&&ed(t.ownerDocument.body);a=l}while(a);Vr(n)}function v0(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function x0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function y0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function QS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Wh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return QS(n,a,t)}function JS(t){return t.documentElement.clientHeight}function $S(t){this.addEventListener("load",t),this.addEventListener("error",t)}function tM(t,n,a,s,l,u,m,A,z){var K=n.nodeType===9?n:n.ownerDocument;try{var rt=K.startViewTransition({update:function(){var q=K.defaultView,it=q.navigation&&q.navigation.transition,Lt=K.fonts.status;s();var jt=[];if(Lt==="loaded"&&(JS(K),K.fonts.status==="loading"&&jt.push(K.fonts.ready)),Lt=jt.length,t!==null)for(var fe=t.suspenseyImages,Z=0,k=0;k<fe.length;k++){var nt=fe[k];if(!nt.complete){var pt=nt.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<q.innerHeight&&pt.left<q.innerWidth){if(Z+=G0(nt),Z>Hc){jt.length=Lt;break}nt=new Promise($S.bind(nt)),jt.push(nt)}}}if(0<jt.length)return q=Promise.race([Promise.all(jt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(l,l),(it?Promise.allSettled([it.finished,q]):q).then(u,u);if(l(),it)return it.finished.then(u,u);u()},types:a});K.__reactViewTransition=rt;var mt=[];return rt.ready.then(function(){for(var q=K.documentElement.getAnimations({subtree:!0}),it=0;it<q.length;it++){var Lt=q[it],jt=Lt.effect,fe=jt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){mt.push(Lt),Lt=jt.getKeyframes();for(var Z=fe=void 0,k=!0,nt=0;nt<Lt.length;nt++){var pt=Lt[nt],Vt=pt.width;if(fe===void 0)fe=Vt;else if(fe!==Vt){k=!1;break}if(Vt=pt.height,Z===void 0)Z=Vt;else if(Z!==Vt){k=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}k&&fe!==void 0&&Z!==void 0&&(jt.setKeyframes(Lt),k=getComputedStyle(jt.target,jt.pseudoElement),k.width!==fe||k.height!==Z)&&(k=Lt[0],k.width=fe,k.height=Z,k=Lt[Lt.length-1],k.width=fe,k.height=Z,jt.setKeyframes(Lt))}}m()},function(q){K.__reactViewTransition===rt&&(K.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&z(q)}finally{s(),l(),m()}}),rt.finished.finally(function(){for(var q=0;q<mt.length;q++)mt[q].cancel();K.__reactViewTransition===rt&&(K.__reactViewTransition=null),A()}),rt}catch{return s(),l(),m(),null}}function Is(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Is.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Is.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Is.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function S0(t){return{name:t,group:new Is("group",t),imagePair:new Is("image-pair",t),old:new Is("old",t),new:new Is("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(E0(u,t,n,a)===-1){var m=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(z){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=zr(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:l}),_(this._fragmentFiber.child,!1,eM,t,A,s)}this._eventListeners=u}};function eM(t,n,a,s){return S(t).addEventListener(n,a,s),!1}ci.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=E0(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=zr(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,nM,t,a,l),s.splice(n,1),u!==null&&u()}};function nM(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function M0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function E0(t,n,a,s){if(t.length===0)return-1;s=M0(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&M0(u.optionsOrUseCapture)===s)return l}return-1}ci.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){_(this._fragmentFiber.child,!0,T0,t,void 0,void 0)};function T0(t,n){return t.tag===6?!1:(t=S(t),pM(t,n))}ci.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,Zh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!T0(n[a],t);a--);};function Zh(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=il(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,iM,t,void 0,void 0))};function iM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,aM,t,void 0,void 0)};function aM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,sM,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var s=Di[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Di[n++]=s}Di.length=n}};function sM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Di=[],Kh=!1;function rM(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),Kh||(Kh=!0,mM(function(){Kh=!1;var s=Di;Di=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,oM,t,void 0,void 0),t};function oM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,Zh,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=M(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var u=E(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),A=l.compareDocumentPosition(t),z=m&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&u&&m&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||z||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||lM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function lM(t,n,a,s,l){var u=qt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=x(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=B(a,u,j),n===null?n=!1:(_(n,!0,O,u,a),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=B(s,u,j),n===null?n=!1:(_(n,!0,D,u,s),u=y,L=y=null,n=u!==null)),n):!1}function b0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,Zh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=M(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),b0(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),b0(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function cM(t,n){return t=S(t),A0(t,n),!1}function A0(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function R0(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var m=0,A=0;A<Di.length;A++){var z=Di[A];(z.fragmentInstance!==n||z.observer!==u||z.instance!==t)&&(Di[m++]=z)}Di.length=m,u.observe(t)}),A0(t,n))}function uM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,zr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?rM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Qh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qh(a),xe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function fM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function hM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function C0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function Jh(t){return t.data==="$?"||t.data==="$~"}function $h(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function dM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var td=null;function w0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function D0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function pM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function mM(t){_0(function(){_0(function(n){return t(n)})})}function U0(t,n,a){switch(n=il(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function N0(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Ie(t,n,s,null,XS,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Bi&&(t.onclick=null),xe(t)}function ed(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);xe(t)}var yi=new Map,L0=new Set;function al(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var _a=Pt.d;Pt.d={f:_M,r:gM,D:vM,C:xM,L:yM,m:SM,X:EM,S:MM,M:TM};function _M(){var t=_a.f(),n=Uc();return t||n}function gM(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?P_(n):_a.r(t)}var Ir=typeof document>"u"?null:document;function O0(t,n,a){var s=Ir;if(s&&typeof n=="string"&&n){var l=hi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),L0.has(l)||(L0.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Un(n,"link",t),Ke(n),s.head.appendChild(n)))}}function vM(t){_a.D(t),O0("dns-prefetch",t,null)}function xM(t,n){_a.C(t,n),O0("preconnect",t,n)}function yM(t,n,a){_a.L(t,n,a);var s=Ir;if(s&&t&&n){var l='link[rel="preload"][as="'+hi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+hi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+hi(a.imageSizes)+'"]')):l+='[href="'+hi(t)+'"]';var u=l;switch(n){case"style":u=Br(t);break;case"script":u=Fr(t)}if(!(yi.has(u)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(sl(u))||n==="script"&&s.querySelector(rl(u))))){var m=s.createElement("link");Un(m,"link",t),n==="style"&&(m[Ve]=!0,m.onload=m.onerror=function(){Pn(m)}),Ke(m),s.head.appendChild(m)}}}function SM(t,n){_a.m(t,n);var a=Ir;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+hi(s)+'"][href="'+hi(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Fr(t)}if(!yi.has(u)&&(t=P({rel:"modulepreload",href:t},n),yi.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(u)))return}s=a.createElement("link"),Un(s,"link",t),Ke(s),a.head.appendChild(s)}}}function MM(t,n,a){_a.S(t,n,a);var s=Ir;if(s&&t){var l=yn(s).hoistableStyles,u=Br(t);n=n||"default";var m=l.get(u);if(!m){var A={loading:0,preload:null};if(m=s.querySelector(sl(u)))A.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(u))&&nd(t,a);var z=m=s.createElement("link");Ke(z),Un(z,"link",t),z._p=new Promise(function(K,rt){z.onload=K,z.onerror=rt}),z.addEventListener("load",function(){A.loading|=1}),z.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Bc(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:A},l.set(u,m)}}}function EM(t,n){_a.X(t,n);var a=Ir;if(a&&t){var s=yn(a).hoistableScripts,l=Fr(t),u=s.get(l);u||(u=a.querySelector(rl(l)),u||(t=P({src:t,async:!0},n),(n=yi.get(l))&&id(t,n),u=a.createElement("script"),Ke(u),Un(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function TM(t,n){_a.M(t,n);var a=Ir;if(a&&t){var s=yn(a).hoistableScripts,l=Fr(t),u=s.get(l);u||(u=a.querySelector(rl(l)),u||(t=P({src:t,async:!0,type:"module"},n),(n=yi.get(l))&&id(t,n),u=a.createElement("script"),Ke(u),Un(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function P0(t,n,a,s){var l=(l=N.current)?al(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=yn(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var u=yn(l).hoistableStyles,m=u.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,m),(u=l.querySelector(sl(t)))?u._p||(m.instance=u,m.state.loading=5):(u=yi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,u)),bM(l,t,u,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=yn(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Br(t){return'href="'+hi(t)+'"'}function sl(t){return'link[rel="stylesheet"]['+t+"]"}function z0(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function bM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=Pn.bind(null,n),Un(n,"link",a),Ke(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Fr(t){return'[src="'+hi(t)+'"]'}function rl(t){return"script[async]"+t}function I0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+hi(a.href)+'"]');if(s)return n.instance=s,Ke(s),s;var l=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ke(s),Un(s,"style",l),Bc(s,a.precedence,t),n.instance=s;case"stylesheet":l=Br(a.href);var u=t.querySelector(sl(l));if(u)return n.state.loading|=4,n.instance=u,Ke(u),u;s=z0(a),(l=yi.get(l))&&nd(s,l),u=(t.ownerDocument||t).createElement("link"),Ke(u);var m=u;return m._p=new Promise(function(A,z){m.onload=A,m.onerror=z}),Un(u,"link",s),n.state.loading|=4,Bc(u,a.precedence,t),n.instance=u;case"script":return u=Fr(a.src),(l=t.querySelector(rl(u)))?(n.instance=l,Ke(l),l):(s=a,(l=yi.get(u))&&(s=P({},a),id(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ke(l),Un(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Bc(s,a.precedence,t));return n.instance}function Bc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,m=0;m<s.length;m++){var A=s[m];if(A.dataset.precedence===n)u=A;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function id(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Fc=null;function B0(t,n,a){if(Fc===null){var s=new Map,l=Fc=new Map;l.set(a,s)}else l=Fc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[Ye]||u[Dt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var m=u.getAttribute(n)||"";m=t+m;var A=s.get(m);A?A.push(u):s.set(m,[u])}}return s}function ad(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function AM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function F0(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function H0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function G0(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function V0(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=G0(n),t.suspenseyImages.push(n)),t=wM.bind(t),n.decode().then(t,t))}function RM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Br(s.href),u=n.querySelector(sl(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ol.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ke(u);return}u=n.ownerDocument||n,s=z0(s),(l=yi.get(l))&&nd(s,l),u=u.createElement("link"),Ke(u);var m=u;m._p=new Promise(function(A,z){m.onload=A,m.onerror=z}),Un(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ol.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Hc=0;function CM(t,n){return t.stylesheets&&t.count===0&&Vc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Hc===0&&(Hc=62500*YS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Hc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function k0(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Vc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ol(){this.count--,k0(this)}function wM(){this.imgCount--,k0(this)}var Gc=null;function Vc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gc=new Map,n.forEach(DM,t),Gc=null,ol.call(t))}function DM(t,n){if(!(n.state.loading&4)){var a=Gc.get(t);if(a)var s=a.get(null);else{a=new Map,Gc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var m=l[u];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),s=m)}s&&a.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),u=a.get(m)||s,u===s&&a.set(null,l),a.set(m,l),this.count++,s=ol.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:ct,Provider:null,Consumer:null,_currentValue:ee,_currentValue2:ee,_threadCount:0};function UM(t,n,a,s,l,u,m,A,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mo(0),this.hiddenUpdates=Mo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function X0(t,n,a,s,l,u,m,A,z,K,rt,mt){return t=new UM(t,n,a,m,z,K,rt,mt,A),n=1,u===!0&&(n|=24),u=qn(3,null,null,n),t.current=u,u.stateNode=t,n=xf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},Ef(u),t}function j0(t){return t?(t=hr,t):hr}function Y0(t,n,a,s,l,u){l=j0(l),s.context===null?s.context=l:s.pendingContext=l,s=Fa(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Ha(t,s,n),a!==null&&(Qn(a,t,n),Bo(a,t,n))}function q0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function sd(t,n){q0(t,n),(t=t.alternate)&&q0(t,n)}function W0(t){if(t.tag===13||t.tag===31){var n=ys(t,67108864);n!==null&&Qn(n,t,67108864),sd(t,67108864)}}function Z0(t){if(t.tag===13||t.tag===31){var n=li();n=lt(n);var a=ys(t,n);a!==null&&Qn(a,t,n),sd(t,n)}}var Gr=!0;function NM(t,n,a,s){var l=Ct.T;Ct.T=null;var u=Pt.p;try{Pt.p=2,rd(t,n,a,s)}finally{Pt.p=u,Ct.T=l}}function LM(t,n,a,s){var l=Ct.T;Ct.T=null;var u=Pt.p;try{Pt.p=8,rd(t,n,a,s)}finally{Pt.p=u,Ct.T=l}}function rd(t,n,a,s){if(Gr){var l=od(s);if(l===null)Gh(t,n,s,kc,a),Q0(t,s);else if(PM(l,t,n,a,s))s.stopPropagation();else if(Q0(t,s),n&4&&-1<OM.indexOf(t)){for(;l!==null;){var u=Je(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var m=Ii(u.pendingLanes);if(m!==0){var A=u;for(A.pendingLanes|=2,A.entangledLanes|=2;m;){var z=1<<31-On(m);A.entanglements[1]|=z,m&=~z}Wi(u),(Le&6)===0&&(Cc=Y()+500,tl(0))}}break;case 31:case 13:A=ys(u,2),A!==null&&Qn(A,u,2),Uc(),sd(u,2)}if(u=od(s),u===null&&Gh(t,n,s,kc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else Gh(t,n,s,null,a)}}function od(t){return t=ju(t),ld(t)}var kc=null;function ld(t){if(kc=null,t=qt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return kc=t,null}function K0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(It()){case dt:return 2;case vt:return 8;case Bt:case Ft:return 32;case le:return 268435456;default:return 32}default:return 32}}var cd=!1,Ja=null,$a=null,ts=null,ll=new Map,cl=new Map,es=[],OM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Q0(t,n){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":ll.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function ul(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Je(n),n!==null&&W0(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function PM(t,n,a,s,l){switch(n){case"focusin":return Ja=ul(Ja,t,n,a,s,l),!0;case"dragenter":return $a=ul($a,t,n,a,s,l),!0;case"mouseover":return ts=ul(ts,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return ll.set(u,ul(ll.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,cl.set(u,ul(cl.get(u)||null,t,n,a,s,l)),!0}return!1}function J0(t){var n=qt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){Z0(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){Z0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=od(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Xu=s,a.target.dispatchEvent(s),Xu=null}else return n=Je(a),n!==null&&W0(n),t.blockedOn=a,!1;n.shift()}return!0}function $0(t,n,a){Xc(t)&&a.delete(n)}function zM(){cd=!1,Ja!==null&&Xc(Ja)&&(Ja=null),$a!==null&&Xc($a)&&($a=null),ts!==null&&Xc(ts)&&(ts=null),ll.forEach($0),cl.forEach($0)}function jc(t,n){t.blockedOn===n&&(t.blockedOn=null,cd||(cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,zM)))}var Yc=null;function tv(t){Yc!==t&&(Yc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yc===t&&(Yc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ld(s||a)===null)continue;break}var u=Je(a);u!==null&&(t.splice(n,3),n-=3,Xf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Vr(t){function n(z){return jc(z,t)}Ja!==null&&jc(Ja,t),$a!==null&&jc($a,t),ts!==null&&jc(ts,t),ll.forEach(n),cl.forEach(n);for(var a=0;a<es.length;a++){var s=es[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<es.length&&(a=es[0],a.blockedOn===null);)J0(a),a.blockedOn===null&&es.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],m=l[Ot]||null;if(typeof u=="function")m||tv(a);else if(m){var A=null;if(u&&u.hasAttribute("formAction")){if(l=u,m=u[Ot]||null)A=m.formAction;else if(ld(l)!==null)continue}else A=m.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),tv(a)}}}function ev(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ud(t){this._internalRoot=t}qc.prototype.render=ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();Y0(a,s,t,n,null,null)},qc.prototype.unmount=ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Y0(t.current,2,null,t,null,null),Uc(),n[$t]=null}};function qc(t){this._internalRoot=t}qc.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<es.length&&n!==0&&n<es[a].priority;a++);es.splice(a,0,t),a===0&&J0(t)}};var nv=e.version;if(nv!=="19.3.1")throw Error(r(527,nv,"19.3.1"));Pt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var IM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{Ae=Wc.inject(IM),Ze=Wc}catch{}}return hl.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=j_,u=Y_,m=q_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=X0(t,1,!1,null,null,a,s,null,l,u,m,ev),t[$t]=n.current,Hh(t),new ud(n)},hl.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=j_,m=Y_,A=q_,z=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=X0(t,1,!0,n,a??null,s,l,z,u,m,A,ev),n.context=j0(null),a=n.current,s=li(),s=lt(s),l=Fa(s),l.callback=null,Ha(a,l,s),a=s,n.current.lanes=a,gs(n,a),Wi(n),t[$t]=n.current,Hh(t),new qc(n)},hl.version="19.3.1",hl}var hv;function WM(){if(hv)return dd.exports;hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dd.exports=qM(),dd.exports}var ZM=WM();const KM=Mx(ZM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ex=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var JM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=Zt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:c="",children:f,iconNode:h,...d},p)=>Zt.createElement("svg",{ref:p,...JM,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:Ex("lucide",c),...d},[...h.map(([g,v])=>Zt.createElement(g,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ca=(o,e)=>{const i=Zt.forwardRef(({className:r,...c},f)=>Zt.createElement($M,{ref:f,iconNode:e,className:Ex(`lucide-${QM(o)}`,r),...c}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],eE=Ca("Activity",tE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],iE=Ca("CircleHelp",nE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],dv=Ca("Download",aE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],rE=Ca("Maximize2",sE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],lE=Ca("Pause",oE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],uE=Ca("Play",cE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],hE=Ca("RefreshCw",fE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],pE=Ca("Server",dE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]],_E=Ca("SkipForward",mE),gE="";function pv(){var e;const o=((e=localStorage.getItem("agv_twin_api_base"))==null?void 0:e.trim())||"";return o?o.replace(/\/+$/,""):gE.replace(/\/+$/,"")}function vE(o){const e=o.trim().replace(/\/+$/,"");return e?localStorage.setItem("agv_twin_api_base",e):localStorage.removeItem("agv_twin_api_base"),e}async function Ml(o,e,i){if(!o)throw new Error("No public backend API URL configured.");const r=await fetch(`${o}${e}`,{...i,headers:{"Content-Type":"application/json",...(i==null?void 0:i.headers)||{}}});if(!r.ok){const c=await r.text();throw new Error(`HTTP ${r.status}: ${c}`)}return r.json()}async function xE(o){return Ml(o,"/health")}async function yE(o){return Ml(o,"/api/v1/scenarios")}async function SE(o,e){return Ml(o,"/api/v1/simulations",{method:"POST",body:JSON.stringify(e)})}async function ME(o,e,i,r,c){return Ml(o,`/api/v1/simulations/${e}/block-edge`,{method:"POST",body:JSON.stringify({u:i,v:r,block_step:c})})}async function mv(o,e){return Ml(o,`/api/v1/simulations/${e}/unblock-edge`,{method:"POST"})}async function EE(o,e,i){if(!o)throw new Error("No backend URL");const r=await fetch(`${o}/api/v1/simulations/${e}/export?format=${i}`);if(!r.ok)throw new Error(`Export failed: ${r.status}`);return r.text()}const _v=["#38bdf8","#fb923c","#34d399","#f472b6","#a78bfa","#facc15","#2dd4bf","#f87171","#60a5fa","#c084fc"];function Ks(o){return _v[o%_v.length]}const dl={0:0,1:Math.PI/2,2:Math.PI,3:-Math.PI/2};function Tx(o,e){const i=o.waypoints;if(!i.length)return{agvId:o.agv_id,x:o.start[0],y:o.start[1],headingRad:dl[o.initial_heading]??0,waiting:!1,arrived:!1};const r=i[i.length-1];if(e>=r.step)return{agvId:o.agv_id,x:r.x,y:r.y,headingRad:dl[r.heading]??0,waiting:!1,arrived:!0};if(e<=i[0].step)return{agvId:o.agv_id,x:i[0].x,y:i[0].y,headingRad:dl[i[0].heading]??0,waiting:!1,arrived:!1};for(let c=0;c<i.length-1;c++){const f=i[c],h=i[c+1];if(e>=f.step&&e<=h.step){const d=h.step>f.step?(e-f.step)/(h.step-f.step):0,p=f.x===h.x&&f.y===h.y;return{agvId:o.agv_id,x:f.x+(h.x-f.x)*d,y:f.y+(h.y-f.y)*d,headingRad:dl[h.heading]??0,waiting:p,arrived:!1}}}return{agvId:o.agv_id,x:r.x,y:r.y,headingRad:dl[r.heading]??0,waiting:!1,arrived:!0}}function gv(o,e){return Math.abs(o.x-e.x)<(o.w+e.w)*.52&&Math.abs(o.y-e.y)<(o.h+e.h)*.55}function bx(o,e,i,r,c){if(r==="clean")return[];const f=[],h=.88,d=.36;e.forEach((x,E)=>{const M=(x.u[0]+x.v[0])/2,C=(x.u[1]+x.v[1])/2;f.push({id:`blk_${E}`,agvId:-1,color:"#ef4444",line1:"BLOCKED",line2:`STEP ${x.block_step}`,anchorX:M,anchorY:C,x:M,y:C,w:.78,h:.34,kind:"blocked"})});const p=c!==null?o.filter(x=>x.agv_id===c):o;for(const x of p){const E=Ks(x.agv_id);if(r==="summary"){f.push({id:`tot_${x.agv_id}`,agvId:x.agv_id,color:E,line1:`AGV-${x.agv_id} TIME: ${x.elapsed_time_s.toFixed(1)} s`,line2:`ENERGY: ${x.total_energy_J.toFixed(1)} J`,anchorX:x.goal[0],anchorY:x.goal[1],x:x.goal[0]+.15,y:x.goal[1]+.38,w:1.05,h:d,kind:"total"});let M=0;for(const C of x.segments)C.segment_type==="turn"&&M<2&&(M++,f.push({id:C.segment_id,agvId:x.agv_id,color:E,line1:`TIME: ${C.segment_total_time_s.toFixed(1)} s`,line2:`ENERGY: ${C.segment_total_energy_J.toFixed(1)} J`,anchorX:C.start_vertex[0],anchorY:C.start_vertex[1],x:C.start_vertex[0],y:C.start_vertex[1]-.34,w:h,h:d,kind:"turn"}))}else for(const M of x.segments){const C=(M.start_vertex[0]+M.end_vertex[0])/2,S=(M.start_vertex[1]+M.end_vertex[1])/2,y=M.segment_type==="wait"?"WAIT ":M.segment_type==="turn"?"TURN ":"";f.push({id:M.segment_id,agvId:x.agv_id,color:E,line1:`${y}TIME: ${M.segment_total_time_s.toFixed(1)} s`,line2:`ENERGY: ${M.segment_total_energy_J.toFixed(1)} J`,anchorX:C,anchorY:S,x:C,y:S+(M.segment_type==="wait"?-.32:.24),w:h,h:d,kind:M.segment_type==="wait"?"wait":M.segment_type==="turn"?"turn":"segment"})}}const g=[],v=i.map(x=>({x:x[0],y:x[1],w:.72,h:.72})),_=[[0,0],[0,.35],[0,-.35],[.55,0],[-.55,0],[.55,.38],[-.55,.38],[.55,-.38],[-.55,-.38],[0,.72],[0,-.72],[.95,0],[-.95,0]];for(const x of f){let E=x.x,M=x.y;for(const[C,S]of _){const y={x:x.x+C,y:x.y+S,w:x.w,h:x.h},L=g.some(D=>gv(y,D)),O=v.some(D=>gv(y,D));if(!L&&!O){E=y.x,M=y.y;break}}g.push({...x,x:E,y:M})}return g}const In=74,Zc=54,TE=({width:o,height:e,blockedCells:i,blockedEdges:r,routes:c,playbackStep:f,annotationMode:h,showGrid:d,showRoutes:p,showReservations:g,selectedAgv:v,onSelectAgv:_,onToggleEdgeBlock:x})=>{const[E,M]=Zt.useState(1),[C,S]=Zt.useState({x:0,y:0}),y=Zt.useRef(null),L=o*In+Zc*2,O=e*In+Zc*2,D=(b,T)=>[Zc+b*In+In*.5,Zc+(e-1-T)*In+In*.5],j=Zt.useMemo(()=>new Set(i.map(([b,T])=>`${b},${T}`)),[i]),B=Zt.useMemo(()=>bx(c,r,i,h,v),[c,r,i,h,v]),P=Zt.useMemo(()=>{if(!g)return[];const b=Math.floor(f),T=[];for(const I of c)for(const W of I.segments)b>=W.start_step&&b<=W.end_step&&T.push({x:W.end_vertex[0],y:W.end_vertex[1],color:Ks(I.agv_id)});return T},[c,f,g]),H=Zt.useMemo(()=>{const b=[];for(let T=0;T<o;T++)for(let I=0;I<e;I++)j.has(`${T},${I}`)||(T+1<o&&!j.has(`${T+1},${I}`)&&b.push({u:[T,I],v:[T+1,I]}),I+1<e&&!j.has(`${T},${I+1}`)&&b.push({u:[T,I],v:[T,I+1]}));return b},[o,e,j]);return F.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",background:"#0d1526"},children:[F.jsxs("div",{style:{position:"absolute",top:8,right:8,zIndex:10,display:"flex",gap:4},children:[F.jsx("button",{className:"twin-btn",onClick:()=>M(b=>Math.min(2.5,b+.2)),children:"+"}),F.jsx("button",{className:"twin-btn",onClick:()=>M(b=>Math.max(.5,b-.2)),children:"-"}),F.jsx("button",{className:"twin-btn",onClick:()=>{M(1),S({x:0,y:0})},children:"Fit"})]}),F.jsx("svg",{viewBox:`0 0 ${L} ${O}`,style:{width:"100%",height:"100%",cursor:y.current?"grabbing":"grab"},onWheel:b=>{b.preventDefault(),M(T=>Math.min(2.5,Math.max(.5,T-b.deltaY*.001)))},onMouseDown:b=>{y.current={x:b.clientX-C.x,y:b.clientY-C.y}},onMouseMove:b=>{y.current&&S({x:b.clientX-y.current.x,y:b.clientY-y.current.y})},onMouseUp:()=>{y.current=null},onMouseLeave:()=>{y.current=null},children:F.jsxs("g",{transform:`translate(${C.x}, ${C.y}) scale(${E})`,children:[Array.from({length:o}).map((b,T)=>Array.from({length:e}).map((I,W)=>{const[et,ft]=D(T,W),ct=j.has(`${T},${W}`);return F.jsxs("g",{children:[F.jsx("rect",{x:et-In*.48,y:ft-In*.48,width:In*.96,height:In*.96,rx:6,fill:ct?"#2b364d":"#152036",stroke:d?"#263858":"none",strokeWidth:1}),ct&&F.jsx("text",{x:et,y:ft+4,textAnchor:"middle",fontSize:10,fill:"#94a3b8",fontWeight:700,children:"SHELF"})]},`c_${T}_${W}`)})),H.map((b,T)=>{const[I,W]=D(b.u[0],b.u[1]),[et,ft]=D(b.v[0],b.v[1]),ct=r.some(X=>X.u[0]===b.u[0]&&X.u[1]===b.u[1]&&X.v[0]===b.v[0]&&X.v[1]===b.v[1]||X.v[0]===b.u[0]&&X.v[1]===b.u[1]&&X.u[0]===b.v[0]&&X.u[1]===b.v[1]);return F.jsx("line",{x1:I,y1:W,x2:et,y2:ft,stroke:ct?"#ef4444":"#223352",strokeWidth:ct?6:10,strokeOpacity:ct?.95:.25,strokeDasharray:ct?"6,4":void 0,style:{cursor:"pointer"},onClick:X=>{X.stopPropagation(),x(b.u,b.v)}},`e_${T}`)}),P.map((b,T)=>{const[I,W]=D(b.x,b.y);return F.jsx("rect",{x:I-In*.42,y:W-In*.42,width:In*.84,height:In*.84,rx:6,fill:b.color,fillOpacity:.16,stroke:b.color,strokeDasharray:"4,3",strokeWidth:1.5},`res_${T}`)}),p&&c.map(b=>{const T=Ks(b.agv_id),I=v!==null&&v!==b.agv_id;return F.jsxs("g",{opacity:I?.2:.95,children:[b.segments.map(W=>{if(W.segment_type==="wait")return null;const[et,ft]=D(W.start_vertex[0],W.start_vertex[1]),[ct,X]=D(W.end_vertex[0],W.end_vertex[1]),ot=W.segment_type==="repaired"||W.segment_type==="replanned",J=f>=W.end_step;return F.jsx("line",{x1:et,y1:ft,x2:ct,y2:X,stroke:T,strokeWidth:J?5:3.2,strokeDasharray:ot?"8,4":J?void 0:"5,4",strokeLinecap:"round"},W.segment_id)}),(()=>{const[W,et]=D(b.start[0],b.start[1]),[ft,ct]=D(b.goal[0],b.goal[1]);return F.jsxs(F.Fragment,{children:[F.jsx("circle",{cx:W,cy:et,r:7,fill:"none",stroke:T,strokeWidth:2}),F.jsx("rect",{x:ft-7,y:ct-7,width:14,height:14,rx:2,fill:T,fillOpacity:.28,stroke:T,strokeWidth:2})]})})()]},`rt_${b.agv_id}`)}),c.map(b=>{const T=Tx(b,f),[I,W]=D(T.x,T.y),et=Ks(b.agv_id),ft=-T.headingRad*180/Math.PI;return F.jsxs("g",{transform:`translate(${I}, ${W})`,style:{cursor:"pointer"},onClick:ct=>{ct.stopPropagation(),_(v===b.agv_id?null:b.agv_id)},children:[F.jsxs("g",{transform:`rotate(${ft})`,children:[F.jsx("rect",{x:-16,y:-12,width:32,height:24,rx:5,fill:et,stroke:"#0b1220",strokeWidth:2}),F.jsx("polygon",{points:"10,-6 19,0 10,6",fill:"#0b1220"})]}),F.jsx("text",{x:0,y:4,textAnchor:"middle",fontSize:10,fontWeight:800,fill:"#0b1220",children:b.agv_id})]},`agv_${b.agv_id}`)}),B.map(b=>{const[T,I]=D(b.x,b.y),[W,et]=D(b.anchorX,b.anchorY),ft=b.w*In,ct=b.h*In;return F.jsxs("g",{style:{pointerEvents:"none"},children:[(Math.abs(T-W)>4||Math.abs(I-et)>4)&&F.jsx("line",{x1:W,y1:et,x2:T,y2:I,stroke:b.color,strokeWidth:1.2,strokeOpacity:.7}),F.jsx("rect",{x:T-ft/2,y:I-ct/2,width:ft,height:ct,rx:4,fill:"#0b1220",fillOpacity:.92,stroke:b.color,strokeWidth:1.5}),F.jsx("text",{x:T,y:I-2,textAnchor:"middle",fontSize:9.5,fontWeight:700,fill:"#f8fafc",children:b.line1}),F.jsx("text",{x:T,y:I+10,textAnchor:"middle",fontSize:9.5,fontWeight:700,fill:"#94a3b8",children:b.line2})]},b.id)})]})})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="174",ro={ROTATE:0,DOLLY:1,PAN:2},io={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bE=0,vv=1,AE=2,Ax=1,RE=2,Ma=3,ds=0,ti=1,Ea=2,fs=0,oo=1,xv=2,yv=3,Sv=4,CE=5,Ys=100,wE=101,DE=102,UE=103,NE=104,LE=200,OE=201,PE=202,zE=203,Zd=204,Kd=205,IE=206,BE=207,FE=208,HE=209,GE=210,VE=211,kE=212,XE=213,jE=214,Qd=0,Jd=1,$d=2,uo=3,tp=4,ep=5,np=6,ip=7,Rx=0,YE=1,qE=2,hs=0,WE=1,ZE=2,KE=3,QE=4,JE=5,$E=6,tT=7,Cx=300,fo=301,ho=302,ap=303,sp=304,Pu=306,rp=1e3,Ws=1001,op=1002,zi=1003,eT=1004,Kc=1005,Ki=1006,gd=1007,Zs=1008,Ra=1009,wx=1010,Dx=1011,Sl=1012,Fp=1013,Js=1014,Ta=1015,El=1016,Hp=1017,Gp=1018,po=1020,Ux=35902,Nx=1021,Lx=1022,Pi=1023,Ox=1024,Px=1025,lo=1026,mo=1027,zx=1028,Vp=1029,Ix=1030,kp=1031,Xp=1033,Su=33776,Mu=33777,Eu=33778,Tu=33779,lp=35840,cp=35841,up=35842,fp=35843,hp=36196,dp=37492,pp=37496,mp=37808,_p=37809,gp=37810,vp=37811,xp=37812,yp=37813,Sp=37814,Mp=37815,Ep=37816,Tp=37817,bp=37818,Ap=37819,Rp=37820,Cp=37821,bu=36492,wp=36494,Dp=36495,Bx=36283,Up=36284,Np=36285,Lp=36286,nT=3200,iT=3201,Fx=0,aT=1,us="",Mi="srgb",_o="srgb-linear",Cu="linear",He="srgb",kr=7680,Mv=519,sT=512,rT=513,oT=514,Hx=515,lT=516,cT=517,uT=518,fT=519,Ev=35044,Tv="300 es",ba=2e3,wu=2001;class nr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=Math.PI/180,Op=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]).toLowerCase()}function Me(o,e,i){return Math.max(e,Math.min(i,o))}function hT(o,e){return(o%e+e)%e}function vd(o,e,i){return(1-i)*o+i*e}function pl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const dT={DEG2RAD:Au};class he{constructor(e=0,i=0){he.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Me(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Me(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*c+e.x,this.y=f*c+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,r,c,f,h,d,p,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,p,g)}set(e,i,r,c,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=c,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],v=r[4],_=r[7],x=r[2],E=r[5],M=r[8],C=c[0],S=c[3],y=c[6],L=c[1],O=c[4],D=c[7],j=c[2],B=c[5],P=c[8];return f[0]=h*C+d*L+p*j,f[3]=h*S+d*O+p*B,f[6]=h*y+d*D+p*P,f[1]=g*C+v*L+_*j,f[4]=g*S+v*O+_*B,f[7]=g*y+v*D+_*P,f[2]=x*C+E*L+M*j,f[5]=x*S+E*O+M*B,f[8]=x*y+E*D+M*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-r*f*v+r*d*p+c*f*g-c*h*p}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],_=v*h-d*g,x=d*p-v*f,E=g*f-h*p,M=i*_+r*x+c*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/M;return e[0]=_*C,e[1]=(c*g-v*r)*C,e[2]=(d*r-c*h)*C,e[3]=x*C,e[4]=(v*i-c*p)*C,e[5]=(c*f-d*i)*C,e[6]=E*C,e[7]=(r*p-g*i)*C,e[8]=(h*i-r*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-c*g,c*p,-c*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(xd.makeScale(e,i)),this}rotate(e){return this.premultiply(xd.makeRotation(-e)),this}translate(e,i){return this.premultiply(xd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xd=new de;function Gx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Du(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function pT(){const o=Du("canvas");return o.style.display="block",o}const bv={};function Xs(o){o in bv||(bv[o]=!0,console.warn(o))}function mT(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function _T(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Av=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vT(){const o={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(c.r=Aa(c.r),c.g=Aa(c.g),c.b=Aa(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(c.r=co(c.r),c.g=co(c.g),c.b=co(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===us?Cu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[_o]:{primaries:e,whitePoint:r,transfer:Cu,toXYZ:Av,fromXYZ:Rv,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:r,transfer:He,toXYZ:Av,fromXYZ:Rv,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),o}const Ne=vT();function Aa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Xr;class xT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=Du("canvas")),Xr.width=e.width,Xr.height=e.height;const r=Xr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Du("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Aa(f[h]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Aa(i[r]/255)*255):i[r]=Aa(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yT=0;class jp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(yd(c[h].image)):f.push(yd(c[h]))}else f=yd(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function yd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?xT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ST=0;class Yn extends nr{constructor(e=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,r=Ws,c=Ws,f=Ki,h=Zs,d=Pi,p=Ra,g=Yn.DEFAULT_ANISOTROPY,v=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=Tl(),this.name="",this.source=new jp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rp:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case op:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rp:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case op:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Cx;Yn.DEFAULT_ANISOTROPY=1;class sn{constructor(e=0,i=0,r=0,c=1){sn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*c+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*c+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*c+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const p=e.elements,g=p[0],v=p[4],_=p[8],x=p[1],E=p[5],M=p[9],C=p[2],S=p[6],y=p[10];if(Math.abs(v-x)<.01&&Math.abs(_-C)<.01&&Math.abs(M-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+C)<.1&&Math.abs(M+S)<.1&&Math.abs(g+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(g+1)/2,D=(E+1)/2,j=(y+1)/2,B=(v+x)/4,P=(_+C)/4,H=(M+S)/4;return O>D&&O>j?O<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(O),c=B/r,f=P/r):D>j?D<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(D),r=B/c,f=H/c):j<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(j),r=P/f,c=H/f),this.set(r,c,f,i),this}let L=Math.sqrt((S-M)*(S-M)+(_-C)*(_-C)+(x-v)*(x-v));return Math.abs(L)<.001&&(L=1),this.x=(S-M)/L,this.y=(_-C)/L,this.z=(x-v)/L,this.w=Math.acos((g+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this.z=Me(this.z,e.z,i.z),this.w=Me(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this.z=Me(this.z,e,i),this.w=Me(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Me(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class MT extends nr{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new sn(0,0,e,i),this.scissorTest=!1,this.viewport=new sn(0,0,e,i);const c={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Yn(c,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new jp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $s extends MT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Vx extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ET extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,h,d){let p=r[c+0],g=r[c+1],v=r[c+2],_=r[c+3];const x=f[h+0],E=f[h+1],M=f[h+2],C=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=_;return}if(d===1){e[i+0]=x,e[i+1]=E,e[i+2]=M,e[i+3]=C;return}if(_!==C||p!==x||g!==E||v!==M){let S=1-d;const y=p*x+g*E+v*M+_*C,L=y>=0?1:-1,O=1-y*y;if(O>Number.EPSILON){const j=Math.sqrt(O),B=Math.atan2(j,y*L);S=Math.sin(S*B)/j,d=Math.sin(d*B)/j}const D=d*L;if(p=p*S+x*D,g=g*S+E*D,v=v*S+M*D,_=_*S+C*D,S===1-d){const j=1/Math.sqrt(p*p+g*g+v*v+_*_);p*=j,g*=j,v*=j,_*=j}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,c,f,h){const d=r[c],p=r[c+1],g=r[c+2],v=r[c+3],_=f[h],x=f[h+1],E=f[h+2],M=f[h+3];return e[i]=d*M+v*_+p*E-g*x,e[i+1]=p*M+v*x+g*_-d*E,e[i+2]=g*M+v*E+d*x-p*_,e[i+3]=v*M-d*_-p*x-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),v=d(c/2),_=d(f/2),x=p(r/2),E=p(c/2),M=p(f/2);switch(h){case"XYZ":this._x=x*v*_+g*E*M,this._y=g*E*_-x*v*M,this._z=g*v*M+x*E*_,this._w=g*v*_-x*E*M;break;case"YXZ":this._x=x*v*_+g*E*M,this._y=g*E*_-x*v*M,this._z=g*v*M-x*E*_,this._w=g*v*_+x*E*M;break;case"ZXY":this._x=x*v*_-g*E*M,this._y=g*E*_+x*v*M,this._z=g*v*M+x*E*_,this._w=g*v*_-x*E*M;break;case"ZYX":this._x=x*v*_-g*E*M,this._y=g*E*_+x*v*M,this._z=g*v*M-x*E*_,this._w=g*v*_+x*E*M;break;case"YZX":this._x=x*v*_+g*E*M,this._y=g*E*_+x*v*M,this._z=g*v*M-x*E*_,this._w=g*v*_-x*E*M;break;case"XZY":this._x=x*v*_-g*E*M,this._y=g*E*_-x*v*M,this._z=g*v*M+x*E*_,this._w=g*v*_+x*E*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],_=i[10],x=r+d+_;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(v-p)*E,this._y=(f-g)*E,this._z=(h-c)*E}else if(r>d&&r>_){const E=2*Math.sqrt(1+r-d-_);this._w=(v-p)/E,this._x=.25*E,this._y=(c+h)/E,this._z=(f+g)/E}else if(d>_){const E=2*Math.sqrt(1+d-r-_);this._w=(f-g)/E,this._x=(c+h)/E,this._y=.25*E,this._z=(p+v)/E}else{const E=2*Math.sqrt(1+_-r-d);this._w=(h-c)/E,this._x=(f+g)/E,this._y=(p+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Me(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=r*v+h*d+c*g-f*p,this._y=c*v+h*p+f*d-r*g,this._z=f*v+h*g+r*p-c*d,this._w=h*v-r*d-c*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,c=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+c*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=c,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const E=1-i;return this._w=E*h+i*this._w,this._x=E*r+i*this._x,this._y=E*c+i*this._y,this._z=E*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),_=Math.sin((1-i)*v)/g,x=Math.sin(i*v)/g;return this._w=h*_+this._w*x,this._x=r*_+this._x*x,this._y=c*_+this._y*x,this._z=f*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,r=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Cv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Cv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*c-d*r),v=2*(d*i-f*c),_=2*(f*r-h*i);return this.x=i+p*g+h*_-d*v,this.y=r+p*v+d*g-f*_,this.z=c+p*_+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Me(this.x,e.x,i.x),this.y=Me(this.y,e.y,i.y),this.z=Me(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Me(this.x,e,i),this.y=Me(this.y,e,i),this.z=Me(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Me(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=c*p-f*d,this.y=f*h-r*p,this.z=r*d-c*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Me(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new at,Cv=new tr;class bl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ui.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ui.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ui.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ui):Ui.fromBufferAttribute(f,h),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Qc.copy(r.boundingBox)),Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),Jc.subVectors(this.max,ml),jr.subVectors(e.a,ml),Yr.subVectors(e.b,ml),qr.subVectors(e.c,ml),is.subVectors(Yr,jr),as.subVectors(qr,Yr),Bs.subVectors(jr,qr);let i=[0,-is.z,is.y,0,-as.z,as.y,0,-Bs.z,Bs.y,is.z,0,-is.x,as.z,0,-as.x,Bs.z,0,-Bs.x,-is.y,is.x,0,-as.y,as.x,0,-Bs.y,Bs.x,0];return!Md(i,jr,Yr,qr,Jc)||(i=[1,0,0,0,1,0,0,0,1],!Md(i,jr,Yr,qr,Jc))?!1:($c.crossVectors(is,as),i=[$c.x,$c.y,$c.z],Md(i,jr,Yr,qr,Jc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ga=[new at,new at,new at,new at,new at,new at,new at,new at],Ui=new at,Qc=new bl,jr=new at,Yr=new at,qr=new at,is=new at,as=new at,Bs=new at,ml=new at,Jc=new at,$c=new at,Fs=new at;function Md(o,e,i,r,c){for(let f=0,h=o.length-3;f<=h;f+=3){Fs.fromArray(o,f);const d=c.x*Math.abs(Fs.x)+c.y*Math.abs(Fs.y)+c.z*Math.abs(Fs.z),p=e.dot(Fs),g=i.dot(Fs),v=r.dot(Fs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const TT=new bl,_l=new at,Ed=new at;class zu{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):TT.setFromPoints(e).getCenter(r);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_l.subVectors(e,this.center);const i=_l.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(_l,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_l.copy(e.center).add(Ed)),this.expandByPoint(_l.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new at,Td=new at,tu=new at,ss=new at,bd=new at,eu=new at,Ad=new at;class Yp{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=va.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,i),va.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){Td.copy(e).add(i).multiplyScalar(.5),tu.copy(i).sub(e).normalize(),ss.copy(this.origin).sub(Td);const f=e.distanceTo(i)*.5,h=-this.direction.dot(tu),d=ss.dot(this.direction),p=-ss.dot(tu),g=ss.lengthSq(),v=Math.abs(1-h*h);let _,x,E,M;if(v>0)if(_=h*p-d,x=h*d-p,M=f*v,_>=0)if(x>=-M)if(x<=M){const C=1/v;_*=C,x*=C,E=_*(_+h*x+2*d)+x*(h*_+x+2*p)+g}else x=f,_=Math.max(0,-(h*x+d)),E=-_*_+x*(x+2*p)+g;else x=-f,_=Math.max(0,-(h*x+d)),E=-_*_+x*(x+2*p)+g;else x<=-M?(_=Math.max(0,-(-h*f+d)),x=_>0?-f:Math.min(Math.max(-f,-p),f),E=-_*_+x*(x+2*p)+g):x<=M?(_=0,x=Math.min(Math.max(-f,-p),f),E=x*(x+2*p)+g):(_=Math.max(0,-(h*f+d)),x=_>0?f:Math.min(Math.max(-f,-p),f),E=-_*_+x*(x+2*p)+g);else x=h>0?-f:f,_=Math.max(0,-(h*x+d)),E=-_*_+x*(x+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),c&&c.copy(Td).addScaledVector(tu,x),E}intersectSphere(e,i){va.subVectors(e.center,this.origin);const r=va.dot(this.direction),c=va.dot(va)-r*r,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return g>=0?(r=(e.min.x-x.x)*g,c=(e.max.x-x.x)*g):(r=(e.max.x-x.x)*g,c=(e.min.x-x.x)*g),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),r>h||f>c||((f>r||isNaN(r))&&(r=f),(h<c||isNaN(c))&&(c=h),_>=0?(d=(e.min.z-x.z)*_,p=(e.max.z-x.z)*_):(d=(e.max.z-x.z)*_,p=(e.min.z-x.z)*_),r>p||d>c)||((d>r||r!==r)&&(r=d),(p<c||c!==c)&&(c=p),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,i,r,c,f){bd.subVectors(i,e),eu.subVectors(r,e),Ad.crossVectors(bd,eu);let h=this.direction.dot(Ad),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ss.subVectors(this.origin,e);const p=d*this.direction.dot(eu.crossVectors(ss,eu));if(p<0)return null;const g=d*this.direction.dot(bd.cross(ss));if(g<0||p+g>h)return null;const v=-d*ss.dot(Ad);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(e,i,r,c,f,h,d,p,g,v,_,x,E,M,C,S){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,h,d,p,g,v,_,x,E,M,C,S)}set(e,i,r,c,f,h,d,p,g,v,_,x,E,M,C,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=c,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=g,y[6]=v,y[10]=_,y[14]=x,y[3]=E,y[7]=M,y[11]=C,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/Wr.setFromMatrixColumn(e,0).length(),f=1/Wr.setFromMatrixColumn(e,1).length(),h=1/Wr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(c),g=Math.sin(c),v=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const x=h*v,E=h*_,M=d*v,C=d*_;i[0]=p*v,i[4]=-p*_,i[8]=g,i[1]=E+M*g,i[5]=x-C*g,i[9]=-d*p,i[2]=C-x*g,i[6]=M+E*g,i[10]=h*p}else if(e.order==="YXZ"){const x=p*v,E=p*_,M=g*v,C=g*_;i[0]=x+C*d,i[4]=M*d-E,i[8]=h*g,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=E*d-M,i[6]=C+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*v,E=p*_,M=g*v,C=g*_;i[0]=x-C*d,i[4]=-h*_,i[8]=M+E*d,i[1]=E+M*d,i[5]=h*v,i[9]=C-x*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*v,E=h*_,M=d*v,C=d*_;i[0]=p*v,i[4]=M*g-E,i[8]=x*g+C,i[1]=p*_,i[5]=C*g+x,i[9]=E*g-M,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,E=h*g,M=d*p,C=d*g;i[0]=p*v,i[4]=C-x*_,i[8]=M*_+E,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=E*_+M,i[10]=x-C*_}else if(e.order==="XZY"){const x=h*p,E=h*g,M=d*p,C=d*g;i[0]=p*v,i[4]=-_,i[8]=g*v,i[1]=x*_+C,i[5]=h*v,i[9]=E*_-M,i[2]=M*_-E,i[6]=d*v,i[10]=C*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bT,e,AT)}lookAt(e,i,r){const c=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),rs.crossVectors(r,ui),rs.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),rs.crossVectors(r,ui)),rs.normalize(),nu.crossVectors(ui,rs),c[0]=rs.x,c[4]=nu.x,c[8]=ui.x,c[1]=rs.y,c[5]=nu.y,c[9]=ui.y,c[2]=rs.z,c[6]=nu.z,c[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],v=r[1],_=r[5],x=r[9],E=r[13],M=r[2],C=r[6],S=r[10],y=r[14],L=r[3],O=r[7],D=r[11],j=r[15],B=c[0],P=c[4],H=c[8],b=c[12],T=c[1],I=c[5],W=c[9],et=c[13],ft=c[2],ct=c[6],X=c[10],ot=c[14],J=c[3],yt=c[7],St=c[11],kt=c[15];return f[0]=h*B+d*T+p*ft+g*J,f[4]=h*P+d*I+p*ct+g*yt,f[8]=h*H+d*W+p*X+g*St,f[12]=h*b+d*et+p*ot+g*kt,f[1]=v*B+_*T+x*ft+E*J,f[5]=v*P+_*I+x*ct+E*yt,f[9]=v*H+_*W+x*X+E*St,f[13]=v*b+_*et+x*ot+E*kt,f[2]=M*B+C*T+S*ft+y*J,f[6]=M*P+C*I+S*ct+y*yt,f[10]=M*H+C*W+S*X+y*St,f[14]=M*b+C*et+S*ot+y*kt,f[3]=L*B+O*T+D*ft+j*J,f[7]=L*P+O*I+D*ct+j*yt,f[11]=L*H+O*W+D*X+j*St,f[15]=L*b+O*et+D*ot+j*kt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],_=e[6],x=e[10],E=e[14],M=e[3],C=e[7],S=e[11],y=e[15];return M*(+f*p*_-c*g*_-f*d*x+r*g*x+c*d*E-r*p*E)+C*(+i*p*E-i*g*x+f*h*x-c*h*E+c*g*v-f*p*v)+S*(+i*g*_-i*d*E-f*h*_+r*h*E+f*d*v-r*g*v)+y*(-c*d*v-i*p*_+i*d*x+c*h*_-r*h*x+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],_=e[9],x=e[10],E=e[11],M=e[12],C=e[13],S=e[14],y=e[15],L=_*S*g-C*x*g+C*p*E-d*S*E-_*p*y+d*x*y,O=M*x*g-v*S*g-M*p*E+h*S*E+v*p*y-h*x*y,D=v*C*g-M*_*g+M*d*E-h*C*E-v*d*y+h*_*y,j=M*_*p-v*C*p-M*d*x+h*C*x+v*d*S-h*_*S,B=i*L+r*O+c*D+f*j;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/B;return e[0]=L*P,e[1]=(C*x*f-_*S*f-C*c*E+r*S*E+_*c*y-r*x*y)*P,e[2]=(d*S*f-C*p*f+C*c*g-r*S*g-d*c*y+r*p*y)*P,e[3]=(_*p*f-d*x*f-_*c*g+r*x*g+d*c*E-r*p*E)*P,e[4]=O*P,e[5]=(v*S*f-M*x*f+M*c*E-i*S*E-v*c*y+i*x*y)*P,e[6]=(M*p*f-h*S*f-M*c*g+i*S*g+h*c*y-i*p*y)*P,e[7]=(h*x*f-v*p*f+v*c*g-i*x*g-h*c*E+i*p*E)*P,e[8]=D*P,e[9]=(M*_*f-v*C*f-M*r*E+i*C*E+v*r*y-i*_*y)*P,e[10]=(h*C*f-M*d*f+M*r*g-i*C*g-h*r*y+i*d*y)*P,e[11]=(v*d*f-h*_*f-v*r*g+i*_*g+h*r*E-i*d*E)*P,e[12]=j*P,e[13]=(v*C*c-M*_*c+M*r*x-i*C*x-v*r*S+i*_*S)*P,e[14]=(M*d*c-h*C*c-M*r*p+i*C*p+h*r*S-i*d*S)*P,e[15]=(h*_*c-v*d*c+v*r*p-i*_*p-h*r*x+i*d*x)*P,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+r,g*d-c*p,g*p+c*d,0,g*d+c*p,v*d+r,v*p-c*h,0,g*p-c*d,v*p+c*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,h){return this.set(1,r,f,0,e,1,h,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,_=d+d,x=f*g,E=f*v,M=f*_,C=h*v,S=h*_,y=d*_,L=p*g,O=p*v,D=p*_,j=r.x,B=r.y,P=r.z;return c[0]=(1-(C+y))*j,c[1]=(E+D)*j,c[2]=(M-O)*j,c[3]=0,c[4]=(E-D)*B,c[5]=(1-(x+y))*B,c[6]=(S+L)*B,c[7]=0,c[8]=(M+O)*P,c[9]=(S-L)*P,c[10]=(1-(x+C))*P,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=Wr.set(c[0],c[1],c[2]).length();const h=Wr.set(c[4],c[5],c[6]).length(),d=Wr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ni.copy(this);const g=1/f,v=1/h,_=1/d;return Ni.elements[0]*=g,Ni.elements[1]*=g,Ni.elements[2]*=g,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=_,Ni.elements[9]*=_,Ni.elements[10]*=_,i.setFromRotationMatrix(Ni),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,c,f,h,d=ba){const p=this.elements,g=2*f/(i-e),v=2*f/(r-c),_=(i+e)/(i-e),x=(r+c)/(r-c);let E,M;if(d===ba)E=-(h+f)/(h-f),M=-2*h*f/(h-f);else if(d===wu)E=-h/(h-f),M=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,c,f,h,d=ba){const p=this.elements,g=1/(i-e),v=1/(r-c),_=1/(h-f),x=(i+e)*g,E=(r+c)*v;let M,C;if(d===ba)M=(h+f)*_,C=-2*_;else if(d===wu)M=f*_,C=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=C,p[14]=-M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Wr=new at,Ni=new en,bT=new at(0,0,0),AT=new at(1,1,1),rs=new at,nu=new at,ui=new at,wv=new en,Dv=new tr;class Ji{constructor(e=0,i=0,r=0,c=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],p=c[1],g=c[5],v=c[9],_=c[2],x=c[6],E=c[10];switch(i){case"XYZ":this._y=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Me(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return wv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wv,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Dv.setFromEuler(this),this.setFromQuaternion(Dv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class kx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let RT=0;const Uv=new at,Zr=new tr,xa=new en,iu=new at,gl=new at,CT=new at,wT=new tr,Nv=new at(1,0,0),Lv=new at(0,1,0),Ov=new at(0,0,1),Pv={type:"added"},DT={type:"removed"},Kr={type:"childadded",child:null},Rd={type:"childremoved",child:null};class Ln extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new at,i=new Ji,r=new tr,c=new at(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new en},normalMatrix:{value:new de}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Nv,e)}rotateY(e){return this.rotateOnAxis(Lv,e)}rotateZ(e){return this.rotateOnAxis(Ov,e)}translateOnAxis(e,i){return Uv.copy(e).applyQuaternion(this.quaternion),this.position.add(Uv.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Nv,e)}translateY(e){return this.translateOnAxis(Lv,e)}translateZ(e){return this.translateOnAxis(Ov,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?iu.copy(e):iu.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(gl,iu,this.up):xa.lookAt(iu,gl,this.up),this.quaternion.setFromRotationMatrix(xa),c&&(xa.extractRotation(c.matrixWorld),Zr.setFromRotationMatrix(xa),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pv),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(DT),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pv),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,CT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,wT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.visibility=this._visibility,c.active=this._active,c.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.geometryCount=this._geometryCount,c.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:c.boundingSphere.center.toArray(),radius:c.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:c.boundingBox.min.toArray(),max:c.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const _=p[g];f(e.shapes,_)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];c.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),_=h(e.shapes),x=h(e.skeletons),E=h(e.animations),M=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),E.length>0&&(r.animations=E),M.length>0&&(r.nodes=M)}return r.object=c,r;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Ln.DEFAULT_UP=new at(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new at,ya=new at,Cd=new at,Sa=new at,Qr=new at,Jr=new at,zv=new at,wd=new at,Dd=new at,Ud=new at,Nd=new sn,Ld=new sn,Od=new sn;class Oi{constructor(e=new at,i=new at,r=new at){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Li.subVectors(e,i),c.cross(Li);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Li.subVectors(c,i),ya.subVectors(r,i),Cd.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(ya),p=Li.dot(Cd),g=ya.dot(ya),v=ya.dot(Cd),_=h*g-d*d;if(_===0)return f.set(0,0,0),null;const x=1/_,E=(g*p-d*v)*x,M=(h*v-d*p)*x;return f.set(1-E-M,M,E)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,r,c,f,h,d,p){return this.getBarycoord(e,i,r,c,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Sa.x),p.addScaledVector(h,Sa.y),p.addScaledVector(d,Sa.z),p)}static getInterpolatedAttribute(e,i,r,c,f,h){return Nd.setScalar(0),Ld.setScalar(0),Od.setScalar(0),Nd.fromBufferAttribute(e,i),Ld.fromBufferAttribute(e,r),Od.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Nd,f.x),h.addScaledVector(Ld,f.y),h.addScaledVector(Od,f.z),h}static isFrontFacing(e,i,r,c){return Li.subVectors(r,i),ya.subVectors(e,i),Li.cross(ya).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Li.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Oi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return Oi.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let h,d;Qr.subVectors(c,r),Jr.subVectors(f,r),wd.subVectors(e,r);const p=Qr.dot(wd),g=Jr.dot(wd);if(p<=0&&g<=0)return i.copy(r);Dd.subVectors(e,c);const v=Qr.dot(Dd),_=Jr.dot(Dd);if(v>=0&&_<=v)return i.copy(c);const x=p*_-v*g;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(Qr,h);Ud.subVectors(e,f);const E=Qr.dot(Ud),M=Jr.dot(Ud);if(M>=0&&E<=M)return i.copy(f);const C=E*g-p*M;if(C<=0&&g>=0&&M<=0)return d=g/(g-M),i.copy(r).addScaledVector(Jr,d);const S=v*M-E*_;if(S<=0&&_-v>=0&&E-M>=0)return zv.subVectors(f,c),d=(_-v)/(_-v+(E-M)),i.copy(c).addScaledVector(zv,d);const y=1/(S+C+x);return h=C*y,d=x*y,i.copy(r).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},au={h:0,s:0,l:0};function Pd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(e,i,r,c=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ne.toWorkingColorSpace(this,c),this}setHSL(e,i,r,c=Ne.workingColorSpace){if(e=hT(e,1),i=Me(i,0,1),r=Me(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Pd(h,f,e+1/3),this.g=Pd(h,f,e),this.b=Pd(h,f,e-1/3)}return Ne.toWorkingColorSpace(this,c),this}setStyle(e,i=Mi){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Mi){const r=Xx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return Ne.fromWorkingColorSpace(Fn.copy(this),e),Math.round(Me(Fn.r*255,0,255))*65536+Math.round(Me(Fn.g*255,0,255))*256+Math.round(Me(Fn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Fn.copy(this),i);const r=Fn.r,c=Fn.g,f=Fn.b,h=Math.max(r,c,f),d=Math.min(r,c,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const _=h-d;switch(g=v<=.5?_/(h+d):_/(2-h-d),h){case r:p=(c-f)/_+(c<f?6:0);break;case c:p=(f-r)/_+2;break;case f:p=(r-c)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Fn.copy(this),i),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Mi){Ne.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,r=Fn.g,c=Fn.b;return e!==Mi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(os),this.setHSL(os.h+e,os.s+i,os.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(os),e.getHSL(au);const r=vd(os.h,au.h,i),c=vd(os.s,au.s,i),f=vd(os.l,au.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Ce;Ce.NAMES=Xx;let UT=0;class vo extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:UT++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=oo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Kd,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(r.blending=this.blending),this.side!==ds&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Zd&&(r.blendSrc=this.blendSrc),this.blendDst!==Kd&&(r.blendDst=this.blendDst),this.blendEquation!==Ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=c(e.textures),h=c(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Uu extends vo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Rx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new at,su=new he;let NT=0;class Qi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:NT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=Ev,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)su.fromBufferAttribute(this,i),su.applyMatrix3(e),this.setXY(i,su.x,su.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=pl(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=pl(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=pl(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=pl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=pl(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ev&&(e.usage=this.usage),e}}class jx extends Qi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Yx extends Qi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class ei extends Qi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let LT=0;const Si=new en,zd=new Ln,$r=new at,fi=new bl,vl=new bl,Tn=new at;class Ti extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gx(e)?Yx:jx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new de().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,i,r){return Si.makeTranslation(e,i,r),this.applyMatrix4(Si),this}scale(e,i,r){return Si.makeScale(e,i,r),this.applyMatrix4(Si),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ei(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const r=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];vl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(fi.min,vl.min),fi.expandByPoint(Tn),Tn.addVectors(fi.max,vl.max),fi.expandByPoint(Tn)):(fi.expandByPoint(vl.min),fi.expandByPoint(vl.max))}fi.getCenter(r);let c=0;for(let f=0,h=e.count;f<h;f++)Tn.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(Tn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)Tn.fromBufferAttribute(d,g),p&&($r.fromBufferAttribute(e,g),Tn.add($r)),c=Math.max(c,r.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<r.count;H++)d[H]=new at,p[H]=new at;const g=new at,v=new at,_=new at,x=new he,E=new he,M=new he,C=new at,S=new at;function y(H,b,T){g.fromBufferAttribute(r,H),v.fromBufferAttribute(r,b),_.fromBufferAttribute(r,T),x.fromBufferAttribute(f,H),E.fromBufferAttribute(f,b),M.fromBufferAttribute(f,T),v.sub(g),_.sub(g),E.sub(x),M.sub(x);const I=1/(E.x*M.y-M.x*E.y);isFinite(I)&&(C.copy(v).multiplyScalar(M.y).addScaledVector(_,-E.y).multiplyScalar(I),S.copy(_).multiplyScalar(E.x).addScaledVector(v,-M.x).multiplyScalar(I),d[H].add(C),d[b].add(C),d[T].add(C),p[H].add(S),p[b].add(S),p[T].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let H=0,b=L.length;H<b;++H){const T=L[H],I=T.start,W=T.count;for(let et=I,ft=I+W;et<ft;et+=3)y(e.getX(et+0),e.getX(et+1),e.getX(et+2))}const O=new at,D=new at,j=new at,B=new at;function P(H){j.fromBufferAttribute(c,H),B.copy(j);const b=d[H];O.copy(b),O.sub(j.multiplyScalar(j.dot(b))).normalize(),D.crossVectors(B,b);const I=D.dot(p[H])<0?-1:1;h.setXYZW(H,O.x,O.y,O.z,I)}for(let H=0,b=L.length;H<b;++H){const T=L[H],I=T.start,W=T.count;for(let et=I,ft=I+W;et<ft;et+=3)P(e.getX(et+0)),P(e.getX(et+1)),P(e.getX(et+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,E=r.count;x<E;x++)r.setXYZ(x,0,0,0);const c=new at,f=new at,h=new at,d=new at,p=new at,g=new at,v=new at,_=new at;if(e)for(let x=0,E=e.count;x<E;x+=3){const M=e.getX(x+0),C=e.getX(x+1),S=e.getX(x+2);c.fromBufferAttribute(i,M),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),v.subVectors(h,f),_.subVectors(c,f),v.cross(_),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,S),d.add(v),p.add(v),g.add(v),r.setXYZ(M,d.x,d.y,d.z),r.setXYZ(C,p.x,p.y,p.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let x=0,E=i.count;x<E;x+=3)c.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,f),_.subVectors(c,f),v.cross(_),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Tn.fromBufferAttribute(e,i),Tn.normalize(),e.setXYZ(i,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,_=d.normalized,x=new g.constructor(p.length*v);let E=0,M=0;for(let C=0,S=p.length;C<S;C++){d.isInterleavedBufferAttribute?E=p[C]*d.data.stride+d.offset:E=p[C]*v;for(let y=0;y<v;y++)x[M++]=g[E++]}return new Qi(x,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ti,r=this.index.array,c=this.attributes;for(const d in c){const p=c[d],g=e(p,r);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,_=g.length;v<_;v++){const x=g[v],E=e(x,r);p.push(E)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const c={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let _=0,x=g.length;_<x;_++){const E=g[_];v.push(E.toJSON(e.data))}v.length>0&&(c[p]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const c=e.attributes;for(const g in c){const v=c[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],_=f[g];for(let x=0,E=_.length;x<E;x++)v.push(_[x].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const _=h[g];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Iv=new en,Hs=new Yp,ru=new zu,Bv=new at,ou=new at,lu=new at,cu=new at,Id=new at,uu=new at,Fv=new at,fu=new at;class jn extends Ln{constructor(e=new Ti,i=new Uu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){uu.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],_=f[p];v!==0&&(Id.fromBufferAttribute(_,e),h?uu.addScaledVector(Id,v):uu.addScaledVector(Id.sub(i),v))}i.add(uu)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ru.copy(r.boundingSphere),ru.applyMatrix4(f),Hs.copy(e.ray).recast(e.near),!(ru.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(ru,Bv)===null||Hs.origin.distanceToSquared(Bv)>(e.far-e.near)**2))&&(Iv.copy(f).invert(),Hs.copy(e.ray).applyMatrix4(Iv),!(r.boundingBox!==null&&Hs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Hs)))}_computeIntersections(e,i,r){let c;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,_=f.attributes.normal,x=f.groups,E=f.drawRange;if(d!==null)if(Array.isArray(h))for(let M=0,C=x.length;M<C;M++){const S=x[M],y=h[S.materialIndex],L=Math.max(S.start,E.start),O=Math.min(d.count,Math.min(S.start+S.count,E.start+E.count));for(let D=L,j=O;D<j;D+=3){const B=d.getX(D),P=d.getX(D+1),H=d.getX(D+2);c=hu(this,y,e,r,g,v,_,B,P,H),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const M=Math.max(0,E.start),C=Math.min(d.count,E.start+E.count);for(let S=M,y=C;S<y;S+=3){const L=d.getX(S),O=d.getX(S+1),D=d.getX(S+2);c=hu(this,h,e,r,g,v,_,L,O,D),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}else if(p!==void 0)if(Array.isArray(h))for(let M=0,C=x.length;M<C;M++){const S=x[M],y=h[S.materialIndex],L=Math.max(S.start,E.start),O=Math.min(p.count,Math.min(S.start+S.count,E.start+E.count));for(let D=L,j=O;D<j;D+=3){const B=D,P=D+1,H=D+2;c=hu(this,y,e,r,g,v,_,B,P,H),c&&(c.faceIndex=Math.floor(D/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const M=Math.max(0,E.start),C=Math.min(p.count,E.start+E.count);for(let S=M,y=C;S<y;S+=3){const L=S,O=S+1,D=S+2;c=hu(this,h,e,r,g,v,_,L,O,D),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}}}function OT(o,e,i,r,c,f,h,d){let p;if(e.side===ti?p=r.intersectTriangle(h,f,c,!0,d):p=r.intersectTriangle(c,f,h,e.side===ds,d),p===null)return null;fu.copy(d),fu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(fu);return g<i.near||g>i.far?null:{distance:g,point:fu.clone(),object:o}}function hu(o,e,i,r,c,f,h,d,p,g){o.getVertexPosition(d,ou),o.getVertexPosition(p,lu),o.getVertexPosition(g,cu);const v=OT(o,e,i,r,ou,lu,cu,Fv);if(v){const _=new at;Oi.getBarycoord(Fv,ou,lu,cu,_),c&&(v.uv=Oi.getInterpolatedAttribute(c,d,p,g,_,new he)),f&&(v.uv1=Oi.getInterpolatedAttribute(f,d,p,g,_,new he)),h&&(v.normal=Oi.getInterpolatedAttribute(h,d,p,g,_,new at),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:g,normal:new at,materialIndex:0};Oi.getNormal(ou,lu,cu,x.normal),v.face=x,v.barycoord=_}return v}class er extends Ti{constructor(e=1,i=1,r=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],_=[];let x=0,E=0;M("z","y","x",-1,-1,r,i,e,h,f,0),M("z","y","x",1,-1,r,i,-e,h,f,1),M("x","z","y",1,1,e,r,i,c,h,2),M("x","z","y",1,-1,e,r,-i,c,h,3),M("x","y","z",1,-1,e,i,r,c,f,4),M("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(p),this.setAttribute("position",new ei(g,3)),this.setAttribute("normal",new ei(v,3)),this.setAttribute("uv",new ei(_,2));function M(C,S,y,L,O,D,j,B,P,H,b){const T=D/P,I=j/H,W=D/2,et=j/2,ft=B/2,ct=P+1,X=H+1;let ot=0,J=0;const yt=new at;for(let St=0;St<X;St++){const kt=St*I-et;for(let te=0;te<ct;te++){const ve=te*T-W;yt[C]=ve*L,yt[S]=kt*O,yt[y]=ft,g.push(yt.x,yt.y,yt.z),yt[C]=0,yt[S]=0,yt[y]=B>0?1:-1,v.push(yt.x,yt.y,yt.z),_.push(te/P),_.push(1-St/H),ot+=1}}for(let St=0;St<H;St++)for(let kt=0;kt<P;kt++){const te=x+kt+ct*St,ve=x+kt+ct*(St+1),U=x+(kt+1)+ct*(St+1),$=x+(kt+1)+ct*St;p.push(te,ve,$),p.push(ve,U,$),J+=6}d.addGroup(E,J,b),E+=J,x+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const r=go(o[i]);for(const c in r)e[c]=r[c]}return e}function PT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function qx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const zT={clone:go,merge:Xn};var IT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends vo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IT,this.fragmentShader=BT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=PT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?i.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[c]={type:"m4",value:h.toArray()}:i.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Wx extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=ba}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new at,Hv=new he,Gv=new he;class Ei extends Wx{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Op*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Op*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,i){return this.getViewBounds(e,Hv,Gv),i.subVectors(Gv,Hv)}setViewOffset(e,i,r,c,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Au*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*c/p,i-=h.offsetY*r/g,c*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class FT extends Ln{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Ei(to,eo,e,i);c.layers=this.layers,this.add(c);const f=new Ei(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new Ei(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new Ei(to,eo,e,i);d.layers=this.layers,this.add(d);const p=new Ei(to,eo,e,i);p.layers=this.layers,this.add(p);const g=new Ei(to,eo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===ba)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===wu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,h),e.setRenderTarget(r,2,c),e.render(i,d),e.setRenderTarget(r,3,c),e.render(i,p),e.setRenderTarget(r,4,c),e.render(i,g),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,c),e.render(i,v),e.setRenderTarget(_,x,E),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Zx extends Yn{constructor(e,i,r,c,f,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:fo,super(e,i,r,c,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class HT extends $s{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new Zx(c,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ki}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new er(5,5,5),f=new ps({name:"CubemapFromEquirect",uniforms:go(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:fs});f.uniforms.tEquirect.value=i;const h=new jn(c,f),d=i.minFilter;return i.minFilter===Zs&&(i.minFilter=Ki),new FT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,c){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,c);e.setRenderTarget(f)}}class ao extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GT={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const C of e.hand.values()){const S=i.getJointPose(C,r),y=this._getHandJoint(g,C);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],x=v.position.distanceTo(_.position),E=.02,M=.005;g.inputState.pinching&&x>E+M?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=E-M&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(GT)))}return d!==null&&(d.visible=c!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ao;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class VT extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Fd=new at,kT=new at,XT=new de;class cs{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=Fd.subVectors(r,i).cross(kT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Fd),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||XT.getNormalMatrix(e),c=this.coplanarPoint(Fd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new zu,du=new at;class qp{constructor(e=new cs,i=new cs,r=new cs,c=new cs,f=new cs,h=new cs){this.planes=[e,i,r,c,f,h]}set(e,i,r,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ba){const r=this.planes,c=e.elements,f=c[0],h=c[1],d=c[2],p=c[3],g=c[4],v=c[5],_=c[6],x=c[7],E=c[8],M=c[9],C=c[10],S=c[11],y=c[12],L=c[13],O=c[14],D=c[15];if(r[0].setComponents(p-f,x-g,S-E,D-y).normalize(),r[1].setComponents(p+f,x+g,S+E,D+y).normalize(),r[2].setComponents(p+h,x+v,S+M,D+L).normalize(),r[3].setComponents(p-h,x-v,S-M,D-L).normalize(),r[4].setComponents(p-d,x-_,S-C,D-O).normalize(),i===ba)r[5].setComponents(p+d,x+_,S+C,D+O).normalize();else if(i===wu)r[5].setComponents(d,_,C,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(du.x=c.normal.x>0?e.max.x:e.min.x,du.y=c.normal.y>0?e.max.y:e.min.y,du.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(du)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nu extends vo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lu=new at,Ou=new at,Vv=new en,xl=new Yp,pu=new zu,Hd=new at,kv=new at;class Pp extends Ln{constructor(e=new Ti,i=new Nu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let c=1,f=i.count;c<f;c++)Lu.fromBufferAttribute(i,c-1),Ou.fromBufferAttribute(i,c),r[c]=r[c-1],r[c]+=Lu.distanceTo(Ou);e.setAttribute("lineDistance",new ei(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),pu.copy(r.boundingSphere),pu.applyMatrix4(c),pu.radius+=f,e.ray.intersectsSphere(pu)===!1)return;Vv.copy(c).invert(),xl.copy(e.ray).applyMatrix4(Vv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,v=r.index,x=r.attributes.position;if(v!==null){const E=Math.max(0,h.start),M=Math.min(v.count,h.start+h.count);for(let C=E,S=M-1;C<S;C+=g){const y=v.getX(C),L=v.getX(C+1),O=mu(this,e,xl,p,y,L,C);O&&i.push(O)}if(this.isLineLoop){const C=v.getX(M-1),S=v.getX(E),y=mu(this,e,xl,p,C,S,M-1);y&&i.push(y)}}else{const E=Math.max(0,h.start),M=Math.min(x.count,h.start+h.count);for(let C=E,S=M-1;C<S;C+=g){const y=mu(this,e,xl,p,C,C+1,C);y&&i.push(y)}if(this.isLineLoop){const C=mu(this,e,xl,p,M-1,E,M-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function mu(o,e,i,r,c,f,h){const d=o.geometry.attributes.position;if(Lu.fromBufferAttribute(d,c),Ou.fromBufferAttribute(d,f),i.distanceSqToSegment(Lu,Ou,Hd,kv)>r)return;Hd.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Hd);if(!(g<e.near||g>e.far))return{distance:g,point:kv.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const Xv=new at,jv=new at;class jT extends Pp{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let c=0,f=i.count;c<f;c+=2)Xv.fromBufferAttribute(i,c),jv.fromBufferAttribute(i,c+1),r[c]=c===0?0:r[c-1],r[c+1]=r[c]+Xv.distanceTo(jv);e.setAttribute("lineDistance",new ei(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class YT extends Yn{constructor(e,i,r,c,f,h,d,p,g){super(e,i,r,c,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kx extends Yn{constructor(e,i,r,c,f,h,d,p,g,v=lo){if(v!==lo&&v!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===lo&&(r=Js),r===void 0&&v===mo&&(r=po),super(null,c,f,h,d,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:zi,this.minFilter=p!==void 0?p:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Wp extends Ti{constructor(e=1,i=1,r=1,c=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const g=this;c=Math.floor(c),f=Math.floor(f);const v=[],_=[],x=[],E=[];let M=0;const C=[],S=r/2;let y=0;L(),h===!1&&(e>0&&O(!0),i>0&&O(!1)),this.setIndex(v),this.setAttribute("position",new ei(_,3)),this.setAttribute("normal",new ei(x,3)),this.setAttribute("uv",new ei(E,2));function L(){const D=new at,j=new at;let B=0;const P=(i-e)/r;for(let H=0;H<=f;H++){const b=[],T=H/f,I=T*(i-e)+e;for(let W=0;W<=c;W++){const et=W/c,ft=et*p+d,ct=Math.sin(ft),X=Math.cos(ft);j.x=I*ct,j.y=-T*r+S,j.z=I*X,_.push(j.x,j.y,j.z),D.set(ct,P,X).normalize(),x.push(D.x,D.y,D.z),E.push(et,1-T),b.push(M++)}C.push(b)}for(let H=0;H<c;H++)for(let b=0;b<f;b++){const T=C[b][H],I=C[b+1][H],W=C[b+1][H+1],et=C[b][H+1];(e>0||b!==0)&&(v.push(T,I,et),B+=3),(i>0||b!==f-1)&&(v.push(I,W,et),B+=3)}g.addGroup(y,B,0),y+=B}function O(D){const j=M,B=new he,P=new at;let H=0;const b=D===!0?e:i,T=D===!0?1:-1;for(let W=1;W<=c;W++)_.push(0,S*T,0),x.push(0,T,0),E.push(.5,.5),M++;const I=M;for(let W=0;W<=c;W++){const ft=W/c*p+d,ct=Math.cos(ft),X=Math.sin(ft);P.x=b*X,P.y=S*T,P.z=b*ct,_.push(P.x,P.y,P.z),x.push(0,T,0),B.x=ct*.5+.5,B.y=X*.5*T+.5,E.push(B.x,B.y),M++}for(let W=0;W<c;W++){const et=j+W,ft=I+W;D===!0?v.push(ft,ft+1,et):v.push(ft+1,ft,et),H+=3}g.addGroup(y,H,D===!0?1:2),y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zp extends Wp{constructor(e=1,i=1,r=32,c=1,f=!1,h=0,d=Math.PI*2){super(0,e,i,r,c,f,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:d}}static fromJSON(e){return new Zp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qs extends Ti{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(c),g=d+1,v=p+1,_=e/d,x=i/p,E=[],M=[],C=[],S=[];for(let y=0;y<v;y++){const L=y*x-h;for(let O=0;O<g;O++){const D=O*_-f;M.push(D,-L,0),C.push(0,0,1),S.push(O/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let L=0;L<d;L++){const O=L+g*y,D=L+g*(y+1),j=L+1+g*(y+1),B=L+1+g*y;E.push(O,D,B),E.push(D,j,B)}this.setIndex(E),this.setAttribute("position",new ei(M,3)),this.setAttribute("normal",new ei(C,3)),this.setAttribute("uv",new ei(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.width,e.height,e.widthSegments,e.heightSegments)}}class _u extends vo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fx,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qT extends vo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WT extends vo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qx extends Ln{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Gd=new en,Yv=new at,qv=new at;class ZT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qp,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Yv.setFromMatrixPosition(e.matrixWorld),i.position.copy(Yv),qv.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(qv),i.updateMatrixWorld(),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Jx extends Wx{constructor(e=-1,i=1,r=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=c+i,p=c-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class KT extends ZT{constructor(){super(new Jx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class QT extends Qx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new KT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class JT extends Qx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class $T extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Wv{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Me(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class tb extends jT{constructor(e=10,i=10,r=4473924,c=8947848){r=new Ce(r),c=new Ce(c);const f=i/2,h=e/i,d=e/2,p=[],g=[];for(let x=0,E=0,M=-d;x<=i;x++,M+=h){p.push(-d,0,M,d,0,M),p.push(M,0,-d,M,0,d);const C=x===f?r:c;C.toArray(g,E),E+=3,C.toArray(g,E),E+=3,C.toArray(g,E),E+=3,C.toArray(g,E),E+=3}const v=new Ti;v.setAttribute("position",new ei(p,3)),v.setAttribute("color",new ei(g,3));const _=new Nu({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class eb extends nr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Zv(o,e,i,r){const c=nb(r);switch(i){case Nx:return o*e;case Ox:return o*e;case Px:return o*e*2;case zx:return o*e/c.components*c.byteLength;case Vp:return o*e/c.components*c.byteLength;case Ix:return o*e*2/c.components*c.byteLength;case kp:return o*e*2/c.components*c.byteLength;case Lx:return o*e*3/c.components*c.byteLength;case Pi:return o*e*4/c.components*c.byteLength;case Xp:return o*e*4/c.components*c.byteLength;case Su:case Mu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case cp:case fp:return Math.max(o,16)*Math.max(e,8)/4;case lp:case up:return Math.max(o,8)*Math.max(e,8)/2;case hp:case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case xp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Cp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case bu:case wp:case Dp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Bx:case Up:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Np:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function nb(o){switch(o){case Ra:case wx:return{byteLength:1,components:1};case Sl:case Dx:case El:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case Js:case Fp:case Ta:return{byteLength:4,components:1};case Ux:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $x(){let o=null,e=!1,i=null,r=null;function c(f,h){i(f,h),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function ib(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,_=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,v),d.onUploadCallback();let E;if(g instanceof Float32Array)E=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=o.SHORT;else if(g instanceof Uint32Array)E=o.UNSIGNED_INT;else if(g instanceof Int32Array)E=o.INT;else if(g instanceof Int8Array)E=o.BYTE;else if(g instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,p,g){const v=p.array,_=p.updateRanges;if(o.bindBuffer(g,d),_.length===0)o.bufferSubData(g,0,v);else{_.sort((E,M)=>E.start-M.start);let x=0;for(let E=1;E<_.length;E++){const M=_[x],C=_[E];C.start<=M.start+M.count+1?M.count=Math.max(M.count,C.start+C.count-M.start):(++x,_[x]=C)}_.length=x+1;for(let E=0,M=_.length;E<M;E++){const C=_[E];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:c,remove:f,update:h}}var ab=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sb=`#ifdef USE_ALPHAHASH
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
#endif`,rb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ob=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ub=`#ifdef USE_AOMAP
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
#endif`,fb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hb=`#ifdef USE_BATCHING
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
#endif`,db=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_b=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gb=`#ifdef USE_IRIDESCENCE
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
#endif`,vb=`#ifdef USE_BUMPMAP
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
#endif`,xb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ab=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rb=`#define PI 3.141592653589793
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
} // validated`,Cb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wb=`vec3 transformedNormal = objectNormal;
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
#endif`,Db=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ob="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zb=`#ifdef USE_ENVMAP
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
#endif`,Ib=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bb=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jb=`#ifdef USE_GRADIENTMAP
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
}`,Yb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zb=`uniform bool receiveShadow;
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
#endif`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Qb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$b=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e1=`PhysicalMaterial material;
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
#endif`,n1=`struct PhysicalMaterial {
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
}`,i1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d1=`#if defined( USE_POINTS_UV )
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
#endif`,p1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`#ifdef USE_MORPHTARGETS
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
#endif`,y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A1=`#ifdef USE_NORMALMAP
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
#endif`,R1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V1=`float getShadowMask() {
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
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aA=`uniform sampler2D t2D;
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
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cA=`#include <common>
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
}`,uA=`#if DEPTH_PACKING == 3200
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
}`,fA=`#define DISTANCE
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
}`,hA=`#define DISTANCE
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
}`,dA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mA=`uniform float scale;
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
}`,_A=`uniform vec3 diffuse;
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
}`,gA=`#include <common>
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
}`,vA=`uniform vec3 diffuse;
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
}`,xA=`#define LAMBERT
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
}`,yA=`#define LAMBERT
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
}`,SA=`#define MATCAP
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
}`,MA=`#define MATCAP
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
}`,EA=`#define NORMAL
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
}`,TA=`#define NORMAL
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
}`,bA=`#define PHONG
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
}`,AA=`#define PHONG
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
}`,RA=`#define STANDARD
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
}`,CA=`#define STANDARD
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
}`,wA=`#define TOON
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
}`,DA=`#define TOON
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
}`,UA=`uniform float size;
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
}`,NA=`uniform vec3 diffuse;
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
}`,LA=`#include <common>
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
}`,OA=`uniform vec3 color;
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
}`,PA=`uniform float rotation;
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
}`,zA=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:ab,alphahash_pars_fragment:sb,alphamap_fragment:rb,alphamap_pars_fragment:ob,alphatest_fragment:lb,alphatest_pars_fragment:cb,aomap_fragment:ub,aomap_pars_fragment:fb,batching_pars_vertex:hb,batching_vertex:db,begin_vertex:pb,beginnormal_vertex:mb,bsdfs:_b,iridescence_fragment:gb,bumpmap_pars_fragment:vb,clipping_planes_fragment:xb,clipping_planes_pars_fragment:yb,clipping_planes_pars_vertex:Sb,clipping_planes_vertex:Mb,color_fragment:Eb,color_pars_fragment:Tb,color_pars_vertex:bb,color_vertex:Ab,common:Rb,cube_uv_reflection_fragment:Cb,defaultnormal_vertex:wb,displacementmap_pars_vertex:Db,displacementmap_vertex:Ub,emissivemap_fragment:Nb,emissivemap_pars_fragment:Lb,colorspace_fragment:Ob,colorspace_pars_fragment:Pb,envmap_fragment:zb,envmap_common_pars_fragment:Ib,envmap_pars_fragment:Bb,envmap_pars_vertex:Fb,envmap_physical_pars_fragment:Kb,envmap_vertex:Hb,fog_vertex:Gb,fog_pars_vertex:Vb,fog_fragment:kb,fog_pars_fragment:Xb,gradientmap_pars_fragment:jb,lightmap_pars_fragment:Yb,lights_lambert_fragment:qb,lights_lambert_pars_fragment:Wb,lights_pars_begin:Zb,lights_toon_fragment:Qb,lights_toon_pars_fragment:Jb,lights_phong_fragment:$b,lights_phong_pars_fragment:t1,lights_physical_fragment:e1,lights_physical_pars_fragment:n1,lights_fragment_begin:i1,lights_fragment_maps:a1,lights_fragment_end:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:o1,logdepthbuf_pars_vertex:l1,logdepthbuf_vertex:c1,map_fragment:u1,map_pars_fragment:f1,map_particle_fragment:h1,map_particle_pars_fragment:d1,metalnessmap_fragment:p1,metalnessmap_pars_fragment:m1,morphinstance_vertex:_1,morphcolor_vertex:g1,morphnormal_vertex:v1,morphtarget_pars_vertex:x1,morphtarget_vertex:y1,normal_fragment_begin:S1,normal_fragment_maps:M1,normal_pars_fragment:E1,normal_pars_vertex:T1,normal_vertex:b1,normalmap_pars_fragment:A1,clearcoat_normal_fragment_begin:R1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:D1,opaque_fragment:U1,packing:N1,premultiplied_alpha_fragment:L1,project_vertex:O1,dithering_fragment:P1,dithering_pars_fragment:z1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:B1,shadowmap_pars_fragment:F1,shadowmap_pars_vertex:H1,shadowmap_vertex:G1,shadowmask_pars_fragment:V1,skinbase_vertex:k1,skinning_pars_vertex:X1,skinning_vertex:j1,skinnormal_vertex:Y1,specularmap_fragment:q1,specularmap_pars_fragment:W1,tonemapping_fragment:Z1,tonemapping_pars_fragment:K1,transmission_fragment:Q1,transmission_pars_fragment:J1,uv_pars_fragment:$1,uv_pars_vertex:tA,uv_vertex:eA,worldpos_vertex:nA,background_vert:iA,background_frag:aA,backgroundCube_vert:sA,backgroundCube_frag:rA,cube_vert:oA,cube_frag:lA,depth_vert:cA,depth_frag:uA,distanceRGBA_vert:fA,distanceRGBA_frag:hA,equirect_vert:dA,equirect_frag:pA,linedashed_vert:mA,linedashed_frag:_A,meshbasic_vert:gA,meshbasic_frag:vA,meshlambert_vert:xA,meshlambert_frag:yA,meshmatcap_vert:SA,meshmatcap_frag:MA,meshnormal_vert:EA,meshnormal_frag:TA,meshphong_vert:bA,meshphong_frag:AA,meshphysical_vert:RA,meshphysical_frag:CA,meshtoon_vert:wA,meshtoon_frag:DA,points_vert:UA,points_frag:NA,shadow_vert:LA,shadow_frag:OA,sprite_vert:PA,sprite_frag:zA},zt={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Zi={basic:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Xn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Xn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Xn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Ce(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Xn([zt.points,zt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Xn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Xn([zt.common,zt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Xn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Xn([zt.sprite,zt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Xn([zt.common,zt.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Xn([zt.lights,zt.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Zi.physical={uniforms:Xn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const gu={r:0,b:0,g:0},Vs=new Ji,IA=new en;function BA(o,e,i,r,c,f,h){const d=new Ce(0);let p=f===!0?0:1,g,v,_=null,x=0,E=null;function M(O){let D=O.isScene===!0?O.background:null;return D&&D.isTexture&&(D=(O.backgroundBlurriness>0?i:e).get(D)),D}function C(O){let D=!1;const j=M(O);j===null?y(d,p):j&&j.isColor&&(y(j,1),D=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(O,D){const j=M(D);j&&(j.isCubeTexture||j.mapping===Pu)?(v===void 0&&(v=new jn(new er(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:go(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Vs.copy(D.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),v.material.uniforms.envMap.value=j,v.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(IA.makeRotationFromEuler(Vs)),v.material.toneMapped=Ne.getTransfer(j.colorSpace)!==He,(_!==j||x!==j.version||E!==o.toneMapping)&&(v.material.needsUpdate=!0,_=j,x=j.version,E=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):j&&j.isTexture&&(g===void 0&&(g=new jn(new Qs(2,2),new ps({name:"BackgroundMaterial",uniforms:go(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(g)),g.material.uniforms.t2D.value=j,g.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,g.material.toneMapped=Ne.getTransfer(j.colorSpace)!==He,j.matrixAutoUpdate===!0&&j.updateMatrix(),g.material.uniforms.uvTransform.value.copy(j.matrix),(_!==j||x!==j.version||E!==o.toneMapping)&&(g.material.needsUpdate=!0,_=j,x=j.version,E=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null))}function y(O,D){O.getRGB(gu,qx(o)),r.buffers.color.setClear(gu.r,gu.g,gu.b,D,h)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,D=1){d.set(O),p=D,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,y(d,p)},render:C,addToRenderList:S,dispose:L}}function FA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=x(null);let f=c,h=!1;function d(T,I,W,et,ft){let ct=!1;const X=_(et,W,I);f!==X&&(f=X,g(f.object)),ct=E(T,et,W,ft),ct&&M(T,et,W,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,D(T,I,W,et),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function p(){return o.createVertexArray()}function g(T){return o.bindVertexArray(T)}function v(T){return o.deleteVertexArray(T)}function _(T,I,W){const et=W.wireframe===!0;let ft=r[T.id];ft===void 0&&(ft={},r[T.id]=ft);let ct=ft[I.id];ct===void 0&&(ct={},ft[I.id]=ct);let X=ct[et];return X===void 0&&(X=x(p()),ct[et]=X),X}function x(T){const I=[],W=[],et=[];for(let ft=0;ft<i;ft++)I[ft]=0,W[ft]=0,et[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:et,object:T,attributes:{},index:null}}function E(T,I,W,et){const ft=f.attributes,ct=I.attributes;let X=0;const ot=W.getAttributes();for(const J in ot)if(ot[J].location>=0){const St=ft[J];let kt=ct[J];if(kt===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(kt=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(kt=T.instanceColor)),St===void 0||St.attribute!==kt||kt&&St.data!==kt.data)return!0;X++}return f.attributesNum!==X||f.index!==et}function M(T,I,W,et){const ft={},ct=I.attributes;let X=0;const ot=W.getAttributes();for(const J in ot)if(ot[J].location>=0){let St=ct[J];St===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(St=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(St=T.instanceColor));const kt={};kt.attribute=St,St&&St.data&&(kt.data=St.data),ft[J]=kt,X++}f.attributes=ft,f.attributesNum=X,f.index=et}function C(){const T=f.newAttributes;for(let I=0,W=T.length;I<W;I++)T[I]=0}function S(T){y(T,0)}function y(T,I){const W=f.newAttributes,et=f.enabledAttributes,ft=f.attributeDivisors;W[T]=1,et[T]===0&&(o.enableVertexAttribArray(T),et[T]=1),ft[T]!==I&&(o.vertexAttribDivisor(T,I),ft[T]=I)}function L(){const T=f.newAttributes,I=f.enabledAttributes;for(let W=0,et=I.length;W<et;W++)I[W]!==T[W]&&(o.disableVertexAttribArray(W),I[W]=0)}function O(T,I,W,et,ft,ct,X){X===!0?o.vertexAttribIPointer(T,I,W,ft,ct):o.vertexAttribPointer(T,I,W,et,ft,ct)}function D(T,I,W,et){C();const ft=et.attributes,ct=W.getAttributes(),X=I.defaultAttributeValues;for(const ot in ct){const J=ct[ot];if(J.location>=0){let yt=ft[ot];if(yt===void 0&&(ot==="instanceMatrix"&&T.instanceMatrix&&(yt=T.instanceMatrix),ot==="instanceColor"&&T.instanceColor&&(yt=T.instanceColor)),yt!==void 0){const St=yt.normalized,kt=yt.itemSize,te=e.get(yt);if(te===void 0)continue;const ve=te.buffer,U=te.type,$=te.bytesPerElement,_t=U===o.INT||U===o.UNSIGNED_INT||yt.gpuType===Fp;if(yt.isInterleavedBufferAttribute){const ht=yt.data,At=ht.stride,Ht=yt.offset;if(ht.isInstancedInterleavedBuffer){for(let Ut=0;Ut<J.locationSize;Ut++)y(J.location+Ut,ht.meshPerAttribute);T.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ut=0;Ut<J.locationSize;Ut++)S(J.location+Ut);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let Ut=0;Ut<J.locationSize;Ut++)O(J.location+Ut,kt/J.locationSize,U,St,At*$,(Ht+kt/J.locationSize*Ut)*$,_t)}else{if(yt.isInstancedBufferAttribute){for(let ht=0;ht<J.locationSize;ht++)y(J.location+ht,yt.meshPerAttribute);T.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ht=0;ht<J.locationSize;ht++)S(J.location+ht);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let ht=0;ht<J.locationSize;ht++)O(J.location+ht,kt/J.locationSize,U,St,kt*$,kt/J.locationSize*ht*$,_t)}}else if(X!==void 0){const St=X[ot];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(J.location,St);break;case 3:o.vertexAttrib3fv(J.location,St);break;case 4:o.vertexAttrib4fv(J.location,St);break;default:o.vertexAttrib1fv(J.location,St)}}}}L()}function j(){H();for(const T in r){const I=r[T];for(const W in I){const et=I[W];for(const ft in et)v(et[ft].object),delete et[ft];delete I[W]}delete r[T]}}function B(T){if(r[T.id]===void 0)return;const I=r[T.id];for(const W in I){const et=I[W];for(const ft in et)v(et[ft].object),delete et[ft];delete I[W]}delete r[T.id]}function P(T){for(const I in r){const W=r[I];if(W[T.id]===void 0)continue;const et=W[T.id];for(const ft in et)v(et[ft].object),delete et[ft];delete W[T.id]}}function H(){b(),h=!0,f!==c&&(f=c,g(f.object))}function b(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:H,resetDefaultState:b,dispose:j,releaseStatesOfGeometry:B,releaseStatesOfProgram:P,initAttributes:C,enableAttribute:S,disableUnusedAttributes:L}}function HA(o,e,i){let r;function c(g){r=g}function f(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function h(g,v,_){_!==0&&(o.drawArraysInstanced(r,g,v,_),i.update(v,r,_))}function d(g,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,_);let E=0;for(let M=0;M<_;M++)E+=v[M];i.update(E,r,1)}function p(g,v,_,x){if(_===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let M=0;M<g.length;M++)h(g[M],v[M],x[M]);else{E.multiDrawArraysInstancedWEBGL(r,g,0,v,0,x,0,_);let M=0;for(let C=0;C<_;C++)M+=v[C]*x[C];i.update(M,r,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function GA(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(P){return!(P!==Pi&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const H=P===El&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ra&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ta&&!H)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const _=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),j=M>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:E,maxVertexTextures:M,maxTextureSize:C,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:L,maxVaryings:O,maxFragmentUniforms:D,vertexTextures:j,maxSamples:B}}function VA(o){const e=this;let i=null,r=0,c=!1,f=!1;const h=new cs,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const E=_.length!==0||x||r!==0||c;return c=x,r=_.length,E},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,x){i=v(_,x,0)},this.setState=function(_,x,E){const M=_.clippingPlanes,C=_.clipIntersection,S=_.clipShadows,y=o.get(_);if(!c||M===null||M.length===0||f&&!S)f?v(null):g();else{const L=f?0:r,O=L*4;let D=y.clippingState||null;p.value=D,D=v(M,x,O,E);for(let j=0;j!==O;++j)D[j]=i[j];y.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=L}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,x,E,M){const C=_!==null?_.length:0;let S=null;if(C!==0){if(S=p.value,M!==!0||S===null){const y=E+C*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<y)&&(S=new Float32Array(y));for(let O=0,D=E;O!==C;++O,D+=4)h.copy(_[O]).applyMatrix4(L,d),h.normal.toArray(S,D),S[D+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,S}}function kA(o){let e=new WeakMap;function i(h,d){return d===ap?h.mapping=fo:d===sp&&(h.mapping=ho),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===ap||d===sp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new HT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",c),i(g.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const so=4,Kv=[.125,.215,.35,.446,.526,.582],qs=20,Vd=new Jx,Qv=new Ce;let kd=null,Xd=0,jd=0,Yd=!1;const js=(1+Math.sqrt(5))/2,no=1/js,Jv=[new at(-js,no,0),new at(js,no,0),new at(-no,0,js),new at(no,0,js),new at(0,js,-no),new at(0,js,no),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],XA=new at;class $v{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,c=100,f={}){const{size:h=256,position:d=XA}=f;kd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,c,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ex(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,Xd,jd),this._renderer.xr.enabled=Yd,e.scissorTest=!1,vu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===fo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:El,format:Pi,colorSpace:_o,depthBuffer:!1},c=tx(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tx(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jA(f)),this._blurMaterial=YA(f,e,i)}return c}_compileMaterial(e){const i=new jn(this._lodPlanes[0],e);this._renderer.compile(i,Vd)}_sceneToCubeUV(e,i,r,c,f){const p=new Ei(90,1,i,r),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,E=_.toneMapping;_.getClearColor(Qv),_.toneMapping=hs,_.autoClear=!1;const M=new Uu({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),C=new jn(new er,M);let S=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,S=!0):(M.color.copy(Qv),S=!0);for(let L=0;L<6;L++){const O=L%3;O===0?(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[L],f.y,f.z)):O===1?(p.up.set(0,0,g[L]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[L],f.z)):(p.up.set(0,g[L],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[L]));const D=this._cubeSize;vu(c,O*D,L>2?D:0,D,D),_.setRenderTarget(c),S&&_.render(C,p),_.render(e,p)}C.geometry.dispose(),C.material.dispose(),_.toneMapping=E,_.autoClear=x,e.background=y}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===fo||e.mapping===ho;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=nx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ex());const f=c?this._cubemapMaterial:this._equirectMaterial,h=new jn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;vu(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Vd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Jv[(c-f-1)%Jv.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,c,"latitudinal",f),this._halfBlur(h,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new jn(this._lodPlanes[c],g),x=g.uniforms,E=this._sizeLods[r]-1,M=isFinite(f)?Math.PI/(2*E):2*Math.PI/(2*qs-1),C=f/M,S=isFinite(f)?1+Math.floor(v*C):qs;S>qs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qs}`);const y=[];let L=0;for(let P=0;P<qs;++P){const H=P/C,b=Math.exp(-H*H/2);y.push(b),P===0?L+=b:P<S&&(L+=2*b)}for(let P=0;P<y.length;P++)y[P]=y[P]/L;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:O}=this;x.dTheta.value=M,x.mipInt.value=O-r;const D=this._sizeLods[c],j=3*D*(c>O-so?c-O+so:0),B=4*(this._cubeSize-D);vu(i,j,B,3*D,2*D),p.setRenderTarget(i),p.render(_,Vd)}}function jA(o){const e=[],i=[],r=[];let c=o;const f=o-so+1+Kv.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);i.push(d);let p=1/d;h>o-so?p=Kv[h-o+so-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),v=-g,_=1+g,x=[v,v,_,v,_,_,v,v,_,_,v,_],E=6,M=6,C=3,S=2,y=1,L=new Float32Array(C*M*E),O=new Float32Array(S*M*E),D=new Float32Array(y*M*E);for(let B=0;B<E;B++){const P=B%3*2/3-1,H=B>2?0:-1,b=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];L.set(b,C*M*B),O.set(x,S*M*B);const T=[B,B,B,B,B,B];D.set(T,y*M*B)}const j=new Ti;j.setAttribute("position",new Qi(L,C)),j.setAttribute("uv",new Qi(O,S)),j.setAttribute("faceIndex",new Qi(D,y)),e.push(j),c>so&&c--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function tx(o,e,i){const r=new $s(o,e,i);return r.texture.mapping=Pu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function vu(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function YA(o,e,i){const r=new Float32Array(qs),c=new at(0,1,0);return new ps({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function ex(){return new ps({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kp(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function nx(){return new ps({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kp(),fragmentShader:`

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
	`}function qA(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===ap||p===sp,v=p===fo||p===ho;if(g||v){let _=e.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new $v(o)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const E=d.image;return g&&E&&E.height>0||v&&E&&c(E)?(i===null&&(i=new $v(o)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",f),_.texture):null}}}return d}function c(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function WA(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let c;switch(r){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(r)}return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&Xs("THREE.WebGLRenderer: "+r+" extension not supported."),c}}}function ZA(o,e,i,r){const c={},f=new WeakMap;function h(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",h),delete c[x.id];const E=f.get(x);E&&(e.remove(E),f.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(_,x){return c[x.id]===!0||(x.addEventListener("dispose",h),c[x.id]=!0,i.memory.geometries++),x}function p(_){const x=_.attributes;for(const E in x)e.update(x[E],o.ARRAY_BUFFER)}function g(_){const x=[],E=_.index,M=_.attributes.position;let C=0;if(E!==null){const L=E.array;C=E.version;for(let O=0,D=L.length;O<D;O+=3){const j=L[O+0],B=L[O+1],P=L[O+2];x.push(j,B,B,P,P,j)}}else if(M!==void 0){const L=M.array;C=M.version;for(let O=0,D=L.length/3-1;O<D;O+=3){const j=O+0,B=O+1,P=O+2;x.push(j,B,B,P,P,j)}}else return;const S=new(Gx(x)?Yx:jx)(x,1);S.version=C;const y=f.get(_);y&&e.remove(y),f.set(_,S)}function v(_){const x=f.get(_);if(x){const E=_.index;E!==null&&x.version<E.version&&g(_)}else g(_);return f.get(_)}return{get:d,update:p,getWireframeAttribute:v}}function KA(o,e,i){let r;function c(x){r=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,E){o.drawElements(r,E,f,x*h),i.update(E,r,1)}function g(x,E,M){M!==0&&(o.drawElementsInstanced(r,E,f,x*h,M),i.update(E,r,M))}function v(x,E,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,f,x,0,M);let S=0;for(let y=0;y<M;y++)S+=E[y];i.update(S,r,1)}function _(x,E,M,C){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)g(x[y]/h,E[y],C[y]);else{S.multiDrawElementsInstancedWEBGL(r,E,0,f,x,0,C,0,M);let y=0;for(let L=0;L<M;L++)y+=E[L]*C[L];i.update(y,r,1)}}this.setMode=c,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function QA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function JA(o,e,i){const r=new WeakMap,c=new sn;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let x=r.get(d);if(x===void 0||x.count!==_){let T=function(){H.dispose(),r.delete(d),d.removeEventListener("dispose",T)};var E=T;x!==void 0&&x.texture.dispose();const M=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let D=0;M===!0&&(D=1),C===!0&&(D=2),S===!0&&(D=3);let j=d.attributes.position.count*D,B=1;j>e.maxTextureSize&&(B=Math.ceil(j/e.maxTextureSize),j=e.maxTextureSize);const P=new Float32Array(j*B*4*_),H=new Vx(P,j,B,_);H.type=Ta,H.needsUpdate=!0;const b=D*4;for(let I=0;I<_;I++){const W=y[I],et=L[I],ft=O[I],ct=j*B*4*I;for(let X=0;X<W.count;X++){const ot=X*b;M===!0&&(c.fromBufferAttribute(W,X),P[ct+ot+0]=c.x,P[ct+ot+1]=c.y,P[ct+ot+2]=c.z,P[ct+ot+3]=0),C===!0&&(c.fromBufferAttribute(et,X),P[ct+ot+4]=c.x,P[ct+ot+5]=c.y,P[ct+ot+6]=c.z,P[ct+ot+7]=0),S===!0&&(c.fromBufferAttribute(ft,X),P[ct+ot+8]=c.x,P[ct+ot+9]=c.y,P[ct+ot+10]=c.z,P[ct+ot+11]=ft.itemSize===4?c.w:1)}}x={count:_,texture:H,size:new he(j,B)},r.set(d,x),d.addEventListener("dispose",T)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let M=0;for(let S=0;S<g.length;S++)M+=g[S];const C=d.morphTargetsRelative?1:1-M;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function $A(o,e,i,r){let c=new WeakMap;function f(p){const g=r.render.frame,v=p.geometry,_=e.get(p,v);if(c.get(_)!==g&&(e.update(_),c.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),c.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;c.get(x)!==g&&(x.update(),c.set(x,g))}return _}function h(){c=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}const ty=new Yn,ix=new Kx(1,1),ey=new Vx,ny=new ET,iy=new Zx,ax=[],sx=[],rx=new Float32Array(16),ox=new Float32Array(9),lx=new Float32Array(4);function xo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=ax[c];if(f===void 0&&(f=new Float32Array(c),ax[c]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function gn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Iu(o,e){let i=sx[e];i===void 0&&(i=new Int32Array(e),sx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function tR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function eR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),gn(i,e)}}function nR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),gn(i,e)}}function iR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),gn(i,e)}}function aR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),gn(i,e)}else{if(_n(i,r))return;lx.set(r),o.uniformMatrix2fv(this.addr,!1,lx),gn(i,r)}}function sR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),gn(i,e)}else{if(_n(i,r))return;ox.set(r),o.uniformMatrix3fv(this.addr,!1,ox),gn(i,r)}}function rR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),gn(i,e)}else{if(_n(i,r))return;rx.set(r),o.uniformMatrix4fv(this.addr,!1,rx),gn(i,r)}}function oR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function lR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),gn(i,e)}}function cR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),gn(i,e)}}function uR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),gn(i,e)}}function fR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function hR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),gn(i,e)}}function dR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),gn(i,e)}}function pR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),gn(i,e)}}function mR(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(ix.compareFunction=Hx,f=ix):f=ty,i.setTexture2D(e||f,c)}function _R(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||ny,c)}function gR(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||iy,c)}function vR(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||ey,c)}function xR(o){switch(o){case 5126:return tR;case 35664:return eR;case 35665:return nR;case 35666:return iR;case 35674:return aR;case 35675:return sR;case 35676:return rR;case 5124:case 35670:return oR;case 35667:case 35671:return lR;case 35668:case 35672:return cR;case 35669:case 35673:return uR;case 5125:return fR;case 36294:return hR;case 36295:return dR;case 36296:return pR;case 35678:case 36198:case 36298:case 36306:case 35682:return mR;case 35679:case 36299:case 36307:return _R;case 35680:case 36300:case 36308:case 36293:return gR;case 36289:case 36303:case 36311:case 36292:return vR}}function yR(o,e){o.uniform1fv(this.addr,e)}function SR(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function MR(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function ER(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function TR(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function bR(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function AR(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function RR(o,e){o.uniform1iv(this.addr,e)}function CR(o,e){o.uniform2iv(this.addr,e)}function wR(o,e){o.uniform3iv(this.addr,e)}function DR(o,e){o.uniform4iv(this.addr,e)}function UR(o,e){o.uniform1uiv(this.addr,e)}function NR(o,e){o.uniform2uiv(this.addr,e)}function LR(o,e){o.uniform3uiv(this.addr,e)}function OR(o,e){o.uniform4uiv(this.addr,e)}function PR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTexture2D(e[h]||ty,f[h])}function zR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTexture3D(e[h]||ny,f[h])}function IR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTextureCube(e[h]||iy,f[h])}function BR(o,e,i){const r=this.cache,c=e.length,f=Iu(i,c);_n(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let h=0;h!==c;++h)i.setTexture2DArray(e[h]||ey,f[h])}function FR(o){switch(o){case 5126:return yR;case 35664:return SR;case 35665:return MR;case 35666:return ER;case 35674:return TR;case 35675:return bR;case 35676:return AR;case 5124:case 35670:return RR;case 35667:case 35671:return CR;case 35668:case 35672:return wR;case 35669:case 35673:return DR;case 5125:return UR;case 36294:return NR;case 36295:return LR;case 36296:return OR;case 35678:case 36198:case 36298:case 36306:case 35682:return PR;case 35679:case 36299:case 36307:return zR;case 35680:case 36300:case 36308:case 36293:return IR;case 36289:case 36303:case 36311:case 36292:return BR}}class HR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=xR(i.type)}}class GR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=FR(i.type)}}class VR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,i[d.id],r)}}}const qd=/(\w+)(\])?(\[|\.)?/g;function cx(o,e){o.seq.push(e),o.map[e.id]=e}function kR(o,e,i){const r=o.name,c=r.length;for(qd.lastIndex=0;;){const f=qd.exec(r),h=qd.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===c){cx(i,g===void 0?new HR(d,o,e):new GR(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new VR(d),cx(i,_)),i=_}}}class Ru{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),h=e.getUniformLocation(i,f.name);kR(f,h,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in i&&r.push(h)}return r}}function ux(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const XR=37297;let jR=0;function YR(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=c;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const fx=new de;function qR(o){Ne._getMatrix(fx,Ne.workingColorSpace,o);const e=`mat3( ${fx.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case Cu:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function hx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+YR(o.getShaderSource(e),h)}else return c}function WR(o,e){const i=qR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function ZR(o,e){let i;switch(e){case WE:i="Linear";break;case ZE:i="Reinhard";break;case KE:i="Cineon";break;case QE:i="ACESFilmic";break;case $E:i="AgX";break;case tT:i="Neutral";break;case JE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xu=new at;function KR(){Ne.getLuminanceCoefficients(xu);const o=xu.x.toFixed(4),e=xu.y.toFixed(4),i=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function JR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function $R(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function yl(o){return o!==""}function dx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function px(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tC=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(o){return o.replace(tC,nC)}const eC=new Map;function nC(o,e){let i=pe[e];if(i===void 0){const r=eC.get(e);if(r!==void 0)i=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return zp(i)}const iC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mx(o){return o.replace(iC,aC)}function aC(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function _x(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function sC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ax?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===RE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function rC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case fo:case ho:e="ENVMAP_TYPE_CUBE";break;case Pu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function lC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Rx:e="ENVMAP_BLENDING_MULTIPLY";break;case YE:e="ENVMAP_BLENDING_MIX";break;case qE:e="ENVMAP_BLENDING_ADD";break}return e}function cC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function uC(o,e,i,r){const c=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=sC(i),g=rC(i),v=oC(i),_=lC(i),x=cC(i),E=QR(i),M=JR(f),C=c.createProgram();let S,y,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(yl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(yl).join(`
`),y.length>0&&(y+=`
`)):(S=[_x(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),y=[_x(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hs?"#define TONE_MAPPING":"",i.toneMapping!==hs?pe.tonemapping_pars_fragment:"",i.toneMapping!==hs?ZR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,WR("linearToOutputTexel",i.outputColorSpace),KR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(yl).join(`
`)),h=zp(h),h=dx(h,i),h=px(h,i),d=zp(d),d=dx(d,i),d=px(d,i),h=mx(h),d=mx(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===Tv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Tv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const O=L+S+h,D=L+y+d,j=ux(c,c.VERTEX_SHADER,O),B=ux(c,c.FRAGMENT_SHADER,D);c.attachShader(C,j),c.attachShader(C,B),i.index0AttributeName!==void 0?c.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(C,0,"position"),c.linkProgram(C);function P(I){if(o.debug.checkShaderErrors){const W=c.getProgramInfoLog(C).trim(),et=c.getShaderInfoLog(j).trim(),ft=c.getShaderInfoLog(B).trim();let ct=!0,X=!0;if(c.getProgramParameter(C,c.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,C,j,B);else{const ot=hx(c,j,"vertex"),J=hx(c,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(C,c.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+ot+`
`+J)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(et===""||ft==="")&&(X=!1);X&&(I.diagnostics={runnable:ct,programLog:W,vertexShader:{log:et,prefix:S},fragmentShader:{log:ft,prefix:y}})}c.deleteShader(j),c.deleteShader(B),H=new Ru(c,C),b=$R(c,C)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=c.getProgramParameter(C,XR)),T},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=jR++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=j,this.fragmentShader=B,this}let fC=0;class hC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new dC(e),i.set(e,r)),r}}class dC{constructor(e){this.id=fC++,this.code=e,this.usedTimes=0}}function pC(o,e,i,r,c,f,h){const d=new kx,p=new hC,g=new Set,v=[],_=c.logarithmicDepthBuffer,x=c.vertexTextures;let E=c.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(b){return g.add(b),b===0?"uv":`uv${b}`}function S(b,T,I,W,et){const ft=W.fog,ct=et.geometry,X=b.isMeshStandardMaterial?W.environment:null,ot=(b.isMeshStandardMaterial?i:e).get(b.envMap||X),J=ot&&ot.mapping===Pu?ot.image.height:null,yt=M[b.type];b.precision!==null&&(E=c.getMaxPrecision(b.precision),E!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",E,"instead."));const St=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,kt=St!==void 0?St.length:0;let te=0;ct.morphAttributes.position!==void 0&&(te=1),ct.morphAttributes.normal!==void 0&&(te=2),ct.morphAttributes.color!==void 0&&(te=3);let ve,U,$,_t;if(yt){const Ae=Zi[yt];ve=Ae.vertexShader,U=Ae.fragmentShader}else ve=b.vertexShader,U=b.fragmentShader,p.update(b),$=p.getVertexShaderID(b),_t=p.getFragmentShaderID(b);const ht=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),Ht=et.isInstancedMesh===!0,Ut=et.isBatchedMesh===!0,Ct=!!b.map,Pt=!!b.matcap,ee=!!ot,V=!!b.aoMap,je=!!b.lightMap,ae=!!b.bumpMap,Kt=!!b.normalMap,Rt=!!b.displacementMap,_e=!!b.emissiveMap,Yt=!!b.metalnessMap,N=!!b.roughnessMap,R=b.anisotropy>0,st=b.clearcoat>0,gt=b.dispersion>0,xt=b.iridescence>0,G=b.sheen>0,Mt=b.transmission>0,Et=R&&!!b.anisotropyMap,wt=st&&!!b.clearcoatMap,Qt=st&&!!b.clearcoatNormalMap,bt=st&&!!b.clearcoatRoughnessMap,Gt=xt&&!!b.iridescenceMap,ne=xt&&!!b.iridescenceThicknessMap,se=G&&!!b.sheenColorMap,Xt=G&&!!b.sheenRoughnessMap,ge=!!b.specularMap,ce=!!b.specularColorMap,Be=!!b.specularIntensityMap,Y=Mt&&!!b.transmissionMap,It=Mt&&!!b.thicknessMap,dt=!!b.gradientMap,vt=!!b.alphaMap,Bt=b.alphaTest>0,Ft=!!b.alphaHash,le=!!b.extensions;let Qe=hs;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const vn={shaderID:yt,shaderType:b.type,shaderName:b.name,vertexShader:ve,fragmentShader:U,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:_t,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:E,batching:Ut,batchingColor:Ut&&et._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&et.instanceColor!==null,instancingMorph:Ht&&et.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:_o,alphaToCoverage:!!b.alphaToCoverage,map:Ct,matcap:Pt,envMap:ee,envMapMode:ee&&ot.mapping,envMapCubeUVHeight:J,aoMap:V,lightMap:je,bumpMap:ae,normalMap:Kt,displacementMap:x&&Rt,emissiveMap:_e,normalMapObjectSpace:Kt&&b.normalMapType===aT,normalMapTangentSpace:Kt&&b.normalMapType===Fx,metalnessMap:Yt,roughnessMap:N,anisotropy:R,anisotropyMap:Et,clearcoat:st,clearcoatMap:wt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:bt,dispersion:gt,iridescence:xt,iridescenceMap:Gt,iridescenceThicknessMap:ne,sheen:G,sheenColorMap:se,sheenRoughnessMap:Xt,specularMap:ge,specularColorMap:ce,specularIntensityMap:Be,transmission:Mt,transmissionMap:Y,thicknessMap:It,gradientMap:dt,opaque:b.transparent===!1&&b.blending===oo&&b.alphaToCoverage===!1,alphaMap:vt,alphaTest:Bt,alphaHash:Ft,combine:b.combine,mapUv:Ct&&C(b.map.channel),aoMapUv:V&&C(b.aoMap.channel),lightMapUv:je&&C(b.lightMap.channel),bumpMapUv:ae&&C(b.bumpMap.channel),normalMapUv:Kt&&C(b.normalMap.channel),displacementMapUv:Rt&&C(b.displacementMap.channel),emissiveMapUv:_e&&C(b.emissiveMap.channel),metalnessMapUv:Yt&&C(b.metalnessMap.channel),roughnessMapUv:N&&C(b.roughnessMap.channel),anisotropyMapUv:Et&&C(b.anisotropyMap.channel),clearcoatMapUv:wt&&C(b.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&C(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&C(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&C(b.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&C(b.iridescenceThicknessMap.channel),sheenColorMapUv:se&&C(b.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&C(b.sheenRoughnessMap.channel),specularMapUv:ge&&C(b.specularMap.channel),specularColorMapUv:ce&&C(b.specularColorMap.channel),specularIntensityMapUv:Be&&C(b.specularIntensityMap.channel),transmissionMapUv:Y&&C(b.transmissionMap.channel),thicknessMapUv:It&&C(b.thicknessMap.channel),alphaMapUv:vt&&C(b.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Kt||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ct.attributes.uv&&(Ct||vt),fog:!!ft,useFog:b.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:At,skinning:et.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Ct&&b.map.isVideoTexture===!0&&Ne.getTransfer(b.map.colorSpace)===He,decodeVideoTextureEmissive:_e&&b.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(b.emissiveMap.colorSpace)===He,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ea,flipSided:b.side===ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:le&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&b.extensions.multiDraw===!0||Ut)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vn.vertexUv1s=g.has(1),vn.vertexUv2s=g.has(2),vn.vertexUv3s=g.has(3),g.clear(),vn}function y(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)T.push(I),T.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(L(T,b),O(T,b),T.push(o.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function L(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function O(b,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),b.push(d.mask)}function D(b){const T=M[b.type];let I;if(T){const W=Zi[T];I=zT.clone(W.uniforms)}else I=b.uniforms;return I}function j(b,T){let I;for(let W=0,et=v.length;W<et;W++){const ft=v[W];if(ft.cacheKey===T){I=ft,++I.usedTimes;break}}return I===void 0&&(I=new uC(o,T,b,f),v.push(I)),I}function B(b){if(--b.usedTimes===0){const T=v.indexOf(b);v[T]=v[v.length-1],v.pop(),b.destroy()}}function P(b){p.remove(b)}function H(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:D,acquireProgram:j,releaseProgram:B,releaseShaderCache:P,programs:v,dispose:H}}function mC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function c(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function _C(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function gx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function vx(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function h(_,x,E,M,C,S){let y=o[e];return y===void 0?(y={id:_.id,object:_,geometry:x,material:E,groupOrder:M,renderOrder:_.renderOrder,z:C,group:S},o[e]=y):(y.id=_.id,y.object=_,y.geometry=x,y.material=E,y.groupOrder=M,y.renderOrder=_.renderOrder,y.z=C,y.group=S),e++,y}function d(_,x,E,M,C,S){const y=h(_,x,E,M,C,S);E.transmission>0?r.push(y):E.transparent===!0?c.push(y):i.push(y)}function p(_,x,E,M,C,S){const y=h(_,x,E,M,C,S);E.transmission>0?r.unshift(y):E.transparent===!0?c.unshift(y):i.unshift(y)}function g(_,x){i.length>1&&i.sort(_||_C),r.length>1&&r.sort(x||gx),c.length>1&&c.sort(x||gx)}function v(){for(let _=e,x=o.length;_<x;_++){const E=o[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:d,unshift:p,finish:v,sort:g}}function gC(){let o=new WeakMap;function e(r,c){const f=o.get(r);let h;return f===void 0?(h=new vx,o.set(r,[h])):c>=f.length?(h=new vx,f.push(h)):h=f[c],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function vC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new Ce};break;case"SpotLight":i={position:new at,direction:new at,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function xC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let yC=0;function SC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function MC(o){const e=new vC,i=xC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new at);const c=new at,f=new en,h=new en;function d(g){let v=0,_=0,x=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let E=0,M=0,C=0,S=0,y=0,L=0,O=0,D=0,j=0,B=0,P=0;g.sort(SC);for(let b=0,T=g.length;b<T;b++){const I=g[b],W=I.color,et=I.intensity,ft=I.distance,ct=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)v+=W.r*et,_+=W.g*et,x+=W.b*et;else if(I.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(I.sh.coefficients[X],et);P++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ot=I.shadow,J=i.get(I);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,r.directionalShadow[E]=J,r.directionalShadowMap[E]=ct,r.directionalShadowMatrix[E]=I.shadow.matrix,L++}r.directional[E]=X,E++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(W).multiplyScalar(et),X.distance=ft,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,r.spot[C]=X;const ot=I.shadow;if(I.map&&(r.spotLightMap[j]=I.map,j++,ot.updateMatrices(I),I.castShadow&&B++),r.spotLightMatrix[C]=ot.matrix,I.castShadow){const J=i.get(I);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,r.spotShadow[C]=J,r.spotShadowMap[C]=ct,D++}C++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy(W).multiplyScalar(et),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),r.rectArea[S]=X,S++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const ot=I.shadow,J=i.get(I);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,r.pointShadow[M]=J,r.pointShadowMap[M]=ct,r.pointShadowMatrix[M]=I.shadow.matrix,O++}r.point[M]=X,M++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(et),X.groundColor.copy(I.groundColor).multiplyScalar(et),r.hemi[y]=X,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=zt.LTC_FLOAT_1,r.rectAreaLTC2=zt.LTC_FLOAT_2):(r.rectAreaLTC1=zt.LTC_HALF_1,r.rectAreaLTC2=zt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=x;const H=r.hash;(H.directionalLength!==E||H.pointLength!==M||H.spotLength!==C||H.rectAreaLength!==S||H.hemiLength!==y||H.numDirectionalShadows!==L||H.numPointShadows!==O||H.numSpotShadows!==D||H.numSpotMaps!==j||H.numLightProbes!==P)&&(r.directional.length=E,r.spot.length=C,r.rectArea.length=S,r.point.length=M,r.hemi.length=y,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=O,r.pointShadowMap.length=O,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=O,r.spotLightMatrix.length=D+j-B,r.spotLightMap.length=j,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=P,H.directionalLength=E,H.pointLength=M,H.spotLength=C,H.rectAreaLength=S,H.hemiLength=y,H.numDirectionalShadows=L,H.numPointShadows=O,H.numSpotShadows=D,H.numSpotMaps=j,H.numLightProbes=P,r.version=yC++)}function p(g,v){let _=0,x=0,E=0,M=0,C=0;const S=v.matrixWorldInverse;for(let y=0,L=g.length;y<L;y++){const O=g[y];if(O.isDirectionalLight){const D=r.directional[_];D.direction.setFromMatrixPosition(O.matrixWorld),c.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(S),_++}else if(O.isSpotLight){const D=r.spot[E];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(O.matrixWorld),c.setFromMatrixPosition(O.target.matrixWorld),D.direction.sub(c),D.direction.transformDirection(S),E++}else if(O.isRectAreaLight){const D=r.rectArea[M];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),h.identity(),f.copy(O.matrixWorld),f.premultiply(S),h.extractRotation(f),D.halfWidth.set(O.width*.5,0,0),D.halfHeight.set(0,O.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),M++}else if(O.isPointLight){const D=r.point[x];D.position.setFromMatrixPosition(O.matrixWorld),D.position.applyMatrix4(S),x++}else if(O.isHemisphereLight){const D=r.hemi[C];D.direction.setFromMatrixPosition(O.matrixWorld),D.direction.transformDirection(S),C++}}}return{setup:d,setupView:p,state:r}}function xx(o){const e=new MC(o),i=[],r=[];function c(v){g.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function EC(o){let e=new WeakMap;function i(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new xx(o),e.set(c,[d])):f>=h.length?(d=new xx(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const TC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bC=`uniform sampler2D shadow_pass;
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
}`;function AC(o,e,i){let r=new qp;const c=new he,f=new he,h=new sn,d=new qT({depthPacking:iT}),p=new WT,g={},v=i.maxTextureSize,_={[ds]:ti,[ti]:ds,[Ea]:Ea},x=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:TC,fragmentShader:bC}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const M=new Ti;M.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new jn(M,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ax;let y=this.type;this.render=function(B,P,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const b=o.getRenderTarget(),T=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),W=o.state;W.setBlending(fs),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const et=y!==Ma&&this.type===Ma,ft=y===Ma&&this.type!==Ma;for(let ct=0,X=B.length;ct<X;ct++){const ot=B[ct],J=ot.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;c.copy(J.mapSize);const yt=J.getFrameExtents();if(c.multiply(yt),f.copy(J.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/yt.x),c.x=f.x*yt.x,J.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/yt.y),c.y=f.y*yt.y,J.mapSize.y=f.y)),J.map===null||et===!0||ft===!0){const kt=this.type!==Ma?{minFilter:zi,magFilter:zi}:{};J.map!==null&&J.map.dispose(),J.map=new $s(c.x,c.y,kt),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const St=J.getViewportCount();for(let kt=0;kt<St;kt++){const te=J.getViewport(kt);h.set(f.x*te.x,f.y*te.y,f.x*te.z,f.y*te.w),W.viewport(h),J.updateMatrices(ot,kt),r=J.getFrustum(),D(P,H,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===Ma&&L(J,H),J.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(b,T,I)};function L(B,P){const H=e.update(C);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,E.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new $s(c.x,c.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(P,null,H,x,C,null),E.uniforms.shadow_pass.value=B.mapPass.texture,E.uniforms.resolution.value=B.mapSize,E.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(P,null,H,E,C,null)}function O(B,P,H,b){let T=null;const I=H.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(I!==void 0)T=I;else if(T=H.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const W=T.uuid,et=P.uuid;let ft=g[W];ft===void 0&&(ft={},g[W]=ft);let ct=ft[et];ct===void 0&&(ct=T.clone(),ft[et]=ct,P.addEventListener("dispose",j)),T=ct}if(T.visible=P.visible,T.wireframe=P.wireframe,b===Ma?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:_[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,H.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const W=o.properties.get(T);W.light=H}return T}function D(B,P,H,b,T){if(B.visible===!1)return;if(B.layers.test(P.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&T===Ma)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,B.matrixWorld);const et=e.update(B),ft=B.material;if(Array.isArray(ft)){const ct=et.groups;for(let X=0,ot=ct.length;X<ot;X++){const J=ct[X],yt=ft[J.materialIndex];if(yt&&yt.visible){const St=O(B,yt,b,T);B.onBeforeShadow(o,B,P,H,et,St,J),o.renderBufferDirect(H,null,et,St,B,J),B.onAfterShadow(o,B,P,H,et,St,J)}}}else if(ft.visible){const ct=O(B,ft,b,T);B.onBeforeShadow(o,B,P,H,et,ct,null),o.renderBufferDirect(H,null,et,ct,B,null),B.onAfterShadow(o,B,P,H,et,ct,null)}}const W=B.children;for(let et=0,ft=W.length;et<ft;et++)D(W[et],P,H,b,T)}function j(B){B.target.removeEventListener("dispose",j);for(const H in g){const b=g[H],T=B.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}const RC={[Qd]:Jd,[$d]:np,[tp]:ip,[uo]:ep,[Jd]:Qd,[np]:$d,[ip]:tp,[ep]:uo};function CC(o,e){function i(){let Y=!1;const It=new sn;let dt=null;const vt=new sn(0,0,0,0);return{setMask:function(Bt){dt!==Bt&&!Y&&(o.colorMask(Bt,Bt,Bt,Bt),dt=Bt)},setLocked:function(Bt){Y=Bt},setClear:function(Bt,Ft,le,Qe,vn){vn===!0&&(Bt*=Qe,Ft*=Qe,le*=Qe),It.set(Bt,Ft,le,Qe),vt.equals(It)===!1&&(o.clearColor(Bt,Ft,le,Qe),vt.copy(It))},reset:function(){Y=!1,dt=null,vt.set(-1,0,0,0)}}}function r(){let Y=!1,It=!1,dt=null,vt=null,Bt=null;return{setReversed:function(Ft){if(It!==Ft){const le=e.get("EXT_clip_control");It?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT);const Qe=Bt;Bt=null,this.setClear(Qe)}It=Ft},getReversed:function(){return It},setTest:function(Ft){Ft?ht(o.DEPTH_TEST):At(o.DEPTH_TEST)},setMask:function(Ft){dt!==Ft&&!Y&&(o.depthMask(Ft),dt=Ft)},setFunc:function(Ft){if(It&&(Ft=RC[Ft]),vt!==Ft){switch(Ft){case Qd:o.depthFunc(o.NEVER);break;case Jd:o.depthFunc(o.ALWAYS);break;case $d:o.depthFunc(o.LESS);break;case uo:o.depthFunc(o.LEQUAL);break;case tp:o.depthFunc(o.EQUAL);break;case ep:o.depthFunc(o.GEQUAL);break;case np:o.depthFunc(o.GREATER);break;case ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=Ft}},setLocked:function(Ft){Y=Ft},setClear:function(Ft){Bt!==Ft&&(It&&(Ft=1-Ft),o.clearDepth(Ft),Bt=Ft)},reset:function(){Y=!1,dt=null,vt=null,Bt=null,It=!1}}}function c(){let Y=!1,It=null,dt=null,vt=null,Bt=null,Ft=null,le=null,Qe=null,vn=null;return{setTest:function(Ae){Y||(Ae?ht(o.STENCIL_TEST):At(o.STENCIL_TEST))},setMask:function(Ae){It!==Ae&&!Y&&(o.stencilMask(Ae),It=Ae)},setFunc:function(Ae,Ze,xn){(dt!==Ae||vt!==Ze||Bt!==xn)&&(o.stencilFunc(Ae,Ze,xn),dt=Ae,vt=Ze,Bt=xn)},setOp:function(Ae,Ze,xn){(Ft!==Ae||le!==Ze||Qe!==xn)&&(o.stencilOp(Ae,Ze,xn),Ft=Ae,le=Ze,Qe=xn)},setLocked:function(Ae){Y=Ae},setClear:function(Ae){vn!==Ae&&(o.clearStencil(Ae),vn=Ae)},reset:function(){Y=!1,It=null,dt=null,vt=null,Bt=null,Ft=null,le=null,Qe=null,vn=null}}}const f=new i,h=new r,d=new c,p=new WeakMap,g=new WeakMap;let v={},_={},x=new WeakMap,E=[],M=null,C=!1,S=null,y=null,L=null,O=null,D=null,j=null,B=null,P=new Ce(0,0,0),H=0,b=!1,T=null,I=null,W=null,et=null,ft=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ot=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=ot>=2);let yt=null,St={};const kt=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),ve=new sn().fromArray(kt),U=new sn().fromArray(te);function $(Y,It,dt,vt){const Bt=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(Y,Ft),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let le=0;le<dt;le++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(It,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Bt):o.texImage2D(It+le,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Bt);return Ft}const _t={};_t[o.TEXTURE_2D]=$(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=$(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=$(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=$(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(uo),ae(!1),Kt(vv),ht(o.CULL_FACE),V(fs);function ht(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function At(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function Ht(Y,It){return _[Y]!==It?(o.bindFramebuffer(Y,It),_[Y]=It,Y===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=It),Y===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=It),!0):!1}function Ut(Y,It){let dt=E,vt=!1;if(Y){dt=x.get(It),dt===void 0&&(dt=[],x.set(It,dt));const Bt=Y.textures;if(dt.length!==Bt.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,le=Bt.length;Ft<le;Ft++)dt[Ft]=o.COLOR_ATTACHMENT0+Ft;dt.length=Bt.length,vt=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,vt=!0);vt&&o.drawBuffers(dt)}function Ct(Y){return M!==Y?(o.useProgram(Y),M=Y,!0):!1}const Pt={[Ys]:o.FUNC_ADD,[wE]:o.FUNC_SUBTRACT,[DE]:o.FUNC_REVERSE_SUBTRACT};Pt[UE]=o.MIN,Pt[NE]=o.MAX;const ee={[LE]:o.ZERO,[OE]:o.ONE,[PE]:o.SRC_COLOR,[Zd]:o.SRC_ALPHA,[GE]:o.SRC_ALPHA_SATURATE,[FE]:o.DST_COLOR,[IE]:o.DST_ALPHA,[zE]:o.ONE_MINUS_SRC_COLOR,[Kd]:o.ONE_MINUS_SRC_ALPHA,[HE]:o.ONE_MINUS_DST_COLOR,[BE]:o.ONE_MINUS_DST_ALPHA,[VE]:o.CONSTANT_COLOR,[kE]:o.ONE_MINUS_CONSTANT_COLOR,[XE]:o.CONSTANT_ALPHA,[jE]:o.ONE_MINUS_CONSTANT_ALPHA};function V(Y,It,dt,vt,Bt,Ft,le,Qe,vn,Ae){if(Y===fs){C===!0&&(At(o.BLEND),C=!1);return}if(C===!1&&(ht(o.BLEND),C=!0),Y!==CE){if(Y!==S||Ae!==b){if((y!==Ys||D!==Ys)&&(o.blendEquation(o.FUNC_ADD),y=Ys,D=Ys),Ae)switch(Y){case oo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case xv:o.blendFunc(o.ONE,o.ONE);break;case yv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Sv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case oo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case xv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case yv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Sv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}L=null,O=null,j=null,B=null,P.set(0,0,0),H=0,S=Y,b=Ae}return}Bt=Bt||It,Ft=Ft||dt,le=le||vt,(It!==y||Bt!==D)&&(o.blendEquationSeparate(Pt[It],Pt[Bt]),y=It,D=Bt),(dt!==L||vt!==O||Ft!==j||le!==B)&&(o.blendFuncSeparate(ee[dt],ee[vt],ee[Ft],ee[le]),L=dt,O=vt,j=Ft,B=le),(Qe.equals(P)===!1||vn!==H)&&(o.blendColor(Qe.r,Qe.g,Qe.b,vn),P.copy(Qe),H=vn),S=Y,b=!1}function je(Y,It){Y.side===Ea?At(o.CULL_FACE):ht(o.CULL_FACE);let dt=Y.side===ti;It&&(dt=!dt),ae(dt),Y.blending===oo&&Y.transparent===!1?V(fs):V(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),f.setMask(Y.colorWrite);const vt=Y.stencilWrite;d.setTest(vt),vt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),_e(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):At(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(Y){T!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),T=Y)}function Kt(Y){Y!==bE?(ht(o.CULL_FACE),Y!==I&&(Y===vv?o.cullFace(o.BACK):Y===AE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):At(o.CULL_FACE),I=Y}function Rt(Y){Y!==W&&(X&&o.lineWidth(Y),W=Y)}function _e(Y,It,dt){Y?(ht(o.POLYGON_OFFSET_FILL),(et!==It||ft!==dt)&&(o.polygonOffset(It,dt),et=It,ft=dt)):At(o.POLYGON_OFFSET_FILL)}function Yt(Y){Y?ht(o.SCISSOR_TEST):At(o.SCISSOR_TEST)}function N(Y){Y===void 0&&(Y=o.TEXTURE0+ct-1),yt!==Y&&(o.activeTexture(Y),yt=Y)}function R(Y,It,dt){dt===void 0&&(yt===null?dt=o.TEXTURE0+ct-1:dt=yt);let vt=St[dt];vt===void 0&&(vt={type:void 0,texture:void 0},St[dt]=vt),(vt.type!==Y||vt.texture!==It)&&(yt!==dt&&(o.activeTexture(dt),yt=dt),o.bindTexture(Y,It||_t[Y]),vt.type=Y,vt.texture=It)}function st(){const Y=St[yt];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{o.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function G(){try{o.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(){try{o.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{o.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qt(){try{o.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(){try{o.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Gt(){try{o.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ne(){try{o.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function se(Y){ve.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),ve.copy(Y))}function Xt(Y){U.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),U.copy(Y))}function ge(Y,It){let dt=g.get(It);dt===void 0&&(dt=new WeakMap,g.set(It,dt));let vt=dt.get(Y);vt===void 0&&(vt=o.getUniformBlockIndex(It,Y.name),dt.set(Y,vt))}function ce(Y,It){const vt=g.get(It).get(Y);p.get(It)!==vt&&(o.uniformBlockBinding(It,vt,Y.__bindingPointIndex),p.set(It,vt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,St={},_={},x=new WeakMap,E=[],M=null,C=!1,S=null,y=null,L=null,O=null,D=null,j=null,B=null,P=new Ce(0,0,0),H=0,b=!1,T=null,I=null,W=null,et=null,ft=null,ve.set(0,0,o.canvas.width,o.canvas.height),U.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:At,bindFramebuffer:Ht,drawBuffers:Ut,useProgram:Ct,setBlending:V,setMaterial:je,setFlipSided:ae,setCullFace:Kt,setLineWidth:Rt,setPolygonOffset:_e,setScissorTest:Yt,activeTexture:N,bindTexture:R,unbindTexture:st,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:Gt,texImage3D:ne,updateUBOMapping:ge,uniformBlockBinding:ce,texStorage2D:Qt,texStorage3D:bt,texSubImage2D:G,texSubImage3D:Mt,compressedTexSubImage2D:Et,compressedTexSubImage3D:wt,scissor:se,viewport:Xt,reset:Be}}function wC(o,e,i,r,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new he,v=new WeakMap;let _;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,R){return E?new OffscreenCanvas(N,R):Du("canvas")}function C(N,R,st){let gt=1;const xt=Yt(N);if((xt.width>st||xt.height>st)&&(gt=st/Math.max(xt.width,xt.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const G=Math.floor(gt*xt.width),Mt=Math.floor(gt*xt.height);_===void 0&&(_=M(G,Mt));const Et=R?M(G,Mt):_;return Et.width=G,Et.height=Mt,Et.getContext("2d").drawImage(N,0,0,G,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+G+"x"+Mt+")."),Et}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(N,R,st,gt,xt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let G=R;if(R===o.RED&&(st===o.FLOAT&&(G=o.R32F),st===o.HALF_FLOAT&&(G=o.R16F),st===o.UNSIGNED_BYTE&&(G=o.R8)),R===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(G=o.R8UI),st===o.UNSIGNED_SHORT&&(G=o.R16UI),st===o.UNSIGNED_INT&&(G=o.R32UI),st===o.BYTE&&(G=o.R8I),st===o.SHORT&&(G=o.R16I),st===o.INT&&(G=o.R32I)),R===o.RG&&(st===o.FLOAT&&(G=o.RG32F),st===o.HALF_FLOAT&&(G=o.RG16F),st===o.UNSIGNED_BYTE&&(G=o.RG8)),R===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(G=o.RG8UI),st===o.UNSIGNED_SHORT&&(G=o.RG16UI),st===o.UNSIGNED_INT&&(G=o.RG32UI),st===o.BYTE&&(G=o.RG8I),st===o.SHORT&&(G=o.RG16I),st===o.INT&&(G=o.RG32I)),R===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(G=o.RGB8UI),st===o.UNSIGNED_SHORT&&(G=o.RGB16UI),st===o.UNSIGNED_INT&&(G=o.RGB32UI),st===o.BYTE&&(G=o.RGB8I),st===o.SHORT&&(G=o.RGB16I),st===o.INT&&(G=o.RGB32I)),R===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(G=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(G=o.RGBA16UI),st===o.UNSIGNED_INT&&(G=o.RGBA32UI),st===o.BYTE&&(G=o.RGBA8I),st===o.SHORT&&(G=o.RGBA16I),st===o.INT&&(G=o.RGBA32I)),R===o.RGB&&st===o.UNSIGNED_INT_5_9_9_9_REV&&(G=o.RGB9_E5),R===o.RGBA){const Mt=xt?Cu:Ne.getTransfer(gt);st===o.FLOAT&&(G=o.RGBA32F),st===o.HALF_FLOAT&&(G=o.RGBA16F),st===o.UNSIGNED_BYTE&&(G=Mt===He?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT_4_4_4_4&&(G=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(G=o.RGB5_A1)}return(G===o.R16F||G===o.R32F||G===o.RG16F||G===o.RG32F||G===o.RGBA16F||G===o.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function D(N,R){let st;return N?R===null||R===Js||R===po?st=o.DEPTH24_STENCIL8:R===Ta?st=o.DEPTH32F_STENCIL8:R===Sl&&(st=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Js||R===po?st=o.DEPTH_COMPONENT24:R===Ta?st=o.DEPTH_COMPONENT32F:R===Sl&&(st=o.DEPTH_COMPONENT16),st}function j(N,R){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==zi&&N.minFilter!==Ki?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function B(N){const R=N.target;R.removeEventListener("dispose",B),H(R),R.isVideoTexture&&v.delete(R)}function P(N){const R=N.target;R.removeEventListener("dispose",P),T(R)}function H(N){const R=r.get(N);if(R.__webglInit===void 0)return;const st=N.source,gt=x.get(st);if(gt){const xt=gt[R.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&b(N),Object.keys(gt).length===0&&x.delete(st)}r.remove(N)}function b(N){const R=r.get(N);o.deleteTexture(R.__webglTexture);const st=N.source,gt=x.get(st);delete gt[R.__cacheKey],h.memory.textures--}function T(N){const R=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(R.__webglFramebuffer[gt]))for(let xt=0;xt<R.__webglFramebuffer[gt].length;xt++)o.deleteFramebuffer(R.__webglFramebuffer[gt][xt]);else o.deleteFramebuffer(R.__webglFramebuffer[gt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[gt])}else{if(Array.isArray(R.__webglFramebuffer))for(let gt=0;gt<R.__webglFramebuffer.length;gt++)o.deleteFramebuffer(R.__webglFramebuffer[gt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let gt=0;gt<R.__webglColorRenderbuffer.length;gt++)R.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[gt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const st=N.textures;for(let gt=0,xt=st.length;gt<xt;gt++){const G=r.get(st[gt]);G.__webglTexture&&(o.deleteTexture(G.__webglTexture),h.memory.textures--),r.remove(st[gt])}r.remove(N)}let I=0;function W(){I=0}function et(){const N=I;return N>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+c.maxTextures),I+=1,N}function ft(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ct(N,R){const st=r.get(N);if(N.isVideoTexture&&Rt(N),N.isRenderTargetTexture===!1&&N.version>0&&st.__version!==N.version){const gt=N.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(st,N,R);return}}i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+R)}function X(N,R){const st=r.get(N);if(N.version>0&&st.__version!==N.version){U(st,N,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+R)}function ot(N,R){const st=r.get(N);if(N.version>0&&st.__version!==N.version){U(st,N,R);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+R)}function J(N,R){const st=r.get(N);if(N.version>0&&st.__version!==N.version){$(st,N,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+R)}const yt={[rp]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},St={[zi]:o.NEAREST,[eT]:o.NEAREST_MIPMAP_NEAREST,[Kc]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[gd]:o.LINEAR_MIPMAP_NEAREST,[Zs]:o.LINEAR_MIPMAP_LINEAR},kt={[sT]:o.NEVER,[fT]:o.ALWAYS,[rT]:o.LESS,[Hx]:o.LEQUAL,[oT]:o.EQUAL,[uT]:o.GEQUAL,[lT]:o.GREATER,[cT]:o.NOTEQUAL};function te(N,R){if(R.type===Ta&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ki||R.magFilter===gd||R.magFilter===Kc||R.magFilter===Zs||R.minFilter===Ki||R.minFilter===gd||R.minFilter===Kc||R.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,yt[R.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,yt[R.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,yt[R.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,St[R.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,kt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===zi||R.minFilter!==Kc&&R.minFilter!==Zs||R.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const st=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,c.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function ve(N,R){let st=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",B));const gt=R.source;let xt=x.get(gt);xt===void 0&&(xt={},x.set(gt,xt));const G=ft(R);if(G!==N.__cacheKey){xt[G]===void 0&&(xt[G]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,st=!0),xt[G].usedTimes++;const Mt=xt[N.__cacheKey];Mt!==void 0&&(xt[N.__cacheKey].usedTimes--,Mt.usedTimes===0&&b(R)),N.__cacheKey=G,N.__webglTexture=xt[G].texture}return st}function U(N,R,st){let gt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(gt=o.TEXTURE_3D);const xt=ve(N,R),G=R.source;i.bindTexture(gt,N.__webglTexture,o.TEXTURE0+st);const Mt=r.get(G);if(G.version!==Mt.__version||xt===!0){i.activeTexture(o.TEXTURE0+st);const Et=Ne.getPrimaries(Ne.workingColorSpace),wt=R.colorSpace===us?null:Ne.getPrimaries(R.colorSpace),Qt=R.colorSpace===us||Et===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let bt=C(R.image,!1,c.maxTextureSize);bt=_e(R,bt);const Gt=f.convert(R.format,R.colorSpace),ne=f.convert(R.type);let se=O(R.internalFormat,Gt,ne,R.colorSpace,R.isVideoTexture);te(gt,R);let Xt;const ge=R.mipmaps,ce=R.isVideoTexture!==!0,Be=Mt.__version===void 0||xt===!0,Y=G.dataReady,It=j(R,bt);if(R.isDepthTexture)se=D(R.format===mo,R.type),Be&&(ce?i.texStorage2D(o.TEXTURE_2D,1,se,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,se,bt.width,bt.height,0,Gt,ne,null));else if(R.isDataTexture)if(ge.length>0){ce&&Be&&i.texStorage2D(o.TEXTURE_2D,It,se,ge[0].width,ge[0].height);for(let dt=0,vt=ge.length;dt<vt;dt++)Xt=ge[dt],ce?Y&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Xt.width,Xt.height,Gt,ne,Xt.data):i.texImage2D(o.TEXTURE_2D,dt,se,Xt.width,Xt.height,0,Gt,ne,Xt.data);R.generateMipmaps=!1}else ce?(Be&&i.texStorage2D(o.TEXTURE_2D,It,se,bt.width,bt.height),Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Gt,ne,bt.data)):i.texImage2D(o.TEXTURE_2D,0,se,bt.width,bt.height,0,Gt,ne,bt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ce&&Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,se,ge[0].width,ge[0].height,bt.depth);for(let dt=0,vt=ge.length;dt<vt;dt++)if(Xt=ge[dt],R.format!==Pi)if(Gt!==null)if(ce){if(Y)if(R.layerUpdates.size>0){const Bt=Zv(Xt.width,Xt.height,R.format,R.type);for(const Ft of R.layerUpdates){const le=Xt.data.subarray(Ft*Bt/Xt.data.BYTES_PER_ELEMENT,(Ft+1)*Bt/Xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,Ft,Xt.width,Xt.height,1,Gt,le)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Xt.width,Xt.height,bt.depth,Gt,Xt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,se,Xt.width,Xt.height,bt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Y&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Xt.width,Xt.height,bt.depth,Gt,ne,Xt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,dt,se,Xt.width,Xt.height,bt.depth,0,Gt,ne,Xt.data)}else{ce&&Be&&i.texStorage2D(o.TEXTURE_2D,It,se,ge[0].width,ge[0].height);for(let dt=0,vt=ge.length;dt<vt;dt++)Xt=ge[dt],R.format!==Pi?Gt!==null?ce?Y&&i.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,Xt.width,Xt.height,Gt,Xt.data):i.compressedTexImage2D(o.TEXTURE_2D,dt,se,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Y&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Xt.width,Xt.height,Gt,ne,Xt.data):i.texImage2D(o.TEXTURE_2D,dt,se,Xt.width,Xt.height,0,Gt,ne,Xt.data)}else if(R.isDataArrayTexture)if(ce){if(Be&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,se,bt.width,bt.height,bt.depth),Y)if(R.layerUpdates.size>0){const dt=Zv(bt.width,bt.height,R.format,R.type);for(const vt of R.layerUpdates){const Bt=bt.data.subarray(vt*dt/bt.data.BYTES_PER_ELEMENT,(vt+1)*dt/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,bt.width,bt.height,1,Gt,ne,Bt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Gt,ne,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,se,bt.width,bt.height,bt.depth,0,Gt,ne,bt.data);else if(R.isData3DTexture)ce?(Be&&i.texStorage3D(o.TEXTURE_3D,It,se,bt.width,bt.height,bt.depth),Y&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Gt,ne,bt.data)):i.texImage3D(o.TEXTURE_3D,0,se,bt.width,bt.height,bt.depth,0,Gt,ne,bt.data);else if(R.isFramebufferTexture){if(Be)if(ce)i.texStorage2D(o.TEXTURE_2D,It,se,bt.width,bt.height);else{let dt=bt.width,vt=bt.height;for(let Bt=0;Bt<It;Bt++)i.texImage2D(o.TEXTURE_2D,Bt,se,dt,vt,0,Gt,ne,null),dt>>=1,vt>>=1}}else if(ge.length>0){if(ce&&Be){const dt=Yt(ge[0]);i.texStorage2D(o.TEXTURE_2D,It,se,dt.width,dt.height)}for(let dt=0,vt=ge.length;dt<vt;dt++)Xt=ge[dt],ce?Y&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Gt,ne,Xt):i.texImage2D(o.TEXTURE_2D,dt,se,Gt,ne,Xt);R.generateMipmaps=!1}else if(ce){if(Be){const dt=Yt(bt);i.texStorage2D(o.TEXTURE_2D,It,se,dt.width,dt.height)}Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,ne,bt)}else i.texImage2D(o.TEXTURE_2D,0,se,Gt,ne,bt);S(R)&&y(gt),Mt.__version=G.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function $(N,R,st){if(R.image.length!==6)return;const gt=ve(N,R),xt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+st);const G=r.get(xt);if(xt.version!==G.__version||gt===!0){i.activeTexture(o.TEXTURE0+st);const Mt=Ne.getPrimaries(Ne.workingColorSpace),Et=R.colorSpace===us?null:Ne.getPrimaries(R.colorSpace),wt=R.colorSpace===us||Mt===Et?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Qt=R.isCompressedTexture||R.image[0].isCompressedTexture,bt=R.image[0]&&R.image[0].isDataTexture,Gt=[];for(let vt=0;vt<6;vt++)!Qt&&!bt?Gt[vt]=C(R.image[vt],!0,c.maxCubemapSize):Gt[vt]=bt?R.image[vt].image:R.image[vt],Gt[vt]=_e(R,Gt[vt]);const ne=Gt[0],se=f.convert(R.format,R.colorSpace),Xt=f.convert(R.type),ge=O(R.internalFormat,se,Xt,R.colorSpace),ce=R.isVideoTexture!==!0,Be=G.__version===void 0||gt===!0,Y=xt.dataReady;let It=j(R,ne);te(o.TEXTURE_CUBE_MAP,R);let dt;if(Qt){ce&&Be&&i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ge,ne.width,ne.height);for(let vt=0;vt<6;vt++){dt=Gt[vt].mipmaps;for(let Bt=0;Bt<dt.length;Bt++){const Ft=dt[Bt];R.format!==Pi?se!==null?ce?Y&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,0,0,Ft.width,Ft.height,se,Ft.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,ge,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,0,0,Ft.width,Ft.height,se,Xt,Ft.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt,ge,Ft.width,Ft.height,0,se,Xt,Ft.data)}}}else{if(dt=R.mipmaps,ce&&Be){dt.length>0&&It++;const vt=Yt(Gt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,It,ge,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(bt){ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Gt[vt].width,Gt[vt].height,se,Xt,Gt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,Gt[vt].width,Gt[vt].height,0,se,Xt,Gt[vt].data);for(let Bt=0;Bt<dt.length;Bt++){const le=dt[Bt].image[vt].image;ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,0,0,le.width,le.height,se,Xt,le.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,ge,le.width,le.height,0,se,Xt,le.data)}}else{ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,se,Xt,Gt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ge,se,Xt,Gt[vt]);for(let Bt=0;Bt<dt.length;Bt++){const Ft=dt[Bt];ce?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,0,0,se,Xt,Ft.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Bt+1,ge,se,Xt,Ft.image[vt])}}}S(R)&&y(o.TEXTURE_CUBE_MAP),G.__version=xt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function _t(N,R,st,gt,xt,G){const Mt=f.convert(st.format,st.colorSpace),Et=f.convert(st.type),wt=O(st.internalFormat,Mt,Et,st.colorSpace),Qt=r.get(R),bt=r.get(st);if(bt.__renderTarget=R,!Qt.__hasExternalTextures){const Gt=Math.max(1,R.width>>G),ne=Math.max(1,R.height>>G);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,G,wt,Gt,ne,R.depth,0,Mt,Et,null):i.texImage2D(xt,G,wt,Gt,ne,0,Mt,Et,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,xt,bt.__webglTexture,0,ae(R)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,xt,bt.__webglTexture,G),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(N,R,st){if(o.bindRenderbuffer(o.RENDERBUFFER,N),R.depthBuffer){const gt=R.depthTexture,xt=gt&&gt.isDepthTexture?gt.type:null,G=D(R.stencilBuffer,xt),Mt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=ae(R);Kt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Et,G,R.width,R.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Et,G,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,G,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,N)}else{const gt=R.textures;for(let xt=0;xt<gt.length;xt++){const G=gt[xt],Mt=f.convert(G.format,G.colorSpace),Et=f.convert(G.type),wt=O(G.internalFormat,Mt,Et,G.colorSpace),Qt=ae(R);st&&Kt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,wt,R.width,R.height):Kt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,wt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,wt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=r.get(R.depthTexture);gt.__renderTarget=R,(!gt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ct(R.depthTexture,0);const xt=gt.__webglTexture,G=ae(R);if(R.depthTexture.format===lo)Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,G):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(R.depthTexture.format===mo)Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,G):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Ht(N){const R=r.get(N),st=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const gt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),gt){const xt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,gt.removeEventListener("dispose",xt)};gt.addEventListener("dispose",xt),R.__depthDisposeCallback=xt}R.__boundDepthTexture=gt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");At(R.__webglFramebuffer,N)}else if(st){R.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[gt]),R.__webglDepthbuffer[gt]===void 0)R.__webglDepthbuffer[gt]=o.createRenderbuffer(),ht(R.__webglDepthbuffer[gt],N,!1);else{const xt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,G=R.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,G),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,G)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),ht(R.__webglDepthbuffer,N,!1);else{const gt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,xt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(N,R,st){const gt=r.get(N);R!==void 0&&_t(gt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&Ht(N)}function Ct(N){const R=N.texture,st=r.get(N),gt=r.get(R);N.addEventListener("dispose",P);const xt=N.textures,G=N.isWebGLCubeRenderTarget===!0,Mt=xt.length>1;if(Mt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=R.version,h.memory.textures++),G){st.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer[Et]=[];for(let wt=0;wt<R.mipmaps.length;wt++)st.__webglFramebuffer[Et][wt]=o.createFramebuffer()}else st.__webglFramebuffer[Et]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){st.__webglFramebuffer=[];for(let Et=0;Et<R.mipmaps.length;Et++)st.__webglFramebuffer[Et]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(Mt)for(let Et=0,wt=xt.length;Et<wt;Et++){const Qt=r.get(xt[Et]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Kt(N)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Et=0;Et<xt.length;Et++){const wt=xt[Et];st.__webglColorRenderbuffer[Et]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[Et]);const Qt=f.convert(wt.format,wt.colorSpace),bt=f.convert(wt.type),Gt=O(wt.internalFormat,Qt,bt,wt.colorSpace,N.isXRRenderTarget===!0),ne=ae(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Gt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Et,o.RENDERBUFFER,st.__webglColorRenderbuffer[Et])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(st.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(G){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),te(o.TEXTURE_CUBE_MAP,R);for(let Et=0;Et<6;Et++)if(R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)_t(st.__webglFramebuffer[Et][wt],N,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,wt);else _t(st.__webglFramebuffer[Et],N,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);S(R)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Mt){for(let Et=0,wt=xt.length;Et<wt;Et++){const Qt=xt[Et],bt=r.get(Qt);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),te(o.TEXTURE_2D,Qt),_t(st.__webglFramebuffer,N,Qt,o.COLOR_ATTACHMENT0+Et,o.TEXTURE_2D,0),S(Qt)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Et=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Et=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Et,gt.__webglTexture),te(Et,R),R.mipmaps&&R.mipmaps.length>0)for(let wt=0;wt<R.mipmaps.length;wt++)_t(st.__webglFramebuffer[wt],N,R,o.COLOR_ATTACHMENT0,Et,wt);else _t(st.__webglFramebuffer,N,R,o.COLOR_ATTACHMENT0,Et,0);S(R)&&y(Et),i.unbindTexture()}N.depthBuffer&&Ht(N)}function Pt(N){const R=N.textures;for(let st=0,gt=R.length;st<gt;st++){const xt=R[st];if(S(xt)){const G=L(N),Mt=r.get(xt).__webglTexture;i.bindTexture(G,Mt),y(G),i.unbindTexture()}}}const ee=[],V=[];function je(N){if(N.samples>0){if(Kt(N)===!1){const R=N.textures,st=N.width,gt=N.height;let xt=o.COLOR_BUFFER_BIT;const G=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=r.get(N),Et=R.length>1;if(Et)for(let wt=0;wt<R.length;wt++)i.bindFramebuffer(o.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Mt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let wt=0;wt<R.length;wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Et){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);const Qt=r.get(R[wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Qt,0)}o.blitFramebuffer(0,0,st,gt,0,0,st,gt,xt,o.NEAREST),p===!0&&(ee.length=0,V.length=0,ee.push(o.COLOR_ATTACHMENT0+wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ee.push(G),V.push(G),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ee))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Et)for(let wt=0;wt<R.length;wt++){i.bindFramebuffer(o.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);const Qt=r.get(R[wt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Mt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,Qt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const R=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function ae(N){return Math.min(c.maxSamples,N.samples)}function Kt(N){const R=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Rt(N){const R=h.render.frame;v.get(N)!==R&&(v.set(N,R),N.update())}function _e(N,R){const st=N.colorSpace,gt=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||st!==_o&&st!==us&&(Ne.getTransfer(st)===He?(gt!==Pi||xt!==Ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),R}function Yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(g.width=N.naturalWidth||N.width,g.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(g.width=N.displayWidth,g.height=N.displayHeight):(g.width=N.width,g.height=N.height),g}this.allocateTextureUnit=et,this.resetTextureUnits=W,this.setTexture2D=ct,this.setTexture2DArray=X,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=Ut,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Kt}function DC(o,e){function i(r,c=us){let f;const h=Ne.getTransfer(c);if(r===Ra)return o.UNSIGNED_BYTE;if(r===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Ux)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===wx)return o.BYTE;if(r===Dx)return o.SHORT;if(r===Sl)return o.UNSIGNED_SHORT;if(r===Fp)return o.INT;if(r===Js)return o.UNSIGNED_INT;if(r===Ta)return o.FLOAT;if(r===El)return o.HALF_FLOAT;if(r===Nx)return o.ALPHA;if(r===Lx)return o.RGB;if(r===Pi)return o.RGBA;if(r===Ox)return o.LUMINANCE;if(r===Px)return o.LUMINANCE_ALPHA;if(r===lo)return o.DEPTH_COMPONENT;if(r===mo)return o.DEPTH_STENCIL;if(r===zx)return o.RED;if(r===Vp)return o.RED_INTEGER;if(r===Ix)return o.RG;if(r===kp)return o.RG_INTEGER;if(r===Xp)return o.RGBA_INTEGER;if(r===Su||r===Mu||r===Eu||r===Tu)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Su)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Su)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Eu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lp||r===cp||r===up||r===fp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===up)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hp||r===dp||r===pp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===hp||r===dp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mp||r===_p||r===gp||r===vp||r===xp||r===yp||r===Sp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_p)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===xp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Sp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ep)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===bu||r===wp||r===Dp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===bu)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bx||r===Up||r===Np||r===Lp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===bu)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Up)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Np)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===po?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const UC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NC=`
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

}`;class LC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const c=new Yn,f=e.properties.get(c);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new ps({vertexShader:UC,fragmentShader:NC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new jn(new Qs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class OC extends nr{constructor(e,i){super();const r=this;let c=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,_=null,x=null,E=null,M=null;const C=new LC,S=i.getContextAttributes();let y=null,L=null;const O=[],D=[],j=new he;let B=null;const P=new Ei;P.viewport=new sn;const H=new Ei;H.viewport=new sn;const b=[P,H],T=new $T;let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let $=O[U];return $===void 0&&($=new Bd,O[U]=$),$.getTargetRaySpace()},this.getControllerGrip=function(U){let $=O[U];return $===void 0&&($=new Bd,O[U]=$),$.getGripSpace()},this.getHand=function(U){let $=O[U];return $===void 0&&($=new Bd,O[U]=$),$.getHandSpace()};function et(U){const $=D.indexOf(U.inputSource);if($===-1)return;const _t=O[$];_t!==void 0&&(_t.update(U.inputSource,U.frame,g||h),_t.dispatchEvent({type:U.type,data:U.inputSource}))}function ft(){c.removeEventListener("select",et),c.removeEventListener("selectstart",et),c.removeEventListener("selectend",et),c.removeEventListener("squeeze",et),c.removeEventListener("squeezestart",et),c.removeEventListener("squeezeend",et),c.removeEventListener("end",ft),c.removeEventListener("inputsourceschange",ct);for(let U=0;U<O.length;U++){const $=D[U];$!==null&&(D[U]=null,O[U].disconnect($))}I=null,W=null,C.reset(),e.setRenderTarget(y),E=null,x=null,_=null,c=null,L=null,ve.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(j.width,j.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){f=U,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(U){g=U},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return _},this.getFrame=function(){return M},this.getSession=function(){return c},this.setSession=async function(U){if(c=U,c!==null){if(y=e.getRenderTarget(),c.addEventListener("select",et),c.addEventListener("selectstart",et),c.addEventListener("selectend",et),c.addEventListener("squeeze",et),c.addEventListener("squeezestart",et),c.addEventListener("squeezeend",et),c.addEventListener("end",ft),c.addEventListener("inputsourceschange",ct),S.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,ht=null,At=null;S.depth&&(At=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=S.stencil?mo:lo,ht=S.stencil?po:Js);const Ht={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:f};_=new XRWebGLBinding(c,i),x=_.createProjectionLayer(Ht),c.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new $s(x.textureWidth,x.textureHeight,{format:Pi,type:Ra,depthTexture:new Kx(x.textureWidth,x.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(c,i,_t),c.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new $s(E.framebufferWidth,E.framebufferHeight,{format:Pi,type:Ra,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await c.requestReferenceSpace(d),ve.setContext(c),ve.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function ct(U){for(let $=0;$<U.removed.length;$++){const _t=U.removed[$],ht=D.indexOf(_t);ht>=0&&(D[ht]=null,O[ht].disconnect(_t))}for(let $=0;$<U.added.length;$++){const _t=U.added[$];let ht=D.indexOf(_t);if(ht===-1){for(let Ht=0;Ht<O.length;Ht++)if(Ht>=D.length){D.push(_t),ht=Ht;break}else if(D[Ht]===null){D[Ht]=_t,ht=Ht;break}if(ht===-1)break}const At=O[ht];At&&At.connect(_t)}}const X=new at,ot=new at;function J(U,$,_t){X.setFromMatrixPosition($.matrixWorld),ot.setFromMatrixPosition(_t.matrixWorld);const ht=X.distanceTo(ot),At=$.projectionMatrix.elements,Ht=_t.projectionMatrix.elements,Ut=At[14]/(At[10]-1),Ct=At[14]/(At[10]+1),Pt=(At[9]+1)/At[5],ee=(At[9]-1)/At[5],V=(At[8]-1)/At[0],je=(Ht[8]+1)/Ht[0],ae=Ut*V,Kt=Ut*je,Rt=ht/(-V+je),_e=Rt*-V;if($.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(_e),U.translateZ(Rt),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),At[10]===-1)U.projectionMatrix.copy($.projectionMatrix),U.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Yt=Ut+Rt,N=Ct+Rt,R=ae-_e,st=Kt+(ht-_e),gt=Pt*Ct/N*Yt,xt=ee*Ct/N*Yt;U.projectionMatrix.makePerspective(R,st,gt,xt,Yt,N),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function yt(U,$){$===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices($.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(c===null)return;let $=U.near,_t=U.far;C.texture!==null&&(C.depthNear>0&&($=C.depthNear),C.depthFar>0&&(_t=C.depthFar)),T.near=H.near=P.near=$,T.far=H.far=P.far=_t,(I!==T.near||W!==T.far)&&(c.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,W=T.far),P.layers.mask=U.layers.mask|2,H.layers.mask=U.layers.mask|4,T.layers.mask=P.layers.mask|H.layers.mask;const ht=U.parent,At=T.cameras;yt(T,ht);for(let Ht=0;Ht<At.length;Ht++)yt(At[Ht],ht);At.length===2?J(T,P,H):T.projectionMatrix.copy(P.projectionMatrix),St(U,T,ht)};function St(U,$,_t){_t===null?U.matrix.copy($.matrixWorld):(U.matrix.copy(_t.matrixWorld),U.matrix.invert(),U.matrix.multiply($.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy($.projectionMatrix),U.projectionMatrixInverse.copy($.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Op*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(U){p=U,x!==null&&(x.fixedFoveation=U),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=U)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(T)};let kt=null;function te(U,$){if(v=$.getViewerPose(g||h),M=$,v!==null){const _t=v.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let ht=!1;_t.length!==T.cameras.length&&(T.cameras.length=0,ht=!0);for(let Ut=0;Ut<_t.length;Ut++){const Ct=_t[Ut];let Pt=null;if(E!==null)Pt=E.getViewport(Ct);else{const V=_.getViewSubImage(x,Ct);Pt=V.viewport,Ut===0&&(e.setRenderTargetTextures(L,V.colorTexture,x.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(L))}let ee=b[Ut];ee===void 0&&(ee=new Ei,ee.layers.enable(Ut),ee.viewport=new sn,b[Ut]=ee),ee.matrix.fromArray(Ct.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ct.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Ut===0&&(T.matrix.copy(ee.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ht===!0&&T.cameras.push(ee)}const At=c.enabledFeatures;if(At&&At.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&_){const Ut=_.getDepthInformation(_t[0]);Ut&&Ut.isValid&&Ut.texture&&C.init(e,Ut,c.renderState)}}for(let _t=0;_t<O.length;_t++){const ht=D[_t],At=O[_t];ht!==null&&At!==void 0&&At.update(ht,$,g||h)}kt&&kt(U,$),$.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:$}),M=null}const ve=new $x;ve.setAnimationLoop(te),this.setAnimationLoop=function(U){kt=U},this.dispose=function(){}}}const ks=new Ji,PC=new en;function zC(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,qx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function c(S,y,L,O,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),_(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&E(S,y,D)):y.isMeshMatcapMaterial?(f(S,y),M(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),C(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,L,O):y.isSpriteMaterial?g(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ti&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ti&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const L=e.get(y),O=L.envMap,D=L.envMapRotation;O&&(S.envMap.value=O,ks.copy(D),ks.x*=-1,ks.y*=-1,ks.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),S.envMapRotation.value.setFromMatrix4(PC.makeRotationFromEuler(ks)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,L,O){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*L,S.scale.value=O*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function _(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function E(S,y,L){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ti&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function C(S,y){const L=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function IC(o,e,i,r){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,O){const D=O.program;r.uniformBlockBinding(L,D)}function g(L,O){let D=c[L.id];D===void 0&&(M(L),D=v(L),c[L.id]=D,L.addEventListener("dispose",S));const j=O.program;r.updateUBOMapping(L,j);const B=e.render.frame;f[L.id]!==B&&(x(L),f[L.id]=B)}function v(L){const O=_();L.__bindingPointIndex=O;const D=o.createBuffer(),j=L.__size,B=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,j,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,D),D}function _(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const O=c[L.id],D=L.uniforms,j=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let B=0,P=D.length;B<P;B++){const H=Array.isArray(D[B])?D[B]:[D[B]];for(let b=0,T=H.length;b<T;b++){const I=H[b];if(E(I,B,b,j)===!0){const W=I.__offset,et=Array.isArray(I.value)?I.value:[I.value];let ft=0;for(let ct=0;ct<et.length;ct++){const X=et[ct],ot=C(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,W+ft,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,ft),ft+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(L,O,D,j){const B=L.value,P=O+"_"+D;if(j[P]===void 0)return typeof B=="number"||typeof B=="boolean"?j[P]=B:j[P]=B.clone(),!0;{const H=j[P];if(typeof B=="number"||typeof B=="boolean"){if(H!==B)return j[P]=B,!0}else if(H.equals(B)===!1)return H.copy(B),!0}return!1}function M(L){const O=L.uniforms;let D=0;const j=16;for(let P=0,H=O.length;P<H;P++){const b=Array.isArray(O[P])?O[P]:[O[P]];for(let T=0,I=b.length;T<I;T++){const W=b[T],et=Array.isArray(W.value)?W.value:[W.value];for(let ft=0,ct=et.length;ft<ct;ft++){const X=et[ft],ot=C(X),J=D%j,yt=J%ot.boundary,St=J+yt;D+=yt,St!==0&&j-St<ot.storage&&(D+=j-St),W.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=D,D+=ot.storage}}}const B=D%j;return B>0&&(D+=j-B),L.__size=D,L.__cache={},this}function C(L){const O={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(O.boundary=4,O.storage=4):L.isVector2?(O.boundary=8,O.storage=8):L.isVector3||L.isColor?(O.boundary=16,O.storage=12):L.isVector4?(O.boundary=16,O.storage=16):L.isMatrix3?(O.boundary=48,O.storage=48):L.isMatrix4?(O.boundary=64,O.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),O}function S(L){const O=L.target;O.removeEventListener("dispose",S);const D=h.indexOf(O.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(c[O.id]),delete c[O.id],delete f[O.id]}function y(){for(const L in c)o.deleteBuffer(c[L]);h=[],c={},f={}}return{bind:p,update:g,dispose:y}}class BC{constructor(e={}){const{canvas:i=pT(),context:r=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=h;const M=new Uint32Array(4),C=new Int32Array(4);let S=null,y=null;const L=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mi,this.toneMapping=hs,this.toneMappingExposure=1;const D=this;let j=!1,B=0,P=0,H=null,b=-1,T=null;const I=new sn,W=new sn;let et=null;const ft=new Ce(0);let ct=0,X=i.width,ot=i.height,J=1,yt=null,St=null;const kt=new sn(0,0,X,ot),te=new sn(0,0,X,ot);let ve=!1;const U=new qp;let $=!1,_t=!1;this.transmissionResolutionScale=1;const ht=new en,At=new en,Ht=new at,Ut=new sn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function ee(){return H===null?J:1}let V=r;function je(w,Q){return i.getContext(w,Q)}try{const w={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Bp}`),i.addEventListener("webglcontextlost",vt,!1),i.addEventListener("webglcontextrestored",Bt,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),V===null){const Q="webgl2";if(V=je(Q,w),V===null)throw je(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ae,Kt,Rt,_e,Yt,N,R,st,gt,xt,G,Mt,Et,wt,Qt,bt,Gt,ne,se,Xt,ge,ce,Be,Y;function It(){ae=new WA(V),ae.init(),ce=new DC(V,ae),Kt=new GA(V,ae,e,ce),Rt=new CC(V,ae),Kt.reverseDepthBuffer&&x&&Rt.buffers.depth.setReversed(!0),_e=new QA(V),Yt=new mC,N=new wC(V,ae,Rt,Yt,Kt,ce,_e),R=new kA(D),st=new qA(D),gt=new ib(V),Be=new FA(V,gt),xt=new ZA(V,gt,_e,Be),G=new $A(V,xt,gt,_e),se=new JA(V,Kt,N),bt=new VA(Yt),Mt=new pC(D,R,st,ae,Kt,Be,bt),Et=new zC(D,Yt),wt=new gC,Qt=new EC(ae),ne=new BA(D,R,st,Rt,G,E,p),Gt=new AC(D,G,Kt),Y=new IC(V,_e,Kt,Rt),Xt=new HA(V,ae,_e),ge=new KA(V,ae,_e),_e.programs=Mt.programs,D.capabilities=Kt,D.extensions=ae,D.properties=Yt,D.renderLists=wt,D.shadowMap=Gt,D.state=Rt,D.info=_e}It();const dt=new OC(D,V);this.xr=dt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(X,ot,!1))},this.getSize=function(w){return w.set(X,ot)},this.setSize=function(w,Q,lt=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,ot=Q,i.width=Math.floor(w*J),i.height=Math.floor(Q*J),lt===!0&&(i.style.width=w+"px",i.style.height=Q+"px"),this.setViewport(0,0,w,Q)},this.getDrawingBufferSize=function(w){return w.set(X*J,ot*J).floor()},this.setDrawingBufferSize=function(w,Q,lt){X=w,ot=Q,J=lt,i.width=Math.floor(w*lt),i.height=Math.floor(Q*lt),this.setViewport(0,0,w,Q)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(kt)},this.setViewport=function(w,Q,lt,ut){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,Q,lt,ut),Rt.viewport(I.copy(kt).multiplyScalar(J).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,Q,lt,ut){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,Q,lt,ut),Rt.scissor(W.copy(te).multiplyScalar(J).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(w){Rt.setScissorTest(ve=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(w=!0,Q=!0,lt=!0){let ut=0;if(w){let tt=!1;if(H!==null){const Tt=H.texture.format;tt=Tt===Xp||Tt===kp||Tt===Vp}if(tt){const Tt=H.texture.type,Nt=Tt===Ra||Tt===Js||Tt===Sl||Tt===po||Tt===Hp||Tt===Gp,Dt=ne.getClearColor(),Ot=ne.getClearAlpha(),$t=Dt.r,re=Dt.g,Jt=Dt.b;Nt?(M[0]=$t,M[1]=re,M[2]=Jt,M[3]=Ot,V.clearBufferuiv(V.COLOR,0,M)):(C[0]=$t,C[1]=re,C[2]=Jt,C[3]=Ot,V.clearBufferiv(V.COLOR,0,C))}else ut|=V.COLOR_BUFFER_BIT}Q&&(ut|=V.DEPTH_BUFFER_BIT),lt&&(ut|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",vt,!1),i.removeEventListener("webglcontextrestored",Bt,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),ne.dispose(),wt.dispose(),Qt.dispose(),Yt.dispose(),R.dispose(),st.dispose(),G.dispose(),Be.dispose(),Y.dispose(),Mt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",On),dt.removeEventListener("sessionend",Al),$i.stop()};function vt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const w=_e.autoReset,Q=Gt.enabled,lt=Gt.autoUpdate,ut=Gt.needsUpdate,tt=Gt.type;It(),_e.autoReset=w,Gt.enabled=Q,Gt.autoUpdate=lt,Gt.needsUpdate=ut,Gt.type=tt}function Ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function le(w){const Q=w.target;Q.removeEventListener("dispose",le),Qe(Q)}function Qe(w){vn(w),Yt.remove(w)}function vn(w){const Q=Yt.get(w).programs;Q!==void 0&&(Q.forEach(function(lt){Mt.releaseProgram(lt)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Q,lt,ut,tt,Tt){Q===null&&(Q=Ct);const Nt=tt.isMesh&&tt.matrixWorld.determinant()<0,Dt=Bu(w,Q,lt,ut,tt);Rt.setMaterial(ut,Nt);let Ot=lt.index,$t=1;if(ut.wireframe===!0){if(Ot=xt.getWireframeAttribute(lt),Ot===void 0)return;$t=2}const re=lt.drawRange,Jt=lt.attributes.position;let Re=re.start*$t,De=(re.start+re.count)*$t;Tt!==null&&(Re=Math.max(Re,Tt.start*$t),De=Math.min(De,(Tt.start+Tt.count)*$t)),Ot!==null?(Re=Math.max(Re,0),De=Math.min(De,Ot.count)):Jt!=null&&(Re=Math.max(Re,0),De=Math.min(De,Jt.count));const Ye=De-Re;if(Ye<0||Ye===1/0)return;Be.setup(tt,ut,Dt,lt,Ot);let Ve,xe=Xt;if(Ot!==null&&(Ve=gt.get(Ot),xe=ge,xe.setIndex(Ve)),tt.isMesh)ut.wireframe===!0?(Rt.setLineWidth(ut.wireframeLinewidth*ee()),xe.setMode(V.LINES)):xe.setMode(V.TRIANGLES);else if(tt.isLine){let qt=ut.linewidth;qt===void 0&&(qt=1),Rt.setLineWidth(qt*ee()),tt.isLineSegments?xe.setMode(V.LINES):tt.isLineLoop?xe.setMode(V.LINE_LOOP):xe.setMode(V.LINE_STRIP)}else tt.isPoints?xe.setMode(V.POINTS):tt.isSprite&&xe.setMode(V.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))xe.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const qt=tt._multiDrawStarts,Je=tt._multiDrawCounts,Ee=tt._multiDrawCount,yn=Ot?gt.get(Ot).bytesPerElement:1,Ke=Yt.get(ut).currentProgram.getUniforms();for(let Pn=0;Pn<Ee;Pn++)Ke.setValue(V,"_gl_DrawID",Pn),xe.render(qt[Pn]/yn,Je[Pn])}else if(tt.isInstancedMesh)xe.renderInstances(Re,Ye,tt.count);else if(lt.isInstancedBufferGeometry){const qt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Je=Math.min(lt.instanceCount,qt);xe.renderInstances(Re,Ye,Je)}else xe.render(Re,Ye)};function Ae(w,Q,lt){w.transparent===!0&&w.side===Ea&&w.forceSinglePass===!1?(w.side=ti,w.needsUpdate=!0,ea(w,Q,lt),w.side=ds,w.needsUpdate=!0,ea(w,Q,lt),w.side=Ea):ea(w,Q,lt)}this.compile=function(w,Q,lt=null){lt===null&&(lt=w),y=Qt.get(lt),y.init(Q),O.push(y),lt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),w!==lt&&w.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ut=new Set;return w.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Tt=tt.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){const Dt=Tt[Nt];Ae(Dt,lt,tt),ut.add(Dt)}else Ae(Tt,lt,tt),ut.add(Tt)}),y=O.pop(),ut},this.compileAsync=function(w,Q,lt=null){const ut=this.compile(w,Q,lt);return new Promise(tt=>{function Tt(){if(ut.forEach(function(Nt){Yt.get(Nt).currentProgram.isReady()&&ut.delete(Nt)}),ut.size===0){tt(w);return}setTimeout(Tt,10)}ae.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ze=null;function xn(w){Ze&&Ze(w)}function On(){$i.stop()}function Al(){$i.start()}const $i=new $x;$i.setAnimationLoop(xn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(w){Ze=w,dt.setAnimationLoop(w),w===null?$i.stop():$i.start()},dt.addEventListener("sessionstart",On),dt.addEventListener("sessionend",Al),this.render=function(w,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Q),Q=dt.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,Q,H),y=Qt.get(w,O.length),y.init(Q),O.push(y),At.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U.setFromProjectionMatrix(At),_t=this.localClippingEnabled,$=bt.init(this.clippingPlanes,_t),S=wt.get(w,L.length),S.init(),L.push(S),dt.enabled===!0&&dt.isPresenting===!0){const Tt=D.xr.getDepthSensingMesh();Tt!==null&&yo(Tt,Q,-1/0,D.sortObjects)}yo(w,Q,0,D.sortObjects),S.finish(),D.sortObjects===!0&&S.sort(yt,St),Pt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Pt&&ne.addToRenderList(S,w),this.info.render.frame++,$===!0&&bt.beginShadows();const lt=y.state.shadowsArray;Gt.render(lt,w,Q),$===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=S.opaque,tt=S.transmissive;if(y.setupLights(),Q.isArrayCamera){const Tt=Q.cameras;if(tt.length>0)for(let Nt=0,Dt=Tt.length;Nt<Dt;Nt++){const Ot=Tt[Nt];_s(ut,tt,w,Ot)}Pt&&ne.render(w);for(let Nt=0,Dt=Tt.length;Nt<Dt;Nt++){const Ot=Tt[Nt];ms(S,w,Ot,Ot.viewport)}}else tt.length>0&&_s(ut,tt,w,Q),Pt&&ne.render(w),ms(S,w,Q);H!==null&&P===0&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H)),w.isScene===!0&&w.onAfterRender(D,w,Q),Be.resetDefaultState(),b=-1,T=null,O.pop(),O.length>0?(y=O[O.length-1],$===!0&&bt.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function yo(w,Q,lt,ut){if(w.visible===!1)return;if(w.layers.test(Q.layers)){if(w.isGroup)lt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Q);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||U.intersectsSprite(w)){ut&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);const Nt=G.update(w),Dt=w.material;Dt.visible&&S.push(w,Nt,Dt,lt,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||U.intersectsObject(w))){const Nt=G.update(w),Dt=w.material;if(ut&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ut.copy(Nt.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(Dt)){const Ot=Nt.groups;for(let $t=0,re=Ot.length;$t<re;$t++){const Jt=Ot[$t],Re=Dt[Jt.materialIndex];Re&&Re.visible&&S.push(w,Nt,Re,lt,Ut.z,Jt)}}else Dt.visible&&S.push(w,Nt,Dt,lt,Ut.z,null)}}const Tt=w.children;for(let Nt=0,Dt=Tt.length;Nt<Dt;Nt++)yo(Tt[Nt],Q,lt,ut)}function ms(w,Q,lt,ut){const tt=w.opaque,Tt=w.transmissive,Nt=w.transparent;y.setupLightsView(lt),$===!0&&bt.setGlobalState(D.clippingPlanes,lt),ut&&Rt.viewport(I.copy(ut)),tt.length>0&&ta(tt,Q,lt),Tt.length>0&&ta(Tt,Q,lt),Nt.length>0&&ta(Nt,Q,lt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function _s(w,Q,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ut.id]===void 0&&(y.state.transmissionRenderTarget[ut.id]=new $s(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?El:Ra,minFilter:Zs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const Tt=y.state.transmissionRenderTarget[ut.id],Nt=ut.viewport||I;Tt.setSize(Nt.z*D.transmissionResolutionScale,Nt.w*D.transmissionResolutionScale);const Dt=D.getRenderTarget();D.setRenderTarget(Tt),D.getClearColor(ft),ct=D.getClearAlpha(),ct<1&&D.setClearColor(16777215,.5),D.clear(),Pt&&ne.render(lt);const Ot=D.toneMapping;D.toneMapping=hs;const $t=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),y.setupLightsView(ut),$===!0&&bt.setGlobalState(D.clippingPlanes,ut),ta(w,lt,ut),N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Jt=0,Re=Q.length;Jt<Re;Jt++){const De=Q[Jt],Ye=De.object,Ve=De.geometry,xe=De.material,qt=De.group;if(xe.side===Ea&&Ye.layers.test(ut.layers)){const Je=xe.side;xe.side=ti,xe.needsUpdate=!0,Ii(Ye,lt,ut,Ve,xe,qt),xe.side=Je,xe.needsUpdate=!0,re=!0}}re===!0&&(N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt))}D.setRenderTarget(Dt),D.setClearColor(ft,ct),$t!==void 0&&(ut.viewport=$t),D.toneMapping=Ot}function ta(w,Q,lt){const ut=Q.isScene===!0?Q.overrideMaterial:null;for(let tt=0,Tt=w.length;tt<Tt;tt++){const Nt=w[tt],Dt=Nt.object,Ot=Nt.geometry,$t=ut===null?Nt.material:ut,re=Nt.group;Dt.layers.test(lt.layers)&&Ii(Dt,Q,lt,Ot,$t,re)}}function Ii(w,Q,lt,ut,tt,Tt){w.onBeforeRender(D,Q,lt,ut,tt,Tt),w.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),tt.onBeforeRender(D,Q,lt,ut,w,Tt),tt.transparent===!0&&tt.side===Ea&&tt.forceSinglePass===!1?(tt.side=ti,tt.needsUpdate=!0,D.renderBufferDirect(lt,Q,ut,tt,w,Tt),tt.side=ds,tt.needsUpdate=!0,D.renderBufferDirect(lt,Q,ut,tt,w,Tt),tt.side=Ea):D.renderBufferDirect(lt,Q,ut,tt,w,Tt),w.onAfterRender(D,Q,lt,ut,tt,Tt)}function ea(w,Q,lt){Q.isScene!==!0&&(Q=Ct);const ut=Yt.get(w),tt=y.state.lights,Tt=y.state.shadowsArray,Nt=tt.state.version,Dt=Mt.getParameters(w,tt.state,Tt,Q,lt),Ot=Mt.getProgramCacheKey(Dt);let $t=ut.programs;ut.environment=w.isMeshStandardMaterial?Q.environment:null,ut.fog=Q.fog,ut.envMap=(w.isMeshStandardMaterial?st:R).get(w.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&w.envMap===null?Q.environmentRotation:w.envMapRotation,$t===void 0&&(w.addEventListener("dispose",le),$t=new Map,ut.programs=$t);let re=$t.get(Ot);if(re!==void 0){if(ut.currentProgram===re&&ut.lightsStateVersion===Nt)return So(w,Dt),re}else Dt.uniforms=Mt.getUniforms(w),w.onBeforeCompile(Dt,D),re=Mt.acquireProgram(Dt,Ot),$t.set(Ot,re),ut.uniforms=Dt.uniforms;const Jt=ut.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Jt.clippingPlanes=bt.uniform),So(w,Dt),ut.needsLights=Mo(w),ut.lightsStateVersion=Nt,ut.needsLights&&(Jt.ambientLightColor.value=tt.state.ambient,Jt.lightProbe.value=tt.state.probe,Jt.directionalLights.value=tt.state.directional,Jt.directionalLightShadows.value=tt.state.directionalShadow,Jt.spotLights.value=tt.state.spot,Jt.spotLightShadows.value=tt.state.spotShadow,Jt.rectAreaLights.value=tt.state.rectArea,Jt.ltc_1.value=tt.state.rectAreaLTC1,Jt.ltc_2.value=tt.state.rectAreaLTC2,Jt.pointLights.value=tt.state.point,Jt.pointLightShadows.value=tt.state.pointShadow,Jt.hemisphereLights.value=tt.state.hemi,Jt.directionalShadowMap.value=tt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Jt.spotShadowMap.value=tt.state.spotShadowMap,Jt.spotLightMatrix.value=tt.state.spotLightMatrix,Jt.spotLightMap.value=tt.state.spotLightMap,Jt.pointShadowMap.value=tt.state.pointShadowMap,Jt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ut.currentProgram=re,ut.uniformsList=null,re}function wa(w){if(w.uniformsList===null){const Q=w.currentProgram.getUniforms();w.uniformsList=Ru.seqWithValue(Q.seq,w.uniforms)}return w.uniformsList}function So(w,Q){const lt=Yt.get(w);lt.outputColorSpace=Q.outputColorSpace,lt.batching=Q.batching,lt.batchingColor=Q.batchingColor,lt.instancing=Q.instancing,lt.instancingColor=Q.instancingColor,lt.instancingMorph=Q.instancingMorph,lt.skinning=Q.skinning,lt.morphTargets=Q.morphTargets,lt.morphNormals=Q.morphNormals,lt.morphColors=Q.morphColors,lt.morphTargetsCount=Q.morphTargetsCount,lt.numClippingPlanes=Q.numClippingPlanes,lt.numIntersection=Q.numClipIntersection,lt.vertexAlphas=Q.vertexAlphas,lt.vertexTangents=Q.vertexTangents,lt.toneMapping=Q.toneMapping}function Bu(w,Q,lt,ut,tt){Q.isScene!==!0&&(Q=Ct),N.resetTextureUnits();const Tt=Q.fog,Nt=ut.isMeshStandardMaterial?Q.environment:null,Dt=H===null?D.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_o,Ot=(ut.isMeshStandardMaterial?st:R).get(ut.envMap||Nt),$t=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,re=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Jt=!!lt.morphAttributes.position,Re=!!lt.morphAttributes.normal,De=!!lt.morphAttributes.color;let Ye=hs;ut.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ye=D.toneMapping);const Ve=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,xe=Ve!==void 0?Ve.length:0,qt=Yt.get(ut),Je=y.state.lights;if($===!0&&(_t===!0||w!==T)){const bn=w===T&&ut.id===b;bt.setState(ut,w,bn)}let Ee=!1;ut.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Je.state.version||qt.outputColorSpace!==Dt||tt.isBatchedMesh&&qt.batching===!1||!tt.isBatchedMesh&&qt.batching===!0||tt.isBatchedMesh&&qt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&qt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&qt.instancing===!1||!tt.isInstancedMesh&&qt.instancing===!0||tt.isSkinnedMesh&&qt.skinning===!1||!tt.isSkinnedMesh&&qt.skinning===!0||tt.isInstancedMesh&&qt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&qt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&qt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&qt.instancingMorph===!1&&tt.morphTexture!==null||qt.envMap!==Ot||ut.fog===!0&&qt.fog!==Tt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==bt.numPlanes||qt.numIntersection!==bt.numIntersection)||qt.vertexAlphas!==$t||qt.vertexTangents!==re||qt.morphTargets!==Jt||qt.morphNormals!==Re||qt.morphColors!==De||qt.toneMapping!==Ye||qt.morphTargetsCount!==xe)&&(Ee=!0):(Ee=!0,qt.__version=ut.version);let yn=qt.currentProgram;Ee===!0&&(yn=ea(ut,Q,tt));let Ke=!1,Pn=!1,Da=!1;const ke=yn.getUniforms(),on=qt.uniforms;if(Rt.useProgram(yn.program)&&(Ke=!0,Pn=!0,Da=!0),ut.id!==b&&(b=ut.id,Pn=!0),Ke||T!==w){Rt.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),_T(ht),gT(ht),ke.setValue(V,"projectionMatrix",ht)):ke.setValue(V,"projectionMatrix",w.projectionMatrix),ke.setValue(V,"viewMatrix",w.matrixWorldInverse);const An=ke.map.cameraPosition;An!==void 0&&An.setValue(V,Ht.setFromMatrixPosition(w.matrixWorld)),Kt.logarithmicDepthBuffer&&ke.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&ke.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),T!==w&&(T=w,Pn=!0,Da=!0)}if(tt.isSkinnedMesh){ke.setOptional(V,tt,"bindMatrix"),ke.setOptional(V,tt,"bindMatrixInverse");const bn=tt.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),ke.setValue(V,"boneTexture",bn.boneTexture,N))}tt.isBatchedMesh&&(ke.setOptional(V,tt,"batchingTexture"),ke.setValue(V,"batchingTexture",tt._matricesTexture,N),ke.setOptional(V,tt,"batchingIdTexture"),ke.setValue(V,"batchingIdTexture",tt._indirectTexture,N),ke.setOptional(V,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ke.setValue(V,"batchingColorTexture",tt._colorsTexture,N));const dn=lt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&se.update(tt,lt,yn),(Pn||qt.receiveShadow!==tt.receiveShadow)&&(qt.receiveShadow=tt.receiveShadow,ke.setValue(V,"receiveShadow",tt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(on.envMap.value=Ot,on.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&Q.environment!==null&&(on.envMapIntensity.value=Q.environmentIntensity),Pn&&(ke.setValue(V,"toneMappingExposure",D.toneMappingExposure),qt.needsLights&&Rl(on,Da),Tt&&ut.fog===!0&&Et.refreshFogUniforms(on,Tt),Et.refreshMaterialUniforms(on,ut,J,ot,y.state.transmissionRenderTarget[w.id]),Ru.upload(V,wa(qt),on,N)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Ru.upload(V,wa(qt),on,N),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&ke.setValue(V,"center",tt.center),ke.setValue(V,"modelViewMatrix",tt.modelViewMatrix),ke.setValue(V,"normalMatrix",tt.normalMatrix),ke.setValue(V,"modelMatrix",tt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const bn=ut.uniformsGroups;for(let An=0,ir=bn.length;An<ir;An++){const na=bn[An];Y.update(na,yn),Y.bind(na,yn)}}return yn}function Rl(w,Q){w.ambientLightColor.needsUpdate=Q,w.lightProbe.needsUpdate=Q,w.directionalLights.needsUpdate=Q,w.directionalLightShadows.needsUpdate=Q,w.pointLights.needsUpdate=Q,w.pointLightShadows.needsUpdate=Q,w.spotLights.needsUpdate=Q,w.spotLightShadows.needsUpdate=Q,w.rectAreaLights.needsUpdate=Q,w.hemisphereLights.needsUpdate=Q}function Mo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,Q,lt){Yt.get(w.texture).__webglTexture=Q,Yt.get(w.depthTexture).__webglTexture=lt;const ut=Yt.get(w);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=lt===void 0,ut.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Q){const lt=Yt.get(w);lt.__webglFramebuffer=Q,lt.__useDefaultFramebuffer=Q===void 0};const gs=V.createFramebuffer();this.setRenderTarget=function(w,Q=0,lt=0){H=w,B=Q,P=lt;let ut=!0,tt=null,Tt=!1,Nt=!1;if(w){const Ot=Yt.get(w);if(Ot.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(V.FRAMEBUFFER,null),ut=!1;else if(Ot.__webglFramebuffer===void 0)N.setupRenderTarget(w);else if(Ot.__hasExternalTextures)N.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Jt=w.depthTexture;if(Ot.__boundDepthTexture!==Jt){if(Jt!==null&&Yt.has(Jt)&&(w.width!==Jt.image.width||w.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(w)}}const $t=w.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Nt=!0);const re=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(re[Q])?tt=re[Q][lt]:tt=re[Q],Tt=!0):w.samples>0&&N.useMultisampledRTT(w)===!1?tt=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(re)?tt=re[lt]:tt=re,I.copy(w.viewport),W.copy(w.scissor),et=w.scissorTest}else I.copy(kt).multiplyScalar(J).floor(),W.copy(te).multiplyScalar(J).floor(),et=ve;if(lt!==0&&(tt=gs),Rt.bindFramebuffer(V.FRAMEBUFFER,tt)&&ut&&Rt.drawBuffers(w,tt),Rt.viewport(I),Rt.scissor(W),Rt.setScissorTest(et),Tt){const Ot=Yt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ot.__webglTexture,lt)}else if(Nt){const Ot=Yt.get(w.texture),$t=Q;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.__webglTexture,lt,$t)}else if(w!==null&&lt!==0){const Ot=Yt.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ot.__webglTexture,lt)}b=-1},this.readRenderTargetPixels=function(w,Q,lt,ut,tt,Tt,Nt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Dt=Dt[Nt]),Dt){Rt.bindFramebuffer(V.FRAMEBUFFER,Dt);try{const Ot=w.texture,$t=Ot.format,re=Ot.type;if(!Kt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=w.width-ut&&lt>=0&&lt<=w.height-tt&&V.readPixels(Q,lt,ut,tt,ce.convert($t),ce.convert(re),Tt)}finally{const Ot=H!==null?Yt.get(H).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,Q,lt,ut,tt,Tt,Nt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Dt=Dt[Nt]),Dt){const Ot=w.texture,$t=Ot.format,re=Ot.type;if(!Kt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=w.width-ut&&lt>=0&&lt<=w.height-tt){Rt.bindFramebuffer(V.FRAMEBUFFER,Dt);const Jt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Jt),V.bufferData(V.PIXEL_PACK_BUFFER,Tt.byteLength,V.STREAM_READ),V.readPixels(Q,lt,ut,tt,ce.convert($t),ce.convert(re),0);const Re=H!==null?Yt.get(H).__webglFramebuffer:null;Rt.bindFramebuffer(V.FRAMEBUFFER,Re);const De=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await mT(V,De,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Jt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Tt),V.deleteBuffer(Jt),V.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Q=null,lt=0){w.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,w=arguments[1]);const ut=Math.pow(2,-lt),tt=Math.floor(w.image.width*ut),Tt=Math.floor(w.image.height*ut),Nt=Q!==null?Q.x:0,Dt=Q!==null?Q.y:0;N.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,lt,0,0,Nt,Dt,tt,Tt),Rt.unbindTexture()};const Fu=V.createFramebuffer(),Cl=V.createFramebuffer();this.copyTextureToTexture=function(w,Q,lt=null,ut=null,tt=0,Tt=null){w.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,w=arguments[1],Q=arguments[2],Tt=arguments[3]||0,lt=null),Tt===null&&(tt!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=tt,tt=0):Tt=0);let Nt,Dt,Ot,$t,re,Jt,Re,De,Ye;const Ve=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(lt!==null)Nt=lt.max.x-lt.min.x,Dt=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,$t=lt.min.x,re=lt.min.y,Jt=lt.isBox3?lt.min.z:0;else{const dn=Math.pow(2,-tt);Nt=Math.floor(Ve.width*dn),Dt=Math.floor(Ve.height*dn),w.isDataArrayTexture?Ot=Ve.depth:w.isData3DTexture?Ot=Math.floor(Ve.depth*dn):Ot=1,$t=0,re=0,Jt=0}ut!==null?(Re=ut.x,De=ut.y,Ye=ut.z):(Re=0,De=0,Ye=0);const xe=ce.convert(Q.format),qt=ce.convert(Q.type);let Je;Q.isData3DTexture?(N.setTexture3D(Q,0),Je=V.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(N.setTexture2DArray(Q,0),Je=V.TEXTURE_2D_ARRAY):(N.setTexture2D(Q,0),Je=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);const Ee=V.getParameter(V.UNPACK_ROW_LENGTH),yn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ke=V.getParameter(V.UNPACK_SKIP_PIXELS),Pn=V.getParameter(V.UNPACK_SKIP_ROWS),Da=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ve.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ve.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$t),V.pixelStorei(V.UNPACK_SKIP_ROWS,re),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Jt);const ke=w.isDataArrayTexture||w.isData3DTexture,on=Q.isDataArrayTexture||Q.isData3DTexture;if(w.isDepthTexture){const dn=Yt.get(w),bn=Yt.get(Q),An=Yt.get(dn.__renderTarget),ir=Yt.get(bn.__renderTarget);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,An.__webglFramebuffer),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let na=0;na<Ot;na++)ke&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,tt,Jt+na),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(Q).__webglTexture,Tt,Ye+na)),V.blitFramebuffer($t,re,Nt,Dt,Re,De,Nt,Dt,V.DEPTH_BUFFER_BIT,V.NEAREST);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(tt!==0||w.isRenderTargetTexture||Yt.has(w)){const dn=Yt.get(w),bn=Yt.get(Q);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,Fu),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Cl);for(let An=0;An<Ot;An++)ke?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dn.__webglTexture,tt,Jt+An):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dn.__webglTexture,tt),on?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bn.__webglTexture,Tt,Ye+An):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bn.__webglTexture,Tt),tt!==0?V.blitFramebuffer($t,re,Nt,Dt,Re,De,Nt,Dt,V.COLOR_BUFFER_BIT,V.NEAREST):on?V.copyTexSubImage3D(Je,Tt,Re,De,Ye+An,$t,re,Nt,Dt):V.copyTexSubImage2D(Je,Tt,Re,De,$t,re,Nt,Dt);Rt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else on?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(Je,Tt,Re,De,Ye,Nt,Dt,Ot,xe,qt,Ve.data):Q.isCompressedArrayTexture?V.compressedTexSubImage3D(Je,Tt,Re,De,Ye,Nt,Dt,Ot,xe,Ve.data):V.texSubImage3D(Je,Tt,Re,De,Ye,Nt,Dt,Ot,xe,qt,Ve):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Tt,Re,De,Nt,Dt,xe,qt,Ve.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Tt,Re,De,Ve.width,Ve.height,xe,Ve.data):V.texSubImage2D(V.TEXTURE_2D,Tt,Re,De,Nt,Dt,xe,qt,Ve);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ee),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ke),V.pixelStorei(V.UNPACK_SKIP_ROWS,Pn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Da),Tt===0&&Q.generateMipmaps&&V.generateMipmap(Je),Rt.unbindTexture()},this.copyTextureToTexture3D=function(w,Q,lt=null,ut=null,tt=0){return w.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ut=arguments[1]||null,w=arguments[2],Q=arguments[3],tt=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Q,lt,ut,tt)},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&N.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?N.setTextureCube(w,0):w.isData3DTexture?N.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?N.setTexture2DArray(w,0):N.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){B=0,P=0,H=null,Rt.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}const yx={type:"change"},Qp={type:"start"},ay={type:"end"},yu=new Yp,Sx=new cs,FC=Math.cos(70*dT.DEG2RAD),mn=new at,$n=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wd=1e-6;class HC extends eb{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new at,this.cursor=new at,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ro.ROTATE,MIDDLE:ro.DOLLY,RIGHT:ro.PAN},this.touches={ONE:io.ROTATE,TWO:io.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new at,this._lastQuaternion=new tr,this._lastTargetPosition=new at,this._quat=new tr().setFromUnitVectors(e.up,new at(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wv,this._sphericalDelta=new Wv,this._scale=1,this._panOffset=new at,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new at,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VC.bind(this),this._onPointerDown=GC.bind(this),this._onPointerUp=kC.bind(this),this._onContextMenu=KC.bind(this),this._onMouseWheel=YC.bind(this),this._onKeyDown=qC.bind(this),this._onTouchStart=WC.bind(this),this._onTouchMove=ZC.bind(this),this._onMouseDown=XC.bind(this),this._onMouseMove=jC.bind(this),this._interceptControlDown=QC.bind(this),this._interceptControlUp=JC.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yx),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;mn.copy(i).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,c=this.maxAzimuthAngle;isFinite(r)&&isFinite(c)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),c<-Math.PI?c+=$n:c>Math.PI&&(c-=$n),r<=c?this._spherical.theta=Math.max(r,Math.min(c,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+c)/2?Math.max(r,this._spherical.theta):Math.min(c,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new at(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new at(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(yu.origin.copy(this.object.position),yu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yu.direction))<FC?this.object.lookAt(this.target):(Sx.setFromNormalAndCoplanarPoint(this.object.up,this.target),yu.intersectPlane(Sx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wd||this._lastTargetPosition.distanceToSquared(this.target)>Wd?(this.dispatchEvent(yx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){mn.setFromMatrixColumn(i,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,i){this.screenSpacePanning===!0?mn.setFromMatrixColumn(i,1):(mn.setFromMatrixColumn(i,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const c=this.object.position;mn.copy(c).sub(this.target);let f=mn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),c=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=c/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._rotateStart.set(r,c)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panStart.set(r,c)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),c=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(c,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft($n*this._rotateDelta.x/i.clientHeight),this._rotateUp($n*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),c=.5*(e.pageY+i.y);this._panEnd.set(r,c)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,c=e.pageY-i.y,f=Math.sqrt(r*r+c*c);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new he,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function GC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function VC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function kC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ay),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function XC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ro.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case ro.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case ro.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Qp)}function jC(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function YC(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(Qp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(ay))}function qC(o){this.enabled!==!1&&this._handleKeyDown(o)}function WC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case io.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case io.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case io.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case io.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Qp)}function ZC(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function KC(o){this.enabled!==!1&&o.preventDefault()}function QC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $C(o,e,i){const r=document.createElement("canvas");r.width=512,r.height=192;const c=r.getContext("2d");c.fillStyle="rgba(11, 18, 32, 0.94)",c.fillRect(4,4,504,184),c.strokeStyle=i,c.lineWidth=10,c.strokeRect(6,6,500,180),c.fillStyle="#f8fafc",c.font="bold 44px system-ui, sans-serif",c.textAlign="center",c.fillText(o,256,82),c.fillStyle="#cbd5e1",c.font="bold 40px system-ui, sans-serif",c.fillText(e,256,144);const f=new YT(r);return f.anisotropy=4,f}const tw=({width:o,height:e,blockedCells:i,blockedEdges:r,routes:c,playbackStep:f,annotationMode:h,showGrid:d,showRoutes:p,selectedAgv:g,cameraPreset:v})=>{const _=Zt.useRef(null),x=Zt.useRef(new Map),E=Zt.useRef(null),M=Zt.useRef(null),C=Zt.useRef(null),S=Zt.useRef(null),y=(L,O)=>[L-o/2+.5,-(O-e/2+.5)];return Zt.useEffect(()=>{const L=_.current;if(!L)return;const O=new VT;O.background=new Ce("#0b1220"),E.current=O;const D=new Ei(45,L.clientWidth/Math.max(1,L.clientHeight),.1,200);D.position.set(0,Math.max(o,e)*1.15,Math.max(o,e)*.95),M.current=D;const j=new BC({antialias:!0});j.setSize(L.clientWidth,L.clientHeight),j.setPixelRatio(Math.min(window.devicePixelRatio,2)),L.innerHTML="",L.appendChild(j.domElement);const B=new HC(D,j.domElement);B.enableDamping=!0,B.maxPolarAngle=Math.PI/2-.05,C.current=B,O.add(new JT(16777215,.75));const P=new QT(16777215,.85);P.position.set(8,18,10),O.add(P);const H=new ao;O.add(H),S.current=H;let b=0;const T=()=>{b=requestAnimationFrame(T),B.update(),j.render(O,D)};T();const I=()=>{L&&(D.aspect=L.clientWidth/Math.max(1,L.clientHeight),D.updateProjectionMatrix(),j.setSize(L.clientWidth,L.clientHeight))};return window.addEventListener("resize",I),()=>{cancelAnimationFrame(b),window.removeEventListener("resize",I),B.dispose(),j.dispose()}},[o,e]),Zt.useEffect(()=>{const L=M.current,O=C.current;if(!L||!O)return;const D=Math.max(o,e);v==="top"?L.position.set(0,D*1.45,.01):v==="low"?L.position.set(D*.65,D*.42,D*.85):L.position.set(D*.8,D*1.05,D*.95),O.target.set(0,0,0),O.update()},[v,o,e]),Zt.useEffect(()=>{const L=S.current;if(!L)return;L.clear(),x.current.clear();const O=new jn(new Qs(o+.4,e+.4),new _u({color:"#152036",roughness:.9}));if(O.rotation.x=-Math.PI/2,L.add(O),d){const B=new tb(Math.max(o,e),Math.max(o,e),"#2c3f63","#1e2c47");B.position.y=.005,L.add(B)}const D=new _u({color:"#334155",roughness:.7});for(const[B,P]of i){const[H,b]=y(B,P),T=new jn(new er(.82,.75,.82),D);T.position.set(H,.375,b),L.add(T)}if(p)for(const B of c){const P=Ks(B.agv_id),H=g!==null&&g!==B.agv_id,b=B.waypoints.map(et=>{const[ft,ct]=y(et.x,et.y);return new at(ft,.018,ct)});if(b.length>=2){const et=new Pp(new Ti().setFromPoints(b),new Nu({color:P,transparent:!0,opacity:H?.2:.95}));L.add(et)}const[T,I]=y(B.goal[0],B.goal[1]),W=new jn(new Qs(.55,.55),new Uu({color:P,transparent:!0,opacity:.35}));W.rotation.x=-Math.PI/2,W.position.set(T,.012,I),L.add(W)}bx(c,r,i,h,g).forEach((B,P)=>{const[H,b]=y(B.x,B.y),[T,I]=y(B.anchorX,B.anchorY),W=$C(B.line1,B.line2,B.color),et=new jn(new Qs(B.w*.95,B.h*.95),new Uu({map:W,transparent:!0,depthWrite:!1}));if(et.rotation.x=-Math.PI/2,et.position.set(H,.024+P*5e-4,b),L.add(et),Math.hypot(H-T,b-I)>.08){const ft=new Pp(new Ti().setFromPoints([new at(T,.021,I),new at(H,.021,b)]),new Nu({color:B.color,transparent:!0,opacity:.7}));L.add(ft)}});for(const B of c){const P=Ks(B.agv_id),H=new ao,b=new jn(new er(.52,.22,.38),new _u({color:P,roughness:.4}));b.position.y=.14,H.add(b);const T=new jn(new Zp(.11,.22,8),new _u({color:"#0b1220"}));T.rotation.z=-Math.PI/2,T.position.set(.26,.16,0),H.add(T),L.add(H),x.current.set(B.agv_id,H)}},[o,e,i,r,c,h,d,p,g]),Zt.useEffect(()=>{for(const L of c){const O=x.current.get(L.agv_id);if(!O)continue;const D=Tx(L,f),[j,B]=y(D.x,D.y);O.position.set(j,0,B),O.rotation.y=D.headingRad}},[c,f,o,e]),F.jsx("div",{ref:_,style:{width:"100%",height:"100%",minHeight:460}})},ew=()=>{var R,st,gt,xt;const[o,e]=Zt.useState(()=>pv()),[i,r]=Zt.useState(()=>pv()),[c,f]=Zt.useState(!1),[h,d]=Zt.useState(!1),[p,g]=Zt.useState("connecting"),[v,_]=Zt.useState([]),[x,E]=Zt.useState("scenario_1_heading_astar"),[M,C]=Zt.useState(null),[S,y]=Zt.useState(null),[L,O]=Zt.useState(!1),[D,j]=Zt.useState(1),[B,P]=Zt.useState("random"),[H,b]=Zt.useState(!1),[T,I]=Zt.useState(.5),[W,et]=Zt.useState(101),[ft,ct]=Zt.useState("2d"),[X,ot]=Zt.useState("iso"),[J,yt]=Zt.useState("summary"),[St,kt]=Zt.useState(!0),[te,ve]=Zt.useState(!0),[U,$]=Zt.useState(!0),[_t,ht]=Zt.useState(null),[At,Ht]=Zt.useState(!1),[Ut,Ct]=Zt.useState(1),[Pt,ee]=Zt.useState(0),V=Zt.useRef(null),je=Zt.useMemo(()=>!M||!M.routes.length?0:Math.max(...M.routes.map(G=>G.steps),1),[M]),ae=Zt.useCallback(async G=>{if(!G){g("unavailable"),_([]);return}g("connecting"),y(null);try{await xE(G);const Mt=await yE(G);_(Mt.scenarios),g("connected")}catch(Mt){g("unavailable"),y(Mt instanceof Error?Mt.message:"Backend unavailable")}},[]);Zt.useEffect(()=>{ae(o)},[o,ae]);const Kt=G=>{E(G);const Mt=v.find(Et=>Et.id===G);Mt&&(j(Mt.default_k),P(Mt.default_strategy),b(Mt.default_repair),et(Mt.default_seed))},Rt=Zt.useCallback(async G=>{if(!(!o||p!=="connected")){O(!0),y(null),Ht(!1);try{const Mt=G||x,Et=v.find(Qt=>Qt.id===Mt),wt=await SE(o,{scenario_id:Mt,seed:G&&Et?Et.default_seed:W,k_orders:G&&Et?Et.default_k:D,strategy:G&&Et?Et.default_strategy:B,enable_repair:G&&Et?Et.default_repair:H,w_t:Number(T.toFixed(2)),w_e:Number((1-T).toFixed(2))});C(wt),ee(0),ht(null)}catch(Mt){y(Mt instanceof Error?Mt.message:"Planning failed")}finally{O(!1)}}},[o,p,x,v,W,D,B,H,T]);Zt.useEffect(()=>{p==="connected"&&v.length>0&&!M&&Rt("scenario_1_heading_astar")},[p,v,M,Rt]),Zt.useEffect(()=>{if(!At||!M)return;let G=performance.now(),Mt=0;const Et=wt=>{const Qt=(wt-G)/1e3;G=wt,ee(bt=>{const Gt=bt+Qt*Ut*1.5;return Gt>=je?(Ht(!1),je):Gt}),Mt=requestAnimationFrame(Et)};return Mt=requestAnimationFrame(Et),()=>cancelAnimationFrame(Mt)},[At,M,Ut,je]);const _e=async(G,Mt)=>{if(!(!M||!o)){O(!0),y(null);try{const wt=M.blocked_edges.some(Qt=>Qt.u[0]===G[0]&&Qt.u[1]===G[1]&&Qt.v[0]===Mt[0]&&Qt.v[1]===Mt[1]||Qt.v[0]===G[0]&&Qt.v[1]===G[1]&&Qt.u[0]===Mt[0]&&Qt.u[1]===Mt[1])?await mv(o,M.simulation_id):await ME(o,M.simulation_id,G,Mt,Math.max(1,Math.floor(Pt)));C(wt),Ht(!1)}catch(Et){y(Et instanceof Error?Et.message:"Edge blockage update failed")}finally{O(!1)}}},Yt=async G=>{if(!(!M||!o))try{const Mt=await EE(o,M.simulation_id,G),Et=new Blob([Mt],{type:G==="json"?"application/json":"text/csv"}),wt=URL.createObjectURL(Et),Qt=document.createElement("a");Qt.href=wt,Qt.download=`agv_sim_${M.scenario.id}_seed${M.config.seed}.${G}`,Qt.click(),URL.revokeObjectURL(wt)}catch(Mt){y(Mt instanceof Error?Mt.message:"Export failed")}},N=Zt.useMemo(()=>!M||_t===null?null:M.routes.find(G=>G.agv_id===_t)||null,[M,_t]);return F.jsxs("div",{ref:V,className:"twin-shell",children:[F.jsxs("header",{className:"twin-topbar",children:[F.jsxs("div",{className:"twin-brand",children:[F.jsx(eE,{size:20,color:"#14b8a6"}),F.jsx("span",{children:"AGV Fleet Digital Twin"}),F.jsx("a",{href:"../index.html",className:"twin-btn",style:{textDecoration:"none",fontSize:"0.78rem"},children:"Research Site"})]}),F.jsxs("div",{className:"twin-nav-group",children:[F.jsx("select",{"aria-label":"Scenario selector",className:"twin-select",value:x,onChange:G=>Kt(G.target.value),disabled:p!=="connected",children:v.length===0?F.jsx("option",{value:"scenario_1_heading_astar",children:"1. Single AGV Heading-Aware A* (Backend offline)"}):v.map(G=>F.jsx("option",{value:G.id,children:G.title},G.id))}),F.jsx("button",{className:`twin-btn ${ft==="2d"?"twin-btn-active":""}`,onClick:()=>ct("2d"),children:"2D Map"}),F.jsx("button",{className:`twin-btn ${ft==="3d"?"twin-btn-active":""}`,onClick:()=>ct("3d"),children:"3D Twin"}),F.jsxs("button",{className:"twin-badge",onClick:()=>f(!0),title:"Configure public FastAPI backend URL",children:[F.jsx("span",{className:`twin-dot ${p==="connected"?"twin-dot-ok":p==="connecting"?"twin-dot-warn":"twin-dot-err"}`}),p==="connected"?"API Connected":p==="connecting"?"Connecting...":"Backend Unavailable"]}),F.jsx("button",{className:"twin-btn",onClick:()=>{ee(0),Ht(!1)},title:"Reset playback",children:F.jsx(hE,{size:14})}),F.jsx("button",{className:"twin-btn",onClick:()=>{var G,Mt;return(Mt=(G=V.current)==null?void 0:G.requestFullscreen)==null?void 0:Mt.call(G)},title:"Fullscreen",children:F.jsx(rE,{size:14})}),F.jsxs("button",{className:"twin-btn",onClick:()=>d(!0),title:"Methodology & Assumptions",children:[F.jsx(iE,{size:14})," Help"]})]})]}),F.jsxs("div",{className:"twin-main",children:[F.jsxs("aside",{className:"twin-panel",children:[F.jsx("h3",{children:"Planner & Playback"}),F.jsx("button",{className:"twin-btn twin-btn-teal",onClick:()=>Rt(),disabled:L||p!=="connected",children:L?"Running Python Planner...":"Run Planner (algo.py)"}),F.jsxs("div",{style:{display:"flex",gap:"0.35rem"},children:[F.jsx("button",{className:"twin-btn twin-btn-primary",style:{flex:1},onClick:()=>Ht(G=>!G),disabled:!M,children:At?F.jsxs(F.Fragment,{children:[F.jsx(lE,{size:13})," Pause"]}):F.jsxs(F.Fragment,{children:[F.jsx(uE,{size:13})," Play"]})}),F.jsx("button",{className:"twin-btn",onClick:()=>ee(G=>Math.min(je,Math.floor(G)+1)),disabled:!M,title:"Step forward",children:F.jsx(_E,{size:13})})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsxs("label",{children:["Playback Step ",F.jsxs("span",{children:[Pt.toFixed(1)," / ",je]})]}),F.jsx("input",{type:"range",min:0,max:Math.max(1,je),step:.1,value:Pt,onChange:G=>{Ht(!1),ee(parseFloat(G.target.value))}})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Playback Speed"}),F.jsx("select",{className:"twin-select",value:Ut,onChange:G=>Ct(parseFloat(G.target.value)),children:[.25,.5,1,2,4].map(G=>F.jsxs("option",{value:G,children:[G,"x"]},G))})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Floor Cost Labels"}),F.jsxs("select",{className:"twin-select",value:J,onChange:G=>yt(G.target.value),children:[F.jsx("option",{value:"summary",children:"Summary (Totals + Key Turns)"}),F.jsx("option",{value:"detailed",children:"Detailed (Every Segment)"}),F.jsx("option",{value:"clean",children:"Clean (Hide Labels)"})]})]}),F.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.35rem"},children:[F.jsx("button",{className:`twin-btn ${St?"twin-btn-active":""}`,onClick:()=>kt(G=>!G),children:"Grid"}),F.jsx("button",{className:`twin-btn ${te?"twin-btn-active":""}`,onClick:()=>ve(G=>!G),children:"Routes"}),F.jsx("button",{className:`twin-btn ${U?"twin-btn-active":""}`,onClick:()=>$(G=>!G),children:"Reservations"})]}),F.jsx("h3",{children:"Planner Parameters"}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Priority Strategy"}),F.jsxs("select",{className:"twin-select",value:B,onChange:G=>P(G.target.value),children:[F.jsx("option",{value:"random",children:"random (Best-of-K)"}),F.jsx("option",{value:"longest_first",children:"longest_first"}),F.jsx("option",{value:"shortest_first",children:"shortest_first"}),F.jsx("option",{value:"most_constrained",children:"most_constrained"}),F.jsx("option",{value:"mixed",children:"mixed"})]})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsxs("label",{children:["Best-of-K Orders ",F.jsx("span",{children:D})]}),F.jsx("input",{type:"range",min:1,max:20,step:1,value:D,onChange:G=>j(parseInt(G.target.value,10))})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsxs("label",{children:["Weights W_t / W_E ",F.jsxs("span",{children:[T.toFixed(2)," / ",(1-T).toFixed(2)]})]}),F.jsx("input",{type:"range",min:0,max:1,step:.05,value:T,onChange:G=>I(parseFloat(G.target.value))})]}),F.jsxs("div",{className:"twin-control-row",children:[F.jsx("label",{children:"Random Seed"}),F.jsx("input",{className:"twin-input",type:"number",min:0,max:999999,value:W,onChange:G=>et(parseInt(G.target.value,10)||0)})]}),F.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"0.45rem",fontSize:"0.82rem",cursor:"pointer"},children:[F.jsx("input",{type:"checkbox",checked:H,onChange:G=>b(G.target.checked)}),"Enable Local Repair (repair_v3)"]}),M&&M.blocked_edges.length>0&&F.jsx("button",{className:"twin-btn",onClick:()=>mv(o,M.simulation_id).then(C),children:"Unblock All Edges"}),F.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[F.jsxs("button",{className:"twin-btn",style:{flex:1},onClick:()=>Yt("json"),disabled:!M,children:[F.jsx(dv,{size:12})," JSON"]}),F.jsxs("button",{className:"twin-btn",style:{flex:1},onClick:()=>Yt("csv"),disabled:!M,children:[F.jsx(dv,{size:12})," CSV"]})]})]}),F.jsxs("section",{className:"twin-viewport-wrap",children:[F.jsxs("div",{className:"twin-viewport-bar",children:[F.jsxs("div",{children:[F.jsx("strong",{children:M?M.scenario.title:"AGV Fleet Digital Twin"}),M&&F.jsxs("span",{style:{color:"var(--twin-muted)",marginLeft:8},children:["(",M.scenario.width,"×",M.scenario.height,", Seed ",M.config.seed,")"]})]}),ft==="3d"&&F.jsxs("div",{style:{display:"flex",gap:4},children:[F.jsx("button",{className:`twin-btn ${X==="iso"?"twin-btn-active":""}`,onClick:()=>ot("iso"),children:"Iso"}),F.jsx("button",{className:`twin-btn ${X==="top"?"twin-btn-active":""}`,onClick:()=>ot("top"),children:"Top"}),F.jsx("button",{className:`twin-btn ${X==="low"?"twin-btn-active":""}`,onClick:()=>ot("low"),children:"Low Angle"})]})]}),p!=="connected"&&F.jsx("div",{style:{padding:"1.25rem"},children:F.jsxs("div",{className:"twin-banner",children:[F.jsx("strong",{children:"Live Python Backend Unavailable"}),F.jsxs("p",{style:{margin:"0.4rem 0"},children:["GitHub Pages hosts this static frontend, while planning executes on a separate FastAPI backend running the actual research Python modules (",F.jsx("code",{children:"algo.py"}),", ",F.jsx("code",{children:"energy_model.py"}),", ",F.jsx("code",{children:"reservations.py"}),", ",F.jsx("code",{children:"evaluation.py"}),"). No fake or precomputed routes are displayed when the backend is offline."]}),F.jsxs("div",{style:{display:"flex",gap:"0.5rem",marginTop:"0.6rem"},children:[F.jsxs("button",{className:"twin-btn twin-btn-primary",onClick:()=>f(!0),children:[F.jsx(pE,{size:13})," Connect Public Backend URL"]}),F.jsx("button",{className:"twin-btn",onClick:()=>ae(o),children:"Retry Connection"})]})]})}),S&&p==="connected"&&F.jsx("div",{className:"twin-banner",style:{margin:"0.6rem"},children:S}),F.jsxs("div",{className:"twin-canvas-box",children:[M&&ft==="2d"&&F.jsx(TE,{width:M.scenario.width,height:M.scenario.height,blockedCells:M.scenario.blocked_cells,blockedEdges:M.blocked_edges,routes:M.routes,playbackStep:Pt,annotationMode:J,showGrid:St,showRoutes:te,showReservations:U,selectedAgv:_t,onSelectAgv:ht,onToggleEdgeBlock:_e}),M&&ft==="3d"&&F.jsx(tw,{width:M.scenario.width,height:M.scenario.height,blockedCells:M.scenario.blocked_cells,blockedEdges:M.blocked_edges,routes:M.routes,playbackStep:Pt,annotationMode:J,showGrid:St,showRoutes:te,selectedAgv:_t,cameraPreset:X})]})]}),F.jsxs("aside",{className:"twin-panel",children:[F.jsx("h3",{children:"Fleet Metrics [Assumed Params]"}),M?F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"twin-kpi-grid",children:[F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"AGVs / Done"}),F.jsxs("div",{className:"twin-kpi-val",children:[M.metrics.completed_tasks,"/",M.metrics.total_agvs]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"J_norm"}),F.jsx("div",{className:"twin-kpi-val",children:((R=M.metrics.normalized_objective)==null?void 0:R.toFixed(2))??"N/A"})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Energy (J)"}),F.jsxs("div",{className:"twin-kpi-val",children:[M.metrics.estimated_energy_J.toFixed(1)," J"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Makespan (s)"}),F.jsxs("div",{className:"twin-kpi-val",children:[M.metrics.makespan_s.toFixed(1)," s"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Sum Completion"}),F.jsxs("div",{className:"twin-kpi-val",children:[M.metrics.sum_completion_s.toFixed(1)," s"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Move / Turn / Wait"}),F.jsxs("div",{className:"twin-kpi-val",style:{fontSize:"0.78rem"},children:[M.metrics.movement_time_s.toFixed(1),"/",M.metrics.turning_time_s.toFixed(1),"/",M.metrics.waiting_time_s.toFixed(1),"s"]})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Certified Gap"}),F.jsx("div",{className:"twin-kpi-val",children:M.metrics.feasible&&M.metrics.certified_gap_pct!==null?`${M.metrics.certified_gap_pct.toFixed(2)}%`:"N/A"})]}),F.jsxs("div",{className:"twin-kpi",children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Backend CPU Time"}),F.jsxs("div",{className:"twin-kpi-val",children:[(M.metrics.planning_runtime_s*1e3).toFixed(1)," ms"]})]})]}),M.baseline_comparison&&F.jsxs("div",{className:"twin-kpi",style:{borderColor:"#14b8a6"},children:[F.jsx("div",{className:"twin-kpi-lbl",children:"vs B1 Distance-First"}),F.jsxs("div",{style:{fontSize:"0.78rem"},children:["B1 J_norm: ",F.jsx("strong",{children:M.baseline_comparison.j_norm.toFixed(2)})," (",M.baseline_comparison.turns," turns) vs Proposed: ",F.jsx("strong",{children:(st=M.metrics.normalized_objective)==null?void 0:st.toFixed(2)})]})]}),M.pre_repair_j_norm!==null&&F.jsxs("div",{className:"twin-kpi",style:{borderColor:"#3b82f6"},children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Local Repair (repair_v3)"}),F.jsxs("div",{style:{fontSize:"0.78rem"},children:["Before: ",F.jsx("strong",{children:M.pre_repair_j_norm.toFixed(3)})," → After: ",F.jsx("strong",{children:(gt=M.metrics.normalized_objective)==null?void 0:gt.toFixed(3)})]})]}),M.pre_block_j_norm!==null&&F.jsxs("div",{className:"twin-kpi",style:{borderColor:"#f97316"},children:[F.jsx("div",{className:"twin-kpi-lbl",children:"Dynamic Blockage Recovery"}),F.jsxs("div",{style:{fontSize:"0.78rem"},children:["Pre-block: ",F.jsx("strong",{children:M.pre_block_j_norm.toFixed(3)})," → Recovered: ",F.jsx("strong",{children:(xt=M.metrics.normalized_objective)==null?void 0:xt.toFixed(3)})]})]}),M.candidates.length>1&&F.jsxs(F.Fragment,{children:[F.jsxs("h3",{children:["Best-of-K Candidates (",M.candidates.length,")"]}),F.jsx("div",{className:"twin-event-list",style:{maxHeight:130},children:M.candidates.map(G=>{var Mt,Et;return F.jsxs("div",{className:"twin-event-item",style:{borderLeftColor:G.selected?"#22c55e":G.feasible?"#3b82f6":"#ef4444"},children:["#",G.order_index," ",G.selected?"[SELECTED] ":"",G.feasible?`J=${(Mt=G.j_norm)==null?void 0:Mt.toFixed(2)} (gap ${(Et=G.gap_pct)==null?void 0:Et.toFixed(1)}%)`:"INFEASIBLE"]},G.order_index)})})]}),N&&F.jsxs(F.Fragment,{children:[F.jsxs("h3",{style:{color:Ks(N.agv_id)},children:["AGV-",N.agv_id," Segments"]}),F.jsx("div",{className:"twin-event-list",style:{maxHeight:140},children:N.segments.map(G=>F.jsxs("div",{className:"twin-event-item",children:[G.segment_type.toUpperCase()," [",G.start_vertex.join(","),"]→[",G.end_vertex.join(","),"] · ",G.segment_total_time_s.toFixed(1),"s · ",G.segment_total_energy_J.toFixed(1),"J"]},G.segment_id))})]}),F.jsx("h3",{children:"Algorithm Event Log"}),F.jsx("div",{className:"twin-event-list",children:M.events.slice(0,40).map(G=>F.jsxs("div",{className:"twin-event-item",style:{borderLeftColor:G.event_type.includes("REJECTED")||G.event_type.includes("FAILED")?"#ef4444":G.event_type.includes("BLOCKED")?"#f97316":"#14b8a6"},children:[F.jsxs("strong",{children:["[t=",G.step,"] ",G.event_type]}),": ",G.message]},G.seq))})]}):F.jsx("p",{style:{color:"var(--twin-muted)",fontSize:"0.82rem"},children:"Connect to the FastAPI backend and run a scenario to inspect real planner metrics."})]})]}),c&&F.jsx("div",{className:"twin-modal-backdrop",onClick:()=>f(!1),children:F.jsxs("div",{className:"twin-modal",onClick:G=>G.stopPropagation(),children:[F.jsx("h2",{style:{marginTop:0},children:"Backend API Configuration"}),F.jsx("p",{style:{color:"var(--twin-muted)"},children:"Enter the public HTTPS URL of the deployed FastAPI backend (e.g., Render or Railway URL). Leave empty to disconnect."}),F.jsx("input",{className:"twin-input",style:{width:"100%",marginBottom:"0.75rem"},placeholder:"https://your-agv-twin-api.onrender.com",value:i,onChange:G=>r(G.target.value)}),F.jsxs("div",{style:{display:"flex",gap:"0.5rem",justifyContent:"flex-end"},children:[F.jsx("button",{className:"twin-btn",onClick:()=>f(!1),children:"Cancel"}),F.jsx("button",{className:"twin-btn twin-btn-primary",onClick:()=>{const G=vE(i);e(G),f(!1)},children:"Save & Connect"})]})]})}),h&&F.jsx("div",{className:"twin-modal-backdrop",onClick:()=>d(!1),children:F.jsxs("div",{className:"twin-modal",onClick:G=>G.stopPropagation(),children:[F.jsx("h2",{style:{marginTop:0},children:"Methodology & Honest Scope"}),F.jsxs("ul",{children:[F.jsxs("li",{children:[F.jsx("strong",{children:"Single Source of Truth:"})," All planning runs on the Python backend importing ",F.jsx("code",{children:"algo.py"}),", ",F.jsx("code",{children:"energy_model.py"}),", ",F.jsx("code",{children:"reservations.py"}),", and ",F.jsx("code",{children:"evaluation.py"}),"."]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Normalised Objective:"})," ",F.jsx("code",{children:"J_norm = W_t*(T/T_ref) + W_E*(E/E_ref)"})," with ",F.jsx("code",{children:"W_t + W_E = 1"}),"."]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Floor-Anchored Labels:"})," Time (s) and Energy (J) labels are attached directly to warehouse floor segments in both 2D and 3D."]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Interactive Blockage:"})," In 2D mode, click any corridor edge to block/unblock it and trigger ",F.jsx("code",{children:"replan_blocked_edge()"}),"."]}),F.jsxs("li",{children:[F.jsx("strong",{children:"Limitations:"})," All physical parameters are ",F.jsx("code",{children:"[ASSUMED]"}),"; discrete point-agent model (no physical footprint); Best-of-K is a bounded heuristic, not globally optimal."]})]}),F.jsx("button",{className:"twin-btn twin-btn-primary",onClick:()=>d(!1),children:"Close"})]})})]})};KM.createRoot(document.getElementById("root")).render(F.jsx(VM.StrictMode,{children:F.jsx(ew,{})}));
