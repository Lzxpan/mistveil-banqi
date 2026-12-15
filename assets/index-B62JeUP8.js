(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Zh={exports:{}},Nl={};var Tx;function RE(){if(Tx)return Nl;Tx=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:s,type:r,key:d,ref:l!==void 0?l:null,props:u}}return Nl.Fragment=t,Nl.jsx=i,Nl.jsxs=i,Nl}var Ax;function wE(){return Ax||(Ax=1,Zh.exports=RE()),Zh.exports}var x=wE(),Kh={exports:{}},Dl={},Qh={exports:{}},Jh={};var Rx;function CE(){return Rx||(Rx=1,(function(s){function t(j,W){var ae=j.length;j.push(W);e:for(;0<ae;){var ge=ae-1>>>1,re=j[ge];if(0<l(re,W))j[ge]=W,j[ae]=re,ae=ge;else break e}}function i(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var W=j[0],ae=j.pop();if(ae!==W){j[0]=ae;e:for(var ge=0,re=j.length,Se=re>>>1;ge<Se;){var Te=2*(ge+1)-1,nt=j[Te],H=Te+1,fe=j[H];if(0>l(nt,ae))H<re&&0>l(fe,nt)?(j[ge]=fe,j[H]=ae,ge=H):(j[ge]=nt,j[Te]=ae,ge=Te);else if(H<re&&0>l(fe,ae))j[ge]=fe,j[H]=ae,ge=H;else break e}}return W}function l(j,W){var ae=j.sortIndex-W.sortIndex;return ae!==0?ae:j.id-W.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;s.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();s.unstable_now=function(){return d.now()-h}}var m=[],p=[],_=1,v=null,g=3,b=!1,A=!1,U=!1,S=!1,M=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function R(j){for(var W=i(p);W!==null;){if(W.callback===null)r(p);else if(W.startTime<=j)r(p),W.sortIndex=W.expirationTime,t(m,W);else break;W=i(p)}}function L(j){if(U=!1,R(j),!A)if(i(m)!==null)A=!0,w||(w=!0,k());else{var W=i(p);W!==null&&Q(L,W.startTime-j)}}var w=!1,O=-1,E=5,C=-1;function G(){return S?!0:!(s.unstable_now()-C<E)}function B(){if(S=!1,w){var j=s.unstable_now();C=j;var W=!0;try{e:{A=!1,U&&(U=!1,P(O),O=-1),b=!0;var ae=g;try{t:{for(R(j),v=i(m);v!==null&&!(v.expirationTime>j&&G());){var ge=v.callback;if(typeof ge=="function"){v.callback=null,g=v.priorityLevel;var re=ge(v.expirationTime<=j);if(j=s.unstable_now(),typeof re=="function"){v.callback=re,R(j),W=!0;break t}v===i(m)&&r(m),R(j)}else r(m);v=i(m)}if(v!==null)W=!0;else{var Se=i(p);Se!==null&&Q(L,Se.startTime-j),W=!1}}break e}finally{v=null,g=ae,b=!1}W=void 0}}finally{W?k():w=!1}}}var k;if(typeof z=="function")k=function(){z(B)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,ce=q.port2;q.port1.onmessage=B,k=function(){ce.postMessage(null)}}else k=function(){M(B,0)};function Q(j,W){O=M(function(){j(s.unstable_now())},W)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return g},s.unstable_next=function(j){switch(g){case 1:case 2:case 3:var W=3;break;default:W=g}var ae=g;g=W;try{return j()}finally{g=ae}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(j,W){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var ae=g;g=j;try{return W()}finally{g=ae}},s.unstable_scheduleCallback=function(j,W,ae){var ge=s.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?ge+ae:ge):ae=ge,j){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=ae+re,j={id:_++,callback:W,priorityLevel:j,startTime:ae,expirationTime:re,sortIndex:-1},ae>ge?(j.sortIndex=ae,t(p,j),i(m)===null&&j===i(p)&&(U?(P(O),O=-1):U=!0,Q(L,ae-ge))):(j.sortIndex=re,t(m,j),A||b||(A=!0,w||(w=!0,k()))),j},s.unstable_shouldYield=G,s.unstable_wrapCallback=function(j){var W=g;return function(){var ae=g;g=W;try{return j.apply(this,arguments)}finally{g=ae}}}})(Jh)),Jh}var wx;function NE(){return wx||(wx=1,Qh.exports=CE()),Qh.exports}var $h={exports:{}},gt={};var Cx;function DE(){if(Cx)return gt;Cx=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),g=Symbol.for("react.view_transition"),b=Symbol.iterator;function A(H){return H===null||typeof H!="object"?null:(H=b&&H[b]||H["@@iterator"],typeof H=="function"?H:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,M={};function P(H,fe,X){this.props=H,this.context=fe,this.refs=M,this.updater=X||U}P.prototype.isReactComponent={},P.prototype.setState=function(H,fe){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,fe,"setState")},P.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function z(){}z.prototype=P.prototype;function R(H,fe,X){this.props=H,this.context=fe,this.refs=M,this.updater=X||U}var L=R.prototype=new z;L.constructor=R,S(L,P.prototype),L.isPureReactComponent=!0;var w=Array.isArray;function O(){}var E={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function G(H,fe,X){var pe=X.ref;return{$$typeof:s,type:H,key:fe,ref:pe!==void 0?pe:null,props:X}}function B(H,fe){return G(H.type,fe,H.props)}function k(H){return typeof H=="object"&&H!==null&&H.$$typeof===s}function q(H){var fe={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(X){return fe[X]})}var ce=/\/+/g;function Q(H,fe){return typeof H=="object"&&H!==null&&H.key!=null?q(""+H.key):fe.toString(36)}function j(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(O,O):(H.status="pending",H.then(function(fe){H.status==="pending"&&(H.status="fulfilled",H.value=fe)},function(fe){H.status==="pending"&&(H.status="rejected",H.reason=fe)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function W(H,fe,X,pe,xe){var Oe=typeof H;(Oe==="undefined"||Oe==="boolean")&&(H=null);var He=!1;if(H===null)He=!0;else switch(Oe){case"bigint":case"string":case"number":He=!0;break;case"object":switch(H.$$typeof){case s:case t:He=!0;break;case _:return He=H._init,W(He(H._payload),fe,X,pe,xe)}}if(He)return xe=xe(H),He=pe===""?"."+Q(H,0):pe,w(xe)?(X="",He!=null&&(X=He.replace(ce,"$&/")+"/"),W(xe,fe,X,"",function(ft){return ft})):xe!=null&&(k(xe)&&(xe=B(xe,X+(xe.key==null||H&&H.key===xe.key?"":(""+xe.key).replace(ce,"$&/")+"/")+He)),fe.push(xe)),1;He=0;var Ae=pe===""?".":pe+":";if(w(H))for(var Xe=0;Xe<H.length;Xe++)pe=H[Xe],Oe=Ae+Q(pe,Xe),He+=W(pe,fe,X,Oe,xe);else if(Xe=A(H),typeof Xe=="function")for(H=Xe.call(H),Xe=0;!(pe=H.next()).done;)pe=pe.value,Oe=Ae+Q(pe,Xe++),He+=W(pe,fe,X,Oe,xe);else if(Oe==="object"){if(typeof H.then=="function")return W(j(H),fe,X,pe,xe);throw fe=String(H),Error("Objects are not valid as a React child (found: "+(fe==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":fe)+"). If you meant to render a collection of children, use an array instead.")}return He}function ae(H,fe,X){if(H==null)return H;var pe=[],xe=0;return W(H,pe,"","",function(Oe){return fe.call(X,Oe,xe++)}),pe}function ge(H){if(H._status===-1){var fe=H._result,X=fe();X.then(function(pe){(H._status===0||H._status===-1)&&(H._status=1,H._result=pe,X.status===void 0&&(X.status="fulfilled",X.value=pe))},function(pe){(H._status===0||H._status===-1)&&(H._status=2,H._result=pe,X.status===void 0&&(X.status="rejected",X.reason=pe))}),H._status===-1&&(H._status=0,H._result=X)}if(H._status===1)return H._result.default;throw H._result}var re=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var fe=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(fe))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Se(H){var fe=E.T,X={};X.types=fe!==null?fe.types:null,E.T=X;try{var pe=H(),xe=E.S;xe!==null&&xe(X,pe),typeof pe=="object"&&pe!==null&&typeof pe.then=="function"&&pe.then(O,re)}catch(Oe){re(Oe)}finally{fe!==null&&X.types!==null&&(fe.types=X.types),E.T=fe}}function Te(H){var fe=E.T;if(fe!==null){var X=fe.types;X===null?fe.types=[H]:X.indexOf(H)===-1&&X.push(H)}else Se(Te.bind(null,H))}var nt={map:ae,forEach:function(H,fe,X){ae(H,function(){fe.apply(this,arguments)},X)},count:function(H){var fe=0;return ae(H,function(){fe++}),fe},toArray:function(H){return ae(H,function(fe){return fe})||[]},only:function(H){if(!k(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return gt.Activity=v,gt.Children=nt,gt.Component=P,gt.Fragment=i,gt.Profiler=l,gt.PureComponent=R,gt.StrictMode=r,gt.Suspense=m,gt.ViewTransition=g,gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,gt.__COMPILER_RUNTIME={__proto__:null,c:function(H){return E.H.useMemoCache(H)}},gt.addTransitionType=Te,gt.cache=function(H){return function(){return H.apply(null,arguments)}},gt.cacheSignal=function(){return null},gt.cloneElement=function(H,fe,X){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var pe=S({},H.props),xe=H.key;if(fe!=null)for(Oe in fe.key!==void 0&&(xe=""+fe.key),fe)!C.call(fe,Oe)||Oe==="key"||Oe==="__self"||Oe==="__source"||Oe==="ref"&&fe.ref===void 0||(pe[Oe]=fe[Oe]);var Oe=arguments.length-2;if(Oe===1)pe.children=X;else if(1<Oe){for(var He=Array(Oe),Ae=0;Ae<Oe;Ae++)He[Ae]=arguments[Ae+2];pe.children=He}return G(H.type,xe,pe)},gt.createContext=function(H){return H={$$typeof:d,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:u,_context:H},H},gt.createElement=function(H,fe,X){var pe,xe={},Oe=null;if(fe!=null)for(pe in fe.key!==void 0&&(Oe=""+fe.key),fe)C.call(fe,pe)&&pe!=="key"&&pe!=="__self"&&pe!=="__source"&&(xe[pe]=fe[pe]);var He=arguments.length-2;if(He===1)xe.children=X;else if(1<He){for(var Ae=Array(He),Xe=0;Xe<He;Xe++)Ae[Xe]=arguments[Xe+2];xe.children=Ae}if(H&&H.defaultProps)for(pe in He=H.defaultProps,He)xe[pe]===void 0&&(xe[pe]=He[pe]);return G(H,Oe,xe)},gt.createRef=function(){return{current:null}},gt.forwardRef=function(H){return{$$typeof:h,render:H}},gt.isValidElement=k,gt.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:ge}},gt.memo=function(H,fe){return{$$typeof:p,type:H,compare:fe===void 0?null:fe}},gt.startTransition=Se,gt.unstable_useCacheRefresh=function(){return E.H.useCacheRefresh()},gt.use=function(H){return E.H.use(H)},gt.useActionState=function(H,fe,X){return E.H.useActionState(H,fe,X)},gt.useCallback=function(H,fe){return E.H.useCallback(H,fe)},gt.useContext=function(H){return E.H.useContext(H)},gt.useDebugValue=function(){},gt.useDeferredValue=function(H,fe){return E.H.useDeferredValue(H,fe)},gt.useEffect=function(H,fe){return E.H.useEffect(H,fe)},gt.useEffectEvent=function(H){return E.H.useEffectEvent(H)},gt.useId=function(){return E.H.useId()},gt.useImperativeHandle=function(H,fe,X){return E.H.useImperativeHandle(H,fe,X)},gt.useInsertionEffect=function(H,fe){return E.H.useInsertionEffect(H,fe)},gt.useLayoutEffect=function(H,fe){return E.H.useLayoutEffect(H,fe)},gt.useMemo=function(H,fe){return E.H.useMemo(H,fe)},gt.useOptimistic=function(H,fe){return E.H.useOptimistic(H,fe)},gt.useReducer=function(H,fe,X){return E.H.useReducer(H,fe,X)},gt.useRef=function(H){return E.H.useRef(H)},gt.useState=function(H){return E.H.useState(H)},gt.useSyncExternalStore=function(H,fe,X){return E.H.useSyncExternalStore(H,fe,X)},gt.useTransition=function(){return E.H.useTransition()},gt.version="19.3.1",gt}var Nx;function Zm(){return Nx||(Nx=1,$h.exports=DE()),$h.exports}var ep={exports:{}},On={};var Dx;function UE(){if(Dx)return On;Dx=1;var s=Zm();function t(_){var v="https://react.dev/errors/"+_;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)v+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+_+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,v,g){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:b===d?d:""+b,children:_,containerInfo:v,implementation:g}}var m=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,v){if(_==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,On.browser=function(_){return{$$typeof:u,_reason:_}},On.createPortal=function(_,v){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return h(_,v,null,g)},On.flushSync=function(_){var v=m.T,g=r.p;try{if(m.T=null,r.p=2,_)return _()}finally{m.T=v,r.p=g,r.d.f()}},On.preconnect=function(_,v){typeof _=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,r.d.C(_,v))},On.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},On.preinit=function(_,v){if(typeof _=="string"&&v&&typeof v.as=="string"){var g=v.as,b=p(g,v.crossOrigin),A=typeof v.integrity=="string"?v.integrity:void 0,U=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;g==="style"?r.d.S(_,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:b,integrity:A,fetchPriority:U}):g==="script"&&r.d.X(_,{crossOrigin:b,integrity:A,fetchPriority:U,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},On.preinitModule=function(_,v){if(typeof _=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var g=p(v.as,v.crossOrigin);r.d.M(_,{crossOrigin:g,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&r.d.M(_)},On.preload=function(_,v){if(typeof _=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var g=v.as,b=p(g,v.crossOrigin);r.d.L(_,g,{crossOrigin:b,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},On.preloadModule=function(_,v){if(typeof _=="string")if(v){var g=p(v.as,v.crossOrigin);r.d.m(_,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:g,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else r.d.m(_)},On.requestFormReset=function(_){r.d.r(_)},On.unstable_batchedUpdates=function(_,v){return _(v)},On.useFormState=function(_,v,g){return m.H.useFormState(_,v,g)},On.useFormStatus=function(){return m.H.useHostTransitionStatus()},On.version="19.3.1",On}var Ux;function LE(){if(Ux)return ep.exports;Ux=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),ep.exports=UE(),ep.exports}var Lx;function OE(){if(Lx)return Dl;Lx=1;var s=NE(),t=Zm(),i=LE();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(u(e)!==e)throw Error(r(188))}function p(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,o=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(o=c.return,o!==null){a=o;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),e;if(f===o)return m(c),n;f=f.sibling}throw Error(r(188))}if(a.return!==o.return)a=c,o=f;else{for(var y=!1,N=c.child;N;){if(N===a){y=!0,a=c,o=f;break}if(N===o){y=!0,o=c,a=f;break}N=N.sibling}if(!y){for(N=f.child;N;){if(N===a){y=!0,a=f,o=c;break}if(N===o){y=!0,o=f,a=c;break}N=N.sibling}if(!y)throw Error(r(189))}}if(a.alternate!==o)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,o,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,o,c,f))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function b(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function A(e){var n=[null,null],a=g(e);return a===null||U(n,e,a.child,{foundSelf:!1}),n}function U(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(e,n,a.child,o))return!0;a=a.sibling}return!1}function S(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var M=null,P=null;function z(e,n,a){return e===a?!0:e===n?(M=e,!0):!1}function R(e,n,a){return e===a?(P=e,!1):e===n?(P!==null&&(M=e),!0):!1}function L(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,n,a){for(var o=0,c=e;c;c=a(c))o++;c=0;for(var f=n;f;f=a(f))c++;for(;0<o-c;)e=a(e),o--;for(;0<c-o;)n=a(n),c--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var O=Object.assign,E=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),G=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),q=Symbol.for("react.profiler"),ce=Symbol.for("react.consumer"),Q=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),ge=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),Se=Symbol.for("react.activity"),Te=Symbol.for("react.legacy_hidden"),nt=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),fe=Symbol.for("react.recoverable"),X=Symbol.iterator;function pe(e){return e===null||typeof e!="object"?null:(e=X&&e[X]||e["@@iterator"],typeof e=="function"?e:null)}var xe=Symbol.for("react.client.reference");function Oe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===xe?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case B:return"Fragment";case q:return"Profiler";case k:return"StrictMode";case W:return"Suspense";case ae:return"SuspenseList";case Se:return"Activity";case H:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case G:return"Portal";case Q:return e.displayName||"Context";case ce:return(e._context.displayName||"Context")+".Consumer";case j:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ge:return n=e.displayName||null,n!==null?n:Oe(e.type)||"Memo";case re:n=e._payload,e=e._init;try{return Oe(e(n))}catch{}}return null}var He=Array.isArray,Ae=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xe=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ft={pending:!1,data:null,method:null,action:null},Mt=[],et=-1;function at(e){return{current:e}}function ot(e){0>et||(e.current=Mt[et],Mt[et]=null,et--)}function st(e,n){et++,Mt[et]=e.current,e.current=n}var mt=at(null),jt=at(null),ct=at(null),Ft=at(null);function K(e,n){switch(st(ct,n),st(jt,e),st(mt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?O_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=O_(n),e=P_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ot(mt),st(mt,e)}function nn(){ot(mt),ot(jt),ot(ct)}function Tt(e){var n=e.memoizedState;n!==null&&(lo._currentValue=n.memoizedState,st(Ft,e)),n=mt.current;var a=P_(n,e.type);n!==a&&(st(jt,e),st(mt,a))}function I(e){jt.current===e&&(ot(mt),ot(jt)),Ft.current===e&&(ot(Ft),lo._currentValue=ft)}var T,se;function oe(e){if(T===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);T=n&&n[1]||"",se=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+T+e+se}var me=!1;function Ce(e,n){if(!e||me)return"";me=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Ee=function(){throw Error()};if(Object.defineProperty(Ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ee,[])}catch(Be){var ee=Be}Reflect.construct(e,[],Ee)}else{try{Ee.call()}catch(Be){ee=Be}Ee=!1;try{var ue=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ee=!0,new e}finally{Ee&&(ue!==void 0?Object.defineProperty(e.prototype,"props",ue):delete e.prototype.props)}}}else{try{throw Error()}catch(Be){ee=Be}(Ee=e())&&typeof Ee.catch=="function"&&Ee.catch(function(){})}}catch(Be){if(Be&&ee&&typeof Be.stack=="string")return[Be.stack,ee.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),y=f[0],N=f[1];if(y&&N){var V=y.split(`
`),ne=N.split(`
`);for(c=o=0;o<V.length&&!V[o].includes("DetermineComponentFrameRoot");)o++;for(;c<ne.length&&!ne[c].includes("DetermineComponentFrameRoot");)c++;if(o===V.length||c===ne.length)for(o=V.length-1,c=ne.length-1;1<=o&&0<=c&&V[o]!==ne[c];)c--;for(;1<=o&&0<=c;o--,c--)if(V[o]!==ne[c]){if(o!==1||c!==1)do if(o--,c--,0>c||V[o]!==ne[c]){var de=`
`+V[o].replace(" at new "," at ");return e.displayName&&de.includes("<anonymous>")&&(de=de.replace("<anonymous>",e.displayName)),de}while(1<=o&&0<=c);break}}}finally{me=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?oe(a):""}function Pe(e,n){switch(e.tag){case 26:case 27:case 5:return oe(e.type);case 16:return oe("Lazy");case 13:return e.child!==n&&n!==null?oe("Suspense Fallback"):oe("Suspense");case 19:return oe("SuspenseList");case 0:case 15:return Ce(e.type,!1);case 11:return Ce(e.type.render,!1);case 1:return Ce(e.type,!0);case 31:return oe("Activity");case 30:return oe("ViewTransition");default:return""}}function ve(e){try{var n="",a=null;do n+=Pe(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var _e=Object.prototype.hasOwnProperty,Ue=s.unstable_scheduleCallback,Qe=s.unstable_cancelCallback,Ie=s.unstable_shouldYield,De=s.unstable_requestPaint,Ge=s.unstable_now,lt=s.unstable_getCurrentPriorityLevel,it=s.unstable_ImmediatePriority,$=s.unstable_UserBlockingPriority,we=s.unstable_NormalPriority,ye=s.unstable_LowPriority,ze=s.unstable_IdlePriority,Ve=s.log,Re=s.unstable_setDisableYieldValue,Ze=null,Fe=null;function Pt(e){if(typeof Ve=="function"&&Re(e),Fe&&typeof Fe.setStrictMode=="function")try{Fe.setStrictMode(Ze,e)}catch{}}var vt=Math.clz32?Math.clz32:Is,Kn=Math.log,Qn=Math.LN2;function Is(e){return e>>>=0,e===0?32:31-(Kn(e)/Qn|0)|0}var Ya=256,Sa=262144,ea=4194304;function xi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Oi(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var c=0,f=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var N=o&134217727;return N!==0?(o=N&~f,o!==0?c=xi(o):(y&=N,y!==0?c=xi(y):a||(a=N&~e,a!==0&&(c=xi(a))))):(N=o&~f,N!==0?c=xi(N):y!==0?c=xi(y):a||(a=o&~e,a!==0&&(c=xi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Pi(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Vn(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-vt(a),c=1<<o;n|=e[o],a&=~c}return n}function Bs(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Za(){var e=ea;return ea<<=1,(ea&62914560)===0&&(ea=4194304),e}function Ma(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Jn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Fs(e,n,a,o,c,f){var y=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var N=e.entanglements,V=e.expirationTimes,ne=e.hiddenUpdates;for(a=y&~a;0<a;){var de=31-vt(a),Ee=1<<de;N[de]=0,V[de]=-1;var ee=ne[de];if(ee!==null)for(ne[de]=null,de=0;de<ee.length;de++){var ue=ee[de];ue!==null&&(ue.lane&=-536870913)}a&=~Ee}o!==0&&ba(e,o,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(y&~n))}function ba(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-vt(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function Hs(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-vt(a),c=1<<o;c&n|e[o]&n&&(e[o]|=n),a&=~c}}function Ka(e,n){var a=n&-n;return a=(a&42)!==0?1:Qa(a),(a&(e.suspendedLanes|n))!==0?0:a}function Qa(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ja(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Gs(){var e=Xe.p;return e!==0?e:(e=window.event,e===void 0?32:_x(e.type))}function Vs(e,n){var a=Xe.p;try{return Xe.p=e,n()}finally{Xe.p=a}}var D=Math.random().toString(36).slice(2),J="__reactFiber$"+D,F="__reactProps$"+D,Z="__reactContainer$"+D,ie="__reactEvents$"+D,Le="__reactListeners$"+D,je="__reactHandles$"+D,Ne="__reactResources$"+D,qe="__reactMarker$"+D,Ke="__reactLoad$"+D;function dt(e){delete e[J],delete e[F],delete e[Le],delete e[je]}function ht(e){var n;if(n=e[J])return n;for(var a=e.parentNode;a;){if(n=a[Z]||a[J]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=J_(e);e!==null;){if(a=e[J])return a;e=J_(e)}return n}e=a,a=e.parentNode}return null}function $e(e){if(e=e[J]||e[Z]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function zt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function Kt(e){var n=e[Ne];return n||(n=e[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function St(e){e[qe]=!0}function kt(e){e[Ke]=void 0}var xn=new Set,We={};function fn(e,n){bt(e,n),bt(e+"Capture",n)}function bt(e,n){for(We[e]=n,e=0;e<n.length;e++)xn.add(n[e])}var $n=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),li={},zi={};function $a(e){return _e.call(zi,e)?!0:_e.call(li,e)?!1:$n.test(e)?zi[e]=!0:(li[e]=!0,!1)}var tt=!1;function an(){var e=tt;return tt=!1,e}function ci(e,n,a){if($a(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Ht(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function bn(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function hn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Go(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function WS(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var c=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Tf(e){if(!e._valueTracker){var n=Go(e)?"checked":"value";e._valueTracker=WS(e,n,""+e[n])}}function M0(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Go(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var YS=/[\n"\\]/g;function yi(e){return e.replace(YS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Af(e,n,a,o,c,f,y,N){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),n!=null?y==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+hn(n)):e.value!==""+hn(n)&&(e.value=""+hn(n)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),n!=null?y==="number"&&e.value==n?Rf(e,hn(e.value)):Rf(e,hn(n)):a!=null?Rf(e,hn(a)):o!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),N!=null&&typeof N!="function"&&typeof N!="symbol"&&typeof N!="boolean"?e.name=""+hn(N):e.removeAttribute("name")}function b0(e,n,a,o,c,f,y,N){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Tf(e);return}a=a!=null?""+hn(a):"",n=n!=null?""+hn(n):a,N||n===e.value||(e.value=n),e.defaultValue=n}o=o??c,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=N?e.checked:!!o,e.defaultChecked=!!o,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),Tf(e)}function Rf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Ar(e,n,a,o){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&o&&(e[a].defaultSelected=!0)}else{for(a=""+hn(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,o&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function E0(e,n,a){if(n!=null&&(n=""+hn(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+hn(a):""}function T0(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(r(92));if(He(o)){if(1<o.length)throw Error(r(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=hn(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),Tf(e)}function Rr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var ZS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function A0(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||ZS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function R0(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",tt=!0);for(var c in n)o=n[c],n.hasOwnProperty(c)&&a[c]!==o&&(A0(e,c,o),tt=!0)}else for(var f in n)n.hasOwnProperty(f)&&A0(e,f,n[f])}function wf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var KS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),QS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ic(e){return QS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ta(){}var Cf=null;function Nf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wr=null,Cr=null;function w0(e){var n=$e(e);if(n&&(e=n.stateNode)){var a=e[F]||null;e:switch(e=n.stateNode,n.type){case"input":if(Af(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var c=o[F]||null;if(!c)throw Error(r(90));Af(o,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&M0(o)}break e;case"textarea":E0(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&Ar(e,!!a.multiple,n,!1)}}}var Df=!1;function C0(e,n,a){if(Df)return e(n,a);Df=!0;try{var o=e(n);return o}finally{if(Df=!1,(wr!==null||Cr!==null)&&(iu(),wr&&(n=wr,e=Cr,Cr=wr=null,w0(n),e)))for(n=0;n<e.length;n++)w0(e[n])}}function Vo(e,n){var a=e.stateNode;if(a===null)return null;var o=a[F]||null;if(o===null)return null;a=o[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uf=!1;if(Ea)try{var ko={};Object.defineProperty(ko,"passive",{get:function(){Uf=!0}}),window.addEventListener("test",ko,ko),window.removeEventListener("test",ko,ko)}catch{Uf=!1}var es=null,Lf=null,ac=null;function N0(){if(ac)return ac;var e,n=Lf,a=n.length,o,c="value"in es?es.value:es.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var y=a-e;for(o=1;o<=y&&n[a-o]===c[f-o];o++);return ac=c.slice(e,1<o?1-o:void 0)}function sc(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function rc(){return!0}function D0(){return!1}function kn(e){function n(a,o,c,f,y){this._reactName=a,this._targetInst=c,this.type=o,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var N in e)e.hasOwnProperty(N)&&(a=e[N],this[N]=a?a(f):f[N]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?rc:D0,this.isPropagationStopped=D0,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=rc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=rc)},persist:function(){},isPersistent:rc}),n}var ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},oc=kn(ts),Xo=O({},ts,{view:0,detail:0}),JS=kn(Xo),Of,Pf,jo,lc=O({},Xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:If,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==jo&&(jo&&e.type==="mousemove"?(Of=e.screenX-jo.screenX,Pf=e.screenY-jo.screenY):Pf=Of=0,jo=e),Of)},movementY:function(e){return"movementY"in e?e.movementY:Pf}}),U0=kn(lc),$S=O({},lc,{dataTransfer:0}),eM=kn($S),tM=O({},Xo,{relatedTarget:0}),zf=kn(tM),nM=O({},ts,{animationName:0,elapsedTime:0,pseudoElement:0}),iM=kn(nM),aM=O({},ts,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sM=kn(aM),rM=O({},ts,{data:0}),L0=kn(rM),oM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=cM[e])?!!n[e]:!1}function If(){return uM}var fM=O({},Xo,{key:function(e){if(e.key){var n=oM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=sc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?lM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:If,charCode:function(e){return e.type==="keypress"?sc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?sc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),dM=kn(fM),hM=O({},lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),O0=kn(hM),pM=O({},ts,{submitter:0}),mM=kn(pM),gM=O({},Xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:If}),vM=kn(gM),_M=O({},ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),xM=kn(_M),yM=O({},lc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),SM=kn(yM),MM=O({},ts,{newState:0,oldState:0,source:0}),bM=kn(MM),EM=[9,13,27,32],Bf=Ea&&"CompositionEvent"in window,qo=null;Ea&&"documentMode"in document&&(qo=document.documentMode);var TM=Ea&&"TextEvent"in window&&!qo,P0=Ea&&(!Bf||qo&&8<qo&&11>=qo),z0=" ",I0=!1;function B0(e,n){switch(e){case"keyup":return EM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function F0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Nr=!1;function AM(e,n){switch(e){case"compositionend":return F0(n);case"keypress":return n.which!==32?null:(I0=!0,z0);case"textInput":return e=n.data,e===z0&&I0?null:e;default:return null}}function RM(e,n){if(Nr)return e==="compositionend"||!Bf&&B0(e,n)?(e=N0(),ac=Lf=es=null,Nr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return P0&&n.locale!=="ko"?null:n.data;default:return null}}var wM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function H0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!wM[e.type]:n==="textarea"}function G0(e,n,a,o){wr?Cr?Cr.push(o):Cr=[o]:wr=o,n=cu(n,"onChange"),0<n.length&&(a=new oc("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var Wo=null,Yo=null;function CM(e){w_(e,0)}function cc(e){var n=zt(e);if(M0(n))return e}function V0(e,n){if(e==="change")return n}var k0=!1;if(Ea){var Ff;if(Ea){var Hf="oninput"in document;if(!Hf){var X0=document.createElement("div");X0.setAttribute("oninput","return;"),Hf=typeof X0.oninput=="function"}Ff=Hf}else Ff=!1;k0=Ff&&(!document.documentMode||9<document.documentMode)}function j0(){Wo&&(Wo.detachEvent("onpropertychange",q0),Yo=Wo=null)}function q0(e){if(e.propertyName==="value"&&cc(Yo)){var n=[];G0(n,Yo,e,Nf(e)),C0(CM,n)}}function NM(e,n,a){e==="focusin"?(j0(),Wo=n,Yo=a,Wo.attachEvent("onpropertychange",q0)):e==="focusout"&&j0()}function DM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return cc(Yo)}function UM(e,n){if(e==="click")return cc(n)}function LM(e,n){if(e==="input"||e==="change")return cc(n)}function OM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ui=typeof Object.is=="function"?Object.is:OM;function Zo(e,n){if(ui(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var c=a[o];if(!_e.call(n,c)||!ui(e[c],n[c]))return!1}return!0}function Gf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function W0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Y0(e,n){var a=W0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=W0(a)}}function Z0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Z0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function K0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Gf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Gf(e.document)}return n}function Vf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var PM=Ea&&"documentMode"in document&&11>=document.documentMode,Dr=null,kf=null,Ko=null,Xf=!1;function Q0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Xf||Dr==null||Dr!==Gf(o)||(o=Dr,"selectionStart"in o&&Vf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Ko&&Zo(Ko,o)||(Ko=o,o=cu(kf,"onSelect"),0<o.length&&(n=new oc("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=Dr)))}function ks(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ur={animationend:ks("Animation","AnimationEnd"),animationiteration:ks("Animation","AnimationIteration"),animationstart:ks("Animation","AnimationStart"),transitionrun:ks("Transition","TransitionRun"),transitionstart:ks("Transition","TransitionStart"),transitioncancel:ks("Transition","TransitionCancel"),transitionend:ks("Transition","TransitionEnd")},jf={},J0={};Ea&&(J0=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function Xs(e){if(jf[e])return jf[e];if(!Ur[e])return e;var n=Ur[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in J0)return jf[e]=n[a];return e}var $0=Xs("animationend"),eg=Xs("animationiteration"),tg=Xs("animationstart"),zM=Xs("transitionrun"),IM=Xs("transitionstart"),BM=Xs("transitioncancel"),ng=Xs("transitionend"),ig=new Map,qf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qf.push("scrollEnd");function Ii(e,n){ig.set(e,n),fn(n,[e])}var FM=0;function Ta(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Gi.identifierPrefix;var a=FM++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function ag(e){if(e==null||typeof e=="string")return e;var n=null,a=Jr;if(a!==null)for(var o=0;o<a.length;o++){var c=e[a[o]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function Aa(e,n){return e=ag(e),n=ag(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var uc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],Lr=0,Wf=0;function fc(){for(var e=Lr,n=Wf=Lr=0;n<e;){var a=Si[n];Si[n++]=null;var o=Si[n];Si[n++]=null;var c=Si[n];Si[n++]=null;var f=Si[n];if(Si[n++]=null,o!==null&&c!==null){var y=o.pending;y===null?c.next=c:(c.next=y.next,y.next=c),o.pending=c}f!==0&&sg(a,c,f)}}function dc(e,n,a,o){Si[Lr++]=e,Si[Lr++]=n,Si[Lr++]=a,Si[Lr++]=o,Wf|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Yf(e,n,a,o){return dc(e,n,a,o),hc(e)}function js(e,n){return dc(e,null,null,n),hc(e)}function sg(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-vt(a),e=f.hiddenUpdates,o=e[c],o===null?e[c]=[n]:o.push(n),n.lane=a|536870912),f):null}function hc(e){if(50<_l)throw _l=0,nu=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Or={};function HM(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(e,n,a,o){return new HM(e,n,a,o)}function Zf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ra(e,n){var a=e.alternate;return a===null?(a=ei(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function rg(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function pc(e,n,a,o,c,f){var y=0;if(o=e,typeof o=="function")Zf(o)&&(y=1);else if(typeof o=="string")y=pE(e,a,mt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(o){case Se:return e=ei(31,a,n,c),e.elementType=Se,e.lanes=f,e;case B:return qs(a.children,c,f,n);case k:y=8,c|=24;break;case q:return e=ei(12,a,n,c|2),e.elementType=q,e.lanes=f,e;case W:return e=ei(13,a,n,c),e.elementType=W,e.lanes=f,e;case ae:return e=ei(19,a,n,c),e.elementType=ae,e.lanes=f,e;case Te:case H:return e=c|32,e=ei(30,a,n,e),e.elementType=H,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case Q:y=10;break e;case ce:y=9;break e;case j:y=11;break e;case ge:y=14;break e;case re:y=16,o=null;break e}y=29,a=Error(r(130,e===null?"null":typeof e,"")),o=null}return n=ei(y,a,n,c),n.elementType=e,n.type=o,n.lanes=f,n}function qs(e,n,a,o){return e=ei(7,e,o,n),e.lanes=a,e}function Kf(e,n,a){return e=ei(6,e,null,n),e.lanes=a,e}function og(e){var n=ei(18,null,null,0);return n.stateNode=e,n}function Qf(e,n,a){return n=ei(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var lg=new WeakMap;function Mi(e,n){if(typeof e=="object"&&e!==null){var a=lg.get(e);return a!==void 0?a:(n={value:e,source:n,stack:ve(n)},lg.set(e,n),n)}return{value:e,source:n,stack:ve(n)}}var Pr=[],zr=0,mc=null,Qo=0,bi=[],Ei=0,ns=null,na=1,ia="";function wa(e,n){Pr[zr++]=Qo,Pr[zr++]=mc,mc=e,Qo=n}function cg(e,n,a){bi[Ei++]=na,bi[Ei++]=ia,bi[Ei++]=ns,ns=e;var o=na;e=ia;var c=32-vt(o)-1;o&=~(1<<c),a+=1;var f=32-vt(n)+c;if(30<f){var y=c-c%5;f=(o&(1<<y)-1).toString(32),o>>=y,c-=y,na=1<<32-vt(n)+c|a<<c|o,ia=f+e}else na=1<<f|a<<c|o,ia=e}function gc(e){e.return!==null&&(wa(e,1),cg(e,1,0))}function Jf(e){for(;e===mc;)mc=Pr[--zr],Pr[zr]=null,Qo=Pr[--zr],Pr[zr]=null;for(;e===ns;)ns=bi[--Ei],bi[Ei]=null,ia=bi[--Ei],bi[Ei]=null,na=bi[--Ei],bi[Ei]=null}function ug(e,n){bi[Ei++]=na,bi[Ei++]=ia,bi[Ei++]=ns,na=n.id,ia=n.overflow,ns=e}var En=null,$t=null,At=!1,is=null,Ti=!1,$f=Error(r(519));function as(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jo(Mi(n,e)),$f}function fg(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[J]=e,n[F]=o,a){case"dialog":wt("cancel",n),wt("close",n);break;case"iframe":case"object":case"embed":wt("load",n);break;case"video":case"audio":for(a=0;a<yl.length;a++)wt(yl[a],n);break;case"source":wt("error",n);break;case"img":case"image":case"link":wt("error",n),wt("load",n);break;case"details":wt("toggle",n);break;case"input":wt("invalid",n),b0(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":wt("invalid",n);break;case"textarea":wt("invalid",n),T0(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||U_(n.textContent,a)?(o.popover!=null&&(wt("beforetoggle",n),wt("toggle",n)),o.onScroll!=null&&wt("scroll",n),o.onScrollEnd!=null&&wt("scrollend",n),o.onClick!=null&&(n.onclick=ta),n=!0):n=!1,n||as(e,!0)}function vc(e){for(En=e.return;En;)switch(En.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:En=En.return}}function Ir(e){if(e!==En)return!1;if(!At)return vc(e),At=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Ch(e.type,e.memoizedProps)),a=!a),a&&$t&&as(e),vc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));$t=Q_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));$t=Q_(e)}else n===27?(n=$t,ys(e.type)?(e=Bh,Bh=null,$t=e):$t=n):$t=En?Ri(e.stateNode.nextSibling):null;return!0}function Ws(){$t=En=null,At=!1}function ed(){var e=is;return e!==null&&(ii===null?ii=e:ii.push.apply(ii,e),is=null),e}function Jo(e){is===null?is=[e]:is.push(e)}var td=at(null),Ys=null,Ca=null;function ss(e,n,a){st(td,n._currentValue),n._currentValue=a}function Na(e){e._currentValue=td.current,ot(td)}function _c(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function nd(e,n,a,o){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var y=c.child;f=f.firstContext;e:for(;f!==null;){var N=f;f=c;for(var V=0;V<n.length;V++)if(N.context===n[V]){f.lanes|=a,N=f.alternate,N!==null&&(N.lanes|=a),_c(f.return,a,e),o||(y=null);break e}f=N.next}}else if(c.tag===18){if(y=c.return,y===null)throw Error(r(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),_c(y,a,e),y=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,y=c.alternate,y!==null&&(y.lanes|=a),_c(c.return,a,e),y=c.child,y=y!==null?y.sibling:null):y=c.child;if(y!==null)y.return=c;else for(y=c;y!==null;){if(y===e){y=null;break}if(c=y.sibling,c!==null){c.return=y.return,y=c;break}y=y.return}c=y}}function Zs(e,n,a,o){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var y=c.alternate;if(y===null)throw Error(r(387));if(y=y.memoizedProps,y!==null){var N=c.type;ui(c.pendingProps.value,y.value)||(e!==null?e.push(N):e=[N])}}else if(c===Ft.current){if(y=c.alternate,y===null)throw Error(r(387));y.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(lo):e=[lo])}c=c.return}return e!==null&&nd(n,e,a,o),n.flags|=262144,e!==null}function xc(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ks(e){Ys=e,Ca=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Cn(e){return dg(Ys,e)}function yc(e,n){return Ys===null&&Ks(e),dg(e,n)}function dg(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ca===null){if(e===null)throw Error(r(308));Ca=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ca=Ca.next=n;return a}var GM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},VM=s.unstable_scheduleCallback,kM=s.unstable_NormalPriority,pn={$$typeof:Q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function id(){return{controller:new GM,data:new Map,refCount:0}}function $o(e){e.refCount--,e.refCount===0&&VM(kM,function(){e.controller.abort()})}function hg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var el=null;function XM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var tl=null,ad=0,Qs=0,Br=null;function jM(e,n){if(tl===null){var a=tl=[];ad=0,Qs=yh(),Br={status:"pending",value:void 0,then:function(o){a.push(o)}}}return ad++,n.then(pg,pg),n}function pg(){if(--ad===0&&(el=null,tl!==null)){Br!==null&&(Br.status="fulfilled");var e=tl;tl=null,Qs=0,Br=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function qM(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(o.status="rejected",o.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),o}var mg=Ae.S;Ae.S=function(e,n){if(o_=Ge(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&jM(e,n),el!==null)for(var a=no;a!==null;)hg(a,el),a=a.next;if(a=e.types,a!==null){for(var o=no;o!==null;)hg(o,a),o=o.next;if(Qs!==0){o=el,o===null&&(o=el=[]);for(var c=0;c<a.length;c++){var f=a[c];o.indexOf(f)===-1&&o.push(f)}}}mg!==null&&mg(e,n)};var Js=at(null);function sd(){var e=Js.current;return e!==null?e:Jt.pooledCache}function Sc(e,n){n===null?st(Js,Js.current):st(Js,n.pool)}function gg(){var e=sd();return e===null?null:{parent:pn._currentValue,pool:e}}var Fr=Error(r(460)),rd=Error(r(474)),Mc=Error(r(542)),bc={then:function(){}};function vg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function _g(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ta,ta),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,yg(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(ta,ta);else{if(e=Jt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=o}},function(o){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,yg(e),e}throw er=n,Fr}}function $s(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(er=a,Fr):a}}var er=null;function xg(){if(er===null)throw Error(r(459));var e=er;return er=null,e}function yg(e){if(e===Fr||e===Mc)throw Error(r(483))}var Hr=null,nl=0;function Ec(e){var n=nl;return nl+=1,Hr===null&&(Hr=[]),_g(Hr,e,n)}function rs(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Tc(e,n){throw n.$$typeof===E?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Sg(e){function n(te,Y){if(e){var le=te.deletions;le===null?(te.deletions=[Y],te.flags|=16):le.push(Y)}}function a(te,Y){if(!e)return null;for(;Y!==null;)n(te,Y),Y=Y.sibling;return null}function o(te){for(var Y=new Map;te!==null;)te.key===null?Y.set(te.index,te):Y.set(te.key,te),te=te.sibling;return Y}function c(te,Y){return te=Ra(te,Y),te.index=0,te.sibling=null,te}function f(te,Y,le){return te.index=le,e?(le=te.alternate,le!==null?(le=le.index,le<Y?(te.flags|=2,Y):le):(te.flags|=134217730,Y)):(te.flags|=1048576,Y)}function y(te){return e&&te.alternate===null&&(te.flags|=134217730),te}function N(te,Y,le,be){return Y===null||Y.tag!==6?(Y=Kf(le,te.mode,be),Y.return=te,Y):(Y=c(Y,le),Y.return=te,Y)}function V(te,Y,le,be){var Ye=le.type;return Ye===B?(te=de(te,Y,le.props.children,be,le.key),rs(te,le),te):Y!==null&&(Y.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===re&&$s(Ye)===Y.type)?(Y=c(Y,le.props),rs(Y,le),Y.return=te,Y):(Y=pc(le.type,le.key,le.props,null,te.mode,be),rs(Y,le),Y.return=te,Y)}function ne(te,Y,le,be){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==le.containerInfo||Y.stateNode.implementation!==le.implementation?(Y=Qf(le,te.mode,be),Y.return=te,Y):(Y=c(Y,le.children||[]),Y.return=te,Y)}function de(te,Y,le,be,Ye){return Y===null||Y.tag!==7?(Y=qs(le,te.mode,be,Ye),Y.return=te,Y):(Y=c(Y,le),Y.return=te,Y)}function Ee(te,Y,le){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=Kf(""+Y,te.mode,le),Y.return=te,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case C:return le=pc(Y.type,Y.key,Y.props,null,te.mode,le),rs(le,Y),le.return=te,le;case G:return Y=Qf(Y,te.mode,le),Y.return=te,Y;case re:return Y=$s(Y),Ee(te,Y,le)}if(He(Y)||pe(Y))return Y=qs(Y,te.mode,le,null),Y.return=te,Y;if(typeof Y.then=="function")return Ee(te,Ec(Y),le);if(Y.$$typeof===Q)return Ee(te,yc(te,Y),le);Tc(te,Y)}return null}function ee(te,Y,le,be){var Ye=Y!==null?Y.key:null;if(typeof le=="string"&&le!==""||typeof le=="number"||typeof le=="bigint")return Ye!==null?null:N(te,Y,""+le,be);if(typeof le=="object"&&le!==null){switch(le.$$typeof){case C:return le.key===Ye?V(te,Y,le,be):null;case G:return le.key===Ye?ne(te,Y,le,be):null;case re:return le=$s(le),ee(te,Y,le,be)}if(He(le)||pe(le))return Ye!==null?null:de(te,Y,le,be,null);if(typeof le.then=="function")return ee(te,Y,Ec(le),be);if(le.$$typeof===Q)return ee(te,Y,yc(te,le),be);Tc(te,le)}return null}function ue(te,Y,le,be,Ye){if(typeof be=="string"&&be!==""||typeof be=="number"||typeof be=="bigint")return te=te.get(le)||null,N(Y,te,""+be,Ye);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case C:return te=te.get(be.key===null?le:be.key)||null,V(Y,te,be,Ye);case G:return te=te.get(be.key===null?le:be.key)||null,ne(Y,te,be,Ye);case re:return be=$s(be),ue(te,Y,le,be,Ye)}if(He(be)||pe(be))return te=te.get(le)||null,de(Y,te,be,Ye,null);if(typeof be.then=="function")return ue(te,Y,le,Ec(be),Ye);if(be.$$typeof===Q)return ue(te,Y,le,yc(Y,be),Ye);Tc(Y,be)}return null}function Be(te,Y,le,be){for(var Ye=null,Ut=null,rt=Y,ut=Y=0,vn=null;rt!==null&&ut<le.length;ut++){rt.index>ut?(vn=rt,rt=null):vn=rt.sibling;var It=ee(te,rt,le[ut],be);if(It===null){rt===null&&(rt=vn);break}e&&rt&&It.alternate===null&&n(te,rt),Y=f(It,Y,ut),Ut===null?Ye=It:Ut.sibling=It,Ut=It,rt=vn}if(ut===le.length)return a(te,rt),At&&wa(te,ut),Ye;if(rt===null){for(;ut<le.length;ut++)rt=Ee(te,le[ut],be),rt!==null&&(Y=f(rt,Y,ut),Ut===null?Ye=rt:Ut.sibling=rt,Ut=rt);return At&&wa(te,ut),Ye}for(rt=o(rt);ut<le.length;ut++)vn=ue(rt,te,ut,le[ut],be),vn!==null&&(e&&(It=vn.alternate,It!==null&&rt.delete(It.key===null?ut:It.key)),Y=f(vn,Y,ut),Ut===null?Ye=vn:Ut.sibling=vn,Ut=vn);return e&&rt.forEach(function(Ts){return n(te,Ts)}),At&&wa(te,ut),Ye}function Je(te,Y,le,be){if(le==null)throw Error(r(151));for(var Ye=null,Ut=null,rt=Y,ut=Y=0,vn=null,It=le.next();rt!==null&&!It.done;ut++,It=le.next()){rt.index>ut?(vn=rt,rt=null):vn=rt.sibling;var Ts=ee(te,rt,It.value,be);if(Ts===null){rt===null&&(rt=vn);break}e&&rt&&Ts.alternate===null&&n(te,rt),Y=f(Ts,Y,ut),Ut===null?Ye=Ts:Ut.sibling=Ts,Ut=Ts,rt=vn}if(It.done)return a(te,rt),At&&wa(te,ut),Ye;if(rt===null){for(;!It.done;ut++,It=le.next())It=Ee(te,It.value,be),It!==null&&(Y=f(It,Y,ut),Ut===null?Ye=It:Ut.sibling=It,Ut=It);return At&&wa(te,ut),Ye}for(rt=o(rt);!It.done;ut++,It=le.next())It=ue(rt,te,ut,It.value,be),It!==null&&(e&&(vn=It.alternate,vn!==null&&rt.delete(vn.key===null?ut:vn.key)),Y=f(It,Y,ut),Ut===null?Ye=It:Ut.sibling=It,Ut=It);return e&&rt.forEach(function(AE){return n(te,AE)}),At&&wa(te,ut),Ye}function yt(te,Y,le,be){if(typeof le=="object"&&le!==null&&le.type===B&&le.key===null&&le.props.ref===void 0&&(le=le.props.children),typeof le=="object"&&le!==null){switch(le.$$typeof){case C:e:{for(var Ye=le.key;Y!==null;){if(Y.key===Ye){if(Ye=le.type,Ye===B){if(Y.tag===7){a(te,Y.sibling),be=c(Y,le.props.children),rs(be,le),be.return=te,te=be;break e}}else if(Y.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===re&&$s(Ye)===Y.type){a(te,Y.sibling),be=c(Y,le.props),rs(be,le),be.return=te,te=be;break e}a(te,Y);break}else n(te,Y);Y=Y.sibling}le.type===B?(be=qs(le.props.children,te.mode,be,le.key),rs(be,le),be.return=te,te=be):(be=pc(le.type,le.key,le.props,null,te.mode,be),rs(be,le),be.return=te,te=be)}return y(te);case G:e:{for(Ye=le.key;Y!==null;){if(Y.key===Ye)if(Y.tag===4&&Y.stateNode.containerInfo===le.containerInfo&&Y.stateNode.implementation===le.implementation){a(te,Y.sibling),be=c(Y,le.children||[]),be.return=te,te=be;break e}else{a(te,Y);break}else n(te,Y);Y=Y.sibling}be=Qf(le,te.mode,be),be.return=te,te=be}return y(te);case re:return le=$s(le),yt(te,Y,le,be)}if(He(le))return Be(te,Y,le,be);if(pe(le)){if(Ye=pe(le),typeof Ye!="function")throw Error(r(150));return le=Ye.call(le),Je(te,Y,le,be)}if(typeof le.then=="function")return yt(te,Y,Ec(le),be);if(le.$$typeof===Q)return yt(te,Y,yc(te,le),be);Tc(te,le)}return typeof le=="string"&&le!==""||typeof le=="number"||typeof le=="bigint"?(le=""+le,Y!==null&&Y.tag===6?(a(te,Y.sibling),be=c(Y,le),be.return=te,te=be):(a(te,Y),be=Kf(le,te.mode,be),be.return=te,te=be),y(te)):a(te,Y)}return function(te,Y,le,be){try{nl=0;var Ye=yt(te,Y,le,be);return Hr=null,Ye}catch(rt){if(rt===Fr||rt===Mc)throw rt;var Ut=ei(29,rt,null,te.mode);return Ut.lanes=be,Ut.return=te,Ut}}}var tr=Sg(!0),Mg=Sg(!1),os=!1;function od(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ld(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ls(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function cs(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Gt&2)!==0){var c=o.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),o.pending=n,n=hc(e),sg(e,null,a),n}return dc(e,o,n,a),hc(e)}function il(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Hs(e,a)}}function cd(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:o.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var ud=!1;function al(){if(ud){var e=Br;if(e!==null)throw e}}function sl(e,n,a,o){ud=!1;var c=e.updateQueue;os=!1;var f=c.firstBaseUpdate,y=c.lastBaseUpdate,N=c.shared.pending;if(N!==null){c.shared.pending=null;var V=N,ne=V.next;V.next=null,y===null?f=ne:y.next=ne,y=V;var de=e.alternate;de!==null&&(de=de.updateQueue,N=de.lastBaseUpdate,N!==y&&(N===null?de.firstBaseUpdate=ne:N.next=ne,de.lastBaseUpdate=V))}if(f!==null){var Ee=c.baseState;y=0,de=ne=V=null,N=f;do{var ee=N.lane&-536870913,ue=ee!==N.lane;if(ue?(Dt&ee)===ee:(o&ee)===ee){ee!==0&&ee===Qs&&(ud=!0),de!==null&&(de=de.next={lane:0,tag:N.tag,payload:N.payload,callback:null,next:null});e:{var Be=e,Je=N;ee=n;var yt=a;switch(Je.tag){case 1:if(Be=Je.payload,typeof Be=="function"){Ee=Be.call(yt,Ee,ee);break e}Ee=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=Je.payload,ee=typeof Be=="function"?Be.call(yt,Ee,ee):Be,ee==null)break e;Ee=O({},Ee,ee);break e;case 2:os=!0}}ee=N.callback,ee!==null&&(e.flags|=64,ue&&(e.flags|=8192),ue=c.callbacks,ue===null?c.callbacks=[ee]:ue.push(ee))}else ue={lane:ee,tag:N.tag,payload:N.payload,callback:N.callback,next:null},de===null?(ne=de=ue,V=Ee):de=de.next=ue,y|=ee;if(N=N.next,N===null){if(N=c.shared.pending,N===null)break;ue=N,N=ue.next,ue.next=null,c.lastBaseUpdate=ue,c.shared.pending=null}}while(!0);de===null&&(V=Ee),c.baseState=V,c.firstBaseUpdate=ne,c.lastBaseUpdate=de,f===null&&(c.shared.lanes=0),gs|=y,e.lanes=y,e.memoizedState=Ee}}function bg(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Eg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)bg(a[e],n)}var us=at(null),Ac=at(0);function Tg(e,n){e=Pa,st(Ac,e),st(us,n),Pa=e|n.baseLanes}function fd(){st(Ac,Pa),st(us,us.current)}function dd(){Pa=Ac.current,ot(us),ot(Ac)}var Nn=at(null),In=null;function fs(e){var n=e.alternate;st(Dn,Dn.current&1),st(Nn,e),In===null&&(n===null||us.current!==null||n.memoizedState!==null)&&(In=e)}function hd(e){st(Dn,Dn.current),st(Nn,e),In===null&&(In=e)}function Ag(e){e.tag===22?(st(Dn,Dn.current),st(Nn,e),In===null&&(In=e)):ds()}function ds(){st(Dn,Dn.current),st(Nn,Nn.current)}function fi(e){ot(Nn),In===e&&(In=null),ot(Dn)}var Dn=at(0);function rl(e,n){st(Nn,Nn.current),st(Dn,n)}function pd(e){ot(Dn),ot(Nn),In===e&&(In=null)}function Rc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||zh(a)||Ih(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Da=0,xt=null,Qt=null,mn=null,wc=!1,Gr=!1,nr=!1,Cc=0,ol=0,Vr=null,WM=0;function ln(){throw Error(r(321))}function md(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ui(e[a],n[a]))return!1;return!0}function gd(e,n,a,o,c,f){return Da=f,xt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ae.H=e===null||e.memoizedState===null?cv:uv,nr=!1,f=a(o,c),nr=!1,Gr&&(f=wg(n,a,o,c)),Rg(e),f}function Rg(e){Ae.H=zc;var n=Qt!==null&&Qt.next!==null;if(Da=0,mn=Qt=xt=null,wc=!1,ol=0,Vr=null,n)throw Error(r(300));e===null||gn||(e=e.dependencies,e!==null&&xc(e)&&(gn=!0))}function wg(e,n,a,o){xt=e;var c=0;do{if(Gr&&(Vr=null),ol=0,Gr=!1,25<=c)throw Error(r(301));if(c+=1,mn=Qt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ae.H=tb,f=n(a,o)}while(Gr);return f}function YM(){var e=Ae.H,n=e.useState()[0];return n=typeof n.then=="function"?ll(n):n,e=e.useState()[0],(Qt!==null?Qt.memoizedState:null)!==e&&(xt.flags|=1024),n}function vd(){var e=Cc!==0;return Cc=0,e}function _d(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function xd(e){if(wc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}wc=!1}Da=0,mn=Qt=xt=null,Gr=!1,ol=Cc=0,Vr=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?xt.memoizedState=mn=e:mn=mn.next=e,mn}function dn(){if(Qt===null){var e=xt.alternate;e=e!==null?e.memoizedState:null}else e=Qt.next;var n=mn===null?xt.memoizedState:mn.next;if(n!==null)mn=n,Qt=e;else{if(e===null)throw xt.alternate===null?Error(r(467)):Error(r(310));Qt=e,e={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},mn===null?xt.memoizedState=mn=e:mn=mn.next=e}return mn}function Nc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ll(e){var n=ol;return ol+=1,Vr===null&&(Vr=[]),e=_g(Vr,e,n),n=xt,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Ae.H=n===null||n.memoizedState===null?cv:uv),e}function Dc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ll(e);if(e.$$typeof===fe)return;if(e.$$typeof===Q)return Cn(e)}throw Error(r(438,String(e)))}function yd(e){var n=null,a=xt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=xt.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Nc(),xt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=nt;return n.index++,a}function Ua(e,n){return typeof n=="function"?n(e):n}function Uc(e){var n=dn();return Sd(n,Qt,e)}function Sd(e,n,a){var o=e.queue;if(o===null)throw Error(r(311));o.lastRenderedReducer=a;var c=e.baseQueue,f=o.pending;if(f!==null){if(c!==null){var y=c.next;c.next=f.next,f.next=y}n.baseQueue=c=f,o.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var N=y=null,V=null,ne=n,de=!1;do{var Ee=ne.lane&-536870913;if(Ee!==ne.lane?(Dt&Ee)===Ee:(Da&Ee)===Ee){var ee=ne.revertLane;if(ee===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),Ee===Qs&&(de=!0);else if((Da&ee)===ee){ne=ne.next,ee===Qs&&(de=!0);continue}else Ee={lane:0,revertLane:ne.revertLane,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},V===null?(N=V=Ee,y=f):V=V.next=Ee,xt.lanes|=ee,gs|=ee;Ee=ne.action,nr&&a(f,Ee),f=ne.hasEagerState?ne.eagerState:a(f,Ee)}else ee={lane:Ee,revertLane:ne.revertLane,gesture:ne.gesture,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},V===null?(N=V=ee,y=f):V=V.next=ee,xt.lanes|=Ee,gs|=Ee;ne=ne.next}while(ne!==null&&ne!==n);if(V===null?y=f:V.next=N,!ui(f,e.memoizedState)&&(gn=!0,de&&(a=Br,a!==null)))throw a;e.memoizedState=f,e.baseState=y,e.baseQueue=V,o.lastRenderedState=f}return c===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function Md(e){var n=dn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var o=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var y=c=c.next;do f=e(f,y.action),y=y.next;while(y!==c);ui(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function Cg(e,n,a){var o=xt,c=dn(),f=At;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var y=!ui((Qt||c).memoizedState,a);if(y&&(c.memoizedState=a,gn=!0),c=c.queue,Td(Ug.bind(null,o,c,e),[e]),e=c.getSnapshot!==n||y||mn!==null&&(mn.memoizedState.tag&1)!==0,kr(e?9:8,{destroy:void 0},Dg.bind(null,o,c,a,n),null),e){if(o.flags|=2048,Jt===null)throw Error(r(349));f||(Da&127)!==0||Ng(o,n,a)}return a}function Ng(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=xt.updateQueue,n===null?(n=Nc(),xt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Dg(e,n,a,o){n.value=a,n.getSnapshot=o,Lg(n)&&Og(e)}function Ug(e,n,a){return a(function(){Lg(n)&&Og(e)})}function Lg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ui(e,a)}catch{return!0}}function Og(e){var n=js(e,2);n!==null&&ai(n,e,2)}function bd(e){var n=Xn();if(typeof e=="function"){var a=e;if(e=a(),nr){Pt(!0);try{a()}finally{Pt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:e},n}function Pg(e,n,a,o){return e.baseState=a,Sd(e,Qt,typeof o=="function"?o:Ua)}function ZM(e,n,a,o,c){if(Pc(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};Ae.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,zg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function zg(e,n){var a=n.action,o=n.payload,c=e.state;if(n.isTransition){var f=Ae.T,y={};y.types=f!==null?f.types:null,Ae.T=y;try{var N=a(c,o),V=Ae.S;V!==null&&V(y,N),Ig(e,n,N)}catch(ne){Ed(e,n,ne)}finally{f!==null&&y.types!==null&&(f.types=y.types),Ae.T=f}}else try{f=a(c,o),Ig(e,n,f)}catch(ne){Ed(e,n,ne)}}function Ig(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){Bg(e,n,o)},function(o){return Ed(e,n,o)}):Bg(e,n,a)}function Bg(e,n,a){n.status="fulfilled",n.value=a,Fg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,zg(e,a)))}function Ed(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,Fg(n),n=n.next;while(n!==o)}e.action=null}function Fg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Hg(e,n){return n}function Gg(e,n){if(At){var a=Jt.formState;if(a!==null){e:{var o=xt;if(At){if($t){t:{for(var c=$t,f=Ti;c.nodeType!==8;){if(!f){c=null;break t}if(c=Ri(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){$t=Ri(c.nextSibling),o=c.data==="F!";break e}}as(o)}o=!1}o&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hg,lastRenderedState:n},a.queue=o,a=rv.bind(null,xt,o),o.dispatch=a,o=bd(!1),f=Nd.bind(null,xt,!1,o.queue),o=Xn(),c={state:n,dispatch:null,action:e,pending:null},o.queue=c,a=ZM.bind(null,xt,c,f,a),c.dispatch=a,o.memoizedState=e,[n,a,!1]}function Vg(e){var n=dn();return kg(n,Qt,e)}function kg(e,n,a){if(n=Sd(e,n,Hg)[0],e=Uc(Ua)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=ll(n)}catch(y){throw y===Fr?Mc:y}else o=n;n=dn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(xt.flags|=2048,kr(9,{destroy:void 0},KM.bind(null,c,a),null)),[o,f,e]}function KM(e,n){e.action=n}function Xg(e){var n=dn(),a=Qt;if(a!==null)return kg(n,a,e);dn(),n=n.memoizedState,a=dn();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function kr(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=xt.updateQueue,n===null&&(n=Nc(),xt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function jg(){return dn().memoizedState}function Lc(e,n,a,o){var c=Xn();xt.flags|=e,c.memoizedState=kr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Oc(e,n,a,o){var c=dn();o=o===void 0?null:o;var f=c.memoizedState.inst;Qt!==null&&o!==null&&md(o,Qt.memoizedState.deps)?c.memoizedState=kr(n,f,a,o):(xt.flags|=e,c.memoizedState=kr(1|n,f,a,o))}function qg(e,n){Lc(8390656,8,e,n)}function Td(e,n){Oc(2048,8,e,n)}function QM(e){xt.flags|=4;var n=xt.updateQueue;if(n===null)n=Nc(),xt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Wg(e){var n=dn().memoizedState;return QM({ref:n,nextImpl:e}),function(){if((Gt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Yg(e,n){return Oc(4,2,e,n)}function Zg(e,n){return Oc(4,4,e,n)}function Kg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Qg(e,n,a){a=a!=null?a.concat([e]):null,Oc(4,4,Kg.bind(null,n,e),a)}function Ad(){}function Jg(e,n){var a=dn();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&md(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function $g(e,n){var a=dn();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&md(n,o[1]))return o[0];if(o=e(),nr){Pt(!0);try{e()}finally{Pt(!1)}}return a.memoizedState=[o,n],o}function Rd(e,n,a){return a===void 0||(Da&1073741824)!==0&&(Dt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=c_(),xt.lanes|=e,gs|=e,a)}function ev(e,n,a,o){return ui(a,n)?a:us.current!==null?(e=Rd(e,a,o),ui(e,n)||(gn=!0),e):(Da&106)===0||(Da&1073741824)!==0&&(Dt&261930)===0?(gn=!0,e.memoizedState=a):(e=c_(),xt.lanes|=e,gs|=e,n)}function tv(e,n,a,o,c){var f=Xe.p;Xe.p=f!==0&&8>f?f:8;var y=Ae.T,N={};N.types=y!==null?y.types:null,Ae.T=N,Nd(e,!1,n,a);try{var V=c(),ne=Ae.S;if(ne!==null&&ne(N,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var de=qM(V,o);cl(e,n,de,mi(e))}else cl(e,n,o,mi(e))}catch(Ee){cl(e,n,{then:function(){},status:"rejected",reason:Ee},mi())}finally{Xe.p=f,y!==null&&N.types!==null&&(y.types=N.types),Ae.T=y}}function JM(){}function wd(e,n,a,o){if(e.tag!==5)throw Error(r(476));var c=nv(e).queue;tv(e,c,n,ft,a===null?JM:function(){return iv(e),a(o)})}function nv(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:ft,baseState:ft,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:ft},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function iv(e){var n=nv(e);n.next===null&&(n=e.alternate.memoizedState),cl(e,n.next.queue,{},mi())}function Cd(){return Cn(lo)}function av(){return dn().memoizedState}function sv(){return dn().memoizedState}function $M(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();e=ls(a);var o=cs(n,e,a);o!==null&&(ai(o,n,a),il(o,n,a)),n={cache:id()},e.payload=n;return}n=n.return}}function eb(e,n,a){var o=mi();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pc(e)?ov(n,a):(a=Yf(e,n,a,o),a!==null&&(ai(a,e,o),lv(a,n,o)))}function rv(e,n,a){var o=mi();cl(e,n,a,o)}function cl(e,n,a,o){var c={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Pc(e))ov(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,N=f(y,a);if(c.hasEagerState=!0,c.eagerState=N,ui(N,y))return dc(e,n,c,0),Jt===null&&fc(),!1}catch{}if(a=Yf(e,n,c,o),a!==null)return ai(a,e,o),lv(a,n,o),!0}return!1}function Nd(e,n,a,o){if(o={lane:2,revertLane:yh(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Pc(e)){if(n)throw Error(r(479))}else n=Yf(e,a,o,2),n!==null&&ai(n,e,2)}function Pc(e){var n=e.alternate;return e===xt||n!==null&&n===xt}function ov(e,n){Gr=wc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function lv(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,Hs(e,a)}}var zc={readContext:Cn,use:Dc,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},cv={readContext:Cn,use:Dc,useCallback:function(e,n){return Xn().memoizedState=[e,n===void 0?null:n],e},useContext:Cn,useEffect:qg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Lc(4194308,4,Kg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Lc(4194308,4,e,n)},useInsertionEffect:function(e,n){Lc(4,2,e,n)},useMemo:function(e,n){var a=Xn();n=n===void 0?null:n;var o=e();if(nr){Pt(!0);try{e()}finally{Pt(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=Xn();if(a!==void 0){var c=a(n);if(nr){Pt(!0);try{a(n)}finally{Pt(!1)}}}else c=n;return o.memoizedState=o.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},o.queue=e,e=e.dispatch=eb.bind(null,xt,e),[o.memoizedState,e]},useRef:function(e){var n=Xn();return e={current:e},n.memoizedState=e},useState:function(e){e=bd(e);var n=e.queue,a=rv.bind(null,xt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Ad,useDeferredValue:function(e,n){var a=Xn();return Rd(a,e,n)},useTransition:function(){var e=bd(!1);return e=tv.bind(null,xt,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=xt,c=Xn();if(At){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Jt===null)throw Error(r(349));(Dt&127)!==0||Ng(o,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,qg(Ug.bind(null,o,f,e),[e]),o.flags|=2048,kr(9,{destroy:void 0},Dg.bind(null,o,f,a,n),null),a},useId:function(){var e=Xn(),n=Jt.identifierPrefix;if(At){var a=ia,o=na;a=(o&~(1<<32-vt(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=WM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Cd,useFormState:Gg,useActionState:Gg,useOptimistic:function(e){var n=Xn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Nd.bind(null,xt,!0,a),a.dispatch=n,[e,n]},useMemoCache:yd,useCacheRefresh:function(){return Xn().memoizedState=$M.bind(null,xt)},useEffectEvent:function(e){var n=Xn(),a={impl:e};return n.memoizedState=a,function(){if((Gt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},uv={readContext:Cn,use:Dc,useCallback:Jg,useContext:Cn,useEffect:Td,useImperativeHandle:Qg,useInsertionEffect:Yg,useLayoutEffect:Zg,useMemo:$g,useReducer:Uc,useRef:jg,useState:function(){return Uc(Ua)},useDebugValue:Ad,useDeferredValue:function(e,n){var a=dn();return ev(a,Qt.memoizedState,e,n)},useTransition:function(){var e=Uc(Ua)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:ll(e),n]},useSyncExternalStore:Cg,useId:av,useHostTransitionStatus:Cd,useFormState:Vg,useActionState:Vg,useOptimistic:function(e,n){var a=dn();return Pg(a,Qt,e,n)},useMemoCache:yd,useCacheRefresh:sv,useEffectEvent:Wg},tb={readContext:Cn,use:Dc,useCallback:Jg,useContext:Cn,useEffect:Td,useImperativeHandle:Qg,useInsertionEffect:Yg,useLayoutEffect:Zg,useMemo:$g,useReducer:Md,useRef:jg,useState:function(){return Md(Ua)},useDebugValue:Ad,useDeferredValue:function(e,n){var a=dn();return Qt===null?Rd(a,e,n):ev(a,Qt.memoizedState,e,n)},useTransition:function(){var e=Md(Ua)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:ll(e),n]},useSyncExternalStore:Cg,useId:av,useHostTransitionStatus:Cd,useFormState:Xg,useActionState:Xg,useOptimistic:function(e,n){var a=dn();return Qt!==null?Pg(a,Qt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:yd,useCacheRefresh:sv,useEffectEvent:Wg};function Dd(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:O({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Ud={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=mi(),c=ls(o);c.payload=n,a!=null&&(c.callback=a),n=cs(e,c,o),n!==null&&(ai(n,e,o),il(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=mi(),c=ls(o);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=cs(e,c,o),n!==null&&(ai(n,e,o),il(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=mi(),o=ls(a);o.tag=2,n!=null&&(o.callback=n),n=cs(e,o,a),n!==null&&(ai(n,e,a),il(n,e,a))}};function fv(e,n,a,o,c,f,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,y):n.prototype&&n.prototype.isPureReactComponent?!Zo(a,o)||!Zo(c,f):!0}function dv(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&Ud.enqueueReplaceState(n,n.state,null)}function ir(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=O({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function hv(e){uc(e)}function pv(e){console.error(e)}function mv(e){uc(e)}function Ic(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function gv(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Ld(e,n,a){return a=ls(a),a.tag=3,a.payload={element:null},a.callback=function(){Ic(e,n)},a}function vv(e){return e=ls(e),e.tag=3,e}function _v(e,n,a,o){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=o.value;e.payload=function(){return c(f)},e.callback=function(){gv(n,a,o)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){gv(n,a,o),typeof c!="function"&&(vs===null?vs=new Set([this]):vs.add(this));var N=o.stack;this.componentDidCatch(o.value,{componentStack:N!==null?N:""})})}function nb(e,n,a,o,c){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&Zs(n,a,c,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return In===null?au():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,o===bc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),vh(e,o,c)),!1;case 22:return a.flags|=65536,o===bc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),vh(e,o,c)),!1}throw Error(r(435,a.tag))}return vh(e,o,c),au(),!1}if(At)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,o!==$f&&(e=Error(r(422),{cause:o}),Jo(Mi(e,a)))):(o!==$f&&(n=Error(r(423),{cause:o}),Jo(Mi(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,o=Mi(o,a),c=Ld(e.stateNode,o,c),cd(e,c),cn!==4&&(cn=2)),!1;var f=Error(r(520),{cause:o});if(f=Mi(f,a),vl===null?vl=[f]:vl.push(f),cn!==4&&(cn=2),n===null)return!0;o=Mi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=Ld(a.stateNode,o,e),cd(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(vs===null||!vs.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=vv(c),_v(c,e,a,o),cd(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Od=Error(r(461)),gn=!1;function yn(e,n,a,o){n.child=e===null?Mg(n,null,a,o):tr(n,e.child,a,o)}function xv(e,n,a,o,c){a=a.render;var f=n.ref;if("ref"in o){var y={};for(var N in o)N!=="ref"&&(y[N]=o[N])}else y=o;return Ks(n),o=gd(e,n,a,y,f,c),N=vd(),e!==null&&!gn?(_d(e,n,c),La(e,n,c)):(At&&N&&gc(n),n.flags|=1,yn(e,n,o,c),n.child)}function yv(e,n,a,o,c){if(e===null){var f=a.type;return typeof f=="function"&&!Zf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Sv(e,n,f,o,c)):(e=pc(a.type,null,o,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Vd(e,c)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:Zo,a(y,o)&&e.ref===n.ref)return La(e,n,c)}return n.flags|=1,e=Ra(f,o),e.ref=n.ref,e.return=n,n.child=e}function Sv(e,n,a,o,c){if(e!==null){var f=e.memoizedProps;if(Zo(f,o)&&e.ref===n.ref)if(gn=!1,n.pendingProps=o=f,Vd(e,c))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,La(e,n,c)}return Pd(e,n,a,o,c)}function Mv(e,n,a,o){var c=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,c=0;o!==null;)c=c|o.lanes|o.childLanes,o=o.sibling;o=c&~f}else o=0,n.child=null;return bv(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sc(n,f!==null?f.cachePool:null),f!==null?Tg(n,f):fd(),Ag(n);else return o=n.lanes=536870912,bv(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(Sc(n,f.cachePool),Tg(n,f),ds(),n.memoizedState=null):(e!==null&&Sc(n,null),fd(),ds());return yn(e,n,c,a),n.child}function ul(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function bv(e,n,a,o,c){var f=sd();return f=f===null?null:{parent:pn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Sc(n,null),fd(),Ag(n),e!==null&&Zs(e,n,o,!0),n.childLanes=c,null}function Bc(e,n){return n=Fc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Ev(e,n,a){return tr(n,e.child,null,a),e=Bc(n,n.pendingProps),e.flags|=2,fi(n),n.memoizedState=null,e}function ib(e,n,a){var o=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(At){if(o.mode==="hidden")return e=Bc(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ul(null,e);if(hd(n),(e=$t)?(e=K_(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ns!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},a=og(e),a.return=n,n.child=a,En=n,$t=null)):e=null,e===null)throw as(n);return n.lanes=536870912,null}return Bc(n,o)}var f=e.memoizedState;if(f!==null){var y=f.dehydrated;if(hd(n),c)if(n.flags&256)n.flags&=-257,n=Ev(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(gn||Zs(e,n,a,!1),c=(a&e.childLanes)!==0,gn||c){if(us.current===null){if(o=Jt,o!==null&&(y=Ka(o,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,js(e,y),ai(o,e,y),Od;au()}n=Ev(e,n,a)}else e=f.treeContext,$t=Ri(y.nextSibling),En=n,At=!0,is=null,Ti=!1,e!==null&&ug(n,e),n=Bc(n,o),n.flags|=134221824;return n}return e=Ra(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Xr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Pd(e,n,a,o,c){return Ks(n),a=gd(e,n,a,o,void 0,c),o=vd(),e!==null&&!gn?(_d(e,n,c),La(e,n,c)):(At&&o&&gc(n),n.flags|=1,yn(e,n,a,c),n.child)}function Tv(e,n,a,o,c,f){return Ks(n),n.updateQueue=null,a=wg(n,o,a,c),Rg(e),o=vd(),e!==null&&!gn?(_d(e,n,f),La(e,n,f)):(At&&o&&gc(n),n.flags|=1,yn(e,n,a,f),n.child)}function Av(e,n,a,o,c){if(Ks(n),n.stateNode===null){var f=Or,y=a.contextType;typeof y=="object"&&y!==null&&(f=Cn(y)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Ud,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},od(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?Cn(y):Or,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(Dd(n,a,y,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&Ud.enqueueReplaceState(f,f.state,null),sl(n,o,f,c),al(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var N=n.memoizedProps,V=ir(a,N);f.props=V;var ne=f.context,de=a.contextType;y=Or,typeof de=="object"&&de!==null&&(y=Cn(de));var Ee=a.getDerivedStateFromProps;de=typeof Ee=="function"||typeof f.getSnapshotBeforeUpdate=="function",N=n.pendingProps!==N,de||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(N||ne!==y)&&dv(n,f,o,y),os=!1;var ee=n.memoizedState;f.state=ee,sl(n,o,f,c),al(),ne=n.memoizedState,N||ee!==ne||os?(typeof Ee=="function"&&(Dd(n,a,Ee,o),ne=n.memoizedState),(V=os||fv(n,a,V,o,ee,ne,y))?(de||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=ne),f.props=o,f.state=ne,f.context=y,o=V):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,ld(e,n),y=n.memoizedProps,de=ir(a,y),f.props=de,Ee=n.pendingProps,ee=f.context,ne=a.contextType,V=Or,typeof ne=="object"&&ne!==null&&(V=Cn(ne)),N=a.getDerivedStateFromProps,(ne=typeof N=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==Ee||ee!==V)&&dv(n,f,o,V),os=!1,ee=n.memoizedState,f.state=ee,sl(n,o,f,c),al();var ue=n.memoizedState;y!==Ee||ee!==ue||os||e!==null&&e.dependencies!==null&&xc(e.dependencies)?(typeof N=="function"&&(Dd(n,a,N,o),ue=n.memoizedState),(de=os||fv(n,a,de,o,ee,ue,V)||e!==null&&e.dependencies!==null&&xc(e.dependencies))?(ne||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ue,V),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ue,V)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&ee===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&ee===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ue),f.props=o,f.state=ue,f.context=V,o=de):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&ee===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&ee===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,Xr(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=tr(n,e.child,null,c),n.child=tr(n,null,a,c)):yn(e,n,a,c),n.memoizedState=f.state,e=n.child):e=La(e,n,c),e}function Rv(e,n,a,o){return Ws(),n.flags|=256,yn(e,n,a,o),n.child}var zd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Id(e){return{baseLanes:e,cachePool:gg()}}function Bd(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=pi),e}function wv(e,n,a){var o=n.pendingProps,c=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=e!==null&&e.memoizedState===null?!1:(Dn.current&2)!==0),y&&(c=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,e===null){if(At){if(c?fs(n):ds(),(e=$t)?(e=K_(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ns!==null?{id:na,overflow:ia}:null,retryLane:536870912,hydrationErrors:null},a=og(e),a.return=n,n.child=a,En=n,$t=null)):e=null,e===null)throw as(n);return Ih(e)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,c?(ds(),c=n.mode,f=Fc({mode:"hidden",children:f},c),o=qs(o,c,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=Id(a),o.childLanes=Bd(e,y,a),n.memoizedState=zd,ul(null,o)):(fs(n),Fd(n,f))}var N=e.memoizedState;if(N!==null){var V=N.dehydrated;if(V!==null)return ab(e,n,f,y,o,V,N,a)}return c?(ds(),c=o.fallback,f=n.mode,N=e.child,V=N.sibling,o=Ra(N,{mode:"hidden",children:o.children}),o.subtreeFlags=N.subtreeFlags&1206910976,V!==null?c=Ra(V,c):(c=qs(c,f,a,null),c.flags|=2),c.return=n,o.return=n,o.sibling=c,n.child=o,ul(null,o),o=n.child,c=e.child.memoizedState,c===null?c=Id(a):(f=c.cachePool,f!==null?(N=pn._currentValue,f=f.parent!==N?{parent:N,pool:N}:f):f=gg(),c={baseLanes:c.baseLanes|a,cachePool:f}),o.memoizedState=c,o.childLanes=Bd(e,y,a),n.memoizedState=zd,ul(e.child,o)):(fs(n),a=e.child,e=a.sibling,a=Ra(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(y=n.deletions,y===null?(n.deletions=[e],n.flags|=16):y.push(e)),n.child=a,n.memoizedState=null,a)}function Fd(e,n){return n=Fc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Fc(e,n){return e=ei(22,e,null,n),e.lanes=0,e}function Hc(e,n,a){return tr(n,e.child,null,a),e=Fd(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function ab(e,n,a,o,c,f,y,N){if(a)return n.flags&256?(fs(n),n.flags&=-257,Hc(e,n,N)):n.memoizedState!==null?(ds(),n.child=e.child,n.flags|=128,null):(ds(),f=c.fallback,y=n.mode,c=Fc({mode:"visible",children:c.children},y),f=qs(f,y,N,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,tr(n,e.child,null,N),c=n.child,c.memoizedState=Id(N),c.childLanes=Bd(e,o,N),n.memoizedState=zd,ul(null,c));if(fs(n),Ih(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var V=o.dgst;return o=V,o!==""&&(c=Error(r(419)),c.stack="",c.digest=o,Jo({value:c,source:null,stack:null})),Hc(e,n,N)}if(gn||Zs(e,n,N,!1),o=(N&e.childLanes)!==0,gn||o){if(us.current!==null)return Hc(e,n,N);if(o=Jt,o!==null&&(c=Ka(o,N),c!==0&&c!==y.retryLane))throw y.retryLane=c,js(e,c),ai(o,e,c),Od;return zh(f)||au(),Hc(e,n,N)}return zh(f)?(n.flags|=192,n.child=e.child,null):(e=y.treeContext,$t=Ri(f.nextSibling),En=n,At=!0,is=null,Ti=!1,e!==null&&ug(n,e),n=Fd(n,c.children),n.flags|=134221824,n)}function Cv(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),_c(e.return,n,a)}function Nv(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Rc(a)===null&&(n=e),e=e.sibling}return n}function Gc(e,n,a,o,c,f){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:c,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=o,y.tail=a,y.tailMode=c,y.treeForkCount=f)}function Hd(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Gd(e,n,a){var o=n.pendingProps,c=o.revealOrder,f=o.tail;o=o.children;var y=Dn.current;if(n.flags&128)return rl(n,y),null;var N=(y&2)!==0;if(N?(y=y&1|2,n.flags|=128):y&=1,rl(n,y),c==="backwards"&&e!==null?(Hd(e),yn(e,n,o,a),Hd(e)):yn(e,n,o,a),o=At?Qo:0,!N&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cv(e,a,n);else if(e.tag===19)Cv(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Nv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Hd(n)),Gc(n,!0,c,null,f,o);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&Rc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Gc(n,!0,a,null,f,o);break;case"together":Gc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=Nv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Gc(n,!1,c,a,f,o)}return n.child}function Dv(e,n,a){var o=n.pendingProps;return ss(n,n.type,o.value),yn(e,n,o.children,a),n.child}function La(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),gs|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Zs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=Ra(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Ra(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Vd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&xc(e)))}function sb(e,n,a){switch(n.tag){case 3:K(n,n.stateNode.containerInfo),ss(n,pn,e.memoizedState.cache),Ws();break;case 27:case 5:Tt(n);break;case 4:K(n,n.stateNode.containerInfo);break;case 10:ss(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,hd(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return fs(n),n.flags|=128,null;o=Zs(e,n,a,!1);var c=n.child.childLanes;return o||(a&c)!==0?wv(e,n,a):(fs(n),e=La(e,n,a),e!==null?e.sibling:null)}fs(n);break;case 19:if(n.flags&128)return Gd(e,n,a);if(c=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(Zs(e,n,a,!1),o=(a&n.childLanes)!==0),c){if(o)return Gd(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),rl(n,Dn.current),o)break;return null;case 22:return n.lanes=0,Mv(e,n,a,n.pendingProps);case 24:ss(n,pn,e.memoizedState.cache)}return La(e,n,a)}function Uv(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!Vd(e,a)&&(n.flags&128)===0)return gn=!1,sb(e,n,a);gn=(e.flags&131072)!==0}else gn=!1,At&&(n.flags&1048576)!==0&&cg(n,Qo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var o=n.pendingProps;if(e=$s(n.elementType),n.type=e,typeof e=="function")Zf(e)?(o=ir(e,o),n.tag=1,n=Av(null,n,e,o,a)):(n.tag=0,n=Pd(null,n,e,o,a));else{if(e!=null){var c=e.$$typeof;if(c===j){n.tag=11,n=xv(null,n,e,o,a);break e}else if(c===ge){n.tag=14,n=yv(null,n,e,o,a);break e}else if(c===Q){n.tag=10,n.type=e,n=Dv(null,n,a);break e}}throw n=Oe(e)||e,Error(r(306,n,""))}}return n;case 0:return Pd(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,c=ir(o,n.pendingProps),Av(e,n,o,c,a);case 3:e:{if(K(n,n.stateNode.containerInfo),e===null)throw Error(r(387));o=n.pendingProps;var f=n.memoizedState;c=f.element,ld(e,n),sl(n,o,null,a);var y=n.memoizedState;if(o=y.cache,ss(n,pn,o),o!==f.cache&&nd(n,[pn],a,!0),al(),o=y.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Rv(e,n,o,a);break e}else if(o!==c){c=Mi(Error(r(424)),n),Jo(c),n=Rv(e,n,o,a);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,$t=Ri(e.firstChild),En=n,At=!0,is=null,Ti=!0,a=Mg(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ws(),o===c){n=La(e,n,a);break e}yn(e,n,o,a)}n=n.child}return n;case 26:return Xr(e,n),e===null?(a=ix(n.type,null,n.pendingProps,null))?n.memoizedState=a:At||(n.stateNode=z_(n.type,n.pendingProps,ct.current,n)):n.memoizedState=ix(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Tt(n),e===null&&At&&(o=n.stateNode=$_(n.type,n.pendingProps,ct.current),En=n,Ti=!0,c=$t,ys(n.type)?(Bh=c,$t=Ri(o.firstChild)):$t=c),yn(e,n,n.pendingProps.children,a),Xr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&At&&((c=o=$t)&&(o=$b(o,n.type,n.pendingProps,Ti),o!==null?(n.stateNode=o,En=n,$t=Ri(o.firstChild),Ti=!1,c=!0):c=!1),c||as(n)),Tt(n),c=n.type,f=n.pendingProps,y=e!==null?e.memoizedProps:null,o=f.children,Ch(c,f)?o=null:y!==null&&Ch(c,y)&&(n.flags|=32),n.memoizedState!==null&&(c=gd(e,n,YM,null,null,a),lo._currentValue=c),Xr(e,n),yn(e,n,o,a),n.child;case 6:return e===null&&At&&((e=a=$t)&&(a=eE(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,En=n,$t=null,e=!0):e=!1),e||as(n)),null;case 13:return wv(e,n,a);case 4:return K(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=tr(n,null,o,a):yn(e,n,o,a),n.child;case 11:return xv(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Xr(e,n),yn(e,n,o,a),n.child;case 8:return yn(e,n,n.pendingProps.children,a),n.child;case 12:return yn(e,n,n.pendingProps.children,a),n.child;case 10:return Dv(e,n,a);case 9:return c=n.type._context,o=n.pendingProps.children,Ks(n),c=Cn(c),o=o(c),n.flags|=1,yn(e,n,o,a),n.child;case 14:return yv(e,n,n.type,n.pendingProps,a);case 15:return Sv(e,n,n.type,n.pendingProps,a);case 19:return Gd(e,n,a);case 31:return ib(e,n,a);case 22:return Mv(e,n,a,n.pendingProps);case 24:return Ks(n),o=Cn(pn),e===null?(c=sd(),c===null&&(c=Jt,f=id(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:o,cache:c},od(n),ss(n,pn,c)):((e.lanes&a)!==0&&(ld(e,n),sl(n,null,null,a),al()),c=e.memoizedState,f=n.memoizedState,c.parent!==o?(c={parent:o,cache:o},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ss(n,pn,o)):(o=f.cache,ss(n,pn,o),o!==c.cache&&nd(n,[pn],a,!0))),yn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:At&&gc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:Xr(e,n),yn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Oa(e){e.flags|=4}function kd(e,n,a,o,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?ox(n,o):ox(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(h_())e.flags|=8192;else throw er=bc,rd}else e.flags&=-16777217}function Lv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!lx(n))if(h_())e.flags|=8192;else throw er=bc,rd}function Vc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Za():536870912,e.lanes|=n,Zr|=n)}function fl(e,n){if(!At)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function en(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags&1206910976,o|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,o|=c.subtreeFlags,o|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function rb(e,n,a){var o=n.pendingProps;switch(Jf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),Na(pn),nn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ir(n)?Oa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,ed())),en(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Oa(n),f!==null?(en(n),Lv(n,f)):(en(n),kd(n,c,null,o,a))):f?f!==e.memoizedState?(Oa(n),en(n),Lv(n,f)):(en(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Oa(n),en(n),kd(n,c,e,o,a)),null;case 27:if(I(n),a=ct.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Oa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}e=mt.current,Ir(n)?fg(n):(e=$_(c,o,a),n.stateNode=e,Oa(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(I(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Oa(n);else{if(!o){if(n.stateNode===null)throw Error(r(166));return en(n),n.subtreeFlags&=-33554433,null}if(f=mt.current,Ir(n))fg(n);else{var y=Ml(ct.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?y.createElement("select",{is:o.is}):y.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?y.createElement(c,{is:o.is}):y.createElement(c)}}f[J]=n,f[F]=o;e:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break e;for(;y.sibling===null;){if(y.return===null||y.return===n)break e;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;e:switch(Ln(f,c,o),c){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break e;case"img":o=!0;break e;default:o=!1}o&&Oa(n)}}return en(n),n.subtreeFlags&=-33554433,kd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Oa(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(r(166));if(e=ct.current,Ir(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,c=En,c!==null)switch(c.tag){case 27:case 5:o=c.memoizedProps}e[J]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||U_(e.nodeValue,a)),e||as(n,!0)}else e=Ml(e).createTextNode(o),e[J]=n,n.stateNode=e}return en(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Ir(n),a!==null){if(e===null){if(!o)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[J]=n}else Ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),e=!1}else a=ed(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return en(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Ir(n),o!==null&&o.dehydrated!==null){if(e===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[J]=n}else Ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),c=!1}else c=ed(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,c=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(c=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==c&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Vc(n,n.updateQueue),en(n),null);case 4:return nn(),e===null&&Eh(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return Na(n.type),en(n),null;case 19:if(pd(n),o=n.memoizedState,o===null)return en(n),null;if(c=(n.flags&128)!==0,f=o.rendering,f===null)if(c)fl(o,!1);else{if(cn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Rc(e),f!==null){for(n.flags|=128,fl(o,!1),e=f.updateQueue,n.updateQueue=e,Vc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)rg(a,e),a=a.sibling;return rl(n,Dn.current&1|2),At&&wa(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&Ge()>eu&&(n.flags|=128,c=!0,fl(o,!1),n.lanes=4194304)}else{if(!c)if(e=Rc(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Vc(n,e),fl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!At)return en(n),null}else 2*Ge()-o.renderingStartTime>eu&&a!==536870912&&(n.flags|=128,c=!0,fl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){e=o.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Ge(),e.sibling=null,f=Dn.current,f=c?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||At?rl(n,f):(a=f,st(Nn,n),st(Dn,a),In===null&&(In=n)),At&&wa(n,o.treeForkCount),e}return en(n),null;case 22:case 23:return fi(n),dd(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Vc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&ot(Js),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Na(pn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(r(156,n.tag))}function ob(e,n){switch(Jf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Na(pn),nn(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return I(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(r(340));Ws()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(fi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ws()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return pd(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return nn(),null;case 10:return Na(n.type),null;case 22:case 23:return fi(n),dd(),e!==null&&ot(Js),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Na(pn),null;case 25:return null;default:return null}}function Ov(e,n){switch(Jf(n),n.tag){case 3:Na(pn),nn();break;case 26:case 27:case 5:I(n);break;case 4:nn();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:pd(n);break;case 10:Na(n.type);break;case 22:case 23:fi(n),dd(),e!==null&&ot(Js);break;case 24:Na(pn)}}function dl(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var c=o.next;a=c;do{if((a.tag&e)===e){o=void 0;var f=a.create,y=a.inst;o=f(),y.destroy=o}a=a.next}while(a!==c)}}catch(N){Wt(n,n.return,N)}}function hs(e,n,a){try{var o=n.updateQueue,c=o!==null?o.lastEffect:null;if(c!==null){var f=c.next;o=f;do{if((o.tag&e)===e){var y=o.inst,N=y.destroy;if(N!==void 0){y.destroy=void 0,c=n;var V=a,ne=N;try{ne()}catch(de){Wt(c,V,de)}}}o=o.next}while(o!==f)}}catch(de){Wt(n,n.return,de)}}function Pv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Eg(n,a)}catch(o){Wt(e,e.return,o)}}}function zv(e,n,a){a.props=ir(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){Wt(e,n,o)}}function aa(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var c=e.stateNode,f=Ta(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=k_(f)),o=c.ref;break;case 7:if(e.stateNode===null){var y=new gi(e);v(e.child,!1,Qb,y,void 0,void 0),e.stateNode=y}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(N){Wt(e,n,N)}}function Un(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(c){Wt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Wt(e,n,c)}else a.current=null}function kc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Z_(e.stateNode,n[a])}function Iv(e){for(var n=e.return;n!==null&&(jd(n)&&Z_(e.stateNode,n.stateNode),!Xd(n));)n=n.return}function hl(e){for(var n=e.return;n!==null&&(jd(n)&&Jb(e.stateNode,n.stateNode),!Xd(n));)n=n.return}function Xd(e){return e.tag===5||e.tag===3||e.tag===27}function jd(e){return e&&e.tag===7&&e.stateNode!==null}function qd(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break e;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(c){Wt(e,e.return,c)}}function Wd(e,n,a){try{var o=e.stateNode;Lb(o,e.type,a,n),o[F]=n}catch(c){Wt(e,e.return,c)}}function Bv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ys(e.type)||e.tag===4}function Yd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Bv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ys(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zd(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ta)),kc(e,o),tt=!0;else if(c!==4&&(c===27&&(kc(e,o),o=null,ys(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Zd(e,n,a,o),e=e.sibling;e!==null;)Zd(e,n,a,o),e=e.sibling}function Xc(e,n,a,o){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),kc(e,o),tt=!0;else if(c!==4&&(c===27&&(kc(e,o),o=null,ys(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Xc(e,n,a,o),e=e.sibling;e!==null;)Xc(e,n,a,o),e=e.sibling}function Fv(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,o,a),n[J]=e,n[F]=a}catch(f){Wt(e,e.return,f)}}var jc=!1,di=null;function Hv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(jc=!0)}var sa=null;function Gv(){var e=sa;return sa=null,e}var ti=0;function jr(e,n,a,o,c){return ti=0,Vv(e.child,n,a,o,c)}function Vv(e,n,a,o,c){for(var f=!1;e!==null;){if(e.tag===5){var y=e.stateNode;if(o!==null){var N=Uh(y);o.push(N),N.view&&(f=!0)}else f||Uh(y).view&&(f=!0);jc=!0,G_(y,ti===0?n:n+"_"+ti,a),ti++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Vv(e.child,n,a,o,c)&&(f=!0));e=e.sibling}return f}function ra(e,n){for(;e!==null;)e.tag===5?V_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ra(e.child,n)),e=e.sibling}function qc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(qc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Aa(n.default,n.share),n!=="none"&&(jr(e,a,n,null,!1)||ra(e.child,!1))}e=e.sibling}}function Kd(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,c=Ta(o,a),f=Aa(o.default,a.paired?o.share:o.enter);f!=="none"?jr(e,c,f,null,!1)?(qc(e),a.paired||n||$r(e,o.onEnter)):ra(e.child,!1):qc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kd(e,n),e=e.sibling;else qc(e)}function Qd(e){if(di!==null&&di.size!==0){var n=di;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var c=n.get(o);if(c!==void 0){var f=Aa(a.default,a.share);if(f!=="none"&&(jr(e,o,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,$r(e,a.onShare)):ra(e.child,!1)),n.delete(o),n.size===0)break}}}Qd(e)}e=e.sibling}}}function Jd(e){if(e.tag===30){var n=e.memoizedProps,a=Ta(n,e.stateNode),o=di!==null?di.get(a):void 0,c=Aa(n.default,o!==void 0?n.share:n.exit);c!=="none"&&(jr(e,a,c,null,!1)?o!==void 0?(c=e.stateNode,o.paired=c,c.paired=o,di.delete(a),$r(e,n.onShare)):$r(e,n.onExit):ra(e.child,!1)),di!==null&&Qd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Jd(e),e=e.sibling;else di!==null&&Qd(e)}function kv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=Ta(n,e.stateNode);n=Aa(n.default,n.update),e.flags&=-5,n!=="none"&&jr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&kv(e);e=e.sibling}}function $d(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ra(e.child,!1))}$d(e)}e=e.sibling}}function Wc(e){if(e.tag===30)e.stateNode.paired=null,ra(e.child,!1),$d(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Wc(e),e=e.sibling;else $d(e)}function Xv(e){for(e=e.child;e!==null;)e.tag===30?ra(e.child,!1):(e.subtreeFlags&33554432)!==0&&Xv(e),e=e.sibling}function eh(e,n,a,o,c,f,y){for(var N=!1;n!==null;){if(n.tag===5){var V=n.stateNode;if(f!==null&&ti<f.length){var ne=f[ti],de=Uh(V);(ne.view||de.view)&&(N=!0);var Ee;if(Ee=(e.flags&4)===0)if(de.clip)Ee=!0;else{Ee=ne.rect;var ee=de.rect;Ee=Ee.y!==ee.y||Ee.x!==ee.x||Ee.height!==ee.height||Ee.width!==ee.width}Ee&&(e.flags|=4),de.abs?de=!ne.abs:(ne=ne.rect,de=de.rect,de=ne.height!==de.height||ne.width!==de.width),de&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&G_(V,ti===0?a:a+"_"+ti,c),N&&(e.flags&4)!==0||(sa===null&&(sa=[]),sa.push(V,ti===0?o:o+"_"+ti,n.memoizedProps)),ti++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?e.flags|=n.flags&32:eh(e,n.child,a,o,c,f,y)&&(N=!0));n=n.sibling}return N}function jv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,c=Ta(a,o),f=Aa(a.default,a.update),y;y=e.memoizedState,e.memoizedState=null,o=e;var N=e.child;ti=0,c=eh(o,N,c,c,f,y,!1),(e.flags&4)!==0&&c&&$r(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&jv(e);e=e.sibling}}var Tn=!1,Xt=!1,oa=!1,th=!1,qv=typeof WeakSet=="function"?WeakSet:Set,An=null,la=!1,pl=!1,Yc=!1,nh=!1;function lb(e,n,a){if(e=e.containerInfo,Rh=co,e=K0(e),Vf(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var f=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break e}var N=0,V=-1,ne=-1,de=0,Ee=0,ee=e,ue=null;t:for(;;){for(var Be;ee!==o||f!==0&&ee.nodeType!==3||(V=N+f),ee!==y||c!==0&&ee.nodeType!==3||(ne=N+c),ee.nodeType===3&&(N+=ee.nodeValue.length),(Be=ee.firstChild)!==null;)ue=ee,ee=Be;for(;;){if(ee===e)break t;if(ue===o&&++de===f&&(V=N),ue===y&&++Ee===c&&(ne=N),(Be=ee.nextSibling)!==null)break;ee=ue,ue=ee.parentNode}ee=Be}o=V===-1||ne===-1?null:{start:V,end:ne}}else o=null}o=o||{start:0,end:0}}else o=null;for(wh={focusedElem:e,selectionRange:o},co=!1,a=(a&335544064)===a,An=n,n=a?9270:1024;An!==null;){if(e=An,a&&(o=e.deletions,o!==null))for(f=0;f<o.length;f++)a&&Jd(o[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Hv(e),Zc(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Jd(o),Zc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&Hv(e),Zc(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,An=o):(a&&kv(e),Zc(a))}}di=null}function Zc(e){for(;An!==null;){var n=An,a=e,o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&o!==null){a=void 0,c=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var y=ir(n.type,c);a=f.getSnapshotBeforeUpdate(y,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(N){Wt(n,n.return,N)}}break;case 3:if((c&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)Ph(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":Ph(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=Ta(o.memoizedProps,o.stateNode),c=n.memoizedProps,c=Aa(c.default,c.update),c!=="none"&&jr(o,a,c,o.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(r(163))}if(o=n.sibling,o!==null){o.return=n.return,An=o;break}An=n.return}}function Wv(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ca(e,a),o&4&&dl(5,a);break;case 1:if(ca(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(y){Wt(a,a.return,y)}else{var c=ir(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Wt(a,a.return,y)}}o&64&&Pv(a),o&512&&aa(a,a.return);break;case 3:if(ca(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Eg(e,n)}catch(y){Wt(a,a.return,y)}}break;case 27:n===null&&o&4&&Fv(a);case 26:case 5:ca(e,a),n===null&&o&4&&qd(a),o&512&&aa(a,a.return);break;case 12:ca(e,a);break;case 31:ca(e,a),o&4&&Qv(e,a);break;case 13:ca(e,a),o&4&&Jv(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=yb.bind(null,a),tE(e,a))));break;case 22:if(o=a.memoizedState!==null||Tn,!o){var f=n!==null&&n.memoizedState!==null||Xt;n=Tn,c=Xt,Tn=o,(Xt=f)&&!c?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Hi(e,a,o)):ca(e,a),Tn=n,Xt=c}break;case 30:ca(e,a),o&512&&aa(a,a.return);break;case 7:o&512&&aa(a,a.return);default:ca(e,a)}}function ih(e,n){for(e=e.child;e!==null;)Yv(e,n),e=e.sibling}function Yv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,y=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(V){Wt(e,e.return,V)}ah(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,tt=!0}catch(V){Wt(e,e.return,V)}break;case 18:try{var N=e.stateNode;n?H_(N,!0):H_(e.stateNode,!1)}catch(V){Wt(e,e.return,V)}break;case 22:case 23:e.memoizedState===null&&ih(e,n);break;default:ih(e,n)}}function ah(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,o=n;switch(a.tag){case 4:Yv(a,o);break e;case 22:a.memoizedState===null&&ah(a,o);break e;default:ah(a,o)}}e=e.sibling}}function Zv(e){var n=e.alternate;n!==null&&(e.alternate=null,Zv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&dt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sn=null,ni=!1;function Bi(e,n,a){for(a=a.child;a!==null;)Kv(e,n,a),a=a.sibling}function Kv(e,n,a){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(Ze,a)}catch{}switch(a.tag){case 26:Xt||Un(a,n),Bi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Xt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Xt||Un(a,n),hl(a);var o=sn,c=ni;ys(a.type)&&(sn=a.stateNode,ni=!1),Bi(e,n,a),ex(a.stateNode,a.type,a.memoizedProps),sn=o,ni=c;break;case 5:Xt||Un(a,n),hl(a);case 6:if(a.tag===6&&hl(a),o=sn,c=ni,sn=null,Bi(e,n,a),sn=o,ni=c,sn!==null)if(ni)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),tt=!0}catch(f){Wt(a,n,f)}else try{sn.removeChild(a.stateNode),tt=!0}catch(f){Wt(a,n,f)}break;case 18:sn!==null&&(ni?(e=sn,F_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),uo(e)):F_(sn,a.stateNode));break;case 4:o=sn,c=ni,sn=a.stateNode.containerInfo,ni=!0,Bi(e,n,a),sn=o,ni=c;break;case 0:case 11:case 14:case 15:hs(2,a,n),Xt||hs(4,a,n),Bi(e,n,a);break;case 1:Xt||(Un(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&zv(a,n,o)),Bi(e,n,a);break;case 21:Bi(e,n,a);break;case 22:Xt=(o=Xt)||a.memoizedState!==null,Bi(e,n,a),Xt=o;break;case 30:Un(a,n),Bi(e,n,a);break;case 7:Xt||Un(a,n),Bi(e,n,a);break;default:Bi(e,n,a)}}function Qv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{uo(e)}catch(a){Wt(n,n.return,a)}}}function Jv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{uo(e)}catch(a){Wt(n,n.return,a)}}function cb(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new qv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new qv),n;default:throw Error(r(435,e.tag))}}function Kc(e,n){var a=cb(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var c=Sb.bind(null,e,o);o.then(c,c)}})}function jn(e,n,a){var o=n.deletions;if(o!==null)for(var c=0;c<o.length;c++){var f=o[c],y=e,N=n,V=N;e:for(;V!==null;){switch(V.tag){case 27:if(ys(V.type)){sn=V.stateNode,ni=!1;break e}break;case 5:sn=V.stateNode,ni=!1;break e;case 3:case 4:sn=V.stateNode.containerInfo,ni=!0;break e}V=V.return}if(sn===null)throw Error(r(160));Kv(y,N,f),sn=null,ni=!1,y=f.alternate,y!==null&&(y.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)$v(n,e,a),n=n.sibling}var Fi=null;function $v(e,n,a){var o=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var y=o[f];y.ref.impl=y.nextImpl}jn(n,e,a),qn(e),c&4&&(hs(3,e,e.return),dl(3,e),hs(5,e,e.return));break;case 1:jn(n,e,a),qn(e),c&512&&(Xt||o===null||Un(o,o.return)),c&64&&Tn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Fi,jn(n,e,a),qn(e),c&512&&(Xt||o===null||Un(o,o.return)),c&4)if(c=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(Tn)e.stateNode=z_(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;t:switch(n){case"title":o=c.getElementsByTagName("title")[0],(!o||o[qe]||o[J]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=c.createElement(n),c.head.insertBefore(o,c.querySelector("head > title"))),Ln(o,n,a),o[J]=e,St(o),n=o;break e;case"link":if(f=rx("link","href",c).get(n+(a.href||""))){for(y=0;y<f.length;y++)if(o=f[y],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(y,1);break t}}o=c.createElement(n),Ln(o,n,a),c.head.appendChild(o);break;case"meta":if(f=rx("meta","content",c).get(n+(a.content||""))){for(y=0;y<f.length;y++)if(o=f[y],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(y,1);break t}}o=c.createElement(n),Ln(o,n,a),c.head.appendChild(o);break;default:throw Error(r(468,n))}o[J]=e,St(o),n=o}e.stateNode=n}else Tn||Vh(f,e.type,e.stateNode);else e.stateNode=sx(f,a,e.memoizedProps);else c!==a?(c===null?(n=o.stateNode,n===null||Xt||n.parentNode.removeChild(n)):c.count--,a===null?Tn||Vh(f,e.type,e.stateNode):sx(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Wd(e,e.memoizedProps,o.memoizedProps);break;case 27:jn(n,e,a),qn(e),c&512&&(Xt||o===null||Un(o,o.return)),o!==null&&c&4&&Wd(e,e.memoizedProps,o.memoizedProps);break;case 5:if(f=oa,oa=!1,jn(n,e,a),oa=f,qn(e),c&512&&(Xt||o===null||Un(o,o.return)),e.flags&32){n=e.stateNode;try{Rr(n,""),tt=!0}catch(de){Wt(e,e.return,de)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,Wd(e,n,o!==null?o.memoizedProps:n)),c&1024&&(th=!0);break;case 6:if(jn(n,e,a),qn(e),c&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,tt=!0}catch(de){Wt(e,e.return,de)}}break;case 3:if(tt=!1,fu=null,f=Fi,Fi=bl(n.containerInfo),jn(n,e,a),Fi=f,qn(e),c&4&&o!==null&&o.memoizedState.isDehydrated)try{uo(n.containerInfo)}catch(de){Wt(e,e.return,de)}th&&(th=!1,e_(e)),tt=!1;break;case 4:c=oa,oa=Tn,o=an(),f=Fi,Fi=bl(e.stateNode.containerInfo),jn(n,e,a),qn(e),Fi=f,tt&&pl&&(Yc=!0),tt=o,oa=c;break;case 12:jn(n,e,a),qn(e);break;case 31:jn(n,e,a),qn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Kc(e,n)));break;case 13:jn(n,e,a),qn(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&($c=Ge()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Kc(e,n)));break;case 22:f=e.memoizedState!==null,y=o!==null&&o.memoizedState!==null;var N=Tn,V=Xt,ne=oa;Tn=N||f,oa=ne||f,Xt=V||y,jn(n,e,a),Xt=V,oa=ne,Tn=N,qn(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||y||Tn||Xt||(n=y||Xt,a=Tn,o=Xt,Tn=f||Tn,Xt=n,ps(e,2),Tn=a,Xt=o),!f&&oa||ih(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Kc(e,a))));break;case 19:jn(n,e,a),qn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Kc(e,n)));break;case 30:c&512&&(Xt||o===null||Un(o,o.return)),c=an(),f=pl,y=(a&335544064)===a,N=e.memoizedProps,pl=y&&Aa(N.default,N.update)!=="none",jn(n,e,a),qn(e),y&&o!==null&&tt&&(e.flags|=4),pl=f,tt=c;break;case 21:break;case 7:c&512&&(Xt||o===null||Un(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:jn(n,e,a),qn(e)}}function qn(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(Bv(o)){a=o;break}o=o.return}o=null;for(var c=e.return;c!==null;){if(jd(c)){var f=c.stateNode;o===null?o=[f]:o.push(f)}if(Xd(c))break;c=c.return}var y=o;if(a==null)throw Error(r(160));switch(a.tag){case 27:var N=a.stateNode,V=Yd(e);Xc(e,V,N,y);break;case 5:var ne=a.stateNode;a.flags&32&&(Rr(ne,""),a.flags&=-33);var de=Yd(e);Xc(e,de,ne,y);break;case 3:case 4:var Ee=a.stateNode.containerInfo,ee=Yd(e);Zd(e,ee,Ee,y);break;default:throw Error(r(161))}}catch(ue){Wt(e,e.return,ue)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function e_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;e_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,co=!0,n.reset(),co=!1),e=e.sibling}}function qr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)t_(n,e),n=n.sibling;else jv(n)}function t_(e,n){var a=e.alternate;if(a===null)Kd(e,!1);else switch(e.tag){case 3:if(nh=la=!1,Gv(),qr(n,e),!la&&!Yc){if(e=sa,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var c=e[o+1];V_(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),nh=!0}sa=null;break;case 5:qr(n,e);break;case 4:o=la,la=!1,qr(n,e),la&&(Yc=!0),la=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Kd(e,!1):qr(n,e));break;case 30:o=la,c=Gv(),la=!1,qr(n,e),la&&(e.flags|=4);var f=e.memoizedProps,y=e.stateNode;n=Ta(f,y),y=Ta(a.memoizedProps,y);var N=Aa(f.default,f.update);N==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ti=0,n=eh(e,a,n,y,N,f,!0),ti!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?($r(e,e.memoizedProps.onUpdate),sa=c):c!==null&&(c.push.apply(c,sa),sa=c),la=(e.flags&32)!==0?!0:o;break;default:qr(n,e)}}function ca(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Wv(e,n.alternate,n),n=n.sibling}function ps(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:hs(4,a,a.return),ps(a,o);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&zv(a,a.return,c),ps(a,o);break;case 27:(o&2)!==0&&ex(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||hl(a),ps(a,o);break;case 6:hl(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Xt||c.parentNode.removeChild(c),ps(a,o);break;case 22:a.memoizedState===null&&ps(a,o);break;case 30:Un(a,a.return),ps(a,o);break;case 7:Un(a,a.return);default:ps(a,o)}e=e.sibling}}function Hi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,c=e,f=n,y=f.flags,N=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Hi(c,f,a),dl(4,f);break;case 1:if(Hi(c,f,a),o=f,c=o.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(de){Wt(o,o.return,de)}if(o=f,c=o.updateQueue,c!==null){var V=o.stateNode;try{var ne=c.shared.hiddenCallbacks;if(ne!==null)for(c.shared.hiddenCallbacks=null,c=0;c<ne.length;c++)bg(ne[c],V)}catch(de){Wt(o,o.return,de)}}N&&y&64&&Pv(f),aa(f,f.return);break;case 27:(a&2)!==0&&Fv(f);case 5:f.tag!==5&&f.tag!==27||Iv(f),Hi(c,f,a),N&&o===null&&y&4&&qd(f),aa(f,f.return);break;case 6:Iv(f);break;case 26:V=f.stateNode,f.memoizedState!==null||V===null||Tn||Vh(bl(V.ownerDocument),f.type,V),Hi(c,f,a),N&&o===null&&y&4&&qd(f),aa(f,f.return);break;case 12:Hi(c,f,a);break;case 31:Hi(c,f,a),N&&y&4&&Qv(c,f);break;case 13:Hi(c,f,a),N&&y&4&&Jv(c,f);break;case 22:f.memoizedState===null&&Hi(c,f,a),aa(f,f.return);break;case 30:Hi(c,f,a),aa(f,f.return);break;case 7:aa(f,f.return);default:Hi(c,f,a)}n=n.sibling}}function sh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&$o(a))}function rh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&$o(e))}function Ai(e,n,a,o){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)n_(e,n,a,o),n=n.sibling;else c&&Xv(n)}function n_(e,n,a,o){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Wc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(e,n,a,o),f&2048&&dl(9,n);break;case 1:Ai(e,n,a,o);break;case 3:Ai(e,n,a,o),c&&nh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&$o(f)));break;case 12:if(f&2048){Ai(e,n,a,o),f=n.stateNode;try{var y=n.memoizedProps,N=y.id,V=y.onPostCommit;typeof V=="function"&&V(N,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(ne){Wt(n,n.return,ne)}}else Ai(e,n,a,o);break;case 31:Ai(e,n,a,o);break;case 13:Ai(e,n,a,o);break;case 23:break;case 22:y=n.stateNode,N=n.alternate,n.memoizedState!==null?(c&&N!==null&&N.memoizedState===null&&Wc(N),y._visibility&2?Ai(e,n,a,o):ml(e,n)):(c&&N!==null&&N.memoizedState!==null&&Wc(n),y._visibility&2?Ai(e,n,a,o):(y._visibility|=2,Wr(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&sh(N,n);break;case 24:Ai(e,n,a,o),f&2048&&rh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ra(f.child,!0),ra(n.child,!0))),Ai(e,n,a,o);break;default:Ai(e,n,a,o)}}function Wr(e,n,a,o,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,y=n,N=a,V=o,ne=y.flags;switch(y.tag){case 0:case 11:case 15:Wr(f,y,N,V,c),dl(8,y);break;case 23:break;case 22:var de=y.stateNode;y.memoizedState!==null?de._visibility&2?Wr(f,y,N,V,c):ml(f,y):(de._visibility|=2,Wr(f,y,N,V,c)),c&&ne&2048&&sh(y.alternate,y);break;case 24:Wr(f,y,N,V,c),c&&ne&2048&&rh(y.alternate,y);break;default:Wr(f,y,N,V,c)}n=n.sibling}}function ml(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,c=o.flags;switch(o.tag){case 22:ml(a,o),c&2048&&sh(o.alternate,o);break;case 24:ml(a,o),c&2048&&rh(o.alternate,o);break;default:ml(a,o)}n=n.sibling}}var ar=8192;function sr(e,n,a){if(e.subtreeFlags&ar)for(e=e.child;e!==null;)i_(e,n,a),e=e.sibling}function i_(e,n,a){switch(e.tag){case 26:sr(e,n,a),e.flags&ar&&(e.memoizedState!==null?mE(a,Fi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&ux(a,e)));break;case 5:sr(e,n,a),e.flags&ar&&(e=e.stateNode,(n&335544128)===n&&ux(a,e));break;case 3:case 4:var o=Fi;Fi=bl(e.stateNode.containerInfo),sr(e,n,a),Fi=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=ar,ar=16777216,sr(e,n,a),ar=o):sr(e,n,a));break;case 30:if((e.flags&ar)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var c=e.stateNode;c.paired=null,di===null&&(di=new Map),di.set(o,c)}sr(e,n,a);break;default:sr(e,n,a)}}function a_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function gl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];An=o,r_(o,e)}a_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)s_(e),e=e.sibling}function s_(e){switch(e.tag){case 0:case 11:case 15:gl(e),e.flags&2048&&hs(9,e,e.return);break;case 3:gl(e);break;case 12:gl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Qc(e)):gl(e);break;default:gl(e)}}function Qc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];An=o,r_(o,e)}a_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:hs(8,n,n.return),Qc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Qc(n));break;default:Qc(n)}e=e.sibling}}function r_(e,n){for(;An!==null;){var a=An;switch(a.tag){case 0:case 11:case 15:hs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:$o(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,An=o;else e:for(a=e;An!==null;){o=An;var c=o.sibling,f=o.return;if(Zv(o),o===a){An=null;break e}if(c!==null){c.return=f,An=c;break e}An=f}}}var ub={getCacheForType:function(e){var n=Cn(pn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Cn(pn).controller.signal}},fb=typeof WeakMap=="function"?WeakMap:Map,Gt=0,Jt=null,Rt=null,Dt=0,qt=0,hi=null,ms=!1,Yr=!1,oh=!1,Pa=0,cn=0,gs=0,rr=0,Jc=0,pi=0,Zr=0,vl=null,ii=null,lh=!1,$c=0,o_=0,eu=1/0,tu=null,vs=null,rn=0,Gi=null,or=null,ua=0,ch=0,uh=null,l_=null,Kr=null,Qr=null,Jr=null,_l=0,nu=null;function mi(){return(Gt&2)!==0&&Dt!==0?Dt&-Dt:Ae.T!==null?yh():Gs()}function c_(){if(pi===0)if((Dt&536870912)===0||At){var e=Sa;Sa<<=1,(Sa&3932160)===0&&(Sa=262144),pi=e}else pi=536870912;return e=Nn.current,e!==null&&(e.flags|=32),pi}function $r(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=k_(Ta(e.memoizedProps,a))),Qr===null&&(Qr=[]),Qr.push(n.bind(null,o))}}function ai(e,n,a){(e===Jt&&(qt===2||qt===9)||e.cancelPendingCommit!==null)&&(eo(e,0),_s(e,Dt,pi,!1)),Jn(e,a),((Gt&2)===0||e!==Jt)&&(e===Jt&&((Gt&2)===0&&(rr|=a),cn===4&&_s(e,Dt,pi,!1)),fa(e))}function u_(e,n,a){if((Gt&6)!==0)throw Error(r(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Pi(e,n),c=o?pb(e,n):dh(e,n,!0),f=o;do{if(c===0){Yr&&!o&&_s(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!db(a)){c=dh(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;e:{var N=e;c=vl;var V=N.current.memoizedState.isDehydrated;if(V&&(eo(N,y).flags|=256),y=dh(N,y,!1),y!==2&&y!==6){if(oh&&!V){N.errorRecoveryDisabledLanes|=f,rr|=f,c=4;break e}f=ii,ii=c,f!==null&&(ii===null?ii=f:ii.push.apply(ii,f))}c=y}if(f=!1,c!==2)continue}}if(c===1){eo(e,0),_s(e,n,0,!0);break}e:{switch(o=e,f=c,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:_s(o,n,pi,!ms);break e;case 2:ii=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=$c+300-Ge(),10<c)){if(_s(o,n,pi,!ms),Oi(o,0,!0)!==0)break e;ua=n,o.timeoutHandle=Dh(f_.bind(null,o,a,ii,tu,lh,n,pi,rr,Zr,ms,f,"Throttled",-0,0),c);break e}f_(o,a,ii,tu,lh,n,pi,rr,Zr,ms,f,null,-0,0)}}break}while(!0);fa(e)}function f_(e,n,a,o,c,f,y,N,V,ne,de,Ee,ee,ue){e.timeoutHandle=-1;var Be=n.subtreeFlags,Je=(f&335544064)===f;if(Ee=null,(Je||Be&8192||(Be&16785408)===16785408)&&(Ee={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},di=null,i_(n,f,Ee),Je&&(Be=Ee,Je=e.containerInfo,Je=(Je.nodeType===9?Je:Je.ownerDocument).__reactViewTransition,Je!=null&&(Be.count++,Be.waitingForViewTransition=!0,Be=Al.bind(Be),Je.finished.then(Be,Be))),Be=(f&62914560)===f?$c-Ge():(f&4194048)===f?o_-Ge():0,Be=gE(Ee,Be),Be!==null)){ua=f,e.cancelPendingCommit=Be(x_.bind(null,e,n,f,a,o,c,y,N,V,ne,de,Ee,null,ee,ue)),_s(e,f,y,!ne);return}x_(e,n,f,a,o,c,y,N,V,ne,de,Ee)}function db(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var c=a[o],f=c.getSnapshot;c=c.value;try{if(!ui(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function _s(e,n,a,o){n=Vn(e,n),n&=~Jc,n&=~rr,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var c=n;0<c;){var f=31-vt(c),y=1<<f;o[f]=-1,c&=~y}a!==0&&ba(e,a,n)}function iu(){return(Gt&6)===0?(xl(0),!1):!0}function fh(){if(Rt!==null){if(qt===0)var e=Rt.return;else e=Rt,Ca=Ys=null,xd(e),Hr=null,nl=0,e=Rt;for(;e!==null;)Ov(e.alternate,e),e=e.return;Rt=null}}function eo(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,zb(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ua=0,fh(),Jt=e,Rt=a=Ra(e.current,null),Dt=n,qt=0,hi=null,ms=!1,Yr=Pi(e,n),oh=!1,Zr=pi=Jc=rr=gs=cn=0,ii=vl=null,lh=!1,Pa=Vn(e,n),fc(),a}function d_(e,n){xt=null,Ae.H=zc,n===Fr||n===Mc?(n=xg(),qt=3):n===rd?(n=xg(),qt=4):qt=n===Od?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,hi=n,Rt===null&&(cn=1,Ic(e,Mi(n,e.current)))}function h_(){var e=Nn.current;return e===null?!0:(Dt&4194048)===Dt?In===null:(Dt&62914560)===Dt||(Dt&536870912)!==0?e===In:!1}function p_(){var e=Ae.H;return Ae.H=zc,e===null?zc:e}function m_(){var e=Ae.A;return Ae.A=ub,e}function au(){cn=4,ms||(Dt&4194048)!==Dt&&Nn.current!==null||(Yr=!0),(gs&134217727)===0&&(rr&134217727)===0||Jt===null||_s(Jt,Dt,pi,!1)}function dh(e,n,a){var o=Gt;Gt|=2;var c=p_(),f=m_();(Jt!==e||Dt!==n)&&(tu=null,eo(e,n)),n=!1;var y=cn;e:do try{if(qt!==0&&Rt!==null){var N=Rt,V=hi;switch(qt){case 8:fh(),y=6;break e;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var ne=qt;if(qt=0,hi=null,to(e,N,V,ne),a&&Yr){y=0;break e}break;default:ne=qt,qt=0,hi=null,to(e,N,V,ne)}}hb(),y=cn;break}catch(de){d_(e,de)}while(!0);return n&&e.shellSuspendCounter++,Ca=Ys=null,Gt=o,Ae.H=c,Ae.A=f,Rt===null&&(Jt=null,Dt=0,fc()),y}function hb(){for(;Rt!==null;)g_(Rt)}function pb(e,n){var a=Gt;Gt|=2;var o=p_(),c=m_();Jt!==e||Dt!==n?(tu=null,eu=Ge()+500,eo(e,n)):Yr=Pi(e,n);e:do try{if(qt!==0&&Rt!==null){n=Rt;var f=hi;t:switch(qt){case 1:qt=0,hi=null,to(e,n,f,1);break;case 2:case 9:if(vg(f)){qt=0,hi=null,v_(n);break}n=function(){qt!==2&&qt!==9||Jt!==e||(qt=7),fa(e)},f.then(n,n);break e;case 3:qt=7;break e;case 4:qt=5;break e;case 7:vg(f)?(qt=0,hi=null,v_(n)):(qt=0,hi=null,to(e,n,f,7));break;case 5:var y=null;switch(Rt.tag){case 26:y=Rt.memoizedState;case 5:case 27:var N=Rt;if(y?lx(y):N.stateNode.complete){qt=0,hi=null;var V=N.sibling;if(V!==null)Rt=V;else{var ne=N.return;ne!==null?(Rt=ne,su(ne)):Rt=null}break t}}qt=0,hi=null,to(e,n,f,5);break;case 6:qt=0,hi=null,to(e,n,f,6);break;case 8:fh(),cn=6;break e;default:throw Error(r(462))}}mb();break}catch(de){d_(e,de)}while(!0);return Ca=Ys=null,Ae.H=o,Ae.A=c,Gt=a,Rt!==null?0:(Jt=null,Dt=0,fc(),cn)}function mb(){for(;Rt!==null&&!Ie();)g_(Rt)}function g_(e){var n=Uv(e.alternate,e,Pa);e.memoizedProps=e.pendingProps,n===null?su(e):Rt=n}function v_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Tv(a,n,n.pendingProps,n.type,void 0,Dt);break;case 11:n=Tv(a,n,n.pendingProps,n.type.render,n.ref,Dt);break;case 5:xd(n);var o=n;o===En&&(At?(vc(o),o.tag===5&&o.stateNode!=null&&($t=o.stateNode)):(vc(o),At=!0));default:Ov(a,n),n=Rt=rg(n,Pa),n=Uv(a,n,Pa)}e.memoizedProps=e.pendingProps,n===null?su(e):Rt=n}function to(e,n,a,o){Ca=Ys=null,xd(n),Hr=null,nl=0;var c=n.return;try{if(nb(e,c,n,a,Dt)){cn=1,Ic(e,Mi(a,e.current)),Rt=null;return}}catch(f){if(c!==null)throw Rt=c,f;cn=1,Ic(e,Mi(a,e.current)),Rt=null;return}n.flags&32768?(At||o===1?e=!0:Yr||(Dt&536870912)!==0?e=!1:(ms=e=!0,(o===2||o===9||o===3||o===6)&&(o=Nn.current,o!==null&&o.tag===13&&(o.flags|=16384))),__(n,e)):su(n)}function su(e){var n=e;do{if((n.flags&32768)!==0){__(n,ms);return}e=n.return;var a=rb(n.alternate,n,Pa);if(a!==null){Rt=a;return}if(n=n.sibling,n!==null){Rt=n;return}Rt=n=e}while(n!==null);cn===0&&(cn=5)}function __(e,n){do{var a=ob(e.alternate,e);if(a!==null){a.flags&=32767,Rt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Rt=e;return}Rt=e=a}while(e!==null);cn=6,Rt=null}function x_(e,n,a,o,c,f,y,N,V,ne,de,Ee){e.cancelPendingCommit=null;do ru();while(rn!==0);if((Gt&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===Jt&&(Rt=Jt=null,Dt=0),or=n,Gi=e,ua=a,uh=c,l_=o,gb(e,n,a,y,N,V,Ee)}}function gb(e,n,a,o,c,f,y){var N=n.lanes|n.childLanes;if(ch=N,N|=Wf,Fs(e,a,N,o,c,f),Qr=null,(a&335544064)===a?(Jr=XM(e),o=10262):(Jr=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,Mb(we,function(){return gh(),null})):(e.callbackNode=null,e.callbackPriority=0),jc=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Ae.T,Ae.T=null,c=Xe.p,Xe.p=2,f=Gt,Gt|=4;try{lb(e,n,a)}finally{Gt=f,Xe.p=c,Ae.T=o}}rn=1,jc?Kr=Vb(y,e.containerInfo,Jr,hh,ph,_b,mh,gh,vb):(hh(),ph(),mh())}function vb(e){if(rn!==0){var n=Gi.onRecoverableError;n(e,{componentStack:null})}}function _b(){rn===3&&(rn=0,t_(or,Gi),rn=4)}function hh(){if(rn===1){rn=0;var e=Gi,n=or,a=ua,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Ae.T,Ae.T=null;var c=Xe.p;Xe.p=2;var f=Gt;Gt|=4;try{pl=Yc=!1,$v(n,e,a),a=wh;var y=K0(e.containerInfo),N=a.focusedElem,V=a.selectionRange;if(y!==N&&N&&N.ownerDocument&&Z0(N.ownerDocument.documentElement,N)){if(V!==null&&Vf(N)){var ne=V.start,de=V.end;if(de===void 0&&(de=ne),"selectionStart"in N)N.selectionStart=ne,N.selectionEnd=Math.min(de,N.value.length);else{var Ee=N.ownerDocument||document,ee=Ee&&Ee.defaultView||window;if(ee.getSelection){var ue=ee.getSelection(),Be=N.textContent.length,Je=Math.min(V.start,Be),yt=V.end===void 0?Je:Math.min(V.end,Be);!ue.extend&&Je>yt&&(y=yt,yt=Je,Je=y);var te=Y0(N,Je),Y=Y0(N,yt);if(te&&Y&&(ue.rangeCount!==1||ue.anchorNode!==te.node||ue.anchorOffset!==te.offset||ue.focusNode!==Y.node||ue.focusOffset!==Y.offset)){var le=Ee.createRange();le.setStart(te.node,te.offset),ue.removeAllRanges(),Je>yt?(ue.addRange(le),ue.extend(Y.node,Y.offset)):(le.setEnd(Y.node,Y.offset),ue.addRange(le))}}}}for(Ee=[],ue=N;ue=ue.parentNode;)ue.nodeType===1&&Ee.push({element:ue,left:ue.scrollLeft,top:ue.scrollTop});for(typeof N.focus=="function"&&N.focus(),N=0;N<Ee.length;N++){var be=Ee[N];be.element.scrollLeft=be.left,be.element.scrollTop=be.top}}co=!!Rh,wh=Rh=null}finally{Gt=f,Xe.p=c,Ae.T=o}}e.current=n,rn=2}}function ph(){if(rn===2){rn=0;var e=Gi,n=or,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ae.T,Ae.T=null;var o=Xe.p;Xe.p=2;var c=Gt;Gt|=4;try{Wv(e,n.alternate,n)}finally{Gt=c,Xe.p=o,Ae.T=a}}rn=3}}function mh(){if(rn===4||rn===3){rn=0;var e=Kr;Kr=null,De();var n=Gi,a=or,o=ua,c=l_,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?rn=5:(rn=0,or=Gi=null,y_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(vs=null),Ja(o),a=a.stateNode,Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(Ze,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Ae.T,f=Xe.p,Xe.p=2,Ae.T=null;try{for(var y=n.onRecoverableError,N=0;N<c.length;N++){var V=c[N];y(V.value,{componentStack:V.stack})}}finally{Ae.T=a,Xe.p=f}}if(c=Qr,y=Jr,Jr=null,c!==null&&(Qr=null,y===null&&(y=[]),e!==null))for(V=0;V<c.length;V++)a=(0,c[V])(y),a!==void 0&&e.finished.finally(a);(ua&3)!==0&&ru(),fa(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===nu?_l++:(_l=0,nu=n):(_l=0,nu=null),xl(0)}}function y_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,$o(n)))}function ru(){return Kr!==null&&(Kr.skipTransition(),Kr=null),hh(),ph(),mh(),gh()}function gh(){if(rn!==5)return!1;var e=Gi,n=ch;ch=0;var a=Ja(ua),o=Ae.T,c=Xe.p;try{Xe.p=32>a?32:a,Ae.T=null,a=uh,uh=null;var f=Gi,y=ua;if(rn=0,or=Gi=null,ua=0,(Gt&6)!==0)throw Error(r(331));var N=Gt;if(Gt|=4,s_(f.current),n_(f,f.current,y,a),Gt=N,xl(0,!1),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(Ze,f)}catch{}return!0}finally{Xe.p=c,Ae.T=o,y_(e,n)}}function S_(e,n,a){n=Mi(a,n),n=Ld(e.stateNode,n,2),e=cs(e,n,2),e!==null&&(Jn(e,2),fa(e))}function Wt(e,n,a){if(e.tag===3)S_(e,e,a);else for(;n!==null;){if(n.tag===3){S_(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(vs===null||!vs.has(o))){e=Mi(a,e),a=vv(2),o=cs(n,a,2),o!==null&&(_v(a,o,n,e),Jn(o,2),fa(o));break}}n=n.return}}function vh(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new fb;var c=new Set;o.set(n,c)}else c=o.get(n),c===void 0&&(c=new Set,o.set(n,c));c.has(a)||(oh=!0,c.add(a),e=xb.bind(null,e,n,a),n.then(e,e))}function xb(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Jt===e&&(Dt&a)===a&&((cn===4||cn===3&&(Dt&62914560)===Dt&&300>Ge()-$c)&&(Gt&2)===0?eo(e,0):Jc|=a,Zr===Dt&&(Zr=0)),fa(e)}function M_(e,n){n===0&&(n=Za()),e=js(e,n),e!==null&&(Jn(e,n),fa(e))}function yb(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),M_(e,a)}function Sb(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(r(314))}o!==null&&o.delete(n),M_(e,a)}function Mb(e,n){return Ue(e,n)}var no=null,io=null,_h=!1,ou=!1,xh=!1,xs=0;function fa(e){e!==io&&e.next===null&&(io===null?no=io=e:io=io.next=e),ou=!0,_h||(_h=!0,Eb())}function xl(e,n){if(!xh&&ou){xh=!0;do for(var a=!1,o=no;o!==null;){if(e!==0){var c=o.pendingLanes;if(c===0)var f=0;else{var y=o.suspendedLanes,N=o.pingedLanes;f=(1<<31-vt(42|e)+1)-1,f&=c&~(y&~N),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,A_(o,f))}else f=Dt,f=Oi(o,o===Jt?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Pi(o,f)||(a=!0,A_(o,f));o=o.next}while(a);xh=!1}}function bb(){b_()}function b_(){ou=_h=!1;var e=0;xs!==0&&Pb()&&(e=xs);for(var n=Ge(),a=null,o=no;o!==null;){var c=o.next,f=E_(o,n);f===0?(o.next=null,a===null?no=c:a.next=c,c===null&&(io=a)):(a=o,(e!==0||(f&3)!==0)&&(ou=!0)),o=c}rn!==0&&rn!==5||xl(e),xs!==0&&(xs=0)}function E_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var y=31-vt(f),N=1<<y,V=c[y];V===-1?((N&a)===0||(N&o)!==0)&&(c[y]=Bs(N,n)):V<=n&&(e.expiredLanes|=N),f&=~N}if(n=Jt,a=Dt,a=Oi(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(qt===2||qt===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&Qe(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Pi(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&Qe(o),Ja(a)){case 2:case 8:a=$;break;case 32:a=we;break;case 268435456:a=ze;break;default:a=we}return o=T_.bind(null,e),a=Ue(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&Qe(o),e.callbackPriority=2,e.callbackNode=null,2}function T_(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(ru()&&e.callbackNode!==a)return null;var o=Dt;return o=Oi(e,e===Jt?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(u_(e,o,n),E_(e,Ge()),e.callbackNode!=null&&e.callbackNode===a?T_.bind(null,e):null)}function A_(e,n){if(ru())return null;u_(e,n,!0)}function Eb(){Ib(function(){(Gt&6)!==0?Ue(it,bb):b_()})}function yh(){if(xs===0){var e=Qs;e===0&&(e=Ya,Ya<<=1,(Ya&261888)===0&&(Ya=256)),xs=e}return xs}function R_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ic(e)}function Tb(e,n,a,o,c){if(n==="submit"&&a&&a.stateNode===c){var f=R_((c[F]||null).action),y=o.submitter;y&&(n=(n=y[F]||null)?R_(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var N=new oc("action","action",null,o,c);e.push({event:N,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(xs!==0){var V=new FormData(c,y);wd(a,{pending:!0,data:V,method:c.method,action:f},null,V)}}else typeof f=="function"&&(N.preventDefault(),V=new FormData(c,y),wd(a,{pending:!0,data:V,method:c.method,action:f},f,V))},currentTarget:c}]})}}for(var Sh=0;Sh<qf.length;Sh++){var Mh=qf[Sh],Ab=Mh.toLowerCase(),Rb=Mh[0].toUpperCase()+Mh.slice(1);Ii(Ab,"on"+Rb)}Ii($0,"onAnimationEnd"),Ii(eg,"onAnimationIteration"),Ii(tg,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(zM,"onTransitionRun"),Ii(IM,"onTransitionStart"),Ii(BM,"onTransitionCancel"),Ii(ng,"onTransitionEnd"),bt("onMouseEnter",["mouseout","mouseover"]),bt("onMouseLeave",["mouseout","mouseover"]),bt("onPointerEnter",["pointerout","pointerover"]),bt("onPointerLeave",["pointerout","pointerover"]),fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),fn("onBeforeInput",["compositionend","keypress","textInput","paste"]),fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function w_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],c=o.event;o=o.listeners;e:{var f=void 0;if(n)for(var y=o.length-1;0<=y;y--){var N=o[y],V=N.instance,ne=N.currentTarget;if(N=N.listener,V!==f&&c.isPropagationStopped())break e;f=N,c.currentTarget=ne;try{f(c)}catch(de){uc(de)}c.currentTarget=null,f=V}else for(y=0;y<o.length;y++){if(N=o[y],V=N.instance,ne=N.currentTarget,N=N.listener,V!==f&&c.isPropagationStopped())break e;f=N,c.currentTarget=ne;try{f(c)}catch(de){uc(de)}c.currentTarget=null,f=V}}}}function wt(e,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var o=e+"__bubble";a.has(o)||(C_(n,e,2,!1),a.add(o))}function bh(e,n,a){var o=0;n&&(o|=4),C_(a,e,o,n)}var lu="_reactListening"+Math.random().toString(36).slice(2);function Eh(e){if(!e[lu]){e[lu]=!0,xn.forEach(function(a){a!=="selectionchange"&&(wb.has(a)||bh(a,!1,e),bh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[lu]||(n[lu]=!0,bh("selectionchange",!1,n))}}function C_(e,n,a,o){switch(_x(n)){case 2:var c=yE;break;case 8:c=SE;break;default:c=Xh}a=c.bind(null,n,a,e),c=void 0,!Uf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),o?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Th(e,n,a,o,c){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)e:for(;;){if(o===null)return;var y=o.tag;if(y===3||y===4){var N=o.stateNode.containerInfo;if(N===c)break;if(y===4)for(y=o.return;y!==null;){var V=y.tag;if((V===3||V===4)&&y.stateNode.containerInfo===c)return;y=y.return}for(;N!==null;){if(y=ht(N),y===null)return;if(V=y.tag,V===5||V===6||V===26||V===27){o=f=y;continue e}N=N.parentNode}}o=o.return}C0(function(){var ne=f,de=Nf(a),Ee=[];e:{var ee=ig.get(e);if(ee!==void 0){var ue=oc,Be=e;switch(e){case"keypress":if(sc(a)===0)break e;case"keydown":case"keyup":ue=dM;break;case"focusin":Be="focus",ue=zf;break;case"focusout":Be="blur",ue=zf;break;case"beforeblur":case"afterblur":ue=zf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ue=U0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ue=eM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ue=vM;break;case $0:case eg:case tg:ue=iM;break;case ng:ue=xM;break;case"scroll":case"scrollend":ue=JS;break;case"wheel":ue=SM;break;case"copy":case"cut":case"paste":ue=sM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ue=O0;break;case"submit":ue=mM;break;case"toggle":case"beforetoggle":ue=bM}var Je=(n&4)!==0,yt=!Je&&(e==="scroll"||e==="scrollend"),te=Je?ee!==null?ee+"Capture":null:ee;Je=[];for(var Y=ne,le;Y!==null;){var be=Y;if(le=be.stateNode,be=be.tag,be!==5&&be!==26&&be!==27||le===null||te===null||(be=Vo(Y,te),be!=null&&Je.push(Sl(Y,be,le))),yt)break;Y=Y.return}0<Je.length&&(ee=new ue(ee,Be,null,a,de),Ee.push({event:ee,listeners:Je}))}}if((n&7)===0){e:{if(ue=e==="mouseover"||e==="pointerover",ee=e==="mouseout"||e==="pointerout",ue&&a!==Cf&&(Be=a.relatedTarget||a.fromElement)&&(ht(Be)||Be[Z]))break e;(ee||ue)&&(Be=de.window===de?de:(ue=de.ownerDocument)?ue.defaultView||ue.parentWindow:window,ee?(ue=a.relatedTarget||a.toElement,ee=ne,ue=ue?ht(ue):null,ue!==null&&(yt=u(ue),Je=ue.tag,ue!==yt||Je!==5&&Je!==27&&Je!==6)&&(ue=null)):(ee=null,ue=ne),ee!==ue&&(Je=U0,be="onMouseLeave",te="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(Je=O0,be="onPointerLeave",te="onPointerEnter",Y="pointer"),yt=ee==null?Be:zt(ee),le=ue==null?Be:zt(ue),Be=new Je(be,Y+"leave",ee,a,de),Be.target=yt,Be.relatedTarget=le,be=null,ht(de)===ne&&(Je=new Je(te,Y+"enter",ue,a,de),Je.target=le,Je.relatedTarget=yt,be=Je),yt=be,Je=ee&&ue?w(ee,ue,Cb):null,ee!==null&&N_(Ee,Be,ee,Je,!1),ue!==null&&yt!==null&&N_(Ee,yt,ue,Je,!0)))}e:{if(ee=ne?zt(ne):window,ue=ee.nodeName&&ee.nodeName.toLowerCase(),ue==="select"||ue==="input"&&ee.type==="file")var Ye=V0;else if(H0(ee))if(k0)Ye=LM;else{Ye=DM;var Ut=NM}else ue=ee.nodeName,!ue||ue.toLowerCase()!=="input"||ee.type!=="checkbox"&&ee.type!=="radio"?ne&&wf(ne.elementType)&&(Ye=V0):Ye=UM;if(Ye&&(Ye=Ye(e,ne))){G0(Ee,Ye,a,de);break e}Ut&&Ut(e,ee,ne)}switch(Ut=ne?zt(ne):window,e){case"focusin":(H0(Ut)||Ut.contentEditable==="true")&&(Dr=Ut,kf=ne,Ko=null);break;case"focusout":Ko=kf=Dr=null;break;case"mousedown":Xf=!0;break;case"contextmenu":case"mouseup":case"dragend":Xf=!1,Q0(Ee,a,de);break;case"selectionchange":if(PM)break;case"keydown":case"keyup":Q0(Ee,a,de)}var rt;if(Bf)e:{switch(e){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else Nr?B0(e,a)&&(ut="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ut="onCompositionStart");ut&&(P0&&a.locale!=="ko"&&(Nr||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&Nr&&(rt=N0()):(es=de,Lf="value"in es?es.value:es.textContent,Nr=!0)),Ut=cu(ne,ut),0<Ut.length&&(ut=new L0(ut,e,null,a,de),Ee.push({event:ut,listeners:Ut}),rt?ut.data=rt:(rt=F0(a),rt!==null&&(ut.data=rt)))),(rt=TM?AM(e,a):RM(e,a))&&(ut=cu(ne,"onBeforeInput"),0<ut.length&&(Ut=new L0("onBeforeInput","beforeinput",null,a,de),Ee.push({event:Ut,listeners:ut}),Ut.data=rt)),Tb(Ee,e,ne,a,de)}w_(Ee,n)})}function Sl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function cu(e,n){for(var a=n+"Capture",o=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Vo(e,a),c!=null&&o.unshift(Sl(e,c,f)),c=Vo(e,n),c!=null&&o.push(Sl(e,c,f))),e.tag===3)return o;e=e.return}return[]}function Cb(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function N_(e,n,a,o,c){for(var f=n._reactName,y=[];a!==null&&a!==o;){var N=a,V=N.alternate,ne=N.stateNode;if(N=N.tag,V!==null&&V===o)break;N!==5&&N!==26&&N!==27||ne===null||(V=ne,c?(ne=Vo(a,f),ne!=null&&y.unshift(Sl(a,ne,V))):c||(ne=Vo(a,f),ne!=null&&y.push(Sl(a,ne,V)))),a=a.return}y.length!==0&&e.push({event:n,listeners:y})}var Nb=/\r\n?/g,Db=/\u0000|\uFFFD/g;function D_(e){return(typeof e=="string"?e:""+e).replace(Nb,`
`).replace(Db,"")}function U_(e,n){return n=D_(n),D_(e)===n}function Yt(e,n,a,o,c,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||Rr(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&Rr(e,""+o);else return;break;case"className":Ht(e,"class",o);break;case"tabIndex":Ht(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Ht(e,a,o);break;case"style":R0(e,o,f);return;case"data":if(n!=="object"){Ht(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=ic(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Yt(e,n,"name",c.name,c,null),Yt(e,n,"formEncType",c.formEncType,c,null),Yt(e,n,"formMethod",c.formMethod,c,null),Yt(e,n,"formTarget",c.formTarget,c,null)):(Yt(e,n,"encType",c.encType,c,null),Yt(e,n,"method",c.method,c,null),Yt(e,n,"target",c.target,c,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=ic(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=ta);return;case"onScroll":o!=null&&wt("scroll",e);return;case"onScrollEnd":o!=null&&wt("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=ic(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":wt("beforetoggle",e),wt("toggle",e),ci(e,"popover",o);break;case"xlinkActuate":bn(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":bn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":bn(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":bn(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":bn(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":bn(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":bn(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":bn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":bn(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":ci(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=KS.get(a)||a,ci(e,a,o);else return}tt=!0}function Ah(e,n,a,o,c,f){switch(a){case"style":R0(e,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(r(61));if(a=o.__html,a!=null){if(c.children!=null)throw Error(r(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")Rr(e,o);else if(typeof o=="number"||typeof o=="bigint")Rr(e,""+o);else return;break;case"onScroll":o!=null&&wt("scroll",e);return;case"onScrollEnd":o!=null&&wt("scrollend",e);return;case"onClick":o!=null&&(e.onclick=ta);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[F]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,o,c);break e}tt=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):ci(e,a,o)}return}tt=!0}function Ln(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":wt("error",e),wt("load",e);var o=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":o=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Yt(e,n,f,y,a,null)}}c&&Yt(e,n,"srcSet",a.srcSet,a,null),o&&Yt(e,n,"src",a.src,a,null);return;case"input":wt("invalid",e);var N=f=y=c=null,V=null,ne=null;for(o in a)if(a.hasOwnProperty(o)){var de=a[o];if(de!=null)switch(o){case"name":c=de;break;case"type":y=de;break;case"checked":V=de;break;case"defaultChecked":ne=de;break;case"value":f=de;break;case"defaultValue":N=de;break;case"children":case"dangerouslySetInnerHTML":if(de!=null)throw Error(r(137,n));break;default:Yt(e,n,o,de,a,null)}}b0(e,f,N,V,ne,y,c,!1);return;case"select":wt("invalid",e),o=y=f=null;for(c in a)if(a.hasOwnProperty(c)&&(N=a[c],N!=null))switch(c){case"value":f=N;break;case"defaultValue":y=N;break;case"multiple":o=N;default:Yt(e,n,c,N,a,null)}n=f,a=y,e.multiple=!!o,n!=null?Ar(e,!!o,n,!1):a!=null&&Ar(e,!!o,a,!0);return;case"textarea":wt("invalid",e),f=c=o=null;for(y in a)if(a.hasOwnProperty(y)&&(N=a[y],N!=null))switch(y){case"value":o=N;break;case"defaultValue":c=N;break;case"children":f=N;break;case"dangerouslySetInnerHTML":if(N!=null)throw Error(r(91));break;default:Yt(e,n,y,N,a,null)}T0(e,o,c,f);return;case"option":for(V in a)a.hasOwnProperty(V)&&(o=a[V],o!=null)&&(V==="selected"?e.selected=o&&typeof o!="function"&&typeof o!="symbol":Yt(e,n,V,o,a,null));return;case"dialog":wt("beforetoggle",e),wt("toggle",e),wt("cancel",e),wt("close",e);break;case"iframe":case"object":wt("load",e);break;case"video":case"audio":for(o=0;o<yl.length;o++)wt(yl[o],e);break;case"image":wt("error",e),wt("load",e);break;case"details":wt("toggle",e);break;case"embed":case"source":case"link":wt("error",e),wt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ne in a)if(a.hasOwnProperty(ne)&&(o=a[ne],o!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Yt(e,n,ne,o,a,null)}return;default:if(wf(n)){for(de in a)a.hasOwnProperty(de)&&(o=a[de],o!==void 0&&Ah(e,n,de,o,a,void 0));return}}for(N in a)a.hasOwnProperty(N)&&(o=a[N],o!=null&&Yt(e,n,N,o,a,null))}var Ub={};function Lb(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,y=null,N=null,V=null,ne=null,de=null;for(ue in a){var Ee=a[ue];if(a.hasOwnProperty(ue)&&Ee!=null)switch(ue){case"checked":break;case"value":break;case"defaultValue":V=Ee;default:o.hasOwnProperty(ue)||Yt(e,n,ue,null,o,Ee)}}for(var ee in o){var ue=o[ee];if(Ee=a[ee],o.hasOwnProperty(ee)&&(ue!=null||Ee!=null))switch(ee){case"type":ue!==Ee&&(tt=!0),f=ue;break;case"name":ue!==Ee&&(tt=!0),c=ue;break;case"checked":ue!==Ee&&(tt=!0),ne=ue;break;case"defaultChecked":ue!==Ee&&(tt=!0),de=ue;break;case"value":ue!==Ee&&(tt=!0),y=ue;break;case"defaultValue":ue!==Ee&&(tt=!0),N=ue;break;case"children":case"dangerouslySetInnerHTML":if(ue!=null)throw Error(r(137,n));break;default:ue!==Ee&&Yt(e,n,ee,ue,o,Ee)}}Af(e,y,N,V,ne,de,f,c);return;case"select":ue=y=N=ee=null;for(f in a)if(V=a[f],a.hasOwnProperty(f)&&V!=null)switch(f){case"value":break;case"multiple":ue=V;default:o.hasOwnProperty(f)||Yt(e,n,f,null,o,V)}for(c in o)if(f=o[c],V=a[c],o.hasOwnProperty(c)&&(f!=null||V!=null))switch(c){case"value":f!==V&&(tt=!0),ee=f;break;case"defaultValue":f!==V&&(tt=!0),N=f;break;case"multiple":f!==V&&(tt=!0),y=f;default:f!==V&&Yt(e,n,c,f,o,V)}n=N,a=y,o=ue,ee!=null?Ar(e,!!a,ee,!1):!!o!=!!a&&(n!=null?Ar(e,!!a,n,!0):Ar(e,!!a,a?[]:"",!1));return;case"textarea":ue=ee=null;for(N in a)if(c=a[N],a.hasOwnProperty(N)&&c!=null&&!o.hasOwnProperty(N))switch(N){case"value":break;case"children":break;default:Yt(e,n,N,null,o,c)}for(y in o)if(c=o[y],f=a[y],o.hasOwnProperty(y)&&(c!=null||f!=null))switch(y){case"value":c!==f&&(tt=!0),ee=c;break;case"defaultValue":c!==f&&(tt=!0),ue=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==f&&Yt(e,n,y,c,o,f)}E0(e,ee,ue);return;case"option":for(var Be in a)ee=a[Be],a.hasOwnProperty(Be)&&ee!=null&&!o.hasOwnProperty(Be)&&(Be==="selected"?e.selected=!1:Yt(e,n,Be,null,o,ee));for(V in o)ee=o[V],ue=a[V],o.hasOwnProperty(V)&&ee!==ue&&(ee!=null||ue!=null)&&(V==="selected"?(ee!==ue&&(tt=!0),e.selected=ee&&typeof ee!="function"&&typeof ee!="symbol"):Yt(e,n,V,ee,o,ue));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Je in a)ee=a[Je],a.hasOwnProperty(Je)&&ee!=null&&!o.hasOwnProperty(Je)&&Yt(e,n,Je,null,o,ee);for(ne in o)if(ee=o[ne],ue=a[ne],o.hasOwnProperty(ne)&&ee!==ue&&(ee!=null||ue!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":if(ee!=null)throw Error(r(137,n));break;default:Yt(e,n,ne,ee,o,ue)}return;default:if(wf(n)){for(var yt in a)ee=a[yt],a.hasOwnProperty(yt)&&ee!==void 0&&!o.hasOwnProperty(yt)&&Ah(e,n,yt,void 0,o,ee);for(de in o)ee=o[de],ue=a[de],!o.hasOwnProperty(de)||ee===ue||ee===void 0&&ue===void 0||Ah(e,n,de,ee,o,ue);return}}for(var te in a)ee=a[te],a.hasOwnProperty(te)&&ee!=null&&!o.hasOwnProperty(te)&&Yt(e,n,te,null,o,ee);for(Ee in o)ee=o[Ee],ue=a[Ee],!o.hasOwnProperty(Ee)||ee===ue||ee==null&&ue==null||Yt(e,n,Ee,ee,o,ue)}function L_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ob(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var c=a[o],f=c.transferSize,y=c.initiatorType,N=c.duration;if(f&&N&&L_(y)){for(y=0,N=c.responseEnd,o+=1;o<a.length;o++){var V=a[o],ne=V.startTime;if(ne>N)break;var de=V.transferSize,Ee=V.initiatorType;de&&L_(Ee)&&(V=V.responseEnd,y+=de*(V<N?1:(N-ne)/(V-ne)))}if(--o,n+=8*(f+y)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Rh=null,wh=null;function Ml(e){return e.nodeType===9?e:e.ownerDocument}function O_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function P_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function z_(e,n,a,o){return a=Ml(a).createElement(e),a[J]=o,a[F]=n,Ln(a,e,n),St(a),a}function Ch(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Nh=null;function Pb(){var e=window.event;return e&&e.type==="popstate"?e===Nh?!1:(Nh=e,!0):(Nh=null,!1)}var Dh=typeof setTimeout=="function"?setTimeout:void 0,zb=typeof clearTimeout=="function"?clearTimeout:void 0,I_=typeof Promise=="function"?Promise:void 0,B_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Dh,Ib=typeof queueMicrotask=="function"?queueMicrotask:typeof I_<"u"?function(e){return I_.resolve(null).then(e).catch(Bb)}:Dh;function Bb(e){setTimeout(function(){throw e})}function ys(e){return e==="head"}function F_(e,n){var a=n,o=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(c),uo(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")Fh(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Fh(a);for(var f=a.firstChild;f;){var y=f.nextSibling,N=f.nodeName;f[qe]||N==="SCRIPT"||N==="STYLE"||N==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&Fh(e.ownerDocument.body);a=c}while(a);uo(n)}function H_(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function G_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var c=o=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function V_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Fb(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Uh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return Fb(n,a,e)}function Hb(e){return e.documentElement.clientHeight}function Gb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Vb(e,n,a,o,c,f,y,N,V){var ne=n.nodeType===9?n:n.ownerDocument;try{var de=ne.startViewTransition({update:function(){var ee=ne.defaultView,ue=ee.navigation&&ee.navigation.transition,Be=ne.fonts.status;o();var Je=[];if(Be==="loaded"&&(Hb(ne),ne.fonts.status==="loading"&&Je.push(ne.fonts.ready)),Be=Je.length,e!==null)for(var yt=e.suspenseyImages,te=0,Y=0;Y<yt.length;Y++){var le=yt[Y];if(!le.complete){var be=le.getBoundingClientRect();if(0<be.bottom&&0<be.right&&be.top<ee.innerHeight&&be.left<ee.innerWidth){if(te+=cx(le),te>du){Je.length=Be;break}le=new Promise(Gb.bind(le)),Je.push(le)}}}if(0<Je.length)return ee=Promise.race([Promise.all(Je),new Promise(function(Ye){return setTimeout(Ye,500)})]).then(c,c),(ue?Promise.allSettled([ue.finished,ee]):ee).then(f,f);if(c(),ue)return ue.finished.then(f,f);f()},types:a});ne.__reactViewTransition=de;var Ee=[];return de.ready.then(function(){for(var ee=ne.documentElement.getAnimations({subtree:!0}),ue=0;ue<ee.length;ue++){var Be=ee[ue],Je=Be.effect,yt=Je.pseudoElement;if(yt!=null&&yt.startsWith("::view-transition")){Ee.push(Be),Be=Je.getKeyframes();for(var te=yt=void 0,Y=!0,le=0;le<Be.length;le++){var be=Be[le],Ye=be.width;if(yt===void 0)yt=Ye;else if(yt!==Ye){Y=!1;break}if(Ye=be.height,te===void 0)te=Ye;else if(te!==Ye){Y=!1;break}delete be.width,delete be.height,be.transform==="none"&&delete be.transform}Y&&yt!==void 0&&te!==void 0&&(Je.setKeyframes(Be),Y=getComputedStyle(Je.target,Je.pseudoElement),Y.width!==yt||Y.height!==te)&&(Y=Be[0],Y.width=yt,Y.height=te,Y=Be[Be.length-1],Y.width=yt,Y.height=te,Je.setKeyframes(Be))}}y()},function(ee){ne.__reactViewTransition===de&&(ne.__reactViewTransition=null);try{typeof ee=="object"&&ee!==null&&ee.name==="InvalidStateError"&&(ee.message==="View transition was skipped because document visibility state is hidden."||ee.message==="Skipping view transition because document visibility state has become hidden."||ee.message==="Skipping view transition because viewport size changed."||ee.message==="Transition was aborted because of invalid state")&&(ee=null),ee!==null&&V(ee)}finally{o(),c(),y()}}),de.finished.finally(function(){for(var ee=0;ee<Ee.length;ee++)Ee[ee].cancel();ne.__reactViewTransition===de&&(ne.__reactViewTransition=null),N()}),de}catch{return o(),c(),y(),null}}function lr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}lr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},lr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&o.push(a[c])}return o},lr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function k_(e){return{name:e,group:new lr("group",e),imagePair:new lr("image-pair",e),old:new lr("old",e),new:new lr("new",e)}}function gi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(e,n,a){var o=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(j_(f,e,n,a)===-1){var y=this,N=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(N=function(V){y.removeEventListener(e,n,a),typeof n=="function"?n.call(this,V):n.handleEvent(V)}),o!==null&&(c=y.removeEventListener.bind(y,e,n,a),o.addEventListener("abort",c,{once:!0}),c=o.removeEventListener.bind(o,"abort",c)),o=ao(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:N,cleanup:c}),v(this._fragmentFiber.child,!1,kb,e,N,o)}this._eventListeners=f}};function kb(e,n,a,o){return S(e).addEventListener(n,a,o),!1}gi.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=j_(o,e,n,a),n!==-1)){var c=o[n];a=c.attachedListener;var f=c.cleanup;c=ao(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,Xb,e,a,c),o.splice(n,1),f!==null&&f()}};function Xb(e,n,a,o){return S(e).removeEventListener(n,a,o),!1}function ao(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function X_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function j_(e,n,a,o){if(e.length===0)return-1;o=X_(o);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&X_(f.optionsOrUseCapture)===o)return c}return-1}gi.prototype.dispatchEvent=function(e){var n=g(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];o.addEventListener(f.type,f.attachedListener,ao(f.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],o.removeEventListener(f.type,f.attachedListener,ao(f.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},gi.prototype.focus=function(e){v(this._fragmentFiber.child,!0,q_,e,void 0,void 0)};function q_(e,n){return e.tag===6?!1:(e=S(e),nE(e,n))}gi.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,Lh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!q_(n[a],e);a--);};function Lh(e,n){return n.push(e),!1}gi.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=S(e),e=Ml(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,jb,e,void 0,void 0))};function jb(e,n){return e.tag===6?!1:(e=S(e),e===n||e.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,qb,e,void 0,void 0)};function qb(e,n){return e.tag===6||(e=S(e),n.observe(e)),!1}gi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,Wb,e,void 0,void 0);for(var a=n=0;a<Vi.length;a++){var o=Vi[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):Vi[n++]=o}Vi.length=n}};function Wb(e,n){return e.tag===6||(e=S(e),n.unobserve(e)),!1}var Vi=[],Oh=!1;function Yb(e,n,a){Vi.push({fragmentInstance:e,observer:n,instance:a}),Oh||(Oh=!0,iE(function(){Oh=!1;var o=Vi;Vi=[];for(var c=0;c<o.length;c++){var f=o[c];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,Zb,e,void 0,void 0),e};function Zb(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=S(e),n.push.apply(n,e.getClientRects());return!1}gi.prototype.getRootNode=function(e){var n=g(this._fragmentFiber);return n===null?this:S(n).getRootNode(e)},gi.prototype.compareDocumentPosition=function(e){var n=g(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Lh,a,void 0,void 0);var o=S(n);if(a.length===0){if(a=o,b(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=o=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=A(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=S(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),c=S(a[a.length-1]);var f=b(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(e),N=c.compareDocumentPosition(e),V=y&Node.DOCUMENT_POSITION_CONTAINED_BY||N&Node.DOCUMENT_POSITION_CONTAINED_BY;return N=o&&f&&y&Node.DOCUMENT_POSITION_FOLLOWING&&N&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||f&&c===e||V||N?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Kb(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Kb(e,n,a,o,c){var f=ht(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break e}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;e:{for(f=n,n=g(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=w(a,f,L),n===null?n=!1:(v(n,!0,z,f,a),f=M,M=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=w(o,f,L),n===null?n=!1:(v(n,!0,R,f,o),f=M,P=M=null,n=f!==null)),n):!1}function W_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];v(this._fragmentFiber.child,!1,Lh,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=A(this._fragmentFiber);if(o=a?o[1]||o[0]||g(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=S(o),W_(e,a);return}if(o=S(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var c=n[o];c.tag===6?(c=S(c),W_(c,a)):S(c).scrollIntoView(e),o+=a?-1:1}};function Qb(e,n){return e=S(e),Y_(e,n),!1}function Y_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Z_(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.addEventListener(c.type,c.attachedListener,ao(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var y=0,N=0;N<Vi.length;N++){var V=Vi[N];(V.fragmentInstance!==n||V.observer!==f||V.instance!==e)&&(Vi[y++]=V)}Vi.length=y,f.observe(e)}),Y_(e,n))}function Jb(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var c=a[o];e.removeEventListener(c.type,c.attachedListener,ao(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Yb(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Ph(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ph(a),dt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function $b(e,n,a,o){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[qe])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function eE(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ri(e.nextSibling),e===null))return null;return e}function K_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function zh(e){return e.data==="$?"||e.data==="$~"}function Ih(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function tE(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Ri(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Bh=null;function Q_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ri(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function J_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function nE(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function iE(e){B_(function(){B_(function(n){return e(n)})})}function $_(e,n,a){switch(n=Ml(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function ex(e,n,a){for(var o in a){var c=a[o];a.hasOwnProperty(o)&&c!=null&&Yt(e,n,o,null,Ub,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ta&&(e.onclick=null),dt(e)}function Fh(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);dt(e)}var wi=new Map,tx=new Set;function bl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var za=Xe.d;Xe.d={f:aE,r:sE,D:rE,C:oE,L:lE,m:cE,X:fE,S:uE,M:dE};function aE(){var e=za.f(),n=iu();return e||n}function sE(e){var n=$e(e);n!==null&&n.tag===5&&n.type==="form"?iv(n):za.r(e)}var so=typeof document>"u"?null:document;function nx(e,n,a){var o=so;if(o&&typeof n=="string"&&n){var c=yi(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),tx.has(c)||(tx.add(c),e={rel:e,crossOrigin:a,href:n},o.querySelector(c)===null&&(n=o.createElement("link"),Ln(n,"link",e),St(n),o.head.appendChild(n)))}}function rE(e){za.D(e),nx("dns-prefetch",e,null)}function oE(e,n){za.C(e,n),nx("preconnect",e,n)}function lE(e,n,a){za.L(e,n,a);var o=so;if(o&&e&&n){var c='link[rel="preload"][as="'+yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+yi(a.imageSizes)+'"]')):c+='[href="'+yi(e)+'"]';var f=c;switch(n){case"style":f=ro(e);break;case"script":f=oo(e)}if(!(wi.has(f)||(e=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),wi.set(f,e),o.querySelector(c)!==null||n==="style"&&o.querySelector(El(f))||n==="script"&&o.querySelector(Tl(f))))){var y=o.createElement("link");Ln(y,"link",e),n==="style"&&(y[Ke]=!0,y.onload=y.onerror=function(){kt(y)}),St(y),o.head.appendChild(y)}}}function cE(e,n){za.m(e,n);var a=so;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yi(o)+'"][href="'+yi(e)+'"]',f=c;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=oo(e)}if(!wi.has(f)&&(e=O({rel:"modulepreload",href:e},n),wi.set(f,e),a.querySelector(c)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Tl(f)))return}o=a.createElement("link"),Ln(o,"link",e),St(o),a.head.appendChild(o)}}}function uE(e,n,a){za.S(e,n,a);var o=so;if(o&&e){var c=Kt(o).hoistableStyles,f=ro(e);n=n||"default";var y=c.get(f);if(!y){var N={loading:0,preload:null};if(y=o.querySelector(El(f)))N.loading=5;else{e=O({rel:"stylesheet",href:e,"data-precedence":n},a),(a=wi.get(f))&&Hh(e,a);var V=y=o.createElement("link");St(V),Ln(V,"link",e),V._p=new Promise(function(ne,de){V.onload=ne,V.onerror=de}),V.addEventListener("load",function(){N.loading|=1}),V.addEventListener("error",function(){N.loading|=2}),N.loading|=4,uu(y,n,o)}y={type:"stylesheet",instance:y,count:1,state:N},c.set(f,y)}}}function fE(e,n){za.X(e,n);var a=so;if(a&&e){var o=Kt(a).hoistableScripts,c=oo(e),f=o.get(c);f||(f=a.querySelector(Tl(c)),f||(e=O({src:e,async:!0},n),(n=wi.get(c))&&Gh(e,n),f=a.createElement("script"),St(f),Ln(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function dE(e,n){za.M(e,n);var a=so;if(a&&e){var o=Kt(a).hoistableScripts,c=oo(e),f=o.get(c);f||(f=a.querySelector(Tl(c)),f||(e=O({src:e,async:!0,type:"module"},n),(n=wi.get(c))&&Gh(e,n),f=a.createElement("script"),St(f),Ln(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(c,f))}}function ix(e,n,a,o){var c=(c=ct.current)?bl(c):null;if(!c)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ro(a.href),n=Kt(c).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ro(a.href);var f=Kt(c).hoistableStyles,y=f.get(e);if(y||(c=c.ownerDocument||c,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,y),(f=c.querySelector(El(e)))?f._p||(y.instance=f,y.state.loading=5):(f=wi.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},wi.set(e,f)),hE(c,e,f,y.state))),n&&o===null)throw Error(r(528,""));return y}if(n&&o!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=oo(a),n=Kt(c).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function ro(e){return'href="'+yi(e)+'"'}function El(e){return'link[rel="stylesheet"]['+e+"]"}function ax(e){return O({},e,{"data-precedence":e.precedence,precedence:null})}function hE(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ke]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[Ke]=!0,n.onload=n.onerror=kt.bind(null,n),Ln(n,"link",a),St(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function oo(e){return'[src="'+yi(e)+'"]'}function Tl(e){return"script[async]"+e}function sx(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+yi(a.href)+'"]');if(o)return n.instance=o,St(o),o;var c=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),St(o),Ln(o,"style",c),uu(o,a.precedence,e),n.instance=o;case"stylesheet":c=ro(a.href);var f=e.querySelector(El(c));if(f)return n.state.loading|=4,n.instance=f,St(f),f;o=ax(a),(c=wi.get(c))&&Hh(o,c),f=(e.ownerDocument||e).createElement("link"),St(f);var y=f;return y._p=new Promise(function(N,V){y.onload=N,y.onerror=V}),Ln(f,"link",o),n.state.loading|=4,uu(f,a.precedence,e),n.instance=f;case"script":return f=oo(a.src),(c=e.querySelector(Tl(f)))?(n.instance=c,St(c),c):(o=a,(c=wi.get(f))&&(o=O({},a),Gh(o,c)),e=e.ownerDocument||e,c=e.createElement("script"),St(c),Ln(c,"link",o),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,uu(o,a.precedence,e));return n.instance}function uu(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=o.length?o[o.length-1]:null,f=c,y=0;y<o.length;y++){var N=o[y];if(N.dataset.precedence===n)f=N;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Hh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Gh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var fu=null;function rx(e,n,a){if(fu===null){var o=new Map,c=fu=new Map;c.set(a,o)}else c=fu,o=c.get(a),o||(o=new Map,c.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[qe]||f[J]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=e+y;var N=o.get(y);N?N.push(f):o.set(y,[f])}}return o}function Vh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function pE(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ox(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function lx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function cx(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ux(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=cx(n),e.suspenseyImages.push(n)),e=vE.bind(e),n.decode().then(e,e))}function mE(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ro(o.href),f=n.querySelector(El(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Al.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,St(f);return}f=n.ownerDocument||n,o=ax(o),(c=wi.get(c))&&Hh(o,c),f=f.createElement("link"),St(f);var y=f;y._p=new Promise(function(N,V){y.onload=N,y.onerror=V}),Ln(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Al.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var du=0;function gE(e,n){return e.stylesheets&&e.count===0&&pu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&pu(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&du===0&&(du=62500*Ob());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&pu(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>du?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(c)}}:null}function fx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)pu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Al(){this.count--,fx(this)}function vE(){this.imgCount--,fx(this)}var hu=null;function pu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,hu=new Map,n.forEach(_E,e),hu=null,Al.call(e))}function _E(e,n){if(!(n.state.loading&4)){var a=hu.get(e);if(a)var o=a.get(null);else{a=new Map,hu.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var y=c[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),o=y)}o&&a.set(null,o)}c=n.instance,y=c.getAttribute("data-precedence"),f=a.get(y)||o,f===o&&a.set(null,c),a.set(y,c),this.count++,o=Al.bind(this),c.addEventListener("load",o),c.addEventListener("error",o),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var lo={$$typeof:Q,Provider:null,Consumer:null,_currentValue:ft,_currentValue2:ft,_threadCount:0};function xE(e,n,a,o,c,f,y,N,V){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ma(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ma(0),this.hiddenUpdates=Ma(null),this.identifierPrefix=o,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.transitionTypes=null,this.incompleteTransitions=new Map}function dx(e,n,a,o,c,f,y,N,V,ne,de,Ee){return e=new xE(e,n,a,y,V,ne,de,Ee,N),n=1,f===!0&&(n|=24),f=ei(3,null,null,n),e.current=f,f.stateNode=e,n=id(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},od(f),e}function hx(e){return e?(e=Or,e):Or}function px(e,n,a,o,c,f){c=hx(c),o.context===null?o.context=c:o.pendingContext=c,o=ls(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=cs(e,o,n),a!==null&&(ai(a,e,n),il(a,e,n))}function mx(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function kh(e,n){mx(e,n),(e=e.alternate)&&mx(e,n)}function gx(e){if(e.tag===13||e.tag===31){var n=js(e,67108864);n!==null&&ai(n,e,67108864),kh(e,67108864)}}function vx(e){if(e.tag===13||e.tag===31){var n=mi();n=Qa(n);var a=js(e,n);a!==null&&ai(a,e,n),kh(e,n)}}var co=!0;function yE(e,n,a,o){var c=Ae.T;Ae.T=null;var f=Xe.p;try{Xe.p=2,Xh(e,n,a,o)}finally{Xe.p=f,Ae.T=c}}function SE(e,n,a,o){var c=Ae.T;Ae.T=null;var f=Xe.p;try{Xe.p=8,Xh(e,n,a,o)}finally{Xe.p=f,Ae.T=c}}function Xh(e,n,a,o){if(co){var c=jh(o);if(c===null)Th(e,n,o,mu,a),xx(e,o);else if(bE(c,e,n,a,o))o.stopPropagation();else if(xx(e,o),n&4&&-1<ME.indexOf(e)){for(;c!==null;){var f=$e(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=xi(f.pendingLanes);if(y!==0){var N=f;for(N.pendingLanes|=2,N.entangledLanes|=2;y;){var V=1<<31-vt(y);N.entanglements[1]|=V,y&=~V}fa(f),(Gt&6)===0&&(eu=Ge()+500,xl(0))}}break;case 31:case 13:N=js(f,2),N!==null&&ai(N,f,2),iu(),kh(f,2)}if(f=jh(o),f===null&&Th(e,n,o,mu,a),f===c)break;c=f}c!==null&&o.stopPropagation()}else Th(e,n,o,null,a)}}function jh(e){return e=Nf(e),qh(e)}var mu=null;function qh(e){if(mu=null,e=ht(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return mu=e,null}function _x(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(lt()){case it:return 2;case $:return 8;case we:case ye:return 32;case ze:return 268435456;default:return 32}default:return 32}}var Wh=!1,Ss=null,Ms=null,bs=null,Rl=new Map,wl=new Map,Es=[],ME="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function xx(e,n){switch(e){case"focusin":case"focusout":Ss=null;break;case"dragenter":case"dragleave":Ms=null;break;case"mouseover":case"mouseout":bs=null;break;case"pointerover":case"pointerout":Rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":wl.delete(n.pointerId)}}function Cl(e,n,a,o,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[c]},n!==null&&(n=$e(n),n!==null&&gx(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function bE(e,n,a,o,c){switch(n){case"focusin":return Ss=Cl(Ss,e,n,a,o,c),!0;case"dragenter":return Ms=Cl(Ms,e,n,a,o,c),!0;case"mouseover":return bs=Cl(bs,e,n,a,o,c),!0;case"pointerover":var f=c.pointerId;return Rl.set(f,Cl(Rl.get(f)||null,e,n,a,o,c)),!0;case"gotpointercapture":return f=c.pointerId,wl.set(f,Cl(wl.get(f)||null,e,n,a,o,c)),!0}return!1}function yx(e){var n=ht(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Vs(e.priority,function(){vx(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Vs(e.priority,function(){vx(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=jh(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);Cf=o,a.target.dispatchEvent(o),Cf=null}else return n=$e(a),n!==null&&gx(n),e.blockedOn=a,!1;n.shift()}return!0}function Sx(e,n,a){gu(e)&&a.delete(n)}function EE(){Wh=!1,Ss!==null&&gu(Ss)&&(Ss=null),Ms!==null&&gu(Ms)&&(Ms=null),bs!==null&&gu(bs)&&(bs=null),Rl.forEach(Sx),wl.forEach(Sx)}function vu(e,n){e.blockedOn===n&&(e.blockedOn=null,Wh||(Wh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,EE)))}var _u=null;function Mx(e){_u!==e&&(_u=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){_u===e&&(_u=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],c=e[n+2];if(typeof o!="function"){if(qh(o||a)===null)continue;break}var f=$e(a);f!==null&&(e.splice(n,3),n-=3,wd(f,{pending:!0,data:c,method:a.method,action:o},o,c))}}))}function uo(e){function n(V){return vu(V,e)}Ss!==null&&vu(Ss,e),Ms!==null&&vu(Ms,e),bs!==null&&vu(bs,e),Rl.forEach(n),wl.forEach(n);for(var a=0;a<Es.length;a++){var o=Es[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<Es.length&&(a=Es[0],a.blockedOn===null);)yx(a),a.blockedOn===null&&Es.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var c=a[o],f=a[o+1],y=c[F]||null;if(typeof f=="function")y||Mx(a);else if(y){var N=null;if(f&&f.hasAttribute("formAction")){if(c=f,y=f[F]||null)N=y.formAction;else if(qh(c)!==null)continue}else N=y.action;typeof N=="function"?a[o+1]=N:(a.splice(o,3),o-=3),Mx(a)}}}function bx(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return c=y})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Yh(e){this._internalRoot=e}xu.prototype.render=Yh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,o=mi();px(a,o,e,n,null,null)},xu.prototype.unmount=Yh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;px(e.current,2,null,e,null,null),iu(),n[Z]=null}};function xu(e){this._internalRoot=e}xu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Gs();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Es.length&&n!==0&&n<Es[a].priority;a++);Es.splice(a,0,e),a===0&&yx(e)}};var Ex=t.version;if(Ex!=="19.3.1")throw Error(r(527,Ex,"19.3.1"));Xe.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var TE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ae,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yu.isDisabled&&yu.supportsFiber)try{Ze=yu.inject(TE),Fe=yu}catch{}}return Dl.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,o="",c=hv,f=pv,y=mv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=dx(e,1,!1,null,null,a,o,null,c,f,y,bx),e[Z]=n.current,Eh(e),new Yh(n)},Dl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var o=!1,c="",f=hv,y=pv,N=mv,V=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(N=a.onRecoverableError),a.formState!==void 0&&(V=a.formState)),n=dx(e,1,!0,n,a??null,o,c,V,f,y,N,bx),n.context=hx(null),a=n.current,o=mi(),o=Qa(o),c=ls(o),c.callback=null,cs(a,c,o),a=o,n.current.lanes=a,Jn(n,a),fa(n),e[Z]=n.current,Eh(e),new xu(n)},Dl.version="19.3.1",Dl}var Ox;function PE(){if(Ox)return Kh.exports;Ox=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),Kh.exports=OE(),Kh.exports}var zE=PE(),Me=Zm();const IE=s=>(s.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function BE(s,t,i=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:IE(s),size:24,node:t,...i.length>0?{aliases:i}:{}}}const FE=s=>{let t="",i=!1;for(const r of s){if(r==="-"||r==="_"||r<=" "){i=t.length>0;continue}t.length===0?t+=r.toLowerCase():t+=i?r.toUpperCase():r,i=!1}return t},HE=s=>{const t=FE(s);return t.charAt(0).toUpperCase()+t.slice(1)},kp=(...s)=>{const t=new Set;for(const i of s)if(typeof i=="string")for(const r of i.split(/\s+/))r&&t.add(r);return[...t].join(" ")},fo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function tp(s){return s!=null}function GE(s,t={}){const i=t.attributeNames??{},r=g=>i[g]??g,l=s.size??s.width??fo.width,u=s.size??s.height??fo.height,d=s.aliases?.filter(g=>typeof g=="string"&&g.trim()!=="").map(g=>`lucide-${g}`)??[],h=[...s.name?[`lucide-${s.name}`]:[],...d],m=t.className?.split(" ").filter(Boolean)??[],p=t.includeDefaultClasses===!1?kp(...m):kp("lucide",...h,...m);let _=t.strokeWidth??fo["stroke-width"];if(t.absoluteStrokeWidth){const g=Number(_)*Number(s.size??s.width??fo.width)/Number(t.size??t.width??fo.width);Number.isFinite(g)&&(_=g)}return["svg",{...Object.entries(fo).reduce((g,[b,A])=>(g[r(b)]=A,g),{}),..."color"in t&&t.color&&{[r("stroke")]:t.color},..."size"in t&&tp(t.size)&&{[r("width")]:t.size,[r("height")]:t.size},..."width"in t&&tp(t.width)&&{[r("width")]:t.width},..."height"in t&&tp(t.height)&&{[r("height")]:t.height},[r("stroke-width")]:_,...p&&{[r("class")]:p},[r("viewBox")]:`0 0 ${l} ${u}`,...t.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},s.node.map(g=>{const[b,A,U]=g,S=t.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...A}:A;return U?[b,S,U]:[b,S]})]}function VE(s,t={}){return GE(s,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const kE=s=>{if(s==null||typeof s!="object")return!1;for(const t in s)if(Object.prototype.hasOwnProperty.call(s,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&s[t]!=null)return!0;return!1},XE=Me.createContext({}),jE=()=>Me.useContext(XE),qE=Me.forwardRef(({color:s,size:t,width:i,height:r,strokeWidth:l,absoluteStrokeWidth:u,nonScalingStroke:d,className:h="",children:m,iconNode:p=[],icon:_={node:p,aliases:[],size:24},...v},g)=>{const{size:b=24,strokeWidth:A=2,absoluteStrokeWidth:U=!1,nonScalingStroke:S=!1,color:M="currentColor",className:P=""}=jE()??{},z=kE(v),[R,L,w=[]]=VE(_,{color:s??M,width:i??t??b,height:r??t??b,strokeWidth:l??A,absoluteStrokeWidth:u??U,nonScalingStroke:d??S,className:kp(P,h),hasA11yProp:z,attributes:v});return Me.createElement(R,{ref:g,...L},[...w.map(([O,E])=>Me.createElement(O,E)),...Array.isArray(m)?m:[m]])});function Nt(s,t=[],i=[]){const r=typeof s=="string"?BE(s,t,i):s,l=Me.forwardRef(({className:u,...d},h)=>Me.createElement(qE,{ref:h,icon:r,className:u,...d}));return r.name&&(l.displayName=HE(r.name)),l}const J1={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]};J1.node;const $1=Nt(J1),ey={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};ey.node;const Oo=Nt(ey),ty={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};ty.node;const Px=Nt(ty),ny={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};ny.node;const iy=Nt(ny),ay={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};ay.node;const af=Nt(ay),sy={name:"chevrons-left",size:24,node:[["path",{d:"m11 17-5-5 5-5",key:"13zhaf"}],["path",{d:"m18 17-5-5 5-5",key:"h8a8et"}]]};sy.node;const WE=Nt(sy),ry={name:"chevrons-right",size:24,node:[["path",{d:"m6 17 5-5-5-5",key:"xnjwq"}],["path",{d:"m13 17 5-5-5-5",key:"17xmmf"}]]};ry.node;const YE=Nt(ry),oy={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5",key:"1k8m61"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};oy.node;const ZE=Nt(oy),ly={name:"clock-3",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]]};ly.node;const KE=Nt(ly),cy={name:"copy",size:24,node:[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]};cy.node;const QE=Nt(cy),uy={name:"dices",size:24,node:[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2",key:"6agr2n"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6",key:"1o487t"}],["path",{d:"M6 18h.01",key:"uhywen"}],["path",{d:"M10 14h.01",key:"ssrbsk"}],["path",{d:"M15 6h.01",key:"cblpky"}],["path",{d:"M18 9h.01",key:"2061c0"}]]};uy.node;const fy=Nt(uy),dy={name:"eighth-note",size:24,node:[["path",{d:"m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18",key:"nsdg4r"}],["circle",{cx:"9",cy:"18",r:"4",key:"1972g7"}]],aliases:["music-2"]};dy.node;const hy=Nt(dy),py={name:"ellipsis",size:24,node:[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],aliases:["more-horizontal"]};py.node;const JE=Nt(py),my={name:"flag",size:24,node:[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",key:"1jaruq"}]]};my.node;const $E=Nt(my),gy={name:"handshake",size:24,node:[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]]};gy.node;const eT=Nt(gy),vy={name:"house",size:24,node:[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],aliases:["home"]};vy.node;const tT=Nt(vy),_y={name:"link-horizontal",size:24,node:[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],aliases:["link-2"]};_y.node;const nT=Nt(_y),xy={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};xy.node;const iT=Nt(xy),yy={name:"lock-keyhole",size:24,node:[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]]};yy.node;const aT=Nt(yy),Sy={name:"log-out",size:24,node:[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]]};Sy.node;const zx=Nt(Sy),My={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]};My.node;const sT=Nt(My),by={name:"message-circle",size:24,node:[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]]};by.node;const _f=Nt(by),Ey={name:"minimize",size:24,node:[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]]};Ey.node;const rT=Nt(Ey),Ty={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};Ty.node;const oT=Nt(Ty),Ay={name:"rotate-ccw-clock",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],aliases:["history"]};Ay.node;const lT=Nt(Ay),Ry={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};Ry.node;const wy=Nt(Ry),Cy={name:"rotate-cw",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]};Cy.node;const cT=Nt(Cy),Ny={name:"scroll-text",size:24,node:[["path",{d:"M15 12h-5",key:"r7krc0"}],["path",{d:"M15 8h-5",key:"1khuty"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4",key:"zz82l3"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",key:"1ph1d7"}]]};Ny.node;const Ix=Nt(Ny),Dy={name:"send",size:24,node:[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z",key:"16rpl6"}],["path",{d:"M20.7 3.3 9.34 14.66",key:"zlf921"}]]};Dy.node;const uT=Nt(Dy),Uy={name:"settings",size:24,node:[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};Uy.node;const Ly=Nt(Uy),Oy={name:"sixteenth-notes",size:24,node:[["path",{d:"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19",key:"uy6ho8"}],["path",{d:"M21 6 9 9.5",key:"1w47ha"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}],["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}]],aliases:["music-4"]};Oy.node;const Py=Nt(Oy),zy={name:"swords",size:24,node:[["path",{d:"m13 19 6-6",key:"gj6q8g"}],["path",{d:"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5",key:"1nvnmn"}],["path",{d:"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586",key:"q1ruqz"}],["path",{d:"m16 16 4 4",key:"up5ibb"}],["path",{d:"m19 21 2-2",key:"1phfkn"}],["path",{d:"m5 14 4 4",key:"1gk0qx"}],["path",{d:"m5 21-2-2",key:"1kw20b"}],["path",{d:"M7.5 16.5 4 20",key:"14nozp"}]]};zy.node;const Ls=Nt(zy),Iy={name:"undo-2",size:24,node:[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11",key:"1hiwst"}]]};Iy.node;const fT=Nt(Iy),By={name:"users",size:24,node:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]};By.node;const sf=Nt(By),Fy={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};Fy.node;const Km=Nt(Fy),Hy={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};Hy.node;const dT=Nt(Hy),Gy={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};Gy.node;const Vy=Nt(Gy),tn=8,qi=4,Qm=3,xf=[[9,20,14,2,25,12],[22,11,17,29,6,19]],xr=["king","guard","elephant","rook","horse","cannon","pawn"];function Jm(s,t){const i=xf[s];return i[(i.indexOf(t)+1)%i.length]}const hT={king:1,guard:2,elephant:2,rook:2,horse:2,cannon:2,pawn:5},pT={red:{king:"帥",guard:"仕",elephant:"相",rook:"俥",horse:"傌",cannon:"炮",pawn:"兵"},black:{king:"將",guard:"士",elephant:"象",rook:"車",horse:"馬",cannon:"砲",pawn:"卒"}};function yr(s){return pT[s.side][s.rank]}function zn(s){return s!=null&&s!=="hidden"}function Xp(s){return s.turn+s.board.map(t=>zn(t)?yr(t):t===null?".":"?").join("")}function mT(){return globalThis.crypto.getRandomValues(new Uint32Array(1))[0]/2**32}function Zl(s=0,t=mT,i="seals"){const r=[];for(const u of["red","black"])for(const d of xr)for(let h=0;h<hT[d];h++)r.push({side:u,rank:d});for(let u=r.length-1;u>0;u--){const d=t();if(!(d>=0&&d<1))throw new RangeError("亂數必須介於 0（含）與 1（不含）之間");const h=Math.floor(d*(u+1)),m=r[u];r[u]=r[h],r[h]=m}const l={variant:i,board:Array(tn*qi).fill("hidden"),turn:s,sides:[null,null],history:[],result:null,quiet:0,used:[[],[]],seals:i==="classic"?[]:xf.map(u=>u[0]),scores:[0,0]};return l.repetitions={[Xp(l)]:1},{game:l,deck:r}}const gT=Array.from({length:tn*qi},(s,t)=>{const i=Math.floor(t/tn),r=t%tn,l=(u,d)=>Array.from({length:d},(h,m)=>t+(m+1)*u);return[l(-tn,i),l(tn,qi-i-1),l(-1,r),l(1,tn-r-1)]});function ky(s,t){return s.side===t.side||s.rank==="cannon"||s.rank==="king"&&t.rank==="pawn"?!1:s.rank==="pawn"&&t.rank==="king"?!0:xr.indexOf(s.rank)<=xr.indexOf(t.rank)}function wo(s){return Number.isInteger(s)&&s>=0&&s<tn*qi}function $m(s,t){if(!wo(t))return[];const i=s[t];if(!zn(i))return[];const r=[];for(const l of gT[t]){if(!l.length)continue;const u=l[0],d=s[u];if((d===null||zn(d)&&ky(i,d))&&r.push(u),i.rank!=="cannon")continue;let h=!1;for(const m of l){const p=s[m];if(p!==null){if(h){zn(p)&&p.side!==i.side&&r.push(m);break}h=!0}}}return r}function rf(s,t){return s.variant!=="classic"&&!s.result&&s.sides[s.turn]!==null&&!s.used[s.turn].includes(t)}function e0(s,t,i){if(!wo(t)||!rf(s,i))return[];const r=s.board[t];if(!zn(r)||r.side!==s.sides[s.turn])return[];const l=[];if(i==="swap")s.board.forEach((u,d)=>{u==="hidden"&&l.push(d)});else if(i==="diagonal"){const u=t%tn;for(const d of[-1,1])if(!(u+d<0||u+d>=tn))for(const h of[-tn,tn]){const m=t+d+h,p=s.board[m];(p===null||zn(p)&&ky(r,p))&&l.push(m)}}return l}function t0(s,t=!0){if(s.result)return[];const i=[],r=[],l=[];if(s.board.forEach((u,d)=>{if(u==="hidden"&&(r.push(d),i.push({type:"flip",at:d})),zn(u)&&u.side===s.sides[s.turn]){l.push(d);for(const h of $m(s.board,d))i.push({type:"move",from:d,to:h})}}),!t||s.variant==="classic")return i;if(rf(s,"double"))for(let u=0;u<r.length;u++)for(let d=u+1;d<r.length;d++)i.push({type:"flip",at:r[u],second:r[d]});if(rf(s,"swap"))for(const u of l)for(const d of r)i.push({type:"move",from:u,to:d,skill:"swap"});for(const u of l)for(const d of e0(s,u,"diagonal"))i.push({type:"move",from:u,to:d,skill:"diagonal"});return i}function vT(s,t,i,r){if(s.variant!=="classic"&&s.scores[i]>=Qm)return{winner:i,reason:"seals"};const l=s.sides[s.turn];return!t.some(u=>u.side===l)&&!s.board.some(u=>zn(u)&&u.side===l)?{winner:i,reason:"elimination"}:!t.length&&!t0(s).length?{winner:i,reason:"blocked"}:r>=3?{winner:null,reason:"repetition"}:s.quiet>=60?{winner:null,reason:"quiet"}:null}function jp(s,t){const i=s.game;if(i.result)throw new Error("對局已結束");if(!t||typeof t!="object"||Array.isArray(t))throw new Error("無效的操作");const r=i.variant??"seals";if(r==="classic"&&("second"in t&&t.second!==void 0||"skill"in t&&t.skill!==void 0))throw new Error("經典模式無法使用棋術");const l=i.turn,u=l===0?1:0,d=i.board.slice(),h=[...i.sides],m=[...i.used],p=r==="classic"?[]:[...i.seals],_=[...i.scores];let v=s.deck,g;if(t.type==="flip"){const{at:z,second:R}=t;if(!wo(z)||d[z]!=="hidden"||!v.length)throw new Error("這格無法翻棋");v=v.slice();const L=v.pop();if(d[z]=L,h[l]===null&&(h[l]=L.side,h[u]=L.side==="red"?"black":"red"),g={seat:l,action:{type:"flip",at:z},piece:L},R!==void 0){if(!rf(i,"double")||!wo(R)||d[R]!=="hidden"||!v.length)throw new Error("雙照需在定色後翻開兩枚不同的暗子");const w=v.pop();d[R]=w,g.action={type:"flip",at:z,second:R},g.secondPiece=w,m[l]=[...m[l],"double"]}}else if(t.type==="move"){const{from:z,to:R,skill:L}=t;if(!wo(z)||!wo(R))throw new Error("格位超出棋盤範圍");const w=d[z];if(!zn(w)||w.side!==h[l])throw new Error("請選擇己方棋子");if(L!==void 0&&L!=="swap"&&L!=="diagonal")throw new Error("無效的棋術");if(!(L?e0(i,z,L):$m(d,z)).includes(R))throw new Error("無法移到該位置");const E=d[R];g={seat:l,action:{type:"move",from:z,to:R,...L?{skill:L}:{}},piece:w},L&&(m[l]=[...m[l],L]),zn(E)&&(g.captured=E),d[z]=L==="swap"?"hidden":null,d[R]=w;const C=p.indexOf(R);C!==-1&&(p[C]=Jm(C,R),_[l]++,g.claimed=R)}else throw new Error("無效的操作");const b=g.action.type==="flip"||g.captured?0:i.quiet+1,A=b===0||g.claimed!==void 0||g.action.type==="move"&&g.action.skill,U=Xp({board:d,turn:u}),S=A?{}:i.repetitions??{[Xp(i)]:1},M=(S[U]??0)+1,P={variant:r,board:d,sides:h,turn:u,used:m,seals:p,scores:_,quiet:b,history:[...i.history,g],result:null,repetitions:{...S,[U]:M}};return P.result=vT(P,v,l,M),{game:P,deck:v}}const _T=4,xT=2600;function gr(s){return s.faces[0]+s.faces[1]}function yf(s){const[t,i]=s.rolls;return!t||!i||gr(t)===gr(i)?null:gr(t)>gr(i)?0:1}function n0(s){return Math.max(s.rolls[0]?.at??0,s.rolls[1]?.at??0)+xT}function Bx(){const s=new Uint8Array(1);do crypto.getRandomValues(s);while(s[0]>=252);return s[0]%6+1}function yT(s,t){const i=s.rolls[0]!=null;if(i&&(yf(s)!=null||t<n0(s)))return s;const r=()=>({faces:[Bx(),Bx()],at:t});return{attempt:s.attempt+Number(i),rolls:[r(),r()]}}const qp="mist-practice-v2",Xy="mist-banqi-v2",np="無法儲存正式進度，已切換為練習局。",ST="目前只能在此頁遊玩，重新整理將失去練習進度。",Ul=()=>({win:0,draw:0,lose:0}),Kl=()=>({easy:Ul(),normal:Ul(),hard:Ul(),legacy:Ul(),online:Ul()});function jy(){const s=crypto.getRandomValues(new Uint8Array(16));return Array.from(s,t=>t.toString(16).padStart(2,"0")).join("")}function Wp(s="normal",t="seals"){return{id:jy(),revision:0,match:Zl(0,void 0,t),opening:!0,dice:{attempt:1,rolls:[null,null]},level:s,nextLevel:s,legacy:!1}}function qy(s){return s.opening&&!s.dice?.rolls[0]&&!s.match.game.history.length}function Wy(s,t){return s.id===t.id&&s.revision===t.revision}function Yy(s){return{id:s.id,game:s.match.game,dice:s.dice,level:s.legacy?null:s.level}}function Yp(s){return s==="easy"||s==="normal"||s==="hard"}function ip(s){return s&&(s.side==="red"||s.side==="black")&&xr.includes(s.rank)}function Zy(s){const t=s?.game;return t&&(t.turn===0||t.turn===1)&&Array.isArray(t.board)&&t.board.length===32&&t.board.every(i=>i===null||i==="hidden"||ip(i))&&Array.isArray(s.deck)&&s.deck.length===t.board.filter(i=>i==="hidden").length&&s.deck.every(ip)&&Array.isArray(t.history)&&t.history.every(i=>i?.action&&(i.action.type==="flip"||i.action.type==="move")&&ip(i.piece))&&(t.variant===void 0||t.variant==="seals"||t.variant==="classic")&&Array.isArray(t.seals)&&t.seals.length===(t.variant==="classic"?0:2)&&[t.scores,t.used,t.sides].every(i=>Array.isArray(i)&&i.length===2)&&t.used.every(Array.isArray)}function Ky(s){return Number.isSafeInteger(s?.attempt)&&s.attempt>0&&Array.isArray(s.rolls)&&s.rolls.length===2&&s.rolls.every(t=>t===null||Array.isArray(t?.faces)&&t.faces.length===2&&t.faces.every(i=>Number.isInteger(i)&&i>=1&&i<=6)&&Number.isFinite(t.at))&&s.rolls[0]===null==(s.rolls[1]===null)}function Qy(s){return typeof s?.id=="string"&&Number.isSafeInteger(s.revision)&&Zy(s.match)&&typeof s.opening=="boolean"&&(s.dice?Ky(s.dice):!s.opening)&&Yp(s.level)&&Yp(s.nextLevel)&&typeof s.legacy=="boolean"}function MT(){try{const s=JSON.parse(sessionStorage.getItem(qp)??"null");return Qy(s)?s:null}catch{return null}}function bT(s){return{...s,id:jy(),revision:0,legacy:!1,nextLevel:s.level}}function ap(s){try{return s?sessionStorage.setItem(qp,JSON.stringify(s)):sessionStorage.removeItem(qp),""}catch{return s?ST:"無法清除練習存檔，重整後可能再次載入練習局。"}}function ET(s){function t(p){try{return JSON.parse(localStorage.getItem("mist-"+p)??"null")}catch{return null}}const i=t("level"),r=Wp(Yp(i)?i:"normal"),l=t("game-v1");if(l&&Zy(l.match)&&(typeof l.id=="string"||Number.isFinite(l.id))){r.id=String(l.id),r.match=l.match;const p=l.match.game.history.length>0||!!l.match.game.result;Ky(l.dice)?r.dice=l.dice:(p||l.opening===!1)&&(r.dice=null),r.opening=!p&&l.opening!==!1,r.legacy=!qy(r)}const u=t("scores-v1")??{},d=Kl();for(const p of["ai","online"])for(const _ of["win","draw","lose"]){const v=u[p]?.[_];typeof v=="number"&&Number.isSafeInteger(v)&&v>=0&&(d[p==="ai"?"legacy":p][_]=v)}const h=Array.isArray(u.ids)?u.ids:[];for(const p of h)typeof p=="string"&&s.put(!0,p);const m=r.match.game.result?Yy(r):null;return m&&s.put(!0,r.id),{current:r,previous:m,stats:d,classicStats:Kl(),serial:0}}function TT(){return new Promise((s,t)=>{const i=indexedDB.open(Xy,1);let r=!1;i.onupgradeneeded=()=>{i.result.createObjectStore("saves"),i.result.createObjectStore("results")},i.onerror=()=>t(i.error),i.onblocked=()=>{r=!0,t(new Error("存檔資料庫正由其他分頁使用"))},i.onsuccess=()=>{r?i.result.close():s(i.result)}})}async function Ll(s){const t=await TT();try{return await new Promise((i,r)=>{const l=t.transaction(["saves","results"],"readwrite"),u=l.objectStore("saves"),d=l.objectStore("results"),h=u.get("main");let m;l.onabort=()=>r(l.error??new Error("存檔交易取消")),l.oncomplete=()=>i(m),h.onsuccess=()=>{try{const p=h.result??ET(d);if(!Qy(p.current))throw new Error("無法讀取正式存檔");if(p.classicStats??=Kl(),h.result||u.add(p,"main"),m={data:p,conflict:!1,changed:!1},!s)return;const _=()=>{p.serial++,u.put(p,"main"),m.changed=!0};let v,g,b;if(s.type==="save"){if(!Wy(s.expected,p.current)){m.conflict=!0;return}p.current={...s.next,revision:p.current.revision+1};const U=p.current.match.game.result;if(!U||s.expected.match.game.result)return _();p.previous=Yy(p.current),v=p.current.id,g=p.current.legacy?"legacy":p.current.level,b=U.winner==null?"draw":U.winner===0?"win":"lose"}else v=s.id,g="online",b=s.key;const A=d.getKey(v);A.onsuccess=()=>{try{if(A.result===void 0){d.add(!0,v);const S=(s.type==="online"?s.variant:p.current.match.game.variant)==="classic"?p.classicStats:p.stats;S[g][b]++}else if(s.type==="online")return;_()}catch{l.abort()}}}catch{l.abort()}}})}finally{t.close()}}const pa={easy:"初階",normal:"中階",hard:"高階"},wn={double:{title:"雙照",sub:"翻開兩子",info:"選兩枚不同的暗子，一次翻開。兩枚棋子的陣營都不受限制。"},swap:{title:"移形",sub:"明暗換位",info:"選己方明子，再選任意暗子交換位置。暗子維持蓋住，明子可藉此奪印。"},diagonal:{title:"踏風",sub:"斜行一步",info:"己方明子可斜走一格，依照階級吃子。炮、砲只能斜移至空格。"}},Zp=Object.keys(wn),Zn=s=>"ABCDEFGH"[s%8]+String(Math.floor(s/8)+1),Co=s=>(s.side==="red"?"紅":"黑")+yr(s),Ps=s=>s===0?1:0;function Jy(s){const{action:t,piece:i,secondPiece:r,captured:l,claimed:u}=s;if(t.type==="flip"){const h=Zn(t.at)+" "+Co(i);return t.second==null||!r?"翻開 "+h:"雙照 "+h+"、"+Zn(t.second)+" "+Co(r)}return(t.skill?wn[t.skill].title+" ":"")+Co(i)+" "+Zn(t.from)+" → "+Zn(t.to)+(l?" 吃"+Co(l):"")+(u!=null?" 奪印":"")}function AT(s,t){const i=s.history.at(-1);if(s.variant==="classic"||i?.seat!==t||i.action.type!=="flip")return[];const r=xf.map(l=>l[0]);for(const l of s.history){const u=l.action;if(l.claimed!=null){const d=r.indexOf(l.claimed);d>=0&&(r[d]=Jm(d,l.claimed))}else if(l.seat===t&&u.type==="flip"){const d=r.filter(h=>h===u.at||h===u.second);if(d.length)return l===i?d:[]}}return[]}function $y(s,t){try{return JSON.parse(localStorage.getItem("mist-"+s)??"null")??t}catch{return t}}function RT(s,t){try{localStorage.setItem("mist-"+s,JSON.stringify(t))}catch{}}function eS(s,t){const[i,r]=Me.useState(()=>$y(s,t));return Me.useEffect(()=>RT(s,i),[s,i]),[i,r]}function tS(s,t){const i=Zl(s.history[0]?.seat??s.turn,()=>0,s.variant),r=s.history.flatMap(l=>l.action.type!=="flip"?[]:l.secondPiece?[l.piece,l.secondPiece]:[l.piece]);for(const l of r){const u=i.deck.findIndex(d=>d.rank===l.rank&&d.side===l.side);i.deck.splice(u,1)}return i.deck.push(...r.reverse()),s.history.slice(0,t).reduce((l,u)=>jp(l,u.action),i)}function wT(s){const[t,i]=Me.useState(()=>({local:Wp(),previous:null,stats:Kl(),classicStats:Kl(),ready:!1,busy:!1,practice:!1,conflict:!1,warning:""})),r=Me.useRef(t),l=Me.useRef(s),u=Me.useRef(null),d=Me.useRef(!1),h=Me.useRef(!1),m=Me.useRef(-1),p=Me.useRef(null);Me.useLayoutEffect(()=>{l.current=s},[s]);const _=Me.useCallback(re=>{d.current&&(r.current={...r.current,...re},i(r.current))},[]),v=Me.useCallback(()=>{try{u.current?.postMessage("changed")}catch{}},[]),g=Me.useCallback(async()=>{if(!r.current.ready||r.current.busy){h.current=!0;return}try{const{data:re}=await Ll();if(!d.current||re.serial<m.current)return;const Se=r.current;if(Se.busy){h.current=!0;return}m.current=re.serial;const Te={stats:re.stats,classicStats:re.classicStats,previous:re.previous};Se.practice||Se.conflict||Wy(re.current,Se.local)?_(Te):_({...Te,conflict:!0})}catch{r.current.practice||_({warning:"無法確認最新存檔，請檢查瀏覽器儲存權限。"})}},[_]),b=Me.useCallback(()=>{h.current&&(h.current=!1,g())},[g]),A=Me.useCallback((re,Se="")=>{const Te=bT(re);p.current=null,_({local:Te,practice:!0,ready:!0,busy:!1,conflict:!1,warning:Se+ap(Te)})},[_]);Me.useEffect(()=>{let re=!1;d.current=!0;const Se=MT();try{u.current=new BroadcastChannel(Xy),u.current.onmessage=g}catch{}return window.addEventListener("focus",g),window.addEventListener("pageshow",g),Ll().then(({data:Te})=>{re||(m.current=Te.serial,_({local:Se??Te.current,practice:!!Se,ready:!0,previous:Te.previous,stats:Te.stats,classicStats:Te.classicStats}))}).catch(()=>{re||(Se?_({local:Se,practice:!0,ready:!0,warning:np}):A(r.current.local,np))}).finally(()=>{re||b()}),()=>{re=!0,d.current=!1,u.current?.close(),u.current=null,window.removeEventListener("focus",g),window.removeEventListener("pageshow",g)}},[g,_,b,A]);const U=Me.useCallback(async()=>{if(!(r.current.busy||!r.current.ready)){_({busy:!0});try{const{data:re}=await Ll();if(!d.current)return;m.current=re.serial,p.current=null,_({local:re.current,previous:re.previous,stats:re.stats,classicStats:re.classicStats,busy:!1,practice:!1,conflict:!1,warning:r.current.practice?ap(null):""})}catch{_({busy:!1,warning:"無法載入正式進度，已保留目前棋局。"})}finally{b()}}},[_,b]),S=Me.useCallback(()=>{const re=r.current;!re.conflict||re.busy||A(p.current??re.local)},[A]),M=Me.useCallback((re,Se,Te)=>{Ll({type:"online",id:re,key:Se,variant:Te}).then(({changed:nt})=>(nt&&v(),g())).catch(()=>_({warning:"無法儲存線上戰績，請確認瀏覽器允許儲存資料。"}))},[g,_,v]),P=Me.useCallback(async(re,Se)=>{const Te=r.current;if(!Te.ready||Te.busy||Te.conflict||Te.local!==re)return;const nt=Se(re);if(nt!==re){if(Te.practice){const H={...nt,revision:re.revision+1},fe=ap(H);_({local:H,warning:fe||Te.warning});return}_({busy:!0});try{const{data:H,conflict:fe}=await Ll({type:"save",expected:re,next:nt});if(!d.current)return;m.current=H.serial,fe?(p.current=nt,_({busy:!1,conflict:!0,previous:H.previous,stats:H.stats,classicStats:H.classicStats})):(_({local:H.current,busy:!1,warning:"",previous:H.previous,stats:H.stats,classicStats:H.classicStats}),v())}catch{d.current&&A(nt,np)}finally{b()}}},[_,A,b,v]),{local:z,ready:R,busy:L,conflict:w}=t,{match:O,dice:E,opening:C,level:G,nextLevel:B}=z,{game:k}=O,q=s&&R&&!L&&!w,ce=()=>{!q||!C||!E||P(z,re=>{const Se=yT(E,Date.now());return Se===E?re:{...re,dice:Se}})};Me.useEffect(()=>{if(!q||!C||!E)return;const re=yf(E);if(re==null)return;const Se=window.setTimeout(()=>{l.current&&P(z,Te=>({...Te,opening:!1,match:Zl(re,void 0,Te.match.game.variant)}))},Math.max(0,n0(E)-Date.now()));return()=>window.clearTimeout(Se)},[z,q,C,E,P]);const Q=re=>{!q||C||k.turn!==0||k.result||P(z,Se=>({...Se,match:jp(Se.match,re)}))},j=()=>{const re=k.history.findLastIndex(Se=>Se.seat===0);re<0||k.result||P(z,Se=>{const Te=tS(k,re),nt=k.history.slice(re).flatMap(H=>H.action.type==="flip"?H.secondPiece?[H.piece,H.secondPiece]:[H.piece]:[]);return Te.deck=[...O.deck,...nt.reverse()],{...Se,match:Te}})},W=()=>{C||k.result||P(z,re=>({...re,match:{...O,game:{...k,result:{reason:"resign",winner:1}}}}))},ae=re=>{re!==(t.practice?G:B)&&P(z,Se=>({...Se,nextLevel:re,level:t.practice||qy(Se)?re:Se.level}))},ge=(re=k.variant??"seals")=>{P(z,()=>Wp(B,re))};return Me.useEffect(()=>{if(C||!q||k.turn!==1||k.result)return;let re=!1;const Se=()=>t0(k)[0];let Te,nt=0;const H=performance.now()+1050;function fe(X){re||(re=!0,window.clearTimeout(nt),nt=window.setTimeout(()=>{l.current&&P(z,pe=>({...pe,match:jp(pe.match,X)}))},Math.max(0,H-performance.now())))}try{Te=new Worker(new URL("/mistveil-banqi/assets/worker-DZa24PZ0.js",import.meta.url),{type:"module"}),Te.onmessage=X=>fe(X.data),Te.onerror=()=>fe(Se()),Te.postMessage({game:k,level:G}),nt=window.setTimeout(()=>fe(Se()),7e3)}catch{fe(Se())}return()=>{re=!0,Te?.terminate(),window.clearTimeout(nt)}},[z,k,q,G,C,P]),{game:k,id:z.id,dice:E,opening:C,level:G,nextLevel:B,legacy:z.legacy,ready:R,busy:L,conflict:w,practice:t.practice,previous:t.previous,warning:t.warning,stats:t.stats,classicStats:t.classicStats,roll:ce,play:Q,undo:j,resign:W,restart:ge,setLevel:ae,keepPractice:S,loadLatest:U,recordOnline:M}}function CT(s,t){return s.variant==="classic"||s.result||!s.sides[t]||s.scores[t]!==Qm-1?[]:t0({...s,turn:t}).filter(i=>i.type==="move"&&s.seals.includes(i.to))}const NT={guqin:"松間落子",bamboo:"竹影穿霧"};function nS(s,t,i,r){const l=s*t*i,u=[];for(let d=0;d<s;d++)r(d,(h,m,p,_,v=1)=>{const g=(d*t+m)*i,b=Math.min(_*i,l-g-.02);u.push({part:h,at:g,pitch:p,duration:b,strength:v})});return{length:l,notes:u.sort((d,h)=>d.at-h.at)}}const iS=[[[0,-7],[.25,5],[1.5,7],[2,9],[3.5,7],[5,0],[5.4,5]],[[0,-12],[.5,2],[2,5],[3,2],[4.5,0],[6,-3]],[[0,-7],[1,5],[1.5,9],[2.5,12],[4,14],[4.5,12],[6,9]],[[0,-5],[.25,7],[1.75,9],[3,5],[4,2],[5,0],[6.5,2]],[[0,-7],[.5,5],[2,0],[3,2],[4.5,5],[5,7],[5.75,9]],[[0,-3],[.5,12],[1.5,14],[2,17],[3.5,14],[5,9],[6,7]],[[0,-12],[.5,5],[1,7],[2.5,9],[4,7],[4.75,5],[6,2]],[[0,-7],[.5,0],[2,2],[3.5,5],[4,-7]]],DT=[[[5.8,9,1.5]],[[1,7,1.5],[4,5,1.8],[6,2,1.4]],[[0,5,2.8],[3,9,1],[4,7,1.7],[6,5,1.9]],[[1,2,1.6],[3,0,2.1],[6,-5,1.5]],[[0,9,2.5],[3,7,.95],[4,5,2],[6,0,1.8]],[[0,2,2.3],[2.5,5,1.5],[4,2,1.3],[5.5,0,2]],[[0,0,3.3],[4,-5,2.25],[6.5,0,1.2]],[[0,5,3.3]]],UT=[[[0,-7],[.5,5],[1,7],[1.5,9],[2.5,12],[3,9],[4,5],[6,7]],[[0,-10],[1.5,2],[2,5],[2.5,9],[4,2],[5,9],[5.5,12],[6,14]],[[0,-5],[1,2],[2,7],[3,9],[4,12],[4.5,9],[5,7],[6.5,2]],[[0,-12],[.5,0],[2,2],[3.5,5],[4.5,7],[6,0],[7.5,2]],iS[0],[[0,-3],[.5,9],[1.5,12],[2,14],[3,17],[4,14],[5.5,12],[6,9]],[[0,-12],[.5,7],[1,9],[2,12],[3.5,7],[4,5],[5,2],[6,0]],[[0,-7],[.5,0],[1,2],[2.5,5],[3.5,9],[4,5],[4.05,-7]]],LT=[[[4,17,.86],[5,19,.45],[5.5,21,.45],[6,19,.93],[7,17,.7]],[[0,14,1.84],[2,17,1.47],[3.5,14,.42]],[[.5,14,.46],[1,19,1.58],[3,21,.72],[4,19,1.6],[6,14,1.15]],[[1,12,.95],[2,14,.8],[3,17,1.82],[5,19,.62],[6,12,1.7]],[[0,17,1.9],[2,21,1.43],[3.5,19,1.12],[5,12,.48],[5.5,17,1.45]],[[0,14,.88],[1,17,.8],[2,21,1.22],[3.5,17,1.4],[5,14,1.86]],[[0,12,2.75],[4,19,1.25],[5.5,17,.45],[6,14,.82],[7,12,.84]],[[0,17,2.95]]],OT=nS(16,8,.445,(s,t)=>{const[i,r,l]=[[-7,0,9],[-12,-5,2],[-7,0,9],[-5,2,7],[-7,0,9],[-10,-3,5],[-12,-5,2],[-7,0,5],[-7,0,9],[-10,-3,5],[-5,2,7],[-12,-5,2],[-7,0,9],[-10,-3,5],[-12,-5,2],[-7,0,5]][s],u=s>=2&&s<7||s>=10&&s<15,d=s%8;for(const[h,m]of(s<8?iS:UT)[d])t("qin",h,m,2.14,h===0?1.12:1);if(s<8)for(const[h,m,p]of DT[s])t("erhu",h,m,p,s===0?.59:.86);else{for(const[h,m,p]of LT[d])t("dizi",h,m,p,.93);t("erhu",0,l,2.65,.69),s<15&&t("erhu",4,i+12,2.84,.7)}if(t("zheng",.03,r,1.8),t("zheng",1.5,i+12,1.2,.71),t("zheng",2.5,l,1.25,.72),t("zheng",3.5,r+12,1.55,.68),t("zheng",4,i,2.4,.91),t("sheng",0,i,3.82),t("sheng",.04,r,3.6,.65),s===15){t("yangqin",4,17,3.52,.78),t("sheng",4,5,2.8,.67);return}if(t("zheng",6.5,r+12,1.3,.7),t("sheng",4.1,r,3.3,.8),s>0&&(t("drum",0,0,.94,u?.85:.5),t("wood",3.06,0,.29,.53),t("xiao",d===4?0:3.5,d===4?5:l,2.02,.71),t("xiao",6,r+12,1.52,.62)),!!u){t("drum",4,3,.7,.56),t("wood",6.5,-2,.28,.5),t("pipa",.06,i+12,1),t("pipa",1.5,r,.8,.69),t("pipa",4.75,i+12,.8,.75);for(let h=0;h<3;h++)t("pipa",7+h*.18,r+12,.47,.64-h*.11);t("yangqin",.034,r+12,1.78),t("yangqin",2.5,l+12,1.08,.56),t("yangqin",5.5,s>=8?i+24:l+12,1.3,.68),d===4&&t("wood",.06,2,.36,.72),s===4?(t("dizi",.02,17,1.82),t("dizi",2,14,.76),t("dizi",3,12,1.45)):s===5&&(t("dizi",1,14,.85),t("dizi",2,21,1.25),t("dizi",3.45,17,1.4),t("dizi",5,14,1.82))}}),Kp=[[[.5,2,2.35],[3,7,2.95],[6,10,1.84],[8,7,1.86],[10,5,1.6]],[[0,5,3.85],[4,2,1.97],[6,0,1.7],[8,2,2.6]],[[0,2,1.9],[2,5,.95],[3,10,3.5],[7,7,.9],[8,10,1],[9,14,2.2]],[[0,12,2],[2,10,.9],[3,7,5.25]],[[2,10,.96],[3,12,2.7],[6,14,2.88],[9,17,2.65]],[[0,19,3.82],[4,17,1.9],[6,14,3.05],[10,10,1.8]],[[0,12,2.85],[3,7,2.65],[6,5,2.9],[9,2,1.6]],[[0,0,3.7],[4,2,1.95],[6,7,4.1]],[[0,14,2.98],[3,19,2.95],[6,17,1.96],[8,14,1.7],[10,12,1.45]],[[0,10,2.55],[3,12,1.85],[5,14,.95],[6,12,2.94],[9,5,2.52]],[[0,10,2],[2,12,.95],[3,14,3.4],[7,10,.97],[8,7,.9],[9,5,2.2]],[[0,7,4.7],[6,2,2.56]],[[0,5,2.6],[3,7,2.9],[6,10,2.67],[9,14,2.12]],[[0,12,3.84],[4,10,1.76],[6,7,2.95],[9,5,2.18]],[[0,2,3.8],[4,0,1.8],[6,2,2.9],[9,5,2.61]],[[0,7,6.9]]],PT=[[[0,14,1.9],[2,19,.92],[3,22,2.8],[6,19,1.8],[8,17,1],[9,14,2.6]],[[0,12,2.9],[3,14,1.75],[5,17,.94],[6,19,2.6]],[[3,14,1.9],[5,17,.9],[6,19,1.94],[8,17,.96],[9,14,2.72]],[[0,10,4.62],[6,14,1.86],[8,12,.95],[9,10,2.25]],[[0,10,1.8],[2,12,.95],[3,14,2.75],[6,17,2.64],[9,19,2.62]],[[0,22,3.9],[4,19,1.75],[6,17,3.1]],[[0,14,1.97],[2,12,.98],[3,10,2.65],[6,12,2.9],[9,14,2.1]],[[0,17,4.92]],[[0,14,2.93],[3,19,2.8],[6,22,2.93],[9,19,1.78],[11,17,.89]],[[0,17,2.82],[3,14,1.87],[5,12,.9],[6,14,2.75],[9,10,2.2]],[[0,10,1.95],[2,12,.86],[3,14,3.42],[7,17,1.89],[9,19,2.36]],[[0,22,4.16],[6,17,2.8],[9,14,2.36]],Kp[0],Kp[1],[[0,2,2.86],[3,5,2.8],[6,7,1.92],[8,10,.94],[9,14,2.23]],[[0,10,6.88]]],zT=nS(32,12,.16,(s,t)=>{const[i,r,l]=[[-5,2,10],[-7,0,5],[-14,-7,2],[-5,2,10],[-12,-5,12],[-5,2,10],[-7,0,5],[-5,2,10],[-5,2,10],[-7,0,5],[-14,-7,2],[-5,2,10],[-14,-7,2],[-12,-5,12],[-10,2,5],[-5,2,10],[-14,-7,2],[-7,0,5],[-5,2,10],[-14,-7,2],[-14,-7,2],[-5,2,10],[-12,-5,12],[-7,0,5],[-14,-7,2],[-7,0,5],[-5,2,10],[-14,-7,2],[-5,2,10],[-7,0,5],[-14,-7,2],[-14,-7,2]][s],u=s>=4&&s<12||s>=20&&s<28,d=s>=16&&s<28?"dizi":"xiao";for(const[h,m,p]of(s<16?Kp:PT)[s%16])t(d,h,m,p,1.18);if(t("qin",0,i,5.62),t("qin",6.05,r,s===31?2.83:4.73,.65),t("zheng",.09,r+12,3.9,.76),s===31){t("zheng",2,10,4.8,.81),t("yangqin",3,14,4.1,.68),t("zheng",6,17,3.1,.7),t("sheng",0,-2,7.1,.7);return}t("zheng",3.08,l,3.7,.86),t("zheng",6,i+12,3.75,.93),t("zheng",9.03,r+12,2.91,.73),s>0&&s!==15&&(t("drum",0,-2,2.8,u?.83:.65),t("wood",3.05,3,.85,.48),t("wood",9.03,-3,.85,.54),t("erhu",0,s<16?[2,0,-2,2][s%4]:i+12,5.6,.76),t("erhu",6,s%2?r:i+12,5.55,.79)),s>=2&&s<30&&s!==15&&(t("sheng",0,i+12,10.62,.73),t("sheng",.1,r,8.83,.82),t("pipa",.14,r,2),t("pipa",5,l,1.7,.65),t("pipa",7.95,r,2.42),t("pipa",11,i+12,1.2,.68)),d==="dizi"&&(t("xiao",0,l,4.91,.79),s%2?(t("xiao",7,r+12,1.85,.72),t("xiao",9,i+12,2.67,.83)):t("xiao",6,r+12,4.25,.65)),u&&(t("drum",6,3,1.6,.48),t("yangqin",.02,l+12,3.9,.75),t("yangqin",8.9,r+12,2.73,.8),d==="dizi"?(t("yangqin",5,i+24,1.54,.62),t("yangqin",6.02,r+12,2.55,.82),s%2===0&&t("wood",.11,0,.91,.72)):s===8||s===10?(t("wood",.11,0,.91,.75),t("dizi",0,s===8?19:17,3.88),t("dizi",4,s===8?14:19,1.87),t("dizi",6,s===8?17:14,2.62)):s%2&&(t("dizi",6,s===5?19:14,2.72),t("dizi",9,s===5?17:12,1.9),t("dizi",11,s===5?14:10,.89,.68)))}),IT={guqin:OT,bamboo:zT},aS={qin:{root:220,gain:.185,pan:-.08,attack:.004,noise:.105,modes:[[1,.47,3.1],[2.002,.3,2],[3.006,.17,1.2],[4.01,.11,.7],[5.02,.07,.51],[6.03,.045,.43],[8.07,.022,.29]]},zheng:{root:330,gain:.095,pan:.45,attack:.0028,noise:.09,modes:[[1,.46,3.3],[2,.28,2.2],[3.001,.18,1.6],[4.006,.12,.95],[6.02,.12,.68],[9.07,.06,.28]]},pipa:{root:220,gain:.095,pan:-.52,attack:.0018,noise:.22,modes:[[1,.38,1.1],[2,.26,.68],[3.01,.28,.39],[5.01,.19,.29],[7,.1,.14],[11,.06,.09]]},yangqin:{root:440,gain:.083,pan:.56,attack:.0024,noise:.095,modes:[[1,.34,2.9],[1.004,.27,2.7],[2.008,.16,1.85],[3.01,.12,1.23],[4.02,.1,.74],[7.1,.08,.4]]},xiao:{root:440,gain:.084,pan:-.12,attack:.05,noise:.08,vibrato:.0028,modes:[[1,.72],[2,.19],[3,.082],[4,.038],[6,.012]]},dizi:{root:440,gain:.045,pan:.33,attack:.035,noise:.055,vibrato:.0036,modes:[[1,.61],[2,.28],[3,.16],[4,.13],[5,.085],[6,.05],[8,.026]]},erhu:{root:220,gain:.071,pan:-.35,attack:.092,noise:.025,vibrato:.009,modes:[[1,.36],[2,.31],[3,.21],[4,.13],[5,.15],[6,.066],[8,.1],[9,.044],[12,.018]]},sheng:{root:220,gain:.048,pan:.2,attack:.12,noise:.013,vibrato:0,modes:[[1,.4],[2,.12],[3,.15],[5,.083],[6,.045],[7,.032]]},drum:{root:79,gain:.18,pan:0,attack:.002,noise:.21,modes:[[1,.69,.92],[1.51,.28,.52],[2.16,.21,.23],[4.17,.16,.085],[6.3,.09,.045]]},wood:{root:705,gain:.111,pan:-.44,attack:.0015,noise:.18,modes:[[1,.65,.19],[1.58,.22,.079],[2.66,.13,.041],[4.84,.052,.024]]}};function BT(s,t){const{root:i,modes:r,noise:l,vibrato:u}=aS[t],d=24e3,h=Math.ceil(d*Math.max(...r.map(b=>b[2]??1))),m=s.createBuffer(1,h,d),p=m.getChannelData(0),_=2*Math.PI/d;let v=0,g=127;for(let b=0;b<h;b++){g=Math.imul(1664525,g)+1013904223|0,v+=.44*(g/2147483648-v);const A=u!=null?Math.min(1,b/144,(h-b)/144):Math.exp(-150*b/d);p[b]=v*l*A}for(const[b,A,U]of r){const S=i*b*_,M=U?Math.exp(-6.91/(d*U)):1;let P=A;for(let z=0;z<h&&P>15e-5;z++,P*=M){const R=u?u/5*i*b*Math.sin(5*_*z):0;p[z]+=P*Math.sin(S*z+R)}}return m}function FT(s){const t=Math.round(1.08*s.sampleRate),i=s.createBuffer(2,t,s.sampleRate);let r=129;for(let u=0;u<2;u++){const d=i.getChannelData(u);let h=0;for(let m=Math.round(.025*s.sampleRate);m<t;m++)r=Math.imul(1664525,r)+1013904223|0,h+=.25*(r/2147483648-h),d[m]=h*Math.exp(-6.8*m/t)}const l=s.createConvolver();return l.buffer=i,l}function HT(s,t){const i=s.createGain(),r=s.createGain();r.gain.value=.48,i.connect(t),i.connect(FT(s)).connect(r).connect(t);const l=new Map,u=new Set;function d(m,p){const{part:_,duration:v,strength:g,pitch:b}=m,A=aS[_];let U=l.get(_);if(!U){const O=s.createStereoPanner();O.pan.value=A.pan,O.connect(i),U={sample:BT(s,_),seat:O},l.set(_,U)}const S=s.createBufferSource();S.buffer=U.sample;const M=_==="drum"||_==="wood"?1:220/A.root;S.playbackRate.value=M*2**(b/12),S.loop=A.vibrato!=null;const P=_==="erhu"?-92:_==="drum"?460:_==="xiao"?-32:_==="qin"?b>=9?-44:8:_==="zheng"?18:0;P&&(S.detune.setValueAtTime(P,p),S.detune.setTargetAtTime(0,p+.012,_==="drum"?.018:.051));const z=s.createGain(),R=A.gain*g,L=p+v,w=z.gain;w.setValueAtTime(0,p),w.linearRampToValueAtTime(R,p+Math.min(A.attack,.23*v)),S.loop?(w.linearRampToValueAtTime(R*.81,p+.42*v),w.linearRampToValueAtTime(R*.93,L-Math.min(.21,.26*v))):w.setValueAtTime(R,L-Math.min(.08,v*.3)),w.linearRampToValueAtTime(0,L),S.connect(z).connect(U.seat),S.onended=()=>{u.delete(S),S.disconnect(),z.disconnect()},u.add(S),S.start(p),S.stop(L)}function h(m){const p=s.currentTime;i.gain.cancelScheduledValues(p),i.gain.setTargetAtTime(0,p,.006);const _=m?p:p+.035;for(const v of u)v.stop(_);u.clear(),i.gain.setTargetAtTime(1,_+.001,.008)}return{play:d,stop:h}}const Fx={wood:[[255,.48,.14],[492,.29,.09],[860,.32,.065],[1750,.16,.04],[3210,.07,.023]],jade:[[480,.42,.12],[1190,.33,.18],[2320,.15,.11],[3320,.1,.06]],bell:[[440,.55,2.1],[883,.26,1.5],[1328,.12,1],[2319,.045,.47]],bowl:[[220,.49,1.38],[442,.23,1.12],[610,.08,.75],[1023,.047,.34]],wind:[]};function GT(s,t){const i=s.sampleRate,r=Math.max(.36,...Fx[t].map(p=>p[2])),l=s.createBuffer(1,Math.ceil(i*r),i),u=l.getChannelData(0);for(const[p,_,v]of Fx[t]){let g=_;const b=Math.exp(-6.91/(i*v)),A=Math.PI*2*p/i;for(let U=0;U<u.length&&g>1e-4;U++,g*=b)u[U]+=g*Math.sin(A*U)}let d=0;const h={wood:9e-4,jade:6e-4,bell:.006,bowl:.008,wind:.08}[t],m={wood:.45,jade:.29,bell:.015,bowl:.016,wind:0}[t];for(let p=0;p<u.length;p++){const _=p/i;d+=(Math.random()*2-1-d)*(t==="wind"?.037+.22*_:.48),t==="wind"?u[p]=d*Math.sin(Math.PI*_/r)**2:u[p]=(u[p]+d*m*Math.exp(-170*_))*Math.min(1,_/h)}return l}let of=!0,Qp=!1,Jp="bamboo",lf=.8,Wl=.5;function VT(s){const t=s.createGain(),i=s.createGain();t.gain.value=of?lf:0,i.gain.value=Qp?Wl:0,t.connect(s.destination),i.connect(s.destination);const r=s.createGain();r.connect(s.destination);let l,u;const d=new Map,h=new Set;function m(w,O,E,C){if(h.size>=24)return;d.has(O)||d.set(O,GT(s,O));const G=s.createBufferSource();G.buffer=d.get(O),G.playbackRate.value=2**(E/12);const B=s.createGain();B.gain.value=C,G.connect(B).connect(t),h.add(G),G.onended=()=>{h.delete(G),G.disconnect(),B.disconnect()},G.start(w)}let p,_,v,g=0,b=0,A=!1;function U(){if(!_||!p)return;const{notes:w,length:O}=IT[_],E=s.currentTime;for(E-g>=O&&(g+=Math.floor((E-g)/O)*O,b=0);g+w[b].at<E+.92;){const C=w[b++],G=g+C.at;G>=E-.04&&p.play(C,G),b===w.length&&(b=0,g+=O)}v=window.setTimeout(U,410)}function S(){l?.abort(),l=void 0,u&&(u.stop(),u=void 0)}function M(){S(),R()}function P(w){if(!(!l&&!u)){if(!Number.isFinite(w)||w<=0)return M();r.gain.setTargetAtTime(Math.min(1,w),s.currentTime,.009)}}async function z(w,O,E){if(S(),document.hidden||!w||!Number.isFinite(O)||O<=0)return R();const C=l=new AbortController;r.gain.cancelScheduledValues(s.currentTime),r.gain.value=Math.min(1,O),R();const G=window.setTimeout(()=>{l===C&&M()},3e3);try{const B=await fetch(w,{signal:C.signal});if(!B.ok)return;const k=await s.decodeAudioData(await B.arrayBuffer());if(l!==C||document.hidden)return;const q=s.createBufferSource();q.buffer=k,q.connect(r),q.onended=()=>{q.disconnect(),u===q&&(u=void 0,R())},q.start(s.currentTime+.04),u=q,E?.(k.duration)}catch{}finally{window.clearTimeout(G),l===C&&(l=void 0,R())}}function R(){const w=s.currentTime,O=of&&!document.hidden,E=Qp&&!document.hidden;document.hidden&&S();const C=!O&&!E&&!l&&!u;_&&(!E||_!==Jp)&&(window.clearTimeout(v),p?.stop(C),_=void 0),E&&!_&&(p??=HT(s,i),_=Jp,b=0,g=s.currentTime+.075,U()),t.gain.setTargetAtTime(O?lf:0,w,.009);const G=u?Wl*10**(-6/20):Wl;if(i.gain.setTargetAtTime(E?G:0,w,u?.014:.04),!O){for(const B of h)B.stop(C?w:w+.05);h.clear()}C?A||s.suspend().catch(()=>{}):(A||s.state!=="running")&&s.resume().catch(()=>{}),A=C}function L(w){const O=s.currentTime,E=(B,k,q,ce=0)=>m(O+ce,B,k,q),C=(...B)=>B.forEach((k,q)=>E("bell",k,.128,q*.124)),G=Math.random()*1.2-.6;switch(w){case"dice":E("jade",8+G,.11);for(const[B,k]of[.37,.47,.73,.83,.95,1.05].entries())E("wood",(B%2?9:5)+G,.22-B*.028,k),E("jade",7+G,.09-B*.014,k+.016);break;case"select":E("jade",-2+G,.12);break;case"flip":E("wood",6+G,.23),E("jade",-3,.19,.105),E("wood",-1,.27,.115);break;case"move":E("wood",G,.3),E("jade",-4,.14,.01);break;case"capture":E("jade",G,.28),E("wood",-6,.4,.04),E("jade",-7,.13,.115);break;case"double":C(0,7);break;case"swap":E("wind",-2,.29),C(5,-3);break;case"diagonal":E("wind",3,.38),C(-3,9);break;case"preview":E("jade",4+G,.069),E("bell",7,.052,.033);break;case"turn":E("wood",4,.085),E("bell",0,.089,.074);break;case"threat":E("wood",-10,.27),E("bowl",2,.21,.03),E("bowl",-5,.19,.252);break;case"seal":E("bowl",-7,.153),C(5,9,12);break;case"start":C(-7,0);break;case"win":C(-7,-3,0,5,9,17);break;case"lose":C(2,0,-5,-10);break;case"draw":C(0,2,-7);break}}return document.addEventListener("visibilitychange",R),{ctx:s,play:L,sync:R,playVoice:z,setVoiceVolume:P,stopVoice:M}}let Yi;function Su(){if(!(typeof AudioContext>"u"))if(Yi)Yi.ctx.state!=="running"&&Yi.sync();else{try{Yi=VT(new AudioContext)}catch{return}Yi.sync()}}function Hx(s,t){return Math.min(100,Math.max(0,Number.isFinite(s)?s:t))/100}function kT(s,t,i="bamboo",r=80,l=50){lf=Hx(r,80),Wl=Hx(l,50),Jp=i==="guqin"?"guqin":"bamboo",of=s&&lf>0,Qp=t&&Wl>0,Yi?.sync()}function Yn(s){of&&Yi&&!document.hidden&&Yi.play(s)}function $p(s,t,i){Yi?.playVoice(s,t,i)}function XT(s){Yi?.setVoiceVolume(s)}function Xl(){Yi?.stopVoice()}const No={seals:"奪印之戰",classic:"經典暗棋"};function cf({value:s,change:t,disabled:i,label:r="選擇玩法"}){return x.jsx("div",{className:"variant-picker",role:"group","aria-label":r,children:["seals","classic"].map(l=>x.jsxs("button",{type:"button","aria-pressed":s===l,disabled:i,onClick:()=>{l!==s&&(Yn("select"),t(l))},children:[s===l&&x.jsx(Oo,{"aria-hidden":"true"}),No[l]]},l))})}function jT({game:s,lines:t,selected:i,choose:r}){return x.jsxs("div",{id:"threat-list",className:"threat-list",role:"region","aria-label":"第三印威脅",children:[x.jsx("strong",{children:t.length?"第三印威脅 · "+t.length:"目前沒有可直接奪印的走法"}),t.length>0&&x.jsx("div",{className:"threat-lines",children:t.map(l=>{const u=s.board[l.from];if(!zn(u))return null;const d=l.skill?wn[l.skill].title:zn(s.board[l.to])?"吃子":"走棋";return x.jsxs("button",{"aria-pressed":i===l,onClick:()=>{Yn("preview"),r(l)},children:["對手",Co(u)," ",Zn(l.from)," → ",Zn(l.to),"，",d,"可奪印"]},[l.from,l.to,d].join("-"))})}),x.jsxs("small",{children:["只列明子與可用棋術。",s.board.includes("hidden")&&"翻棋後可能有新威脅。"]})]})}const em="mist-banqi.room.v1",sp="https://zeb2xdzs.basicdeploy.com",Mu={room:null,connecting:!1,reconnecting:!1,clockOffset:0};function Gx(){try{const s=JSON.parse(sessionStorage.getItem(em)||"null");if(typeof s?.code=="string"&&s.code.length===6&&typeof s.token=="string"&&s.token.length>0)return{type:"resume",code:s.code,token:s.token}}catch{}return null}function Vx(s){try{s?sessionStorage.setItem(em,JSON.stringify(s)):sessionStorage.removeItem(em)}catch{}}function qT(s){const[t,i]=Me.useState(()=>Gx()?{...Mu,connecting:!0,reconnecting:!0}:Mu),r=Me.useRef(null),l=Me.useRef(s);Me.useEffect(()=>{l.current=s},[s]);const u=Me.useCallback(h=>r.current?.send(h),[]),d=Me.useCallback(()=>r.current?.leave(),[]);return Me.useEffect(()=>{const h=R=>l.current(R);let m=Gx(),p=null,_,v=0,g=!1,b=!0;function A(R=!1){window.clearTimeout(_);const L=p;p=null,g=!1,R&&L?.readyState===WebSocket.OPEN&&L.send(JSON.stringify({type:"leave"})),L?.close()}function U(R=!1){A(R),m=null,Vx(null),v=0,i(Mu)}function S(){if(A(),!m){U(),h("無法連上對戰伺服器，請稍後再試。");return}v===0&&h("連線中斷，正在重新連線。"),i(L=>({...L,connecting:!L.room,reconnecting:!0}));const R=Math.min(500*2**v++,5e3);_=window.setTimeout(M,R)}function M(){b&&m&&!p&&P(m)}function P(R,L=performance.now()){window.clearTimeout(_),i(G=>({...G,connecting:!G.room,reconnecting:R.type==="resume"}));const w=new URL("/ws",sp);w.protocol=w.protocol==="https:"?"wss:":"ws:";let O;try{O=new WebSocket(w)}catch{U(),h("無法建立連線，請確認網站支援線上對戰。");return}p=O;let E=!1;function C(){p===O&&(!E&&!m&&sp&&performance.now()-L<3e4?(A(),fetch(sp,{method:"HEAD",mode:"no-cors",credentials:"omit",cache:"no-store"}).catch(()=>{}),_=window.setTimeout(()=>P(R,L),2e3)):S())}_=window.setTimeout(()=>{g||C()},8e3),O.onopen=()=>{E=!0,p===O&&O.send(JSON.stringify({...R,version:_T}))},O.onclose=O.onerror=C,O.onmessage=G=>{if(p!==O)return;let B;try{if(B=JSON.parse(G.data),!B||!["left","error","state","chat"].includes(B.type))throw new Error("Unknown message")}catch{U(),h("對戰伺服器回應異常，請重新連線。");return}if(B.type==="left")U(),h(B.message||"房間已到期，或此座位已在其他分頁接回。");else if(B.type==="error")g||U(),h(B.message);else if(B.type==="chat")i(k=>{const q=k.room;return!q||q.round!==B.round||(q.chat?.at(-1)?.id??-1)>=B.message.id?k:{...k,room:{...q,chat:[...q.chat??[],B.message].slice(-100)}}});else if(B.type==="state"){window.clearTimeout(_),g=!0,v=0,(m?.token!==B.token||m.code!==B.code)&&(m={type:"resume",code:B.code,token:B.token},Vx(m));const k=B.now-Date.now();i(q=>{const ce=q.room?.code===B.code&&q.room.round===B.round,Q=B.chat??(ce?q.room?.chat:[])??[];return{room:{...B,chat:Q},connecting:!1,reconnecting:!1,clockOffset:k}})}}}r.current={leave:()=>U(!0),send(R){if(R.type==="leave")return U(!0);if(R.type==="create"||R.type==="match"||R.type==="join"||R.type==="resume"){!p&&!m&&P(R);return}g&&p?.readyState===WebSocket.OPEN?p.send(JSON.stringify(R)):h("尚未連上房間，請稍候再試。")}};function z(){A(),m||i(Mu)}return window.addEventListener("pagehide",z),window.addEventListener("pageshow",M),window.addEventListener("online",M),queueMicrotask(M),()=>{b=!1,r.current=null,window.removeEventListener("pagehide",z),window.removeEventListener("pageshow",M),window.removeEventListener("online",M),A()}},[]),{...t,send:u,leave:d}}function sS(s){try{return sessionStorage.getItem("mist-"+s)==="1"}catch{return!1}}function tm(s){try{sessionStorage.setItem("mist-"+s,"1")}catch{}}function nm(){return x.jsxs(x.Fragment,{children:[x.jsx("img",{src:"/mistveil-banqi/art/title.webp",alt:"霧隱暗棋"}),x.jsx("span",{"aria-hidden":"true",children:"弈"})]})}function kx(){return x.jsxs("svg",{viewBox:"0 0 114 18",fill:"none","aria-hidden":"true",children:[x.jsx("path",{d:"M0 9h68l6-6 6 6-6 6-6-6m12 0h14l7-7 7 7-7 7-7-7M41 6h19l3 3-3 3H41",stroke:"currentColor"}),x.jsx("path",{d:"m101 6 3 3-3 3-3-3Z",fill:"currentColor"})]})}function WT({resume:s,ready:t,music:i,enter:r,start:l,online:u,rules:d,settings:h,toggleMusic:m}){return x.jsxs("main",{className:"cover",children:[x.jsxs("div",{className:"morning","aria-hidden":"true",children:[x.jsx("div",{className:"mist"}),x.jsx("div",{className:"glints"}),Array.from({length:8},(p,_)=>x.jsx("i",{style:{left:(_%2?71:2)+_*7%24+"%",animationDelay:-_*3.8+"s",animationDuration:16+_%5*3+"s"}},_))]}),x.jsxs("div",{className:"cover-title",children:[x.jsx("h1",{children:x.jsx(nm,{})}),x.jsxs("div",{className:"english",lang:"en",children:[x.jsx(kx,{}),"Mistveil Banqi",x.jsx(kx,{})]})]}),x.jsxs("div",{className:"entrances",children:[s&&x.jsxs("button",{className:"continue",disabled:!t,onClick:r,children:[x.jsx(oT,{}),"繼續對局"]}),x.jsxs("button",{disabled:!t,onClick:l,children:[x.jsx(Ls,{}),"電腦對戰"]}),x.jsxs("button",{onClick:u,children:[x.jsx(sf,{}),"線上對戰"]})]}),x.jsxs("div",{className:"cover-tools",children:[x.jsxs("button",{onClick:d,children:[x.jsx($1,{}),"玩法說明"]}),x.jsxs("button",{"aria-label":i?"關閉配樂":"開啟配樂","aria-pressed":i,onClick:m,children:[i?x.jsx(Py,{}):x.jsx(hy,{}),i?"配樂":"配樂關"]}),x.jsxs("button",{"aria-label":"對局設定",onClick:h,children:[x.jsx(Ly,{}),"設定"]})]})]})}function YT({more:s,notify:t}){const[i,r]=Me.useState(!!document.fullscreenElement);Me.useEffect(()=>{const u=()=>r(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",u),()=>document.removeEventListener("fullscreenchange",u)},[]);async function l(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{t("瀏覽器未允許全螢幕，已保留目前版面")}}return x.jsxs("div",{className:"phone-tools",children:[document.fullscreenEnabled&&x.jsx("button",{"aria-label":i?"退出全螢幕":"全螢幕","aria-pressed":i,onClick:l,children:i?x.jsx(rT,{}):x.jsx(sT,{})}),x.jsx("button",{"aria-label":"更多",onClick:s,children:x.jsx(JE,{})})]})}function ZT(){const[s,t]=Me.useState(()=>sS("portrait-ok"));return s?null:x.jsxs("div",{className:"rotate-tip",children:[x.jsxs("span",{children:[x.jsx(cT,{"aria-hidden":"true"}),"橫拿手機，棋盤更大"]}),x.jsx("button",{onClick:()=>{tm("portrait-ok"),t(!0)},children:"繼續直向遊玩"})]})}const uf={open:["來吧，今日且看看，你的棋藝又精進了幾分。","茶剛沏好，正巧還缺一位棋友。","山霧未散，正是下暗棋的好時候。","這一桌晨光，分你一半。請吧。","今日不論輸贏，咱們都要下個痛快。","松下這方棋盤，總算等到知音了。"],humanFirst:["你先請。老夫倒想瞧瞧你的開場。","骰子替你討了個先手，好好把握。","頭一手歸你，老夫且看你如何起勢。","先機在你手裡，從容些，慢慢挑。","好手氣！這局就由你揭開序幕。","這第一聲玉響，就有勞你了。"],cpuFirst:["既然骰子點了名，老夫便先行一步。","承讓，這頭一手就由老夫來翻。","運氣倒好，先讓老夫試試水深。","輪到老夫開局了，你可得看仔細。","這局老夫先手。起得好，還得收得好。","這回由老夫出題，請你來解。"],humanTake:["好眼力，這枚棋子就歸你了。","哎呀，老夫手裡又輕了一分。","這一口吃得俐落，半點不拖泥帶水。","少了一枚棋子，倒多了個難題。","趁老夫端茶的工夫，就收了一子？","讓你得了這一子，老夫可有些心疼。"],cpuTake:["這份厚禮，老夫就收下了。","借你這枚棋子，給老夫壓壓棋譜。","哎，老夫這隻手，見了棋子就想收。","這一子吃得容易，倒叫老夫有些疑心。","收下一子。你該不會正等著這步吧？","棋盤上寬敞了些，你可還滿意？"],humanRun:["一子接著一子，連口茶也不讓老夫喝呀。","你這幾手連得真緊，老夫得喘口氣。","好快的手！老夫都快來不及數了。","又叫你吃下一子，這陣風可真急。","看你連番得手，老夫的茶都涼了。","再這麼吃下去，老夫可要掀開棋盒找救兵了。"],cpuRun:["又收一子。你這待客之道，倒是周全。","老夫連吃了幾口，這下有些飽了。","這幾步走得順，老夫也得提防得意忘形。","接連得手，倒教老夫想聽聽你的打算。","棋子一枚枚收來，老夫的袖子都沉了。","老夫這一路吃來，就等你攔上一攔。"],humanSkill:["原來這門棋術，還有這樣的用法。","你挑在此時出招，倒是頗有意思。","好，這一招值得老夫細細琢磨。","看來老夫得把這盤棋重新讀一遍了。","這門功夫，你使得可真輕巧。","你一施術，這盤棋便有了新趣味。"],cpuSkill:["這招只使得一回，老夫可得用在刀口上。","且看老夫這手功夫，可還入得了眼？","手法有些生疏了，還請你指教。","老夫也來變個小把戲，博你一笑。","這一招使完，就看你如何應對了。","棋術易學，難的是挑個好時辰。"],humanSeal:["一印入手，你這一步落得穩當。","恭喜得印。下一枚，老夫可也惦記著。","你已得了一印，老夫得記上一筆。","你這第一枚靈印，拿得有模有樣。","靈印歸你。這聲玉響，聽來可還悅耳？","第一印到手，瞧你這身法，倒挺輕盈。"],cpuSeal:["老夫拿到一印，總算開張了。","這第一枚靈印，就讓老夫收入袖中。","得了一印，老夫也沾些晨光的喜氣。","一印落袋。瞧，又換了個地方亮呢。","好一枚靈印，映得老夫滿袖生輝。","這才一印，離三印還有段路要走。"],humanTwo:["你已有兩印，老夫這杯茶得先擱下了。","再得一印便是你的天下，真叫人捏把汗。","兩印在手，你離勝局只差一印了。","你這第二印一落，老夫也坐直了些。","你都拿了兩印了，容老夫好好想想。","好個兩印在握！最後一枚，咱們再較量。"],cpuTwo:["老夫已有兩印，還差最後一枚。","兩印在手，這第三印，你可肯相讓？","還差一印。老夫看你倒是一點也不慌。","老夫收下第二印，接下來可有看頭了。","兩枚靈印沉甸甸的，老夫得穩住才好。","第三枚印還沒到手，老夫可不敢先笑。"],plead:["且慢，給老夫留幾分薄面，如何？","看在這壺好茶的分上，手下留情啊。","老夫難得開口討饒，你可要聽仔細了。","容老夫緩口氣，總得讓人坐穩了再輸吧？","這盤若是寫進棋譜，能否略去老夫的名號？","給老夫留條小路吧，山徑那麼窄就成。"],quiet:["你我都輕手輕腳，倒怕驚了池裡的魚。","棋盤上靜得很，連松針落水都聽得見。","你倒沉得住氣，老夫喜歡這份從容。","這幾手走得清淡，細品倒有回甘。","咱們這般客氣，倒像在亭裡賞湖了。","山裡有山裡的步調，慢慢來也好。"],surprise:["妙！老夫倒是小看你了。","老夫這聲得意的笑，才笑到一半呢。","好一記回馬槍，竟殺得老夫措手不及。","你這份回禮，來得比老夫料想的還快。","原來你在這兒等著老夫，失敬，失敬。","噢？這一轉折，連老夫也看走了眼。"],praise:["好一番攻勢，竟讓老夫有些招架不住。","這步棋下得漂亮，值得抄進棋譜裡。","妙在落子乾淨，沒有半分多餘。","好棋！若換老夫來走，也盼能想到這一步。","這一手，老夫要向你討教了。","方才那一著，老夫越看越是喜歡。"],win:["承讓了。這壺茶還熱著，再來一局？","這局老夫得勝，下回可就難說了。","總算贏了。老夫這口氣，現在才敢鬆。","多謝賜教，這一局老夫下得很是盡興。","今日老夫討了個彩頭，咱們改日再會。","老夫贏得一局，也添了一位好棋友。"],lose:["好棋！這一局，老夫輸得心服口服。","棋高一著，老夫在此拱手認輸。","今日這盤棋，換老夫當學生了。","甘拜下風。待老夫添壺茶，再向你請益。","這局是你贏了，老夫得帶回山裡細想。","老夫認輸。你這盤棋，教得好啊。"],draw:["棋逢對手，倒也是人生一大樂事。","這局平分秋色，這壺茶也該對半分了。","一盤和棋，留點餘韻給下回吧。","誰也沒能勝過誰，倒是棋盤最熱鬧。","你我各有千秋，老夫樂得握手言和。","不分高下，也好。下回再來分個明白。"],retort:["哦？聽你這口氣，莫非還留了一手？","好，老夫先把這聲笑寄在你那兒。","聽你這麼一說，老夫還真有些期待。","有道理，待棋局落定，咱們再笑。","老夫這點得意，竟給你瞧出來了。","說得好。你這份膽氣，比茶還提神。"],thanks:["過獎了，能得你一句好棋，老夫很是受用。","承蒙你看得起，老夫這就以茶代酒。","你也有一雙識棋的好眼睛呀。","知音難得，這聲好棋，老夫記下了。","你這一誇，老夫的鬍子都要翹起來了。","說來慚愧，老夫最愛聽的便是這兩字。"],challenge:["有何不敢？老夫已經捲好袖子了。","請出招吧，老夫正等你這句話。","山中難得好對手，哪有推辭的道理？","接，自然要接。你儘管放手一試。","這陣仗，倒值得老夫把茶盞挪遠些。","你敢出招，老夫便敢領教。請！"],mercy:["座位可以讓你，棋可得認真下。","你有這般身手，何須老夫相讓？","老夫若留一手，豈不辜負了你這位棋友？","容老夫想想。嗯，還是讓你一杯茶吧。","待你憑本事贏了，這茶才喝得香。","山路上你先走，棋盤上咱們各憑本事。"]},Zu={retort:"別高興得太早。",thanks:"前輩好棋！",challenge:"敢不敢再接我一招？",mercy:"前輩，這回就讓我吧。"};function KT(s){return{id:s,seen:[],recent:[],highWater:0,nextPly:0,lastAt:0,greeted:!1,started:!1,ended:!1,count:0}}function QT(s){return s&&["cpuTake","cpuRun","cpuSeal","cpuTwo","cpuFirst","cpuSkill","win"].includes(s)?["retort","thanks","mercy"]:s&&["humanRun","humanTwo","plead","surprise","lose"].includes(s)?["challenge","retort","thanks"]:["challenge","thanks","mercy"]}function JT({history:s,scores:t,variant:i},r=Math.random){const l=s.at(-1),u=s.at(-2),d=l.seat===0,h=l.action.type==="flip"?l.secondPiece:l.action.skill;if(l.claimed!=null&&i!=="classic")return d&&u?.claimed!=null?"surprise":t[l.seat]===2?d?t[1]<2&&r()<.5?"plead":"humanTwo":"cpuTwo":d?"humanSeal":"cpuSeal";if(l.captured)return d&&u?.captured?"surprise":s.at(-3)?.captured?d?"humanRun":"cpuRun":d?["king","guard","rook","cannon"].includes(l.captured.rank)?"praise":"humanTake":"cpuTake";if(h&&i!=="classic")return d?"humanSkill":"cpuSkill";if(i==="classic"){if(s.reduce((p,_)=>p+(_.captured?_.seat===0?1:-1:0),0)>=3)return"plead"}else if(t[0]===2&&t[1]<2)return"plead";return"quiet"}function rS(s,t,i=Math.random){const r=uf[t].map((d,h)=>h).filter(d=>!s.seen.includes(t+d));if(!r.length){if(!(t in Zu))return;s.seen=s.seen.filter(h=>!h.startsWith(t));const d=s.recent.findLast(h=>h.cue===t);r.push(...uf[t].map((h,m)=>m).filter(h=>h!==d?.index))}const l=r[Math.floor(i()*r.length)];s.seen.push(t+l);const u={cue:t,index:l};return s.recent=[...s.recent.slice(-9),u],u}function $T(s,t,i,r,l,u=Math.random){const d=t.history.length,h=d>s.highWater;s.highWater=Math.max(d,s.highWater);const[m,p,_]=r==="quiet"?[8,5,4]:r==="chatty"?[3,3,8]:[4,5,8];let v;if(t.result){if(s.ended)return;s.ended=!0,v=t.result.winner==null?"draw":t.result.winner===1?"win":"lose"}else if(i){if(s.greeted)return;s.greeted=!0,v="open"}else if(s.started){if(!h||s.count>=_-1||d<s.nextPly||l-s.lastAt<2e4)return;v=JT(t,u),s.nextPly=d+m+Math.floor(u()*p)}else{if(s.started=!0,s.nextPly=d+m+Math.floor(u()*p),d>0||s.greeted&&l-s.lastAt<2e4)return;v=t.turn===0?"humanFirst":"cpuFirst"}const g=rS(s,v,u);return g&&(s.count++,s.lastAt=l),g}function im({cue:s,index:t}){const i=s+t;return document.getElementById("voice-"+i)?.textContent||"/mistveil-banqi/voice/a3/"+i+".mp3"}const i0=({cue:s,index:t})=>uf[s][t],e2={retort:"別得意",thanks:"好棋！",challenge:"接招吧",mercy:"讓我吧"},oS="mist-conversations-v1";function lS(){try{const s=JSON.parse(sessionStorage.getItem(oS)||"[]");return Array.isArray(s)?s.filter(t=>t&&Array.isArray(t.seen)&&Array.isArray(t.recent)&&t.recent.every(i=>i&&Object.hasOwn(uf,i.cue)&&Number.isInteger(i.index)&&typeof i0(i)=="string")):[]}catch{return[]}}function rp(s){try{sessionStorage.setItem(oS,JSON.stringify([s,...lS().filter(t=>t.id!==s.id).slice(0,2)]))}catch{}}function t2(s,t,i,r,l){const u=Me.useRef(null),[d,h]=Me.useState("closed"),[m,p]=Me.useState(),[_,v]=Me.useState(0),g=Me.useRef(0),b=Me.useCallback(()=>{window.clearTimeout(g.current),h("closed")},[]),A=Me.useCallback(()=>{Xl(),b()},[b]),U=Me.useCallback(E=>{p(E),h("line");const C=performance.now()+5e3,G=B=>{window.clearTimeout(g.current),g.current=window.setTimeout(()=>h("closed"),B)};G(5e3),l.voice&&l.voiceLevel>0&&$p(im(E),l.voiceLevel/100,B=>G(Math.max(C-performance.now(),B*1e3+300)))},[l.voice,l.voiceLevel]);Me.useEffect(()=>{(!r||!l.dialogue)&&A()},[r,l.dialogue,A]),Me.useEffect(()=>{if(!r||!l.dialogue)return;if(u.current?.id!==s){A();const B=lS().find(k=>k.id===s)??KT(s);if(u.current=B,p(B.recent.at(-1)),t.history.length||t.result){B.started=!0,B.highWater=Math.max(B.highWater,t.history.length),B.nextPly=Math.max(B.nextPly,B.highWater+4),B.ended=!!t.result,rp(B);return}}const E=u.current,C=$T(E,t,i,l.frequency,Date.now());rp(E),C&&!document.hidden&&U(C)},[s,t,i,r,l.dialogue,l.frequency,A,U]),Me.useEffect(()=>{const E=()=>{document.hidden&&A()},C=G=>{G.key==="Escape"&&d!=="closed"&&(G.preventDefault(),A())};return document.addEventListener("visibilitychange",E),document.addEventListener("keydown",C),()=>{document.removeEventListener("visibilitychange",E),document.removeEventListener("keydown",C)}},[A,d]),Me.useEffect(()=>()=>{window.clearTimeout(g.current),Xl()},[]);const S=u.current,M=()=>{window.clearTimeout(g.current),Xl(),h("choices")},P=E=>{Xl(),v(E),h("log")},z=E=>{if(!S||S.id!==s)return;const C=rS(S,E);C&&(S.lastAt=Date.now(),rp(S),U(C))},R=S?.recent??[],L=r&&l.dialogue&&S?.id===s&&d!=="closed",w=d==="log"?R.at(-1-_):m;return{strip:L&&x.jsxs("aside",{className:"master-talk "+d,"aria-label":"棋間對話",children:[d==="choices"?x.jsxs(x.Fragment,{children:[QT(m?.cue).map(E=>x.jsxs("button",{className:"answer","aria-label":Zu[E],title:Zu[E],onClick:()=>z(E),children:[x.jsx("span",{children:Zu[E]}),x.jsx("b",{children:e2[E]})]},E)),x.jsx("button",{className:"history",disabled:!R.length,"aria-label":"最近對話",onClick:()=>P(0),children:x.jsx(lT,{})})]}):w&&x.jsxs(x.Fragment,{children:[d==="log"&&x.jsx("button",{disabled:_>=R.length-1,"aria-label":"上一句",onClick:()=>P(_+1),children:x.jsx(iy,{})}),x.jsxs("button",{className:"quotation",onClick:M,title:"點一下回話",children:[x.jsx(_f,{}),x.jsx("span",{"aria-live":"polite",children:i0(w)})]}),d==="log"&&x.jsxs(x.Fragment,{children:[x.jsx("button",{disabled:!_,"aria-label":"下一句",onClick:()=>P(_-1),children:x.jsx(af,{})}),l.voice&&l.voiceLevel>0&&x.jsx("button",{className:"replay-voice","aria-label":"重播這句",title:"重播這句",onClick:()=>$p(im(w),l.voiceLevel/100),children:x.jsx(Km,{})})]})]}),x.jsx("button",{className:"end-talk","aria-label":"收起對話",onClick:A,children:x.jsx(Vy,{})})]}),choose:M,hide:b,close:A,latest:l.dialogue&&S?.id===s?m:void 0}}const a0="185",n2=0,Xx=1,i2=2,Ku=1,a2=2,jl=3,zs=0,ri=1,Va=2,Xa=0,Do=1,jx=2,qx=3,Wx=4,s2=5,pr=100,r2=101,o2=102,l2=103,c2=104,u2=200,f2=201,d2=202,h2=203,am=204,sm=205,p2=206,m2=207,g2=208,v2=209,_2=210,x2=211,y2=212,S2=213,M2=214,rm=0,om=1,lm=2,Po=3,cm=4,um=5,fm=6,dm=7,cS=0,b2=1,E2=2,va=0,uS=1,fS=2,dS=3,hS=4,pS=5,mS=6,gS=7,vS=300,Sr=301,zo=302,op=303,lp=304,Sf=306,hm=1e3,ka=1001,pm=1002,Pn=1003,T2=1004,bu=1005,Hn=1006,cp=1007,vr=1008,Di=1009,_S=1010,xS=1011,Ql=1012,s0=1013,xa=1014,Ki=1015,qa=1016,r0=1017,o0=1018,Jl=1020,yS=35902,SS=35899,MS=1021,bS=1022,Qi=1023,Wa=1026,_r=1027,l0=1028,c0=1029,Mr=1030,u0=1031,f0=1033,Qu=33776,Ju=33777,$u=33778,ef=33779,mm=35840,gm=35841,vm=35842,_m=35843,xm=36196,ym=37492,Sm=37496,Mm=37488,bm=37489,ff=37490,Em=37491,Tm=37808,Am=37809,Rm=37810,wm=37811,Cm=37812,Nm=37813,Dm=37814,Um=37815,Lm=37816,Om=37817,Pm=37818,zm=37819,Im=37820,Bm=37821,Fm=36492,Hm=36494,Gm=36495,Vm=36283,km=36284,df=36285,Xm=36286,A2=3200,Yx=0,R2=1,Us="",Ni="srgb",hf="srgb-linear",pf="linear",Zt="srgb",ho=7680,Zx=519,w2=512,C2=513,N2=514,d0=515,D2=516,U2=517,h0=518,L2=519,Kx=35044,Qx="300 es",ga=2e3,mf=2001;function O2(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function gf(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function P2(){const s=gf("canvas");return s.style.display="block",s}const Jx={};function $x(...s){const t="THREE."+s.shift();console.log(t,...s)}function ES(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=s[1];i&&i.isStackTrace?s[0]+=" "+i.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function pt(...s){s=ES(s);const t="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...s)}}function Bt(...s){s=ES(s);const t="THREE."+s.shift();{const i=s[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...s)}}function Uo(...s){const t=s.join(" ");t in Jx||(Jx[t]=!0,pt(...s))}function z2(s,t,i){return new Promise(function(r,l){function u(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:l();break;case s.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:r()}}setTimeout(u,i)})}const I2={[rm]:om,[lm]:fm,[cm]:dm,[Po]:um,[om]:rm,[fm]:lm,[dm]:cm,[um]:Po};class Er{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,t);t.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],up=Math.PI/180,jm=180/Math.PI;function $l(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]).toLowerCase()}function Lt(s,t,i){return Math.max(t,Math.min(i,s))}function B2(s,t){return(s%t+t)%t}function fp(s,t,i){return(1-i)*s+i*t}function Ol(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function si(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const v0=class v0{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Lt(this.x,t.x,i.x),this.y=Lt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Lt(this.x,t,i),this.y=Lt(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Lt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Lt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-t.x,d=this.y-t.y;return this.x=u*r-d*l+t.x,this.y=u*l+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};v0.prototype.isVector2=!0;let Ct=v0;class Fo{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,u,d,h){let m=r[l+0],p=r[l+1],_=r[l+2],v=r[l+3],g=u[d+0],b=u[d+1],A=u[d+2],U=u[d+3];if(v!==U||m!==g||p!==b||_!==A){let S=m*g+p*b+_*A+v*U;S<0&&(g=-g,b=-b,A=-A,U=-U,S=-S);let M=1-h;if(S<.9995){const P=Math.acos(S),z=Math.sin(P);M=Math.sin(M*P)/z,h=Math.sin(h*P)/z,m=m*M+g*h,p=p*M+b*h,_=_*M+A*h,v=v*M+U*h}else{m=m*M+g*h,p=p*M+b*h,_=_*M+A*h,v=v*M+U*h;const P=1/Math.sqrt(m*m+p*p+_*_+v*v);m*=P,p*=P,_*=P,v*=P}}t[i]=m,t[i+1]=p,t[i+2]=_,t[i+3]=v}static multiplyQuaternionsFlat(t,i,r,l,u,d){const h=r[l],m=r[l+1],p=r[l+2],_=r[l+3],v=u[d],g=u[d+1],b=u[d+2],A=u[d+3];return t[i]=h*A+_*v+m*b-p*g,t[i+1]=m*A+_*g+p*v-h*b,t[i+2]=p*A+_*b+h*g-m*v,t[i+3]=_*A-h*v-m*g-p*b,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,u=t._z,d=t._order,h=Math.cos,m=Math.sin,p=h(r/2),_=h(l/2),v=h(u/2),g=m(r/2),b=m(l/2),A=m(u/2);switch(d){case"XYZ":this._x=g*_*v+p*b*A,this._y=p*b*v-g*_*A,this._z=p*_*A+g*b*v,this._w=p*_*v-g*b*A;break;case"YXZ":this._x=g*_*v+p*b*A,this._y=p*b*v-g*_*A,this._z=p*_*A-g*b*v,this._w=p*_*v+g*b*A;break;case"ZXY":this._x=g*_*v-p*b*A,this._y=p*b*v+g*_*A,this._z=p*_*A+g*b*v,this._w=p*_*v-g*b*A;break;case"ZYX":this._x=g*_*v-p*b*A,this._y=p*b*v+g*_*A,this._z=p*_*A-g*b*v,this._w=p*_*v+g*b*A;break;case"YZX":this._x=g*_*v+p*b*A,this._y=p*b*v+g*_*A,this._z=p*_*A-g*b*v,this._w=p*_*v-g*b*A;break;case"XZY":this._x=g*_*v-p*b*A,this._y=p*b*v-g*_*A,this._z=p*_*A+g*b*v,this._w=p*_*v+g*b*A;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],p=i[2],_=i[6],v=i[10],g=r+h+v;if(g>0){const b=.5/Math.sqrt(g+1);this._w=.25/b,this._x=(_-m)*b,this._y=(u-p)*b,this._z=(d-l)*b}else if(r>h&&r>v){const b=2*Math.sqrt(1+r-h-v);this._w=(_-m)/b,this._x=.25*b,this._y=(l+d)/b,this._z=(u+p)/b}else if(h>v){const b=2*Math.sqrt(1+h-r-v);this._w=(u-p)/b,this._x=(l+d)/b,this._y=.25*b,this._z=(m+_)/b}else{const b=2*Math.sqrt(1+v-r-h);this._w=(d-l)/b,this._x=(u+p)/b,this._y=(m+_)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Lt(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,u=t._z,d=t._w,h=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+d*h+l*p-u*m,this._y=l*_+d*m+u*h-r*p,this._z=u*_+d*p+r*m-l*h,this._w=d*_-r*h-l*m-u*p,this._onChangeCallback(),this}slerp(t,i){let r=t._x,l=t._y,u=t._z,d=t._w,h=this.dot(t);h<0&&(r=-r,l=-l,u=-u,d=-d,h=-h);let m=1-i;if(h<.9995){const p=Math.acos(h),_=Math.sin(p);m=Math.sin(m*p)/_,i=Math.sin(i*p)/_,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _0=class _0{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(e1.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(e1.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,u=t.elements,d=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,u=t.x,d=t.y,h=t.z,m=t.w,p=2*(d*l-h*r),_=2*(h*i-u*l),v=2*(u*r-d*i);return this.x=i+m*p+d*v-h*_,this.y=r+m*_+h*p-u*v,this.z=l+m*v+u*_-d*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Lt(this.x,t.x,i.x),this.y=Lt(this.y,t.y,i.y),this.z=Lt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Lt(this.x,t,i),this.y=Lt(this.y,t,i),this.z=Lt(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Lt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,u=t.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-r*m,this.z=r*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return dp.copy(this).projectOnVector(t),this.sub(dp)}reflect(t){return this.sub(dp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Lt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_0.prototype.isVector3=!0;let he=_0;const dp=new he,e1=new Fo,x0=class x0{constructor(t,i,r,l,u,d,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,u,d,h,m,p)}set(t,i,r,l,u,d,h,m,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=h,_[3]=i,_[4]=u,_[5]=m,_[6]=r,_[7]=d,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,u=this.elements,d=r[0],h=r[3],m=r[6],p=r[1],_=r[4],v=r[7],g=r[2],b=r[5],A=r[8],U=l[0],S=l[3],M=l[6],P=l[1],z=l[4],R=l[7],L=l[2],w=l[5],O=l[8];return u[0]=d*U+h*P+m*L,u[3]=d*S+h*z+m*w,u[6]=d*M+h*R+m*O,u[1]=p*U+_*P+v*L,u[4]=p*S+_*z+v*w,u[7]=p*M+_*R+v*O,u[2]=g*U+b*P+A*L,u[5]=g*S+b*z+A*w,u[8]=g*M+b*R+A*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],u=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8];return i*d*_-i*h*p-r*u*_+r*h*m+l*u*p-l*d*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],u=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8],v=_*d-h*p,g=h*m-_*u,b=p*u-d*m,A=i*v+r*g+l*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/A;return t[0]=v*U,t[1]=(l*p-_*r)*U,t[2]=(h*r-l*d)*U,t[3]=g*U,t[4]=(_*i-l*m)*U,t[5]=(l*u-h*i)*U,t[6]=b*U,t[7]=(r*m-p*i)*U,t[8]=(d*i-r*u)*U,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,u,d,h){const m=Math.cos(u),p=Math.sin(u);return this.set(r*m,r*p,-r*(m*d+p*h)+d+t,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(t,i){return Uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hp.makeScale(t,i)),this}rotate(t){return Uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hp.makeRotation(-t)),this}translate(t,i){return Uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};x0.prototype.isMatrix3=!0;let _t=x0;const hp=new _t,t1=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n1=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F2(){const s={enabled:!0,workingColorSpace:hf,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Zt&&(l.r=ja(l.r),l.g=ja(l.g),l.b=ja(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Zt&&(l.r=Lo(l.r),l.g=Lo(l.g),l.b=Lo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Us?pf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return Uo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return Uo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(l,u)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[hf]:{primaries:t,whitePoint:r,transfer:pf,toXYZ:t1,fromXYZ:n1,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ni},outputColorSpaceConfig:{drawingBufferColorSpace:Ni}},[Ni]:{primaries:t,whitePoint:r,transfer:Zt,toXYZ:t1,fromXYZ:n1,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ni}}}),s}const Ot=F2();function ja(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let po;class H2{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{po===void 0&&(po=gf("canvas")),po.width=t.width,po.height=t.height;const l=po.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=po}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=gf("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=ja(u[d]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(ja(i[r]/255)*255):i[r]=ja(i[r]);return{data:i,width:t.width,height:t.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let G2=0;class p0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=$l(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(pp(l[d].image)):u.push(pp(l[d]))}else u=pp(l);r.url=u}return i||(t.images[this.uuid]=r),r}}function pp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?H2.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}let V2=0;const mp=new he;class Gn extends Er{constructor(t=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,r=ka,l=ka,u=Hn,d=vr,h=Qi,m=Di,p=Gn.DEFAULT_ANISOTROPY,_=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=$l(),this.name="",this.source=new p0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){pt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){pt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hm:t.x=t.x-Math.floor(t.x);break;case ka:t.x=t.x<0?0:1;break;case pm:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hm:t.y=t.y-Math.floor(t.y);break;case ka:t.y=t.y<0?0:1;break;case pm:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=vS;Gn.DEFAULT_ANISOTROPY=1;const y0=class y0{constructor(t=0,i=0,r=0,l=1){this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,u=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,u;const m=t.elements,p=m[0],_=m[4],v=m[8],g=m[1],b=m[5],A=m[9],U=m[2],S=m[6],M=m[10];if(Math.abs(_-g)<.01&&Math.abs(v-U)<.01&&Math.abs(A-S)<.01){if(Math.abs(_+g)<.1&&Math.abs(v+U)<.1&&Math.abs(A+S)<.1&&Math.abs(p+b+M-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(p+1)/2,R=(b+1)/2,L=(M+1)/2,w=(_+g)/4,O=(v+U)/4,E=(A+S)/4;return z>R&&z>L?z<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(z),l=w/r,u=O/r):R>L?R<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(R),r=w/l,u=E/l):L<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(L),r=O/u,l=E/u),this.set(r,l,u,i),this}let P=Math.sqrt((S-A)*(S-A)+(v-U)*(v-U)+(g-_)*(g-_));return Math.abs(P)<.001&&(P=1),this.x=(S-A)/P,this.y=(v-U)/P,this.z=(g-_)/P,this.w=Math.acos((p+b+M-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Lt(this.x,t.x,i.x),this.y=Lt(this.y,t.y,i.y),this.z=Lt(this.z,t.z,i.z),this.w=Lt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Lt(this.x,t,i),this.y=Lt(this.y,t,i),this.z=Lt(this.z,t,i),this.w=Lt(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Lt(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};y0.prototype.isVector4=!0;let un=y0;class k2 extends Er{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new un(0,0,t,i),this.scissorTest=!1,this.viewport=new un(0,0,t,i),this.textures=[];const l={width:t,height:i,depth:r.depth},u=new Gn(l),d=r.count;for(let h=0;h<d;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new p0(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _a extends k2{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class TS extends Gn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class X2 extends Gn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ka,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vf=class vf{constructor(t,i,r,l,u,d,h,m,p,_,v,g,b,A,U,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,u,d,h,m,p,_,v,g,b,A,U,S)}set(t,i,r,l,u,d,h,m,p,_,v,g,b,A,U,S){const M=this.elements;return M[0]=t,M[4]=i,M[8]=r,M[12]=l,M[1]=u,M[5]=d,M[9]=h,M[13]=m,M[2]=p,M[6]=_,M[10]=v,M[14]=g,M[3]=b,M[7]=A,M[11]=U,M[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vf().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,r=t.elements,l=1/mo.setFromMatrixColumn(t,0).length(),u=1/mo.setFromMatrixColumn(t,1).length(),d=1/mo.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,u=t.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),p=Math.sin(l),_=Math.cos(u),v=Math.sin(u);if(t.order==="XYZ"){const g=d*_,b=d*v,A=h*_,U=h*v;i[0]=m*_,i[4]=-m*v,i[8]=p,i[1]=b+A*p,i[5]=g-U*p,i[9]=-h*m,i[2]=U-g*p,i[6]=A+b*p,i[10]=d*m}else if(t.order==="YXZ"){const g=m*_,b=m*v,A=p*_,U=p*v;i[0]=g+U*h,i[4]=A*h-b,i[8]=d*p,i[1]=d*v,i[5]=d*_,i[9]=-h,i[2]=b*h-A,i[6]=U+g*h,i[10]=d*m}else if(t.order==="ZXY"){const g=m*_,b=m*v,A=p*_,U=p*v;i[0]=g-U*h,i[4]=-d*v,i[8]=A+b*h,i[1]=b+A*h,i[5]=d*_,i[9]=U-g*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(t.order==="ZYX"){const g=d*_,b=d*v,A=h*_,U=h*v;i[0]=m*_,i[4]=A*p-b,i[8]=g*p+U,i[1]=m*v,i[5]=U*p+g,i[9]=b*p-A,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(t.order==="YZX"){const g=d*m,b=d*p,A=h*m,U=h*p;i[0]=m*_,i[4]=U-g*v,i[8]=A*v+b,i[1]=v,i[5]=d*_,i[9]=-h*_,i[2]=-p*_,i[6]=b*v+A,i[10]=g-U*v}else if(t.order==="XZY"){const g=d*m,b=d*p,A=h*m,U=h*p;i[0]=m*_,i[4]=-v,i[8]=p*_,i[1]=g*v+U,i[5]=d*_,i[9]=b*v-A,i[2]=A*v-b,i[6]=h*_,i[10]=U*v+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j2,t,q2)}lookAt(t,i,r){const l=this.elements;return vi.subVectors(t,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),As.crossVectors(r,vi),As.lengthSq()===0&&(Math.abs(r.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),As.crossVectors(r,vi)),As.normalize(),Eu.crossVectors(vi,As),l[0]=As.x,l[4]=Eu.x,l[8]=vi.x,l[1]=As.y,l[5]=Eu.y,l[9]=vi.y,l[2]=As.z,l[6]=Eu.z,l[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,u=this.elements,d=r[0],h=r[4],m=r[8],p=r[12],_=r[1],v=r[5],g=r[9],b=r[13],A=r[2],U=r[6],S=r[10],M=r[14],P=r[3],z=r[7],R=r[11],L=r[15],w=l[0],O=l[4],E=l[8],C=l[12],G=l[1],B=l[5],k=l[9],q=l[13],ce=l[2],Q=l[6],j=l[10],W=l[14],ae=l[3],ge=l[7],re=l[11],Se=l[15];return u[0]=d*w+h*G+m*ce+p*ae,u[4]=d*O+h*B+m*Q+p*ge,u[8]=d*E+h*k+m*j+p*re,u[12]=d*C+h*q+m*W+p*Se,u[1]=_*w+v*G+g*ce+b*ae,u[5]=_*O+v*B+g*Q+b*ge,u[9]=_*E+v*k+g*j+b*re,u[13]=_*C+v*q+g*W+b*Se,u[2]=A*w+U*G+S*ce+M*ae,u[6]=A*O+U*B+S*Q+M*ge,u[10]=A*E+U*k+S*j+M*re,u[14]=A*C+U*q+S*W+M*Se,u[3]=P*w+z*G+R*ce+L*ae,u[7]=P*O+z*B+R*Q+L*ge,u[11]=P*E+z*k+R*j+L*re,u[15]=P*C+z*q+R*W+L*Se,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],u=t[12],d=t[1],h=t[5],m=t[9],p=t[13],_=t[2],v=t[6],g=t[10],b=t[14],A=t[3],U=t[7],S=t[11],M=t[15],P=m*b-p*g,z=h*b-p*v,R=h*g-m*v,L=d*b-p*_,w=d*g-m*_,O=d*v-h*_;return i*(U*P-S*z+M*R)-r*(A*P-S*L+M*w)+l*(A*z-U*L+M*O)-u*(A*R-U*w+S*O)}determinantAffine(){const t=this.elements,i=t[0],r=t[4],l=t[8],u=t[1],d=t[5],h=t[9],m=t[2],p=t[6],_=t[10];return i*(d*_-h*p)-r*(u*_-h*m)+l*(u*p-d*m)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],u=t[3],d=t[4],h=t[5],m=t[6],p=t[7],_=t[8],v=t[9],g=t[10],b=t[11],A=t[12],U=t[13],S=t[14],M=t[15],P=i*h-r*d,z=i*m-l*d,R=i*p-u*d,L=r*m-l*h,w=r*p-u*h,O=l*p-u*m,E=_*U-v*A,C=_*S-g*A,G=_*M-b*A,B=v*S-g*U,k=v*M-b*U,q=g*M-b*S,ce=P*q-z*k+R*B+L*G-w*C+O*E;if(ce===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Q=1/ce;return t[0]=(h*q-m*k+p*B)*Q,t[1]=(l*k-r*q-u*B)*Q,t[2]=(U*O-S*w+M*L)*Q,t[3]=(g*w-v*O-b*L)*Q,t[4]=(m*G-d*q-p*C)*Q,t[5]=(i*q-l*G+u*C)*Q,t[6]=(S*R-A*O-M*z)*Q,t[7]=(_*O-g*R+b*z)*Q,t[8]=(d*k-h*G+p*E)*Q,t[9]=(r*G-i*k-u*E)*Q,t[10]=(A*w-U*R+M*P)*Q,t[11]=(v*R-_*w-b*P)*Q,t[12]=(h*C-d*B-m*E)*Q,t[13]=(i*B-r*C+l*E)*Q,t[14]=(U*z-A*L-S*P)*Q,t[15]=(_*L-v*z+g*P)*Q,this}scale(t){const i=this.elements,r=t.x,l=t.y,u=t.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,d=t.x,h=t.y,m=t.z,p=u*d,_=u*h;return this.set(p*d+r,p*h-l*m,p*m+l*h,0,p*h+l*m,_*h+r,_*m-l*d,0,p*m-l*h,_*m+l*d,u*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,u,d){return this.set(1,r,u,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,p=u+u,_=d+d,v=h+h,g=u*p,b=u*_,A=u*v,U=d*_,S=d*v,M=h*v,P=m*p,z=m*_,R=m*v,L=r.x,w=r.y,O=r.z;return l[0]=(1-(U+M))*L,l[1]=(b+R)*L,l[2]=(A-z)*L,l[3]=0,l[4]=(b-R)*w,l[5]=(1-(g+M))*w,l[6]=(S+P)*w,l[7]=0,l[8]=(A+z)*O,l[9]=(S-P)*O,l[10]=(1-(g+U))*O,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return r.set(1,1,1),i.identity(),this;let d=mo.set(l[0],l[1],l[2]).length();const h=mo.set(l[4],l[5],l[6]).length(),m=mo.set(l[8],l[9],l[10]).length();u<0&&(d=-d),ki.copy(this);const p=1/d,_=1/h,v=1/m;return ki.elements[0]*=p,ki.elements[1]*=p,ki.elements[2]*=p,ki.elements[4]*=_,ki.elements[5]*=_,ki.elements[6]*=_,ki.elements[8]*=v,ki.elements[9]*=v,ki.elements[10]*=v,i.setFromRotationMatrix(ki),r.x=d,r.y=h,r.z=m,this}makePerspective(t,i,r,l,u,d,h=ga,m=!1){const p=this.elements,_=2*u/(i-t),v=2*u/(r-l),g=(i+t)/(i-t),b=(r+l)/(r-l);let A,U;if(m)A=u/(d-u),U=d*u/(d-u);else if(h===ga)A=-(d+u)/(d-u),U=-2*d*u/(d-u);else if(h===mf)A=-d/(d-u),U=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=b,p[13]=0,p[2]=0,p[6]=0,p[10]=A,p[14]=U,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,r,l,u,d,h=ga,m=!1){const p=this.elements,_=2/(i-t),v=2/(r-l),g=-(i+t)/(i-t),b=-(r+l)/(r-l);let A,U;if(m)A=1/(d-u),U=d/(d-u);else if(h===ga)A=-2/(d-u),U=-(d+u)/(d-u);else if(h===mf)A=-1/(d-u),U=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=v,p[9]=0,p[13]=b,p[2]=0,p[6]=0,p[10]=A,p[14]=U,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};vf.prototype.isMatrix4=!0;let on=vf;const mo=new he,ki=new on,j2=new he(0,0,0),q2=new he(1,1,1),As=new he,Eu=new he,vi=new he,i1=new on,a1=new Fo;class br{constructor(t=0,i=0,r=0,l=br.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,u=l[0],d=l[4],h=l[8],m=l[1],p=l[5],_=l[9],v=l[2],g=l[6],b=l[10];switch(i){case"XYZ":this._y=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,b),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,b),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Lt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,b),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(Lt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-_,b),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return i1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(i1,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return a1.setFromEuler(this),this.setFromQuaternion(a1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}br.DEFAULT_ORDER="XYZ";class AS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let W2=0;const s1=new he,go=new Fo,Ia=new on,Tu=new he,Pl=new he,Y2=new he,Z2=new Fo,r1=new he(1,0,0),o1=new he(0,1,0),l1=new he(0,0,1),c1={type:"added"},K2={type:"removed"},vo={type:"childadded",child:null},gp={type:"childremoved",child:null};class oi extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W2++}),this.uuid=$l(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const t=new he,i=new br,r=new Fo,l=new he(1,1,1);function u(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new _t}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=oi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new AS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return go.setFromAxisAngle(t,i),this.quaternion.multiply(go),this}rotateOnWorldAxis(t,i){return go.setFromAxisAngle(t,i),this.quaternion.premultiply(go),this}rotateX(t){return this.rotateOnAxis(r1,t)}rotateY(t){return this.rotateOnAxis(o1,t)}rotateZ(t){return this.rotateOnAxis(l1,t)}translateOnAxis(t,i){return s1.copy(t).applyQuaternion(this.quaternion),this.position.add(s1.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(r1,t)}translateY(t){return this.translateOnAxis(o1,t)}translateZ(t){return this.translateOnAxis(l1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ia.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Tu.copy(t):Tu.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ia.lookAt(Pl,Tu,this.up):Ia.lookAt(Tu,Pl,this.up),this.quaternion.setFromRotationMatrix(Ia),l&&(Ia.extractRotation(l.matrixWorld),go.setFromRotationMatrix(Ia),this.quaternion.premultiply(go.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(c1),vo.child=t,this.dispatchEvent(vo),vo.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(K2),gp.child=t,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ia.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ia.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ia),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(c1),vo.child=t,this.dispatchEvent(vo),vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pl,t,Y2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pl,Z2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,r=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*r-u[8]*l,u[13]+=r-u[1]*i-u[5]*r-u[9]*l,u[14]+=l-u[2]*i-u[6]*r-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,r)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const v=m[p];u(t.shapes,v)}else u(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(u(t.materials,this.material[m]));l.material=h}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(t.animations,m))}}if(i){const h=d(t.geometries),m=d(t.materials),p=d(t.textures),_=d(t.images),v=d(t.shapes),g=d(t.skeletons),b=d(t.animations),A=d(t.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),b.length>0&&(r.animations=b),A.length>0&&(r.nodes=A)}return r.object=l,r;function d(h){const m=[];for(const p in h){const _=h[p];delete _.metadata,m.push(_)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}oi.DEFAULT_UP=new he(0,1,0);oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Au extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q2={type:"move"};class vp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Au,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Au,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Au,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){d=!0;for(const U of t.hand.values()){const S=i.getJointPose(U,r),M=this._getHandJoint(p,U);S!==null&&(M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=S.radius),M.visible=S!==null}const _=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],g=_.position.distanceTo(v.position),b=.02,A=.005;p.inputState.pinching&&g>b+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&g<=b-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,r),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Q2)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new Au;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const RS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Ru={h:0,s:0,l:0};function _p(s,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?s+(t-s)*6*i:i<1/2?t:i<2/3?s+(t-s)*6*(2/3-i):s}class Vt{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=Ot.workingColorSpace){return this.r=t,this.g=i,this.b=r,Ot.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=Ot.workingColorSpace){if(t=B2(t,1),i=Lt(i,0,1),r=Lt(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,d=2*r-u;this.r=_p(d,u,t+1/3),this.g=_p(d,u,t),this.b=_p(d,u,t-1/3)}return Ot.colorSpaceToWorking(this,l),this}setStyle(t,i=Ni){function r(u){u!==void 0&&parseFloat(u)<1&&pt("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:pt("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ni){const r=RS[t.toLowerCase()];return r!==void 0?this.setHex(r,i):pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ja(t.r),this.g=ja(t.g),this.b=ja(t.b),this}copyLinearToSRGB(t){return this.r=Lo(t.r),this.g=Lo(t.g),this.b=Lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ni){return Ot.workingToColorSpace(Fn.copy(this),t),Math.round(Lt(Fn.r*255,0,255))*65536+Math.round(Lt(Fn.g*255,0,255))*256+Math.round(Lt(Fn.b*255,0,255))}getHexString(t=Ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ot.workingColorSpace){Ot.workingToColorSpace(Fn.copy(this),i);const r=Fn.r,l=Fn.g,u=Fn.b,d=Math.max(r,l,u),h=Math.min(r,l,u);let m,p;const _=(h+d)/2;if(h===d)m=0,p=0;else{const v=d-h;switch(p=_<=.5?v/(d+h):v/(2-d-h),d){case r:m=(l-u)/v+(l<u?6:0);break;case l:m=(u-r)/v+2;break;case u:m=(r-l)/v+4;break}m/=6}return t.h=m,t.s=p,t.l=_,t}getRGB(t,i=Ot.workingColorSpace){return Ot.workingToColorSpace(Fn.copy(this),i),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Ni){Ot.workingToColorSpace(Fn.copy(this),t);const i=Fn.r,r=Fn.g,l=Fn.b;return t!==Ni?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+i,Rs.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(Rs),t.getHSL(Ru);const r=fp(Rs.h,Ru.h,i),l=fp(Rs.s,Ru.s,i),u=fp(Rs.l,Ru.l,i);return this.setHSL(r,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Vt;Vt.NAMES=RS;class J2 extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Xi=new he,Ba=new he,xp=new he,Fa=new he,_o=new he,xo=new he,u1=new he,yp=new he,Sp=new he,Mp=new he,bp=new un,Ep=new un,Tp=new un;class Zi{constructor(t=new he,i=new he,r=new he){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Xi.subVectors(t,i),l.cross(Xi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,r,l,u){Xi.subVectors(l,i),Ba.subVectors(r,i),xp.subVectors(t,i);const d=Xi.dot(Xi),h=Xi.dot(Ba),m=Xi.dot(xp),p=Ba.dot(Ba),_=Ba.dot(xp),v=d*p-h*h;if(v===0)return u.set(0,0,0),null;const g=1/v,b=(p*m-h*_)*g,A=(d*_-h*m)*g;return u.set(1-b-A,A,b)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,Fa)===null?!1:Fa.x>=0&&Fa.y>=0&&Fa.x+Fa.y<=1}static getInterpolation(t,i,r,l,u,d,h,m){return this.getBarycoord(t,i,r,l,Fa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,Fa.x),m.addScaledVector(d,Fa.y),m.addScaledVector(h,Fa.z),m)}static getInterpolatedAttribute(t,i,r,l,u,d){return bp.setScalar(0),Ep.setScalar(0),Tp.setScalar(0),bp.fromBufferAttribute(t,i),Ep.fromBufferAttribute(t,r),Tp.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(bp,u.x),d.addScaledVector(Ep,u.y),d.addScaledVector(Tp,u.z),d}static isFrontFacing(t,i,r,l){return Xi.subVectors(r,i),Ba.subVectors(t,i),Xi.cross(Ba).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),Ba.subVectors(this.a,this.b),Xi.cross(Ba).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Zi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,u){return Zi.getInterpolation(t,this.a,this.b,this.c,i,r,l,u)}containsPoint(t){return Zi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,u=this.c;let d,h;_o.subVectors(l,r),xo.subVectors(u,r),yp.subVectors(t,r);const m=_o.dot(yp),p=xo.dot(yp);if(m<=0&&p<=0)return i.copy(r);Sp.subVectors(t,l);const _=_o.dot(Sp),v=xo.dot(Sp);if(_>=0&&v<=_)return i.copy(l);const g=m*v-_*p;if(g<=0&&m>=0&&_<=0)return d=m/(m-_),i.copy(r).addScaledVector(_o,d);Mp.subVectors(t,u);const b=_o.dot(Mp),A=xo.dot(Mp);if(A>=0&&b<=A)return i.copy(u);const U=b*p-m*A;if(U<=0&&p>=0&&A<=0)return h=p/(p-A),i.copy(r).addScaledVector(xo,h);const S=_*A-b*v;if(S<=0&&v-_>=0&&b-A>=0)return u1.subVectors(u,l),h=(v-_)/(v-_+(b-A)),i.copy(l).addScaledVector(u1,h);const M=1/(S+U+g);return d=U*M,h=g*M,i.copy(r).addScaledVector(_o,d).addScaledVector(xo,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Tr{constructor(t=new he(1/0,1/0,1/0),i=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(ji.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(ji.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=ji.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,ji):ji.fromBufferAttribute(u,d),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wu.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),wu.copy(r.boundingBox)),wu.applyMatrix4(t.matrixWorld),this.union(wu)}const l=t.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zl),Cu.subVectors(this.max,zl),yo.subVectors(t.a,zl),So.subVectors(t.b,zl),Mo.subVectors(t.c,zl),ws.subVectors(So,yo),Cs.subVectors(Mo,So),cr.subVectors(yo,Mo);let i=[0,-ws.z,ws.y,0,-Cs.z,Cs.y,0,-cr.z,cr.y,ws.z,0,-ws.x,Cs.z,0,-Cs.x,cr.z,0,-cr.x,-ws.y,ws.x,0,-Cs.y,Cs.x,0,-cr.y,cr.x,0];return!Ap(i,yo,So,Mo,Cu)||(i=[1,0,0,0,1,0,0,0,1],!Ap(i,yo,So,Mo,Cu))?!1:(Nu.crossVectors(ws,Cs),i=[Nu.x,Nu.y,Nu.z],Ap(i,yo,So,Mo,Cu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ha),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ha=[new he,new he,new he,new he,new he,new he,new he,new he],ji=new he,wu=new Tr,yo=new he,So=new he,Mo=new he,ws=new he,Cs=new he,cr=new he,zl=new he,Cu=new he,Nu=new he,ur=new he;function Ap(s,t,i,r,l){for(let u=0,d=s.length-3;u<=d;u+=3){ur.fromArray(s,u);const h=l.x*Math.abs(ur.x)+l.y*Math.abs(ur.y)+l.z*Math.abs(ur.z),m=t.dot(ur),p=i.dot(ur),_=r.dot(ur);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>h)return!1}return!0}const _n=new he,Du=new Ct;let $2=0;class Ji extends Er{constructor(t,i,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$2++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=Kx,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Du.fromBufferAttribute(this,i),Du.applyMatrix3(t),this.setXY(i,Du.x,Du.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix3(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix4(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.applyNormalMatrix(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)_n.fromBufferAttribute(this,i),_n.transformDirection(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=Ol(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=si(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Ol(i,this.array)),i}setX(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Ol(i,this.array)),i}setY(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Ol(i,this.array)),i}setZ(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Ol(i,this.array)),i}setW(t,i){return this.normalized&&(i=si(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array),l=si(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,u){return t*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array),l=si(l,this.array),u=si(u,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kx&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class wS extends Ji{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class CS extends Ji{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class Ui extends Ji{constructor(t,i,r){super(new Float32Array(t),i,r)}}const eA=new Tr,Il=new he,Rp=new he;class ec{constructor(t=new he,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):eA.setFromPoints(t).getCenter(r);let l=0;for(let u=0,d=t.length;u<d;u++)l=Math.max(l,r.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Il.subVectors(t,this.center);const i=Il.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Il,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Il.copy(t.center).add(Rp)),this.expandByPoint(Il.copy(t.center).sub(Rp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let tA=0;const Ci=new on,wp=new oi,bo=new he,_i=new Tr,Bl=new Tr,Rn=new he;class ya extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tA++}),this.uuid=$l(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(O2(t)?CS:wS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new _t().getNormalMatrix(t);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,i,r){return Ci.makeTranslation(t,i,r),this.applyMatrix4(Ci),this}scale(t,i,r){return Ci.makeScale(t,i,r),this.applyMatrix4(Ci),this}lookAt(t){return wp.lookAt(t),wp.updateMatrix(),this.applyMatrix4(wp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,u=t.length;l<u;l++){const d=t[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Ui(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];_i.setFromBufferAttribute(u),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ec);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(t){const r=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];Bl.setFromBufferAttribute(h),this.morphTargetsRelative?(Rn.addVectors(_i.min,Bl.min),_i.expandByPoint(Rn),Rn.addVectors(_i.max,Bl.max),_i.expandByPoint(Rn)):(_i.expandByPoint(Bl.min),_i.expandByPoint(Bl.max))}_i.getCenter(r);let l=0;for(let u=0,d=t.count;u<d;u++)Rn.fromBufferAttribute(t,u),l=Math.max(l,r.distanceToSquared(Rn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let p=0,_=h.count;p<_;p++)Rn.fromBufferAttribute(h,p),m&&(bo.fromBufferAttribute(t,p),Rn.add(bo)),l=Math.max(l,r.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new Ji(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const h=[],m=[];for(let E=0;E<r.count;E++)h[E]=new he,m[E]=new he;const p=new he,_=new he,v=new he,g=new Ct,b=new Ct,A=new Ct,U=new he,S=new he;function M(E,C,G){p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),v.fromBufferAttribute(r,G),g.fromBufferAttribute(u,E),b.fromBufferAttribute(u,C),A.fromBufferAttribute(u,G),_.sub(p),v.sub(p),b.sub(g),A.sub(g);const B=1/(b.x*A.y-A.x*b.y);isFinite(B)&&(U.copy(_).multiplyScalar(A.y).addScaledVector(v,-b.y).multiplyScalar(B),S.copy(v).multiplyScalar(b.x).addScaledVector(_,-A.x).multiplyScalar(B),h[E].add(U),h[C].add(U),h[G].add(U),m[E].add(S),m[C].add(S),m[G].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let E=0,C=P.length;E<C;++E){const G=P[E],B=G.start,k=G.count;for(let q=B,ce=B+k;q<ce;q+=3)M(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const z=new he,R=new he,L=new he,w=new he;function O(E){L.fromBufferAttribute(l,E),w.copy(L);const C=h[E];z.copy(C),z.sub(L.multiplyScalar(L.dot(C))).normalize(),R.crossVectors(w,C);const B=R.dot(m[E])<0?-1:1;d.setXYZW(E,z.x,z.y,z.z,B)}for(let E=0,C=P.length;E<C;++E){const G=P[E],B=G.start,k=G.count;for(let q=B,ce=B+k;q<ce;q+=3)O(t.getX(q+0)),O(t.getX(q+1)),O(t.getX(q+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Ji(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let g=0,b=r.count;g<b;g++)r.setXYZ(g,0,0,0);const l=new he,u=new he,d=new he,h=new he,m=new he,p=new he,_=new he,v=new he;if(t)for(let g=0,b=t.count;g<b;g+=3){const A=t.getX(g+0),U=t.getX(g+1),S=t.getX(g+2);l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,S),_.subVectors(d,u),v.subVectors(l,u),_.cross(v),h.fromBufferAttribute(r,A),m.fromBufferAttribute(r,U),p.fromBufferAttribute(r,S),h.add(_),m.add(_),p.add(_),r.setXYZ(A,h.x,h.y,h.z),r.setXYZ(U,m.x,m.y,m.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let g=0,b=i.count;g<b;g+=3)l.fromBufferAttribute(i,g+0),u.fromBufferAttribute(i,g+1),d.fromBufferAttribute(i,g+2),_.subVectors(d,u),v.subVectors(l,u),_.cross(v),r.setXYZ(g+0,_.x,_.y,_.z),r.setXYZ(g+1,_.x,_.y,_.z),r.setXYZ(g+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Rn.fromBufferAttribute(t,i),Rn.normalize(),t.setXYZ(i,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(h,m){const p=h.array,_=h.itemSize,v=h.normalized,g=new p.constructor(m.length*_);let b=0,A=0;for(let U=0,S=m.length;U<S;U++){h.isInterleavedBufferAttribute?b=m[U]*h.data.stride+h.offset:b=m[U]*_;for(let M=0;M<_;M++)g[A++]=p[b++]}return new Ji(g,_,v)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ya,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=t(m,r);i.setAttribute(h,p)}const u=this.morphAttributes;for(const h in u){const m=[],p=u[h];for(let _=0,v=p.length;_<v;_++){const g=p[_],b=t(g,r);m.push(b)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let v=0,g=p.length;v<g;v++){const b=p[v];_.push(b.toJSON(t.data))}_.length>0&&(l[m]=_,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const u=t.morphAttributes;for(const p in u){const _=[],v=u[p];for(let g=0,b=v.length;g<b;g++)_.push(v[g].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let p=0,_=d.length;p<_;p++){const v=d[p];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let nA=0;class Mf extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nA++}),this.uuid=$l(),this.name="",this.type="Material",this.blending=Do,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=am,this.blendDst=sm,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){pt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){pt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Do&&(r.blending=this.blending),this.side!==zs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==am&&(r.blendSrc=this.blendSrc),this.blendDst!==sm&&(r.blendDst=this.blendDst),this.blendEquation!==pr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zx&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ho&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ho&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ho&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(t.textures),d=l(t.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ct().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ga=new he,Cp=new he,Uu=new he,Ns=new he,Np=new he,Lu=new he,Dp=new he;class iA{constructor(t=new he,i=new he(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ga)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ga.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ga.copy(this.origin).addScaledVector(this.direction,i),Ga.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){Cp.copy(t).add(i).multiplyScalar(.5),Uu.copy(i).sub(t).normalize(),Ns.copy(this.origin).sub(Cp);const u=t.distanceTo(i)*.5,d=-this.direction.dot(Uu),h=Ns.dot(this.direction),m=-Ns.dot(Uu),p=Ns.lengthSq(),_=Math.abs(1-d*d);let v,g,b,A;if(_>0)if(v=d*m-h,g=d*h-m,A=u*_,v>=0)if(g>=-A)if(g<=A){const U=1/_;v*=U,g*=U,b=v*(v+d*g+2*h)+g*(d*v+g+2*m)+p}else g=u,v=Math.max(0,-(d*g+h)),b=-v*v+g*(g+2*m)+p;else g=-u,v=Math.max(0,-(d*g+h)),b=-v*v+g*(g+2*m)+p;else g<=-A?(v=Math.max(0,-(-d*u+h)),g=v>0?-u:Math.min(Math.max(-u,-m),u),b=-v*v+g*(g+2*m)+p):g<=A?(v=0,g=Math.min(Math.max(-u,-m),u),b=g*(g+2*m)+p):(v=Math.max(0,-(d*u+h)),g=v>0?u:Math.min(Math.max(-u,-m),u),b=-v*v+g*(g+2*m)+p);else g=d>0?-u:u,v=Math.max(0,-(d*g+h)),b=-v*v+g*(g+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Cp).addScaledVector(Uu,g),b}intersectSphere(t,i){Ga.subVectors(t.center,this.origin);const r=Ga.dot(this.direction),l=Ga.dot(Ga)-r*r,u=t.radius*t.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,u,d,h,m;const p=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,g=this.origin;return p>=0?(r=(t.min.x-g.x)*p,l=(t.max.x-g.x)*p):(r=(t.max.x-g.x)*p,l=(t.min.x-g.x)*p),_>=0?(u=(t.min.y-g.y)*_,d=(t.max.y-g.y)*_):(u=(t.max.y-g.y)*_,d=(t.min.y-g.y)*_),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),v>=0?(h=(t.min.z-g.z)*v,m=(t.max.z-g.z)*v):(h=(t.max.z-g.z)*v,m=(t.min.z-g.z)*v),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,Ga)!==null}intersectTriangle(t,i,r,l,u){Np.subVectors(i,t),Lu.subVectors(r,t),Dp.crossVectors(Np,Lu);let d=this.direction.dot(Dp),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Ns.subVectors(this.origin,t);const m=h*this.direction.dot(Lu.crossVectors(Ns,Lu));if(m<0)return null;const p=h*this.direction.dot(Np.cross(Ns));if(p<0||m+p>d)return null;const _=-h*Ns.dot(Dp);return _<0?null:this.at(_/d,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class NS extends Mf{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=cS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const f1=new on,fr=new iA,Ou=new ec,d1=new he,Pu=new he,zu=new he,Iu=new he,Up=new he,Bu=new he,h1=new he,Fu=new he;class $i extends oi{constructor(t=new ya,i=new NS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(u&&h){Bu.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const _=h[m],v=u[m];_!==0&&(Up.fromBufferAttribute(v,t),d?Bu.addScaledVector(Up,_):Bu.addScaledVector(Up.sub(i),_))}i.add(Bu)}return i}raycast(t,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ou.copy(r.boundingSphere),Ou.applyMatrix4(u),fr.copy(t.ray).recast(t.near),!(Ou.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ou,d1)===null||fr.origin.distanceToSquared(d1)>(t.far-t.near)**2))&&(f1.copy(u).invert(),fr.copy(t.ray).applyMatrix4(f1),!(r.boundingBox!==null&&fr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,fr)))}_computeIntersections(t,i,r){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,p=u.attributes.uv,_=u.attributes.uv1,v=u.attributes.normal,g=u.groups,b=u.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,U=g.length;A<U;A++){const S=g[A],M=d[S.materialIndex],P=Math.max(S.start,b.start),z=Math.min(h.count,Math.min(S.start+S.count,b.start+b.count));for(let R=P,L=z;R<L;R+=3){const w=h.getX(R),O=h.getX(R+1),E=h.getX(R+2);l=Hu(this,M,t,r,p,_,v,w,O,E),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),U=Math.min(h.count,b.start+b.count);for(let S=A,M=U;S<M;S+=3){const P=h.getX(S),z=h.getX(S+1),R=h.getX(S+2);l=Hu(this,d,t,r,p,_,v,P,z,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let A=0,U=g.length;A<U;A++){const S=g[A],M=d[S.materialIndex],P=Math.max(S.start,b.start),z=Math.min(m.count,Math.min(S.start+S.count,b.start+b.count));for(let R=P,L=z;R<L;R+=3){const w=R,O=R+1,E=R+2;l=Hu(this,M,t,r,p,_,v,w,O,E),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const A=Math.max(0,b.start),U=Math.min(m.count,b.start+b.count);for(let S=A,M=U;S<M;S+=3){const P=S,z=S+1,R=S+2;l=Hu(this,d,t,r,p,_,v,P,z,R),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function aA(s,t,i,r,l,u,d,h){let m;if(t.side===ri?m=r.intersectTriangle(d,u,l,!0,h):m=r.intersectTriangle(l,u,d,t.side===zs,h),m===null)return null;Fu.copy(h),Fu.applyMatrix4(s.matrixWorld);const p=i.ray.origin.distanceTo(Fu);return p<i.near||p>i.far?null:{distance:p,point:Fu.clone(),object:s}}function Hu(s,t,i,r,l,u,d,h,m,p){s.getVertexPosition(h,Pu),s.getVertexPosition(m,zu),s.getVertexPosition(p,Iu);const _=aA(s,t,i,r,Pu,zu,Iu,h1);if(_){const v=new he;Zi.getBarycoord(h1,Pu,zu,Iu,v),l&&(_.uv=Zi.getInterpolatedAttribute(l,h,m,p,v,new Ct)),u&&(_.uv1=Zi.getInterpolatedAttribute(u,h,m,p,v,new Ct)),d&&(_.normal=Zi.getInterpolatedAttribute(d,h,m,p,v,new he),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const g={a:h,b:m,c:p,normal:new he,materialIndex:0};Zi.getNormal(Pu,zu,Iu,g.normal),_.face=g,_.barycoord=v}return _}class DS extends Gn{constructor(t=null,i=1,r=1,l,u,d,h,m,p=Pn,_=Pn,v,g){super(null,d,h,m,p,_,l,u,v,g),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class p1 extends Ji{constructor(t,i,r,l=1){super(t,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Eo=new on,m1=new on,Gu=[],g1=new Tr,sA=new on,Fl=new $i,Hl=new ec;class v1 extends $i{constructor(t,i,r){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new p1(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,sA)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Tr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,Eo),g1.copy(t.boundingBox).applyMatrix4(Eo),this.boundingBox.union(g1)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ec),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,Eo),Hl.copy(t.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(Hl)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=r.length+1,d=t*u+1;for(let h=0;h<r.length;h++)r[h]=l[d+h]}raycast(t,i){const r=this.matrixWorld,l=this.count;if(Fl.geometry=this.geometry,Fl.material=this.material,Fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hl.copy(this.boundingSphere),Hl.applyMatrix4(r),t.ray.intersectsSphere(Hl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,Eo),m1.multiplyMatrices(r,Eo),Fl.matrixWorld=m1,Fl.raycast(t,Gu);for(let d=0,h=Gu.length;d<h;d++){const m=Gu[d];m.instanceId=u,m.object=this,i.push(m)}Gu.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new p1(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new DS(new Float32Array(l*this.count),l,this.count,l0,Ki));const u=this.morphTexture.source.data.data;let d=0;for(let p=0;p<r.length;p++)d+=r[p];const h=this.geometry.morphTargetsRelative?1:1-d,m=l*t;return u[m]=h,u.set(r,m+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Lp=new he,rA=new he,oA=new _t;class hr{constructor(t=new he(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=Lp.subVectors(r,i).cross(rA.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,r=!0){const l=t.delta(Lp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/u;return r===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||oA.getNormalMatrix(t),l=this.coplanarPoint(Lp).applyMatrix4(t),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dr=new ec,lA=new Ct(.5,.5),Vu=new he;class US{constructor(t=new hr,i=new hr,r=new hr,l=new hr,u=new hr,d=new hr){this.planes=[t,i,r,l,u,d]}set(t,i,r,l,u,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=ga,r=!1){const l=this.planes,u=t.elements,d=u[0],h=u[1],m=u[2],p=u[3],_=u[4],v=u[5],g=u[6],b=u[7],A=u[8],U=u[9],S=u[10],M=u[11],P=u[12],z=u[13],R=u[14],L=u[15];if(l[0].setComponents(p-d,b-_,M-A,L-P).normalize(),l[1].setComponents(p+d,b+_,M+A,L+P).normalize(),l[2].setComponents(p+h,b+v,M+U,L+z).normalize(),l[3].setComponents(p-h,b-v,M-U,L-z).normalize(),r)l[4].setComponents(m,g,S,R).normalize(),l[5].setComponents(p-m,b-g,M-S,L-R).normalize();else if(l[4].setComponents(p-m,b-g,M-S,L-R).normalize(),i===ga)l[5].setComponents(p+m,b+g,M+S,L+R).normalize();else if(i===mf)l[5].setComponents(m,g,S,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),dr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);const i=lA.distanceTo(t.center);return dr.radius=.7071067811865476+i,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Vu.x=l.normal.x>0?t.max.x:t.min.x,Vu.y=l.normal.y>0?t.max.y:t.min.y,Vu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Vu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class LS extends Gn{constructor(t=[],i=Sr,r,l,u,d,h,m,p,_){super(t,i,r,l,u,d,h,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cA extends Gn{constructor(t,i,r,l,u,d,h,m,p){super(t,i,r,l,u,d,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Io extends Gn{constructor(t,i,r=xa,l,u,d,h=Pn,m=Pn,p,_=Wa,v=1){if(_!==Wa&&_!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:t,height:i,depth:v};super(g,l,u,d,h,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new p0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class uA extends Io{constructor(t,i=xa,r=Sr,l,u,d=Pn,h=Pn,m,p=Wa){const _={width:t,height:t,depth:1},v=[_,_,_,_,_,_];super(t,t,i,r,l,u,d,h,m,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class OS extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tc extends ya{constructor(t=1,i=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],p=[],_=[],v=[];let g=0,b=0;A("z","y","x",-1,-1,r,i,t,d,u,0),A("z","y","x",1,-1,r,i,-t,d,u,1),A("x","z","y",1,1,t,r,i,l,d,2),A("x","z","y",1,-1,t,r,-i,l,d,3),A("x","y","z",1,-1,t,i,r,l,u,4),A("x","y","z",-1,-1,t,i,-r,l,u,5),this.setIndex(m),this.setAttribute("position",new Ui(p,3)),this.setAttribute("normal",new Ui(_,3)),this.setAttribute("uv",new Ui(v,2));function A(U,S,M,P,z,R,L,w,O,E,C){const G=R/O,B=L/E,k=R/2,q=L/2,ce=w/2,Q=O+1,j=E+1;let W=0,ae=0;const ge=new he;for(let re=0;re<j;re++){const Se=re*B-q;for(let Te=0;Te<Q;Te++){const nt=Te*G-k;ge[U]=nt*P,ge[S]=Se*z,ge[M]=ce,p.push(ge.x,ge.y,ge.z),ge[U]=0,ge[S]=0,ge[M]=w>0?1:-1,_.push(ge.x,ge.y,ge.z),v.push(Te/O),v.push(1-re/E),W+=1}}for(let re=0;re<E;re++)for(let Se=0;Se<O;Se++){const Te=g+Se+Q*re,nt=g+Se+Q*(re+1),H=g+(Se+1)+Q*(re+1),fe=g+(Se+1)+Q*re;m.push(Te,nt,fe),m.push(nt,H,fe),ae+=6}h.addGroup(b,ae,C),b+=ae,g+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class m0 extends ya{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],i=12,r=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:l},i=Math.floor(i),l=Lt(l,0,Math.PI*2);const u=[],d=[],h=[],m=[],p=[],_=1/i,v=new he,g=new Ct,b=new he,A=new he,U=new he;let S=0,M=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:S=t[P+1].x-t[P].x,M=t[P+1].y-t[P].y,b.x=M*1,b.y=-S,b.z=M*0,U.copy(b),b.normalize(),m.push(b.x,b.y,b.z);break;case t.length-1:m.push(U.x,U.y,U.z);break;default:S=t[P+1].x-t[P].x,M=t[P+1].y-t[P].y,b.x=M*1,b.y=-S,b.z=M*0,A.copy(b),b.x+=U.x,b.y+=U.y,b.z+=U.z,b.normalize(),m.push(b.x,b.y,b.z),U.copy(A)}for(let P=0;P<=i;P++){const z=r+P*_*l,R=Math.sin(z),L=Math.cos(z);for(let w=0;w<=t.length-1;w++){v.x=t[w].x*R,v.y=t[w].y,v.z=t[w].x*L,d.push(v.x,v.y,v.z),g.x=P/i,g.y=w/(t.length-1),h.push(g.x,g.y);const O=m[3*w+0]*R,E=m[3*w+1],C=m[3*w+0]*L;p.push(O,E,C)}}for(let P=0;P<i;P++)for(let z=0;z<t.length-1;z++){const R=z+P*t.length,L=R,w=R+t.length,O=R+t.length+1,E=R+1;u.push(L,w,E),u.push(O,E,w)}this.setIndex(u),this.setAttribute("position",new Ui(d,3)),this.setAttribute("uv",new Ui(h,2)),this.setAttribute("normal",new Ui(p,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new m0(t.points,t.segments,t.phiStart,t.phiLength)}}class nc extends ya{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const u=t/2,d=i/2,h=Math.floor(r),m=Math.floor(l),p=h+1,_=m+1,v=t/h,g=i/m,b=[],A=[],U=[],S=[];for(let M=0;M<_;M++){const P=M*g-d;for(let z=0;z<p;z++){const R=z*v-u;A.push(R,-P,0),U.push(0,0,1),S.push(z/h),S.push(1-M/m)}}for(let M=0;M<m;M++)for(let P=0;P<h;P++){const z=P+p*M,R=P+p*(M+1),L=P+1+p*(M+1),w=P+1+p*M;b.push(z,R,w),b.push(R,L,w)}this.setIndex(b),this.setAttribute("position",new Ui(A,3)),this.setAttribute("normal",new Ui(U,3)),this.setAttribute("uv",new Ui(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.width,t.height,t.widthSegments,t.heightSegments)}}function Bo(s){const t={};for(const i in s){t[i]={};for(const r in s[i]){const l=s[i][r];if(_1(l))l.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone();else if(Array.isArray(l))if(_1(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();t[i][r]=u}else t[i][r]=l.slice();else t[i][r]=l}}return t}function Wn(s){const t={};for(let i=0;i<s.length;i++){const r=Bo(s[i]);for(const l in r)t[l]=r[l]}return t}function _1(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function fA(s){const t=[];for(let i=0;i<s.length;i++)t.push(s[i].clone());return t}function PS(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ot.workingColorSpace}const dA={clone:Bo,merge:Wn};var hA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends Mf{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hA,this.fragmentShader=pA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bo(t.uniforms),this.uniformsGroups=fA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const r in t.uniforms){const l=t.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new Vt().setHex(l.value);break;case"v2":this.uniforms[r].value=new Ct().fromArray(l.value);break;case"v3":this.uniforms[r].value=new he().fromArray(l.value);break;case"v4":this.uniforms[r].value=new un().fromArray(l.value);break;case"m3":this.uniforms[r].value=new _t().fromArray(l.value);break;case"m4":this.uniforms[r].value=new on().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class mA extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gA extends Mf{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vA extends Mf{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ku=new he,Xu=new Fo,da=new he;class zS extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=ga,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ku,Xu,da),da.x===1&&da.y===1&&da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ku,Xu,da.set(1,1,1)).invert()}updateWorldMatrix(t,i,r=!1){super.updateWorldMatrix(t,i,r),this.matrixWorld.decompose(ku,Xu,da),da.x===1&&da.y===1&&da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ku,Xu,da.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new he,x1=new Ct,y1=new Ct;class Wi extends zS{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=jm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(up*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jm*2*Math.atan(Math.tan(up*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,i){return this.getViewBounds(t,x1,y1),i.subVectors(y1,x1)}setViewOffset(t,i,r,l,u,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(up*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*r/p,l*=d.width/m,r*=d.height/p}const h=this.filmOffset;h!==0&&(u+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class g0 extends zS{constructor(t=-1,i=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-t,d=r+t,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,d=u+p*this.view.width,h-=_*this.view.offsetY,m=h-_*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const To=-90,Ao=1;class _A extends oi{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Wi(To,Ao,t,i);l.layers=this.layers,this.add(l);const u=new Wi(To,Ao,t,i);u.layers=this.layers,this.add(u);const d=new Wi(To,Ao,t,i);d.layers=this.layers,this.add(d);const h=new Wi(To,Ao,t,i);h.layers=this.layers,this.add(h);const m=new Wi(To,Ao,t,i);m.layers=this.layers,this.add(m);const p=new Wi(To,Ao,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,u,d,h,m]=i;for(const p of i)this.remove(p);if(t===ga)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===mf)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,p,_]=this.children,v=t.getRenderTarget(),g=t.getActiveCubeFace(),b=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const U=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(r,0,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(r,1,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(r,2,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(r,3,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(r,4,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),r.texture.generateMipmaps=U,t.setRenderTarget(r,5,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(v,g,b),t.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class xA extends Wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const S0=class S0{constructor(t,i,r,l){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,l)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,l){const u=this.elements;return u[0]=t,u[2]=i,u[1]=r,u[3]=l,this}};S0.prototype.isMatrix2=!0;let S1=S0;function M1(s,t,i,r){const l=yA(r);switch(i){case MS:return s*t;case l0:return s*t/l.components*l.byteLength;case c0:return s*t/l.components*l.byteLength;case Mr:return s*t*2/l.components*l.byteLength;case u0:return s*t*2/l.components*l.byteLength;case bS:return s*t*3/l.components*l.byteLength;case Qi:return s*t*4/l.components*l.byteLength;case f0:return s*t*4/l.components*l.byteLength;case Qu:case Ju:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $u:case ef:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gm:case _m:return Math.max(s,16)*Math.max(t,8)/4;case mm:case vm:return Math.max(s,8)*Math.max(t,8)/2;case xm:case ym:case Mm:case bm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sm:case ff:case Em:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tm:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Am:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Rm:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wm:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Cm:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Nm:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Dm:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Um:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Lm:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Om:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pm:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zm:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Im:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bm:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Fm:case Hm:case Gm:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vm:case km:return Math.ceil(s/4)*Math.ceil(t/4)*8;case df:case Xm:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yA(s){switch(s){case Di:case _S:return{byteLength:1,components:1};case Ql:case xS:case qa:return{byteLength:2,components:1};case r0:case o0:return{byteLength:2,components:4};case xa:case s0:case Ki:return{byteLength:4,components:1};case yS:case SS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:a0}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=a0);function IS(){let s=null,t=!1,i=null,r=null;function l(u,d){i(u,d),r=s.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&s!==null&&(r=s.requestAnimationFrame(l),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){s=u}}}function SA(s){const t=new WeakMap;function i(h,m){const p=h.array,_=h.usage,v=p.byteLength,g=s.createBuffer();s.bindBuffer(m,g),s.bufferData(m,p,_),h.onUploadCallback();let b;if(p instanceof Float32Array)b=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)b=s.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?b=s.HALF_FLOAT:b=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)b=s.SHORT;else if(p instanceof Uint32Array)b=s.UNSIGNED_INT;else if(p instanceof Int32Array)b=s.INT;else if(p instanceof Int8Array)b=s.BYTE;else if(p instanceof Uint8Array)b=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)b=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:b,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,m,p){const _=m.array,v=m.updateRanges;if(s.bindBuffer(p,h),v.length===0)s.bufferSubData(p,0,_);else{v.sort((b,A)=>b.start-A.start);let g=0;for(let b=1;b<v.length;b++){const A=v[g],U=v[b];U.start<=A.start+A.count+1?A.count=Math.max(A.count,U.start+U.count-A.start):(++g,v[g]=U)}v.length=g+1;for(let b=0,A=v.length;b<A;b++){const U=v[b];s.bufferSubData(p,U.start*_.BYTES_PER_ELEMENT,_,U.start,U.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(s.deleteBuffer(m.buffer),t.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,i(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:l,remove:u,update:d}}var MA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bA=`#ifdef USE_ALPHAHASH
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
#endif`,EA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,RA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wA=`#ifdef USE_AOMAP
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
#endif`,CA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NA=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,DA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,UA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,PA=`#ifdef USE_IRIDESCENCE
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
#endif`,zA=`#ifdef USE_BUMPMAP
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
#endif`,IA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,VA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jA=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,qA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,WA=`vec3 transformedNormal = objectNormal;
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
#endif`,YA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JA="gl_FragColor = linearToOutputTexel( gl_FragColor );",$A=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,t3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,n3=`#ifdef USE_ENVMAP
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
#endif`,i3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c3=`#ifdef USE_GRADIENTMAP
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
}`,u3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h3=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,p3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,m3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,y3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,S3=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,b3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E3=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,T3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U3=`#if defined( USE_POINTS_UV )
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
#endif`,L3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B3=`#ifdef USE_MORPHTARGETS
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
#endif`,F3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j3=`#ifdef USE_NORMALMAP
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
#endif`,q3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,J3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,oR=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,lR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cR=`#ifdef USE_SKINNING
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
#endif`,uR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fR=`#ifdef USE_SKINNING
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
#endif`,dR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gR=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vR=`#ifdef USE_TRANSMISSION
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
#endif`,_R=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bR=`uniform sampler2D t2D;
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
}`,ER=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TR=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wR=`#include <common>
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
}`,CR=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,NR=`#define DISTANCE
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
}`,DR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,UR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OR=`uniform float scale;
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
}`,PR=`uniform vec3 diffuse;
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
}`,zR=`#include <common>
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
}`,IR=`uniform vec3 diffuse;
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
}`,BR=`#define LAMBERT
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
}`,FR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,HR=`#define MATCAP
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
}`,GR=`#define MATCAP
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
}`,VR=`#define NORMAL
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
}`,kR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,XR=`#define PHONG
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
}`,jR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,qR=`#define STANDARD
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
}`,WR=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,YR=`#define TOON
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
}`,ZR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,KR=`uniform float size;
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
}`,QR=`uniform vec3 diffuse;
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
}`,JR=`#include <common>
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
}`,$R=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ew=`uniform float rotation;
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
}`,tw=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:MA,alphahash_pars_fragment:bA,alphamap_fragment:EA,alphamap_pars_fragment:TA,alphatest_fragment:AA,alphatest_pars_fragment:RA,aomap_fragment:wA,aomap_pars_fragment:CA,batching_pars_vertex:NA,batching_vertex:DA,begin_vertex:UA,beginnormal_vertex:LA,bsdfs:OA,iridescence_fragment:PA,bumpmap_pars_fragment:zA,clipping_planes_fragment:IA,clipping_planes_pars_fragment:BA,clipping_planes_pars_vertex:FA,clipping_planes_vertex:HA,color_fragment:GA,color_pars_fragment:VA,color_pars_vertex:kA,color_vertex:XA,common:jA,cube_uv_reflection_fragment:qA,defaultnormal_vertex:WA,displacementmap_pars_vertex:YA,displacementmap_vertex:ZA,emissivemap_fragment:KA,emissivemap_pars_fragment:QA,colorspace_fragment:JA,colorspace_pars_fragment:$A,envmap_fragment:e3,envmap_common_pars_fragment:t3,envmap_pars_fragment:n3,envmap_pars_vertex:i3,envmap_physical_pars_fragment:p3,envmap_vertex:a3,fog_vertex:s3,fog_pars_vertex:r3,fog_fragment:o3,fog_pars_fragment:l3,gradientmap_pars_fragment:c3,lightmap_pars_fragment:u3,lights_lambert_fragment:f3,lights_lambert_pars_fragment:d3,lights_pars_begin:h3,lights_toon_fragment:m3,lights_toon_pars_fragment:g3,lights_phong_fragment:v3,lights_phong_pars_fragment:_3,lights_physical_fragment:x3,lights_physical_pars_fragment:y3,lights_fragment_begin:S3,lights_fragment_maps:M3,lights_fragment_end:b3,lightprobes_pars_fragment:E3,logdepthbuf_fragment:T3,logdepthbuf_pars_fragment:A3,logdepthbuf_pars_vertex:R3,logdepthbuf_vertex:w3,map_fragment:C3,map_pars_fragment:N3,map_particle_fragment:D3,map_particle_pars_fragment:U3,metalnessmap_fragment:L3,metalnessmap_pars_fragment:O3,morphinstance_vertex:P3,morphcolor_vertex:z3,morphnormal_vertex:I3,morphtarget_pars_vertex:B3,morphtarget_vertex:F3,normal_fragment_begin:H3,normal_fragment_maps:G3,normal_pars_fragment:V3,normal_pars_vertex:k3,normal_vertex:X3,normalmap_pars_fragment:j3,clearcoat_normal_fragment_begin:q3,clearcoat_normal_fragment_maps:W3,clearcoat_pars_fragment:Y3,iridescence_pars_fragment:Z3,opaque_fragment:K3,packing:Q3,premultiplied_alpha_fragment:J3,project_vertex:$3,dithering_fragment:eR,dithering_pars_fragment:tR,roughnessmap_fragment:nR,roughnessmap_pars_fragment:iR,shadowmap_pars_fragment:aR,shadowmap_pars_vertex:sR,shadowmap_vertex:rR,shadowmask_pars_fragment:oR,skinbase_vertex:lR,skinning_pars_vertex:cR,skinning_vertex:uR,skinnormal_vertex:fR,specularmap_fragment:dR,specularmap_pars_fragment:hR,tonemapping_fragment:pR,tonemapping_pars_fragment:mR,transmission_fragment:gR,transmission_pars_fragment:vR,uv_pars_fragment:_R,uv_pars_vertex:xR,uv_vertex:yR,worldpos_vertex:SR,background_vert:MR,background_frag:bR,backgroundCube_vert:ER,backgroundCube_frag:TR,cube_vert:AR,cube_frag:RR,depth_vert:wR,depth_frag:CR,distance_vert:NR,distance_frag:DR,equirect_vert:UR,equirect_frag:LR,linedashed_vert:OR,linedashed_frag:PR,meshbasic_vert:zR,meshbasic_frag:IR,meshlambert_vert:BR,meshlambert_frag:FR,meshmatcap_vert:HR,meshmatcap_frag:GR,meshnormal_vert:VR,meshnormal_frag:kR,meshphong_vert:XR,meshphong_frag:jR,meshphysical_vert:qR,meshphysical_frag:WR,meshtoon_vert:YR,meshtoon_frag:ZR,points_vert:KR,points_frag:QR,shadow_vert:JR,shadow_frag:$R,sprite_vert:ew,sprite_frag:tw},ke={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new he},probesMax:{value:new he},probesResolution:{value:new he}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},ma={basic:{uniforms:Wn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Wn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Wn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Wn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Wn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Wn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Wn([ke.points,ke.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Wn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Wn([ke.common,ke.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Wn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Wn([ke.sprite,ke.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Wn([ke.common,ke.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Wn([ke.lights,ke.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};ma.physical={uniforms:Wn([ma.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const ju={r:0,b:0,g:0},nw=new on,BS=new _t;BS.set(-1,0,0,0,1,0,0,0,1);function iw(s,t,i,r,l,u){const d=new Vt(0);let h=l===!0?0:1,m,p,_=null,v=0,g=null;function b(P){let z=P.isScene===!0?P.background:null;if(z&&z.isTexture){const R=P.backgroundBlurriness>0;z=t.get(z,R)}return z}function A(P){let z=!1;const R=b(P);R===null?S(d,h):R&&R.isColor&&(S(R,1),z=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,u):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(s.autoClear||z)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function U(P,z){const R=b(z);R&&(R.isCubeTexture||R.mapping===Sf)?(p===void 0&&(p=new $i(new tc(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Bo(ma.backgroundCube.uniforms),vertexShader:ma.backgroundCube.vertexShader,fragmentShader:ma.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,w,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=R,p.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(nw.makeRotationFromEuler(z.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(BS),p.material.toneMapped=Ot.getTransfer(R.colorSpace)!==Zt,(_!==R||v!==R.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,_=R,v=R.version,g=s.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):R&&R.isTexture&&(m===void 0&&(m=new $i(new nc(2,2),new Li({name:"BackgroundMaterial",uniforms:Bo(ma.background.uniforms),vertexShader:ma.background.vertexShader,fragmentShader:ma.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=R,m.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,m.material.toneMapped=Ot.getTransfer(R.colorSpace)!==Zt,R.matrixAutoUpdate===!0&&R.updateMatrix(),m.material.uniforms.uvTransform.value.copy(R.matrix),(_!==R||v!==R.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,_=R,v=R.version,g=s.toneMapping),m.layers.enableAll(),P.unshift(m,m.geometry,m.material,0,0,null))}function S(P,z){P.getRGB(ju,PS(s)),i.buffers.color.setClear(ju.r,ju.g,ju.b,z,u)}function M(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,z=1){d.set(P),h=z,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(P){h=P,S(d,h)},render:A,addToRenderList:U,dispose:M}}function aw(s,t){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},l=g(null);let u=l,d=!1;function h(B,k,q,ce,Q){let j=!1;const W=v(B,ce,q,k);u!==W&&(u=W,p(u.object)),j=b(B,ce,q,Q),j&&A(B,ce,q,Q),Q!==null&&t.update(Q,s.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,R(B,k,q,ce),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function m(){return s.createVertexArray()}function p(B){return s.bindVertexArray(B)}function _(B){return s.deleteVertexArray(B)}function v(B,k,q,ce){const Q=ce.wireframe===!0;let j=r[k.id];j===void 0&&(j={},r[k.id]=j);const W=B.isInstancedMesh===!0?B.id:0;let ae=j[W];ae===void 0&&(ae={},j[W]=ae);let ge=ae[q.id];ge===void 0&&(ge={},ae[q.id]=ge);let re=ge[Q];return re===void 0&&(re=g(m()),ge[Q]=re),re}function g(B){const k=[],q=[],ce=[];for(let Q=0;Q<i;Q++)k[Q]=0,q[Q]=0,ce[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:ce,object:B,attributes:{},index:null}}function b(B,k,q,ce){const Q=u.attributes,j=k.attributes;let W=0;const ae=q.getAttributes();for(const ge in ae)if(ae[ge].location>=0){const Se=Q[ge];let Te=j[ge];if(Te===void 0&&(ge==="instanceMatrix"&&B.instanceMatrix&&(Te=B.instanceMatrix),ge==="instanceColor"&&B.instanceColor&&(Te=B.instanceColor)),Se===void 0||Se.attribute!==Te||Te&&Se.data!==Te.data)return!0;W++}return u.attributesNum!==W||u.index!==ce}function A(B,k,q,ce){const Q={},j=k.attributes;let W=0;const ae=q.getAttributes();for(const ge in ae)if(ae[ge].location>=0){let Se=j[ge];Se===void 0&&(ge==="instanceMatrix"&&B.instanceMatrix&&(Se=B.instanceMatrix),ge==="instanceColor"&&B.instanceColor&&(Se=B.instanceColor));const Te={};Te.attribute=Se,Se&&Se.data&&(Te.data=Se.data),Q[ge]=Te,W++}u.attributes=Q,u.attributesNum=W,u.index=ce}function U(){const B=u.newAttributes;for(let k=0,q=B.length;k<q;k++)B[k]=0}function S(B){M(B,0)}function M(B,k){const q=u.newAttributes,ce=u.enabledAttributes,Q=u.attributeDivisors;q[B]=1,ce[B]===0&&(s.enableVertexAttribArray(B),ce[B]=1),Q[B]!==k&&(s.vertexAttribDivisor(B,k),Q[B]=k)}function P(){const B=u.newAttributes,k=u.enabledAttributes;for(let q=0,ce=k.length;q<ce;q++)k[q]!==B[q]&&(s.disableVertexAttribArray(q),k[q]=0)}function z(B,k,q,ce,Q,j,W){W===!0?s.vertexAttribIPointer(B,k,q,Q,j):s.vertexAttribPointer(B,k,q,ce,Q,j)}function R(B,k,q,ce){U();const Q=ce.attributes,j=q.getAttributes(),W=k.defaultAttributeValues;for(const ae in j){const ge=j[ae];if(ge.location>=0){let re=Q[ae];if(re===void 0&&(ae==="instanceMatrix"&&B.instanceMatrix&&(re=B.instanceMatrix),ae==="instanceColor"&&B.instanceColor&&(re=B.instanceColor)),re!==void 0){const Se=re.normalized,Te=re.itemSize,nt=t.get(re);if(nt===void 0)continue;const H=nt.buffer,fe=nt.type,X=nt.bytesPerElement,pe=fe===s.INT||fe===s.UNSIGNED_INT||re.gpuType===s0;if(re.isInterleavedBufferAttribute){const xe=re.data,Oe=xe.stride,He=re.offset;if(xe.isInstancedInterleavedBuffer){for(let Ae=0;Ae<ge.locationSize;Ae++)M(ge.location+Ae,xe.meshPerAttribute);B.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ae=0;Ae<ge.locationSize;Ae++)S(ge.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,H);for(let Ae=0;Ae<ge.locationSize;Ae++)z(ge.location+Ae,Te/ge.locationSize,fe,Se,Oe*X,(He+Te/ge.locationSize*Ae)*X,pe)}else{if(re.isInstancedBufferAttribute){for(let xe=0;xe<ge.locationSize;xe++)M(ge.location+xe,re.meshPerAttribute);B.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<ge.locationSize;xe++)S(ge.location+xe);s.bindBuffer(s.ARRAY_BUFFER,H);for(let xe=0;xe<ge.locationSize;xe++)z(ge.location+xe,Te/ge.locationSize,fe,Se,Te*X,Te/ge.locationSize*xe*X,pe)}}else if(W!==void 0){const Se=W[ae];if(Se!==void 0)switch(Se.length){case 2:s.vertexAttrib2fv(ge.location,Se);break;case 3:s.vertexAttrib3fv(ge.location,Se);break;case 4:s.vertexAttrib4fv(ge.location,Se);break;default:s.vertexAttrib1fv(ge.location,Se)}}}}P()}function L(){C();for(const B in r){const k=r[B];for(const q in k){const ce=k[q];for(const Q in ce){const j=ce[Q];for(const W in j)_(j[W].object),delete j[W];delete ce[Q]}}delete r[B]}}function w(B){if(r[B.id]===void 0)return;const k=r[B.id];for(const q in k){const ce=k[q];for(const Q in ce){const j=ce[Q];for(const W in j)_(j[W].object),delete j[W];delete ce[Q]}}delete r[B.id]}function O(B){for(const k in r){const q=r[k];for(const ce in q){const Q=q[ce];if(Q[B.id]===void 0)continue;const j=Q[B.id];for(const W in j)_(j[W].object),delete j[W];delete Q[B.id]}}}function E(B){for(const k in r){const q=r[k],ce=B.isInstancedMesh===!0?B.id:0,Q=q[ce];if(Q!==void 0){for(const j in Q){const W=Q[j];for(const ae in W)_(W[ae].object),delete W[ae];delete Q[j]}delete q[ce],Object.keys(q).length===0&&delete r[k]}}}function C(){G(),d=!0,u!==l&&(u=l,p(u.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:C,resetDefaultState:G,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:O,initAttributes:U,enableAttribute:S,disableUnusedAttributes:P}}function sw(s,t,i){let r;function l(m){r=m}function u(m,p){s.drawArrays(r,m,p),i.update(p,r,1)}function d(m,p,_){_!==0&&(s.drawArraysInstanced(r,m,p,_),i.update(p,r,_))}function h(m,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,_);let g=0;for(let b=0;b<_;b++)g+=p[b];i.update(g,r,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function rw(s,t,i,r){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");l=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(O){return!(O!==Qi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const E=O===qa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==Di&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ki&&!E)}function m(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(pt("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const v=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const b=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),z=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:b,maxVertexTextures:A,maxTextureSize:U,maxCubemapSize:S,maxAttributes:M,maxVertexUniforms:P,maxVaryings:z,maxFragmentUniforms:R,maxSamples:L,samples:w}}function ow(s){const t=this;let i=null,r=0,l=!1,u=!1;const d=new hr,h=new _t,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const b=v.length!==0||g||r!==0||l;return l=g,r=v.length,b},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,g){i=_(v,g,0)},this.setState=function(v,g,b){const A=v.clippingPlanes,U=v.clipIntersection,S=v.clipShadows,M=s.get(v);if(!l||A===null||A.length===0||u&&!S)u?_(null):p();else{const P=u?0:r,z=P*4;let R=M.clippingState||null;m.value=R,R=_(A,g,z,b);for(let L=0;L!==z;++L)R[L]=i[L];M.clippingState=R,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=P}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function _(v,g,b,A){const U=v!==null?v.length:0;let S=null;if(U!==0){if(S=m.value,A!==!0||S===null){const M=b+U*4,P=g.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<M)&&(S=new Float32Array(M));for(let z=0,R=b;z!==U;++z,R+=4)d.copy(v[z]).applyMatrix4(P,h),d.normal.toArray(S,R),S[R+3]=d.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=U,t.numIntersection=0,S}}const Os=4,b1=[.125,.215,.35,.446,.526,.582],mr=20,lw=256,Gl=new g0,E1=new Vt;let Op=null,Pp=0,zp=0,Ip=!1;const cw=new he;class T1{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,r=.1,l=100,u={}){const{size:d=256,position:h=cw}=u;Op=this._renderer.getRenderTarget(),Pp=this._renderer.getActiveCubeFace(),zp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,r,l,m,h),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Op,Pp,zp),this._renderer.xr.enabled=Ip,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Sr||t.mapping===zo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Op=this._renderer.getRenderTarget(),Pp=this._renderer.getActiveCubeFace(),zp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:qa,format:Qi,colorSpace:hf,depthBuffer:!1},l=A1(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=A1(t,i,r);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=uw(u)),this._blurMaterial=dw(u,t,i),this._ggxMaterial=fw(u,t,i)}return l}_compileMaterial(t){const i=new $i(new ya,t);this._renderer.compile(i,Gl)}_sceneToCubeUV(t,i,r,l,u){const m=new Wi(90,1,i,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,b=v.toneMapping;v.getClearColor(E1),v.toneMapping=va,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(l),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $i(new tc,new NS({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1})));const U=this._backgroundBox,S=U.material;let M=!1;const P=t.background;P?P.isColor&&(S.color.copy(P),t.background=null,M=!0):(S.color.copy(E1),M=!0);for(let z=0;z<6;z++){const R=z%3;R===0?(m.up.set(0,p[z],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+_[z],u.y,u.z)):R===1?(m.up.set(0,0,p[z]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+_[z],u.z)):(m.up.set(0,p[z],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+_[z]));const L=this._cubeSize;Ro(l,R*L,z>2?L:0,L,L),v.setRenderTarget(l),M&&v.render(U,m),v.render(t,m)}v.toneMapping=b,v.autoClear=g,t.background=P}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Sr||t.mapping===zo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=w1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=R1());const u=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=u;const h=u.uniforms;h.envMap.value=t;const m=this._cubeSize;Ro(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,Gl)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let u=1;u<l;u++)this._applyGGXFilter(t,u-1,u);i.autoClear=r}_applyGGXFilter(t,i,r){const l=this._renderer,u=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[r];h.material=d;const m=d.uniforms,p=r/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),v=Math.sqrt(p*p-_*_),g=0+p*1.25,b=v*g,{_lodMax:A}=this,U=this._sizeLods[r],S=3*U*(r>A-Os?r-A+Os:0),M=4*(this._cubeSize-U);m.envMap.value=t.texture,m.roughness.value=b,m.mipInt.value=A-i,Ro(u,S,M,3*U,2*U),l.setRenderTarget(u),l.render(h,Gl),m.envMap.value=u.texture,m.roughness.value=0,m.mipInt.value=A-r,Ro(t,S,M,3*U,2*U),l.setRenderTarget(t),l.render(h,Gl)}_blur(t,i,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(t,d,i,r,l,"latitudinal",u),this._halfBlur(d,t,r,r,l,"longitudinal",u)}_halfBlur(t,i,r,l,u,d,h){const m=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&Bt("blur direction must be either latitudinal or longitudinal!");const _=3,v=this._lodMeshes[l];v.material=p;const g=p.uniforms,b=this._sizeLods[r]-1,A=isFinite(u)?Math.PI/(2*b):2*Math.PI/(2*mr-1),U=u/A,S=isFinite(u)?1+Math.floor(_*U):mr;S>mr&&pt(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${mr}`);const M=[];let P=0;for(let O=0;O<mr;++O){const E=O/U,C=Math.exp(-E*E/2);M.push(C),O===0?P+=C:O<S&&(P+=2*C)}for(let O=0;O<M.length;O++)M[O]=M[O]/P;g.envMap.value=t.texture,g.samples.value=S,g.weights.value=M,g.latitudinal.value=d==="latitudinal",h&&(g.poleAxis.value=h);const{_lodMax:z}=this;g.dTheta.value=A,g.mipInt.value=z-r;const R=this._sizeLods[l],L=3*R*(l>z-Os?l-z+Os:0),w=4*(this._cubeSize-R);Ro(i,L,w,3*R,2*R),m.setRenderTarget(i),m.render(v,Gl)}}function uw(s){const t=[],i=[],r=[];let l=s;const u=s-Os+1+b1.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);t.push(h);let m=1/h;d>s-Os?m=b1[d-s+Os-1]:d===0&&(m=0),i.push(m);const p=1/(h-2),_=-p,v=1+p,g=[_,_,v,_,v,v,_,_,v,v,_,v],b=6,A=6,U=3,S=2,M=1,P=new Float32Array(U*A*b),z=new Float32Array(S*A*b),R=new Float32Array(M*A*b);for(let w=0;w<b;w++){const O=w%3*2/3-1,E=w>2?0:-1,C=[O,E,0,O+2/3,E,0,O+2/3,E+1,0,O,E,0,O+2/3,E+1,0,O,E+1,0];P.set(C,U*A*w),z.set(g,S*A*w);const G=[w,w,w,w,w,w];R.set(G,M*A*w)}const L=new ya;L.setAttribute("position",new Ji(P,U)),L.setAttribute("uv",new Ji(z,S)),L.setAttribute("faceIndex",new Ji(R,M)),r.push(new $i(L,null)),l>Os&&l--}return{lodMeshes:r,sizeLods:t,sigmas:i}}function A1(s,t,i){const r=new _a(s,t,i);return r.texture.mapping=Sf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ro(s,t,i,r,l){s.viewport.set(t,i,r,l),s.scissor.set(t,i,r,l)}function fw(s,t,i){return new Li({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lw,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function dw(s,t,i){const r=new Float32Array(mr),l=new he(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:bf(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function R1(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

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
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function w1(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xa,depthTest:!1,depthWrite:!1})}function bf(){return`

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
	`}class FS extends _a{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new LS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new tc(5,5,5),u=new Li({name:"CubemapFromEquirect",uniforms:Bo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ri,blending:Xa});u.uniforms.tEquirect.value=i;const d=new $i(l,u),h=i.minFilter;return i.minFilter===vr&&(i.minFilter=Hn),new _A(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const u=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,l);t.setRenderTarget(u)}}function hw(s){let t=new WeakMap,i=new WeakMap,r=null;function l(g,b=!1){return g==null?null:b?d(g):u(g)}function u(g){if(g&&g.isTexture){const b=g.mapping;if(b===op||b===lp)if(t.has(g)){const A=t.get(g).texture;return h(A,g.mapping)}else{const A=g.image;if(A&&A.height>0){const U=new FS(A.height);return U.fromEquirectangularTexture(s,g),t.set(g,U),g.addEventListener("dispose",p),h(U.texture,g.mapping)}else return null}}return g}function d(g){if(g&&g.isTexture){const b=g.mapping,A=b===op||b===lp,U=b===Sr||b===zo;if(A||U){let S=i.get(g);const M=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==M)return r===null&&(r=new T1(s)),S=A?r.fromEquirectangular(g,S):r.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,i.set(g,S),S.texture;if(S!==void 0)return S.texture;{const P=g.image;return A&&P&&P.height>0||U&&P&&m(P)?(r===null&&(r=new T1(s)),S=A?r.fromEquirectangular(g):r.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,i.set(g,S),g.addEventListener("dispose",_),S.texture):null}}}return g}function h(g,b){return b===op?g.mapping=Sr:b===lp&&(g.mapping=zo),g}function m(g){let b=0;const A=6;for(let U=0;U<A;U++)g[U]!==void 0&&b++;return b===A}function p(g){const b=g.target;b.removeEventListener("dispose",p);const A=t.get(b);A!==void 0&&(t.delete(b),A.dispose())}function _(g){const b=g.target;b.removeEventListener("dispose",_);const A=i.get(b);A!==void 0&&(i.delete(b),A.dispose())}function v(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:v}}function pw(s){const t={};function i(r){if(t[r]!==void 0)return t[r];const l=s.getExtension(r);return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Uo("WebGLRenderer: "+r+" extension not supported."),l}}}function mw(s,t,i,r){const l={},u=new WeakMap;function d(v){const g=v.target;g.index!==null&&t.remove(g.index);for(const A in g.attributes)t.remove(g.attributes[A]);g.removeEventListener("dispose",d),delete l[g.id];const b=u.get(g);b&&(t.remove(b),u.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function h(v,g){return l[g.id]===!0||(g.addEventListener("dispose",d),l[g.id]=!0,i.memory.geometries++),g}function m(v){const g=v.attributes;for(const b in g)t.update(g[b],s.ARRAY_BUFFER)}function p(v){const g=[],b=v.index,A=v.attributes.position;let U=0;if(A===void 0)return;if(b!==null){const P=b.array;U=b.version;for(let z=0,R=P.length;z<R;z+=3){const L=P[z+0],w=P[z+1],O=P[z+2];g.push(L,w,w,O,O,L)}}else{const P=A.array;U=A.version;for(let z=0,R=P.length/3-1;z<R;z+=3){const L=z+0,w=z+1,O=z+2;g.push(L,w,w,O,O,L)}}const S=new(A.count>=65535?CS:wS)(g,1);S.version=U;const M=u.get(v);M&&t.remove(M),u.set(v,S)}function _(v){const g=u.get(v);if(g){const b=v.index;b!==null&&g.version<b.version&&p(v)}else p(v);return u.get(v)}return{get:h,update:m,getWireframeAttribute:_}}function gw(s,t,i){let r;function l(v){r=v}let u,d;function h(v){u=v.type,d=v.bytesPerElement}function m(v,g){s.drawElements(r,g,u,v*d),i.update(g,r,1)}function p(v,g,b){b!==0&&(s.drawElementsInstanced(r,g,u,v*d,b),i.update(g,r,b))}function _(v,g,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,u,v,0,b);let U=0;for(let S=0;S<b;S++)U+=g[S];i.update(U,r,1)}this.setMode=l,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=_}function vw(s){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,h){switch(i.calls++,d){case s.TRIANGLES:i.triangles+=h*(u/3);break;case s.LINES:i.lines+=h*(u/2);break;case s.LINE_STRIP:i.lines+=h*(u-1);break;case s.LINE_LOOP:i.lines+=h*u;break;case s.POINTS:i.points+=h*u;break;default:Bt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function _w(s,t,i){const r=new WeakMap,l=new un;function u(d,h,m){const p=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=_!==void 0?_.length:0;let g=r.get(h);if(g===void 0||g.count!==v){let C=function(){O.dispose(),r.delete(h),h.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();const b=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,U=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let z=0;b===!0&&(z=1),A===!0&&(z=2),U===!0&&(z=3);let R=h.attributes.position.count*z,L=1;R>t.maxTextureSize&&(L=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*L*4*v),O=new TS(w,R,L,v);O.type=Ki,O.needsUpdate=!0;const E=z*4;for(let G=0;G<v;G++){const B=S[G],k=M[G],q=P[G],ce=R*L*4*G;for(let Q=0;Q<B.count;Q++){const j=Q*E;b===!0&&(l.fromBufferAttribute(B,Q),w[ce+j+0]=l.x,w[ce+j+1]=l.y,w[ce+j+2]=l.z,w[ce+j+3]=0),A===!0&&(l.fromBufferAttribute(k,Q),w[ce+j+4]=l.x,w[ce+j+5]=l.y,w[ce+j+6]=l.z,w[ce+j+7]=0),U===!0&&(l.fromBufferAttribute(q,Q),w[ce+j+8]=l.x,w[ce+j+9]=l.y,w[ce+j+10]=l.z,w[ce+j+11]=q.itemSize===4?l.w:1)}}g={count:v,texture:O,size:new Ct(R,L)},r.set(h,g),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",d.morphTexture,i);else{let b=0;for(let U=0;U<p.length;U++)b+=p[U];const A=h.morphTargetsRelative?1:1-b;m.getUniforms().setValue(s,"morphTargetBaseInfluence",A),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}return{update:u}}function xw(s,t,i,r,l){let u=new WeakMap;function d(p){const _=l.render.frame,v=p.geometry,g=t.get(p,v);if(u.get(g)!==_&&(t.update(g),u.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),u.get(p)!==_&&(i.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,s.ARRAY_BUFFER),u.set(p,_))),p.isSkinnedMesh){const b=p.skeleton;u.get(b)!==_&&(b.update(),u.set(b,_))}return g}function h(){u=new WeakMap}function m(p){const _=p.target;_.removeEventListener("dispose",m),r.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const yw={[uS]:"LINEAR_TONE_MAPPING",[fS]:"REINHARD_TONE_MAPPING",[dS]:"CINEON_TONE_MAPPING",[hS]:"ACES_FILMIC_TONE_MAPPING",[mS]:"AGX_TONE_MAPPING",[gS]:"NEUTRAL_TONE_MAPPING",[pS]:"CUSTOM_TONE_MAPPING"};function Sw(s,t,i,r,l,u){const d=new _a(t,i,{type:s,depthBuffer:l,stencilBuffer:u,samples:r?4:0,depthTexture:l?new Io(t,i):void 0}),h=new _a(t,i,{type:qa,depthBuffer:!1,stencilBuffer:!1}),m=new ya;m.setAttribute("position",new Ui([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Ui([0,2,0,0,2,0],2));const p=new mA({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new $i(m,p),v=new g0(-1,1,1,-1,0,1);let g=null,b=null,A=!1,U,S=null,M=[],P=!1;this.setSize=function(z,R){d.setSize(z,R),h.setSize(z,R);for(let L=0;L<M.length;L++){const w=M[L];w.setSize&&w.setSize(z,R)}},this.setEffects=function(z){M=z,P=M.length>0&&M[0].isRenderPass===!0;const R=d.width,L=d.height;for(let w=0;w<M.length;w++){const O=M[w];O.setSize&&O.setSize(R,L)}},this.begin=function(z,R){if(A||z.toneMapping===va&&M.length===0)return!1;if(S=R,R!==null){const L=R.width,w=R.height;(d.width!==L||d.height!==w)&&this.setSize(L,w)}return P===!1&&z.setRenderTarget(d),U=z.toneMapping,z.toneMapping=va,!0},this.hasRenderPass=function(){return P},this.end=function(z,R){z.toneMapping=U,A=!0;let L=d,w=h;for(let O=0;O<M.length;O++){const E=M[O];if(E.enabled!==!1&&(E.render(z,w,L,R),E.needsSwap!==!1)){const C=L;L=w,w=C}}if(g!==z.outputColorSpace||b!==z.toneMapping){g=z.outputColorSpace,b=z.toneMapping,p.defines={},Ot.getTransfer(g)===Zt&&(p.defines.SRGB_TRANSFER="");const O=yw[b];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,z.setRenderTarget(S),z.render(_,v),S=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){d.depthTexture&&d.depthTexture.dispose(),d.dispose(),h.dispose(),m.dispose(),p.dispose()}}const HS=new Gn,qm=new Io(1,1),GS=new TS,VS=new X2,kS=new LS,C1=[],N1=[],D1=new Float32Array(16),U1=new Float32Array(9),L1=new Float32Array(4);function Ho(s,t,i){const r=s[0];if(r<=0||r>0)return s;const l=t*i;let u=C1[l];if(u===void 0&&(u=new Float32Array(l),C1[l]=u),t!==0){r.toArray(u,0);for(let d=1,h=0;d!==t;++d)h+=i,s[d].toArray(u,h)}return u}function Sn(s,t){if(s.length!==t.length)return!1;for(let i=0,r=s.length;i<r;i++)if(s[i]!==t[i])return!1;return!0}function Mn(s,t){for(let i=0,r=t.length;i<r;i++)s[i]=t[i]}function Ef(s,t){let i=N1[t];i===void 0&&(i=new Int32Array(t),N1[t]=i);for(let r=0;r!==t;++r)i[r]=s.allocateTextureUnit();return i}function Mw(s,t){const i=this.cache;i[0]!==t&&(s.uniform1f(this.addr,t),i[0]=t)}function bw(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Sn(i,t))return;s.uniform2fv(this.addr,t),Mn(i,t)}}function Ew(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Sn(i,t))return;s.uniform3fv(this.addr,t),Mn(i,t)}}function Tw(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Sn(i,t))return;s.uniform4fv(this.addr,t),Mn(i,t)}}function Aw(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(Sn(i,t))return;s.uniformMatrix2fv(this.addr,!1,t),Mn(i,t)}else{if(Sn(i,r))return;L1.set(r),s.uniformMatrix2fv(this.addr,!1,L1),Mn(i,r)}}function Rw(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(Sn(i,t))return;s.uniformMatrix3fv(this.addr,!1,t),Mn(i,t)}else{if(Sn(i,r))return;U1.set(r),s.uniformMatrix3fv(this.addr,!1,U1),Mn(i,r)}}function ww(s,t){const i=this.cache,r=t.elements;if(r===void 0){if(Sn(i,t))return;s.uniformMatrix4fv(this.addr,!1,t),Mn(i,t)}else{if(Sn(i,r))return;D1.set(r),s.uniformMatrix4fv(this.addr,!1,D1),Mn(i,r)}}function Cw(s,t){const i=this.cache;i[0]!==t&&(s.uniform1i(this.addr,t),i[0]=t)}function Nw(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Sn(i,t))return;s.uniform2iv(this.addr,t),Mn(i,t)}}function Dw(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Sn(i,t))return;s.uniform3iv(this.addr,t),Mn(i,t)}}function Uw(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Sn(i,t))return;s.uniform4iv(this.addr,t),Mn(i,t)}}function Lw(s,t){const i=this.cache;i[0]!==t&&(s.uniform1ui(this.addr,t),i[0]=t)}function Ow(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Sn(i,t))return;s.uniform2uiv(this.addr,t),Mn(i,t)}}function Pw(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Sn(i,t))return;s.uniform3uiv(this.addr,t),Mn(i,t)}}function zw(s,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Sn(i,t))return;s.uniform4uiv(this.addr,t),Mn(i,t)}}function Iw(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l);let u;this.type===s.SAMPLER_2D_SHADOW?(qm.compareFunction=i.isReversedDepthBuffer()?h0:d0,u=qm):u=HS,i.setTexture2D(t||u,l)}function Bw(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||VS,l)}function Fw(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||kS,l)}function Hw(s,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(s.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||GS,l)}function Gw(s){switch(s){case 5126:return Mw;case 35664:return bw;case 35665:return Ew;case 35666:return Tw;case 35674:return Aw;case 35675:return Rw;case 35676:return ww;case 5124:case 35670:return Cw;case 35667:case 35671:return Nw;case 35668:case 35672:return Dw;case 35669:case 35673:return Uw;case 5125:return Lw;case 36294:return Ow;case 36295:return Pw;case 36296:return zw;case 35678:case 36198:case 36298:case 36306:case 35682:return Iw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return Fw;case 36289:case 36303:case 36311:case 36292:return Hw}}function Vw(s,t){s.uniform1fv(this.addr,t)}function kw(s,t){const i=Ho(t,this.size,2);s.uniform2fv(this.addr,i)}function Xw(s,t){const i=Ho(t,this.size,3);s.uniform3fv(this.addr,i)}function jw(s,t){const i=Ho(t,this.size,4);s.uniform4fv(this.addr,i)}function qw(s,t){const i=Ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,i)}function Ww(s,t){const i=Ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,i)}function Yw(s,t){const i=Ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,i)}function Zw(s,t){s.uniform1iv(this.addr,t)}function Kw(s,t){s.uniform2iv(this.addr,t)}function Qw(s,t){s.uniform3iv(this.addr,t)}function Jw(s,t){s.uniform4iv(this.addr,t)}function $w(s,t){s.uniform1uiv(this.addr,t)}function eC(s,t){s.uniform2uiv(this.addr,t)}function tC(s,t){s.uniform3uiv(this.addr,t)}function nC(s,t){s.uniform4uiv(this.addr,t)}function iC(s,t,i){const r=this.cache,l=t.length,u=Ef(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),Mn(r,u));let d;this.type===s.SAMPLER_2D_SHADOW?d=qm:d=HS;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,u[h])}function aC(s,t,i){const r=this.cache,l=t.length,u=Ef(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),Mn(r,u));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||VS,u[d])}function sC(s,t,i){const r=this.cache,l=t.length,u=Ef(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),Mn(r,u));for(let d=0;d!==l;++d)i.setTextureCube(t[d]||kS,u[d])}function rC(s,t,i){const r=this.cache,l=t.length,u=Ef(i,l);Sn(r,u)||(s.uniform1iv(this.addr,u),Mn(r,u));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||GS,u[d])}function oC(s){switch(s){case 5126:return Vw;case 35664:return kw;case 35665:return Xw;case 35666:return jw;case 35674:return qw;case 35675:return Ww;case 35676:return Yw;case 5124:case 35670:return Zw;case 35667:case 35671:return Kw;case 35668:case 35672:return Qw;case 35669:case 35673:return Jw;case 5125:return $w;case 36294:return eC;case 36295:return tC;case 36296:return nC;case 35678:case 36198:case 36298:case 36306:case 35682:return iC;case 35679:case 36299:case 36307:return aC;case 35680:case 36300:case 36308:case 36293:return sC;case 36289:case 36303:case 36311:case 36292:return rC}}class lC{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=Gw(i.type)}}class cC{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=oC(i.type)}}class uC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(t,i[h.id],r)}}}const Bp=/(\w+)(\])?(\[|\.)?/g;function O1(s,t){s.seq.push(t),s.map[t.id]=t}function fC(s,t,i){const r=s.name,l=r.length;for(Bp.lastIndex=0;;){const u=Bp.exec(r),d=Bp.lastIndex;let h=u[1];const m=u[2]==="]",p=u[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){O1(i,p===void 0?new lC(h,s,t):new cC(h,s,t));break}else{let v=i.map[h];v===void 0&&(v=new uC(h),O1(i,v)),i=v}}}class tf{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const h=t.getActiveUniform(i,d),m=t.getUniformLocation(i,h.name);fC(h,m,this)}const l=[],u=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=r[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,u=t.length;l!==u;++l){const d=t[l];d.id in i&&r.push(d)}return r}}function P1(s,t,i){const r=s.createShader(t);return s.shaderSource(r,i),s.compileShader(r),r}const dC=37297;let hC=0;function pC(s,t){const i=s.split(`
`),r=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let d=l;d<u;d++){const h=d+1;r.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const z1=new _t;function mC(s){Ot._getMatrix(z1,Ot.workingColorSpace,s);const t=`mat3( ${z1.elements.map(i=>i.toFixed(4))} )`;switch(Ot.getTransfer(s)){case pf:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function I1(s,t,i){const r=s.getShaderParameter(t,s.COMPILE_STATUS),u=(s.getShaderInfoLog(t)||"").trim();if(r&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+pC(s.getShaderSource(t),h)}else return u}function gC(s,t){const i=mC(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const vC={[uS]:"Linear",[fS]:"Reinhard",[dS]:"Cineon",[hS]:"ACESFilmic",[mS]:"AgX",[gS]:"Neutral",[pS]:"Custom"};function _C(s,t){const i=vC[t];return i===void 0?(pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const qu=new he;function xC(){Ot.getLuminanceCoefficients(qu);const s=qu.x.toFixed(4),t=qu.y.toFixed(4),i=qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yC(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ql).join(`
`)}function SC(s){const t=[];for(const i in s){const r=s[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function MC(s,t){const i={},r=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=s.getActiveAttrib(t,l),d=u.name;let h=1;u.type===s.FLOAT_MAT2&&(h=2),u.type===s.FLOAT_MAT3&&(h=3),u.type===s.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:s.getAttribLocation(t,d),locationSize:h}}return i}function ql(s){return s!==""}function B1(s,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function F1(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const bC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wm(s){return s.replace(bC,TC)}const EC=new Map;function TC(s,t){let i=Et[t];if(i===void 0){const r=EC.get(t);if(r!==void 0)i=Et[r],pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Wm(i)}const AC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H1(s){return s.replace(AC,RC)}function RC(s,t,i,r){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function G1(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const wC={[Ku]:"SHADOWMAP_TYPE_PCF",[jl]:"SHADOWMAP_TYPE_VSM"};function CC(s){return wC[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const NC={[Sr]:"ENVMAP_TYPE_CUBE",[zo]:"ENVMAP_TYPE_CUBE",[Sf]:"ENVMAP_TYPE_CUBE_UV"};function DC(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":NC[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const UC={[zo]:"ENVMAP_MODE_REFRACTION"};function LC(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":UC[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const OC={[cS]:"ENVMAP_BLENDING_MULTIPLY",[b2]:"ENVMAP_BLENDING_MIX",[E2]:"ENVMAP_BLENDING_ADD"};function PC(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":OC[s.combine]||"ENVMAP_BLENDING_NONE"}function zC(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function IC(s,t,i,r){const l=s.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=CC(i),p=DC(i),_=LC(i),v=PC(i),g=zC(i),b=yC(i),A=SC(u),U=l.createProgram();let S,M,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(ql).join(`
`),S.length>0&&(S+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(ql).join(`
`),M.length>0&&(M+=`
`)):(S=[G1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ql).join(`
`),M=[G1(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==va?"#define TONE_MAPPING":"",i.toneMapping!==va?Et.tonemapping_pars_fragment:"",i.toneMapping!==va?_C("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,gC("linearToOutputTexel",i.outputColorSpace),xC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ql).join(`
`)),d=Wm(d),d=B1(d,i),d=F1(d,i),h=Wm(h),h=B1(h,i),h=F1(h,i),d=H1(d),h=H1(h),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,M=["#define varying in",i.glslVersion===Qx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Qx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const z=P+S+d,R=P+M+h,L=P1(l,l.VERTEX_SHADER,z),w=P1(l,l.FRAGMENT_SHADER,R);l.attachShader(U,L),l.attachShader(U,w),i.index0AttributeName!==void 0?l.bindAttribLocation(U,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(U,0,"position"),l.linkProgram(U);function O(B){if(s.debug.checkShaderErrors){const k=l.getProgramInfoLog(U)||"",q=l.getShaderInfoLog(L)||"",ce=l.getShaderInfoLog(w)||"",Q=k.trim(),j=q.trim(),W=ce.trim();let ae=!0,ge=!0;if(l.getProgramParameter(U,l.LINK_STATUS)===!1)if(ae=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(l,U,L,w);else{const re=I1(l,L,"vertex"),Se=I1(l,w,"fragment");Bt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(U,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+re+`
`+Se)}else Q!==""?pt("WebGLProgram: Program Info Log:",Q):(j===""||W==="")&&(ge=!1);ge&&(B.diagnostics={runnable:ae,programLog:Q,vertexShader:{log:j,prefix:S},fragmentShader:{log:W,prefix:M}})}l.deleteShader(L),l.deleteShader(w),E=new tf(l,U),C=MC(l,U)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let G=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=l.getProgramParameter(U,dC)),G},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(U),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=hC++,this.cacheKey=t,this.usedTimes=1,this.program=U,this.vertexShader=L,this.fragmentShader=w,this}let BC=0;class FC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,r){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new HC(t),i.set(t,r)),r}}class HC{constructor(t){this.id=BC++,this.code=t,this.usedTimes=0}}function GC(s){return s===Mr||s===ff||s===df}function VC(s,t,i,r,l,u){const d=new AS,h=new FC,m=new Set,p=[],_=new Map,v=r.logarithmicDepthBuffer;let g=r.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(E){return m.add(E),E===0?"uv":`uv${E}`}function U(E,C,G,B,k,q){const ce=B.fog,Q=k.geometry,j=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,ae=t.get(E.envMap||j,W),ge=ae&&ae.mapping===Sf?ae.image.height:null,re=b[E.type];E.precision!==null&&(g=r.getMaxPrecision(E.precision),g!==E.precision&&pt("WebGLProgram.getParameters:",E.precision,"not supported, using",g,"instead."));const Se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Te=Se!==void 0?Se.length:0;let nt=0;Q.morphAttributes.position!==void 0&&(nt=1),Q.morphAttributes.normal!==void 0&&(nt=2),Q.morphAttributes.color!==void 0&&(nt=3);let H,fe,X,pe;if(re){const Fe=ma[re];H=Fe.vertexShader,fe=Fe.fragmentShader}else{H=E.vertexShader,fe=E.fragmentShader;const Fe=h.getVertexShaderStage(E),Pt=h.getFragmentShaderStage(E);h.update(E,Fe,Pt),X=Fe.id,pe=Pt.id}const xe=s.getRenderTarget(),Oe=s.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,Ae=k.isBatchedMesh===!0,Xe=!!E.map,ft=!!E.matcap,Mt=!!ae,et=!!E.aoMap,at=!!E.lightMap,ot=!!E.bumpMap&&E.wireframe===!1,st=!!E.normalMap,mt=!!E.displacementMap,jt=!!E.emissiveMap,ct=!!E.metalnessMap,Ft=!!E.roughnessMap,K=E.anisotropy>0,nn=E.clearcoat>0,Tt=E.dispersion>0,I=E.iridescence>0,T=E.sheen>0,se=E.transmission>0,oe=K&&!!E.anisotropyMap,me=nn&&!!E.clearcoatMap,Ce=nn&&!!E.clearcoatNormalMap,Pe=nn&&!!E.clearcoatRoughnessMap,ve=I&&!!E.iridescenceMap,_e=I&&!!E.iridescenceThicknessMap,Ue=T&&!!E.sheenColorMap,Qe=T&&!!E.sheenRoughnessMap,Ie=!!E.specularMap,De=!!E.specularColorMap,Ge=!!E.specularIntensityMap,lt=se&&!!E.transmissionMap,it=se&&!!E.thicknessMap,$=!!E.gradientMap,we=!!E.alphaMap,ye=E.alphaTest>0,ze=!!E.alphaHash,Ve=!!E.extensions;let Re=va;E.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Re=s.toneMapping);const Ze={shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:H,fragmentShader:fe,defines:E.defines,customVertexShaderID:X,customFragmentShaderID:pe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:g,batching:Ae,batchingColor:Ae&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Xe,matcap:ft,envMap:Mt,envMapMode:Mt&&ae.mapping,envMapCubeUVHeight:ge,aoMap:et,lightMap:at,bumpMap:ot,normalMap:st,displacementMap:mt,emissiveMap:jt,normalMapObjectSpace:st&&E.normalMapType===R2,normalMapTangentSpace:st&&E.normalMapType===Yx,packedNormalMap:st&&E.normalMapType===Yx&&GC(E.normalMap.format),metalnessMap:ct,roughnessMap:Ft,anisotropy:K,anisotropyMap:oe,clearcoat:nn,clearcoatMap:me,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Pe,dispersion:Tt,iridescence:I,iridescenceMap:ve,iridescenceThicknessMap:_e,sheen:T,sheenColorMap:Ue,sheenRoughnessMap:Qe,specularMap:Ie,specularColorMap:De,specularIntensityMap:Ge,transmission:se,transmissionMap:lt,thicknessMap:it,gradientMap:$,opaque:E.transparent===!1&&E.blending===Do&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:ye,alphaHash:ze,combine:E.combine,mapUv:Xe&&A(E.map.channel),aoMapUv:et&&A(E.aoMap.channel),lightMapUv:at&&A(E.lightMap.channel),bumpMapUv:ot&&A(E.bumpMap.channel),normalMapUv:st&&A(E.normalMap.channel),displacementMapUv:mt&&A(E.displacementMap.channel),emissiveMapUv:jt&&A(E.emissiveMap.channel),metalnessMapUv:ct&&A(E.metalnessMap.channel),roughnessMapUv:Ft&&A(E.roughnessMap.channel),anisotropyMapUv:oe&&A(E.anisotropyMap.channel),clearcoatMapUv:me&&A(E.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&A(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&A(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&A(E.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&A(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&A(E.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&A(E.sheenRoughnessMap.channel),specularMapUv:Ie&&A(E.specularMap.channel),specularColorMapUv:De&&A(E.specularColorMap.channel),specularIntensityMapUv:Ge&&A(E.specularIntensityMap.channel),transmissionMapUv:lt&&A(E.transmissionMap.channel),thicknessMapUv:it&&A(E.thicknessMap.channel),alphaMapUv:we&&A(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(st||K),vertexNormals:!!Q.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Q.attributes.uv&&(Xe||we),fog:!!ce,useFog:E.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||Q.attributes.normal===void 0&&st===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Oe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:nt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:Xe&&E.map.isVideoTexture===!0&&Ot.getTransfer(E.map.colorSpace)===Zt,decodeVideoTextureEmissive:jt&&E.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(E.emissiveMap.colorSpace)===Zt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Va,flipSided:E.side===ri,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ve&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&E.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ze.vertexUv1s=m.has(1),Ze.vertexUv2s=m.has(2),Ze.vertexUv3s=m.has(3),m.clear(),Ze}function S(E){const C=[];if(E.shaderID?C.push(E.shaderID):(C.push(E.customVertexShaderID),C.push(E.customFragmentShaderID)),E.defines!==void 0)for(const G in E.defines)C.push(G),C.push(E.defines[G]);return E.isRawShaderMaterial===!1&&(M(C,E),P(C,E),C.push(s.outputColorSpace)),C.push(E.customProgramCacheKey),C.join()}function M(E,C){E.push(C.precision),E.push(C.outputColorSpace),E.push(C.envMapMode),E.push(C.envMapCubeUVHeight),E.push(C.mapUv),E.push(C.alphaMapUv),E.push(C.lightMapUv),E.push(C.aoMapUv),E.push(C.bumpMapUv),E.push(C.normalMapUv),E.push(C.displacementMapUv),E.push(C.emissiveMapUv),E.push(C.metalnessMapUv),E.push(C.roughnessMapUv),E.push(C.anisotropyMapUv),E.push(C.clearcoatMapUv),E.push(C.clearcoatNormalMapUv),E.push(C.clearcoatRoughnessMapUv),E.push(C.iridescenceMapUv),E.push(C.iridescenceThicknessMapUv),E.push(C.sheenColorMapUv),E.push(C.sheenRoughnessMapUv),E.push(C.specularMapUv),E.push(C.specularColorMapUv),E.push(C.specularIntensityMapUv),E.push(C.transmissionMapUv),E.push(C.thicknessMapUv),E.push(C.combine),E.push(C.fogExp2),E.push(C.sizeAttenuation),E.push(C.morphTargetsCount),E.push(C.morphAttributeCount),E.push(C.numDirLights),E.push(C.numPointLights),E.push(C.numSpotLights),E.push(C.numSpotLightMaps),E.push(C.numHemiLights),E.push(C.numRectAreaLights),E.push(C.numDirLightShadows),E.push(C.numPointLightShadows),E.push(C.numSpotLightShadows),E.push(C.numSpotLightShadowsWithMaps),E.push(C.numLightProbes),E.push(C.shadowMapType),E.push(C.toneMapping),E.push(C.numClippingPlanes),E.push(C.numClipIntersection),E.push(C.depthPacking)}function P(E,C){d.disableAll(),C.instancing&&d.enable(0),C.instancingColor&&d.enable(1),C.instancingMorph&&d.enable(2),C.matcap&&d.enable(3),C.envMap&&d.enable(4),C.normalMapObjectSpace&&d.enable(5),C.normalMapTangentSpace&&d.enable(6),C.clearcoat&&d.enable(7),C.iridescence&&d.enable(8),C.alphaTest&&d.enable(9),C.vertexColors&&d.enable(10),C.vertexAlphas&&d.enable(11),C.vertexUv1s&&d.enable(12),C.vertexUv2s&&d.enable(13),C.vertexUv3s&&d.enable(14),C.vertexTangents&&d.enable(15),C.anisotropy&&d.enable(16),C.alphaHash&&d.enable(17),C.batching&&d.enable(18),C.dispersion&&d.enable(19),C.batchingColor&&d.enable(20),C.gradientMap&&d.enable(21),C.packedNormalMap&&d.enable(22),C.vertexNormals&&d.enable(23),E.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),C.numLightProbeGrids>0&&d.enable(22),C.hasPositionAttribute&&d.enable(23),E.push(d.mask)}function z(E){const C=b[E.type];let G;if(C){const B=ma[C];G=dA.clone(B.uniforms)}else G=E.uniforms;return G}function R(E,C){let G=_.get(C);return G!==void 0?++G.usedTimes:(G=new IC(s,C,E,l),p.push(G),_.set(C,G)),G}function L(E){if(--E.usedTimes===0){const C=p.indexOf(E);p[C]=p[p.length-1],p.pop(),_.delete(E.cacheKey),E.destroy()}}function w(E){h.remove(E)}function O(){h.dispose()}return{getParameters:U,getProgramCacheKey:S,getUniforms:z,acquireProgram:R,releaseProgram:L,releaseShaderCache:w,programs:p,dispose:O}}function kC(){let s=new WeakMap;function t(d){return s.has(d)}function i(d){let h=s.get(d);return h===void 0&&(h={},s.set(d,h)),h}function r(d){s.delete(d)}function l(d,h,m){s.get(d)[h]=m}function u(){s=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:u}}function XC(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function V1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function k1(){const s=[];let t=0;const i=[],r=[],l=[];function u(){t=0,i.length=0,r.length=0,l.length=0}function d(g){let b=0;return g.isInstancedMesh&&(b+=2),g.isSkinnedMesh&&(b+=1),b}function h(g,b,A,U,S,M){let P=s[t];return P===void 0?(P={id:g.id,object:g,geometry:b,material:A,materialVariant:d(g),groupOrder:U,renderOrder:g.renderOrder,z:S,group:M},s[t]=P):(P.id=g.id,P.object=g,P.geometry=b,P.material=A,P.materialVariant=d(g),P.groupOrder=U,P.renderOrder=g.renderOrder,P.z=S,P.group=M),t++,P}function m(g,b,A,U,S,M){const P=h(g,b,A,U,S,M);A.transmission>0?r.push(P):A.transparent===!0?l.push(P):i.push(P)}function p(g,b,A,U,S,M){const P=h(g,b,A,U,S,M);A.transmission>0?r.unshift(P):A.transparent===!0?l.unshift(P):i.unshift(P)}function _(g,b,A){i.length>1&&i.sort(g||XC),r.length>1&&r.sort(b||V1),l.length>1&&l.sort(b||V1),A&&(i.reverse(),r.reverse(),l.reverse())}function v(){for(let g=t,b=s.length;g<b;g++){const A=s[g];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:m,unshift:p,finish:v,sort:_}}function jC(){let s=new WeakMap;function t(r,l){const u=s.get(r);let d;return u===void 0?(d=new k1,s.set(r,[d])):l>=u.length?(d=new k1,u.push(d)):d=u[l],d}function i(){s=new WeakMap}return{get:t,dispose:i}}function qC(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new he,color:new Vt};break;case"SpotLight":i={position:new he,direction:new he,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new he,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new he,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":i={color:new Vt,position:new he,halfWidth:new he,halfHeight:new he};break}return s[t.id]=i,i}}}function WC(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=i,i}}}let YC=0;function ZC(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function KC(s){const t=new qC,i=WC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new he);const l=new he,u=new on,d=new on;function h(p){let _=0,v=0,g=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let b=0,A=0,U=0,S=0,M=0,P=0,z=0,R=0,L=0,w=0,O=0;p.sort(ZC);for(let C=0,G=p.length;C<G;C++){const B=p[C],k=B.color,q=B.intensity,ce=B.distance;let Q=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Mr?Q=B.shadow.map.texture:Q=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)_+=k.r*q,v+=k.g*q,g+=k.b*q;else if(B.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(B.sh.coefficients[j],q);O++}else if(B.isDirectionalLight){const j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const W=B.shadow,ae=i.get(B);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,r.directionalShadow[b]=ae,r.directionalShadowMap[b]=Q,r.directionalShadowMatrix[b]=B.shadow.matrix,P++}r.directional[b]=j,b++}else if(B.isSpotLight){const j=t.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(k).multiplyScalar(q),j.distance=ce,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,r.spot[U]=j;const W=B.shadow;if(B.map&&(r.spotLightMap[L]=B.map,L++,W.updateMatrices(B),B.castShadow&&w++),r.spotLightMatrix[U]=W.matrix,B.castShadow){const ae=i.get(B);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,r.spotShadow[U]=ae,r.spotShadowMap[U]=Q,R++}U++}else if(B.isRectAreaLight){const j=t.get(B);j.color.copy(k).multiplyScalar(q),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),r.rectArea[S]=j,S++}else if(B.isPointLight){const j=t.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){const W=B.shadow,ae=i.get(B);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,ae.shadowCameraNear=W.camera.near,ae.shadowCameraFar=W.camera.far,r.pointShadow[A]=ae,r.pointShadowMap[A]=Q,r.pointShadowMatrix[A]=B.shadow.matrix,z++}r.point[A]=j,A++}else if(B.isHemisphereLight){const j=t.get(B);j.skyColor.copy(B.color).multiplyScalar(q),j.groundColor.copy(B.groundColor).multiplyScalar(q),r.hemi[M]=j,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ke.LTC_FLOAT_1,r.rectAreaLTC2=ke.LTC_FLOAT_2):(r.rectAreaLTC1=ke.LTC_HALF_1,r.rectAreaLTC2=ke.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=v,r.ambient[2]=g;const E=r.hash;(E.directionalLength!==b||E.pointLength!==A||E.spotLength!==U||E.rectAreaLength!==S||E.hemiLength!==M||E.numDirectionalShadows!==P||E.numPointShadows!==z||E.numSpotShadows!==R||E.numSpotMaps!==L||E.numLightProbes!==O)&&(r.directional.length=b,r.spot.length=U,r.rectArea.length=S,r.point.length=A,r.hemi.length=M,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=z,r.pointShadowMap.length=z,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=z,r.spotLightMatrix.length=R+L-w,r.spotLightMap.length=L,r.numSpotLightShadowsWithMaps=w,r.numLightProbes=O,E.directionalLength=b,E.pointLength=A,E.spotLength=U,E.rectAreaLength=S,E.hemiLength=M,E.numDirectionalShadows=P,E.numPointShadows=z,E.numSpotShadows=R,E.numSpotMaps=L,E.numLightProbes=O,r.version=YC++)}function m(p,_){let v=0,g=0,b=0,A=0,U=0;const S=_.matrixWorldInverse;for(let M=0,P=p.length;M<P;M++){const z=p[M];if(z.isDirectionalLight){const R=r.directional[v];R.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(S),v++}else if(z.isSpotLight){const R=r.spot[b];R.position.setFromMatrixPosition(z.matrixWorld),R.position.applyMatrix4(S),R.direction.setFromMatrixPosition(z.matrixWorld),l.setFromMatrixPosition(z.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(S),b++}else if(z.isRectAreaLight){const R=r.rectArea[A];R.position.setFromMatrixPosition(z.matrixWorld),R.position.applyMatrix4(S),d.identity(),u.copy(z.matrixWorld),u.premultiply(S),d.extractRotation(u),R.halfWidth.set(z.width*.5,0,0),R.halfHeight.set(0,z.height*.5,0),R.halfWidth.applyMatrix4(d),R.halfHeight.applyMatrix4(d),A++}else if(z.isPointLight){const R=r.point[g];R.position.setFromMatrixPosition(z.matrixWorld),R.position.applyMatrix4(S),g++}else if(z.isHemisphereLight){const R=r.hemi[U];R.direction.setFromMatrixPosition(z.matrixWorld),R.direction.transformDirection(S),U++}}}return{setup:h,setupView:m,state:r}}function X1(s){const t=new KC(s),i=[],r=[],l=[];function u(g){v.camera=g,i.length=0,r.length=0,l.length=0}function d(g){i.push(g)}function h(g){r.push(g)}function m(g){l.push(g)}function p(){t.setup(i)}function _(g){t.setupView(i,g)}const v={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:p,setupLightsView:_,pushLight:d,pushShadow:h,pushLightProbeGrid:m}}function QC(s){let t=new WeakMap;function i(l,u=0){const d=t.get(l);let h;return d===void 0?(h=new X1(s),t.set(l,[h])):u>=d.length?(h=new X1(s),d.push(h)):h=d[u],h}function r(){t=new WeakMap}return{get:i,dispose:r}}const JC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$C=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eN=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],tN=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],j1=new on,Vl=new he,Fp=new he;function nN(s,t,i){let r=new US;const l=new Ct,u=new Ct,d=new un,h=new gA,m=new vA,p={},_=i.maxTextureSize,v={[zs]:ri,[ri]:zs,[Va]:Va},g=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:JC,fragmentShader:$C}),b=g.clone();b.defines.HORIZONTAL_PASS=1;const A=new ya;A.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new $i(A,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let M=this.type;this.render=function(w,O,E){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||w.length===0)return;this.type===a2&&(pt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ku);const C=s.getRenderTarget(),G=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Xa),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=M!==this.type;q&&O.traverse(function(ce){ce.material&&(Array.isArray(ce.material)?ce.material.forEach(Q=>Q.needsUpdate=!0):ce.material.needsUpdate=!0)});for(let ce=0,Q=w.length;ce<Q;ce++){const j=w[ce],W=j.shadow;if(W===void 0){pt("WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;l.copy(W.mapSize);const ae=W.getFrameExtents();l.multiply(ae),u.copy(W.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/ae.x),l.x=u.x*ae.x,W.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/ae.y),l.y=u.y*ae.y,W.mapSize.y=u.y));const ge=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=ge,W.map===null||q===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===jl){if(j.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _a(l.x,l.y,{format:Mr,type:qa,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),W.map.texture.name=j.name+".shadowMap",W.map.depthTexture=new Io(l.x,l.y,Ki),W.map.depthTexture.name=j.name+".shadowMapDepth",W.map.depthTexture.format=Wa,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pn,W.map.depthTexture.magFilter=Pn}else j.isPointLight?(W.map=new FS(l.x),W.map.depthTexture=new uA(l.x,xa)):(W.map=new _a(l.x,l.y),W.map.depthTexture=new Io(l.x,l.y,xa)),W.map.depthTexture.name=j.name+".shadowMap",W.map.depthTexture.format=Wa,this.type===Ku?(W.map.depthTexture.compareFunction=ge?h0:d0,W.map.depthTexture.minFilter=Hn,W.map.depthTexture.magFilter=Hn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pn,W.map.depthTexture.magFilter=Pn);W.camera.updateProjectionMatrix()}const re=W.map.isWebGLCubeRenderTarget?6:1;for(let Se=0;Se<re;Se++){if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,Se),s.clear();else{Se===0&&(s.setRenderTarget(W.map),s.clear());const Te=W.getViewport(Se);d.set(u.x*Te.x,u.y*Te.y,u.x*Te.z,u.y*Te.w),k.viewport(d)}if(j.isPointLight){const Te=W.camera,nt=W.matrix,H=j.distance||Te.far;H!==Te.far&&(Te.far=H,Te.updateProjectionMatrix()),Vl.setFromMatrixPosition(j.matrixWorld),Te.position.copy(Vl),Fp.copy(Te.position),Fp.add(eN[Se]),Te.up.copy(tN[Se]),Te.lookAt(Fp),Te.updateMatrixWorld(),nt.makeTranslation(-Vl.x,-Vl.y,-Vl.z),j1.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(j1,Te.coordinateSystem,Te.reversedDepth)}else W.updateMatrices(j);r=W.getFrustum(),R(O,E,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===jl&&P(W,E),W.needsUpdate=!1}M=this.type,S.needsUpdate=!1,s.setRenderTarget(C,G,B)};function P(w,O){const E=t.update(U);g.defines.VSM_SAMPLES!==w.blurSamples&&(g.defines.VSM_SAMPLES=w.blurSamples,b.defines.VSM_SAMPLES=w.blurSamples,g.needsUpdate=!0,b.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _a(l.x,l.y,{format:Mr,type:qa})),g.uniforms.shadow_pass.value=w.map.depthTexture,g.uniforms.resolution.value=w.mapSize,g.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(O,null,E,g,U,null),b.uniforms.shadow_pass.value=w.mapPass.texture,b.uniforms.resolution.value=w.mapSize,b.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(O,null,E,b,U,null)}function z(w,O,E,C){let G=null;const B=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)G=B;else if(G=E.isPointLight===!0?m:h,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const k=G.uuid,q=O.uuid;let ce=p[k];ce===void 0&&(ce={},p[k]=ce);let Q=ce[q];Q===void 0&&(Q=G.clone(),ce[q]=Q,O.addEventListener("dispose",L)),G=Q}if(G.visible=O.visible,G.wireframe=O.wireframe,C===jl?G.side=O.shadowSide!==null?O.shadowSide:O.side:G.side=O.shadowSide!==null?O.shadowSide:v[O.side],G.alphaMap=O.alphaMap,G.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,G.map=O.map,G.clipShadows=O.clipShadows,G.clippingPlanes=O.clippingPlanes,G.clipIntersection=O.clipIntersection,G.displacementMap=O.displacementMap,G.displacementScale=O.displacementScale,G.displacementBias=O.displacementBias,G.wireframeLinewidth=O.wireframeLinewidth,G.linewidth=O.linewidth,E.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const k=s.properties.get(G);k.light=E}return G}function R(w,O,E,C,G){if(w.visible===!1)return;if(w.layers.test(O.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&G===jl)&&(!w.frustumCulled||r.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const q=t.update(w),ce=w.material;if(Array.isArray(ce)){const Q=q.groups;for(let j=0,W=Q.length;j<W;j++){const ae=Q[j],ge=ce[ae.materialIndex];if(ge&&ge.visible){const re=z(w,ge,C,G);w.onBeforeShadow(s,w,O,E,q,re,ae),s.renderBufferDirect(E,null,q,re,w,ae),w.onAfterShadow(s,w,O,E,q,re,ae)}}}else if(ce.visible){const Q=z(w,ce,C,G);w.onBeforeShadow(s,w,O,E,q,Q,null),s.renderBufferDirect(E,null,q,Q,w,null),w.onAfterShadow(s,w,O,E,q,Q,null)}}const k=w.children;for(let q=0,ce=k.length;q<ce;q++)R(k[q],O,E,C,G)}function L(w){w.target.removeEventListener("dispose",L);for(const E in p){const C=p[E],G=w.target.uuid;G in C&&(C[G].dispose(),delete C[G])}}}function iN(s,t){function i(){let $=!1;const we=new un;let ye=null;const ze=new un(0,0,0,0);return{setMask:function(Ve){ye!==Ve&&!$&&(s.colorMask(Ve,Ve,Ve,Ve),ye=Ve)},setLocked:function(Ve){$=Ve},setClear:function(Ve,Re,Ze,Fe,Pt){Pt===!0&&(Ve*=Fe,Re*=Fe,Ze*=Fe),we.set(Ve,Re,Ze,Fe),ze.equals(we)===!1&&(s.clearColor(Ve,Re,Ze,Fe),ze.copy(we))},reset:function(){$=!1,ye=null,ze.set(-1,0,0,0)}}}function r(){let $=!1,we=!1,ye=null,ze=null,Ve=null;return{setReversed:function(Re){if(we!==Re){const Ze=t.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),we=Re;const Fe=Ve;Ve=null,this.setClear(Fe)}},getReversed:function(){return we},setTest:function(Re){Re?xe(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(Re){ye!==Re&&!$&&(s.depthMask(Re),ye=Re)},setFunc:function(Re){if(we&&(Re=I2[Re]),ze!==Re){switch(Re){case rm:s.depthFunc(s.NEVER);break;case om:s.depthFunc(s.ALWAYS);break;case lm:s.depthFunc(s.LESS);break;case Po:s.depthFunc(s.LEQUAL);break;case cm:s.depthFunc(s.EQUAL);break;case um:s.depthFunc(s.GEQUAL);break;case fm:s.depthFunc(s.GREATER);break;case dm:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ze=Re}},setLocked:function(Re){$=Re},setClear:function(Re){Ve!==Re&&(Ve=Re,we&&(Re=1-Re),s.clearDepth(Re))},reset:function(){$=!1,ye=null,ze=null,Ve=null,we=!1}}}function l(){let $=!1,we=null,ye=null,ze=null,Ve=null,Re=null,Ze=null,Fe=null,Pt=null;return{setTest:function(vt){$||(vt?xe(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(vt){we!==vt&&!$&&(s.stencilMask(vt),we=vt)},setFunc:function(vt,Kn,Qn){(ye!==vt||ze!==Kn||Ve!==Qn)&&(s.stencilFunc(vt,Kn,Qn),ye=vt,ze=Kn,Ve=Qn)},setOp:function(vt,Kn,Qn){(Re!==vt||Ze!==Kn||Fe!==Qn)&&(s.stencilOp(vt,Kn,Qn),Re=vt,Ze=Kn,Fe=Qn)},setLocked:function(vt){$=vt},setClear:function(vt){Pt!==vt&&(s.clearStencil(vt),Pt=vt)},reset:function(){$=!1,we=null,ye=null,ze=null,Ve=null,Re=null,Ze=null,Fe=null,Pt=null}}}const u=new i,d=new r,h=new l,m=new WeakMap,p=new WeakMap;let _={},v={},g={},b=new WeakMap,A=[],U=null,S=!1,M=null,P=null,z=null,R=null,L=null,w=null,O=null,E=new Vt(0,0,0),C=0,G=!1,B=null,k=null,q=null,ce=null,Q=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ae=0;const ge=s.getParameter(s.VERSION);ge.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ge)[1]),W=ae>=1):ge.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),W=ae>=2);let re=null,Se={};const Te=s.getParameter(s.SCISSOR_BOX),nt=s.getParameter(s.VIEWPORT),H=new un().fromArray(Te),fe=new un().fromArray(nt);function X($,we,ye,ze){const Ve=new Uint8Array(4),Re=s.createTexture();s.bindTexture($,Re),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ze=0;Ze<ye;Ze++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(we,0,s.RGBA,1,1,ze,0,s.RGBA,s.UNSIGNED_BYTE,Ve):s.texImage2D(we+Ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ve);return Re}const pe={};pe[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),xe(s.DEPTH_TEST),d.setFunc(Po),ot(!1),st(Xx),xe(s.CULL_FACE),et(Xa);function xe($){_[$]!==!0&&(s.enable($),_[$]=!0)}function Oe($){_[$]!==!1&&(s.disable($),_[$]=!1)}function He($,we){return g[$]!==we?(s.bindFramebuffer($,we),g[$]=we,$===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=we),$===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=we),!0):!1}function Ae($,we){let ye=A,ze=!1;if($){ye=b.get(we),ye===void 0&&(ye=[],b.set(we,ye));const Ve=$.textures;if(ye.length!==Ve.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let Re=0,Ze=Ve.length;Re<Ze;Re++)ye[Re]=s.COLOR_ATTACHMENT0+Re;ye.length=Ve.length,ze=!0}}else ye[0]!==s.BACK&&(ye[0]=s.BACK,ze=!0);ze&&s.drawBuffers(ye)}function Xe($){return U!==$?(s.useProgram($),U=$,!0):!1}const ft={[pr]:s.FUNC_ADD,[r2]:s.FUNC_SUBTRACT,[o2]:s.FUNC_REVERSE_SUBTRACT};ft[l2]=s.MIN,ft[c2]=s.MAX;const Mt={[u2]:s.ZERO,[f2]:s.ONE,[d2]:s.SRC_COLOR,[am]:s.SRC_ALPHA,[_2]:s.SRC_ALPHA_SATURATE,[g2]:s.DST_COLOR,[p2]:s.DST_ALPHA,[h2]:s.ONE_MINUS_SRC_COLOR,[sm]:s.ONE_MINUS_SRC_ALPHA,[v2]:s.ONE_MINUS_DST_COLOR,[m2]:s.ONE_MINUS_DST_ALPHA,[x2]:s.CONSTANT_COLOR,[y2]:s.ONE_MINUS_CONSTANT_COLOR,[S2]:s.CONSTANT_ALPHA,[M2]:s.ONE_MINUS_CONSTANT_ALPHA};function et($,we,ye,ze,Ve,Re,Ze,Fe,Pt,vt){if($===Xa){S===!0&&(Oe(s.BLEND),S=!1);return}if(S===!1&&(xe(s.BLEND),S=!0),$!==s2){if($!==M||vt!==G){if((P!==pr||L!==pr)&&(s.blendEquation(s.FUNC_ADD),P=pr,L=pr),vt)switch($){case Do:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jx:s.blendFunc(s.ONE,s.ONE);break;case qx:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wx:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",$);break}else switch($){case Do:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jx:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case qx:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wx:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",$);break}z=null,R=null,w=null,O=null,E.set(0,0,0),C=0,M=$,G=vt}return}Ve=Ve||we,Re=Re||ye,Ze=Ze||ze,(we!==P||Ve!==L)&&(s.blendEquationSeparate(ft[we],ft[Ve]),P=we,L=Ve),(ye!==z||ze!==R||Re!==w||Ze!==O)&&(s.blendFuncSeparate(Mt[ye],Mt[ze],Mt[Re],Mt[Ze]),z=ye,R=ze,w=Re,O=Ze),(Fe.equals(E)===!1||Pt!==C)&&(s.blendColor(Fe.r,Fe.g,Fe.b,Pt),E.copy(Fe),C=Pt),M=$,G=!1}function at($,we){$.side===Va?Oe(s.CULL_FACE):xe(s.CULL_FACE);let ye=$.side===ri;we&&(ye=!ye),ot(ye),$.blending===Do&&$.transparent===!1?et(Xa):et($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),d.setFunc($.depthFunc),d.setTest($.depthTest),d.setMask($.depthWrite),u.setMask($.colorWrite);const ze=$.stencilWrite;h.setTest(ze),ze&&(h.setMask($.stencilWriteMask),h.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),h.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),jt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot($){B!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),B=$)}function st($){$!==n2?(xe(s.CULL_FACE),$!==k&&($===Xx?s.cullFace(s.BACK):$===i2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),k=$}function mt($){$!==q&&(W&&s.lineWidth($),q=$)}function jt($,we,ye){$?(xe(s.POLYGON_OFFSET_FILL),(ce!==we||Q!==ye)&&(ce=we,Q=ye,d.getReversed()&&(we=-we),s.polygonOffset(we,ye))):Oe(s.POLYGON_OFFSET_FILL)}function ct($){$?xe(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function Ft($){$===void 0&&($=s.TEXTURE0+j-1),re!==$&&(s.activeTexture($),re=$)}function K($,we,ye){ye===void 0&&(re===null?ye=s.TEXTURE0+j-1:ye=re);let ze=Se[ye];ze===void 0&&(ze={type:void 0,texture:void 0},Se[ye]=ze),(ze.type!==$||ze.texture!==we)&&(re!==ye&&(s.activeTexture(ye),re=ye),s.bindTexture($,we||pe[$]),ze.type=$,ze.texture=we)}function nn(){const $=Se[re];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Tt(){try{s.compressedTexImage2D(...arguments)}catch($){Bt("WebGLState:",$)}}function I(){try{s.compressedTexImage3D(...arguments)}catch($){Bt("WebGLState:",$)}}function T(){try{s.texSubImage2D(...arguments)}catch($){Bt("WebGLState:",$)}}function se(){try{s.texSubImage3D(...arguments)}catch($){Bt("WebGLState:",$)}}function oe(){try{s.compressedTexSubImage2D(...arguments)}catch($){Bt("WebGLState:",$)}}function me(){try{s.compressedTexSubImage3D(...arguments)}catch($){Bt("WebGLState:",$)}}function Ce(){try{s.texStorage2D(...arguments)}catch($){Bt("WebGLState:",$)}}function Pe(){try{s.texStorage3D(...arguments)}catch($){Bt("WebGLState:",$)}}function ve(){try{s.texImage2D(...arguments)}catch($){Bt("WebGLState:",$)}}function _e(){try{s.texImage3D(...arguments)}catch($){Bt("WebGLState:",$)}}function Ue($){return v[$]!==void 0?v[$]:s.getParameter($)}function Qe($,we){v[$]!==we&&(s.pixelStorei($,we),v[$]=we)}function Ie($){H.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),H.copy($))}function De($){fe.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),fe.copy($))}function Ge($,we){let ye=p.get(we);ye===void 0&&(ye=new WeakMap,p.set(we,ye));let ze=ye.get($);ze===void 0&&(ze=s.getUniformBlockIndex(we,$.name),ye.set($,ze))}function lt($,we){const ze=p.get(we).get($);m.get(we)!==ze&&(s.uniformBlockBinding(we,ze,$.__bindingPointIndex),m.set(we,ze))}function it(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),_={},v={},re=null,Se={},g={},b=new WeakMap,A=[],U=null,S=!1,M=null,P=null,z=null,R=null,L=null,w=null,O=null,E=new Vt(0,0,0),C=0,G=!1,B=null,k=null,q=null,ce=null,Q=null,H.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:xe,disable:Oe,bindFramebuffer:He,drawBuffers:Ae,useProgram:Xe,setBlending:et,setMaterial:at,setFlipSided:ot,setCullFace:st,setLineWidth:mt,setPolygonOffset:jt,setScissorTest:ct,activeTexture:Ft,bindTexture:K,unbindTexture:nn,compressedTexImage2D:Tt,compressedTexImage3D:I,texImage2D:ve,texImage3D:_e,pixelStorei:Qe,getParameter:Ue,updateUBOMapping:Ge,uniformBlockBinding:lt,texStorage2D:Ce,texStorage3D:Pe,texSubImage2D:T,texSubImage3D:se,compressedTexSubImage2D:oe,compressedTexSubImage3D:me,scissor:Ie,viewport:De,reset:it}}function aN(s,t,i,r,l,u,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ct,_=new WeakMap,v=new Set;let g;const b=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function U(I,T){return A?new OffscreenCanvas(I,T):gf("canvas")}function S(I,T,se){let oe=1;const me=Tt(I);if((me.width>se||me.height>se)&&(oe=se/Math.max(me.width,me.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ce=Math.floor(oe*me.width),Pe=Math.floor(oe*me.height);g===void 0&&(g=U(Ce,Pe));const ve=T?U(Ce,Pe):g;return ve.width=Ce,ve.height=Pe,ve.getContext("2d").drawImage(I,0,0,Ce,Pe),pt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ce+"x"+Pe+")."),ve}else return"data"in I&&pt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function M(I){return I.generateMipmaps}function P(I){s.generateMipmap(I)}function z(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(I,T,se,oe,me,Ce=!1){if(I!==null){if(s[I]!==void 0)return s[I];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Pe;oe&&(Pe=t.get("EXT_texture_norm16"),Pe||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=T;if(T===s.RED&&(se===s.FLOAT&&(ve=s.R32F),se===s.HALF_FLOAT&&(ve=s.R16F),se===s.UNSIGNED_BYTE&&(ve=s.R8),se===s.UNSIGNED_SHORT&&Pe&&(ve=Pe.R16_EXT),se===s.SHORT&&Pe&&(ve=Pe.R16_SNORM_EXT)),T===s.RED_INTEGER&&(se===s.UNSIGNED_BYTE&&(ve=s.R8UI),se===s.UNSIGNED_SHORT&&(ve=s.R16UI),se===s.UNSIGNED_INT&&(ve=s.R32UI),se===s.BYTE&&(ve=s.R8I),se===s.SHORT&&(ve=s.R16I),se===s.INT&&(ve=s.R32I)),T===s.RG&&(se===s.FLOAT&&(ve=s.RG32F),se===s.HALF_FLOAT&&(ve=s.RG16F),se===s.UNSIGNED_BYTE&&(ve=s.RG8),se===s.UNSIGNED_SHORT&&Pe&&(ve=Pe.RG16_EXT),se===s.SHORT&&Pe&&(ve=Pe.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(se===s.UNSIGNED_BYTE&&(ve=s.RG8UI),se===s.UNSIGNED_SHORT&&(ve=s.RG16UI),se===s.UNSIGNED_INT&&(ve=s.RG32UI),se===s.BYTE&&(ve=s.RG8I),se===s.SHORT&&(ve=s.RG16I),se===s.INT&&(ve=s.RG32I)),T===s.RGB_INTEGER&&(se===s.UNSIGNED_BYTE&&(ve=s.RGB8UI),se===s.UNSIGNED_SHORT&&(ve=s.RGB16UI),se===s.UNSIGNED_INT&&(ve=s.RGB32UI),se===s.BYTE&&(ve=s.RGB8I),se===s.SHORT&&(ve=s.RGB16I),se===s.INT&&(ve=s.RGB32I)),T===s.RGBA_INTEGER&&(se===s.UNSIGNED_BYTE&&(ve=s.RGBA8UI),se===s.UNSIGNED_SHORT&&(ve=s.RGBA16UI),se===s.UNSIGNED_INT&&(ve=s.RGBA32UI),se===s.BYTE&&(ve=s.RGBA8I),se===s.SHORT&&(ve=s.RGBA16I),se===s.INT&&(ve=s.RGBA32I)),T===s.RGB&&(se===s.UNSIGNED_SHORT&&Pe&&(ve=Pe.RGB16_EXT),se===s.SHORT&&Pe&&(ve=Pe.RGB16_SNORM_EXT),se===s.UNSIGNED_INT_5_9_9_9_REV&&(ve=s.RGB9_E5),se===s.UNSIGNED_INT_10F_11F_11F_REV&&(ve=s.R11F_G11F_B10F)),T===s.RGBA){const _e=Ce?pf:Ot.getTransfer(me);se===s.FLOAT&&(ve=s.RGBA32F),se===s.HALF_FLOAT&&(ve=s.RGBA16F),se===s.UNSIGNED_BYTE&&(ve=_e===Zt?s.SRGB8_ALPHA8:s.RGBA8),se===s.UNSIGNED_SHORT&&Pe&&(ve=Pe.RGBA16_EXT),se===s.SHORT&&Pe&&(ve=Pe.RGBA16_SNORM_EXT),se===s.UNSIGNED_SHORT_4_4_4_4&&(ve=s.RGBA4),se===s.UNSIGNED_SHORT_5_5_5_1&&(ve=s.RGB5_A1)}return(ve===s.R16F||ve===s.R32F||ve===s.RG16F||ve===s.RG32F||ve===s.RGBA16F||ve===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ve}function L(I,T){let se;return I?T===null||T===xa||T===Jl?se=s.DEPTH24_STENCIL8:T===Ki?se=s.DEPTH32F_STENCIL8:T===Ql&&(se=s.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xa||T===Jl?se=s.DEPTH_COMPONENT24:T===Ki?se=s.DEPTH_COMPONENT32F:T===Ql&&(se=s.DEPTH_COMPONENT16),se}function w(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pn&&I.minFilter!==Hn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function O(I){const T=I.target;T.removeEventListener("dispose",O),C(T),T.isVideoTexture&&_.delete(T),T.isHTMLTexture&&v.delete(T)}function E(I){const T=I.target;T.removeEventListener("dispose",E),B(T)}function C(I){const T=r.get(I);if(T.__webglInit===void 0)return;const se=I.source,oe=b.get(se);if(oe){const me=oe[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&G(I),Object.keys(oe).length===0&&b.delete(se)}r.remove(I)}function G(I){const T=r.get(I);s.deleteTexture(T.__webglTexture);const se=I.source,oe=b.get(se);delete oe[T.__cacheKey],d.memory.textures--}function B(I){const T=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let me=0;me<T.__webglFramebuffer[oe].length;me++)s.deleteFramebuffer(T.__webglFramebuffer[oe][me]);else s.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)s.deleteFramebuffer(T.__webglFramebuffer[oe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=I.textures;for(let oe=0,me=se.length;oe<me;oe++){const Ce=r.get(se[oe]);Ce.__webglTexture&&(s.deleteTexture(Ce.__webglTexture),d.memory.textures--),r.remove(se[oe])}r.remove(I)}let k=0;function q(){k=0}function ce(){return k}function Q(I){k=I}function j(){const I=k;return I>=l.maxTextures&&pt("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+l.maxTextures),k+=1,I}function W(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ae(I,T){const se=r.get(I);if(I.isVideoTexture&&K(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&se.__version!==I.version){const oe=I.image;if(oe===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(se,I,T);return}}else I.isExternalTexture&&(se.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(s.TEXTURE_2D,se.__webglTexture,s.TEXTURE0+T)}function ge(I,T){const se=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&se.__version!==I.version){Oe(se,I,T);return}else I.isExternalTexture&&(se.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(s.TEXTURE_2D_ARRAY,se.__webglTexture,s.TEXTURE0+T)}function re(I,T){const se=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&se.__version!==I.version){Oe(se,I,T);return}i.bindTexture(s.TEXTURE_3D,se.__webglTexture,s.TEXTURE0+T)}function Se(I,T){const se=r.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&se.__version!==I.version){He(se,I,T);return}i.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture,s.TEXTURE0+T)}const Te={[hm]:s.REPEAT,[ka]:s.CLAMP_TO_EDGE,[pm]:s.MIRRORED_REPEAT},nt={[Pn]:s.NEAREST,[T2]:s.NEAREST_MIPMAP_NEAREST,[bu]:s.NEAREST_MIPMAP_LINEAR,[Hn]:s.LINEAR,[cp]:s.LINEAR_MIPMAP_NEAREST,[vr]:s.LINEAR_MIPMAP_LINEAR},H={[w2]:s.NEVER,[L2]:s.ALWAYS,[C2]:s.LESS,[d0]:s.LEQUAL,[N2]:s.EQUAL,[h0]:s.GEQUAL,[D2]:s.GREATER,[U2]:s.NOTEQUAL};function fe(I,T){if(T.type===Ki&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Hn||T.magFilter===cp||T.magFilter===bu||T.magFilter===vr||T.minFilter===Hn||T.minFilter===cp||T.minFilter===bu||T.minFilter===vr)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Te[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Te[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Te[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,nt[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,nt[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,H[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==bu&&T.minFilter!==vr||T.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const se=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function X(I,T){let se=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",O));const oe=T.source;let me=b.get(oe);me===void 0&&(me={},b.set(oe,me));const Ce=W(T);if(Ce!==I.__cacheKey){me[Ce]===void 0&&(me[Ce]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,se=!0),me[Ce].usedTimes++;const Pe=me[I.__cacheKey];Pe!==void 0&&(me[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&G(T)),I.__cacheKey=Ce,I.__webglTexture=me[Ce].texture}return se}function pe(I,T,se){return Math.floor(Math.floor(I/se)/T)}function xe(I,T,se,oe){const Ce=I.updateRanges;if(Ce.length===0)i.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,se,oe,T.data);else{Ce.sort((Qe,Ie)=>Qe.start-Ie.start);let Pe=0;for(let Qe=1;Qe<Ce.length;Qe++){const Ie=Ce[Pe],De=Ce[Qe],Ge=Ie.start+Ie.count,lt=pe(De.start,T.width,4),it=pe(Ie.start,T.width,4);De.start<=Ge+1&&lt===it&&pe(De.start+De.count-1,T.width,4)===lt?Ie.count=Math.max(Ie.count,De.start+De.count-Ie.start):(++Pe,Ce[Pe]=De)}Ce.length=Pe+1;const ve=i.getParameter(s.UNPACK_ROW_LENGTH),_e=i.getParameter(s.UNPACK_SKIP_PIXELS),Ue=i.getParameter(s.UNPACK_SKIP_ROWS);i.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Qe=0,Ie=Ce.length;Qe<Ie;Qe++){const De=Ce[Qe],Ge=Math.floor(De.start/4),lt=Math.ceil(De.count/4),it=Ge%T.width,$=Math.floor(Ge/T.width),we=lt,ye=1;i.pixelStorei(s.UNPACK_SKIP_PIXELS,it),i.pixelStorei(s.UNPACK_SKIP_ROWS,$),i.texSubImage2D(s.TEXTURE_2D,0,it,$,we,ye,se,oe,T.data)}I.clearUpdateRanges(),i.pixelStorei(s.UNPACK_ROW_LENGTH,ve),i.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function Oe(I,T,se){let oe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=s.TEXTURE_3D);const me=X(I,T),Ce=T.source;i.bindTexture(oe,I.__webglTexture,s.TEXTURE0+se);const Pe=r.get(Ce);if(Ce.version!==Pe.__version||me===!0){if(i.activeTexture(s.TEXTURE0+se),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ye=Ot.getPrimaries(Ot.workingColorSpace),ze=T.colorSpace===Us?null:Ot.getPrimaries(T.colorSpace),Ve=T.colorSpace===Us||ye===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}i.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let _e=S(T.image,!1,l.maxTextureSize);_e=nn(T,_e);const Ue=u.convert(T.format,T.colorSpace),Qe=u.convert(T.type);let Ie=R(T.internalFormat,Ue,Qe,T.normalized,T.colorSpace,T.isVideoTexture);fe(oe,T);let De;const Ge=T.mipmaps,lt=T.isVideoTexture!==!0,it=Pe.__version===void 0||me===!0,$=Ce.dataReady,we=w(T,_e);if(T.isDepthTexture)Ie=L(T.format===_r,T.type),it&&(lt?i.texStorage2D(s.TEXTURE_2D,1,Ie,_e.width,_e.height):i.texImage2D(s.TEXTURE_2D,0,Ie,_e.width,_e.height,0,Ue,Qe,null));else if(T.isDataTexture)if(Ge.length>0){lt&&it&&i.texStorage2D(s.TEXTURE_2D,we,Ie,Ge[0].width,Ge[0].height);for(let ye=0,ze=Ge.length;ye<ze;ye++)De=Ge[ye],lt?$&&i.texSubImage2D(s.TEXTURE_2D,ye,0,0,De.width,De.height,Ue,Qe,De.data):i.texImage2D(s.TEXTURE_2D,ye,Ie,De.width,De.height,0,Ue,Qe,De.data);T.generateMipmaps=!1}else lt?(it&&i.texStorage2D(s.TEXTURE_2D,we,Ie,_e.width,_e.height),$&&xe(T,_e,Ue,Qe)):i.texImage2D(s.TEXTURE_2D,0,Ie,_e.width,_e.height,0,Ue,Qe,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&it&&i.texStorage3D(s.TEXTURE_2D_ARRAY,we,Ie,Ge[0].width,Ge[0].height,_e.depth);for(let ye=0,ze=Ge.length;ye<ze;ye++)if(De=Ge[ye],T.format!==Qi)if(Ue!==null)if(lt){if($)if(T.layerUpdates.size>0){const Ve=M1(De.width,De.height,T.format,T.type);for(const Re of T.layerUpdates){const Ze=De.data.subarray(Re*Ve/De.data.BYTES_PER_ELEMENT,(Re+1)*Ve/De.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Re,De.width,De.height,1,Ue,Ze)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,De.width,De.height,_e.depth,Ue,De.data)}else i.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,Ie,De.width,De.height,_e.depth,0,De.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?$&&i.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,De.width,De.height,_e.depth,Ue,Qe,De.data):i.texImage3D(s.TEXTURE_2D_ARRAY,ye,Ie,De.width,De.height,_e.depth,0,Ue,Qe,De.data)}else{lt&&it&&i.texStorage2D(s.TEXTURE_2D,we,Ie,Ge[0].width,Ge[0].height);for(let ye=0,ze=Ge.length;ye<ze;ye++)De=Ge[ye],T.format!==Qi?Ue!==null?lt?$&&i.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,De.width,De.height,Ue,De.data):i.compressedTexImage2D(s.TEXTURE_2D,ye,Ie,De.width,De.height,0,De.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?$&&i.texSubImage2D(s.TEXTURE_2D,ye,0,0,De.width,De.height,Ue,Qe,De.data):i.texImage2D(s.TEXTURE_2D,ye,Ie,De.width,De.height,0,Ue,Qe,De.data)}else if(T.isDataArrayTexture)if(lt){if(it&&i.texStorage3D(s.TEXTURE_2D_ARRAY,we,Ie,_e.width,_e.height,_e.depth),$)if(T.layerUpdates.size>0){const ye=M1(_e.width,_e.height,T.format,T.type);for(const ze of T.layerUpdates){const Ve=_e.data.subarray(ze*ye/_e.data.BYTES_PER_ELEMENT,(ze+1)*ye/_e.data.BYTES_PER_ELEMENT);i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ze,_e.width,_e.height,1,Ue,Qe,Ve)}T.clearLayerUpdates()}else i.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ue,Qe,_e.data)}else i.texImage3D(s.TEXTURE_2D_ARRAY,0,Ie,_e.width,_e.height,_e.depth,0,Ue,Qe,_e.data);else if(T.isData3DTexture)lt?(it&&i.texStorage3D(s.TEXTURE_3D,we,Ie,_e.width,_e.height,_e.depth),$&&i.texSubImage3D(s.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ue,Qe,_e.data)):i.texImage3D(s.TEXTURE_3D,0,Ie,_e.width,_e.height,_e.depth,0,Ue,Qe,_e.data);else if(T.isFramebufferTexture){if(it)if(lt)i.texStorage2D(s.TEXTURE_2D,we,Ie,_e.width,_e.height);else{let ye=_e.width,ze=_e.height;for(let Ve=0;Ve<we;Ve++)i.texImage2D(s.TEXTURE_2D,Ve,Ie,ye,ze,0,Ue,Qe,null),ye>>=1,ze>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const ye=s.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),_e.parentNode!==ye){ye.appendChild(_e),v.add(T),ye.onpaint=ze=>{const Ve=ze.changedElements;for(const Re of v)Ve.includes(Re.image)&&(Re.needsUpdate=!0)},ye.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,_e);else{const Ve=s.RGBA,Re=s.RGBA,Ze=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ve,Re,Ze,_e)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(lt&&it){const ye=Tt(Ge[0]);i.texStorage2D(s.TEXTURE_2D,we,Ie,ye.width,ye.height)}for(let ye=0,ze=Ge.length;ye<ze;ye++)De=Ge[ye],lt?$&&i.texSubImage2D(s.TEXTURE_2D,ye,0,0,Ue,Qe,De):i.texImage2D(s.TEXTURE_2D,ye,Ie,Ue,Qe,De);T.generateMipmaps=!1}else if(lt){if(it){const ye=Tt(_e);i.texStorage2D(s.TEXTURE_2D,we,Ie,ye.width,ye.height)}$&&i.texSubImage2D(s.TEXTURE_2D,0,0,0,Ue,Qe,_e)}else i.texImage2D(s.TEXTURE_2D,0,Ie,Ue,Qe,_e);M(T)&&P(oe),Pe.__version=Ce.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function He(I,T,se){if(T.image.length!==6)return;const oe=X(I,T),me=T.source;i.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+se);const Ce=r.get(me);if(me.version!==Ce.__version||oe===!0){i.activeTexture(s.TEXTURE0+se);const Pe=Ot.getPrimaries(Ot.workingColorSpace),ve=T.colorSpace===Us?null:Ot.getPrimaries(T.colorSpace),_e=T.colorSpace===Us||Pe===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;i.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,Qe=T.image[0]&&T.image[0].isDataTexture,Ie=[];for(let Re=0;Re<6;Re++)!Ue&&!Qe?Ie[Re]=S(T.image[Re],!0,l.maxCubemapSize):Ie[Re]=Qe?T.image[Re].image:T.image[Re],Ie[Re]=nn(T,Ie[Re]);const De=Ie[0],Ge=u.convert(T.format,T.colorSpace),lt=u.convert(T.type),it=R(T.internalFormat,Ge,lt,T.normalized,T.colorSpace),$=T.isVideoTexture!==!0,we=Ce.__version===void 0||oe===!0,ye=me.dataReady;let ze=w(T,De);fe(s.TEXTURE_CUBE_MAP,T);let Ve;if(Ue){$&&we&&i.texStorage2D(s.TEXTURE_CUBE_MAP,ze,it,De.width,De.height);for(let Re=0;Re<6;Re++){Ve=Ie[Re].mipmaps;for(let Ze=0;Ze<Ve.length;Ze++){const Fe=Ve[Ze];T.format!==Qi?Ge!==null?$?ye&&i.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze,0,0,Fe.width,Fe.height,Ge,Fe.data):i.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze,it,Fe.width,Fe.height,0,Fe.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?ye&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze,0,0,Fe.width,Fe.height,Ge,lt,Fe.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze,it,Fe.width,Fe.height,0,Ge,lt,Fe.data)}}}else{if(Ve=T.mipmaps,$&&we){Ve.length>0&&ze++;const Re=Tt(Ie[0]);i.texStorage2D(s.TEXTURE_CUBE_MAP,ze,it,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Qe){$?ye&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Ie[Re].width,Ie[Re].height,Ge,lt,Ie[Re].data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,it,Ie[Re].width,Ie[Re].height,0,Ge,lt,Ie[Re].data);for(let Ze=0;Ze<Ve.length;Ze++){const Pt=Ve[Ze].image[Re].image;$?ye&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze+1,0,0,Pt.width,Pt.height,Ge,lt,Pt.data):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze+1,it,Pt.width,Pt.height,0,Ge,lt,Pt.data)}}else{$?ye&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Ge,lt,Ie[Re]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,it,Ge,lt,Ie[Re]);for(let Ze=0;Ze<Ve.length;Ze++){const Fe=Ve[Ze];$?ye&&i.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze+1,0,0,Ge,lt,Fe.image[Re]):i.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ze+1,it,Ge,lt,Fe.image[Re])}}}M(T)&&P(s.TEXTURE_CUBE_MAP),Ce.__version=me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ae(I,T,se,oe,me,Ce){const Pe=u.convert(se.format,se.colorSpace),ve=u.convert(se.type),_e=R(se.internalFormat,Pe,ve,se.normalized,se.colorSpace),Ue=r.get(T),Qe=r.get(se);if(Qe.__renderTarget=T,!Ue.__hasExternalTextures){const Ie=Math.max(1,T.width>>Ce),De=Math.max(1,T.height>>Ce);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?i.texImage3D(me,Ce,_e,Ie,De,T.depth,0,Pe,ve,null):i.texImage2D(me,Ce,_e,Ie,De,0,Pe,ve,null)}i.bindFramebuffer(s.FRAMEBUFFER,I),Ft(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,me,Qe.__webglTexture,0,ct(T)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,me,Qe.__webglTexture,Ce),i.bindFramebuffer(s.FRAMEBUFFER,null)}function Xe(I,T,se){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const oe=T.depthTexture,me=oe&&oe.isDepthTexture?oe.type:null,Ce=L(T.stencilBuffer,me),Pe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ft(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(T),Ce,T.width,T.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(T),Ce,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,I)}else{const oe=T.textures;for(let me=0;me<oe.length;me++){const Ce=oe[me],Pe=u.convert(Ce.format,Ce.colorSpace),ve=u.convert(Ce.type),_e=R(Ce.internalFormat,Pe,ve,Ce.normalized,Ce.colorSpace);Ft(T)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(T),_e,T.width,T.height):se?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(T),_e,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,_e,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(I,T,se){const oe=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(T.depthTexture);if(me.__renderTarget=T,(!me.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),oe){if(me.__webglInit===void 0&&(me.__webglInit=!0,T.depthTexture.addEventListener("dispose",O)),me.__webglTexture===void 0){me.__webglTexture=s.createTexture(),i.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),fe(s.TEXTURE_CUBE_MAP,T.depthTexture);const Ue=u.convert(T.depthTexture.format),Qe=u.convert(T.depthTexture.type);let Ie;T.depthTexture.format===Wa?Ie=s.DEPTH_COMPONENT24:T.depthTexture.format===_r&&(Ie=s.DEPTH24_STENCIL8);for(let De=0;De<6;De++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ie,T.width,T.height,0,Ue,Qe,null)}}else ae(T.depthTexture,0);const Ce=me.__webglTexture,Pe=ct(T),ve=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+se:s.TEXTURE_2D,_e=T.depthTexture.format===_r?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Wa)Ft(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ve,Ce,0,Pe):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ve,Ce,0);else if(T.depthTexture.format===_r)Ft(T)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_e,ve,Ce,0,Pe):s.framebufferTexture2D(s.FRAMEBUFFER,_e,ve,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(I){const T=r.get(I),se=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const oe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",me)};oe.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=oe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(se)for(let oe=0;oe<6;oe++)ft(T.__webglFramebuffer[oe],I,oe);else{const oe=I.texture.mipmaps;oe&&oe.length>0?ft(T.__webglFramebuffer[0],I,0):ft(T.__webglFramebuffer,I,0)}else if(se){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=s.createRenderbuffer(),Xe(T.__webglDepthbuffer[oe],I,!1);else{const me=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ce)}}else{const oe=I.texture.mipmaps;if(oe&&oe.length>0?i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Xe(T.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Ce)}}i.bindFramebuffer(s.FRAMEBUFFER,null)}function et(I,T,se){const oe=r.get(I);T!==void 0&&Ae(oe.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),se!==void 0&&Mt(I)}function at(I){const T=I.texture,se=r.get(I),oe=r.get(T);I.addEventListener("dispose",E);const me=I.textures,Ce=I.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=T.version,d.memory.textures++),Ce){se.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer[ve]=[];for(let _e=0;_e<T.mipmaps.length;_e++)se.__webglFramebuffer[ve][_e]=s.createFramebuffer()}else se.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)se.__webglFramebuffer[ve]=s.createFramebuffer()}else se.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let ve=0,_e=me.length;ve<_e;ve++){const Ue=r.get(me[ve]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),d.memory.textures++)}if(I.samples>0&&Ft(I)===!1){se.__webglMultisampledFramebuffer=s.createFramebuffer(),se.__webglColorRenderbuffer=[],i.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let ve=0;ve<me.length;ve++){const _e=me[ve];se.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,se.__webglColorRenderbuffer[ve]);const Ue=u.convert(_e.format,_e.colorSpace),Qe=u.convert(_e.type),Ie=R(_e.internalFormat,Ue,Qe,_e.normalized,_e.colorSpace,I.isXRRenderTarget===!0),De=ct(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,De,Ie,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,se.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(se.__webglDepthRenderbuffer=s.createRenderbuffer(),Xe(se.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){i.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),fe(s.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)Ae(se.__webglFramebuffer[ve][_e],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,_e);else Ae(se.__webglFramebuffer[ve],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);M(T)&&P(s.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Pe){for(let ve=0,_e=me.length;ve<_e;ve++){const Ue=me[ve],Qe=r.get(Ue);let Ie=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ie=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(Ie,Qe.__webglTexture),fe(Ie,Ue),Ae(se.__webglFramebuffer,I,Ue,s.COLOR_ATTACHMENT0+ve,Ie,0),M(Ue)&&P(Ie)}i.unbindTexture()}else{let ve=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ve=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),i.bindTexture(ve,oe.__webglTexture),fe(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)Ae(se.__webglFramebuffer[_e],I,T,s.COLOR_ATTACHMENT0,ve,_e);else Ae(se.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,ve,0);M(T)&&P(ve),i.unbindTexture()}I.depthBuffer&&Mt(I)}function ot(I){const T=I.textures;for(let se=0,oe=T.length;se<oe;se++){const me=T[se];if(M(me)){const Ce=z(I),Pe=r.get(me).__webglTexture;i.bindTexture(Ce,Pe),P(Ce),i.unbindTexture()}}}const st=[],mt=[];function jt(I){if(I.samples>0){if(Ft(I)===!1){const T=I.textures,se=I.width,oe=I.height;let me=s.COLOR_BUFFER_BIT;const Ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(I),ve=T.length>1;if(ve)for(let Ue=0;Ue<T.length;Ue++)i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);i.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const _e=I.texture.mipmaps;_e&&_e.length>0?i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);const Qe=r.get(T[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qe,0)}s.blitFramebuffer(0,0,se,oe,0,0,se,oe,me,s.NEAREST),m===!0&&(st.length=0,mt.length=0,st.push(s.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push(Ce),mt.push(Ce),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,mt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(i.bindFramebuffer(s.READ_FRAMEBUFFER,null),i.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Ue=0;Ue<T.length;Ue++){i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);const Qe=r.get(T[Ue]).__webglTexture;i.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,Qe,0)}i.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&m){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ct(I){return Math.min(l.maxSamples,I.samples)}function Ft(I){const T=r.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function K(I){const T=d.render.frame;_.get(I)!==T&&(_.set(I,T),I.update())}function nn(I,T){const se=I.colorSpace,oe=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||se!==hf&&se!==Us&&(Ot.getTransfer(se)===Zt?(oe!==Qi||me!==Di)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",se)),T}function Tt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.getTextureUnits=ce,this.setTextureUnits=Q,this.setTexture2D=ae,this.setTexture2DArray=ge,this.setTexture3D=re,this.setTextureCube=Se,this.rebindTextures=et,this.setupRenderTarget=at,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ft,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function sN(s,t){function i(r,l=Us){let u;const d=Ot.getTransfer(l);if(r===Di)return s.UNSIGNED_BYTE;if(r===r0)return s.UNSIGNED_SHORT_4_4_4_4;if(r===o0)return s.UNSIGNED_SHORT_5_5_5_1;if(r===yS)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===SS)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===_S)return s.BYTE;if(r===xS)return s.SHORT;if(r===Ql)return s.UNSIGNED_SHORT;if(r===s0)return s.INT;if(r===xa)return s.UNSIGNED_INT;if(r===Ki)return s.FLOAT;if(r===qa)return s.HALF_FLOAT;if(r===MS)return s.ALPHA;if(r===bS)return s.RGB;if(r===Qi)return s.RGBA;if(r===Wa)return s.DEPTH_COMPONENT;if(r===_r)return s.DEPTH_STENCIL;if(r===l0)return s.RED;if(r===c0)return s.RED_INTEGER;if(r===Mr)return s.RG;if(r===u0)return s.RG_INTEGER;if(r===f0)return s.RGBA_INTEGER;if(r===Qu||r===Ju||r===$u||r===ef)if(d===Zt)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===Qu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ju)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$u)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ef)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===Qu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ju)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$u)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ef)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===mm||r===gm||r===vm||r===_m)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===mm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===gm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vm)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_m)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xm||r===ym||r===Sm||r===Mm||r===bm||r===ff||r===Em)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(r===xm||r===ym)return d===Zt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===Sm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(r===Mm)return u.COMPRESSED_R11_EAC;if(r===bm)return u.COMPRESSED_SIGNED_R11_EAC;if(r===ff)return u.COMPRESSED_RG11_EAC;if(r===Em)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Tm||r===Am||r===Rm||r===wm||r===Cm||r===Nm||r===Dm||r===Um||r===Lm||r===Om||r===Pm||r===zm||r===Im||r===Bm)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(r===Tm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Am)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===wm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Cm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Um)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Lm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Om)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Pm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Im)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bm)return d===Zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fm||r===Hm||r===Gm)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(r===Fm)return d===Zt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vm||r===km||r===df||r===Xm)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(r===Vm)return u.COMPRESSED_RED_RGTC1_EXT;if(r===km)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===df)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Jl?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:i}}const rN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oN=`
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

}`;class lN{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new OS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new Li({vertexShader:rN,fragmentShader:oN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new $i(new nc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cN extends Er{constructor(t,i){super();const r=this;let l=null,u=1,d=null,h="local-floor",m=1,p=null,_=null,v=null,g=null,b=null,A=null;const U=typeof XRWebGLBinding<"u",S=new lN,M={},P=i.getContextAttributes();let z=null,R=null;const L=[],w=[],O=new Ct;let E=null;const C=new Wi;C.viewport=new un;const G=new Wi;G.viewport=new un;const B=[C,G],k=new xA;let q=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pe=L[X];return pe===void 0&&(pe=new vp,L[X]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(X){let pe=L[X];return pe===void 0&&(pe=new vp,L[X]=pe),pe.getGripSpace()},this.getHand=function(X){let pe=L[X];return pe===void 0&&(pe=new vp,L[X]=pe),pe.getHandSpace()};function Q(X){const pe=w.indexOf(X.inputSource);if(pe===-1)return;const xe=L[pe];xe!==void 0&&(xe.update(X.inputSource,X.frame,p||d),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){l.removeEventListener("select",Q),l.removeEventListener("selectstart",Q),l.removeEventListener("selectend",Q),l.removeEventListener("squeeze",Q),l.removeEventListener("squeezestart",Q),l.removeEventListener("squeezeend",Q),l.removeEventListener("end",j),l.removeEventListener("inputsourceschange",W);for(let X=0;X<L.length;X++){const pe=w[X];pe!==null&&(w[X]=null,L[X].disconnect(pe))}q=null,ce=null,S.reset();for(const X in M)delete M[X];t.setRenderTarget(z),b=null,g=null,v=null,l=null,R=null,fe.stop(),r.isPresenting=!1,t.setPixelRatio(E),t.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){u=X,r.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){h=X,r.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(X){p=X},this.getBaseLayer=function(){return g!==null?g:b},this.getBinding=function(){return v===null&&U&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return A},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(z=t.getRenderTarget(),l.addEventListener("select",Q),l.addEventListener("selectstart",Q),l.addEventListener("selectend",Q),l.addEventListener("squeeze",Q),l.addEventListener("squeezestart",Q),l.addEventListener("squeezeend",Q),l.addEventListener("end",j),l.addEventListener("inputsourceschange",W),P.xrCompatible!==!0&&await i.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(O),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Oe=null,He=null;P.depth&&(He=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,xe=P.stencil?_r:Wa,Oe=P.stencil?Jl:xa);const Ae={colorFormat:i.RGBA8,depthFormat:He,scaleFactor:u};v=this.getBinding(),g=v.createProjectionLayer(Ae),l.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),R=new _a(g.textureWidth,g.textureHeight,{format:Qi,type:Di,depthTexture:new Io(g.textureWidth,g.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const xe={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:u};b=new XRWebGLLayer(l,i,xe),l.updateRenderState({baseLayer:b}),t.setPixelRatio(1),t.setSize(b.framebufferWidth,b.framebufferHeight,!1),R=new _a(b.framebufferWidth,b.framebufferHeight,{format:Qi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),fe.setContext(l),fe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function W(X){for(let pe=0;pe<X.removed.length;pe++){const xe=X.removed[pe],Oe=w.indexOf(xe);Oe>=0&&(w[Oe]=null,L[Oe].disconnect(xe))}for(let pe=0;pe<X.added.length;pe++){const xe=X.added[pe];let Oe=w.indexOf(xe);if(Oe===-1){for(let Ae=0;Ae<L.length;Ae++)if(Ae>=w.length){w.push(xe),Oe=Ae;break}else if(w[Ae]===null){w[Ae]=xe,Oe=Ae;break}if(Oe===-1)break}const He=L[Oe];He&&He.connect(xe)}}const ae=new he,ge=new he;function re(X,pe,xe){ae.setFromMatrixPosition(pe.matrixWorld),ge.setFromMatrixPosition(xe.matrixWorld);const Oe=ae.distanceTo(ge),He=pe.projectionMatrix.elements,Ae=xe.projectionMatrix.elements,Xe=He[14]/(He[10]-1),ft=He[14]/(He[10]+1),Mt=(He[9]+1)/He[5],et=(He[9]-1)/He[5],at=(He[8]-1)/He[0],ot=(Ae[8]+1)/Ae[0],st=Xe*at,mt=Xe*ot,jt=Oe/(-at+ot),ct=jt*-at;if(pe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ct),X.translateZ(jt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),He[10]===-1)X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ft=Xe+jt,K=ft+jt,nn=st-ct,Tt=mt+(Oe-ct),I=Mt*ft/K*Ft,T=et*ft/K*Ft;X.projectionMatrix.makePerspective(nn,Tt,I,T,Ft,K),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Se(X,pe){pe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;let pe=X.near,xe=X.far;S.texture!==null&&(S.depthNear>0&&(pe=S.depthNear),S.depthFar>0&&(xe=S.depthFar)),k.near=G.near=C.near=pe,k.far=G.far=C.far=xe,(q!==k.near||ce!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),q=k.near,ce=k.far),k.layers.mask=X.layers.mask|6,C.layers.mask=k.layers.mask&-5,G.layers.mask=k.layers.mask&-3;const Oe=X.parent,He=k.cameras;Se(k,Oe);for(let Ae=0;Ae<He.length;Ae++)Se(He[Ae],Oe);He.length===2?re(k,C,G):k.projectionMatrix.copy(C.projectionMatrix),Te(X,k,Oe)};function Te(X,pe,xe){xe===null?X.matrix.copy(pe.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(pe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=jm*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(g===null&&b===null))return m},this.setFoveation=function(X){m=X,g!==null&&(g.fixedFoveation=X),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=X)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(k)},this.getCameraTexture=function(X){return M[X]};let nt=null;function H(X,pe){if(_=pe.getViewerPose(p||d),A=pe,_!==null){const xe=_.views;b!==null&&(t.setRenderTargetFramebuffer(R,b.framebuffer),t.setRenderTarget(R));let Oe=!1;xe.length!==k.cameras.length&&(k.cameras.length=0,Oe=!0);for(let ft=0;ft<xe.length;ft++){const Mt=xe[ft];let et=null;if(b!==null)et=b.getViewport(Mt);else{const ot=v.getViewSubImage(g,Mt);et=ot.viewport,ft===0&&(t.setRenderTargetTextures(R,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(R))}let at=B[ft];at===void 0&&(at=new Wi,at.layers.enable(ft),at.viewport=new un,B[ft]=at),at.matrix.fromArray(Mt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Mt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(et.x,et.y,et.width,et.height),ft===0&&(k.matrix.copy(at.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Oe===!0&&k.cameras.push(at)}const He=l.enabledFeatures;if(He&&He.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&U){v=r.getBinding();const ft=v.getDepthInformation(xe[0]);ft&&ft.isValid&&ft.texture&&S.init(ft,l.renderState)}if(He&&He.includes("camera-access")&&U){t.state.unbindTexture(),v=r.getBinding();for(let ft=0;ft<xe.length;ft++){const Mt=xe[ft].camera;if(Mt){let et=M[Mt];et||(et=new OS,M[Mt]=et);const at=v.getCameraImage(Mt);et.sourceTexture=at}}}}for(let xe=0;xe<L.length;xe++){const Oe=w[xe],He=L[xe];Oe!==null&&He!==void 0&&He.update(Oe,pe,p||d)}nt&&nt(X,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),A=null}const fe=new IS;fe.setAnimationLoop(H),this.setAnimationLoop=function(X){nt=X},this.dispose=function(){}}}const uN=new on,XS=new _t;XS.set(-1,0,0,0,1,0,0,0,1);function fN(s,t){function i(S,M){S.matrixAutoUpdate===!0&&S.updateMatrix(),M.value.copy(S.matrix)}function r(S,M){M.color.getRGB(S.fogColor.value,PS(s)),M.isFog?(S.fogNear.value=M.near,S.fogFar.value=M.far):M.isFogExp2&&(S.fogDensity.value=M.density)}function l(S,M,P,z,R){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?u(S,M):M.isMeshLambertMaterial?(u(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(u(S,M),v(S,M)):M.isMeshPhongMaterial?(u(S,M),_(S,M),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(u(S,M),g(S,M),M.isMeshPhysicalMaterial&&b(S,M,R)):M.isMeshMatcapMaterial?(u(S,M),A(S,M)):M.isMeshDepthMaterial?u(S,M):M.isMeshDistanceMaterial?(u(S,M),U(S,M)):M.isMeshNormalMaterial?u(S,M):M.isLineBasicMaterial?(d(S,M),M.isLineDashedMaterial&&h(S,M)):M.isPointsMaterial?m(S,M,P,z):M.isSpriteMaterial?p(S,M):M.isShadowMaterial?(S.color.value.copy(M.color),S.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function u(S,M){S.opacity.value=M.opacity,M.color&&S.diffuse.value.copy(M.color),M.emissive&&S.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.bumpMap&&(S.bumpMap.value=M.bumpMap,i(M.bumpMap,S.bumpMapTransform),S.bumpScale.value=M.bumpScale,M.side===ri&&(S.bumpScale.value*=-1)),M.normalMap&&(S.normalMap.value=M.normalMap,i(M.normalMap,S.normalMapTransform),S.normalScale.value.copy(M.normalScale),M.side===ri&&S.normalScale.value.negate()),M.displacementMap&&(S.displacementMap.value=M.displacementMap,i(M.displacementMap,S.displacementMapTransform),S.displacementScale.value=M.displacementScale,S.displacementBias.value=M.displacementBias),M.emissiveMap&&(S.emissiveMap.value=M.emissiveMap,i(M.emissiveMap,S.emissiveMapTransform)),M.specularMap&&(S.specularMap.value=M.specularMap,i(M.specularMap,S.specularMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest);const P=t.get(M),z=P.envMap,R=P.envMapRotation;z&&(S.envMap.value=z,S.envMapRotation.value.setFromMatrix4(uN.makeRotationFromEuler(R)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(XS),S.reflectivity.value=M.reflectivity,S.ior.value=M.ior,S.refractionRatio.value=M.refractionRatio),M.lightMap&&(S.lightMap.value=M.lightMap,S.lightMapIntensity.value=M.lightMapIntensity,i(M.lightMap,S.lightMapTransform)),M.aoMap&&(S.aoMap.value=M.aoMap,S.aoMapIntensity.value=M.aoMapIntensity,i(M.aoMap,S.aoMapTransform))}function d(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform))}function h(S,M){S.dashSize.value=M.dashSize,S.totalSize.value=M.dashSize+M.gapSize,S.scale.value=M.scale}function m(S,M,P,z){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.size.value=M.size*P,S.scale.value=z*.5,M.map&&(S.map.value=M.map,i(M.map,S.uvTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function p(S,M){S.diffuse.value.copy(M.color),S.opacity.value=M.opacity,S.rotation.value=M.rotation,M.map&&(S.map.value=M.map,i(M.map,S.mapTransform)),M.alphaMap&&(S.alphaMap.value=M.alphaMap,i(M.alphaMap,S.alphaMapTransform)),M.alphaTest>0&&(S.alphaTest.value=M.alphaTest)}function _(S,M){S.specular.value.copy(M.specular),S.shininess.value=Math.max(M.shininess,1e-4)}function v(S,M){M.gradientMap&&(S.gradientMap.value=M.gradientMap)}function g(S,M){S.metalness.value=M.metalness,M.metalnessMap&&(S.metalnessMap.value=M.metalnessMap,i(M.metalnessMap,S.metalnessMapTransform)),S.roughness.value=M.roughness,M.roughnessMap&&(S.roughnessMap.value=M.roughnessMap,i(M.roughnessMap,S.roughnessMapTransform)),M.envMap&&(S.envMapIntensity.value=M.envMapIntensity)}function b(S,M,P){S.ior.value=M.ior,M.sheen>0&&(S.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),S.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(S.sheenColorMap.value=M.sheenColorMap,i(M.sheenColorMap,S.sheenColorMapTransform)),M.sheenRoughnessMap&&(S.sheenRoughnessMap.value=M.sheenRoughnessMap,i(M.sheenRoughnessMap,S.sheenRoughnessMapTransform))),M.clearcoat>0&&(S.clearcoat.value=M.clearcoat,S.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(S.clearcoatMap.value=M.clearcoatMap,i(M.clearcoatMap,S.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,i(M.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(S.clearcoatNormalMap.value=M.clearcoatNormalMap,i(M.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ri&&S.clearcoatNormalScale.value.negate())),M.dispersion>0&&(S.dispersion.value=M.dispersion),M.iridescence>0&&(S.iridescence.value=M.iridescence,S.iridescenceIOR.value=M.iridescenceIOR,S.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(S.iridescenceMap.value=M.iridescenceMap,i(M.iridescenceMap,S.iridescenceMapTransform)),M.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=M.iridescenceThicknessMap,i(M.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),M.transmission>0&&(S.transmission.value=M.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),M.transmissionMap&&(S.transmissionMap.value=M.transmissionMap,i(M.transmissionMap,S.transmissionMapTransform)),S.thickness.value=M.thickness,M.thicknessMap&&(S.thicknessMap.value=M.thicknessMap,i(M.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=M.attenuationDistance,S.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(S.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(S.anisotropyMap.value=M.anisotropyMap,i(M.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=M.specularIntensity,S.specularColor.value.copy(M.specularColor),M.specularColorMap&&(S.specularColorMap.value=M.specularColorMap,i(M.specularColorMap,S.specularColorMapTransform)),M.specularIntensityMap&&(S.specularIntensityMap.value=M.specularIntensityMap,i(M.specularIntensityMap,S.specularIntensityMapTransform))}function A(S,M){M.matcap&&(S.matcap.value=M.matcap)}function U(S,M){const P=t.get(M).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function dN(s,t,i,r){let l={},u={},d=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function m(R,L){const w=L.program;r.uniformBlockBinding(R,w)}function p(R,L){let w=l[R.id];w===void 0&&(S(R),w=_(R),l[R.id]=w,R.addEventListener("dispose",P));const O=L.program;r.updateUBOMapping(R,O);const E=t.render.frame;u[R.id]!==E&&(g(R),u[R.id]=E)}function _(R){const L=v();R.__bindingPointIndex=L;const w=s.createBuffer(),O=R.__size,E=R.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,O,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,w),w}function v(){for(let R=0;R<h;R++)if(d.indexOf(R)===-1)return d.push(R),R;return Bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(R){const L=l[R.id],w=R.uniforms,O=R.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let E=0,C=w.length;E<C;E++){const G=w[E];if(Array.isArray(G))for(let B=0,k=G.length;B<k;B++)b(G[B],E,B,O);else b(G,E,0,O)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function b(R,L,w,O){if(U(R,L,w,O)===!0){const E=R.__offset,C=R.value;if(Array.isArray(C)){let G=0;for(let B=0;B<C.length;B++){const k=C[B],q=M(k);A(k,R.__data,G),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(G+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else A(C,R.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,R.__data)}}function A(R,L,w){typeof R=="number"||typeof R=="boolean"?L[0]=R:R.isMatrix3?(L[0]=R.elements[0],L[1]=R.elements[1],L[2]=R.elements[2],L[3]=0,L[4]=R.elements[3],L[5]=R.elements[4],L[6]=R.elements[5],L[7]=0,L[8]=R.elements[6],L[9]=R.elements[7],L[10]=R.elements[8],L[11]=0):ArrayBuffer.isView(R)?L.set(new R.constructor(R.buffer,R.byteOffset,L.length)):R.toArray(L,w)}function U(R,L,w,O){const E=R.value,C=L+"_"+w;if(O[C]===void 0)return typeof E=="number"||typeof E=="boolean"?O[C]=E:ArrayBuffer.isView(E)?O[C]=E.slice():O[C]=E.clone(),!0;{const G=O[C];if(typeof E=="number"||typeof E=="boolean"){if(G!==E)return O[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(G.equals(E)===!1)return G.copy(E),!0}}return!1}function S(R){const L=R.uniforms;let w=0;const O=16;for(let C=0,G=L.length;C<G;C++){const B=Array.isArray(L[C])?L[C]:[L[C]];for(let k=0,q=B.length;k<q;k++){const ce=B[k],Q=Array.isArray(ce.value)?ce.value:[ce.value];for(let j=0,W=Q.length;j<W;j++){const ae=Q[j],ge=M(ae),re=w%O,Se=re%ge.boundary,Te=re+Se;w+=Se,Te!==0&&O-Te<ge.storage&&(w+=O-Te),ce.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),ce.__offset=w,w+=ge.storage}}}const E=w%O;return E>0&&(w+=O-E),R.__size=w,R.__cache={},this}function M(R){const L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(L.boundary=16,L.storage=R.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",R),L}function P(R){const L=R.target;L.removeEventListener("dispose",P);const w=d.indexOf(L.__bindingPointIndex);d.splice(w,1),s.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function z(){for(const R in l)s.deleteBuffer(l[R]);d=[],l={},u={}}return{bind:m,update:p,dispose:z}}const hN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ha=null;function pN(){return ha===null&&(ha=new DS(hN,16,16,Mr,qa),ha.name="DFG_LUT",ha.minFilter=Hn,ha.magFilter=Hn,ha.wrapS=ka,ha.wrapT=ka,ha.generateMipmaps=!1,ha.needsUpdate=!0),ha}class mN{constructor(t={}){const{canvas:i=P2(),context:r=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:b=Di}=t;this.isWebGLRenderer=!0;let A;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=r.getContextAttributes().alpha}else A=d;const U=b,S=new Set([f0,u0,c0]),M=new Set([Di,xa,Ql,Jl,r0,o0]),P=new Uint32Array(4),z=new Int32Array(4),R=new he;let L=null,w=null;const O=[],E=[];let C=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=va,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let B=!1,k=null,q=null,ce=null,Q=null;this._outputColorSpace=Ni;let j=0,W=0,ae=null,ge=-1,re=null;const Se=new un,Te=new un;let nt=null;const H=new Vt(0);let fe=0,X=i.width,pe=i.height,xe=1,Oe=null,He=null;const Ae=new un(0,0,X,pe),Xe=new un(0,0,X,pe);let ft=!1;const Mt=new US;let et=!1,at=!1;const ot=new on,st=new he,mt=new un,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Ft(){return ae===null?xe:1}let K=r;function nn(D,J){return i.getContext(D,J)}try{const D={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${a0}`),i.addEventListener("webglcontextlost",Pt,!1),i.addEventListener("webglcontextrestored",vt,!1),i.addEventListener("webglcontextcreationerror",Kn,!1),K===null){const J="webgl2";if(K=nn(J,D),K===null)throw nn(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(D){throw Bt("WebGLRenderer: "+D.message),D}let Tt,I,T,se,oe,me,Ce,Pe,ve,_e,Ue,Qe,Ie,De,Ge,lt,it,$,we,ye,ze,Ve,Re;function Ze(){Tt=new pw(K),Tt.init(),ze=new sN(K,Tt),I=new rw(K,Tt,t,ze),T=new iN(K,Tt),I.reversedDepthBuffer&&g&&T.buffers.depth.setReversed(!0),q=K.createFramebuffer(),ce=K.createFramebuffer(),Q=K.createFramebuffer(),se=new vw(K),oe=new kC,me=new aN(K,Tt,T,oe,I,ze,se),Ce=new hw(G),Pe=new SA(K),Ve=new aw(K,Pe),ve=new mw(K,Pe,se,Ve),_e=new xw(K,ve,Pe,Ve,se),$=new _w(K,I,me),Ge=new ow(oe),Ue=new VC(G,Ce,Tt,I,Ve,Ge),Qe=new fN(G,oe),Ie=new jC,De=new QC(Tt),it=new iw(G,Ce,T,_e,A,m),lt=new nN(G,_e,I),Re=new dN(K,se,I,T),we=new sw(K,Tt,se),ye=new gw(K,Tt,se),se.programs=Ue.programs,G.capabilities=I,G.extensions=Tt,G.properties=oe,G.renderLists=Ie,G.shadowMap=lt,G.state=T,G.info=se}Ze(),U!==Di&&(C=new Sw(U,i.width,i.height,h,l,u));const Fe=new cN(G,K);this.xr=Fe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const D=Tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(D){D!==void 0&&(xe=D,this.setSize(X,pe,!1))},this.getSize=function(D){return D.set(X,pe)},this.setSize=function(D,J,F=!0){if(Fe.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=D,pe=J,i.width=Math.floor(D*xe),i.height=Math.floor(J*xe),F===!0&&(i.style.width=D+"px",i.style.height=J+"px"),C!==null&&C.setSize(i.width,i.height),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(X*xe,pe*xe).floor()},this.setDrawingBufferSize=function(D,J,F){X=D,pe=J,xe=F,i.width=Math.floor(D*F),i.height=Math.floor(J*F),this.setViewport(0,0,D,J)},this.setEffects=function(D){if(U===Di){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let J=0;J<D.length;J++)if(D[J].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(Se)},this.getViewport=function(D){return D.copy(Ae)},this.setViewport=function(D,J,F,Z){D.isVector4?Ae.set(D.x,D.y,D.z,D.w):Ae.set(D,J,F,Z),T.viewport(Se.copy(Ae).multiplyScalar(xe).round())},this.getScissor=function(D){return D.copy(Xe)},this.setScissor=function(D,J,F,Z){D.isVector4?Xe.set(D.x,D.y,D.z,D.w):Xe.set(D,J,F,Z),T.scissor(Te.copy(Xe).multiplyScalar(xe).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(D){T.setScissorTest(ft=D)},this.setOpaqueSort=function(D){Oe=D},this.setTransparentSort=function(D){He=D},this.getClearColor=function(D){return D.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,F=!0){let Z=0;if(D){let ie=!1;if(ae!==null){const Le=ae.texture.format;ie=S.has(Le)}if(ie){const Le=ae.texture.type,je=M.has(Le),Ne=it.getClearColor(),qe=it.getClearAlpha(),Ke=Ne.r,dt=Ne.g,ht=Ne.b;je?(P[0]=Ke,P[1]=dt,P[2]=ht,P[3]=qe,K.clearBufferuiv(K.COLOR,0,P)):(z[0]=Ke,z[1]=dt,z[2]=ht,z[3]=qe,K.clearBufferiv(K.COLOR,0,z))}else Z|=K.COLOR_BUFFER_BIT}J&&(Z|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(Z|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&K.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),k=D},this.dispose=function(){i.removeEventListener("webglcontextlost",Pt,!1),i.removeEventListener("webglcontextrestored",vt,!1),i.removeEventListener("webglcontextcreationerror",Kn,!1),it.dispose(),Ie.dispose(),De.dispose(),oe.dispose(),Ce.dispose(),_e.dispose(),Ve.dispose(),Re.dispose(),Ue.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Oi),Fe.removeEventListener("sessionend",Pi),Vn.stop()};function Pt(D){D.preventDefault(),$x("WebGLRenderer: Context Lost."),B=!0}function vt(){$x("WebGLRenderer: Context Restored."),B=!1;const D=se.autoReset,J=lt.enabled,F=lt.autoUpdate,Z=lt.needsUpdate,ie=lt.type;Ze(),se.autoReset=D,lt.enabled=J,lt.autoUpdate=F,lt.needsUpdate=Z,lt.type=ie}function Kn(D){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Qn(D){const J=D.target;J.removeEventListener("dispose",Qn),Is(J)}function Is(D){Ya(D),oe.remove(D)}function Ya(D){const J=oe.get(D).programs;J!==void 0&&(J.forEach(function(F){Ue.releaseProgram(F)}),D.isShaderMaterial&&Ue.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,F,Z,ie,Le){J===null&&(J=jt);const je=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ne=Ja(D,J,F,Z,ie);T.setMaterial(Z,je);let qe=F.index,Ke=1;if(Z.wireframe===!0){if(qe=ve.getWireframeAttribute(F),qe===void 0)return;Ke=2}const dt=F.drawRange,ht=F.attributes.position;let $e=dt.start*Ke,zt=(dt.start+dt.count)*Ke;Le!==null&&($e=Math.max($e,Le.start*Ke),zt=Math.min(zt,(Le.start+Le.count)*Ke)),qe!==null?($e=Math.max($e,0),zt=Math.min(zt,qe.count)):ht!=null&&($e=Math.max($e,0),zt=Math.min(zt,ht.count));const Kt=zt-$e;if(Kt<0||Kt===1/0)return;Ve.setup(ie,Z,Ne,F,qe);let St,kt=we;if(qe!==null&&(St=Pe.get(qe),kt=ye,kt.setIndex(St)),ie.isMesh)Z.wireframe===!0?(T.setLineWidth(Z.wireframeLinewidth*Ft()),kt.setMode(K.LINES)):kt.setMode(K.TRIANGLES);else if(ie.isLine){let xn=Z.linewidth;xn===void 0&&(xn=1),T.setLineWidth(xn*Ft()),ie.isLineSegments?kt.setMode(K.LINES):ie.isLineLoop?kt.setMode(K.LINE_LOOP):kt.setMode(K.LINE_STRIP)}else ie.isPoints?kt.setMode(K.POINTS):ie.isSprite&&kt.setMode(K.TRIANGLES);if(ie.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))kt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const xn=ie._multiDrawStarts,We=ie._multiDrawCounts,fn=ie._multiDrawCount,bt=qe?Pe.get(qe).bytesPerElement:1,$n=oe.get(Z).currentProgram.getUniforms();for(let li=0;li<fn;li++)$n.setValue(K,"_gl_DrawID",li),kt.render(xn[li]/bt,We[li])}else if(ie.isInstancedMesh)kt.renderInstances($e,Kt,ie.count);else if(F.isInstancedBufferGeometry){const xn=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,We=Math.min(F.instanceCount,xn);kt.renderInstances($e,Kt,We)}else kt.render($e,Kt)};function Sa(D,J,F){D.transparent===!0&&D.side===Va&&D.forceSinglePass===!1?(D.side=ri,D.needsUpdate=!0,ba(D,J,F),D.side=zs,D.needsUpdate=!0,ba(D,J,F),D.side=Va):ba(D,J,F)}this.compile=function(D,J,F=null){F===null&&(F=D),w=De.get(F),w.init(J),E.push(w),F.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),D!==F&&D.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights();const Z=new Set;return D.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Le=ie.material;if(Le)if(Array.isArray(Le))for(let je=0;je<Le.length;je++){const Ne=Le[je];Sa(Ne,F,ie),Z.add(Ne)}else Sa(Le,F,ie),Z.add(Le)}),w=E.pop(),Z},this.compileAsync=function(D,J,F=null){const Z=this.compile(D,J,F);return new Promise(ie=>{function Le(){if(Z.forEach(function(je){oe.get(je).currentProgram.isReady()&&Z.delete(je)}),Z.size===0){ie(D);return}setTimeout(Le,10)}Tt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let ea=null;function xi(D){ea&&ea(D)}function Oi(){Vn.stop()}function Pi(){Vn.start()}const Vn=new IS;Vn.setAnimationLoop(xi),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(D){ea=D,Fe.setAnimationLoop(D),D===null?Vn.stop():Vn.start()},Fe.addEventListener("sessionstart",Oi),Fe.addEventListener("sessionend",Pi),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(D,J);const F=Fe.enabled===!0&&Fe.isPresenting===!0,Z=C!==null&&(ae===null||F)&&C.begin(G,ae);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(J),J=Fe.getCamera()),D.isScene===!0&&D.onBeforeRender(G,D,J,ae),w=De.get(D,E.length),w.init(J),w.state.textureUnits=me.getTextureUnits(),E.push(w),ot.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Mt.setFromProjectionMatrix(ot,ga,J.reversedDepth),at=this.localClippingEnabled,et=Ge.init(this.clippingPlanes,at),L=Ie.get(D,O.length),L.init(),O.push(L),Fe.enabled===!0&&Fe.isPresenting===!0){const je=G.xr.getDepthSensingMesh();je!==null&&Bs(je,J,-1/0,G.sortObjects)}Bs(D,J,0,G.sortObjects),L.finish(),G.sortObjects===!0&&L.sort(Oe,He,J.reversedDepth),ct=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,ct&&it.addToRenderList(L,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),et===!0&&Ge.beginShadows();const ie=w.state.shadowsArray;if(lt.render(ie,D,J),et===!0&&Ge.endShadows(),(Z&&C.hasRenderPass())===!1){const je=L.opaque,Ne=L.transmissive;if(w.setupLights(),J.isArrayCamera){const qe=J.cameras;if(Ne.length>0)for(let Ke=0,dt=qe.length;Ke<dt;Ke++){const ht=qe[Ke];Ma(je,Ne,D,ht)}ct&&it.render(D);for(let Ke=0,dt=qe.length;Ke<dt;Ke++){const ht=qe[Ke];Za(L,D,ht,ht.viewport)}}else Ne.length>0&&Ma(je,Ne,D,J),ct&&it.render(D),Za(L,D,J)}ae!==null&&W===0&&(me.updateMultisampleRenderTarget(ae),me.updateRenderTargetMipmap(ae)),Z&&C.end(G),D.isScene===!0&&D.onAfterRender(G,D,J),Ve.resetDefaultState(),ge=-1,re=null,E.pop(),E.length>0?(w=E[E.length-1],me.setTextureUnits(w.state.textureUnits),et===!0&&Ge.setGlobalState(G.clippingPlanes,w.state.camera)):w=null,O.pop(),O.length>0?L=O[O.length-1]:L=null,k!==null&&k.renderEnd()};function Bs(D,J,F,Z){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)F=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLightProbeGrid)w.pushLightProbeGrid(D);else if(D.isLight)w.pushLight(D),D.castShadow&&w.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Mt.intersectsSprite(D)){Z&&mt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ot);const je=_e.update(D),Ne=D.material;Ne.visible&&L.push(D,je,Ne,F,mt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Mt.intersectsObject(D))){const je=_e.update(D),Ne=D.material;if(Z&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),mt.copy(D.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),mt.copy(je.boundingSphere.center)),mt.applyMatrix4(D.matrixWorld).applyMatrix4(ot)),Array.isArray(Ne)){const qe=je.groups;for(let Ke=0,dt=qe.length;Ke<dt;Ke++){const ht=qe[Ke],$e=Ne[ht.materialIndex];$e&&$e.visible&&L.push(D,je,$e,F,mt.z,ht)}}else Ne.visible&&L.push(D,je,Ne,F,mt.z,null)}}const Le=D.children;for(let je=0,Ne=Le.length;je<Ne;je++)Bs(Le[je],J,F,Z)}function Za(D,J,F,Z){const{opaque:ie,transmissive:Le,transparent:je}=D;w.setupLightsView(F),et===!0&&Ge.setGlobalState(G.clippingPlanes,F),Z&&T.viewport(Se.copy(Z)),ie.length>0&&Jn(ie,J,F),Le.length>0&&Jn(Le,J,F),je.length>0&&Jn(je,J,F),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Ma(D,J,F,Z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const $e=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new _a(1,1,{generateMipmaps:!0,type:$e?qa:Di,minFilter:vr,samples:Math.max(4,I.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}const Le=w.state.transmissionRenderTarget[Z.id],je=Z.viewport||Se;Le.setSize(je.z*G.transmissionResolutionScale,je.w*G.transmissionResolutionScale);const Ne=G.getRenderTarget(),qe=G.getActiveCubeFace(),Ke=G.getActiveMipmapLevel();G.setRenderTarget(Le),G.getClearColor(H),fe=G.getClearAlpha(),fe<1&&G.setClearColor(16777215,.5),G.clear(),ct&&it.render(F);const dt=G.toneMapping;G.toneMapping=va;const ht=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),et===!0&&Ge.setGlobalState(G.clippingPlanes,Z),Jn(D,F,Z),me.updateMultisampleRenderTarget(Le),me.updateRenderTargetMipmap(Le),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let zt=0,Kt=J.length;zt<Kt;zt++){const St=J[zt],{object:kt,geometry:xn,material:We,group:fn}=St;if(We.side===Va&&kt.layers.test(Z.layers)){const bt=We.side;We.side=ri,We.needsUpdate=!0,Fs(kt,F,Z,xn,We,fn),We.side=bt,We.needsUpdate=!0,$e=!0}}$e===!0&&(me.updateMultisampleRenderTarget(Le),me.updateRenderTargetMipmap(Le))}G.setRenderTarget(Ne,qe,Ke),G.setClearColor(H,fe),ht!==void 0&&(Z.viewport=ht),G.toneMapping=dt}function Jn(D,J,F){const Z=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,Le=D.length;ie<Le;ie++){const je=D[ie],{object:Ne,geometry:qe,group:Ke}=je;let dt=je.material;dt.allowOverride===!0&&Z!==null&&(dt=Z),Ne.layers.test(F.layers)&&Fs(Ne,J,F,qe,dt,Ke)}}function Fs(D,J,F,Z,ie,Le){D.onBeforeRender(G,J,F,Z,ie,Le),D.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ie.onBeforeRender(G,J,F,Z,D,Le),ie.transparent===!0&&ie.side===Va&&ie.forceSinglePass===!1?(ie.side=ri,ie.needsUpdate=!0,G.renderBufferDirect(F,J,Z,ie,D,Le),ie.side=zs,ie.needsUpdate=!0,G.renderBufferDirect(F,J,Z,ie,D,Le),ie.side=Va):G.renderBufferDirect(F,J,Z,ie,D,Le),D.onAfterRender(G,J,F,Z,ie,Le)}function ba(D,J,F){J.isScene!==!0&&(J=jt);const Z=oe.get(D),ie=w.state.lights,Le=w.state.shadowsArray,je=ie.state.version,Ne=Ue.getParameters(D,ie.state,Le,J,F,w.state.lightProbeGridArray),qe=Ue.getProgramCacheKey(Ne);let Ke=Z.programs;Z.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?J.environment:null,Z.fog=J.fog;const dt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;Z.envMap=Ce.get(D.envMap||Z.environment,dt),Z.envMapRotation=Z.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,Ke===void 0&&(D.addEventListener("dispose",Qn),Ke=new Map,Z.programs=Ke);let ht=Ke.get(qe);if(ht!==void 0){if(Z.currentProgram===ht&&Z.lightsStateVersion===je)return Ka(D,Ne),ht}else Ne.uniforms=Ue.getUniforms(D),k!==null&&D.isNodeMaterial&&k.build(D,F,Ne),D.onBeforeCompile(Ne,G),ht=Ue.acquireProgram(Ne,qe),Ke.set(qe,ht),Z.uniforms=Ne.uniforms;const $e=Z.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($e.clippingPlanes=Ge.uniform),Ka(D,Ne),Z.needsLights=Vs(D),Z.lightsStateVersion=je,Z.needsLights&&($e.ambientLightColor.value=ie.state.ambient,$e.lightProbe.value=ie.state.probe,$e.directionalLights.value=ie.state.directional,$e.directionalLightShadows.value=ie.state.directionalShadow,$e.spotLights.value=ie.state.spot,$e.spotLightShadows.value=ie.state.spotShadow,$e.rectAreaLights.value=ie.state.rectArea,$e.ltc_1.value=ie.state.rectAreaLTC1,$e.ltc_2.value=ie.state.rectAreaLTC2,$e.pointLights.value=ie.state.point,$e.pointLightShadows.value=ie.state.pointShadow,$e.hemisphereLights.value=ie.state.hemi,$e.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,$e.spotLightMatrix.value=ie.state.spotLightMatrix,$e.spotLightMap.value=ie.state.spotLightMap,$e.pointShadowMatrix.value=ie.state.pointShadowMatrix),Z.lightProbeGrid=w.state.lightProbeGridArray.length>0,Z.currentProgram=ht,Z.uniformsList=null,ht}function Hs(D){if(D.uniformsList===null){const J=D.currentProgram.getUniforms();D.uniformsList=tf.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ka(D,J){const F=oe.get(D);F.outputColorSpace=J.outputColorSpace,F.batching=J.batching,F.batchingColor=J.batchingColor,F.instancing=J.instancing,F.instancingColor=J.instancingColor,F.instancingMorph=J.instancingMorph,F.skinning=J.skinning,F.morphTargets=J.morphTargets,F.morphNormals=J.morphNormals,F.morphColors=J.morphColors,F.morphTargetsCount=J.morphTargetsCount,F.numClippingPlanes=J.numClippingPlanes,F.numIntersection=J.numClipIntersection,F.vertexAlphas=J.vertexAlphas,F.vertexTangents=J.vertexTangents,F.toneMapping=J.toneMapping}function Qa(D,J){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;R.setFromMatrixPosition(J.matrixWorld);for(let F=0,Z=D.length;F<Z;F++){const ie=D[F];if(ie.texture!==null&&ie.boundingBox.containsPoint(R))return ie}return null}function Ja(D,J,F,Z,ie){J.isScene!==!0&&(J=jt),me.resetTextureUnits();const Le=J.fog,je=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?J.environment:null,Ne=ae===null?G.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ot.workingColorSpace,qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ke=Ce.get(Z.envMap||je,qe),dt=Z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ht=!!F.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$e=!!F.morphAttributes.position,zt=!!F.morphAttributes.normal,Kt=!!F.morphAttributes.color;let St=va;Z.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(St=G.toneMapping);const kt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xn=kt!==void 0?kt.length:0,We=oe.get(Z),fn=w.state.lights;if(et===!0&&(at===!0||D!==re)){const Ht=D===re&&Z.id===ge;Ge.setState(Z,D,Ht)}let bt=!1;Z.version===We.__version?(We.needsLights&&We.lightsStateVersion!==fn.state.version||We.outputColorSpace!==Ne||ie.isBatchedMesh&&We.batching===!1||!ie.isBatchedMesh&&We.batching===!0||ie.isBatchedMesh&&We.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&We.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&We.instancing===!1||!ie.isInstancedMesh&&We.instancing===!0||ie.isSkinnedMesh&&We.skinning===!1||!ie.isSkinnedMesh&&We.skinning===!0||ie.isInstancedMesh&&We.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&We.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&We.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&We.instancingMorph===!1&&ie.morphTexture!==null||We.envMap!==Ke||Z.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ge.numPlanes||We.numIntersection!==Ge.numIntersection)||We.vertexAlphas!==dt||We.vertexTangents!==ht||We.morphTargets!==$e||We.morphNormals!==zt||We.morphColors!==Kt||We.toneMapping!==St||We.morphTargetsCount!==xn||!!We.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(bt=!0):(bt=!0,We.__version=Z.version);let $n=We.currentProgram;bt===!0&&($n=ba(Z,J,ie),k&&Z.isNodeMaterial&&k.onUpdateProgram(Z,$n,We));let li=!1,zi=!1,$a=!1;const tt=$n.getUniforms(),an=We.uniforms;if(T.useProgram($n.program)&&(li=!0,zi=!0,$a=!0),Z.id!==ge&&(ge=Z.id,zi=!0),We.needsLights){const Ht=Qa(w.state.lightProbeGridArray,ie);We.lightProbeGrid!==Ht&&(We.lightProbeGrid=Ht,zi=!0)}if(li||re!==D){T.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),tt.setValue(K,"projectionMatrix",D.projectionMatrix),tt.setValue(K,"viewMatrix",D.matrixWorldInverse);const bn=tt.map.cameraPosition;bn!==void 0&&bn.setValue(K,st.setFromMatrixPosition(D.matrixWorld)),I.logarithmicDepthBuffer&&tt.setValue(K,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&tt.setValue(K,"isOrthographic",D.isOrthographicCamera===!0),re!==D&&(re=D,zi=!0,$a=!0)}if(We.needsLights&&(fn.state.directionalShadowMap.length>0&&tt.setValue(K,"directionalShadowMap",fn.state.directionalShadowMap,me),fn.state.spotShadowMap.length>0&&tt.setValue(K,"spotShadowMap",fn.state.spotShadowMap,me),fn.state.pointShadowMap.length>0&&tt.setValue(K,"pointShadowMap",fn.state.pointShadowMap,me)),ie.isSkinnedMesh){tt.setOptional(K,ie,"bindMatrix"),tt.setOptional(K,ie,"bindMatrixInverse");const Ht=ie.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),tt.setValue(K,"boneTexture",Ht.boneTexture,me))}ie.isBatchedMesh&&(tt.setOptional(K,ie,"batchingTexture"),tt.setValue(K,"batchingTexture",ie._matricesTexture,me),tt.setOptional(K,ie,"batchingIdTexture"),tt.setValue(K,"batchingIdTexture",ie._indirectTexture,me),tt.setOptional(K,ie,"batchingColorTexture"),ie._colorsTexture!==null&&tt.setValue(K,"batchingColorTexture",ie._colorsTexture,me));const ci=F.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&$.update(ie,F,$n),(zi||We.receiveShadow!==ie.receiveShadow)&&(We.receiveShadow=ie.receiveShadow,tt.setValue(K,"receiveShadow",ie.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&J.environment!==null&&(an.envMapIntensity.value=J.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=pN()),zi){if(tt.setValue(K,"toneMappingExposure",G.toneMappingExposure),We.needsLights&&Gs(an,$a),Le&&Z.fog===!0&&Qe.refreshFogUniforms(an,Le),Qe.refreshMaterialUniforms(an,Z,xe,pe,w.state.transmissionRenderTarget[D.id]),We.needsLights&&We.lightProbeGrid){const Ht=We.lightProbeGrid;an.probesSH.value=Ht.texture,an.probesMin.value.copy(Ht.boundingBox.min),an.probesMax.value.copy(Ht.boundingBox.max),an.probesResolution.value.copy(Ht.resolution)}tf.upload(K,Hs(We),an,me)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(tf.upload(K,Hs(We),an,me),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&tt.setValue(K,"center",ie.center),tt.setValue(K,"modelViewMatrix",ie.modelViewMatrix),tt.setValue(K,"normalMatrix",ie.normalMatrix),tt.setValue(K,"modelMatrix",ie.matrixWorld),Z.uniformsGroups!==void 0){const Ht=Z.uniformsGroups;for(let bn=0,hn=Ht.length;bn<hn;bn++){const Go=Ht[bn];Re.update(Go,$n),Re.bind(Go,$n)}}return $n}function Gs(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Vs(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(D,J,F){const Z=oe.get(D);Z.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),oe.get(D.texture).__webglTexture=J,oe.get(D.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:F,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){const F=oe.get(D);F.__webglFramebuffer=J,F.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,F=0){ae=D,j=J,W=F;let Z=null,ie=!1,Le=!1;if(D){const Ne=oe.get(D);if(Ne.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(K.FRAMEBUFFER,Ne.__webglFramebuffer),Se.copy(D.viewport),Te.copy(D.scissor),nt=D.scissorTest,T.viewport(Se),T.scissor(Te),T.setScissorTest(nt),ge=-1;return}else if(Ne.__webglFramebuffer===void 0)me.setupRenderTarget(D);else if(Ne.__hasExternalTextures)me.rebindTextures(D,oe.get(D.texture).__webglTexture,oe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const dt=D.depthTexture;if(Ne.__boundDepthTexture!==dt){if(dt!==null&&oe.has(dt)&&(D.width!==dt.image.width||D.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(D)}}const qe=D.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Le=!0);const Ke=oe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ke[J])?Z=Ke[J][F]:Z=Ke[J],ie=!0):D.samples>0&&me.useMultisampledRTT(D)===!1?Z=oe.get(D).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[F]:Z=Ke,Se.copy(D.viewport),Te.copy(D.scissor),nt=D.scissorTest}else Se.copy(Ae).multiplyScalar(xe).floor(),Te.copy(Xe).multiplyScalar(xe).floor(),nt=ft;if(F!==0&&(Z=q),T.bindFramebuffer(K.FRAMEBUFFER,Z)&&T.drawBuffers(D,Z),T.viewport(Se),T.scissor(Te),T.setScissorTest(nt),ie){const Ne=oe.get(D.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ne.__webglTexture,F)}else if(Le){const Ne=J;for(let qe=0;qe<D.textures.length;qe++){const Ke=oe.get(D.textures[qe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+qe,Ke.__webglTexture,F,Ne)}}else if(D!==null&&F!==0){const Ne=oe.get(D.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ne.__webglTexture,F)}ge=-1},this.readRenderTargetPixels=function(D,J,F,Z,ie,Le,je,Ne=0){if(!(D&&D.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=oe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&je!==void 0&&(qe=qe[je]),qe){T.bindFramebuffer(K.FRAMEBUFFER,qe);try{const Ke=D.textures[Ne],dt=Ke.format,ht=Ke.type;if(D.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ne),!I.textureFormatReadable(dt)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(ht)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-Z&&F>=0&&F<=D.height-ie&&K.readPixels(J,F,Z,ie,ze.convert(dt),ze.convert(ht),Le)}finally{const Ke=ae!==null?oe.get(ae).__webglFramebuffer:null;T.bindFramebuffer(K.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(D,J,F,Z,ie,Le,je,Ne=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=oe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&je!==void 0&&(qe=qe[je]),qe)if(J>=0&&J<=D.width-Z&&F>=0&&F<=D.height-ie){T.bindFramebuffer(K.FRAMEBUFFER,qe);const Ke=D.textures[Ne],dt=Ke.format,ht=Ke.type;if(D.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ne),!I.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,$e),K.bufferData(K.PIXEL_PACK_BUFFER,Le.byteLength,K.STREAM_READ),K.readPixels(J,F,Z,ie,ze.convert(dt),ze.convert(ht),0);const zt=ae!==null?oe.get(ae).__webglFramebuffer:null;T.bindFramebuffer(K.FRAMEBUFFER,zt);const Kt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await z2(K,Kt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,$e),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Le),K.deleteBuffer($e),K.deleteSync(Kt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,F=0){const Z=Math.pow(2,-F),ie=Math.floor(D.image.width*Z),Le=Math.floor(D.image.height*Z),je=J!==null?J.x:0,Ne=J!==null?J.y:0;me.setTexture2D(D,0),K.copyTexSubImage2D(K.TEXTURE_2D,F,0,0,je,Ne,ie,Le),T.unbindTexture()},this.copyTextureToTexture=function(D,J,F=null,Z=null,ie=0,Le=0){let je,Ne,qe,Ke,dt,ht,$e,zt,Kt;const St=D.isCompressedTexture?D.mipmaps[Le]:D.image;if(F!==null)je=F.max.x-F.min.x,Ne=F.max.y-F.min.y,qe=F.isBox3?F.max.z-F.min.z:1,Ke=F.min.x,dt=F.min.y,ht=F.isBox3?F.min.z:0;else{const an=Math.pow(2,-ie);je=Math.floor(St.width*an),Ne=Math.floor(St.height*an),D.isDataArrayTexture?qe=St.depth:D.isData3DTexture?qe=Math.floor(St.depth*an):qe=1,Ke=0,dt=0,ht=0}Z!==null?($e=Z.x,zt=Z.y,Kt=Z.z):($e=0,zt=0,Kt=0);const kt=ze.convert(J.format),xn=ze.convert(J.type);let We;J.isData3DTexture?(me.setTexture3D(J,0),We=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(me.setTexture2DArray(J,0),We=K.TEXTURE_2D_ARRAY):(me.setTexture2D(J,0),We=K.TEXTURE_2D),T.activeTexture(K.TEXTURE0),T.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),T.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),T.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);const fn=T.getParameter(K.UNPACK_ROW_LENGTH),bt=T.getParameter(K.UNPACK_IMAGE_HEIGHT),$n=T.getParameter(K.UNPACK_SKIP_PIXELS),li=T.getParameter(K.UNPACK_SKIP_ROWS),zi=T.getParameter(K.UNPACK_SKIP_IMAGES);T.pixelStorei(K.UNPACK_ROW_LENGTH,St.width),T.pixelStorei(K.UNPACK_IMAGE_HEIGHT,St.height),T.pixelStorei(K.UNPACK_SKIP_PIXELS,Ke),T.pixelStorei(K.UNPACK_SKIP_ROWS,dt),T.pixelStorei(K.UNPACK_SKIP_IMAGES,ht);const $a=D.isDataArrayTexture||D.isData3DTexture,tt=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){const an=oe.get(D),ci=oe.get(J),Ht=oe.get(an.__renderTarget),bn=oe.get(ci.__renderTarget);T.bindFramebuffer(K.READ_FRAMEBUFFER,Ht.__webglFramebuffer),T.bindFramebuffer(K.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let hn=0;hn<qe;hn++)$a&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,oe.get(D).__webglTexture,ie,ht+hn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,oe.get(J).__webglTexture,Le,Kt+hn)),K.blitFramebuffer(Ke,dt,je,Ne,$e,zt,je,Ne,K.DEPTH_BUFFER_BIT,K.NEAREST);T.bindFramebuffer(K.READ_FRAMEBUFFER,null),T.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ie!==0||D.isRenderTargetTexture||oe.has(D)){const an=oe.get(D),ci=oe.get(J);T.bindFramebuffer(K.READ_FRAMEBUFFER,ce),T.bindFramebuffer(K.DRAW_FRAMEBUFFER,Q);for(let Ht=0;Ht<qe;Ht++)$a?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,an.__webglTexture,ie,ht+Ht):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,an.__webglTexture,ie),tt?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ci.__webglTexture,Le,Kt+Ht):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ci.__webglTexture,Le),ie!==0?K.blitFramebuffer(Ke,dt,je,Ne,$e,zt,je,Ne,K.COLOR_BUFFER_BIT,K.NEAREST):tt?K.copyTexSubImage3D(We,Le,$e,zt,Kt+Ht,Ke,dt,je,Ne):K.copyTexSubImage2D(We,Le,$e,zt,Ke,dt,je,Ne);T.bindFramebuffer(K.READ_FRAMEBUFFER,null),T.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else tt?D.isDataTexture||D.isData3DTexture?K.texSubImage3D(We,Le,$e,zt,Kt,je,Ne,qe,kt,xn,St.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(We,Le,$e,zt,Kt,je,Ne,qe,kt,St.data):K.texSubImage3D(We,Le,$e,zt,Kt,je,Ne,qe,kt,xn,St):D.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Le,$e,zt,je,Ne,kt,xn,St.data):D.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Le,$e,zt,St.width,St.height,kt,St.data):K.texSubImage2D(K.TEXTURE_2D,Le,$e,zt,je,Ne,kt,xn,St);T.pixelStorei(K.UNPACK_ROW_LENGTH,fn),T.pixelStorei(K.UNPACK_IMAGE_HEIGHT,bt),T.pixelStorei(K.UNPACK_SKIP_PIXELS,$n),T.pixelStorei(K.UNPACK_SKIP_ROWS,li),T.pixelStorei(K.UNPACK_SKIP_IMAGES,zi),Le===0&&J.generateMipmaps&&K.generateMipmap(We),T.unbindTexture()},this.initRenderTarget=function(D){oe.get(D).__webglFramebuffer===void 0&&me.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?me.setTextureCube(D,0):D.isData3DTexture?me.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?me.setTexture2DArray(D,0):me.setTexture2D(D,0),T.unbindTexture()},this.resetState=function(){j=0,W=0,ae=null,T.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ot._getUnpackColorSpace()}}function gN(s){const t=[[0,.125],[.16,.119],[.26,.109],[.314,.1],[.327,.099],[.336,.103],[.344,.11],[.355,.114],[.368,.113],[.381,.108],[.392,.1],[.401,.088],[.409,.072],[.413,.042],[.41,.034],[.413,.027],[.414,0]].map(([r,l])=>new Ct(r,l)),i=t.slice(0,-1).map(({x:r,y:l})=>new Ct(r,-l));return new m0([...i,...t.reverse()],s?72:44).rotateX(Math.PI/2)}function jS(s){return!s||s==="hidden"?0:xr.indexOf(s.rank)+(s.side==="red"?1:8)}async function q1(s,t){const i=s.getPropertyValue(t).trim().match(/^url\(["']?(.*?)["']?\)$/)?.[1];if(!i)throw Error("Missing jade texture");const r=new Image;return r.src=i,await r.decode(),r}async function vN(s){const t=getComputedStyle(s),[i,r]=await Promise.all([q1(t,"--cloud-map"),q1(t,"--ice-map"),document.fonts.load("162px Ink","帥將")]),l=document.createElement("canvas");l.width=l.height=1024;const u=l.getContext("2d");u.fillRect(0,0,1024,1024),u.drawImage(i,0,768,256,256),u.drawImage(r,768,0,256,256),u.fillStyle=u.strokeStyle="white",u.lineWidth=3.5,u.lineJoin="round",u.font='168px Ink, "BiauKai", "KaiTi", serif';for(const d of["red","black"])for(const h of xr){const m=jS({side:d,rank:h}),p=yr({side:d,rank:h}),_=u.measureText(p),v=(m%4+.5)*256+(_.actualBoundingBoxLeft-_.actualBoundingBoxRight)/2,g=(3.5-Math.floor(m/4))*256+(_.actualBoundingBoxAscent-_.actualBoundingBoxDescent)/2;u.fillText(p,v,g),u.strokeText(p,v,g)}return new cA(l)}function _N(s,t){return new Li({uniforms:{atlas:{value:s}},defines:t?{FULL_JADE:1}:{},transparent:!0,vertexShader:`
      varying vec3 p, n, data;
      varying vec2 offset;
      void main() {
        p = position;
        n = normalMatrix * mat3(instanceMatrix) * normal;
        data = instanceColor;
        offset = instanceMatrix[3].xy * .014;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform sampler2D atlas;
      varying vec3 p, n, data;
      varying vec2 offset;
      const vec3 view = vec3(0., 0., 1.);

      vec3 tile(float id, vec2 xy) {
        vec2 origin = vec2(mod(id, 4.), floor(id / 4.));
        return texture2D(atlas, (origin + .5 + clamp(xy, -.95, .95) * .5) * .25).rgb;
      }

      // GGX distribution with Schlick Fresnel and Smith masking.
      float highlight(vec3 N, vec3 L, float roughness) {
        vec3 H = normalize(view + L);
        float a2 = pow(roughness, 4.);
        float ndl = max(dot(N,L), 0.);
        float ndv = max(dot(N,view), .001);
        float ndh = max(dot(N,H), 0.);
        float d = ndh*ndh*(a2 - 1.) + 1.;
        float k = .125 * (roughness + 1.)*(roughness + 1.);
        float g = ndl / (mix(ndl,1.,k) * mix(ndv,1.,k));
        float f = .059 + .941 * pow(1. - clamp(dot(H,view), 0., 1.), 5.);
        return f * a2 * g / (12.56637 * d * d);
      }

      // Soft studio windows, distant sky and the warm sunrise reflected in jade.
      vec3 environment(vec3 ray) {
        vec2 w = mat2(.88,.47,-.47,.88) * ray.xy;
        float window = smoothstep(.02, .09, w.y) * (1. - smoothstep(.09, .24, w.y));
        window *= 1. - smoothstep(.23, .49, abs(w.x + .52));
        float rim = smoothstep(.70,.89,w.x) * (1. - smoothstep(.08,.28,abs(w.y)));
        return mix(vec3(.18,.09,.035),vec3(.8,1.,1.35),smoothstep(.04,.64,ray.y))
          + vec3(4.2,4.8,4.6)*window + vec3(2.7,2.1,1.25)*rim;
      }

      void main() {
        float id = floor(data.r + .5);
        bool front = p.z > 0.;
        vec2 xy = p.xy * vec2(front ? 1. : -1.,1.) / .414;
        float r = length(xy);
        float band = smoothstep(.05,.092,abs(p.z));
        vec3 N = normalize(n);
        vec3 L = normalize(vec3(-.56 + offset.x, .77 + offset.y, .65));
        vec3 stone = tile(front ? 15. : 0., xy * .986);
        float glyph = smoothstep(.12,.84,tile(id, xy).r);
        float aa = max(.004, .5 * fwidth(r));
        float circle = 1. - smoothstep(.017-aa, .017+aa, abs(r - .795));
        float cloud = smoothstep(.33,.78,stone.r) * (1. - smoothstep(.70,.75,r));
        float mark = max(circle,front ? glyph : cloud) * band;
        vec2 relief = vec2(dFdx(mark), dFdy(mark));
        N = normalize(N + vec3(relief * (front ? .33 : -.48), 0.));
        float fresnel = .024 + .976 * pow(1. - clamp(N.z,0.,1.), 5.);
        vec3 bounce = reflect(-view, N);
        vec3 transmitted = refract(-view, N, .602);
        float thickness = .24 + .76 * (1. - smoothstep(.68,1.,r));
        float haze = stone.g;
        #ifdef FULL_JADE
          // A second layer of cloudy veins under the polish, displaced by refraction.
          haze += (tile(15.,xy * .77 + transmitted.xy * .32 + offset).g - .89) * .6;
        #endif
        float edge = 1. - thickness;
        vec3 absorption = exp(-(front ? vec3(.38,.02,.13) : vec3(4.7,1.3,2.38)) * thickness);
        vec3 colorMap = pow(stone, vec3(2.2));
        float diffuse = .65 + .39 * max(dot(N,L),0.);
        vec3 jade = colorMap * diffuse * (front ? .97 : .95);
        jade += absorption * vec3(.04,.21,.15) * (.16 + edge) * haze;
        jade *= .43 + .57 * haze;
        float shade = .53 + .35 * N.y + .35 * N.x;
        vec3 bevel = mix(vec3(.001,.028,.009),vec3(.022,.42,.16),clamp(shade,0.,1.));
        jade = mix(bevel,jade,band);
        jade += (1.-band) * vec3(.01,.06,.035) * (.1 + .85 * sin(p.z * 139.));
        vec3 polish = environment(bounce + vec3(offset,0.)) * fresnel;
        polish += vec3(1.,.89,.68)*highlight(N,L,.215) * .84;
        #ifdef FULL_JADE
          polish += vec3(.60,.97,1.)*highlight(N,normalize(vec3(.6,-.42,.32)),.24)*.67;
        #endif
        float sunlight = max(0., dot(N,normalize(vec3(-.329,.56,.764) + vec3(offset,0.))));
        polish += vec3(1.,.93,.68) * (pow(sunlight,64.)*.36 + 1.1*pow(sunlight,350.));
        float rimGlint = smoothstep(.81,.86,r) * (1. - smoothstep(.86,.905,r));
        polish += rimGlint * smoothstep(.48,.89,dot(xy,vec2(-.66,.76))) * vec3(.88,1.14,1.);
        float edgeLight = smoothstep(.72,.935,dot(xy,vec2(.79,-.61)));
        jade += band * edgeLight * vec3(.09,.29,.19);
        // Fine white return on the far edge and a cat's-eye reflection in the lip.
        float lip = pow(max(0., 1. - abs(r - .87) * 18.), 2.);
        float corner = dot(xy,normalize(vec2(-.74,.67) + offset));
        polish += vec3(.95,1.,.84) * lip * (.10 + .87 * smoothstep(.6,.88,abs(corner))) * band;
        polish += vec3(.82,1.,.9) * smoothstep(.93,.98,r) * smoothstep(.01,.14,N.y) * .26;
        vec3 color = jade + polish;

        // Inlaid lacquer remains dark even facing a window. Keep the gold
        // cloud and the hairline gold ring around the waist reflective.
        vec3 ink = id <= 7. ? vec3(.23,.001,.006) : vec3(.003,.016,.023);
        vec3 gold = mix(vec3(.36,.107,.012), vec3(1.,.82,.38), clamp(.33 + .87*N.y - .68*N.x,0.,1.));
        gold += polish * vec3(1.,.86,.38);
        if (front) {
          float edgeBevel = smoothstep(.19,.81,tile(id,xy + vec2(.008,.021)).r);
          color += vec3(.32,.26,.23) * edgeBevel;
          color = mix(color,ink + min(polish*.04,vec3(.018)) + .022 * (1.-edgeBevel),mark);
        } else {
          float shadeMask = smoothstep(.30,.67,tile(0., xy + vec2(-.016,.029)).r);
          color = mix(color,vec3(.002,.024,.003),shadeMask*.82*(1.-mark)*(1.-smoothstep(.68,.78,r)));
          color = mix(color, gold * (.49 + .84*colorMap) + colorMap * .25, mark);
        }
        float w = max(.003,.52 * fwidth(p.z));
        float line = 1.-smoothstep(.008-w,.008+w,abs(abs(p.z)-.034));
        color = mix(color,gold,line);
        // Selection and a successful claim send one travelling glint across the bevel.
        float sweep = 1.-smoothstep(.0,.18,abs(xy.x + xy.y*.37 + 1.5 - 3.*data.b));
        color += vec3(1.,.59,.12)*(data.g*.23 + sweep*.97)*smoothstep(.79,.94,r);
        float alpha = 1. - .11 * edge * (1.-mark) * (1.-line);
        gl_FragColor = vec4(color,alpha);
        #include <colorspace_fragment>
      }`})}const kl=s=>Math.min(1,Math.max(0,s));function xN(s,t,i,r){const l=new mN({canvas:s,context:t,alpha:!0,antialias:!0});l.debug.onShaderError=()=>{throw Error("Jade material unavailable")};const u=new J2,d=new g0(-tn/2,tn/2,qi/2,-qi/2,.1,12);d.position.z=8;const h=new v1(gN(r),_N(i,r),tn*qi),m=new v1(new nc(1.05,1.05),new Li({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 coord;
      varying float strength;
      void main() {
        coord = uv * 2. - 1.;
        strength = instanceColor.r;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 coord;
      varying float strength;
      void main() {
        float a = (1.-smoothstep(.60,.99,length(coord))) * strength;
        gl_FragColor = vec4(.118,.044,.022,a);
      }`}),tn*qi);h.renderOrder=1,h.frustumCulled=m.frustumCulled=!1,u.add(m,h);const p=new oi,_=new Vt;function v({game:g,chosen:b},A,U){const S=g.history.at(-1),M=S?.action,P=kl(A/495),z=kl(A/380),R=kl(U/160);let L=0;g.board.forEach((w,O)=>{if(w===null)return;const E=jS(w),C=O===b;let G=O%tn-(tn-1)/2,B=(qi-1)/2-Math.floor(O/tn),k=C?R:0,q=k*.14,ce=E?0:Math.PI,Q=C?kl(U/610):1;if(M?.type==="flip"&&(O===M.at||O===M.second)&&P<1)k=4*P*(1-P),q=.5*k,ce=Math.PI*(.5+.5*Math.cos(P*Math.PI));else if(M?.type==="move"){const j=M.skill==="swap"&&M.from===O;if(M.to===O||j){const W=j?M.to:M.from,ae=(1-z)**2;G+=(W%tn-O%tn)*ae,B+=(Math.floor(O/tn)-Math.floor(W/tn))*ae,z<1&&(k=Math.sin(z*Math.PI),q=k*(j?.29:.63)),!j&&(S?.claimed!=null||S?.captured||g.result?.winner!=null)&&(Q=kl((A-310)/590))}}p.position.set(G+.028,B-.065-.035*k,0),p.scale.setScalar(1+.1*k),p.rotation.set(0,0,0),p.updateMatrix(),m.setMatrixAt(L,p.matrix),m.setColorAt(L,_.setRGB(.8-.4*k,0,0)),p.position.set(G,B+.058*k,.27+q),p.rotation.set(-.365+.065*k,ce,0),p.scale.setScalar(1+.042*k),p.updateMatrix(),h.setMatrixAt(L,p.matrix),h.setColorAt(L,_.setRGB(E,C?R:0,Q)),L++});for(const w of[h,m])w.count=L,w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0);l.render(u,d)}return{draw:v,resize(){const g=Math.max(r?1.8:1.3,Math.min(window.devicePixelRatio||1,r?2.5:1.6)),b=Math.min(r?2304:1360,Math.round(s.clientWidth*g));l.setSize(b,Math.round(b*qi/tn),!1)},dispose(){for(const g of[h,m])g.geometry.dispose(),g.material.dispose(),g.dispose();l.dispose()}}}function yN({quality:s,game:t,motion:i,chosen:r}){const l=Me.useRef(null),u=Me.useRef({game:t,chosen:r,motion:i}),d=Me.useRef(void 0),[h,m]=Me.useState(!1);return Me.useLayoutEffect(()=>{const p=u.current;u.current={game:t,chosen:r,motion:i},d.current?.(p)},[t,r,i]),Me.useEffect(()=>{const p=l.current;if(!p)return;let _=null,v,g,b=!1,A=0,U=-1/0,S=-1/0,M=0,P=0;const z=matchMedia("(prefers-reduced-motion: reduce)");function R(){b||m(!0)}function L(C){if(A=0,!v||b||document.hidden||!p.clientWidth)return;const G=u.current,B=G.motion&&!z.matches,k=B?C-U:1/0,q=B?C-S:1/0;try{v.draw(G,k,q),p.dataset.ready="true"}catch{R();return}if(s==="auto"&&M&&(P=C-M>44?P+1:0,P>=8)){R();return}const ce=G.game.history.at(-1),Q=ce?.claimed!=null||ce?.captured||G.game.result?900:500;M=k<Q||q<610?C:0,M&&(A=requestAnimationFrame(L))}function w(){M=0,A||(A=requestAnimationFrame(L))}const O=new ResizeObserver(()=>{v?.resize(),w()});async function E(){if(!p)return;if(_=p.getContext("webgl2",{alpha:!0,antialias:!0}),!_)return R();const C=_.getExtension("WEBGL_debug_renderer_info");if(s==="auto"&&C&&/swiftshader|llvmpipe|software rasterizer/i.test(_.getParameter(C.UNMASKED_RENDERER_WEBGL)))return R();if(g=await vN(p),b){g.dispose();return}const G=s==="high"||s==="auto"&&!matchMedia("(pointer:coarse)").matches;v=xN(p,_,g,G),p.dataset.quality=G?"high":"standard",d.current=B=>{const k=u.current;B.game.history.length!==k.game.history.length&&(U=k.game.history.length===B.game.history.length+1?performance.now():-1/0),k.chosen!==B.chosen&&(S=k.chosen==null?-1/0:performance.now()),w()},v.resize(),O.observe(p),z.addEventListener("change",w),document.addEventListener("visibilitychange",w),w()}return p.addEventListener("webglcontextlost",R),E().catch(R),()=>{b=!0,d.current=void 0,O.disconnect(),cancelAnimationFrame(A),p.removeEventListener("webglcontextlost",R),document.removeEventListener("visibilitychange",w),z.removeEventListener("change",w),v?.dispose(),g?.dispose(),_?.getExtension("WEBGL_lose_context")?.loseContext()}},[s,h]),h?null:x.jsx("canvas",{ref:l,className:"jade-layer","aria-hidden":"true"})}const SN=Array.from({length:tn},(s,t)=>Zn(t)[0]),MN=Array.from({length:qi},(s,t)=>Zn(t*tn).slice(1));function Wu(){return x.jsxs("svg",{viewBox:"0 0 80 80",className:"corner",fill:"none","aria-hidden":"true",children:[x.jsx("path",{d:"M2 79V6Q2 2 7 2H79M7 48V28H17V18H28V7H48M10 10V6H22V13H13V22H6V10Z",stroke:"currentColor",strokeWidth:"2"}),x.jsx("path",{d:"M11 61V35L16 30V45ZM61 11H35L30 16H45Z",fill:"currentColor"}),x.jsx("path",{d:"M5 67L9 62L12 67L9 72ZM67 5L62 9L67 12L72 9Z",fill:"currentColor"})]})}function Yl({lit:s=!1}){return x.jsxs("svg",{viewBox:"0 0 30 32",width:"22",height:"23","aria-hidden":"true",className:"jewel"+(s?" lit":""),children:[x.jsx("path",{d:"M15 1.5 28 16 15 30.5 2 16Z",fill:s?"#568b85":"#09202b",stroke:"currentColor",strokeWidth:"1.8"}),x.jsx("path",{d:"M15 6 24 16 15 26 6 16Z",fill:s?"#8cffe3":"#536467"}),x.jsx("path",{d:"M15 6 24 16H15L6 16 15 26Z",fill:s?"#22c6bb":"#243a42"}),x.jsx("path",{d:"M15 9 16.8 14 21 16 16.8 18 15 23 13.2 18 9 16 13.2 14Z",fill:s?"white":"#94a8a3"})]})}function qS({game:s,chosen:t,options:i=[],sources:r=[],onCell:l,mini:u,children:d,threat:h,onPreview:m,quality:p="auto",motion:_=!0}){const[v,g]=Me.useState(0),[b,A]=Me.useState(null),U=!!d,S=s.seals.map((E,C)=>Jm(C,E));Me.useEffect(()=>{h&&A(null)},[h]),Me.useEffect(()=>{u||A(null)},[s.history.length,U,u]),Me.useEffect(()=>{if(b==null||U)return;const E=C=>{C.key!=="Escape"||!!u!=!!document.querySelector("dialog[open]")||(C.preventDefault(),A(null))};return window.addEventListener("keydown",E,!0),()=>window.removeEventListener("keydown",E,!0)},[u,b,U]);const M=s.history.at(-1),P=M?.action,z=P?.type==="move"?P.from:-1,R=P?.type==="move"?P.to:P?.at,L=P?.type==="flip"?P.second:void 0,w=P?.type==="move"?P.skill:L!=null?"double":null,O=x.jsxs("div",{className:"wood with-axes"+(u?" mini":""),"aria-label":"暗棋棋盤",children:[x.jsxs("div",{className:"filigree",children:[x.jsx(Wu,{}),x.jsx(Wu,{}),x.jsx(Wu,{}),x.jsx(Wu,{})]}),x.jsx("div",{className:"board-files","aria-hidden":"true",children:SN.map(E=>x.jsx("span",{children:E},E))}),x.jsx("div",{className:"board-ranks","aria-hidden":"true",children:MN.map(E=>x.jsx("span",{children:E},E))}),x.jsxs("div",{className:"grid",inert:U,children:[s.board.map((E,C)=>{const G=s.seals.includes(C),B=b!=null&&s.seals[b]===C,k=b!=null&&S[b]===C,q=C===R||C===L,ce=i.includes(C),Q=C===t,j=s.history.length>0&&q,W=C===z&&w==="swap",ae=zn(E)?Co(E):E===null?"空格":"暗子",ge=h?.from===C?"來源":h?.to===C?"奪印":"",re=["square",h?.from===C&&"threat-from",h?.to===C&&"threat-to",G&&"sealed",B&&"route-current",k&&"route-next",j&&"latest",C===z&&"origin",Q&&"chosen",ce&&"available",r.includes(C)&&"source",zn(E)&&"open"].filter(Boolean).join(" "),Se=u?"":W?"moving":j?P?.type==="flip"?"flipping":"moving":"",Te=W?R:z,nt={"--dx":Te%8-C%8,"--dy":Math.floor(Te/8)-Math.floor(C/8)};return x.jsxs("button",{type:"button",className:re,"aria-label":Zn(C)+" "+ae+(G?" 靈印":"")+(ce?" 可選":"")+(k?" 下一印，尚未生效":"")+(ge?" 對手威脅"+ge:""),"data-at":C,disabled:u,"aria-disabled":!l,"aria-pressed":Q,onClick:()=>l?.(C),tabIndex:!u&&C===v?0:-1,onFocus:()=>g(C),onKeyDown:H=>{const fe={ArrowLeft:-1,ArrowRight:1,ArrowDown:8,ArrowUp:-8};if(fe[H.key]){if(H.preventDefault(),C%8===0&&fe[H.key]===-1||C%8===7&&fe[H.key]===1)return;H.currentTarget.parentElement?.children[C+fe[H.key]]?.focus()}},children:[G&&x.jsxs("span",{className:"seal-frame",children:[x.jsx("i",{}),x.jsx("i",{}),x.jsx("i",{}),x.jsx("i",{})]}),j&&M?.captured&&!u&&x.jsx("span",{className:"depart",children:x.jsx("span",{className:"token face "+M.captured.side,children:yr(M.captured)})},"lost"+s.history.length),E&&x.jsx("span",{className:"stone "+Se,style:nt,children:zn(E)?x.jsx("span",{className:"token face "+E.side,children:yr(E)}):x.jsx("span",{className:"token back"})},j?s.history.length:"still"),j&&M?.claimed!=null&&!u&&x.jsx("span",{className:"claim",children:"奪印"},"fx"+s.history.length),j&&!u&&(w||M?.captured||M?.claimed!=null)&&x.jsx("span",{className:"pulse "+(M?.claimed!=null?"seal":w??"take"),"aria-hidden":"true",children:Array.from({length:12},(H,fe)=>x.jsx("i",{style:{transform:"rotate("+fe*30+"deg)"}},fe))},"pulse"+s.history.length),G&&x.jsx("span",{className:"seal-sign",children:x.jsx(Yl,{lit:!0})}),k&&x.jsxs(x.Fragment,{children:[x.jsx("span",{className:"next-seal","aria-hidden":"true"}),x.jsx("span",{className:"future-label",children:"尚未生效"})]}),ge&&x.jsx("span",{className:"threat-marker","aria-hidden":"true",children:ge}),ce&&x.jsx("span",{className:"target"})]},C)}),!u&&p!=="low"&&x.jsx(yN,{quality:p,game:s,chosen:t,motion:_},p)]}),d]});return x.jsxs(x.Fragment,{children:[O,!U&&s.variant!=="classic"&&x.jsxs("div",{className:"seal-routes",role:"group","aria-label":"靈印移動路線",children:[x.jsx("span",{children:"看下一印"}),s.seals.map((E,C)=>x.jsxs("button",{type:"button","aria-pressed":b===C,onClick:()=>{m?.(),b!==C&&Yn("preview"),A(b===C?null:C)},children:[Zn(E)," → ",Zn(S[C])]},C))]})]})}const bN=[[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]],EN=[[0,0],[-90,0],[0,-90],[0,90],[90,0],[0,180]],Hp=1200;function TN({value:s,age:t}){const[i]=Me.useState(t),[r,l]=EN[s-1];return x.jsx("div",{className:"die",style:{"--rx":r+"deg","--ry":l+"deg","--elapsed":-i+"ms"},children:x.jsx("div",{className:"die-hop",children:x.jsx("div",{className:"die-cube",children:bN.map((u,d)=>x.jsx("div",{className:"die-face f"+(d+1)+(d+1===s?" upper":""),children:u.map(h=>x.jsx("i",{style:{gridArea:Math.ceil(h/3)+" / "+((h-1)%3+1)}},h))},d))})})})}function W1(s){return s.faces.join(" ＋ ")+" ＝ "+gr(s)}function AN({dice:s,seat:t}){if(!s)return null;const i=s.rolls[t],r=s.rolls[Ps(t)];return!i||!r?null:x.jsxs("div",{className:"dice-summary",children:[x.jsxs("b",{children:[x.jsx(fy,{}),yf(s)===t?"我方先手":"對手先手"]}),x.jsxs("span",{children:["我方　",W1(i)]}),x.jsxs("span",{children:["對手　",W1(r)]})]})}function RN({dice:s,seat:t,online:i,motion:r,blocked:l,offset:u,roll:d}){const h=Ps(t),m=s.rolls[t],p=s.rolls[h],[_,v]=Me.useState(-1),[,g]=Me.useReducer(q=>q+1,0),b=Date.now()+u,A=Math.max(m?.at??0,p?.at??0),U=n0(s),S=i?0:180,M=m?.at,P=p&&p.at+S,z=q=>q!=null&&r&&!document.hidden&&_<q&&b<q+Hp,R=z(M)||z(P),L=!!m&&!!p&&!R,w=yf(s),O=L&&w===null,E=O&&b>=U,C=!m||E,G=E||s.attempt>1,B=Me.useRef(0);Me.useEffect(()=>{const q=Date.now()+u,ce=[M!=null&&M+Hp,P!=null&&P+Hp,U],Q=Math.min(...ce.filter(j=>typeof j=="number"&&j>b));if(Number.isFinite(Q)){const j=window.setTimeout(g,Q-q+10);return()=>window.clearTimeout(j)}}),Me.useEffect(()=>{if(A<=B.current)return;Date.now()+u-A<240&&A-B.current>260&&Yn(r?"dice":"select"),B.current=A},[A,u,r]),Me.useEffect(()=>{if(!R)return;const q=()=>v(A+S),ce=j=>{j.key==="Escape"&&!document.querySelector("dialog[open]")&&q()},Q=()=>{document.hidden&&q()};return document.addEventListener("keydown",ce),document.addEventListener("visibilitychange",Q),()=>{document.removeEventListener("keydown",ce),document.removeEventListener("visibilitychange",Q)}},[R,A,S]);function k(q){const ce=q===t,Q=s.rolls[q],j=ce?M:P,W=z(j),ae=Q&&!W,ge=ce?"我方":i?"對手":"玄機子",re=Q?W?"rolling":"settled":"ready";return x.jsxs("div",{className:"dice-side "+(ce?"ivory ":"jade ")+re+(L&&w===q?" leads":""),"data-seat":q,"data-total":ae?gr(Q):void 0,children:[x.jsx("strong",{children:ge}),x.jsx("div",{className:"dice-tray","aria-hidden":"true",children:(Q?.faces??[1,5]).map((Se,Te)=>x.jsx(TN,{value:Se,age:j?b-j:0},Te))},Q?.at??"waiting"),x.jsx("div",{className:"dice-count","aria-live":"polite","aria-atomic":"true",children:ae?x.jsxs(x.Fragment,{children:[Q.faces[0]," ＋ ",Q.faces[1]," ＝ ",x.jsx("b",{children:gr(Q)})]}):W?"擲骰中…":"尚未擲骰"})]})}return x.jsxs("section",{className:"dice-stage","aria-label":"擲骰決定先手",children:[x.jsxs("div",{className:"dice-duel",children:[k(t),x.jsx("div",{className:"dice-divider","aria-hidden":"true",children:x.jsx(Ls,{})}),k(h)]}),x.jsx("div",{className:"dice-action",children:l?x.jsx("p",{role:"status",children:"等待重新連線…"}):C?x.jsx("button",{className:"primary",onClick:()=>d(s.attempt+Number(E)),children:G?x.jsxs(x.Fragment,{children:[x.jsx(wy,{}),"重新擲骰"]}):x.jsxs(x.Fragment,{children:[x.jsx(fy,{}),"開始擲骰"]})}):R?x.jsx("button",{className:"secondary",onClick:()=>v(A+S),children:"略過動畫"}):x.jsx("p",{role:"status",children:p?O?"同點，雙方重擲":w===t?"你先手":i?"對手先手":"玄機子先手":"等待對手擲骰…"})}),E&&x.jsx("span",{className:"dice-tie",children:"同點"})]})}function wN({mode:s}){const[t,i]=Me.useState(0);Me.useEffect(()=>{const l=performance.now(),u=window.setInterval(()=>i(Math.floor((performance.now()-l)/1e3)),1e3);return()=>window.clearInterval(u)},[]);const r=[Math.floor(t/60),t%60].map(l=>String(l).padStart(2,"0")).join(":");return x.jsxs(x.Fragment,{children:[x.jsxs("h3",{children:[s==="match"?"搜尋對手中":"等待棋友加入"," ",x.jsx("time",{children:r})]}),s==="match"&&x.jsx("p",{children:t<90?"正在尋找相同玩法的玩家，請保持本頁開啟。":"還沒有找到對手，搜尋會繼續。也可以取消配對，改開好友房。"})]})}function CN({net:s,chat:t,exit:i}){const{room:r,send:l,reconnecting:u}=s,d=r.players[Ps(r.seat)],[h,m]=Me.useState("first"),p=r.preference??h,_=r.preference!=null,v=!d.online||u;return x.jsxs("div",{className:"opening center",children:[x.jsxs("div",{className:"steps",children:[x.jsxs("span",{children:[x.jsx(Oo,{}),"找到對手"]}),x.jsx(af,{}),x.jsxs("span",{children:[x.jsx(Oo,{}),"規則相符"]}),x.jsx(af,{}),x.jsx("b",{children:"選序"})]}),x.jsxs("h3",{children:[x.jsx(Ls,{}),d.name]}),x.jsxs("p",{children:["雙方確認後開局。若選擇相同，",x.jsx("br",{}),"由伺服器隨機抽籤決定先手。"]}),x.jsx("div",{className:"preferences",children:["first","second"].map(g=>x.jsx("button",{className:"secondary",disabled:_||v,"aria-pressed":p===g,onClick:()=>m(g),children:g==="first"?"我要先手":"我要後手"},g))}),x.jsx("p",{role:"status",className:"minor",children:u?"正在重新連線…":d.online?_?"已確認選序，等待對手確認":r.opponentReady?"對手已確認，輪到你選擇":"請在 15 分鐘內確認，確認後無法修改。":"等待對手重新連線…"}),x.jsxs("button",{className:"primary",disabled:_||v,onClick:()=>l({type:"order",round:r.round,preference:h}),children:[_&&x.jsx(aT,{}),_?"已確認選序":"確認選序"]}),x.jsxs("div",{className:"buttons",children:[t,x.jsx("button",{className:"secondary",onClick:i,children:"離開並回大廳"})]})]})}function NN({unread:s,open:t}){return x.jsxs("button",{className:"secondary chat-control","aria-label":"聊天",onClick:t,children:[x.jsx(_f,{}),"聊天",s>0&&x.jsx("b",{"aria-label":s+" 則未讀",children:s>99?"99+":s})]})}function DN({net:s,timer:t}){const{room:i,send:r,reconnecting:l}=s,u=i.players[Ps(i.seat)],d=i.chat??[],h=Me.useRef(null),m=Me.useRef(null),p=Me.useRef([]),[_,v]=Me.useState(""),[g,b]=Me.useState(""),A=Array.from(_).length,U=l||!u.online,S=d.at(-1),M=Me.useRef(!0);Me.useEffect(()=>{const z=h.current;(M.current||S?.seat===i.seat)&&(z.scrollTop=z.scrollHeight)},[S?.id,i.seat]),Me.useEffect(()=>{const z=h.current,R=new ResizeObserver(()=>{M.current&&(z.scrollTop=z.scrollHeight)});return R.observe(z),()=>R.disconnect()},[]);function P(){const z=_.trim();if(U||!z||A>300)return;const R=performance.now();if(p.current=p.current.filter(L=>R-L<1e3),p.current.length>=2){b("每秒最多兩則，請稍後再送出。");return}p.current.push(R),r({type:"chat",round:i.round,text:z}),v(""),b(""),m.current?.focus()}return x.jsxs("div",{className:"chat",children:[x.jsxs("div",{className:"chat-meta",children:[x.jsx("strong",{children:u.name}),x.jsxs("span",{children:[i.game?i.game.result?"本局結束":i.game.turn===i.seat?"你的回合":"對手回合":i.dice?"擲骰中":"選序中"," ",t]})]}),x.jsxs("ol",{ref:h,role:"log","aria-label":"本局聊天紀錄","aria-live":"polite",onScroll:z=>{const R=z.currentTarget;M.current=R.scrollHeight-R.scrollTop-R.clientHeight<36},children:[!d.length&&x.jsxs("li",{className:"empty-chat",children:[x.jsx(_f,{}),"和對手打個招呼吧！"]}),d.map(z=>x.jsxs("li",{className:z.seat===i.seat?"mine":"theirs",children:[x.jsxs("small",{children:[z.seat===i.seat?"你":u.name,"　",x.jsx("time",{children:new Date(z.at).toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",hour12:!1})})]}),x.jsx("span",{dir:"auto",children:z.text})]},z.id))]}),x.jsxs("form",{onSubmit:z=>{z.preventDefault(),P()},children:[x.jsx("textarea",{"aria-label":"訊息",value:_,maxLength:600,rows:2,disabled:U,placeholder:"輸入訊息…",onChange:z=>{v(z.target.value),b("")},onKeyDown:z=>{z.key==="Enter"&&!z.shiftKey&&!z.nativeEvent.isComposing&&z.keyCode!==229&&(z.preventDefault(),P())}}),x.jsxs("button",{className:"primary","aria-label":"送出訊息",disabled:U||!_.trim()||A>300,type:"submit",children:[x.jsx(uT,{}),"送出"]})]}),x.jsxs("div",{className:"chat-counter",children:[x.jsx("span",{role:"status",children:l?"正在重新連線…":u.left?"對手已離房":U?"等待對手重新連線…":g||(A>300?"超過字數限制":"僅限本局雙方，最多保留 100 則。")}),x.jsxs("span",{className:A>300?"excess":"",children:[A," / 300"]})]})]})}function Gp({title:s,children:t,close:i,wide:r,notice:l}){const u=Me.useRef(null);return Me.useEffect(()=>{const d=u.current,h=window.visualViewport;function m(){if(!h||h.scale>1.01)return;d.style.setProperty("--view-height",h.height+"px"),d.style.setProperty("--view-top",h.offsetTop+"px");const p=document.activeElement;if(p instanceof HTMLInputElement&&p.closest(".lobby")&&d.contains(p)){const _=p.getBoundingClientRect(),v=d.getBoundingClientRect();_.bottom>v.bottom-10?d.scrollTop+=_.bottom-v.bottom+10:_.top<v.top+56&&(d.scrollTop-=v.top+56-_.top)}}return m(),d.showModal(),h?.addEventListener("resize",m),h?.addEventListener("scroll",m),()=>{h?.removeEventListener("resize",m),h?.removeEventListener("scroll",m),d.close()}},[]),Me.useEffect(()=>{u.current.scrollTop=0},[s]),x.jsx("dialog",{ref:u,onCancel:d=>{d.preventDefault(),i?.()},onClick:d=>{d.target===u.current&&i?.()},"aria-label":s,className:r?"wide":"",children:x.jsxs("section",{className:"panel",children:[x.jsxs("div",{className:"panel-heading",children:[i&&x.jsx("button",{className:"icon close","aria-label":s==="與對手聊天"?"關閉聊天":"關閉",onClick:i,children:x.jsx(Vy,{})}),x.jsx("h2",{className:"ornament",children:s})]}),t,l&&x.jsx("div",{className:"toast",role:"status",children:l})]})})}function nf({skill:s}){return x.jsx("span",{"aria-hidden":"true",className:"spell-art "+s})}function UN({variant:s}){const[t,i]=Me.useState(s==="classic"?1:0);return x.jsxs(x.Fragment,{children:[x.jsx("div",{className:"tabs",children:["奪印與棋術","暗棋規則","對局方式"].map((r,l)=>x.jsx("button",{"aria-pressed":t===l,onClick:()=>i(l),children:r},r))}),x.jsx("article",{className:"guide",children:t===0?x.jsxs(x.Fragment,{children:[x.jsxs("h3",{children:[x.jsx(Yl,{lit:!0})," 先奪三印，或吃光對方棋子"]}),x.jsx("p",{children:"把明子走進發亮的青色印格，就能取得一枚靈印。吃子、移形、踏風都能奪印。直接翻開印格的棋子不計分。"}),x.jsx("p",{children:"點盤邊的路線可查看印格。例如 B2 → E3 表示奪下 B2 後，這枚印會移到虛線框出的 E3。再點一次或按 Esc 收起預覽。"}),x.jsxs("details",{children:[x.jsx("summary",{children:"查看兩枚靈印的移動路線"}),x.jsx("p",{children:"由左至右為 A–H 欄，由上至下為 1–4 列。兩枚靈印各自循環。"}),xf.map(r=>x.jsx("p",{children:r.map(Zn).join(" → ")},r[0]))]}),x.jsx("h3",{children:"三種棋術，每人每局各一次"}),x.jsx("p",{children:"首翻定色後，點棋術再選棋子。移形與踏風也能先選己方明子。落子前再點一次棋術可取消，完成施術才算一手。"}),Zp.map(r=>x.jsxs("div",{className:"skill-help",children:[x.jsx(nf,{skill:r}),x.jsxs("div",{children:[x.jsx("b",{children:wn[r].title}),"　",wn[r].info]})]},r)),x.jsx("p",{children:"雙照能探明印格，但翻棋不奪印。移形奪印後，留心敵方明子可能用踏風斜吃。點對手名牌下的棋術可查看說明。對手已有兩印時，展開警示即可點選當前公開盤面上的奪印路線，查看來源和目標。"})]}):t===1?x.jsxs(x.Fragment,{children:[x.jsx("h3",{children:"經典暗棋"}),x.jsx("p",{children:"經典局只靠翻棋、移動和吃子取勝，沒有靈印與棋術。下列走吃規則適用於兩種玩法。"}),x.jsx("h3",{children:"首翻定色"}),x.jsx("p",{children:"先手翻到哪一色，就代表該方。雙方輪流行動，每手可以翻任一暗子、移動一枚己方明子或吃子。奪印局還能施展棋術。"}),x.jsx("h3",{children:"上下左右移動一格"}),x.jsx("p",{children:"一般棋子可走到空格，或吃掉相鄰且同級、較低階的敵方明子。由大至小排列如下。"}),["red","black"].map(r=>x.jsx("div",{className:"ranks "+r,children:xr.map(l=>x.jsx("span",{children:yr({rank:l,side:r})},l))},r)),x.jsxs("p",{children:[x.jsx("b",{children:"兵、卒"})," 可以吃對方的將、帥。將、帥不能吃對方的卒、兵。"]}),x.jsxs("p",{children:[x.jsx("b",{children:"炮、砲"})," 平時走一格。吃子必須沿橫或直線，隔著恰好一枚明子或暗子，可跨空格吃掉任何階級的敵方明子。"]}),x.jsx("h3",{children:"勝負與和局"}),x.jsx("p",{children:"吃光敵子或令對方無棋可走即獲勝。奪印局也可先集滿三印獲勝。相同局面且同方行棋出現三次，或連續 60 手未吃子也未翻棋，判為和局。"})]}):x.jsxs(x.Fragment,{children:[x.jsx("h3",{children:"電腦對戰"}),x.jsx("p",{children:"點「開始擲骰」後，你和電腦各擲兩顆六面骰，總點數較高的一方先手。同點再點「重新擲骰」。行棋不限時間。第一次擲骰即鎖定難度，此後調整將於下一局生效。"}),x.jsx("p",{children:"悔棋會撤回你最近一手和電腦的回應，先手不變。棋局自動存在這個瀏覽器。若其他分頁已更新進度，可載入最新對局或保留本頁練習。練習局可隨時調整難度，不計戰績。"}),x.jsx("p",{children:"「上一局」保留最近一次結束的正式電腦對戰，包含認輸。中途重開、練習及線上對戰都不會取代它。"}),x.jsx("h3",{children:"線上對戰"}),x.jsx("p",{children:"快速配對只會找相同玩法的對手。好友房由房主選擇玩法。要和指定朋友下棋，請建立好友房，分享房號或邀請連結。"}),x.jsx("p",{children:"第一局雙方各自點「開始擲骰」，兩顆骰子總點數高的一方先手。同點時雙方都要再擲一次。起手骰可在棋譜查看。原房再戰時改由雙方選先後手，同選則抽籤。"}),x.jsx("p",{children:"從擲骰到結算都能聊天，聊天時不會暫停倒數。再戰會清空聊天。"}),x.jsx("p",{children:"每手限時 60 秒，逾時判負。暫時離線有 30 秒可接回，行棋倒數仍會繼續。主動離房視為認輸。對方提和時繼續落子即為婉拒。"}),x.jsx("h3",{children:"操作提示"}),x.jsx("p",{children:"點己子可查看合法落點。再點同一子或按 Esc 取消。用方向鍵移動焦點，按 Enter 落子。棋譜可查看吃子、棋術與每一手的盤面。"})]})})]})}const Vp={sound:!0,music:!0,hints:!0,motion:!window.matchMedia("(prefers-reduced-motion: reduce)").matches,quality:"auto",dialogue:!0,frequency:"normal",voice:!0,voiceConfigured:!0,voiceLevel:70,track:"bamboo",sfxLevel:80,musicLevel:50};function LN({prefs:s,update:t,stats:i,classicStats:r,variant:l,online:u}){const[d,h]=Me.useState(l),m=!u&&s.dialogue&&s.voice?s.voiceLevel/100:0;Me.useEffect(()=>XT(m),[m]),Me.useEffect(()=>Xl,[]);const p={sound:"對局音效",music:"背景配樂",hints:"標示可走位置",motion:"動態效果",dialogue:"玄機子對話",voice:"玄機子語音"},_=g=>x.jsxs("button",{className:"option",role:"switch","aria-checked":s[g],onClick:()=>t({...s,[g]:!s[g]}),children:[p[g]," ",x.jsx("span",{className:"switch"})]}),v=(g,b)=>x.jsxs("label",{className:"volume",children:[b,x.jsx("input",{type:"range","aria-label":b,min:"0",max:"100",value:s[g],onChange:A=>t({...s,[g]:Number(A.target.value)})}),x.jsxs("span",{children:[s[g],"%"]})]});return x.jsxs("div",{className:"settings",children:[x.jsxs("div",{children:[_("sound"),v("sfxLevel","音效音量"),_("music"),x.jsxs("label",{className:"track",children:["配樂曲目",x.jsx("select",{"aria-label":"配樂曲目",value:s.track,onChange:g=>t({...s,track:g.target.value,music:!0}),children:Object.entries(NT).map(([g,b])=>x.jsx("option",{value:g,children:b},g))})]}),v("musicLevel","配樂音量"),x.jsx("p",{className:"ensemble",children:"古琴、古箏、琵琶、揚琴、洞簫、笛子、二胡、笙、堂鼓與木魚合奏"}),_("hints"),_("motion"),x.jsxs("label",{children:["棋子畫質",x.jsxs("select",{"aria-label":"棋子畫質",value:s.quality,onChange:g=>t({...s,quality:g.target.value}),children:[x.jsx("option",{value:"auto",children:"自動"}),x.jsx("option",{value:"high",children:"高畫質 3D"}),x.jsx("option",{value:"standard",children:"標準 3D"}),x.jsx("option",{value:"low",children:"省電"})]})]}),x.jsx("p",{className:"ensemble",children:"裝置無法顯示 3D 時，自動使用省電棋子。"})]}),x.jsxs("div",{children:[_("dialogue"),s.dialogue&&x.jsxs(x.Fragment,{children:[x.jsxs("label",{children:["主動發言",x.jsxs("select",{"aria-label":"主動發言",value:s.frequency,onChange:g=>t({...s,frequency:g.target.value}),children:[x.jsx("option",{value:"quiet",children:"安靜"}),x.jsx("option",{value:"normal",children:"一般"}),x.jsx("option",{value:"chatty",children:"健談"})]})]}),x.jsx("p",{className:"ensemble",children:"電腦對戰時，點玄機子的頭像或名字就能接話。"}),x.jsxs("div",{className:"voice-setting",children:[_("voice"),!u&&x.jsxs("button",{className:"voice-sample","aria-label":"試聽玄機子",disabled:!m,onClick:()=>$p(im({cue:"open",index:0}),m),children:[x.jsx(Km,{}),"試聽"]})]}),v("voiceLevel","語音音量")]}),x.jsx("h3",{children:"本機戰績"}),x.jsx(cf,{value:d,change:h,label:"戰績玩法"}),["easy","normal","hard","legacy","online"].map(g=>{if(g==="legacy"&&d==="classic")return null;const{win:b,lose:A,draw:U}=(d==="classic"?r:i)[g],S=b+A+U,M=g==="online"?"線上對戰":g==="legacy"?"未分級":pa[g];return x.jsxs("p",{className:"stats","data-category":g,children:[x.jsx("span",{children:M}),x.jsxs("b",{children:[b," 勝"]}),x.jsxs("span",{children:[A," 敗"]}),x.jsxs("span",{children:[U," 和"]}),x.jsx("span",{children:S?Math.round(b/S*100)+"%":"—"})]},g)}),x.jsx("p",{className:"minor",children:"勝率以勝局除以總局數，包含和局。舊版電腦戰績列為未分級，練習局不列入。"})]})]})}function Y1({game:s,side:t}){const i=s.history.filter(r=>r.captured?.side===t).map(r=>r.captured);return x.jsxs("div",{className:"captured",children:[t==="red"?"紅方":"黑方","陣亡 ",i.length,x.jsx("span",{className:t,children:i.map(yr).join(" ")})]})}function Z1({game:s,seat:t,dice:i,label:r}){const l=s.variant==="classic",u=s.history.length,d=s.result&&["seals","elimination","blocked"].includes(s.result.reason),[h,m]=Me.useState(u),p=tS(s,h).game,_=p.history.at(-1);return x.jsxs(x.Fragment,{children:[x.jsxs("div",{className:"replay-title",children:[x.jsxs("span",{children:[No[s.variant??"seals"]," · ",r]}),s.result&&x.jsxs("b",{children:[Ym(s.result,t),!l&&x.jsxs(x.Fragment,{children:[" · ",s.scores[t]," 比 ",s.scores[Ps(t)]]})]})]}),i?x.jsx(AN,{dice:i,seat:t}):x.jsx("p",{className:"center",children:(s.history[0]?.seat??s.turn)===t?"我方先手":"對手先手"}),x.jsx("div",{className:"replay-board",children:x.jsx(qS,{game:p,mini:!0})}),x.jsxs("div",{className:"replay-controls",children:[x.jsx("button",{"aria-label":"回到開局",disabled:!h,onClick:()=>m(0),children:x.jsx(WE,{})}),x.jsx("button",{"aria-label":"上一步",disabled:!h,onClick:()=>m(h-1),children:x.jsx(iy,{})}),x.jsxs("span",{children:["第 ",h," / ",u," 手"]}),x.jsx("button",{"aria-label":"下一步",disabled:h>=u,onClick:()=>m(h+1),children:x.jsx(af,{})}),x.jsx("button",{"aria-label":"最新一步",disabled:h>=u,onClick:()=>m(u),children:x.jsx(YE,{})})]}),x.jsx("input",{type:"range","aria-label":"棋譜進度",min:0,max:u,value:h,onChange:v=>m(Number(v.target.value)),disabled:!u}),s.result&&u>0&&x.jsx("button",{className:"jump",onClick:()=>m(u),children:d?"跳到決勝手":"跳到最後一手"}),x.jsx("p",{className:"center",children:_?(_.seat===t?"我方":"對手")+" · "+Jy(_):"開局 · 尚未翻棋"}),!l&&[t,Ps(t)].map(v=>x.jsxs("div",{className:"replay-skills",children:[x.jsxs("b",{children:[v===t?"我方":"對手","靈印　",p.scores[v]]}),x.jsxs("span",{children:["已用　",p.used[v].map(g=>wn[g].title).join("、")||"無"]})]},v)),x.jsx(Y1,{game:p,side:"red"}),x.jsx(Y1,{game:p,side:"black"})]})}function ON({net:s,invite:t,initial:i}){const[r,l]=Me.useState(i),[u,d]=eS("nickname",""),[h,m]=Me.useState(t),[p,_]=Me.useState(""),{room:v,connecting:g,send:b,reconnecting:A}=s;async function U(M){try{await navigator.clipboard.writeText(M),_(M)}catch{window.prompt("請複製下方內容",M)}}const S=location.origin+location.pathname+"?room="+v?.code;return location.protocol==="file:"?x.jsxs("div",{className:"center",children:[x.jsx("h3",{children:"目前使用單機版"}),x.jsx("p",{children:"雙人對戰需要同一台遊戲伺服器。若朋友已經開房，請直接開啟對方提供的邀請連結。"}),x.jsx("a",{className:"primary",href:"https://lzxpan.github.io/mistveil-banqi/",children:"前往線上版"})]}):g||A||v?x.jsxs("div",{className:"wait center",children:[x.jsx(iT,{className:"spinner"}),v&&x.jsx("p",{className:"room-variant",children:No[v.variant]}),A||g||!v?x.jsx("h3",{children:A?"正在重新連線":"正在連線"}):x.jsx(wN,{mode:v.mode}),v?.mode==="private"&&x.jsxs(x.Fragment,{children:[x.jsx("p",{children:"分享房號或邀請連結，棋友加入後即可擲骰。"}),x.jsxs("button",{className:"code",onClick:()=>U(v.code),children:[v.code,p===v.code?x.jsx(Oo,{}):x.jsx(QE,{})]}),x.jsx("button",{className:"primary",onClick:()=>U(S),children:p===S?x.jsxs(x.Fragment,{children:[x.jsx(Oo,{}),"已複製連結"]}):x.jsxs(x.Fragment,{children:[x.jsx(nT,{}),"複製邀請連結"]})}),location.hostname.endsWith(".preview.chatgpt.site")&&x.jsx("p",{className:"minor",children:"這是私人預覽，受邀者也需要有此站的存取權。"})]}),x.jsx("button",{className:"secondary",onClick:s.leave,children:v?.mode==="match"?"取消配對":"取消等候"})]}):x.jsxs("div",{className:"lobby",children:[x.jsx(cf,{value:r,change:l}),x.jsxs("label",{children:["你的暱稱",x.jsx("input",{value:u,maxLength:12,placeholder:"棋友（選填）",autoComplete:"nickname",onChange:M=>d(M.target.value)})]}),x.jsxs("button",{className:"primary",onClick:()=>b({type:"match",name:u,variant:r}),children:[x.jsx(Ls,{}),"快速配對"]}),x.jsx("div",{className:"divide",children:"或邀請好友"}),x.jsxs("button",{className:"secondary",onClick:()=>b({type:"create",name:u,variant:r}),children:[x.jsx(sf,{}),"建立好友房"]}),x.jsxs("form",{onSubmit:M=>{M.preventDefault(),b({type:"join",name:u,code:h})},children:[x.jsx("input",{"aria-label":"房號",placeholder:"輸入 6 碼房號",maxLength:6,autoComplete:"off",value:h,onChange:M=>m(M.target.value.toUpperCase().replace(/[^A-Z0-9]/g,""))}),x.jsx("button",{className:h.length===6?"primary":"secondary",disabled:h.length!==6,type:"submit",children:"加入房間"})]}),x.jsxs("p",{className:"center minor",children:["快速配對限相同玩法，加入好友房依房主設定。",x.jsx("br",{}),"首局擲骰定先手，每手 60 秒。"]})]})}const K1={seals:"集齊三枚靈印",blocked:"無棋可走",elimination:"棋子已全數被吃",repetition:"三次重複局面",quiet:"連續 60 手未吃子或翻棋",resign:"認輸",disconnect:"斷線逾時",agreement:"雙方同意和棋",timeout:"行棋逾時"};function Ym(s,t){return s.winner==null?K1[s.reason]:((s.reason==="seals"?s.winner:Ps(s.winner))===t?"我方":"對手")+K1[s.reason]}const Q1={more:"更多",rules:"玩法說明",prefs:"對局設定",lobby:"線上對戰",difficulty:"電腦難度",switch:"切換玩法",history:"對局棋譜",previous:"對局棋譜",skillInfo:"對手棋術",restart:"重新開局",resign:"認輸",leave:"離開房間",end:"對局結束",draw:"對手提和"},PN={easy:"熟悉翻棋與棋術",normal:"兼顧吃子與奪印",hard:"推演印路與反奪，最久約 5 秒"},zN={easy:"熟悉棋子走吃",normal:"判斷交換與子力",hard:"推演交換與殘局，最久約 5 秒"},IN={seals:Zl(0,()=>0).game,classic:Zl(0,()=>0,"classic").game};function Yu({until:s,offset:t}){const i=()=>Math.max(0,Math.ceil((s-(Date.now()+t))/1e3)),[r,l]=Me.useState(i);return Me.useEffect(()=>{l(i());const u=window.setInterval(()=>l(i()),250);return()=>window.clearInterval(u)},[s,t]),x.jsxs("span",{className:"clock"+(r<=10?" urgent":""),children:[x.jsx(KE,{}),r,"s"]})}const BN=Array.from({length:35},(s,t)=>({left:t*71.35%100+"%",top:92-t*23.46%69+"%",animationDelay:-t*.87+"s",animationDuration:5+t%6+"s"}));function FN(){const s=new URLSearchParams(location.search).get("room")?.trim().toUpperCase().slice(0,6)??"",[t,i]=Me.useState(""),r=Me.useRef(0),l=Me.useCallback(F=>{i(F),clearTimeout(r.current),r.current=window.setTimeout(()=>i(""),2500)},[]),u=qT(l),{room:d,send:h,leave:m,reconnecting:p,connecting:_,clockOffset:v}=u,[g,b]=Me.useState(()=>!s&&!_&&!sS("entered")),[A,U]=eS("preferences",Vp),S=Me.useMemo(()=>({...Vp,...A,voice:A.voiceConfigured?A.voice:Vp.voice,voiceConfigured:!0}),[A]);Me.useEffect(()=>{A.voiceConfigured||U(S)},[A.voiceConfigured,S,U]);const[M,P]=Me.useState(null),[z,R]=Me.useState("double"),[L,w]=Me.useState(s||_?"lobby":null),[O,E]=Me.useState(null),[C,G]=Me.useState(null),[B,k]=Me.useState(null),q=!!d?.game,ce=!!d&&d.round>0,Q=ce&&!q&&!!d?.dice,j=ce&&!q&&!Q,W=q||Q,[ae,ge]=Me.useState(!1),[re,Se]=Me.useState(0),Te=d?.chat?.at(-1)?.id??0,nt=d?.chat?.filter(F=>F.seat!==d.seat&&F.id>re).length??0,H=x.jsx(NN,{unread:nt,open:()=>ge(!0)});Me.useEffect(()=>{ge(!1),Se(0)},[d?.code,d?.round]),Me.useEffect(()=>{ae&&Se(Te)},[ae,Te]);const fe=g&&!ce;Me.useEffect(()=>{fe||tm("entered"),ce&&b(!1)},[fe,ce]);const X=wT(!fe&&!d&&!L&&!_),{level:pe,nextLevel:xe,recordOnline:Oe}=X,He=!X.game.result&&(!X.opening||!!X.dice?.rolls[0]),Ae=!X.practice&&(!X.opening||!!X.dice?.rolls[0]),Xe=Ae?xe:pe,ft=X.conflict&&!d&&!_&&L!=="lobby",Mt=X.ready&&!X.busy&&!X.conflict,et=W?d.seat:0,at=Ps(et),ot=(ce?d.variant:X.game.variant)??"seals",st=ot==="classic";Me.useEffect(()=>{document.title=fe?"霧隱暗棋 · Mistveil Banqi":"霧隱暗棋 · "+No[ot]},[ot,fe]);const mt=ce?d.game??IN[ot]:X.game,jt=ce?d.dice:X.dice,ct=Q||!ce&&X.opening,{board:Ft,history:K,sides:nn,scores:Tt,result:I}=mt,T=W?d.code+"/"+d.round+"/"+et:String(X.id),se=!ce&&!d&&!_&&!fe&&!ft&&X.ready,oe=t2(T,mt,ct,se&&(!L||L==="end"),S),me=!ce&&!ct&&!I&&pe==="hard"&&mt.turn===1,Ce=Me.useRef({id:T,length:K.length}),Pe=!W&&Ce.current.id!==T,ve=!st&&!ct&&!I&&Tt[at]===Qm-1,_e=ve&&M!=null,Ue=Me.useMemo(()=>_e?CT(mt,at):[],[_e,mt,at]),Qe=st?"seals":"classic",Ie=!q||!I?null:I.winner==null?"draw":I.winner===et?"win":"lose";Me.useEffect(()=>{Ie&&X.ready&&Oe(T,Ie,ot)},[Ie,X.ready,Oe,T,ot]);const De=!ct&&!j&&!I&&mt.turn===et&&!p&&(q||Mt),Ge=d?.players[at],lt=d?.players[et],it=K.at(-1),$=I?I.winner==null?"和棋":I.winner===et?"你贏了":"惜敗":"",we=()=>{E(null),G(null),k(null)},ye=()=>{L==="lobby"&&(d?.game||m(),s&&window.history.replaceState(null,"",location.pathname)),L==="draw"&&h({type:"decline"}),w(null),i("")};Me.useEffect(()=>(document.addEventListener("pointerdown",Su),document.addEventListener("keydown",Su),()=>{document.removeEventListener("pointerdown",Su),document.removeEventListener("keydown",Su)}),[]),Me.useEffect(()=>{kT(S.sound,S.music,S.track,S.sfxLevel,S.musicLevel)},[S]),Me.useEffect(()=>{const F=Z=>{Z.defaultPrevented||Z.key!=="Escape"||L||ae||(_e?P(null):we())};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[L,ae,_e]),Me.useEffect(()=>{ge(!1),j?(w("lobby"),s&&window.history.replaceState(null,"",location.pathname)):W?(w(null),s&&window.history.replaceState(null,"",location.pathname),q&&!K.length&&Yn("start")):Pe&&L!=="lobby"&&w(null)},[q,T,j,W]);const ze=Me.useRef(ct);Me.useEffect(()=>{ze.current&&!ct&&!d&&!K.length&&X.dice&&Yn("start"),ze.current=ct},[ct,d,K.length,X.dice]),Me.useEffect(()=>{d?.drawOffer===at&&q?(ge(!1),w("draw")):w(F=>F==="draw"?null:F)},[d?.drawOffer,at,q]),Me.useEffect(()=>{we(),P(null);let F;if(it&&T===Ce.current.id&&K.length>Ce.current.length){const Z=it.action;Yn(it.claimed!=null?"seal":Z.type==="flip"?it.secondPiece?"double":"flip":Z.skill??(it.captured?"capture":"move"));const ie=AT(mt,et);ie.length&&l(ie.map(Zn).join("、")+" 已翻開，尚未奪印。要從別格走入"),ve&&it.seat===at&&it.claimed!=null?F=window.setTimeout(()=>Yn("threat"),340):q&&it.seat===at&&!I&&(F=window.setTimeout(()=>Yn("turn"),320))}return Ce.current={id:T,length:K.length},()=>window.clearTimeout(F)},[T,K.length]);const Ve=!!I,Re=Me.useRef(null),Ze=!q&&(fe||_||!!d||L==="lobby");Me.useEffect(()=>{if(!I||Pe||Ze||Re.current===T)return;Re.current=T,we();const F=window.setTimeout(()=>{ge(!1),w("end"),Yn(I.winner==null?"draw":I.winner===et?"win":"lose")},S.motion?650:60);return()=>window.clearTimeout(F)},[T,Ve,Ze,q]);const Fe=(F,Z)=>Z==="double"?Ft.flatMap((ie,Le)=>ie==="hidden"&&Le!==F?[Le]:[]):Z?e0(mt,F,Z):$m(Ft,F);function Pt(F){return F==="double"?Ft.flatMap((Z,ie)=>Z==="hidden"?[ie]:[]):Ft.flatMap((Z,ie)=>Fe(ie,F).length?[ie]:[])}const vt=O!=null?Fe(O,C):[],Kn=C&&O==null?Pt(C):[];function Qn(F){if(!De||st)return;if(C===F){we();return}if(!nn[et]){l("先翻開一枚暗棋定色，下一手即可施術");return}const Z=Pt(F);if(Z.length<(F==="double"?2:1)){l(F==="double"?"需要兩枚尚未翻開的暗子":F==="swap"?"需要己方明子與一枚暗子":"目前沒有可斜走的己方棋子");return}const ie=F!=="double"&&O!=null&&zn(Ft[O])?O:null;ie!=null&&!Z.includes(ie)?(l(Zn(ie)+" 無法使用"+wn[F].title+"，請改選亮起的明子"),E(null)):(i(""),E(ie)),k(null),G(F),Yn("select")}function Is(F){we(),i(""),q?h({type:"play",action:F,round:d.round,ply:K.length}):X.play(F)}function Ya(F){if(!De)return;const Z=Ft[F];if(i(""),O===F){E(null);return}if(O!=null&&vt.includes(F))Is(C==="double"?{type:"flip",at:O,second:F}:{type:"move",from:O,to:F,...C?{skill:C}:{}});else if(C==="double"&&Z==="hidden")E(F),Yn("select");else if(C!=="double"&&zn(Z)&&Z.side===nn[et]){if(C&&!Fe(F,C).length){l("這枚棋子目前無法使用"+wn[C].title);return}E(F),Yn("select")}else!C&&Z==="hidden"&&O==null?Is({type:"flip",at:F}):C?l(C==="double"?"請選擇暗子":O==null?"請選擇亮起的己方明子":C==="swap"?"請選擇要交換的暗子":"請選擇斜向落點"):O!=null?(E(null),Z==="hidden"?l("已取消選子，再點暗子即可翻開"):Z&&l("這一步無法吃子")):Z&&l("請選擇己方明子或翻開暗子")}const Sa=I?$:p?"重新連線中":ct?"擲骰定先手":C?wn[C].title:De?"你的回合":q?"對手回合":me?"玄機子沉思中…":"電腦思考中";function ea(){return I?Ym(I,et):p?"正在恢復棋局…":ct?"各擲兩顆骰子，總點數高者先手":C==="double"?O==null?"選擇第一枚暗子":"再選一枚暗子，同時翻開":C?O==null?"請選擇己方明子":"已選 "+Zn(O)+(C==="swap"?"，請選暗子換位":"，請選斜向落點"):O!=null?vt.length?"選擇落點，或再點一次取消":st?"無法直接移動，請重新選子":"無法直接移動，可施術或重新選子":B&&De?wn[B].title+" · "+wn[B].sub+"，每局限用一次":it?it.seat!==et||!De?(it.seat===et?"我方":"對手")+" · "+Jy(it):"選擇己方明子，或翻開暗棋":De?"翻開任一枚暗棋，決定陣營":"等待對手翻棋定色"}function xi(F){const Z=et===F,ie=W?d.players[F].name:Z?X.practice?"你 · 練習":"你":"玄機子",Le=nn[F],je=!Z&&!ce&&S.dialogue;return x.jsxs("div",{className:"player"+(Z?" self":"")+(mt.turn===F&&!I&&!ct?" active":""),children:[je?x.jsxs("button",{className:"portrait sage"+(me?" thinking":""),"aria-label":"與玄機子交談",title:"與玄機子交談",onClick:oe.choose,children:[x.jsx("i",{}),x.jsx(_f,{"aria-hidden":"true"})]}):x.jsx("span",{className:"portrait",children:x.jsx("i",{})}),x.jsxs("div",{className:"identity",children:[x.jsxs("div",{className:"who",children:[x.jsx("strong",{title:ie,children:je?x.jsx("button",{className:"sage-name",onClick:oe.choose,children:ie}):ie}),!Z&&!W&&x.jsxs("button",{className:"level","aria-label":"電腦難度 "+pa[pe],onClick:()=>w("difficulty"),children:[pa[pe],x.jsx(Px,{})]}),Le?x.jsx("span",{className:"camp "+Le,children:Le==="red"?"紅方":"黑方"}):!ct&&mt.turn===F&&x.jsx("span",{className:"camp",children:"先手"})]}),st?x.jsx("span",{className:"material",children:Le?"餘子 "+(16-K.filter(Ne=>Ne.captured?.side===Le).length):"尚未定色"}):x.jsxs("button",{className:"scores",onClick:()=>w("rules"),"aria-label":"靈印 "+Tt[F]+" / 3，查看規則",children:["靈印",x.jsx("span",{children:[0,1,2].map(Ne=>x.jsx(Yl,{lit:Ne<Tt[F]},Ne))})]}),!Z&&!ct&&!st&&x.jsx("div",{className:"rival-skills",role:"group","aria-label":"對手棋術",children:Zp.map(Ne=>{const qe=mt.used[at].includes(Ne),Ke="對手"+wn[Ne].title+(qe?"，已用":"，未用");return x.jsxs("button",{"data-skill":Ne,className:qe?"spent":"","aria-label":Ke+"，查看說明",title:Ke+" · "+wn[Ne].info,onClick:()=>{R(Ne),w("skillInfo")},children:[x.jsx(nf,{skill:Ne}),x.jsx("span",{children:wn[Ne].title}),qe&&x.jsx("small",{children:"已用"})]},Ne)})})]})]})}function Oi(F){fe&&Vn(),we(),w(null),i(""),F?X.keepPractice():X.loadLatest()}function Pi(F){if(!(ce||!Mt||F===ot)){if(!I&&(!ct||jt?.rolls[0])){w("switch");return}we(),X.restart(F),w(null)}}function Vn(){tm("entered"),b(!1),w(null),i("")}function Bs(){if(He){w("restart");return}X.game.result&&X.restart(),Vn()}function Za(){we(),P(null),w(null),b(!0),i("");try{sessionStorage.removeItem("mist-entered")}catch{}}function Ma(){we(),q?h({type:"rematch"}):(X.restart(),Vn())}function Jn(){if(q&&!I){w("leave");return}m(),w(null)}function Fs(){m(),w("lobby")}function ba(){m(),w("lobby"),h({type:"match",name:$y("nickname",""),variant:ot})}function Hs(){if(L==="restart")return Ma();L==="leave"&&(q&&!I&&Oe(T,"lose",ot),m()),L==="resign"&&(q?h({type:"resign"}):X.resign()),L==="draw"&&h({type:"accept"}),w(null)}const Ka=x.jsxs(x.Fragment,{children:[ct&&!ce&&X.previous&&x.jsxs("button",{onClick:()=>w("previous"),children:[x.jsx(Ix,{}),"上一局棋譜"]}),!ct&&x.jsxs("button",{onClick:()=>w("history"),children:[x.jsx(Ix,{}),"棋譜"]}),Q?x.jsxs("button",{"aria-label":"離開並回大廳",onClick:Fs,children:[x.jsx(zx,{}),"離房"]}):q?x.jsxs("button",{onClick:Jn,children:[x.jsx(zx,{}),"離房"]}):!ct&&x.jsxs("button",{onClick:()=>w("restart"),children:[x.jsx(wy,{}),"重開"]})]}),Qa=ct?null:I?x.jsxs("button",{className:"again",onClick:()=>w("end"),children:[x.jsx(Ls,{}),q&&Ge?.rematch?"再戰邀請":"對局結果"]}):x.jsxs(x.Fragment,{children:[q?x.jsxs("button",{disabled:d.drawOffer!=null,onClick:()=>{w(null),h({type:"draw"})},children:[x.jsx(eT,{}),d.drawOffer===et?"已提和":"提和"]}):x.jsxs("button",{disabled:!Mt||!K.some(F=>F.seat===0),onClick:()=>{oe.close(),X.undo(),we(),w(null),Yn("select")},children:[x.jsx(fT,{}),"悔棋"]}),x.jsxs("button",{onClick:()=>w("resign"),children:[x.jsx($E,{}),"認輸"]})]}),Ja=()=>U({...S,music:!S.music}),Gs=x.jsxs(x.Fragment,{children:[x.jsxs("button",{onClick:()=>w("rules"),"aria-label":"玩法說明",children:[x.jsx($1,{}),x.jsx("span",{children:"玩法說明"})]}),x.jsx("i",{}),x.jsxs("button",{className:"icon music-switch","aria-pressed":S.music,"aria-label":S.music?"關閉配樂":"開啟配樂",title:S.music?"關閉配樂":"開啟配樂",onClick:Ja,children:[S.music?x.jsx(Py,{}):x.jsx(hy,{}),x.jsx("span",{children:S.music?"關閉配樂":"開啟配樂"})]}),x.jsxs("button",{className:"icon","aria-label":S.sound?"關閉音效":"開啟音效",onClick:()=>U({...S,sound:!S.sound}),children:[S.sound?x.jsx(Km,{}):x.jsx(dT,{}),x.jsx("span",{children:S.sound?"關閉音效":"開啟音效"})]}),x.jsxs("button",{className:"icon","aria-label":"對局設定",onClick:()=>w("prefs"),children:[x.jsx(Ly,{}),x.jsx("span",{children:"對局設定"})]})]}),Vs=!ce&&(X.practice||X.legacy||Ae&&pe!==xe),D=Vs&&x.jsx("div",{className:"goal local-note",role:"status",children:X.practice?x.jsxs(x.Fragment,{children:[x.jsx("b",{children:"練習局 · 僅本分頁，不計戰績"}),x.jsx("button",{className:"level",disabled:X.busy,onClick:()=>Oi(!1),children:"返回正式對局"})]}):x.jsxs(x.Fragment,{children:[X.legacy&&x.jsx("span",{children:"舊版對局 · 未分級"}),"本局 ",pa[pe],x.jsxs("b",{children:["下局 ",pa[xe]]})]})});function J(){switch(L){case"more":return x.jsxs(x.Fragment,{children:[D,W&&x.jsxs("p",{className:"center",children:[d.mode==="private"?"房號 "+d.code:"快速配對"," · 第 ",d.round," 局",d.deadline&&x.jsxs(x.Fragment,{children:["　",x.jsx(Yu,{until:d.deadline,offset:v})]})]}),x.jsxs("div",{className:"more-list",children:[!W&&x.jsxs(x.Fragment,{children:[x.jsxs("button",{onClick:()=>w("difficulty"),children:[x.jsx(Ls,{}),"電腦對戰"]}),x.jsxs("button",{onClick:()=>w("lobby"),children:[x.jsx(sf,{}),"線上對戰"]})]}),Ka,Qa,Gs,!W&&x.jsxs("button",{onClick:Za,children:[x.jsx(tT,{}),"回到封面"]})]})]});case"lobby":return j&&d?x.jsx(CN,{net:{...u,room:d},chat:H,exit:m},d.code+d.round):x.jsx(ON,{net:u,invite:s,initial:ot});case"rules":return x.jsx(UN,{variant:ot});case"prefs":return x.jsx(LN,{prefs:S,update:U,stats:X.stats,classicStats:X.classicStats,variant:ot,online:!!d||_});case"skillInfo":return x.jsxs("div",{className:"skill-help",children:[x.jsx(nf,{skill:z}),x.jsxs("div",{children:[x.jsxs("b",{children:[wn[z].title," · ",mt.used[at].includes(z)?"已用":"未用"]}),x.jsx("p",{children:wn[z].info}),"每局限用一次。"]})]});case"history":case"previous":{const F=X.previous?.id!==T?X.previous:null,Z=L==="previous"?F:null;return x.jsxs(x.Fragment,{children:[F&&x.jsxs("div",{className:"tabs",children:[x.jsx("button",{"aria-pressed":!Z,disabled:ct,onClick:()=>w("history"),children:"本局"}),x.jsx("button",{"aria-pressed":!!Z,onClick:()=>w("previous"),children:"上一局"})]}),Z?x.jsx(Z1,{game:Z.game,dice:Z.dice,seat:0,label:"電腦對戰 · "+(Z.level?pa[Z.level]:"未分級")},"prev-"+Z.id):x.jsx(Z1,{game:mt,dice:jt,seat:et,label:q?"線上對戰":(X.practice?"練習局":"電腦對戰")+" · "+(X.legacy?"未分級":pa[pe])},T)]})}case"switch":return x.jsxs(x.Fragment,{children:[x.jsxs("p",{className:"center",children:["切換至",No[Qe],"會結束目前進度，重新擲骰開局。未完成的對局不計戰績。"]}),x.jsxs("div",{className:"buttons",children:[x.jsx("button",{className:"secondary",onClick:ye,children:"取消"}),x.jsx("button",{className:"primary",disabled:!Mt,onClick:()=>{we(),X.restart(Qe),ye()},children:"確認切換"})]})]});case"difficulty":return x.jsxs(x.Fragment,{children:[x.jsx(cf,{value:ot,change:Pi,disabled:!Mt}),x.jsx("p",{className:"center",children:X.practice?"練習局可隨時調整，立即生效，不計戰績。":Ae?"本局為"+pa[pe]+"，調整難度將於下局生效。":"第一次擲骰後鎖定本局難度，同點重擲也不變。"}),Object.keys(pa).map(F=>x.jsxs("button",{className:"option","aria-pressed":F===Xe,disabled:!Mt,onClick:()=>{X.setLevel(F),ye()},children:[x.jsx("b",{children:pa[F]}),x.jsx("span",{children:(st?zN:PN)[F]}),Xe===F&&x.jsx(Oo,{})]},F))]});case"end":return I&&x.jsxs("div",{className:"center",children:[x.jsxs("p",{children:[Ym(I,et)," · 共 ",K.length," 手"]}),!q&&oe.latest&&["win","lose","draw"].includes(oe.latest.cue)&&x.jsxs("blockquote",{className:"parting",children:["玄機子「",i0(oe.latest),"」"]}),st?x.jsxs("h3",{children:["經典暗棋 · 我方吃子 ",K.filter(F=>F.captured&&F.seat===et).length," 枚"]}):x.jsxs("h3",{children:["我方 ",Tt[et],"　",x.jsx(Yl,{lit:!0}),"　",Tt[at]," 對手"]}),q&&x.jsx("p",{children:Ge?.left?"對手已離開房間":lt?.rematch?"等待對手同意再戰":Ge?.rematch?"對手邀你再戰一局":"再戰將重新選擇先後手"}),x.jsxs("button",{className:"primary",onClick:Ma,disabled:Ge?.left||lt?.rematch,children:[x.jsx(Ls,{}),"再戰一局"]}),q&&x.jsxs("div",{className:"buttons",children:[H,d?.mode==="match"&&x.jsx("button",{className:"secondary",onClick:ba,children:"重新配對"})]}),x.jsxs("div",{className:"buttons",children:[x.jsx("button",{className:"secondary",onClick:()=>w("history"),children:"回看棋譜"}),x.jsx("button",{className:"secondary",onClick:q?Jn:ye,children:q?"離開房間":"查看盤面"})]})]});case"draw":case"resign":case"leave":case"restart":return x.jsxs(x.Fragment,{children:[x.jsx("p",{className:"center",children:L==="draw"?"對手提議本局以和棋結束。":L==="leave"?"現在離房將視為認輸，確定離開？":L==="resign"?!q&&X.practice?"確定結束本局練習？":"認輸會計入戰績，確定結束本局？":"將重新洗棋，現在的進度會被取代。"}),x.jsxs("div",{className:"buttons",children:[x.jsx("button",{className:"secondary",onClick:ye,children:L==="draw"?"繼續對局":"取消"}),x.jsx("button",{className:"primary",onClick:Hs,children:L==="draw"?"同意和棋":"確認"+Q1[L]})]})]})}}return!X.ready&&!ce?x.jsx("main",{role:"status",children:"讀取棋局中…"}):x.jsxs("div",{className:"app"+(S.motion?"":" still")+(fe?" at-home":""),children:[fe?x.jsx(WT,{music:S.music,ready:Mt,resume:He,enter:Vn,start:Bs,online:()=>w("lobby"),rules:()=>w("rules"),settings:()=>w("prefs"),toggleMusic:Ja}):x.jsxs(x.Fragment,{children:[x.jsx("div",{className:"landscape","aria-hidden":"true",children:S.motion&&BN.map((F,Z)=>x.jsx("i",{style:F},Z))}),x.jsxs("header",{children:[x.jsx("h1",{children:W?x.jsx(nm,{}):x.jsx("button",{"aria-label":"回到封面",onClick:Za,children:x.jsx(nm,{})})}),x.jsxs("nav",{"aria-label":"對戰模式",children:[x.jsxs("button",{"aria-pressed":!W&&L!=="lobby",onClick:W?Jn:()=>w("difficulty"),children:[x.jsx(Ls,{}),"電腦對戰"]}),x.jsxs("button",{"aria-pressed":W||L==="lobby",onClick:Q?Fs:()=>w(q?I?"end":"leave":"lobby"),children:[x.jsx(sf,{}),"線上對戰"]})]}),x.jsx("div",{className:"tools",children:Gs})]}),x.jsxs("main",{className:"match",children:[x.jsx(YT,{more:()=>w("more"),notify:l}),x.jsxs("section",{className:"table","data-variant":ot,"data-opening":ct,children:[x.jsxs("div",{className:"top row",children:[xi(at),x.jsxs("div",{className:"status",role:"status",children:[x.jsxs("div",{className:"turn",children:[x.jsx("span",{}),Sa,x.jsx("span",{})]}),x.jsx("div",{className:"prompt",children:ea()}),!L&&oe.strip,ve&&x.jsxs("button",{className:"threat","aria-expanded":_e,"aria-controls":_e?"threat-list":void 0,onClick:()=>{P(_e?null:-1),Yn("preview")},children:["對手已有兩枚靈印，再奪一印即勝",x.jsx(Px,{"aria-hidden":"true"})]})]}),x.jsx("div",{className:"actions",children:Ka})]}),_e&&x.jsx(jT,{game:mt,lines:Ue,selected:Ue[M],choose:F=>P(Ue.indexOf(F))}),x.jsx(qS,{game:mt,quality:S.quality,motion:S.motion,threat:_e?Ue[M]:void 0,onPreview:()=>P(null),chosen:O,options:S.hints||C?vt:[],sources:Kn,onCell:De?F=>{oe.hide(),Ya(F)}:void 0,children:ct&&jt&&x.jsx(RN,{dice:jt,seat:et,online:Q,motion:S.motion,offset:Q?v:0,blocked:Q&&(p||!Ge?.online),roll:F=>Q?h({type:"roll",round:d.round,attempt:F}):X.roll()},T)},T),x.jsxs("div",{className:"bottom row",children:[xi(et),ct?x.jsx("div",{className:"spells variant-bar",children:ce||jt?.rolls[0]?x.jsx("b",{children:No[ot]}):x.jsx(cf,{value:ot,change:Pi,disabled:!Mt})}):st?x.jsxs("div",{className:"spells classic-strip",children:[x.jsx("b",{children:"經典暗棋"}),x.jsxs("span",{children:["第 ",K.length+(I?0:1)," 手"]})]}):x.jsx("div",{className:"spells",children:Zp.map(F=>{const Z=mt.used[et].includes(F);return x.jsxs("button",{className:"spell "+F,onClick:()=>{oe.hide(),Qn(F)},"aria-pressed":F===C,disabled:Z||!De,onPointerEnter:()=>k(F),onPointerLeave:()=>k(null),children:[x.jsx(nf,{skill:F}),x.jsxs("span",{children:[x.jsx("b",{children:wn[F].title}),x.jsx("small",{children:Z?"已施展":C===F?"點擊取消":wn[F].sub})]})]},F)})}),x.jsx("div",{className:"actions",children:Qa})]})]}),W&&x.jsxs("div",{className:"network",children:[x.jsxs("span",{children:[d.mode==="private"?"房號 "+d.code:"快速配對"," · 第 ",d.round," 局"]}),d.deadline&&x.jsx(Yu,{until:d.deadline,offset:v}),Ge?.reconnectUntil?x.jsxs("span",{className:"reconnect",children:["對手斷線 ",x.jsx(Yu,{until:Ge.reconnectUntil,offset:v})]}):Q&&x.jsx("span",{children:"擲骰期間不計時"}),!L&&H]}),Vs?L!=="more"&&D:x.jsxs("button",{className:"goal",onClick:()=>w("rules"),children:[st?x.jsxs("span",{children:["首翻定色，",x.jsx("b",{children:"吃光敵棋"})," 或讓對方無棋可走即勝"]}):x.jsxs(x.Fragment,{children:[x.jsx(Yl,{lit:!0}),x.jsxs("span",{children:["走入亮格奪印，集滿 ",x.jsx("b",{children:"3 枚靈印"})," 或吃光敵棋即勝"]})]}),x.jsx(ZE,{})]}),X.warning&&x.jsx("div",{className:"save-warning",role:"alert",children:X.warning}),x.jsx(ZT,{})]})]}),ft?x.jsxs(Gp,{title:"其他分頁已更新棋局",notice:X.warning,children:[x.jsx("p",{children:"本頁已暫停。你可以載入最新的正式對局，或在這個分頁繼續練習。練習局不計戰績，也不會覆蓋正式進度或上一局棋譜。"}),x.jsxs("div",{className:"buttons",children:[x.jsx("button",{className:"primary",disabled:X.busy,onClick:()=>Oi(!1),children:"載入最新進度"}),x.jsx("button",{className:"secondary",disabled:X.busy,onClick:()=>Oi(!0),children:"保留本頁練習"})]})]},"conflict"):L&&x.jsx(Gp,{title:j?"決定先手":L==="end"?$:Q1[L],close:ye,wide:L==="history"||L==="previous"||L==="rules",notice:ae?"":t,children:J()}),ae&&ce&&d&&x.jsx(Gp,{title:"與對手聊天",close:()=>ge(!1),notice:t,children:x.jsx(DN,{net:{...u,room:d},timer:d.deadline&&x.jsx(Yu,{until:d.deadline,offset:v})})}),!!t&&!L&&!ae&&x.jsx("div",{className:"toast",role:"status",children:t})]})}zE.createRoot(document.getElementById("root")).render(x.jsx(FN,{}));
