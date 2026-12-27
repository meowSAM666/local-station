var Up=Object.defineProperty;var Fp=(i,e)=>{for(var t in e)Up(i,t,{get:e[t],enumerable:!0})};var Lu=0,Eh=1,Nu=2;var ks=1,Uu=2,Nr=3,ki=0,En=1,xt=2,Bs=0,Ur=1,Za=2,Ah=3,Rh=4,Fu=5;var zs=100,Ou=101,ku=102,Bu=103,zu=104,Gu=200,Vu=201,Hu=202,Wu=203,Ch=204,Ih=205,Xu=206,qu=207,Yu=208,Zu=209,Ju=210,$u=211,ju=212,Ku=213,Qu=214,Jo=0,_r=1,$o=2,yr=3,jo=4,Ko=5,Qo=6,el=7,Ph=0,ef=1,tf=2,vi=0,Dh=1,Lh=2,Nh=3,Uh=4,Fh=5,Oh=6,kh=7,ph="attached",nf="detached",Bh=300,Gs=301,Fr=302,El=303,Al=304,ds=1e3,Li=1001,tl=1002,Mn=1003,sf=1004;var Ja=1005;var Kn=1006,Rl=1007;var es=1008;var Yn=1009,zh=1010,Gh=1011,Or=1012,Cl=1013,si=1014,mi=1015,ei=1016,Il=1017,Pl=1018,Vs=1020,Vh=35902,Hh=35899,Wh=1021,Xh=1022,Mi=1023,Qi=1026,ts=1027,Dl=1028,Ll=1029,xs=1030,Nl=1031;var Ul=1033,$a=33776,ja=33777,Ka=33778,Qa=33779,Fl=35840,Ol=35841,kl=35842,Bl=35843,zl=36196,Gl=37492,Vl=37496,Hl=37488,Wl=37489,eo=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,jl=37813,Kl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,to=36285,dc=36286;var ma=2300,nl=2301,Yo=2302,mh=2303,gh=2400,xh=2401,_h=2402;var rf=3200,qh=3201;var uc=0,af=1,ns="",vn="srgb",Is="srgb-linear",ga="linear",Ht="srgb";var Zo=7680;var of=519,lf=512,cf=513,hf=514,Yh=515,df=516,uf=517,Zh=518,Jh=519,$h=35044;var jh="300 es",_i=2e3,vr=2001;function Op(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){let i=xa("canvas");return i.style.display="block",i}var Yd={},Mr=null;function _a(...i){let e="THREE."+i.shift();Mr?Mr("log",e,...i):console.log(e,...i)}function pf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=pf(i);let e="THREE."+i.shift();if(Mr)Mr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=pf(i);let e="THREE."+i.shift();if(Mr)Mr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cs(...i){let e=i.join(" ");e in Yd||(Yd[e]=!0,it(...i))}function mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gf={[Jo]:Jo,[$o]:Qo,[jo]:jo,[yr]:Ko,[_r]:_r,[Qo]:$o,[el]:el,[Ko]:yr},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,da=Math.PI/180,br=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function Bp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zp(i,e,t){return i!==e?(t-i)/(e-i):0}function ua(i,e,t){return(1-t)*i+t*e}function Gp(i,e,t,n){return ua(i,e,1-Math.exp(-t*n))}function Vp(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function Hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qp(i,e){return i+Math.random()*(e-i)}function Yp(i){return i*(.5-Math.random())}function Zp(i){i!==void 0&&(Zd=i);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jp(i){return i*da}function $p(i){return i*br}function jp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(i,e){if(e.constructor===Float32Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function td(i,e){if(e.constructor===Float32Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var no={DEG2RAD:da,RAD2DEG:br,generateUUID:Bi,clamp:Mt,euclideanModulo:Kh,mapLinear:Bp,inverseLerp:zp,lerp:ua,damp:Gp,pingpong:Vp,smoothstep:Hp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:Zp,degToRad:Jp,radToDeg:$p,isPowerOfTwo:jp,ceilPowerOfTwo:Kp,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:Qp,normalize:td,denormalize:ed},de=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),x=Math.sin(v);g=Math.sin(g*v)/x,o=Math.sin(o*v)/x,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new U,Jd=new Sn,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],x=s[4],y=s[7],S=s[2],b=s[5],M=s[8];return r[0]=a*_+o*v+l*S,r[3]=a*m+o*x+l*b,r[6]=a*g+o*y+l*M,r[1]=c*_+h*v+u*S,r[4]=c*m+h*x+u*b,r[7]=c*g+h*y+u*M,r[2]=d*_+f*v+p*S,r[5]=d*m+f*x+p*b,r[8]=d*g+f*y+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new mt,$d=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ht&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ht&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:$d,fromXYZ:jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:$d,fromXYZ:jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var At=e0();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=xa("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var n0=0,Xc=new U,On=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Kn,a=es,o=Mi,l=Yn,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Bi(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Bh;On.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(f+1)/2,S=(g+1)/2,b=(h+d)/4,M=(u+_)/4,w=(p+m)/4;return x>y&&x>S?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=M/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends On{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),a=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i0,e,s0)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),as.crossVectors(n,di),as.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),as.crossVectors(n,di)),as.normalize(),vo.crossVectors(di,as),s[0]=as.x,s[4]=vo.x,s[8]=di.x,s[1]=as.y,s[5]=vo.y,s[9]=di.y,s[2]=as.z,s[6]=vo.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],x=n[7],y=n[11],S=n[15],b=s[0],M=s[4],w=s[8],R=s[12],C=s[1],P=s[5],z=s[9],Y=s[13],L=s[2],W=s[6],Z=s[10],G=s[14],fe=s[3],$=s[7],le=s[11],ue=s[15];return r[0]=a*b+o*C+l*L+c*fe,r[4]=a*M+o*P+l*W+c*$,r[8]=a*w+o*z+l*Z+c*le,r[12]=a*R+o*Y+l*G+c*ue,r[1]=h*b+u*C+d*L+f*fe,r[5]=h*M+u*P+d*W+f*$,r[9]=h*w+u*z+d*Z+f*le,r[13]=h*R+u*Y+d*G+f*ue,r[2]=p*b+_*C+m*L+g*fe,r[6]=p*M+_*P+m*W+g*$,r[10]=p*w+_*z+m*Z+g*le,r[14]=p*R+_*Y+m*G+g*ue,r[3]=v*b+x*C+y*L+S*fe,r[7]=v*M+x*P+y*W+S*$,r[11]=v*w+x*z+y*Z+S*le,r[15]=v*R+x*Y+y*G+S*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*f-c*d,x=o*f-c*u,y=o*d-l*u,S=a*f-c*h,b=a*d-l*h,M=a*u-o*h;return t*(_*v-m*x+g*y)-n*(p*v-m*S+g*b)+s*(p*x-_*S+g*M)-r*(p*y-_*b+m*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*o-n*a,x=t*l-s*a,y=t*c-r*a,S=n*l-s*o,b=n*c-r*o,M=s*c-r*l,w=h*_-u*p,R=h*m-d*p,C=h*g-f*p,P=u*m-d*_,z=u*g-f*_,Y=d*g-f*m,L=v*Y-x*z+y*P+S*C-b*R+M*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return e[0]=(o*Y-l*z+c*P)*W,e[1]=(s*z-n*Y-r*P)*W,e[2]=(_*M-m*b+g*S)*W,e[3]=(d*b-u*M-f*S)*W,e[4]=(l*C-a*Y-c*R)*W,e[5]=(t*Y-s*C+r*R)*W,e[6]=(m*y-p*M-g*x)*W,e[7]=(h*M-d*y+f*x)*W,e[8]=(a*z-o*C+c*w)*W,e[9]=(n*C-t*z-r*w)*W,e[10]=(p*b-_*y+g*v)*W,e[11]=(u*y-h*b-f*v)*W,e[12]=(o*R-a*P-l*w)*W,e[13]=(t*P-n*R+s*w)*W,e[14]=(_*x-p*S-m*v)*W,e[15]=(h*S-u*x+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,g=o*u,v=l*c,x=l*h,y=l*u,S=n.x,b=n.y,M=n.z;return s[0]=(1-(_+g))*S,s[1]=(f+y)*S,s[2]=(p-x)*S,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+x)*M,s[9]=(m-v)*M,s[10]=(1-(d+_))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/o,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===_i)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===_i)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===vr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new U,Si=new ut,i0=new U(0,0,0),s0=new U(1,1,1),as=new U,vo=new U,di=new U,Kd=new ut,Qd=new Sn,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r0=0,eu=new U,tr=new Sn,qi=new ut,Mo=new U,ea=new U,a0=new U,o0=new Sn,tu=new U(1,0,0),nu=new U(0,1,0),iu=new U(0,0,1),su={type:"added"},l0={type:"removed"},nr={type:"childadded",child:null},qc={type:"childremoved",child:null},Ut=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Ai,n=new Sn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new mt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ea,Mo,this.up):qi.lookAt(Mo,ea,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(qi),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),nr.child=e,this.dispatchEvent(nr),nr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l0),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,o0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new U(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var K=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Kh(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yc(a,r,e+1/3),this.g=Yc(a,r,e),this.b=Yc(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return At.workingToColorSpace(Wn.copy(this),e),Math.round(Mt(Wn.r*255,0,255))*65536+Math.round(Mt(Wn.g*255,0,255))*256+Math.round(Mt(Wn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=vn){At.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(bo);let n=ua(os.h,bo.h,t),s=ua(os.s,bo.s,t),r=ua(os.l,bo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Ae;Ae.NAMES=xf;var Ma=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new U,Yi=new U,Zc=new U,Zi=new U,ir=new U,sr=new U,ru=new U,Jc=new U,$c=new U,jc=new U,Kc=new Yt,Qc=new Yt,eh=new Yt,ji=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),Yi.subVectors(n,t),Zc.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Yi),l=wi.dot(Zc),c=Yi.dot(Yi),h=Yi.dot(Zc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kc.setScalar(0),Qc.setScalar(0),eh.setScalar(0),Kc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),Yi.subVectors(e,t),wi.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),wi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ir.subVectors(s,n),sr.subVectors(r,n),Jc.subVectors(e,n);let l=ir.dot(Jc),c=sr.dot(Jc);if(l<=0&&c<=0)return t.copy(n);$c.subVectors(e,s);let h=ir.dot($c),u=sr.dot($c);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ir,a);jc.subVectors(e,r);let f=ir.dot(jc),p=sr.dot(jc);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return ru.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(ru,o);let g=1/(m+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(ir,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),wo.subVectors(this.max,ta),rr.subVectors(e.a,ta),ar.subVectors(e.b,ta),or.subVectors(e.c,ta),ls.subVectors(ar,rr),cs.subVectors(or,ar),ws.subVectors(rr,or);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-ws.z,ws.y,ls.z,0,-ls.x,cs.z,0,-cs.x,ws.z,0,-ws.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-ws.y,ws.x,0];return!th(t,rr,ar,or,wo)||(t=[1,0,0,0,1,0,0,0,1],!th(t,rr,ar,or,wo))?!1:(To.crossVectors(ls,cs),t=[To.x,To.y,To.z],th(t,rr,ar,or,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new U,new U,new U,new U,new U,new U,new U,new U],Ti=new U,So=new Ri,rr=new U,ar=new U,or=new U,ls=new U,cs=new U,ws=new U,ta=new U,wo=new U,To=new U,Ts=new U;function th(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yn=new U,Eo=new de,h0=0,mn=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.array)}};var ba=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sa=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},d0=new Ri,na=new U,nh=new U,Ui=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(nh)),this.expandByPoint(na.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},u0=0,xi=new ut,ih=new Ut,lr=new U,ui=new Ri,ia=new Ri,Dn=new U,on=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Op(e)?Sa:ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(ui.min,ia.min),ui.expandByPoint(Dn),Dn.addVectors(ui.max,ia.max),ui.expandByPoint(Dn)):(ui.expandByPoint(ia.min),ui.expandByPoint(ia.max))}ui.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dn.fromBufferAttribute(o,c),l&&(lr.fromBufferAttribute(e,c),Dn.add(lr)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let h=new U,u=new U,d=new U,f=new de,p=new de,_=new de,m=new U,g=new U;function v(R,C,P){c[R]=c[C]=c[P]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(z),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(z),o[R].add(m),o[C].add(m),o[P].add(m),l[R].add(g),l[C].add(g),l[P].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,C=x.length;R<C;++R){let P=x[R],z=P.start,Y=P.count;for(let L=z,W=z+Y;L<W;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new U,S=new U,b=new U,M=new U;function w(R){b.fromBufferAttribute(s,R),M.copy(b);let C=o[R];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),S.crossVectors(M,C);let z=S.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,z)}for(let R=0,C=n.count;R<C;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new mn(d,h,u)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},al=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function au(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var jn=new U,wa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.data.array)}},sh=new U,f0=new U,p0=new mt,Ei=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sh.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||p0.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},m0=0,Fi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Ur,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tr=class extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cr,sa=new U,hr=new U,dr=new U,ur=new de,ra=new de,_f=new ut,Ao=new U,aa=new U,Ro=new U,ou=new de,rh=new de,lu=new de,Ta=class extends Ut{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new on;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new al(t,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new wa(n,3,0,!1)),cr.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=cr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),_f.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Co(Ao.set(-.5,-.5,0),dr,a,hr,s,r),Co(aa.set(.5,-.5,0),dr,a,hr,s,r),Co(Ro.set(.5,.5,0),dr,a,hr,s,r),ou.set(0,0),rh.set(1,0),lu.set(1,1);let o=e.ray.intersectTriangle(Ao,aa,Ro,!1,sa);if(o===null&&(Co(aa.set(-.5,.5,0),dr,a,hr,s,r),rh.set(0,1),o=e.ray.intersectTriangle(Ao,Ro,aa,!1,sa),o===null))return;let l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:ji.getInterpolation(sa,Ao,aa,Ro,ou,rh,lu,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Co(i,e,t,n,s,r){ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ra.x=r*ur.x-s*ur.y,ra.y=s*ur.x+r*ur.y):ra.copy(ur),i.copy(e),i.x+=ra.x,i.y+=ra.y,i.applyMatrix4(_f)}var $i=new U,ah=new U,Io=new U,Po=new U,Ea=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ah.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),Po.copy(this.origin).sub(ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Io),o=Po.dot(this.direction),l=-Po.dot(Io),c=Po.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ah).addScaledVector(Io,d),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,x=n.z-a.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(h),M,w,R,C,P,z,Y,L,W,Z,G,fe;if(y>=S&&y>=b?(R=l,z=u,W=p,fe=g,l>=0?(M=c,w=h,C=d,P=f,Y=_,L=m,Z=v,G=x):(M=h,w=c,C=f,P=d,Y=m,L=_,Z=x,G=v)):S>=b?(R=c,z=d,W=_,fe=v,c>=0?(M=h,w=l,C=f,P=u,Y=m,L=p,Z=x,G=g):(M=l,w=h,C=u,P=f,Y=p,L=m,Z=g,G=x)):(R=h,z=f,W=m,fe=x,h>=0?(M=l,w=c,C=u,P=d,Y=p,L=_,Z=g,G=v):(M=c,w=l,C=d,P=u,Y=_,L=p,Z=v,G=g)),R===0)return null;let $=M/R,le=w/R,ue=1/R,Oe=C-$*z,Qe=P-le*z,ee=Y-$*W,Ie=L-le*W,ze=Z-$*fe,Ke=G-le*fe,De=ze*Ie-Ke*ee,et=Oe*Ke-Qe*ze,kt=ee*Qe-Ie*Oe;if(s){if(De<0||et<0||kt<0)return null}else if((De<0||et<0||kt<0)&&(De>0||et>0||kt>0))return null;let st=De+et+kt;if(st===0)return null;let ie=ue*(De*z+et*W+kt*fe);return(st>0?ie<0:ie>0)?null:this.at(ie/st,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cu=new ut,Es=new Ea,Do=new Ui,hu=new U,Lo=new U,No=new U,Uo=new U,oh=new U,Fo=new U,du=new U,Oo=new U,ln=class extends Ut{constructor(e=new on,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(oh.fromBufferAttribute(u,e),a?Fo.addScaledVector(oh,h):Fo.addScaledVector(oh.sub(t),h))}t.add(Fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(Do.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Do,hu)===null||Es.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),Es.copy(e.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,S=x;y<S;y+=3){let b=o.getX(y),M=o.getX(y+1),w=o.getX(y+2);s=ko(this,g,e,n,c,h,u,b,M,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=ko(this,a,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,S=x;y<S;y+=3){let b=y,M=y+1,w=y+2;s=ko(this,g,e,n,c,h,u,b,M,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,x=m+1,y=m+2;s=ko(this,a,e,n,c,h,u,v,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function g0(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ki,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:i}}function ko(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Lo),i.getVertexPosition(l,No),i.getVertexPosition(c,Uo);let h=g0(i,e,t,n,Lo,No,Uo,du);if(h){let u=new U;ji.getBarycoord(du,Lo,No,Uo,u),s&&(h.uv=ji.getInterpolatedAttribute(s,o,l,c,u,new de)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,l,c,u,new de)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};ji.getNormal(Lo,No,Uo,d.normal),h.face=d,h.barycoord=u}return h}var oa=new Yt,uu=new Yt,fu=new Yt,x0=new Yt,pu=new ut,Bo=new U,lh=new Ui,mu=new ut,ch=new Ea,Aa=class extends ln{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingBox.expandByPoint(Bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bo),this.boundingSphere.expandByPoint(Bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(s),e.ray.intersectsSphere(lh)!==!1&&(mu.copy(s).invert(),ch.copy(e.ray).applyMatrix4(mu),!(this.boundingBox!==null&&ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ch)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Yt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():it("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;uu.fromBufferAttribute(s.attributes.skinIndex,e),fu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(oa.copy(t),t.set(0,0,0,0)):(oa.set(t.x,t.y,t.z,1),t.set(0,0,0)),oa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=fu.getComponent(r);if(a!==0){let o=uu.getComponent(r);pu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(x0.copy(oa).applyMatrix4(pu),a)}}return t.isVector4&&(t.w=oa.w),t.applyMatrix4(this.bindMatrixInverse)}},Er=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends On{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Mn,h=Mn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gu=new ut,_0=new ut,Ra=class i{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){it("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:_0;gu.multiplyMatrices(o,t[r]),gu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ar(t,e,e,Mi,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(it("Skeleton: No bone found with UUID:",r),a=new Er),this.bones.push(a),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ca=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new ut,xu=new ut,zo=[],_u=new Ri,y0=new ut,la=new ln,ca=new Ui,bn=class extends ln{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),_u.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(_u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),ca.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),xu.multiplyMatrices(n,fr),la.matrixWorld=xu,la.raycast(e,zo);for(let a=0,o=zo.length;a<o;a++){let l=zo[a];l.instanceId=r,l.object=this,t.push(l)}zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Dl,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new Ui,v0=new de(.5,.5),Go=new U,us=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],x=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,g-p,S-v).normalize(),s[1].setComponents(c+a,f+h,g+p,S+v).normalize(),s[2].setComponents(c+o,f+u,g+_,S+x).normalize(),s[3].setComponents(c-o,f-u,g-_,S-x).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,S-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,S-y).normalize(),t===_i)s[5].setComponents(c+l,f+d,g+m,S+y).normalize();else if(t===vr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=v0.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new ut,ol=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ia=class extends On{constructor(e=[],t=Gs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fs=class extends On{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends On{constructor(e,t,n=si,s,r,a,o=Mn,l=Mn,c,h=Qi,u=1){if(h!==Qi&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pa=class extends yi{constructor(e,t=si,n=Gs,s,r,a=Mn,o=Mn,l,c=Qi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Da=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class i extends on{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function p(_,m,g,v,x,y,S,b,M,w,R){let C=y/M,P=S/w,z=y/2,Y=S/2,L=b/2,W=M+1,Z=w+1,G=0,fe=0,$=new U;for(let le=0;le<Z;le++){let ue=le*P-Y;for(let Oe=0;Oe<W;Oe++){let Qe=Oe*C-z;$[_]=Qe*v,$[m]=ue*x,$[g]=L,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[g]=b>0?1:-1,h.push($.x,$.y,$.z),u.push(Oe/M),u.push(1-le/w),G+=1}}for(let le=0;le<w;le++)for(let ue=0;ue<M;ue++){let Oe=d+ue+W*le,Qe=d+ue+W*(le+1),ee=d+(ue+1)+W*(le+1),Ie=d+(ue+1)+W*le;l.push(Oe,Qe,Ie),l.push(Qe,ee,Ie),fe+=6}o.addGroup(f,fe,R),f+=fe,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Qn=class i extends on{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=s+1,m=new U,g=new U;for(let v=0;v<=p;v++){let x=0,y=0,S=0,b=0;if(v<=n){let R=v/n,C=R*Math.PI/2;y=-h-e*Math.cos(C),S=e*Math.sin(C),b=-e*Math.cos(C),x=R*u}else if(v<=n+r){let R=(v-n)/r;y=-h+R*t,S=e,b=0,x=u+R*d}else{let R=(v-n-r)/n,C=R*Math.PI/2;y=h+e*Math.sin(C),S=e*Math.cos(C),b=e*Math.sin(C),x=u+d+R*u}let M=Math.max(0,Math.min(1,x/f)),w=0;v===0?w=.5/s:v===p&&(w=-.5/s);for(let R=0;R<=s;R++){let C=R/s,P=C*Math.PI*2,z=Math.sin(P),Y=Math.cos(P);g.x=-S*Y,g.y=y,g.z=S*z,o.push(g.x,g.y,g.z),m.set(-S*Y,b,S*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+w,M)}if(v>0){let R=(v-1)*_;for(let C=0;C<s;C++){let P=R+C,z=R+C+1,Y=v*_+C,L=v*_+C+1;a.push(P,z,Y),a.push(z,L,Y)}}}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wn=class i extends on{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ft=class i extends on{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=n/2,g=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function v(){let y=new U,S=new U,b=0,M=(t-e)/n;for(let w=0;w<=r;w++){let R=[],C=w/r,P=C*(t-e)+e;for(let z=0;z<=s;z++){let Y=z/s,L=Y*l+o,W=Math.sin(L),Z=Math.cos(L);S.x=P*W,S.y=-C*n+m,S.z=P*Z,u.push(S.x,S.y,S.z),y.set(W,M,Z).normalize(),d.push(y.x,y.y,y.z),f.push(Y,1-C),R.push(p++)}_.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let C=_[R][w],P=_[R+1][w],z=_[R+1][w+1],Y=_[R][w+1];(e>0||R!==0)&&(h.push(C,P,Y),b+=3),(t>0||R!==r-1)&&(h.push(P,z,Y),b+=3)}c.addGroup(g,b,0),g+=b}function x(y){let S=p,b=new de,M=new U,w=0,R=y===!0?e:t,C=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let P=p;for(let z=0;z<=s;z++){let L=z/s*l+o,W=Math.cos(L),Z=Math.sin(L);M.x=R*Z,M.y=m*C,M.z=R*W,u.push(M.x,M.y,M.z),d.push(0,C,0),b.x=W*.5+.5,b.y=Z*.5*C+.5,f.push(b.x,b.y),p++}for(let z=0;z<s;z++){let Y=S+z,L=P+z;y===!0?h.push(L,L+1,Y):h.push(L+1,L,Y),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wt=class i extends ft{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},La=class i extends on{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new U,y=new U,S=new U;for(let b=0;b<t.length;b+=3)f(t[b+0],x),f(t[b+1],y),f(t[b+2],S),l(x,y,S,v)}function l(v,x,y,S){let b=S+1,M=[];for(let w=0;w<=b;w++){M[w]=[];let R=v.clone().lerp(y,w/b),C=x.clone().lerp(y,w/b),P=b-w;for(let z=0;z<=P;z++)z===0&&w===b?M[w][z]=R:M[w][z]=R.clone().lerp(C,z/P)}for(let w=0;w<b;w++)for(let R=0;R<2*(b-w)-1;R++){let C=Math.floor(R/2);R%2===0?(d(M[w][C+1]),d(M[w+1][C]),d(M[w][C])):(d(M[w][C+1]),d(M[w+1][C+1]),d(M[w+1][C]))}}function c(v){let x=new U;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let v=new U;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let y=m(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;a.push(y,1-S)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let x=a[v+0],y=a[v+2],S=a[v+4],b=Math.max(x,y,S),M=Math.min(x,y,S);b>.9&&M<.1&&(x<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,x){let y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function p(){let v=new U,x=new U,y=new U,S=new U,b=new de,M=new de,w=new de;for(let R=0,C=0;R<r.length;R+=9,C+=6){v.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),b.set(a[C+0],a[C+1]),M.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),S.copy(v).add(x).add(y).divideScalar(3);let P=m(S);_(b,C+0,v,P),_(M,C+2,x,P),_(w,C+4,y,P)}}function _(v,x,y,S){S<0&&v.x===1&&(a[x]=v.x-1),y.x===0&&y.z===0&&(a[x]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ds=class i extends La{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new ut;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends fi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends Rr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var vu=new U,Mu=new U,hh=new nd,dh=new nd,uh=new nd,Ci=class extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mu.subVectors(s[0],s[1]).add(s[0]),c=Mu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),hh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),dh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),uh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),uh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(hh.calc(l),dh.calc(l),uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function M0(i,e){let t=1-i;return t*t*e}function b0(i,e){return 2*(1-i)*i*e}function S0(i,e){return i*i*e}function fa(i,e,t,n){return M0(i,e)+b0(i,t)+S0(i,n)}function w0(i,e){let t=1-i;return t*t*t*e}function T0(i,e){let t=1-i;return 3*t*t*i*e}function E0(i,e){return 3*(1-i)*i*i*e}function A0(i,e){return i*i*i*e}function pa(i,e,t,n,s){return w0(i,e)+T0(i,t)+E0(i,n)+A0(i,s)}var Na=class extends fi{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pa(e,s.x,r.x,a.x,o.x),pa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends fi{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pa(e,s.x,r.x,a.x,o.x),pa(e,s.y,r.y,a.y,o.y),pa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends fi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends fi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends fi{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(e,s.x,r.x,a.x),fa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends fi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(e,s.x,r.x,a.x),fa(e,s.y,r.y,a.y),fa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(bu(o,l.x,c.x,h.x,u.x),bu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},dl=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:Ci,CubicBezierCurve:Na,CubicBezierCurve3:cl,EllipseCurve:Rr,LineCurve:Ua,LineCurve3:hl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:Ls}),ul=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ka=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ua(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Na(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ls(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Rr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ln=class extends ka{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ka().fromJSON(s))}return this}};function R0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=yf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=L0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ba(r,a,t,o,l,c,0),a}function yf(i,e,t,n,s){let r;if(s===W0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Su(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Su(a/n|0,i[a],i[a+1],r);return r&&Cr(r,r.next)&&(Ga(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Cr(t,t.next)||dn(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ba(i,e,t,n,s,r,a){if(!i)return;!a&&r&&k0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?I0(i,n,s,r):C0(i)){e.push(l.i,i.i,c.i),Ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=P0(Ns(i),e),Ba(i,e,t,n,s,r,2)):a===2&&D0(i,e,t,n,s,r):Ba(Ns(i),e,t,n,s,r,1);break}}}function C0(i){let e=i.prev,t=i,n=i.next;if(dn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ha(s,o,r,l,a,c,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function I0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(dn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),g=yh(f,p,e,t,n),v=yh(_,m,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=g&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&ha(o,h,l,u,c,d,x.x,x.y)&&dn(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&dn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=_&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&ha(o,h,l,u,c,d,x.x,x.y)&&dn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ha(o,h,l,u,c,d,y.x,y.y)&&dn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function P0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Cr(n,s)&&Mf(n,t,t.next,s)&&za(n,s)&&za(s,n)&&(e.push(n.i,t.i,s.i),Ga(t),Ga(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function D0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&G0(a,o)){let l=bf(a,o);a=Ns(a,a.next),l=Ns(l,l.next),Ba(a,e,t,n,s,r,0),Ba(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function L0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=yf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(z0(c))}s.sort(N0);for(let r=0;r<s.length;r++)t=U0(s[r],t);return t}function N0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function U0(i,e){let t=F0(i,e);if(!t)return e;let n=bf(t,i);return Ns(n,n.next),Ns(t,t.next)}function F0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Cr(i,t))return t;do{if(Cr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);za(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&O0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function O0(i,e){return dn(i.prev,i,e.prev)<0&&dn(e.next,i,i.next)<0}function k0(i,e,t,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,B0(s)}function B0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function z0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ha(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&vf(i,e,t,n,s,r,a,o)}function G0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V0(i,e)&&(za(i,e)&&za(e,i)&&H0(i,e)&&(dn(i.prev,i,e.prev)||dn(i,e.prev,e))||Cr(i,e)&&dn(i.prev,i,i.next)>0&&dn(e.prev,e,e.next)>0)}function dn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Cr(i,e){return i.x===e.x&&i.y===e.y}function Mf(i,e,t,n){let s=Ho(dn(i,e,t)),r=Ho(dn(i,e,n)),a=Ho(dn(t,n,i)),o=Ho(dn(t,n,e));return!!(s!==r&&a!==o||s===0&&Vo(i,t,e)||r===0&&Vo(i,n,e)||a===0&&Vo(t,i,n)||o===0&&Vo(t,e,n))}function Vo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ho(i){return i>0?1:i<0?-1:0}function V0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function za(i,e){return dn(i.prev,i,i.next)<0?dn(i,e,i.next)>=0&&dn(i,i.prev,e)>=0:dn(i,e,i.prev)<0||dn(i,i.next,e)<0}function H0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bf(i,e){let t=vh(i.i,i.x,i.y),n=vh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Su(i,e,t,n){let s=vh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mh=class{static triangulate(e,t,n=2){return R0(e,t,n)}},Rs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wu(e),Tu(n,e);let a=e.length;t.forEach(wu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Tu(n,t[l]);let o=Mh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Tn=class i extends on{constructor(e=new Ln([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:X0,x,y=!1,S,b,M,w;if(g){x=g.getSpacedPoints(h),y=!0,d=!1;let B=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,B),b=new U,M=new U,w=new U}d||(m=0,f=0,p=0,_=0);let R=o.extractPoints(c),C=R.shape,P=R.holes;if(!Rs.isClockWise(C)){C=C.reverse();for(let B=0,he=P.length;B<he;B++){let me=P[B];Rs.isClockWise(me)&&(P[B]=me.reverse())}}function Y(B){let me=10000000000000001e-36,ye=B[0];for(let ne=1;ne<=B.length;ne++){let Xe=ne%B.length,qe=B[Xe],lt=qe.x-ye.x,vt=qe.y-ye.y,Ct=lt*lt+vt*vt,F=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(ye.x),Math.abs(ye.y)),Jt=me*F*F;if(Ct<=Jt){B.splice(Xe,1),ne--;continue}ye=qe}}Y(C),P.forEach(Y);let L=P.length,W=C;for(let B=0;B<L;B++){let he=P[B];C=C.concat(he)}function Z(B,he,me){return he||ct("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(he,me)}let G=C.length;function fe(B,he,me){let ye,ne,Xe,qe=B.x-he.x,lt=B.y-he.y,vt=me.x-B.x,Ct=me.y-B.y,F=qe*qe+lt*lt,Jt=qe*Ct-lt*vt;if(Math.abs(Jt)>Number.EPSILON){let gt=Math.sqrt(F),qt=Math.sqrt(vt*vt+Ct*Ct),be=he.x-lt/gt,Vt=he.y+qe/gt,nt=me.x-Ct/qt,dt=me.y+vt/qt,I=((nt-be)*Ct-(dt-Vt)*vt)/(qe*Ct-lt*vt);ye=be+qe*I-B.x,ne=Vt+lt*I-B.y;let T=ye*ye+ne*ne;if(T<=2)return new de(ye,ne);Xe=Math.sqrt(T/2)}else{let gt=!1;qe>Number.EPSILON?vt>Number.EPSILON&&(gt=!0):qe<-Number.EPSILON?vt<-Number.EPSILON&&(gt=!0):Math.sign(lt)===Math.sign(Ct)&&(gt=!0),gt?(ye=-lt,ne=qe,Xe=Math.sqrt(F)):(ye=qe,ne=lt,Xe=Math.sqrt(F/2))}return new de(ye/Xe,ne/Xe)}let $=[];for(let B=0,he=W.length,me=he-1,ye=B+1;B<he;B++,me++,ye++)me===he&&(me=0),ye===he&&(ye=0),$[B]=fe(W[B],W[me],W[ye]);let le=[],ue,Oe=$.concat();for(let B=0,he=L;B<he;B++){let me=P[B];ue=[];for(let ye=0,ne=me.length,Xe=ne-1,qe=ye+1;ye<ne;ye++,Xe++,qe++)Xe===ne&&(Xe=0),qe===ne&&(qe=0),ue[ye]=fe(me[ye],me[Xe],me[qe]);le.push(ue),Oe=Oe.concat(ue)}let Qe;if(m===0)Qe=Rs.triangulateShape(W,P);else{let B=[],he=[];for(let me=0;me<m;me++){let ye=me/m,ne=f*Math.cos(ye*Math.PI/2),Xe=p*Math.sin(ye*Math.PI/2)+_;for(let qe=0,lt=W.length;qe<lt;qe++){let vt=Z(W[qe],$[qe],Xe);et(vt.x,vt.y,-ne),ye===0&&B.push(vt)}for(let qe=0,lt=L;qe<lt;qe++){let vt=P[qe];ue=le[qe];let Ct=[];for(let F=0,Jt=vt.length;F<Jt;F++){let gt=Z(vt[F],ue[F],Xe);et(gt.x,gt.y,-ne),ye===0&&Ct.push(gt)}ye===0&&he.push(Ct)}}Qe=Rs.triangulateShape(B,he)}let ee=Qe.length,Ie=p+_;for(let B=0;B<G;B++){let he=d?Z(C[B],Oe[B],Ie):C[B];y?(M.copy(S.normals[0]).multiplyScalar(he.x),b.copy(S.binormals[0]).multiplyScalar(he.y),w.copy(x[0]).add(M).add(b),et(w.x,w.y,w.z)):et(he.x,he.y,0)}for(let B=1;B<=h;B++)for(let he=0;he<G;he++){let me=d?Z(C[he],Oe[he],Ie):C[he];y?(M.copy(S.normals[B]).multiplyScalar(me.x),b.copy(S.binormals[B]).multiplyScalar(me.y),w.copy(x[B]).add(M).add(b),et(w.x,w.y,w.z)):et(me.x,me.y,u/h*B)}for(let B=m-1;B>=0;B--){let he=B/m,me=f*Math.cos(he*Math.PI/2),ye=p*Math.sin(he*Math.PI/2)+_;for(let ne=0,Xe=W.length;ne<Xe;ne++){let qe=Z(W[ne],$[ne],ye);et(qe.x,qe.y,u+me)}for(let ne=0,Xe=P.length;ne<Xe;ne++){let qe=P[ne];ue=le[ne];for(let lt=0,vt=qe.length;lt<vt;lt++){let Ct=Z(qe[lt],ue[lt],ye);y?et(Ct.x,Ct.y+x[h-1].y,x[h-1].x+me):et(Ct.x,Ct.y,u+me)}}}ze(),Ke();function ze(){let B=s.length/3;if(d){let he=0,me=G*he;for(let ye=0;ye<ee;ye++){let ne=Qe[ye];kt(ne[2]+me,ne[1]+me,ne[0]+me)}he=h+m*2,me=G*he;for(let ye=0;ye<ee;ye++){let ne=Qe[ye];kt(ne[0]+me,ne[1]+me,ne[2]+me)}}else{for(let he=0;he<ee;he++){let me=Qe[he];kt(me[2],me[1],me[0])}for(let he=0;he<ee;he++){let me=Qe[he];kt(me[0]+G*h,me[1]+G*h,me[2]+G*h)}}n.addGroup(B,s.length/3-B,0)}function Ke(){let B=s.length/3,he=0;De(W,he),he+=W.length;for(let me=0,ye=P.length;me<ye;me++){let ne=P[me];De(ne,he),he+=ne.length}n.addGroup(B,s.length/3-B,1)}function De(B,he){let me=B.length;for(;--me>=0;){let ye=me,ne=me-1;ne<0&&(ne=B.length-1);for(let Xe=0,qe=h+m*2;Xe<qe;Xe++){let lt=G*Xe,vt=G*(Xe+1),Ct=he+ye+lt,F=he+ne+lt,Jt=he+ne+vt,gt=he+ye+vt;st(Ct,F,Jt,gt)}}}function et(B,he,me){l.push(B),l.push(he),l.push(me)}function kt(B,he,me){ie(B),ie(he),ie(me);let ye=s.length/3,ne=v.generateTopUV(n,s,ye-3,ye-2,ye-1);Te(ne[0]),Te(ne[1]),Te(ne[2])}function st(B,he,me,ye){ie(B),ie(he),ie(ye),ie(he),ie(me),ie(ye);let ne=s.length/3,Xe=v.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Te(Xe[0]),Te(Xe[1]),Te(Xe[3]),Te(Xe[1]),Te(Xe[2]),Te(Xe[3])}function ie(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function Te(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return q0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dl[s.type]().fromJSON(s)),new i(n,e.options)}},X0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-u),new de(d,1-p),new de(_,1-g)]:[new de(o,1-l),new de(h,1-u),new de(f,1-p),new de(m,1-g)]}};function q0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Us=class i extends La{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fs=class i extends on{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Mt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new de,f=new U,p=new U,_=new U,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let x=n+v*h*s,y=Math.sin(x),S=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*S,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let M=l[3*b+0]*y,w=l[3*b+1],R=l[3*b+0]*S;c.push(M,w,R)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){let y=x+v*e.length,S=y,b=y+e.length,M=y+e.length+1,w=y+1;r.push(S,b,w),r.push(M,w,b)}this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tt=class i extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let x=0;x<c;x++){let y=x*u-r;p.push(y,-v,0),_.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let x=v+c*g,y=v+c*(g+1),S=v+1+c*(g+1),b=v+1+c*g;f.push(x,y,b),f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Le=class i extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],x=g/n,y=a+x*o,S=e*Math.cos(y),b=Math.sqrt(e*e-S*S),M=0;g===0&&a===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let R=w/t,C=s+R*r;u.x=-b*Math.cos(C),u.y=S,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+M,1-x),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let x=h[g][v+1],y=h[g][v],S=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(x,y,b),(g!==n-1||l<Math.PI)&&f.push(y,S,b)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(_,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jt=class i extends on{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,x=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(g,v,y),l.push(v,x,y)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Oi=class i extends on{constructor(e=new Oa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new de,h=new U,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),g()}function m(x){h=e.getPointAt(x/t,h);let y=a.normals[x],S=a.binormals[x];for(let b=0;b<=s;b++){let M=b/s*Math.PI*2,w=Math.sin(M),R=-Math.cos(M);l.x=R*y.x+w*S.x,l.y=R*y.y+w*S.y,l.z=R*y.z+w*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let S=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),M=(s+1)*x+y,w=(s+1)*(x-1)+y;p.push(S,b,w),p.push(b,M,w)}}function v(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Va=class extends Fi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ae(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Eu(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zn(i){let e={};for(let t=0;t<i.length;t++){let n=Hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Y0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function id(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Sf={clone:Hs,merge:Zn},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fl=class extends qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ii=class extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ir=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends ps{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xh:r=e,o=2*t-n;break;case _h:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:a=e,l=2*n-t;break;case _h:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,x=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+v*a[c+S]+x*a[l+S]+y*a[u+S];return r}},gl=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},xl=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends ps{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],x=u[g+1],y=e*d+p*2,S=h[y],b=h[y+1],M=j0(n,t,v,S,s);r[p]=wf(M,_,x,b,m)}return r}};function wf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function j0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=wf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wo(e.settings)&&(n.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case Yo:t=this.InterpolantFactoryMethodSmooth;break;case mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wo(this.settings)&&(Au(this.settings.inTangents,e),Au(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wo(this.settings)&&(Ru(this.settings.inTangents,e),Ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&kp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=nl;var ms=class extends pi{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ma;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="color";var vl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="number";var Ml=class extends ps{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ha=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends pi{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ma;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}};bl.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new Sl,wl=class{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wa=class extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},fh=new ut,Cu=new U,Iu=new U,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xo=new U,qo=new Sn,Di=new U,qa=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,qo,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xo,qo,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new U,Pu=new de,Du=new de,Xn=class extends qa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Du),t.subVectors(Du,Pu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bh=class extends Xa{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ya=class extends Pr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Os=class extends qa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends Xa{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var mr=-90,gr=1,Lr=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Xn(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new Xn(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new Xn(mr,gr,e,t);o.layers=this.layers,this.add(o);let l=new Xn(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new Xn(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tl=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sd="\\[\\]\\.:\\/",K0=new RegExp("["+sd+"]","g"),rd="[^"+sd+"]",Q0="[^"+sd.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",rd),tm=/(WCOD+)?/.source.replace("WCOD",Q0),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),sm=new RegExp("^"+em+tm+nm+im+"$"),rm=["material","materials","bones","map"],wh=class{constructor(e,t,n){let s=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=wh;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O_=new Float32Array(1);var Th=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ad(i,e,t,n){let s=am(n);switch(t){case Wh:return i*e;case Dl:return i*e/s.components*s.byteLength;case Ll:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Xh:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case $a:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case Bl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case kl:return Math.max(i,8)*Math.max(e,8)/2;case zl:case Gl:case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vl:case eo:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case oc:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(i){switch(i){case Yn:case zh:return{byteLength:1,components:1};case Or:case Gh:case ei:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case si:case Cl:case mi:return{byteLength:4,components:1};case Vh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,e1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,a1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,o1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Y1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,Z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,Ng=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:cm,alphahash_pars_fragment:hm,alphamap_fragment:dm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:ym,beginnormal_vertex:vm,bsdfs:Mm,iridescence_fragment:bm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Im,color_vertex:Pm,common:Dm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Um,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:km,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Vm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:e1,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:$m,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Km,lights_pars_begin:Qm,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:a1,lights_fragment_begin:o1,lights_fragment_maps:l1,lights_fragment_end:c1,lightprobes_pars_fragment:h1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:x1,map_particle_pars_fragment:_1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:v1,morphinstance_vertex:M1,morphcolor_vertex:b1,morphnormal_vertex:S1,morphtarget_pars_vertex:w1,morphtarget_vertex:T1,normal_fragment_begin:E1,normal_fragment_maps:A1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:I1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:U1,opaque_fragment:F1,packing:O1,premultiplied_alpha_fragment:k1,project_vertex:B1,dithering_fragment:z1,dithering_pars_fragment:G1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:X1,shadowmap_vertex:q1,shadowmask_pars_fragment:Y1,skinbase_vertex:Z1,skinning_pars_vertex:J1,skinning_vertex:$1,skinnormal_vertex:j1,specularmap_fragment:K1,specularmap_pars_fragment:Q1,tonemapping_fragment:eg,tonemapping_pars_fragment:tg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:ag,worldpos_vertex:og,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:dg,cube_vert:ug,cube_frag:fg,depth_vert:pg,depth_frag:mg,distance_vert:gg,distance_frag:xg,equirect_vert:_g,equirect_frag:yg,linedashed_vert:vg,linedashed_frag:Mg,meshbasic_vert:bg,meshbasic_frag:Sg,meshlambert_vert:wg,meshlambert_frag:Tg,meshmatcap_vert:Eg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Ig,meshphong_frag:Pg,meshphysical_vert:Dg,meshphysical_frag:Lg,meshtoon_vert:Ng,meshtoon_frag:Ug,points_vert:Fg,points_frag:Og,shadow_vert:kg,shadow_frag:Bg,sprite_vert:zg,sprite_frag:Gg},Fe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Gi={basic:{uniforms:Zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Zn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Zn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Zn([Fe.points,Fe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Zn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Zn([Fe.common,Fe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Zn([Fe.sprite,Fe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Zn([Fe.common,Fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Zn([Fe.lights,Fe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Gi.physical={uniforms:Zn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var pc={r:0,b:0,g:0},Vg=new ut,Zf=new mt;Zf.set(-1,0,0,0,1,0,0,0,1);function Hg(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let x=v.isScene===!0?v.background:null;if(x&&x.isTexture){let y=v.backgroundBlurriness>0;x=e.get(x,y)}return x}function p(v){let x=!1,y=f(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),x=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,x){let y=f(x);y&&y.isCubeTexture?(c===void 0&&(c=new ln(new cn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Hs(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zf),c.material.toneMapped=At.getTransfer(y.colorSpace)!==Ht,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ln(new tt(2,2),new qn({name:"BackgroundMaterial",uniforms:Hs(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==Ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(pc,id(i)),t.buffers.color.setClear(pc.r,pc.g,pc.b,x,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),o=x,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:g}}function Wg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,z,Y,L,W){let Z=!1,G=u(P,L,Y,z);r!==G&&(r=G,c(r.object)),Z=f(P,L,Y,W),Z&&p(P,L,Y,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(P,z,Y,L),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,z,Y,L){let W=L.wireframe===!0,Z=n[z.id];Z===void 0&&(Z={},n[z.id]=Z);let G=P.isInstancedMesh===!0?P.id:0,fe=Z[G];fe===void 0&&(fe={},Z[G]=fe);let $=fe[Y.id];$===void 0&&($={},fe[Y.id]=$);let le=$[W];return le===void 0&&(le=d(l()),$[W]=le),le}function d(P){let z=[],Y=[],L=[];for(let W=0;W<t;W++)z[W]=0,Y[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Y,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,z,Y,L){let W=r.attributes,Z=z.attributes,G=0,fe=Y.getAttributes();for(let $ in fe)if(fe[$].location>=0){let ue=W[$],Oe=Z[$];if(Oe===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Oe=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Oe=P.instanceColor)),ue===void 0||ue.attribute!==Oe||Oe&&ue.data!==Oe.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(P,z,Y,L){let W={},Z=z.attributes,G=0,fe=Y.getAttributes();for(let $ in fe)if(fe[$].location>=0){let ue=Z[$];ue===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor));let Oe={};Oe.attribute=ue,ue&&ue.data&&(Oe.data=ue.data),W[$]=Oe,G++}r.attributes=W,r.attributesNum=G,r.index=L}function _(){let P=r.newAttributes;for(let z=0,Y=P.length;z<Y;z++)P[z]=0}function m(P){g(P,0)}function g(P,z){let Y=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;Y[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),W[P]!==z&&(i.vertexAttribDivisor(P,z),W[P]=z)}function v(){let P=r.newAttributes,z=r.enabledAttributes;for(let Y=0,L=z.length;Y<L;Y++)z[Y]!==P[Y]&&(i.disableVertexAttribArray(Y),z[Y]=0)}function x(P,z,Y,L,W,Z,G){G===!0?i.vertexAttribIPointer(P,z,Y,W,Z):i.vertexAttribPointer(P,z,Y,L,W,Z)}function y(P,z,Y,L){_();let W=L.attributes,Z=Y.getAttributes(),G=z.defaultAttributeValues;for(let fe in Z){let $=Z[fe];if($.location>=0){let le=W[fe];if(le===void 0&&(fe==="instanceMatrix"&&P.instanceMatrix&&(le=P.instanceMatrix),fe==="instanceColor"&&P.instanceColor&&(le=P.instanceColor)),le!==void 0){let ue=le.normalized,Oe=le.itemSize,Qe=e.get(le);if(Qe===void 0)continue;let ee=Qe.buffer,Ie=Qe.type,ze=Qe.bytesPerElement,Ke=Ie===i.INT||Ie===i.UNSIGNED_INT||le.gpuType===Cl;if(le.isInterleavedBufferAttribute){let De=le.data,et=De.isInterleavedBuffer===!0?De.stride:De.itemSize,kt=le.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let st=0;st<$.locationSize;st++)g($.location+st,De.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let st=0;st<$.locationSize;st++)m($.location+st);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let st=0;st<$.locationSize;st++)x($.location+st,Oe/$.locationSize,Ie,ue,et*ze,(kt+Oe/$.locationSize*st)*ze,Ke)}else{if(le.isInstancedBufferAttribute){for(let De=0;De<$.locationSize;De++)g($.location+De,le.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let De=0;De<$.locationSize;De++)m($.location+De);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let De=0;De<$.locationSize;De++)x($.location+De,Oe/$.locationSize,Ie,ue,Oe*ze,Oe/$.locationSize*De*ze,Ke)}}else if(G!==void 0){let ue=G[fe];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv($.location,ue);break;case 3:i.vertexAttrib3fv($.location,ue);break;case 4:i.vertexAttrib4fv($.location,ue);break;default:i.vertexAttrib1fv($.location,ue)}}}}v()}function S(){R();for(let P in n){let z=n[P];for(let Y in z){let L=z[Y];for(let W in L){let Z=L[W];for(let G in Z)h(Z[G].object),delete Z[G];delete L[W]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let z=n[P.id];for(let Y in z){let L=z[Y];for(let W in L){let Z=L[W];for(let G in Z)h(Z[G].object),delete Z[G];delete L[W]}}delete n[P.id]}function M(P){for(let z in n){let Y=n[z];for(let L in Y){let W=Y[L];if(W[P.id]===void 0)continue;let Z=W[P.id];for(let G in Z)h(Z[G].object),delete Z[G];delete W[P.id]}}}function w(P){for(let z in n){let Y=n[z],L=P.isInstancedMesh===!0?P.id:0,W=Y[L];if(W!==void 0){for(let Z in W){let G=W[Z];for(let fe in G)h(G[fe].object),delete G[fe];delete W[Z]}delete Y[L],Object.keys(Y).length===0&&delete n[z]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Xg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Mi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let w=M===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Yn&&M!==mi&&!w&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,maxSamples:S,samples:b}}function Yg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ei,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,x=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,x,f);for(let S=0;S!==x;++S)y[S]=t[S];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,y=f;x!==_;++x,y+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ro=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Bs});r.uniforms.tEquirect.value=t;let a=new ln(s,r),o=t.minFilter;return t.minFilter===es&&(t.minFilter=Kn),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ef=256,Zg=3,Jg=20,Jf=256,$f=16,$g=3,jg=new U,Kg=new Ae,Br=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new ln(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Kg));let m=new Lr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,Qh(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===Fr?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Af(e,!1,!1),n=Math.log2(e)-Zg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Af(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gs||e.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qg(),this._integrationMaterial=ex());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$f);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$g)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=tx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Af(i,e,t){return new ro(i,{minFilter:es,generateMipmaps:e,type:ei,colorSpace:Is,depthBuffer:t})}function ao(i,e,t){return new qn({name:i,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:En,blending:Bs,depthTest:!1,depthWrite:!1})}function Qg(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ex(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tx(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Rf(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cf(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===El||f===Al)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new ro(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===El||f===Al,_=f===Gs||f===Fr;if(p||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Br(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Br(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===El?d.mapping=Gs:f===Al&&(d.mapping=Fr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function sx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,x=m.count>=65535?Sa:ba,y=new x(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let M=_.array;g=_.version;for(let w=0,R=0;w<v;w+=3){let C=M[w+0],P=M[w+1],z=M[w+2];S[R++]=C,S[R++]=P,S[R++]=P,S[R++]=z,S[R++]=z,S[R++]=C}}else{g=m.version;for(let M=0,w=0;M<v;M+=3){let R=M+0,C=M+1,P=M+2;S[w++]=R,S[w++]=C,S[w++]=C,S[w++]=P,S[w++]=P,S[w++]=R}}y.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function rx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ox(i,e,t){let n=new WeakMap,s=new Yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),_===!0&&(x=3);let y=o.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*S*4*u),M=new ya(b,y,S,u);M.type=mi,M.needsUpdate=!0;let w=x*4;for(let C=0;C<u;C++){let P=m[C],z=g[C],Y=v[C],L=y*S*4*C;for(let W=0;W<P.count;W++){let Z=W*w;f===!0&&(s.fromBufferAttribute(P,W),b[L+Z+0]=s.x,b[L+Z+1]=s.y,b[L+Z+2]=s.z,b[L+Z+3]=0),p===!0&&(s.fromBufferAttribute(z,W),b[L+Z+4]=s.x,b[L+Z+5]=s.y,b[L+Z+6]=s.z,b[L+Z+7]=0),_===!0&&(s.fromBufferAttribute(Y,W),b[L+Z+8]=s.x,b[L+Z+9]=s.y,b[L+Z+10]=s.z,b[L+Z+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new de(y,S)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var cx={[Dh]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function hx(i,e,t,n,s,r){let a=new kn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new on;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let u=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ln(h,u),f=new Os(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,x=[],y=!1;this.setSize=function(S,b){a.setSize(S,b),o!==null&&o.setSize(S,b),l!==null&&l.setSize(S,b);for(let M=0;M<x.length;M++){let w=x[M];w.setSize&&w.setSize(S,b)}},this.setEffects=function(S){x=S,y=x.length>0&&x[0].isRenderPass===!0;let b=a.width,M=a.height;x.length>0&&o===null&&(o=new kn(b,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new kn(b,M,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&x.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new yi(b,M),r===!0&&(c.format=ts,c.type=Vs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<x.length;R++){let C=x[R];C.setSize&&C.setSize(b,M),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===vi&&x.length===0)return!1;if(v=b,b!==null){let M=b.width,w=b.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=vi,!0},this.hasRenderPass=function(){return y},this.end=function(S,b){S.toneMapping=g,m=!0;let M=a,w=o;for(let R=0;R<x.length;R++){let C=x[R];C.enabled!==!1&&(C.render(S,w,M,b),C.needsSwap!==!1&&(M=w,w=w===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},At.getTransfer(p)===Ht&&(u.defines.SRGB_TRANSFER="");let R=cx[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(v),S.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var jf=new On,Kf=new yi(1,1),Qf=new Pa(1),ep=new ya,tp=new rl,np=new Ia,If=[],Pf=[],Df=new Float32Array(16),Lf=new Float32Array(9),Nf=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=Pf[e];t===void 0&&(t=new Int32Array(e),Pf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),Rn(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),Rn(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),Rn(t,e)}}function mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,n))return;Nf.set(n),i.uniformMatrix2fv(this.addr,!1,Nf),Rn(t,n)}}function gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,n))return;Lf.set(n),i.uniformMatrix3fv(this.addr,!1,Lf),Rn(t,n)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(An(t,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),Rn(t,n)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),Rn(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),Rn(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),Rn(t,e)}}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),Rn(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),Rn(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),Rn(t,e)}}function _c(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(Kf):r=jf,t.setTexture2D(e||r,s)}function Ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tp,s)}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(Qf):r=np,t.setTextureCube(e||r,s)}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ep,s)}function Ix(i){switch(i){case 5126:return dx;case 35664:return ux;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return xx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Px(i,e){i.uniform1fv(this.addr,e)}function Dx(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function Lx(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function Nx(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ux(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fx(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ox(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kx(i,e){i.uniform1iv(this.addr,e)}function Bx(i,e){i.uniform2iv(this.addr,e)}function zx(i,e){i.uniform3iv(this.addr,e)}function Gx(i,e){i.uniform4iv(this.addr,e)}function Vx(i,e){i.uniform1uiv(this.addr,e)}function Hx(i,e){i.uniform2uiv(this.addr,e)}function Wx(i,e){i.uniform3uiv(this.addr,e)}function Xx(i,e){i.uniform4uiv(this.addr,e)}function qx(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_c(Kf):a=jf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Yx(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tp,r[a])}function Zx(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_c(Qf):a=np;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jx(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ep,r[a])}function $x(i){switch(i){case 5126:return Px;case 35664:return Dx;case 35665:return Lx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return kx;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Hx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}var cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ix(t.type)}},hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$x(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},od=/(\w+)(\])?(\[|\.)?/g;function Uf(i,e){i.seq.push(e),i.map[e.id]=e}function jx(i,e,t){let n=i.name,s=n.length;for(od.lastIndex=0;;){let r=od.exec(n),a=od.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uf(t,c===void 0?new cd(o,i,e):new hd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new dd(o),Uf(t,u)),t=u}}}var kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kx=37297,Qx=0;function e2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Of=new mt;function t2(i){At._getMatrix(Of,At.workingColorSpace,i);let e=`mat3( ${Of.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case ga:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+e2(i.getShaderSource(e),o)}else return r}function n2(i,e){let t=t2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i2={[Dh]:"Linear",[Lh]:"Reinhard",[Nh]:"Cineon",[Uh]:"ACESFilmic",[Oh]:"AgX",[kh]:"Neutral",[Fh]:"Custom"};function s2(i,e){let t=i2[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new U;function r2(){At.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function o2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function so(i){return i!==""}function Bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(i){return i.replace(c2,h2)}function h2(i,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var d2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(i){return i.replace(d2,u2)}function u2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var f2={[ks]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function p2(i){return f2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m2={[Fr]:"ENVMAP_MODE_REFRACTION"};function g2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":m2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x2={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function _2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x2[i.combine]||"ENVMAP_BLENDING_NONE"}function y2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=p2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g2(t),u=_2(t),d=a2(t),f=o2(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(so).join(`
`),m.length>0&&(m+=`
`)):(_=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[Vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?St.tonemapping_pars_fragment:"",t.toneMapping!==vi?s2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,n2("linearToOutputTexel",t.outputColorSpace),r2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),a=ud(a),a=Bf(a,t),a=zf(a,t),o=ud(o),o=Bf(o,t),o=zf(o,t),a=Gf(a),o=Gf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+a,x=g+m+o,y=Ff(s,s.VERTEX_SHADER,v),S=Ff(s,s.FRAGMENT_SHADER,x);s.attachShader(p,y),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",Y=s.getShaderInfoLog(S)||"",L=P.trim(),W=z.trim(),Z=Y.trim(),G=!0,fe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let $=kf(s,y,"vertex"),le=kf(s,S,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+$+`
`+le)}else L!==""?it("WebGLProgram: Program Info Log:",L):(W===""||Z==="")&&(fe=!1);fe&&(C.diagnostics={runnable:G,programLog:L,vertexShader:{log:W,prefix:_},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(y),s.deleteShader(S),M=new kr(s,p),w=l2(s,p)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Kx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var v2=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pd(e),t.set(e,n)),n}},pd=class{constructor(e){this.id=v2++,this.code=e,this.usedTimes=0}};function M2(i){return i===xs||i===eo||i===to}function b2(i,e,t,n,s,r){let a=new va,o=new fd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,w,R,C,P,z){let Y=C.fog,L=P.geometry,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=e.get(M.envMap||W,Z),fe=d[M.type],$=n.precision;M.precision!==null&&($=n.getMaxPrecision(M.precision),$!==M.precision&&it("WebGLProgram.getParameters:",M.precision,"not supported, using",$,"instead."));let le=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ue=le!==void 0?le.length:0,Oe=0;L.morphAttributes.position!==void 0&&(Oe=1),L.morphAttributes.normal!==void 0&&(Oe=2),L.morphAttributes.color!==void 0&&(Oe=3);let Qe,ee,Ie,ze;if(fe){let Re=Gi[fe];Qe=Re.vertexShader,ee=Re.fragmentShader}else{Qe=M.vertexShader,ee=M.fragmentShader;let Re=o.getVertexShaderStage(M),Bt=o.getFragmentShaderStage(M);o.update(M,Re,Bt),Ie=Re.id,ze=Bt.id}let Ke=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),et=P.isInstancedMesh===!0,kt=P.isBatchedMesh===!0,st=!!M.map,ie=!!M.matcap,Te=!!G,B=Te&&G.isPMREMTexture===!0,he=!!M.aoMap,me=!!M.lightMap,ye=!!M.bumpMap&&M.wireframe===!1,ne=!!M.normalMap,Xe=!!M.displacementMap,qe=!!M.emissiveMap,lt=!!M.metalnessMap,vt=!!M.roughnessMap,Ct=M.anisotropy>0,F=M.clearcoat>0,Jt=M.diffuseRoughness>0,gt=M.dispersion>0,qt=M.retroreflectivity>0,be=M.iridescence>0,Vt=M.sheen>0,nt=M.transmission>0,dt=Ct&&!!M.anisotropyMap,I=F&&!!M.clearcoatMap,T=F&&!!M.clearcoatNormalMap,V=F&&!!M.clearcoatRoughnessMap,_e=Jt&&!!M.diffuseRoughnessMap,q=be&&!!M.iridescenceMap,se=be&&!!M.iridescenceThicknessMap,Ee=Vt&&!!M.sheenColorMap,te=Vt&&!!M.sheenRoughnessMap,Q=!!M.specularMap,ge=!!M.specularColorMap,D=!!M.specularIntensityMap,re=nt&&!!M.transmissionMap,j=nt&&!!M.thicknessMap,we=!!M.gradientMap,ae=!!M.alphaMap,pe=M.alphaTest>0,Ne=!!M.alphaHash,at=!!M.extensions,xe=vi;M.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Be=B?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,pt={shaderID:fe,shaderType:M.type,shaderName:M.name,vertexShader:Qe,fragmentShader:ee,defines:M.defines,customVertexShaderID:Ie,customFragmentShaderID:ze,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:$,batching:kt,batchingColor:kt&&P._colorsTexture!==null,instancing:et,instancingColor:et&&P.instanceColor!==null,instancingMorph:et&&P.morphTexture!==null,outputColorSpace:Ke===null?i.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:ie,envMap:Te,envMapMode:Te&&G.mapping,envMapPMREM:B,envMapMaxLod:B?Be.length-1:null,envMapSize:B?Be[0].width:null,aoMap:he,lightMap:me,bumpMap:ye,normalMap:ne,displacementMap:Xe,emissiveMap:qe,normalMapObjectSpace:ne&&M.normalMapType===af,normalMapTangentSpace:ne&&M.normalMapType===uc,packedNormalMap:ne&&M.normalMapType===uc&&M2(M.normalMap.format),metalnessMap:lt,roughnessMap:vt,anisotropy:Ct,anisotropyMap:dt,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Jt,diffuseRoughnessMap:_e,dispersion:gt,retroreflection:qt,iridescence:be,iridescenceMap:q,iridescenceThicknessMap:se,sheen:Vt,sheenColorMap:Ee,sheenRoughnessMap:te,specularMap:Q,specularColorMap:ge,specularIntensityMap:D,transmission:nt,transmissionMap:re,thicknessMap:j,gradientMap:we,opaque:M.transparent===!1&&M.blending===Ur&&M.alphaToCoverage===!1,alphaMap:ae,alphaTest:pe,alphaHash:Ne,combine:M.combine,mapUv:st&&f(M.map.channel),aoMapUv:he&&f(M.aoMap.channel),lightMapUv:me&&f(M.lightMap.channel),bumpMapUv:ye&&f(M.bumpMap.channel),normalMapUv:ne&&f(M.normalMap.channel),displacementMapUv:Xe&&f(M.displacementMap.channel),emissiveMapUv:qe&&f(M.emissiveMap.channel),metalnessMapUv:lt&&f(M.metalnessMap.channel),roughnessMapUv:vt&&f(M.roughnessMap.channel),anisotropyMapUv:dt&&f(M.anisotropyMap.channel),clearcoatMapUv:I&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:q&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(M.sheenRoughnessMap.channel),specularMapUv:Q&&f(M.specularMap.channel),specularColorMapUv:ge&&f(M.specularColorMap.channel),specularIntensityMapUv:D&&f(M.specularIntensityMap.channel),transmissionMapUv:re&&f(M.transmissionMap.channel),thicknessMapUv:j&&f(M.thicknessMap.channel),alphaMapUv:ae&&f(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ne||Ct),vertexNormals:!!L.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(st||ae),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||L.attributes.normal===void 0&&ne===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Oe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:z.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&At.getTransfer(M.map.colorSpace)===Ht,decodeVideoTextureEmissive:qe&&M.emissiveMap.isVideoTexture===!0&&At.getTransfer(M.emissiveMap.colorSpace)===Ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xt,flipSided:M.side===En,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:at&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&M.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function _(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)w.push(R),w.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(w,M),g(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function g(M,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function v(M){let w=d[M.type],R;if(w){let C=Gi[w];R=Sf.clone(C.uniforms)}else R=M.uniforms;return R}function x(M,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new y2(i,w,M,s),c.push(R),h.set(w,R)),R}function y(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:x,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function S2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function w2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let x=o(d,f,p,_,m,g);p.transmission>0?n.push(x):p.transparent===!0?s.push(x):t.push(x)}function c(d,f,p,_,m,g){let v=o(d,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||w2),n.length>1&&n.sort(f||Hf),s.length>1&&s.sort(f||Hf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function T2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wf,i.set(n,[a])):s>=r.length?(a=new Wf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ae};break;case"SpotLight":t={position:new U,direction:new U,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function A2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var R2=0;function C2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I2(i){let e=new E2,t=A2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ut,a=new ut;function o(c){let h=0,u=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,v=0,x=0,y=0,S=0,b=0,M=0,w=0,R=0,C=0;c.sort(C2);for(let z=0,Y=c.length;z<Y;z++){let L=c[z],W=L.color,Z=L.intensity,G=L.distance,fe=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xs?fe=L.shadow.map.texture:fe=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*Z,u+=W.g*Z,d+=W.b*Z;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],Z);C++}else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let le=L.shadow,ue=t.get(L);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[p]=ue,n.sunShadowMap[p]=fe;let Oe=le.getViewportCount();for(let Qe=0;Qe<Oe;Qe++)n.sunShadowMatrix[_+Qe]=le.getMatrix(Qe),n.sunShadowCascade[_+Qe]=le._cascadeData[Qe];_+=Oe,p++}n.sun[f]=$,f++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let le=L.shadow,ue=t.get(L);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,n.directionalShadow[m]=ue,n.directionalShadowMap[m]=fe,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=$,m++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(W).multiplyScalar(Z),$.distance=G,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[v]=$;let le=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,le.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=le.matrix,L.castShadow){let ue=t.get(L);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,n.spotShadow[v]=ue,n.spotShadowMap[v]=fe,M++}v++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(W).multiplyScalar(Z),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=$,x++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let le=L.shadow,ue=t.get(L);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,ue.shadowCameraNear=le.camera.near,ue.shadowCameraFar=le.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=fe,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=$,g++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(Z),$.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[y]=$,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==x||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==M||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=x,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=x,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=M,P.numSpotMaps=w,P.numLightProbes=C,n.version=R2++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,x=c.length;v<x;v++){let y=c[v];if(y.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Xf(i){let e=new I2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function P2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xf(i),e.set(s,[o])):r>=a.length?(o=new Xf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L2=`uniform sampler2D shadow_pass;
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
}`,N2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],U2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],qf=new ut,io=new U,ld=new U;function F2(i,e,t){let n=new us,s=new de,r=new de,a=new Yt,o=new Ir,l=new pl,c={},h=t.maxTextureSize,u={[ki]:En,[En]:ki,[xt]:xt},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:D2,fragmentShader:L2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ln(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(b,M,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Uu&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Bs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let Y=g!==this.type;Y&&M.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=b.length;L<W;L++){let Z=b[L],G=Z.shadow;if(G===void 0){it("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let fe=G.getFrameExtents();s.multiply(fe),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,G.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||Y===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Nr){if(Z.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new kn(s.x,s.y,{format:xs,type:ei,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new yi(s.x,s.y,mi),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=Qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn}else Z.isPointLight?(G.map=new ro(s.x),G.map.depthTexture=new Pa(s.x,si)):(G.map=new kn(s.x,s.y),G.map.depthTexture=new yi(s.x,s.y,si)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=Qi,this.type===ks?(G.map.depthTexture.compareFunction=$?Zh:Yh,G.map.depthTexture.minFilter=Kn,G.map.depthTexture.magFilter=Kn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let le=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,w);let ue=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Oe=0;Oe<le;Oe++){let Qe=G.getCamera(Oe);if(Z.isPointLight){let ee=G.camera,Ie=G.matrix,ze=Z.distance||ee.far;ze!==ee.far&&(ee.far=ze,ee.updateProjectionMatrix()),io.setFromMatrixPosition(Z.matrixWorld),ee.position.copy(io),ld.copy(ee.position),ld.add(N2[Oe]),ee.up.copy(U2[Oe]),ee.lookAt(ld),ee.updateMatrixWorld(),Ie.makeTranslation(-io.x,-io.y,-io.z),qf.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),G._frustum.setFromProjectionMatrix(qf,ee.coordinateSystem,ee.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Oe),i.clear();else{Oe===0&&(i.setRenderTarget(G.map),i.clear());let ee=G.getViewport(Oe);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),z.viewport(a)}n=G.getFrustum(Oe),y(M,w,Qe,Z,ue,this.type)}G.isPointLightShadow!==!0&&this.type===Nr&&v(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,C,P)};function v(b,M){let w=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new kn(s.x,s.y,{format:xs,type:ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,w,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,w,f,_,null)}function x(b,M,w,R){let C=null,P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let z=C.uuid,Y=M.uuid,L=c[z];L===void 0&&(L={},c[z]=L);let W=L[Y];W===void 0&&(W=C.clone(),L[Y]=W,M.addEventListener("dispose",S)),C=W}if(C.visible=M.visible,C.wireframe=M.wireframe,R===Nr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=w}return C}function y(b,M,w,R,C,P){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Nr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let L=e.update(b),W=b.material;if(Array.isArray(W)){let Z=L.groups;for(let G=0,fe=Z.length;G<fe;G++){let $=Z[G],le=W[$.materialIndex];if(le&&le.visible){let ue=x(b,le,R,P);b.onBeforeShadow(i,b,M,w,L,ue,$),i.renderBufferDirect(w,null,L,ue,b,$),b.onAfterShadow(i,b,M,w,L,ue,$)}}}else if(W.visible){let Z=x(b,W,R,P);b.onBeforeShadow(i,b,M,w,L,Z,null),i.renderBufferDirect(w,null,L,Z,b,null),b.onAfterShadow(i,b,M,w,L,Z,null)}}let Y=b.children;for(let L=0,W=Y.length;L<W;L++)y(Y[L],M,w,R,C,P)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],C=b.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function O2(i,e){function t(){let D=!1,re=new Yt,j=null,we=new Yt(0,0,0,0);return{setMask:function(ae){j!==ae&&!D&&(i.colorMask(ae,ae,ae,ae),j=ae)},setLocked:function(ae){D=ae},setClear:function(ae,pe,Ne,at,xe){xe===!0&&(ae*=at,pe*=at,Ne*=at),re.set(ae,pe,Ne,at),we.equals(re)===!1&&(i.clearColor(ae,pe,Ne,at),we.copy(re))},reset:function(){D=!1,j=null,we.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,j=null,we=null,ae=null;return{setReversed:function(pe){if(re!==pe){let Ne=e.get("EXT_clip_control");pe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),re=pe;let at=ae;ae=null,this.setClear(at)}},getReversed:function(){return re},setTest:function(pe){pe?De(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(pe){j!==pe&&!D&&(i.depthMask(pe),j=pe)},setFunc:function(pe){if(re&&(pe=gf[pe]),we!==pe){switch(pe){case Jo:i.depthFunc(i.NEVER);break;case _r:i.depthFunc(i.ALWAYS);break;case $o:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=pe}},setLocked:function(pe){D=pe},setClear:function(pe){ae!==pe&&(ae=pe,re&&(pe=1-pe),i.clearDepth(pe))},reset:function(){D=!1,j=null,we=null,ae=null,re=!1}}}function s(){let D=!1,re=null,j=null,we=null,ae=null,pe=null,Ne=null,at=null,xe=null;return{setTest:function(Be){D||(Be?De(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(Be){re!==Be&&!D&&(i.stencilMask(Be),re=Be)},setFunc:function(Be,pt,Re){(j!==Be||we!==pt||ae!==Re)&&(i.stencilFunc(Be,pt,Re),j=Be,we=pt,ae=Re)},setOp:function(Be,pt,Re){(pe!==Be||Ne!==pt||at!==Re)&&(i.stencilOp(Be,pt,Re),pe=Be,Ne=pt,at=Re)},setLocked:function(Be){D=Be},setClear:function(Be){xe!==Be&&(i.clearStencil(Be),xe=Be)},reset:function(){D=!1,re=null,j=null,we=null,ae=null,pe=null,Ne=null,at=null,xe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,x=null,y=null,S=null,b=null,M=null,w=new Ae(0,0,0),R=0,C=!1,P=null,z=null,Y=null,L=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,fe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec($)[1]),G=fe>=1):$.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=fe>=2);let le=null,ue={},Oe=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),ee=new Yt().fromArray(Oe),Ie=new Yt().fromArray(Qe);function ze(D,re,j,we){let ae=new Uint8Array(4),pe=i.createTexture();i.bindTexture(D,pe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<j;Ne++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(re+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return pe}let Ke={};Ke[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Ke[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ke[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(i.DEPTH_TEST),a.setFunc(yr),ye(!1),ne(Eh),De(i.CULL_FACE),he(Bs);function De(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function et(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function kt(D,re){return d[D]!==re?(i.bindFramebuffer(D,re),d[D]=re,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function st(D,re){let j=p,we=!1;if(D){j=f.get(re),j===void 0&&(j=[],f.set(re,j));let ae=D.textures;if(j.length!==ae.length||j[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ne=ae.length;pe<Ne;pe++)j[pe]=i.COLOR_ATTACHMENT0+pe;j.length=ae.length,we=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,we=!0);we&&i.drawBuffers(j)}function ie(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Te={[zs]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};Te[Bu]=i.MIN,Te[zu]=i.MAX;let B={[Gu]:i.ZERO,[Vu]:i.ONE,[Hu]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[Qu]:i.ONE_MINUS_CONSTANT_ALPHA};function he(D,re,j,we,ae,pe,Ne,at,xe,Be){if(D===Bs){m===!0&&(et(i.BLEND),m=!1);return}if(m===!1&&(De(i.BLEND),m=!0),D!==Fu){if(D!==g||Be!==C){if((v!==zs||S!==zs)&&(i.blendEquation(i.FUNC_ADD),v=zs,S=zs),Be)switch(D){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",D);break}else switch(D){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",D);break}x=null,y=null,b=null,M=null,w.set(0,0,0),R=0,g=D,C=Be}return}ae=ae||re,pe=pe||j,Ne=Ne||we,(re!==v||ae!==S)&&(i.blendEquationSeparate(Te[re],Te[ae]),v=re,S=ae),(j!==x||we!==y||pe!==b||Ne!==M)&&(i.blendFuncSeparate(B[j],B[we],B[pe],B[Ne]),x=j,y=we,b=pe,M=Ne),(at.equals(w)===!1||xe!==R)&&(i.blendColor(at.r,at.g,at.b,xe),w.copy(at),R=xe),g=D,C=!1}function me(D,re){D.side===xt?et(i.CULL_FACE):De(i.CULL_FACE);let j=D.side===En;re&&(j=!j),ye(j),D.blending===Ur&&D.transparent===!1?he(Bs):he(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;o.setTest(we),we&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function ne(D){D!==Lu?(De(i.CULL_FACE),D!==z&&(D===Eh?i.cullFace(i.BACK):D===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),z=D}function Xe(D){D!==Y&&(G&&i.lineWidth(D),Y=D)}function qe(D,re,j){D?(De(i.POLYGON_OFFSET_FILL),(L!==re||W!==j)&&(L=re,W=j,a.getReversed()&&(re=-re,j=-j),i.polygonOffset(re,j))):et(i.POLYGON_OFFSET_FILL)}function lt(D){D?De(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function vt(D){D===void 0&&(D=i.TEXTURE0+Z-1),le!==D&&(i.activeTexture(D),le=D)}function Ct(D,re,j){j===void 0&&(le===null?j=i.TEXTURE0+Z-1:j=le);let we=ue[j];we===void 0&&(we={type:void 0,texture:void 0},ue[j]=we),(we.type!==D||we.texture!==re)&&(le!==j&&(i.activeTexture(j),le=j),i.bindTexture(D,re||Ke[D]),we.type=D,we.texture=re)}function F(){let D=ue[le];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function qt(){try{i.texSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function be(){try{i.texSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function dt(){try{i.texStorage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function I(){try{i.texStorage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function T(){try{i.texImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function _e(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function q(D,re){u[D]!==re&&(i.pixelStorei(D,re),u[D]=re)}function se(D){ee.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function Ee(D){Ie.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ie.copy(D))}function te(D,re){let j=c.get(re);j===void 0&&(j=new WeakMap,c.set(re,j));let we=j.get(D);we===void 0&&(we=i.getUniformBlockIndex(re,D.name),i.uniformBlockBinding(re,we,we),j.set(D,we))}function Q(D,re,j){let ae=c.get(re).get(D);l[ae]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,j),l[ae]=j)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,ue={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,x=null,y=null,S=null,b=null,M=null,w=new Ae(0,0,0),R=0,C=!1,P=null,z=null,Y=null,L=null,W=null,ee.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:et,bindFramebuffer:kt,drawBuffers:st,useProgram:ie,setBlending:he,setMaterial:me,setFlipSided:ye,setCullFace:ne,setLineWidth:Xe,setPolygonOffset:qe,setScissorTest:lt,activeTexture:vt,bindTexture:Ct,unbindTexture:F,compressedTexImage2D:Jt,compressedTexImage3D:gt,texImage2D:T,texImage3D:V,pixelStorei:q,getParameter:_e,updateUBOMapping:te,uniformBlockBinding:Q,texStorage2D:dt,texStorage3D:I,texSubImage2D:qt,texSubImage3D:be,compressedTexSubImage2D:Vt,compressedTexSubImage3D:nt,scissor:se,viewport:Ee,reset:ge}}function k2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):xa("canvas")}function v(I,T,V){let _e=1,q=dt(I);if((q.width>V||q.height>V)&&(_e=V/Math.max(q.width,q.height)),_e<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let se=Math.floor(_e*q.width),Ee=Math.floor(_e*q.height);d===void 0&&(d=g(se,Ee));let te=T?g(se,Ee):d;return te.width=se,te.height=Ee,te.getContext("2d").drawImage(I,0,0,se,Ee),it("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+se+"x"+Ee+")."),te}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),I;return I}function x(I){return I.generateMipmaps}function y(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,T,V,_e,q,se=!1){if(I!==null){if(i[I]!==void 0)return i[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ee;_e&&(Ee=e.get("EXT_texture_norm16"),Ee||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=T;if(T===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8),V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.R16_EXT),V===i.SHORT&&Ee&&(te=Ee.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),T===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8),V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RG16_EXT),V===i.SHORT&&Ee&&(te=Ee.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RGB16_EXT),V===i.SHORT&&Ee&&(te=Ee.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),T===i.RGBA){let Q=se?ga:At.getTransfer(q);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=Q===Ht?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Ee&&(te=Ee.RGBA16_EXT),V===i.SHORT&&Ee&&(te=Ee.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function M(I,T){let V;return I?T===null||T===si||T===Vs?V=i.DEPTH24_STENCIL8:T===mi?V=i.DEPTH32F_STENCIL8:T===Or&&(V=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===si||T===Vs?V=i.DEPTH_COMPONENT24:T===mi?V=i.DEPTH_COMPONENT32F:T===Or&&(V=i.DEPTH_COMPONENT16),V}function w(I,T){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),_.register(I,T,T)}function C(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function P(I){Y(I.target)}function z(I){L(I.target)}function Y(I){I.removeEventListener("dispose",P),C(I),Z(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",z),C(I),fe(I)}function W(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):Y(T))}p.clear(),u.clear()}function Z(I){let T=n.get(I);if(T.__webglInit===void 0)return;let V=I.source,_e=f.get(V);if(_e){let q=_e[T.__cacheKey];q.usedTimes--,q.usedTimes===0&&G(I),Object.keys(_e).length===0&&f.delete(V)}n.remove(I)}function G(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let V=I.source,_e=f.get(V);delete _e[T.__cacheKey],a.memory.textures--}function fe(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&Y(V),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let se=0;se<T.__webglFramebuffer[q].length;se++)i.deleteFramebuffer(T.__webglFramebuffer[q][se]);else i.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)i.deleteFramebuffer(T.__webglFramebuffer[q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _e=I.textures;for(let q=0,se=_e.length;q<se;q++){let Ee=n.get(_e[q]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(_e[q])}n.remove(I)}let $=0;function le(){$=0}function ue(){return $}function Oe(I){$=I}function Qe(){let I=$;return I>=s.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function ee(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Ie(I,T){let V=n.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let _e=I.image;if(_e===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{me(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function ze(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){me(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Ke(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){me(V,I,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function De(I,T){let V=n.get(I);if(I.version>0&&V.__version!==I.version){ye(V,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let et={[ds]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},kt={[Mn]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[Ja]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},st={[lf]:i.NEVER,[Jh]:i.ALWAYS,[cf]:i.LESS,[Yh]:i.LEQUAL,[hf]:i.EQUAL,[Zh]:i.GEQUAL,[df]:i.GREATER,[uf]:i.NOTEQUAL};function ie(I,T){if(T.type===mi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Kn||T.magFilter===Rl||T.magFilter===Ja||T.magFilter===es||T.minFilter===Kn||T.minFilter===Rl||T.minFilter===Ja||T.minFilter===es)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,et[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,et[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,et[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,kt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,kt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,st[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==Ja&&T.minFilter!==es||T.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Te(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),R(T));let _e=T.source,q=f.get(_e);q===void 0&&(q={},f.set(_e,q));let se=ee(T);if(se!==I.__cacheKey){q[se]===void 0&&(q[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),q[se].usedTimes++;let Ee=q[I.__cacheKey];Ee!==void 0&&(q[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&G(T)),I.__cacheKey=se,I.__webglTexture=q[se].texture}return V}function B(I,T,V){return Math.floor(Math.floor(I/V)/T)}function he(I,T,V,_e){let se=I.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,_e,T.data);else{se.sort((D,re)=>D.start-re.start);let Ee=0;for(let D=1;D<se.length;D++){let re=se[Ee],j=se[D],we=re.start+re.count,ae=B(j.start,T.width,4),pe=B(re.start,T.width,4);j.start<=we+1&&ae===pe&&B(j.start+j.count-1,T.width,4)===ae?re.count=Math.max(re.count,j.start+j.count-re.start):(++Ee,se[Ee]=j)}se.length=Ee+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let D=0,re=se.length;D<re;D++){let j=se[D],we=Math.floor(j.start/4),ae=Math.ceil(j.count/4),pe=we%T.width,Ne=Math.floor(we/T.width),at=ae,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,pe,Ne,at,xe,V,_e,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function me(I,T,V){let _e=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_e=i.TEXTURE_3D);let q=Te(I,T),se=T.source;t.bindTexture(_e,I.__webglTexture,i.TEXTURE0+V);let Ee=n.get(se);if(se.version!==Ee.__version||q===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xe=At.getPrimaries(At.workingColorSpace),Be=T.colorSpace===ns?null:At.getPrimaries(T.colorSpace),pt=T.colorSpace===ns||xe===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=v(T.image,!1,s.maxTextureSize);Q=nt(T,Q);let ge=r.convert(T.format,T.colorSpace),D=r.convert(T.type),re=b(T.internalFormat,ge,D,T.normalized,T.colorSpace,T.isVideoTexture);ie(_e,T);let j,we=T.mipmaps,ae=T.isVideoTexture!==!0,pe=Ee.__version===void 0||q===!0,Ne=se.dataReady,at=w(T,Q);if(T.isDepthTexture)re=M(T.format===ts,T.type),pe&&(ae?t.texStorage2D(i.TEXTURE_2D,1,re,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,re,Q.width,Q.height,0,ge,D,null));else if(T.isDataTexture)if(we.length>0){ae&&pe&&t.texStorage2D(i.TEXTURE_2D,at,re,we[0].width,we[0].height);for(let xe=0,Be=we.length;xe<Be;xe++)j=we[xe],ae?Ne&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,j.width,j.height,ge,D,j.data):t.texImage2D(i.TEXTURE_2D,xe,re,j.width,j.height,0,ge,D,j.data);T.generateMipmaps=!1}else ae?(pe&&t.texStorage2D(i.TEXTURE_2D,at,re,Q.width,Q.height),Ne&&he(T,Q,ge,D)):t.texImage2D(i.TEXTURE_2D,0,re,Q.width,Q.height,0,ge,D,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,re,we[0].width,we[0].height,Q.depth);for(let xe=0,Be=we.length;xe<Be;xe++)if(j=we[xe],T.format!==Mi)if(ge!==null)if(ae){if(Ne)if(T.layerUpdates.size>0){let pt=ad(j.width,j.height,T.format,T.type);for(let Re of T.layerUpdates){let Bt=j.data.subarray(Re*pt/j.data.BYTES_PER_ELEMENT,(Re+1)*pt/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Re,j.width,j.height,1,ge,Bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,j.width,j.height,Q.depth,ge,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,re,j.width,j.height,Q.depth,0,j.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,j.width,j.height,Q.depth,ge,D,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,re,j.width,j.height,Q.depth,0,ge,D,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&pe&&t.texStorage2D(i.TEXTURE_2D,at,re,we[0].width,we[0].height);for(let xe=0,Be=we.length;xe<Be;xe++)j=we[xe],T.format!==Mi?ge!==null?ae?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,j.width,j.height,ge,j.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,re,j.width,j.height,0,j.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ne&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,j.width,j.height,ge,D,j.data):t.texImage2D(i.TEXTURE_2D,xe,re,j.width,j.height,0,ge,D,j.data)}else if(T.isDataArrayTexture)if(ae){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,re,Q.width,Q.height,Q.depth),Ne)if(T.layerUpdates.size>0){let xe=ad(Q.width,Q.height,T.format,T.type);for(let Be of T.layerUpdates){let pt=Q.data.subarray(Be*xe/Q.data.BYTES_PER_ELEMENT,(Be+1)*xe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,Q.width,Q.height,1,ge,D,pt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(T.isData3DTexture)ae?(pe&&t.texStorage3D(i.TEXTURE_3D,at,re,Q.width,Q.height,Q.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)):t.texImage3D(i.TEXTURE_3D,0,re,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(T.isFramebufferTexture){if(pe)if(ae)t.texStorage2D(i.TEXTURE_2D,at,re,Q.width,Q.height);else{let xe=Q.width,Be=Q.height;for(let pt=0;pt<at;pt++)t.texImage2D(i.TEXTURE_2D,pt,re,xe,Be,0,ge,D,null),xe>>=1,Be>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),Q.parentNode!==xe){xe.appendChild(Q),u.add(T),xe.onpaint=Be=>{let pt=Be.changedElements;for(let Re of u)pt.includes(Re.image)&&(Re.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let pt=i.RGBA,Re=i.RGBA,Bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pt,Re,Bt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ae&&pe){let xe=dt(we[0]);t.texStorage2D(i.TEXTURE_2D,at,re,xe.width,xe.height)}for(let xe=0,Be=we.length;xe<Be;xe++)j=we[xe],ae?Ne&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ge,D,j):t.texImage2D(i.TEXTURE_2D,xe,re,ge,D,j);T.generateMipmaps=!1}else if(ae){if(pe){let xe=dt(Q);t.texStorage2D(i.TEXTURE_2D,at,re,xe.width,xe.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,D,Q)}else t.texImage2D(i.TEXTURE_2D,0,re,ge,D,Q);x(T)&&T.mipmapsAutoUpdate===!0&&y(_e),Ee.__version=se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ye(I,T,V){if(T.image.length!==6)return;let _e=Te(I,T),q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let se=n.get(q);if(q.version!==se.__version||_e===!0){t.activeTexture(i.TEXTURE0+V);let Ee=At.getPrimaries(At.workingColorSpace),te=T.colorSpace===ns?null:At.getPrimaries(T.colorSpace),Q=T.colorSpace===ns||Ee===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,re=[];for(let Re=0;Re<6;Re++)!ge&&!D?re[Re]=v(T.image[Re],!0,s.maxCubemapSize):re[Re]=D?T.image[Re].image:T.image[Re],re[Re]=nt(T,re[Re]);let j=re[0],we=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),pe=b(T.internalFormat,we,ae,T.normalized,T.colorSpace),Ne=T.isVideoTexture!==!0,at=se.__version===void 0||_e===!0,xe=q.dataReady,Be=w(T,j);ie(i.TEXTURE_CUBE_MAP,T);let pt;if(T.isDepthTexture){if(pe=M(T.format===ts,T.type),at)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,j.width,j.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,pe,j.width,j.height,0,we,ae,null)}else if(ge){Ne&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,pe,j.width,j.height);for(let Re=0;Re<6;Re++){pt=re[Re].mipmaps;for(let Bt=0;Bt<pt.length;Bt++){let tn=pt[Bt];T.format!==Mi?we!==null?Ne?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt,0,0,tn.width,tn.height,we,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt,pe,tn.width,tn.height,0,tn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt,0,0,tn.width,tn.height,we,ae,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt,pe,tn.width,tn.height,0,we,ae,tn.data)}}}else{if(pt=T.mipmaps,Ne&&at){pt.length>0&&Be++;let Re=dt(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,pe,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(D){Ne?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,re[Re].width,re[Re].height,we,ae,re[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,pe,re[Re].width,re[Re].height,0,we,ae,re[Re].data);for(let Bt=0;Bt<pt.length;Bt++){let zn=pt[Bt].image[Re].image;Ne?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt+1,0,0,zn.width,zn.height,we,ae,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt+1,pe,zn.width,zn.height,0,we,ae,zn.data)}}else{Ne?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,we,ae,re[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,pe,we,ae,re[Re]);for(let Bt=0;Bt<pt.length;Bt++){let tn=pt[Bt];Ne?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt+1,0,0,we,ae,tn.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Bt+1,pe,we,ae,tn.image[Re])}}}x(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),se.__version=q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ne(I,T,V,_e,q,se){let Ee=r.convert(V.format,V.colorSpace),te=r.convert(V.type),Q=b(V.internalFormat,Ee,te,V.normalized,V.colorSpace),ge=n.get(T),D=n.get(V);if(D.__renderTarget=T,!ge.__hasExternalTextures){let re=Math.max(1,T.width>>se),j=Math.max(1,T.height>>se);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,se,Q,re,j,T.depth,0,Ee,te,null):t.texImage2D(q,se,Q,re,j,0,Ee,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,q,D.__webglTexture,0,qt(T)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,q,D.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(I,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let _e=T.depthTexture,q=_e&&_e.isDepthTexture?_e.type:null,se=M(T.stencilBuffer,q),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(T),se,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,I)}else{let _e=T.textures;for(let q=0;q<_e.length;q++){let se=_e[q],Ee=r.convert(se.format,se.colorSpace),te=r.convert(se.type),Q=b(se.internalFormat,Ee,te,se.normalized,se.colorSpace);be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(T),Q,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(I,T,V){let _e=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(T.depthTexture);q.__renderTarget=T;let se=_e?T.depthTexture.image[0]:T.depthTexture.image;(!q.__webglTexture||se.width!==T.width||se.height!==T.height)&&(se.width=T.width,se.height=T.height,T.depthTexture.needsUpdate=!0),_e?De(T.depthTexture,0):Ie(T.depthTexture,0);let Ee=q.__webglTexture,te=qt(T),Q=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ge=T.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qi)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,Ee,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,Ee,0);else if(T.depthTexture.format===ts)be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,Q,Ee,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ge,Q,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let _e=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_e){let q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_e.removeEventListener("dispose",q)};_e.addEventListener("dispose",q),T.__depthDisposeCallback=q}T.__boundDepthTexture=_e}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let _e=0;_e<6;_e++)qe(T.__webglFramebuffer[_e],I,_e);else I.texture.mipmaps.length>0?qe(T.__webglFramebuffer[0],I,0):qe(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[_e]),T.__webglDepthbuffer[_e]===void 0)T.__webglDepthbuffer[_e]=i.createRenderbuffer(),Xe(T.__webglDepthbuffer[_e],I,!1);else{let q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,se)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Xe(T.__webglDepthbuffer,I,!1);else{let q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(I,T,V){let _e=n.get(I);T!==void 0&&ne(_e.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&lt(I)}function Ct(I){let T=I.texture,V=n.get(I),_e=n.get(T);I.addEventListener("dispose",z),R(I);let q=I.textures,se=I.isWebGLCubeRenderTarget===!0,Ee=q.length>1;if(Ee||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=T.version,a.memory.textures++),se){V.__webglFramebuffer=[];for(let te=0;te<6;te++)if(T.mipmaps.length>0){V.__webglFramebuffer[te]=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[te][Q]=i.createFramebuffer()}else V.__webglFramebuffer[te]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let te=0;te<T.mipmaps.length;te++)V.__webglFramebuffer[te]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let te=0,Q=q.length;te<Q;te++){let ge=n.get(q[te]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&be(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let te=0;te<q.length;te++){let Q=q[te];V.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[te]);let ge=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),re=b(Q.internalFormat,ge,D,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),j=qt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,re,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,V.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),ie(i.TEXTURE_CUBE_MAP,T);for(let te=0;te<6;te++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ne(V.__webglFramebuffer[te][Q],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Q);else ne(V.__webglFramebuffer[te],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);x(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let te=0,Q=q.length;te<Q;te++){let ge=q[te],D=n.get(ge),re=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,D.__webglTexture),ie(re,ge),ne(V.__webglFramebuffer,I,ge,i.COLOR_ATTACHMENT0+te,re,0),x(ge)&&y(re)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,_e.__webglTexture),ie(te,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ne(V.__webglFramebuffer[Q],I,T,i.COLOR_ATTACHMENT0,te,Q);else ne(V.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,te,0);x(T)?y(te):T.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&lt(I)}function F(I){let T=I.textures;for(let V=0,_e=T.length;V<_e;V++){let q=T[V];if(x(q)&&q.mipmapsAutoUpdate===!0){let se=S(I),Ee=n.get(q).__webglTexture;t.bindTexture(se,Ee),y(se),t.unbindTexture()}}}let Jt=[];function gt(I){if(I.samples>0){if(be(I)===!1){let T=I.textures,V=I.width,_e=I.height,q=i.COLOR_BUFFER_BIT,se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(I),te=T.length>1;if(te)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);let D=n.get(T[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,V,_e,0,0,V,_e,q,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+ge),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Jt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);let D=n.get(T[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function qt(I){return Math.min(s.maxSamples,I.samples)}function be(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Vt(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function nt(I,T){let V=I.colorSpace,_e=I.format,q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Is&&V!==ns&&(At.getTransfer(V)===Ht?(_e!==Mi||q!==Yn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",V)),T}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=le,this.getTextureUnits=ue,this.setTextureUnits=Oe,this.setTexture2D=Ie,this.setTexture2DArray=ze,this.setTexture3D=Ke,this.setTextureCube=De,this.rebindTextures=vt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=be,this.dispose=W}function B2(i,e){function t(n,s=ns){let r,a=At.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===Mi)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===$a||n===ja||n===Ka||n===Qa)if(a===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===kl||n===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Gl||n===Vl||n===Hl||n===Wl||n===eo||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Gl)return a===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===jl||n===Kl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===to||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G2=`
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

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qn({vertexShader:z2,fragmentShader:G2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new md,g={},v=t.getContextAttributes(),x=null,y=null,S=[],b=[],M=new de,w=null,R=null,C=new Xn;C.viewport=new Yt;let P=new Xn;P.viewport=new Yt;let z=[C,P],Y=new Tl,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Ie=S[ee];return Ie===void 0&&(Ie=new wr,S[ee]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let Ie=S[ee];return Ie===void 0&&(Ie=new wr,S[ee]=Ie),Ie.getGripSpace()},this.getHand=function(ee){let Ie=S[ee];return Ie===void 0&&(Ie=new wr,S[ee]=Ie),Ie.getHandSpace()};function Z(ee){let Ie=b.indexOf(ee.inputSource);if(Ie===-1)return;let ze=S[Ie];ze!==void 0&&(ze.update(ee.inputSource,ee.frame,c||a),ze.dispatchEvent({type:ee.type,data:ee.inputSource}))}function G(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",fe);for(let ee=0;ee<S.length;ee++){let Ie=b[ee];Ie!==null&&(b[ee]=null,S[ee].disconnect(Ie))}L=null,W=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(x),f=null,d=null,u=null,s=null,y=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),R!==null){let ee=R.camera;ee.fov=R.fov,ee.zoom=R.zoom,ee.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",fe),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Ke=null,De=null;v.depth&&(De=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=v.stencil?ts:Qi,Ke=v.stencil?Vs:si);let et={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new kn(d.textureWidth,d.textureHeight,{format:Mi,type:Yn,depthTexture:new yi(d.textureWidth,d.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ze={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new kn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(ee){for(let Ie=0;Ie<ee.removed.length;Ie++){let ze=ee.removed[Ie],Ke=b.indexOf(ze);Ke>=0&&(b[Ke]=null,S[Ke].disconnect(ze))}for(let Ie=0;Ie<ee.added.length;Ie++){let ze=ee.added[Ie],Ke=b.indexOf(ze);if(Ke===-1){for(let et=0;et<S.length;et++)if(et>=b.length){b.push(ze),Ke=et;break}else if(b[et]===null){b[et]=ze,Ke=et;break}if(Ke===-1)break}let De=S[Ke];De&&De.connect(ze)}}function $(ee,Ie){Ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Ie=ee.near,ze=ee.far;m.texture!==null&&(m.depthNear>0&&(Ie=m.depthNear),m.depthFar>0&&(ze=m.depthFar)),Y.near=P.near=C.near=Ie,Y.far=P.far=C.far=ze,(L!==Y.near||W!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),L=Y.near,W=Y.far),Y.layers.mask=ee.layers.mask|6,C.layers.mask=Y.layers.mask&-5,P.layers.mask=Y.layers.mask&-3;let Ke=ee.parent,De=Y.cameras;$(Y,Ke);for(let et=0;et<De.length;et++)$(De[et],Ke);Y.projectionMatrix.copy(C.projectionMatrix),Y.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&ee.isPerspectiveCamera&&(R={camera:ee,fov:ee.fov,zoom:ee.zoom}),le(ee,Y,Ke)};function le(ee,Ie,ze){ze===null?ee.matrix.copy(Ie.matrixWorld):(ee.matrix.copy(ze.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Ie.projectionMatrix),ee.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=br*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(ee){return g[ee]};let ue=null;function Oe(ee,Ie){if(h=Ie.getViewerPose(c||a),p=Ie,h!==null){let ze=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ke=!1;ze.length!==Y.cameras.length&&(Y.cameras.length=0,Ke=!0);for(let st=0;st<ze.length;st++){let ie=ze[st],Te=null;if(f!==null)Te=f.getViewport(ie);else{let he=u.getViewSubImage(d,ie);Te=he.viewport,st===0&&(e.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(y))}let B=z[st];B===void 0&&(B=new Xn,B.layers.enable(st),B.viewport=new Yt,z[st]=B),B.matrix.fromArray(ie.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(ie.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(Te.x,Te.y,Te.width,Te.height),st===0&&(Y.matrix.copy(B.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ke===!0&&Y.cameras.push(B)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let st=u.getDepthInformation(ze[0]);st&&st.isValid&&st.texture&&m.init(st,s.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let st=0;st<ze.length;st++){let ie=ze[st].camera;if(ie){let Te=g[ie];Te||(Te=new Da,g[ie]=Te);let B=u.getCameraImage(ie);Te.sourceTexture=B}}}}for(let ze=0;ze<S.length;ze++){let Ke=b[ze],De=S[ze];Ke!==null&&De!==void 0&&De.update(Ke,Ie,c||a)}ue&&ue(ee,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),p=null}let Qe=new Yf;Qe.setAnimationLoop(Oe),this.setAnimationLoop=function(ee){ue=ee},this.dispose=function(){}}},V2=new ut,ip=new mt;ip.set(-1,0,0,0,1,0,0,0,1);function H2(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,id(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,x,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(V2.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ip),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W2(i,e,t,n){let s={},r={};function a(v,x){let y=x.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,x){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let S=x.program;n.updateUBOMapping(v,S);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let x=i.createBuffer(),y=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(v){let x=s[v.id],y=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,M=y.length;b<M;b++){let w=y[b];if(Array.isArray(w))for(let R=0,C=w.length;R<C;R++)h(w[R],b,R,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,x,y,S){if(d(v,x,y,S)===!0){let b=v.__offset,M=v.value;if(Array.isArray(M)){let w=0;for(let R=0;R<M.length;R++){let C=M[R],P=_(C,!0);u(C,v.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,x,y){typeof v=="number"||typeof v=="boolean"?x[y]=v:v.isMatrix3?(x[y]=v.elements[0],x[y+1]=v.elements[1],x[y+2]=v.elements[2],x[y+3]=0,x[y+4]=v.elements[3],x[y+5]=v.elements[4],x[y+6]=v.elements[5],x[y+7]=0,x[y+8]=v.elements[6],x[y+9]=v.elements[7],x[y+10]=v.elements[8],x[y+11]=0):ArrayBuffer.isView(v)?x.set(v.subarray(0,x.length-y),y):v.toArray(x,y)}function d(v,x,y,S){let b=v.value,M=x+"_"+y;if(Array.isArray(b)){S[M]===void 0&&(S[M]=[]);let w=S[M],R=!1;for(let C=0;C<b.length;C++)f(b[C],w,C)===!0&&(R=!0);return R}return f(b,S,M)}function f(v,x,y){if(x[y]===void 0)return typeof v=="number"||typeof v=="boolean"?x[y]=v:ArrayBuffer.isView(v)?x[y]=v.slice():x[y]=v.clone(),!0;{let S=x[y];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return x[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let x=v.uniforms,y=0,S=16;for(let M=0,w=x.length;M<w;M++){let R=Array.isArray(x[M])?x[M]:[x[M]];for(let C=0,P=R.length;C<P;C++){let z=R[C],Y=Array.isArray(z.value)?z.value:[z.value],L=Array.isArray(x[M])||Array.isArray(z.value),W=y;for(let G=0,fe=Y.length;G<fe;G++){let $=Y[G],le=_($,L),ue=y%S,Oe=ue%le.boundary,Qe=ue+Oe;y+=Oe,Qe!==0&&S-Qe<le.storage&&(y+=S-Qe),G===0&&(W=y),y+=le.storage}let Z=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Z((y-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}let b=y%S;return b>0&&(y+=S-b),v.__size=y,v.__cache={},this}function _(v,x){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let x=v.target;x.removeEventListener("dispose",m),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var X2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function q2(){return zi===null&&(zi=new Ar(X2,16,16,xs,ei),zi.name="DFG_LUT",zi.minFilter=Kn,zi.magFilter=Kn,zi.wrapS=Li,zi.wrapT=Li,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var gc=class{constructor(e={}){let{canvas:t=ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Yn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Ul,Nl,Ll]),g=new Set([Yn,si,Or,Vs,Il,Pl]),v=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,b=null,M=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,z=null,Y=null,L=null,W=null;this._outputColorSpace=vn;let Z=0,G=0,fe=null,$=-1,le=null,ue=new Yt,Oe=new Yt,Qe=null,ee=new Ae(0),Ie=0,ze=t.width,Ke=t.height,De=1,et=null,kt=null,st=new Yt(0,0,ze,Ke),ie=new Yt(0,0,ze,Ke),Te=!1,B=new us,he=new ol,me=!1,ye=!1,ne=new ut,Xe=new U,qe=new Yt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Ct(){return fe===null?De:1}let F=n;function Jt(E,O){return t.getContext(E,O)}let gt,qt,be,Vt,nt,dt,I,T,V,_e,q,se,Ee,te,Q,ge,D,re,j,we,ae,pe,Ne;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){let O="webgl2";if(F=Jt(O,E),F===null)throw Jt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(E){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),ct("WebGLRenderer: "+E.message),E}function at(){gt=new ix(F),gt.init(),ae=new B2(F,gt),qt=new qg(F,gt,e,ae),be=new O2(F,gt),qt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),Y=F.createFramebuffer(),L=F.createFramebuffer(),W=F.createFramebuffer(),Vt=new ax(F),nt=new S2,dt=new k2(F,gt,be,nt,qt,ae,Vt),I=new nx(C),T=new lm(F),pe=new Wg(F,T),V=new sx(F,T,Vt,pe),_e=new lx(F,V,T,pe,Vt),re=new ox(F,qt,dt),Q=new Yg(nt),q=new b2(C,I,gt,qt,pe,Q),se=new H2(C,nt),Ee=new T2,te=new P2(gt),D=new Hg(C,I,be,_e,p,l),ge=new F2(C,_e,qt),Ne=new W2(F,Vt,qt,be),j=new Xg(F,gt,Vt),we=new rx(F,gt,Vt),Vt.programs=q.programs,C.capabilities=qt,C.extensions=gt,C.properties=nt,C.renderLists=Ee,C.shadowMap=ge,C.state=be,C.info=Vt}_!==Yn&&(R=new hx(_,t.width,t.height,o,s,r));let xe=new gd(C,F);this.xr=xe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(E){E!==void 0&&(De=E,this.setSize(ze,Ke,!1))},this.getSize=function(E){return E.set(ze,Ke)},this.setSize=function(E,O,J=!0){if(xe.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=E,Ke=O,t.width=Math.floor(E*De),t.height=Math.floor(O*De),J===!0&&(t.style.width=E+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(ze*De,Ke*De).floor()},this.setDrawingBufferSize=function(E,O,J){ze=E,Ke=O,De=J,t.width=Math.floor(E*J),t.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(_===Yn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ue)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,O,J,H){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,O,J,H),be.viewport(ue.copy(st).multiplyScalar(Ct()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,O,J,H){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,O,J,H),be.scissor(Oe.copy(ie).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){be.setScissorTest(Te=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){kt=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let H=0;if(E){let X=!1;if(fe!==null){let Pe=fe.texture.format;X=m.has(Pe)}if(X){let Pe=fe.texture.type,Ye=g.has(Pe),Ce=D.getClearColor(),ke=D.getClearAlpha(),je=Ce.r,_t=Ce.g,Tt=Ce.b;Ye?(v[0]=je,v[1]=_t,v[2]=Tt,v[3]=ke,F.clearBufferuiv(F.COLOR,0,v)):(x[0]=je,x[1]=_t,x[2]=Tt,x[3]=ke,F.clearBufferiv(F.COLOR,0,x))}else H|=F.COLOR_BUFFER_BIT}O&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),D.dispose(),Ee.dispose(),te.dispose(),dt.dispose(),nt.dispose(),I.dispose(),_e.dispose(),V.dispose(),pe.dispose(),Ne.dispose(),q.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Od),xe.removeEventListener("sessionend",kd),Ms.stop()};function Be(E){E.preventDefault(),_a("WebGLRenderer: Context Lost."),P=!0}function pt(){_a("WebGLRenderer: Context Restored."),P=!1;let E=Vt.autoReset,O=ge.enabled,J=ge.autoUpdate,H=ge.needsUpdate,X=ge.type;at(),Vt.autoReset=E,ge.enabled=O,ge.autoUpdate=J,ge.needsUpdate=H,ge.type=X}function Re(E){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Bt(E){let O=E.target;O.removeEventListener("dispose",Bt),tn(O)}function tn(E){zn(E),nt.remove(E)}function zn(E){let O=nt.get(E).programs;O!==void 0&&(O.forEach(function(J){q.releaseProgram(J)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,H,X,Pe){O===null&&(O=lt);let Ye=X.isMesh&&X.matrixWorld.determinantAffine()<0,Ce=Dp(E,O,J,H,X);be.setMaterial(H,Ye);let ke=J.index,je=1;if(H.wireframe===!0){if(ke=V.getWireframeAttribute(J),ke===void 0)return;je=2}let _t=J.drawRange,Tt=J.attributes.position,Ze=_t.start*je,Et=(_t.start+_t.count)*je;Pe!==null&&(Ze=Math.max(Ze,Pe.start*je),Et=Math.min(Et,(Pe.start+Pe.count)*je)),ke!==null?(Ze=Math.max(Ze,0),Et=Math.min(Et,ke.count)):Tt!=null&&(Ze=Math.max(Ze,0),Et=Math.min(Et,Tt.count));let _n=Et-Ze;if(_n<0||_n===1/0)return;pe.setup(X,H,Ce,J,ke);let Qt,$t=j;if(ke!==null&&(Qt=T.get(ke),$t=we,$t.setIndex(Qt)),X.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*Ct()),$t.setMode(F.LINES)):$t.setMode(F.TRIANGLES);else if(X.isLine){let Gn=H.linewidth;Gn===void 0&&(Gn=1),be.setLineWidth(Gn*Ct()),X.isLineSegments?$t.setMode(F.LINES):X.isLineLoop?$t.setMode(F.LINE_LOOP):$t.setMode(F.LINE_STRIP)}else X.isPoints?$t.setMode(F.POINTS):X.isSprite&&$t.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))$t.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Gn=X._multiDrawStarts,Je=X._multiDrawCounts,$n=X._multiDrawCount,zt=ke?T.get(ke).bytesPerElement:1,bs=nt.get(H).currentProgram.getUniforms();for(let Vn=0;Vn<$n;Vn++)bs.setValue(F,"_gl_DrawID",Vn),$t.render(Gn[Vn]/zt,Je[Vn])}else if(X.isInstancedMesh)$t.renderInstances(Ze,_n,X.count);else if(J.isInstancedBufferGeometry){let Gn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Je=Math.min(J.instanceCount,Gn);$t.renderInstances(Ze,_n,Je)}else $t.render(Ze,_n)};function $r(E,O,J,H){z!==null&&E.isNodeMaterial&&z.setObject(H,E),me===!0&&Q.setState(E,J,!1),E.transparent===!0&&E.side===xt&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,Qr(E,O,H),E.side=ki,E.needsUpdate=!0,Qr(E,O,H),E.side=xt):Qr(E,O,H)}this.compile=function(E,O,J=null){J===null&&(J=E),z!==null&&z.renderStart(E,O,J),b=te.get(J),b.init(O),w.push(b),J.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),E!==J&&E.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),ye=this.localClippingEnabled,me=Q.init(this.clippingPlanes,ye),me===!0&&Q.setGlobalState(this.clippingPlanes,O),z!==null&&ge.render(b.state.shadowsArray,J,O);let H=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Pe=X.material;if(Pe)if(Array.isArray(Pe))for(let Ye=0;Ye<Pe.length;Ye++){let Ce=Pe[Ye];$r(Ce,J,O,X),H.add(Ce)}else $r(Pe,J,O,X),H.add(Pe)}),b=w.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(E,O,J=null){let H=this.compile(E,O,J);return new Promise(X=>{function Pe(){if(H.forEach(function(Ye){let ke=nt.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&H.delete(Ye)}),H.size===0){X(E);return}setTimeout(Pe,10)}gt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let jr=null;function Kr(E){jr&&jr(E)}function Od(){Ms.stop()}function kd(){Ms.start()}let Ms=new Yf;Ms.setAnimationLoop(Kr),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(E){jr=E,xe.setAnimationLoop(E),E===null?Ms.stop():Ms.start()},xe.addEventListener("sessionstart",Od),xe.addEventListener("sessionend",kd),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(E,O);let J=xe.enabled===!0&&xe.isPresenting===!0,H=R!==null&&(fe===null||J)&&R.begin(C,fe);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(O),O=xe.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,fe),b=te.get(E,w.length),b.init(O),b.state.textureUnits=dt.getTextureUnits(),w.push(b),ne.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?he.setFromArrayCamera(O):B.setFromProjectionMatrix(ne,_i,O.reversedDepth),ye=this.localClippingEnabled,me=Q.init(this.clippingPlanes,ye),S=Ee.get(E,M.length),S.init(),M.push(S),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Ye=C.xr.getDepthSensingMesh();Ye!==null&&Gc(Ye,O,-1/0,C.sortObjects)}Gc(E,O,0,C.sortObjects),S.finish(),z!==null&&z.updateLights(b.state.lightsArray),C.sortObjects===!0&&S.sort(et,kt),vt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,vt&&D.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&Q.beginShadows();let X=b.state.shadowsArray;if(ge.render(X,E,O),me===!0&&Q.endShadows(),(H&&R.hasRenderPass())===!1){let Ye=S.opaque,Ce=S.transmissive;if(b.setupLights(),O.isArrayCamera){let ke=O.cameras;if(Ce.length>0)for(let je=0,_t=ke.length;je<_t;je++){let Tt=ke[je];zd(Ye,Ce,E,Tt)}vt&&D.render(E);for(let je=0,_t=ke.length;je<_t;je++){let Tt=ke[je];Bd(S,E,Tt,Tt.viewport)}}else Ce.length>0&&zd(Ye,Ce,E,O),vt&&D.render(E),Bd(S,E,O)}fe!==null&&G===0&&(dt.updateMultisampleRenderTarget(fe),dt.updateRenderTargetMipmap(fe)),H&&R.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),pe.resetDefaultState(),$=-1,le=null,w.pop(),w.length>0?(b=w[w.length-1],dt.setTextureUnits(b.state.textureUnits),me===!0&&Q.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,z!==null&&z.renderEnd()};function Gc(E,O,J,H){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Ye=O.isArrayCamera?he:B;if(!E.frustumCulled||E.intersectsFrustum(Ye)){H&&qe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);let Ce=_e.update(E),ke=E.material;ke.visible&&S.push(E,Ce,ke,J,qe.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Ye=O.isArrayCamera?he:B;if(!E.frustumCulled||E.intersectsFrustum(Ye)){let Ce=_e.update(E),ke=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qe.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),qe.copy(Ce.boundingSphere.center)),qe.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(ke)){let je=Ce.groups;for(let _t=0,Tt=je.length;_t<Tt;_t++){let Ze=je[_t],Et=ke[Ze.materialIndex];Et&&Et.visible&&S.push(E,Ce,Et,J,qe.z,Ze,O)}}else ke.visible&&S.push(E,Ce,ke,J,qe.z,null,O)}}}let Pe=E.children;for(let Ye=0,Ce=Pe.length;Ye<Ce;Ye++)Gc(Pe[Ye],O,J,H)}function Bd(E,O,J,H){let{opaque:X,transmissive:Pe,transparent:Ye}=E;b.setupLightsView(J),me===!0&&Q.setGlobalState(C.clippingPlanes,J),H&&be.viewport(ue.copy(H)),X.length>0&&_o(X,O,J),Pe.length>0&&_o(Pe,O,J),Ye.length>0&&_o(Ye,O,J),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function zd(E,O,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ze=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new kn(1,1,{generateMipmaps:!0,type:Ze?ei:Yn,minFilter:es,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[H.id],Ye=H.viewport||ue;Pe.setSize(Ye.z*C.transmissionResolutionScale,Ye.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),ke=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(ee),Ie=C.getClearAlpha(),Ie<1&&C.setClearColor(16777215,.5),C.clear(),vt&&D.render(J);let _t=C.toneMapping;C.toneMapping=vi;let Tt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),me===!0&&Q.setGlobalState(C.clippingPlanes,H),_o(E,J,H),dt.updateMultisampleRenderTarget(Pe),dt.updateRenderTargetMipmap(Pe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Et=0,_n=O.length;Et<_n;Et++){let Qt=O[Et],{object:$t,geometry:Gn,material:Je,group:$n}=Qt;if(Je.side===xt&&$t.layers.test(H.layers)){let zt=Je.side;Je.side=En,Je.needsUpdate=!0,Gd($t,J,H,Gn,Je,$n),Je.side=zt,Je.needsUpdate=!0,Ze=!0}}Ze===!0&&(dt.updateMultisampleRenderTarget(Pe),dt.updateRenderTargetMipmap(Pe))}C.setRenderTarget(Ce,ke,je),C.setClearColor(ee,Ie),Tt!==void 0&&(H.viewport=Tt),C.toneMapping=_t}function _o(E,O,J){let H=O.isScene===!0?O.overrideMaterial:null;for(let X=0,Pe=E.length;X<Pe;X++){let Ye=E[X],{object:Ce,geometry:ke,group:je}=Ye,_t=Ye.material;_t.allowOverride===!0&&H!==null&&(_t=H),Ce.layers.test(J.layers)&&Gd(Ce,O,J,ke,_t,je)}}function Gd(E,O,J,H,X,Pe){z!==null&&X.isNodeMaterial&&z.setObject(E,X),E.onBeforeRender(C,O,J,H,X,Pe),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(C,O,J,H,E,Pe),X.transparent===!0&&X.side===xt&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,C.renderBufferDirect(J,O,H,X,E,Pe),X.side=ki,X.needsUpdate=!0,C.renderBufferDirect(J,O,H,X,E,Pe),X.side=xt):C.renderBufferDirect(J,O,H,X,E,Pe),E.onAfterRender(C,O,J,H,X,Pe)}function Vd(E){let O=0;for(let J of E)J.texture!==null&&O++;return O}function Qr(E,O,J){O.isScene!==!0&&(O=lt);let H=nt.get(E),X=b.state.lights,Pe=b.state.shadowsArray,Ye=X.state.version,Ce=q.getParameters(E,X.state,Pe,O,J,b.state.lightProbeGridArray),ke=q.getProgramCacheKey(Ce),je=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let _t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=I.get(E.envMap||H.environment,_t),H.envMapRotation=H.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",Bt),je=new Map,H.programs=je,H.programVariants=new Map);let Tt=je.get(ke);if(Tt!==void 0){if(H.currentProgram===Tt&&H.lightsStateVersion===Ye)return Wd(E,Ce),Tt}else Ce.uniforms=q.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,J,Ce),E.onBeforeCompile(Ce,C),Tt=q.acquireProgram(Ce,ke),je.set(ke,Tt),H.uniforms=Ce.uniforms;let Ze=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ze.clippingPlanes=Q.uniform),Wd(E,Ce),H.needsLights=Np(E),H.lightsStateVersion=Ye,H.needsLights&&(Ze.ambientLightColor.value=X.state.ambient,Ze.lightProbe.value=X.state.probe,Ze.sunLights.value=X.state.sun,Ze.sunLightShadows.value=X.state.sunShadow,Ze.directionalLights.value=X.state.directional,Ze.directionalLightShadows.value=X.state.directionalShadow,Ze.spotLights.value=X.state.spot,Ze.spotLightShadows.value=X.state.spotShadow,Ze.rectAreaLights.value=X.state.rectArea,Ze.ltc_1.value=X.state.rectAreaLTC1,Ze.ltc_2.value=X.state.rectAreaLTC2,Ze.pointLights.value=X.state.point,Ze.pointLightShadows.value=X.state.pointShadow,Ze.hemisphereLights.value=X.state.hemi,Ze.sunShadowMatrix.value=X.state.sunShadowMatrix,Ze.sunShadowCascade.value=X.state.sunShadowCascade,Ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ze.spotLightMatrix.value=X.state.spotLightMatrix,Ze.spotLightMap.value=X.state.spotLightMap,Ze.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=Vd(b.state.lightProbeGridArray),H.currentProgram=Tt,H.uniformsList=null,Tt}function Pp(E,O,J,H,X){let Pe=nt.get(E),Ye=Pe.currentProgram.id+","+H+","+X,Ce=Pe.programVariants.get(Ye);return Ce===void 0?(Ce=Qr(E,O,J),Pe.programVariants.set(Ye,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=H,Pe.toneMapping=X),Ce}function Hd(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=kr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Wd(E,O){let J=nt.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Dp(E,O,J,H,X){O.isScene!==!0&&(O=lt),dt.resetTextureUnits();let Pe=O.fog,Ye=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,Ce=fe===null?C.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:At.workingColorSpace,ke=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,je=I.get(H.envMap||Ye,ke),_t=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Tt=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ze=!!J.morphAttributes.position,Et=!!J.morphAttributes.normal,_n=!!J.morphAttributes.color,Qt=vi;H.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Qt=C.toneMapping);let $t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Gn=$t!==void 0?$t.length:0,Je=nt.get(H),$n=b.state.lights;if(me===!0&&(ye===!0||E!==le)){let hn=E===le&&H.id===$;Q.setState(H,E,hn)}let zt=!1,bs=!1;H.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==$n.state.version||X.isBatchedMesh&&Je.batching===!1||!X.isBatchedMesh&&Je.batching===!0||X.isBatchedMesh&&Je.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Je.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Je.instancing===!1||!X.isInstancedMesh&&Je.instancing===!0||X.isSkinnedMesh&&Je.skinning===!1||!X.isSkinnedMesh&&Je.skinning===!0||X.isInstancedMesh&&Je.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Je.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Je.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Je.instancingMorph===!1&&X.morphTexture!==null||Je.envMap!==je||H.fog===!0&&Je.fog!==Pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Q.numPlanes||Je.numIntersection!==Q.numIntersection)||Je.vertexAlphas!==_t||Je.vertexTangents!==Tt||Je.morphTargets!==Ze||Je.morphNormals!==Et||Je.morphColors!==_n||Je.morphTargetsCount!==Gn||Je.numLightProbeGrids!==Vd(b.state.lightProbeGridArray)?zt=!0:(Je.outputColorSpace!==Ce||Je.toneMapping!==Qt)&&(bs=!0):(zt=!0,Je.__version=H.version);let Vn=Je.currentProgram;(zt===!0||bs===!0)&&(Vn=bs===!0?Pp(H,O,X,Ce,Qt):Qr(H,O,X),z&&H.isNodeMaterial&&z.onUpdateProgram(H,Vn,Je));let yo=!1,rs=!1,Ss=!1,Nt=Vn.getUniforms(),Fn=Je.uniforms;if(be.useProgram(Vn.program)&&(yo=!0,rs=!0,Ss=!0),H.id!==$&&($=H.id,rs=!0),yo||le!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Nt.setValue(F,"projectionMatrix",E.projectionMatrix),Nt.setValue(F,"viewMatrix",E.matrixWorldInverse);let Pn=Nt.map.cameraPosition;Pn!==void 0&&Pn.setValue(F,Xe.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&Nt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Nt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),le!==E&&(le=E,rs=!0,Ss=!0)}if(Je.needsLights&&($n.state.sunShadowMap.length>0&&Nt.setValue(F,"sunShadowMap",$n.state.sunShadowMap,dt),$n.state.directionalShadowMap.length>0&&Nt.setValue(F,"directionalShadowMap",$n.state.directionalShadowMap,dt),$n.state.spotShadowMap.length>0&&Nt.setValue(F,"spotShadowMap",$n.state.spotShadowMap,dt),$n.state.pointShadowMap.length>0&&Nt.setValue(F,"pointShadowMap",$n.state.pointShadowMap,dt)),X.isSkinnedMesh){Nt.setOptional(F,X,"bindMatrix"),Nt.setOptional(F,X,"bindMatrixInverse");let hn=X.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Nt.setValue(F,"boneTexture",hn.boneTexture,dt))}X.isBatchedMesh&&(Nt.setOptional(F,X,"batchingTexture"),Nt.setValue(F,"batchingTexture",X._matricesTexture,dt),Nt.setOptional(F,X,"batchingIdTexture"),Nt.setValue(F,"batchingIdTexture",X._indirectTexture,dt),Nt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Nt.setValue(F,"batchingColorTexture",X._colorsTexture,dt));let bi=J.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&re.update(X,J,Vn),(rs||Je.receiveShadow!==X.receiveShadow)&&(Je.receiveShadow=X.receiveShadow,Nt.setValue(F,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(Fn.envMapIntensity.value=O.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=q2()),rs){if(Nt.setValue(F,"toneMappingExposure",C.toneMappingExposure),Je.needsLights&&Lp(Fn,Ss),Pe&&H.fog===!0&&se.refreshFogUniforms(Fn,Pe),se.refreshMaterialUniforms(Fn,H,De,Ke,b.state.transmissionRenderTarget[E.id]),Je.needsLights&&Je.numLightProbeGrids>0){let hn=y,Pn=0;for(let Xi of b.state.lightProbeGridArray)Xi.texture!==null&&(hn.textures[Pn]=Xi.texture,hn.min[Pn]=Xi.boundingBox.min,hn.max[Pn]=Xi.boundingBox.max,hn.resolution[Pn]=Xi.resolution,Pn++);for(let Xi in hn)hn[Xi].length=Pn;Fn.probesSH.value=hn.textures,Fn.probesMin.value=hn.min,Fn.probesMax.value=hn.max,Fn.probesResolution.value=hn.resolution}kr.upload(F,Hd(Je),Fn,dt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(kr.upload(F,Hd(Je),Fn,dt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Nt.setValue(F,"center",X.center),Nt.setValue(F,"modelViewMatrix",X.modelViewMatrix),Nt.setValue(F,"normalMatrix",X.normalMatrix),Nt.setValue(F,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let hn=H.uniformsGroups;for(let Pn=0,Xi=hn.length;Pn<Xi;Pn++){let qd=hn[Pn];Ne.update(qd,Vn),Ne.bind(qd,Vn)}}return Vn}function Lp(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Np(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(E,O,J){let H=nt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),nt.get(E.texture).__webglTexture=O,nt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=nt.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,J=0){fe=E,Z=O,G=J;let H=null,X=!1,Pe=!1;if(E){let Ce=nt.get(E);if(Ce.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(F.FRAMEBUFFER,Ce.__webglFramebuffer),ue.copy(E.viewport),Oe.copy(E.scissor),Qe=E.scissorTest,be.viewport(ue),be.scissor(Oe),be.setScissorTest(Qe),$=-1;return}else if(Ce.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(Ce.__hasExternalTextures)dt.rebindTextures(E,nt.get(E.texture).__webglTexture,nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let _t=E.depthTexture;if(Ce.__boundDepthTexture!==_t){if(_t!==null&&nt.has(_t)&&(E.width!==_t.image.width||E.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Pe=!0);let je=nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(je[O])?H=je[O][J]:H=je[O],X=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?H=nt.get(E).__webglMultisampledFramebuffer:Array.isArray(je)?H=je[J]:H=je,ue.copy(E.viewport),Oe.copy(E.scissor),Qe=E.scissorTest}else ue.copy(st).multiplyScalar(De).floor(),Oe.copy(ie).multiplyScalar(De).floor(),Qe=Te;if(J!==0&&(H=Y),be.bindFramebuffer(F.FRAMEBUFFER,H)&&be.drawBuffers(E,H),be.viewport(ue),be.scissor(Oe),be.setScissorTest(Qe),X){let Ce=nt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ce.__webglTexture,J)}else if(Pe){let Ce=O;for(let ke=0;ke<E.textures.length;ke++){let je=nt.get(E.textures[ke]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ke,je.__webglTexture,J,Ce)}}else if(E!==null&&J!==0){let Ce=nt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,J)}$=-1};function Xd(E){let O=nt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=qt.textureFormatReadable(E.format),O.__typeReadable=qt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,J,H,X,Pe,Ye,Ce=0){if(!(E&&E.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke){be.bindFramebuffer(F.FRAMEBUFFER,ke);try{let je=E.textures[Ce],_t=je.format,Tt=je.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let Ze=Xd(je);if(Ze.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-H&&J>=0&&J<=E.height-X&&F.readPixels(O,J,H,X,ae.convert(_t),ae.convert(Tt),Pe)}finally{let je=fe!==null?nt.get(fe).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,H,X,Pe,Ye,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke)if(O>=0&&O<=E.width-H&&J>=0&&J<=E.height-X){be.bindFramebuffer(F.FRAMEBUFFER,ke);let je=E.textures[Ce],_t=je.format,Tt=je.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let Ze=Xd(je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,Pe.byteLength,F.STREAM_READ),F.readPixels(O,J,H,X,ae.convert(_t),ae.convert(Tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let _n=fe!==null?nt.get(fe).__webglFramebuffer:null;be.bindFramebuffer(F.FRAMEBUFFER,_n);let Qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await mf(F,Qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Et),F.deleteSync(Qt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let H=Math.pow(2,-J),X=Math.floor(E.image.width*H),Pe=Math.floor(E.image.height*H),Ye=O!==null?O.x:0,Ce=O!==null?O.y:0;dt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Ye,Ce,X,Pe),be.unbindTexture()},this.copyTextureToTexture=function(E,O,J=null,H=null,X=0,Pe=0){let Ye,Ce,ke,je,_t,Tt,Ze,Et,_n,Qt=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(J!==null)Ye=J.max.x-J.min.x,Ce=J.max.y-J.min.y,ke=J.isBox3?J.max.z-J.min.z:1,je=J.min.x,_t=J.min.y,Tt=J.isBox3?J.min.z:0;else{let Nt=Math.pow(2,-X);Ye=Math.floor(Qt.width*Nt),Ce=Math.floor(Qt.height*Nt),E.isDataArrayTexture?ke=Qt.depth:E.isData3DTexture?ke=Math.floor(Qt.depth*Nt):ke=1,je=0,_t=0,Tt=0}H!==null?(Ze=H.x,Et=H.y,_n=H.z):(Ze=0,Et=0,_n=0);let $t=ae.convert(O.format),Gn=ae.convert(O.type),Je;O.isData3DTexture?(dt.setTexture3D(O,0),Je=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(dt.setTexture2DArray(O,0),Je=F.TEXTURE_2D_ARRAY):(dt.setTexture2D(O,0),Je=F.TEXTURE_2D),be.activeTexture(F.TEXTURE0),be.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),be.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),be.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let $n=be.getParameter(F.UNPACK_ROW_LENGTH),zt=be.getParameter(F.UNPACK_IMAGE_HEIGHT),bs=be.getParameter(F.UNPACK_SKIP_PIXELS),Vn=be.getParameter(F.UNPACK_SKIP_ROWS),yo=be.getParameter(F.UNPACK_SKIP_IMAGES);be.pixelStorei(F.UNPACK_ROW_LENGTH,Qt.width),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qt.height),be.pixelStorei(F.UNPACK_SKIP_PIXELS,je),be.pixelStorei(F.UNPACK_SKIP_ROWS,_t),be.pixelStorei(F.UNPACK_SKIP_IMAGES,Tt);let rs=E.isDataArrayTexture||E.isData3DTexture,Ss=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Nt=nt.get(E),Fn=nt.get(O),bi=nt.get(Nt.__renderTarget),hn=nt.get(Fn.__renderTarget);be.bindFramebuffer(F.READ_FRAMEBUFFER,bi.__webglFramebuffer),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let Pn=0;Pn<ke;Pn++)rs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nt.get(E).__webglTexture,X,Tt+Pn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nt.get(O).__webglTexture,Pe,_n+Pn)),F.blitFramebuffer(je,_t,je+Ye,_t+Ce,Ze,Et,Ze+Ye,Et+Ce,F.DEPTH_BUFFER_BIT,F.NEAREST);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||nt.has(E)){let Nt=nt.get(E),Fn=nt.get(O);be.bindFramebuffer(F.READ_FRAMEBUFFER,L),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let bi=0;bi<ke;bi++)rs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.__webglTexture,X,Tt+bi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nt.__webglTexture,X),Ss?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fn.__webglTexture,Pe,_n+bi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fn.__webglTexture,Pe),X!==0?F.blitFramebuffer(je,_t,je+Ye,_t+Ce,Ze,Et,Ze+Ye,Et+Ce,F.COLOR_BUFFER_BIT,F.NEAREST):Ss?F.copyTexSubImage3D(Je,Pe,Ze,Et,_n+bi,je,_t,Ye,Ce):F.copyTexSubImage2D(Je,Pe,Ze,Et,je,_t,Ye,Ce);be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ss?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Je,Pe,Ze,Et,_n,Ye,Ce,ke,$t,Gn,Qt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Je,Pe,Ze,Et,_n,Ye,Ce,ke,$t,Qt.data):F.texSubImage3D(Je,Pe,Ze,Et,_n,Ye,Ce,ke,$t,Gn,Qt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pe,Ze,Et,Ye,Ce,$t,Gn,Qt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pe,Ze,Et,Qt.width,Qt.height,$t,Qt.data):F.texSubImage2D(F.TEXTURE_2D,Pe,Ze,Et,Ye,Ce,$t,Gn,Qt);be.pixelStorei(F.UNPACK_ROW_LENGTH,$n),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zt),be.pixelStorei(F.UNPACK_SKIP_PIXELS,bs),be.pixelStorei(F.UNPACK_SKIP_ROWS,Vn),be.pixelStorei(F.UNPACK_SKIP_IMAGES,yo),Pe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Je),be.unbindTexture()},this.initRenderTarget=function(E){nt.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){Z=0,G=0,fe=null,be.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var bc={};Fp(bc,{M:()=>oe,SETS:()=>Cn,SKY:()=>Vi,bench:()=>_d,booksOf:()=>Ws,box:()=>N,chair:()=>ai,clothOf:()=>Wt,cyl:()=>Me,frameOf:()=>Ii,glass:()=>co,lampOf:()=>oo,lathe:()=>Vr,mt:()=>k,plant:()=>Bn,rbox:()=>xn,rnd:()=>Un,rr:()=>rt,seed:()=>lo,shellOf:()=>un,skyDome:()=>Pi,steel:()=>sn,surf:()=>Ge,table:()=>ti,text:()=>ni,tree:()=>Mc,windU:()=>is});var Kt=(i=0,e=0,t=0)=>new U(i,e,t),Lt=Math.PI,vc=7,lo=i=>{vc=i>>>0||7},Un=()=>(vc=vc*1664525+1013904223>>>0,vc/4294967296),rt=(i,e)=>i+(e-i)*Un(),yc={},Nn=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},_s=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=(h,u)=>Nn(((n+h)%t+t)%t,((s+u)%t+t)%t);return(c(0,0)*(1-o)+c(1,0)*o)*(1-l)+(c(0,1)*(1-o)+c(1,1)*o)*l},ri=(i,e,t,n=4)=>{let s=0,r=.5;for(let a=0;a<n;a++)s+=r*_s(i,e,t),i*=2,e*=2,t*=2,r*=.5;return s},Y2={wood(i,e){let t=Math.floor(i*6),n=ri(i*6*3+t*7,e*2+t*3.3,48,3),s=ri(i*60,e*3+t,60,2),r=Math.min(i*6-t,t+1-i*6),a=(.62+.3*Nn(t,3)+.28*n-.16*s)*(r<.02?.45:1);return[.5*a,.3*a,.165*a,n*.4+s*.4+(r<.02?-.6:0)]},plank(i,e){let t=ri(i*5,e*40,40,3),n=_s(i*3,e*120,120),s=.75+.35*t-.12*n;return[.56*s,.37*s,.22*s,t*.3+n*.3]},tile(i,e){let t=i*8,n=e*8,s=Math.floor(t),r=Math.floor(n),a=Math.min(t-s,s+1-t,n-r,r+1-n),o=a<.035,l=o?.62:.93+.05*Nn(s,r)+.03*_s(i*30,e*30,30);return[l,l*.985,l*.95,o?0:1]},marble(i,e){let t=ri(i*4+ri(i*6,e*6,6)*1.6,e*4,4,5),s=.9-.32*Math.pow(1-Math.abs(t*2-1),9)+.05*_s(i*60,e*60,60);return[s,s*.99,s*.97,.5]},plaster(i,e){let t=ri(i*24,e*24,24,4),n=.94+.08*t;return[n,n,n,t]},cloth(i,e){let t=(Math.sin(i*Lt*160)*.5+.5)*(Math.sin(e*Lt*160)*.5+.5),n=ri(i*8,e*8,8),s=.8+.2*t+.12*n;return[s,s,s,t]},grass(i,e){let t=ri(i*8,e*8,8,5),n=_s(i*120,e*120,120),s=.55+.55*t+.35*(n-.5);return[.34*s,.4*s,.17*s,n]},asphalt(i,e){let t=_s(i*150,e*150,150),n=ri(i*6,e*6,6),s=.2+.12*t+.09*n;return[s,s,s*1.03,t]},pave(i,e){let t=i*6,n=e*6,s=Math.floor(t),r=Math.floor(n),a=Math.min(t-s,s+1-t,n-r,r+1-n),o=(a<.02?.3:.55+.1*Nn(s,r))+.1*ri(i*30,e*30,30);return[o,o*.97,o*.92,a<.02?0:1]},brick(i,e){let t=e*16,n=Math.floor(t),s=i*7+n%2*.5,r=Math.floor(s),a=Math.min((s-r)*2.2,(r+1-s)*2.2,t-n,n+1-t),o=a<.09,l=Nn(r%7,n),c=_s(i*70,e*70,70);return o?[.62,.6,.56,0]:[.52+.16*l+.08*c,.24+.08*l+.05*c,.17+.05*l,.8+.2*c]},sand(i,e){let t=ri(i*7,e*7,7,5),n=_s(i*170,e*170,170),s=Math.sin((e*26+ri(i*4,e*4,4)*3)*Lt*2)*.5+.5,r=.8+.14*t+.12*(n-.5)+.05*s;return[.86*r,.72*r,.5*r,s*.6+n*.4]},bark(i,e){let t=ri(i*14,e*3,14,4),n=.4+.9*t;return[.34*n,.25*n,.17*n,t]}};function Ge(i,e=1,t=e,n={}){if(!yc[i]){let a=document.createElement("canvas"),o=document.createElement("canvas");a.width=a.height=o.width=o.height=512;let l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(512,512),u=c.createImageData(512,512),d=Y2[i];for(let f=0,p=0;f<512;f++)for(let _=0;_<512;_++,p+=4){let m=d(_/512,f/512);h.data[p]=m[0]*255,h.data[p+1]=m[1]*255,h.data[p+2]=m[2]*255,u.data[p]=u.data[p+1]=u.data[p+2]=(m[3]*.5+.4)*255,h.data[p+3]=u.data[p+3]=255}l.putImageData(h,0,0),c.putImageData(u,0,0),yc[i]=[a,o]}let r=(a,o)=>{let l=new fs(a);return l.wrapS=l.wrapT=ds,l.repeat.set(e,t),l.anisotropy=8,o&&(l.colorSpace=vn),l};return new Dt({map:r(yc[i][0],1),bumpMap:r(yc[i][1]),bumpScale:n.bump??1.2,roughness:n.rough??.8,metalness:0,color:n.color||"#fff",envMapIntensity:n.env??1,side:n.side??ki})}var k=(i,e=.6,t=0,n={})=>new Dt({color:i,roughness:e,metalness:t,...n}),sn=()=>k("#b9bcc0",.28,1),co=()=>new ii({color:"#fff",roughness:.03,transmission:0,transparent:!0,opacity:.24,metalness:0,envMapIntensity:2.4,side:xt,depthWrite:!1});function xn(i,e,t,n=.012,s=2){n=Math.min(n,i/2.01,e/2.01,t/2.01);let r=new cn(i,e,t,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,l=Kt(),c=Kt(),h=i/2-n,u=e/2-n,d=t/2-n,f=s*2+1,p=(_,m,g)=>{let v=Math.round((_/m+.5)*f);return v<=s?-g-n*Math.cos(v/s*Lt/2):g+n*Math.cos((f-v)/s*Lt/2)};for(let _=0;_<a.count;_++)l.set(p(a.getX(_),i,h),p(a.getY(_),e,u),p(a.getZ(_),t,d)),c.set(no.clamp(l.x,-h,h),no.clamp(l.y,-u,u),no.clamp(l.z,-d,d)),l.sub(c),l.lengthSq()<1e-12&&l.set(o.getX(_),o.getY(_),o.getZ(_)),l.normalize(),o.setXYZ(_,l.x,l.y,l.z),a.setXYZ(_,c.x+l.x*n,c.y+l.y*n,c.z+l.z*n);return r}var oe=(i,e,t=0,n=0,s=0,r={})=>{let a=new ln(i,e);return a.position.set(t,n,s),r.r&&a.rotation.set(...r.r),r.s&&a.scale.set(...[].concat(r.s,r.s,r.s).slice(0,3)),a.castShadow=r.c??!0,a.receiveShadow=r.v??!0,a},N=(i,e,t,n,s,r,a,o)=>oe(xn(i,e,t,o?.b),n,s,r,a,o),Me=(i,e,t,n,s,r,a,o)=>oe(new ft(i,e,t,o?.n||28),n,s,r,a,o),Vr=(i,e,t,n,s,r)=>oe(new Fs(i.map(a=>new de(...a)),36),e,t,n,s,r);var ni=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new fs(n);return r.colorSpace=vn,r.anisotropy=8,r.redo=a=>{a(s,i,e),r.needsUpdate=!0},r},Wt=(i,e=3)=>Ge("cloth",e,e,{color:i,rough:.95});function Ws(i,e,t,n,s){let r=0;for(;r<s;){let a=rt(.018,.045),o=rt(.17,.25);i.add(N(a,o,.15,k(["#8c2f2b","#28506e","#d8c9a3","#3e6b4d","#c78a35","#4a3b5c","#ddd","#1f2a38"][Un()*8|0],.7),e+r+a/2,t+o/2,n,{b:.004,r:[0,0,Un()<.1?.12:0]})),r+=a+.002}}function Bn(i,e,t,n=1,s=0){let r=new K;r.add(Vr([[.001,0],[.13,0],[.17,.3],[.18,.32],[.15,.32],[.14,.27],[.001,.27]],k("#c9b9a4",.8),0,0,0));let a=k("#3f7a3a",.55,0,{side:xt}),o=new tt(.12,.6,2,6),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=(l.getY(c)+.3)/.6;l.setX(c,l.getX(c)*Math.sin(Math.min(1,h*1.05+.05)*Lt)*1.1),l.setY(c,h*.6),l.setZ(c,h*h*.26-Math.abs(l.getX(c))*.25)}o.computeVertexNormals();for(let c=0;c<22;c++){let h=oe(o,a,0,.26,0,{s:rt(.7,1.35)});h.rotation.set(rt(.05,.75),c*2.4,0,"YXZ"),r.add(h)}return r.position.set(e,s,t),r.scale.setScalar(n),i.add(r),r}function ai(i,e,t,n=0,s=Ge("plank",1)){let r=new K;r.add(N(.44,.04,.42,s,0,.45,0));for(let a of[-1,1])for(let o of[-1,1])r.add(N(.04,o<0?.92:.44,.04,s,a*.19,o<0?.46:.22,o*.18));return r.add(N(.42,.09,.025,s,0,.86,-.185),N(.42,.07,.025,s,0,.68,-.185)),r.position.set(e,0,t),r.rotation.y=n,i.add(r),r}function ti(i,e,t,n=1.3,s=.75,r=.74,a=Ge("plank",1.5,1)){let o=new K;o.add(N(n,.04,s,a,0,r-.02,0),N(n-.12,.08,s-.12,a,0,r-.08,0));for(let l of[-1,1])for(let c of[-1,1])o.add(N(.06,r-.04,.06,a,l*(n/2-.06),(r-.04)/2,c*(s/2-.06)));return o.position.set(e,0,t),i.add(o),o}function un(i,e){let{w:t=6,h:n=2.75,back:s=-2.6,front:r=5.5,wall:a="#e9e3d8",floor:o="wood",win:l=1.6}=e,c=oe(new tt(t+4,r-s+3).rotateX(-Lt/2),Ge(o,o==="tile"?2.2:2.4,o==="tile"?2.4:2.8,{rough:o==="tile"?.35:.45}),0,0,(r+s)/2,{c:!1});i.add(c);let h=Ge("plaster",3,1.5,{color:a,bump:.4,rough:.92}),u=1.5,d=1.25,f=1.55,p=(_,m,g,v)=>i.add(oe(new cn(m-_,v-g,.12),h,(_+m)/2,(g+v)/2,s-.06));if(l!=null){p(-t/2,l-u/2,0,n),p(l+u/2,t/2,0,n),p(l-u/2,l+u/2,0,f-d/2),p(l-u/2,l+u/2,f+d/2,n);let _=k("#f6f4ef",.5);for(let[x,y,S,b]of[[0,d/2,u+.1,.06],[0,-d/2,u+.1,.06],[-u/2,0,.06,d],[u/2,0,.06,d],[0,0,.04,d],[0,.12,u,.03]])i.add(N(S,b,.09,_,l+x,f+y,s-.02));i.add(N(u+.24,.04,.22,_,l,f-d/2-.05,s+.08));let m=ni(512,400,(x,y,S)=>{let b=x.createLinearGradient(0,0,0,S),M=e.night?["#0a1024","#1c2847"]:e.dusk?["#7a86b8","#ffc58a"]:["#8fc0ee","#e9f3fa"];b.addColorStop(0,M[0]),b.addColorStop(.75,M[1]),x.fillStyle=b,x.fillRect(0,0,y,S);for(let w=0;w<3;w++){x.fillStyle=e.night?["#121a2e","#0f1626","#0b101c"][w]:["#9db8a8","#7d9f76","#5c8450"][w],x.beginPath(),x.moveTo(0,S);for(let R=0;R<=y;R+=8)x.lineTo(R,S*(.62+.1*w)-28*Math.sin(R*.013*(w+1)+w*2)-18*Math.sin(R*.041+w));x.lineTo(y,S),x.fill()}if(e.night)for(let w=0;w<60;w++)x.fillStyle="rgba(255,255,255,"+(.3+.7*Nn(w,1))+")",x.fillRect(Nn(w,2)*y,Nn(w,3)*S*.5,2,2)}),g=new Pt({map:m,color:e.night?"#fff":new Ae(1.7,1.7,1.7),toneMapped:!0});i.add(oe(new tt(8,5),g,l,f+.5,s-1.6,{c:!1,v:!1}));let v=Wt(e.curtain||"#d9cbb2",2);v.side=xt;for(let x of[-1,1]){let y=new tt(.5,1.9,48,10),S=y.attributes.position;for(let M=0;M<S.count;M++)S.setZ(M,.045*Math.sin(S.getX(M)*62+x)+.012*Math.sin(S.getX(M)*23+S.getY(M)*2));y.computeVertexNormals();let b=oe(y,v,l+x*(u/2+.17),1.45,s+.13);b.userData.sway=x,i.add(b)}i.add(Me(.012,.012,2.3,k("#6b5a48",.5),l,2.42,s+.13,{r:[0,0,Lt/2],n:10}))}else p(-t/2,t/2,0,n);for(let _ of[-1,1])i.add(oe(new cn(.12,n,r-s),h,_*(t/2+.06),n/2,(r+s)/2,{c:!1})),i.add(N(.02,.1,r-s,k("#f3f0ea",.6),_*(t/2-.01),.05,(r+s)/2));return i.add(N(t,.1,.02,k("#f3f0ea",.6),0,.05,s+.01)),i.add(oe(new tt(t,r-s).rotateX(Lt/2),k("#f7f5f1",.95,0,{emissive:"#f3ece0",emissiveIntensity:e.night?.06:.42}),0,n,(r+s)/2,{c:!1,v:!1})),{h:n,back:s,w:t,win:l}}function Ii(i,e,t,n,s,r,a,o=0){let l=ni(256,Math.round(256*r/s),(h,u,d)=>{let f=[["#f2e6cf","#d9734e","#2f5d62"],["#e8eef0","#5b8aa6","#e8b04a"],["#f4ecdf","#7a9a6a","#c2593f"]][a%3];h.fillStyle=f[0],h.fillRect(0,0,u,d),h.fillStyle=f[1],h.beginPath(),h.arc(u*.62,d*.36,u*.17,0,7),h.fill(),h.fillStyle=f[2],h.beginPath(),h.moveTo(0,d),h.quadraticCurveTo(u*.35,d*.35,u*.7,d*.75),h.quadraticCurveTo(u*.85,d*.9,u,d*.7),h.lineTo(u,d),h.fill()}),c=new K;c.add(N(s+.06,r+.06,.03,k("#3a2c20",.5),0,0,0),oe(new tt(s,r),new Dt({map:l,roughness:.9}),0,0,.017)),c.position.set(e,t,n),c.rotation.y=o,i.add(c)}function oo(i,e,t,n){let s=new K;s.add(Me(.15,.16,.02,k("#2b2b2b",.4,.6),0,.01,0),Me(.011,.011,1.45,k("#2b2b2b",.4,.6),0,.74,0,{n:10}),oe(new ft(.13,.2,.26,32,1,!0),k("#f3e3c4",.9,0,{side:xt,emissive:"#ffb866",emissiveIntensity:n?1.1:.05}),0,1.53,0)),s.position.set(e,0,t),i.add(s)}var is={t:{value:0},w:{value:1}},xd=(i,e=1,t="position.y")=>(i.onBeforeCompile=n=>{n.uniforms.uT=is.t,n.uniforms.uW=is.w,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 q=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
float a=uT*1.7+q.x*.5+q.z*.35;float b=(sin(a)+.45*sin(a*2.3+1.))*uW*${e.toFixed(3)}*max(0.,${t});transformed.x+=b;transformed.z+=b*.5;}`)},i);function Z2(i,e,t,n="#6f9440",s=0){let r=new tt(.028,.2,1,3).translate(0,.1,0),a=r.attributes.position;for(let f=0;f<a.count;f++){let p=a.getY(f)/.2;a.setX(f,a.getX(f)*(1-p*.9)),a.setZ(f,p*p*.05)}let o=r.attributes.normal;for(let f=0;f<o.count;f++)o.setXYZ(f,0,1,.2);let l=xd(new Dt({color:"#fff",roughness:.75,side:xt}),.35),c=new bn(r,l,t),h=new Ut,u=new Ae,d=new Ae(n);for(let f=0;f<t;f++){let p=Un()*Lt*2,_=Math.pow(Un(),.62)*e,m=Math.cos(p)*_,g=Math.sin(p)*_-1;s&&Math.abs(m)<s&&(m=(m<0?-1:1)*(s+Math.abs(m)*.6)),h.position.set(m,0,g),h.rotation.set(rt(-.25,.25),Un()*6.3,rt(-.25,.25)),h.scale.set(rt(.8,1.4),rt(.5,1.35),1),h.updateMatrix(),c.setMatrixAt(f,h.matrix),c.setColorAt(f,u.copy(d).multiplyScalar(rt(.6,1.35)).offsetHSL(rt(-.02,.03),0,0))}return c.receiveShadow=!0,i.add(c),c}var J2,sp=()=>J2??=ni(128,128,i=>{for(let e=0;e<34;e++){let t=Nn(e,4)*128,n=Nn(e,5)*128,s=9+Nn(e,6)*9;i.save(),i.translate(t,n),i.rotate(Nn(e,7)*6.3),i.fillStyle=`hsl(${80+Nn(e,8)*28} ${26+Nn(e,9)*14}% ${24+Nn(e,10)*18}%)`,i.beginPath(),i.ellipse(0,0,s,s*.44,0,0,7),i.fill(),i.restore()}});function Mc(i,e,t,n=5,s=1){let r=new K,a=Ge("bark",2,3,{bump:3}),o=new ft(.09*n/5,.19*n/5,n*.55,14,8),l=o.attributes.position;for(let p=0;p<l.count;p++)l.setX(p,l.getX(p)+Math.sin(l.getY(p)*1.1+e)*.09);o.computeVertexNormals(),r.add(oe(o,a,0,n*.275,0));for(let p=0;p<5;p++){let _=oe(new ft(.02,.06,n*.32,8),a,0,n*.52,0),m=p*1.26+e;_.position.x+=Math.cos(m)*.35,_.position.z+=Math.sin(m)*.35,_.rotation.set(Math.sin(m)*.75,0,-Math.cos(m)*.75),_.position.y+=.35,r.add(_)}let c=460*s|0,h=xd(new Dt({map:sp(),alphaTest:.45,side:xt,roughness:.7,color:"#dfe8c8"}),.05,"1."),u=new bn(new tt(.62,.62),h,c),d=new Ut,f=new Ae;for(let p=0;p<c;p++){let _=Un()*2-1,m=Un()*6.283,g=Math.cbrt(rt(.35,1)),v=Math.sqrt(1-_*_),x=1+.22*Math.sin(m*3+e);d.position.set(Math.cos(m)*v*g*n*.33*x,n*.72+_*g*n*.25,Math.sin(m)*v*g*n*.33*x),d.rotation.set(Un()*6,Un()*6,Un()*6),d.scale.setScalar(rt(.8,1.5)*n/5),d.updateMatrix(),u.setMatrixAt(p,d.matrix),u.setColorAt(p,f.setScalar(.55+.6*(_*.5+.5)*g+rt(-.08,.08)))}return u.castShadow=u.receiveShadow=!0,u.customDepthMaterial=new Ir({depthPacking:qh,map:sp(),alphaTest:.45}),r.add(u),r.position.set(e,0,t),r.rotation.y=e*3,i.add(r),r}var $2=`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform float t,cl,nt;float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<6;i++){s+=k*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;k*=.5;}return s;}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 k=mix(c,b,smoothstep(0.,.18,y));k=mix(k,a,smoothstep(.12,.7,y));float s=max(dot(n,sd),0.);k+=sc*(pow(s,8.)*.14+pow(s,200.)*.6+smoothstep(.9993,.9997,s)*6.);if(nt>.5){vec3 q=floor(n*190.);k+=vec3(.9,.95,1.)*smoothstep(.988,1.,h2(q.xy+q.z*17.))*smoothstep(.45,0.,length(fract(n*190.)-.5));}vec2 u=n.xz/(n.y+.12);float w=fbm(u*.9+vec2(t*.01,0.)+fbm(u*1.7)*.6);float m=smoothstep(.72-cl*.42,.98-cl*.3,w)*smoothstep(.02,.2,n.y);vec3 L=mix(c*.9+b*.2,sc*.75+vec3(.35),.6+.4*s)*(1.-.4*smoothstep(.6,1.,w));if(nt>.5)L=b*1.6;if(cl>.8)L*=.72;k=mix(k,L,m*.92);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Vi={day:["#2f74c4","#8fc0ea","#dcebf3","#fff1d6",[.45,.62,.55],3.4,.45],sunset:["#3d4c8f","#e58a5c","#ffcf8f","#ffb070",[-.75,.2,-.6],3,.5],night:["#050a1c","#101c3a","#24365c","#aebfe8",[.4,.6,.4],.9,.3],storm:["#4d5a66","#77838c","#a3adb2","#dfe6ea",[.3,.8,.4],1.2,1],mist:["#9fb0ba","#c4ced2","#dde2e2","#fff4e4",[.4,.45,.5],1.8,.75]};function Pi(i,e,t){let n=Vi[t]||Vi.day,s={a:{value:new Ae(n[0])},b:{value:new Ae(n[1])},c:{value:new Ae(n[2])},sc:{value:new Ae(n[3])},sd:{value:Kt(...n[4]).normalize()},t:is.t,cl:{value:n[6]},nt:{value:t==="night"?1:0}},r=new ln(new Le(180,40,24),new qn({uniforms:s,side:En,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:$2}));return r.frustumCulled=!1,r.renderOrder=-5,i.add(r),r}function j2(i,e,t){for(let n=0;n<3;n++){let s=125-n*24,r=220,a=[],o=[];for(let h=0;h<=r;h++){let u=h/r*2*Lt,d=15-n*4.2+(9-n*2)*Math.sin(u*(3+n)+n*2)*Math.sin(u*(7+n*2)+n)+4*Math.sin(u*(11+n)+n*3)+5*ri(h/r*24,n*3,24,4);a.push(Math.cos(u)*s,-6,Math.sin(u)*s,Math.cos(u)*s,Math.max(1.5,d*.8),Math.sin(u)*s),h<r&&o.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2)}let l=new on;l.setAttribute("position",new bt(a,3)),l.setIndex(o);let c=oe(l,new Pt({color:new Ae(e).lerp(new Ae(t),.72-n*.2),fog:!1,side:xt}),0,0,0,{c:!1,v:!1});c.userData.follow=1,c.renderOrder=-4+n*.1,i.add(c)}}var rp=(i,e)=>{i.userData.loop=(i.userData.loop||[]).concat(e)},K2={},ap=(i,e)=>K2[(i?"n":"d")+e]??=ni(680,340,(t,n,s)=>{let r=t.createLinearGradient(0,0,0,s);i?(r.addColorStop(0,"#ffdf9e"),r.addColorStop(1,"#b87f3c")):(r.addColorStop(0,"#5d7280"),r.addColorStop(1,"#2d3a44")),t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<2;a++){t.fillStyle=i?"#6d4722":"#1f2930",t.fillRect(20,s*(.52+a*.4),n-40,9);for(let o=0,l=34;l<n-60;o++){let c=22+Nn(o,e+a*7)*34,h=30+Nn(o,e+a*7+1)*70;t.fillStyle=`hsl(${Nn(o,e*3+a)*360} ${i?52:26}% ${i?52:42}%)`,e===1?(t.beginPath(),t.ellipse(l+c/2,s*(.52+a*.4)-h/2,c/2,h/2,0,0,7),t.fill()):t.fillRect(l,s*(.52+a*.4)-h,c,h),l+=c+9}}t.strokeStyle="#e9e4d8",t.lineWidth=10,t.strokeRect(5,5,n-10,s-10),t.beginPath(),t.moveTo(n/2,0),t.lineTo(n/2,s),t.stroke(),i||(t.fillStyle="rgba(255,255,255,.13)",t.beginPath(),t.moveTo(n*.1,0),t.lineTo(n*.32,0),t.lineTo(n*.08,s),t.lineTo(-n*.14,s),t.fill(),t.beginPath(),t.moveTo(n*.6,0),t.lineTo(n*.7,0),t.lineTo(n*.46,s),t.lineTo(n*.36,s),t.fill())}),_d=(i,e,t)=>{let n=new K,s=Ge("plank",1),r=k("#2a2d30",.5,.6);for(let a=0;a<3;a++)n.add(N(1.6,.03,.12,s,0,.45,-.14+a*.14));for(let a=0;a<2;a++)n.add(N(1.6,.11,.03,s,0,.65+a*.16,-.26));for(let a of[-.65,.65])n.add(N(.05,.44,.4,r,a,.22,0),N(.05,.5,.04,r,a,.64,-.28));return n.position.set(e,0,t),i.add(n),n},Cn={kitchen(i,e){let t=un(i,{...e,w:6.4,wall:e.wall||"#eee9df",floor:"tile",win:1.75,back:-2.3,curtain:"#e7dcc6"}),n=t.back,s=k(e.cab||"#50706f",.5),r=Ge("marble",2,1,{rough:.24,bump:.1,color:"#d9d6d0"}),a=Ge("plank",2,1);i.add(N(4.6,.86,.6,s,-.6,.43,n+.31),N(4.7,.04,.66,r,-.6,.89,n+.33));for(let c=0;c<7;c++)i.add(N(.6,.7,.02,s,-2.6+c*.655,.46,n+.62)),i.add(Me(.007,.007,.16,sn(),-2.4+c*.655,.72,n+.645,{r:[0,0,Lt/2],n:8}));i.add(oe(new tt(3.1,.62),Ge("tile",1.7,.4,{rough:.2}),-1.45,1.22,n+.012,{c:!1}));for(let c=0;c<4;c++)i.add(N(.76,.72,.34,s,-2.6+c*.79,1.95,n+.18),Me(.007,.007,.14,sn(),-2.35+c*.79,1.68,n+.36,{n:8}));i.add(N(.82,1.95,.72,k("#d5d8da",.3,.75),2.72,.975,n+.38,{b:.03}),N(.02,.7,.03,sn(),2.4,1.35,n+.76)),i.add(N(.62,.03,.42,k("#9aa0a4",.3,.9),1.35,.905,n+.33),oe(new jt(.1,.013,10,24,Lt),sn(),1.35,1.16,n+.18,{r:[0,Lt/2,0]}),Me(.013,.013,.26,sn(),1.35,1.03,n+.08,{n:10}));for(let c=0;c<4;c++)i.add(Vr([[.001,0],[.055,0],[.058,.16],[.05,.17],[.001,.17]],k(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][c],.4),-2.5+c*.15,.91,n+.18));i.add(Me(.055,.065,.16,k("#e6ded0",.5),-.2,.99,n+.2));for(let c=0;c<5;c++)i.add(Me(.006,.007,.24,a,-.2+Math.cos(c*1.3)*.025,1.12,n+.2+Math.sin(c*1.3)*.025,{r:[Math.sin(c)*.2,0,Math.cos(c*1.3)*-.22],n:8}));Bn(i,.75,n+.2,.55,.91);let o=Ge("plank",2.4,1,{color:"#d8c4a6"});i.add(N(2.2,.84,.7,k("#f1ede4",.55),0,.42,.62),N(2.36,.05,.86,r,0,.885,.62));for(let c=0;c<4;c++)i.add(N(.5,.7,.014,k("#e8e3d7",.5),-.795+c*.53,.44,.977,{b:.005}));let l=new K;l.add(N(.62,.012,.5,k("#0d0e10",.12,.2),0,.916,0,{b:.005}));for(let c of[-.15,.16])l.add(oe(new jt(.075,.007,8,28).rotateX(Lt/2),k("#27282b",.4,.7),c,.935,0));l.position.set(-.28,0,.6),i.add(l),i.userData={...i.userData,top:.91,hob:Kt(-.12,.94,.6),board:Kt(.42,.912,.52),stand:Kt(0,0,-.05),lamp:Kt(0,2.2,.7)};for(let c of[-.6,.6])i.add(Me(.004,.004,.55,k("#222",.5),c,2.48,.6,{n:6}),oe(new Le(.13,28,14,0,7,0,Lt/2),k("#30302f",.4,.4,{side:xt}),c,2.1,.6),oe(new Le(.045,16,12),new Pt({color:new Ae(3,2.4,1.5)}),c,2.12,.6,{c:!1}))},room(i,e){let t=un(i,{...e,wall:e.wall||"#dfe3dc",win:-1.7,curtain:"#c8a98a"}),n=t.back,s=new K,r=Wt(e.sofa||"#6f8590",4);s.add(N(2,.26,.86,r,0,.28,0,{b:.07}),N(2,.5,.22,r,0,.62,-.36,{b:.09}));for(let l of[-1,1])s.add(N(.2,.42,.86,r,l*1,.42,0,{b:.08}),N(.86,.16,.68,r,l*.44,.46,.06,{b:.07}),N(.4,.38,.13,Wt(l<0?"#d6a24b":"#e9e2d3",2),l*.62,.68,-.16,{b:.06,r:[-.25,l*.2,0]}));s.position.set(.75,0,n+.62),i.add(s),i.add(N(3,.012,2.1,Wt("#c9b8a0",9),.3,.007,.35)),oo(i,2.25,n+.45,!0),Bn(i,-2.75,n+.5,1.35),Ii(i,.35,1.72,n+.02,.62,.46,1),Ii(i,1.15,1.72,n+.02,.46,.6,0);let a=new K,o=Ge("plank",1);a.add(N(.9,2,.03,o,0,1,-.15));for(let l=0;l<6;l++)a.add(N(.9,.025,.28,o,0,.02+l*.39,0));for(let l of[-1,1])a.add(N(.025,2,.3,o,l*.45,1,0));for(let l=0;l<5;l++)Ws(a,-.4,.035+l*.39,-.02,rt(.35,.75));a.position.set(-2.95,0,.6),a.rotation.y=Lt/2,i.add(a),i.userData={...i.userData,stand:Kt(0,0,.55),seat:Kt(.32,.55,n+.72),lamp:Kt(2.2,1.6,n+.5)}},bedroom(i,e){let t=un(i,{...e,wall:"#d9dfe6",win:1.8,curtain:"#a9b8c9"}),n=t.back,s=Ge("plank",2),r=new K;r.add(N(1.7,.25,2.1,s,0,.2,0),N(1.64,.22,2.02,Wt("#f3f1ec",3),0,.42,0,{b:.07}),N(1.78,.95,.07,s,0,.55,-1.06));for(let a of[-1,1])r.add(N(.62,.14,.4,Wt("#fff",2),a*.38,.58,-.78,{b:.065}));r.position.set(-.5,0,n+1.15),i.add(r),i.add(N(.45,.5,.4,s,.75,.25,n+.25)),i.add(Me(.05,.07,.18,k("#c98f5a",.5),.75,.59,n+.25),oe(new ft(.08,.14,.17,28,1,!0),k("#f7e7c9",.9,0,{side:xt,emissive:"#ffb866",emissiveIntensity:1}),.75,.76,n+.25)),Ii(i,-.5,1.85,n+.02,.9,.5,2),i.add(N(2.6,.012,1.8,Wt("#b9c4cf",8),.6,.007,1.2)),Bn(i,2.7,n+.4,1.2),i.userData={...i.userData,bed:r,stand:Kt(.6,0,.9),lie:Kt(-.5,.6,n+1.15),lamp:Kt(.75,1.1,n+.4)}},classroom(i,e){let t=un(i,{...e,w:7.4,wall:"#ece8d9",win:2.75,curtain:"#8aa0a8"}),n=t.back,s=3.3,r=ni(1650,640,a=>{a.fillStyle="#1f4037",a.fillRect(0,0,1650,640)});i.add(N(s+.1,1.38,.04,Ge("plank",3,1),-.35,1.62,n+.03),oe(new tt(s,1.28),new Dt({map:r,roughness:.85}),-.35,1.62,n+.056,{c:!1}),N(s+.1,.03,.1,Ge("plank",3,1),-.35,.93,n+.08));for(let a=0;a<4;a++)i.add(Me(.007,.007,.07,k(["#fff","#f6d86b","#9ed0f0","#f0a8a0"][a],.9),-.9+a*.16,.955,n+.1,{r:[0,0,Lt/2],n:8}));for(let a of[-1,1])for(let o=0;o<2;o++)ti(i,a*1.55,2.5+o*1.25,1.15,.5,.72),ai(i,a*1.55,2.95+o*1.25,Lt);ti(i,1.75,n+1.05,1.3,.65,.76),Ws(i,1.4,.76,n+1,.28),i.add(oe(new Le(.13,28,20),k("#4d86a8",.4),2.2,.98,n+1),Me(.06,.09,.03,k("#7a5a38",.5),2.2,.78,n+1)),Ii(i,-2.9,1.6,n+.02,.7,.9,1),i.userData={...i.userData,board:r,bpos:Kt(-.35,1.62,n+.06),bw:s,stand:Kt(.75,0,n+1),lamp:Kt(0,2.5,1)}},office(i,e){let t=un(i,{...e,wall:"#e4e6e6",win:1.9,curtain:"#9aa7ad"}),n=t.back,s=Ge("plank",2,1,{color:"#e6cfae"});ti(i,0,.62,1.6,.75,.74,s);let r=new K;r.add(N(1.1,1.9,.03,s,0,.95,-.15));for(let l=0;l<5;l++)r.add(N(1.1,.025,.3,s,0,.03+l*.46,0)),l<4&&Ws(r,-.5,.045+l*.46,0,rt(.4,.95));for(let l of[-1,1])r.add(N(.025,1.9,.32,s,l*.55,.95,0));r.position.set(-1.6,0,n+.2),i.add(r),Bn(i,2.8,n+.5,1.3),Ii(i,.1,1.75,n+.02,.8,.55,1);let a=new K,o=k("#25282c",.6);a.add(N(.48,.07,.46,Wt("#2d3238",3),0,.45,0,{b:.03}),N(.44,.55,.06,Wt("#2d3238",3),0,.84,-.24,{b:.03}),Me(.025,.025,.3,sn(),0,.28,0,{n:12}));for(let l=0;l<5;l++)a.add(N(.03,.03,.28,o,Math.sin(l*1.257)*.14,.08,Math.cos(l*1.257)*.14,{r:[0,l*1.257,0]}));a.position.set(0,0,-.02),i.add(a),i.add(Vr([[.001,0],[.04,0],[.042,.09],[.038,.09],[.036,.01],[.001,.01]],k("#c65b3a",.35),.55,.74,.55)),oo(i,-2.6,.4,!0),i.userData={...i.userData,desk:Kt(0,.74,.62),seat:Kt(0,.5,0),chair:a,stand:Kt(-1.1,0,.9),lamp:Kt(-2.5,1.6,.5)}},dining(i,e){Cn.room(i,e);let t=Ge("plank",2,1);ti(i,0,.95,1.5,.85,.75,t),ai(i,0,.3,0,t),i.userData.desk=Kt(0,.75,.95),i.userData.seat=Kt(0,.48,.28),i.userData.stand=Kt(0,0,.32)},park(i,e){Pi(i,e,e.time),j2(i,{sunset:"#7a5a62",night:"#121b31",storm:"#4e5f5a"}[e.time]||"#5f7f58",Vi[e.time]?.[2]||"#dcebf3");let t=oe(new wn(80,48).rotateX(-Lt/2),Ge("grass",46,46,{rough:.95,bump:2}),0,0,0,{c:!1});i.add(t);let n=oe(new tt(2.1,120).rotateX(-Lt/2),Ge("sand",1.5,60,{color:"#d9cdb4",rough:.95}),0,.012,0,{c:!1});i.add(n),Z2(i,16,e.low?5e3:15e3,e.time==="sunset"?"#8c8a48":"#7d9455",1.15);let s=[];for(let r=0;r<9;r++){let a=r%2?1:-1;s.push(Mc(i,a*rt(4.2,9),-30+r*4.6,rt(4.6,6.6),.9))}for(let r=0;r<2;r++){let a=new K,o=Ge("plank",1);for(let l=0;l<3;l++)a.add(N(1.6,.03,.11,o,0,.44,-.13+l*.13));for(let l=0;l<2;l++)a.add(N(1.6,.11,.03,o,0,.62+l*.15,-.23));for(let l of[-.65,.65])a.add(N(.05,.44,.4,k("#2a2d30",.5,.6),l,.22,0),N(.05,.45,.04,k("#2a2d30",.5,.6),l,.62,-.25));a.position.set(-2.1,0,-3+r*21),a.rotation.y=Lt/2,i.add(a),s.push(a)}rp(i,s),i.userData={...i.userData,out:1,span:42,stand:Kt()}},garden(i,e){Cn.park(i,e);let t=["#d8434e","#f0b429","#f4eef7","#b06bd1","#ef7fa8"];for(let n=0;n<70;n++){let s=Un()<.5?-1:1,r=rt(.25,.5),a=new K;a.add(Me(.005,.007,r,k("#4a7a35",.8),0,r/2,0,{n:6}),oe(new Le(.05,10,7),k(t[n%5],.7),0,r,0,{s:[1,.6,1]}),oe(new Le(.018,8,6),k("#f7d358",.8),0,r+.024,0)),a.position.set(s*rt(1.25,3),0,rt(-6,2)),i.add(a)}},field(i,e){Cn.park(i,e);let t=Ge("sand",10,10,{color:"#8a6a4a",rough:1,bump:4});i.add(oe(new wn(2.2,40).rotateX(-Lt/2),t,0,.02,.7,{c:!1}))},street(i,e){Pi(i,e,e.time);let t=oe(new tt(7,140).rotateX(-Lt/2),Ge("asphalt",2,40,{rough:e.wet?.25:.85}),-5.2,0,0,{c:!1});i.add(t),i.add(oe(new tt(3.6,140).rotateX(-Lt/2),Ge("pave",1.2,44,{rough:e.wet?.35:.85}),.1,.12,0,{c:!1}),N(.18,.13,140,k("#a8a49c",.8),-1.72,.06,0));let n=[],s=e.time==="night";for(let r=0;r<8;r++){let a=rt(6,11),o=5.1,l=new K,c=r%3===1?Ge("plaster",2,3,{color:["#d9c3a0","#c9d3d3","#d8b7a4"][r%3]}):Ge("brick",2.4,a/2.2,{color:["#fff","#e8d9c8","#d7c3bb"][r%3]});l.add(oe(new cn(4,a,o),c,2,a/2,0));let h=k("#efece4",.5);for(let f=1;f<a/2.6;f++)for(let p of[-1,1])l.add(N(.08,1.4,1,h,-.01,f*2.6+1.1,p*1.25),oe(new tt(.84,1.24),k(s?"#1c1710":"#3b4a58",.08,.4,Un()<.6&&s?{emissive:"#ffb760",emissiveIntensity:1.6}:{}),-.055,f*2.6+1.1,p*1.25,{r:[0,-Lt/2,0],c:!1}));l.add(oe(new tt(3.4,1.7),new Dt({map:ap(s,r%3),roughness:.3,...s?{emissive:"#fff",emissiveMap:ap(s,r%3),emissiveIntensity:.95}:{}}),-.03,1.25,-.35,{r:[0,-Lt/2,0],c:!1}),N(.1,2.2,.95,k(["#6b2f2a","#2f4b5c","#3f5a3c"][r%3],.5),-.02,1.1,2));let u=oe(new cn(1,.03,3.6),Wt(["#b8433a","#3d6b7d","#c98f33"][r%3],2),-.5,2.45,-.35,{r:[0,0,.28]});l.add(u),l.position.set(1.95,.12,-26+r*5.1),i.add(l),n.push(l);let d=l.clone();d.position.x=-9,d.rotation.y=Lt,i.add(d),n.push(d)}for(let r=0;r<5;r++){let a=new K,o=k("#2b2f33",.5,.6);a.add(Me(.04,.06,3.6,o,0,1.8,0,{n:12}),N(.7,.05,.05,o,-.32,3.58,0),oe(new Le(.12,16,10),s?new Pt({color:new Ae(4,3,1.7)}):k("#f5f2e8",.3),-.62,3.5,0)),a.userData.near=1,a.position.set(-1.45,.12,-24+r*8.16),i.add(a),n.push(a)}for(let r=0;r<4;r++){let a=new K,o=k(["#a62f2a","#e9e9e6","#2c4a6b","#3a3d42"][r],.25,.5);{let l=(c,h,u,d)=>{let f=new Ln;f.moveTo(...c[0]);for(let _=1;_<c.length;_++)f.lineTo(...c[_]);f.closePath();let p=new Tn(f,{depth:h-2*d,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelSegments:4});return p.translate(0,0,-h/2+d),p.rotateY(Lt/2),oe(p,u)};a.add(l([[-2.05,.32],[-2.08,.62],[-1.95,.8],[-1.15,.86],[1.55,.88],[2.02,.78],[2.08,.5],[2,.32]],1.72,o,.05),l([[-1.08,.86],[-.5,1.3],[.75,1.33],[1.45,.88]],1.5,k("#10151a",.06,.5),.06),l([[-.42,1.3],[-.3,1.39],[.62,1.4],[.76,1.33]],1.42,o,.05),N(1.4,.12,.04,k("#fff",.2,0,{emissive:s?"#ff4030":"#200",emissiveIntensity:s?2:.4}),0,.68,-2.12),N(1.45,.12,.04,k("#eef3f6",.1,0,{emissive:"#fff",emissiveIntensity:s?2.5:.3}),0,.66,2.12))}for(let l of[-1,1])for(let c of[-1,1])a.add(Me(.31,.31,.2,k("#151515",.8),l*.8,.31,c*1.25,{r:[0,0,Lt/2]}),Me(.17,.17,.21,sn(),l*.8,.31,c*1.25,{r:[0,0,Lt/2]}));a.userData.near=1,a.position.set(-3,0,-20+r*10.2),i.add(a),n.push(a)}rp(i,n),i.userData={...i.userData,out:1,span:40.8,stand:Kt(.1,.12,0),gy:.12}},beach(i,e){Pi(i,e,e.time),i.add(oe(new tt(120,60,1,1).rotateX(-Lt/2),Ge("sand",26,13,{rough:.95,bump:3}),0,0,18,{c:!1}));let t=Vi[e.time]||Vi.day,n={t:is.t,a:{value:new Ae(t[1])},b:{value:new Ae(t[2])},sc:{value:new Ae(t[3])},sd:{value:Kt(...t[4]).normalize()}},s=new ln(new tt(260,120,200,120).rotateX(-Lt/2),new qn({uniforms:n,transparent:!0,vertexShader:"varying vec3 w;uniform float t;float W(vec2 p){return sin(p.y*.55+t*1.1+sin(p.x*.12)*1.4)*.13+sin(p.x*.4+p.y*.9+t*1.6)*.045;}varying float h;void main(){vec4 q=modelMatrix*vec4(position,1.);float k=smoothstep(-9.,-22.,q.z);h=W(q.xz)*(.35+k);q.y+=h;w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;varying float h;uniform float t;uniform vec3 a,b,sc,sd;float H(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float F(vec2 p){return N(p*.7+t*.3)+N(p*1.9-t*.45)*.45+N(p*4.7+t*.8)*.2;}void main(){float D=length(w-cameraPosition),e=.05+D*.004;vec2 p=w.xz;float f=F(p);vec3 n=normalize(vec3(f-F(p+vec2(e,0.)),e*5.5,f-F(p+vec2(0.,e))));vec3 v=normalize(cameraPosition-w);float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);vec3 sk=mix(b,a,smoothstep(0.,.5,abs(r.y)));float sh=w.z+9.+1.1*sin(t*.55)+.8*N(vec2(p.x*.35,t*.2));float dp=clamp(-sh/16.,0.,1.);vec3 wc=mix(vec3(.18,.52,.5),vec3(.02,.16,.24),dp)*${e.time==="night"?".22":"1."};vec3 c=mix(wc*(.6+.5*sc),sk,clamp(fr,0.,.9))+sc*pow(max(dot(normalize(r),sd),0.),220.)*5.;float fo=smoothstep(-1.7,-.1,sh)*(.55+.6*N(p*3.+t))+smoothstep(.13,.2,h)*N(p*2.4+t)*.6;c=mix(c,vec3(1.),clamp(fo,0.,.9));float al=smoothstep(.15,-.7,sh);gl_FragColor=vec4(c,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));s.position.set(0,.02,-60),s.userData.follow=1,i.add(s);for(let r=0;r<2;r++){let a=new K;a.add(oe(new ft(.09,.15,4.4,12,8),Ge("bark",2,5),0,2.2,0));let o=xd(k("#4b7f36",.6,0,{side:xt}),.05,"1."),l=new tt(.5,2.1,6,10),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=(c.getY(h)+1.05)/2.1,d=c.getX(h);c.setX(h,d*Math.sin(Math.min(1,u+.1)*Lt)*(.75+.25*Math.abs(Math.sin(u*40)))),c.setY(h,.55*Math.sin(u*2.1)-u*u*.9),c.setZ(h,u*1.9)}l.computeVertexNormals();for(let h=0;h<11;h++)a.add(oe(l,o,0,4.35,0,{r:[rt(-.2,.25),h*.571,0]}));a.position.set(r?6.5:-5.2,0,-3-r*2),a.rotation.z=r?.12:-.14,i.add(a)}i.userData={...i.userData,out:1,span:0,stand:Kt()}}};var Rt=(i=0,e=0,t=0)=>new U(i,e,t),gn=Math.PI,oi=(i,e,t,n,s,r,a,o,l,c=0,h)=>{let u=ni(1024,Math.round(1024*a/r),(f,p,_)=>{f.fillStyle=o,f.fillRect(0,0,p,_),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle";let m=_*.62;f.font=`700 ${m}px system-ui,sans-serif`;let g=f.measureText(e).width;g>p*.88&&(f.font=`700 ${m*p*.88/g}px system-ui,sans-serif`),f.fillText(e,p/2,_*.53)}),d=new K;return d.add(N(r+.05,a+.05,.05,k("#2a2c30",.5),0,0,0,{b:.01}),oe(new tt(r,a),h?new Pt({map:u}):new Dt({map:u,roughness:.6}),0,0,.028,{c:!1})),d.position.set(t,n,s),d.rotation.y=c,i.add(d),d},op=null,Q2=()=>op||(op=ni(128,160,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t),i.fillStyle="#f7f3e8",i.fillRect(0,t*.3,e,t*.42),i.fillStyle="#33363c",i.fillRect(e*.16,t*.38,e*.68,t*.07),i.fillStyle="#8a8d92";for(let n=0;n<3;n++)i.fillRect(e*.24,t*(.5+n*.06),e*(.52-n*.1),t*.025)}));function Sc(i,e,t){let n=new bn(t?new ft(.5,.5,1,14):new cn(1,1,1),new Dt({map:Q2(),roughness:.5}),e.length),s=new Ut,r=new Ae;e.forEach((a,o)=>{s.position.set(a[0],a[1],a[2]),s.scale.set(a[3],a[4],a[5]),s.rotation.set(0,a[7]||0,0),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,r.set(a[6]))}),n.castShadow=!0,n.receiveShadow=!0,i.add(n)}var lp=["#c8372d","#e0a21f","#2f7d4f","#2b66b0","#e8e3d6","#d9682a","#7a3f8f","#38a0a8","#b8254f","#f0d050"];function yd(i,e,t,n,s,r,a=5){let o=new K,l=k("#e9ebec",.45,.2);o.add(N(n,s,.03,k("#dfe2e4",.6),0,s/2,-.2),N(n,.12,.44,k("#3c4248",.5),0,.06,0));for(let u of[-1,1])o.add(N(.04,s,.42,l,u*n/2,s/2,0));let c=[],h=[];for(let u=0;u<a;u++){let d=.14+u*(s-.2)/a,f=(s-.2)/a;o.add(N(n,.025,.4,l,0,d,0,{b:.004}),N(n,.045,.012,k(u%2?"#f2c230":"#d8332a",.5),0,d-.008,.203,{b:.003}));let p=-n/2+.05;for(;p<n/2-.1;){let _=Un()<.45,m=lp[Un()*lp.length|0],g=_?rt(.07,.095):rt(.09,.17),v=Math.min(f*.82,_?rt(.13,.24):rt(.16,.3)),x=2+(Un()*3|0);for(let y=0;y<x&&p+g<n/2-.03;y++)(_?h:c).push([p+g/2,d+.013+v/2,.08+rt(-.012,.012),g*.94,v,_?g*.94:.17,m,rt(-.05,.05)]),p+=g+.006;p+=.015}}Sc(o,c),h.length&&Sc(o,h,1),o.position.set(e,0,t),o.rotation.y=r,i.add(o)}var wc=[["#c8261f",.042],["#e88a1c",.045],["#5f9a32",.043],["#d9b52a",.04],["#8a2f4a",.036]];function Hr(i,e,t,n=1.9,s=0){let r=new K,a=Ge("plank",2,1,{color:"#d8b487"});r.add(N(n,.62,.6,a,0,.31,0),N(n+.06,.05,.68,a,0,.645,0));let o=Math.round(n/.38),l=new Le(1,14,10),c=[];for(let h=0;h<o;h++){let u=-n/2+n*(h+.5)/o,d=n/o-.03,f=wc[h%wc.length],p=new K;p.add(N(d,.02,.56,a,0,0,0),N(d,.1,.02,a,0,.05,.28),N(d,.1,.02,a,0,.05,-.28),N(.018,.1,.56,a,-d/2,.05,0),N(.018,.1,.56,a,d/2,.05,0)),p.position.set(u,.76,0),p.rotation.x=-.24*(r.back||1),r.add(p);let _=new bn(l,k(f[0],.42),60),m=new Ut,g=0;for(let v=0;v<2;v++)for(let x=0;x<6;x++)for(let y=0;y<4&&!(g>=60);y++)m.position.set(-d/2+.05+y*(d-.1)/3+(v?.02:0),.045+v*.062,-.24+x*.094+(v?.035:0)),m.scale.setScalar(f[1]*rt(.92,1.06)),m.updateMatrix(),_.setMatrixAt(g++,m.matrix);_.count=g,_.castShadow=_.receiveShadow=!0,p.add(_)}return r.position.set(e,0,t),r.rotation.y=s,i.add(r),r}var ss=(i,e,t,n,s=3)=>{for(let r=0;r<s;r++)for(let a of[-1.5,1.5])i.add(oe(new cn(.26,.04,1.3),new Pt({color:new Ae(1.9,1.95,2)}),a,e,t+(n-t)*r/(s-1),{c:!1}))};Object.assign(Cn,{shop(i,e){let t=un(i,{...e,w:7.6,h:3.1,back:-3.6,floor:"tile",wall:"#eef0ee",win:null}),n=t.back;for(let r of[-2.45,0,2.45])yd(i,r,n+.24,2.35,2.15,0);yd(i,-3.52,-1.5,3,1.95,gn/2),yd(i,3.52,-1.5,3,1.95,-gn/2),oi(i,"FRESH MARKET",0,2.62,n+.06,3.1,.46,"#1f7a46","#ffffff");for(let[r,a,o]of[["FRUIT",-1.75,"#d8652a"],["DAILY",1.75,"#2b66b0"]])oi(i,r,a,2.45,-1.75,.95,.26,o,"#ffffff");ss(i,3.06,-2.8,2.6);let s=Hr(i,0,.72,2.1);s.userData.front=1,Hr(i,-2.35,-1.1,1.2,.35),i.userData={...i.userData,stand:Rt(0,0,.08),bin:Rt(0,.9,.68),lamp:Rt(0,2.7,.8),w:7.6}},boutique(i,e){let t=un(i,{...e,w:7,h:3,back:-3.1,wall:"#efe6dc",floor:"wood",win:null}),n=t.back,s=(r,a,o,l)=>{let c=new K,h=k("#2b2c2f",.35,.7);c.add(Me(.014,.014,o,h,0,1.52,0,{r:[0,0,gn/2],n:12}));for(let d of[-1,1])c.add(Me(.014,.014,1.52,h,d*o/2,.76,0,{n:12}),N(.03,.03,.46,h,d*o/2,.015,0));let u=Math.round(o/.075);for(let d=0;d<u;d++){let f=["#b3363a","#20304f","#e7dcc8","#5c7a5a","#c99a3c","#7b4a63","#3f7f8c","#1f2023"][d*5%8|0],p=rt(.62,.98),_=-o/2+.07+d*(o-.14)/(u-1),m=new Ln;m.moveTo(-.05,0),m.lineTo(.05,0),m.lineTo(.21,-.07),m.lineTo(.19,-p*.5),m.lineTo(.21+rt(0,.06),-p),m.lineTo(-.21-rt(0,.06),-p),m.lineTo(-.19,-p*.5),m.lineTo(-.21,-.07);let g=oe(new Tn(m,{depth:.022,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),Wt(f,2),_,1.47,0,{r:[0,gn/2+rt(-.12,.12),0]});c.add(g)}c.position.set(r,0,a),c.rotation.y=l,i.add(c)};s(-1.75,n+.55,2.6,0),s(1.75,n+.55,2.6,0),s(-2.95,-.6,2,gn/2),s(2.95,-.6,2,gn/2),oi(i,"NEW IN",0,2.5,n+.05,1.6,.36,"#1f2023","#f3e7d3");for(let r of[-.32,.32])i.add(oe(new tt(.001,.001),k("#fff"),0,0,0));ti(i,0,.78,1.5,.62,.8,Ge("plank",2,1,{color:"#e4d0b2"}));for(let r=0;r<5;r++)for(let a=0;a<3;a++)i.add(N(.24,.035,.3,Wt(["#e7dcc8","#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][r],2),-.56+r*.28,.82+a*.037,.78,{b:.015}));Bn(i,-1.2,n+.35,1.1),ss(i,2.96,-2.4,2.4),i.userData={...i.userData,stand:Rt(0,0,.12),bin:Rt(0,.94,.7),cloth:1,lamp:Rt(0,2.6,.8),w:7}},market(i,e){Cn.street(i,e);let t=["#c8372d","#2f7d4f","#e0a21f","#2b66b0"];for(let s=0;s<3;s++){let r=new K,a=t[s],o=-2.3-s*2.7,l=s%2?-1.35:1.25;for(let h of[-1,1])for(let u of[-1,1])r.add(Me(.022,.022,2.3,k("#6e553c",.7),h*1.02,1.15,u*.55,{n:8}));for(let h=0;h<8;h++)r.add(N(.265,.02,1.5,Wt(h%2?"#f4efe4":a,1),-.93+h*.265,2.32,0,{r:[.16,0,0],b:.004}),N(.265,.16,.015,Wt(h%2?"#f4efe4":a,1),-.93+h*.265,2.13,.74,{b:.004}));let c=Hr(r,0,.1,1.9);r.position.set(l,.12,o),r.userData.near=1,i.add(r)}let n=Hr(i,0,.72,2.1);n.userData.front=1,n.position.y=.12,n.userData.near=1,i.userData={...i.userData,stand:Rt(0,0,.08),bin:Rt(0,1.02,.68)}},cafe(i,e){let t=un(i,{...e,w:7.4,h:3,back:-3.3,wall:e.wall||"#d8c7ae",floor:"wood",win:null}),n=t.back,s=Ge("plank",2,1,{color:"#a8764a"}),r=k("#2f3f3a",.5);i.add(N(4.2,1.05,.6,r,-.6,.525,n+1.15),N(4.35,.05,.72,s,-.6,1.075,n+1.15));for(let l=0;l<11;l++)i.add(N(.02,.9,.012,k("#41554e",.5),-2.55+l*.39,.5,n+1.457));oi(i,"CAFE",-.6,2.5,n+.05,1.7,.4,"#2f3f3a","#f3e2c2");for(let l=0;l<2;l++){i.add(N(3.6,.035,.24,s,-.6,1.55+l*.4,n+.16));let c=[];for(let h=0;h<22;h++)c.push([-2.3+h*.163,1.57+l*.4+.07,n+.16,.09,.14,.09,["#e8e2d4","#b8674a","#8a9a6a","#5b7f94","#d6b04a"][h*3%5],0]);Sc(i,c,1)}let a=k("#c4c7ca",.25,.9);i.add(N(.62,.42,.42,a,.7,1.31,n+1.1,{b:.03}),Me(.03,.03,.1,k("#222",.4),.55,1.2,n+1.34),Me(.03,.03,.1,k("#222",.4),.82,1.2,n+1.34));let o=oe(new Le(.2,28,14,0,7,0,gn/2),co(),-1.6,1.11,n+1.15);i.add(o,Me(.17,.17,.09,k("#6b3a22",.7),-1.6,1.15,n+1.15));for(let[l,c]of[[-2.3,-.55],[2.35,-.9]])ti(i,l,c,.8,.8,.75,s),ai(i,l-.62,c,gn/2,s),ai(i,l+.62,c,-gn/2,s),i.add(Vr([[.001,0],[.035,0],[.04,.08],[.036,.08],[.001,.012]],k("#f4f0e6",.3),l+.1,.75,c));for(let l of[-1.7,0,1.7])i.add(Me(.004,.004,.7,k("#222",.5),l,2.66,-.6,{n:6}),oe(new wt(.17,.2,28,1,!0),k("#2b2c2f",.4,.5,{side:xt}),l,2.3,-.6),oe(new Le(.05,14,10),new Pt({color:new Ae(3,2.3,1.3)}),l,2.24,-.6,{c:!1}));ti(i,0,.95,1.3,.8,.75,s),ai(i,0,.3,0,s),Bn(i,3,n+.6,1.4),i.userData={...i.userData,desk:Rt(0,.75,.95),seat:Rt(0,.48,.28),stand:Rt(0,0,.32),lamp:Rt(0,2.2,.4),w:7.4}},hospital(i,e){let t=un(i,{...e,w:7,back:-2.9,wall:"#e3eef0",floor:"tile",win:2.1,curtain:"#a9cdd3"}),n=t.back,s=k("#f4f6f7",.4),r=new K;r.add(N(.95,.09,2,s,0,.52,0),N(.92,.16,1.94,Wt("#ffffff",3),0,.64,0,{b:.06}),N(.94,.05,1.2,Wt("#7fb7c4",3),0,.725,.33,{b:.02}),N(.6,.12,.36,Wt("#fff",2),0,.77,-.72,{b:.055}),N(.96,.55,.04,s,0,.75,-1),N(.96,.35,.04,s,0,.6,1));for(let o of[-1,1])for(let l of[-1,1])r.add(Me(.018,.018,.48,sn(),o*.42,.27,l*.85,{n:10}),Me(.05,.05,.03,k("#30343a",.5),o*.42,.05,l*.85,{r:[0,0,gn/2],n:16}));for(let o of[-1,1])r.add(Me(.012,.012,1,sn(),o*.48,.9,.1,{r:[gn/2,0,0],n:10}));r.position.set(-1.35,0,n+1.25),i.add(r),i.add(Me(.012,.012,1.9,sn(),-.55,.95,n+.45,{n:10}),N(.14,.24,.05,k("#dfeff2",.2,0,{transparent:!0,opacity:.8}),-.55,1.82,n+.45,{b:.03}));let a=ni(320,220,(o,l,c)=>{o.fillStyle="#08161a",o.fillRect(0,0,l,c),o.lineWidth=5;for(let[h,u]of[[60,"#4fe08a"],[120,"#4fc3e0"],[175,"#e0c04f"]]){o.strokeStyle=u,o.beginPath();for(let d=0;d<l*.72;d+=2){let f=d%70/70;o.lineTo(d,h-(f>.4&&f<.46?34:f>.46&&f<.5?-14:f>.65&&f<.78?8:0))}o.stroke(),o.fillStyle=u,o.font="700 38px system-ui",o.fillText({60:"76",120:"98",175:"16"}[h],l*.76,h+10)}});i.add(N(.46,.34,.1,k("#dfe4e6",.4),-2.35,1.55,n+.12),oe(new tt(.4,.275),new Pt({map:a}),-2.35,1.55,n+.175,{c:!1}));for(let o of[[.34,.1],[.1,.34]])i.add(N(o[0],o[1],.02,k("#d0353a",.5),.3,2.05,n+.03));i.add(N(1,.9,.45,s,.35,.45,n+.28),N(1.04,.03,.5,sn(),.35,.915,n+.28)),Sc(i,[0,1,2,3,4].map(o=>[-.02+o*.17,1,n+.26,.08,.14,.08,["#fff","#7fb7c4","#e8b04a","#fff","#d0353a"][o],0]),1),ss(i,2.71,-2,2.2),i.userData={...i.userData,stand:Rt(.15,0,.3),lamp:Rt(0,2.4,.8),w:7}},gym(i,e){let t=un(i,{...e,w:8,h:3.2,back:-3.4,wall:"#d5d8da",floor:"wood",win:null}),n=t.back,s=k("#1d1f23",.5,.3),r=oe(new tt(9.8,9).rotateX(-gn/2),k("#34373c",.9),0,.004,.8,{c:!1});i.add(r),i.add(N(7.9,.35,.02,k("#e2572b",.6),0,1.25,n+.012),oe(new tt(4.6,1.5),new Dt({color:"#aeb9c0",roughness:.06,metalness:1}),-1.3,2.2,n+.02,{c:!1})),oi(i,"STRONG",2.5,2.35,n+.05,1.7,.42,"#1d1f23","#ffffff");for(let o=0;o<2;o++){i.add(N(2.5,.05,.42,s,-1.5,.45+o*.42,n+.4,{r:[.2,0,0]}));for(let l=0;l<7;l++){let c=-2.55+l*.35;for(let h of[-1,1])i.add(Me(.07+o*-.012,.07+o*-.012,.09,s,c+h*.08,.55+o*.42,n+.4,{r:[0,0,gn/2],n:6}));i.add(Me(.015,.015,.12,sn(),c,.55+o*.42,n+.4,{r:[0,0,gn/2],n:8}))}}for(let o of[-1,1])i.add(N(.06,1.1,.45,s,-1.5+o*1.28,.55,n+.4));let a=new K;a.add(N(.75,.16,1.7,k("#3a3d43",.5),0,.1,0,{b:.04}),N(.5,.01,1.5,k("#111",.8),0,.187,.05));for(let o of[-1,1])a.add(N(.05,1.15,.07,k("#c4c8cc",.3,.7),o*.36,.7,-.68,{r:[-.12,0,0]}),N(.05,.05,.6,s,o*.36,1.02,-.42));a.add(N(.72,.4,.06,s,0,1.28,-.76,{r:[-.35,0,0]}),oe(new tt(.4,.2),new Pt({color:"#38b0d8"}),0,1.29,-.725,{r:[-.35,0,0],c:!1})),a.position.set(2.3,0,-1.7),a.rotation.y=gn-.35,i.add(a);for(let[o,l]of[[-3,"#c8372d"],[-3.35,"#2b66b0"]])i.add(oe(new Le(.3,30,20),k(l,.35),o,.3,-.6+(o+3)*2));ss(i,3.16,-2.6,2.6),i.userData={...i.userData,stand:Rt(0,0,.4),lamp:Rt(0,2.6,1),w:8}},library(i,e){let t=un(i,{...e,w:7.4,h:3.1,back:-3.3,wall:"#e6dcc8",floor:"wood",win:null}),n=t.back,s=Ge("plank",1,1,{color:"#9a6b43"}),r=(o,l,c)=>{let h=new K;h.add(N(1.7,2.5,.03,s,0,1.25,-.15));for(let u=0;u<7;u++)h.add(N(1.7,.03,.3,s,0,.03+u*.4,0)),u<6&&Ws(h,-.82,.05+u*.4,0,1.6);for(let u of[-1,1])h.add(N(.04,2.5,.32,s,u*.85,1.25,0));h.position.set(o,0,l),h.rotation.y=c,i.add(h)};for(let o of[-2.6,-.87,.87,2.6])r(o,n+.2,0);r(-3.5,-1.4,gn/2),r(3.5,-1.4,-gn/2),ti(i,0,.95,1.7,.8,.75,s),ai(i,0,.3,0,s);let a=new K;Ws(a,-.12,0,0,.26),a.position.set(.55,.75,.95),i.add(a),i.add(Me(.05,.07,.02,k("#2f5a45",.4,.4),-.62,.76,.9),Me(.01,.01,.3,k("#c9a24a",.3,.8),-.62,.91,.9),N(.26,.07,.12,k("#2f7a55",.3,0,{emissive:"#1f5a3a",emissiveIntensity:.5}),-.62,1.08,.9,{b:.03})),ss(i,3.06,-2.4,2.4),i.userData={...i.userData,desk:Rt(0,.75,.95),seat:Rt(0,.48,.28),stand:Rt(0,0,.32),lamp:Rt(0,2.4,.6),w:7.4}},station(i,e){let t=un(i,{...e,w:11,h:3.6,back:-4.4,wall:"#d9dcd8",floor:"tile",win:null}),n=t.back,s=new K;s.add(N(9.6,2.3,.8,k("#c9ced2",.3,.6),0,1.35,0,{b:.12}),N(9.62,.28,.82,k("#1f6fb0",.4),0,.75,0,{b:.02}));for(let r=0;r<7;r++){let a=r%3===1;if(s.add(N(a?.95:.9,a?1.85:.8,.03,k(a?"#aeb5ba":"#1c2a33",a?.35:.08,.5),-3.9+r*1.3,a?1.2:1.6,.405,{b:.03})),a)for(let o of[-1,1])s.add(N(.32,.75,.02,k("#1c2a33",.08,.5),-3.9+r*1.3+o*.22,1.6,.43))}s.position.set(0,-.1,n+.7),i.add(s),i.add(N(11,.02,.34,k("#f2c230",.7),0,.012,n+1.6),N(11,.02,.5,k("#22252a",.9),0,.008,n+1.2));for(let r of[-3.1,3.1])i.add(N(.42,3.6,.42,k("#eceeea",.6),r,1.8,-1.2,{b:.03}));oi(i,"PLATFORM 2",0,2.95,-1.4,2.2,.4,"#1f4f80","#ffffff");for(let r of[-2,2.2]){let a=new K;a.add(N(1.5,.05,.42,Ge("plank",2,1),0,.45,0),N(1.5,.35,.04,Ge("plank",2,1),0,.75,-.2));for(let o of[-.6,.6])a.add(N(.05,.45,.38,sn(),o,.22,0));a.position.set(r,0,-1.9),i.add(a)}ss(i,3.56,-3,2.6),i.userData={...i.userData,stand:Rt(0,0,.3),lamp:Rt(0,3,.6),w:10}},stage(i,e){let t=un(i,{...e,w:9,h:3.8,back:-3.4,wall:"#2a2230",floor:"wood",win:null,night:!0}),n=t.back,s=new tt(9,3.8,220,4),r=s.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,.1*Math.sin(r.getX(o)*9)+.04*Math.sin(r.getX(o)*23));s.computeVertexNormals();let a=Wt("#8c1f2c",6);a.side=xt,i.add(oe(s,a,0,1.9,n+.2));for(let o=0;o<5;o++){let l=-2.8+o*1.4;i.add(Me(.08,.11,.24,k("#17181b",.5,.4),l,3.4,.6,{r:[.6,0,0]}),oe(new Le(.075,16,10),new Pt({color:new Ae(...[[3,2.4,1.4],[2.6,1,2.2],[1.2,2,3],[2.6,1,2.2],[3,2.4,1.4]][o])}),l,3.3,.67,{c:!1}))}for(let o of[-3.1,3.1])i.add(N(.6,1.1,.5,k("#17181b",.7),o,.55,-1.6),Me(.2,.2,.03,k("#3a3c42",.5),o,.4,-1.34,{r:[gn/2,0,0]}),Me(.13,.13,.03,k("#3a3c42",.5),o,.82,-1.34,{r:[gn/2,0,0]}));i.userData={...i.userData,stand:Rt(0,0,.3),lamp:Rt(0,3,1.4),w:9}}});function cp(i,e,t){let n=e.bin||Rt(0,.9,.68),s=e.gy||0,r=new K,a=k("#c8372d",.5),o=e.cloth||/cloth|dress|shirt|shoe|sari|saree/.test(t.obj||"");for(let g=0;g<4;g++){let v=g===3?k("#a92d25",.5):a,x=-.02-g*.058;for(let y of[-1,1])r.add(N(.41,.018,.012,v,0,x,y*.132,{b:.004}),N(.012,.018,.27,v,y*.2,x,0,{b:.004}))}r.add(N(.36,.01,.23,a,0,-.21,0));for(let g=0;g<9;g++)for(let v of[-1,1])r.add(N(.01,.19,.008,a,-.18+g*.045,-.11,v*.128,{b:.002}));for(let g=0;g<6;g++)for(let v of[-1,1])r.add(N(.008,.19,.01,a,v*.193,-.11,-.11+g*.044,{b:.002}));let l=oe(new jt(.17,.009,8,24,gn),k("#2a2c30",.4,.5),0,-.01,0);r.add(l),i.add(r);let c=g=>o?N(.22,.05,.26,Wt(["#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][g%4],2),0,0,0,{b:.02}):oe(new Le(wc[g%5][1],18,14),k(wc[g%5][0],.42),0,0,0),h=[-.2,.05,-.34,.2,-.08],u=5,d=5.2,f=[],p=[];for(let g=0;g<u;g++){let v=c(g);i.add(v),f.push(v);let x=c(g);x.position.set(-.1+g%3*.1,-.13+(g>2?.07:0),g%2?.05:-.05),x.scale.multiplyScalar(o?.8:1),r.add(x),p.push(x)}let _=(g,v,x)=>(g=Math.min(1,Math.max(0,(g-v)/(x-v))),g*g*(3-2*g)),m=n.clone();return{ik(g,v){let x=Math.floor(v/d),y=x%u,S=v%d,b=Rt(h[y],n.y+.02,n.z-.04+y%2*.07),M=g.wp[g.ix.head],w=Rt(.36,s+.86+.006*Math.sin(v*1.7),.2);g.hand("L",w.clone().add(Rt(-.1,.2,.14)),1),g.grip.L=.75;{let G=g.wp[g.ix["hand.L"]],fe=g.wp[g.ix["lowerarm01.L"]];G&&fe&&w.copy(G).lerp(fe,.42).add(Rt(0,-.175,0))}r.position.copy(w),r.rotation.set(.02*Math.sin(v*1.9),.55,.03*Math.sin(v*1.3));let R=Rt(-.1,s+g.H*.735,.36),C=w.clone().add(Rt(-.03,.1,0)),P=b.clone(),z=_(S,.35,1.1),Y=_(S,1.4,2.2),L=_(S,3.1,3.9),W=_(S,4.15,4.8);S>1.3&&(P=b.clone().lerp(R,Y).lerp(C,L)),P.y+=.07*Math.sin(L*gn),P.z+=.2*Math.sin(Math.min(1,L*1.02)*gn)+.1*L*(1-W),P.x-=.05*L*(1-W);let Z=S>0&&S<4.1;if(f.forEach((G,fe)=>{G.visible=fe===y&&Z}),S>4&&S<4.1&&(P.y-=(S-4)*.9),f[y].position.copy(P),f[y].rotation.set(Y*(1-L)*Math.sin(v*2)*.5,Y*(1-L)*Math.sin(v*1.6)*.8,0),p.forEach((G,fe)=>G.visible=x>=u?!0:fe<x||fe===y&&S>=4.1),g.hand("R",P.clone().add(Rt(-.055,.045,-.07)),z*(1-W),g.wp[g.ix["uparm.R"]].clone().add(Rt(-.6,-.35,.1+.55*L))),g.grip.R=.3+.5*_(S,1.05,1.3)*(1-_(S,3.95,4.15)),Z&&S>1.25){let G=g.hold("R",Rt());o?G.add(Rt(0,-.01,.09)):G.add(Rt(0,.004,.012)),f[y].position.lerp(G,_(S,1.25,1.45)*(1-_(S,3.9,4.1)))}m=S<1.2||S>4.2?b.clone():P.clone()},look:()=>m}}var fn=(i=0,e=0,t=0)=>new U(i,e,t),ht=Math.PI,Hi=(i,e,t)=>new Pt({color:new Ae(i,e,t)}),Ft=(i=0,e=0,t=0,n=0)=>{let s=new K;return s.position.set(i,e,t),s.rotation.y=n,s},Xs=(i,e="#ffc46b",t=1.7)=>i.night?{emissive:e,emissiveIntensity:t}:i.dusk?{emissive:e,emissiveIntensity:t*.55}:{},ho=(i,e,t,n,s,r,a,o)=>{let l=ni(1024,Math.round(1024*a/r),(d,f,p)=>{let _=d.createLinearGradient(0,0,0,p);(e.night?["#070d20","#1b2850","#2f3f6e"]:e.dusk?["#5866a4","#e58f62","#ffcd90"]:["#5fa3df","#a9d0f0","#e6f1f8"]).forEach((x,y)=>_.addColorStop(y/2,x)),d.fillStyle=_,d.fillRect(0,0,f,p);let g=x=>{let y=Math.sin(x*127.1+r*31)*43758.5;return y-Math.floor(y)};if(e.night)for(let x=0;x<70;x++)d.fillStyle="rgba(255,255,255,"+(.3+.6*g(x))+")",d.fillRect(g(x+200)*f,g(x+400)*p*.5,2,2);let v=e.night?"#141c35":e.dusk?"#6d5672":"#7f9cb4";if(o==="city")for(let x=0;x<26;x++){let y=x/26*f,S=f/26*(.8+g(x)*.7),b=p*(.2+g(x+60)*.42);d.fillStyle=x%2?v:e.night?"#0e1428":e.dusk?"#5a4664":"#93adc2",d.fillRect(y,p*.95-b,S,b+p*.1);for(let M=0;M<4;M++)for(let w=0;w<b/16-1;w++){let R=g(x*40+M*9+w)<.5;d.fillStyle=e.night?R?"#ffd27d":"#1c2745":e.dusk?R?"#ffd9a0":"#4a3a58":"rgba(255,255,255,.35)",d.fillRect(y+4+M*(S-6)/4,p*.95-b+7+w*16,(S-6)/7,8)}}else if(o==="air"){d.fillStyle=e.night?"#1a2032":e.dusk?"#7c6672":"#9aa3a6",d.fillRect(0,p*.7,f,p*.3),d.fillStyle=e.night?"#10172a":e.dusk?"#6a5264":"#7e9a86",d.fillRect(0,p*.64,f,p*.07);let x=(y,S,b,M)=>{d.save(),d.translate(y,S),d.scale(b,b),d.fillStyle="#eef2f5",d.beginPath(),d.moveTo(-190,0),d.quadraticCurveTo(-210,-26,-150,-30),d.lineTo(130,-30),d.quadraticCurveTo(195,-24,205,-4),d.quadraticCurveTo(190,16,130,16),d.lineTo(-120,16),d.closePath(),d.fill(),d.fillStyle=M,d.beginPath(),d.moveTo(-190,-10),d.lineTo(-212,-92),d.lineTo(-168,-92),d.lineTo(-120,-30),d.closePath(),d.fill(),d.fillStyle="#c2cad1",d.beginPath(),d.moveTo(20,0),d.lineTo(-70,58),d.lineTo(-30,58),d.lineTo(80,2),d.closePath(),d.fill(),d.fillStyle=e.night?"#ffd98c":"#41515e";for(let w=0;w<15;w++)d.fillRect(-130+w*17,-19,8,9);d.fillStyle="#333";for(let w of[-40,150])d.beginPath(),d.arc(w,26,9,0,7),d.fill();d.restore()};x(f*.3,p*.72,1.25,"#1f6fb0"),x(f*.78,p*.67,.62,"#c8372d")}else for(let x=0;x<3;x++){d.fillStyle=[v,e.night?"#0f1730":e.dusk?"#5c4a5e":"#6f9079",e.night?"#0a1022":e.dusk?"#463a48":"#4f7a50"][x],d.beginPath(),d.moveTo(0,p);for(let y=0;y<=f;y+=8)d.lineTo(y,p*(.6+.12*x)-p*.07*Math.sin(y*.006*(x+1)+x*2)-p*.03*Math.sin(y*.021+x));d.lineTo(f,p),d.fill()}}),c=k("#e9ebec",.45,.2),h=Ft(t,n,s);h.add(oe(new tt(r,a),new Pt({map:l,color:e.night?"#fff":new Ae(1.5,1.5,1.5)}),0,0,0,{c:!1,v:!1}),N(r+.1,.07,.09,c,0,a/2,.03),N(r+.1,.07,.09,c,0,-a/2,.03));let u=Math.max(2,Math.round(r/1.35));for(let d=0;d<=u;d++)h.add(N(.06,a,.08,c,-r/2+r*d/u,0,.03));return i.add(h),h},e_=(i,e,t,n=[3,2.2,1.1])=>{let s=new bn(new Le(.045,8,6),t.time==="day"||!t.time?k("#fff3d0",.3):Hi(...n),e.length),r=new Ut;e.forEach((a,o)=>{r.position.set(...a),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),i.add(s)},Tc=(i,e,t,n=6,s)=>{let r=Ft(e,0,t),a=k(s?"#dfe9ee":"#2f5238",.9),o=k(s?"#c3d4dc":"#3a6143",.9);r.add(Me(.08,.14,n*.3,Ge("bark",1,2),0,n*.15,0,{n:9}));for(let l=0;l<5;l++)r.add(oe(new wt(n*(.2-l*.033),n*.28,11),l%2?o:a,0,n*(.3+l*.15),0,{r:[0,l*1.3,0]}));return i.add(r),r},t_=(i,e,t)=>i.add(oe(new wn(80,48).rotateX(-ht/2),Ge(e,46,46,{rough:.95,bump:2,...t}),0,0,0,{c:!1})),hp=(i,e,t=0,n,s=-60)=>{let r=new K;r.userData={},Cn.beach(r,e);let a=r.children.find(o=>o.material&&o.material.isShaderMaterial&&o.userData.follow);if(a)return n&&(a.material.vertexShader=a.material.vertexShader.replace("float k=smoothstep(-9.,-22.,q.z)","float k=.55"),a.material.fragmentShader=a.material.fragmentShader.replace(/float sh=w\.z\+9\.[^;]*;/,"float sh=-9.;")),a.position.set(0,t,n?0:s),a.userData={follow:1},i.add(a),a},vd=(i,e,t,n,s="#6b4a32",r=2.1)=>{let a=Ft(e,0,t,n);a.add(N(.95,r,.06,k(s,.5),0,r/2,0),N(1.1,.08,.1,k("#efe9dd",.5),0,r+.04,0),oe(new Le(.03,12,8),k("#c9a24a",.3,.8),.36,1,.05));for(let o of[-1,1])a.add(N(.08,r,.1,k("#efe9dd",.5),o*.51,r/2,0));i.add(a)},Ec=(i,e,t,n,s,r=0)=>{let a=Ft(e,0,t,r),o=Wt(s,4);a.add(N(n,.26,.86,o,0,.28,0,{b:.07}),N(n,.5,.22,o,0,.62,-.36,{b:.09}));for(let l of[-1,1])a.add(N(.2,.42,.86,o,l*n/2,.42,0,{b:.08}),N(n/2-.14,.16,.68,o,l*(n/4-.03),.46,.06,{b:.07}));return i.add(a),a},li=(i,e)=>{i.userData={...i.userData,...e}};Object.assign(Cn,{apartment(i,e){let t=un(i,{...e,w:8,h:2.9,back:-3.2,wall:"#eceae4",floor:"wood",win:null}),n=t.back,s=k("#3d4a52",.45),r=Ge("marble",2,1,{rough:.24,bump:.1}),a=Ge("plank",2,1,{color:"#d9b98c"});ho(i,e,2.2,1.55,n+.03,3.1,2.3,"city"),i.add(N(3.5,.88,.6,s,-2,.44,n+.32),N(3.6,.04,.66,r,-2,.9,n+.34),N(.75,2.1,.66,k("#c9ced1",.3,.7),-3.45,1.05,n+.36,{b:.02}),N(2.6,.6,.34,a,-1.75,2,n+.18));for(let o=0;o<5;o++)i.add(N(.62,.72,.015,k("#475761",.45),-2.95+o*.66,.46,n+.63));i.add(Me(.012,.012,.26,sn(),-1.1,1.04,n+.14,{n:10}),N(.6,.012,.46,k("#0d0e10",.12,.2),-2.1,.925,n+.34));for(let o=0;o<4;o++)i.add(Me(.045,.045,.15,k(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][o],.4),-.75+o*.12,1,n+.2));i.add(N(1.7,.92,.5,k("#f1ede4",.5),-1.95,.46,-1.35),N(1.85,.05,.66,r,-1.95,.945,-1.35));for(let o of[-2.35,-1.55])i.add(Me(.17,.17,.05,a,o,.68,-.8,{n:24}),Me(.02,.02,.66,k("#222",.4,.5),o,.34,-.8,{n:8}),Me(.14,.16,.02,k("#222",.4,.5),o,.01,-.8,{n:20}),Me(.004,.004,.8,k("#222",.5),o,2.5,-1.35,{n:6}),oe(new Le(.09,18,12),Hi(2.4,1.9,1.2),o,2.08,-1.35,{c:!1}));Ec(i,2.25,-1.9,2.1,"#8a9498"),i.add(N(2.6,.012,1.9,Wt("#c8bda9",9),2,.007,-.9),N(1,.06,.55,a,2.2,.4,-.75));for(let o of[-1,1])i.add(N(.05,.38,.45,k("#222",.4,.5),2.2+o*.42,.19,-.75));Bn(i,3.6,n+.6,1.3),oo(i,.75,n+.5,!0),li(i,{stand:fn(.2,0,.3),seat:fn(1.9,.55,-1.8),lamp:fn(0,2.2,.6),w:8})},mansion(i,e){let t=un(i,{...e,w:9.6,h:4.1,back:-4.2,wall:"#e6d9bf",floor:"tile",win:null}),n=t.back,s=k("#c9a24a",.3,.85),r=Wt("#8c2230",5),a=Ge("plank",2,2,{color:"#8a5a38"});for(let l=0;l<9;l++)i.add(N(2.7,.17,.34,Ge("marble",2,.3,{rough:.3}),0,.085+l*.17,n+3-l*.31),N(1.5,.012,.345,r,0,.178+l*.17,n+3-l*.31,{b:.004}));i.add(N(9.5,.14,.9,Ge("marble",4,.5,{rough:.3}),0,1.53,n+.42));for(let l of[-1,1]){for(let c=0;c<10;c++)i.add(Me(.03,.045,.8,k("#f4efe4",.4),l*1.42,.5+c*.16,n+3.05-c*.31,{n:10}));i.add(N(.1,.09,3.35,a,l*1.42,1.62,n+1.62,{r:[.48,0,0]}));for(let c=0;c<10;c++)i.add(Me(.03,.045,.8,k("#f4efe4",.4),l*(1.6+c*.33),2,n+.84,{n:10}));i.add(N(3.3,.09,.1,a,l*3.05,2.42,n+.84));for(let c of[-.9,n+1.1])i.add(Me(.2,.22,3.7,Ge("marble",1,2,{rough:.3}),l*3.75,1.95,c,{n:30}),N(.56,.2,.56,s,l*3.75,.1,c),N(.56,.2,.56,s,l*3.75,3.9,c))}Ii(i,0,2.75,n+.03,1.2,1.5,0),Ii(i,-3,2.75,n+.03,.8,1,1),Ii(i,3,2.75,n+.03,.8,1,2),vd(i,-2.9,n+.02,0,"#5b3a26",1.45),vd(i,2.9,n+.02,0,"#5b3a26",1.45);let o=Ft(0,3.1,-.4);o.add(Me(.02,.02,1,s,0,.55,0,{n:8}),oe(new jt(.62,.025,10,48).rotateX(ht/2),s,0,0,0),oe(new jt(.34,.02,10,36).rotateX(ht/2),s,0,.26,0));for(let l=0;l<12;l++)o.add(oe(new Le(.045,12,8),Hi(3,2.3,1.3),Math.cos(l*ht/6)*.62,.08,Math.sin(l*ht/6)*.62,{c:!1}));i.add(o,N(1.6,.012,5,r,0,.008,1.4));for(let l of[-1,1])Bn(i,l*2.2,-1.1,1.5);li(i,{stand:fn(0,0,.5),lamp:fn(0,3,-.3),w:9})},mall(i,e){let t=un(i,{...e,w:11,h:5.2,back:-6,wall:"#f1f0ec",floor:"tile",win:null}),n=t.back,s=k("#f7f7f5",.4),r=()=>{let c=co();return c.opacity=.18,c};ho(i,e,0,4.2,n+.04,6.5,1.5,"city");let a=[["FASHION","#c8372d",-3.7],["CLOTHES","#2b66b0",0],["TOYS","#2f7d4f",3.7]];for(let c=0;c<2;c++)a.forEach(([h,u,d],f)=>{if(c&&f===1)return;let p=c*2.75;i.add(N(3,2.1,.04,k("#fff4dd",.6,0,{emissive:"#ffe2ad",emissiveIntensity:.7}),d,p+1.05,n+.03),oe(new tt(3,2.1),r(),d,p+1.05,n+.5,{c:!1}));for(let _=0;_<5;_++)i.add(N(.3,.45+.3*(_%2),.2,k(["#c8372d","#e0a21f","#2f7d4f","#2b66b0","#7a3f8f"][(_+f)%5],.6),d-1.1+_*.55,p+.35+.15*(_%2),n+.25));oi(i,c?["BOOKS","","COFFEE"][f]:h,d,p+2.32,n+.55,2.2,.36,u,"#ffffff")});i.add(N(11,.22,1.5,s,0,2.62,n+.75),N(11,.9,.03,r(),0,3.18,n+1.5),N(11,.05,.07,sn(),0,3.65,n+1.5));for(let c of[-1,1])i.add(N(1.5,.2,8,s,c*4.8,2.62,n+4),N(.03,.9,8,r(),c*4.08,3.18,n+4),N(.07,.05,8,sn(),c*4.08,3.65,n+4),Me(.17,.17,5.2,s,c*3.6,2.6,-1.6,{n:26}));let o=Ft(1.9,0,-3.1,0);o.add(N(1,.24,4.1,k("#40454a",.4,.6),0,1.3,0,{r:[.66,0,0]}));for(let c=0;c<15;c++)o.add(N(.8,.03,.2,k("#23262a",.5,.6),0,.2+c*.172,1.5-c*.225));for(let c of[-1,1])o.add(N(.04,.7,4.1,r(),c*.52,1.75,0,{r:[.66,0,0]}),N(.07,.07,4.1,k("#17181b",.5),c*.52,2.1,0,{r:[.66,0,0]}));i.add(o);let l=Ft(-2,0,-2.2);l.add(N(1.6,.42,.5,s,0,.21,0,{b:.05}),N(1.65,.06,.55,Ge("plank",2,1),0,.45,0)),i.add(l),Bn(i,-3.1,-2.2,1.6),Bn(i,3.3,-1.1,1.6),ss(i,5.15,-4,2.4),li(i,{stand:fn(0,0,.4),lamp:fn(0,3.4,1),w:10})},filmset(i,e){let t=un(i,{...e,w:9.6,h:4.2,back:-4.2,wall:"#2b2d31",floor:"asphalt",win:null}),n=t.back,s=k("#17181b",.5,.4),r=k("#28a35a",.95),a=30,o=new tt(4.6,5.2,1,a),l=o.attributes.position;for(let p=0;p<l.count;p++){let _=l.getY(p)+2.6,m=Math.min(Math.max(_-1.5,0),1.1)/1.1*ht/2,g=_<1.5?.012:_<2.6?.7*(1-Math.cos(m)):.7+(_-2.6),v=_<1.5?n+2.7-_+0:_<2.6?n+1.2-.7*Math.sin(m):n+.5;l.setY(p,g),l.setZ(p,v)}o.computeVertexNormals(),r.side=xt,i.add(oe(o,r,0,0,0,{c:!1}));let c=(p,_,m)=>{let g=Ft(p,0,_,m);for(let v=0;v<3;v++)g.add(Me(.015,.015,1,s,Math.cos(v*2.1)*.22,.42,Math.sin(v*2.1)*.22,{n:8,r:[Math.sin(v*2.1)*-.5,0,Math.cos(v*2.1)*.5]}));g.add(Me(.018,.018,1.7,s,0,1.6,0,{n:8}),N(.75,.55,.2,s,0,2.45,0,{r:[.25,0,0]}),oe(new tt(.68,.48),Hi(3.2,3,2.6),0,2.42,.115,{r:[.25,0,0],c:!1})),i.add(g)};c(-2.9,-1.7,.75),c(2.9,-1.7,-.75);let h=Ft(-2.35,0,.15,2.3);for(let p=0;p<3;p++)h.add(Me(.02,.025,1.25,s,Math.cos(p*2.1)*.24,.6,Math.sin(p*2.1)*.24,{n:8,r:[Math.sin(p*2.1)*-.38,0,Math.cos(p*2.1)*.38]}));h.add(N(.24,.26,.46,s,0,1.36,0,{b:.02}),Me(.08,.095,.22,k("#26282c",.25,.5),0,1.36,.32,{r:[ht/2,0,0]}),Me(.11,.11,.06,s,-.02,1.6,-.1,{r:[0,0,ht/2]}),Me(.11,.11,.06,s,-.02,1.6,.14,{r:[0,0,ht/2]})),i.add(h);let u=Ft(2.5,0,-.1,-.7),d=Ge("plank",1),f=Wt("#23262b",2);for(let p of[-1,1])for(let _ of[-1,1])u.add(N(.035,.95,.035,d,p*.26,.45,0,{r:[0,0,p*_*.5]}));u.add(N(.54,.03,.42,f,0,.74,0),N(.54,.24,.02,f,0,1.12,-.2));for(let p of[-1,1])u.add(N(.035,1.25,.035,d,p*.28,.65,-.2));i.add(u),oi(i,"STUDIO 1",-3.4,2.9,n+.08,1.5,.36,"#c8372d","#ffffff",0,1);for(let p=0;p<4;p++)i.add(Me(.05,.05,9.4,s,0,3.95,-3.4+p*1.4,{r:[0,0,ht/2],n:10}));li(i,{stand:fn(0,0,.1),lamp:fn(0,2.8,1.3),w:9})},airport(i,e){let t=un(i,{...e,w:12,h:4.2,back:-5,wall:"#e9ecee",floor:"tile",win:null}),n=t.back;ho(i,e,0,2,n+.04,9.6,3.1,"air");let s=ni(1024,420,(a,o,l)=>{a.fillStyle="#10161c",a.fillRect(0,0,o,l),a.font="700 44px system-ui,sans-serif",[["TIME","TO","GATE"],["10:20","DHAKA","A4"],["10:45","DUBAI","B2"],["11:05","LONDON","A7"],["11:30","TOKYO","C1"]].forEach((c,h)=>{a.fillStyle=h?h%2?"#ffd34d":"#ffe9a8":"#8fb7d6",c.forEach((u,d)=>a.fillText(u,[40,320,820][d],70+h*78))})});i.add(N(2.5,1.08,.1,k("#22262b",.5),0,3.35,-2.3),oe(new tt(2.36,.96),new Pt({map:s}),0,3.35,-2.245,{c:!1}));for(let a of[-.9,.9])i.add(Me(.015,.015,.5,sn(),a,4,-2.3,{n:8}));for(let a of[-3.2,3.2])for(let o=0;o<2;o++){let l=Ft(a,0,-3.3+o*1.5);l.add(N(2.5,.06,.08,sn(),0,.36,0));for(let c=0;c<4;c++)l.add(N(.56,.06,.5,k("#2d4f6b",.6),-.93+c*.62,.43,0,{b:.025}),N(.56,.5,.06,k("#2d4f6b",.6),-.93+c*.62,.72,-.25,{b:.025}));for(let c of[-1,1])l.add(N(.06,.36,.5,sn(),c*1,.18,0));i.add(l)}oi(i,"GATES A  B  C",-3.6,2.95,-1.3,2,.4,"#f2c230","#17181b"),oi(i,"EXIT",3.8,2.95,-1.3,1.1,.4,"#1f7a46","#ffffff");let r=Ft(1.25,0,-.25,-.4);r.add(N(.42,.62,.26,k("#c8372d",.45),0,.38,0,{b:.05}),N(.34,.02,.02,k("#222",.5),0,1.02,0));for(let a of[-1,1])r.add(Me(.008,.008,.34,sn(),a*.15,.85,0,{n:8}),Me(.035,.035,.03,k("#222",.5),a*.15,.035,0,{r:[0,0,ht/2],n:14}));i.add(r),ss(i,4.15,-3.4,2.6),li(i,{stand:fn(0,0,.3),lamp:fn(0,3,.8),w:11})},hotel(i,e){let t=un(i,{...e,w:9.4,h:3.5,back:-4,wall:"#d9c6a5",floor:"tile",win:null}),n=t.back,s=k("#c9a24a",.3,.85),r=Ge("plank",3,1,{color:"#7d5236"});i.add(N(3.8,1.08,.75,r,0,.54,n+1.35),N(4,.06,.9,Ge("marble",3,1,{rough:.2}),0,1.11,n+1.35),N(3.8,.04,.02,s,0,.25,n+1.735),N(4.2,2.7,.05,r,0,1.6,n+.05)),oi(i,"GRAND HOTEL",0,2.55,n+.12,2.6,.42,"#3a2417","#f0d48a");for(let o=0;o<8;o++)for(let l=0;l<3;l++)i.add(N(.3,.2,.04,k("#5d3b25",.6),-1.4+o*.4,1.5+l*.25,n+.1),N(.03,.09,.02,s,-1.4+o*.4,1.5+l*.25,n+.13));i.add(oe(new Le(.055,18,10,0,7,0,ht/2),s,.7,1.15,n+1.55),N(.36,.25,.03,k("#1b1d20",.4),-.7,1.3,n+1.3)),ho(i,e,-3.55,1.5,n+.05,1.7,2.4,"hill"),ho(i,e,3.55,1.5,n+.05,1.7,2.4,"hill"),Ec(i,-3,-1.3,1.7,"#7b2f38",ht/2-.3),Ec(i,3,-1.3,1.7,"#7b2f38",-ht/2+.3);for(let o of[-1,1])i.add(Me(.35,.35,.04,r,o*2.05,.42,-.8),Me(.03,.03,.4,s,o*2.05,.2,-.8,{n:10})),Bn(i,o*4,n+.9,1.8),i.add(Me(.03,.03,.7,s,o*1.5,3.1,-1.4,{n:8}),oe(new ft(.2,.26,.3,28,1,!0),k("#f7e7c9",.9,0,{side:xt,emissive:"#ffb866",emissiveIntensity:1.1}),o*1.5,2.7,-1.4));i.add(N(2.4,.012,4.4,Wt("#7b2f38",7),0,.007,.9));let a=Ft(1.35,0,-.7,.5);a.add(N(.55,.42,.24,k("#8a5a38",.5),0,.22,0,{b:.03}),N(.5,.3,.2,k("#2b3c55",.5),0,.58,0,{b:.03})),i.add(a),li(i,{stand:fn(0,0,.4),lamp:fn(0,2.6,.7),w:9})},haunted(i,e){let t=un(i,{...e,w:7,h:3,back:-3.1,wall:"#8d8a7c",floor:"wood",win:-1.6,curtain:"#5c5348"}),n=t.back,s=Ge("plank",2,1,{color:"#5a4636"});for(let h=0;h<4;h++)i.add(N(1.75,.16,.03,s,-1.6,1.1+h*.33,n+.15+h*.004,{r:[0,0,(h%2?1:-1)*(.05+.05*h)]}));let r=ni(1024,512,(h,u,d)=>{h.clearRect(0,0,u,d),h.strokeStyle="rgba(38,32,26,.75)";for(let f=0;f<5;f++){let p=u*(.12+f*.2),_=0;h.lineWidth=5-f*.5,h.beginPath(),h.moveTo(p,_);for(let m=0;m<11;m++)p+=Math.sin(m*7.3+f*5)*34,_+=24+12*Math.abs(Math.sin(m*3+f)),h.lineTo(p,_),m%4===2&&(h.moveTo(p,_),h.lineTo(p+50*(f%2?1:-1),_+40),h.moveTo(p,_));h.stroke()}for(let f=0;f<7;f++){let p=h.createRadialGradient(u*(.08+f*.15),d*(.9-.3*(f%3)),4,u*(.08+f*.15),d*(.9-.3*(f%3)),120);p.addColorStop(0,"rgba(45,40,28,.5)"),p.addColorStop(1,"rgba(45,40,28,0)"),h.fillStyle=p,h.fillRect(0,0,u,d)}});i.add(oe(new tt(6.9,2.9),new Dt({map:r,transparent:!0,roughness:1}),0,1.48,n+.012,{c:!1}));let a=ni(512,512,(h,u)=>{h.clearRect(0,0,u,u),h.strokeStyle="rgba(235,238,240,.7)",h.lineWidth=2;for(let d=0;d<8;d++){let f=d/7*ht/2;h.beginPath(),h.moveTo(0,0),h.lineTo(Math.cos(f)*500,Math.sin(f)*500),h.stroke()}for(let d=1;d<9;d++){h.beginPath();for(let f=0;f<8;f++){let p=f/7*ht/2,_=d*58;h.lineTo(Math.cos(p)*_,Math.sin(p)*_),f<7&&h.quadraticCurveTo(Math.cos(p+ht/28)*_*.86,Math.sin(p+ht/28)*_*.86,Math.cos(p+ht/14)*_,Math.sin(p+ht/14)*_)}h.stroke()}}),o=new Pt({map:a,transparent:!0,opacity:e.night?.25:.6,side:xt});i.add(oe(new tt(1.1,1.1),o,-2.9,2.42,n+.05,{c:!1}));{let h=oe(new tt(1.1,1.1),o,2.9,2.42,n+.05,{c:!1});h.scale.x=-1,i.add(h)}vd(i,1.9,n+.03,0,"#3e2f25"),Ii(i,.35,1.75,n+.04,.7,.9,0),i.children[i.children.length-1].rotation.z=.16,Ec(i,.2,n+.75,1.7,"#5d5148");let l=ai(i,2.45,-1.1,-.8,s);l.rotation.x=1.45,l.position.y=.22;let c=(h,u,d)=>i.add(Me(.03,.035,.16,k("#e9e2cf",.6),h,u+.08,d,{n:12}),oe(new Le(.018,10,8),Hi(4,2.4,.8),h,u+.19,d,{s:[1,1.9,1],c:!1}));i.add(N(.7,.5,.42,s,-2.7,.25,-1.4)),c(-2.8,.5,-1.4),c(-2.62,.5,-1.36),c(1.35,0,-1.6),li(i,{stand:fn(0,0,.45),lamp:fn(-2.7,1.2,-.6),w:7})},forest(i,e){Cn.park(i,e);let t=[];for(let n=0;n<14;n++){let s=n%2?1:-1;t.push(Tc(i,s*rt(2.9,9),-30+n*2.95,rt(5,8.5)))}for(let n=0;n<9;n++){let s=n%2?1:-1,r=Ft(s*rt(1.7,4),0,-28+n*4.6);r.add(oe(new Ds(rt(.18,.42),1),k("#7d8076",.95),0,.12,0,{s:[1.2,.7,1]})),i.add(r),t.push(r)}i.userData.loop=[...i.userData.loop||[],...t]},antarctica(i,e){Pi(i,e,e.time);let t=Ge("sand",40,40,{color:e.night?"#dfe8ff":"#ffffff",rough:.8,bump:2.4});t.map=null,t.color.set("#eef4f8"),i.add(oe(new wn(90,48).rotateX(-ht/2),t,0,0,0,{c:!1}));let n=k("#bfe0ee",.22,.05),s=k("#e8f4fa",.5);for(let o=0;o<9;o++){let l=-1.25+o*.31,c=rt(20,34),h=rt(4,9),u=Ft(Math.sin(l)*c,0,-Math.cos(l)*c,o);u.add(oe(new wt(h*.75,h,6,3),o%2?n:s,0,h*.42,0,{s:[1.4,1,1]}),oe(new wt(h*.45,h*.6,5),s,h*.7,h*.22,0)),i.add(u)}for(let o=0;o<12;o++)i.add(oe(new Le(rt(.5,1.3),18,10),k("#f4f9fc",.85),(o%2?1:-1)*rt(2.6,8),-.12,rt(-9,1),{s:[1.5,.35,1]}));let r=(o,l,c,h)=>{let u=Ft(o,0,l,h),d=k("#1d242c",.55),f=k("#f7f8f8",.7),p=k("#f0a02c",.5);u.add(oe(new Le(.2,22,16),d,0,.34,0,{s:[1,1.6,.92]}),oe(new Le(.175,22,16),f,0,.32,.045,{s:[.92,1.5,.9]}),oe(new Le(.125,20,14),d,0,.74,0),oe(new wt(.028,.11,10),p,0,.73,.15,{r:[ht/2,0,0]}));for(let _ of[-1,1])u.add(oe(new Le(.09,14,10),d,_*.2,.38,0,{s:[.3,1.9,.8],r:[0,0,_*.22]}),N(.1,.03,.15,p,_*.08,.02,.05),oe(new Le(.016,8,6),k("#fff",.2),_*.05,.78,.105));u.scale.setScalar(c),i.add(u)};r(-1.9,-1.6,1,.4),r(-2.45,-2.2,.85,.7),r(2.2,-2.4,1,-.4),r(1.75,-3.3,.7,-.2),r(-3.4,-4.4,1,.3);let a=Ft(1.35,0,-1.4);a.add(Me(.018,.018,2.3,k("#c8372d",.5),0,1.15,0,{n:10}),N(.62,.36,.012,Wt("#e2572b",2),.32,2.08,0)),i.add(a),li(i,{out:1,span:0,pace:1,stand:fn()})},campus(i,e){Cn.park(i,e),i.add(oe(new tt(26,3.2).rotateX(-ht/2),Ge("pave",9,1.1),0,.016,-4.6,{c:!1}));let t=Ft(0,0,-15.5),n=Ge("brick",7,2.4),s=k("#f3efe6",.6),r=k("#33424f",.15,.3,Xs(e));t.add(oe(new cn(22,6.4,4),n,0,3.2,0),N(22.6,.35,4.6,s,0,6.5,0),N(5.6,.5,2.4,s,0,.25,2.9),N(5.8,.5,2.4,s,0,5.5,2.9));let a=new Ln;a.moveTo(-2.95,0),a.lineTo(2.95,0),a.lineTo(0,1.35),t.add(oe(new Tn(a,{depth:2.3,bevelEnabled:!1}),s,0,5.75,1.75));for(let l=0;l<4;l++)t.add(Me(.22,.26,4.8,s,-2.25+l*1.5,2.9,3.6,{n:26}));for(let l=0;l<2;l++)for(let c=0;c<10;c++){let h=(c<5?-1:1)*(3.9+c%5*1.5);t.add(N(.95,1.6,.1,s,h,1.75+l*2.7,2),N(.78,1.42,.12,r,h,1.75+l*2.7,2.01))}t.add(N(1.7,3,.12,k("#5b3a26",.5),0,2,2.02));let o=Ft(0,7.9,.6);o.add(N(2,2.4,2,n,0,0,0),N(2.3,.2,2.3,s,0,1.25,0),oe(new wt(1.5,1.7,4),k("#48565c",.6),0,2.2,0,{r:[0,ht/4,0]}),Me(.6,.6,.06,k("#fffbe9",.5,0,Xs(e,"#fff0c0",1)),0,.1,1.03,{r:[ht/2,0,0]}),N(.05,.45,.03,k("#222",.5),0,.28,1.08),N(.32,.05,.03,k("#222",.5),.14,.1,1.08)),t.add(o),i.add(t),oi(i,"UNIVERSITY",0,5.55,-11.3,4.4,.4,"#f3efe6","#33424f");for(let l of[-1,1]){let c=Ft(l*1.7,0,-4.2);c.add(Me(.04,.06,2.9,k("#2b2f33",.5,.6),0,1.45,0,{n:12}),oe(new Le(.15,18,12),e.night||e.dusk?Hi(3.4,2.7,1.6):k("#f5f2e8",.3),0,3,0)),i.add(c)}i.userData.loop=[],li(i,{out:1,span:0,pace:1,stand:fn()})},carnival(i,e){Pi(i,e,e.time),t_(i,"sand",{color:"#cbb491"});let t=["#d8332a","#f2c230","#2b8fc0","#2f9d5a","#b0489a","#f08a2c"],n=Ft(-7.5,6.6,-33),s=k("#f4f2ee",.5,.2),r=5;for(let l of[-.45,.45]){n.add(oe(new jt(r,.08,8,64),s,0,0,l),oe(new jt(r*.5,.05,8,48),s,0,0,l));for(let c=0;c<12;c++)n.add(Me(.035,.035,r*2,s,0,0,l,{n:6,r:[0,0,c*ht/12]}))}for(let l=0;l<12;l++){let c=l*ht/6,h=Ft(Math.cos(c)*r,Math.sin(c)*r-.45,0);h.add(N(.95,.55,.9,k(t[l%6],.45),0,-.25,0,{b:.1}),Me(.62,.62,.05,k(t[(l+2)%6],.45),0,.62,0,{n:18}));for(let u of[-1,1])h.add(Me(.02,.02,.85,s,u*.38,.2,0,{n:6}));n.add(h)}for(let l of[-1,1])for(let c of[-.8,.8])n.add(Me(.12,.16,7,s,l*1.5,-3.1,c,{n:10,r:[0,0,l*.45]}));i.add(n);let a=[];for(let l=0;l<48;l++){let c=l*ht/24;a.push([-7.5+Math.cos(c)*r,6.6+Math.sin(c)*r,-32.4],[-7.5+Math.cos(c)*r*.5,6.6+Math.sin(c)*r*.5,-32.4])}let o=(l,c,h,u)=>{let d=Ft(l,0,c),f=16;for(let p=0;p<f;p++){let _=p/f*ht*2,m=k(p%2?"#f7f3ea":u,.8,0,{side:xt});d.add(oe(new ft(.06,2.5,1.7,1,1,!0,_,ht*2/f),m,0,3.15,0),oe(new ft(2.4,2.4,2.3,1,1,!0,_,ht*2/f),m,0,1.15,0))}d.add(Me(.03,.03,1,s,0,4.4,0,{n:8}),N(.5,.28,.02,k(u,.6),.27,4.7,0),N(1.3,1.9,.05,k("#3a2a22",.8),0,.95,2.39)),d.scale.setScalar(h),i.add(d)};o(5.2,-11.5,1.35,"#d8332a"),o(-8.4,-9,1,"#2b8fc0"),[["POPCORN","#d8332a",-2.9],["TICKETS","#2b8fc0",2.9]].forEach(([l,c,h],u)=>{let d=Ft(h,0,-4.4,u?-.28:.28);d.add(N(2,1.05,.9,k(c,.5),0,.52,0),N(2.1,.06,1.05,s,0,1.08,0));for(let f of[-1,1])d.add(Me(.03,.03,2.4,s,f*.95,1.2,.42,{n:8}),Me(.03,.03,2.4,s,f*.95,1.2,-.42,{n:8}));for(let f=0;f<8;f++)d.add(N(.27,.03,1.35,k(f%2?"#f7f3ea":c,.7),-.95+f*.271,2.5,.05,{r:[.16,0,0],b:.004}));oi(d,l,0,2.12,.55,1.5,.3,"#fff3cf","#8c2b1d"),i.add(d)});for(let l=0;l<2;l++)for(let c=0;c<26;c++){let h=c/25;a.push([-5+10*h,3.55-.75*Math.sin(h*ht)+l*.3,-3-l*3.4])}for(let l of[-5,5])i.add(Me(.04,.05,3.7,s,l,1.85,-3,{n:8}));e_(i,a,e);for(let l=0;l<7;l++)i.add(oe(new Le(.15,18,14),k(t[l%6],.25),1.75+Math.cos(l*2.4)*.2,2+.12*(l%4),-2.6+Math.sin(l*2.4)*.2,{s:[1,1.2,1]}),Me(.003,.003,1.4,k("#ddd",.6),1.75+Math.cos(l*2.4)*.1,1.25,-2.6,{n:4}));li(i,{out:1,span:0,pace:1,stand:fn(),lights:1})},lighthouse(i,e){Cn.beach(i,e);for(let c of[...i.children])c.isGroup&&i.remove(c);let t=k("#6d6a62",.95),n=oe(new Le(6.2,40,18),Ge("grass",8,8,{rough:.95}),-8,-4,-36,{s:[1.5,1,.9]});i.add(n);for(let c=0;c<16;c++)i.add(oe(new Ds(rt(.4,1),1),t,c<9?-15+c*1.7:3+(c-9)*1.3,rt(-.2,.2),c<9?-30.5:rt(-10,-8.5),{r:[c,c*2,0],s:[1.3,.75,1]}));let s=Ft(-8.2,1.9,-36),r=k("#f6f4ee",.6),a=k("#c8372d",.55),o=c=>1.25-.055*c;for(let c=0;c<6;c++)s.add(oe(new ft(o(c*1.45+1.45),o(c*1.45),1.45,36),c%2?a:r,0,c*1.45+.72,0));s.add(Me(1.15,1.05,.18,k("#2a2d30",.5,.4),0,8.8,0),Me(.6,.6,1.1,new Dt({color:"#ffe9a8",roughness:.2,...e.night||e.dusk?{emissive:"#ffd36b",emissiveIntensity:3.4}:{}}),0,9.4,0),oe(new wt(.85,.8,30),a,0,10.35,0),oe(new jt(1.08,.025,8,40).rotateX(ht/2),k("#2a2d30",.5,.4),0,9.35,0));for(let c=0;c<14;c++)s.add(Me(.018,.018,.5,k("#2a2d30",.5,.4),Math.cos(c*.449)*1.08,9.1,Math.sin(c*.449)*1.08,{n:6}));if(s.add(N(.8,1.6,.1,k("#2f4b5c",.5),-.2,.8,1.24),N(.3,.5,.08,k("#33424f",.2,.3,Xs(e)),0,4.2,1.06),N(.3,.5,.08,k("#33424f",.2,.3,Xs(e)),0,6.6,.94)),e.night||e.dusk){let c=new Pt({color:"#ffe7ad",transparent:!0,opacity:e.night?.13:.07,side:xt,depthWrite:!1,blending:Za});s.add(oe(new wt(2.6,26,28,1,!0),c,-13.2,9.4,1,{r:[0,0,-ht/2],c:!1,v:!1}))}let l=Ft(-4.6,1.2,-35);l.add(N(2.6,1.7,2.2,r,0,.85,0),oe(new wt(2.1,1.1,4),a,0,2.2,0,{r:[0,ht/4,0]}),N(.5,.6,.06,k("#33424f",.2,.3,Xs(e)),-.5,1,1.12)),i.add(s,l),li(i,{out:1,span:0,pace:1,stand:fn()})},cabin(i,e){Cn.park(i,e);for(let l=0;l<16;l++){let c=l%2?1:-1;Tc(i,c*rt(4.6,11),-19+l*1.25,rt(6,10))}for(let l=0;l<5;l++)Tc(i,-6+l*3,-17-l%2*2,rt(8,11));let t=Ft(1.6,0,-7.6,-.12),n=Ge("bark",1,5,{color:"#d9a273",bump:2}),s=k("#4d3a30",.9);for(let l=0;l<9;l++){let c=.15+l*.27;t.add(Me(.14,.14,5.2,n,0,c,1.7,{r:[0,0,ht/2],n:12}),Me(.14,.14,5.2,n,0,c,-1.7,{r:[0,0,ht/2],n:12}));for(let h of[-1,1])t.add(Me(.14,.14,3.7,n,h*2.5,c+.13,0,{r:[ht/2,0,0],n:12}))}let r=new Ln;r.moveTo(-1.8,0),r.lineTo(1.8,0),r.lineTo(0,1.5);for(let l of[-1,1])t.add(oe(new Tn(r,{depth:.12,bevelEnabled:!1}),Ge("plank",1,1,{color:"#a87a52"}),l*2.45,2.5,0,{r:[0,ht/2,0]}));for(let l of[-1,1])t.add(N(6,.14,2.75,s,0,3.22,l*1.13,{r:[l*.69,0,0]}));t.add(N(1,1.95,.1,k("#5b3a26",.6),-.9,1,1.86),oe(new Le(.04,10,8),k("#c9a24a",.3,.8),-.55,1,1.94),N(1.2,1,.08,k("#efe4cf",.5),1.05,1.45,1.83),N(1.02,.84,.1,k("#38444a",.2,.2,Xs(e,"#ffb24d",2.2)),1.05,1.45,1.85),N(.05,.9,.12,k("#efe4cf",.5),1.05,1.45,1.86),N(1.05,.05,.12,k("#efe4cf",.5),1.05,1.45,1.86),N(5.4,.14,1.7,Ge("plank",4,1,{color:"#a87a52"}),0,.07,2.65),N(.6,1.9,.6,Ge("brick",1,2),1.7,4,-.4));for(let l of[-2.5,2.5])t.add(Me(.08,.09,2.5,n,l,1.3,3.35,{n:10}));t.add(N(5.7,.09,1.95,s,0,2.62,2.75,{r:[.16,0,0]}));let a=oe(new Le(.09,14,10),e.night||e.dusk?Hi(4,2.6,1.1):k("#f5e8c8",.3),-.1,1.95,1.98);t.add(a),i.add(t);let o=Ft(-1.95,0,-2.6);for(let l=0;l<9;l++)o.add(oe(new Ds(.13,0),k("#77756c",.95),Math.cos(l*.7)*.45,.06,Math.sin(l*.7)*.45));for(let l=0;l<4;l++)o.add(Me(.045,.045,.7,n,0,.16,0,{n:8,r:[1.2,l*1.57,0]}));if(e.night||e.dusk)for(let l=0;l<5;l++)o.add(oe(new wt(.13-.015*l,.5+.1*(l%2),9),Hi(4,1.5+.3*l,.35),Math.cos(l*1.3)*.1,.4,Math.sin(l*1.3)*.1,{c:!1}));i.add(o),i.userData.loop=[],li(i,{out:1,span:0,pace:1,stand:fn(),lights:1})},lakehouse(i,e){Pi(i,e,e.time);{let c=new K;c.userData={},Cn.park(c,e);for(let h of c.children)h.userData.follow&&h.material?.isMeshBasicMaterial&&i.add(h.clone())}hp(i,e,-.45,1);let t=Ge("plank",5,5,{color:"#c39a6b"}),n=k("#f3efe6",.55);i.add(N(9.5,.16,7.4,t,0,-.08,1.2));for(let c=0;c<8;c++)i.add(Me(.05,.05,.95,n,-4.4+c*1.257,.47,-2.4,{n:10}));i.add(N(8.9,.06,.1,n,0,.97,-2.4),N(8.9,.04,.05,n,0,.55,-2.4)),((c,h,u,d)=>{let f=Ft(c,-.35,h,d);f.add(oe(new cn(5,2.6,3.4),Ge("plank",3,3,{color:"#8d6847"}),0,1.7,0));let p=new Ln;p.moveTo(-2.1,0),p.lineTo(2.1,0),p.lineTo(0,1.6),f.add(oe(new Tn(p,{depth:5.4,bevelEnabled:!1}),k("#3f4a50",.8),-2.7,2.95,0,{r:[0,ht/2,0]}));for(let _=0;_<4;_++)f.add(N(.95,1.7,.08,n,-1.8+_*1.2,1.7,1.7),N(.8,1.54,.1,k("#3c5060",.12,.4,Xs(e)),-1.8+_*1.2,1.7,1.72));f.add(N(6.4,.14,1.7,t,0,.32,2.4));for(let _=0;_<4;_++)f.add(Me(.09,.09,1.3,k("#5b4532",.8),-2.7+_*1.8,-.3,2.9,{n:8}));f.scale.setScalar(u),i.add(f)})(6.4,-14,1.15,-.35);let r=oe(new Le(9,36,14),Ge("grass",10,10,{rough:.95}),8.5,-8.05,-19,{s:[1.5,1,.8]});i.add(r);for(let c=0;c<7;c++){let h=Tc(i,4.4+c*1.75,-19-c%2*1.6,rt(5,7.5));h.position.y=.25}let a=Ft(-2.8,0,-.9,.5);a.add(N(.62,.05,.6,t,0,.38,.05,{r:[.16,0,0]}),N(.62,.85,.05,t,0,.78,-.3,{r:[-.32,0,0]}));for(let c of[-1,1])a.add(N(.09,.04,.75,t,c*.36,.6,.02),N(.05,.6,.05,t,c*.36,.3,.32),N(.05,.6,.05,t,c*.36,.3,-.25));i.add(a);let o=Ft(2.9,0,-2);o.add(Me(.09,.09,.24,k("#2a2d30",.5,.5),0,.14,0,{n:12}),oe(new Le(.075,14,10),e.night||e.dusk?Hi(4,2.6,1.1):k("#f5e8c8",.3),0,.16,.045)),i.add(o);let l=Ft(-5,-.42,-8,.9);l.add(oe(new Le(1,24,10,0,ht*2,ht/2,ht/2),k("#b0432f",.5,0,{side:xt}),0,.4,0,{s:[1.7,.45,.6]})),i.add(l),li(i,{out:1,span:0,pace:1,stand:fn()})},boat(i,e){Pi(i,e,e.time);{let d=new K;d.userData={},Cn.park(d,e);for(let f of d.children)f.userData.follow&&f.material?.isMeshBasicMaterial&&i.add(f.clone())}hp(i,e,-.75,1);let t=Ge("plank",3,5,{color:"#c9a06e"}),n=k("#f6f4ee",.4),s=k("#1f4f80",.45),r=7.6,a=new Ln;a.moveTo(-1.55,-2.6),a.lineTo(1.55,-2.6),a.lineTo(1.55,2),a.quadraticCurveTo(1.5,4,0,5.2),a.quadraticCurveTo(-1.5,4,-1.55,2),a.closePath();let o=new Tn(a,{depth:.1,bevelEnabled:!1}).rotateX(-ht/2);{let d=o.attributes.uv;for(let f=0;f<d.count;f++)d.setXY(f,d.getX(f)*.3,d.getY(f)*.3)}i.add(oe(o,t,0,-.1,0));let l=new Tn(a,{depth:.75,bevelEnabled:!1}).rotateX(-ht/2);i.add(oe(l,s,0,-.88,0,{s:[1.06,1,1.03]}),oe(new Tn(a,{depth:.12,bevelEnabled:!1}).rotateX(-ht/2),n,0,-.2,0,{s:[1.09,1,1.045]}));let c=a.getSpacedPoints(26).filter(d=>d.y>-2.4);for(let d of c)i.add(Me(.018,.018,.7,sn(),d.x*.96,.35,-d.y*.98,{n:8}));let h=new Ci(a.getSpacedPoints(60).filter(d=>d.y>-2.45).map(d=>fn(d.x*.96,.7,-d.y*.98)));i.add(oe(new Oi(h,80,.022,8),sn())),i.add(N(.5,.42,.46,n,-1.05,.21,-1.2,{b:.05}),N(.48,.08,.44,Wt("#d9734e",2),-1.05,.45,-1.2,{b:.03}));let u=oe(new jt(.26,.07,12,32),k("#e2572b",.5),1.42,.38,-1.3,{r:[0,ht/2,0]});i.add(u);for(let d=0;d<4;d++)i.add(oe(new jt(.26,.073,12,8,.4),n,1.42,.38,-1.3,{r:[d*ht/2,ht/2,0]}));i.add(Me(.02,.02,2.2,n,0,1.1,-4.1,{n:10}),N(.55,.32,.012,Wt("#c8372d",2),.29,2,-4.1),oe(new Le(.07,12,8),e.night||e.dusk?Hi(4,2.8,1.3):k("#fff",.3),0,2.25,-4.1)),li(i,{out:1,span:0,pace:1,stand:fn(0,0,.1)})}});var Ac=class{constructor(){this.rules={A:["[A] =aa"," [ARE] =aa RR"," [AR]O=aa RR","[AR]#=E RR"," ^[AS]#=E SS","[A]WA=aa","[AW]=aa"," :[ANY]=E nn I","[A]^+#=E","#:[ALLY]=aa nn I"," [AL]#=aa nn","[AGAIN]=aa kk E nn","#:[AG]E=I kk","[A]^+:#=aa",":[A]^+ =E","[A]^%=E"," [ARR]=aa RR","[ARR]=aa RR"," :[AR] =aa RR","[AR] =E","[AR]=aa RR","[AIR]=E RR","[AI]=E","[AY]=E","[AU]=aa","#:[AL] =aa nn","#:[ALS] =aa nn SS","[ALK]=aa kk","[AL]^=aa nn"," :[ABLE]=E PP aa nn","[ABLE]=aa PP aa nn","[ANG]+=E nn kk","[A]=aa"],B:[" [BE]^#=PP I","[BEING]=PP I I nn"," [BOTH] =PP O TH"," [BUS]#=PP I SS","[BUIL]=PP I nn","[B]=PP"],C:[" [CH]^=kk","^E[CH]=kk","[CH]=CH"," S[CI]#=SS aa","[CI]A=SS","[CI]O=SS","[CI]EN=SS","[C]+=SS","[CK]=kk","[COM]%=kk aa PP","[C]=kk"],D:["#:[DED] =DD I DD",".E[D] =DD","#^:E[D] =DD"," [DE]^#=DD I"," [DO] =DD U"," [DOES]=DD aa SS"," [DOING]=DD U I nn"," [DOW]=DD aa","[DU]A=kk U","[D]=DD"],E:["#:[E] =","'^:[E] ="," :[E] =I","#[ED] =DD","#:[E]D =","[EV]ER=E FF","[E]^%=I","[ERI]#=I RR I","[ERI]=E RR I","#:[ER]#=E","[ER]#=E RR","[ER]=E"," [EVEN]=I FF E nn","#:[E]W=","@[EW]=U","[EW]=I U","[E]O=I","#:&[ES] =I SS","#:[E]S =","#:[ELY] =nn I","#:[EMENT]=PP E nn DD","[EFUL]=FF U nn","[EE]=I","[EARN]=E nn"," [EAR]^=E","[EAD]=E DD","#:[EA] =I aa","[EA]SU=E","[EA]=I","[EIGH]=E","[EI]=I"," [EYE]=aa","[EY]=I","[EU]=I U","[E]=E"],F:["[FUL]=FF U nn","[F]=FF"],G:["[GIV]=kk I FF"," [G]I^=kk","[GE]T=kk E","SU[GGES]=kk kk E SS","[GG]=kk"," B#[G]=kk","[G]+=kk","[GREAT]=kk RR E DD","#[GH]=","[G]=kk"],H:[" [HAV]=I aa FF"," [HERE]=I I RR"," [HOUR]=aa EE","[HOW]=I aa","[H]#=I","[H]="],I:[" [IN]=I nn"," [I] =aa","[IN]D=aa nn","[IER]=I E","#:R[IED] =I DD","[IED] =aa DD","[IEN]=I E nn","[IE]T=aa E"," :[I]%=aa","[I]%=I","[IE]=I","[I]^+:#=I","[IR]#=aa RR","[IZ]%=aa SS","[IS]%=aa SS","[I]D%=aa","+^[I]^+=I","[I]T%=aa","#^:[I]^+=I","[I]^+=aa","[IR]=E","[IGH]=aa","[ILD]=aa nn DD","[IGN] =aa nn","[IGN]^=aa nn","[IGN]%=aa nn","[IQUE]=I kk","[I]=I"],J:["[J]=kk"],K:[" [K]N=","[K]=kk"],L:["[LO]C#=nn O","L[L]=","#^:[L]%=aa nn","[LEAD]=nn I DD","[L]=nn"],M:["[MOV]=PP U FF","[M]=PP"],N:["E[NG]+=nn kk","[NG]R=nn kk","[NG]#=nn kk","[NGL]%=nn kk aa nn","[NG]=nn","[NK]=nn kk"," [NOW] =nn aa","[N]=nn"],O:["[OF] =aa FF","[OROUGH]=E O","#:[OR] =E","#:[ORS] =E SS","[OR]=aa RR"," [ONE]=FF aa nn","[OW]=O"," [OVER]=O FF E","[OV]=aa FF","[O]^%=O","[O]^EN=O","[O]^I#=O","[OL]D=O nn","[OUGHT]=aa DD","[OUGH]=aa FF"," [OU]=aa","H[OU]S#=aa","[OUS]=aa SS","[OUR]=aa RR","[OULD]=U DD","^[OU]^L=aa","[OUP]=U OO","[OU]=aa","[OY]=O","[OING]=O I nn","[OI]=O","[OOR]=aa RR","[OOK]=U kk","[OOD]=U DD","[OO]=U","[O]E=O","[O] =O","[OA]=O"," [ONLY]=O nn nn I"," [ONCE]=FF aa nn SS","[ON'T]=O nn DD","C[O]N=aa","[O]NG=aa"," ^:[O]N=aa","I[ON]=aa nn","#:[ON] =aa nn","#^[ON]=aa nn","[O]ST =O","[OF]^=aa FF","[OTHER]=aa TH E","[OSS] =aa SS","#^:[OM]=aa PP","[O]=aa"],P:["[PH]=FF","[PEOP]=PP I PP","[POW]=PP aa","[PUT] =PP U DD","[P]=PP"],Q:["[QUAR]=kk FF aa RR","[QU]=kk FF","[Q]=kk"],R:[" [RE]^#=RR I","[R]=RR"],S:["[SH]=SS","#[SION]=SS aa nn","[SOME]=SS aa PP","#[SUR]#=SS E","[SUR]#=SS E","#[SU]#=SS U","#[SSU]#=SS U","#[SED] =SS DD","#[S]#=SS","[SAID]=SS E DD","^[SION]=SS aa nn","[S]S=",".[S] =SS","#:.E[S] =SS","#^:##[S] =SS","#^:#[S] =SS","U[S] =SS"," :#[S] =SS"," [SCH]=SS kk","[S]C+=","#[SM]=SS PP","#[SN]'=SS aa nn","[S]=SS"],T:[" [THE] =TH aa","[TO] =DD U","[THAT] =TH aa DD"," [THIS] =TH I SS"," [THEY]=TH E"," [THERE]=TH E RR","[THER]=TH E","[THEIR]=TH E RR"," [THAN] =TH aa nn"," [THEM] =TH E PP","[THESE] =TH I SS"," [THEN]=TH E nn","[THROUGH]=TH RR U","[THOSE]=TH O SS","[THOUGH] =TH O"," [THUS]=TH aa SS","[TH]=TH","#:[TED] =DD I DD","S[TI]#N=CH","[TI]O=SS","[TI]A=SS","[TIEN]=SS aa nn","[TUR]#=CH E","[TU]A=CH U"," [TWO]=DD U","[T]=DD"],U:[" [UN]I=I U nn"," [UN]=aa nn"," [UPON]=aa PP aa nn","@[UR]#=U RR","[UR]#=I U RR","[UR]=E","[U]^ =aa","[U]^^=aa","[UY]=aa"," G[U]#=","G[U]%=","G[U]#=FF","#N[U]=I U","@[U]=I","[U]=I U"],V:["[VIEW]=FF I U","[V]=FF"],W:[" [WERE]=FF E","[WA]S=FF aa","[WA]T=FF aa","[WHERE]=FF E RR","[WHAT]=FF aa DD","[WHOL]=I O nn","[WHO]=I U","[WH]=FF","[WAR]=FF aa RR","[WOR]^=FF E","[WR]=RR","[W]=FF"],X:[" [X]=SS","[X]=kk SS"],Y:["[YOUNG]=I aa nn"," [YOU]=I U"," [YES]=I E SS"," [Y]=I","#^:[Y] =I","#^:[Y]I=I"," :[Y] =aa"," :[Y]#=aa"," :[Y]^+:#=I"," :[Y]^#=I","[Y]=I"],Z:["[Z]=SS"]};let e={"#":"[AEIOUY]+",".":"[BDVGJLMNRWZ]","%":"(?:ER|E|ES|ED|ING|ELY)","&":"(?:[SCGZXJ]|CH|SH)","@":"(?:[TSRDLZNJ]|TH|CH|SH)","^":"[BCDFGHJKLMNPQRSTVWXZ]","+":"[EIY]",":":"[BCDFGHJKLMNPQRSTVWXZ]*"," ":"\\b"};Object.keys(this.rules).forEach(t=>{this.rules[t]=this.rules[t].map(n=>{let s=n.indexOf("["),r=n.indexOf("]"),a=n.indexOf("="),o=n.substring(0,s),l=n.substring(s+1,r),c=n.substring(r+1,a),h=n.substring(a+1),u={regex:"",move:0,visemes:[]},d="";d+=[...o].map(p=>e[p]||p).join("");let f=[...l];return f[0]=f[0].toLowerCase(),d+=f.join(""),u.move=f.length,d+=[...c].map(p=>e[p]||p).join(""),u.regex=new RegExp(d),h.length&&h.split(" ").forEach(p=>{u.visemes.push(p)}),u})}),this.visemeDurations={aa:.95,E:.9,I:.92,O:.96,U:.95,PP:1.08,SS:1.23,TH:1,DD:1.05,FF:1,kk:1.21,nn:.88,RR:.88,DD:1.05,sil:1},this.specialDurations={" ":1,",":3,"-":.5,"'":.5},this.digits=["oh","one","two","three","four","five","six","seven","eight","nine"],this.ones=["","one","two","three","four","five","six","seven","eight","nine"],this.tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"],this.teens=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],this.decades={20:"twenties",30:"thirties",40:"forties",50:"fifties",60:"sixties",70:"seventies",80:"eighties",90:"nineties"},this.ordinals={1:"first",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"eighth",9:"ninth",10:"tenth",11:"eleventh",12:"twelfth",13:"thirteenth",14:"fourteenth",15:"fifteenth",16:"sixteenth",17:"seventeeth",18:"eighteenth",19:"nineteenth",20:"twentieth",30:"thirtieth",40:"fortieth",50:"fiftieth",60:"sixtieth",70:"seventieth",80:"eightieth",90:"ninetieth"},this.symbols={"%":"percent","\u20AC":"euros","&":"and","+":"plus",$:"dollars"},this.symbolsReg=/[%€&\+\$]/g}convert_digit_by_digit(e){e=String(e).split("");let t="";for(let n=0;n<e.length;n++)t+=this.digits[e[n]]+" ";return t=t.substring(0,t.length-1),t}convert_sets_of_two(e){let t=String(e).substring(0,2),n=String(e).substring(2,4),s=this.convert_tens(t);return s+=" "+this.convert_tens(n),s}convert_millions(e){return e>=1e6?this.convert_millions(Math.floor(e/1e6))+" million "+this.convert_thousands(e%1e6):this.convert_thousands(e)}convert_thousands(e){return e>=1e3?this.convert_hundreds(Math.floor(e/1e3))+" thousand "+this.convert_hundreds(e%1e3):this.convert_hundreds(e)}convert_hundreds(e){return e>99?this.ones[Math.floor(e/100)]+" hundred "+this.convert_tens(e%100):this.convert_tens(e)}convert_tens(e){return e<10?(Number(e)!=0&&e.toString().startsWith("0")?"oh ":"")+this.ones[Number(e)]:e>=10&&e<20?this.teens[e-10]:(this.tens[Math.floor(e/10)]+" "+this.ones[e%10]).trim()}convertNumberToWords(e,t=!1){let n=parseFloat(e);if(e=="0")return"zero";if(e<0)return" minus "+this.convertNumberToWords(Math.abs(e).toString(),t).trim();if(n&&!Number.isInteger(n)){let s=n.toString().split(".");return this.convertNumberToWords(s[0],t).trim()+" point "+this.convert_digit_by_digit(s[1]).trim()}else return e.toString().startsWith("0")?this.convert_digit_by_digit(e).trim():!t&&(e<1e3&&e>99&&e%100!==0||e>1e4&&e<1e6)?this.convert_digit_by_digit(e).trim():!t&&(e>1e3&&e<2e3||e>2009&&e<3e3)?e%100!=0?this.convert_sets_of_two(e).trim():this.convert_tens(e.toString().substring(0,2)).trim()+" hundred":this.convert_millions(e).trim()}convertDecade(e){let t=parseInt(e),n=!isNaN(t)&&e.length===2,s=!isNaN(t)&&e.length>2&&t>0&&t<=3e3,r=s&&t%1e3===0?Math.floor(t/1e3):null,a=s&&!r?Math.floor(t/100):null,o=n||s?Math.floor(t%100/10)*10:null,l=[];return r?l.push(this.convertNumberToWords(r).trim(),"thousands"):(a&&l.push(this.convertNumberToWords(a).trim()),o?l.push(this.decades[o]||this.convertNumberToWords(o).trim()+"s"):a?l.push("hundreds"):l.push(e)),l.join(" ")}convertOrdinal(e){if(this.ordinals.hasOwnProperty(e))return this.ordinals[e];let t=Math.floor(e/100),n=Math.floor(e%100/10)*10,s=e%10,r=[];return t&&(r.push(this.convertNumberToWords(t).trim()),n||s?r.push("hundred"):r.push("hundredth")),n&&(s?r.push(this.convertNumberToWords(n).trim()):r.push(this.ordinals[n])),s&&r.push(this.ordinals[s]),r.join(" ")}preProcessText(e){let t=e.replace('/[#_*":;]/g',"");return t=t.replace(this.symbolsReg,n=>" "+this.symbols[n]+" "),/\d/.test(t)&&(t=t.replace(/\b(\d{2,4})[''']?\s?[sS](?=\s|[.,!?;:]|$)/g,(n,s)=>{let r=this.convertDecade(s);return r===s?n:r}),t=t.replace(/\b(\d+)\s*(st|nd|rd|th)(?=\s|[.,!?;:]|$)/gi,(n,s)=>this.convertOrdinal(Number(s))),t=t.replace(/\b(\w*?)(\d+)([A-Za-z]+)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s}${o} ${a}`}).replace(/\b([A-Za-z]+)(\d+)(\w*?)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s} ${o}${a}`}),t=t.replace(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g,(n,s)=>{let r=n,a=!1;return/,/.test(r)&&(r=r.replace(/,/g,""),a=!0),s&&(a=!0),this.convertNumberToWords(r,a)})),t=t.replace(/(\D)\1\1+/g,"$1$1").replaceAll("  "," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC").trim(),t}wordsToVisemes(e){let t={words:e.toUpperCase(),visemes:[],times:[],durations:[],i:0},n=0,s=[...t.words];for(;t.i<s.length;){let r=s[t.i],a=this.rules[r];if(a)for(let o=0;o<a.length;o++){let l=a[o];if((t.words.substring(0,t.i)+r.toLowerCase()+t.words.substring(t.i+1)).match(l.regex)){l.visemes.forEach(u=>{if(t.visemes.length&&t.visemes[t.visemes.length-1]===u){let d=.7*(this.visemeDurations[u]||1);t.durations[t.durations.length-1]+=d,n+=d}else{let d=this.visemeDurations[u]||1;t.visemes.push(u),t.times.push(n),t.durations.push(d),n+=d}}),t.i+=l.move;break}}else t.i++,n+=this.specialDurations[r]||0}return t}};var Ic=["Hips","LowerBack","Spine","Spine1","Neck","Neck1","Head",...["L","R"].flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase"].map(e=>i+e))],ci=Object.fromEntries(Ic.map((i,e)=>[i,e])),Jn=()=>new Sn,pn=(i=0,e=0,t=0)=>new U(i,e,t),n_=i=>{let e=i.endsWith(".L")?"L":i.endsWith(".R")?"R":"",t=e?i.slice(0,-2):i;return{root:"Hips",spine05:"LowerBack",spine04:"LowerBack",spine03:"Spine",spine02:"Spine1",spine01:"Spine1",neck01:"Neck",neck02:"Neck1",head:"Head",clav:e+"Shoulder",uparm:e+"Arm",lowerarm01:e+"ForeArm",lowerarm02:e+"ForeArm",hand:e+"Hand",thigh:e+"UpLeg",shin:e+"Leg",foot:e+"Foot",toe:e+"ToeBase"}[t]},Rc=class{constructor(e,t,n){this.n=e,this.q=t,this.p=n,this.len=(e-1)/30}at(e,t,n){let s=n?(e%this.len+this.len)%this.len*30:Math.min(Math.max(e,0),this.len)*30,r=Math.min(this.n-2,Math.floor(s)),a=s-r,o=Ic.length,l=this.q;for(let h=0;h<o;h++){let u=(r*o+h)*4,d=u+o*4,f=l[u]*l[d]+l[u+1]*l[d+1]+l[u+2]*l[d+2]+l[u+3]*l[d+3],p=f<0?-1:1,_=l[u]+(p*l[d]-l[u])*a,m=l[u+1]+(p*l[d+1]-l[u+1])*a,g=l[u+2]+(p*l[d+2]-l[u+2])*a,v=l[u+3]+(p*l[d+3]-l[u+3])*a,x=1/Math.hypot(_,m,g,v);t.q[h].set(_*x,m*x,g*x,v*x)}let c=r*3;return t.p.set(this.p[c]+(this.p[c+3]-this.p[c])*a,this.p[c+1]+(this.p[c+4]-this.p[c+1])*a,this.p[c+2]+(this.p[c+5]-this.p[c+2])*a),t}},Wr=()=>({q:Ic.map(Jn),p:pn(0,1,0)}),Pc=(i,e,t,n=i)=>{for(let s=0;s<Ic.length;s++)n.q[s].copy(i.q[s]).slerp(e.q[s],t);return n.p.copy(i.p).lerp(e.p,t),n},Md=i=>new Ae(i),Cc=class{constructor(e,t,n,s={}){let r=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),o=4+r;this.h=a,this.rig=t,this.J=a.J.map(c=>pn(...c)),this.B=t.bones,this.ix=Object.fromEntries(t.bones.map((c,h)=>[c,h])),this.par=t.par,this.H=a.H,this.hip=this.J[this.ix["thigh.L"]].y,this.bones=this.B.map((c,h)=>{let u=new Er;return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.name=c,u}),this.sk=new Ra(this.bones,this.J.map(c=>new ut().makeTranslation(-c.x,-c.y,-c.z))),this.map=this.B.map(c=>{let h=n_(c);return h==null?-1:ci[h]}),this.C=this.B.map((c,h)=>{let u=c.endsWith(".L")?1:-1,d=c.slice(0,-2),f=(g,v)=>this.J[this.ix[v]].clone().sub(this.J[this.ix[g]]).normalize(),p=c.slice(-2),_=null,m=null;return d==="uparm"?(_=f(c,"lowerarm01"+p),m=pn(u,0,0)):/^(lowerarm|hand)/.test(d)?(_=f("lowerarm01"+p,"hand"+p),m=pn(u,0,0)):d==="thigh"?(_=f(c,"shin"+p),m=pn(0,-1,0)):d==="shin"&&(_=f(c,"foot"+p),m=pn(0,-1,0)),_?Jn().setFromUnitVectors(_,m):Jn()}),this.wr=this.B.map(Jn),this.wp=this.B.map(()=>pn()),this.group=new K,this.m={},this.mats={};let l=t.morph;this.meshes=[];for(let c of s.bare?[]:a.parts){if(s.headless&&/^(hair|eye|lash|teeth)$/.test(c.mat.k))continue;let h=new on,u=c.nv,d=new Uint16Array(e,o+c.p,u*3),f=new Float32Array(u*3);for(let y=0;y<u*3;y++)f[y]=c.lo[y%3]+d[y]/65535*c.ex;h.setAttribute("position",new mn(f,3));let p=new Int8Array(e,o+c.n,u*4),_=new Int8Array(u*3);for(let y=0;y<u;y++)_[y*3]=p[y*4],_[y*3+1]=p[y*4+1],_[y*3+2]=p[y*4+2];h.setAttribute("normal",new mn(_,3,!0));let m=new Int16Array(e,o+c.uv,u*2),g=new Float32Array(u*2);for(let y=0;y<u*2;y++)g[y]=m[y]/16384;h.setAttribute("uv",new mn(g,2)),h.setIndex(new mn(new Uint16Array(e,o+c.i,c.ni),1)),h.setAttribute("skinIndex",new mn(new Uint8Array(e,o+c.bi,u*4),4)),h.setAttribute("skinWeight",new mn(new Uint8Array(e,o+c.bw,u*4),4,!0)),c.m.some(Boolean)&&(h.morphTargetsRelative=!0,h.morphAttributes.position=c.m.map(y=>{let S=new Float32Array(u*3);if(y){let b=new Uint16Array(e,o+y[1],y[0]),M=new Int16Array(e,o+y[2],y[0]*3);for(let w=0;w<y[0];w++)for(let R=0;R<3;R++)S[b[w]*3+R]=M[w*3+R]/32767*.04}return new mn(S,3)}));let v=this.mat(c,n,s),x=new Aa(h,v);x.bindMode="detached",x.bind(this.sk,new ut),x.frustumCulled=!1,x.castShadow=!/eye|teeth|lash/.test(c.mat.k),x.receiveShadow=!0,x.name=c.name,c.mat.k==="hair"&&(x.renderOrder=2),c.mat.k==="lash"&&(x.renderOrder=3),this.group.add(x),this.meshes.push(x)}this.sway={value:pn()},this.face=new Float32Array(l.length),this.fi=Object.fromEntries(l.map((c,h)=>[c,h])),this.grip={L:.25,R:.25},this.gy=null,this.sv=pn(),this.sp=pn()}mat(e,t,n){let s=e.mat.k,r=t(e.mat.map,!0),a=e.mat.nrm&&t(e.mat.nrm,!1),o;s==="skin"?o=new ii({map:r,roughness:.52,sheen:n.dark?.06:.3,sheenRoughness:.5,sheenColor:Md("#ff8a66"),specularIntensity:.55}):s==="eye"?o=new ii({map:r,roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!0,alphaTest:.05}):s==="hair"?o=new ii({map:r,roughness:.46,sheen:.5,sheenColor:Md("#8a6a50"),side:xt,alphaTest:.32,alphaToCoverage:!0}):s==="lash"?o=new Dt({map:r,roughness:.8,transparent:!0,depthWrite:!1,side:xt,polygonOffset:!0,polygonOffsetFactor:-1}):s==="teeth"?o=new Dt({map:r,roughness:.25}):o=new Dt({map:r,normalMap:a||null,normalScale:new de(1.1,1.1),roughness:s==="shoe"?.55:.86,side:xt,alphaTest:e.mat.a?.4:0});let l=s==="hair"?n.hair:s==="skin"?n.skin:s==="cloth"?n.cloth:null;return this.mats[s]=o,o.onBeforeCompile=c=>{if(c.uniforms.uSway=this.sway,(s==="hair"||s==="cloth")&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSway;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{float d=${s==="hair"?`smoothstep(${(this.J[this.ix.head].y+.1).toFixed(3)},${(this.J[this.ix.head].y-.25).toFixed(3)},position.y)`:`smoothstep(${(this.hip*1.02).toFixed(3)},${(this.hip*.5).toFixed(3)},position.y)*.35`};transformed+=uSway*d*(.8+.4*sin(position.x*40.+position.z*30.));}`)),l){let h=Md(l);c.uniforms.uTint={value:h},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint;`).replace("#include <map_fragment>",s==="skin"?`#include <map_fragment>
diffuseColor.rgb*=uTint;float lu=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*vec3(2.5,1.62,1.12),smoothstep(.22,.05,lu)*.85);`:s==="hair"?`#include <map_fragment>
diffuseColor.rgb=uTint*(.35+1.5*dot(diffuseColor.rgb,vec3(.33)));`:`#include <map_fragment>
{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));float s=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));if(vMapUv.y>-9.)diffuseColor.rgb=mix(diffuseColor.rgb,uTint*(.25+1.6*l),clamp(s*5.+.2,0.,1.)*TOPM);}`.replace("TOPM","max(step(uHip,vRest),max(step(.59,vMapUv.y),step(.755,vMapUv.x)))"))}s==="cloth"&&l&&(c.uniforms.uHip={value:n.dress?0:this.hip*1.12},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vRest;uniform float uHip;`)),s==="skin"&&n.headless&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vNk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vNk=position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vNk;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vNk>${(this.J[this.ix.neck01].y-.005).toFixed(3)})discard;`)),s==="skin"&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`{/* light that travels a little way under the skin */float nl=dot(normal,normalize(vViewPosition));outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.018)*(1.-nl)*(reflectedLight.directDiffuse.r+.25)*smoothstep(.02,.3,diffuseColor.g);}
#include <opaque_fragment>`))},o.customProgramCacheKey=()=>s+(n.headless?"h"+this.H:"")+(l?1:0)+(n.dress?1:0)+this.hip.toFixed(2),o}pose(e,t,n,s={}){let r=this._r??=Jn(),a=this.wr,o=this.wp,l=this.ix,c=e.p;r.setFromAxisAngle(pn(0,1,0),n);let h=this._t??=pn(),u=this.J[l["thigh.L"]].y*1.02;for(let d=0;d<this.B.length;d++){let f=this.map[d],p=this.B[d],_=this.par[d];if(f>=0)a[d].copy(e.q[f]),p==="spine04"&&a[d].slerp(e.q[ci.Spine],.5),p==="spine02"&&a[d].copy(e.q[ci.Spine]).slerp(e.q[ci.Spine1],.6),(p==="lowerarm02.L"||p==="lowerarm02.R")&&this.twist(d,e,p.slice(-1)),a[d].premultiply(r).multiply(this.C[d]);else if(p.startsWith("finger")){let m=p.slice(-1),g=+p[6],v=+p[8],x=s.grip?.[m]??this.grip[m],y=g===1?v===1?x*.5:x*.7:x*(v===1?1.15:v===2?1.45:1)+(g-2)*.05*(1-x),S=g===1?pn(.35,m==="L"?-.9:.9,m==="L"?.3:-.3):pn(0,0,m==="L"?-1:1),b=this.fax??={};b[m]??=this.palm(m);let M=g===1?b[m].th:b[m].ax;a[d].copy(a[_]).multiply(Jn().setFromAxisAngle(M,y))}else a[d].copy(a[_]);_<0?(h.set(c.x*this.hip*(s.stay?0:1),c.y*this.hip,c.z*this.hip*(s.stay?0:1)).applyQuaternion(r),o[d].copy(t).add(h),o[d].y+=(this.J[d].y-this.J[l["thigh.L"]].y)*1):o[d].copy(this.J[d]).sub(this.J[_]).applyQuaternion(a[_]).add(o[_])}return this}palm(e){let t=u=>this.J[this.ix[u+"."+e]],n=t("finger2-1").clone().sub(t("hand")),s=t("finger5-1").clone().sub(t("finger2-1")).normalize(),r=t("finger3-2").clone().sub(t("finger3-1")).normalize();s.addScaledVector(r,-s.dot(r)).normalize();let a=e==="L"?1:-1,o=s.clone().multiplyScalar(1),l=r.clone().cross(s),c=l.y<0,h=t("finger1-2").clone().sub(t("finger1-1")).normalize();return{ax:o.multiplyScalar(c===(e==="L")?1:-1).multiplyScalar(1),th:r.clone().multiplyScalar(e==="L"?-1:1),f:r,n:l}}fingers(){for(let e=0;e<this.B.length;e++){let t=this.B[e];if(!t.startsWith("finger"))continue;let n=this.par[e],s=t.slice(-1),r=+t[6],a=+t[8],o=this.grip[s],l=r===1?a===1?o*.5:o*.7:o*(a===1?1.15:a===2?1.45:1)+(r-2)*.05*(1-o),c=(this.fax??={})[s]??=this.palm(s);this.wr[e].copy(this.wr[n]).multiply(Jn().setFromAxisAngle(r===1?c.th:c.ax,l)),this.wp[e].copy(this.J[e]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}twist(e,t,n){let s=t.q[ci[n+"ForeArm"]],r=t.q[ci[n+"Hand"]],a=this._d??=Jn();a.copy(s).invert().multiply(r);let o=a.x,l=a.w,c=Math.hypot(o,l)||1;a.set(o/c,0,0,l/c);let h=Jn();h.slerp(a,.6),this.wr[e].copy(s).multiply(h)}re(e){for(let t=e+1;t<this.B.length;t++){let n=this.par[t],s=n;for(;s>e;)s=this.par[s];s===e&&this.wp[t].copy(this.J[t]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}turn(e,t){for(let n=e;n<this.B.length;n++){let s=n;for(;s>e;)s=this.par[s];s===e&&this.wr[n].premultiply(t)}this.re(e)}ik(e,t,n,s,r=1,a=null){let o=this.ix[e],l=this.ix[t],c=this.ix[n],h=this.wp[o],u=this.wp[l],d=this.wp[c],f=d.clone().lerp(s,r),p=u.distanceTo(h),_=d.distanceTo(u),m=f.clone().sub(h),g=m.length(),v=(p+_)*.995;g>v&&(m.multiplyScalar(v/g),g=v,f.copy(h).add(m));let x=d.clone().sub(h),y=Jn().setFromUnitVectors(x.clone().normalize(),m.clone().normalize());this.turn(o,y);let S=m.clone().normalize(),b=a?a.clone().sub(h):this.wp[l].clone().sub(h);b.addScaledVector(S,-b.dot(S)),b.lengthSq()<1e-8&&b.set(0,-1,0).addScaledVector(S,S.y),b.normalize();let M=(p*p-_*_+g*g)/(2*g),w=Math.sqrt(Math.max(0,p*p-M*M)),R=h.clone().addScaledVector(S,M).addScaledVector(b,w);this.turn(o,Jn().setFromUnitVectors(this.wp[l].clone().sub(h).normalize(),R.sub(h).normalize())),this.turn(l,Jn().setFromUnitVectors(this.wp[c].clone().sub(this.wp[l]).normalize(),f.sub(this.wp[l]).normalize()))}hand(e,t,n=1,s){this.ik("uparm."+e,"lowerarm01."+e,"hand."+e,t,n,s)}grab(e,t,n=1,s){let r=pn(),a=this.ix["hand."+e];for(let o=0;o<3&&(this.hold(e,r),this.hand(e,this.wp[a].clone().add(t).sub(r),o?1:n,s),!(n<1));o++);}hold(e,t=pn()){let n=this.wp[this.ix["finger3-1."+e]],s=this.wp[this.ix["hand."+e]],r=(this.fax??={})[e]??=this.palm(e);return t.copy(s).lerp(n,.82).add(r.n.clone().multiplyScalar(e==="L"?-.022:.022).multiplyScalar((r.n.y<0==(e==="L"),1)).applyQuaternion(this.wr[this.ix["hand."+e]]))}feet(e=0,t=1/30,n){let s=this.J,r=a=>{let o=this.ix["foot."+a],l=this.ix["toe."+a],c=pn(s[o].x,0,s[o].z-.05).sub(s[o]).applyQuaternion(this.wr[o]).add(this.wp[o]).y,h=pn(s[l].x,0,s[l].z+.06).sub(s[l]).applyQuaternion(this.wr[l]).add(this.wp[l]).y;return Math.min(c,h)};return Math.min(r("L"),r("R"))-e}lift(e){for(let t of this.wp)t.y+=e}commit(e){this.fingers();let t=this._m??=new ut,n=pn(1,1,1);for(let r=0;r<this.B.length;r++)this.bones[r].matrixWorld.compose(this.wp[r],this.wr[r],n);let s=this.wp[this.ix.head];if(e>0&&this.hp){let r=s.clone().sub(this.hp).divideScalar(e);r.y*=.4;let a=r.multiplyScalar(-.035).clampLength(0,.07).add(this.wind||pn());this.sv.add(a.sub(this.sway.value).multiplyScalar(Math.min(1,e*60)*.09)).multiplyScalar(Math.pow(.86,e*30)),this.sway.value.add(this.sv.clone().multiplyScalar(Math.min(1,e*30)))}(this.hp??=pn()).copy(s);for(let r of this.meshes)if(r.morphTargetInfluences)for(let a=0;a<this.face.length;a++)r.morphTargetInfluences[a]=this.face[a];this.wear&&this.wear()}look(e,t=.7){let n=this.ix.head,s=this.wp[n],r=pn(0,0,1).applyQuaternion(this.wr[n]),a=e.clone().sub(s).normalize(),o=Jn().setFromUnitVectors(r,a),l=2*Math.acos(Math.min(1,Math.abs(o.w))),c=Math.min(1,.8/Math.max(l,.001));this.turn(n,Jn().slerp(o,t*c));for(let h of["eye.L","eye.R"]){let u=this.ix[h],d=pn(0,0,1).applyQuaternion(this.wr[u]),f=e.clone().sub(this.wp[u]).normalize(),p=Jn().setFromUnitVectors(d,f),_=2*Math.acos(Math.min(1,Math.abs(p.w)));this.turn(u,Jn().slerp(p,Math.min(1,.42/Math.max(_,.001))))}}};var ot=(i=0,e=0,t=0)=>new U(i,e,t),rn=Math.PI,i_=(i,e=0,t=1)=>i<e?e:i>t?t:i,s_=(i,e=0,t=1)=>(i=i_((i-e)/(t-e)),i*i*(3-2*i)),It=(i,e=.7,t=0,n={})=>new Dt({color:i,roughness:e,metalness:t,...n}),en=(i,e={})=>new ii({color:i,roughness:.92,sheen:.6,sheenRoughness:.6,sheenColor:new Ae(i).lerp(new Ae("#fff"),.5),...e}),Lc=(i,e=2)=>new Pt({color:new Ae(i).multiplyScalar(e)}),Ue=(i,e,t=0,n=0,s=0,r={})=>{let a=new ln(i,e);return a.position.set(t,n,s),r.r&&a.rotation.set(...r.r),r.s&&a.scale.set(...Array.isArray(r.s)?r.s:[r.s,r.s,r.s]),a.castShadow=r.c??!0,a.receiveShadow=!0,a},$e=(i,e,t,n,s,r)=>Ue(new Le(i,28,20),e,t,n,s,r),Ot=(i,e,t,n,s=t)=>{let r=e.clone().sub(i),a=r.length(),o=new K,l=Ue(new ft(s,t,a,20,1,!0),n);return o.add(l,Ue(new Le(t,20,14),n,0,-a/2,0),Ue(new Le(s,20,14),n,0,a/2,0)),o.position.copy(i).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(ot(0,1,0),r.normalize()),o},ys=(i,e,t,n,s,r=0)=>{let a=e.clone().sub(i),o=a.length()+r,l=new K;return l.add(Ue(xn(t,o,n,.004,1),s)),l.position.copy(i).add(e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(ot(0,1,0),a.normalize()),l},Xr=(...i)=>{let e=new K;return e.add(...i),e},Nc={w1:{top:"#c8594a",leg:"#2f4a73",skin:"#d9a07e",hair:"#3a2417",f:1,hs:"long"},w2:{top:"#2f8a86",leg:"#4b4038",skin:"#e4b596",hair:"#5a3a22",f:1,hs:"bun"},m1:{top:"#3c6e9e",leg:"#39414d",skin:"#d2976f",hair:"#231812",hs:"short"},m2:{top:"#d08a2e",leg:"#3b3a45",skin:"#8f5d40",hair:"#15100e",hs:"crop"},k1:{top:"#e56b93",leg:"#6a5aa8",skin:"#e0a888",hair:"#4a2a18",f:1,hs:"tails",kid:1},k2:{top:"#4f9f50",leg:"#34507e",skin:"#cf956f",hair:"#241610",hs:"spike",kid:1}},qs=(i,e,t,n,s={})=>{let r=[],a=new K;for(let o of[-1,1]){let l=new K;l.position.set(o*e,t,n),s.white&&l.add($e(i,It("#fdfdfb",.25),0,0,0,{c:!1,s:[1,1.08,.55]}));let c=s.white?$e(i*.62,It(s.iris||"#1a1512",.12),-o*i*.08,-i*.05,i*.36,{c:!1,s:[1,1.1,.5]}):$e(i,It(s.iris||"#15110f",.1),0,0,0,{c:!1,s:[1,1.15,.5]});l.add(c),s.slit&&l.add($e(i*.5,It("#0b0a09",.1),0,0,i*.36,{c:!1,s:[.42,1.45,.5]})),l.add($e(i*.24,Lc("#fff",1.4),i*.3,i*.38,i*(s.white?.66:.48),{c:!1})),a.add(l),r.push(l)}return{g:a,set(o){for(let l of r)l.scale.y=Math.max(.07,1-o)}}},uo=(i,e,t,n,s="#6b2027")=>{let r=$e(i,It(s,.5),e,t,n,{c:!1,s:[1,.12,.35]});return{m:r,set(a,o=0){r.scale.set(1-.35*o,.12+a*1.05,.35)}}},Uc={cat(){let i=en("#d98a3d"),e=en("#fbf0e0"),t=It("#e59a94",.5),n=new K;n.add($e(.115,i,0,0,0,{s:[1.08,.95,.95]}));for(let a of[-1,1]){n.add(Ue(new wt(.05,.1,20),i,a*.068,.105,-.005,{r:[0,0,-a*.3],s:[1,1,.55]}),Ue(new wt(.032,.07,16),t,a*.067,.1,.014,{r:[.06,0,-a*.3],s:[1,1,.35],c:!1}),$e(.038,e,a*.027,-.042,.092,{s:[1,.8,.8]}));for(let o=0;o<3;o++)n.add(Ue(new ft(.0011,7e-4,.1,5),It("#fff",.5),a*.09,-.04+o*.012,.1,{r:[0,a*.45,rn/2+a*(o-1)*.16],c:!1}))}for(let a=-1;a<2;a++)n.add($e(.013,en("#a85f22"),a*.03,.092-Math.abs(a)*.006,.055,{s:[.5,1.5,1.4],c:!1}));n.add($e(.011,t,0,-.018,.122,{s:[1.3,.8,.8],c:!1}));let s=qs(.023,.046,.016,.093,{iris:"#7fae3a",slit:1}),r=uo(.018,0,-.068,.108);return n.add(s.g,r.m),{g:n,e:s,m:r}},rabbit(){let i=en("#efe9e2"),e=It("#efb0ae",.6),t=new K;t.add($e(.108,i,0,0,0,{s:[1,1,.98]}));let n=[];for(let a of[-1,1]){let o=Xr(Ue(new Qn(.03,.15,8,20),i,0,.1,0,{s:[1,1,.5]}),Ue(new Qn(.017,.12,6,16),e,0,.1,.011,{s:[1,1,.35],c:!1}));o.position.set(a*.042,.07,-.01),o.rotation.set(-.12,0,-a*.16),t.add(o),n.push(o),t.add($e(.036,en("#fffaf4"),a*.024,-.034,.088,{s:[1,.85,.75]}))}t.add($e(.01,e,0,-.014,.118,{s:[1.3,.9,.7],c:!1}),Ue(xn(.02,.02,.006,.003,1),It("#fff",.3),0,-.066,.1,{c:!1}));let s=qs(.019,.056,.02,.082,{iris:"#3a2018"}),r=uo(.016,0,-.06,.102);return t.add(s.g,r.m),{g:t,e:s,m:r,ears:n}},bird(){let i=en("#f3d24b"),e=new K;e.add($e(.092,i));for(let o of[-1,1])e.add($e(.027,It("#ee7a35",.8),o*.075,-.012,.032,{s:[.45,1,1],c:!1}));for(let o=0;o<6;o++){let l=Ue(new wt(.011,.15-.012*o,10),o%2?i:en("#e2c33c"),0,.105-o*.008,.012-o*.018,{r:[-.35-o*.17,0,0],s:[.6,1,1]});e.add(l)}let t=It("#8d8a88",.4),n=Ue(new Le(.03,20,14),t,0,-.004,.092,{s:[.72,1,.85]}),s=Ue(new wt(.017,.042,14),t,0,-.03,.11,{r:[2.9,0,0]}),r=Ue(new Le(.018,14,10),It("#6f6c6a",.5),0,-.032,.086,{s:[.8,.7,.9]});e.add(n,s,r);let a=qs(.0145,.061,.018,.062,{iris:"#17110d"});return e.add(a.g),{g:e,e:a,m:{set(o){r.position.y=-.032-o*.022,r.rotation.x=o*.7}}}}},dp={cat:"#d98a3d",rabbit:"#efe9e2",bird:"#a7a9ad"},r_={cat:"#fbf0e0",rabbit:"#fffaf4",bird:"#d9dadc"},Fc=class{constructor(e){this.A=e,this.L=[],this.up=[],this.box=new K,e.group.add(this.box)}j(e){return this.A.J[this.A.ix[e]].clone()}on(e,t){t.updateMatrixWorld(!0);let n=this.A.ix[e],s=new ut().makeTranslation(-this.A.J[n].x,-this.A.J[n].y,-this.A.J[n].z).multiply(t.matrix.compose(t.position,t.quaternion,t.scale));return t.matrixAutoUpdate=!1,this.box.add(t),this.L.push([n,t,s]),t}put(){for(let[n,s,r]of this.L)s.matrix.multiplyMatrices(this.A.bones[n].matrixWorld,r),s.matrixWorldNeedsUpdate=!0;let e=this.A.face,t=this.A.fi;for(let n of this.up)n(e[t.blink]||0,Math.max(e[t.jaw]||0,0),e[t.round]||0)}face(e){this.up.push((t,n,s)=>{e.e?.set(t),e.m?.set(n,s)})}},up=[["uparm","uparm","lowerarm01"],["lowerarm01","lowerarm01","hand"],["thigh","thigh","shin"],["shin","shin","foot"]],Dc={stick(i,e){let t=Nc[e]||{},n=i.A,s=n.H/1.75,r=It("#14161b",.8),a=It(t.top||"#c8594a",.8),o=.021*s;for(let m of[".L",".R"])for(let[g,v,x]of up)i.on(g+m,Ot(i.j(v+m),i.j(x+m),o,r));for(let m of[".L",".R"])i.on("hand"+m,$e(.034*s,r,...i.j("hand"+m).lerp(i.j("finger3-1"+m),.7))),i.on("foot"+m,Ot(i.j("foot"+m).setY(.03*s),i.j("toe"+m).setY(.028*s),.026*s,r)),i.on("spine01",Ot(i.j("spine01").setY(i.j("uparm"+m).y),i.j("uparm"+m),o,r)),i.on("root",Ot(i.j("root"),i.j("thigh"+m),o,r));let l=["root","spine03","spine01","neck01","head"].map(m=>i.j(m).setX(0));for(let m=0;m<4;m++)i.on(["root","spine03","spine01","neck01"][m],Ot(l[m],l[m+1],o,r));let c=.135*(t.kid?.95:1)*Math.max(.86,s),h=i.j("head").add(ot(0,c*.62,.01)),u=new K,d=new Pt({color:"#14161b",side:En});u.position.copy(h),u.add($e(c,It("#fffdf8",.9)),Ue(new Le(c*1.11,28,20),d));let f=qs(c*.13,c*.36,c*.14,c*.9,{iris:"#14161b"}),p=uo(c*.24,0,-c*.36,c*.87,"#14161b");u.add(f.g,p.m);let _=It(t.hair||"#222",.85);if(t.hs==="long")u.add(Ue(new Le(c*1.16,28,18,0,7,0,rn*.42),_,0,.004,-c*.08),Ot(ot(-c*.95,c*.1,-c*.25),ot(-c*.98,-c*1.25,-c*.2),c*.2,_),Ot(ot(c*.95,c*.1,-c*.25),ot(c*.98,-c*1.25,-c*.2),c*.2,_),Ot(ot(0,c*.2,-c*.95),ot(0,-c*1.2,-c*.8),c*.34,_));else if(t.hs==="bun")u.add(Ue(new Le(c*1.16,28,18,0,7,0,rn*.4),_,0,.004,-c*.1),$e(c*.42,_,0,c*1.3,-c*.3));else if(t.hs==="tails")u.add(Ue(new Le(c*1.16,28,18,0,7,0,rn*.38),_,0,.004,-c*.1),$e(c*.4,_,-c*1.35,c*.35,-c*.1),$e(c*.4,_,c*1.35,c*.35,-c*.1),$e(c*.15,a,-c*1.05,c*.42,-c*.05),$e(c*.15,a,c*1.05,c*.42,-c*.05));else if(t.hs==="short")u.add(Ue(new Le(c*1.16,28,18,0,7,0,rn*.36),_,0,.006,-c*.12));else if(t.hs==="spike")for(let m=0;m<5;m++)u.add(Ue(new wt(c*.2,c*.6,10),_,(m-2)*c*.34,c*(1.16-Math.abs(m-2)*.12),-c*.1,{r:[0,0,-(m-2)*.32]}));else u.add(Ue(new Le(c*1.14,28,18,0,7,0,rn*.44),a,0,.004,0),Ue(new ft(c*.75,c*.75,.012,24),a,0,c*.24,c*.85));if(i.on("head",u),i.face({e:f,m:p}),t.f){let m=i.j("root").y,g=Xr(Ue(new ft(.06*s,.24*s,.34*s,26,1,!0),new Dt({color:t.top,roughness:.85,side:xt})));g.position.set(0,m-.08*s,0),i.on("root",g)}else i.on("spine01",Ue(new ft(.045*s,.06*s,.05*s,20),a,0,i.j("neck01").y-.03*s,0))},block(i,e){let t=Nc[e]||{},n=i.A,s=n.H/1.75,r=It(t.top,.9),a=It(t.leg,.9),o=It(t.skin,.9),l=It("#2b2622",.9),c=.15*s*(t.kid?1.05:1);for(let S of[".L",".R"]){i.on("uparm"+S,ys(i.j("uparm"+S),i.j("lowerarm01"+S),c,c,r,.05*s)),i.on("lowerarm01"+S,ys(i.j("lowerarm01"+S),i.j("hand"+S),c*.94,c*.94,o,.04*s));let b=i.j("hand"+S).lerp(i.j("finger3-1"+S),.6),M=ys(i.j("hand"+S),b.clone().add(b.clone().sub(i.j("hand"+S))),c*.96,c*.96,o,.01);i.on("hand"+S,M);let w=ot(Math.sign(i.j("thigh"+S).x)*.082*s,0,0),R=i.j("thigh"+S),C=i.j("shin"+S),P=i.j("foot"+S);R.x=C.x=P.x=w.x,P.y=.05*s,i.on("thigh"+S,ys(R,C,c*1.05,c*1.05,a,.05*s)),i.on("shin"+S,ys(C,P,c*1.02,c*1.02,a,0)),i.on("foot"+S,Ue(xn(c*1.08,.075*s,c*1.6,.004,1),l,w.x,.037*s,P.z+.035*s))}let h=i.j("root").y-.03*s,u=i.j("clav.L").y+.03*s,d=(h+u)/2;i.on("spine03",Ue(xn(.34*s,(u-h)*.56,.18*s,.004,1),r,0,h+(u-h)*.3,0)),i.on("spine01",Ue(xn(.345*s,(u-h)*.56,.185*s,.004,1),r,0,u-(u-h)*.27,0)),i.on("root",Ue(xn(.335*s,.12*s,.178*s,.004,1),a,0,h+.02*s,0));let f=.31*Math.max(.86,s)*(t.kid?1.02:1),p=new K;p.position.copy(i.j("neck01").setX(0)).add(ot(0,f*.5+.01,.012));let _=(S,b)=>{let M=document.createElement("canvas");M.width=M.height=8;let w=M.getContext("2d"),R=(P,z,Y,L,W)=>{w.fillStyle=W,w.fillRect(P,z,Y,L)};R(0,0,8,8,t.skin),R(0,0,8,2,t.hair),t.f||t.hs==="tails"?(R(0,2,1,t.hs==="long"?6:3,t.hair),R(7,2,1,t.hs==="long"?6:3,t.hair)):R(1,2,2,1,t.hair),S?(R(1,4,2,1,"#8a5f48"),R(5,4,2,1,"#8a5f48")):(R(1,4,1,1,"#fff"),R(2,4,1,1,t.kid?"#2f6fb0":"#2a4a35"),R(5,4,1,1,t.kid?"#2f6fb0":"#2a4a35"),R(6,4,1,1,"#fff")),b?R(3,6,2,1.6,"#7a2a2a"):R(3,6,2,1,"#a86a55");let C=new fs(M);return C.colorSpace=vn,C.magFilter=C.minFilter=Mn,C.generateMipmaps=!1,C},m=[_(0,0),_(1,0),_(0,1),_(1,1)],g=It(t.hair,.95),v=new Dt({map:m[0],roughness:.9}),x=new ln(new cn(f,f,f),[g,g,g,o,v,g]);x.castShadow=x.receiveShadow=!0;let y=t.hs==="long"?.98:t.hs==="crop"?.34:.56;p.add(x);for(let S of[-1,1])p.add(Ue(new cn(.006,f*(1-y),f),o,S*(f/2+.001),-f/2+f*(1-y)/2,0));if(t.hs==="bun"&&p.add(Ue(new cn(f*.4,f*.4,f*.4),g,0,f*.62,-f*.2)),t.hs==="tails")for(let S of[-1,1])p.add(Ue(new cn(f*.26,f*.6,f*.26),g,S*f*.64,-f*.05,-f*.1));if(t.hs==="spike")for(let S=0;S<3;S++)p.add(Ue(new cn(f*.22,f*.16,f*.22),g,(S-1)*f*.32,f*.57,(S%2-.5)*f*.3));i.on("head",p),i.up.push((S,b)=>{let M=(S>.5?1:0)+(b>.16?2:0);v.map!==m[M]&&(v.map=m[M])})},robot(i,e,t){let n=i.A,s=n.H/1.75,r=t==="block",a=It("#e8edf2",.32,.35),o=It("#2f7fd0",.35,.4),l=It("#3a4048",.45,.7),c=Lc("#39e0ff",2.2);for(let m of[".L",".R"]){for(let[x,y,S]of up){let b=i.j(y+m),M=i.j(S+m),w=/arm/.test(x);i.on(x+m,r?ys(b,M,.14*s,.14*s,/lower|shin/.test(x)?a:o,.03):Ot(b.clone().lerp(M,.16),b.clone().lerp(M,.84),(w?.05:.066)*s,/lower|shin/.test(x)?a:o)),i.on(x+m,$e((w?.052:.064)*s,l,...b))}let g=i.j("hand"+m).lerp(i.j("finger3-1"+m),.75);i.on("hand"+m,$e(.055*s,l,...g));for(let x=0;x<3;x++){let y=i.j("finger"+(1+x*2)+"-1"+m),S=i.j("finger"+(1+x*2)+"-3"+m);i.on("finger"+(1+x*2)+"-1"+m,Ot(y,S,.016*s,a))}let v=i.j("foot"+m);i.on("foot"+m,Ue(xn(.13*s,.085*s,.25*s,.03,3),o,v.x,.043*s,v.z+.05*s))}let h=i.j("root").y,u=i.j("clav.L").y;i.on("spine01",Ue(xn(.38*s,(u-h)*.66,.25*s,.05,4),a,0,u-(u-h)*.27,-.01)),i.on("spine01",Ue(xn(.2*s,.13*s,.02,.01,2),l,0,u-.16*s,.122*s));let d=[-1,0,1].map(m=>i.on("spine01",$e(.017*s,Lc(["#ff6a5a","#ffd24a","#6af08a"][m+1],1.8),m*.055*s,u-.16*s,.136*s,{c:!1})));i.on("spine03",Ue(new ft(.1*s,.1*s,(u-h)*.4,24),l,0,h+(u-h)*.32,-.005)),i.on("root",Ue(xn(.3*s,.13*s,.21*s,.04,3),o,0,h,0));let f=new K;f.position.copy(i.j("head").setX(0)).add(ot(0,.085*s,0)),f.add(Ue(xn(.29*s,.25*s,.25*s,r?.006:.06,4),a),Ue(xn(.24*s,.165*s,.03,.03,3),It("#0d1218",.15,.3),0,-.002,.118*s),Ue(new ft(.006,.006,.1*s,8),l,0,.17*s,0),$e(.02*s,Lc("#ff6a5a",2),0,.23*s,0),Ue(new ft(.045*s,.045*s,.31*s,20),o,0,0,0,{r:[0,0,rn/2]}));let p=[-1,1].map(m=>{let g=$e(.027*s,c,m*.058*s,.02*s,.134*s,{c:!1,s:[1,1.25,.3]});return f.add(g),g}),_=Ue(xn(.085*s,.016*s,.006,.003,1),c,0,-.045*s,.136*s,{c:!1});f.add(_),i.on("head",f),i.on("neck01",Ue(new ft(.04*s,.05*s,.1*s,18),l,0,i.j("neck01").y+.02*s,0)),i.up.push((m,g)=>{for(let v of p)v.scale.y=1.25*Math.max(.08,1-m);_.scale.y=1+g*4})},monster1(i,e,t){let n=i.A,s=n.H/1.75,r=en("#4a9a8d"),a=en("#bfe3c9"),o=en("#2c6a63"),l=It("#f3e6c4",.5),c=t==="block",h=(g,v,x,y)=>c?ys(g,v,x*2,x*2,r,.05):Ot(g,v,x*s,r,y*s);for(let g of[".L",".R"]){i.on("uparm"+g,h(i.j("uparm"+g),i.j("lowerarm01"+g),.078,.066)),i.on("lowerarm01"+g,h(i.j("lowerarm01"+g),i.j("hand"+g),.066,.08));let v=i.j("hand"+g).lerp(i.j("finger3-1"+g),.8);i.on("hand"+g,$e(.088*s,r,...v));for(let y=0;y<3;y++){let S=i.j("finger"+(1+y*2)+"-1"+g),b=i.j("finger"+(1+y*2)+"-3"+g);i.on("finger"+(1+y*2)+"-1"+g,Ot(S,b,.026*s,r,.02*s)),i.on("finger"+(1+y*2)+"-3"+g,Ue(new wt(.015*s,.05*s,10),l,b.x,b.y,b.z,{r:[2.4,0,0]}))}i.on("thigh"+g,h(i.j("thigh"+g),i.j("shin"+g),.12,.09)),i.on("shin"+g,h(i.j("shin"+g),i.j("foot"+g),.088,.092));let x=i.j("foot"+g);i.on("foot"+g,$e(.1*s,r,x.x,.062*s,x.z+.06*s,{s:[1,.62,1.5]}));for(let y=-1;y<2;y++)i.on("toe"+g,Ue(new wt(.02*s,.055*s,10),l,x.x+y*.05*s,.03*s,x.z+.215*s,{r:[1.5,0,0]}))}let u=i.j("root").y,d=i.j("uparm.L").y;i.on("spine03",$e(.235*s,r,0,(u*1.1+d)/2.1,0,{s:[1.02,1.2,.9]})),i.on("spine01",$e(.225*s,r,0,d-.07*s,-.01,{s:[1.12,.92,.86]})),i.on("spine03",$e(.17*s,a,0,(u*1.15+d)/2.15,.095*s,{s:[1,1.35,.72]}));let f=new K,p=.17*s;f.position.copy(i.j("head").setX(0)).add(ot(0,.06*s,.02)),f.add($e(p,r,0,0,0,{s:[1.15,1,.98]}),$e(p*.62,a,0,-p*.45,p*.52,{s:[1.35,.7,.8]}));for(let g of[-1,1]){let v=new Ci([ot(g*p*.62,p*.7,0),ot(g*p*1.05,p*1.05,-.01),ot(g*p*1.12,p*1.55,.02)]);f.add(Ue(new Oi(v,14,p*.13,10),l),Ue(new wt(p*.13,p*.3,10),l,g*p*1.1,p*1.66,.025),Ue(new wt(p*.3,p*.75,16),o,g*p*1.3,p*.2,-.01,{r:[0,0,-g*1.35],s:[1,1,.4]}))}let _=qs(p*.27,p*.42,p*.22,p*.82,{white:1,iris:"#c9701e"}),m=uo(p*.5,0,-p*.42,p*.96,"#3a1220");f.add(_.g,m.m);for(let g of[-1,1])f.add(Ue(new wt(p*.075,p*.24,10),l,g*p*.32,-p*.3,p*1.05));for(let g=0;g<4;g++)f.add(Ue(new wt(p*.14,p*.42,10),o,0,p*(.98-g*.2),-p*(.15+g*.27),{r:[-.3-g*.42,0,0]}));i.on("head",f),i.face({e:_,m});for(let g=0;g<4;g++)i.on(g<2?"spine01":"spine03",Ue(new wt(.045*s,.13*s,12),o,0,d-g*.13*s,-.2*s+Math.abs(g-1)*.012,{r:[-1.35,0,0]}))},monster2(i,e,t){let n=i.A,s=n.H/1.75,r=en("#8d5bb5"),a=en("#e7c9ef"),o=en("#5b3580"),l=It("#fbf3dc",.45),c=t==="block",h=(x,y,S,b)=>c?ys(x,y,S*2,S*2,r,.05):Ot(x,y,S*s,r,b*s);for(let x of[".L",".R"]){i.on("uparm"+x,h(i.j("uparm"+x),i.j("lowerarm01"+x),.062,.052)),i.on("lowerarm01"+x,h(i.j("lowerarm01"+x),i.j("hand"+x),.052,.058)),i.on("hand"+x,$e(.07*s,o,...i.j("hand"+x).lerp(i.j("finger3-1"+x),.8)));for(let S=0;S<3;S++){let b=i.j("finger"+(1+S*2)+"-1"+x),M=i.j("finger"+(1+S*2)+"-3"+x);i.on("finger"+(1+S*2)+"-1"+x,Ot(b,M,.021*s,o,.015*s))}i.on("thigh"+x,h(i.j("thigh"+x),i.j("shin"+x),.085,.066)),i.on("shin"+x,h(i.j("shin"+x),i.j("foot"+x),.064,.066));let y=i.j("foot"+x);i.on("foot"+x,$e(.085*s,o,y.x,.05*s,y.z+.06*s,{s:[1,.58,1.6]}))}let u=i.j("root").y,d=i.j("uparm.L").y;i.on("spine03",$e(.2*s,r,0,(u*1.05+d)/2.05,0,{s:[1,1.35,.86]})),i.on("spine01",$e(.18*s,r,0,d-.06*s,-.01,{s:[1.15,.95,.86]}));for(let x=0;x<3;x++)i.on("spine03",$e(.05*s,a,[-.07,.06,-.01][x]*s,u+(.1+x*.14)*s,.155*s-x*.006,{s:[1,1,.35]}));let f=new K,p=.165*s;f.position.copy(i.j("head").setX(0)).add(ot(0,.07*s,.02)),f.add($e(p,r,0,0,0,{s:[1.05,1.12,.95]}));for(let x of[-1,1])f.add(Ue(new wt(p*.34,p*1.25,18),r,x*p*.78,p*1.05,-.01,{r:[0,0,-x*.42],s:[1,1,.45]}),Ue(new wt(p*.2,p*.85,14),a,x*p*.78,p*1.02,.016,{r:[0,0,-x*.42],s:[1,1,.3],c:!1}));let _=qs(p*.23,p*.34,p*.2,p*.84,{white:1,iris:"#d9b62a"}),m=qs(p*.13,p*.2,p*.62,p*.72,{white:1,iris:"#d9b62a"}),g=uo(p*.46,0,-p*.38,p*.84,"#2a0f2e");f.add(_.g,m.g,g.m);for(let x=0;x<4;x++)f.add(Ue(new wt(p*.06,p*.17,8),l,(x-1.5)*p*.2,-p*.29,p*.93,{r:[rn,0,0]}));f.add(Ue(new Le(p*.2,14,10),o,0,-p*.02,p*.95,{s:[1.2,.7,.7]})),i.on("head",f),i.face({e:{set:x=>{_.set(x),m.set(x)}},m:g});let v=Xr(...[0,1,2,3].map(x=>$e(.045*s*(1-x*.15),x===3?o:r,Math.sin(x*.9)*.05*s,-x*.05*s,-x*.075*s)));v.position.set(0,u,-.17*s),i.on("root",v)},beast(i,e,t,n,s){let r=i.A,a=r.H/1.4,o=n==="bird",l=en(dp[n]),c=en(r_[n]),h=It(s,.9),u=o?It("#c98a72",.7):en(new Ae(dp[n]).lerp(new Ae("#fff"),.45).getStyle());for(let g of[".L",".R"]){i.on("uparm"+g,Ot(i.j("uparm"+g),i.j("lowerarm01"+g),.05*a,h,.045*a)),i.on("lowerarm01"+g,Ot(i.j("lowerarm01"+g),i.j("hand"+g),.04*a,l));let v=i.j("hand"+g).lerp(i.j("finger3-1"+g),.8);i.on("hand"+g,$e(.056*a,u,...v));for(let y=0;y<3;y++){let S=i.j("finger"+(1+y*2)+"-1"+g),b=i.j("finger"+(1+y*2)+"-2"+g);i.on("finger"+(1+y*2)+"-1"+g,Ot(S,b,.021*a,u))}i.on("thigh"+g,Ot(i.j("thigh"+g),i.j("shin"+g),.07*a,l,.056*a)),i.on("shin"+g,Ot(i.j("shin"+g),i.j("foot"+g),.052*a,o?u:l,o?.026*a:.05*a));let x=i.j("foot"+g);if(i.on("foot"+g,$e(.062*a,u,x.x,.038*a,x.z+.045*a,{s:[1,.6,1.6]})),o){let y=Ue(new Le(.1*a,20,14),en("#8f9196"),...i.j("uparm"+g).lerp(i.j("lowerarm01"+g),.6).add(ot(0,0,-.05*a)),{s:[.35,1.5,.9]});i.on("uparm"+g,y)}}let d=i.j("root").y,f=i.j("uparm.L").y;i.on("spine03",$e(.145*a,h,0,(d*1.08+f)/2.08,0,{s:[1,1.35,.9]})),i.on("spine01",$e(.135*a,h,0,f-.05*a,-.008,{s:[1.12,.95,.88]})),i.on("root",$e(.135*a,l,0,d,-.004,{s:[1,.8,.92]})),i.on("neck01",Ue(new ft(.05*a,.075*a,.07*a,22),c,0,i.j("neck01").y,0));let p=Uc[n](),_=1.36*a;p.g.scale.setScalar(_);let m=Xr(p.g);if(m.position.copy(i.j("head").setX(0)).add(ot(0,.055*a,0)),i.on("head",m),i.face(p),n==="cat"){let g=new Ci([ot(0,0,0),ot(.03,-.06,-.14),ot(.1,.05,-.24),ot(.1,.2,-.25)].map(x=>x.multiplyScalar(a))),v=Xr(Ue(new Oi(g,24,.024*a,12),l),$e(.026*a,c,.1*a,.2*a,-.25*a));v.position.set(0,d,-.1*a),i.on("root",v)}else if(n==="rabbit")i.on("root",$e(.06*a,c,0,d+.01,-.14*a));else{let g=Ue(new wt(.06*a,.36*a,14),en("#7f8287"),0,d-.12*a,-.2*a,{r:[.75,0,0],s:[1,1,.35]});i.on("root",g)}},anime(i,e){let t=Nc[e],n=i.A,s=n.H/1.75,r=It(t.skin,.95),a=It(t.hair,.9),o=.128*(t.kid?1:1.02)*Math.max(.84,s),l=new K;l.position.copy(i.j("head").setX(0)).add(ot(0,o*.56,.004));let c=new Le(o,40,30),h=c.attributes.position;for(let m=0;m<h.count;m++){let g=h.getY(m)/o;if(g<0){let v=1+g*.42*(g<-.2?1:.6);h.setX(m,h.getX(m)*v),h.setZ(m,h.getZ(m)*(1+g*.12)),h.setY(m,h.getY(m)*1.08)}}c.computeVertexNormals(),l.add(Ue(c,r,0,0,0,{s:[1,1.06,.98]}),Ot(ot(0,-o*.8,-.008),ot(0,-o*1.75,-.02),o*.3,r));for(let m of[-1,1])l.add($e(o*.17,r,m*o*.98,-o*.12,-.004,{s:[.5,1,.8]}));let u={w1:"#8a4b2a",w2:"#2f7f7a",m1:"#2f6fb0",m2:"#8a5a1e",k1:"#7a4ab8",k2:"#2f8a4a"}[e],d=[];for(let m of[-1,1]){let g=new K,v=o*.86;g.position.set(m*o*.4,-o*.06,v),g.rotation.y=m*.34;let x=(b,M,w,R,C,P)=>Ue(new wn(1,30),new Pt({color:w}),R,C,P,{s:[b,M,1],c:!1}),y=t.f||t.kid?1.18:.92;g.add(x(o*.225,o*.26*y,"#fff",0,0,.004),x(o*.155,o*.225*y,u,-m*o*.02,-o*.01,.006),x(o*.085,o*.13*y,"#0d0a10",-m*o*.02,-o*.01,.008),x(o*.058,o*.075,"#fff",o*.05,o*.1*y,.01),x(o*.028,o*.035,"#fff",-o*.06,-o*.1*y,.01));let S=Ue(new jt(o*.225,o*.026,8,24,rn),new Pt({color:"#1a1012"}),0,o*.04*y,.008,{s:[1,y,.4],c:!1});g.add(S),l.add(g),d.push(g),l.add(Ue(new Qn(o*.018,o*.24,4,8),new Pt({color:t.hair}),m*o*.4,o*.38,o*.9,{r:[0,m*.4,rn/2+m*.12],c:!1}))}let f=Ue(new wn(1,24),new Pt({color:"#a8413f"}),0,-o*.56,o*.93,{c:!1,r:[.22,0,0]});l.add(f,$e(o*.035,It(new Ae(t.skin).multiplyScalar(.8).getStyle(),.9),0,-o*.27,o*.985,{c:!1}));let p=Ue(new Le(o*1.1,36,24,0,7,0,rn*.56),a,0,o*.04,-o*.12,{r:[-.42,0,0]});l.add(p);let _=(m,g,v,x,y,S,b)=>l.add(Ue(new wt(y,x,10),a,m,g,v,{r:[S,0,b],s:[1,1,.45]}));for(let m=0;m<6;m++){let g=(m-2.5)/2.5;_(g*o*.72,o*(.5-Math.abs(g)*.1),o*(.86-Math.abs(g)*.3),o*(.62+m%2*.14),o*.23,rn-.2,g*.3)}if(t.hs==="long"){for(let m of[-1,1])l.add(Ot(ot(m*o*.94,o*.1,-o*.05),ot(m*o*.9,-o*1.6,0),o*.2,a,o*.2));l.add(Ue(new Le(o*1.02,30,22),a,0,-o*.62,-o*.42,{s:[1,1.35,.5]}))}else if(t.hs==="bun"){l.add($e(o*.42,a,0,o*1.12,-o*.45));for(let m of[-1,1])_(m*o*.95,-o*.3,o*.12,o*.9,o*.14,rn,0)}else if(t.hs==="tails")for(let m of[-1,1])l.add($e(o*.17,It(t.top,.8),m*o*1.02,o*.42,-o*.2),Ot(ot(m*o*1.2,o*.4,-o*.2),ot(m*o*1.55,-o*.75,-.02),o*.26,a,o*.1));else for(let m=0;m<8;m++){let g=m/8*2*rn;_(Math.cos(g)*o*.55,o*(.95+.12*Math.sin(m*3)),-o*.2+Math.sin(g)*o*.5,o*(t.hs==="crop"?.35:.72),o*.24,Math.sin(g)*.9-.25,-Math.cos(g)*.9)}i.on("head",l),i.up.push((m,g,v)=>{for(let x of d)x.scale.y=Math.max(.06,1-m);f.scale.set(o*(.17-.07*v),o*(.022+.19*g),1)})}},a_={cat(){let i=new K,e=en("#d98a3d"),t=en("#fbf0e0"),n=en("#a85f22"),s=new K;i.add(s),s.add(Ue(new Qn(.1,.25,12,28),e,0,0,0,{r:[rn/2,0,0],s:[.92,1,1.02]}),Ue(new Qn(.07,.2,10,20),t,0,-.045,.02,{r:[rn/2,0,0],s:[.85,1,.9]}));for(let u=0;u<5;u++)s.add(Ue(new jt(.093,.011,8,22,rn*.95),n,0,.006,-.13+u*.06,{r:[0,0,.08],s:[1,1.06,1],c:!1}));let r=Uc.cat();s.add(r.g);let a=Ot(ot(0,.02,.12),ot(0,.14,.21),.07,e);s.add(a);let o=(u,d)=>{let f=new K,p=new K;return f.position.set(u,-.03,d),f.add(Ot(ot(),ot(0,-.12,0),.04,e,.032),p),p.position.y=-.12,p.add(Ot(ot(),ot(0,-.115,0),.029,e,.024),$e(.034,t,0,-.125,.014,{s:[1,.7,1.3]})),s.add(f),{u:f,l:p}},l=[o(-.052,.13),o(.052,.13),o(-.052,-.13),o(.052,-.13)],c=[],h=s;for(let u=0;u<8;u++){let d=new K;d.position.set(0,u?0:.045,u?-.052:-.21),d.add(Ot(ot(),ot(0,0,-.054),.022,u>5?t:e,.021)),h.add(d),h=d,c.push(d)}return{g:i,h:.62,sc:1.35,set(u,d,f){let p=u.go,_=u.a==="run",m=d*(_?13:7.4),g=u.a==="sit"||u.a==="listen"||u.a==="talk"||u.a==="wave",v=u.a==="sleep",x=u.a==="eat"||u.a==="drink",y=u.a==="jump"?Math.max(0,Math.sin(d*4)):u.a==="dance"?.4*Math.abs(Math.sin(d*4)):0;s.position.set(0,.3+y*.28+(p?.008*Math.sin(m*2):.002*Math.sin(d*2)),0),s.rotation.set(0,0,0);let S=0,b=.17,M=.25;l.forEach((w,R)=>{w.u.rotation.set(0,0,0),w.l.rotation.set(0,0,0)}),p?(l.forEach((w,R)=>{let C=m+(_?(R>1?rn*.8:0)+R%2*.5:[0,rn,rn*1.5,rn*.5][R]),P=Math.sin(C);w.u.rotation.x=P*(_?.85:.48),w.l.rotation.x=(R>1?1:-1)*Math.max(0,Math.cos(C))*(_?.9:.55)}),_&&(s.rotation.x=.09*Math.sin(m))):v?(s.position.y=.1,s.rotation.z=.12,l.forEach((w,R)=>{w.u.rotation.x=R<2?-1.45:1.45,w.l.rotation.x=R<2?0:-2.7}),b=.01,M=.24):g?(s.rotation.x=-.72,s.position.set(0,.24,-.03),l.forEach((w,R)=>{R<2?(w.u.rotation.x=.72,w.l.rotation.x=0):(w.u.rotation.x=-.75,w.l.rotation.x=1.45)}),b=.1,M=.29,u.a==="wave"&&(l[1].u.rotation.x=-1.2+.25*Math.sin(d*7),l[1].l.rotation.x=-.5)):x?(b=-.12+.012*Math.sin(d*7),M=.29,s.rotation.x=.14,l[0].u.rotation.x=l[1].u.rotation.x=-.14):y&&(s.rotation.x=-.25*Math.cos(d*4),l.forEach((w,R)=>{w.u.rotation.x=(R<2?-.7:.8)*y})),u.a==="dance"&&(s.rotation.y=.5*Math.sin(d*2)),r.g.position.set(S,b,M),r.g.rotation.set((g?.72:0)+(x?.55:0)+(v?.35:0)+(p?-.04:.05*Math.sin(d*.7)),u.a==="stand"?.35*Math.sin(d*.45):.1*Math.sin(d*.8),v?.2:0),a.visible=!x&&!v,c.forEach((w,R)=>{w.rotation.set(v?0:(g?-.02:.24)*(R<6?1:-.6),v?.5:.1*Math.sin(d*1.7-R*.5),0)}),r.e.set(v?1:f.b),r.m.set(x?.35*Math.abs(Math.sin(d*7)):f.j)}}},rabbit(){let i=new K,e=en("#efe9e2"),t=en("#fffaf4"),n=new K;i.add(n),n.add($e(.125,e,0,0,-.05,{s:[.95,1,1.12]}),$e(.095,e,0,.01,.08,{s:[.92,.95,1]}),$e(.05,t,0,.03,-.2));let s=Uc.rabbit();n.add(s.g);let r=[-1,1].map(o=>{let l=new K;return l.position.set(o*.045,-.05,.12),l.add(Ot(ot(),ot(0,-.11,.01),.028,e,.024),$e(.028,t,0,-.12,.022,{s:[1,.65,1.4]})),n.add(l),l}),a=[-1,1].map(o=>{let l=new K;return l.position.set(o*.085,-.05,-.08),l.add($e(.07,e,0,0,0,{s:[.6,1.05,1.15]}),$e(.032,t,0,-.085,.05,{s:[1,.6,2.3]})),n.add(l),l});return{g:i,h:.62,sc:1.5,set(o,l,c){let h=o.go,u=o.a==="run"?2.7:1.7,d=l*u%1,f=h?Math.sin(Math.min(1,d/.62)*rn)*(d<.62?1:0):o.a==="jump"?Math.max(0,Math.sin(l*4.4)):o.a==="dance"?.5*Math.abs(Math.sin(l*4.2)):0,p=o.a==="sleep",_=o.a==="eat"||o.a==="drink",m=o.a==="wave"||o.a==="talk"||o.a==="listen";n.position.set(0,.175+f*(o.a==="run"?.15:.12)-(p?.045:0),0),n.rotation.set(h?-.3*Math.cos(d*rn*1.6)*f:m?-.55:0,o.a==="dance"?.5*Math.sin(l*2.1):0,0),m&&(n.position.y=.21),r.forEach((g,v)=>g.rotation.x=(h?-.9*f:0)+(m?-.9+(o.a==="wave"&&v?.6*Math.sin(l*7):0):0)+(p?-1.2:0)),a.forEach(g=>g.rotation.x=f*.9+(m?.55:0)),s.g.position.set(0,_?0:p?.05:.13,_?.22:.17),s.g.rotation.set((m?.5:0)+(_?.5:0)+.03*Math.sin(l*9)*(_?1:0),o.a==="stand"||o.a==="sit"?.3*Math.sin(l*.5):0,0),s.ears.forEach((g,v)=>g.rotation.x=-.12-(h?.55*f:0)-(p?1.1:0)+.06*Math.sin(l*2.3+v*2)),s.e.set(p?1:c.b),s.m.set(_?.4*Math.abs(Math.sin(l*9)):c.j)}}},bird(){let i=new K,e=en("#9a9ca1"),t=en("#85888d"),n=en("#f3f3f0"),s=It("#c98a72",.7),r=new K;i.add(r),r.add($e(.095,e,0,0,0,{s:[.88,1.35,.92]}),$e(.07,e,0,.1,.018,{s:[.95,1,.95]}));let a=Xr(Ue(new Qn(.028,.24,6,16),t,0,-.13,0,{s:[1.1,1,.35]}),Ue(new Qn(.02,.16,6,16),n,.022,-.09,-.004,{s:[.8,1,.3]}));a.position.set(0,-.09,-.06),a.rotation.x=.5,r.add(a);let o=Uc.bird();r.add(o.g);let l=[-1,1].map(h=>{let u=new K;return u.position.set(h*.075,.07,0),u.add(Ue(new Le(.075,20,14),t,0,-.085,-.018,{s:[.3,1.5,.85]}),Ue(new Le(.05,16,12),n,h*.008,-.05,.008,{s:[.32,1.1,.7]})),r.add(u),[u,h]}),c=[-1,1].map(h=>{let u=new K;u.position.set(h*.036,-.1,.005),u.add(Ot(ot(),ot(0,-.07,0),.009,s));for(let d of[-.5,0,.5])u.add(Ot(ot(0,-.074,0),ot(Math.sin(d)*.045,-.076,Math.cos(d)*.045),.007,s));return r.add(u),u});return{g:i,h:.62,sc:1.75,set(h,u,d){let f=h.a==="run"||h.a==="jump"||h.a==="fly",p=h.go,_=h.a==="sleep",m=h.a==="eat"||h.a==="drink",g=u*8;r.position.set(0,f?.62+.05*Math.sin(u*3):.182+(p?.008*Math.abs(Math.sin(g)):0)+(h.a==="dance"?.03*Math.abs(Math.sin(u*6)):0),0),r.rotation.set(f?p?.95:.45:m?1.05:.2,h.a==="dance"?.6*Math.sin(u*2.4):0,p&&!f?.13*Math.sin(g):h.a==="dance"?.18*Math.sin(u*6):0);let v=Math.sin(u*22);l.forEach(([x,y])=>{x.rotation.z=f?y*(1.35+.75*v):h.a==="wave"&&y>0?1.1+.4*Math.sin(u*9):h.a==="dance"?y*(.35+.3*Math.sin(u*6)):y*.02,x.rotation.x=f?-.2:0}),c.forEach((x,y)=>{x.rotation.x=(f?1.1:-r.rotation.x)+(p&&!f?.55*Math.sin(g+y*rn):0)}),o.g.position.set(0,.19,.035),o.g.rotation.set(-r.rotation.x*.9+(m?.55+.3*Math.sin(u*8):0)+(_?.35:0),h.a==="stand"||h.a==="sit"?.6*Math.sin(Math.round(u*1.1)*2.1)*s_((u*1.1+.5)%1,0,.25):_?1.4:0,.06*Math.sin(u*1.3)),a.rotation.x=f?.15:.5,o.e.set(_?1:d.b),o.m.set(m?.5*Math.abs(Math.sin(u*8)):d.j)}}}};var gi=[3.7,1.6,-.35,.35,1.08],bd={stand:{clip:"idle",cam:gi},talk:{clip:"idle",cam:gi,talk:1},listen:{clip:"idle",cam:gi},walk:{clip:"walk",go:1,cam:gi},run:{clip:"run",go:1,cam:gi},fly:{clip:"run",go:1,cam:[4.6,3.1,-.3,.3,2.85]},sit:{clip:"idle",cam:gi},sleep:{clip:"idle",cam:gi},eat:{clip:"idle",cam:gi,bowl:1},drink:{clip:"idle",cam:gi,bowl:1},jump:{clip:"idle",cam:gi},hop:{clip:"idle",cam:gi},dance:{clip:"idle",cam:gi},wave:{clip:"idle",cam:gi}},fo={mon1:{rig:"m1",suit:"monster1"},mon2:{rig:"m1",suit:"monster2"},robot:{rig:"m1",suit:"robot"},cat:{rig:"k2",kind:"cat",cloth:"#3f7fb8"},rabbit:{rig:"k1",kind:"rabbit",cloth:"#c95f8a"},bird:{rig:"k1",kind:"bird",cloth:"#4f8f5a"}},o_={w1:["cat","#c8594a"],w2:["rabbit","#2f8a86"],m1:["rabbit","#3c6e9e"],m2:["cat","#3a6d4f"],k1:["bird","#e56b93"],k2:["bird","#4f9f50"]},fp=(i,e)=>(fo[i]||{}).rig||i,pp=(i,e)=>!!fo[i]||/^(stick|block|animal)$/.test(e&&e.style||"");function mp(i,e,t={}){let n=t.style||"real",s=fo[e];if(s&&s.kind&&t.nat){let a=a_[s.kind](),o=t.nat===2?.66:1;a.g.scale.setScalar(a.sc*o),i.group.add(a.g),i.nat=a,i.H=a.h*o,i.hip=.42*o,i.wear=()=>{let l=i.now||{a:"stand"};a.g.position.copy(i.gp),a.g.position.y=i.gy,a.g.rotation.y=i.gyaw,a.set(l,l.t||0,{b:i.face[i.fi.blink],j:i.face[i.fi.jaw]})};return}if((e==="k1"||e==="w2")&&(n==="real"||n==="drawn")){let a=new Fc(i),o=Nc[e],l=new ii({color:e==="w2"?"#4a2c18":"#2c1a10",roughness:.5,sheen:.5,sheenColor:new Ae("#8a6a50")}),c=It("#e56b93",.6),h=a.j("head").setX(0),u=new K;u.position.copy(h);let d=Ue(new Le(.094,34,22,0,7,0,rn*.5),l,0,.056,-.012,{r:[-.42,0,0],s:[.92,1.02,1.1]});if(u.add(d),e==="w2")u.add($e(.05,l,0,.17,-.06,{s:[1.1,.9,1.1]}),...[-1,1].map(f=>Ot(ot(f*.084,.05,-.01),ot(f*.088,-.05,-.005),.014,l,.005)));else for(let f of[-1,1])u.add($e(.015,c,f*.088,.035,-.05),Ot(ot(f*.094,.03,-.055),ot(f*.11,-.07,-.045),.022,l,.021),Ot(ot(f*.11,-.07,-.045),ot(f*.104,-.125,-.035),.02,l,.005));a.on("head",u),i.suit=null,i.wear=()=>a.put();return}if(!s&&n!=="stick"&&n!=="block"&&n!=="animal"&&n!=="anime")return;let r=new Fc(i);s&&s.suit?Dc[s.suit](r,e,n):s?Dc.beast(r,e,n,s.kind,s.cloth):n==="animal"?Dc.beast(r,e,n,...o_[e]):Dc[n](r,e),i.suit=r,i.wear=()=>r.put()};var MON=(i,dead)=>{const s=i.A.H/1.75,skin=It(dead?"#8f9a92":"#141011",.6),dark=It("#050304",.9),bone=It("#b8ad94",.55),gum=It("#3a0306",.4),lit=It("#ff1010",.3);lit.emissive.set("#ff0000");const limb=(b,a,c,r1,r2,m=skin)=>i.on(b,Ot(a,c,r1*s,m,r2*s)),ball=(b,p,r,m,sc)=>i.on(b,$e(r*s,m,p.x,p.y,p.z,sc?{s:sc}:{})),spike=(b,p,r,h,rx,rz=0,m=bone)=>i.on(b,Ue(new wt(r*s,h*s,7),m,p.x,p.y,p.z,{r:[rx,0,rz]})),V=(p,x,y,z)=>p.clone().add(A(x*s,y*s,z*s));for(const g of[".L",".R"]){const d=g===".L"?1:-1,a=i.j("uparm"+g),b=i.j("lowerarm01"+g),h=i.j("hand"+g);limb("uparm"+g,a,b,.038,.022);ball("lowerarm01"+g,b,.036,skin);limb("lowerarm01"+g,b,h,.024,.03);ball("hand"+g,h,.045,skin);const dir=h.clone().sub(b).normalize();for(let k=-2;k<=2;k++){const m=V(h.clone().addScaledVector(dir,.15*s),k*.028,0,.02),t=m.clone().addScaledVector(dir,(.2-Math.abs(k)*.025)*s);t.z+=.06*s;limb("hand"+g,h,m,.014,.008);limb("hand"+g,m,t,.009,.001,bone)}const th=i.j("thigh"+g),sh=i.j("shin"+g),f=i.j("foot"+g);limb("thigh"+g,th,sh,.055,.028);ball("shin"+g,sh,.043,skin);limb("shin"+g,sh,f,.03,.022);for(let k=-1;k<=1;k++)limb("foot"+g,f,A(f.x+k*.07*s,.012,f.z+.27*s),.022,.002)}const r=i.j("root"),sh=i.j("uparm.L").y,mid=r.y+(sh-r.y)*.55;limb("spine03",r,A(0,sh,-.06*s),.05,.06);ball("spine01",A(0,sh-.09*s,-.02*s),.15,dark,[1.05,1.15,.7]);ball("spine03",A(0,r.y,0),.09,skin,[1.3,.8,.8]);for(let k=0;k<5;k++)for(const d of[-1,1])limb("spine01",A(0,sh-(.04+k*.055)*s,-.1*s),A(d*(.17-k*.018)*s,sh-(.09+k*.06)*s,.09*s),.014,.006,bone);for(let k=0;k<6;k++)spike(k<3?"spine01":"spine03",A(0,sh-k*.085*s,-.17*s),.025,.17,-1.2);const h=i.j("head"),c=V(h,0,.09,.02);limb("head",V(h,0,-.12,-.03),h,.03,.035);ball("head",c,.14,skin,[.9,1.25,.95]);ball("head",V(c,0,.025,.055),.11,bone,[.95,1,.8]);for(const d of[-1,1]){const eye=V(c,d*.048,.04,.135);ball("head",eye,d>0?.038:.047,dark,[1,1.2,.5]);ball("head",V(eye,0,0,.022),d>0?.009:.014,lit);spike("head",V(c,d*.11,.19,-.02),.028,.2,0,-d*.55,dark)}ball("head",V(c,0,-.11,.085),.082,gum,[1,1.15,.6]);for(let k=-4;k<=4;k++){const x=k*.016,l=(k&1?.04:.065);spike("head",V(c,x,-.045-l/2,.14-Math.abs(k)*.006),.008,l,Math.PI);spike("head",V(c,x,-.18+l/2+Math.abs(k)*.006,.13-Math.abs(k)*.006),.008,l,0)}for(let k=-2;k<=2;k++)limb("head",V(c,k*.026,-.17,.12),V(c,k*.03,-.25-(k&1)*.07,.11),.006,.002,gum);if(dead){const hair=It("#060406",.9),dress=It("#4a2f3a",.9);ball("head",V(c,0,.07,-.045),.155,hair,[1.05,1.15,.9]);for(let k=-7;k<=7;k++){const a=k*.34,x=Math.sin(a)*.145,z=Math.cos(a)*.11-.02;if(Math.abs(k)<2)continue;limb("head",V(c,x*.8,.12,z*.6),V(c,x*1.25,-.34-(k&1)*.14,z),.024,.004,hair)}i.on("root",Ue(new wt(.3*s,.85*s,9),dress,0,r.y-.22*s,0,{}));ball("spine01",A(0,sh-.12*s,.01*s),.17,dress,[1,1.2,.75])}else for(const g of[".L",".R"]){const b=i.j("lowerarm01"+g);for(let k=0;k<3;k++)spike("lowerarm01"+g,V(b,0,-k*.05,-.05),.016,.14,-1.9)}};Dc.monster1=i=>MON(i,0),Dc.monster2=i=>MON(i,1);var A=(i=0,e=0,t=0)=>new U(i,e,t),Xt=(i,e,t,n)=>new Sn().setFromAxisAngle(A(i,e,t),n),Se=Math.PI,hi=(i,e=0,t=1)=>i<e?e:i>t?t:i,ve=(i,e=0,t=1)=>(i=hi((i-e)/(t-e)),i*i*(3-2*i)),Zt=(i,e,t)=>i+(e-i)*t,Ve=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)},{M:He,box:We,cyl:yt,lathe:$s,mt:ce,surf:Gt,steel:In,glass:Cd,text:Js}=bc,an,Fd,Id,vs={};var go,l_="";var Pd=class{constructor(){let e="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",t=new on;t.setAttribute("position",new mn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new ln(t),this.m.frustumCulled=!1,this.s=new Ps,this.s.add(this.m),this.c=new Os(-1,1,1,-1,0,1);let n=(r,a)=>new qn({uniforms:a,vertexShader:e,fragmentShader:"varying vec2 u;"+r,depthTest:!1,depthWrite:!1}),s=r=>({value:r});this.ao=n("uniform sampler2D d;uniform vec2 px,nf;uniform float asp,tf;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}vec3 Pp(vec2 p){float z=Z(p);return vec3((p*2.-1.)*vec2(asp,1.)*tf*z,-z);}void main(){vec3 p=Pp(u);if(-p.z>nf.y*.5){gl_FragColor=vec4(1.);return;}vec3 r=Pp(u+vec2(px.x,0.))-p,l=p-Pp(u-vec2(px.x,0.)),t=Pp(u+vec2(0.,px.y))-p,b=p-Pp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float an=a+float(i)*2.39996;float R=(i<7?.09:.38)*sqrt(f);vec2 q=u+vec2(cos(an),sin(an)*asp)*R/(tf*asp*2.*-p.z);vec3 w=Pp(q)-p;float L=length(w);o+=max(0.,dot(n,w/(L+1e-4))-.12)*smoothstep(.55,.0,L);}float k=clamp(1.-o/14.*1.7,0.,1.);gl_FragColor=vec4(k,-p.z*.02,0.,1.);}",{d:s(null),px:s(new de),nf:s(new de),asp:s(1),tf:s(1)}),this.bl=n("uniform sampler2D m;uniform vec2 px;void main(){vec4 c=texture2D(m,u);float s=0.,w=0.;for(int i=-3;i<4;i++){vec4 q=texture2D(m,u+px*float(i));float k=exp(-float(i*i)*.16)*step(abs(q.y-c.y),.012+c.y*.05);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-3),c.y,0.,1.);}",{m:s(null),px:s(new de)}),this.dn=n("uniform sampler2D m;uniform vec2 px;uniform float th;void main(){vec3 c=(texture2D(m,u+px*vec2(-1,-1)).rgb+texture2D(m,u+px*vec2(1,-1)).rgb+texture2D(m,u+px*vec2(-1,1)).rgb+texture2D(m,u+px*vec2(1,1)).rgb)*.25;c=min(c,vec3(8.));float l=max(c.r,max(c.g,c.b));if(th>0.)c*=max(0.,l-th)/max(l,1e-3);gl_FragColor=vec4(c,1.);}",{m:s(null),px:s(new de),th:s(0)}),this.up=n("uniform sampler2D m,b;uniform vec2 px;void main(){vec3 c=texture2D(m,u).rgb*2.;for(int i=0;i<4;i++){float s=i<2?1.:-1.;c+=texture2D(m,u+px*((i&1)==0?vec2(s,0.):vec2(0.,s))).rgb;c+=texture2D(m,u+px*vec2((i&1)==0?1.:-1.,s)).rgb*.5;}gl_FragColor=vec4(texture2D(b,u).rgb+c/8.,1.);}",{m:s(null),b:s(null),px:s(new de)}),this.df=n("uniform sampler2D m,d;uniform vec2 px,nf;uniform float fo,ap,asp;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}float K(float z){return clamp((abs(z-fo)-fo*.13)/z*ap,0.,1.);}void main(){float z=Z(u),c=K(z);vec3 s=texture2D(m,u).rgb;float w=1.;float a0=0.;for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),a=a0+float(i)*2.39996;vec2 q=u+vec2(cos(a),sin(a)*asp)*r*.0085;float zz=Z(q),k=K(zz);float e=zz>z?min(k,c):k;e=smoothstep(r-.25,r+.1,e);vec3 t=min(texture2D(m,q).rgb,vec3(1.8));s+=t*e;w+=e;}gl_FragColor=vec4(s/w,1.);}",{m:s(null),d:s(null),px:s(new de),nf:s(new de),fo:s(3),ap:s(.9),asp:s(1)}),this.fn=n("uniform sampler2D m,b,a;uniform vec2 px;uniform float t,ex,warm,sat,gl;vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(m,u).rgb;vec3 e=texture2D(m,u+vec2(px.x,0.)).rgb+texture2D(m,u-vec2(px.x,0.)).rgb+texture2D(m,u+vec2(0.,px.y)).rgb+texture2D(m,u-vec2(0.,px.y)).rgb;c=max(vec3(0.),c+(c-e*.25)*.22);c*=mix(vec3(.62,.6,.6)*texture2D(a,u).x+vec3(.38,.4,.4)*pow(texture2D(a,u).x,2.),vec3(1.),0.);c+=texture2D(b,u).rgb*gl;c=aces(c*ex*1.72);c=mix(c,c*c*(3.-2.*c),.26);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),vec3(1.035,1.,.95),warm);vec2 q=u-.5;c*=1.-dot(q,q)*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}",{m:s(null),b:s(null),a:s(null),px:s(new de),t:s(0),ex:s(1),warm:s(1),sat:s(1.12),gl:s(.17)}),this.st=n(`uniform sampler2D m,d;uniform vec2 px,nf;uniform float md;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}float H(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float Y(vec3 c){return dot(c,vec3(.3,.59,.11));}
   uniform float bk;vec3 K(vec2 p,float r){vec3 b=vec3(0.);float bv=1e9;for(int q=0;q<4;q++){vec2 s=vec2((q&1)==0?-1.:1.,q<2?-1.:1.);vec3 a=vec3(0.);float v=0.,w=0.;for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec3 c=texture2D(m,p+s*vec2(float(i),float(j))*px*r).rgb;a+=c;float l=Y(c);v+=l*l;w+=l;}a/=9.;w/=9.;v=v/9.-w*w;if(v<bv){bv=v;b=a;}}return b;}
   void main(){vec2 P=gl_FragCoord.xy,p=u;float k=max(1.,.0014/px.y);if(bk>.5){gl_FragColor=vec4(K(u,1.7*k),1.);return;}if(md<1.5)p+=(vec2(N(P*.02/k),N(P*.02/k+40.))-.5)*px*3.*k;vec2 e=px*k;float z=Z(p),zz=abs(Z(p+vec2(e.x,0.))+Z(p-vec2(e.x,0.))-2.*z)+abs(Z(p+vec2(0.,e.y))+Z(p-vec2(0.,e.y))-2.*z);float ed=z>nf.y*.45?0.:smoothstep(.02,.075,zz/z);float gx=Y(texture2D(m,p+vec2(e.x,0.)).rgb)-Y(texture2D(m,p-vec2(e.x,0.)).rgb),gy=Y(texture2D(m,p+vec2(0.,e.y)).rgb)-Y(texture2D(m,p-vec2(0.,e.y)).rgb);float ce=length(vec2(gx,gy));vec3 c;
   if(md<1.5){c=texture2D(m,p).rgb;float l=Y(c);c=mix(vec3(l),c,1.25);c=mix(c,vec3(1.,.985,.95),.2);float g=N(P*.9/k)*.5+N(P*.33/k)*.5;c*=.93+.13*g;float ht=smoothstep(.42,.12,l)*step(.55,fract((P.x+P.y*.8+3.*N(P*.05/k))/(6.*k)));c*=1.-.15*ht;float ln=max(ed,smoothstep(.07,.26,ce))*(.55+.5*N(P*.16/k));c=mix(c,vec3(.16,.14,.17),clamp(ln,0.,1.)*.88);}
   else if(md<2.5){c=texture2D(m,p).rgb;float l=Y(c),q=(floor(l*5.)+smoothstep(.35,.65,fract(l*5.)))/5.;c*=mix(1.,(q+.03)/(l+.03),.75);l=Y(c);c=clamp(mix(vec3(l),c,1.3)*1.1+.015,0.,1.);c=mix(c,vec3(.1,.07,.13),max(ed*.85,smoothstep(.24,.5,ce)*.35));}
   else{c=texture2D(m,u).rgb;c=mix(c,vec3(.12,.12,.15),max(ed*.75,smoothstep(.1,.3,ce)*.45));}
   gl_FragColor=vec4(c,1.);}`,{m:s(null),d:s(null),px:s(new de),nf:s(new de),md:s(1),bk:s(0)})}plate(e,t,n,s,r=0){let a=new kn(n,s,{type:ei,samples:4,depthTexture:new yi(n,s,si)});if(an.setRenderTarget(a),an.clear(),an.render(e,t),r===1||r===2){let o=new kn(n,s,{type:ei,depthBuffer:!1}),l=this.st.uniforms;l.m.value=a.texture,l.px.value.set(1/n,1/s),l.bk.value=1,this.go(this.st,o),l.bk.value=0,a.paint=o}return a}lay(e,t,n,s=0){let r=this.pl??=new qn({uniforms:{m:{value:null},d:{value:null},x:{value:0},k:{value:1},s:{value:0},g:{value:new de(1,1)}},vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D m,d;uniform float x,k,s;uniform vec2 g;void main(){vec2 q=vec2(x+u.x*k,u.y);vec3 c;if(s>3.5){vec2 h=(floor(q*g)+.5)/g;vec2 f=.25/g;c=(texture2D(m,h+f).rgb+texture2D(m,h-f).rgb+texture2D(m,h+vec2(f.x,-f.y)).rgb+texture2D(m,h+vec2(-f.x,f.y)).rgb)*.25;float l=pow(max(dot(c,vec3(.3,.59,.11)),1e-4),.45),q=(floor(l*11.)+.5)/11.;c*=pow(q/l,2.2);}else{c=texture2D(m,q).rgb;if(s>2.5){float l=dot(c,vec3(.3,.59,.11));c=mix(mix(vec3(l),c,.7),vec3(1.05,1.03,.98),.6);}}gl_FragColor=vec4(c,1.);gl_FragDepth=texture2D(d,q).r;}",depthFunc:_r,depthTest:!0,depthWrite:!0});r.uniforms.m.value=(e.paint||e).texture,r.uniforms.d.value=e.depthTexture,r.uniforms.x.value=t,r.uniforms.k.value=n,r.uniforms.s.value=s,r.uniforms.g.value.set(Math.round(150*e.width/e.height),150),this.m.material=r,an.render(this.s,this.c)}size(e,t){if(this.w===e&&this.h===t)return;this.w=e,this.h=t,(this.r||[]).forEach(r=>r.dispose());let n=(r,a,o)=>new kn(Math.max(2,r|0),Math.max(2,a|0),{type:ei,depthBuffer:!1,...o}),s=new yi(e,t,si);this.A=n(e,t,{depthBuffer:!0,samples:4,depthTexture:s}),this.D=n(e,t),this.O=n(e*.6,t*.6),this.P=n(e*.6,t*.6),this.L=[1,2,3,4,5].map(r=>n(e>>r,t>>r)),this.U=[1,2,3,4].map(r=>n(e>>r,t>>r)),this.S=n(e,t,{type:Yn}),this.r=[this.S,this.A,this.D,this.O,this.P,...this.L,...this.U]}go(e,t){this.m.material=e,an.setRenderTarget(t),an.render(this.s,this.c)}render(e,t,n,s,r){this.size(n,s),an.setRenderTarget(this.A),an.clear(),r.pl?(an.autoClear=!1,this.lay(r.pl,r.px,r.pk,r.sty),an.render(e,t),an.autoClear=!0):an.render(e,t);let a=n/s,o=Math.tan(t.fov*Se/360),l=this.A.depthTexture,c=this.ao.uniforms;c.d.value=l,c.px.value.set(1/n,1/s),c.nf.value.set(t.near,t.far),c.asp.value=a,c.tf.value=o,this.go(this.ao,this.O),c=this.bl.uniforms,c.m.value=this.O.texture,c.px.value.set(1/this.O.width,0),this.go(this.bl,this.P),c.m.value=this.P.texture,c.px.value.set(0,1/this.O.height),this.go(this.bl,this.O);let h=this.A;r.ap>0&&(c=this.df.uniforms,c.m.value=h.texture,c.d.value=l,c.nf.value.set(t.near,t.far),c.fo.value=r.focus,c.ap.value=r.ap,c.asp.value=a,this.go(this.df,this.D),h=this.D);let u=h;this.L.forEach((f,p)=>{c=this.dn.uniforms,c.m.value=u.texture,c.px.value.set(.75/u.width,.75/u.height),c.th.value=p?0:1.05,this.go(this.dn,f),u=f});for(let f=3;f>=0;f--)c=this.up.uniforms,c.m.value=u.texture,c.b.value=this.L[f].texture,c.px.value.set(1/u.width,1/u.height),this.go(this.up,this.U[f]),u=this.U[f];c=this.fn.uniforms,c.m.value=h.texture,c.b.value=u.texture,c.a.value=this.O.texture,c.px.value.set(1/n,1/s),c.t.value=r.t,c.ex.value=r.ex,c.warm.value=r.warm,c.sat.value=r.sat;let d=r.sty>0&&r.sty<4;this.go(this.fn,d?this.S:null),d&&(c=this.st.uniforms,c.m.value=this.S.texture,c.d.value=l,c.px.value.set(1/n,1/s),c.nf.value.set(t.near,t.far),c.md.value=r.sty,this.go(this.st,null))}},Jr={},Zs=(i,e,t,n,s)=>{let r=Jr[i];if(!r)return!1;let a=hi(t*30,0,r.f.length-1.001),o=Math.floor(a),l=a-o,c=r.f[o],h=r.f[o+1],u=e*7;return n.set(Zt(c[u],h[u],l),Zt(c[u+1],h[u+1],l),Zt(c[u+2],h[u+2],l)),s&&(s.set(c[u+3],c[u+4],c[u+5],c[u+6]),s.slerp(c_.set(h[u+3],h[u+4],h[u+5],h[u+6]).normalize(),l)),!0},c_=new Sn;async function h_(i,e=()=>{},t=null){if(l_=i,!Id){an=new gc({antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),an.autoClear=!0,an.shadowMap.enabled=!0,an.shadowMap.type=ks,an.toneMapping=vi,an.outputColorSpace=Is,an.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),Ks.lost=!0}),Fd=new Pd;let n=async c=>{let h=await fetch(i+c);if(!h.ok)throw Error(c+" "+h.status);return h.arrayBuffer()};Ks.get=n;let[s,r]=await Promise.all([n("act-rig.json"),n("act-moves.bin")]);try{Jr=JSON.parse(new TextDecoder().decode(await n("act-phys.json")))}catch{Jr={}}Id=JSON.parse(new TextDecoder().decode(s));let a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));for(let c in o){let h=o[c],u=4+a+h.o,d=new Int16Array(r,u,h.n*92),f=new Int16Array(r,u+h.n*184,h.n*3);vs[c]=new Rc(h.n,Float32Array.from(d,p=>p/32767),Float32Array.from(f,p=>p/8e3)),vs[c].sp=h.sp||0}let l={};go=(c,h)=>l[c]??=(()=>{let u=new On;return h&&(u.colorSpace=vn),u.anisotropy=8,u.wrapS=u.wrapT=ds,go.wait.push(n("act-"+c).then(d=>createImageBitmap(new Blob([d]),{imageOrientation:"flipY"})).then(d=>{u.image=d,u.flipY=!1,u.needsUpdate=!0})),u})(),go.wait=[]}return Ks}var d_={w1:"#c8594a",w2:"#3f7f86",w4:"#8a6d92",m1:"#3c6e9e",m2:"#c98a35",k1:"#e07b8f",k2:"#5b9a55"},u_={w1:"#dccbbd",m1:"#d2bfb0",w4:"#e2d3c6",m4:"#dccdc0",k1:"#e0d0c2",k2:"#d6c5b6"},f_={w1:"#3a2417",w2:"#5a3a22",m1:"#231812",k1:"#2c1c13",k2:"#1c1410",w4:"#8d8780",m4:"#77716b"},p_={},kc={},Zr=(i,e,t=0)=>i+"|"+JSON.stringify(e||{})+"|"+t,Ap=async(i,e,t=0)=>{let n=Zr(i,e,t);if(kc[n])return kc[n];let s=e;s={cloth:d_[i],skin:u_[i],hair:f_[i],dark:i==="m2"||i==="w3",...Object.fromEntries(Object.entries(s||{}).filter(c=>c[1]))};let r=fp(i),a=e||{};s.bare=pp(i,a),s.headless=a.style==="anime"&&!fo[i];let o=await(p_[r]??=Ks.get("act-"+r+".bin")),l=new Cc(o,Id,go,s);return mp(l,i,a),await Promise.all(go.wait),kc[n]=l},qr=Wr(),gp=Wr(),js=Wr();function m_(i,e,t={}){let n=vs[i];if(n.sp)return n.at(e*(t.rate||1),qr,!0);let s=t.once?0:.55,r=n.len-s;if(t.once)return n.at(e,qr);let a=(e%r+r)%r;return n.at(a,qr),a<s&&e>=r&&(n.at(r+a,gp),Pc(gp,qr,ve(a/s),qr)),qr}var Rp=["LUpLeg","LLeg","LFoot","LToeBase","RUpLeg","RLeg","RFoot","RToeBase"].map(i=>ci[i]);function g_(i,e,t=1){vs.idle.at(4+Math.sin(e*.25)*1.5,js);for(let n of Rp)i.q[n].slerp(js.q[n],t);i.p.lerp(js.p,t)}function x_(i,e,t,n={}){let s=n.y??0;for(let[r,a]of[["L",1],["R",-1]])i.q[ci[r+"UpLeg"]].copy(Xt(0,1,0,a*(n.w??.13))).multiply(Xt(1,0,0,-(n.u??1.42))),i.q[ci[r+"Leg"]].copy(Xt(1,0,0,n.s??-.06)),i.q[ci[r+"Foot"]].copy(Xt(0,1,0,a*.15)),i.q[ci[r+"ToeBase"]].copy(Xt(0,1,0,a*.15));i.q[ci.Hips].slerp(new Sn,.75),i.p.set(0,(e+.085)/t,0)}var Dd;function Ld(i,e,t,n,s=1){Dd??=Js(64,64,a=>{let o=a.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,255,.9)"),o.addColorStop(.5,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,64,64)});let r=[];for(let a=0;a<e;a++){let o=new Ta(new Tr({map:Dd,color:t,transparent:!0,opacity:0,depthWrite:!1}));o.scale.setScalar(n),i.add(o),r.push(o)}return r}var Nd=(i,e,t=12,n=1)=>{let s=Ld(i,t,"#ffffff",.1);return r=>s.forEach((a,o)=>{let l=(r*.42+o/t)%1,c=Ve(o)*6.3;a.position.copy(e).add(A(Math.cos(c)*.07+Math.sin(r*1.3+o)*.025*l*2,l*.5,Math.sin(c)*.05+Math.cos(r+o*2)*.02)),a.scale.setScalar(.06+l*.2),a.material.opacity=.075*n*Math.sin(l*Se)})};function xp(i,e,t,n,s){let r=[],a=[].concat(e),o=s==="rice"?new Qn(.0045,.011,3,6):s==="slice"?xn(.034,.012,.026,.004,1):new Us(.017,1),l=s==="rice"?900:s==="liquid"?22:110,c=new bn(o,new Dt({roughness:.42}),l),h=new Ae;for(let f=0;f<l;f++)h.set(a[Math.floor(Ve(f*3.1)*a.length)]).offsetHSL(0,0,(Ve(f)-.5)*.1),c.setColorAt(f,h);c.castShadow=c.receiveShadow=!0,i.add(c);let u=new Ut,d=s==="liquid"?He(new wn(t,40).rotateX(-Se/2),ce(a[0],.4),0,n,0):null;return d&&i.add(d),(f,p,_)=>{for(let m=0;m<l;m++){let g=Ve(m)*6.283,v=Math.sqrt(Ve(m*1.7))*t*.93,x=p*f*(1.15-.6*v/t)*.9,y=g+x,S=Math.cos(y)*v,b=Math.sin(y)*v,M=.008+Ve(m*2.3)*n*(1-.55*(v/t)*(v/t));if(_){let w=Math.hypot(S-_.x,b-_.z);M+=Math.max(0,.055-w)*.45*p}s==="liquid"&&(M=n+.001),u.position.set(S,M,b),u.rotation.set(Ve(m*4)*6+x*1.5,Ve(m*5)*6,Ve(m*6)*6+x),u.updateMatrix(),c.setMatrixAt(m,u.matrix)}c.instanceMatrix.needsUpdate=!0}}var _p=[[/rice|biryani|khichuri|pulao/,["#f2e6bf","#eadba6","#f5efdb","#e39a3b","#5b8f3a"],"rice"],[/curry|chicken|meat|beef|mutton|fish/,["#a4511c","#b9642a","#8a3f16","#c98a3c"],"slice"],[/soup|dal|lentil|tea|milk|stew/,["#d99a35","#e3b04e"],"liquid"],[/pasta|noodle|spaghetti/,["#efd48a","#e7c36e","#c33c22"],"slice"],[/egg|omelet/,["#f4cf4d","#f8e08a","#fff6dd"],"slice"],[/./,["#c8452c","#e08a2c","#5f9440","#efe1b6","#7e4a86"],"slice"]],__=()=>{let i=new K,e=ce("#1b1c1f",.35,.5);return i.add($s([[.001,0],[.125,0],[.15,.045],[.155,.047],[.13,.003],[.128,.008],[.001,.008]],e,0,0,0),We(.03,.016,.2,ce("#23201d",.6),0,.05,-.245,{b:.007,r:[-.08,0,0]})),i},y_=()=>{let i=new K;i.add($s([[.001,0],[.13,0],[.138,.01],[.138,.13],[.144,.133],[.132,.133],[.131,.01],[.001,.008]],In(),0,0,0));for(let e of[-1,1])i.add(He(new jt(.03,.007,8,16),ce("#26262a",.5),e*.155,.105,0,{r:[Se/2,0,0]}));return i},yp=(i=.12,e="#f1ede4")=>$s([[.001,0],[i*.45,0],[i*.8,i*.32],[i,i*.72],[i*.965,i*.72],[i*.76,i*.35],[i*.4,.012],[.001,.01]],ce(e,.3),0,0,0),Sd=(i=.034,e=.115)=>{let t=new K;t.add($s([[.001,0],[i*.82,0],[i,e],[i*.94,e],[i*.78,.009],[.001,.009]],Cd(),0,0,0)),t.children[0].castShadow=!1;let n=He(new ft(i*.9,i*.78,1,28),new ii({color:"#bfe3f2",roughness:.02,transparent:!0,opacity:.55,envMapIntensity:2}),0,0,0,{c:!1});return t.add(n),t.fill=s=>{n.visible=s>.02,n.scale.y=Math.max(.001,(e-.02)*s),n.position.y=.01+(e-.02)*s/2},t.fill(.85),t},wd=(i=1)=>{let e=new K,t=i?Gt("plank",1):In();return e.add(yt(.005,.007,.24,t,0,.06,0,{n:10}),He(new Le(.024,16,10),t,0,-.07,0,{s:[1,1.35,.35]})),e},v_=()=>{let i=new K,e=new Ln;return e.moveTo(0,0),e.lineTo(.185,0),e.quadraticCurveTo(.16,.04,0,.045),i.add(He(new Tn(e,{depth:.0022,bevelEnabled:!1}),ce("#dfe3e6",.16,1),0,0,0),We(.115,.026,.018,ce("#2a211b",.5),-.055,.03,0,{b:.008})),i};var Wi={...(()=>{const H=(B,s,f,u,x)=>B.hand(s,po(B,f,u,x),1),V=B=>B.wp[B.ix.head];const tilt=(B,a,dy)=>{const p=V(B).clone();p.y*=.5;const q=B.wr[0].clone().set(Math.sin(a/2),0,0,Math.cos(a/2));for(let j=0;j<B.wp.length;j++){if(!B.wp[j])continue;B.wp[j].sub(p).applyQuaternion(q).add(p);B.wp[j].y+=dy;B.wr[j].premultiply(q)}};const box=(g,w,h,d,c,x,y,z)=>g.add(We(w,h,d,ce(c,.6),x,y,z,{b:.01}));const dot=(g,r,c)=>{const m=He(new Le(r,10,8),ce(c,.3),0,0,0);g.add(m);return m};const act=(o,arms,build)=>({clip:"idle",set:"room",legs:1,cam:[3.6,1.35,-.5,.35,.98],...o,build(g,env,t){const up=build&&build(g);return{ik(B,s){arms&&arms(B,s);up&&up(B,s)}}}});const eyes=g=>{const a=dot(g,.019,"#000000"),b=dot(g,.019,"#000000");return B=>{a.position.copy(po(B,.088,.035,.032));b.position.copy(po(B,.088,.035,-.032))}};return{clothes:act({set:"mall",legs:1},(B,s)=>{H(B,"R",.03,-.72,-.27);H(B,"L",.4,-.22+.05*Math.sin(s*2),.34)},g=>{const C=["#e76f51","#2a9d8f","#e9c46a","#6a4c93","#3a86ff","#ff70a6"];for(const x of[-1.25,1.25]){box(g,.9,.04,.04,"#555b66",x,1.55,-.1);for(const d of[-.43,.43])box(g,.04,1.55,.04,"#555b66",x+d,.78,-.1);C.forEach((c,n)=>{box(g,.11,.55,.34,c,x-.34+n*.135,1.2,-.1);box(g,.02,.08,.02,"#333333",x-.34+n*.135,1.51,-.1)})}box(g,.9,.5,.45,"#8b6b4a",1.15,.25,.65);C.slice(0,3).forEach((c,n)=>box(g,.55,.07,.34,c,1.15,.54+n*.075,.65));const bag=new K;g.add(bag);box(bag,.3,.3,.14,"#f4a3c0",0,-.22,0);for(const d of[-.07,.07])box(bag,.015,.16,.015,"#8a2d52",d,0,0);box(bag,.15,.015,.015,"#8a2d52",0,.08,0);return B=>bag.position.copy(po(B,.05,-.78,-.29))}),cake:act({},(B,s)=>{H(B,"R",.4,-.42+.07*Math.sin(s*3),-.02);H(B,"L",.36,-.46,.2)},g=>{box(g,.9,.06,.5,"#8b5a2b",0,.86,.52);for(const x of[-.4,.4])box(g,.06,.86,.06,"#8b5a2b",x,.43,.52);box(g,.36,.13,.3,"#f3a6c0",0,.955,.45);box(g,.37,.04,.31,"#ffffff",0,1.04,.45);box(g,.02,.08,.02,"#ffd54a",.1,1.1,.45);const k=new K;g.add(k);box(k,.025,.05,.24,"#d8dde2",0,0,.08);box(k,.035,.06,.1,"#3a2418",0,0,-.08);return B=>k.position.copy(po(B,.4,-.45,-.02))}),drive:act({seat:1,set:"street",legs:.4,cam:[5.4,1.35,1.05,.22,.75]},(B,s)=>{const k=.03*Math.sin(s*2);H(B,"L",.38,-.4+k,.13);H(B,"R",.38,-.4-k,-.13)},g=>{const c="#c0392b",d="#16181d",gl="#8fc3e8";box(g,1.3,.5,2.5,c,0,.52,.25);box(g,1.24,.28,.8,c,0,.86,1.05);box(g,1.24,.3,.4,c,0,.86,-.8);for(const x of[-.63,.63]){box(g,.05,.62,.06,c,x,1.3,.62);box(g,.05,.62,.06,c,x,1.3,-.55);box(g,.07,.1,1.5,c,x,.8,.05);for(const z of[-.6,1.12])for(const[r,col,o]of[[.34,d,0],[.15,"#cfd4da",.04]]){const w=He(new Le(r,24,16),ce(col,.5),x*(1.08+o*2),.34,z);w.scale.set(.3,1,1);g.add(w)}box(g,.05,.14,.14,"#ffe9a0",x*.7,.62,1.5)}box(g,1.34,.07,1.3,c,0,1.63,.03);box(g,1.18,.1,.03,gl,0,1.55,.63);box(g,.34,.05,.04,d,0,1.14,.5);box(g,.34,.05,.04,d,0,.9,.5);box(g,.05,.26,.04,d,.17,1.02,.5);box(g,.05,.26,.04,d,-.17,1.02,.5)}),crawl:act({},(B,s)=>{const k=Math.sin(s*6);H(B,"L",.25+.2*k,-.6,.18);H(B,"R",.25-.2*k,-.6,-.18);tilt(B,1.35,-.35)}),swim:act({set:"beach",legs:0},(B,s)=>{for(const[n,d,p]of[["L",1,0],["R",-1,3.14]]){const a=s*4+p;H(B,n,.45*Math.sin(a),.1+.55*Math.cos(a),.22*d)}tilt(B,1.4,-.2)},g=>box(g,5,.02,5,"#2a86d0",0,.72,0)),float:act({shut:0},(B,s)=>{H(B,"L",.1,-.45,.7);H(B,"R",.1,-.45,-.7);tilt(B,-.25,.55+.1*Math.sin(s*2))},g=>eyes(g)),blackeyes:act({},null,g=>eyes(g)),evil:act({smile:1,mouth:s=>.6+.4*Math.abs(Math.sin(s*15))},(B,s)=>{const k=.1*Math.abs(Math.sin(s*15));H(B,"L",.25,.05+k,.65);H(B,"R",.25,.05+k,-.65);tilt(B,-.2-k,0)},g=>eyes(g)),scared:act({sad:1},(B,s)=>{const k=.015*Math.sin(s*35);H(B,"L",.22,-.1+k,.13);H(B,"R",.22,-.1-k,-.13)}),lookback:act({},(B,s)=>{const a=2.3*Math.max(0,Math.sin(s*1.6)),i=B.ix.head,q=B.wr[0].clone().set(0,Math.sin(a/2),0,Math.cos(a/2)),p=B.wp[i];for(let j=0;j<B.wp.length;j++)if(j!==i&&B.wp[j]&&B.par[j]===i){B.wp[j].sub(p).applyQuaternion(q).add(p);B.wr[j].premultiply(q)}B.wr[i].premultiply(q)}),carryclothes:act({clip:"walk"},B=>{H(B,"L",.36,-.45,.2);H(B,"R",.36,-.45,-.2)},g=>{const c=new K;g.add(c);["#3b82f6","#f59e0b","#ec4899"].forEach((k,n)=>box(c,.42,.07,.28,k,0,n*.075,0));return B=>c.position.copy(po(B,.4,-.45,0))}),carrybag:act({clip:"walk"},B=>{H(B,"L",.3,-.48,.16);H(B,"R",.3,-.48,-.16)},g=>{const c=new K;g.add(c);box(c,.3,.34,.2,"#c8a064",0,0,0);box(c,.06,.2,.06,"#2f9e44",-.07,.23,0);box(c,.1,.14,.1,"#d9822b",.07,.2,0);return B=>c.position.copy(po(B,.34,-.4,0))}),hug:act({smile:.8,shut:.7},B=>{H(B,"L",.4,-.3,-.06);H(B,"R",.36,-.36,.06)}),sweat:act({sad:1},(B,s)=>{H(B,"R",.14,.09,-.05+.07*Math.sin(s*3))},g=>{const d=[0,1,2].map(()=>dot(g,.014,"#6cc8ff"));return(B,s)=>d.forEach((m,n)=>m.position.copy(po(B,.1,.09-((s*.5+n/3)%1)*.2,(n-1)*.075)))})}})(),shop:{clip:"idle",set:"shop",legs:1,cam:[2.55,1.5,-.42,.34,1.1],aim:"chest",smile:.9,build:cp},stand:{clip:"idle",cam:[2.9,1.35,-.35,.35,1.02]},talk:{clip:"explain",legs:1,calm:.42,cam:[2.35,1.5,-.3,.3,1.25],gaze:"cam",talk:1},listen:{clip:"idle",nod:1},cook:{clip:"stir",set:"kitchen",legs:1,cam:[2.15,1.72,-.55,.5,1.1],aim:"hands",build(i,e,t){let n=/soup|dal|lentil|tea|stew|boil|milk/.test(t.obj)?y_():__(),s=/soup|dal|lentil|tea|stew|boil|milk/.test(t.obj),r=_p.find(d=>d[0].test(t.obj||"veg")),a=e.hob.clone();n.position.copy(a),s||(n.rotation.y=-.72),i.add(n),n.updateMatrixWorld(!0);let o=new K;o.position.copy(a),o.position.y+=s?.075:.006,i.add(o);let l=xp(o,r[1],s?.125:.122,s?.03:.034,r[2]),c=wd(1);c.scale.setScalar(1.25),i.add(c);let h=Nd(i,a.clone().add(A(0,.08,0)),14,1.1),u=[];for(let d=0;d<14;d++){let f=d/14*6.283,p=He(new wt(.007,.026,8),new Pt({color:new Ae(.35,.75,3),transparent:!0,opacity:.75}),a.x+Math.cos(f)*.066,a.y-.006,a.z+Math.sin(f)*.066,{c:!1,v:!1});i.add(p),u.push(p)}return{ik(d,f){let p=ve(Math.sin(f*.55),.86,1)*.11,_=f*2.55+.5*Math.sin(f*.7),m=(s?.05:.066)*(1-.25*Math.sin(f*.9)),g=Math.cos(_)*m,v=Math.sin(_)*m*.85,x=A(a.x+g,a.y+(s?.09:.022)+p+.012*Math.max(0,Math.sin(_*2)),a.z+v),y=x.clone().add(A(-.1-g*.25,.2,-.17-v*.2));this.tip=x,d.grab("R",y,1,d.wp[d.ix["uparm.R"]].clone().add(A(-.42,-.55,-.05))),d.grab("L",n.localToWorld(s?A(.175,.112,0):A(0,.056,-.27))),d.grip.R=.95,d.grip.L=.9;let S=y.clone().sub(x).normalize();c.quaternion.setFromUnitVectors(A(0,1,0),S),c.position.copy(x).addScaledVector(S,.09),l(f,1,{x:g,z:v}),h(f),u.forEach((b,M)=>b.scale.y=.8+.5*Ve(M+Math.floor(f*14)))},look:()=>a.clone().add(A(0,.03,0)),spot:a.clone().add(A(0,.12,0))}}},chop:{clip:"chop",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[1.95,1.68,.5,-.35,1.08],aim:"hands",build(i,e,t){let n=A(.53,.912,.54),s=We(.4,.022,.27,Gt("plank",1,1,{color:"#e9cfa4"}),n.x,n.y+.008,n.z,{b:.008});i.add(s);let r=v_();i.add(r);let a=/onion/.test(t.obj)?["#e9d3e0","#a8577e"]:/tomato/.test(t.obj)?["#d8432c","#f0826a"]:/carrot/.test(t.obj)?["#e8842c","#f3a552"]:/potato/.test(t.obj)?["#e8d59a","#b98d55"]:/meat|chicken|beef/.test(t.obj)?["#c9685c","#e3a196"]:/fruit|apple|mango/.test(t.obj)?["#f3dc8a","#d8432c"]:["#7fae3f","#cfe08a"],o=He(new Qn(.034,.1,8,24).rotateZ(Se/2),ce(a[1],.35),n.x,n.y+.05,n.z);i.add(o);let l=30,c=new bn(new ft(.033,.033,.005,20).rotateZ(Se/2),ce(a[0],.4),l),h=new Ut;c.castShadow=c.receiveShadow=!0,i.add(c);let u=.36,d=yp(.11);return d.position.set(n.x+.4,n.y,n.z+.06),i.add(d),{ik(f,p){let m=p%8/8,g=p/u%1,v=Math.min(l,Math.floor(p%8/u)),x=n.x-.075+m*.13;o.scale.x=Math.max(.05,1-m*.93),o.position.x=n.x+.09*m+.01;let y=n.y+.022+.075*Math.pow(Math.sin(Math.min(1,g*1.25)*Se),.8),S=A(x,y,n.z);r.position.set(x-.004,y,n.z-.1),r.rotation.set(0,-Se/2,0),r.rotation.x=0,r.rotateZ(.18*(y-n.y)*10*.35),f.grab("R",A(x-.004,y+.03,n.z-.165)),f.hand("L",A(o.position.x+.03,n.y+.095,n.z-.055),1),f.grip.R=1,f.grip.L=.75;for(let b=0;b<l;b++){let M=b<v?1:0,w=b===v-1?ve(g*2):1;h.position.set(n.x-.07-.065*Ve(b*1.3)-.004*b*0-.03*Ve(b),n.y+.0235+.006*(b%4)+(1-w)*.03,n.z+(Ve(b*2.1)-.5)*.13),h.rotation.set(0,Ve(b)*3,(Se/2-.12+Ve(b*7)*.2)*w),h.scale.setScalar(M*(.75+.3*Ve(b*3))),h.updateMatrix(),c.setMatrixAt(b,h.matrix)}c.instanceMatrix.needsUpdate=!0},look:()=>n.clone(),spot:n.clone().add(A(0,.1,0))}}},mixbowl:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.1],aim:"hands",build(i,e,t){let n=A(.52,.912,.58),s=yp(.15,"#e7e1d3");s.position.copy(n),i.add(s);let r=new K;r.position.copy(n).add(A(0,.05,0)),i.add(r);let a=/choc|cake|cocoa/.test(t.obj)?"#6b3d20":"#f0dfb4",o=He(new wn(.112,48).rotateX(-Se/2),ce(a,.3),0,.012,0);r.add(o);let l=o.geometry=new tt(.23,.23,28,28).rotateX(-Se/2),c=l.attributes.position;for(let d=0;d<c.count;d++){let f=c.getX(d),p=c.getZ(d),_=Math.hypot(f,p),m=_>.112?.112/_:1;c.setX(d,f*m),c.setZ(d,p*m)}let h=c.array.slice(),u=wd(1);return u.scale.setScalar(1.15),i.add(u),{ik(d,f){let p=f*3.3,_=Math.cos(p)*.055,m=Math.sin(p)*.05,g=A(n.x+_,n.y+.062,n.z+m),v=g.clone().add(A(-.07-_*.3,.21,-.13-m*.3)),x=v.clone().sub(g).normalize();for(let y=0;y<c.count;y++){let S=h[y*3],b=h[y*3+2],M=Math.hypot(S,b),w=Math.hypot(S-_,b-m);c.setY(y,.012*Math.sin(M*90-p*1+Math.atan2(b,S))*.3+.012*(M/.11)-.014*Math.exp(-w*w*900)+.01*Math.exp(-Math.pow(w-.035,2)*4e3))}c.needsUpdate=!0,l.computeVertexNormals(),u.quaternion.setFromUnitVectors(A(0,1,0),x),u.position.copy(g).addScaledVector(x,.08),d.grab("R",v),d.grab("L",A(n.x+.135,n.y+.105,n.z-.045)),d.grip.R=.95,d.grip.L=.55,s.rotation.y=.05*Math.sin(p)},look:()=>n.clone().add(A(0,.05,0)),spot:n.clone().add(A(0,.1,0))}}},pour:{clip:"idle",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2.15,1.6,-.4,.3,1.2],aim:"hands",build(i,e,t){let n=/tea|coffee|chai/.test(t.obj),s=/milk/.test(t.obj),r=n?"#8a4a1c":s?"#fbf8f0":/juice/.test(t.obj)?"#f0a030":"#bfe3f2",a=A(.62,.912,.62),o=Sd(.042,.12);o.children[1].material.color.set(r),o.children[1].material.opacity=n||s?.95:.55,o.position.copy(a),i.add(o);let l=new K;l.add($s([[.001,0],[.055,0],[.062,.05],[.045,.17],[.05,.2],[.046,.2],[.04,.165],[.056,.05],[.05,.008],[.001,.008]],n?ce("#d9d2c4",.25):Cd(),0,0,0),He(new jt(.045,.007,8,20,Se*1.1),n?ce("#d9d2c4",.25):Cd(),.055,.105,0,{r:[0,0,-Se/2-.1]}));let c=yt(.052,.05,.11,ce(r,.05,0,{transparent:!0,opacity:n||s?1:.55}),0,.065,0);l.add(c),i.add(l);let h=He(new ft(.0055,.0035,1,12),ce(r,.03,0,{transparent:!0,opacity:n||s?.95:.6,envMapIntensity:2}),0,0,0);i.add(h);let u=n?Nd(i,a.clone().add(A(0,.13,0)),8,.9):null;return{ik(d,f){let p=f%7,_=ve(p,.2,1.2)*(1-ve(p,5.4,6.4)),m=ve(p,1.2,1.9)*(1-ve(p,4.6,5.2)),g=.04+.8*ve(p,1.75,4.8)*(1-ve(p,6.7,7));o.fill(g);let v=A(.3,.912,.56).lerp(A(.505,1.17,.6),_);l.position.copy(v),l.rotation.set(0,Se,m*1.33),l.updateMatrixWorld();let x=l.localToWorld(A(-.047,.198,0)),y=a.y+.012+.1*g,S=m>.75&&p<4.95;if(h.visible=S,S){let b=x.y-y;h.scale.set(1+.15*Math.sin(f*40),b,1),h.position.set(a.x,y+b/2,a.z)}c.scale.y=1-.5*ve(p,1.75,4.8)*(1-ve(p,6.7,7)),d.grab("R",l.localToWorld(A(.1,.11,0))),d.grab("L",A(a.x+.02,a.y+.055,a.z-.045)),d.grip.R=.95,d.grip.L=.6,u&&u(f)},look:()=>a.clone().add(A(0,.1,0)),spot:a.clone().add(A(-.05,.14,0))}}},drink:{clip:"drink",set:"dining",legs:1,cam:[2.3,1.5,-.45,.4,1.1],aim:"head",once:1,len:6.4,build(i,e,t){let n=/tea|coffee|chai/.test(t.obj),s=/milk/.test(t.obj),r=e.desk||A(0,(e.gy||0)+.75,.95),a=Sd(.036,.125);e.desk||(ti(i,0,.95,.8,.6,.75).position.y=e.gy||0),(n||s||/juice/.test(t.obj))&&(a.children[1].material.color.set(n?"#7a3f18":s?"#fbf8f0":"#f2a637"),a.children[1].material.opacity=.95),i.add(a);let o=A(-.19,r.y,r.z-.27);return{time:l=>{let c=l%6.4;return c<1.25?c*.6:c<5.1?.75+(c-1.25)*.72:3.52+(c-5.1)*.5},ik(l,c){let h=c%6.4;{let x=l.ix.head,y=l.ix.neck01,S=A(0,0,1).applyQuaternion(l.wr[x]),b=Math.asin(hi(S.y,-1,1)),M=.32*ve(h,2,2.8)*(1-ve(h,3.7,4.3));if(b>M){let w=A(1,0,0).applyQuaternion(l.wr[x]).setY(0).normalize();l.turn(y,new Sn().setFromAxisAngle(w,(b-M)*.5)),l.turn(x,new Sn().setFromAxisAngle(w,(b-M)*.5))}}let u=ve(h,.25,1.05)*(1-ve(h,1.25,1.95)),d=ve(h,4.35,5.15)*(1-ve(h,5.35,6.1)),f=h>1.12&&h<5.2,p=ve(h,1.9,2.6)*(1-ve(h,3.7,4.3)),_=ve(h,2.3,3.2)*(1-ve(h,3.6,4.1)),m=o.clone().add(A(-.045,.06,-.055));l.hand("R",m,Math.max(u,d)),l.grip.R=Zt(.25,.78,Math.max(ve(h,.95,1.15)*(1-ve(h,5.2,5.4)),0));let g=l.wp[l.ix.head],v=A(0,-.005,.128).applyQuaternion(l.wr[l.ix.head]).add(g);if(p>0){let x=v.clone(),y=A(0,-Math.cos(_*1.25),Math.sin(_*1.25)*1).applyQuaternion(Xt(0,1,0,-.15)),S=x.clone().addScaledVector(y,.075).add(A(-0,0,.03));l.hand("R",S.clone().add(A(-.055,-.02,-.02)),p)}if(f){l.hold("R",a.position);let x=A(0,1,0).applyQuaternion(Xt(1,0,0,-_*1.2));a.quaternion.setFromUnitVectors(A(0,1,0),x),a.position.addScaledVector(x,-.06).add(A(.03,0,.022));let y=Math.max(ve(h,1.12,1.3)*0,0);p>.98&&a.position.lerp(v.clone().addScaledVector(x,-.125).add(A(0,.004,.03)),.8)}else a.position.copy(o),a.quaternion.identity();{let x=Math.floor(c/6.4),y=Math.max(.2,.88-.3*x),S=Math.max(.1,y-.3);a.fill(Zt(y,S,ve(h,2.5,3.7)))}l.face[l.fi.jaw]=Math.max(l.face[l.fi.jaw],p*.16),l.face[l.fi.round]=p*.45},look:(l,c)=>{let h=l%6.4;return h<1.2||h>4.5?o.clone():null}}}},eat:{clip:"eat",set:"dining",seat:1,cam:[1.9,1.32,-.42,.4,.98],aim:"chest",build(i,e,t){let n=e.desk,s=A(0,n.y,n.z-.2),r=new K;r.add($s([[.001,0],[.07,0],[.13,.022],[.128,.026],[.07,.007],[.001,.006]],ce("#f6f3ec",.25),0,0,0)),r.position.copy(s),i.add(r);let a=new K;a.position.y=.01,r.add(a);let o=_p.find(d=>d[0].test(t.obj||"rice"));xp(a,o[1],.082,.045,o[2]==="liquid"?"slice":o[2])(1,0);let c=Sd();c.position.set(.24,n.y,n.z-.1),i.add(c);let h=wd(0);h.scale.setScalar(.8),i.add(h);let u=He(new Us(.014,1),ce(o[1][0],.5),0,0,0);return i.add(u),{ik(d,f){let p=f%4.2/4.2,_=ve(p,.22,.45)*(1-ve(p,.62,.85)),m=d.wp[d.ix.head],g=A(0,-.012,.135).applyQuaternion(d.wr[d.ix.head]).add(m),v=s.clone().add(A(.02*Math.sin(f*1.9),.035,.01)),x=v.lerp(g,_);x.y+=.05*Math.sin(_*Se);let y=A(-.55,.36+.1*_,-.6+.25*_).normalize();h.quaternion.setFromUnitVectors(A(0,1,0),y),h.position.copy(x).addScaledVector(y,.057),d.grab("R",x.clone().addScaledVector(y,.15)),d.hand("L",A(.2,n.y+.035,n.z-.3),1),d.grip.R=.9,d.grip.L=.3,u.position.copy(x).add(A(0,.008,0)),u.visible=p>.14&&p<.56,d.face[d.fi.jaw]=Math.max(ve(p,.36,.46)*(1-ve(p,.56,.62))*.5,p>.64||p<.2?.1+.1*Math.sin(f*13):0)},look:(d,f)=>{let p=d%4.2/4.2,_=ve(p,.16,.36)*(1-ve(p,.66,.88));return s.clone().lerp(A(0,n.y+.52,n.z+.9),_)}}}},teach:{clip:"teach",set:"classroom",legs:.55,cam:[3.5,1.55,-.42,.2,1.3],aim:"board",gaze:"cam",talk:1,build(i,e,t){return bp(e,t.obj,1),{ik(n,s){let r=s%9/9,a=ve(r,.08,.18)*(1-ve(r,.48,.58)),o=e.bpos,l=po(n,.3,-.24+.05*Math.sin(s*1.3),-.3);n.hand("R",l,a),n.grip.R=Zt(.3,.12,a),n.grip.L=.35},look:(n,s)=>{let r=n%9/9;return r>.1&&r<.3?e.bpos.clone():null}}}},chalk:{clip:"chalk",set:"classroom",yaw:Se*.9,at:i=>A(-.72,0,-1.98+(i.bz||0)),legs:.6,cam:[3.4,1.6,.75,.3,1.4],aim:"board",build(i,e,t){let n=bp(e,t.obj,0),s=40,r=[];for(let l=0;l<=s;l++)r.push(n(l/s)[0]);n(0);let a=r.map((l,c)=>{let h=0,u=0;for(let d=-4;d<=4;d++){let f=Math.min(s,Math.max(0,c+d));h+=r[f],u++}return h/u}),o=yt(.006,.006,.05,ce("#fff",.9),0,0,0,{n:10});return i.add(o),{off(l){let c=hi(l/14)*s,h=Math.min(s-1,c|0);return A(Zt(a[h],a[h+1],c-h),0,0)},ik(l,c){let h=n(hi(c/14)),u=A(e.bpos.x+h[0],e.bpos.y+h[1],e.bpos.z+.012);o.position.copy(u).add(A(.012,.012,.02)),o.rotation.set(Se/2-.5,0,-.4),l.hand("R",u.clone().add(A(-.02,-.02,.15)),1),l.grip.R=.8,l.grip.L=.25,this.q=u},look(){return this.q||e.bpos}}}},walk:{clip:"walk",go:1,set:"park",cam:[3.5,1.35,.95,.35,.98],travel:1},run:{clip:"run",go:1,set:"park",cam:[4,1.3,1.05,.5,.98],travel:1,grip:.6},type:{clip:"type",set:"office",seat:1,cam:[2.05,1.42,-.75,-.2,.98],aim:"chest",build(i,e,t){let n=e.desk,s=new K,r=ce("#c4c7ca",.35,.8),a=A(0,n.y,n.z-.1);s.add(We(.33,.014,.23,r,0,.007,0,{b:.005}));let o=new bn(xn(.019,.004,.017,.002,1),ce("#17191c",.6),60),l=new Ut;s.add(o);let c=new K;c.add(We(.33,.215,.008,r,0,.1075,0,{b:.004}));let h=Js(640,400,(d,f,p)=>Mp(d,f,p,0,t.obj));c.add(He(new tt(.31,.19),new Pt({map:h,color:new Ae(1.25,1.25,1.3)}),0,.11,-.0052,{r:[0,Se,0],c:!1,v:!1})),c.position.set(0,.012,.112),c.rotation.x=.32,s.add(c),s.position.copy(a),i.add(s);let u=-1;return{ik(d,f){let p=[];for(let[m,g,v]of[["L",1,0],["R",-1,1.7]]){let x=Math.floor(f*4.6+v),y=f*4.6+v-x,S=g*(.045+.055*Ve(x*1.3+g)),b=g*(.045+.055*Ve((x-1)*1.3+g)),M=Zt(b,S,ve(y*2)),w=-.03+.03*Ve(x*2.7),R=.012*Math.sin(ve(y)*Se);d.hand(m,A(a.x+M+g*.02,a.y+.075-R,a.z-.125+w*.4),1),d.grip[m]=.42,p.push([M,w])}for(let m=0;m<60;m++){let g=(m%12-5.5)*.0235,v=(Math.floor(m/12)-2)*.021+.02,x=p.some(y=>Math.hypot(g-y[0],v-y[1]-.02)<.013&&Math.sin(f*30)>0);l.position.set(g,x?.0145:.0165,v),l.updateMatrix(),o.setMatrixAt(m,l.matrix)}o.instanceMatrix.needsUpdate=!0;let _=Math.floor(f*11);_!==u&&(u=_,h.redo((m,g,v)=>Mp(m,g,v,_,t.obj)))},look:()=>a.clone().add(A(0,.13,.11))}}},write:{clip:"type",set:"office",seat:1,cam:[1.9,1.5,-.6,.25,.95],aim:"chest",build(i,e,t){let n=e.desk,s=A(-.04,n.y+.004,n.z-.17),r=Js(600,800,u=>{}),a=new K;a.add(We(.21,.008,.29,ce("#2b4a6b",.6),0,0,0,{b:.003}),He(new tt(.2,.28).rotateX(-Se/2),new Dt({map:r,roughness:.95}),0,.0046,0,{c:!1})),a.position.copy(s),a.rotation.y=Se+.18,i.add(a);let o=new K;o.add(yt(.004,.004,.13,ce("#1d2b4a",.3,.3),0,.077,0,{n:12}),He(new wt(.004,.014,12),ce("#c9a24a",.3,.8),0,.006,0,{r:[Se,0,0]})),i.add(o);let l=-1,c=14,h=3.2;return{ik(u,d){let f=Math.floor(d/h)%c,p=d%h/h,_=p>.9?1-(p-.9)*10:p/.9,m=-.08+.16*_,g=-.115+f*.0175,v=.004*Math.sin(d*23),x=a.localToWorld(A(m,.006,g+v+(p>.9,0)));p>.9&&(x.y+=.02);let y=A(-.35,.85,-.42).normalize();o.quaternion.setFromUnitVectors(A(0,1,0),y),o.position.copy(x),u.hand("R",x.clone().add(A(-.052,.07,-.1)),1),u.hand("L",a.localToWorld(A(-.115,.03,.02)).add(A(.015,.012,-.06)),1),u.grip.R=.85,u.grip.L=.2;let S=Math.floor(d*12);S!==l&&(l=S,r.redo((b,M,w)=>{b.fillStyle="#fbf8ef",b.fillRect(0,0,M,w),b.strokeStyle="#c3d3e6",b.lineWidth=1.5;for(let R=0;R<c+2;R++)b.beginPath(),b.moveTo(30,75+R*50),b.lineTo(M-30,75+R*50),b.stroke();b.strokeStyle="#22335c",b.lineWidth=3;for(let R=0;R<=f;R++){let C=R<f?1:Math.min(1,p/.9);b.beginPath();for(let P=0;P<=C*150;P++){let z=60+P*3.2,Y=66+R*50-7*Math.sin(P*.9+R)-(Ve(Math.floor(P/7)+R*9)>.72?14*Math.abs(Math.sin(P*.45)):0);if(Ve(Math.floor(P/19)+R*31)>.86){b.moveTo(z,Y);continue}P?b.lineTo(z,Y):b.moveTo(z,Y)}b.stroke()}}))},look:()=>s.clone()}}},read:{clip:"idle",set:"dining",seat:1,cam:[2,1.62,1.05,.7,1.02],aim:"chest",build(i,e,t){let n=e.desk,s=A(0,n.y+.17,n.z-.33),r=new K,a=l=>{let c=new tt(.15,.21,12,1).translate(l*.075,0,0),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=Math.abs(h.getX(u))/.15;h.setZ(u,.018*Math.sin(d*Se*.8)+.004)}return c.computeVertexNormals(),He(c,new Dt({map:Js(300,420,(u,d,f)=>{u.fillStyle="#f7f1e2",u.fillRect(0,0,d,f),u.fillStyle="#4a453c";for(let p=0;p<20;p++)for(let _=0,m=28;m<d-40;_++){let g=12+Ve(p*17+_+l)*34;m+g<d-24&&u.fillRect(m,34+p*18,g,3.2),m+=g+8}}),roughness:.95,side:xt}),0,0,0)};r.add(a(-1),a(1),We(.155,.215,.005,ce("#7a2e2a",.7),-.078,0,-.003,{b:.002}),We(.155,.215,.005,ce("#7a2e2a",.7),.078,0,-.003,{b:.002}));let o=a(1);return r.add(o),r.position.copy(s),r.rotation.set(-.62,Se,0),i.add(r),{ik(l,c){let h=c%6,u=ve(h,4.4,5.5);o.visible=u>0&&u<1,o.rotation.y=-u*Se*.97,r.position.y=s.y+.004*Math.sin(c*1.4),r.updateMatrixWorld();let d=r.localToWorld(A(.15,-.05,-.02)),f=r.localToWorld(A(-.15,-.05,-.02)),p=Math.sin(u*Se);l.hand("R",d.add(A(-.03,-.05,-.055)).lerp(r.localToWorld(A(0,0,.13)),p*.7),1),l.hand("L",f.add(A(.03,-.05,-.055)),1),l.grip.R=l.grip.L=.55},look:l=>r.localToWorld(A(.07*Math.sin(l*1.3),.05-.02*(l%6),0))}}},phone:{clip:"phone",set:"room",legs:1,cam:[2.3,1.5,-.4,.35,1.25],aim:"head",talk:1,build(i){let e=We(.072,.15,.009,ce("#15171a",.15,.4),0,0,0,{b:.004});return i.add(e),{ik(t,n){let s=t.wp[t.ix.head],r=t.wr[t.ix.head],a=A(.098,0,.02).applyQuaternion(r).add(s);t.hand("L",a.clone().add(A(.035,-.085,0)),1),t.grip.L=.8,e.position.copy(a).add(A(0,-.035,.012).applyQuaternion(r)),e.quaternion.copy(r).multiply(new Sn().setFromEuler(new Ai(.42,Se/2,0,"YXZ")))}}}},sweep:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.2,1.45,-.35,.4,.82],build(i){let e=new K;e.add(yt(.012,.012,1.42,Gt("plank",1),0,.71,0,{n:12}));let t=new bn(new ft(.0016,.0022,.2,5),ce("#c9a254",.9),220),n=new Ut;for(let r=0;r<220;r++){let a=(Ve(r)-.5)*.25,o=(Ve(r*2)-.5)*.045;n.position.set(a,-.07,o),n.rotation.set(o*3,0,-a*1.6),n.updateMatrix(),t.setMatrixAt(r,n.matrix)}t.castShadow=!0,e.add(t,We(.26,.045,.055,ce("#8a3a2c",.6),0,.035,0)),i.add(e);let s=Ld(i,16,"#cbb79a",.1);return xo(e,s,r=>{let a=Math.sin(r*2.5),o=Math.cos(r*2.5);return[A(-.02+.36*a,.13+.05*Math.max(0,-o)*(1-a*a),.72+.1*a*a-.06*o),A(.2+.06*a,1.24+.02*o,.24)]},1.08,.68,.2,.16)}},mop:{clip:"idle",set:"kitchen",legs:1,at:()=>A(-.3,0,2),cam:[4.3,1.5,-.3,.4,.8],build(i){let e=new K;return e.add(yt(.011,.011,1.4,ce("#4f86b5",.4),0,.7,0,{n:12}),We(.32,.03,.1,ce("#dfe5e8",.8),0,.015,0,{b:.012})),i.add(e),xo(e,null,t=>{let n=Math.sin(t*1.9),s=Math.sin(t*3.8);return[A(-.05+.42*n,0,.82+.1*s),A(.2+.08*n,1.2,.26)]},1.1,.66,.24,.18)}},dig:{clip:"idle",set:"field",legs:1,cam:[3.9,1.35,-.4,.35,.85],build(i){let e=new K;e.add(yt(.014,.014,1.05,Gt("plank",1),0,.78,0,{n:12}),We(.16,.018,.02,Gt("plank",1),0,1.3,0));let t=new tt(.19,.27,8,8),n=t.attributes.position;for(let o=0;o<n.count;o++){let l=n.getX(o)/.095,c=n.getY(o);n.setZ(o,-.03*l*l),n.setX(o,n.getX(o)*(c<0?Math.sqrt(Math.max(.05,1-Math.pow(-c/.15,2))):1))}t.computeVertexNormals(),e.add(He(t,ce("#777b7f",.35,.8,{side:xt}),0,.13,0)),i.add(e);let s=[];for(let o=0;o<26;o++){let l=He(new Us(.02+.02*Ve(o),0),ce("#5d422b",1),0,-1,0);i.add(l),s.push(l)}let r=He(new Le(.55,28,14),Gt("sand",4,4,{color:"#6d4d33",rough:1,bump:4}),-1.3,-.06,.68,{s:[1,.4,.8]});i.add(r);let a=xo(e,null,o=>{let l=o%3.6/3.6,c=ve(l,.12,.24)*(1-ve(l,.3,.42)),h=ve(l,.34,.52)*(1-ve(l,.72,.95)),u=ve(l,.5,.64)*(1-ve(l,.72,.95));return[A(Zt(-.08,-.62,u),Zt(Zt(.05,-.16,c),.62,h)+.12*Math.sin(u*Se),Zt(.72,.82,h)-.12*u),A(Zt(.12,.24,u),Zt(1.12,.98,h)-.12*c,Zt(.3,.16,h))]},1.12,.52,o=>{let l=o%3.6/3.6;return .22+.3*ve(l,.06,.24)*(1-ve(l,.36,.6))},o=>{let l=o%3.6/3.6;return .75*ve(l,.48,.64)*(1-ve(l,.72,.95))},1);return{ik(o,l){a.ik(o,l),r.scale.y=.25+Math.min(.35,l*.02),s.forEach((c,h)=>{let u=l%3.6/3.6,d=Ve(h),f=(u-.6)/.17-d*.12;u>.36&&f<=0?c.position.copy(e.position).add(A((d-.5)*.13,.05+.03*Ve(h*3),.02+(Ve(h*7)-.5)*.13)):f>0&&f<1.15&&l>1.2?c.position.set(-.62-f*(.45+.3*d),Math.max(.04,.68+f*(.5+.2*Ve(h*5))-1.15*f*f),.7+(Ve(h*7)-.5)*.35*f):c.position.y=-1})}}}},hammer:{clip:"hammer",set:"room",legs:0,at:()=>A(0,0,.1),cam:[2.6,1.4,-.5,.3,.95],aim:"hands",build(i,e){let t=ti(i,0,.75,1,.6,.78),n=We(.5,.045,.12,Gt("plank",1),0,.803,.68,{b:.005}),s=new K;i.add(n),s.add(yt(.011,.013,.28,Gt("plank",1),0,0,0,{n:12}),yt(.016,.016,.09,ce("#7c8085",.3,.9),0,.14,0,{r:[Se/2,0,0]})),i.add(s);let r=yt(.0035,.0028,.06,In(),0,.86,.68,{n:8}),a=yt(.0075,.0075,.003,In(),0,.89,.68,{n:12});return i.add(r,a),{ik(o,l){let c=l%.78/.78,h=c<.62?ve(c,0,.62):1-Math.pow((c-.62)/.38,2.2),u=Math.min(.05,l%8*.0065);r.position.y=.862-u,a.position.y=.893-u;let d=A(0,.9-u+h*.3,.66-h*.14),f=-1.52+h*1.15,p=d.clone().add(A(-.03,Math.sin(f)*0+0-.01+h*.02,-.27+h*.06));o.grab("R",p),o.hand("L",A(.12,.86,.62),1),o.grip.R=1,o.grip.L=.5,s.position.copy(p).lerp(d,.45),s.quaternion.setFromUnitVectors(A(0,1,0),d.clone().sub(p).normalize())},look:()=>A(0,.87,.68),spot:A(0,.95,.6)}}},paint:{clip:"paint",set:"room",legs:1,yaw:Se*.84,at:()=>A(.12,0,.55),cam:[2.7,1.55,-.7,-.25,1.25],aim:"canvas",build(i,e,t){let n=A(-.18,1.3,-.12),s=Js(640,800,h=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,640,800)}),r=Gt("plank",1);i.add(We(.56,.7,.025,ce("#efe9dc",.9),n.x,n.y,n.z-.015),He(new tt(.55,.69),new Dt({map:s,roughness:.8}),n.x,n.y,n.z,{c:!1}),We(.6,.03,.07,r,n.x,n.y-.37,n.z));for(let h of[-1,1])i.add(yt(.013,.013,1.85,r,n.x+h*.27,.9,n.z-.05,{r:[-.06,0,h*.08],n:8}));i.add(yt(.013,.013,1.7,r,n.x,.8,n.z-.35,{r:[.3,0,0],n:8}));let a=new K;a.add(yt(.004,.006,.2,r,0,.1,0,{n:10}),yt(.007,.003,.03,ce("#c94f3a",.6),0,-.01,0,{n:10})),i.add(a);let o=He(new ft(.13,.13,.008,36),Gt("plank",1),0,0,0);i.add(o),["#c93f35","#e9b23a","#3f7ab0","#4f8f4a","#fff"].forEach((h,u)=>o.add(He(new Le(.018,12,8),ce(h,.3),Math.cos(u*1.1)*.085,.006,Math.sin(u*1.1)*.085,{s:[1,.35,1]})));let l=-1,c=(h,u,d,f)=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,u,d);let p=520;for(let _=0;_<p*f;_++){let m=_/p,g=Ve(_*1.37)*u,v=m<.36?0:m<.66?1:m<.82?2:3,x,y;v===0?(x=Ve(_*2.1)*d*.5,y=`hsl(${Zt(28,212,1-x/(d*.5))} 62% ${62+Ve(_)*16}%)`):v===1?(x=d*(.5+.5*Ve(_*2.1)),y=`hsl(${88+Ve(_)*34} 42% ${30+Ve(_*3)*22}%)`):v===2?(x=d*(.36+.14*Ve(_*2.1)),y=`hsl(${215+Ve(_)*20} 28% ${42+Ve(_)*18}%)`):(x=d*(.62+.36*Ve(_*2.1)),y=["#d8433a","#f0b93a","#f6f0ea","#b765c9"][_%4]),h.save(),h.translate(g,x),h.rotate(v===0?Ve(_)*.4-.2:Ve(_)*1.2-.6),h.globalAlpha=.86,h.fillStyle=y,h.beginPath(),h.ellipse(0,0,v===3?9:34+Ve(_)*26,v===3?9:7+Ve(_)*6,0,0,7),h.fill(),h.restore()}f>.3&&(h.globalAlpha=1,h.fillStyle="#fff3c4",h.beginPath(),h.arc(u*.7,d*.2,40*ve(f,.3,.4),0,7),h.fill())};return{ik(h,u){let d=hi(u/14),f=Math.floor(d*520),p=Math.floor(u*10);p!==l&&(l=p,s.redo((y,S,b)=>c(y,S,b,d)));let _=.17*Math.sin(u*1.9),m=(d<.36?.17:d<.66?-.17:d<.82?.05:-.2)+.05*Math.sin(u*3.7),g=A(n.x+_,n.y+m,n.z+.012),v=A(.35,-.18,.9).normalize();a.position.copy(g).addScaledVector(v,.02),a.quaternion.setFromUnitVectors(A(0,1,0),v),h.grab("R",g.clone().addScaledVector(v,.17));let x=A(.3,1.12,.28);h.grab("L",x.clone().add(A(.06,-.02,.06))),o.position.copy(x),o.rotation.set(-.45,0,.2),h.grip.R=.85,h.grip.L=.7,this.q=g},look(){return this.q||n}}}},window:{clip:"window",set:"room",legs:.5,yaw:Se,at:i=>A(-1.85,0,-1.95),cam:[2.9,1.55,.75,.3,1.35],build(i,e){let t=He(new Le(.07,16,10),Gt("cloth",2,2,{color:"#e8c94a"}),0,0,0,{s:[1.1,1,.4]});return i.add(t),{ik(n,s){let r=A(-1.5+.3*Math.sin(s*2.1),1.6+.28*Math.sin(s*1.05),-2.5);n.hand("R",r.clone().add(A(0,-.04,.1)),1),t.position.copy(r),n.grip.R=.35,this.q=r},look(){return this.q||A(-1.7,1.6,-2.5)}}}},wash:{clip:"wash",set:"kitchen",legs:1,yaw:Se*.92,at:()=>A(1.32,0,-1.27),cam:[2.4,1.6,-.95,-.55,1.2],build(i,e){let t=A(1.35,1.14,-1.92),n=He(new ft(.006,.008,.24,12),ce("#d6eef7",.02,0,{transparent:!0,opacity:.6,envMapIntensity:3}),t.x,1.04,t.z+.02,{c:!1});i.add(n);let s=$s([[.001,0],[.06,0],[.11,.02],[.108,.025],[.06,.007],[.001,.006]],ce("#f6f3ec",.2),0,0,0);i.add(s);let r=Ld(i,14,"#e9f7fc",.03);return{ik(a,o){n.scale.x=n.scale.z=1+.2*Math.sin(o*37);let l=A(t.x,1.03,t.z+.08);s.position.copy(l),s.rotation.set(.9,0,.25*Math.sin(o*1.2)),a.hand("L",l.clone().add(A(-.12,-.02,.06)),1);let c=o*5;a.hand("R",l.clone().add(A(.02+.05*Math.cos(c),.04+.03*Math.sin(c),.1)),1),a.grip.L=.8,a.grip.R=.5,r.forEach((h,u)=>{let d=(o*1.9+Ve(u))%1;h.position.set(l.x+(Ve(u*3)-.5)*.18*d*2,l.y+.05*Math.sin(d*Se)-.12*d,l.z+(Ve(u*7)-.3)*.1*d),h.scale.setScalar(.014),h.material.opacity=.7*(1-d)})},look:()=>t.clone().add(A(0,-.1,0))}}},water:{clip:"idle",set:"garden",legs:1,cam:[2.8,1.35,-.4,.35,.9],build(i){let e=new K,t=ce("#3f7a86",.35,.4);e.add(yt(.075,.085,.17,t,0,0,0),yt(.011,.016,.26,t,-.15,.03,0,{r:[0,0,.95],n:12}),yt(.032,.014,.03,t,-.262,.112,0,{r:[0,0,.95]}),He(new jt(.07,.008,8,24,Se),t,0,.085,0)),i.add(e),Bn(i,.42,.62,1.15);let n=[];for(let s=0;s<60;s++){let r=He(new Le(.0065,8,6),ce("#cfeaf5",.05,0,{transparent:!0,opacity:.8,envMapIntensity:3}),0,0,0,{c:!1});i.add(r),n.push(r)}return{ik(s,r){let a=A(-.02+.04*Math.sin(r*.8),1.02,.52);e.position.copy(a),e.rotation.set(0,Se-.25,.62+.05*Math.sin(r*1.6)),e.updateMatrixWorld();let o=e.localToWorld(A(-.275,.12,0));s.grab("R",e.localToWorld(A(0,.155,0))),s.grab("L",e.localToWorld(A(.06,-.03,-.08))),s.grip.R=.95,s.grip.L=.5,n.forEach((l,c)=>{let h=(r*1.7+Ve(c))%1,u=h*.42;l.position.set(o.x+(.55+.2*(Ve(c*3)-.5))*u,o.y+.1*u-4.9*u*u,o.z+(Ve(c*5)-.5)*.35*u)})},look:()=>A(.35,.55,.6)}}},violin:{clip:"idle",set:"room",legs:1,cam:[2.35,1.5,-.4,.4,1.2],build(i){let e=new K,t=ce("#9a4a1c",.22),n=new Ln;for(let r=0;r<=60;r++){let a=r/60*2*Se,o=Math.cos(a)*.175,l=Math.abs(Math.sin(a)),c=(o<0?.1:.083)-.036*Math.exp(-Math.pow((o+.005)/.045,2));n[r?"lineTo":"moveTo"](Math.sin(a)*c/Math.max(l,.01)*l,o)}e.add(He(new Tn(n,{depth:.028,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:2}),t,0,0,-.014),We(.024,.27,.014,ce("#191512",.35),0,.18,.03,{b:.004}),We(.022,.1,.03,ce("#5f2c12",.35),0,.36,.01),We(.045,.006,.02,ce("#e3c89a",.6),0,-.02,.035));for(let r=0;r<4;r++)e.add(yt(7e-4,7e-4,.43,In(),-.007+r*.0047,.14,.043,{n:5}));i.add(e);let s=new K;return s.add(yt(.0035,.0035,.7,ce("#4a2412",.35),0,0,.012,{n:8}),We(.008,.66,.0012,ce("#f2ecd9",.8),0,0,-.004)),i.add(s),{ik(r,a){let o=r.wp[r.ix.head],l=r.wp[r.ix["uparm.L"]],c=A(.035,1.02,0),h=o.clone().add(A(.045,-.105,.055)),u=A(.62,-.06,.78).normalize(),d=A(-.35,.9,.25).normalize(),f=d.clone().addScaledVector(u,-d.dot(u)).normalize(),p=u.clone().cross(f);e.quaternion.setFromRotationMatrix(new ut().makeBasis(p,u,f)),e.position.copy(h).addScaledVector(u,.17).addScaledVector(f,-.03),e.updateMatrixWorld(),r.grab("L",e.localToWorld(A(0,.3,0)),1,r.wp[r.ix["uparm.L"]].clone().add(A(.1,-.6,.25))),r.grip.L=.85+.1*Math.sin(a*9);let _=Math.sin(a*2.4+Math.sin(a*.9)),m=e.localToWorld(A(0,.035,.05)),g=p.clone().multiplyScalar(-1).addScaledVector(f,.18*Math.sin(a*.8)).normalize();s.quaternion.setFromUnitVectors(A(0,1,0),g),s.position.copy(m).addScaledVector(g,.12+.22*_);let v=s.position.clone().addScaledVector(g,.32);r.grab("R",v,1,r.wp[r.ix["uparm.R"]].clone().add(A(-.6,-.15,.15))),r.grip.R=.8},look:r=>null,eyes:.5}}},piano:{clip:"piano",set:"room",seat:1,at:()=>A(0,0,.2),yaw:-.75,cam:[2.7,1.75,.62,.2,.92],build(i,e){let t=new K,n=ce("#0f1012",.12);t.add(We(1.45,.95,.32,n,0,.48,.72,{b:.02}),We(1.45,.06,.3,n,0,.66,.47),We(1.45,.1,.03,n,0,.72,.6));for(let o of[-1,1])t.add(We(.05,.66,.28,n,o*.69,.33,.45));let s=new bn(xn(.0225,.02,.15,.002,1),ce("#f7f4ec",.2),52),r=new bn(xn(.012,.018,.09,.002,1),ce("#111",.3),52);t.add(s,r,We(.6,.05,.32,ce("#241a14",.6),0,.46,-.05,{b:.02}));for(let o of[-1,1])t.add(yt(.02,.02,.45,n,o*.24,.22,-.05));t.rotation.y=-.75,t.position.set(0,0,.2),i.add(t);let a=new Ut;return{ik(o,l){let c=[];for(let[h,u]of[["L",1],["R",-1]]){let d=h==="L"?1.6:3.2,f=Math.floor(l*d),p=l*d-f,_=u*(.16+.2*Ve(f*1.7+u)),m=u*(.16+.2*Ve((f-1)*1.7+u)),g=Zt(m,_,ve(p*1.8)),v=.03*Math.sin(hi(p*1.4)*Se);o.hand(h,t.localToWorld(A(g,.765+v,.285)),1),o.grip[h]=.35+.12*Math.sin(l*11+u),p>.55&&c.push(g)}for(let h=0;h<52;h++){let u=(h-25.5)*.0265,d=c.some(f=>Math.abs(f-u)<.05&&h%2===0);a.position.set(u,.7-(d?.008:0),.43),a.updateMatrix(),s.setMatrixAt(h,a.matrix),a.position.set(u+.013,[2,6].includes(h%7)?-1:.714,.46),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0},look:()=>t.localToWorld(A(0,.7,.42))}}},guitar:{clip:"idle",set:"room",seat:1,seatH:.47,at:()=>A(0,0,.5),cam:[2.3,1.25,-.45,.35,.92],aim:"chest",build(i){ai(i,0,.5);let e=new K,t=ce("#c98a48",.25),n=new Ln;for(let s=0;s<=60;s++){let r=s/60*2*Se,a=Math.cos(r)*.24,o=(a<0?.19:.145)*Math.sqrt(Math.max(0,1-Math.pow(a/.24,2)))*(1-.24*Math.exp(-Math.pow((a-.045)/.06,2)));n[s?"lineTo":"moveTo"](Math.sign(Math.sin(r)||1)*o,a)}e.add(He(new Tn(n,{depth:.09,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004}),t,0,0,-.045),He(new wn(.047,32),ce("#1a120b",.9),0,.05,.0502),We(.05,.42,.022,ce("#3a2416",.4),0,.4,.045,{b:.006}),We(.066,.13,.018,ce("#3a2416",.4),0,.67,.035),We(.13,.014,.012,ce("#3a2416",.4),0,-.1,.054));for(let s=0;s<6;s++)e.add(yt(8e-4,8e-4,.72,In(),-.018+s*.0072,.25,.062,{n:5}));return i.add(e),{ik(s,r){e.position.set(-.09,.8,.5+.27),e.rotation.set(-.14,.1,-1.12),e.updateMatrixWorld();let a=Math.sin(r*7.4)*(.6+.4*Math.sin(r*1.85));s.hand("R",e.localToWorld(A(0+.055*a,-.02,.1)).add(A(-.07,.045,-.02)),1);let o=[.42,.5,.36,.46][Math.floor(r/2)%4],l=[.46,.42,.5,.36][Math.floor(r/2)%4],c=ve(r%2/.35);s.grab("L",e.localToWorld(A(0,Zt(l,o,c),.03))),s.grip.L=.95,s.grip.R=.5},look:s=>Math.sin(s*.4)>.3?null:e.localToWorld(A(0,.4,.05))}}},drums:{clip:"drums",set:"room",seat:1,seatH:.5,at:()=>A(0,0,.2),cam:[2.9,1.55,-.45,.4,.95],build(i){let e=[],t=(a,o,l,c,h,u)=>{let d=new K;d.add(yt(c,c,h,ce(u,.25,.2),0,0,0),yt(c*.985,c*.985,.006,ce("#f7f4ec",.5),0,h/2+.002,0),He(new jt(c,.008,8,40).rotateX(Se/2),In(),0,h/2,0)),d.position.set(a,o,l),i.add(d),e.push(d)};t(0,.68,.72,.17,.14,"#a32c26"),t(-.4,.72,.78,.15,.2,"#a32c26"),t(.4,.72,.78,.15,.2,"#a32c26");let n=yt(.28,.28,.36,ce("#a32c26",.25,.2),0,.3,1.05,{r:[Se/2,0,0]});i.add(n,yt(.27,.27,.005,ce("#f7f4ec",.5),0,.3,1.235,{r:[Se/2,0,0]}),yt(.17,.17,.45,ce("#1c1c1e",.7),0,.25,.18));for(let a of[-1,1])i.add(yt(.01,.01,1.15,In(),a*.62,.57,.75,{n:8}));let s=[-1,1].map(a=>{let o=He(new ft(.03,.21,.022,40,1),ce("#d8a93c",.22,1),a*.62,1.15,.75);return i.add(o),o}),r=[0,1].map(()=>{let a=yt(.005,.0075,.36,Gt("plank",1),0,0,0,{n:8});return i.add(a),a});return{ik(a,o){[["L",1,0],["R",-1,.5]].forEach(([l,c,h],u)=>{let d=o*2.7+h,f=Math.floor(d),p=d-f,_=S=>{let b=Ve(S*2.3+u*7);return b<.5?A(c*.05,.755,.74):b<.8?A(c*.4,.825,.78):A(c*.55,1.165,.75)},m=_(f),g=_(f-1),v=Math.sin(hi(p)*Se),x=g.lerp(m,ve(p,0,.75)).add(A(0,.2*v,0)),y=x.clone().add(A(-c*-.06,.05+.05*v,-.3));a.grab(l,y),a.grip[l]=.95,r[u].position.copy(x).lerp(y,.45),r[u].quaternion.setFromUnitVectors(A(0,1,0),x.clone().sub(y).normalize()),m.y>1&&p<.4&&(s[c>0?1:0].rotation.z=.12*Math.sin(p*30)*(1-p*2))})},look:()=>A(0,.78,.75)}}},kick:{clip:"kick",set:"park",legs:0,once:1,len:4.6,cam:[4.6,1.35,1.15,.85,.75],build(i,e,t){let n=zc(i,0);return{time:s=>s%4.6*.82,ik(s,r){let a=r%4.6,o=2.62,l=s.wp[s.ix["toe.R"]].clone();!this.f0||Math.abs(a-o)<.02;let c=A(-.05,.11,.62),h=.11,u;if(a<o)u=c.clone();else if(Jr.kick){u=A(),Zs("kick",0,a-o,u,n.quaternion),u.add(A(c.x,0,c.z)),n.position.copy(u),this.p=u;return}else{let d=a-o,f=9.5,p=4.2,_=h+p*d-4.9*d*d,m=2*p/9.8;if(d>m){let g=d-m,v=p*.55;_=h+v*g-4.9*g*g,_<h&&(_=h+Math.max(0,.3*Math.sin((g-2*v/9.8)*8)*Math.exp(-(g-2*v/9.8)*3)))}u=A(c.x+.3*d,Math.max(h,_),c.z+f*(1-Math.exp(-d*.55))/.55)}n.position.copy(u),n.rotation.x=a<o?0:(a-o)*14,this.p=u},look(){return this.p}}}},dribble:{clip:"idle",set:"park",legs:.8,cam:[3.2,1.3,-.5,.4,.95],build(i,e,t){let n=zc(i,1),s=1.55;return{ik(r,a){let o=a*s%1,l=o<.5?Zt(.95,.12,1-Math.pow(1-o*2,1)*1+0):0,c=.12+(.95-.12)*(1-Math.pow(1-2*Math.abs(o-.5)*1,2)*1),h=.12+.83*(1-Math.pow(1-Math.abs(2*o-1),2)),u=A(-.3,h,.38);n.position.copy(u),n.rotation.x=a*3;let d=Math.max(.93,Math.min(1.12,h+.12));r.hand("R",A(-.28,Math.abs(2*o-1)>.72?h+.13:.98+.06*Math.cos(o*6.28),.3),1),r.grip.R=.12},look:()=>A(-.3,.5,.4)}}},pick:{clip:"pick",set:"room",legs:0,once:1,len:6.4,at:()=>A(0,0,.4),cam:[3.3,1.3,-.5,.35,.85],build(i){let e=new K;return e.add(We(.4,.28,.3,Gt("plaster",1,1,{color:"#c79a63"}),0,.14,0,{b:.006}),We(.405,.002,.055,ce("#e0c394",.5),0,.281,0)),i.add(e),{time:t=>Math.min(t,4.2),ik(t,n){let s=Math.min(n,4.7),r=t.hold("L",A()),a=t.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=A(0,0,.4+.42),c=A(.02,0,.4+.55),h=ve(s,2.1,2.6),u=ve(s,4.9,5.4),d=l.clone();s>=2.3&&s<5.25?(d=o.clone().add(A(0,-.16,.03)),d.y=Math.max(0,d.y)):s>=5.25&&(d=(this.e||c).clone().setY(0)),s>=2.3&&s<5.25&&(this.e=d.clone()),e.position.copy(d);let f=ve(s,1.3,2.1)*(1-ve(s,5.2,5.8));t.hand("L",d.clone().add(A(.235,.15,-.04)),f),t.hand("R",d.clone().add(A(-.235,.15,-.04)),f),t.grip.L=t.grip.R=.25},look:()=>e.position.clone().add(A(0,.2,0))}}},axe:{clip:"axe",set:"park",legs:0,cam:[3.7,1.4,-.5,.35,.95],build(i){let e=new K;e.add(yt(.013,.016,.75,Gt("plank",1),0,.35,0,{n:12}),We(.03,.09,.17,ce("#8a2f28",.35,.6),0,.71,.03,{b:.008}),We(.012,.1,.03,In(),0,.71,.125,{b:.004})),i.add(e),i.add(He(new ft(.24,.27,.4,28),Gt("bark",2,1),0,.2,.85),yt(.235,.235,.01,Gt("plank",1),0,.402,.85));let t=[-1,1].map(n=>{let s=He(new ft(.085,.085,.32,20,1,!1,n>0?0:Se,Se),Gt("bark",1,1),0,.565,.85);return i.add(s),s});return{ik(n,s){let r=n.hold("L",A()),a=n.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=s%2.2/2.2,c=ve(l,.05,.55)*(1-ve(l,.62,.76)),h=A(0,Zt(.95,1.75,c),Zt(.36,.02,c)),u=A(0,Zt(-.25,.75,c),Zt(1,-.65,c)).normalize();e.position.copy(h).addScaledVector(u,-.12),e.quaternion.setFromRotationMatrix(new ut().lookAt(A(),u,A(0,1,0))).multiply(Xt(1,0,0,-Se/2)),e.quaternion.setFromUnitVectors(A(0,1,0),u),n.grab("R",h.clone().addScaledVector(u,.14)),n.grab("L",h.clone().addScaledVector(u,-.06)),n.grip.L=n.grip.R=1;let d=s%4.4,f=d>1.67?ve(d,1.67,1.95):0;t.forEach((p,_)=>{let m=_?1:-1;p.position.set(m*f*.34,.565+.12*Math.sin(f*Se)-f*.3*(f>.99?1:f),.85),p.rotation.z=-m*f*1.4})},look:()=>A(0,.6,.85)}}},wave:{clip:"idle",legs:1,cam:[2.7,1.45,-.3,.3,1.12],gaze:"cam",smile:.8,build(){return{ik(i,e){let t=i.wp[i.ix["uparm.R"]],n=ve(e,0,.7),s=t.clone().add(A(-.2+.13*Math.sin(e*7),.43,.2));i.hand("R",s,n,t.clone().add(A(-.5,-.05,.1))),i.grip.R=.03;let r=i.ix["hand.R"];i.turn(r,Xt(0,0,1,.35*Math.sin(e*7-.6)*n))}}}},clap:{clip:"idle",legs:1,cam:[2.6,1.45,-.35,.35,1.1],gaze:"cam",smile:.8,build(){return{ik(i,e){let t=e*3.1%1,n=.045+.14*Math.pow(Math.abs(Math.cos(t*Se)),1.4),s=i.wp[i.ix.spine01].clone().add(A(0,-.08+.02*Math.sin(e*3),.36));i.hand("L",s.clone().add(A(n,0,-.04)),1),i.hand("R",s.clone().add(A(-n,.01,-.04)),1),i.grip.L=i.grip.R=.05}}}},sleep:{clip:"idle",set:"bedroom",lie:1,cam:[2.7,1.75,.75,.45,.55],shut:1,build(i,e){let t=Gt("cloth",3,3,{color:"#8fa6bd",rough:.95});t.side=xt;let n=new tt(1.72,1.45,60,50).rotateX(-Se/2),s=n.attributes.position,r=s.array.slice(),a=He(n,t,e.lie.x,.57,e.lie.z+.45);return i.add(a),{ik(o,l){let c=.5+.5*Math.sin(l*1.35);for(let h=0;h<s.count;h++){let u=r[h*3]-.37,d=r[h*3+2],f=Math.exp(-Math.pow(u/.31,4))*(.255+.018*c*Math.exp(-Math.pow((d+.55)/.3,2))-.05*ve(d,-.1,.35)*(1-ve(d,.42,.6)))+Math.exp(-Math.pow(u/.2,4)-Math.pow((d-.56)/.13,2))*.12,p=Math.max(0,Math.abs(u)-.8);s.setY(h,f+.012*Math.sin(u*14+d*5)+.01*Math.sin(d*17+u*4)-p*2.2)}s.needsUpdate=!0,n.computeVertexNormals()}}}},sit:{clip:"idle",set:"room",seat:1,at:i=>i.seat?i.seat.clone().setY(0):A(0,0,.1),seatH:.55,cam:[2.7,1.3,-.35,.3,.85],build(i,e){return e.seat||(_d(i,0,.02).position.y=(e.gy||0)+.07),{ik(t,n){for(let[s,r]of[["L",1],["R",-1]]){let a=t.wp[t.ix["shin."+s]];t.hand(s,a.clone().add(A(r*.035,.165,-.19)),1),t.grip[s]=.28}}}}},laugh:{clip:"laugh",legs:0,cam:[2.7,1.45,-.3,.35,1.12],smile:1,mouth:i=>.35+.35*Math.abs(Math.sin(i*9))},cry:{clip:"cry",legs:0,cam:[2.5,1.4,-.4,.2,1.1],sad:1,shut:.6},sad:{clip:"cry2",legs:0,cam:[2.5,1.45,-.35,.25,1.15],sad:1},angry:{clip:"angry",legs:0,cam:[2.9,1.45,-.35,.35,1.1],frown:1,talk:1},jump:{clip:"jump",legs:0,cam:[3.6,1.2,-.4,.4,.95],set:"park",smile:.6,air:1},dance:{clip:"dance2",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},dance2:{clip:"dance",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},stretch:{clip:"stretch",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park"},exercise:{clip:"jacks",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park",air:1},box:{clip:"box",legs:0,cam:[3.3,1.35,-.5,.4,.98],grip:1.15,frown:.4}},__ovr=(()=>{const box=(g,w,h,d,c,x,y,z)=>g.add(We(w,h,d,ce(c,.55),x,y,z,{b:.04})),ball=(g,r,c,x,y,z,s)=>g.add(He(new Le(r,18,12),ce(c,.5),x,y,z,{s})),H=(B,s,f,u,x)=>B.hand(s,po(B,f,u,x),1);
Wi.drive={...Wi.drive,build(g){const R="#c0392b",K_="#15171c";box(g,1.35,.42,2.5,R,0,.52,.35);box(g,1.3,.2,.8,R,0,.82,1.15);box(g,1.3,.32,.45,R,0,.86,-.72);
for(const x of[-.64,.64]){box(g,.06,.85,.07,K_,x,1.34,.82);box(g,.06,.85,.07,K_,x,1.34,-.62);box(g,.07,.12,1.3,R,x,.76,.12)}box(g,1.36,.08,1.55,R,0,1.8,.1);
for(const x of[-.68,.68])for(const z of[-.55,1.2]){ball(g,.3,K_,x,.3,z,[.4,1,1]);ball(g,.13,"#c9ced6",x*1.14,.3,z,[.3,1,1])}for(const x of[-.45,.45])ball(g,.09,"#fff3b0",x,.6,1.6,[1,1,.4]);box(g,.42,.06,.06,K_,0,1.0,.55);box(g,.06,.06,.2,K_,0,.96,.64);
return{ik(B,s){const k=.04*Math.sin(s*2);H(B,"L",.38,-.38,.16+k);H(B,"R",.38,-.38,-.16+k)}}}};
Wi.clotheshop={clip:"idle",set:"mall",legs:1,cam:[3.8,1.35,-.5,.35,.98],build(g){const M="#9aa0a8";box(g,1.1,.04,.05,M,.95,1.55,-.45);for(const x of[.42,1.48])box(g,.05,1.55,.05,M,x,.78,-.45);
["#e74c3c","#3498db","#f1c40f","#9b59b6","#2ecc71"].forEach((c,n)=>{const x=.55+n*.2;box(g,.02,.1,.02,M,x,1.5,-.45);box(g,.09,.5,.42,c,x,1.18,-.45);box(g,.09,.12,.6,c,x,1.36,-.45)});
const bag=c=>{const q=new K;g.add(q);box(q,.3,.34,.16,c,0,-.26,0);box(q,.015,.13,.015,"#222222",-.07,-.04,0);box(q,.015,.13,.015,"#222222",.07,-.04,0);return q},a=bag("#e84a7f"),b=bag("#f5a623");
return{ik(B){a.position.copy(po(B,.06,-.72,.34));b.position.copy(po(B,.06,-.72,-.34));H(B,"L",.06,-.72,.34);H(B,"R",.06,-.72,-.34)}}}};
const Wi_t=Wi.teach.build;Wi.teach={...Wi.teach,build(...q){const r=Wi_t(...q)||{};return{...r,ik(B,s){H(B,"R",.3,-.34+.05*Math.sin(s*1.7),-.36);H(B,"L",.24,-.46,.2)}}}};
})(),zc=(i,e)=>{let t=Js(256,128,(s,r,a)=>{if(s.fillStyle=e?"#d9762b":"#f7f7f4",s.fillRect(0,0,r,a),e){s.strokeStyle="#2a1a10",s.lineWidth=2.5,s.beginPath(),s.moveTo(0,a/2),s.lineTo(r,a/2);for(let o=0;o<4;o++)s.moveTo(o*64,0),s.lineTo(o*64,a);s.stroke()}else{s.fillStyle="#1d1f22";for(let o=0;o<4;o++)for(let l=0;l<5;l++){s.beginPath();let c=(l+.5*(o%2))*r/5+12,h=(o+.5)*a/4,u=1/Math.max(.35,Math.sin((o+.5)/4*Se));for(let d=0;d<6;d++)s.lineTo(c+Math.cos(d*1.257)*10*u,h+Math.sin(d*1.257)*10);s.fill()}}}),n=He(new Le(.115,36,24),new Dt({map:t,roughness:.45}),0,.115,.6);return i.add(n),n};function xo(i,e,t,n,s,r,a,o){return{ik(l,c){let[h,u]=t(c),d=typeof r=="function"?r(c):r,f=typeof a=="function"?-a(c):a*-Math.sin(c*2.2),p=l.gp;h.add(p),u.add(p);let _=u.clone().sub(h).normalize();if(l.turn(l.ix.spine05,Xt(1,0,0,d*.45)),l.turn(l.ix.spine03,Xt(1,0,0,d*.55)),l.turn(l.ix.spine03,Xt(0,1,0,f*.6)),l.turn(l.ix.spine01,Xt(0,1,0,f*.4)),i.position.copy(h),i.quaternion.setFromUnitVectors(A(0,1,0),_),o){let v=A(1,0,0).addScaledVector(_,-_.x).normalize();i.quaternion.setFromRotationMatrix(new ut().makeBasis(v,_,v.clone().cross(_)))}let m=h.clone().addScaledVector(_,n*l.H/1.75),g=h.clone().addScaledVector(_,s*l.H/1.75);l.grab("L",m),l.grab("R",g),l.grip.L=l.grip.R=.95,this.e=h,e&&e.forEach((v,x)=>{let y=(c*.9+Ve(x))%1;v.position.set(h.x+(Ve(x*3)-.5)*.5,.03+y*.16,h.z+(Ve(x*5)-.5)*.4),v.scale.setScalar(.07+y*.2),v.material.opacity=.14*Math.sin(y*Se)})},look(){return this.e||A(0,0,.8)}}}var Yr=(i,e,t,n)=>yt(i,i,e,t,0,0,0,{n:10,...n}),po=(i,e,t,n=0)=>A(n,t,e).applyQuaternion(i.wr[i.ix.head]).add(i.wp[i.ix.head]),mo=(i,e,t,n=.5)=>{i.position.copy(e).lerp(t,n),i.quaternion.setFromUnitVectors(A(0,1,0),t.clone().sub(e).normalize())},Td=i=>i.hold("L",A()).add(i.hold("R",A())).multiplyScalar(.5),vp=(i,e,t,n,s,r,a,o)=>({ik(l,c){let h=Math.sin(c*a),u=po(l,t+.004*h,n+r[1]*h,s+r[0]*h);l.grab(e,u.clone().add(A(e==="R"?-.075:.075,-.045,.03))),l.grip[e]=.85,mo(i,l.hold(e,A()),u,.55)}}),M_=["#c9743f","#4f86b5","#d9b04a","#5f9a6a"];Object.assign(Wi,{tower:{clip:"kick",set:"park",legs:0,once:1,len:6.4,ahead:2.1,cam:[6.6,1.6,1.25,.8,.8],build(i){let e=zc(i,0),t=Array.from({length:10},(s,r)=>{let a=We(.3,.3,.3,ce(M_[r%4],.7),0,0,0,{b:.012});return i.add(a),a}),n=2.62;return{time:s=>Math.min(s%6.4,3.7)*.82,ik(s,r){let a=r%6.4,o=A();Zs("tower",0,Math.max(0,a-n),o,e.quaternion),e.position.copy(o).add(A(-.05,0,.62)),t.forEach((l,c)=>{Zs("tower",c+1,Math.max(0,a-n),l.position,l.quaternion),l.position.add(A(-.05,0,.62))}),this.p=e.position.clone()},look(){return this.p}}}},bowl:{clip:"idle",set:"room",legs:.6,once:1,len:6.2,at:()=>A(-.1,0,-1.5),ahead:2.2,cam:[4.8,1.8,-.03,-.12,.35],smile:.7,build(i){let e=He(new Le(.108,34,22),ce("#28407e",.18,.1));i.add(e),i.add(We(1.15,.014,5.2,ce("#dcb57c",.3),-.15,.014,.55,{b:.002}));let t=[[0,0],[.055,0],[.06,.06],[.045,.14],[.024,.22],[.022,.26],[.033,.31],[.03,.36],[0,.38]].map(l=>new de(l[0],l[1])),n=new Fs(new Ls(t.slice(1,-1)).getPoints(24),22),s=ce("#fbf8f2",.25),r=ce("#c3342c",.4),a=Array.from({length:10},()=>{let l=new K;return l.add(He(n,s),He(new ft(.0235,.0245,.014,20),r,0,.235,0)),i.add(l),l}),o=1.55;return{ik(l,c){let h=c%6.2,u=l.gp,d=u.x+.02-.19,f=u.z+.62,p=ve(h,.2,.95)*(1-ve(h,1.05,1.55)),_=h<o?Zt(.25,-1,p):.55*(1-ve(h,2.1,3)),m=ve(h,.7,1.45)*(1-ve(h,1.9,2.8));l.turn(l.ix.spine05,Xt(1,0,0,.62*m)),l.turn(l.ix.spine03,Xt(1,0,0,.35*m));let g=l.wp[l.ix["uparm.R"]],v=A(d,Math.max(.2,g.y-.56*Math.cos(_)),g.z+.56*Math.sin(_));if(h<o){let y=ve(h,1.3,1.55);v.lerp(A(d,.24,f),y)}l.grab("R",v,h<2.6?1:1-ve(h,2.6,3.2)),l.grip.R=h<o?.55:.25,h<o?l.hold("R",e.position).add(A(0,-.05,.02)):(Zs("bowl",0,h-o,e.position,e.quaternion),e.position.add(A(d,.022,f)));let x=Math.max(0,h-o);a.forEach((y,S)=>{Zs("bowl",S+1,x,y.position,y.quaternion),y.position.add(A(d,.022,f))}),this.p=h<o?A(d,.3,f+4):e.position.clone()},look(){return this.p}}}},domino:{clip:"idle",set:"dining",legs:1,len:6,at:()=>A(.3,0,.4),cam:[2.2,1.6,-.4,.35,.98],aim:"hands",smile:.6,build(i,e){let t=e.desk,n=Array.from({length:26},(s,r)=>{let a=We(.029,.06,.009,ce(["#f4efe4","#d8463b","#3f7fb8","#e0ab35"][r%4],.35),0,0,0,{b:.0015});return i.add(a),a});return{ik(s,r){let a=r%6,o=Math.max(0,a-1.25),l=A(0,t.y,t.z-.18);n.forEach((f,p)=>{Zs("domino",p,o,f.position,f.quaternion),f.position.add(l)});let c=l.clone().add(A(.66,.055,-.02)),h=ve(a,.4,1.15)*(1-ve(a,1.6,2.4)),u=A(.52,t.y+.22,t.z-.5).lerp(c,h);s.turn(s.ix.spine05,Xt(1,0,0,.2)),s.hand("L",u.add(A(.07,.03,-.05)),1),s.grip.L=.45,s.hand("R",A(.05,t.y+.04,t.z-.38),1),s.grip.R=.15;let d=0;for(;d<25&&Jr.domino&&o>.3+d*.069;)d++;this.p=n[d].position.clone()},look(){return this.p},spot:A(0,t.y+.1,t.z-.15)}}},sew:{clip:"idle",set:"room",seat:1,seatH:.55,at:i=>i.seat?i.seat.clone().setY(0):A(),cam:[2.1,1.4,-.4,.35,.95],aim:"chest",build(i){let e=new tt(.34,.3,14,12),t=e.attributes.position;for(let o=0;o<t.count;o++)t.setZ(o,.02*Math.sin(t.getX(o)*22)+.015*Math.sin(t.getY(o)*31)-.35*t.getX(o)*t.getX(o));e.computeVertexNormals();let n=Gt("cloth",2,2,{color:"#c9566b"});n.side=xt;let s=He(e,n),r=Yr(.0012,.05,In()),a=He(new ft(9e-4,9e-4,1,6),ce("#fff",.8));return i.add(s,r,a),{ik(o,l){let c=o.gp,h=A(c.x+.05,.86,c.z+.36);s.position.copy(h),s.rotation.set(-1.05,0,.1),o.grab("L",h.clone().add(A(.13,-.02,-.02)));let u=l%2.2/2.2,d=ve(u,.25,.6)*(1-ve(u,.72,.98)),f=h.clone().add(A(-.02-.26*d,.03+.17*d,.01+.03*d));o.grab("R",f.clone().add(A(-.03,.015,-.01))),o.grip.R=.9,o.grip.L=.7,r.position.copy(f),r.rotation.set(.3,0,.9);let p=h.clone().add(A(-.02,.01,0)),_=f.distanceTo(p);a.scale.y=Math.max(.01,_),mo(a,p,f)},look:(o,l)=>A(l.gp.x+.04,.88,l.gp.z+.36)}}},shake:{clip:"idle",legs:1,cam:[2.7,1.45,-.25,.3,1.12],smile:.9,build(i,e){return{ik(t,n){let s=t.gyaw,r=ve(n,.3,1.1)*(1-ve(n%7,5.6,6.6)*(n>5?1:0)),a=t.gp.clone().add(A(Math.sin(s)*.37,1+.035*Math.sin(n*9)*ve(n,1.1,1.4)*(1-ve(n,3.4,4))*r,Math.cos(s)*.37));t.grab("R",a,r),t.grip.R=.3+.45*r}}}},dough:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.08],aim:"hands",build(i){let e=A(.52,.915,.55),t=ce("#efdcb4",.75),n=He(new Le(.12,40,26),t,e.x,e.y+.05,e.z);return i.add(n,He(new wn(.27,40).rotateX(-Se/2),ce("#fbf7ee",.95,0,{transparent:!0,opacity:.75}),e.x,e.y+.002,e.z,{c:!1})),{ik(s,r){let a=r*.75%1,o=Math.pow(Math.sin(a*Se),2),l=.07*Math.sin(a*2*Se);n.scale.set(1.05+.22*o,.62-.24*o,1+.28*o),n.position.set(e.x,e.y+.062-.02*o,e.z+l*.5),n.rotation.y=Math.floor(r*.75)*.8+a*.2,s.turn(s.ix.spine03,Xt(1,0,0,.1+.12*o));for(let[c,h]of[["L",1],["R",-1]])s.hand(c,A(e.x+h*.055,e.y+.15-.055*o,e.z-.12+l),1),s.grip[c]=.35},look:()=>e.clone(),spot:e.clone().add(A(0,.1,0))}}},plant:{clip:"plant",set:"garden",legs:0,cam:[3.2,1.25,-.5,.4,.62],build(i){let e=Bn(i,.02,.55,.55);return e.position.y=-.1,i.add(He(new wn(.36,28).rotateX(-Se/2),Gt("sand",2,2,{color:"#6b4a32",rough:1,bump:4}),.02,.014,.55,{c:!1})),{ik(t,n){let s=.05*Math.sin(n*2.6);for(let[r,a]of[["L",1],["R",-1]])t.hand(r,A(.02+a*(.13+s*.6),.13+.03*Math.cos(n*2.6+a),.5+s*a),.9),t.grip[r]=.4},look:()=>A(.02,.1,.55)}}},planttree:{clip:"plant",set:"field",legs:0,cam:[3.6,1.3,-.5,.4,.72],build(i){return Mc(i,.34,.5,1.25,.17).children.forEach((t,n)=>{n>0&&n<6&&(t.visible=!1)}),i.add(He(new Le(.34,24,12),Gt("sand",2,2,{color:"#5d4029",rough:1,bump:4}),.34,-.03,.5,{s:[1,.32,1]})),{ik(t,n){let s=.05*Math.sin(n*2.2);for(let[r,a]of[["L",1],["R",-1]])t.hand(r,A(.3+a*(.15+s*.5),.16+.03*Math.cos(n*2.2+a),.45+s*a),.9),t.grip[r]=.35},look:()=>A(.34,.2,.5)}}},hat:{clip:"hat",legs:1,once:1,cam:[2.3,1.5,-.3,.35,1.3],smile:.8,build(i){let e=Gt("cloth",2,2,{color:"#2f4f77"}),t=new K,n=He(new Le(.105,30,16,0,7,0,Se/2),e,0,0,0,{s:[.96,.92,1.12]}),s=He(new ft(.1,.1,.007,30,1,!1,-Se/2,Se),e,0,.004,.085,{s:[.92,1,1.05]});return t.add(n,s),i.add(t),{time:r=>Math.min(r,2.75),ik(r,a){let o=po(r,.004,.064),l=ve(a,1.2,1.75);if(a<1.75&&a>.45){let c=Td(r).add(A(0,.02,0));t.position.copy(c).lerp(o,l)}else t.position.copy(a<=.45?Td(r).add(A(0,.05,.05)):o);t.quaternion.copy(r.wr[r.ix.head]),r.grip.L=r.grip.R=a<2?.7:.3}}}},fish:{clip:"idle",set:"beach",legs:1,at:()=>A(0,0,-6.6),yaw:Se*.86,cam:[4.4,1.75,.75,.35,1.05],build(i){let e=He(new ft(.004,.013,2.3,10),Gt("plank",1,1,{color:"#8a5a34"})),t=He(new ft(.0022,.0022,1,6),ce("#eef3f6",.4)),n=He(new Le(.045,16,12),ce("#e0392f",.35));return i.add(e,t,n),{ik(s,r){let a=s.gp,o=.22*Math.pow(Math.max(0,Math.sin(r*.8)),8),l=A(a.x+.02,1.02,a.z-.36),c=A(.16,.62+o,-1).normalize(),h=l.clone().addScaledVector(c,2.1);e.position.copy(l).addScaledVector(c,.95),e.quaternion.setFromUnitVectors(A(0,1,0),c),s.grab("R",l.clone().addScaledVector(c,.1)),s.grab("L",l.clone().addScaledVector(c,-.13)),s.grip.L=s.grip.R=.95,n.position.set(h.x+.1,.05+.025*Math.sin(r*2.3)-o*.3,h.z-3.2),t.scale.y=n.position.distanceTo(h),mo(t,h,n.position),this.b=n.position},look(){return this.b||A(0,0,-12)}}}},film:{clip:"idle",legs:1,cam:[2.3,1.5,-.55,-.1,1.25],build(i){let e=new K;return e.add(We(.155,.076,.01,ce("#15171a",.2,.4),0,0,0,{b:.004}),yt(.011,.011,.004,ce("#2b3340",.05,.6),-.055,.018,.007,{r:[Se/2,0,0]})),i.add(e),{ik(t,n){let s=.35*Math.sin(n*.55);t.turn(t.ix.spine03,Xt(0,1,0,s*.5));let r=po(t,.36,-.02);e.position.copy(r),e.rotation.set(0,t.gyaw+s*.5,0),e.updateMatrixWorld(),t.grab("R",e.localToWorld(A(-.085,-.012,-.012))),t.grab("L",e.localToWorld(A(.085,-.012,-.012))),t.grip.L=t.grip.R=.6,this.p=r},look(){return this.p}}}},text:{clip:"idle",legs:1,cam:[1.9,1.5,-.4,.3,1.28],aim:"chest",build(i){let e=new K;return e.add(We(.074,.152,.009,ce("#15171a",.2,.4),0,0,0,{b:.004}),He(new tt(.066,.14),new Pt({color:"#dfeaf6"}),0,0,.0052,{c:!1,v:!1})),i.add(e),{ik(t,n){let s=t.wp[t.ix.spine01].clone().add(A(-.02,.02,.31).applyAxisAngle(A(0,1,0),t.gyaw));e.position.copy(s),e.rotation.set(-.75,t.gyaw+Se,0,"YXZ"),t.grab("L",s.clone().add(A(.03,-.035,0))),t.grab("R",s.clone().add(A(-.045+.012*Math.sin(n*9),-.01+.03*Math.sin(n*5.3),.012))),t.grip.L=.75,t.grip.R=.5,this.c=s},look(){return this.c}}}},teeth:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.35,.3,1.42],aim:"head",build(i){let e=new K;return e.add(Yr(.005,.17,ce("#3a9bd0",.35)),We(.012,.028,.012,ce("#fff",.8),.007,.075,0,{b:.003})),i.add(e),{...vp(e,"R",.118,-.032,-.005,[.02,.006],15),post(t,n){t.face[t.fi.wide]=.7,t.face[t.fi.jaw]=.09}}}},shave:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.45,.25,1.42],aim:"head",build(i){let e=new K;return e.add(Yr(.007,.12,ce("#2c3440",.3)),We(.042,.012,.014,In(),0,.062,0,{b:.003})),i.add(e),vp(e,"R",.082,-.055,-.062,[.006,.034],2.6)}},comb:{clip:"idle",set:"bedroom",legs:1,cam:[1.8,1.6,-.45,.3,1.42],aim:"head",smile:.5,build(i){let e=new K;e.add(We(.012,.17,.006,ce("#5a2f1c",.4),0,0,0,{b:.002}));for(let t=0;t<15;t++)e.add(We(.03,.0025,.003,ce("#5a2f1c",.4),-.018,-.075+t*.0107,0,{b:.001}));return i.add(e),{ik(t,n){let s=n*.65%1,r=s<.7?s/.7:1-(s-.7)/.3,a=s<.7?0:.05*Math.sin((s-.7)/.3*Se),o=.55-r*1.75,l=po(t,.06-r*.16,.135-.1*r*r+a,-.05-.035*r-a);t.grab("R",l.clone().add(A(-.035,0,.015)),1,t.wp[t.ix["uparm.R"]].clone().add(A(-.6,.05,.1))),t.grip.R=.8,mo(e,t.hold("R",A()),l,.6)}}}},archery:{clip:"idle",set:"park",legs:1,cam:[4,1.45,.95,.6,1.05],build(i){let e=Gt("plank",1),t=new K,n=new Ci([A(0,-.72,-.18),A(0,-.45,-.03),A(0,0,0),A(0,.45,-.03),A(0,.72,-.18)]);t.add(He(new Oi(n,40,.012,8),e)),i.add(t);let s=[0,1].map(()=>{let a=He(new ft(.0022,.0022,1,6),ce("#f4efe2",.6));return i.add(a),a}),r=new K;return r.add(Yr(.0045,.74,e),He(new wt(.01,.03,8),In(),0,.385,0),We(.028,.07,.002,ce("#c9402f",.7),0,-.33,0,{b:8e-4})),i.add(r),{ik(a,o){let l=o%5,c=ve(l,.6,2.2),h=l>2.7,u=a.gp,d=A(u.x-.62,1.36,u.z+.1),f=A(-1,.02,0).normalize(),p=d.clone().addScaledVector(f,-.22-.44*c*(h?0:1)-(h?.32*(1-ve(l,3,3.8)):0));a.turn(a.ix.spine05,Xt(0,1,0,-1.05)),a.grab("R",d),a.grab("L",h?d.clone().addScaledVector(f,-.5+.25*ve(l,3,4)):p),a.grip.R=.95,a.grip.L=h?.3:.9,t.position.copy(d),t.rotation.set(0,-Se/2,0);let _=h?d.clone().addScaledVector(f,-.18):p;s.forEach((v,x)=>{let y=d.clone().add(A(.18,x?.72:-.72,0));v.scale.y=y.distanceTo(_),mo(v,y,_)});let m=h?(l-2.7)*22:0,g=_.clone().addScaledVector(f,.35+m);r.visible=l>.35&&m<30,r.position.copy(g),r.quaternion.setFromUnitVectors(A(0,1,0),f)},look:(a,o)=>A(o.gp.x-6,1.4,o.gp.z)}}},rake:{clip:"idle",set:"garden",legs:1,cam:[4.1,1.45,-.35,.4,.82],build(i){let e=new K,t=Gt("plank",1),n=ce("#4e6a45",.5,.4);e.add(yt(.012,.012,1.5,t,0,.79,0,{n:12}),We(.36,.022,.022,n,0,.05,0,{b:.006}));for(let o=0;o<11;o++)e.add(yt(.004,.003,.09,n,-.17+o*.034,.005,.012,{n:6}));i.add(e);let s=new bn(new wn(.035,7),ce("#c9812f",.8,0,{side:xt}),70),r=new Ut,a=new Ae;for(let o=0;o<70;o++)r.position.set((Ve(o)-.5)*1.5,.03+.03*Ve(o*2),.55+Ve(o*3)*.8),r.rotation.set(-1.4+Ve(o*5)*.8,Ve(o*7)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,a.set(["#c9812f","#a8542a","#d9a93f"][o%3]));return s.castShadow=!0,i.add(s),xo(e,null,o=>{let l=o*.55%1,c=l<.62?ve(l,0,.62):1-ve(l,.62,1);return[A(-.03,.05+(l>.62?.12*Math.sin((l-.62)/.38*Se):0),1.25-.6*c),A(.16,1.2,.28-.05*c)]},1.18,.74,.24,.05)}},vacuum:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.1,1.45,-.35,.4,.82],build(i){let e=new K,t=ce("#b43a34",.3),n=ce("#22252a",.4);return e.add(yt(.014,.014,1.12,In(),0,.6,0,{n:14}),We(.3,.07,.2,n,0,.035,.02,{b:.02}),yt(.06,.07,.34,t,0,.42,.05),We(.03,.16,.03,n,0,1.17,-.02,{b:.01})),i.add(e),xo(e,null,s=>{let r=Math.sin(s*1.7);return[A(-.05+.3*Math.sin(s*.5),0,.85+.3*r),A(.14,1.05,.3+.12*r)]},1.13,.8,.22,.05)}},iron:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.1),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i){i.add(We(1.25,.035,.36,Gt("cloth",4,2,{color:"#d8dde4"}),0,.88,.66,{b:.015}));for(let r of[-1,1])i.add(yt(.013,.013,1.12,In(),0,.44,.66,{r:[0,0,r*.72],n:10}));let e=Gt("cloth",4,2,{color:"#6d9ac4"});i.add(We(.62,.012,.42,e,.02,.905,.66,{b:.005}));let t=new K,n=new Ln;n.moveTo(-.05,-.1),n.lineTo(.05,-.1),n.quadraticCurveTo(.055,.04,0,.13),n.quadraticCurveTo(-.055,.04,-.05,-.1),t.add(He(new Tn(n,{depth:.05,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005}).rotateX(-Se/2),ce("#e6e9ee",.3)),We(.024,.024,.13,ce("#2f6fa8",.4),0,.105,.02,{b:.01}),We(.024,.06,.02,ce("#2f6fa8",.4),0,.075,.07,{b:.006})),i.add(t);let s=Nd(i,A(0,.94,.66),7,.8);return{ik(r,a){let o=.2*Math.sin(a*1.5),l=.66+.09*Math.sin(a*.75);t.position.set(o,.915,l),t.rotation.y=-Se/2+.12*Math.cos(a*.75),t.updateMatrixWorld(),r.turn(r.ix.spine03,Xt(1,0,0,.12)),r.grab("R",t.localToWorld(A(0,.108,.02))),r.hand("L",A(.27,.94,.52),1),r.grip.R=.95,r.grip.L=.15,s(a),this.p=t.position},look(){return this.p},spot:A(0,1,.62)}}},wipe:{clip:"idle",set:"dining",legs:1,at:()=>A(0,0,.44),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i,e){let t=e.desk||A(0,.75,.95),n=We(.15,.022,.12,Gt("cloth",2,2,{color:"#e0b83f"}),0,0,0,{b:.01});return i.add(n),{ik(s,r){let a=A(-.05+.27*Math.cos(r*2.2),t.y+.012,t.z-.17+.09*Math.sin(r*2.2)+.03*Math.sin(r*.6));n.position.copy(a),n.rotation.y=.3*Math.sin(r*2.2),s.turn(s.ix.spine05,Xt(1,0,0,.22)),s.turn(s.ix.spine03,Xt(1,0,0,.16)),s.hand("R",a.clone().add(A(0,.055,-.1)),1),s.hand("L",A(.34,t.y+.05,t.z-.33),1),s.grip.R=.25,s.grip.L=.15,this.p=a},look(){return this.p},spot:A(0,t.y+.1,t.z-.1)}}},pray:{clip:"idle",legs:1,cam:[2.2,1.48,-.35,.3,1.2],shut:.8,build(){return{ik(i,e){let t=i.wp[i.ix.spine01].clone().add(A(0,.03+.004*Math.sin(e*1.2),.27).applyAxisAngle(A(0,1,0),i.gyaw));for(let[n,s]of[["L",1],["R",-1]]){let r=A(s*.085,0,0).applyAxisAngle(A(0,1,0),i.gyaw);i.hand(n,t.clone().add(r),1,i.wp[i.ix["uparm."+n]].clone().add(A(s*.2,-.7,-.05))),i.grip[n]=.12}i.turn(i.ix.head,Xt(1,0,0,.22))}}}},umbrella:{clip:"walk",go:1,set:"street",cam:[4.1,1.45,.95,.4,1.1],travel:1,build(i){let e=new K,t=new Le(.62,8,8,0,7,0,1.12),n=Gt("cloth",3,3,{color:"#b5342f"});return n.side=xt,e.add(He(t,n,0,.32,0,{s:[1,.8,1]}),Yr(.008,.95,ce("#2a2320",.4))),e.children[1].position.y=.36,i.add(e),{ik(s,r){let a=s.gdir||0,o=s.wp[s.ix["uparm.R"]].clone().add(A(.07,-.2+.012*Math.sin(r*5.7),.3).applyAxisAngle(A(0,1,0),a));s.grab("R",o),s.grip.R=.95,e.position.copy(o),e.rotation.set(.1,0,.03*Math.sin(r*2.8))}}}},swat:{clip:"swat",legs:.8,cam:[2.7,1.5,-.4,.35,1.18],build(i){let e=He(new Le(.006,8,6),ce("#111",.5));return i.add(e),{ik(t,n){let s=po(t,.3,.02);e.position.copy(s).add(A(.2*Math.sin(n*2.9)+.05*Math.sin(n*17),.13*Math.sin(n*3.7)+.03*Math.sin(n*23),.1*Math.cos(n*2.3))),this.p=e.position},look(){return this.p}}}},baby:{clip:"idle",legs:1,cam:[2.1,1.5,-.4,.3,1.2],smile:.9,build(i){let e=new K,t=Gt("cloth",3,3,{color:"#f2d9b8"});e.add(He(new Qn(.075,.2,8,24).rotateZ(Se/2),t,.02,0,0,{s:[1,.95,1]}),He(new Le(.057,26,20),ce("#d9a27c",.6),-.165,.03,.012),He(new Le(.0615,26,18,0,7,0,1.5),ce("#e9bf8f",.9),-.172,.034,.004,{r:[0,0,.9]}));for(let n of[-1,1])e.add(He(new jt(.008,.0014,6,14,Se),ce("#5a3324",.8),-.168+n*.019,.034,.0675,{r:[0,0,Se],c:!1}));return i.add(e),{ik(n,s){let r=n.wp[n.ix.spine01].clone().add(A(0,-.07,.21)),a=.09*Math.sin(s*1.5);n.turn(n.ix.spine05,Xt(0,1,0,a)),e.position.copy(r).add(A(a*.4,.01*Math.sin(s*3),0)),e.rotation.set(-.35,0,-.16+a*.4),n.hand("R",e.position.clone().add(A(.07,-.075,-.02)),1,n.wp[n.ix["uparm.R"]].clone().add(A(-.3,-.6,.1))),n.hand("L",e.position.clone().add(A(-.03,-.085,.05)),1,n.wp[n.ix["uparm.L"]].clone().add(A(.35,-.6,.05))),n.grip.L=n.grip.R=.45,this.c=e.position},look(){return this.c.clone().add(A(-.15,.04,.02))}}}},throw:{clip:"throw",set:"park",legs:0,once:1,cam:[4.6,1.4,1.05,.75,.95],build(i){let e=zc(i,1);return e.scale.setScalar(.72),Ed(e,3.4,1.5,A(-.15,.32,1),9,0,"throw")}},frisbee:{clip:"frisbee",set:"beach",legs:0,once:1,cam:[4.6,1.4,.85,.6,.95],build(i){let e=He(new ft(.13,.125,.022,36),ce("#e2542f",.35));return i.add(e),Ed(e,4.6,1.9,A(-.1,.2,1),7,1)}},pitch:{clip:"pitch",set:"park",legs:0,once:1,cam:[4.4,1.4,1,.7,.95],build(i){let e=He(new Le(.037,20,14),ce("#f8f6f0",.6));return i.add(e),Ed(e,5,2.85,A(0,.1,1),16,0,"pitch")}},toss:{clip:"idle",set:"park",legs:1,cam:[2.8,1.45,-.4,.35,1.1],smile:.7,build(i){let e=He(new Le(.04,22,16),ce("#d8382f",.4));return i.add(e),{ik(t,n){let s=n%1.15/1.15,r=t.gp,a=A(r.x-.2,1.08,r.z+.36);t.grab("R",a.clone().add(A(0,s<.14?-.06+s*.9:s>.88?-(s-.88)*.5:0,0)));let o=hi((s-.12)/.78);e.position.copy(a).add(A(0,.045+3*o*(1-o)*.72,0)),(s<.12||s>.9)&&e.position.copy(t.hold("R",A())).add(A(0,.04,0)),t.grip.R=.35,this.p=e.position},look(){return this.p}}}},golf:{clip:"golf",set:"park",legs:0,once:1,cam:[4,1.35,-.35,.2,.9],build(i){let e=new K;e.add(Yr(.007,.98,In()),We(.1,.035,.045,ce("#2b2f36",.3,.6),.03,-.49,.01,{b:.01}),yt(.011,.012,.24,ce("#1b1b1d",.8),0,.4,0)),i.add(e);let t=He(new Le(.0215,16,12),ce("#fff",.4),0,.022,.55);return i.add(t),{time:n=>n%5.2*.95,ik(n,s){let r=s%5.2,a=Td(n),o=n.wp[n.ix.spine01],l=a.clone().sub(o).normalize();l.y>-.2;let c=r*.95,h=l.clone().lerp(A(0,-1,.22),c<1.5?.65:.12).normalize();e.position.copy(a).addScaledVector(h,.32),e.quaternion.setFromUnitVectors(A(0,1,0),h.clone().negate()),n.grab("L",a.clone().addScaledVector(h,-.03)),n.grab("R",a.clone().addScaledVector(h,.06)),n.grip.L=n.grip.R=.98;let u=r-2.95;u>0?t.position.set(u*17,.022+u*9-4.9*u*u*1.2,.55):t.position.set(0,.022,.55),t.visible=t.position.y>0}}}},weights:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.5),cam:[4.3,1.4,-.35,.35,1.22],frown:.4,build(i){let e=new K,t=ce("#1d1f23",.5,.3);e.add(yt(.014,.014,1.7,In(),0,0,0,{r:[0,0,Se/2],n:14}));for(let n of[-1,1])for(let[s,r]of[[.7,.2],[.75,.16]])e.add(yt(r,r,.045,t,n*s,0,0,{r:[0,0,Se/2],n:36}));return i.add(e),{ik(n,s){let r=s%3.4/3.4,a=ve(r,.08,.42)*(1-ve(r,.62,.95)),o=n.gp,l=n.H*(.83+.345*a),c=o.z+.2-.13*a;e.position.set(o.x,l+.004*Math.sin(s*30)*a,c);for(let[h,u]of[["L",1],["R",-1]])n.grab(h,A(o.x+u*.31,l,c),1,n.wp[n.ix["uparm."+h]].clone().add(A(u*.45,-.5,.2))),n.grip[h]=1.05}}}},flex:{clip:"flex",legs:0,cam:[3.3,1.4,-.35,.35,1.02],grip:1.1},scared:{clip:"scared",legs:.7,cam:[2.6,1.48,-.35,.3,1.15],scare:1},cold:{clip:"cold",legs:.7,set:"park",cam:[2.6,1.48,-.35,.3,1.15],sad:.3,build(i){return{ik(e,t){e.turn(e.ix.spine03,Xt(0,0,1,.012*Math.sin(t*48)))}}}},joy:{clip:"joy",legs:.6,cam:[3.1,1.42,-.35,.35,1.08],smile:1.3},argue:{clip:"argue",legs:.8,cam:[2.6,1.46,-.3,.3,1.15],frown:1,talk:1},hang:{clip:"idle",set:"room",legs:1,yaw:Se,at:()=>A(-.42,0,-1.95),cam:[2.9,1.6,.7,.3,1.4],build(i){let e=new K;return e.add(We(.36,.46,.03,Gt("plank",1),0,0,0),He(new tt(.29,.39),ce("#e9d9b0",.8),0,0,.018),yt(.07,.07,.002,ce("#cf5b3c",.8),.07,.03,.02,{r:[Se/2,0,0]})),i.add(e),{ik(t,n){let s=n%9,r=ve(s,.3,1.8),a=.09*Math.sin(s*2.6)*(1-ve(s,3.2,5.6))*r,o=A(-.36,Zt(1.25,1.62,r),Zt(-2.25,-2.55,r));e.position.copy(o),e.rotation.set(0,0,a),e.updateMatrixWorld();let l=ve(s,6.2,7.4);for(let[c,h]of[["L",-1],["R",1]])t.grab(c,e.localToWorld(A(h*.185,-.03,.02)),1-l),t.grip[c]=.5},look:()=>A(-.36,1.58,-2.55)}}},march:{clip:"march",set:"street",legs:0,cam:[3.9,1.35,-.5,.35,.95],grip:.9},yoga:{clip:"yoga",set:"park",legs:0,cam:[3.6,1.1,-.9,-.3,.5],build(i){return i.add(We(.75,.012,2.1,ce("#7a5aa8",.9),0,.02,.1,{b:.005})),{ik(e){e.grip.L=e.grip.R=.05}}}},lunge:{clip:"lunge",set:"park",legs:0,cam:[3.8,1.25,-.5,.35,.85],grip:.8},taichi:{clip:"taichi",set:"park",legs:0,cam:[3.9,1.35,-.35,.4,.95],grip:.12},hop:{clip:"hop",set:"park",legs:0,cam:[3.7,1.25,-.4,.4,.9],air:1,smile:.8},traffic:{clip:"traffic",set:"street",legs:.4,cam:[3.6,1.45,-.35,.3,1.05],grip:.08}});function Ed(i,e,t,n,s,r,a){let o=null,l=null;return{time:c=>c%e,ik(c,h){let u=h%e;if(u<t){c.hold("R",i.position),i.position.y+=r?.02:.03,c.grip.R=.7;let d=c.gp;o=A(d.x-.25,(c.gy||0)+1.65,d.z+.45),t-u<.12&&i.position.lerp(o,ve(1-(t-u)/.12))}else{let d=u-t,f=n.clone().normalize(),p=o||A(-.25,1.65,.45);if(a&&Jr[a]){Zs(a,0,d,i.position,i.quaternion),i.position.add(A(p.x,0,p.z)),c.grip.R=.15,this.p=i.position;return}i.position.copy(p).addScaledVector(f,s*d),i.position.y-=(r?.9:4.9)*d*d,i.position.y=Math.max(i.position.y,.1),c.grip.R=.15}i.rotation.y=r?h*18:0,i.rotation.x=r?.1:h*9,this.p=i.position},look(){return this.p}}}function Mp(i,e,t,n,s){let r=/code|program|develop|software|app/.test(s||"");i.fillStyle=r?"#12161f":"#fff",i.fillRect(0,0,e,t),i.fillStyle=r?"#1d2432":"#e8ecf2",i.fillRect(0,0,e,30);let a=0,o=11,l=Math.max(0,Math.floor(n/34)-o+2);for(let c=0;c<o;c++){let h=c+l,u=20+Math.floor(Ve(h*3.3)*16),d=Math.min(u,n-h*34);if(d<=0)break;let f=26+(r?Math.floor(Ve(h)*3)*22:0);for(let p=0;p<d;p++){let _=Math.floor(p/5),m=Ve(h*13+_);i.fillStyle=r?["#7fd1ff","#ffb86b","#9be38a","#d7deea"][m*4|0]:"#30353d",Ve(h*7+p)>.13&&i.fillRect(f,52+c*31,10,r?5:4),f+=14}(c===o-1||n-h*34<u)&&(i.fillStyle=r?"#fff":"#1f5fd0",n%10<6&&i.fillRect(f+2,42+c*31,3,18))}}function bp(i,e,t){let n=String(e||"").toLowerCase(),s=i.board,r=1650,a=640,o=[],l=(..._)=>o.push(_),c=(_,m,g,v,x=1)=>{let y=_;for(let S=0;S<v;S++){let b=[],M=22*x;for(let w=0;w<=5;w++)b.push(y+M*(w/5)*.8,m-13*x*Math.abs(Math.sin(w*1.4+S*2.3))-(Ve(S*3.1)>.6&&w===1?13*x:0));o.push(b),y+=M+(Ve(S*5)>.78?16*x:3)}},h=(_,m,g,v,x,y=g)=>{let S=[];for(let b=0;b<=28;b++){let M=v+(x-v)*b/28;S.push(_+Math.cos(M)*g,m+Math.sin(M)*y)}o.push(S)},u=[];if(/math|algebra|number|geometry|equation|calcul/.test(n)){u=[["a\xB2 + b\xB2 = c\xB2",90,120,74]],l(180,540,180,240),l(180,240,600,540),l(600,540,180,540),l(180,500,220,500,220,540),l(820,200,1200,200),l(820,540,820,170),l(780,500,1280,500);{let _=[];for(let m=0;m<=40;m++)_.push(820+m*11,500-Math.pow(m/40,2)*300);o.push(_)}u.push(["a",130,400,54],["b",380,600,54],["c",420,370,54],["y = x\xB2",1290,240,56])}else if(/scien|biolog|cell|chem|physic|plant/.test(n)){u=[["Cell",90,120,78]],h(480,350,260,0,6.283,190),h(480,350,80,0,6.283,64),h(500,356,26,0,6.283);for(let _=0;_<5;_++)h(330+_*75,240+_*97%220,30,0,6.283,15);l(570,330,860,220),l(720,470,890,500),u.push(["nucleus",880,230,54],["membrane",905,515,54]),h(1370,330,34,0,6.283);for(let _=0;_<3;_++){let m=[];for(let g=0;g<=40;g++){let v=g/40*6.283,x=Math.cos(v)*170,y=Math.sin(v)*56,S=_*1.047;m.push(1370+x*Math.cos(S)-y*Math.sin(S),330+x*Math.sin(S)+y*Math.cos(S))}o.push(m)}}else if(/english|alphabet|letter|grammar|language|bangla/.test(n))u=[["A a",110,230,150],["B b",470,230,150],["C c",830,230,150],["The cat sat on the mat.",110,470,80]],l(100,500,1e3,500),l(1200,180,1500,180,1500,420,1200,420,1200,180);else if(/histor|geograph|map|world|earth/.test(n)){u=[["The Earth",90,120,74]],h(470,370,210,0,6.283);for(let _ of[.35,.7])h(470,370,210*_,0,6.283,210);l(260,370,680,370),l(290,270,650,270),l(290,470,650,470),u.push(["equator",730,385,54]),l(690,370,720,370)}else if(/code|program|comput/.test(n))u=[["for i in range(3):",100,170,72],["    print(i)",100,280,72],["0",980,170,72],["1",980,270,72],["2",980,370,72]];else{let _=String(e||"").replace(/[^\p{L}\p{N} ,.!?'-]/gu,"").trim().slice(0,26);u=[[_?_[0].toUpperCase()+_.slice(1):"Lesson 1",90,130,80]],l(90,160,90+Math.max(300,_.length*40),160),c(90,270,0,26,1.25),c(90,360,0,22,1.25),c(90,450,0,24,1.25),h(1330,320,130,0,6.283),l(1330,190,1330,320,1440,390)}let d=_=>{let m=[0,0];return s.redo(g=>{g.globalAlpha=1,g.fillStyle="#1f4037",g.fillRect(0,0,r,a);for(let x=0;x<14;x++)g.fillStyle="rgba(255,255,255,.012)",g.beginPath(),g.ellipse(Ve(x)*r,Ve(x*2)*a,260,60,Ve(x)*3,0,7),g.fill();g.strokeStyle=g.fillStyle="#f3f1e8",g.lineWidth=5,g.lineCap=g.lineJoin="round",o.items||(o.items=[...o.map(x=>{let y=0,S=x[0];for(let b=2;b<x.length;b+=2)y+=Math.hypot(x[b]-x[b-2],x[b+1]-x[b-1]),S=Math.min(S,x[b]);return{p:x,l:Math.max(y,1),x:S}}),...u.map(x=>({w:x,l:x[0].length*x[3]*.75,x:x[1]}))].sort((x,y)=>Math.floor(x.x/420)-Math.floor(y.x/420)||(y.w?1e6-y.w[2]:y.l)-(x.w?1e6-x.w[2]:x.l)));let v=_*o.items.reduce((x,y)=>x+y.l,0);for(let x of o.items){if(v<=0)break;if(x.w){let y=x.w,S=Math.min(y[0].length,Math.ceil(v/x.l*y[0].length));g.font=`${y[3]}px "Segoe Print","Comic Sans MS","Noto Sans Bengali",cursive`,g.fillText(y[0].slice(0,S),y[1],y[2]);let b=Math.min(1,v/x.l)*y[0].length;m=[y[1]+g.measureText(y[0].slice(0,S-1)).width+(b-S+1)*y[3]*.5,y[2]-y[3]*.3*Math.abs(Math.sin(v*.05))]}else{let y=x.p,S=Math.min(v,x.l);g.beginPath(),g.moveTo(y[0],y[1]);for(let b=2;b<y.length&&S>0;b+=2){let M=Math.hypot(y[b]-y[b-2],y[b+1]-y[b-1])||1,w=Math.min(1,S/M),R=y[b-2]+(y[b]-y[b-2])*w,C=y[b-1]+(y[b+1]-y[b-1])*w;g.lineTo(R,C),m=[R,C],S-=M}g.stroke()}v-=x.l}}),[(m[0]/r-.5)*i.bw,(.5-m[1]/a)*1.28]},f=-1,p=[0,0];return t&&d(1),_=>{let m=Math.round(_*150);return m!==f&&(f=m,p=d(m/150)),p}}var Sp={day:[1,"#fff4e2",3.1,"#dfe9f5","#9b8a76",1.15,1],sunset:[1.05,"#ffb877",3.2,"#c9b6d6","#9a6f56",.95,1],night:[.92,"#ffd9a8",1.7,"#5a6d9c","#3a3440",.85,.6],storm:[1.05,"#e6edf2",1.5,"#b9c6cf","#6d6a63",1.25,.1],mist:[1,"#fff6ea",2,"#dfe6e8","#9a948a",1.3,.4]};async function b_(i){for(let[e,t]of i.cast.entries())await Ap(t.id,t.look||{},i.cast.slice(0,e).filter(n=>Zr(n.id,n.look)===Zr(t.id,t.look)).length);return Cp(i)}function Cp(i){lo(i.seed||7);let e=new K,t=new Ps;e.userData={};let n=Wi[i.cast[0]?.acts[0]?.a]||Wi.stand,s=i.time||"day",r=/park|garden|field|street|beach|market|forest|antarctica|campus|carnival|lighthouse|cabin|lakehouse|boat/.test(i.set);if(!i.keep){let x=i.cast.flatMap(y=>y.acts).map(y=>Wi[y.a]).find(y=>y&&/kitchen|dining|classroom|office|bedroom/.test(y.set||"")&&y!==Wi.drink);x&&i.set!==x.set&&!(/^(cafe|library)$/.test(i.set)&&/dining|office/.test(x.set))&&(i.set==="office"&&x.set==="dining"||(w_.test(i.set)&&/dining|office/.test(x.set)?i.desk=1:i.set=x.set))}{let x=7;for(let y of String(i.set))x=x*31+y.charCodeAt(0)>>>0;lo(x)}if(T_(i.set)(e,{time:s,night:s==="night",dusk:s==="sunset",low:i.low,...i.opt}),i.desk){let x=Ge("plank",2,1),y=/street|market/.test(i.set)?.12:0;for(let M of[...e.children])M.userData.front&&e.remove(M);let S=ti(e,0,.95,1.5,.85,.75,x),b=ai(e,0,.3,0,x);S.position.y=b.position.y=y,S.userData.near=b.userData.near=1,Object.assign(e.userData,{desk:A(0,.75+y,.95),seat:A(0,.48+y,.28),stand:A(0,0,.32)})}if(i.keep&&S_(e,i),i.keep&&(i.bare||i.cast.length&&i.cast.every(x=>x.look&&x.look.nat)))for(let x of[...e.children])(x.userData.front||x.isGroup&&Math.abs(x.position.x)<.75&&x.position.z>-.15&&x.position.z<1.4)&&e.remove(x);i.set==="mall"&&i.cast.some(x=>x.acts.some(y=>y.a==="shop"))&&(Hr(e,0,.72,2.1),e.userData.stand=A(0,0,.08),e.userData.bin=A(0,.9,.68)),lo(i.seed||7),t.add(e);let a=e.userData,o=s==="night"&&/^(street|market|carnival|campus|cabin|lakehouse)$/.test(i.set)?[1.15,"#ffd2a0",3,"#7d86b8","#6b5a48",1.7,.8]:s==="night"&&r?[1.15,"#c6d4ff",2.6,"#7f92c8","#4a5268",2.1,.3]:Sp[s]||Sp.day,l=new Dr(o[1],r?o[2]*1.15:o[2]*.72),c=new Wa(o[3],o[4],r?o[5]*1.1:o[5]*.95),h=new Dr(r?o[3]:s==="night"?"#8ea6e0":"#eaf2ff",r?.5:1.25);l.castShadow=!0,l.shadow.mapSize.set(2048,2048);let u=r?5.5:3.4;if(Object.assign(l.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:.5,far:30}),l.shadow.bias=-35e-5,l.shadow.normalBias=.012,l.shadow.radius=r?2.5:5,t.add(l,l.target,c,h,h.target),a.lamp&&!r){let x=new Ya("#ffc27a",s==="night"?7:2.6,7,2);x.position.copy(a.lamp),t.add(x)}let d=i.weather;if(r){let x={mist:.045,storm:.02,sunset:.008,night:.012}[s]||.0045;t.fog=new Ma(Vi[s==="day"?"day":s][2],x)}let f=new Br(an),p=new Ps;if(r)Pi(p,null,s);else{p.background=new Ae("#8f8a82").multiplyScalar(s==="night"?.25:.75);let x=(y,S,b,M,w,R,C)=>{let P=new ln(new tt(M,w),new Pt({color:new Ae(R).multiplyScalar(C),side:xt}));P.position.set(y,S,b),P.lookAt(0,0,0),p.add(P)};x(2,2,-5,3,3,s==="night"?"#3a4a78":"#dcecff",s==="night"?1:7),x(-4,4,4,3,2,"#fff1dc",4.5),x(4,3,3,2,2,"#fff",2),x(0,-3,0,9,9,"#6b5a48",.7)}let _=f.fromScene(p,.03,.1,300);t.environment=_.texture,t.environmentIntensity=r?.62:.6,f.dispose();let m=[];for(let x of i.cast){let y=kc[Zr(x.id,x.look||{},m.filter(b=>Zr(b.c.id,b.c.look||{})===Zr(x.id,x.look||{})).length)];if(!y)throw Error("person "+x.id);t.add(y.group);let S=[];for(let b of x.acts){let M=!!y.nat,w=M?bd[b.a]||bd.stand:Wi[b.a]||Wi.stand,R=new K;t.add(R);let C=w.build?w.build(R,a,{obj:b.obj||""}):{};if(w.bowl){let P=x.off||[0,0,0],z=a.stand||A();R.add(He(new ft(.13,.1,.07,28),ce("#3f7fb8",.4),z.x+P[0],(a.gy||0)+.035,z.z+P[2]+.5),He(new ft(.112,.112,.012,28),ce(b.a==="drink"?"#bfe3f2":"#b9793f",.5),z.x+P[0],(a.gy||0)+.066,z.z+P[2]+.5))}S.push({D:w,b:C,pg:R,x:b})}m.push({a:y,c:x,parts:S})}let g=new Xn(32,1,.08,r?400:40),v={sc:t,g:e,U:a,sun:l,rim:h,L:m,cam:g,sp:i,out:r,K:o,last:-9};return v.free=()=>{C_(v);for(let x of m)x.a.group.parent===t&&t.remove(x.a.group);t.traverse(x=>{if(x.isMesh||x.isSprite){x.geometry?.dispose?.();for(let y of[].concat(x.material||[])){if(!m.some(S=>Object.values(S.a.mats).includes(y)))for(let S of["map","bumpMap"])y[S]?.isCanvasTexture&&y[S]!==Dd&&y[S].dispose();y.dispose?.()}}}),_.dispose()},v}function S_(i,e){let t=i.userData,n=t.gy||0,s=new Set(e.cast.filter(c=>!(c.look&&c.look.nat)).flatMap(c=>c.acts).map(c=>[(Wi[c.a]||{}).set,c.a])),r=c=>[...s].some(([h,u])=>c.test(h||"")&&!/^(drink|teeth|shave|comb|baby|shake)$/.test(u)),a=c=>[...s].some(h=>c.test(h[1])),o=()=>{for(let c of[...i.children])(c.userData.front||c.isGroup&&Math.abs(c.position.x)<.75&&c.position.z>-.15&&c.position.z<1.4)&&i.remove(c);t.chair&&(t.chair.visible=!1)},l=c=>{for(let h of c)h.position.y+=n,h.userData.near=2,i.add(h)};if(a(/^(cook|chop|mixbowl|pour|dough)$/)&&!t.hob){o();let c=Ge("marble",2,1,{rough:.24,bump:.1,color:"#d9d6d0"}),h=new K;h.add(We(2.2,.84,.7,ce("#f1ede4",.55),0,.42,.62),We(2.36,.05,.86,c,0,.885,.62));for(let d=0;d<4;d++)h.add(We(.5,.7,.014,ce("#e8e3d7",.5),-.795+d*.53,.44,.977,{b:.005}));let u=new K;u.add(We(.62,.012,.5,ce("#0d0e10",.12,.2),0,.916,0,{b:.005}));for(let d of[-.15,.16])u.add(He(new jt(.075,.007,8,28).rotateX(Se/2),ce("#27282b",.4,.7),d,.935,0));if(u.position.set(-.28,0,.6),h.add(u),h.position.set(0,0,0),n){let d=new K;d.add(h),d.userData.near=2,i.add(d),d.position.y=n}else h.userData.near=2,i.add(h);Object.assign(t,{top:.91+n,hob:A(-.12,.94+n,.6),board0:A(.42,.912+n,.52),stand:A(0,0,-.05)})}else if(r(/dining|office/)&&!t.desk){o();let c=Ge("plank",2,1),h=ti(i,0,.95,1.5,.85,.75,c),u=ai(i,0,.3,0,c);h.position.y=u.position.y=n,h.userData.near=u.userData.near=2,Object.assign(t,{desk:A(0,.75+n,.95),seat:A(0,.48+n,.28),stand:A(0,0,.32)})}if(a(/^(wash)$/)&&e.set!=="kitchen"){let c=new K;c.add(We(1.3,.86,.6,ce("#50706f",.5),1.35,.43,-1.99),We(1.38,.04,.66,Ge("marble",2,1,{rough:.24,color:"#d9d6d0"}),1.35,.89,-1.97),We(.62,.03,.42,ce("#9aa0a4",.3,.9),1.35,.905,-1.97),He(new jt(.1,.013,10,24,Se),In(),1.35,1.16,-2.12,{r:[0,Se/2,0]}),yt(.013,.013,.26,In(),1.35,1.03,-2.22,{n:10})),c.position.y=n,c.userData.near=2,i.add(c)}if(a(/^(chalk|teach)$/)&&!t.bpos){let u=Js(1650,640,f=>{f.fillStyle="#1f4037",f.fillRect(0,0,1650,640)}),d=new K;for(let f of[...i.children])(f.isGroup||f.userData.front)&&f.position.z>-2.05&&f.position.z<1.2&&Math.abs(f.position.x)<2.1&&i.remove(f);d.add(We(3.3+.1,1.38,.04,Ge("plank",3,1),-.35,1.62,-1.35+.03),He(new tt(3.3,1.28),new Dt({map:u,roughness:.85}),-.35,1.62,-1.35+.056,{c:!1}),We(3.3+.1,.03,.1,Ge("plank",3,1),-.35,.93,-1.35+.08));for(let f of[-1,1])d.add(yt(.025,.025,1.7,In(),-.35+f*1.5,.85,-1.35));d.position.y=n,d.userData.near=2,i.add(d),Object.assign(t,{board:u,bpos:A(-.35,1.62+n,-1.35+.06),bw:3.3,bz:.95,stand:A(.75,0,-1.35+1)})}if(a(/^(window|hang)$/)&&!/^(room|dining)$/.test(e.set)){let c=new K;c.add(We(3.4,2.7,.06,ce("#dfe3dc",.95),-1,1.35,-2.66)),a(/^window$/)&&c.add(We(1.5,1.3,.05,ce("#f3f0ea",.6),-1.6,1.62,-2.6),We(1.36,1.16,.02,ce("#a9d3ea",.08,.1,{emissive:"#8fc0e0",emissiveIntensity:.35}),-1.6,1.62,-2.572),We(.04,1.16,.03,ce("#f3f0ea",.6),-1.6,1.62,-2.565)),c.position.y=n;for(let h of[...i.children])h.isGroup&&h.position.z>-2.7&&h.position.z<-.6&&Math.abs(h.position.x+1)<1.7&&i.remove(h);c.userData.near=2,i.add(c)}if(a(/^sleep$/)&&!t.lie){o();let c=Ge("plank",2),h=d=>Ge("cloth",3,3,{color:d}),u=new K;u.add(We(1.7,.25,2.1,c,0,.2,0),We(1.64,.22,2.02,h("#f3f1ec"),0,.42,0,{b:.07}),We(1.78,.95,.07,c,0,.55,-1.06));for(let d of[-1,1])u.add(We(.62,.14,.4,h("#fff"),d*.38,.58,-.78,{b:.065}));u.position.set(0,0,.1);for(let d of[...i.children])d.isGroup&&Math.abs(d.position.x)<1.4&&d.position.z>-1.4&&d.position.z<1.5&&i.remove(d);u.userData.near=2,i.add(u),t.lie=A(0,.6,.1),t.bed=u,n&&(u.position.y=0)}}var w_=/^(apartment|mansion|mall|filmset|airport|hotel|haunted|forest|antarctica|campus|carnival|lighthouse|cabin|lakehouse|boat|hospital|station|park|beach|garden|bedroom|room|classroom|street|market|shop|gym|stage|field)$/,T_=i=>Cn[i]||Cn.room,Ys=Wr(),Ad=Wr();function wp(i,e,t,n,s){let r=t.time?t.time(n):n,a=m_(e.clip,r,{once:e.once,rate:s.rate});if(e.calm&&(vs.idle.at(3+Math.sin(n*.4)*1.5,js),Pc(a,js,e.calm,a)),e.legs&&g_(a,n,e.legs),e.lie){for(let o of Rp)a.q[o].identity();for(let[o,l]of[["L",1],["R",-1]])for(let c of["Arm","ForeArm","Hand"])a.q[ci[o+c]].copy(Xt(0,0,1,-l*1.5))}return e.seat&&x_(a,e.seatH||.48,i.hip),a}var Oc=(i,e)=>.55*Math.sin(i*1.1+e)+.3*Math.sin(i*2.3+e*2)+.15*Math.sin(i*3.7+e*3),E_=3,Ip=/^(talk|listen|stand|wave|clap|laugh|cry|shake|phone|text)$/,Bc=(i,e)=>i.L.map(t=>{let n=t.parts.find(s=>e<s.x.t1)||t.parts[t.parts.length-1];return Ip.test(n.x.a)?"c":n.x.a+(n.x.obj||"")}).join("."),A_=(i,e)=>{let t=Bc(i,e),n=[...new Set(i.L.flatMap(a=>a.parts.map(o=>o.x.t0)))].sort((a,o)=>a-o),s=n.find(a=>Bc(i,a+.001)===t)??0,r=n.find(a=>a>s&&Bc(i,a+.001)!==t);return[s,r??s+4]},Rd=i=>i.pl??=!!i.sp.style&&i.sp.style!=="real"||!i.sp.live&&!i.L.some(e=>e.parts.some(t=>t.D.aim==="board"||/chalk|teach/.test(t.x.a)));function R_(i,e,t,n,s,r){let a=i.plates??=new Map,o=[t,n,s.toFixed(2),...e.position.toArray().map(u=>u.toFixed(3)),...e.quaternion.toArray().map(u=>u.toFixed(4)),e.fov,i.nv,i.lb??=i.L.some(u=>u.parts.some(d=>d.D.aim==="board"||/chalk|teach/.test(d.x.a)))].join()+(i.lb?r.toFixed(2):""),l=a.get(o);if(l)return a.delete(o),a.set(o,l),l;let c=[];for(let u of i.sc.children)u!==i.g&&!u.isLight&&!(u.target&&!1)&&u.type!=="Object3D"&&u.visible&&(c.push(u),u.visible=!1);e.aspect=t/n*s,e.clearViewOffset(),e.updateProjectionMatrix();let h=Math.min(an.capabilities.maxTextureSize,Math.round(t*s/2)*2);l=Fd.plate(i.sc,e,h,n,{drawn:1,anime:2}[i.sp.style]||0);for(let u of c)u.visible=!0;for(a.set(o,l);a.size>E_;){let[u,d]=a.entries().next().value;d.depthTexture?.dispose(),d.paint?.dispose(),d.dispose(),a.delete(u)}return l}var C_=i=>{for(let e of(i.plates||new Map).values())e.depthTexture?.dispose(),e.paint?.dispose(),e.dispose();i.plates=null};function Ud(i,e,t,n,s={}){if(Rd(i)&&!i.g.userData.pace&&(i.g.userData.pace=1,/park|garden|field|forest|campus|cabin/.test(i.sp.set)))for(let ie of i.g.children)(ie.isGroup||ie.userData.near)&&ie.position.z>-1.9&&!ie.userData.near&&Math.abs(ie.position.x)<8&&(ie.visible=!1);for(let ie of i.L)ie.a.group.parent!==i.sc&&i.sc.add(ie.a.group);let r=n-i.last,a=r>0&&r<.2;i.last=n,is.t.value=n,is.w.value=i.sp.time==="storm"?3:1;let o=i.U,l=[],c=null,h=0;i.L.forEach((ie,Te)=>{let B=ie.a,he=ie.c,me=ie.parts.findIndex(ae=>n<ae.x.t1);me<0&&(me=ie.parts.length-1);let ye=ie.parts[me],ne=ye.D,Xe=Math.max(0,n-ye.x.t0)+(ye.x.ph||0);ie.parts.forEach((ae,pe)=>ae.pg.visible=pe===me||pe===me+1&&!1);let qe=ne.at&&!(ye.x.a==="fish"&&!/beach|lighthouse/.test(i.sp.set)),lt=(he.at?A(...he.at):qe?ne.at(o):o.stand&&!ne.go?o.stand.clone():A()).clone(),vt=(he.yaw??0)+(ne.yaw||0);lt.y=o.gy||0,ne.seat&&!he.at&&!ne.at&&lt.copy(o.seat?o.seat.clone().setY(0):A()),B.grip.L=B.grip.R=typeof ne.grip=="number"?ne.grip:.28,B.face.fill(0);let Ct=wp(B,ne,ye.b,Xe,{rate:1});Ys.p.copy(Ct.p),Ct.q.forEach((ae,pe)=>Ys.q[pe].copy(ae));let F=0,Jt=null;if(ne.go){let ae=i.L[0],pe=ae.parts.find(at=>n<at.x.t1)||ae.parts[ae.parts.length-1],Ne=vs[ne.clip].sp*(i.sp.keep&&Te&&pe.D.clip===ne.clip&&pe.D.go?ae.a.hip:B.hip);if(F=Ne*n,!i.out||i.g.userData.pace){let at=i.out&&!/street|market|boat|lakehouse/.test(i.sp.set),xe=i.half=(s.asp||e/t)<1&&!i.out?1.25:i.sp.set==="classroom"?1.6:/boat|street|market/.test(i.sp.set)?1.15:at&&Ne>2?3.1:at&&Rd(i)?2.3:1.75,Be=2*xe/Ne,pt=Math.floor(Xe/Be),Re=Xe-pt*Be,Bt=-xe+Re*Ne,tn=pt%2?-1:1,zn=.7,$r=Re<zn/2&&pt?.5+Re/zn:Re>Be-zn/2?(Re-Be+zn/2)/zn:0,jr=i.sp.set==="kitchen"?1.75:i.sp.set==="classroom"?-.75:1.15,Kr=tn*Se/2;Re<zn/2&&pt?Kr=tn*Se/2-tn*Se*(1-ve($r))*1:Re>Be-zn/2&&(Kr=tn*Se/2-tn*Se*ve($r)),Jt=[A(tn*Bt,0,jr),Kr],F=0}}let gt=ie.parts[me-1];if(gt&&Xe<.6&&!!gt.D.seat==!!ne.seat){let ae=wp(B,gt.D,gt.b,n-gt.x.t0,{});Ad.p.copy(ae.p),ae.q.forEach((pe,Ne)=>Ad.q[Ne].copy(pe)),Pc(Ad,Ys,ve(Xe/.6),Ys)}ie.trav=F;let qt=i.sp.set==="beach"&&ne.go,be=qt?Se/2:0,Vt=Jt?Jt[0]:lt.clone().add(A(Math.sin(be)*F,0,Math.cos(be)*F));if(he.off&&Vt.add(A(...he.off)),ye.b.off&&Vt.add(ye.b.off(Xe)),Te===0&&(h=F),ne.lie){B.pose(Ys,A(),0,{stay:1});for(let Be of["L","R"]);B.group.position.set(0,0,0);let ae=Xt(1,0,0,-Se/2),pe=o.lie,Ne=B.wp[0].clone(),at=.5+.5*Math.sin(Xe*1.35);for(let Be=0;Be<B.B.length;Be++)B.wr[Be].premultiply(ae),B.wp[Be].sub(Ne).applyQuaternion(ae).add(A(pe.x+.37,pe.y+.03,pe.z+.12-Math.max(0,1.72-B.H)*.5));let xe=B.ix.head;B.turn(B.ix.neck01,Xt(1,0,0,.28)),B.turn(xe,Xt(0,0,1,0))}else B.pose(Ys,Vt,Jt?Jt[1]:vt+be,{stay:ne.go?1:0});if(B.gy=lt.y,B.gp=Vt,B.now={a:ye.x.a,go:!!ne.go,t:Xe},B.gyaw=Jt?Jt[1]:vt+be,B.gdir=B.gyaw,!ne.lie){let ae=B.feet(lt.y);if(ne.air){let pe=i.L[Te],Ne=pe.lo;if(Ne==null){let at=vs[ne.clip];Ne=1e9;let xe=B.wp.map(Be=>Be.clone());for(let Be=0;Be<at.len;Be+=.12)at.at(Be,js),B.pose(js,Vt,vt,{}),Ne=Math.min(Ne,B.feet(lt.y));pe.lo=Ne,B.pose(Ys,Vt,vt+be,{})}B.lift(-Ne)}else ne.seat?ae<0&&B.lift(0):B.lift(-ae)}if(ne.seat&&!ne.lie)for(let ae of["L","R"]){let pe=B.wp[B.ix["foot."+ae]],Ne=B.J[B.ix["foot."+ae]].y+lt.y;if(Math.abs(pe.y-Ne)>.004){let at=pe.clone().setY(Ne);B.ik("thigh."+ae,"shin."+ae,"foot."+ae,at,1,B.wp[B.ix["shin."+ae]].clone().add(A(0,.1,.5).applyAxisAngle(A(0,1,0),vt)))}}ye.b.ik?.(B,Xe);let nt=gt&&Xe<.35,dt=B.wp[B.ix.head],I=i.cam.position,T=ye.b.look?.(Xe,B);T&&Te===0&&(c=T);let V=he.see!=null&&i.L[he.see]?.a.wp[B.ix.head],_e=ne.gaze==="cam"||he.talk;T?B.look(T,.75):V?B.look(V,.7):ne.gaze==="cam"&&i.cp&&B.look(i.cp.clone(),.65),ne.nod&&B.turn(B.ix.head,Xt(1,0,0,.07*Math.max(0,Math.sin(Xe*2.2))*Math.max(0,Math.sin(Xe*.5))));let q=B.face,se=B.fi,Ee=(n*.31+Te*.37)%1,te=Ee>.955?Math.sin((Ee-.955)/.045*Se):0;q[se.blink]=Math.max(ne.shut||0,te);let Q=s.mouth?.[Te]||0,ge=s.vis?.[Te];if(ge){let ae=.45+.75*Math.sqrt(Math.min(1,Q));q[se.jaw]=Math.max(q[se.jaw],ge.jaw*ae),q[se.wide]=ge.wide*(.6+.4*ae),q[se.round]=Math.max(q[se.round],ge.round*.9),se.press!=null&&(q[se.press]=ge.press,q[se.lipin]=ge.lipin),q[se.brow]=.25*Q*(.5+.5*Math.sin(n*2.1))}else if(Q>0){q[se.jaw]=Math.max(q[se.jaw],Q*.62);let ae=.5+.5*Math.sin(n*11+Te*3);q[se.wide]=Q*.5*ae,q[se.round]=Math.max(q[se.round],Q*.55*(1-ae)),q[se.brow]=.25*Q*(.5+.5*Math.sin(n*2.1))}ne.mouth&&(q[se.jaw]=ne.mouth(Xe)),ye.b.post?.(B,Xe),ne.scare&&(q[se.sad]=.5,q[se.brow]=.9,q[se.jaw]=Math.max(q[se.jaw],.14),q[se.smile]=0);let D=s.mood||he.mood,re=!D&&!ne.sad&&!ne.frown,j=B.H<1.5;q[se.smile]=Math.max(ne.smile||0,D==="happy"||D==="excited"?1.15:D==="sad"||D==="angry"||D==="scared"||ne.sad||ne.frown?0:j?.95:.7),ge&&(q[se.smile]*=1-Math.min(1,.95*ge.round+.35*ge.press),q[se.wide]-=.85*ge.round,q[se.round]=Math.max(q[se.round],ge.round*1.25)),(re||D==="happy"||D==="excited")&&(q[se.frown]=-.55,q[se.brow]=Math.max(q[se.brow],.4)),q[se.sad]=Math.max(ne.sad||0,D==="sad"?.8:D==="scared"?.4:0),(ne.frown||D==="angry")&&(q[se.frown]=Math.max(ne.frown||0,D==="angry"?.9:0)),(D==="scared"||D==="surprised"||D==="excited")&&(q[se.brow]=Math.max(q[se.brow],.7)),s.calm&&!/^(laugh|cry)$/.test(ye.x.a)&&(q[se.smile]=.22*(ge?1-Math.min(1,ge.round+ge.press*.4):1),q[se.sad]=q[se.frown]=0,q[se.brow]=0,ne.scare&&(q[se.jaw]=0)),B.wind??=A();let we=i.out?.012*(1+is.w.value*.5):0;if(B.wind.set(we*(1+Math.sin(n*1.3)),0,-we*.4*Math.sin(n*.9)),ne.go){let ae=vs[ne.clip].sp*B.hip*.012;B.wind.add(A(-Math.sin(be)*ae,0,-Math.cos(be)*ae))}B.commit(a?r:0),a||(B.sway.value.copy(B.wind),B.sv.set(0,0,0)),l.push({a:B,D:ne,p:ye,t:Xe,yaw:vt,pos:Vt})});let u=i.sp.set==="beach",d=u?"x":"z",f=h;i.g.children.forEach(ie=>{ie.userData.z0==null&&(ie.userData.z0=ie.position[d])});let p=o.loop||[],_=o.span;if(o.out&&!o.pace)for(let ie of i.g.children)if(p.includes(ie)){if(_){let Te=ie.userData.z0-f;Te=((Te+_*.7)%_+_)%_-_*.7,ie.position[d]=Te+f}}else if(ie.isInstancedMesh)ie.position[d]=ie.userData.z0+Math.round(f/32)*32,ie.userData.tw||(ie.userData.tw=[-1,1].map(B=>{let he=new bn(ie.geometry,ie.material,ie.count);return he.instanceMatrix=ie.instanceMatrix,he.instanceColor=ie.instanceColor,he.receiveShadow=!0,he.userData.k=B,he.userData.z0=0,i.sc.add(he),he})),ie.userData.tw.forEach(B=>{B.position[d]=ie.position[d]+B.userData.k*22,B.visible=f>0});else if(ie.geometry?.type==="SphereGeometry"||ie.geometry?.type==="ShapeGeometry"||ie.userData.follow)ie.position[d]=ie.userData.z0+f;else if(ie.material?.map&&ie.geometry?.type!=="BoxGeometry"){let Te=ie.geometry.parameters,B=Te.radius?Te.radius*2:u?Te.width:Te.height,he=B/(u?ie.material.map.repeat.x:ie.material.map.repeat.y);ie.position[d]=ie.userData.z0+Math.round(f/he)*he}else ie.position[d]=ie.userData.z0+f;i.g.children.forEach(ie=>{ie.userData.near&&(ie.visible=i.sp.keep&&ie.userData.near!==2?!(i.anyGo??=i.sp.anyGo??i.L.some(Te=>Te.parts.some(B=>B.D.go))):i.sp.keep?!l.some(Te=>Te.D.go)||l.some(Te=>!Te.D.go&&(Te.D.build||Te.D.seat)):!l[0].D.go),ie.userData.sway&&(ie.rotation.x=.012*Math.sin(n*.9+ie.userData.sway))});let m=l[Math.max(0,s.focus??0)]||l[0],g=m.D.cam||Wi.stand.cam,v=i.cam,x=s.asp||e/t,y=Rd(i),S=y?.5:s.p??hi(n/(i.sp.dur||10)),b=S*S*(3-2*S)*.65+S*.35,M=ie=>(m.a.nat&&l.some(Te=>!Te.a.nat)?1.45:Math.max(m.a.H,...l.map(Te=>Te.a.H))>m.a.H+.2&&l.length>1?Math.max(...l.map(Te=>Te.a.H)):m.a.H)/1.68*ie,[w,R,C,P,z]=i.sp.keep&&!m.a.nat&&Ip.test(m.p.x.a)?[2.85,1.42,-.3,.3,1.06]:g;m.D.go&&m.p.x.a!=="fly"&&(!i.out||i.g.userData.pace)&&([w,R,C,P,z]=[3.7,1.45,-.12,.12,.95]);let Y=l.map(ie=>ie.a.wp[ie.a.ix.head]),L=m.D.go&&(!i.out||i.g.userData.pace)?A(y?0:m.pos.x*.55,o.gy||0,m.pos.z):m.D.lie?o.lie.clone().setY(0).add(A(.3,0,-.3)):m.D.go||m.D.air?m.pos.clone():A(m.pos.x,o.gy||0,m.pos.z).lerp(m.a.wp[0].clone().setY(o.gy||0),.5),W=l.length>1&&!(s.focus>0||s.close);W&&(L.set(0,o.gy||0,0),l.forEach(ie=>L.add(A(ie.pos.x,0,ie.pos.z).divideScalar(l.length))),w+=.55*l.length,R=1.4,z=1.12),m.D.ahead&&s.view!=="face"&&!s.close&&(L.z+=m.D.ahead),s.view==="hands"&&m.p.b.spot?(w=1.28,R=m.p.b.spot.y+.62,z=null):s.view==="face"||s.close?(w=1.55,R=1.55,z=1.47,C*=.5,P*=.5):s.view==="wide"&&(w*=1.35);let Z=z==null?m.p.b.spot.clone():L.clone().add(A(0,M(z),0));m.D.aim==="board"&&o.bpos&&Z.lerp(o.bpos,.24),m.D.aim==="hands"&&z!=null&&m.p.b.spot&&Z.lerp(m.p.b.spot,.3+.25*b),m.a.suit&&(m.D.aim==="hands"||m.D.build)&&!m.D.go&&(Z.y+=.07);let G=i.sp.keep&&l.length>1&&!s.close,fe=ie=>ie.D.lie?o.lie.x+.7:ie.pos.x,$=G?(Math.min(...l.map(fe))+Math.max(...l.map(fe)))/2:0,le=x<1?G?45:37:30,ue=(x<1?Math.max(1,1.06/Math.sqrt(x)*.98):1)*(m.D.ahead&&x<1&&i.out?1.4:1);w*=ue*(x<1&&m.D.aim==="hands"&&m.D.build&&!W?.88:1)*(s.view==="hands"?1.05:1)*(m.a.suit?m.D.aim==="hands"||m.D.build?i.sp.style==="block"?1.42:1.3:1.08:1)*(m.a.nat?W&&!l.every(ie=>ie.a.nat)?1:.6:m.a.H<1.45&&!W?.86:1),m.D.aim==="hands"||m.D.build?w*=i.sp.still?1:Zt(1.03,.93,b):w*=Zt(1.02,.98,b);let Oe=Zt(C,P,.5+((s.flip?1-b:b)-.5)*.45)*(m.D.go&&i.sp.set==="street"?-1:1)+(m.D.cy||0);if(s.close&&l.length>1&&m.yaw&&(Oe+=m.yaw*.8),m.D.go&&u&&(Oe=Se/2-Oe),/street|market/.test(i.sp.set)&&!m.D.go&&(Oe=-Math.abs(Oe)),G){let ie=Math.max(...l.map(Te=>Math.abs(fe(Te)-$)))+(l.every(Te=>Te.a.nat)?.42:.5);w=Math.max(w,ie/(Math.tan(le*Se/360)*x)),m.D.go||(Z.x=$),m.D.lie&&(R=2.6*1.68/Math.max(1.2,...l.map(Te=>Te.a.H)),Z.y=.8),x<1&&!l.every(Te=>Te.a.nat)&&(Z.y=Math.min(Z.y,(o.gy||0)+1.02))}v.fov=le,v.aspect=x,v.position.set(Z.x+Math.sin(Oe)*w,(o.gy||0)+M(R)+(m.D.lie,0),Z.z+Math.cos(Oe)*w);let Qe=(y?0:.0035)*(m.D.go?2.4:1);if(v.position.add(A(Oc(n*.8,1)*Qe*1.6,Oc(n*.8,4)*Qe*1.3,0)),!i.out&&o.w&&(v.position.x=hi(v.position.x,-o.w/2+.35,o.w/2-.35),v.position.z=Math.min(v.position.z,G&&x<1?6.2:5.2)),v.lookAt(Z.x+Oc(n*.7,8)*Qe,Z.y+Oc(n*.7,11)*Qe,Z.z),y){let ie=[i.sp.keep?Bc(i,n):i.L.map(he=>{let me=he.parts.findIndex(ye=>n<ye.x.t1);return me<0?he.parts.length-1:me}).join("."),s.view||"",s.close?1:0,s.focus??0,s.flip?1:0,x.toFixed(3)].join("|"),Te=i.cams??={},B=Te[ie];if(!B){if(s.probe)return Te[ie]={p:v.position.clone(),q:v.quaternion.clone(),f:v.fov,L:L.clone()},null;let he=i.L[Math.max(0,s.focus??0)]||i.L[0],me=he.parts.findIndex(Xe=>n<Xe.x.t1);me<0&&(me=he.parts.length-1);let ye=he.parts[me].x;if(i.sp.keep){let[Xe,qe]=A_(i,n);ye={t0:Xe,t1:qe}}let ne=Math.min(ye.t0+.7,(ye.t0+Math.min(ye.t1,ye.t0+2))/2);return Ud(i,e,t,ne,{...s,probe:1,asp:x}),Ud(i,e,t,n,s)}v.position.copy(B.p),v.quaternion.copy(B.q),v.fov=B.f,L.copy(B.L)}v.updateProjectionMatrix(),v.updateMatrixWorld(),i.cp=v.position;let ee=Vi[i.sp.time||"day"]||Vi.day,Ie=i.out?A(...ee[4]).normalize():A(-.5,.95,.72).normalize();i.out&&(i.sp.time||"day")==="day"&&Ie.set(.5,.75,.6).normalize(),/street|market/.test(i.sp.set)&&Ie.set(-.55,.8,.62).normalize(),i.sun.target.position.copy(L).setY(.8),i.sun.position.copy(i.sun.target.position).addScaledVector(Ie,12),i.rim.target.position.copy(L).setY(1.2),i.rim.position.copy(i.rim.target.position).add(A(1.6,2.2,-3));let ze=Math.max(16,Math.round(e*(s.scale||1)/2)*2),Ke=Math.max(16,Math.round(t*(s.scale||1)/2)*2);(an.domElement.width!==ze||an.domElement.height!==Ke)&&an.setSize(ze,Ke,!1);let De=null,et=0,kt=1,st=i.g.children.some(ie=>ie.userData.near&&ie.visible)?1:0;if(i.nv=st,y){let ie=v.position.distanceTo(L.clone().setY(v.position.y)),Te=2*ie*Math.tan(v.fov*Se/360)*x,B=m.D.go,he=G?Math.max(...l.map(lt=>Math.abs(lt.pos.x-$)))+.95:.56,me=B?Math.max(0,(i.half||1.75)+he-Te/2):0,ye=1+2*me/Te,ne=0;if(B){let lt=hi(G?$:m.pos.x,-(i.half||1.75),i.half||1.75);ne=(i.half?lt/i.half:0)*me}i.out&&i.sc.fog&&(i.sc.fog.needsUpdate=!0),De=R_(i,v,ze,Ke,ye,n),kt=1/ye,et=(1-kt)/2+ne/Te*kt;let Xe=1e3*x*ye,qe=Xe*kt;v.setViewOffset(Xe,1e3,et*Xe,0,qe,1e3),v.updateProjectionMatrix(),i.sh||(i.sh=new ln(new tt(16,16).rotateX(-Se/2),new Va({opacity:i.out?i.sp.time==="night"?.3:.5:.32,transparent:!0,depthWrite:!1})),i.sh.receiveShadow=!0,i.sh.renderOrder=-3,i.sc.add(i.sh)),i.sh.position.set(L.x,(o.gy||0)+.014,L.z),i.sh.visible=!0,i.g.visible=!1}else v.view&&v.clearViewOffset();try{let ie={drawn:1,anime:2,stick:3,block:4}[i.sp.style]||0;Fd.render(i.sc,v,ze,Ke,{sty:ie,pl:De,px:et,pk:kt,t:n,ex:i.K[0]*(i.out?.9:.8),warm:i.K[6],sat:i.out?.96:.97,focus:v.position.distanceTo(s.view==="hands"&&m.p.b.spot?m.p.b.spot:m.a.wp[m.a.ix.spine02]),ap:s.nodof||ie?0:m.D.ahead?.25:i.out?1.15:.75})}finally{y&&(i.g.visible=!0,i.sh.visible=!1,v.clearViewOffset(),v.aspect=x,v.updateProjectionMatrix())}return an.domElement}var Ks={load:h_,make:b_,makeNow:Cp,draw:Ud,ACTS:Wi,get lost(){return this._l},set lost(i){this._l=i},ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},person:Ap},Tp={sil:{},aa:{jaw:.62,wide:.2},E:{jaw:.36,wide:.5},I:{jaw:.2,wide:.62},O:{jaw:.44,round:.62},U:{jaw:.18,round:1},PP:{press:1},FF:{lipin:1.5,jaw:.06},TH:{jaw:.2,wide:.1},DD:{jaw:.17,wide:.18},nn:{jaw:.16,wide:.15},kk:{jaw:.24,wide:.1},SS:{jaw:.07,wide:.42},CH:{jaw:.1,round:.5},RR:{jaw:.2,round:.36}},Ep=new Ac,I_=[[/[পফবভমং]/,"PP",1.05],[/[সশষছঝজয]/,"SS",1.15],[/[চ]/,"CH",1],[/[টঠডঢতথদধৎ]/,"DD",1],[/[নণঙঞলঁ]/,"nn",.9],[/[\u09b0\u09dc\u09dd\u098b\u09c3]/,"RR",.9],[/[কখগঘহঃ]/,"kk",1.05],[/[আা]/,"aa",1],[/[অ]/,"O",.9],[/[ইঈিী]/,"I",.95],[/[এঐেৈ]/,"E",.95],[/[উঊুূ]/,"U",.95],[/[ওঔোৌ]/,"O",.95],[/\u09df/,"I",.6]],P_=/[\u0995-\u09b9\u09ce\u09dc-\u09df]/;function D_(i){let e=[],t=[],n=(s,r)=>{e[e.length-1]===s?t[t.length-1]+=r*.6:(e.push(s),t.push(r))};if(/[\u0980-\u09ff]/.test(i)){let s=[...i.normalize("NFC")];s.forEach((r,a)=>{let o=I_.find(l=>l[0].test(r));o&&(n(o[1],o[2]),P_.test(r)&&!/[া-্]/.test(s[a+1]||" ")&&/[ক-হ]/.test(s[a+1]||"")&&n("O",.55))})}else for(let s of Ep.preProcessText(i).split(/\s+/)){if(!s)continue;let r=Ep.wordsToVisemes(s);r.visemes.forEach((a,o)=>n(a,r.durations[o])),t.length&&(t[t.length-1]+=.12)}return{V:e,D:t,n:t.reduce((s,r)=>s+r,0)}}function L_(i,e,t){let n=String(i).split(/(?<=[.!?।,;:…])\s+|\s+[—–-]\s+/).map(D_).filter(d=>d.V.length);if(!n.length)return null;let s=e&&e.length?e.length:Math.max(1,Math.round(t*30)),r=d=>e&&e.length?e[d]:1,a=[],o=-1,l=0;for(let d=0;d<s;d++)r(d)>.05?(o<0&&(o=d),l=0,a.end=d):o>=0&&++l>=5&&(a.push([o,a.end+1]),o=-1,l=0);for(o>=0&&a.push([o,a.end+1]),a.length||(a=[[0,s]]);a.length>n.length;){let d=1e9,f=0;for(let p=1;p<a.length;p++){let _=a[p][0]-a[p-1][1];_<d&&(d=_,f=p)}a[f-1][1]=a[f][1],a.splice(f,1)}let c=[],h=[],u=(d,f)=>{let p=d.reduce((g,v)=>g+v.n,0),_=(f[1]-f[0])/30,m=f[0]/30;for(let g of d)g.V.forEach((v,x)=>{let y=g.D[x]/p*_;c.push(m),h.push(v),m+=y});c.push(m),h.push("sil")};if(a.length===n.length)n.forEach((d,f)=>u([d],a[f]));else{let d=n.reduce((_,m)=>_+m.n,0),f=a.reduce((_,m)=>_+m[1]-m[0],0),p=0;a.forEach((_,m)=>{let g=[],v=(_[1]-_[0])/f*d;for(;p<n.length&&(m===a.length-1||v>n[p].n*.5||!g.length&&n.length-p>a.length-1-m);)v-=n[p].n,g.push(n[p++]);g.length&&u(g,_)})}return{T:c,V:h}}function N_(i,e){let t={jaw:0,wide:0,round:0,press:0,lipin:0};if(!i||!i.T.length)return t;let n=0,s=i.T.length;for(;s-n>1;){let d=n+s>>1;i.T[d]<=e?n=d:s=d}let r=(d,f)=>{let p=Tp[d]||Tp.sil;for(let _ in p)t[_]+=p[_]*f};if(e<i.T[0]){let d=ve(1-(i.T[0]-e)/.09);return r(i.V[0],d),t}let a=i.T[n+1]??i.T[n]+.1,o=Math.min(.055,(a-i.T[n])/2+.012),l=hi((e-i.T[n]+o)/(2*o)),c=hi((a-e+o)/(2*o)),h=ve(l),u=ve(c);return r(i.V[n],Math.min(h,u)),h<1&&n&&r(i.V[n-1],1-h),u<1&&i.V[n+1]&&r(i.V[n+1],1-u),t}Ks.visemes=L_;Ks.shapeAt=N_;var U_=Ks;export{Wi as ACTS,Ks as api,U_ as default,Ud as draw3,h_ as load,b_ as make,Cp as makeNow,N_ as shapeAt,L_ as visemes};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
