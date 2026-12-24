var cp=Object.defineProperty;var hp=(i,e)=>{for(var t in e)cp(i,t,{get:e[t],enumerable:!0})};var uu=0,sh=1,fu=2;var As=1,pu=2,br=3,Ti=0,An=1,mt=2,Rs=0,wr=1,Da=2,rh=3,ah=4,mu=5;var Cs=100,gu=101,xu=102,_u=103,yu=104,vu=200,Mu=201,Su=202,bu=203,oh=204,lh=205,wu=206,Tu=207,Eu=208,Au=209,Ru=210,Cu=211,Iu=212,Pu=213,Lu=214,Do=0,ar=1,No=2,or=3,Uo=4,Fo=5,Oo=6,Bo=7,ch=0,Du=1,Nu=2,li=0,hh=1,dh=2,uh=3,fh=4,ph=5,mh=6,gh=7,qc="attached",Uu="detached",xh=300,Is=301,Tr=302,hl=303,dl=304,Qi=1e3,Mi=1001,ko=1002,vn=1003,Fu=1004;var Na=1005;var Vn=1006,ul=1007;var zi=1008;var Wn=1009,_h=1010,yh=1011,Er=1012,fl=1013,Xn=1014,ii=1015,qn=1016,pl=1017,ml=1018,Ps=1020,vh=35902,Mh=35899,Sh=1021,bh=1022,ci=1023,ki=1026,Gi=1027,gl=1028,xl=1029,rs=1030,_l=1031;var yl=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,vl=35840,Ml=35841,Sl=35842,bl=35843,wl=36196,Tl=37492,El=37496,Al=37488,Rl=37489,ka=37490,Cl=37491,Il=37808,Pl=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,kl=37817,zl=37818,Gl=37819,Vl=37820,Hl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,za=36285,Jl=36286;var ea=2300,zo=2301,Po=2302,Yc=2303,Zc=2400,Jc=2401,$c=2402;var Ou=3200,wh=3201;var $l=0,Bu=1,Vi="",yn="srgb",xs="srgb-linear",ta="linear",Dt="srgb";var Lo=7680;var ku=519,zu=512,Gu=513,Vu=514,Th=515,Hu=516,Wu=517,Eh=518,Ah=519,Rh=35044;var Ch="300 es",ai=2e3,lr=2001;function dp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=na("canvas");return i.style.display="block",i}var Ed={},cr=null;function ia(...i){let e="THREE."+i.shift();cr?cr("log",e,...i):console.log(e,...i)}function qu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=qu(i);let e="THREE."+i.shift();if(cr)cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=qu(i);let e="THREE."+i.shift();if(cr)cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gs(...i){let e=i.join(" ");e in Ed||(Ed[e]=!0,et(...i))}function Yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zu={[Do]:Do,[No]:Oo,[Uo]:Uo,[or]:Fo,[ar]:ar,[Oo]:No,[Bo]:Bo,[Fo]:or},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=1234567,$r=Math.PI/180,hr=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Ih(i,e){return(i%e+e)%e}function fp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function gp(i,e=1){return e-Math.abs(Ih(i,e*2)-e)}function xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vp(i,e){return i+Math.random()*(e-i)}function Mp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(Ad=i);let e=Ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(i){return i*$r}function wp(i){return i*hr}function Tp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lh(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dh(i,e){if(e.constructor===Float32Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ga={DEG2RAD:$r,RAD2DEG:hr,generateUUID:Ei,clamp:xt,euclideanModulo:Ih,mapLinear:fp,inverseLerp:pp,lerp:Kr,damp:mp,pingpong:gp,smoothstep:xp,smootherstep:_p,randInt:yp,randFloat:vp,randFloatSpread:Mp,seededRandom:Sp,degToRad:bp,radToDeg:wp,isPowerOfTwo:Tp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:Ap,normalize:Dh,denormalize:Lh},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new U,Rd=new hn,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],y=s[4],_=s[7],T=s[2],S=s[5],M=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*m+o*y+l*S,r[6]=a*g+o*_+l*M,r[1]=c*x+h*v+u*T,r[4]=c*m+h*y+u*S,r[7]=c*g+h*_+u*M,r[2]=d*x+f*v+p*T,r[5]=d*m+f*y+p*S,r[8]=d*g+f*_+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new ht,Cd=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:ta,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var bt=Rp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=na("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=na("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sc(s[a].image)):r.push(Sc(s[a]))}else r=Sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Ip=0,bc=new U,En=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Vn,a=zi,o=ci,l=Wn,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ei(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=xh;En.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,T=(g+1)/2,S=(h+d)/4,M=(u+x)/4,b=(p+m)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=M/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=M/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Lp)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Zi.crossVectors(n,Qn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Zi.crossVectors(n,Qn)),Zi.normalize(),io.crossVectors(Qn,Zi),s[0]=Zi.x,s[4]=io.x,s[8]=Qn.x,s[1]=Zi.y,s[5]=io.y,s[9]=Qn.y,s[2]=Zi.z,s[6]=io.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],_=n[11],T=n[15],S=s[0],M=s[4],b=s[8],P=s[12],C=s[1],N=s[5],k=s[9],X=s[13],D=s[2],W=s[6],Y=s[10],V=s[14],ce=s[3],Z=s[7],ae=s[11],oe=s[15];return r[0]=a*S+o*C+l*D+c*ce,r[4]=a*M+o*N+l*W+c*Z,r[8]=a*b+o*k+l*Y+c*ae,r[12]=a*P+o*X+l*V+c*oe,r[1]=h*S+u*C+d*D+f*ce,r[5]=h*M+u*N+d*W+f*Z,r[9]=h*b+u*k+d*Y+f*ae,r[13]=h*P+u*X+d*V+f*oe,r[2]=p*S+x*C+m*D+g*ce,r[6]=p*M+x*N+m*W+g*Z,r[10]=p*b+x*k+m*Y+g*ae,r[14]=p*P+x*X+m*V+g*oe,r[3]=v*S+y*C+_*D+T*ce,r[7]=v*M+y*N+_*W+T*Z,r[11]=v*b+y*k+_*Y+T*ae,r[15]=v*P+y*X+_*V+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*d,y=o*f-c*u,_=o*d-l*u,T=a*f-c*h,S=a*d-l*h,M=a*u-o*h;return t*(x*v-m*y+g*_)-n*(p*v-m*T+g*S)+s*(p*y-x*T+g*M)-r*(p*_-x*S+m*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,y=t*l-s*a,_=t*c-r*a,T=n*l-s*o,S=n*c-r*o,M=s*c-r*l,b=h*x-u*p,P=h*m-d*p,C=h*g-f*p,N=u*m-d*x,k=u*g-f*x,X=d*g-f*m,D=v*X-y*k+_*N+T*C-S*P+M*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(o*X-l*k+c*N)*W,e[1]=(s*k-n*X-r*N)*W,e[2]=(x*M-m*S+g*T)*W,e[3]=(d*S-u*M-f*T)*W,e[4]=(l*C-a*X-c*P)*W,e[5]=(t*X-s*C+r*P)*W,e[6]=(m*_-p*M-g*y)*W,e[7]=(h*M-d*_+f*y)*W,e[8]=(a*k-o*C+c*b)*W,e[9]=(n*C-t*k-r*b)*W,e[10]=(p*S-x*_+g*v)*W,e[11]=(u*_-h*S-f*v)*W,e[12]=(o*P-a*N-l*b)*W,e[13]=(t*N-n*P+s*b)*W,e[14]=(x*y-p*T-m*v)*W,e[15]=(h*T-u*y+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,y=l*h,_=l*u,T=n.x,S=n.y,M=n.z;return s[0]=(1-(x+g))*T,s[1]=(f+_)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+y)*M,s[9]=(m-v)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===lr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===lr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new U,di=new ct,Pp=new U(0,0,0),Lp=new U(1,1,1),Zi=new U,io=new U,Qn=new U,Pd=new ct,Ld=new hn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dp=0,Dd=new U,Hs=new hn,Li=new ct,so=new U,kr=new U,Np=new U,Up=new hn,Nd=new U(1,0,0),Ud=new U(0,1,0),Fd=new U(0,0,1),Od={type:"added"},Fp={type:"removed"},Ws={type:"childadded",child:null},wc={type:"childremoved",child:null},Ct=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new mi,n=new hn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ht}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(kr,so,this.up):Li.lookAt(so,kr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Li),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fp),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new U(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _e=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Ih(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Tc(a,r,e+1/3),this.g=Tc(a,r,e),this.b=Tc(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=yn){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let n=Ju[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return bt.workingToColorSpace(Ln.copy(this),e),Math.round(xt(Ln.r*255,0,255))*65536+Math.round(xt(Ln.g*255,0,255))*256+Math.round(xt(Ln.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=yn){bt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(ro);let n=Kr(Ji.h,ro.h,t),s=Kr(Ji.s,ro.s,t),r=Kr(Ji.l,ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Le;Le.NAMES=Ju;var aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _s=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new U,Di=new U,Ec=new U,Ni=new U,Xs=new U,qs=new U,Bd=new U,Ac=new U,Rc=new U,Cc=new U,Ic=new Ot,Pc=new Ot,Lc=new Ot,Oi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Di.subVectors(n,t),Ec.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Di),l=ui.dot(Ec),c=Di.dot(Di),h=Di.dot(Ec),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Di.subVectors(e,t),ui.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ui.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),Ac.subVectors(e,n);let l=Xs.dot(Ac),c=qs.dot(Ac);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,s);let h=Xs.dot(Rc),u=qs.dot(Rc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Xs,a);Cc.subVectors(e,r);let f=Xs.dot(Cc),p=qs.dot(Cc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Bd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Bd,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),oo.subVectors(this.max,zr),Ys.subVectors(e.a,zr),Zs.subVectors(e.b,zr),Js.subVectors(e.c,zr),$i.subVectors(Zs,Ys),Ki.subVectors(Js,Zs),ds.subVectors(Ys,Js);let t=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-ds.y,ds.x,0];return!Dc(t,Ys,Zs,Js,oo)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,Ys,Zs,Js,oo))?!1:(lo.crossVectors($i,Ki),t=[lo.x,lo.y,lo.z],Dc(t,Ys,Zs,Js,oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new U,new U,new U,new U,new U,new U,new U,new U],fi=new U,ao=new gi,Ys=new U,Zs=new U,Js=new U,$i=new U,Ki=new U,ds=new U,zr=new U,oo=new U,lo=new U,us=new U;function Dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ln=new U,co=new le,Bp=0,nn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dh(e,this.array)}};var oa=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=new gi,Gr=new U,Nc=new U,bi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Nc)),this.expandByPoint(Gr.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zp=0,ri=new ct,Uc=new Ct,$s=new U,ei=new gi,Vr=new gi,_n=new U,$t=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(ei.min,Vr.min),ei.expandByPoint(_n),_n.addVectors(ei.max,Vr.max),ei.expandByPoint(_n)):(ei.expandByPoint(Vr.min),ei.expandByPoint(Vr.max))}ei.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(e,c),_n.add($s)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,u=new U,d=new U,f=new le,p=new le,x=new le,m=new U,g=new U;function v(P,C,N){c[P]=c[C]=c[N]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),o[P].add(m),o[C].add(m),o[N].add(m),l[P].add(g),l[C].add(g),l[N].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,C=y.length;P<C;++P){let N=y[P],k=N.start,X=N.count;for(let D=k,W=k+X;D<W;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new U,T=new U,S=new U,M=new U;function b(P){S.fromBufferAttribute(s,P),M.copy(S);let C=o[P];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),T.crossVectors(M,C);let k=T.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,k)}for(let P=0,C=n.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new nn(d,h,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function kd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gn=new U,ca=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dh(e,this.data.array)}},Fc=new U,Gp=new U,Vp=new ht,pi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fc.subVectors(n,t).cross(Gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vp.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hp=0,wi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=wr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fr=class extends wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Hr=new U,js=new U,Qs=new U,er=new le,Wr=new le,$u=new ct,ho=new U,Xr=new U,uo=new U,zd=new le,Oc=new le,Gd=new le,ha=class extends Ct{constructor(e=new fr){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new $t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wo(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new ca(n,3,0,!1)),Ks.setAttribute("uv",new ca(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),$u.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;fo(ho.set(-.5,-.5,0),Qs,a,js,s,r),fo(Xr.set(.5,-.5,0),Qs,a,js,s,r),fo(uo.set(.5,.5,0),Qs,a,js,s,r),zd.set(0,0),Oc.set(1,0),Gd.set(1,1);let o=e.ray.intersectTriangle(ho,Xr,uo,!1,Hr);if(o===null&&(fo(Xr.set(-.5,.5,0),Qs,a,js,s,r),Oc.set(0,1),o=e.ray.intersectTriangle(ho,uo,Xr,!1,Hr),o===null))return;let l=e.ray.origin.distanceTo(Hr);l<e.near||l>e.far||t.push({distance:l,point:Hr.clone(),uv:Oi.getInterpolation(Hr,ho,Xr,uo,zd,Oc,Gd,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fo(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*er.x-s*er.y,Wr.y=s*er.x+r*er.y):Wr.copy(er),i.copy(e),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4($u)}var Fi=new U,Bc=new U,po=new U,mo=new U,da=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(po,d),f}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(l),T=Math.abs(c),S=Math.abs(h),M,b,P,C,N,k,X,D,W,Y,V,ce;if(_>=T&&_>=S?(P=l,k=u,W=p,ce=g,l>=0?(M=c,b=h,C=d,N=f,X=x,D=m,Y=v,V=y):(M=h,b=c,C=f,N=d,X=m,D=x,Y=y,V=v)):T>=S?(P=c,k=d,W=x,ce=v,c>=0?(M=h,b=l,C=f,N=u,X=m,D=p,Y=y,V=g):(M=l,b=h,C=u,N=f,X=p,D=m,Y=g,V=y)):(P=h,k=f,W=m,ce=y,h>=0?(M=l,b=c,C=u,N=d,X=p,D=x,Y=g,V=v):(M=c,b=l,C=d,N=u,X=x,D=p,Y=v,V=g)),P===0)return null;let Z=M/P,ae=b/P,oe=1/P,Oe=C-Z*k,Je=N-ae*k,j=X-Z*W,Re=D-ae*W,Be=Y-Z*ce,qe=V-ae*ce,Ie=Be*Re-qe*j,te=Oe*qe-Je*Be,it=j*Je-Re*Oe;if(s){if(Ie<0||te<0||it<0)return null}else if((Ie<0||te<0||it<0)&&(Ie>0||te>0||it>0))return null;let Q=Ie+te+it;if(Q===0)return null;let Ue=oe*(Ie*k+te*W+it*ce);return(Q>0?Ue<0:Ue>0)?null:this.at(Ue/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vd=new ct,fs=new da,go=new bi,Hd=new U,xo=new U,_o=new U,yo=new U,kc=new U,vo=new U,Wd=new U,Mo=new U,an=class extends Ct{constructor(e=new $t,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(kc.fromBufferAttribute(u,e),a?vo.addScaledVector(kc,h):vo.addScaledVector(kc.sub(t),h))}t.add(vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(go.containsPoint(fs.origin)===!1&&(fs.intersectSphere(go,Hd)===null||fs.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let S=o.getX(_),M=o.getX(_+1),b=o.getX(_+2);s=So(this,g,e,n,c,h,u,S,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=So(this,a,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let S=_,M=_+1,b=_+2;s=So(this,g,e,n,c,h,u,S,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,y=m+1,_=m+2;s=So(this,a,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wp(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;Mo.copy(o),Mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mo);return c<t.near||c>t.far?null:{distance:c,point:Mo.clone(),object:i}}function So(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,xo),i.getVertexPosition(l,_o),i.getVertexPosition(c,yo);let h=Wp(i,e,t,n,xo,_o,yo,Wd);if(h){let u=new U;Oi.getBarycoord(Wd,xo,_o,yo,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=Oi.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Oi.getNormal(xo,_o,yo,d.normal),h.face=d,h.barycoord=u}return h}var qr=new Ot,Xd=new Ot,qd=new Ot,Xp=new Ot,Yd=new ct,bo=new U,zc=new bi,Zd=new ct,Gc=new da,ua=class extends an{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(s),e.ray.intersectsSphere(zc)!==!1&&(Zd.copy(s).invert(),Gc.copy(e.ray).applyMatrix4(Zd),!(this.boundingBox!==null&&Gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Uu?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Xd.fromBufferAttribute(s.attributes.skinIndex,e),qd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qr.copy(t),t.set(0,0,0,0)):(qr.set(t.x,t.y,t.z,1),t.set(0,0,0)),qr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=qd.getComponent(r);if(a!==0){let o=Xd.getComponent(r);Yd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xp.copy(qr).applyMatrix4(Yd),a)}}return t.isVector4&&(t.w=qr.w),t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},mr=class extends En{constructor(e=null,t=1,n=1,s,r,a,o,l,c=vn,h=vn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new ct,qp=new ct,fa=class i{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:qp;Jd.multiplyMatrices(o,t[r]),Jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mr(t,e,e,ci,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(et("Skeleton: No bone found with UUID:",r),a=new pr),this.bones.push(a),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},pa=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new ct,$d=new ct,wo=[],Kd=new gi,Yp=new ct,Yr=new an,Zr=new bi,cn=class extends an{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Kd.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Zr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),$d.multiplyMatrices(n,tr),Yr.matrixWorld=$d,Yr.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,t.push(l)}wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,gl,ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ps=new bi,Zp=new le(.5,.5),To=new U,es=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-p,T-v).normalize(),s[1].setComponents(c+a,f+h,g+p,T+v).normalize(),s[2].setComponents(c+o,f+u,g+x,T+y).normalize(),s[3].setComponents(c-o,f-u,g-x,T-y).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,T-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-_).normalize(),t===ai)s[5].setComponents(c+l,f+d,g+m,T+_).normalize();else if(t===lr)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Zp.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jd=new ct,Xo=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(jd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ma=class extends En{constructor(e=[],t=Is,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gr=class extends En{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends En{constructor(e,t,n=Xn,s,r,a,o=vn,l=vn,c,h=ki,u=1){if(h!==ki&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends oi{constructor(e,t=Xn,n=Is,s,r,a=vn,o=vn,l,c=ki){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xa=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2));function p(x,m,g,v,y,_,T,S,M,b,P){let C=_/M,N=T/b,k=_/2,X=T/2,D=S/2,W=M+1,Y=b+1,V=0,ce=0,Z=new U;for(let ae=0;ae<Y;ae++){let oe=ae*N-X;for(let Oe=0;Oe<W;Oe++){let Je=Oe*C-k;Z[x]=Je*v,Z[m]=oe*y,Z[g]=D,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[g]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Oe/M),u.push(1-ae/b),V+=1}}for(let ae=0;ae<b;ae++)for(let oe=0;oe<M;oe++){let Oe=d+oe+W*ae,Je=d+oe+W*(ae+1),j=d+(oe+1)+W*(ae+1),Re=d+(oe+1)+W*ae;l.push(Oe,Je,Re),l.push(Je,j,Re),ce+=6}o.addGroup(f,ce,P),f+=ce,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ys=class i extends $t{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=s+1,m=new U,g=new U;for(let v=0;v<=p;v++){let y=0,_=0,T=0,S=0;if(v<=n){let P=v/n,C=P*Math.PI/2;_=-h-e*Math.cos(C),T=e*Math.sin(C),S=-e*Math.cos(C),y=P*u}else if(v<=n+r){let P=(v-n)/r;_=-h+P*t,T=e,S=0,y=u+P*d}else{let P=(v-n-r)/n,C=P*Math.PI/2;_=h+e*Math.sin(C),T=e*Math.cos(C),S=e*Math.sin(C),y=u+d+P*u}let M=Math.max(0,Math.min(1,y/f)),b=0;v===0?b=.5/s:v===p&&(b=-.5/s);for(let P=0;P<=s;P++){let C=P/s,N=C*Math.PI*2,k=Math.sin(N),X=Math.cos(N);g.x=-T*X,g.y=_,g.z=T*k,o.push(g.x,g.y,g.z),m.set(-T*X,S,T*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,M)}if(v>0){let P=(v-1)*x;for(let C=0;C<s;C++){let N=P+C,k=P+C+1,X=v*x+C,D=v*x+C+1;a.push(N,k,X),a.push(k,D,X)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Un=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tt=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function v(){let _=new U,T=new U,S=0,M=(t-e)/n;for(let b=0;b<=r;b++){let P=[],C=b/r,N=C*(t-e)+e;for(let k=0;k<=s;k++){let X=k/s,D=X*l+o,W=Math.sin(D),Y=Math.cos(D);T.x=N*W,T.y=-C*n+m,T.z=N*Y,u.push(T.x,T.y,T.z),_.set(W,M,Y).normalize(),d.push(_.x,_.y,_.z),f.push(X,1-C),P.push(p++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=x[P][b],N=x[P+1][b],k=x[P+1][b+1],X=x[P][b+1];(e>0||P!==0)&&(h.push(C,N,X),S+=3),(t>0||P!==r-1)&&(h.push(N,k,X),S+=3)}c.addGroup(g,S,0),g+=S}function y(_){let T=p,S=new le,M=new U,b=0,P=_===!0?e:t,C=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let N=p;for(let k=0;k<=s;k++){let D=k/s*l+o,W=Math.cos(D),Y=Math.sin(D);M.x=P*Y,M.y=m*C,M.z=P*W,u.push(M.x,M.y,M.z),d.push(0,C,0),S.x=W*.5+.5,S.y=Y*.5*C+.5,f.push(S.x,S.y),p++}for(let k=0;k<s;k++){let X=T+k,D=N+k;_===!0?h.push(D,D+1,X):h.push(D+1,D,X),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dn=class i extends Tt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_a=class i extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new U,_=new U,T=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],_),f(t[S+2],T),l(y,_,T,v)}function l(v,y,_,T){let S=T+1,M=[];for(let b=0;b<=S;b++){M[b]=[];let P=v.clone().lerp(_,b/S),C=y.clone().lerp(_,b/S),N=S-b;for(let k=0;k<=N;k++)k===0&&b===S?M[b][k]=P:M[b][k]=P.clone().lerp(C,k/N)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){let C=Math.floor(P/2);P%2===0?(d(M[b][C+1]),d(M[b+1][C]),d(M[b][C])):(d(M[b][C+1]),d(M[b+1][C+1]),d(M[b+1][C]))}}function c(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(_,1-T)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],T=a[v+4],S=Math.max(y,_,T),M=Math.min(y,_,T);S>.9&&M<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let v=new U,y=new U,_=new U,T=new U,S=new le,M=new le,b=new le;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),S.set(a[C+0],a[C+1]),M.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),T.copy(v).add(y).add(_).divideScalar(3);let N=m(T);x(S,C+0,v,N),x(M,C+2,y,N),x(b,C+4,_,N)}}function x(v,y,_,T){T<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},vs=class i extends _a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new ct;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qo=class extends xr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Qd=new U,eu=new U,Vc=new Nh,Hc=new Nh,Wc=new Nh,ts=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(eu.subVectors(s[0],s[1]).add(s[0]),c=eu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Vc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Hc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Wc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Hc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vc.calc(l),Hc.calc(l),Wc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Jp(i,e){let t=1-i;return t*t*e}function $p(i,e){return 2*(1-i)*i*e}function Kp(i,e){return i*i*e}function jr(i,e,t,n){return Jp(i,e)+$p(i,t)+Kp(i,n)}function jp(i,e){let t=1-i;return t*t*t*e}function Qp(i,e){let t=1-i;return 3*t*t*i*e}function e0(i,e){return 3*(1-i)*i*i*e}function t0(i,e){return i*i*i*e}function Qr(i,e,t,n,s){return jp(i,e)+Qp(i,t)+e0(i,n)+t0(i,s)}var ya=class extends ti{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends ti{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(e,s.x,r.x,a.x,o.x),Qr(e,s.y,r.y,a.y,o.y),Qr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends ti{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends ti{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends ti{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ti{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y),jr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(tu(o,l.x,c.x,h.x,u.x),tu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:ts,CubicBezierCurve:ya,CubicBezierCurve3:Yo,EllipseCurve:xr,LineCurve:va,LineCurve3:Zo,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:Sa,SplineCurve:Ms}),$o=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ba=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ma(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ya(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ms(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new xr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sn=class extends ba{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ba().fromJSON(s))}return this}};function n0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ku(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=o0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return wa(r,a,t,o,l,c,0),a}function Ku(i,e,t,n,s){let r;if(s===_0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=nu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=nu(a/n|0,i[a],i[a+1],r);return r&&_r(r,r.next)&&(Ea(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||jt(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function wa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&u0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?s0(i,n,s,r):i0(i)){e.push(l.i,i.i,c.i),Ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=r0(Ss(i),e),wa(i,e,t,n,s,r,2)):a===2&&a0(i,e,t,n,s,r):wa(Ss(i),e,t,n,s,r,1);break}}}function i0(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Jr(s,o,r,l,a,c,p.x,p.y)&&jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function s0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=Kc(f,p,e,t,n),v=Kc(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Jr(o,h,l,u,c,d,y.x,y.y)&&jt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Jr(o,h,l,u,c,d,_.x,_.y)&&jt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Jr(o,h,l,u,c,d,y.x,y.y)&&jt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Jr(o,h,l,u,c,d,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function r0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!_r(n,s)&&Qu(n,t,t.next,s)&&Ta(n,s)&&Ta(s,n)&&(e.push(n.i,t.i,s.i),Ea(t),Ea(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function a0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&m0(a,o)){let l=ef(a,o);a=Ss(a,a.next),l=Ss(l,l.next),wa(a,e,t,n,s,r,0),wa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function o0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ku(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(p0(c))}s.sort(l0);for(let r=0;r<s.length;r++)t=c0(s[r],t);return t}function l0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function c0(i,e){let t=h0(i,e);if(!t)return e;let n=ef(t,i);return Ss(n,n.next),Ss(t,t.next)}function h0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(_r(i,t))return t;do{if(_r(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ju(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ta(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&d0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function d0(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function u0(i,e,t,n){let s=i;do s.z===0&&(s.z=Kc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,f0(s)}function f0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Kc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function p0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ju(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Jr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ju(i,e,t,n,s,r,a,o)}function m0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!g0(i,e)&&(Ta(i,e)&&Ta(e,i)&&x0(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||_r(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _r(i,e){return i.x===e.x&&i.y===e.y}function Qu(i,e,t,n){let s=Ao(jt(i,e,t)),r=Ao(jt(i,e,n)),a=Ao(jt(t,n,i)),o=Ao(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Eo(i,t,e)||r===0&&Eo(i,n,e)||a===0&&Eo(t,i,n)||o===0&&Eo(t,e,n))}function Eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ao(i){return i>0?1:i<0?-1:0}function g0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ta(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function x0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ef(i,e){let t=jc(i.i,i.x,i.y),n=jc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nu(i,e,t,n){let s=jc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qc=class{static triangulate(e,t,n=2){return n0(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];iu(e),su(n,e);let a=e.length;t.forEach(iu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,su(n,t[l]);let o=Qc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function iu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function su(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var un=class i extends $t{constructor(e=new Sn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:y0,y,_=!1,T,S,M,b;if(g){y=g.getSpacedPoints(h),_=!0,d=!1;let K=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,K),S=new U,M=new U,b=new U}d||(m=0,f=0,p=0,x=0);let P=o.extractPoints(c),C=P.shape,N=P.holes;if(!ms.isClockWise(C)){C=C.reverse();for(let K=0,ne=N.length;K<ne;K++){let he=N[K];ms.isClockWise(he)&&(N[K]=he.reverse())}}function X(K){let he=10000000000000001e-36,Pe=K[0];for(let Se=1;Se<=K.length;Se++){let lt=Se%K.length,ke=K[lt],dt=ke.x-Pe.x,ft=ke.y-Pe.y,Et=dt*dt+ft*ft,F=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Pe.x),Math.abs(Pe.y)),zt=he*F*F;if(Et<=zt){K.splice(lt,1),Se--;continue}Pe=ke}}X(C),N.forEach(X);let D=N.length,W=C;for(let K=0;K<D;K++){let ne=N[K];C=C.concat(ne)}function Y(K,ne,he){return ne||st("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ne,he)}let V=C.length;function ce(K,ne,he){let Pe,Se,lt,ke=K.x-ne.x,dt=K.y-ne.y,ft=he.x-K.x,Et=he.y-K.y,F=ke*ke+dt*dt,zt=ke*Et-dt*ft;if(Math.abs(zt)>Number.EPSILON){let vt=Math.sqrt(F),Gt=Math.sqrt(ft*ft+Et*Et),Te=ne.x-dt/vt,Vt=ne.y+ke/vt,Ke=he.x-Et/Gt,at=he.y+ft/Gt,R=((Ke-Te)*Et-(at-Vt)*ft)/(ke*Et-dt*ft);Pe=Te+ke*R-K.x,Se=Vt+dt*R-K.y;let w=Pe*Pe+Se*Se;if(w<=2)return new le(Pe,Se);lt=Math.sqrt(w/2)}else{let vt=!1;ke>Number.EPSILON?ft>Number.EPSILON&&(vt=!0):ke<-Number.EPSILON?ft<-Number.EPSILON&&(vt=!0):Math.sign(dt)===Math.sign(Et)&&(vt=!0),vt?(Pe=-dt,Se=ke,lt=Math.sqrt(F)):(Pe=ke,Se=dt,lt=Math.sqrt(F/2))}return new le(Pe/lt,Se/lt)}let Z=[];for(let K=0,ne=W.length,he=ne-1,Pe=K+1;K<ne;K++,he++,Pe++)he===ne&&(he=0),Pe===ne&&(Pe=0),Z[K]=ce(W[K],W[he],W[Pe]);let ae=[],oe,Oe=Z.concat();for(let K=0,ne=D;K<ne;K++){let he=N[K];oe=[];for(let Pe=0,Se=he.length,lt=Se-1,ke=Pe+1;Pe<Se;Pe++,lt++,ke++)lt===Se&&(lt=0),ke===Se&&(ke=0),oe[Pe]=ce(he[Pe],he[lt],he[ke]);ae.push(oe),Oe=Oe.concat(oe)}let Je;if(m===0)Je=ms.triangulateShape(W,N);else{let K=[],ne=[];for(let he=0;he<m;he++){let Pe=he/m,Se=f*Math.cos(Pe*Math.PI/2),lt=p*Math.sin(Pe*Math.PI/2)+x;for(let ke=0,dt=W.length;ke<dt;ke++){let ft=Y(W[ke],Z[ke],lt);te(ft.x,ft.y,-Se),Pe===0&&K.push(ft)}for(let ke=0,dt=D;ke<dt;ke++){let ft=N[ke];oe=ae[ke];let Et=[];for(let F=0,zt=ft.length;F<zt;F++){let vt=Y(ft[F],oe[F],lt);te(vt.x,vt.y,-Se),Pe===0&&Et.push(vt)}Pe===0&&ne.push(Et)}}Je=ms.triangulateShape(K,ne)}let j=Je.length,Re=p+x;for(let K=0;K<V;K++){let ne=d?Y(C[K],Oe[K],Re):C[K];_?(M.copy(T.normals[0]).multiplyScalar(ne.x),S.copy(T.binormals[0]).multiplyScalar(ne.y),b.copy(y[0]).add(M).add(S),te(b.x,b.y,b.z)):te(ne.x,ne.y,0)}for(let K=1;K<=h;K++)for(let ne=0;ne<V;ne++){let he=d?Y(C[ne],Oe[ne],Re):C[ne];_?(M.copy(T.normals[K]).multiplyScalar(he.x),S.copy(T.binormals[K]).multiplyScalar(he.y),b.copy(y[K]).add(M).add(S),te(b.x,b.y,b.z)):te(he.x,he.y,u/h*K)}for(let K=m-1;K>=0;K--){let ne=K/m,he=f*Math.cos(ne*Math.PI/2),Pe=p*Math.sin(ne*Math.PI/2)+x;for(let Se=0,lt=W.length;Se<lt;Se++){let ke=Y(W[Se],Z[Se],Pe);te(ke.x,ke.y,u+he)}for(let Se=0,lt=N.length;Se<lt;Se++){let ke=N[Se];oe=ae[Se];for(let dt=0,ft=ke.length;dt<ft;dt++){let Et=Y(ke[dt],oe[dt],Pe);_?te(Et.x,Et.y+y[h-1].y,y[h-1].x+he):te(Et.x,Et.y,u+he)}}}Be(),qe();function Be(){let K=s.length/3;if(d){let ne=0,he=V*ne;for(let Pe=0;Pe<j;Pe++){let Se=Je[Pe];it(Se[2]+he,Se[1]+he,Se[0]+he)}ne=h+m*2,he=V*ne;for(let Pe=0;Pe<j;Pe++){let Se=Je[Pe];it(Se[0]+he,Se[1]+he,Se[2]+he)}}else{for(let ne=0;ne<j;ne++){let he=Je[ne];it(he[2],he[1],he[0])}for(let ne=0;ne<j;ne++){let he=Je[ne];it(he[0]+V*h,he[1]+V*h,he[2]+V*h)}}n.addGroup(K,s.length/3-K,0)}function qe(){let K=s.length/3,ne=0;Ie(W,ne),ne+=W.length;for(let he=0,Pe=N.length;he<Pe;he++){let Se=N[he];Ie(Se,ne),ne+=Se.length}n.addGroup(K,s.length/3-K,1)}function Ie(K,ne){let he=K.length;for(;--he>=0;){let Pe=he,Se=he-1;Se<0&&(Se=K.length-1);for(let lt=0,ke=h+m*2;lt<ke;lt++){let dt=V*lt,ft=V*(lt+1),Et=ne+Pe+dt,F=ne+Se+dt,zt=ne+Se+ft,vt=ne+Pe+ft;Q(Et,F,zt,vt)}}}function te(K,ne,he){l.push(K),l.push(ne),l.push(he)}function it(K,ne,he){Ue(K),Ue(ne),Ue(he);let Pe=s.length/3,Se=v.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);Qe(Se[0]),Qe(Se[1]),Qe(Se[2])}function Q(K,ne,he,Pe){Ue(K),Ue(ne),Ue(Pe),Ue(ne),Ue(he),Ue(Pe);let Se=s.length/3,lt=v.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);Qe(lt[0]),Qe(lt[1]),Qe(lt[3]),Qe(lt[1]),Qe(lt[2]),Qe(lt[3])}function Ue(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Qe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return v0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jo[s.type]().fromJSON(s)),new i(n,e.options)}},y0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-p),new le(x,1-g)]:[new le(o,1-l),new le(h,1-u),new le(f,1-p),new le(m,1-g)]}};function v0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bs=class i extends _a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ws=class i extends $t{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new le,f=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let y=n+v*h*s,_=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*T,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let M=l[3*S+0]*_,b=l[3*S+1],P=l[3*S+0]*T;c.push(M,b,P)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,T=_,S=_+e.length,M=_+e.length+1,b=_+1;r.push(T,S,b),r.push(M,b,S)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var je=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,_=v+c*(g+1),T=v+1+c*(g+1),S=v+1+c*g;f.push(y,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ze=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=a+y*o,T=e*Math.cos(_),S=Math.sqrt(e*e-T*T),M=0;g===0&&a===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*r;u.x=-S*Math.cos(C),u.y=T,u.z=S*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+M,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],_=h[g][v],T=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(y,_,S),(g!==n-1||l<Math.PI)&&f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sn=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ts=class i extends $t{constructor(e=new Sa(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new le,h=new U,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),g()}function m(y){h=e.getPointAt(y/t,h);let _=a.normals[y],T=a.binormals[y];for(let S=0;S<=s;S++){let M=S/s*Math.PI*2,b=Math.sin(M),P=-Math.cos(M);l.x=P*_.x+b*T.x,l.y=P*_.y+b*T.y,l.z=P*_.z+b*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),M=(s+1)*y+_,b=(s+1)*(y-1)+_;p.push(T,S,b),p.push(S,M,b)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Aa=class extends wi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ru(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ru(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function M0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var tf={clone:Ls,merge:On},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ko=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yr=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jo=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,o=2*t-n;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=e,l=2*n-t;break;case $c:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+y*a[l+T]+_*a[u+T];return r}},el=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},tl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],y=u[g+1],_=e*d+p*2,T=h[_],S=h[_+1],M=T0(n,t,v,T,s);r[p]=nf(M,x,y,S,m)}return r}};function nf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function w0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function T0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=nf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=w0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ro(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case Yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ro(this.settings)&&(au(this.settings.inTangents,e),au(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ro(this.settings)&&(ou(this.settings.inTangents,e),ou(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=zo;var is=class extends ni{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ea;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends ni{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ea;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sf=new ol,ll=class{constructor(e){this.manager=e!==void 0?e:sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ca=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new ct,lu=new U,cu=new U,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lu.setFromMatrixPosition(e.matrixWorld),t.position.copy(lu),cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Co=new U,Io=new hn,vi=new U,Pa=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Io,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Io,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Co,Io,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Io,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new U,hu=new le,du=new le,Dn=class extends Pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,hu,du),t.subVectors(du,hu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var eh=class extends Ia{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Es=class extends Pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends Ia{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,Sr=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Dn(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new Dn(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new Dn(ir,sr,e,t);o.layers=this.layers,this.add(o);let l=new Dn(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new Dn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cl=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",E0=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",A0="[^"+Fh.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",Oh),C0=/(WCOD+)?/.source.replace("WCOD",A0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),L0=new RegExp("^"+R0+C0+I0+P0+"$"),D0=["material","materials","bones","map"],nh=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=L0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=nh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var ih=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bh(i,e,t,n){let s=N0(n);switch(t){case Sh:return i*e;case gl:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case bh:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case yl:return i*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(e,8)/4;case vl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Tl:case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case ka:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case za:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N0(i){switch(i){case Wn:case _h:return{byteLength:1,components:1};case Er:case yh:case qn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Xn:case fl:case ii:return{byteLength:4,components:1};case vh:case Mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ef(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function F0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,am=`#define PI 3.141592653589793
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
} // validated`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Nm=`uniform sampler2D dfgLUT;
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
}`,Um=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform float backgroundBlurriness;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,n1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,l1=`#define TOON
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
}`,c1=`#define TOON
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
}`,h1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,p1=`uniform float rotation;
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
}`,m1=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:O0,alphahash_pars_fragment:B0,alphamap_fragment:k0,alphamap_pars_fragment:z0,alphatest_fragment:G0,alphatest_pars_fragment:V0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:Z0,bsdfs:J0,iridescence_fragment:$0,bumpmap_pars_fragment:K0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:em,clipping_planes_vertex:tm,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:dm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:_m,fog_vertex:ym,fog_pars_vertex:vm,fog_fragment:Mm,fog_pars_fragment:Sm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Um,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:Bm,logdepthbuf_fragment:km,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Wm,map_particle_fragment:Xm,map_particle_pars_fragment:qm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:$m,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:eg,normal_fragment_maps:tg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:hg,packing:dg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:yg,shadowmap_vertex:vg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:bg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Eg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Ig,transmission_pars_fragment:Pg,uv_pars_fragment:Lg,uv_pars_vertex:Dg,uv_vertex:Ng,worldpos_vertex:Ug,background_vert:Fg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:kg,cube_vert:zg,cube_frag:Gg,depth_vert:Vg,depth_frag:Hg,distance_vert:Wg,distance_frag:Xg,equirect_vert:qg,equirect_frag:Yg,linedashed_vert:Zg,linedashed_frag:Jg,meshbasic_vert:$g,meshbasic_frag:Kg,meshlambert_vert:jg,meshlambert_frag:Qg,meshmatcap_vert:e1,meshmatcap_frag:t1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:a1,meshphysical_frag:o1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:h1,points_frag:d1,shadow_vert:u1,shadow_frag:f1,sprite_vert:p1,sprite_frag:m1},De={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ri={basic:{uniforms:On([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:On([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:On([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:On([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:On([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Le(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:On([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:On([De.points,De.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:On([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:On([De.common,De.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:On([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:On([De.sprite,De.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:On([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:On([De.lights,De.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ri.physical={uniforms:On([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var jl={r:0,b:0,g:0},g1=new ct,Af=new ht;Af.set(-1,0,0,0,1,0,0,0,1);function x1(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=e.get(y,_)}return y}function p(v){let y=!1,_=f(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new an(new Mn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ls(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=bt.getTransfer(_.colorSpace)!==Dt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new an(new je(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ls(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=bt.getTransfer(_.colorSpace)!==Dt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(jl,Uh(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function _1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,k,X,D,W){let Y=!1,V=u(N,D,X,k);r!==V&&(r=V,c(r.object)),Y=f(N,D,X,W),Y&&p(N,D,X,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(N,k,X,D),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,k,X,D){let W=D.wireframe===!0,Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);let V=N.isInstancedMesh===!0?N.id:0,ce=Y[V];ce===void 0&&(ce={},Y[V]=ce);let Z=ce[X.id];Z===void 0&&(Z={},ce[X.id]=Z);let ae=Z[W];return ae===void 0&&(ae=d(l()),Z[W]=ae),ae}function d(N){let k=[],X=[],D=[];for(let W=0;W<t;W++)k[W]=0,X[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:D,object:N,attributes:{},index:null}}function f(N,k,X,D){let W=r.attributes,Y=k.attributes,V=0,ce=X.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let oe=W[Z],Oe=Y[Z];if(Oe===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(Oe=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(Oe=N.instanceColor)),oe===void 0||oe.attribute!==Oe||Oe&&oe.data!==Oe.data)return!0;V++}return r.attributesNum!==V||r.index!==D}function p(N,k,X,D){let W={},Y=k.attributes,V=0,ce=X.getAttributes();for(let Z in ce)if(ce[Z].location>=0){let oe=Y[Z];oe===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor));let Oe={};Oe.attribute=oe,oe&&oe.data&&(Oe.data=oe.data),W[Z]=Oe,V++}r.attributes=W,r.attributesNum=V,r.index=D}function x(){let N=r.newAttributes;for(let k=0,X=N.length;k<X;k++)N[k]=0}function m(N){g(N,0)}function g(N,k){let X=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;X[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),W[N]!==k&&(i.vertexAttribDivisor(N,k),W[N]=k)}function v(){let N=r.newAttributes,k=r.enabledAttributes;for(let X=0,D=k.length;X<D;X++)k[X]!==N[X]&&(i.disableVertexAttribArray(X),k[X]=0)}function y(N,k,X,D,W,Y,V){V===!0?i.vertexAttribIPointer(N,k,X,W,Y):i.vertexAttribPointer(N,k,X,D,W,Y)}function _(N,k,X,D){x();let W=D.attributes,Y=X.getAttributes(),V=k.defaultAttributeValues;for(let ce in Y){let Z=Y[ce];if(Z.location>=0){let ae=W[ce];if(ae===void 0&&(ce==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),ce==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),ae!==void 0){let oe=ae.normalized,Oe=ae.itemSize,Je=e.get(ae);if(Je===void 0)continue;let j=Je.buffer,Re=Je.type,Be=Je.bytesPerElement,qe=Re===i.INT||Re===i.UNSIGNED_INT||ae.gpuType===fl;if(ae.isInterleavedBufferAttribute){let Ie=ae.data,te=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,it=ae.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let Q=0;Q<Z.locationSize;Q++)g(Z.location+Q,Ie.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let Q=0;Q<Z.locationSize;Q++)m(Z.location+Q);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Q=0;Q<Z.locationSize;Q++)y(Z.location+Q,Oe/Z.locationSize,Re,oe,te*Be,(it+Oe/Z.locationSize*Q)*Be,qe)}else{if(ae.isInstancedBufferAttribute){for(let Ie=0;Ie<Z.locationSize;Ie++)g(Z.location+Ie,ae.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<Z.locationSize;Ie++)m(Z.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ie=0;Ie<Z.locationSize;Ie++)y(Z.location+Ie,Oe/Z.locationSize,Re,oe,Oe*Be,Oe/Z.locationSize*Ie*Be,qe)}}else if(V!==void 0){let oe=V[ce];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Z.location,oe);break;case 3:i.vertexAttrib3fv(Z.location,oe);break;case 4:i.vertexAttrib4fv(Z.location,oe);break;default:i.vertexAttrib1fv(Z.location,oe)}}}}v()}function T(){P();for(let N in n){let k=n[N];for(let X in k){let D=k[X];for(let W in D){let Y=D[W];for(let V in Y)h(Y[V].object),delete Y[V];delete D[W]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let X in k){let D=k[X];for(let W in D){let Y=D[W];for(let V in Y)h(Y[V].object),delete Y[V];delete D[W]}}delete n[N.id]}function M(N){for(let k in n){let X=n[k];for(let D in X){let W=X[D];if(W[N.id]===void 0)continue;let Y=W[N.id];for(let V in Y)h(Y[V].object),delete Y[V];delete W[N.id]}}}function b(N){for(let k in n){let X=n[k],D=N.isInstancedMesh===!0?N.id:0,W=X[D];if(W!==void 0){for(let Y in W){let V=W[Y];for(let ce in V)h(V[ce].object),delete V[ce];delete W[Y]}delete X[D],Object.keys(X).length===0&&delete n[k]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function y1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==ci&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let b=M===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Wn&&M!==ii&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:S}}function M1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pi,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=g.clippingState||null;l.value=_,_=h(p,d,y,f);for(let T=0;T!==y;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Wa=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Rs});r.uniforms.tEquirect.value=t;let a=new an(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=Vn),new Sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},rf=256,S1=3,b1=20,Rf=256,Cf=16,w1=3,T1=new U,E1=new Le,Rr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new an(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=T1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(E1));let m=new Sr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rf,Ph(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===Tr?this._setSize(e.image.length===0?rf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=af(e,!1,!1),n=Math.log2(e)-S1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A1(),this._integrationMaterial=R1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-w1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function af(i,e,t){return new Wa(i,{minFilter:zi,generateMipmaps:e,type:qn,colorSpace:xs,depthBuffer:t})}function Xa(i,e,t){return new Fn({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:An,blending:Rs,depthTest:!1,depthWrite:!1})}function A1(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function R1(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function C1(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b1}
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
	`)}function of(){return Xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lf(){return Xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function I1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===hl||f===dl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Wa(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===hl||f===dl,x=f===Is||f===Tr;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Rr(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Rr(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===hl?d.mapping=Is:f===dl&&(d.mapping=Tr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function P1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gs("WebGLRenderer: "+n+" extension not supported."),s}}}function L1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,y=m.count>=65535?la:oa,_=new y(Math.ceil(v/3)*6,1),T=_.array;if(x!==null){let M=x.array;g=x.version;for(let b=0,P=0;b<v;b+=3){let C=M[b+0],N=M[b+1],k=M[b+2];T[P++]=C,T[P++]=N,T[P++]=N,T[P++]=k,T[P++]=k,T[P++]=C}}else{g=m.version;for(let M=0,b=0;M<v;M+=3){let P=M+0,C=M+1,N=M+2;T[b++]=P,T[b++]=C,T[b++]=C,T[b++]=N,T[b++]=N,T[b++]=P}}_.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function D1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,e,t){let n=new WeakMap,s=new Ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*u),M=new sa(S,_,T,u);M.type=ii,M.needsUpdate=!0;let b=y*4;for(let C=0;C<u;C++){let N=m[C],k=g[C],X=v[C],D=_*T*4*C;for(let W=0;W<N.count;W++){let Y=W*b;f===!0&&(s.fromBufferAttribute(N,W),S[D+Y+0]=s.x,S[D+Y+1]=s.y,S[D+Y+2]=s.z,S[D+Y+3]=0),p===!0&&(s.fromBufferAttribute(k,W),S[D+Y+4]=s.x,S[D+Y+5]=s.y,S[D+Y+6]=s.z,S[D+Y+7]=0),x===!0&&(s.fromBufferAttribute(X,W),S[D+Y+8]=s.x,S[D+Y+9]=s.y,S[D+Y+10]=s.z,S[D+Y+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new le(_,T)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var O1={[hh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function B1(i,e,t,n,s,r){let a=new Nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $t;h.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new an(h,u),f=new Es(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,y=[],_=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let M=0;M<y.length;M++){let b=y[M];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){y=T,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,M=a.height;y.length>0&&o===null&&(o=new Nn(S,M,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(S,M,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new oi(S,M),r===!0&&(c.format=Gi,c.type=Ps)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<y.length;P++){let C=y[P];C.setSize&&C.setSize(S,M),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===li&&y.length===0)return!1;if(v=S,S!==null){let M=S.width,b=S.height;(a.width!==M||a.height!==b)&&this.setSize(M,b)}return _===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=li,!0},this.hasRenderPass=function(){return _},this.end=function(T,S){T.toneMapping=g,m=!0;let M=a,b=o;for(let P=0;P<y.length;P++){let C=y[P];C.enabled!==!1&&(C.render(T,b,M,S),C.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},bt.getTransfer(p)===Dt&&(u.defines.SRGB_TRANSFER="");let P=O1[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(v),T.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var If=new En,Pf=new oi(1,1),Lf=new ga(1),Df=new sa,Nf=new Ho,Uf=new ma,cf=[],hf=[],df=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function H1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),pn(t,n)}}function W1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),pn(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),pn(t,n)}}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function $1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function nc(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(Pf):r=If,t.setTexture2D(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nf,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(Lf):r=Uf,t.setTextureCube(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Df,s)}function sx(i){switch(i){case 5126:return k1;case 35664:return z1;case 35665:return G1;case 35666:return V1;case 35674:return H1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return $1;case 36294:return K1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function ox(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function lx(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function cx(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hx(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ux(i,e){i.uniform1iv(this.addr,e)}function fx(i,e){i.uniform2iv(this.addr,e)}function px(i,e){i.uniform3iv(this.addr,e)}function mx(i,e){i.uniform4iv(this.addr,e)}function gx(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function vx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nc(Pf):a=If;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nf,r[a])}function Sx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nc(Lf):a=Uf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Df,r[a])}function wx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return dx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function pf(i,e){i.seq.push(e),i.map[e.id]=e}function Tx(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pf(t,c===void 0?new Gh(o,i,e):new Vh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Hh(o),pf(t,u)),t=u}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ex=37297,Ax=0;function Rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gf=new ht;function Cx(i){bt._getMatrix(gf,bt.workingColorSpace,i);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case ta:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(e),o)}else return r}function Ix(i,e){let t=Cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[hh]:"Linear",[dh]:"Reinhard",[uh]:"Cineon",[fh]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function Lx(i,e){let t=Px[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new U;function Dx(){bt.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ha(i){return i!==""}function _f(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(Ox,Bx)}function Bx(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(kx,zx)}function zx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Gx={[As]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hx={[Tr]:"ENVMAP_MODE_REFRACTION"};function Wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xx={[ch]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Nu]:"ENVMAP_BLENDING_ADD"};function qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Vx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wx(t),u=qx(t),d=Nx(t),f=Ux(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ha).join(`
`),m.length>0&&(m+=`
`)):(x=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),m=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?yt.tonemapping_pars_fragment:"",t.toneMapping!==li?Lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Wh(a),a=_f(a,t),a=yf(a,t),o=Wh(o),o=_f(o,t),o=yf(o,t),a=vf(a),o=vf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,y=g+m+o,_=mf(s,s.VERTEX_SHADER,v),T=mf(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(_)||"",X=s.getShaderInfoLog(T)||"",D=N.trim(),W=k.trim(),Y=X.trim(),V=!0,ce=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,T);else{let Z=xf(s,_,"vertex"),ae=xf(s,T,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Z+`
`+ae)}else D!==""?et("WebGLProgram: Program Info Log:",D):(W===""||Y==="")&&(ce=!1);ce&&(C.diagnostics={runnable:V,programLog:D,vertexShader:{log:W,prefix:x},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(_),s.deleteShader(T),M=new Ar(s,p),b=Fx(s,p)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Ex)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var Zx=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qh(e),t.set(e,n)),n}},qh=class{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}};function Jx(i){return i===rs||i===ka||i===za}function $x(i,e,t,n,s,r){let a=new ra,o=new Xh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,P,C,N,k){let X=C.fog,D=N.geometry,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=e.get(M.envMap||W,Y),ce=d[M.type],Z=n.precision;M.precision!==null&&(Z=n.getMaxPrecision(M.precision),Z!==M.precision&&et("WebGLProgram.getParameters:",M.precision,"not supported, using",Z,"instead."));let ae=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,oe=ae!==void 0?ae.length:0,Oe=0;D.morphAttributes.position!==void 0&&(Oe=1),D.morphAttributes.normal!==void 0&&(Oe=2),D.morphAttributes.color!==void 0&&(Oe=3);let Je,j,Re,Be;if(ce){let Ce=Ri[ce];Je=Ce.vertexShader,j=Ce.fragmentShader}else{Je=M.vertexShader,j=M.fragmentShader;let Ce=o.getVertexShaderStage(M),Ft=o.getFragmentShaderStage(M);o.update(M,Ce,Ft),Re=Ce.id,Be=Ft.id}let qe=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),te=N.isInstancedMesh===!0,it=N.isBatchedMesh===!0,Q=!!M.map,Ue=!!M.matcap,Qe=!!V,K=Qe&&V.isPMREMTexture===!0,ne=!!M.aoMap,he=!!M.lightMap,Pe=!!M.bumpMap&&M.wireframe===!1,Se=!!M.normalMap,lt=!!M.displacementMap,ke=!!M.emissiveMap,dt=!!M.metalnessMap,ft=!!M.roughnessMap,Et=M.anisotropy>0,F=M.clearcoat>0,zt=M.diffuseRoughness>0,vt=M.dispersion>0,Gt=M.retroreflectivity>0,Te=M.iridescence>0,Vt=M.sheen>0,Ke=M.transmission>0,at=Et&&!!M.anisotropyMap,R=F&&!!M.clearcoatMap,w=F&&!!M.clearcoatNormalMap,z=F&&!!M.clearcoatRoughnessMap,pe=zt&&!!M.diffuseRoughnessMap,se=Te&&!!M.iridescenceMap,ge=Te&&!!M.iridescenceThicknessMap,me=Vt&&!!M.sheenColorMap,ee=Vt&&!!M.sheenRoughnessMap,ie=!!M.specularMap,be=!!M.specularColorMap,I=!!M.specularIntensityMap,$=Ke&&!!M.transmissionMap,q=Ke&&!!M.thicknessMap,ye=!!M.gradientMap,xe=!!M.alphaMap,ue=M.alphaTest>0,Ye=!!M.alphaHash,ot=!!M.extensions,fe=li;M.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(fe=i.toneMapping);let $e=K?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,pt={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:Je,fragmentShader:j,defines:M.defines,customVertexShaderID:Re,customFragmentShaderID:Be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Z,batching:it,batchingColor:it&&N._colorsTexture!==null,instancing:te,instancingColor:te&&N.instanceColor!==null,instancingMorph:te&&N.morphTexture!==null,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Q,matcap:Ue,envMap:Qe,envMapMode:Qe&&V.mapping,envMapPMREM:K,envMapMaxLod:K?$e.length-1:null,envMapSize:K?$e[0].width:null,aoMap:ne,lightMap:he,bumpMap:Pe,normalMap:Se,displacementMap:lt,emissiveMap:ke,normalMapObjectSpace:Se&&M.normalMapType===Bu,normalMapTangentSpace:Se&&M.normalMapType===$l,packedNormalMap:Se&&M.normalMapType===$l&&Jx(M.normalMap.format),metalnessMap:dt,roughnessMap:ft,anisotropy:Et,anisotropyMap:at,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:zt,diffuseRoughnessMap:pe,dispersion:vt,retroreflection:Gt,iridescence:Te,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:Vt,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:be,specularIntensityMap:I,transmission:Ke,transmissionMap:$,thicknessMap:q,gradientMap:ye,opaque:M.transparent===!1&&M.blending===wr&&M.alphaToCoverage===!1,alphaMap:xe,alphaTest:ue,alphaHash:Ye,combine:M.combine,mapUv:Q&&f(M.map.channel),aoMapUv:ne&&f(M.aoMap.channel),lightMapUv:he&&f(M.lightMap.channel),bumpMapUv:Pe&&f(M.bumpMap.channel),normalMapUv:Se&&f(M.normalMap.channel),displacementMapUv:lt&&f(M.displacementMap.channel),emissiveMapUv:ke&&f(M.emissiveMap.channel),metalnessMapUv:dt&&f(M.metalnessMap.channel),roughnessMapUv:ft&&f(M.roughnessMap.channel),anisotropyMapUv:at&&f(M.anisotropyMap.channel),clearcoatMapUv:R&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(M.sheenRoughnessMap.channel),specularMapUv:ie&&f(M.specularMap.channel),specularColorMapUv:be&&f(M.specularColorMap.channel),specularIntensityMapUv:I&&f(M.specularIntensityMap.channel),transmissionMapUv:$&&f(M.transmissionMap.channel),thicknessMapUv:q&&f(M.thicknessMap.channel),alphaMapUv:xe&&f(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Se||Et),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Q||xe),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Se===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Q&&M.map.isVideoTexture===!0&&bt.getTransfer(M.map.colorSpace)===Dt,decodeVideoTextureEmissive:ke&&M.emissiveMap.isVideoTexture===!0&&bt.getTransfer(M.emissiveMap.colorSpace)===Dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mt,flipSided:M.side===An,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ot&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&M.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function x(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function v(M){let b=d[M.type],P;if(b){let C=Ri[b];P=tf.clone(C.uniforms)}else P=M.uniforms;return P}function y(M,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new Yx(i,b,M,s),c.push(P),h.set(b,P)),P}function _(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){o.remove(M)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:S}}function Kx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let y=o(d,f,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||jx),n.length>1&&n.sort(f||Sf),s.length>1&&s.sort(f||Sf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Qx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bf,i.set(n,[a])):s>=r.length?(a=new bf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function e_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Le};break;case"SpotLight":t={position:new U,direction:new U,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n_=0;function i_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s_(i){let e=new e_,t=t_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ct,a=new ct;function o(c){let h=0,u=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,y=0,_=0,T=0,S=0,M=0,b=0,P=0,C=0;c.sort(i_);for(let k=0,X=c.length;k<X;k++){let D=c[k],W=D.color,Y=D.intensity,V=D.distance,ce=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===rs?ce=D.shadow.map.texture:ce=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=W.r*Y,u+=W.g*Y,d+=W.b*Y;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],Y);C++}else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ae=D.shadow,oe=t.get(D);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),n.sunShadow[p]=oe,n.sunShadowMap[p]=ce;let Oe=ae.getViewportCount();for(let Je=0;Je<Oe;Je++)n.sunShadowMatrix[x+Je]=ae.getMatrix(Je),n.sunShadowCascade[x+Je]=ae._cascadeData[Je];x+=Oe,p++}n.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ae=D.shadow,oe=t.get(D);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,n.directionalShadow[m]=oe,n.directionalShadowMap[m]=ce,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(W).multiplyScalar(Y),Z.distance=V,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;let ae=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,ae.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=ae.matrix,D.castShadow){let oe=t.get(D);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,n.spotShadow[v]=oe,n.spotShadowMap[v]=ce,M++}v++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(W).multiplyScalar(Y),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=Z,y++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let ae=D.shadow,oe=t.get(D);oe.shadowIntensity=ae.intensity,oe.shadowBias=ae.bias,oe.shadowNormalBias=ae.normalBias,oe.shadowRadius=ae.radius,oe.shadowMapSize=ae.mapSize,oe.shadowCameraNear=ae.camera.near,oe.shadowCameraFar=ae.camera.far,n.pointShadow[g]=oe,n.pointShadowMap[g]=ce,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(Y),Z.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[_]=Z,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==y||N.hemiLength!==_||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==S||N.numSpotShadows!==M||N.numSpotMaps!==b||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=y,N.hemiLength=_,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=S,N.numSpotShadows=M,N.numSpotMaps=b,N.numLightProbes=C,n.version=n_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function wf(i){let e=new s_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new wf(i),e.set(s,[o])):r>=a.length?(o=new wf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,l_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],c_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Tf=new ct,Va=new U,zh=new U;function h_(i,e,t){let n=new es,s=new le,r=new le,a=new Ot,o=new yr,l=new jo,c={},h=t.maxTextureSize,u={[Ti]:An,[An]:Ti,[mt]:mt},d=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new an(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(S,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===pu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Rs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=g!==this.type;X&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=S.length;D<W;D++){let Y=S[D],V=Y.shadow;if(V===void 0){et("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ce=V.getFrameExtents();s.multiply(ce),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,V.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Z,V.map===null||X===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===br){if(Y.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Nn(s.x,s.y,{format:rs,type:qn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new oi(s.x,s.y,ii),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=ki,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn}else Y.isPointLight?(V.map=new Wa(s.x),V.map.depthTexture=new ga(s.x,Xn)):(V.map=new Nn(s.x,s.y),V.map.depthTexture=new oi(s.x,s.y,Xn)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=ki,this.type===As?(V.map.depthTexture.compareFunction=Z?Eh:Th,V.map.depthTexture.minFilter=Vn,V.map.depthTexture.magFilter=Vn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=vn,V.map.depthTexture.magFilter=vn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ae=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,b);let oe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Oe=0;Oe<ae;Oe++){let Je=V.getCamera(Oe);if(Y.isPointLight){let j=V.camera,Re=V.matrix,Be=Y.distance||j.far;Be!==j.far&&(j.far=Be,j.updateProjectionMatrix()),Va.setFromMatrixPosition(Y.matrixWorld),j.position.copy(Va),zh.copy(j.position),zh.add(l_[Oe]),j.up.copy(c_[Oe]),j.lookAt(zh),j.updateMatrixWorld(),Re.makeTranslation(-Va.x,-Va.y,-Va.z),Tf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Tf,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,Oe),i.clear();else{Oe===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(Oe);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}n=V.getFrustum(Oe),_(M,b,Je,Y,oe,this.type)}V.isPointLightShadow!==!0&&this.type===br&&v(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(P,C,N)};function v(S,M){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Nn(s.x,s.y,{format:rs,type:qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,b,f,x,null)}function y(S,M,b,P){let C=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let k=C.uuid,X=M.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let W=D[X];W===void 0&&(W=C.clone(),D[X]=W,M.addEventListener("dispose",T)),C=W}if(C.visible=M.visible,C.wireframe=M.wireframe,P===br?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=i.properties.get(C);k.light=b}return C}function _(S,M,b,P,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===br)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let D=e.update(S),W=S.material;if(Array.isArray(W)){let Y=D.groups;for(let V=0,ce=Y.length;V<ce;V++){let Z=Y[V],ae=W[Z.materialIndex];if(ae&&ae.visible){let oe=y(S,ae,P,N);S.onBeforeShadow(i,S,M,b,D,oe,Z),i.renderBufferDirect(b,null,D,oe,S,Z),S.onAfterShadow(i,S,M,b,D,oe,Z)}}}else if(W.visible){let Y=y(S,W,P,N);S.onBeforeShadow(i,S,M,b,D,Y,null),i.renderBufferDirect(b,null,D,Y,S,null),S.onAfterShadow(i,S,M,b,D,Y,null)}}let X=S.children;for(let D=0,W=X.length;D<W;D++)_(X[D],M,b,P,C,N)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function d_(i,e){function t(){let I=!1,$=new Ot,q=null,ye=new Ot(0,0,0,0);return{setMask:function(xe){q!==xe&&!I&&(i.colorMask(xe,xe,xe,xe),q=xe)},setLocked:function(xe){I=xe},setClear:function(xe,ue,Ye,ot,fe){fe===!0&&(xe*=ot,ue*=ot,Ye*=ot),$.set(xe,ue,Ye,ot),ye.equals($)===!1&&(i.clearColor(xe,ue,Ye,ot),ye.copy($))},reset:function(){I=!1,q=null,ye.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,q=null,ye=null,xe=null;return{setReversed:function(ue){if($!==ue){let Ye=e.get("EXT_clip_control");ue?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),$=ue;let ot=xe;xe=null,this.setClear(ot)}},getReversed:function(){return $},setTest:function(ue){ue?Ie(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(ue){q!==ue&&!I&&(i.depthMask(ue),q=ue)},setFunc:function(ue){if($&&(ue=Zu[ue]),ye!==ue){switch(ue){case Do:i.depthFunc(i.NEVER);break;case ar:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=ue}},setLocked:function(ue){I=ue},setClear:function(ue){xe!==ue&&(xe=ue,$&&(ue=1-ue),i.clearDepth(ue))},reset:function(){I=!1,q=null,ye=null,xe=null,$=!1}}}function s(){let I=!1,$=null,q=null,ye=null,xe=null,ue=null,Ye=null,ot=null,fe=null;return{setTest:function($e){I||($e?Ie(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function($e){$!==$e&&!I&&(i.stencilMask($e),$=$e)},setFunc:function($e,pt,Ce){(q!==$e||ye!==pt||xe!==Ce)&&(i.stencilFunc($e,pt,Ce),q=$e,ye=pt,xe=Ce)},setOp:function($e,pt,Ce){(ue!==$e||Ye!==pt||ot!==Ce)&&(i.stencilOp($e,pt,Ce),ue=$e,Ye=pt,ot=Ce)},setLocked:function($e){I=$e},setClear:function($e){fe!==$e&&(i.clearStencil($e),fe=$e)},reset:function(){I=!1,$=null,q=null,ye=null,xe=null,ue=null,Ye=null,ot=null,fe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,_=null,T=null,S=null,M=null,b=new Le(0,0,0),P=0,C=!1,N=null,k=null,X=null,D=null,W=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ce=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=ce>=1):Z.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=ce>=2);let ae=null,oe={},Oe=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),j=new Ot().fromArray(Oe),Re=new Ot().fromArray(Je);function Be(I,$,q,ye){let xe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(I,ue),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<q;Ye++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D($+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ue}let qe={};qe[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ie(i.DEPTH_TEST),a.setFunc(or),Pe(!1),Se(sh),Ie(i.CULL_FACE),ne(Rs);function Ie(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function te(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function it(I,$){return d[I]!==$?(i.bindFramebuffer(I,$),d[I]=$,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Q(I,$){let q=p,ye=!1;if(I){q=f.get($),q===void 0&&(q=[],f.set($,q));let xe=I.textures;if(q.length!==xe.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ye=xe.length;ue<Ye;ue++)q[ue]=i.COLOR_ATTACHMENT0+ue;q.length=xe.length,ye=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ye=!0);ye&&i.drawBuffers(q)}function Ue(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let Qe={[Cs]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};Qe[_u]=i.MIN,Qe[yu]=i.MAX;let K={[vu]:i.ZERO,[Mu]:i.ONE,[Su]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[wu]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(I,$,q,ye,xe,ue,Ye,ot,fe,$e){if(I===Rs){m===!0&&(te(i.BLEND),m=!1);return}if(m===!1&&(Ie(i.BLEND),m=!0),I!==mu){if(I!==g||$e!==C){if((v!==Cs||T!==Cs)&&(i.blendEquation(i.FUNC_ADD),v=Cs,T=Cs),$e)switch(I){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",I);break}else switch(I){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",I);break}y=null,_=null,S=null,M=null,b.set(0,0,0),P=0,g=I,C=$e}return}xe=xe||$,ue=ue||q,Ye=Ye||ye,($!==v||xe!==T)&&(i.blendEquationSeparate(Qe[$],Qe[xe]),v=$,T=xe),(q!==y||ye!==_||ue!==S||Ye!==M)&&(i.blendFuncSeparate(K[q],K[ye],K[ue],K[Ye]),y=q,_=ye,S=ue,M=Ye),(ot.equals(b)===!1||fe!==P)&&(i.blendColor(ot.r,ot.g,ot.b,fe),b.copy(ot),P=fe),g=I,C=!1}function he(I,$){I.side===mt?te(i.CULL_FACE):Ie(i.CULL_FACE);let q=I.side===An;$&&(q=!q),Pe(q),I.blending===wr&&I.transparent===!1?ne(Rs):ne(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ye=I.stencilWrite;o.setTest(ye),ye&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ke(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Se(I){I!==uu?(Ie(i.CULL_FACE),I!==k&&(I===sh?i.cullFace(i.BACK):I===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),k=I}function lt(I){I!==X&&(V&&i.lineWidth(I),X=I)}function ke(I,$,q){I?(Ie(i.POLYGON_OFFSET_FILL),(D!==$||W!==q)&&(D=$,W=q,a.getReversed()&&($=-$,q=-q),i.polygonOffset($,q))):te(i.POLYGON_OFFSET_FILL)}function dt(I){I?Ie(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function ft(I){I===void 0&&(I=i.TEXTURE0+Y-1),ae!==I&&(i.activeTexture(I),ae=I)}function Et(I,$,q){q===void 0&&(ae===null?q=i.TEXTURE0+Y-1:q=ae);let ye=oe[q];ye===void 0&&(ye={type:void 0,texture:void 0},oe[q]=ye),(ye.type!==I||ye.texture!==$)&&(ae!==q&&(i.activeTexture(q),ae=q),i.bindTexture(I,$||qe[I]),ye.type=I,ye.texture=$)}function F(){let I=oe[ae];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(I){st("WebGLState:",I)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(I){st("WebGLState:",I)}}function Gt(){try{i.texSubImage2D(...arguments)}catch(I){st("WebGLState:",I)}}function Te(){try{i.texSubImage3D(...arguments)}catch(I){st("WebGLState:",I)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){st("WebGLState:",I)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(I){st("WebGLState:",I)}}function at(){try{i.texStorage2D(...arguments)}catch(I){st("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){st("WebGLState:",I)}}function w(){try{i.texImage2D(...arguments)}catch(I){st("WebGLState:",I)}}function z(){try{i.texImage3D(...arguments)}catch(I){st("WebGLState:",I)}}function pe(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function se(I,$){u[I]!==$&&(i.pixelStorei(I,$),u[I]=$)}function ge(I){j.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function me(I){Re.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Re.copy(I))}function ee(I,$){let q=c.get($);q===void 0&&(q=new WeakMap,c.set($,q));let ye=q.get(I);ye===void 0&&(ye=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ye,ye),q.set(I,ye))}function ie(I,$,q){let xe=c.get($).get(I);l[xe]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,q),l[xe]=q)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ae=null,oe={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,_=null,T=null,S=null,M=null,b=new Le(0,0,0),P=0,C=!1,N=null,k=null,X=null,D=null,W=null,j.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ie,disable:te,bindFramebuffer:it,drawBuffers:Q,useProgram:Ue,setBlending:ne,setMaterial:he,setFlipSided:Pe,setCullFace:Se,setLineWidth:lt,setPolygonOffset:ke,setScissorTest:dt,activeTexture:ft,bindTexture:Et,unbindTexture:F,compressedTexImage2D:zt,compressedTexImage3D:vt,texImage2D:w,texImage3D:z,pixelStorei:se,getParameter:pe,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:at,texStorage3D:R,texSubImage2D:Gt,texSubImage3D:Te,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ke,scissor:ge,viewport:me,reset:be}}function u_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):na("canvas")}function v(R,w,z){let pe=1,se=at(R);if((se.width>z||se.height>z)&&(pe=z/Math.max(se.width,se.height)),pe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(pe*se.width),me=Math.floor(pe*se.height);d===void 0&&(d=g(ge,me));let ee=w?g(ge,me):d;return ee.width=ge,ee.height=me,ee.getContext("2d").drawImage(R,0,0,ge,me),et("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+me+")."),ee}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function y(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,w,z,pe,se,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;pe&&(me=e.get("EXT_texture_norm16"),me||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===i.RED&&(z===i.FLOAT&&(ee=i.R32F),z===i.HALF_FLOAT&&(ee=i.R16F),z===i.UNSIGNED_BYTE&&(ee=i.R8),z===i.UNSIGNED_SHORT&&me&&(ee=me.R16_EXT),z===i.SHORT&&me&&(ee=me.R16_SNORM_EXT)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.R8UI),z===i.UNSIGNED_SHORT&&(ee=i.R16UI),z===i.UNSIGNED_INT&&(ee=i.R32UI),z===i.BYTE&&(ee=i.R8I),z===i.SHORT&&(ee=i.R16I),z===i.INT&&(ee=i.R32I)),w===i.RG&&(z===i.FLOAT&&(ee=i.RG32F),z===i.HALF_FLOAT&&(ee=i.RG16F),z===i.UNSIGNED_BYTE&&(ee=i.RG8),z===i.UNSIGNED_SHORT&&me&&(ee=me.RG16_EXT),z===i.SHORT&&me&&(ee=me.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RG8UI),z===i.UNSIGNED_SHORT&&(ee=i.RG16UI),z===i.UNSIGNED_INT&&(ee=i.RG32UI),z===i.BYTE&&(ee=i.RG8I),z===i.SHORT&&(ee=i.RG16I),z===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),z===i.UNSIGNED_INT&&(ee=i.RGB32UI),z===i.BYTE&&(ee=i.RGB8I),z===i.SHORT&&(ee=i.RGB16I),z===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),z===i.UNSIGNED_INT&&(ee=i.RGBA32UI),z===i.BYTE&&(ee=i.RGBA8I),z===i.SHORT&&(ee=i.RGBA16I),z===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(ee=me.RGB16_EXT),z===i.SHORT&&me&&(ee=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){let ie=ge?ta:bt.getTransfer(se);z===i.FLOAT&&(ee=i.RGBA32F),z===i.HALF_FLOAT&&(ee=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ee=ie===Dt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(ee=me.RGBA16_EXT),z===i.SHORT&&me&&(ee=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function M(R,w){let z;return R?w===null||w===Xn||w===Ps?z=i.DEPTH24_STENCIL8:w===ii?z=i.DEPTH32F_STENCIL8:w===Er&&(z=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xn||w===Ps?z=i.DEPTH_COMPONENT24:w===ii?z=i.DEPTH_COMPONENT32F:w===Er&&(z=i.DEPTH_COMPONENT16),z}function b(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Vn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function C(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function N(R){X(R.target)}function k(R){D(R.target)}function X(R){R.removeEventListener("dispose",N),C(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function D(R){R.removeEventListener("dispose",k),C(R),ce(R)}function W(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):X(w))}p.clear(),u.clear()}function Y(R){let w=n.get(R);if(w.__webglInit===void 0)return;let z=R.source,pe=f.get(z);if(pe){let se=pe[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&V(R),Object.keys(pe).length===0&&f.delete(z)}n.remove(R)}function V(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let z=R.source,pe=f.get(z);delete pe[w.__cacheKey],a.memory.textures--}function ce(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&X(z),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let ge=0;ge<w.__webglFramebuffer[se].length;ge++)i.deleteFramebuffer(w.__webglFramebuffer[se][ge]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pe=R.textures;for(let se=0,ge=pe.length;se<ge;se++){let me=n.get(pe[se]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(pe[se])}n.remove(R)}let Z=0;function ae(){Z=0}function oe(){return Z}function Oe(R){Z=R}function Je(){let R=Z;return R>=s.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function j(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Re(R,w){let z=n.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let pe=R.image;if(pe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{he(z,R,w);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function Be(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){he(z,R,w);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function qe(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){he(z,R,w);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function Ie(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Pe(z,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let te={[Qi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},it={[vn]:i.NEAREST,[Fu]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[ul]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Q={[zu]:i.NEVER,[Ah]:i.ALWAYS,[Gu]:i.LESS,[Th]:i.LEQUAL,[Vu]:i.EQUAL,[Eh]:i.GEQUAL,[Hu]:i.GREATER,[Wu]:i.NOTEQUAL};function Ue(R,w){if(w.type===ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Vn||w.magFilter===ul||w.magFilter===Na||w.magFilter===zi||w.minFilter===Vn||w.minFilter===ul||w.minFilter===Na||w.minFilter===zi)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,te[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,te[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,te[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,it[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==Na&&w.minFilter!==zi||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qe(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",N),P(w));let pe=w.source,se=f.get(pe);se===void 0&&(se={},f.set(pe,se));let ge=j(w);if(ge!==R.__cacheKey){se[ge]===void 0&&(se[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),se[ge].usedTimes++;let me=se[R.__cacheKey];me!==void 0&&(se[R.__cacheKey].usedTimes--,me.usedTimes===0&&V(w)),R.__cacheKey=ge,R.__webglTexture=se[ge].texture}return z}function K(R,w,z){return Math.floor(Math.floor(R/z)/w)}function ne(R,w,z,pe){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,pe,w.data);else{ge.sort((I,$)=>I.start-$.start);let me=0;for(let I=1;I<ge.length;I++){let $=ge[me],q=ge[I],ye=$.start+$.count,xe=K(q.start,w.width,4),ue=K($.start,w.width,4);q.start<=ye+1&&xe===ue&&K(q.start+q.count-1,w.width,4)===xe?$.count=Math.max($.count,q.start+q.count-$.start):(++me,ge[me]=q)}ge.length=me+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let I=0,$=ge.length;I<$;I++){let q=ge[I],ye=Math.floor(q.start/4),xe=Math.ceil(q.count/4),ue=ye%w.width,Ye=Math.floor(ye/w.width),ot=xe,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,ue,Ye,ot,fe,z,pe,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function he(R,w,z){let pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=i.TEXTURE_3D);let se=Qe(R,w),ge=w.source;t.bindTexture(pe,R.__webglTexture,i.TEXTURE0+z);let me=n.get(ge);if(ge.version!==me.__version||se===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=bt.getPrimaries(bt.workingColorSpace),$e=w.colorSpace===Vi?null:bt.getPrimaries(w.colorSpace),pt=w.colorSpace===Vi||fe===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=v(w.image,!1,s.maxTextureSize);ie=Ke(w,ie);let be=r.convert(w.format,w.colorSpace),I=r.convert(w.type),$=S(w.internalFormat,be,I,w.normalized,w.colorSpace,w.isVideoTexture);Ue(pe,w);let q,ye=w.mipmaps,xe=w.isVideoTexture!==!0,ue=me.__version===void 0||se===!0,Ye=ge.dataReady,ot=b(w,ie);if(w.isDepthTexture)$=M(w.format===Gi,w.type),ue&&(xe?t.texStorage2D(i.TEXTURE_2D,1,$,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,$,ie.width,ie.height,0,be,I,null));else if(w.isDataTexture)if(ye.length>0){xe&&ue&&t.texStorage2D(i.TEXTURE_2D,ot,$,ye[0].width,ye[0].height);for(let fe=0,$e=ye.length;fe<$e;fe++)q=ye[fe],xe?Ye&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,q.width,q.height,be,I,q.data):t.texImage2D(i.TEXTURE_2D,fe,$,q.width,q.height,0,be,I,q.data);w.generateMipmaps=!1}else xe?(ue&&t.texStorage2D(i.TEXTURE_2D,ot,$,ie.width,ie.height),Ye&&ne(w,ie,be,I)):t.texImage2D(i.TEXTURE_2D,0,$,ie.width,ie.height,0,be,I,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,$,ye[0].width,ye[0].height,ie.depth);for(let fe=0,$e=ye.length;fe<$e;fe++)if(q=ye[fe],w.format!==ci)if(be!==null)if(xe){if(Ye)if(w.layerUpdates.size>0){let pt=Bh(q.width,q.height,w.format,w.type);for(let Ce of w.layerUpdates){let Ft=q.data.subarray(Ce*pt/q.data.BYTES_PER_ELEMENT,(Ce+1)*pt/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ce,q.width,q.height,1,be,Ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,q.width,q.height,ie.depth,be,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,$,q.width,q.height,ie.depth,0,q.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,q.width,q.height,ie.depth,be,I,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,$,q.width,q.height,ie.depth,0,be,I,q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&ue&&t.texStorage2D(i.TEXTURE_2D,ot,$,ye[0].width,ye[0].height);for(let fe=0,$e=ye.length;fe<$e;fe++)q=ye[fe],w.format!==ci?be!==null?xe?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,q.width,q.height,be,q.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,$,q.width,q.height,0,q.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ye&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,q.width,q.height,be,I,q.data):t.texImage2D(i.TEXTURE_2D,fe,$,q.width,q.height,0,be,I,q.data)}else if(w.isDataArrayTexture)if(xe){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,$,ie.width,ie.height,ie.depth),Ye)if(w.layerUpdates.size>0){let fe=Bh(ie.width,ie.height,w.format,w.type);for(let $e of w.layerUpdates){let pt=ie.data.subarray($e*fe/ie.data.BYTES_PER_ELEMENT,($e+1)*fe/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,ie.width,ie.height,1,be,I,pt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,I,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,ie.width,ie.height,ie.depth,0,be,I,ie.data);else if(w.isData3DTexture)xe?(ue&&t.texStorage3D(i.TEXTURE_3D,ot,$,ie.width,ie.height,ie.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,I,ie.data)):t.texImage3D(i.TEXTURE_3D,0,$,ie.width,ie.height,ie.depth,0,be,I,ie.data);else if(w.isFramebufferTexture){if(ue)if(xe)t.texStorage2D(i.TEXTURE_2D,ot,$,ie.width,ie.height);else{let fe=ie.width,$e=ie.height;for(let pt=0;pt<ot;pt++)t.texImage2D(i.TEXTURE_2D,pt,$,fe,$e,0,be,I,null),fe>>=1,$e>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let fe=i.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),ie.parentNode!==fe){fe.appendChild(ie),u.add(w),fe.onpaint=$e=>{let pt=$e.changedElements;for(let Ce of u)pt.includes(Ce.image)&&(Ce.needsUpdate=!0)},fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let pt=i.RGBA,Ce=i.RGBA,Ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pt,Ce,Ft,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(xe&&ue){let fe=at(ye[0]);t.texStorage2D(i.TEXTURE_2D,ot,$,fe.width,fe.height)}for(let fe=0,$e=ye.length;fe<$e;fe++)q=ye[fe],xe?Ye&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,be,I,q):t.texImage2D(i.TEXTURE_2D,fe,$,be,I,q);w.generateMipmaps=!1}else if(xe){if(ue){let fe=at(ie);t.texStorage2D(i.TEXTURE_2D,ot,$,fe.width,fe.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,I,ie)}else t.texImage2D(i.TEXTURE_2D,0,$,be,I,ie);y(w)&&w.mipmapsAutoUpdate===!0&&_(pe),me.__version=ge.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Pe(R,w,z){if(w.image.length!==6)return;let pe=Qe(R,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ge=n.get(se);if(se.version!==ge.__version||pe===!0){t.activeTexture(i.TEXTURE0+z);let me=bt.getPrimaries(bt.workingColorSpace),ee=w.colorSpace===Vi?null:bt.getPrimaries(w.colorSpace),ie=w.colorSpace===Vi||me===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let be=w.isCompressedTexture||w.image[0].isCompressedTexture,I=w.image[0]&&w.image[0].isDataTexture,$=[];for(let Ce=0;Ce<6;Ce++)!be&&!I?$[Ce]=v(w.image[Ce],!0,s.maxCubemapSize):$[Ce]=I?w.image[Ce].image:w.image[Ce],$[Ce]=Ke(w,$[Ce]);let q=$[0],ye=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),ue=S(w.internalFormat,ye,xe,w.normalized,w.colorSpace),Ye=w.isVideoTexture!==!0,ot=ge.__version===void 0||pe===!0,fe=se.dataReady,$e=b(w,q);Ue(i.TEXTURE_CUBE_MAP,w);let pt;if(w.isDepthTexture){if(ue=M(w.format===Gi,w.type),ot)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,q.width,q.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ue,q.width,q.height,0,ye,xe,null)}else if(be){Ye&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ue,q.width,q.height);for(let Ce=0;Ce<6;Ce++){pt=$[Ce].mipmaps;for(let Ft=0;Ft<pt.length;Ft++){let gn=pt[Ft];w.format!==ci?ye!==null?Ye?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft,0,0,gn.width,gn.height,ye,gn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft,ue,gn.width,gn.height,0,gn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft,0,0,gn.width,gn.height,ye,xe,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft,ue,gn.width,gn.height,0,ye,xe,gn.data)}}}else{if(pt=w.mipmaps,Ye&&ot){pt.length>0&&$e++;let Ce=at($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,ue,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(I){Ye?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,$[Ce].width,$[Ce].height,ye,xe,$[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ue,$[Ce].width,$[Ce].height,0,ye,xe,$[Ce].data);for(let Ft=0;Ft<pt.length;Ft++){let qi=pt[Ft].image[Ce].image;Ye?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft+1,0,0,qi.width,qi.height,ye,xe,qi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft+1,ue,qi.width,qi.height,0,ye,xe,qi.data)}}else{Ye?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ye,xe,$[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ue,ye,xe,$[Ce]);for(let Ft=0;Ft<pt.length;Ft++){let gn=pt[Ft];Ye?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft+1,0,0,ye,xe,gn.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ft+1,ue,ye,xe,gn.image[Ce])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ge.__version=se.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Se(R,w,z,pe,se,ge){let me=r.convert(z.format,z.colorSpace),ee=r.convert(z.type),ie=S(z.internalFormat,me,ee,z.normalized,z.colorSpace),be=n.get(w),I=n.get(z);if(I.__renderTarget=w,!be.__hasExternalTextures){let $=Math.max(1,w.width>>ge),q=Math.max(1,w.height>>ge);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ie,$,q,w.depth,0,me,ee,null):t.texImage2D(se,ge,ie,$,q,0,me,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,se,I.__webglTexture,0,Gt(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,se,I.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let pe=w.depthTexture,se=pe&&pe.isDepthTexture?pe.type:null,ge=M(w.stencilBuffer,se),me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(w),ge,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(w),ge,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ge,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,R)}else{let pe=w.textures;for(let se=0;se<pe.length;se++){let ge=pe[se],me=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),ie=S(ge.internalFormat,me,ee,ge.normalized,ge.colorSpace);Te(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(w),ie,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(R,w,z){let pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(w.depthTexture);se.__renderTarget=w;let ge=pe?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||ge.width!==w.width||ge.height!==w.height)&&(ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0),pe?Ie(w.depthTexture,0):Re(w.depthTexture,0);let me=se.__webglTexture,ee=Gt(w),ie=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,be=w.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)Te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,me,0);else if(w.depthTexture.format===Gi)Te(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(R){let w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let pe=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",se)};pe.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=pe}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let pe=0;pe<6;pe++)ke(w.__webglFramebuffer[pe],R,pe);else R.texture.mipmaps.length>0?ke(w.__webglFramebuffer[0],R,0):ke(w.__webglFramebuffer,R,0);else if(z){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=i.createRenderbuffer(),lt(w.__webglDepthbuffer[pe],R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),lt(w.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(R,w,z){let pe=n.get(R);w!==void 0&&Se(pe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&dt(R)}function Et(R){let w=R.texture,z=n.get(R),pe=n.get(w);R.addEventListener("dispose",k),P(R);let se=R.textures,ge=R.isWebGLCubeRenderTarget===!0,me=se.length>1;if(me||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=w.version,a.memory.textures++),ge){z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){z.__webglFramebuffer[ee]=[];for(let ie=0;ie<w.mipmaps.length;ie++)z.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else z.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)z.__webglFramebuffer[ee]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let ee=0,ie=se.length;ee<ie;ee++){let be=n.get(se[ee]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Te(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let ie=se[ee];z.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ee]);let be=r.convert(ie.format,ie.colorSpace),I=r.convert(ie.type),$=S(ie.internalFormat,be,I,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),q=Gt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,$,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,z.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Se(z.__webglFramebuffer[ee][ie],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else Se(z.__webglFramebuffer[ee],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);y(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ee=0,ie=se.length;ee<ie;ee++){let be=se[ee],I=n.get(be),$=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,I.__webglTexture),Ue($,be),Se(z.__webglFramebuffer,R,be,i.COLOR_ATTACHMENT0+ee,$,0),y(be)&&_($)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,pe.__webglTexture),Ue(ee,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Se(z.__webglFramebuffer[ie],R,w,i.COLOR_ATTACHMENT0,ee,ie);else Se(z.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ee,0);y(w)?_(ee):w.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&dt(R)}function F(R){let w=R.textures;for(let z=0,pe=w.length;z<pe;z++){let se=w[z];if(y(se)&&se.mipmapsAutoUpdate===!0){let ge=T(R),me=n.get(se).__webglTexture;t.bindTexture(ge,me),_(ge),t.unbindTexture()}}}let zt=[];function vt(R){if(R.samples>0){if(Te(R)===!1){let w=R.textures,z=R.width,pe=R.height,se=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(R),ee=w.length>1;if(ee)for(let be=0;be<w.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let be=0;be<w.length;be++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[be]);let I=n.get(w[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,z,pe,0,0,z,pe,se,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+be),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let be=0;be<w.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,me.__webglColorRenderbuffer[be]);let I=n.get(w[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Gt(R){return Math.min(s.maxSamples,R.samples)}function Te(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ke(R,w){let z=R.colorSpace,pe=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==xs&&z!==Vi&&(bt.getTransfer(z)===Dt?(pe!==ci||se!==Wn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",z)),w}function at(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=Oe,this.setTexture2D=Re,this.setTexture2DArray=Be,this.setTexture3D=qe,this.setTextureCube=Ie,this.rebindTextures=ft,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Te,this.dispose=W}function f_(i,e){function t(n,s=Vi){let r,a=bt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===yh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===bh)return i.RGB;if(n===ci)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===Ml||n===Sl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===El||n===Al||n===Rl||n===ka||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Tl)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Gl||n===Vl||n===Hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===za||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Yh,g={},v=t.getContextAttributes(),y=null,_=null,T=[],S=[],M=new le,b=null,P=null,C=new Dn;C.viewport=new Ot;let N=new Dn;N.viewport=new Ot;let k=[C,N],X=new cl,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Re=T[j];return Re===void 0&&(Re=new ur,T[j]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(j){let Re=T[j];return Re===void 0&&(Re=new ur,T[j]=Re),Re.getGripSpace()},this.getHand=function(j){let Re=T[j];return Re===void 0&&(Re=new ur,T[j]=Re),Re.getHandSpace()};function Y(j){let Re=S.indexOf(j.inputSource);if(Re===-1)return;let Be=T[Re];Be!==void 0&&(Be.update(j.inputSource,j.frame,c||a),Be.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",ce);for(let j=0;j<T.length;j++){let Re=S[j];Re!==null&&(S[j]=null,T[j].disconnect(Re))}D=null,W=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",ce),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,qe=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=v.stencil?Gi:ki,qe=v.stencil?Ps:Xn);let te={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Nn(d.textureWidth,d.textureHeight,{format:ci,type:Wn,depthTexture:new oi(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Nn(f.framebufferWidth,f.framebufferHeight,{format:ci,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ce(j){for(let Re=0;Re<j.removed.length;Re++){let Be=j.removed[Re],qe=S.indexOf(Be);qe>=0&&(S[qe]=null,T[qe].disconnect(Be))}for(let Re=0;Re<j.added.length;Re++){let Be=j.added[Re],qe=S.indexOf(Be);if(qe===-1){for(let te=0;te<T.length;te++)if(te>=S.length){S.push(Be),qe=te;break}else if(S[te]===null){S[te]=Be,qe=te;break}if(qe===-1)break}let Ie=T[qe];Ie&&Ie.connect(Be)}}function Z(j,Re){Re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Re=j.near,Be=j.far;m.texture!==null&&(m.depthNear>0&&(Re=m.depthNear),m.depthFar>0&&(Be=m.depthFar)),X.near=N.near=C.near=Re,X.far=N.far=C.far=Be,(D!==X.near||W!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,W=X.far),X.layers.mask=j.layers.mask|6,C.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let qe=j.parent,Ie=X.cameras;Z(X,qe);for(let te=0;te<Ie.length;te++)Z(Ie[te],qe);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),ae(j,X,qe)};function ae(j,Re,Be){Be===null?j.matrix.copy(Re.matrixWorld):(j.matrix.copy(Be.matrixWorld),j.matrix.invert(),j.matrix.multiply(Re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Re.projectionMatrix),j.projectionMatrixInverse.copy(Re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=hr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(j){return g[j]};let oe=null;function Oe(j,Re){if(h=Re.getViewerPose(c||a),p=Re,h!==null){let Be=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let qe=!1;Be.length!==X.cameras.length&&(X.cameras.length=0,qe=!0);for(let Q=0;Q<Be.length;Q++){let Ue=Be[Q],Qe=null;if(f!==null)Qe=f.getViewport(Ue);else{let ne=u.getViewSubImage(d,Ue);Qe=ne.viewport,Q===0&&(e.setRenderTargetTextures(_,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(_))}let K=k[Q];K===void 0&&(K=new Dn,K.layers.enable(Q),K.viewport=new Ot,k[Q]=K),K.matrix.fromArray(Ue.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ue.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Q===0&&(X.matrix.copy(K.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),qe===!0&&X.cameras.push(K)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Q=u.getDepthInformation(Be[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(Ie&&Ie.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Q=0;Q<Be.length;Q++){let Ue=Be[Q].camera;if(Ue){let Qe=g[Ue];Qe||(Qe=new xa,g[Ue]=Qe);let K=u.getCameraImage(Ue);Qe.sourceTexture=K}}}}for(let Be=0;Be<T.length;Be++){let qe=S[Be],Ie=T[Be];qe!==null&&Ie!==void 0&&Ie.update(qe,Re,c||a)}oe&&oe(j,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),p=null}let Je=new Ef;Je.setAnimationLoop(Oe),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},g_=new ct,Ff=new ht;Ff.set(-1,0,0,0,1,0,0,0,1);function x_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Uh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ff),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,e,t,n){let s={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,y){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=i.createBuffer(),_=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,M=_.length;S<M;S++){let b=_[S];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)h(b[P],S,P,T);else h(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,T){if(d(v,y,_,T)===!0){let S=v.__offset,M=v.value;if(Array.isArray(M)){let b=0;for(let P=0;P<M.length;P++){let C=M[P],N=x(C,!0);u(C,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function d(v,y,_,T){let S=v.value,M=y+"_"+_;if(Array.isArray(S)){T[M]===void 0&&(T[M]=[]);let b=T[M],P=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(P=!0);return P}return f(S,T,M)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let T=y[_];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let y=v.uniforms,_=0,T=16;for(let M=0,b=y.length;M<b;M++){let P=Array.isArray(y[M])?y[M]:[y[M]];for(let C=0,N=P.length;C<N;C++){let k=P[C],X=Array.isArray(k.value)?k.value:[k.value],D=Array.isArray(y[M])||Array.isArray(k.value),W=_;for(let V=0,ce=X.length;V<ce;V++){let Z=X[V],ae=x(Z,D),oe=_%T,Oe=oe%ae.boundary,Je=oe+Oe;_+=Oe,Je!==0&&T-Je<ae.storage&&(_+=T-Je),V===0&&(W=_),_+=ae.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((_-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let S=_%T;return S>0&&(_+=T-S),v.__size=_,v.__cache={},this}function x(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function v_(){return Ai===null&&(Ai=new mr(y_,16,16,rs,qn),Ai.name="DFG_LUT",Ai.minFilter=Vn,Ai.magFilter=Vn,Ai.wrapS=Mi,Ai.wrapT=Mi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var ec=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([yl,_l,xl]),g=new Set([Wn,Xn,Er,Ps,pl,ml]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,S=null,M=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,k=null,X=null,D=null,W=null;this._outputColorSpace=yn;let Y=0,V=0,ce=null,Z=-1,ae=null,oe=new Ot,Oe=new Ot,Je=null,j=new Le(0),Re=0,Be=t.width,qe=t.height,Ie=1,te=null,it=null,Q=new Ot(0,0,Be,qe),Ue=new Ot(0,0,Be,qe),Qe=!1,K=new es,ne=new Xo,he=!1,Pe=!1,Se=new ct,lt=new U,ke=new Ot,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Et(){return ce===null?Ie:1}let F=n;function zt(E,O){return t.getContext(E,O)}let vt,Gt,Te,Vt,Ke,at,R,w,z,pe,se,ge,me,ee,ie,be,I,$,q,ye,xe,ue,Ye;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),F===null){let O="webgl2";if(F=zt(O,E),F===null)throw zt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(E){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),st("WebGLRenderer: "+E.message),E}function ot(){vt=new P1(F),vt.init(),xe=new f_(F,vt),Gt=new v1(F,vt,e,xe),Te=new d_(F,vt),Gt.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),X=F.createFramebuffer(),D=F.createFramebuffer(),W=F.createFramebuffer(),Vt=new N1(F),Ke=new Kx,at=new u_(F,vt,Te,Ke,Gt,xe,Vt),R=new I1(C),w=new F0(F),ue=new _1(F,w),z=new L1(F,w,Vt,ue),pe=new F1(F,z,w,ue,Vt),$=new U1(F,Gt,at),ie=new M1(Ke),se=new $x(C,R,vt,Gt,ue,ie),ge=new x_(C,Ke),me=new Qx,ee=new r_(vt),I=new x1(C,R,Te,pe,p,l),be=new h_(C,pe,Gt),Ye=new __(F,Vt,Gt,Te),q=new y1(F,vt,Vt),ye=new D1(F,vt,Vt),Vt.programs=se.programs,C.capabilities=Gt,C.extensions=vt,C.properties=Ke,C.renderLists=me,C.shadowMap=be,C.state=Te,C.info=Vt}x!==Wn&&(P=new B1(x,t.width,t.height,o,s,r));let fe=new Zh(C,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(E){E!==void 0&&(Ie=E,this.setSize(Be,qe,!1))},this.getSize=function(E){return E.set(Be,qe)},this.setSize=function(E,O,J=!0){if(fe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=E,qe=O,t.width=Math.floor(E*Ie),t.height=Math.floor(O*Ie),J===!0&&(t.style.width=E+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Be*Ie,qe*Ie).floor()},this.setDrawingBufferSize=function(E,O,J){Be=E,qe=O,Ie=J,t.width=Math.floor(E*J),t.height=Math.floor(O*J),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(x===Wn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(oe)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,O,J,G){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,O,J,G),Te.viewport(oe.copy(Q).multiplyScalar(Et()).round())},this.getScissor=function(E){return E.copy(Ue)},this.setScissor=function(E,O,J,G){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,O,J,G),Te.scissor(Oe.copy(Ue).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(E){Te.setScissorTest(Qe=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,J=!0){let G=0;if(E){let H=!1;if(ce!==null){let Ae=ce.texture.format;H=m.has(Ae)}if(H){let Ae=ce.texture.type,ze=g.has(Ae),Ee=I.getClearColor(),Ne=I.getClearAlpha(),Xe=Ee.r,ut=Ee.g,Mt=Ee.b;ze?(v[0]=Xe,v[1]=ut,v[2]=Mt,v[3]=Ne,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Xe,y[1]=ut,y[2]=Mt,y[3]=Ne,F.clearBufferiv(F.COLOR,0,y))}else G|=F.COLOR_BUFFER_BIT}O&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),I.dispose(),me.dispose(),ee.dispose(),at.dispose(),Ke.dispose(),R.dispose(),pe.dispose(),z.dispose(),ue.dispose(),Ye.dispose(),se.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",gd),fe.removeEventListener("sessionend",xd),ls.stop()};function $e(E){E.preventDefault(),ia("WebGLRenderer: Context Lost."),N=!0}function pt(){ia("WebGLRenderer: Context Restored."),N=!1;let E=Vt.autoReset,O=be.enabled,J=be.autoUpdate,G=be.needsUpdate,H=be.type;ot(),Vt.autoReset=E,be.enabled=O,be.autoUpdate=J,be.needsUpdate=G,be.type=H}function Ce(E){st("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ft(E){let O=E.target;O.removeEventListener("dispose",Ft),gn(O)}function gn(E){qi(E),Ke.remove(E)}function qi(E){let O=Ke.get(E).programs;O!==void 0&&(O.forEach(function(J){se.releaseProgram(J)}),E.isShaderMaterial&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,J,G,H,Ae){O===null&&(O=dt);let ze=H.isMesh&&H.matrixWorld.determinantAffine()<0,Ee=ap(E,O,J,G,H);Te.setMaterial(G,ze);let Ne=J.index,Xe=1;if(G.wireframe===!0){if(Ne=z.getWireframeAttribute(J),Ne===void 0)return;Xe=2}let ut=J.drawRange,Mt=J.attributes.position,Ve=ut.start*Xe,St=(ut.start+ut.count)*Xe;Ae!==null&&(Ve=Math.max(Ve,Ae.start*Xe),St=Math.min(St,(Ae.start+Ae.count)*Xe)),Ne!==null?(Ve=Math.max(Ve,0),St=Math.min(St,Ne.count)):Mt!=null&&(Ve=Math.max(Ve,0),St=Math.min(St,Mt.count));let on=St-Ve;if(on<0||on===1/0)return;ue.setup(H,G,Ee,J,Ne);let qt,Ht=q;if(Ne!==null&&(qt=w.get(Ne),Ht=ye,Ht.setIndex(qt)),H.isMesh)G.wireframe===!0?(Te.setLineWidth(G.wireframeLinewidth*Et()),Ht.setMode(F.LINES)):Ht.setMode(F.TRIANGLES);else if(H.isLine){let Cn=G.linewidth;Cn===void 0&&(Cn=1),Te.setLineWidth(Cn*Et()),H.isLineSegments?Ht.setMode(F.LINES):H.isLineLoop?Ht.setMode(F.LINE_LOOP):Ht.setMode(F.LINE_STRIP)}else H.isPoints?Ht.setMode(F.POINTS):H.isSprite&&Ht.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Cn=H._multiDrawStarts,He=H._multiDrawCounts,zn=H._multiDrawCount,Pt=Ne?w.get(Ne).bytesPerElement:1,cs=Ke.get(G).currentProgram.getUniforms();for(let In=0;In<zn;In++)cs.setValue(F,"_gl_DrawID",In),Ht.render(Cn[In]/Pt,He[In])}else if(H.isInstancedMesh)Ht.renderInstances(Ve,on,H.count);else if(J.isInstancedBufferGeometry){let Cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,He=Math.min(J.instanceCount,Cn);Ht.renderInstances(Ve,on,He)}else Ht.render(Ve,on)};function md(E,O,J,G){k!==null&&E.isNodeMaterial&&k.setObject(G,E),he===!0&&ie.setState(E,J,!1),E.transparent===!0&&E.side===mt&&E.forceSinglePass===!1?(E.side=An,E.needsUpdate=!0,Br(E,O,G),E.side=Ti,E.needsUpdate=!0,Br(E,O,G),E.side=mt):Br(E,O,G)}this.compile=function(E,O,J=null){J===null&&(J=E),k!==null&&k.renderStart(E,O,J),S=ee.get(J),S.init(O),b.push(S),J.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),E!==J&&E.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Pe=this.localClippingEnabled,he=ie.init(this.clippingPlanes,Pe),he===!0&&ie.setGlobalState(this.clippingPlanes,O),k!==null&&be.render(S.state.shadowsArray,J,O);let G=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Ae=H.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){let Ee=Ae[ze];md(Ee,J,O,H),G.add(Ee)}else md(Ae,J,O,H),G.add(Ae)}),S=b.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(E,O,J=null){let G=this.compile(E,O,J);return new Promise(H=>{function Ae(){if(G.forEach(function(ze){let Ne=Ke.get(ze).currentProgram;(Ne===void 0||Ne.isReady())&&G.delete(ze)}),G.size===0){H(E);return}setTimeout(Ae,10)}vt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let _c=null;function sp(E){_c&&_c(E)}function gd(){ls.stop()}function xd(){ls.start()}let ls=new Ef;ls.setAnimationLoop(sp),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(E){_c=E,fe.setAnimationLoop(E),E===null?ls.stop():ls.start()},fe.addEventListener("sessionstart",gd),fe.addEventListener("sessionend",xd),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(E,O);let J=fe.enabled===!0&&fe.isPresenting===!0,G=P!==null&&(ce===null||J)&&P.begin(C,ce);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(O),O=fe.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,ce),S=ee.get(E,b.length),S.init(O),S.state.textureUnits=at.getTextureUnits(),b.push(S),Se.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ne.setFromArrayCamera(O):K.setFromProjectionMatrix(Se,ai,O.reversedDepth),Pe=this.localClippingEnabled,he=ie.init(this.clippingPlanes,Pe),T=me.get(E,M.length),T.init(),M.push(T),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let ze=C.xr.getDepthSensingMesh();ze!==null&&yc(ze,O,-1/0,C.sortObjects)}yc(E,O,0,C.sortObjects),T.finish(),k!==null&&k.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(te,it),ft=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ft&&I.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&ie.beginShadows();let H=S.state.shadowsArray;if(be.render(H,E,O),he===!0&&ie.endShadows(),(G&&P.hasRenderPass())===!1){let ze=T.opaque,Ee=T.transmissive;if(S.setupLights(),O.isArrayCamera){let Ne=O.cameras;if(Ee.length>0)for(let Xe=0,ut=Ne.length;Xe<ut;Xe++){let Mt=Ne[Xe];yd(ze,Ee,E,Mt)}ft&&I.render(E);for(let Xe=0,ut=Ne.length;Xe<ut;Xe++){let Mt=Ne[Xe];_d(T,E,Mt,Mt.viewport)}}else Ee.length>0&&yd(ze,Ee,E,O),ft&&I.render(E),_d(T,E,O)}ce!==null&&V===0&&(at.updateMultisampleRenderTarget(ce),at.updateRenderTargetMipmap(ce)),G&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),ue.resetDefaultState(),Z=-1,ae=null,b.pop(),b.length>0?(S=b[b.length-1],at.setTextureUnits(S.state.textureUnits),he===!0&&ie.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?T=M[M.length-1]:T=null,k!==null&&k.renderEnd()};function yc(E,O,J,G){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let ze=O.isArrayCamera?ne:K;if(!E.frustumCulled||E.intersectsFrustum(ze)){G&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);let Ee=pe.update(E),Ne=E.material;Ne.visible&&T.push(E,Ee,Ne,J,ke.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let ze=O.isArrayCamera?ne:K;if(!E.frustumCulled||E.intersectsFrustum(ze)){let Ee=pe.update(E),Ne=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ke.copy(Ee.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(Ne)){let Xe=Ee.groups;for(let ut=0,Mt=Xe.length;ut<Mt;ut++){let Ve=Xe[ut],St=Ne[Ve.materialIndex];St&&St.visible&&T.push(E,Ee,St,J,ke.z,Ve,O)}}else Ne.visible&&T.push(E,Ee,Ne,J,ke.z,null,O)}}}let Ae=E.children;for(let ze=0,Ee=Ae.length;ze<Ee;ze++)yc(Ae[ze],O,J,G)}function _d(E,O,J,G){let{opaque:H,transmissive:Ae,transparent:ze}=E;S.setupLightsView(J),he===!0&&ie.setGlobalState(C.clippingPlanes,J),G&&Te.viewport(oe.copy(G)),H.length>0&&to(H,O,J),Ae.length>0&&to(Ae,O,J),ze.length>0&&to(ze,O,J),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function yd(E,O,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Ve=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Nn(1,1,{generateMipmaps:!0,type:Ve?qn:Wn,minFilter:zi,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[G.id],ze=G.viewport||oe;Ae.setSize(ze.z*C.transmissionResolutionScale,ze.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),Ne=C.getActiveCubeFace(),Xe=C.getActiveMipmapLevel();C.setRenderTarget(Ae),C.getClearColor(j),Re=C.getClearAlpha(),Re<1&&C.setClearColor(16777215,.5),C.clear(),ft&&I.render(J);let ut=C.toneMapping;C.toneMapping=li;let Mt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),he===!0&&ie.setGlobalState(C.clippingPlanes,G),to(E,J,G),at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let St=0,on=O.length;St<on;St++){let qt=O[St],{object:Ht,geometry:Cn,material:He,group:zn}=qt;if(He.side===mt&&Ht.layers.test(G.layers)){let Pt=He.side;He.side=An,He.needsUpdate=!0,vd(Ht,J,G,Cn,He,zn),He.side=Pt,He.needsUpdate=!0,Ve=!0}}Ve===!0&&(at.updateMultisampleRenderTarget(Ae),at.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Ee,Ne,Xe),C.setClearColor(j,Re),Mt!==void 0&&(G.viewport=Mt),C.toneMapping=ut}function to(E,O,J){let G=O.isScene===!0?O.overrideMaterial:null;for(let H=0,Ae=E.length;H<Ae;H++){let ze=E[H],{object:Ee,geometry:Ne,group:Xe}=ze,ut=ze.material;ut.allowOverride===!0&&G!==null&&(ut=G),Ee.layers.test(J.layers)&&vd(Ee,O,J,Ne,ut,Xe)}}function vd(E,O,J,G,H,Ae){k!==null&&H.isNodeMaterial&&k.setObject(E,H),E.onBeforeRender(C,O,J,G,H,Ae),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(C,O,J,G,E,Ae),H.transparent===!0&&H.side===mt&&H.forceSinglePass===!1?(H.side=An,H.needsUpdate=!0,C.renderBufferDirect(J,O,G,H,E,Ae),H.side=Ti,H.needsUpdate=!0,C.renderBufferDirect(J,O,G,H,E,Ae),H.side=mt):C.renderBufferDirect(J,O,G,H,E,Ae),E.onAfterRender(C,O,J,G,H,Ae)}function Md(E){let O=0;for(let J of E)J.texture!==null&&O++;return O}function Br(E,O,J){O.isScene!==!0&&(O=dt);let G=Ke.get(E),H=S.state.lights,Ae=S.state.shadowsArray,ze=H.state.version,Ee=se.getParameters(E,H.state,Ae,O,J,S.state.lightProbeGridArray),Ne=se.getProgramCacheKey(Ee),Xe=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,ut),G.envMapRotation=G.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",Ft),Xe=new Map,G.programs=Xe,G.programVariants=new Map);let Mt=Xe.get(Ne);if(Mt!==void 0){if(G.currentProgram===Mt&&G.lightsStateVersion===ze)return bd(E,Ee),Mt}else Ee.uniforms=se.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,J,Ee),E.onBeforeCompile(Ee,C),Mt=se.acquireProgram(Ee,Ne),Xe.set(Ne,Mt),G.uniforms=Ee.uniforms;let Ve=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ie.uniform),bd(E,Ee),G.needsLights=lp(E),G.lightsStateVersion=ze,G.needsLights&&(Ve.ambientLightColor.value=H.state.ambient,Ve.lightProbe.value=H.state.probe,Ve.sunLights.value=H.state.sun,Ve.sunLightShadows.value=H.state.sunShadow,Ve.directionalLights.value=H.state.directional,Ve.directionalLightShadows.value=H.state.directionalShadow,Ve.spotLights.value=H.state.spot,Ve.spotLightShadows.value=H.state.spotShadow,Ve.rectAreaLights.value=H.state.rectArea,Ve.ltc_1.value=H.state.rectAreaLTC1,Ve.ltc_2.value=H.state.rectAreaLTC2,Ve.pointLights.value=H.state.point,Ve.pointLightShadows.value=H.state.pointShadow,Ve.hemisphereLights.value=H.state.hemi,Ve.sunShadowMatrix.value=H.state.sunShadowMatrix,Ve.sunShadowCascade.value=H.state.sunShadowCascade,Ve.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ve.spotLightMatrix.value=H.state.spotLightMatrix,Ve.spotLightMap.value=H.state.spotLightMap,Ve.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Md(S.state.lightProbeGridArray),G.currentProgram=Mt,G.uniformsList=null,Mt}function rp(E,O,J,G,H){let Ae=Ke.get(E),ze=Ae.currentProgram.id+","+G+","+H,Ee=Ae.programVariants.get(ze);return Ee===void 0?(Ee=Br(E,O,J),Ae.programVariants.set(ze,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=G,Ae.toneMapping=H),Ee}function Sd(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function bd(E,O){let J=Ke.get(E);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function ap(E,O,J,G,H){O.isScene!==!0&&(O=dt),at.resetTextureUnits();let Ae=O.fog,ze=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,Ee=ce===null?C.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:bt.workingColorSpace,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Xe=R.get(G.envMap||ze,Ne),ut=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ve=!!J.morphAttributes.position,St=!!J.morphAttributes.normal,on=!!J.morphAttributes.color,qt=li;G.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(qt=C.toneMapping);let Ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Cn=Ht!==void 0?Ht.length:0,He=Ke.get(G),zn=S.state.lights;if(he===!0&&(Pe===!0||E!==ae)){let Kt=E===ae&&G.id===Z;ie.setState(G,E,Kt)}let Pt=!1,cs=!1;G.version===He.__version?He.needsLights&&He.lightsStateVersion!==zn.state.version||H.isBatchedMesh&&He.batching===!1||!H.isBatchedMesh&&He.batching===!0||H.isBatchedMesh&&He.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&He.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&He.instancing===!1||!H.isInstancedMesh&&He.instancing===!0||H.isSkinnedMesh&&He.skinning===!1||!H.isSkinnedMesh&&He.skinning===!0||H.isInstancedMesh&&He.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&He.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&He.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&He.instancingMorph===!1&&H.morphTexture!==null||He.envMap!==Xe||G.fog===!0&&He.fog!==Ae||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ie.numPlanes||He.numIntersection!==ie.numIntersection)||He.vertexAlphas!==ut||He.vertexTangents!==Mt||He.morphTargets!==Ve||He.morphNormals!==St||He.morphColors!==on||He.morphTargetsCount!==Cn||He.numLightProbeGrids!==Md(S.state.lightProbeGridArray)?Pt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==qt)&&(cs=!0):(Pt=!0,He.__version=G.version);let In=He.currentProgram;(Pt===!0||cs===!0)&&(In=cs===!0?rp(G,O,H,Ee,qt):Br(G,O,H),k&&G.isNodeMaterial&&k.onUpdateProgram(G,In,He));let no=!1,Yi=!1,hs=!1,Rt=In.getUniforms(),Tn=He.uniforms;if(Te.useProgram(In.program)&&(no=!0,Yi=!0,hs=!0),G.id!==Z&&(Z=G.id,Yi=!0),no||ae!==E){Te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(F,"projectionMatrix",E.projectionMatrix),Rt.setValue(F,"viewMatrix",E.matrixWorldInverse);let xn=Rt.map.cameraPosition;xn!==void 0&&xn.setValue(F,lt.setFromMatrixPosition(E.matrixWorld)),Gt.logarithmicDepthBuffer&&Rt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Rt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),ae!==E&&(ae=E,Yi=!0,hs=!0)}if(He.needsLights&&(zn.state.sunShadowMap.length>0&&Rt.setValue(F,"sunShadowMap",zn.state.sunShadowMap,at),zn.state.directionalShadowMap.length>0&&Rt.setValue(F,"directionalShadowMap",zn.state.directionalShadowMap,at),zn.state.spotShadowMap.length>0&&Rt.setValue(F,"spotShadowMap",zn.state.spotShadowMap,at),zn.state.pointShadowMap.length>0&&Rt.setValue(F,"pointShadowMap",zn.state.pointShadowMap,at)),H.isSkinnedMesh){Rt.setOptional(F,H,"bindMatrix"),Rt.setOptional(F,H,"bindMatrixInverse");let Kt=H.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Rt.setValue(F,"boneTexture",Kt.boneTexture,at))}H.isBatchedMesh&&(Rt.setOptional(F,H,"batchingTexture"),Rt.setValue(F,"batchingTexture",H._matricesTexture,at),Rt.setOptional(F,H,"batchingIdTexture"),Rt.setValue(F,"batchingIdTexture",H._indirectTexture,at),Rt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Rt.setValue(F,"batchingColorTexture",H._colorsTexture,at));let hi=J.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&$.update(H,J,In),(Yi||He.receiveShadow!==H.receiveShadow)&&(He.receiveShadow=H.receiveShadow,Rt.setValue(F,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(Tn.envMapIntensity.value=O.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=v_()),Yi){if(Rt.setValue(F,"toneMappingExposure",C.toneMappingExposure),He.needsLights&&op(Tn,hs),Ae&&G.fog===!0&&ge.refreshFogUniforms(Tn,Ae),ge.refreshMaterialUniforms(Tn,G,Ie,qe,S.state.transmissionRenderTarget[E.id]),He.needsLights&&He.numLightProbeGrids>0){let Kt=_,xn=0;for(let Pi of S.state.lightProbeGridArray)Pi.texture!==null&&(Kt.textures[xn]=Pi.texture,Kt.min[xn]=Pi.boundingBox.min,Kt.max[xn]=Pi.boundingBox.max,Kt.resolution[xn]=Pi.resolution,xn++);for(let Pi in Kt)Kt[Pi].length=xn;Tn.probesSH.value=Kt.textures,Tn.probesMin.value=Kt.min,Tn.probesMax.value=Kt.max,Tn.probesResolution.value=Kt.resolution}Ar.upload(F,Sd(He),Tn,at)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ar.upload(F,Sd(He),Tn,at),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Rt.setValue(F,"center",H.center),Rt.setValue(F,"modelViewMatrix",H.modelViewMatrix),Rt.setValue(F,"normalMatrix",H.normalMatrix),Rt.setValue(F,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Kt=G.uniformsGroups;for(let xn=0,Pi=Kt.length;xn<Pi;xn++){let Td=Kt[xn];Ye.update(Td,In),Ye.bind(Td,In)}}return In}function op(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function lp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(E,O,J){let G=Ke.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ke.get(E.texture).__webglTexture=O,Ke.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let J=Ke.get(E);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,J=0){ce=E,Y=O,V=J;let G=null,H=!1,Ae=!1;if(E){let Ee=Ke.get(E);if(Ee.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),oe.copy(E.viewport),Oe.copy(E.scissor),Je=E.scissorTest,Te.viewport(oe),Te.scissor(Oe),Te.setScissorTest(Je),Z=-1;return}else if(Ee.__webglFramebuffer===void 0)at.setupRenderTarget(E);else if(Ee.__hasExternalTextures)at.rebindTextures(E,Ke.get(E.texture).__webglTexture,Ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ut=E.depthTexture;if(Ee.__boundDepthTexture!==ut){if(ut!==null&&Ke.has(ut)&&(E.width!==ut.image.width||E.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);let Xe=Ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?G=Xe[O][J]:G=Xe[O],H=!0):E.samples>0&&at.useMultisampledRTT(E)===!1?G=Ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?G=Xe[J]:G=Xe,oe.copy(E.viewport),Oe.copy(E.scissor),Je=E.scissorTest}else oe.copy(Q).multiplyScalar(Ie).floor(),Oe.copy(Ue).multiplyScalar(Ie).floor(),Je=Qe;if(J!==0&&(G=X),Te.bindFramebuffer(F.FRAMEBUFFER,G)&&Te.drawBuffers(E,G),Te.viewport(oe),Te.scissor(Oe),Te.setScissorTest(Je),H){let Ee=Ke.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,J)}else if(Ae){let Ee=O;for(let Ne=0;Ne<E.textures.length;Ne++){let Xe=Ke.get(E.textures[Ne]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ne,Xe.__webglTexture,J,Ee)}}else if(E!==null&&J!==0){let Ee=Ke.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,J)}Z=-1};function wd(E){let O=Ke.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Gt.textureFormatReadable(E.format),O.__typeReadable=Gt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,J,G,H,Ae,ze,Ee=0){if(!(E&&E.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ne=Ne[ze],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Te.bindFramebuffer(F.FRAMEBUFFER,Ne);try{let Xe=E.textures[Ee],ut=Xe.format,Mt=Xe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);let Ve=wd(Xe);if(Ve.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-G&&J>=0&&J<=E.height-H&&F.readPixels(O,J,G,H,xe.convert(ut),xe.convert(Mt),Ae)}finally{let Xe=ce!==null?Ke.get(ce).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,O,J,G,H,Ae,ze,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ne=Ne[ze],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(O>=0&&O<=E.width-G&&J>=0&&J<=E.height-H){Te.bindFramebuffer(F.FRAMEBUFFER,Ne);let Xe=E.textures[Ee],ut=Xe.format,Mt=Xe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);let Ve=wd(Xe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.bufferData(F.PIXEL_PACK_BUFFER,Ae.byteLength,F.STREAM_READ),F.readPixels(O,J,G,H,xe.convert(ut),xe.convert(Mt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let on=ce!==null?Ke.get(ce).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,on);let qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Yu(F,qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,St),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ae),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(St),F.deleteSync(qt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,J=0){let G=Math.pow(2,-J),H=Math.floor(E.image.width*G),Ae=Math.floor(E.image.height*G),ze=O!==null?O.x:0,Ee=O!==null?O.y:0;at.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,ze,Ee,H,Ae),Te.unbindTexture()},this.copyTextureToTexture=function(E,O,J=null,G=null,H=0,Ae=0){let ze,Ee,Ne,Xe,ut,Mt,Ve,St,on,qt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(J!==null)ze=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Ne=J.isBox3?J.max.z-J.min.z:1,Xe=J.min.x,ut=J.min.y,Mt=J.isBox3?J.min.z:0;else{let Rt=Math.pow(2,-H);ze=Math.floor(qt.width*Rt),Ee=Math.floor(qt.height*Rt),E.isDataArrayTexture?Ne=qt.depth:E.isData3DTexture?Ne=Math.floor(qt.depth*Rt):Ne=1,Xe=0,ut=0,Mt=0}G!==null?(Ve=G.x,St=G.y,on=G.z):(Ve=0,St=0,on=0);let Ht=xe.convert(O.format),Cn=xe.convert(O.type),He;O.isData3DTexture?(at.setTexture3D(O,0),He=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(at.setTexture2DArray(O,0),He=F.TEXTURE_2D_ARRAY):(at.setTexture2D(O,0),He=F.TEXTURE_2D),Te.activeTexture(F.TEXTURE0),Te.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),Te.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Te.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let zn=Te.getParameter(F.UNPACK_ROW_LENGTH),Pt=Te.getParameter(F.UNPACK_IMAGE_HEIGHT),cs=Te.getParameter(F.UNPACK_SKIP_PIXELS),In=Te.getParameter(F.UNPACK_SKIP_ROWS),no=Te.getParameter(F.UNPACK_SKIP_IMAGES);Te.pixelStorei(F.UNPACK_ROW_LENGTH,qt.width),Te.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt.height),Te.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),Te.pixelStorei(F.UNPACK_SKIP_ROWS,ut),Te.pixelStorei(F.UNPACK_SKIP_IMAGES,Mt);let Yi=E.isDataArrayTexture||E.isData3DTexture,hs=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Rt=Ke.get(E),Tn=Ke.get(O),hi=Ke.get(Rt.__renderTarget),Kt=Ke.get(Tn.__renderTarget);Te.bindFramebuffer(F.READ_FRAMEBUFFER,hi.__webglFramebuffer),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let xn=0;xn<Ne;xn++)Yi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(E).__webglTexture,H,Mt+xn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(O).__webglTexture,Ae,on+xn)),F.blitFramebuffer(Xe,ut,Xe+ze,ut+Ee,Ve,St,Ve+ze,St+Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ke.has(E)){let Rt=Ke.get(E),Tn=Ke.get(O);Te.bindFramebuffer(F.READ_FRAMEBUFFER,D),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let hi=0;hi<Ne;hi++)Yi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,H,Mt+hi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,H),hs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tn.__webglTexture,Ae,on+hi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tn.__webglTexture,Ae),H!==0?F.blitFramebuffer(Xe,ut,Xe+ze,ut+Ee,Ve,St,Ve+ze,St+Ee,F.COLOR_BUFFER_BIT,F.NEAREST):hs?F.copyTexSubImage3D(He,Ae,Ve,St,on+hi,Xe,ut,ze,Ee):F.copyTexSubImage2D(He,Ae,Ve,St,Xe,ut,ze,Ee);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else hs?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(He,Ae,Ve,St,on,ze,Ee,Ne,Ht,Cn,qt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(He,Ae,Ve,St,on,ze,Ee,Ne,Ht,qt.data):F.texSubImage3D(He,Ae,Ve,St,on,ze,Ee,Ne,Ht,Cn,qt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ae,Ve,St,ze,Ee,Ht,Cn,qt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ae,Ve,St,qt.width,qt.height,Ht,qt.data):F.texSubImage2D(F.TEXTURE_2D,Ae,Ve,St,ze,Ee,Ht,Cn,qt);Te.pixelStorei(F.UNPACK_ROW_LENGTH,zn),Te.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt),Te.pixelStorei(F.UNPACK_SKIP_PIXELS,cs),Te.pixelStorei(F.UNPACK_SKIP_ROWS,In),Te.pixelStorei(F.UNPACK_SKIP_IMAGES,no),Ae===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(He),Te.unbindTexture()},this.initRenderTarget=function(E){Ke.get(E).__webglFramebuffer===void 0&&at.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?at.setTextureCube(E,0):E.isData3DTexture?at.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?at.setTexture2DArray(E,0):at.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){Y=0,V=0,ce=null,Te.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Kh={};hp(Kh,{M:()=>re,SETS:()=>mn,SKY:()=>Ci,bench:()=>$h,booksOf:()=>Ds,box:()=>L,chair:()=>si,clothOf:()=>Nt,cyl:()=>Me,frameOf:()=>_i,glass:()=>Ja,lampOf:()=>Ya,lathe:()=>Ir,mt:()=>B,plant:()=>Rn,rbox:()=>Ns,rnd:()=>wn,rr:()=>tt,seed:()=>Za,shellOf:()=>Qt,skyDome:()=>yi,steel:()=>Zt,surf:()=>We,table:()=>Zn,text:()=>Hn,tree:()=>rc,windU:()=>Hi});var Xt=(i=0,e=0,t=0)=>new U(i,e,t),At=Math.PI,sc=7,Za=i=>{sc=i>>>0||7},wn=()=>(sc=sc*1664525+1013904223>>>0,sc/4294967296),tt=(i,e)=>i+(e-i)*wn(),ic={},bn=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},as=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=(h,u)=>bn(((n+h)%t+t)%t,((s+u)%t+t)%t);return(c(0,0)*(1-o)+c(1,0)*o)*(1-l)+(c(0,1)*(1-o)+c(1,1)*o)*l},Yn=(i,e,t,n=4)=>{let s=0,r=.5;for(let a=0;a<n;a++)s+=r*as(i,e,t),i*=2,e*=2,t*=2,r*=.5;return s},M_={wood(i,e){let t=Math.floor(i*6),n=Yn(i*6*3+t*7,e*2+t*3.3,48,3),s=Yn(i*60,e*3+t,60,2),r=Math.min(i*6-t,t+1-i*6),a=(.62+.3*bn(t,3)+.28*n-.16*s)*(r<.02?.45:1);return[.5*a,.3*a,.165*a,n*.4+s*.4+(r<.02?-.6:0)]},plank(i,e){let t=Yn(i*5,e*40,40,3),n=as(i*3,e*120,120),s=.75+.35*t-.12*n;return[.56*s,.37*s,.22*s,t*.3+n*.3]},tile(i,e){let t=i*8,n=e*8,s=Math.floor(t),r=Math.floor(n),a=Math.min(t-s,s+1-t,n-r,r+1-n),o=a<.035,l=o?.62:.93+.05*bn(s,r)+.03*as(i*30,e*30,30);return[l,l*.985,l*.95,o?0:1]},marble(i,e){let t=Yn(i*4+Yn(i*6,e*6,6)*1.6,e*4,4,5),s=.9-.32*Math.pow(1-Math.abs(t*2-1),9)+.05*as(i*60,e*60,60);return[s,s*.99,s*.97,.5]},plaster(i,e){let t=Yn(i*24,e*24,24,4),n=.94+.08*t;return[n,n,n,t]},cloth(i,e){let t=(Math.sin(i*At*160)*.5+.5)*(Math.sin(e*At*160)*.5+.5),n=Yn(i*8,e*8,8),s=.8+.2*t+.12*n;return[s,s,s,t]},grass(i,e){let t=Yn(i*8,e*8,8,5),n=as(i*120,e*120,120),s=.55+.55*t+.35*(n-.5);return[.34*s,.4*s,.17*s,n]},asphalt(i,e){let t=as(i*150,e*150,150),n=Yn(i*6,e*6,6),s=.2+.12*t+.09*n;return[s,s,s*1.03,t]},pave(i,e){let t=i*6,n=e*6,s=Math.floor(t),r=Math.floor(n),a=Math.min(t-s,s+1-t,n-r,r+1-n),o=(a<.02?.3:.55+.1*bn(s,r))+.1*Yn(i*30,e*30,30);return[o,o*.97,o*.92,a<.02?0:1]},brick(i,e){let t=e*16,n=Math.floor(t),s=i*7+n%2*.5,r=Math.floor(s),a=Math.min((s-r)*2.2,(r+1-s)*2.2,t-n,n+1-t),o=a<.09,l=bn(r%7,n),c=as(i*70,e*70,70);return o?[.62,.6,.56,0]:[.52+.16*l+.08*c,.24+.08*l+.05*c,.17+.05*l,.8+.2*c]},sand(i,e){let t=Yn(i*7,e*7,7,5),n=as(i*170,e*170,170),s=Math.sin((e*26+Yn(i*4,e*4,4)*3)*At*2)*.5+.5,r=.8+.14*t+.12*(n-.5)+.05*s;return[.86*r,.72*r,.5*r,s*.6+n*.4]},bark(i,e){let t=Yn(i*14,e*3,14,4),n=.4+.9*t;return[.34*n,.25*n,.17*n,t]}};function We(i,e=1,t=e,n={}){if(!ic[i]){let a=document.createElement("canvas"),o=document.createElement("canvas");a.width=a.height=o.width=o.height=512;let l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(512,512),u=c.createImageData(512,512),d=M_[i];for(let f=0,p=0;f<512;f++)for(let x=0;x<512;x++,p+=4){let m=d(x/512,f/512);h.data[p]=m[0]*255,h.data[p+1]=m[1]*255,h.data[p+2]=m[2]*255,u.data[p]=u.data[p+1]=u.data[p+2]=(m[3]*.5+.4)*255,h.data[p+3]=u.data[p+3]=255}l.putImageData(h,0,0),c.putImageData(u,0,0),ic[i]=[a,o]}let r=(a,o)=>{let l=new gr(a);return l.wrapS=l.wrapT=Qi,l.repeat.set(e,t),l.anisotropy=8,o&&(l.colorSpace=yn),l};return new Bt({map:r(ic[i][0],1),bumpMap:r(ic[i][1]),bumpScale:n.bump??1.2,roughness:n.rough??.8,metalness:0,color:n.color||"#fff",envMapIntensity:n.env??1,side:n.side??Ti})}var B=(i,e=.6,t=0,n={})=>new Bt({color:i,roughness:e,metalness:t,...n}),Zt=()=>B("#b9bcc0",.28,1),Ja=()=>new xi({color:"#fff",roughness:.03,transmission:0,transparent:!0,opacity:.24,metalness:0,envMapIntensity:2.4,side:mt,depthWrite:!1});function Ns(i,e,t,n=.012,s=2){n=Math.min(n,i/2.01,e/2.01,t/2.01);let r=new Mn(i,e,t,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,l=Xt(),c=Xt(),h=i/2-n,u=e/2-n,d=t/2-n,f=s*2+1,p=(x,m,g)=>{let v=Math.round((x/m+.5)*f);return v<=s?-g-n*Math.cos(v/s*At/2):g+n*Math.cos((f-v)/s*At/2)};for(let x=0;x<a.count;x++)l.set(p(a.getX(x),i,h),p(a.getY(x),e,u),p(a.getZ(x),t,d)),c.set(Ga.clamp(l.x,-h,h),Ga.clamp(l.y,-u,u),Ga.clamp(l.z,-d,d)),l.sub(c),l.lengthSq()<1e-12&&l.set(o.getX(x),o.getY(x),o.getZ(x)),l.normalize(),o.setXYZ(x,l.x,l.y,l.z),a.setXYZ(x,c.x+l.x*n,c.y+l.y*n,c.z+l.z*n);return r}var re=(i,e,t=0,n=0,s=0,r={})=>{let a=new an(i,e);return a.position.set(t,n,s),r.r&&a.rotation.set(...r.r),r.s&&a.scale.set(...[].concat(r.s,r.s,r.s).slice(0,3)),a.castShadow=r.c??!0,a.receiveShadow=r.v??!0,a},L=(i,e,t,n,s,r,a,o)=>re(Ns(i,e,t,o?.b),n,s,r,a,o),Me=(i,e,t,n,s,r,a,o)=>re(new Tt(i,e,t,o?.n||28),n,s,r,a,o),Ir=(i,e,t,n,s,r)=>re(new ws(i.map(a=>new le(...a)),36),e,t,n,s,r);var Hn=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new gr(n);return r.colorSpace=yn,r.anisotropy=8,r.redo=a=>{a(s,i,e),r.needsUpdate=!0},r},Nt=(i,e=3)=>We("cloth",e,e,{color:i,rough:.95});function Ds(i,e,t,n,s){let r=0;for(;r<s;){let a=tt(.018,.045),o=tt(.17,.25);i.add(L(a,o,.15,B(["#8c2f2b","#28506e","#d8c9a3","#3e6b4d","#c78a35","#4a3b5c","#ddd","#1f2a38"][wn()*8|0],.7),e+r+a/2,t+o/2,n,{b:.004,r:[0,0,wn()<.1?.12:0]})),r+=a+.002}}function Rn(i,e,t,n=1,s=0){let r=new _e;r.add(Ir([[.001,0],[.13,0],[.17,.3],[.18,.32],[.15,.32],[.14,.27],[.001,.27]],B("#c9b9a4",.8),0,0,0));let a=B("#3f7a3a",.55,0,{side:mt}),o=new je(.12,.6,2,6),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=(l.getY(c)+.3)/.6;l.setX(c,l.getX(c)*Math.sin(Math.min(1,h*1.05+.05)*At)*1.1),l.setY(c,h*.6),l.setZ(c,h*h*.26-Math.abs(l.getX(c))*.25)}o.computeVertexNormals();for(let c=0;c<22;c++){let h=re(o,a,0,.26,0,{s:tt(.7,1.35)});h.rotation.set(tt(.05,.75),c*2.4,0,"YXZ"),r.add(h)}return r.position.set(e,s,t),r.scale.setScalar(n),i.add(r),r}function si(i,e,t,n=0,s=We("plank",1)){let r=new _e;r.add(L(.44,.04,.42,s,0,.45,0));for(let a of[-1,1])for(let o of[-1,1])r.add(L(.04,o<0?.92:.44,.04,s,a*.19,o<0?.46:.22,o*.18));return r.add(L(.42,.09,.025,s,0,.86,-.185),L(.42,.07,.025,s,0,.68,-.185)),r.position.set(e,0,t),r.rotation.y=n,i.add(r),r}function Zn(i,e,t,n=1.3,s=.75,r=.74,a=We("plank",1.5,1)){let o=new _e;o.add(L(n,.04,s,a,0,r-.02,0),L(n-.12,.08,s-.12,a,0,r-.08,0));for(let l of[-1,1])for(let c of[-1,1])o.add(L(.06,r-.04,.06,a,l*(n/2-.06),(r-.04)/2,c*(s/2-.06)));return o.position.set(e,0,t),i.add(o),o}function Qt(i,e){let{w:t=6,h:n=2.75,back:s=-2.6,front:r=5.5,wall:a="#e9e3d8",floor:o="wood",win:l=1.6}=e,c=re(new je(t+4,r-s+3).rotateX(-At/2),We(o,o==="tile"?2.2:2.4,o==="tile"?2.4:2.8,{rough:o==="tile"?.35:.45}),0,0,(r+s)/2,{c:!1});i.add(c);let h=We("plaster",3,1.5,{color:a,bump:.4,rough:.92}),u=1.5,d=1.25,f=1.55,p=(x,m,g,v)=>i.add(re(new Mn(m-x,v-g,.12),h,(x+m)/2,(g+v)/2,s-.06));if(l!=null){p(-t/2,l-u/2,0,n),p(l+u/2,t/2,0,n),p(l-u/2,l+u/2,0,f-d/2),p(l-u/2,l+u/2,f+d/2,n);let x=B("#f6f4ef",.5);for(let[y,_,T,S]of[[0,d/2,u+.1,.06],[0,-d/2,u+.1,.06],[-u/2,0,.06,d],[u/2,0,.06,d],[0,0,.04,d],[0,.12,u,.03]])i.add(L(T,S,.09,x,l+y,f+_,s-.02));i.add(L(u+.24,.04,.22,x,l,f-d/2-.05,s+.08));let m=Hn(512,400,(y,_,T)=>{let S=y.createLinearGradient(0,0,0,T),M=e.night?["#0a1024","#1c2847"]:e.dusk?["#7a86b8","#ffc58a"]:["#8fc0ee","#e9f3fa"];S.addColorStop(0,M[0]),S.addColorStop(.75,M[1]),y.fillStyle=S,y.fillRect(0,0,_,T);for(let b=0;b<3;b++){y.fillStyle=e.night?["#121a2e","#0f1626","#0b101c"][b]:["#9db8a8","#7d9f76","#5c8450"][b],y.beginPath(),y.moveTo(0,T);for(let P=0;P<=_;P+=8)y.lineTo(P,T*(.62+.1*b)-28*Math.sin(P*.013*(b+1)+b*2)-18*Math.sin(P*.041+b));y.lineTo(_,T),y.fill()}if(e.night)for(let b=0;b<60;b++)y.fillStyle="rgba(255,255,255,"+(.3+.7*bn(b,1))+")",y.fillRect(bn(b,2)*_,bn(b,3)*T*.5,2,2)}),g=new Wt({map:m,color:e.night?"#fff":new Le(1.7,1.7,1.7),toneMapped:!0});i.add(re(new je(8,5),g,l,f+.5,s-1.6,{c:!1,v:!1}));let v=Nt(e.curtain||"#d9cbb2",2);v.side=mt;for(let y of[-1,1]){let _=new je(.5,1.9,48,10),T=_.attributes.position;for(let M=0;M<T.count;M++)T.setZ(M,.045*Math.sin(T.getX(M)*62+y)+.012*Math.sin(T.getX(M)*23+T.getY(M)*2));_.computeVertexNormals();let S=re(_,v,l+y*(u/2+.17),1.45,s+.13);S.userData.sway=y,i.add(S)}i.add(Me(.012,.012,2.3,B("#6b5a48",.5),l,2.42,s+.13,{r:[0,0,At/2],n:10}))}else p(-t/2,t/2,0,n);for(let x of[-1,1])i.add(re(new Mn(.12,n,r-s),h,x*(t/2+.06),n/2,(r+s)/2,{c:!1})),i.add(L(.02,.1,r-s,B("#f3f0ea",.6),x*(t/2-.01),.05,(r+s)/2));return i.add(L(t,.1,.02,B("#f3f0ea",.6),0,.05,s+.01)),i.add(re(new je(t,r-s).rotateX(At/2),B("#f7f5f1",.95,0,{emissive:"#f3ece0",emissiveIntensity:e.night?.06:.42}),0,n,(r+s)/2,{c:!1,v:!1})),{h:n,back:s,w:t,win:l}}function _i(i,e,t,n,s,r,a,o=0){let l=Hn(256,Math.round(256*r/s),(h,u,d)=>{let f=[["#f2e6cf","#d9734e","#2f5d62"],["#e8eef0","#5b8aa6","#e8b04a"],["#f4ecdf","#7a9a6a","#c2593f"]][a%3];h.fillStyle=f[0],h.fillRect(0,0,u,d),h.fillStyle=f[1],h.beginPath(),h.arc(u*.62,d*.36,u*.17,0,7),h.fill(),h.fillStyle=f[2],h.beginPath(),h.moveTo(0,d),h.quadraticCurveTo(u*.35,d*.35,u*.7,d*.75),h.quadraticCurveTo(u*.85,d*.9,u,d*.7),h.lineTo(u,d),h.fill()}),c=new _e;c.add(L(s+.06,r+.06,.03,B("#3a2c20",.5),0,0,0),re(new je(s,r),new Bt({map:l,roughness:.9}),0,0,.017)),c.position.set(e,t,n),c.rotation.y=o,i.add(c)}function Ya(i,e,t,n){let s=new _e;s.add(Me(.15,.16,.02,B("#2b2b2b",.4,.6),0,.01,0),Me(.011,.011,1.45,B("#2b2b2b",.4,.6),0,.74,0,{n:10}),re(new Tt(.13,.2,.26,32,1,!0),B("#f3e3c4",.9,0,{side:mt,emissive:"#ffb866",emissiveIntensity:n?1.1:.05}),0,1.53,0)),s.position.set(e,0,t),i.add(s)}var Hi={t:{value:0},w:{value:1}},Jh=(i,e=1,t="position.y")=>(i.onBeforeCompile=n=>{n.uniforms.uT=Hi.t,n.uniforms.uW=Hi.w,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 q=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
float a=uT*1.7+q.x*.5+q.z*.35;float b=(sin(a)+.45*sin(a*2.3+1.))*uW*${e.toFixed(3)}*max(0.,${t});transformed.x+=b;transformed.z+=b*.5;}`)},i);function S_(i,e,t,n="#6f9440",s=0){let r=new je(.028,.2,1,3).translate(0,.1,0),a=r.attributes.position;for(let f=0;f<a.count;f++){let p=a.getY(f)/.2;a.setX(f,a.getX(f)*(1-p*.9)),a.setZ(f,p*p*.05)}let o=r.attributes.normal;for(let f=0;f<o.count;f++)o.setXYZ(f,0,1,.2);let l=Jh(new Bt({color:"#fff",roughness:.75,side:mt}),.35),c=new cn(r,l,t),h=new Ct,u=new Le,d=new Le(n);for(let f=0;f<t;f++){let p=wn()*At*2,x=Math.pow(wn(),.62)*e,m=Math.cos(p)*x,g=Math.sin(p)*x-1;s&&Math.abs(m)<s&&(m=(m<0?-1:1)*(s+Math.abs(m)*.6)),h.position.set(m,0,g),h.rotation.set(tt(-.25,.25),wn()*6.3,tt(-.25,.25)),h.scale.set(tt(.8,1.4),tt(.5,1.35),1),h.updateMatrix(),c.setMatrixAt(f,h.matrix),c.setColorAt(f,u.copy(d).multiplyScalar(tt(.6,1.35)).offsetHSL(tt(-.02,.03),0,0))}return c.receiveShadow=!0,i.add(c),c}var b_,Of=()=>b_??=Hn(128,128,i=>{for(let e=0;e<34;e++){let t=bn(e,4)*128,n=bn(e,5)*128,s=9+bn(e,6)*9;i.save(),i.translate(t,n),i.rotate(bn(e,7)*6.3),i.fillStyle=`hsl(${80+bn(e,8)*28} ${26+bn(e,9)*14}% ${24+bn(e,10)*18}%)`,i.beginPath(),i.ellipse(0,0,s,s*.44,0,0,7),i.fill(),i.restore()}});function rc(i,e,t,n=5,s=1){let r=new _e,a=We("bark",2,3,{bump:3}),o=new Tt(.09*n/5,.19*n/5,n*.55,14,8),l=o.attributes.position;for(let p=0;p<l.count;p++)l.setX(p,l.getX(p)+Math.sin(l.getY(p)*1.1+e)*.09);o.computeVertexNormals(),r.add(re(o,a,0,n*.275,0));for(let p=0;p<5;p++){let x=re(new Tt(.02,.06,n*.32,8),a,0,n*.52,0),m=p*1.26+e;x.position.x+=Math.cos(m)*.35,x.position.z+=Math.sin(m)*.35,x.rotation.set(Math.sin(m)*.75,0,-Math.cos(m)*.75),x.position.y+=.35,r.add(x)}let c=460*s|0,h=Jh(new Bt({map:Of(),alphaTest:.45,side:mt,roughness:.7,color:"#dfe8c8"}),.05,"1."),u=new cn(new je(.62,.62),h,c),d=new Ct,f=new Le;for(let p=0;p<c;p++){let x=wn()*2-1,m=wn()*6.283,g=Math.cbrt(tt(.35,1)),v=Math.sqrt(1-x*x),y=1+.22*Math.sin(m*3+e);d.position.set(Math.cos(m)*v*g*n*.33*y,n*.72+x*g*n*.25,Math.sin(m)*v*g*n*.33*y),d.rotation.set(wn()*6,wn()*6,wn()*6),d.scale.setScalar(tt(.8,1.5)*n/5),d.updateMatrix(),u.setMatrixAt(p,d.matrix),u.setColorAt(p,f.setScalar(.55+.6*(x*.5+.5)*g+tt(-.08,.08)))}return u.castShadow=u.receiveShadow=!0,u.customDepthMaterial=new yr({depthPacking:wh,map:Of(),alphaTest:.45}),r.add(u),r.position.set(e,0,t),r.rotation.y=e*3,i.add(r),r}var w_=`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform float t,cl,nt;float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<6;i++){s+=k*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;k*=.5;}return s;}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 k=mix(c,b,smoothstep(0.,.18,y));k=mix(k,a,smoothstep(.12,.7,y));float s=max(dot(n,sd),0.);k+=sc*(pow(s,8.)*.14+pow(s,200.)*.6+smoothstep(.9993,.9997,s)*6.);if(nt>.5){vec3 q=floor(n*190.);k+=vec3(.9,.95,1.)*smoothstep(.988,1.,h2(q.xy+q.z*17.))*smoothstep(.45,0.,length(fract(n*190.)-.5));}vec2 u=n.xz/(n.y+.12);float w=fbm(u*.9+vec2(t*.01,0.)+fbm(u*1.7)*.6);float m=smoothstep(.72-cl*.42,.98-cl*.3,w)*smoothstep(.02,.2,n.y);vec3 L=mix(c*.9+b*.2,sc*.75+vec3(.35),.6+.4*s)*(1.-.4*smoothstep(.6,1.,w));if(nt>.5)L=b*1.6;if(cl>.8)L*=.72;k=mix(k,L,m*.92);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Ci={day:["#2f74c4","#8fc0ea","#dcebf3","#fff1d6",[.45,.62,.55],3.4,.45],sunset:["#3d4c8f","#e58a5c","#ffcf8f","#ffb070",[-.75,.2,-.6],3,.5],night:["#050a1c","#101c3a","#24365c","#aebfe8",[.4,.6,.4],.9,.3],storm:["#4d5a66","#77838c","#a3adb2","#dfe6ea",[.3,.8,.4],1.2,1],mist:["#9fb0ba","#c4ced2","#dde2e2","#fff4e4",[.4,.45,.5],1.8,.75]};function yi(i,e,t){let n=Ci[t]||Ci.day,s={a:{value:new Le(n[0])},b:{value:new Le(n[1])},c:{value:new Le(n[2])},sc:{value:new Le(n[3])},sd:{value:Xt(...n[4]).normalize()},t:Hi.t,cl:{value:n[6]},nt:{value:t==="night"?1:0}},r=new an(new Ze(180,40,24),new Fn({uniforms:s,side:An,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:w_}));return r.frustumCulled=!1,r.renderOrder=-5,i.add(r),r}function T_(i,e,t){for(let n=0;n<3;n++){let s=125-n*24,r=220,a=[],o=[];for(let h=0;h<=r;h++){let u=h/r*2*At,d=15-n*4.2+(9-n*2)*Math.sin(u*(3+n)+n*2)*Math.sin(u*(7+n*2)+n)+4*Math.sin(u*(11+n)+n*3)+5*Yn(h/r*24,n*3,24,4);a.push(Math.cos(u)*s,-6,Math.sin(u)*s,Math.cos(u)*s,Math.max(1.5,d*.8),Math.sin(u)*s),h<r&&o.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2)}let l=new $t;l.setAttribute("position",new _t(a,3)),l.setIndex(o);let c=re(l,new Wt({color:new Le(e).lerp(new Le(t),.72-n*.2),fog:!1,side:mt}),0,0,0,{c:!1,v:!1});c.userData.follow=1,c.renderOrder=-4+n*.1,i.add(c)}}var Bf=(i,e)=>{i.userData.loop=(i.userData.loop||[]).concat(e)},E_={},kf=(i,e)=>E_[(i?"n":"d")+e]??=Hn(680,340,(t,n,s)=>{let r=t.createLinearGradient(0,0,0,s);i?(r.addColorStop(0,"#ffdf9e"),r.addColorStop(1,"#b87f3c")):(r.addColorStop(0,"#5d7280"),r.addColorStop(1,"#2d3a44")),t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<2;a++){t.fillStyle=i?"#6d4722":"#1f2930",t.fillRect(20,s*(.52+a*.4),n-40,9);for(let o=0,l=34;l<n-60;o++){let c=22+bn(o,e+a*7)*34,h=30+bn(o,e+a*7+1)*70;t.fillStyle=`hsl(${bn(o,e*3+a)*360} ${i?52:26}% ${i?52:42}%)`,e===1?(t.beginPath(),t.ellipse(l+c/2,s*(.52+a*.4)-h/2,c/2,h/2,0,0,7),t.fill()):t.fillRect(l,s*(.52+a*.4)-h,c,h),l+=c+9}}t.strokeStyle="#e9e4d8",t.lineWidth=10,t.strokeRect(5,5,n-10,s-10),t.beginPath(),t.moveTo(n/2,0),t.lineTo(n/2,s),t.stroke(),i||(t.fillStyle="rgba(255,255,255,.13)",t.beginPath(),t.moveTo(n*.1,0),t.lineTo(n*.32,0),t.lineTo(n*.08,s),t.lineTo(-n*.14,s),t.fill(),t.beginPath(),t.moveTo(n*.6,0),t.lineTo(n*.7,0),t.lineTo(n*.46,s),t.lineTo(n*.36,s),t.fill())}),$h=(i,e,t)=>{let n=new _e,s=We("plank",1),r=B("#2a2d30",.5,.6);for(let a=0;a<3;a++)n.add(L(1.6,.03,.12,s,0,.45,-.14+a*.14));for(let a=0;a<2;a++)n.add(L(1.6,.11,.03,s,0,.65+a*.16,-.26));for(let a of[-.65,.65])n.add(L(.05,.44,.4,r,a,.22,0),L(.05,.5,.04,r,a,.64,-.28));return n.position.set(e,0,t),i.add(n),n},mn={kitchen(i,e){let t=Qt(i,{...e,w:6.4,wall:e.wall||"#eee9df",floor:"tile",win:1.75,back:-2.3,curtain:"#e7dcc6"}),n=t.back,s=B(e.cab||"#50706f",.5),r=We("marble",2,1,{rough:.24,bump:.1,color:"#d9d6d0"}),a=We("plank",2,1);i.add(L(4.6,.86,.6,s,-.6,.43,n+.31),L(4.7,.04,.66,r,-.6,.89,n+.33));for(let c=0;c<7;c++)i.add(L(.6,.7,.02,s,-2.6+c*.655,.46,n+.62)),i.add(Me(.007,.007,.16,Zt(),-2.4+c*.655,.72,n+.645,{r:[0,0,At/2],n:8}));i.add(re(new je(3.1,.62),We("tile",1.7,.4,{rough:.2}),-1.45,1.22,n+.012,{c:!1}));for(let c=0;c<4;c++)i.add(L(.76,.72,.34,s,-2.6+c*.79,1.95,n+.18),Me(.007,.007,.14,Zt(),-2.35+c*.79,1.68,n+.36,{n:8}));i.add(L(.82,1.95,.72,B("#d5d8da",.3,.75),2.72,.975,n+.38,{b:.03}),L(.02,.7,.03,Zt(),2.4,1.35,n+.76)),i.add(L(.62,.03,.42,B("#9aa0a4",.3,.9),1.35,.905,n+.33),re(new sn(.1,.013,10,24,At),Zt(),1.35,1.16,n+.18,{r:[0,At/2,0]}),Me(.013,.013,.26,Zt(),1.35,1.03,n+.08,{n:10}));for(let c=0;c<4;c++)i.add(Ir([[.001,0],[.055,0],[.058,.16],[.05,.17],[.001,.17]],B(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][c],.4),-2.5+c*.15,.91,n+.18));i.add(Me(.055,.065,.16,B("#e6ded0",.5),-.2,.99,n+.2));for(let c=0;c<5;c++)i.add(Me(.006,.007,.24,a,-.2+Math.cos(c*1.3)*.025,1.12,n+.2+Math.sin(c*1.3)*.025,{r:[Math.sin(c)*.2,0,Math.cos(c*1.3)*-.22],n:8}));Rn(i,.75,n+.2,.55,.91);let o=We("plank",2.4,1,{color:"#d8c4a6"});i.add(L(2.2,.84,.7,B("#f1ede4",.55),0,.42,.62),L(2.36,.05,.86,r,0,.885,.62));for(let c=0;c<4;c++)i.add(L(.5,.7,.014,B("#e8e3d7",.5),-.795+c*.53,.44,.977,{b:.005}));let l=new _e;l.add(L(.62,.012,.5,B("#0d0e10",.12,.2),0,.916,0,{b:.005}));for(let c of[-.15,.16])l.add(re(new sn(.075,.007,8,28).rotateX(At/2),B("#27282b",.4,.7),c,.935,0));l.position.set(-.28,0,.6),i.add(l),i.userData={...i.userData,top:.91,hob:Xt(-.12,.94,.6),board:Xt(.42,.912,.52),stand:Xt(0,0,-.05),lamp:Xt(0,2.2,.7)};for(let c of[-.6,.6])i.add(Me(.004,.004,.55,B("#222",.5),c,2.48,.6,{n:6}),re(new Ze(.13,28,14,0,7,0,At/2),B("#30302f",.4,.4,{side:mt}),c,2.1,.6),re(new Ze(.045,16,12),new Wt({color:new Le(3,2.4,1.5)}),c,2.12,.6,{c:!1}))},room(i,e){let t=Qt(i,{...e,wall:e.wall||"#dfe3dc",win:-1.7,curtain:"#c8a98a"}),n=t.back,s=new _e,r=Nt(e.sofa||"#6f8590",4);s.add(L(2,.26,.86,r,0,.28,0,{b:.07}),L(2,.5,.22,r,0,.62,-.36,{b:.09}));for(let l of[-1,1])s.add(L(.2,.42,.86,r,l*1,.42,0,{b:.08}),L(.86,.16,.68,r,l*.44,.46,.06,{b:.07}),L(.4,.38,.13,Nt(l<0?"#d6a24b":"#e9e2d3",2),l*.62,.68,-.16,{b:.06,r:[-.25,l*.2,0]}));s.position.set(.75,0,n+.62),i.add(s),i.add(L(3,.012,2.1,Nt("#c9b8a0",9),.3,.007,.35)),Ya(i,2.25,n+.45,!0),Rn(i,-2.75,n+.5,1.35),_i(i,.35,1.72,n+.02,.62,.46,1),_i(i,1.15,1.72,n+.02,.46,.6,0);let a=new _e,o=We("plank",1);a.add(L(.9,2,.03,o,0,1,-.15));for(let l=0;l<6;l++)a.add(L(.9,.025,.28,o,0,.02+l*.39,0));for(let l of[-1,1])a.add(L(.025,2,.3,o,l*.45,1,0));for(let l=0;l<5;l++)Ds(a,-.4,.035+l*.39,-.02,tt(.35,.75));a.position.set(-2.95,0,.6),a.rotation.y=At/2,i.add(a),i.userData={...i.userData,stand:Xt(0,0,.55),seat:Xt(.32,.55,n+.72),lamp:Xt(2.2,1.6,n+.5)}},bedroom(i,e){let t=Qt(i,{...e,wall:"#d9dfe6",win:1.8,curtain:"#a9b8c9"}),n=t.back,s=We("plank",2),r=new _e;r.add(L(1.7,.25,2.1,s,0,.2,0),L(1.64,.22,2.02,Nt("#f3f1ec",3),0,.42,0,{b:.07}),L(1.78,.95,.07,s,0,.55,-1.06));for(let a of[-1,1])r.add(L(.62,.14,.4,Nt("#fff",2),a*.38,.58,-.78,{b:.065}));r.position.set(-.5,0,n+1.15),i.add(r),i.add(L(.45,.5,.4,s,.75,.25,n+.25)),i.add(Me(.05,.07,.18,B("#c98f5a",.5),.75,.59,n+.25),re(new Tt(.08,.14,.17,28,1,!0),B("#f7e7c9",.9,0,{side:mt,emissive:"#ffb866",emissiveIntensity:1}),.75,.76,n+.25)),_i(i,-.5,1.85,n+.02,.9,.5,2),i.add(L(2.6,.012,1.8,Nt("#b9c4cf",8),.6,.007,1.2)),Rn(i,2.7,n+.4,1.2),i.userData={...i.userData,bed:r,stand:Xt(.6,0,.9),lie:Xt(-.5,.6,n+1.15),lamp:Xt(.75,1.1,n+.4)}},classroom(i,e){let t=Qt(i,{...e,w:7.4,wall:"#ece8d9",win:2.75,curtain:"#8aa0a8"}),n=t.back,s=3.3,r=Hn(1650,640,a=>{a.fillStyle="#1f4037",a.fillRect(0,0,1650,640)});i.add(L(s+.1,1.38,.04,We("plank",3,1),-.35,1.62,n+.03),re(new je(s,1.28),new Bt({map:r,roughness:.85}),-.35,1.62,n+.056,{c:!1}),L(s+.1,.03,.1,We("plank",3,1),-.35,.93,n+.08));for(let a=0;a<4;a++)i.add(Me(.007,.007,.07,B(["#fff","#f6d86b","#9ed0f0","#f0a8a0"][a],.9),-.9+a*.16,.955,n+.1,{r:[0,0,At/2],n:8}));for(let a of[-1,1])for(let o=0;o<2;o++)Zn(i,a*1.55,2.5+o*1.25,1.15,.5,.72),si(i,a*1.55,2.95+o*1.25,At);Zn(i,1.75,n+1.05,1.3,.65,.76),Ds(i,1.4,.76,n+1,.28),i.add(re(new Ze(.13,28,20),B("#4d86a8",.4),2.2,.98,n+1),Me(.06,.09,.03,B("#7a5a38",.5),2.2,.78,n+1)),_i(i,-2.9,1.6,n+.02,.7,.9,1),i.userData={...i.userData,board:r,bpos:Xt(-.35,1.62,n+.06),bw:s,stand:Xt(.75,0,n+1),lamp:Xt(0,2.5,1)}},office(i,e){let t=Qt(i,{...e,wall:"#e4e6e6",win:1.9,curtain:"#9aa7ad"}),n=t.back,s=We("plank",2,1,{color:"#e6cfae"});Zn(i,0,.62,1.6,.75,.74,s);let r=new _e;r.add(L(1.1,1.9,.03,s,0,.95,-.15));for(let l=0;l<5;l++)r.add(L(1.1,.025,.3,s,0,.03+l*.46,0)),l<4&&Ds(r,-.5,.045+l*.46,0,tt(.4,.95));for(let l of[-1,1])r.add(L(.025,1.9,.32,s,l*.55,.95,0));r.position.set(-1.6,0,n+.2),i.add(r),Rn(i,2.8,n+.5,1.3),_i(i,.1,1.75,n+.02,.8,.55,1);let a=new _e,o=B("#25282c",.6);a.add(L(.48,.07,.46,Nt("#2d3238",3),0,.45,0,{b:.03}),L(.44,.55,.06,Nt("#2d3238",3),0,.84,-.24,{b:.03}),Me(.025,.025,.3,Zt(),0,.28,0,{n:12}));for(let l=0;l<5;l++)a.add(L(.03,.03,.28,o,Math.sin(l*1.257)*.14,.08,Math.cos(l*1.257)*.14,{r:[0,l*1.257,0]}));a.position.set(0,0,-.02),i.add(a),i.add(Ir([[.001,0],[.04,0],[.042,.09],[.038,.09],[.036,.01],[.001,.01]],B("#c65b3a",.35),.55,.74,.55)),Ya(i,-2.6,.4,!0),i.userData={...i.userData,desk:Xt(0,.74,.62),seat:Xt(0,.5,0),chair:a,stand:Xt(-1.1,0,.9),lamp:Xt(-2.5,1.6,.5)}},dining(i,e){mn.room(i,e);let t=We("plank",2,1);Zn(i,0,.95,1.5,.85,.75,t),si(i,0,.3,0,t),i.userData.desk=Xt(0,.75,.95),i.userData.seat=Xt(0,.48,.28),i.userData.stand=Xt(0,0,.32)},park(i,e){yi(i,e,e.time),T_(i,{sunset:"#7a5a62",night:"#121b31",storm:"#4e5f5a"}[e.time]||"#5f7f58",Ci[e.time]?.[2]||"#dcebf3");let t=re(new Un(80,48).rotateX(-At/2),We("grass",46,46,{rough:.95,bump:2}),0,0,0,{c:!1});i.add(t);let n=re(new je(2.1,120).rotateX(-At/2),We("sand",1.5,60,{color:"#d9cdb4",rough:.95}),0,.012,0,{c:!1});i.add(n),S_(i,16,e.low?5e3:15e3,e.time==="sunset"?"#8c8a48":"#7d9455",1.15);let s=[];for(let r=0;r<9;r++){let a=r%2?1:-1;s.push(rc(i,a*tt(4.2,9),-30+r*4.6,tt(4.6,6.6),.9))}for(let r=0;r<2;r++){let a=new _e,o=We("plank",1);for(let l=0;l<3;l++)a.add(L(1.6,.03,.11,o,0,.44,-.13+l*.13));for(let l=0;l<2;l++)a.add(L(1.6,.11,.03,o,0,.62+l*.15,-.23));for(let l of[-.65,.65])a.add(L(.05,.44,.4,B("#2a2d30",.5,.6),l,.22,0),L(.05,.45,.04,B("#2a2d30",.5,.6),l,.62,-.25));a.position.set(-2.1,0,-3+r*21),a.rotation.y=At/2,i.add(a),s.push(a)}Bf(i,s),i.userData={...i.userData,out:1,span:42,stand:Xt()}},garden(i,e){mn.park(i,e);let t=["#d8434e","#f0b429","#f4eef7","#b06bd1","#ef7fa8"];for(let n=0;n<70;n++){let s=wn()<.5?-1:1,r=tt(.25,.5),a=new _e;a.add(Me(.005,.007,r,B("#4a7a35",.8),0,r/2,0,{n:6}),re(new Ze(.05,10,7),B(t[n%5],.7),0,r,0,{s:[1,.6,1]}),re(new Ze(.018,8,6),B("#f7d358",.8),0,r+.024,0)),a.position.set(s*tt(1.25,3),0,tt(-6,2)),i.add(a)}},field(i,e){mn.park(i,e);let t=We("sand",10,10,{color:"#8a6a4a",rough:1,bump:4});i.add(re(new Un(2.2,40).rotateX(-At/2),t,0,.02,.7,{c:!1}))},street(i,e){yi(i,e,e.time);let t=re(new je(7,140).rotateX(-At/2),We("asphalt",2,40,{rough:e.wet?.25:.85}),-5.2,0,0,{c:!1});i.add(t),i.add(re(new je(3.6,140).rotateX(-At/2),We("pave",1.2,44,{rough:e.wet?.35:.85}),.1,.12,0,{c:!1}),L(.18,.13,140,B("#a8a49c",.8),-1.72,.06,0));let n=[],s=e.time==="night";for(let r=0;r<8;r++){let a=tt(6,11),o=5.1,l=new _e,c=r%3===1?We("plaster",2,3,{color:["#d9c3a0","#c9d3d3","#d8b7a4"][r%3]}):We("brick",2.4,a/2.2,{color:["#fff","#e8d9c8","#d7c3bb"][r%3]});l.add(re(new Mn(4,a,o),c,2,a/2,0));let h=B("#efece4",.5);for(let f=1;f<a/2.6;f++)for(let p of[-1,1])l.add(L(.08,1.4,1,h,-.01,f*2.6+1.1,p*1.25),re(new je(.84,1.24),B(s?"#1c1710":"#3b4a58",.08,.4,wn()<.6&&s?{emissive:"#ffb760",emissiveIntensity:1.6}:{}),-.055,f*2.6+1.1,p*1.25,{r:[0,-At/2,0],c:!1}));l.add(re(new je(3.4,1.7),new Bt({map:kf(s,r%3),roughness:.3,...s?{emissive:"#fff",emissiveMap:kf(s,r%3),emissiveIntensity:.95}:{}}),-.03,1.25,-.35,{r:[0,-At/2,0],c:!1}),L(.1,2.2,.95,B(["#6b2f2a","#2f4b5c","#3f5a3c"][r%3],.5),-.02,1.1,2));let u=re(new Mn(1,.03,3.6),Nt(["#b8433a","#3d6b7d","#c98f33"][r%3],2),-.5,2.45,-.35,{r:[0,0,.28]});l.add(u),l.position.set(1.95,.12,-26+r*5.1),i.add(l),n.push(l);let d=l.clone();d.position.x=-9,d.rotation.y=At,i.add(d),n.push(d)}for(let r=0;r<5;r++){let a=new _e,o=B("#2b2f33",.5,.6);a.add(Me(.04,.06,3.6,o,0,1.8,0,{n:12}),L(.7,.05,.05,o,-.32,3.58,0),re(new Ze(.12,16,10),s?new Wt({color:new Le(4,3,1.7)}):B("#f5f2e8",.3),-.62,3.5,0)),a.userData.near=1,a.position.set(-1.45,.12,-24+r*8.16),i.add(a),n.push(a)}for(let r=0;r<4;r++){let a=new _e,o=B(["#a62f2a","#e9e9e6","#2c4a6b","#3a3d42"][r],.25,.5);{let l=(c,h,u,d)=>{let f=new Sn;f.moveTo(...c[0]);for(let x=1;x<c.length;x++)f.lineTo(...c[x]);f.closePath();let p=new un(f,{depth:h-2*d,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelSegments:4});return p.translate(0,0,-h/2+d),p.rotateY(At/2),re(p,u)};a.add(l([[-2.05,.32],[-2.08,.62],[-1.95,.8],[-1.15,.86],[1.55,.88],[2.02,.78],[2.08,.5],[2,.32]],1.72,o,.05),l([[-1.08,.86],[-.5,1.3],[.75,1.33],[1.45,.88]],1.5,B("#10151a",.06,.5),.06),l([[-.42,1.3],[-.3,1.39],[.62,1.4],[.76,1.33]],1.42,o,.05),L(1.4,.12,.04,B("#fff",.2,0,{emissive:s?"#ff4030":"#200",emissiveIntensity:s?2:.4}),0,.68,-2.12),L(1.45,.12,.04,B("#eef3f6",.1,0,{emissive:"#fff",emissiveIntensity:s?2.5:.3}),0,.66,2.12))}for(let l of[-1,1])for(let c of[-1,1])a.add(Me(.31,.31,.2,B("#151515",.8),l*.8,.31,c*1.25,{r:[0,0,At/2]}),Me(.17,.17,.21,Zt(),l*.8,.31,c*1.25,{r:[0,0,At/2]}));a.userData.near=1,a.position.set(-3,0,-20+r*10.2),i.add(a),n.push(a)}Bf(i,n),i.userData={...i.userData,out:1,span:40.8,stand:Xt(.1,.12,0),gy:.12}},beach(i,e){yi(i,e,e.time),i.add(re(new je(120,60,1,1).rotateX(-At/2),We("sand",26,13,{rough:.95,bump:3}),0,0,18,{c:!1}));let t=Ci[e.time]||Ci.day,n={t:Hi.t,a:{value:new Le(t[1])},b:{value:new Le(t[2])},sc:{value:new Le(t[3])},sd:{value:Xt(...t[4]).normalize()}},s=new an(new je(260,120,200,120).rotateX(-At/2),new Fn({uniforms:n,transparent:!0,vertexShader:"varying vec3 w;uniform float t;float W(vec2 p){return sin(p.y*.55+t*1.1+sin(p.x*.12)*1.4)*.13+sin(p.x*.4+p.y*.9+t*1.6)*.045;}varying float h;void main(){vec4 q=modelMatrix*vec4(position,1.);float k=smoothstep(-9.,-22.,q.z);h=W(q.xz)*(.35+k);q.y+=h;w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;varying float h;uniform float t;uniform vec3 a,b,sc,sd;float H(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float F(vec2 p){return N(p*.7+t*.3)+N(p*1.9-t*.45)*.45+N(p*4.7+t*.8)*.2;}void main(){float D=length(w-cameraPosition),e=.05+D*.004;vec2 p=w.xz;float f=F(p);vec3 n=normalize(vec3(f-F(p+vec2(e,0.)),e*5.5,f-F(p+vec2(0.,e))));vec3 v=normalize(cameraPosition-w);float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);vec3 sk=mix(b,a,smoothstep(0.,.5,abs(r.y)));float sh=w.z+9.+1.1*sin(t*.55)+.8*N(vec2(p.x*.35,t*.2));float dp=clamp(-sh/16.,0.,1.);vec3 wc=mix(vec3(.18,.52,.5),vec3(.02,.16,.24),dp)*${e.time==="night"?".22":"1."};vec3 c=mix(wc*(.6+.5*sc),sk,clamp(fr,0.,.9))+sc*pow(max(dot(normalize(r),sd),0.),220.)*5.;float fo=smoothstep(-1.7,-.1,sh)*(.55+.6*N(p*3.+t))+smoothstep(.13,.2,h)*N(p*2.4+t)*.6;c=mix(c,vec3(1.),clamp(fo,0.,.9));float al=smoothstep(.15,-.7,sh);gl_FragColor=vec4(c,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));s.position.set(0,.02,-60),s.userData.follow=1,i.add(s);for(let r=0;r<2;r++){let a=new _e;a.add(re(new Tt(.09,.15,4.4,12,8),We("bark",2,5),0,2.2,0));let o=Jh(B("#4b7f36",.6,0,{side:mt}),.05,"1."),l=new je(.5,2.1,6,10),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=(c.getY(h)+1.05)/2.1,d=c.getX(h);c.setX(h,d*Math.sin(Math.min(1,u+.1)*At)*(.75+.25*Math.abs(Math.sin(u*40)))),c.setY(h,.55*Math.sin(u*2.1)-u*u*.9),c.setZ(h,u*1.9)}l.computeVertexNormals();for(let h=0;h<11;h++)a.add(re(l,o,0,4.35,0,{r:[tt(-.2,.25),h*.571,0]}));a.position.set(r?6.5:-5.2,0,-3-r*2),a.rotation.z=r?.12:-.14,i.add(a)}i.userData={...i.userData,out:1,span:0,stand:Xt()}}};var wt=(i=0,e=0,t=0)=>new U(i,e,t),rn=Math.PI,Jn=(i,e,t,n,s,r,a,o,l,c=0,h)=>{let u=Hn(1024,Math.round(1024*a/r),(f,p,x)=>{f.fillStyle=o,f.fillRect(0,0,p,x),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle";let m=x*.62;f.font=`700 ${m}px system-ui,sans-serif`;let g=f.measureText(e).width;g>p*.88&&(f.font=`700 ${m*p*.88/g}px system-ui,sans-serif`),f.fillText(e,p/2,x*.53)}),d=new _e;return d.add(L(r+.05,a+.05,.05,B("#2a2c30",.5),0,0,0,{b:.01}),re(new je(r,a),h?new Wt({map:u}):new Bt({map:u,roughness:.6}),0,0,.028,{c:!1})),d.position.set(t,n,s),d.rotation.y=c,i.add(d),d},zf=null,A_=()=>zf||(zf=Hn(128,160,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t),i.fillStyle="#f7f3e8",i.fillRect(0,t*.3,e,t*.42),i.fillStyle="#33363c",i.fillRect(e*.16,t*.38,e*.68,t*.07),i.fillStyle="#8a8d92";for(let n=0;n<3;n++)i.fillRect(e*.24,t*(.5+n*.06),e*(.52-n*.1),t*.025)}));function ac(i,e,t){let n=new cn(t?new Tt(.5,.5,1,14):new Mn(1,1,1),new Bt({map:A_(),roughness:.5}),e.length),s=new Ct,r=new Le;e.forEach((a,o)=>{s.position.set(a[0],a[1],a[2]),s.scale.set(a[3],a[4],a[5]),s.rotation.set(0,a[7]||0,0),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,r.set(a[6]))}),n.castShadow=!0,n.receiveShadow=!0,i.add(n)}var Gf=["#c8372d","#e0a21f","#2f7d4f","#2b66b0","#e8e3d6","#d9682a","#7a3f8f","#38a0a8","#b8254f","#f0d050"];function jh(i,e,t,n,s,r,a=5){let o=new _e,l=B("#e9ebec",.45,.2);o.add(L(n,s,.03,B("#dfe2e4",.6),0,s/2,-.2),L(n,.12,.44,B("#3c4248",.5),0,.06,0));for(let u of[-1,1])o.add(L(.04,s,.42,l,u*n/2,s/2,0));let c=[],h=[];for(let u=0;u<a;u++){let d=.14+u*(s-.2)/a,f=(s-.2)/a;o.add(L(n,.025,.4,l,0,d,0,{b:.004}),L(n,.045,.012,B(u%2?"#f2c230":"#d8332a",.5),0,d-.008,.203,{b:.003}));let p=-n/2+.05;for(;p<n/2-.1;){let x=wn()<.45,m=Gf[wn()*Gf.length|0],g=x?tt(.07,.095):tt(.09,.17),v=Math.min(f*.82,x?tt(.13,.24):tt(.16,.3)),y=2+(wn()*3|0);for(let _=0;_<y&&p+g<n/2-.03;_++)(x?h:c).push([p+g/2,d+.013+v/2,.08+tt(-.012,.012),g*.94,v,x?g*.94:.17,m,tt(-.05,.05)]),p+=g+.006;p+=.015}}ac(o,c),h.length&&ac(o,h,1),o.position.set(e,0,t),o.rotation.y=r,i.add(o)}var oc=[["#c8261f",.042],["#e88a1c",.045],["#5f9a32",.043],["#d9b52a",.04],["#8a2f4a",.036]];function Pr(i,e,t,n=1.9,s=0){let r=new _e,a=We("plank",2,1,{color:"#d8b487"});r.add(L(n,.62,.6,a,0,.31,0),L(n+.06,.05,.68,a,0,.645,0));let o=Math.round(n/.38),l=new Ze(1,14,10),c=[];for(let h=0;h<o;h++){let u=-n/2+n*(h+.5)/o,d=n/o-.03,f=oc[h%oc.length],p=new _e;p.add(L(d,.02,.56,a,0,0,0),L(d,.1,.02,a,0,.05,.28),L(d,.1,.02,a,0,.05,-.28),L(.018,.1,.56,a,-d/2,.05,0),L(.018,.1,.56,a,d/2,.05,0)),p.position.set(u,.76,0),p.rotation.x=-.24*(r.back||1),r.add(p);let x=new cn(l,B(f[0],.42),60),m=new Ct,g=0;for(let v=0;v<2;v++)for(let y=0;y<6;y++)for(let _=0;_<4&&!(g>=60);_++)m.position.set(-d/2+.05+_*(d-.1)/3+(v?.02:0),.045+v*.062,-.24+y*.094+(v?.035:0)),m.scale.setScalar(f[1]*tt(.92,1.06)),m.updateMatrix(),x.setMatrixAt(g++,m.matrix);x.count=g,x.castShadow=x.receiveShadow=!0,p.add(x)}return r.position.set(e,0,t),r.rotation.y=s,i.add(r),r}var Wi=(i,e,t,n,s=3)=>{for(let r=0;r<s;r++)for(let a of[-1.5,1.5])i.add(re(new Mn(.26,.04,1.3),new Wt({color:new Le(1.9,1.95,2)}),a,e,t+(n-t)*r/(s-1),{c:!1}))};Object.assign(mn,{shop(i,e){let t=Qt(i,{...e,w:7.6,h:3.1,back:-3.6,floor:"tile",wall:"#eef0ee",win:null}),n=t.back;for(let r of[-2.45,0,2.45])jh(i,r,n+.24,2.35,2.15,0);jh(i,-3.52,-1.5,3,1.95,rn/2),jh(i,3.52,-1.5,3,1.95,-rn/2),Jn(i,"FRESH MARKET",0,2.62,n+.06,3.1,.46,"#1f7a46","#ffffff");for(let[r,a,o]of[["FRUIT",-1.75,"#d8652a"],["DAILY",1.75,"#2b66b0"]])Jn(i,r,a,2.45,-1.75,.95,.26,o,"#ffffff");Wi(i,3.06,-2.8,2.6);let s=Pr(i,0,.72,2.1);s.userData.front=1,Pr(i,-2.35,-1.1,1.2,.35),i.userData={...i.userData,stand:wt(0,0,.08),bin:wt(0,.9,.68),lamp:wt(0,2.7,.8),w:7.6}},boutique(i,e){let t=Qt(i,{...e,w:7,h:3,back:-3.1,wall:"#efe6dc",floor:"wood",win:null}),n=t.back,s=(r,a,o,l)=>{let c=new _e,h=B("#2b2c2f",.35,.7);c.add(Me(.014,.014,o,h,0,1.52,0,{r:[0,0,rn/2],n:12}));for(let d of[-1,1])c.add(Me(.014,.014,1.52,h,d*o/2,.76,0,{n:12}),L(.03,.03,.46,h,d*o/2,.015,0));let u=Math.round(o/.075);for(let d=0;d<u;d++){let f=["#b3363a","#20304f","#e7dcc8","#5c7a5a","#c99a3c","#7b4a63","#3f7f8c","#1f2023"][d*5%8|0],p=tt(.62,.98),x=-o/2+.07+d*(o-.14)/(u-1),m=new Sn;m.moveTo(-.05,0),m.lineTo(.05,0),m.lineTo(.21,-.07),m.lineTo(.19,-p*.5),m.lineTo(.21+tt(0,.06),-p),m.lineTo(-.21-tt(0,.06),-p),m.lineTo(-.19,-p*.5),m.lineTo(-.21,-.07);let g=re(new un(m,{depth:.022,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),Nt(f,2),x,1.47,0,{r:[0,rn/2+tt(-.12,.12),0]});c.add(g)}c.position.set(r,0,a),c.rotation.y=l,i.add(c)};s(-1.75,n+.55,2.6,0),s(1.75,n+.55,2.6,0),s(-2.95,-.6,2,rn/2),s(2.95,-.6,2,rn/2),Jn(i,"NEW IN",0,2.5,n+.05,1.6,.36,"#1f2023","#f3e7d3");for(let r of[-.32,.32])i.add(re(new je(.001,.001),B("#fff"),0,0,0));Zn(i,0,.78,1.5,.62,.8,We("plank",2,1,{color:"#e4d0b2"}));for(let r=0;r<5;r++)for(let a=0;a<3;a++)i.add(L(.24,.035,.3,Nt(["#e7dcc8","#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][r],2),-.56+r*.28,.82+a*.037,.78,{b:.015}));Rn(i,-1.2,n+.35,1.1),Wi(i,2.96,-2.4,2.4),i.userData={...i.userData,stand:wt(0,0,.12),bin:wt(0,.94,.7),cloth:1,lamp:wt(0,2.6,.8),w:7}},market(i,e){mn.street(i,e);let t=["#c8372d","#2f7d4f","#e0a21f","#2b66b0"];for(let s=0;s<3;s++){let r=new _e,a=t[s],o=-2.3-s*2.7,l=s%2?-1.35:1.25;for(let h of[-1,1])for(let u of[-1,1])r.add(Me(.022,.022,2.3,B("#6e553c",.7),h*1.02,1.15,u*.55,{n:8}));for(let h=0;h<8;h++)r.add(L(.265,.02,1.5,Nt(h%2?"#f4efe4":a,1),-.93+h*.265,2.32,0,{r:[.16,0,0],b:.004}),L(.265,.16,.015,Nt(h%2?"#f4efe4":a,1),-.93+h*.265,2.13,.74,{b:.004}));let c=Pr(r,0,.1,1.9);r.position.set(l,.12,o),r.userData.near=1,i.add(r)}let n=Pr(i,0,.72,2.1);n.userData.front=1,n.position.y=.12,n.userData.near=1,i.userData={...i.userData,stand:wt(0,0,.08),bin:wt(0,1.02,.68)}},cafe(i,e){let t=Qt(i,{...e,w:7.4,h:3,back:-3.3,wall:e.wall||"#d8c7ae",floor:"wood",win:null}),n=t.back,s=We("plank",2,1,{color:"#a8764a"}),r=B("#2f3f3a",.5);i.add(L(4.2,1.05,.6,r,-.6,.525,n+1.15),L(4.35,.05,.72,s,-.6,1.075,n+1.15));for(let l=0;l<11;l++)i.add(L(.02,.9,.012,B("#41554e",.5),-2.55+l*.39,.5,n+1.457));Jn(i,"CAFE",-.6,2.5,n+.05,1.7,.4,"#2f3f3a","#f3e2c2");for(let l=0;l<2;l++){i.add(L(3.6,.035,.24,s,-.6,1.55+l*.4,n+.16));let c=[];for(let h=0;h<22;h++)c.push([-2.3+h*.163,1.57+l*.4+.07,n+.16,.09,.14,.09,["#e8e2d4","#b8674a","#8a9a6a","#5b7f94","#d6b04a"][h*3%5],0]);ac(i,c,1)}let a=B("#c4c7ca",.25,.9);i.add(L(.62,.42,.42,a,.7,1.31,n+1.1,{b:.03}),Me(.03,.03,.1,B("#222",.4),.55,1.2,n+1.34),Me(.03,.03,.1,B("#222",.4),.82,1.2,n+1.34));let o=re(new Ze(.2,28,14,0,7,0,rn/2),Ja(),-1.6,1.11,n+1.15);i.add(o,Me(.17,.17,.09,B("#6b3a22",.7),-1.6,1.15,n+1.15));for(let[l,c]of[[-2.3,-.55],[2.35,-.9]])Zn(i,l,c,.8,.8,.75,s),si(i,l-.62,c,rn/2,s),si(i,l+.62,c,-rn/2,s),i.add(Ir([[.001,0],[.035,0],[.04,.08],[.036,.08],[.001,.012]],B("#f4f0e6",.3),l+.1,.75,c));for(let l of[-1.7,0,1.7])i.add(Me(.004,.004,.7,B("#222",.5),l,2.66,-.6,{n:6}),re(new dn(.17,.2,28,1,!0),B("#2b2c2f",.4,.5,{side:mt}),l,2.3,-.6),re(new Ze(.05,14,10),new Wt({color:new Le(3,2.3,1.3)}),l,2.24,-.6,{c:!1}));Zn(i,0,.95,1.3,.8,.75,s),si(i,0,.3,0,s),Rn(i,3,n+.6,1.4),i.userData={...i.userData,desk:wt(0,.75,.95),seat:wt(0,.48,.28),stand:wt(0,0,.32),lamp:wt(0,2.2,.4),w:7.4}},hospital(i,e){let t=Qt(i,{...e,w:7,back:-2.9,wall:"#e3eef0",floor:"tile",win:2.1,curtain:"#a9cdd3"}),n=t.back,s=B("#f4f6f7",.4),r=new _e;r.add(L(.95,.09,2,s,0,.52,0),L(.92,.16,1.94,Nt("#ffffff",3),0,.64,0,{b:.06}),L(.94,.05,1.2,Nt("#7fb7c4",3),0,.725,.33,{b:.02}),L(.6,.12,.36,Nt("#fff",2),0,.77,-.72,{b:.055}),L(.96,.55,.04,s,0,.75,-1),L(.96,.35,.04,s,0,.6,1));for(let o of[-1,1])for(let l of[-1,1])r.add(Me(.018,.018,.48,Zt(),o*.42,.27,l*.85,{n:10}),Me(.05,.05,.03,B("#30343a",.5),o*.42,.05,l*.85,{r:[0,0,rn/2],n:16}));for(let o of[-1,1])r.add(Me(.012,.012,1,Zt(),o*.48,.9,.1,{r:[rn/2,0,0],n:10}));r.position.set(-1.35,0,n+1.25),i.add(r),i.add(Me(.012,.012,1.9,Zt(),-.55,.95,n+.45,{n:10}),L(.14,.24,.05,B("#dfeff2",.2,0,{transparent:!0,opacity:.8}),-.55,1.82,n+.45,{b:.03}));let a=Hn(320,220,(o,l,c)=>{o.fillStyle="#08161a",o.fillRect(0,0,l,c),o.lineWidth=5;for(let[h,u]of[[60,"#4fe08a"],[120,"#4fc3e0"],[175,"#e0c04f"]]){o.strokeStyle=u,o.beginPath();for(let d=0;d<l*.72;d+=2){let f=d%70/70;o.lineTo(d,h-(f>.4&&f<.46?34:f>.46&&f<.5?-14:f>.65&&f<.78?8:0))}o.stroke(),o.fillStyle=u,o.font="700 38px system-ui",o.fillText({60:"76",120:"98",175:"16"}[h],l*.76,h+10)}});i.add(L(.46,.34,.1,B("#dfe4e6",.4),-2.35,1.55,n+.12),re(new je(.4,.275),new Wt({map:a}),-2.35,1.55,n+.175,{c:!1}));for(let o of[[.34,.1],[.1,.34]])i.add(L(o[0],o[1],.02,B("#d0353a",.5),.3,2.05,n+.03));i.add(L(1,.9,.45,s,.35,.45,n+.28),L(1.04,.03,.5,Zt(),.35,.915,n+.28)),ac(i,[0,1,2,3,4].map(o=>[-.02+o*.17,1,n+.26,.08,.14,.08,["#fff","#7fb7c4","#e8b04a","#fff","#d0353a"][o],0]),1),Wi(i,2.71,-2,2.2),i.userData={...i.userData,stand:wt(.15,0,.3),lamp:wt(0,2.4,.8),w:7}},gym(i,e){let t=Qt(i,{...e,w:8,h:3.2,back:-3.4,wall:"#d5d8da",floor:"wood",win:null}),n=t.back,s=B("#1d1f23",.5,.3),r=re(new je(9.8,9).rotateX(-rn/2),B("#34373c",.9),0,.004,.8,{c:!1});i.add(r),i.add(L(7.9,.35,.02,B("#e2572b",.6),0,1.25,n+.012),re(new je(4.6,1.5),new Bt({color:"#aeb9c0",roughness:.06,metalness:1}),-1.3,2.2,n+.02,{c:!1})),Jn(i,"STRONG",2.5,2.35,n+.05,1.7,.42,"#1d1f23","#ffffff");for(let o=0;o<2;o++){i.add(L(2.5,.05,.42,s,-1.5,.45+o*.42,n+.4,{r:[.2,0,0]}));for(let l=0;l<7;l++){let c=-2.55+l*.35;for(let h of[-1,1])i.add(Me(.07+o*-.012,.07+o*-.012,.09,s,c+h*.08,.55+o*.42,n+.4,{r:[0,0,rn/2],n:6}));i.add(Me(.015,.015,.12,Zt(),c,.55+o*.42,n+.4,{r:[0,0,rn/2],n:8}))}}for(let o of[-1,1])i.add(L(.06,1.1,.45,s,-1.5+o*1.28,.55,n+.4));let a=new _e;a.add(L(.75,.16,1.7,B("#3a3d43",.5),0,.1,0,{b:.04}),L(.5,.01,1.5,B("#111",.8),0,.187,.05));for(let o of[-1,1])a.add(L(.05,1.15,.07,B("#c4c8cc",.3,.7),o*.36,.7,-.68,{r:[-.12,0,0]}),L(.05,.05,.6,s,o*.36,1.02,-.42));a.add(L(.72,.4,.06,s,0,1.28,-.76,{r:[-.35,0,0]}),re(new je(.4,.2),new Wt({color:"#38b0d8"}),0,1.29,-.725,{r:[-.35,0,0],c:!1})),a.position.set(2.3,0,-1.7),a.rotation.y=rn-.35,i.add(a);for(let[o,l]of[[-3,"#c8372d"],[-3.35,"#2b66b0"]])i.add(re(new Ze(.3,30,20),B(l,.35),o,.3,-.6+(o+3)*2));Wi(i,3.16,-2.6,2.6),i.userData={...i.userData,stand:wt(0,0,.4),lamp:wt(0,2.6,1),w:8}},library(i,e){let t=Qt(i,{...e,w:7.4,h:3.1,back:-3.3,wall:"#e6dcc8",floor:"wood",win:null}),n=t.back,s=We("plank",1,1,{color:"#9a6b43"}),r=(o,l,c)=>{let h=new _e;h.add(L(1.7,2.5,.03,s,0,1.25,-.15));for(let u=0;u<7;u++)h.add(L(1.7,.03,.3,s,0,.03+u*.4,0)),u<6&&Ds(h,-.82,.05+u*.4,0,1.6);for(let u of[-1,1])h.add(L(.04,2.5,.32,s,u*.85,1.25,0));h.position.set(o,0,l),h.rotation.y=c,i.add(h)};for(let o of[-2.6,-.87,.87,2.6])r(o,n+.2,0);r(-3.5,-1.4,rn/2),r(3.5,-1.4,-rn/2),Zn(i,0,.95,1.7,.8,.75,s),si(i,0,.3,0,s);let a=new _e;Ds(a,-.12,0,0,.26),a.position.set(.55,.75,.95),i.add(a),i.add(Me(.05,.07,.02,B("#2f5a45",.4,.4),-.62,.76,.9),Me(.01,.01,.3,B("#c9a24a",.3,.8),-.62,.91,.9),L(.26,.07,.12,B("#2f7a55",.3,0,{emissive:"#1f5a3a",emissiveIntensity:.5}),-.62,1.08,.9,{b:.03})),Wi(i,3.06,-2.4,2.4),i.userData={...i.userData,desk:wt(0,.75,.95),seat:wt(0,.48,.28),stand:wt(0,0,.32),lamp:wt(0,2.4,.6),w:7.4}},station(i,e){let t=Qt(i,{...e,w:11,h:3.6,back:-4.4,wall:"#d9dcd8",floor:"tile",win:null}),n=t.back,s=new _e;s.add(L(9.6,2.3,.8,B("#c9ced2",.3,.6),0,1.35,0,{b:.12}),L(9.62,.28,.82,B("#1f6fb0",.4),0,.75,0,{b:.02}));for(let r=0;r<7;r++){let a=r%3===1;if(s.add(L(a?.95:.9,a?1.85:.8,.03,B(a?"#aeb5ba":"#1c2a33",a?.35:.08,.5),-3.9+r*1.3,a?1.2:1.6,.405,{b:.03})),a)for(let o of[-1,1])s.add(L(.32,.75,.02,B("#1c2a33",.08,.5),-3.9+r*1.3+o*.22,1.6,.43))}s.position.set(0,-.1,n+.7),i.add(s),i.add(L(11,.02,.34,B("#f2c230",.7),0,.012,n+1.6),L(11,.02,.5,B("#22252a",.9),0,.008,n+1.2));for(let r of[-3.1,3.1])i.add(L(.42,3.6,.42,B("#eceeea",.6),r,1.8,-1.2,{b:.03}));Jn(i,"PLATFORM 2",0,2.95,-1.4,2.2,.4,"#1f4f80","#ffffff");for(let r of[-2,2.2]){let a=new _e;a.add(L(1.5,.05,.42,We("plank",2,1),0,.45,0),L(1.5,.35,.04,We("plank",2,1),0,.75,-.2));for(let o of[-.6,.6])a.add(L(.05,.45,.38,Zt(),o,.22,0));a.position.set(r,0,-1.9),i.add(a)}Wi(i,3.56,-3,2.6),i.userData={...i.userData,stand:wt(0,0,.3),lamp:wt(0,3,.6),w:10}},stage(i,e){let t=Qt(i,{...e,w:9,h:3.8,back:-3.4,wall:"#2a2230",floor:"wood",win:null,night:!0}),n=t.back,s=new je(9,3.8,220,4),r=s.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,.1*Math.sin(r.getX(o)*9)+.04*Math.sin(r.getX(o)*23));s.computeVertexNormals();let a=Nt("#8c1f2c",6);a.side=mt,i.add(re(s,a,0,1.9,n+.2));for(let o=0;o<5;o++){let l=-2.8+o*1.4;i.add(Me(.08,.11,.24,B("#17181b",.5,.4),l,3.4,.6,{r:[.6,0,0]}),re(new Ze(.075,16,10),new Wt({color:new Le(...[[3,2.4,1.4],[2.6,1,2.2],[1.2,2,3],[2.6,1,2.2],[3,2.4,1.4]][o])}),l,3.3,.67,{c:!1}))}for(let o of[-3.1,3.1])i.add(L(.6,1.1,.5,B("#17181b",.7),o,.55,-1.6),Me(.2,.2,.03,B("#3a3c42",.5),o,.4,-1.34,{r:[rn/2,0,0]}),Me(.13,.13,.03,B("#3a3c42",.5),o,.82,-1.34,{r:[rn/2,0,0]}));i.userData={...i.userData,stand:wt(0,0,.3),lamp:wt(0,3,1.4),w:9}}});function Vf(i,e,t){let n=e.bin||wt(0,.9,.68),s=e.gy||0,r=new _e,a=B("#c8372d",.5),o=e.cloth||/cloth|dress|shirt|shoe|sari|saree/.test(t.obj||"");for(let g=0;g<4;g++){let v=g===3?B("#a92d25",.5):a,y=-.02-g*.058;for(let _ of[-1,1])r.add(L(.41,.018,.012,v,0,y,_*.132,{b:.004}),L(.012,.018,.27,v,_*.2,y,0,{b:.004}))}r.add(L(.36,.01,.23,a,0,-.21,0));for(let g=0;g<9;g++)for(let v of[-1,1])r.add(L(.01,.19,.008,a,-.18+g*.045,-.11,v*.128,{b:.002}));for(let g=0;g<6;g++)for(let v of[-1,1])r.add(L(.008,.19,.01,a,v*.193,-.11,-.11+g*.044,{b:.002}));let l=re(new sn(.17,.009,8,24,rn),B("#2a2c30",.4,.5),0,-.01,0);r.add(l),i.add(r);let c=g=>o?L(.22,.05,.26,Nt(["#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][g%4],2),0,0,0,{b:.02}):re(new Ze(oc[g%5][1],18,14),B(oc[g%5][0],.42),0,0,0),h=[-.2,.05,-.34,.2,-.08],u=5,d=5.2,f=[],p=[];for(let g=0;g<u;g++){let v=c(g);i.add(v),f.push(v);let y=c(g);y.position.set(-.1+g%3*.1,-.13+(g>2?.07:0),g%2?.05:-.05),y.scale.multiplyScalar(o?.8:1),r.add(y),p.push(y)}let x=(g,v,y)=>(g=Math.min(1,Math.max(0,(g-v)/(y-v))),g*g*(3-2*g)),m=n.clone();return{ik(g,v){let y=Math.floor(v/d),_=y%u,T=v%d,S=wt(h[_],n.y+.02,n.z-.04+_%2*.07),M=g.wp[g.ix.head],b=wt(.36,s+.86+.006*Math.sin(v*1.7),.2);g.hand("L",b.clone().add(wt(-.1,.2,.14)),1),g.grip.L=.75;{let V=g.wp[g.ix["hand.L"]],ce=g.wp[g.ix["lowerarm01.L"]];V&&ce&&b.copy(V).lerp(ce,.42).add(wt(0,-.175,0))}r.position.copy(b),r.rotation.set(.02*Math.sin(v*1.9),.55,.03*Math.sin(v*1.3));let P=wt(-.1,s+g.H*.735,.36),C=b.clone().add(wt(-.03,.1,0)),N=S.clone(),k=x(T,.35,1.1),X=x(T,1.4,2.2),D=x(T,3.1,3.9),W=x(T,4.15,4.8);T>1.3&&(N=S.clone().lerp(P,X).lerp(C,D)),N.y+=.07*Math.sin(D*rn),N.z+=.2*Math.sin(Math.min(1,D*1.02)*rn)+.1*D*(1-W),N.x-=.05*D*(1-W);let Y=T>0&&T<4.1;if(f.forEach((V,ce)=>{V.visible=ce===_&&Y}),T>4&&T<4.1&&(N.y-=(T-4)*.9),f[_].position.copy(N),f[_].rotation.set(X*(1-D)*Math.sin(v*2)*.5,X*(1-D)*Math.sin(v*1.6)*.8,0),p.forEach((V,ce)=>V.visible=y>=u?!0:ce<y||ce===_&&T>=4.1),g.hand("R",N.clone().add(wt(-.055,.045,-.07)),k*(1-W),g.wp[g.ix["uparm.R"]].clone().add(wt(-.6,-.35,.1+.55*D))),g.grip.R=.3+.5*x(T,1.05,1.3)*(1-x(T,3.95,4.15)),Y&&T>1.25){let V=g.hold("R",wt());o?V.add(wt(0,-.01,.09)):V.add(wt(0,.004,.012)),f[_].position.lerp(V,x(T,1.25,1.45)*(1-x(T,3.9,4.1)))}m=T<1.2||T>4.2?S.clone():N.clone()},look:()=>m}}var en=(i=0,e=0,t=0)=>new U(i,e,t),rt=Math.PI,Ii=(i,e,t)=>new Wt({color:new Le(i,e,t)}),It=(i=0,e=0,t=0,n=0)=>{let s=new _e;return s.position.set(i,e,t),s.rotation.y=n,s},Us=(i,e="#ffc46b",t=1.7)=>i.night?{emissive:e,emissiveIntensity:t}:i.dusk?{emissive:e,emissiveIntensity:t*.55}:{},$a=(i,e,t,n,s,r,a,o)=>{let l=Hn(1024,Math.round(1024*a/r),(d,f,p)=>{let x=d.createLinearGradient(0,0,0,p);(e.night?["#070d20","#1b2850","#2f3f6e"]:e.dusk?["#5866a4","#e58f62","#ffcd90"]:["#5fa3df","#a9d0f0","#e6f1f8"]).forEach((y,_)=>x.addColorStop(_/2,y)),d.fillStyle=x,d.fillRect(0,0,f,p);let g=y=>{let _=Math.sin(y*127.1+r*31)*43758.5;return _-Math.floor(_)};if(e.night)for(let y=0;y<70;y++)d.fillStyle="rgba(255,255,255,"+(.3+.6*g(y))+")",d.fillRect(g(y+200)*f,g(y+400)*p*.5,2,2);let v=e.night?"#141c35":e.dusk?"#6d5672":"#7f9cb4";if(o==="city")for(let y=0;y<26;y++){let _=y/26*f,T=f/26*(.8+g(y)*.7),S=p*(.2+g(y+60)*.42);d.fillStyle=y%2?v:e.night?"#0e1428":e.dusk?"#5a4664":"#93adc2",d.fillRect(_,p*.95-S,T,S+p*.1);for(let M=0;M<4;M++)for(let b=0;b<S/16-1;b++){let P=g(y*40+M*9+b)<.5;d.fillStyle=e.night?P?"#ffd27d":"#1c2745":e.dusk?P?"#ffd9a0":"#4a3a58":"rgba(255,255,255,.35)",d.fillRect(_+4+M*(T-6)/4,p*.95-S+7+b*16,(T-6)/7,8)}}else if(o==="air"){d.fillStyle=e.night?"#1a2032":e.dusk?"#7c6672":"#9aa3a6",d.fillRect(0,p*.7,f,p*.3),d.fillStyle=e.night?"#10172a":e.dusk?"#6a5264":"#7e9a86",d.fillRect(0,p*.64,f,p*.07);let y=(_,T,S,M)=>{d.save(),d.translate(_,T),d.scale(S,S),d.fillStyle="#eef2f5",d.beginPath(),d.moveTo(-190,0),d.quadraticCurveTo(-210,-26,-150,-30),d.lineTo(130,-30),d.quadraticCurveTo(195,-24,205,-4),d.quadraticCurveTo(190,16,130,16),d.lineTo(-120,16),d.closePath(),d.fill(),d.fillStyle=M,d.beginPath(),d.moveTo(-190,-10),d.lineTo(-212,-92),d.lineTo(-168,-92),d.lineTo(-120,-30),d.closePath(),d.fill(),d.fillStyle="#c2cad1",d.beginPath(),d.moveTo(20,0),d.lineTo(-70,58),d.lineTo(-30,58),d.lineTo(80,2),d.closePath(),d.fill(),d.fillStyle=e.night?"#ffd98c":"#41515e";for(let b=0;b<15;b++)d.fillRect(-130+b*17,-19,8,9);d.fillStyle="#333";for(let b of[-40,150])d.beginPath(),d.arc(b,26,9,0,7),d.fill();d.restore()};y(f*.3,p*.72,1.25,"#1f6fb0"),y(f*.78,p*.67,.62,"#c8372d")}else for(let y=0;y<3;y++){d.fillStyle=[v,e.night?"#0f1730":e.dusk?"#5c4a5e":"#6f9079",e.night?"#0a1022":e.dusk?"#463a48":"#4f7a50"][y],d.beginPath(),d.moveTo(0,p);for(let _=0;_<=f;_+=8)d.lineTo(_,p*(.6+.12*y)-p*.07*Math.sin(_*.006*(y+1)+y*2)-p*.03*Math.sin(_*.021+y));d.lineTo(f,p),d.fill()}}),c=B("#e9ebec",.45,.2),h=It(t,n,s);h.add(re(new je(r,a),new Wt({map:l,color:e.night?"#fff":new Le(1.5,1.5,1.5)}),0,0,0,{c:!1,v:!1}),L(r+.1,.07,.09,c,0,a/2,.03),L(r+.1,.07,.09,c,0,-a/2,.03));let u=Math.max(2,Math.round(r/1.35));for(let d=0;d<=u;d++)h.add(L(.06,a,.08,c,-r/2+r*d/u,0,.03));return i.add(h),h},R_=(i,e,t,n=[3,2.2,1.1])=>{let s=new cn(new Ze(.045,8,6),t.time==="day"||!t.time?B("#fff3d0",.3):Ii(...n),e.length),r=new Ct;e.forEach((a,o)=>{r.position.set(...a),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),i.add(s)},lc=(i,e,t,n=6,s)=>{let r=It(e,0,t),a=B(s?"#dfe9ee":"#2f5238",.9),o=B(s?"#c3d4dc":"#3a6143",.9);r.add(Me(.08,.14,n*.3,We("bark",1,2),0,n*.15,0,{n:9}));for(let l=0;l<5;l++)r.add(re(new dn(n*(.2-l*.033),n*.28,11),l%2?o:a,0,n*(.3+l*.15),0,{r:[0,l*1.3,0]}));return i.add(r),r},C_=(i,e,t)=>i.add(re(new Un(80,48).rotateX(-rt/2),We(e,46,46,{rough:.95,bump:2,...t}),0,0,0,{c:!1})),Hf=(i,e,t=0,n,s=-60)=>{let r=new _e;r.userData={},mn.beach(r,e);let a=r.children.find(o=>o.material&&o.material.isShaderMaterial&&o.userData.follow);if(a)return n&&(a.material.vertexShader=a.material.vertexShader.replace("float k=smoothstep(-9.,-22.,q.z)","float k=.55"),a.material.fragmentShader=a.material.fragmentShader.replace(/float sh=w\.z\+9\.[^;]*;/,"float sh=-9.;")),a.position.set(0,t,n?0:s),a.userData={follow:1},i.add(a),a},Qh=(i,e,t,n,s="#6b4a32",r=2.1)=>{let a=It(e,0,t,n);a.add(L(.95,r,.06,B(s,.5),0,r/2,0),L(1.1,.08,.1,B("#efe9dd",.5),0,r+.04,0),re(new Ze(.03,12,8),B("#c9a24a",.3,.8),.36,1,.05));for(let o of[-1,1])a.add(L(.08,r,.1,B("#efe9dd",.5),o*.51,r/2,0));i.add(a)},cc=(i,e,t,n,s,r=0)=>{let a=It(e,0,t,r),o=Nt(s,4);a.add(L(n,.26,.86,o,0,.28,0,{b:.07}),L(n,.5,.22,o,0,.62,-.36,{b:.09}));for(let l of[-1,1])a.add(L(.2,.42,.86,o,l*n/2,.42,0,{b:.08}),L(n/2-.14,.16,.68,o,l*(n/4-.03),.46,.06,{b:.07}));return i.add(a),a},$n=(i,e)=>{i.userData={...i.userData,...e}};Object.assign(mn,{apartment(i,e){let t=Qt(i,{...e,w:8,h:2.9,back:-3.2,wall:"#eceae4",floor:"wood",win:null}),n=t.back,s=B("#3d4a52",.45),r=We("marble",2,1,{rough:.24,bump:.1}),a=We("plank",2,1,{color:"#d9b98c"});$a(i,e,2.2,1.55,n+.03,3.1,2.3,"city"),i.add(L(3.5,.88,.6,s,-2,.44,n+.32),L(3.6,.04,.66,r,-2,.9,n+.34),L(.75,2.1,.66,B("#c9ced1",.3,.7),-3.45,1.05,n+.36,{b:.02}),L(2.6,.6,.34,a,-1.75,2,n+.18));for(let o=0;o<5;o++)i.add(L(.62,.72,.015,B("#475761",.45),-2.95+o*.66,.46,n+.63));i.add(Me(.012,.012,.26,Zt(),-1.1,1.04,n+.14,{n:10}),L(.6,.012,.46,B("#0d0e10",.12,.2),-2.1,.925,n+.34));for(let o=0;o<4;o++)i.add(Me(.045,.045,.15,B(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][o],.4),-.75+o*.12,1,n+.2));i.add(L(1.7,.92,.5,B("#f1ede4",.5),-1.95,.46,-1.35),L(1.85,.05,.66,r,-1.95,.945,-1.35));for(let o of[-2.35,-1.55])i.add(Me(.17,.17,.05,a,o,.68,-.8,{n:24}),Me(.02,.02,.66,B("#222",.4,.5),o,.34,-.8,{n:8}),Me(.14,.16,.02,B("#222",.4,.5),o,.01,-.8,{n:20}),Me(.004,.004,.8,B("#222",.5),o,2.5,-1.35,{n:6}),re(new Ze(.09,18,12),Ii(2.4,1.9,1.2),o,2.08,-1.35,{c:!1}));cc(i,2.25,-1.9,2.1,"#8a9498"),i.add(L(2.6,.012,1.9,Nt("#c8bda9",9),2,.007,-.9),L(1,.06,.55,a,2.2,.4,-.75));for(let o of[-1,1])i.add(L(.05,.38,.45,B("#222",.4,.5),2.2+o*.42,.19,-.75));Rn(i,3.6,n+.6,1.3),Ya(i,.75,n+.5,!0),$n(i,{stand:en(.2,0,.3),seat:en(1.9,.55,-1.8),lamp:en(0,2.2,.6),w:8})},mansion(i,e){let t=Qt(i,{...e,w:9.6,h:4.1,back:-4.2,wall:"#e6d9bf",floor:"tile",win:null}),n=t.back,s=B("#c9a24a",.3,.85),r=Nt("#8c2230",5),a=We("plank",2,2,{color:"#8a5a38"});for(let l=0;l<9;l++)i.add(L(2.7,.17,.34,We("marble",2,.3,{rough:.3}),0,.085+l*.17,n+3-l*.31),L(1.5,.012,.345,r,0,.178+l*.17,n+3-l*.31,{b:.004}));i.add(L(9.5,.14,.9,We("marble",4,.5,{rough:.3}),0,1.53,n+.42));for(let l of[-1,1]){for(let c=0;c<10;c++)i.add(Me(.03,.045,.8,B("#f4efe4",.4),l*1.42,.5+c*.16,n+3.05-c*.31,{n:10}));i.add(L(.1,.09,3.35,a,l*1.42,1.62,n+1.62,{r:[.48,0,0]}));for(let c=0;c<10;c++)i.add(Me(.03,.045,.8,B("#f4efe4",.4),l*(1.6+c*.33),2,n+.84,{n:10}));i.add(L(3.3,.09,.1,a,l*3.05,2.42,n+.84));for(let c of[-.9,n+1.1])i.add(Me(.2,.22,3.7,We("marble",1,2,{rough:.3}),l*3.75,1.95,c,{n:30}),L(.56,.2,.56,s,l*3.75,.1,c),L(.56,.2,.56,s,l*3.75,3.9,c))}_i(i,0,2.75,n+.03,1.2,1.5,0),_i(i,-3,2.75,n+.03,.8,1,1),_i(i,3,2.75,n+.03,.8,1,2),Qh(i,-2.9,n+.02,0,"#5b3a26",1.45),Qh(i,2.9,n+.02,0,"#5b3a26",1.45);let o=It(0,3.1,-.4);o.add(Me(.02,.02,1,s,0,.55,0,{n:8}),re(new sn(.62,.025,10,48).rotateX(rt/2),s,0,0,0),re(new sn(.34,.02,10,36).rotateX(rt/2),s,0,.26,0));for(let l=0;l<12;l++)o.add(re(new Ze(.045,12,8),Ii(3,2.3,1.3),Math.cos(l*rt/6)*.62,.08,Math.sin(l*rt/6)*.62,{c:!1}));i.add(o,L(1.6,.012,5,r,0,.008,1.4));for(let l of[-1,1])Rn(i,l*2.2,-1.1,1.5);$n(i,{stand:en(0,0,.5),lamp:en(0,3,-.3),w:9})},mall(i,e){let t=Qt(i,{...e,w:11,h:5.2,back:-6,wall:"#f1f0ec",floor:"tile",win:null}),n=t.back,s=B("#f7f7f5",.4),r=()=>{let c=Ja();return c.opacity=.18,c};$a(i,e,0,4.2,n+.04,6.5,1.5,"city");let a=[["FASHION","#c8372d",-3.7],["SHOES","#2b66b0",0],["TOYS","#2f7d4f",3.7]];for(let c=0;c<2;c++)a.forEach(([h,u,d],f)=>{if(c&&f===1)return;let p=c*2.75;i.add(L(3,2.1,.04,B("#fff4dd",.6,0,{emissive:"#ffe2ad",emissiveIntensity:.7}),d,p+1.05,n+.03),re(new je(3,2.1),r(),d,p+1.05,n+.5,{c:!1}));for(let x=0;x<5;x++)i.add(L(.3,.45+.3*(x%2),.2,B(["#c8372d","#e0a21f","#2f7d4f","#2b66b0","#7a3f8f"][(x+f)%5],.6),d-1.1+x*.55,p+.35+.15*(x%2),n+.25));Jn(i,c?["BOOKS","","COFFEE"][f]:h,d,p+2.32,n+.55,2.2,.36,u,"#ffffff")});i.add(L(11,.22,1.5,s,0,2.62,n+.75),L(11,.9,.03,r(),0,3.18,n+1.5),L(11,.05,.07,Zt(),0,3.65,n+1.5));for(let c of[-1,1])i.add(L(1.5,.2,8,s,c*4.8,2.62,n+4),L(.03,.9,8,r(),c*4.08,3.18,n+4),L(.07,.05,8,Zt(),c*4.08,3.65,n+4),Me(.17,.17,5.2,s,c*3.6,2.6,-1.6,{n:26}));let o=It(1.9,0,-3.1,0);o.add(L(1,.24,4.1,B("#40454a",.4,.6),0,1.3,0,{r:[.66,0,0]}));for(let c=0;c<15;c++)o.add(L(.8,.03,.2,B("#23262a",.5,.6),0,.2+c*.172,1.5-c*.225));for(let c of[-1,1])o.add(L(.04,.7,4.1,r(),c*.52,1.75,0,{r:[.66,0,0]}),L(.07,.07,4.1,B("#17181b",.5),c*.52,2.1,0,{r:[.66,0,0]}));i.add(o);let l=It(-2,0,-2.2);l.add(L(1.6,.42,.5,s,0,.21,0,{b:.05}),L(1.65,.06,.55,We("plank",2,1),0,.45,0)),i.add(l),Rn(i,-3.1,-2.2,1.6),Rn(i,3.3,-1.1,1.6),Wi(i,5.15,-4,2.4),$n(i,{stand:en(0,0,.4),lamp:en(0,3.4,1),w:10})},filmset(i,e){let t=Qt(i,{...e,w:9.6,h:4.2,back:-4.2,wall:"#2b2d31",floor:"asphalt",win:null}),n=t.back,s=B("#17181b",.5,.4),r=B("#28a35a",.95),a=30,o=new je(4.6,5.2,1,a),l=o.attributes.position;for(let p=0;p<l.count;p++){let x=l.getY(p)+2.6,m=Math.min(Math.max(x-1.5,0),1.1)/1.1*rt/2,g=x<1.5?.012:x<2.6?.7*(1-Math.cos(m)):.7+(x-2.6),v=x<1.5?n+2.7-x+0:x<2.6?n+1.2-.7*Math.sin(m):n+.5;l.setY(p,g),l.setZ(p,v)}o.computeVertexNormals(),r.side=mt,i.add(re(o,r,0,0,0,{c:!1}));let c=(p,x,m)=>{let g=It(p,0,x,m);for(let v=0;v<3;v++)g.add(Me(.015,.015,1,s,Math.cos(v*2.1)*.22,.42,Math.sin(v*2.1)*.22,{n:8,r:[Math.sin(v*2.1)*-.5,0,Math.cos(v*2.1)*.5]}));g.add(Me(.018,.018,1.7,s,0,1.6,0,{n:8}),L(.75,.55,.2,s,0,2.45,0,{r:[.25,0,0]}),re(new je(.68,.48),Ii(3.2,3,2.6),0,2.42,.115,{r:[.25,0,0],c:!1})),i.add(g)};c(-2.9,-1.7,.75),c(2.9,-1.7,-.75);let h=It(-2.35,0,.15,2.3);for(let p=0;p<3;p++)h.add(Me(.02,.025,1.25,s,Math.cos(p*2.1)*.24,.6,Math.sin(p*2.1)*.24,{n:8,r:[Math.sin(p*2.1)*-.38,0,Math.cos(p*2.1)*.38]}));h.add(L(.24,.26,.46,s,0,1.36,0,{b:.02}),Me(.08,.095,.22,B("#26282c",.25,.5),0,1.36,.32,{r:[rt/2,0,0]}),Me(.11,.11,.06,s,-.02,1.6,-.1,{r:[0,0,rt/2]}),Me(.11,.11,.06,s,-.02,1.6,.14,{r:[0,0,rt/2]})),i.add(h);let u=It(2.5,0,-.1,-.7),d=We("plank",1),f=Nt("#23262b",2);for(let p of[-1,1])for(let x of[-1,1])u.add(L(.035,.95,.035,d,p*.26,.45,0,{r:[0,0,p*x*.5]}));u.add(L(.54,.03,.42,f,0,.74,0),L(.54,.24,.02,f,0,1.12,-.2));for(let p of[-1,1])u.add(L(.035,1.25,.035,d,p*.28,.65,-.2));i.add(u),Jn(i,"STUDIO 1",-3.4,2.9,n+.08,1.5,.36,"#c8372d","#ffffff",0,1);for(let p=0;p<4;p++)i.add(Me(.05,.05,9.4,s,0,3.95,-3.4+p*1.4,{r:[0,0,rt/2],n:10}));$n(i,{stand:en(0,0,.1),lamp:en(0,2.8,1.3),w:9})},airport(i,e){let t=Qt(i,{...e,w:12,h:4.2,back:-5,wall:"#e9ecee",floor:"tile",win:null}),n=t.back;$a(i,e,0,2,n+.04,9.6,3.1,"air");let s=Hn(1024,420,(a,o,l)=>{a.fillStyle="#10161c",a.fillRect(0,0,o,l),a.font="700 44px system-ui,sans-serif",[["TIME","TO","GATE"],["10:20","DHAKA","A4"],["10:45","DUBAI","B2"],["11:05","LONDON","A7"],["11:30","TOKYO","C1"]].forEach((c,h)=>{a.fillStyle=h?h%2?"#ffd34d":"#ffe9a8":"#8fb7d6",c.forEach((u,d)=>a.fillText(u,[40,320,820][d],70+h*78))})});i.add(L(2.5,1.08,.1,B("#22262b",.5),0,3.35,-2.3),re(new je(2.36,.96),new Wt({map:s}),0,3.35,-2.245,{c:!1}));for(let a of[-.9,.9])i.add(Me(.015,.015,.5,Zt(),a,4,-2.3,{n:8}));for(let a of[-3.2,3.2])for(let o=0;o<2;o++){let l=It(a,0,-3.3+o*1.5);l.add(L(2.5,.06,.08,Zt(),0,.36,0));for(let c=0;c<4;c++)l.add(L(.56,.06,.5,B("#2d4f6b",.6),-.93+c*.62,.43,0,{b:.025}),L(.56,.5,.06,B("#2d4f6b",.6),-.93+c*.62,.72,-.25,{b:.025}));for(let c of[-1,1])l.add(L(.06,.36,.5,Zt(),c*1,.18,0));i.add(l)}Jn(i,"GATES A  B  C",-3.6,2.95,-1.3,2,.4,"#f2c230","#17181b"),Jn(i,"EXIT",3.8,2.95,-1.3,1.1,.4,"#1f7a46","#ffffff");let r=It(1.25,0,-.25,-.4);r.add(L(.42,.62,.26,B("#c8372d",.45),0,.38,0,{b:.05}),L(.34,.02,.02,B("#222",.5),0,1.02,0));for(let a of[-1,1])r.add(Me(.008,.008,.34,Zt(),a*.15,.85,0,{n:8}),Me(.035,.035,.03,B("#222",.5),a*.15,.035,0,{r:[0,0,rt/2],n:14}));i.add(r),Wi(i,4.15,-3.4,2.6),$n(i,{stand:en(0,0,.3),lamp:en(0,3,.8),w:11})},hotel(i,e){let t=Qt(i,{...e,w:9.4,h:3.5,back:-4,wall:"#d9c6a5",floor:"tile",win:null}),n=t.back,s=B("#c9a24a",.3,.85),r=We("plank",3,1,{color:"#7d5236"});i.add(L(3.8,1.08,.75,r,0,.54,n+1.35),L(4,.06,.9,We("marble",3,1,{rough:.2}),0,1.11,n+1.35),L(3.8,.04,.02,s,0,.25,n+1.735),L(4.2,2.7,.05,r,0,1.6,n+.05)),Jn(i,"GRAND HOTEL",0,2.55,n+.12,2.6,.42,"#3a2417","#f0d48a");for(let o=0;o<8;o++)for(let l=0;l<3;l++)i.add(L(.3,.2,.04,B("#5d3b25",.6),-1.4+o*.4,1.5+l*.25,n+.1),L(.03,.09,.02,s,-1.4+o*.4,1.5+l*.25,n+.13));i.add(re(new Ze(.055,18,10,0,7,0,rt/2),s,.7,1.15,n+1.55),L(.36,.25,.03,B("#1b1d20",.4),-.7,1.3,n+1.3)),$a(i,e,-3.55,1.5,n+.05,1.7,2.4,"hill"),$a(i,e,3.55,1.5,n+.05,1.7,2.4,"hill"),cc(i,-3,-1.3,1.7,"#7b2f38",rt/2-.3),cc(i,3,-1.3,1.7,"#7b2f38",-rt/2+.3);for(let o of[-1,1])i.add(Me(.35,.35,.04,r,o*2.05,.42,-.8),Me(.03,.03,.4,s,o*2.05,.2,-.8,{n:10})),Rn(i,o*4,n+.9,1.8),i.add(Me(.03,.03,.7,s,o*1.5,3.1,-1.4,{n:8}),re(new Tt(.2,.26,.3,28,1,!0),B("#f7e7c9",.9,0,{side:mt,emissive:"#ffb866",emissiveIntensity:1.1}),o*1.5,2.7,-1.4));i.add(L(2.4,.012,4.4,Nt("#7b2f38",7),0,.007,.9));let a=It(1.35,0,-.7,.5);a.add(L(.55,.42,.24,B("#8a5a38",.5),0,.22,0,{b:.03}),L(.5,.3,.2,B("#2b3c55",.5),0,.58,0,{b:.03})),i.add(a),$n(i,{stand:en(0,0,.4),lamp:en(0,2.6,.7),w:9})},haunted(i,e){let t=Qt(i,{...e,w:7,h:3,back:-3.1,wall:"#8d8a7c",floor:"wood",win:-1.6,curtain:"#5c5348"}),n=t.back,s=We("plank",2,1,{color:"#5a4636"});for(let h=0;h<4;h++)i.add(L(1.75,.16,.03,s,-1.6,1.1+h*.33,n+.15+h*.004,{r:[0,0,(h%2?1:-1)*(.05+.05*h)]}));let r=Hn(1024,512,(h,u,d)=>{h.clearRect(0,0,u,d),h.strokeStyle="rgba(38,32,26,.75)";for(let f=0;f<5;f++){let p=u*(.12+f*.2),x=0;h.lineWidth=5-f*.5,h.beginPath(),h.moveTo(p,x);for(let m=0;m<11;m++)p+=Math.sin(m*7.3+f*5)*34,x+=24+12*Math.abs(Math.sin(m*3+f)),h.lineTo(p,x),m%4===2&&(h.moveTo(p,x),h.lineTo(p+50*(f%2?1:-1),x+40),h.moveTo(p,x));h.stroke()}for(let f=0;f<7;f++){let p=h.createRadialGradient(u*(.08+f*.15),d*(.9-.3*(f%3)),4,u*(.08+f*.15),d*(.9-.3*(f%3)),120);p.addColorStop(0,"rgba(45,40,28,.5)"),p.addColorStop(1,"rgba(45,40,28,0)"),h.fillStyle=p,h.fillRect(0,0,u,d)}});i.add(re(new je(6.9,2.9),new Bt({map:r,transparent:!0,roughness:1}),0,1.48,n+.012,{c:!1}));let a=Hn(512,512,(h,u)=>{h.clearRect(0,0,u,u),h.strokeStyle="rgba(235,238,240,.7)",h.lineWidth=2;for(let d=0;d<8;d++){let f=d/7*rt/2;h.beginPath(),h.moveTo(0,0),h.lineTo(Math.cos(f)*500,Math.sin(f)*500),h.stroke()}for(let d=1;d<9;d++){h.beginPath();for(let f=0;f<8;f++){let p=f/7*rt/2,x=d*58;h.lineTo(Math.cos(p)*x,Math.sin(p)*x),f<7&&h.quadraticCurveTo(Math.cos(p+rt/28)*x*.86,Math.sin(p+rt/28)*x*.86,Math.cos(p+rt/14)*x,Math.sin(p+rt/14)*x)}h.stroke()}}),o=new Wt({map:a,transparent:!0,opacity:e.night?.25:.6,side:mt});i.add(re(new je(1.1,1.1),o,-2.9,2.42,n+.05,{c:!1}));{let h=re(new je(1.1,1.1),o,2.9,2.42,n+.05,{c:!1});h.scale.x=-1,i.add(h)}Qh(i,1.9,n+.03,0,"#3e2f25"),_i(i,.35,1.75,n+.04,.7,.9,0),i.children[i.children.length-1].rotation.z=.16,cc(i,.2,n+.75,1.7,"#5d5148");let l=si(i,2.45,-1.1,-.8,s);l.rotation.x=1.45,l.position.y=.22;let c=(h,u,d)=>i.add(Me(.03,.035,.16,B("#e9e2cf",.6),h,u+.08,d,{n:12}),re(new Ze(.018,10,8),Ii(4,2.4,.8),h,u+.19,d,{s:[1,1.9,1],c:!1}));i.add(L(.7,.5,.42,s,-2.7,.25,-1.4)),c(-2.8,.5,-1.4),c(-2.62,.5,-1.36),c(1.35,0,-1.6),$n(i,{stand:en(0,0,.45),lamp:en(-2.7,1.2,-.6),w:7})},forest(i,e){mn.park(i,e);let t=[];for(let n=0;n<14;n++){let s=n%2?1:-1;t.push(lc(i,s*tt(2.9,9),-30+n*2.95,tt(5,8.5)))}for(let n=0;n<9;n++){let s=n%2?1:-1,r=It(s*tt(1.7,4),0,-28+n*4.6);r.add(re(new vs(tt(.18,.42),1),B("#7d8076",.95),0,.12,0,{s:[1.2,.7,1]})),i.add(r),t.push(r)}i.userData.loop=[...i.userData.loop||[],...t]},antarctica(i,e){yi(i,e,e.time);let t=We("sand",40,40,{color:e.night?"#dfe8ff":"#ffffff",rough:.8,bump:2.4});t.map=null,t.color.set("#eef4f8"),i.add(re(new Un(90,48).rotateX(-rt/2),t,0,0,0,{c:!1}));let n=B("#bfe0ee",.22,.05),s=B("#e8f4fa",.5);for(let o=0;o<9;o++){let l=-1.25+o*.31,c=tt(20,34),h=tt(4,9),u=It(Math.sin(l)*c,0,-Math.cos(l)*c,o);u.add(re(new dn(h*.75,h,6,3),o%2?n:s,0,h*.42,0,{s:[1.4,1,1]}),re(new dn(h*.45,h*.6,5),s,h*.7,h*.22,0)),i.add(u)}for(let o=0;o<12;o++)i.add(re(new Ze(tt(.5,1.3),18,10),B("#f4f9fc",.85),(o%2?1:-1)*tt(2.6,8),-.12,tt(-9,1),{s:[1.5,.35,1]}));let r=(o,l,c,h)=>{let u=It(o,0,l,h),d=B("#1d242c",.55),f=B("#f7f8f8",.7),p=B("#f0a02c",.5);u.add(re(new Ze(.2,22,16),d,0,.34,0,{s:[1,1.6,.92]}),re(new Ze(.175,22,16),f,0,.32,.045,{s:[.92,1.5,.9]}),re(new Ze(.125,20,14),d,0,.74,0),re(new dn(.028,.11,10),p,0,.73,.15,{r:[rt/2,0,0]}));for(let x of[-1,1])u.add(re(new Ze(.09,14,10),d,x*.2,.38,0,{s:[.3,1.9,.8],r:[0,0,x*.22]}),L(.1,.03,.15,p,x*.08,.02,.05),re(new Ze(.016,8,6),B("#fff",.2),x*.05,.78,.105));u.scale.setScalar(c),i.add(u)};r(-1.9,-1.6,1,.4),r(-2.45,-2.2,.85,.7),r(2.2,-2.4,1,-.4),r(1.75,-3.3,.7,-.2),r(-3.4,-4.4,1,.3);let a=It(1.35,0,-1.4);a.add(Me(.018,.018,2.3,B("#c8372d",.5),0,1.15,0,{n:10}),L(.62,.36,.012,Nt("#e2572b",2),.32,2.08,0)),i.add(a),$n(i,{out:1,span:0,pace:1,stand:en()})},campus(i,e){mn.park(i,e),i.add(re(new je(26,3.2).rotateX(-rt/2),We("pave",9,1.1),0,.016,-4.6,{c:!1}));let t=It(0,0,-15.5),n=We("brick",7,2.4),s=B("#f3efe6",.6),r=B("#33424f",.15,.3,Us(e));t.add(re(new Mn(22,6.4,4),n,0,3.2,0),L(22.6,.35,4.6,s,0,6.5,0),L(5.6,.5,2.4,s,0,.25,2.9),L(5.8,.5,2.4,s,0,5.5,2.9));let a=new Sn;a.moveTo(-2.95,0),a.lineTo(2.95,0),a.lineTo(0,1.35),t.add(re(new un(a,{depth:2.3,bevelEnabled:!1}),s,0,5.75,1.75));for(let l=0;l<4;l++)t.add(Me(.22,.26,4.8,s,-2.25+l*1.5,2.9,3.6,{n:26}));for(let l=0;l<2;l++)for(let c=0;c<10;c++){let h=(c<5?-1:1)*(3.9+c%5*1.5);t.add(L(.95,1.6,.1,s,h,1.75+l*2.7,2),L(.78,1.42,.12,r,h,1.75+l*2.7,2.01))}t.add(L(1.7,3,.12,B("#5b3a26",.5),0,2,2.02));let o=It(0,7.9,.6);o.add(L(2,2.4,2,n,0,0,0),L(2.3,.2,2.3,s,0,1.25,0),re(new dn(1.5,1.7,4),B("#48565c",.6),0,2.2,0,{r:[0,rt/4,0]}),Me(.6,.6,.06,B("#fffbe9",.5,0,Us(e,"#fff0c0",1)),0,.1,1.03,{r:[rt/2,0,0]}),L(.05,.45,.03,B("#222",.5),0,.28,1.08),L(.32,.05,.03,B("#222",.5),.14,.1,1.08)),t.add(o),i.add(t),Jn(i,"UNIVERSITY",0,5.55,-11.3,4.4,.4,"#f3efe6","#33424f");for(let l of[-1,1]){let c=It(l*1.7,0,-4.2);c.add(Me(.04,.06,2.9,B("#2b2f33",.5,.6),0,1.45,0,{n:12}),re(new Ze(.15,18,12),e.night||e.dusk?Ii(3.4,2.7,1.6):B("#f5f2e8",.3),0,3,0)),i.add(c)}i.userData.loop=[],$n(i,{out:1,span:0,pace:1,stand:en()})},carnival(i,e){yi(i,e,e.time),C_(i,"sand",{color:"#cbb491"});let t=["#d8332a","#f2c230","#2b8fc0","#2f9d5a","#b0489a","#f08a2c"],n=It(-7.5,6.6,-33),s=B("#f4f2ee",.5,.2),r=5;for(let l of[-.45,.45]){n.add(re(new sn(r,.08,8,64),s,0,0,l),re(new sn(r*.5,.05,8,48),s,0,0,l));for(let c=0;c<12;c++)n.add(Me(.035,.035,r*2,s,0,0,l,{n:6,r:[0,0,c*rt/12]}))}for(let l=0;l<12;l++){let c=l*rt/6,h=It(Math.cos(c)*r,Math.sin(c)*r-.45,0);h.add(L(.95,.55,.9,B(t[l%6],.45),0,-.25,0,{b:.1}),Me(.62,.62,.05,B(t[(l+2)%6],.45),0,.62,0,{n:18}));for(let u of[-1,1])h.add(Me(.02,.02,.85,s,u*.38,.2,0,{n:6}));n.add(h)}for(let l of[-1,1])for(let c of[-.8,.8])n.add(Me(.12,.16,7,s,l*1.5,-3.1,c,{n:10,r:[0,0,l*.45]}));i.add(n);let a=[];for(let l=0;l<48;l++){let c=l*rt/24;a.push([-7.5+Math.cos(c)*r,6.6+Math.sin(c)*r,-32.4],[-7.5+Math.cos(c)*r*.5,6.6+Math.sin(c)*r*.5,-32.4])}let o=(l,c,h,u)=>{let d=It(l,0,c),f=16;for(let p=0;p<f;p++){let x=p/f*rt*2,m=B(p%2?"#f7f3ea":u,.8,0,{side:mt});d.add(re(new Tt(.06,2.5,1.7,1,1,!0,x,rt*2/f),m,0,3.15,0),re(new Tt(2.4,2.4,2.3,1,1,!0,x,rt*2/f),m,0,1.15,0))}d.add(Me(.03,.03,1,s,0,4.4,0,{n:8}),L(.5,.28,.02,B(u,.6),.27,4.7,0),L(1.3,1.9,.05,B("#3a2a22",.8),0,.95,2.39)),d.scale.setScalar(h),i.add(d)};o(5.2,-11.5,1.35,"#d8332a"),o(-8.4,-9,1,"#2b8fc0"),[["POPCORN","#d8332a",-2.9],["TICKETS","#2b8fc0",2.9]].forEach(([l,c,h],u)=>{let d=It(h,0,-4.4,u?-.28:.28);d.add(L(2,1.05,.9,B(c,.5),0,.52,0),L(2.1,.06,1.05,s,0,1.08,0));for(let f of[-1,1])d.add(Me(.03,.03,2.4,s,f*.95,1.2,.42,{n:8}),Me(.03,.03,2.4,s,f*.95,1.2,-.42,{n:8}));for(let f=0;f<8;f++)d.add(L(.27,.03,1.35,B(f%2?"#f7f3ea":c,.7),-.95+f*.271,2.5,.05,{r:[.16,0,0],b:.004}));Jn(d,l,0,2.12,.55,1.5,.3,"#fff3cf","#8c2b1d"),i.add(d)});for(let l=0;l<2;l++)for(let c=0;c<26;c++){let h=c/25;a.push([-5+10*h,3.55-.75*Math.sin(h*rt)+l*.3,-3-l*3.4])}for(let l of[-5,5])i.add(Me(.04,.05,3.7,s,l,1.85,-3,{n:8}));R_(i,a,e);for(let l=0;l<7;l++)i.add(re(new Ze(.15,18,14),B(t[l%6],.25),1.75+Math.cos(l*2.4)*.2,2+.12*(l%4),-2.6+Math.sin(l*2.4)*.2,{s:[1,1.2,1]}),Me(.003,.003,1.4,B("#ddd",.6),1.75+Math.cos(l*2.4)*.1,1.25,-2.6,{n:4}));$n(i,{out:1,span:0,pace:1,stand:en(),lights:1})},lighthouse(i,e){mn.beach(i,e);for(let c of[...i.children])c.isGroup&&i.remove(c);let t=B("#6d6a62",.95),n=re(new Ze(6.2,40,18),We("grass",8,8,{rough:.95}),-8,-4,-36,{s:[1.5,1,.9]});i.add(n);for(let c=0;c<16;c++)i.add(re(new vs(tt(.4,1),1),t,c<9?-15+c*1.7:3+(c-9)*1.3,tt(-.2,.2),c<9?-30.5:tt(-10,-8.5),{r:[c,c*2,0],s:[1.3,.75,1]}));let s=It(-8.2,1.9,-36),r=B("#f6f4ee",.6),a=B("#c8372d",.55),o=c=>1.25-.055*c;for(let c=0;c<6;c++)s.add(re(new Tt(o(c*1.45+1.45),o(c*1.45),1.45,36),c%2?a:r,0,c*1.45+.72,0));s.add(Me(1.15,1.05,.18,B("#2a2d30",.5,.4),0,8.8,0),Me(.6,.6,1.1,new Bt({color:"#ffe9a8",roughness:.2,...e.night||e.dusk?{emissive:"#ffd36b",emissiveIntensity:3.4}:{}}),0,9.4,0),re(new dn(.85,.8,30),a,0,10.35,0),re(new sn(1.08,.025,8,40).rotateX(rt/2),B("#2a2d30",.5,.4),0,9.35,0));for(let c=0;c<14;c++)s.add(Me(.018,.018,.5,B("#2a2d30",.5,.4),Math.cos(c*.449)*1.08,9.1,Math.sin(c*.449)*1.08,{n:6}));if(s.add(L(.8,1.6,.1,B("#2f4b5c",.5),-.2,.8,1.24),L(.3,.5,.08,B("#33424f",.2,.3,Us(e)),0,4.2,1.06),L(.3,.5,.08,B("#33424f",.2,.3,Us(e)),0,6.6,.94)),e.night||e.dusk){let c=new Wt({color:"#ffe7ad",transparent:!0,opacity:e.night?.13:.07,side:mt,depthWrite:!1,blending:Da});s.add(re(new dn(2.6,26,28,1,!0),c,-13.2,9.4,1,{r:[0,0,-rt/2],c:!1,v:!1}))}let l=It(-4.6,1.2,-35);l.add(L(2.6,1.7,2.2,r,0,.85,0),re(new dn(2.1,1.1,4),a,0,2.2,0,{r:[0,rt/4,0]}),L(.5,.6,.06,B("#33424f",.2,.3,Us(e)),-.5,1,1.12)),i.add(s,l),$n(i,{out:1,span:0,pace:1,stand:en()})},cabin(i,e){mn.park(i,e);for(let l=0;l<16;l++){let c=l%2?1:-1;lc(i,c*tt(4.6,11),-19+l*1.25,tt(6,10))}for(let l=0;l<5;l++)lc(i,-6+l*3,-17-l%2*2,tt(8,11));let t=It(1.6,0,-7.6,-.12),n=We("bark",1,5,{color:"#d9a273",bump:2}),s=B("#4d3a30",.9);for(let l=0;l<9;l++){let c=.15+l*.27;t.add(Me(.14,.14,5.2,n,0,c,1.7,{r:[0,0,rt/2],n:12}),Me(.14,.14,5.2,n,0,c,-1.7,{r:[0,0,rt/2],n:12}));for(let h of[-1,1])t.add(Me(.14,.14,3.7,n,h*2.5,c+.13,0,{r:[rt/2,0,0],n:12}))}let r=new Sn;r.moveTo(-1.8,0),r.lineTo(1.8,0),r.lineTo(0,1.5);for(let l of[-1,1])t.add(re(new un(r,{depth:.12,bevelEnabled:!1}),We("plank",1,1,{color:"#a87a52"}),l*2.45,2.5,0,{r:[0,rt/2,0]}));for(let l of[-1,1])t.add(L(6,.14,2.75,s,0,3.22,l*1.13,{r:[l*.69,0,0]}));t.add(L(1,1.95,.1,B("#5b3a26",.6),-.9,1,1.86),re(new Ze(.04,10,8),B("#c9a24a",.3,.8),-.55,1,1.94),L(1.2,1,.08,B("#efe4cf",.5),1.05,1.45,1.83),L(1.02,.84,.1,B("#38444a",.2,.2,Us(e,"#ffb24d",2.2)),1.05,1.45,1.85),L(.05,.9,.12,B("#efe4cf",.5),1.05,1.45,1.86),L(1.05,.05,.12,B("#efe4cf",.5),1.05,1.45,1.86),L(5.4,.14,1.7,We("plank",4,1,{color:"#a87a52"}),0,.07,2.65),L(.6,1.9,.6,We("brick",1,2),1.7,4,-.4));for(let l of[-2.5,2.5])t.add(Me(.08,.09,2.5,n,l,1.3,3.35,{n:10}));t.add(L(5.7,.09,1.95,s,0,2.62,2.75,{r:[.16,0,0]}));let a=re(new Ze(.09,14,10),e.night||e.dusk?Ii(4,2.6,1.1):B("#f5e8c8",.3),-.1,1.95,1.98);t.add(a),i.add(t);let o=It(-1.95,0,-2.6);for(let l=0;l<9;l++)o.add(re(new vs(.13,0),B("#77756c",.95),Math.cos(l*.7)*.45,.06,Math.sin(l*.7)*.45));for(let l=0;l<4;l++)o.add(Me(.045,.045,.7,n,0,.16,0,{n:8,r:[1.2,l*1.57,0]}));if(e.night||e.dusk)for(let l=0;l<5;l++)o.add(re(new dn(.13-.015*l,.5+.1*(l%2),9),Ii(4,1.5+.3*l,.35),Math.cos(l*1.3)*.1,.4,Math.sin(l*1.3)*.1,{c:!1}));i.add(o),i.userData.loop=[],$n(i,{out:1,span:0,pace:1,stand:en(),lights:1})},lakehouse(i,e){yi(i,e,e.time);{let c=new _e;c.userData={},mn.park(c,e);for(let h of c.children)h.userData.follow&&h.material?.isMeshBasicMaterial&&i.add(h.clone())}Hf(i,e,-.45,1);let t=We("plank",5,5,{color:"#c39a6b"}),n=B("#f3efe6",.55);i.add(L(9.5,.16,7.4,t,0,-.08,1.2));for(let c=0;c<8;c++)i.add(Me(.05,.05,.95,n,-4.4+c*1.257,.47,-2.4,{n:10}));i.add(L(8.9,.06,.1,n,0,.97,-2.4),L(8.9,.04,.05,n,0,.55,-2.4)),((c,h,u,d)=>{let f=It(c,-.35,h,d);f.add(re(new Mn(5,2.6,3.4),We("plank",3,3,{color:"#8d6847"}),0,1.7,0));let p=new Sn;p.moveTo(-2.1,0),p.lineTo(2.1,0),p.lineTo(0,1.6),f.add(re(new un(p,{depth:5.4,bevelEnabled:!1}),B("#3f4a50",.8),-2.7,2.95,0,{r:[0,rt/2,0]}));for(let x=0;x<4;x++)f.add(L(.95,1.7,.08,n,-1.8+x*1.2,1.7,1.7),L(.8,1.54,.1,B("#3c5060",.12,.4,Us(e)),-1.8+x*1.2,1.7,1.72));f.add(L(6.4,.14,1.7,t,0,.32,2.4));for(let x=0;x<4;x++)f.add(Me(.09,.09,1.3,B("#5b4532",.8),-2.7+x*1.8,-.3,2.9,{n:8}));f.scale.setScalar(u),i.add(f)})(6.4,-14,1.15,-.35);let r=re(new Ze(9,36,14),We("grass",10,10,{rough:.95}),8.5,-8.05,-19,{s:[1.5,1,.8]});i.add(r);for(let c=0;c<7;c++){let h=lc(i,4.4+c*1.75,-19-c%2*1.6,tt(5,7.5));h.position.y=.25}let a=It(-2.8,0,-.9,.5);a.add(L(.62,.05,.6,t,0,.38,.05,{r:[.16,0,0]}),L(.62,.85,.05,t,0,.78,-.3,{r:[-.32,0,0]}));for(let c of[-1,1])a.add(L(.09,.04,.75,t,c*.36,.6,.02),L(.05,.6,.05,t,c*.36,.3,.32),L(.05,.6,.05,t,c*.36,.3,-.25));i.add(a);let o=It(2.9,0,-2);o.add(Me(.09,.09,.24,B("#2a2d30",.5,.5),0,.14,0,{n:12}),re(new Ze(.075,14,10),e.night||e.dusk?Ii(4,2.6,1.1):B("#f5e8c8",.3),0,.16,.045)),i.add(o);let l=It(-5,-.42,-8,.9);l.add(re(new Ze(1,24,10,0,rt*2,rt/2,rt/2),B("#b0432f",.5,0,{side:mt}),0,.4,0,{s:[1.7,.45,.6]})),i.add(l),$n(i,{out:1,span:0,pace:1,stand:en()})},boat(i,e){yi(i,e,e.time);{let d=new _e;d.userData={},mn.park(d,e);for(let f of d.children)f.userData.follow&&f.material?.isMeshBasicMaterial&&i.add(f.clone())}Hf(i,e,-.75,1);let t=We("plank",3,5,{color:"#c9a06e"}),n=B("#f6f4ee",.4),s=B("#1f4f80",.45),r=7.6,a=new Sn;a.moveTo(-1.55,-2.6),a.lineTo(1.55,-2.6),a.lineTo(1.55,2),a.quadraticCurveTo(1.5,4,0,5.2),a.quadraticCurveTo(-1.5,4,-1.55,2),a.closePath();let o=new un(a,{depth:.1,bevelEnabled:!1}).rotateX(-rt/2);{let d=o.attributes.uv;for(let f=0;f<d.count;f++)d.setXY(f,d.getX(f)*.3,d.getY(f)*.3)}i.add(re(o,t,0,-.1,0));let l=new un(a,{depth:.75,bevelEnabled:!1}).rotateX(-rt/2);i.add(re(l,s,0,-.88,0,{s:[1.06,1,1.03]}),re(new un(a,{depth:.12,bevelEnabled:!1}).rotateX(-rt/2),n,0,-.2,0,{s:[1.09,1,1.045]}));let c=a.getSpacedPoints(26).filter(d=>d.y>-2.4);for(let d of c)i.add(Me(.018,.018,.7,Zt(),d.x*.96,.35,-d.y*.98,{n:8}));let h=new ts(a.getSpacedPoints(60).filter(d=>d.y>-2.45).map(d=>en(d.x*.96,.7,-d.y*.98)));i.add(re(new Ts(h,80,.022,8),Zt())),i.add(L(.5,.42,.46,n,-1.05,.21,-1.2,{b:.05}),L(.48,.08,.44,Nt("#d9734e",2),-1.05,.45,-1.2,{b:.03}));let u=re(new sn(.26,.07,12,32),B("#e2572b",.5),1.42,.38,-1.3,{r:[0,rt/2,0]});i.add(u);for(let d=0;d<4;d++)i.add(re(new sn(.26,.073,12,8,.4),n,1.42,.38,-1.3,{r:[d*rt/2,rt/2,0]}));i.add(Me(.02,.02,2.2,n,0,1.1,-4.1,{n:10}),L(.55,.32,.012,Nt("#c8372d",2),.29,2,-4.1),re(new Ze(.07,12,8),e.night||e.dusk?Ii(4,2.8,1.3):B("#fff",.3),0,2.25,-4.1)),$n(i,{out:1,span:0,pace:1,stand:en(0,0,.1)})}});var hc=class{constructor(){this.rules={A:["[A] =aa"," [ARE] =aa RR"," [AR]O=aa RR","[AR]#=E RR"," ^[AS]#=E SS","[A]WA=aa","[AW]=aa"," :[ANY]=E nn I","[A]^+#=E","#:[ALLY]=aa nn I"," [AL]#=aa nn","[AGAIN]=aa kk E nn","#:[AG]E=I kk","[A]^+:#=aa",":[A]^+ =E","[A]^%=E"," [ARR]=aa RR","[ARR]=aa RR"," :[AR] =aa RR","[AR] =E","[AR]=aa RR","[AIR]=E RR","[AI]=E","[AY]=E","[AU]=aa","#:[AL] =aa nn","#:[ALS] =aa nn SS","[ALK]=aa kk","[AL]^=aa nn"," :[ABLE]=E PP aa nn","[ABLE]=aa PP aa nn","[ANG]+=E nn kk","[A]=aa"],B:[" [BE]^#=PP I","[BEING]=PP I I nn"," [BOTH] =PP O TH"," [BUS]#=PP I SS","[BUIL]=PP I nn","[B]=PP"],C:[" [CH]^=kk","^E[CH]=kk","[CH]=CH"," S[CI]#=SS aa","[CI]A=SS","[CI]O=SS","[CI]EN=SS","[C]+=SS","[CK]=kk","[COM]%=kk aa PP","[C]=kk"],D:["#:[DED] =DD I DD",".E[D] =DD","#^:E[D] =DD"," [DE]^#=DD I"," [DO] =DD U"," [DOES]=DD aa SS"," [DOING]=DD U I nn"," [DOW]=DD aa","[DU]A=kk U","[D]=DD"],E:["#:[E] =","'^:[E] ="," :[E] =I","#[ED] =DD","#:[E]D =","[EV]ER=E FF","[E]^%=I","[ERI]#=I RR I","[ERI]=E RR I","#:[ER]#=E","[ER]#=E RR","[ER]=E"," [EVEN]=I FF E nn","#:[E]W=","@[EW]=U","[EW]=I U","[E]O=I","#:&[ES] =I SS","#:[E]S =","#:[ELY] =nn I","#:[EMENT]=PP E nn DD","[EFUL]=FF U nn","[EE]=I","[EARN]=E nn"," [EAR]^=E","[EAD]=E DD","#:[EA] =I aa","[EA]SU=E","[EA]=I","[EIGH]=E","[EI]=I"," [EYE]=aa","[EY]=I","[EU]=I U","[E]=E"],F:["[FUL]=FF U nn","[F]=FF"],G:["[GIV]=kk I FF"," [G]I^=kk","[GE]T=kk E","SU[GGES]=kk kk E SS","[GG]=kk"," B#[G]=kk","[G]+=kk","[GREAT]=kk RR E DD","#[GH]=","[G]=kk"],H:[" [HAV]=I aa FF"," [HERE]=I I RR"," [HOUR]=aa EE","[HOW]=I aa","[H]#=I","[H]="],I:[" [IN]=I nn"," [I] =aa","[IN]D=aa nn","[IER]=I E","#:R[IED] =I DD","[IED] =aa DD","[IEN]=I E nn","[IE]T=aa E"," :[I]%=aa","[I]%=I","[IE]=I","[I]^+:#=I","[IR]#=aa RR","[IZ]%=aa SS","[IS]%=aa SS","[I]D%=aa","+^[I]^+=I","[I]T%=aa","#^:[I]^+=I","[I]^+=aa","[IR]=E","[IGH]=aa","[ILD]=aa nn DD","[IGN] =aa nn","[IGN]^=aa nn","[IGN]%=aa nn","[IQUE]=I kk","[I]=I"],J:["[J]=kk"],K:[" [K]N=","[K]=kk"],L:["[LO]C#=nn O","L[L]=","#^:[L]%=aa nn","[LEAD]=nn I DD","[L]=nn"],M:["[MOV]=PP U FF","[M]=PP"],N:["E[NG]+=nn kk","[NG]R=nn kk","[NG]#=nn kk","[NGL]%=nn kk aa nn","[NG]=nn","[NK]=nn kk"," [NOW] =nn aa","[N]=nn"],O:["[OF] =aa FF","[OROUGH]=E O","#:[OR] =E","#:[ORS] =E SS","[OR]=aa RR"," [ONE]=FF aa nn","[OW]=O"," [OVER]=O FF E","[OV]=aa FF","[O]^%=O","[O]^EN=O","[O]^I#=O","[OL]D=O nn","[OUGHT]=aa DD","[OUGH]=aa FF"," [OU]=aa","H[OU]S#=aa","[OUS]=aa SS","[OUR]=aa RR","[OULD]=U DD","^[OU]^L=aa","[OUP]=U OO","[OU]=aa","[OY]=O","[OING]=O I nn","[OI]=O","[OOR]=aa RR","[OOK]=U kk","[OOD]=U DD","[OO]=U","[O]E=O","[O] =O","[OA]=O"," [ONLY]=O nn nn I"," [ONCE]=FF aa nn SS","[ON'T]=O nn DD","C[O]N=aa","[O]NG=aa"," ^:[O]N=aa","I[ON]=aa nn","#:[ON] =aa nn","#^[ON]=aa nn","[O]ST =O","[OF]^=aa FF","[OTHER]=aa TH E","[OSS] =aa SS","#^:[OM]=aa PP","[O]=aa"],P:["[PH]=FF","[PEOP]=PP I PP","[POW]=PP aa","[PUT] =PP U DD","[P]=PP"],Q:["[QUAR]=kk FF aa RR","[QU]=kk FF","[Q]=kk"],R:[" [RE]^#=RR I","[R]=RR"],S:["[SH]=SS","#[SION]=SS aa nn","[SOME]=SS aa PP","#[SUR]#=SS E","[SUR]#=SS E","#[SU]#=SS U","#[SSU]#=SS U","#[SED] =SS DD","#[S]#=SS","[SAID]=SS E DD","^[SION]=SS aa nn","[S]S=",".[S] =SS","#:.E[S] =SS","#^:##[S] =SS","#^:#[S] =SS","U[S] =SS"," :#[S] =SS"," [SCH]=SS kk","[S]C+=","#[SM]=SS PP","#[SN]'=SS aa nn","[S]=SS"],T:[" [THE] =TH aa","[TO] =DD U","[THAT] =TH aa DD"," [THIS] =TH I SS"," [THEY]=TH E"," [THERE]=TH E RR","[THER]=TH E","[THEIR]=TH E RR"," [THAN] =TH aa nn"," [THEM] =TH E PP","[THESE] =TH I SS"," [THEN]=TH E nn","[THROUGH]=TH RR U","[THOSE]=TH O SS","[THOUGH] =TH O"," [THUS]=TH aa SS","[TH]=TH","#:[TED] =DD I DD","S[TI]#N=CH","[TI]O=SS","[TI]A=SS","[TIEN]=SS aa nn","[TUR]#=CH E","[TU]A=CH U"," [TWO]=DD U","[T]=DD"],U:[" [UN]I=I U nn"," [UN]=aa nn"," [UPON]=aa PP aa nn","@[UR]#=U RR","[UR]#=I U RR","[UR]=E","[U]^ =aa","[U]^^=aa","[UY]=aa"," G[U]#=","G[U]%=","G[U]#=FF","#N[U]=I U","@[U]=I","[U]=I U"],V:["[VIEW]=FF I U","[V]=FF"],W:[" [WERE]=FF E","[WA]S=FF aa","[WA]T=FF aa","[WHERE]=FF E RR","[WHAT]=FF aa DD","[WHOL]=I O nn","[WHO]=I U","[WH]=FF","[WAR]=FF aa RR","[WOR]^=FF E","[WR]=RR","[W]=FF"],X:[" [X]=SS","[X]=kk SS"],Y:["[YOUNG]=I aa nn"," [YOU]=I U"," [YES]=I E SS"," [Y]=I","#^:[Y] =I","#^:[Y]I=I"," :[Y] =aa"," :[Y]#=aa"," :[Y]^+:#=I"," :[Y]^#=I","[Y]=I"],Z:["[Z]=SS"]};let e={"#":"[AEIOUY]+",".":"[BDVGJLMNRWZ]","%":"(?:ER|E|ES|ED|ING|ELY)","&":"(?:[SCGZXJ]|CH|SH)","@":"(?:[TSRDLZNJ]|TH|CH|SH)","^":"[BCDFGHJKLMNPQRSTVWXZ]","+":"[EIY]",":":"[BCDFGHJKLMNPQRSTVWXZ]*"," ":"\\b"};Object.keys(this.rules).forEach(t=>{this.rules[t]=this.rules[t].map(n=>{let s=n.indexOf("["),r=n.indexOf("]"),a=n.indexOf("="),o=n.substring(0,s),l=n.substring(s+1,r),c=n.substring(r+1,a),h=n.substring(a+1),u={regex:"",move:0,visemes:[]},d="";d+=[...o].map(p=>e[p]||p).join("");let f=[...l];return f[0]=f[0].toLowerCase(),d+=f.join(""),u.move=f.length,d+=[...c].map(p=>e[p]||p).join(""),u.regex=new RegExp(d),h.length&&h.split(" ").forEach(p=>{u.visemes.push(p)}),u})}),this.visemeDurations={aa:.95,E:.9,I:.92,O:.96,U:.95,PP:1.08,SS:1.23,TH:1,DD:1.05,FF:1,kk:1.21,nn:.88,RR:.88,DD:1.05,sil:1},this.specialDurations={" ":1,",":3,"-":.5,"'":.5},this.digits=["oh","one","two","three","four","five","six","seven","eight","nine"],this.ones=["","one","two","three","four","five","six","seven","eight","nine"],this.tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"],this.teens=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],this.decades={20:"twenties",30:"thirties",40:"forties",50:"fifties",60:"sixties",70:"seventies",80:"eighties",90:"nineties"},this.ordinals={1:"first",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"eighth",9:"ninth",10:"tenth",11:"eleventh",12:"twelfth",13:"thirteenth",14:"fourteenth",15:"fifteenth",16:"sixteenth",17:"seventeeth",18:"eighteenth",19:"nineteenth",20:"twentieth",30:"thirtieth",40:"fortieth",50:"fiftieth",60:"sixtieth",70:"seventieth",80:"eightieth",90:"ninetieth"},this.symbols={"%":"percent","\u20AC":"euros","&":"and","+":"plus",$:"dollars"},this.symbolsReg=/[%€&\+\$]/g}convert_digit_by_digit(e){e=String(e).split("");let t="";for(let n=0;n<e.length;n++)t+=this.digits[e[n]]+" ";return t=t.substring(0,t.length-1),t}convert_sets_of_two(e){let t=String(e).substring(0,2),n=String(e).substring(2,4),s=this.convert_tens(t);return s+=" "+this.convert_tens(n),s}convert_millions(e){return e>=1e6?this.convert_millions(Math.floor(e/1e6))+" million "+this.convert_thousands(e%1e6):this.convert_thousands(e)}convert_thousands(e){return e>=1e3?this.convert_hundreds(Math.floor(e/1e3))+" thousand "+this.convert_hundreds(e%1e3):this.convert_hundreds(e)}convert_hundreds(e){return e>99?this.ones[Math.floor(e/100)]+" hundred "+this.convert_tens(e%100):this.convert_tens(e)}convert_tens(e){return e<10?(Number(e)!=0&&e.toString().startsWith("0")?"oh ":"")+this.ones[Number(e)]:e>=10&&e<20?this.teens[e-10]:(this.tens[Math.floor(e/10)]+" "+this.ones[e%10]).trim()}convertNumberToWords(e,t=!1){let n=parseFloat(e);if(e=="0")return"zero";if(e<0)return" minus "+this.convertNumberToWords(Math.abs(e).toString(),t).trim();if(n&&!Number.isInteger(n)){let s=n.toString().split(".");return this.convertNumberToWords(s[0],t).trim()+" point "+this.convert_digit_by_digit(s[1]).trim()}else return e.toString().startsWith("0")?this.convert_digit_by_digit(e).trim():!t&&(e<1e3&&e>99&&e%100!==0||e>1e4&&e<1e6)?this.convert_digit_by_digit(e).trim():!t&&(e>1e3&&e<2e3||e>2009&&e<3e3)?e%100!=0?this.convert_sets_of_two(e).trim():this.convert_tens(e.toString().substring(0,2)).trim()+" hundred":this.convert_millions(e).trim()}convertDecade(e){let t=parseInt(e),n=!isNaN(t)&&e.length===2,s=!isNaN(t)&&e.length>2&&t>0&&t<=3e3,r=s&&t%1e3===0?Math.floor(t/1e3):null,a=s&&!r?Math.floor(t/100):null,o=n||s?Math.floor(t%100/10)*10:null,l=[];return r?l.push(this.convertNumberToWords(r).trim(),"thousands"):(a&&l.push(this.convertNumberToWords(a).trim()),o?l.push(this.decades[o]||this.convertNumberToWords(o).trim()+"s"):a?l.push("hundreds"):l.push(e)),l.join(" ")}convertOrdinal(e){if(this.ordinals.hasOwnProperty(e))return this.ordinals[e];let t=Math.floor(e/100),n=Math.floor(e%100/10)*10,s=e%10,r=[];return t&&(r.push(this.convertNumberToWords(t).trim()),n||s?r.push("hundred"):r.push("hundredth")),n&&(s?r.push(this.convertNumberToWords(n).trim()):r.push(this.ordinals[n])),s&&r.push(this.ordinals[s]),r.join(" ")}preProcessText(e){let t=e.replace('/[#_*":;]/g',"");return t=t.replace(this.symbolsReg,n=>" "+this.symbols[n]+" "),/\d/.test(t)&&(t=t.replace(/\b(\d{2,4})[''']?\s?[sS](?=\s|[.,!?;:]|$)/g,(n,s)=>{let r=this.convertDecade(s);return r===s?n:r}),t=t.replace(/\b(\d+)\s*(st|nd|rd|th)(?=\s|[.,!?;:]|$)/gi,(n,s)=>this.convertOrdinal(Number(s))),t=t.replace(/\b(\w*?)(\d+)([A-Za-z]+)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s}${o} ${a}`}).replace(/\b([A-Za-z]+)(\d+)(\w*?)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s} ${o}${a}`}),t=t.replace(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g,(n,s)=>{let r=n,a=!1;return/,/.test(r)&&(r=r.replace(/,/g,""),a=!0),s&&(a=!0),this.convertNumberToWords(r,a)})),t=t.replace(/(\D)\1\1+/g,"$1$1").replaceAll("  "," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC").trim(),t}wordsToVisemes(e){let t={words:e.toUpperCase(),visemes:[],times:[],durations:[],i:0},n=0,s=[...t.words];for(;t.i<s.length;){let r=s[t.i],a=this.rules[r];if(a)for(let o=0;o<a.length;o++){let l=a[o];if((t.words.substring(0,t.i)+r.toLowerCase()+t.words.substring(t.i+1)).match(l.regex)){l.visemes.forEach(u=>{if(t.visemes.length&&t.visemes[t.visemes.length-1]===u){let d=.7*(this.visemeDurations[u]||1);t.durations[t.durations.length-1]+=d,n+=d}else{let d=this.visemeDurations[u]||1;t.visemes.push(u),t.times.push(n),t.durations.push(d),n+=d}}),t.i+=l.move;break}}else t.i++,n+=this.specialDurations[r]||0}return t}};var fc=["Hips","LowerBack","Spine","Spine1","Neck","Neck1","Head",...["L","R"].flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase"].map(e=>i+e))],Kn=Object.fromEntries(fc.map((i,e)=>[i,e])),Bn=()=>new hn,tn=(i=0,e=0,t=0)=>new U(i,e,t),I_=i=>{let e=i.endsWith(".L")?"L":i.endsWith(".R")?"R":"",t=e?i.slice(0,-2):i;return{root:"Hips",spine05:"LowerBack",spine04:"LowerBack",spine03:"Spine",spine02:"Spine1",spine01:"Spine1",neck01:"Neck",neck02:"Neck1",head:"Head",clav:e+"Shoulder",uparm:e+"Arm",lowerarm01:e+"ForeArm",lowerarm02:e+"ForeArm",hand:e+"Hand",thigh:e+"UpLeg",shin:e+"Leg",foot:e+"Foot",toe:e+"ToeBase"}[t]},dc=class{constructor(e,t,n){this.n=e,this.q=t,this.p=n,this.len=(e-1)/30}at(e,t,n){let s=n?(e%this.len+this.len)%this.len*30:Math.min(Math.max(e,0),this.len)*30,r=Math.min(this.n-2,Math.floor(s)),a=s-r,o=fc.length,l=this.q;for(let h=0;h<o;h++){let u=(r*o+h)*4,d=u+o*4,f=l[u]*l[d]+l[u+1]*l[d+1]+l[u+2]*l[d+2]+l[u+3]*l[d+3],p=f<0?-1:1,x=l[u]+(p*l[d]-l[u])*a,m=l[u+1]+(p*l[d+1]-l[u+1])*a,g=l[u+2]+(p*l[d+2]-l[u+2])*a,v=l[u+3]+(p*l[d+3]-l[u+3])*a,y=1/Math.hypot(x,m,g,v);t.q[h].set(x*y,m*y,g*y,v*y)}let c=r*3;return t.p.set(this.p[c]+(this.p[c+3]-this.p[c])*a,this.p[c+1]+(this.p[c+4]-this.p[c+1])*a,this.p[c+2]+(this.p[c+5]-this.p[c+2])*a),t}},Lr=()=>({q:fc.map(Bn),p:tn(0,1,0)}),pc=(i,e,t,n=i)=>{for(let s=0;s<fc.length;s++)n.q[s].copy(i.q[s]).slerp(e.q[s],t);return n.p.copy(i.p).lerp(e.p,t),n},ed=i=>new Le(i),uc=class{constructor(e,t,n,s={}){let r=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),o=4+r;this.h=a,this.rig=t,this.J=a.J.map(c=>tn(...c)),this.B=t.bones,this.ix=Object.fromEntries(t.bones.map((c,h)=>[c,h])),this.par=t.par,this.H=a.H,this.hip=this.J[this.ix["thigh.L"]].y,this.bones=this.B.map((c,h)=>{let u=new pr;return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.name=c,u}),this.sk=new fa(this.bones,this.J.map(c=>new ct().makeTranslation(-c.x,-c.y,-c.z))),this.map=this.B.map(c=>{let h=I_(c);return h==null?-1:Kn[h]}),this.C=this.B.map((c,h)=>{let u=c.endsWith(".L")?1:-1,d=c.slice(0,-2),f=(g,v)=>this.J[this.ix[v]].clone().sub(this.J[this.ix[g]]).normalize(),p=c.slice(-2),x=null,m=null;return d==="uparm"?(x=f(c,"lowerarm01"+p),m=tn(u,0,0)):/^(lowerarm|hand)/.test(d)?(x=f("lowerarm01"+p,"hand"+p),m=tn(u,0,0)):d==="thigh"?(x=f(c,"shin"+p),m=tn(0,-1,0)):d==="shin"&&(x=f(c,"foot"+p),m=tn(0,-1,0)),x?Bn().setFromUnitVectors(x,m):Bn()}),this.wr=this.B.map(Bn),this.wp=this.B.map(()=>tn()),this.group=new _e,this.m={},this.mats={};let l=t.morph;for(let c of a.parts){let h=new $t,u=c.nv,d=new Uint16Array(e,o+c.p,u*3),f=new Float32Array(u*3);for(let _=0;_<u*3;_++)f[_]=c.lo[_%3]+d[_]/65535*c.ex;h.setAttribute("position",new nn(f,3));let p=new Int8Array(e,o+c.n,u*4),x=new Int8Array(u*3);for(let _=0;_<u;_++)x[_*3]=p[_*4],x[_*3+1]=p[_*4+1],x[_*3+2]=p[_*4+2];h.setAttribute("normal",new nn(x,3,!0));let m=new Int16Array(e,o+c.uv,u*2),g=new Float32Array(u*2);for(let _=0;_<u*2;_++)g[_]=m[_]/16384;h.setAttribute("uv",new nn(g,2)),h.setIndex(new nn(new Uint16Array(e,o+c.i,c.ni),1)),h.setAttribute("skinIndex",new nn(new Uint8Array(e,o+c.bi,u*4),4)),h.setAttribute("skinWeight",new nn(new Uint8Array(e,o+c.bw,u*4),4,!0)),c.m.some(Boolean)&&(h.morphTargetsRelative=!0,h.morphAttributes.position=c.m.map(_=>{let T=new Float32Array(u*3);if(_){let S=new Uint16Array(e,o+_[1],_[0]),M=new Int16Array(e,o+_[2],_[0]*3);for(let b=0;b<_[0];b++)for(let P=0;P<3;P++)T[S[b]*3+P]=M[b*3+P]/32767*.04}return new nn(T,3)}));let v=this.mat(c,n,s),y=new ua(h,v);y.bindMode="detached",y.bind(this.sk,new ct),y.frustumCulled=!1,y.castShadow=!/eye|teeth|lash/.test(c.mat.k),y.receiveShadow=!0,y.name=c.name,c.mat.k==="hair"&&(y.renderOrder=2),c.mat.k==="lash"&&(y.renderOrder=3),this.group.add(y),(this.meshes??=[]).push(y)}this.sway={value:tn()},this.face=new Float32Array(l.length),this.fi=Object.fromEntries(l.map((c,h)=>[c,h])),this.grip={L:.25,R:.25},this.gy=null,this.sv=tn(),this.sp=tn()}mat(e,t,n){let s=e.mat.k,r=t(e.mat.map,!0),a=e.mat.nrm&&t(e.mat.nrm,!1),o;s==="skin"?o=new xi({map:r,roughness:.52,sheen:n.dark?.06:.3,sheenRoughness:.5,sheenColor:ed("#ff8a66"),specularIntensity:.55}):s==="eye"?o=new xi({map:r,roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!0,alphaTest:.05}):s==="hair"?o=new xi({map:r,roughness:.46,sheen:.5,sheenColor:ed("#8a6a50"),side:mt,alphaTest:.32,alphaToCoverage:!0}):s==="lash"?o=new Bt({map:r,roughness:.8,transparent:!0,depthWrite:!1,side:mt,polygonOffset:!0,polygonOffsetFactor:-1}):s==="teeth"?o=new Bt({map:r,roughness:.25}):o=new Bt({map:r,normalMap:a||null,normalScale:new le(1.1,1.1),roughness:s==="shoe"?.55:.86,side:mt,alphaTest:e.mat.a?.4:0});let l=s==="hair"?n.hair:s==="skin"?n.skin:s==="cloth"?n.cloth:null;return this.mats[s]=o,o.onBeforeCompile=c=>{if(c.uniforms.uSway=this.sway,(s==="hair"||s==="cloth")&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSway;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{float d=${s==="hair"?`smoothstep(${(this.J[this.ix.head].y+.1).toFixed(3)},${(this.J[this.ix.head].y-.25).toFixed(3)},position.y)`:`smoothstep(${(this.hip*1.02).toFixed(3)},${(this.hip*.5).toFixed(3)},position.y)*.35`};transformed+=uSway*d*(.8+.4*sin(position.x*40.+position.z*30.));}`)),l){let h=ed(l);c.uniforms.uTint={value:h},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint;`).replace("#include <map_fragment>",s==="skin"?`#include <map_fragment>
diffuseColor.rgb*=uTint;float lu=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*vec3(2.5,1.62,1.12),smoothstep(.22,.05,lu)*.85);`:s==="hair"?`#include <map_fragment>
diffuseColor.rgb=uTint*(.35+1.5*dot(diffuseColor.rgb,vec3(.33)));`:`#include <map_fragment>
{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));float s=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));if(vMapUv.y>-9.)diffuseColor.rgb=mix(diffuseColor.rgb,uTint*(.25+1.6*l),clamp(s*5.+.2,0.,1.)*TOPM);}`.replace("TOPM","max(step(uHip,vRest),max(step(.59,vMapUv.y),step(.755,vMapUv.x)))"))}s==="cloth"&&l&&(c.uniforms.uHip={value:n.dress?0:this.hip*1.12},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vRest;uniform float uHip;`)),s==="skin"&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`{/* light that travels a little way under the skin */float nl=dot(normal,normalize(vViewPosition));outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.018)*(1.-nl)*(reflectedLight.directDiffuse.r+.25)*smoothstep(.02,.3,diffuseColor.g);}
#include <opaque_fragment>`))},o.customProgramCacheKey=()=>s+(l?1:0)+(n.dress?1:0)+this.hip.toFixed(2),o}pose(e,t,n,s={}){let r=this._r??=Bn(),a=this.wr,o=this.wp,l=this.ix,c=e.p;r.setFromAxisAngle(tn(0,1,0),n);let h=this._t??=tn(),u=this.J[l["thigh.L"]].y*1.02;for(let d=0;d<this.B.length;d++){let f=this.map[d],p=this.B[d],x=this.par[d];if(f>=0)a[d].copy(e.q[f]),p==="spine04"&&a[d].slerp(e.q[Kn.Spine],.5),p==="spine02"&&a[d].copy(e.q[Kn.Spine]).slerp(e.q[Kn.Spine1],.6),(p==="lowerarm02.L"||p==="lowerarm02.R")&&this.twist(d,e,p.slice(-1)),a[d].premultiply(r).multiply(this.C[d]);else if(p.startsWith("finger")){let m=p.slice(-1),g=+p[6],v=+p[8],y=s.grip?.[m]??this.grip[m],_=g===1?v===1?y*.5:y*.7:y*(v===1?1.15:v===2?1.45:1)+(g-2)*.05*(1-y),T=g===1?tn(.35,m==="L"?-.9:.9,m==="L"?.3:-.3):tn(0,0,m==="L"?-1:1),S=this.fax??={};S[m]??=this.palm(m);let M=g===1?S[m].th:S[m].ax;a[d].copy(a[x]).multiply(Bn().setFromAxisAngle(M,_))}else a[d].copy(a[x]);x<0?(h.set(c.x*this.hip*(s.stay?0:1),c.y*this.hip,c.z*this.hip*(s.stay?0:1)).applyQuaternion(r),o[d].copy(t).add(h),o[d].y+=(this.J[d].y-this.J[l["thigh.L"]].y)*1):o[d].copy(this.J[d]).sub(this.J[x]).applyQuaternion(a[x]).add(o[x])}return this}palm(e){let t=u=>this.J[this.ix[u+"."+e]],n=t("finger2-1").clone().sub(t("hand")),s=t("finger5-1").clone().sub(t("finger2-1")).normalize(),r=t("finger3-2").clone().sub(t("finger3-1")).normalize();s.addScaledVector(r,-s.dot(r)).normalize();let a=e==="L"?1:-1,o=s.clone().multiplyScalar(1),l=r.clone().cross(s),c=l.y<0,h=t("finger1-2").clone().sub(t("finger1-1")).normalize();return{ax:o.multiplyScalar(c===(e==="L")?1:-1).multiplyScalar(1),th:r.clone().multiplyScalar(e==="L"?-1:1),f:r,n:l}}fingers(){for(let e=0;e<this.B.length;e++){let t=this.B[e];if(!t.startsWith("finger"))continue;let n=this.par[e],s=t.slice(-1),r=+t[6],a=+t[8],o=this.grip[s],l=r===1?a===1?o*.5:o*.7:o*(a===1?1.15:a===2?1.45:1)+(r-2)*.05*(1-o),c=(this.fax??={})[s]??=this.palm(s);this.wr[e].copy(this.wr[n]).multiply(Bn().setFromAxisAngle(r===1?c.th:c.ax,l)),this.wp[e].copy(this.J[e]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}twist(e,t,n){let s=t.q[Kn[n+"ForeArm"]],r=t.q[Kn[n+"Hand"]],a=this._d??=Bn();a.copy(s).invert().multiply(r);let o=a.x,l=a.w,c=Math.hypot(o,l)||1;a.set(o/c,0,0,l/c);let h=Bn();h.slerp(a,.6),this.wr[e].copy(s).multiply(h)}re(e){for(let t=e+1;t<this.B.length;t++){let n=this.par[t],s=n;for(;s>e;)s=this.par[s];s===e&&this.wp[t].copy(this.J[t]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}turn(e,t){for(let n=e;n<this.B.length;n++){let s=n;for(;s>e;)s=this.par[s];s===e&&this.wr[n].premultiply(t)}this.re(e)}ik(e,t,n,s,r=1,a=null){let o=this.ix[e],l=this.ix[t],c=this.ix[n],h=this.wp[o],u=this.wp[l],d=this.wp[c],f=d.clone().lerp(s,r),p=u.distanceTo(h),x=d.distanceTo(u),m=f.clone().sub(h),g=m.length(),v=(p+x)*.995;g>v&&(m.multiplyScalar(v/g),g=v,f.copy(h).add(m));let y=d.clone().sub(h),_=Bn().setFromUnitVectors(y.clone().normalize(),m.clone().normalize());this.turn(o,_);let T=m.clone().normalize(),S=a?a.clone().sub(h):this.wp[l].clone().sub(h);S.addScaledVector(T,-S.dot(T)),S.lengthSq()<1e-8&&S.set(0,-1,0).addScaledVector(T,T.y),S.normalize();let M=(p*p-x*x+g*g)/(2*g),b=Math.sqrt(Math.max(0,p*p-M*M)),P=h.clone().addScaledVector(T,M).addScaledVector(S,b);this.turn(o,Bn().setFromUnitVectors(this.wp[l].clone().sub(h).normalize(),P.sub(h).normalize())),this.turn(l,Bn().setFromUnitVectors(this.wp[c].clone().sub(this.wp[l]).normalize(),f.sub(this.wp[l]).normalize()))}hand(e,t,n=1,s){this.ik("uparm."+e,"lowerarm01."+e,"hand."+e,t,n,s)}grab(e,t,n=1,s){let r=tn(),a=this.ix["hand."+e];for(let o=0;o<3&&(this.hold(e,r),this.hand(e,this.wp[a].clone().add(t).sub(r),o?1:n,s),!(n<1));o++);}hold(e,t=tn()){let n=this.wp[this.ix["finger3-1."+e]],s=this.wp[this.ix["hand."+e]],r=(this.fax??={})[e]??=this.palm(e);return t.copy(s).lerp(n,.82).add(r.n.clone().multiplyScalar(e==="L"?-.022:.022).multiplyScalar((r.n.y<0==(e==="L"),1)).applyQuaternion(this.wr[this.ix["hand."+e]]))}feet(e=0,t=1/30,n){let s=this.J,r=a=>{let o=this.ix["foot."+a],l=this.ix["toe."+a],c=tn(s[o].x,0,s[o].z-.05).sub(s[o]).applyQuaternion(this.wr[o]).add(this.wp[o]).y,h=tn(s[l].x,0,s[l].z+.06).sub(s[l]).applyQuaternion(this.wr[l]).add(this.wp[l]).y;return Math.min(c,h)};return Math.min(r("L"),r("R"))-e}lift(e){for(let t of this.wp)t.y+=e}commit(e){this.fingers();let t=this._m??=new ct,n=tn(1,1,1);for(let r=0;r<this.B.length;r++)this.bones[r].matrixWorld.compose(this.wp[r],this.wr[r],n);let s=this.wp[this.ix.head];if(e>0&&this.hp){let r=s.clone().sub(this.hp).divideScalar(e);r.y*=.4;let a=r.multiplyScalar(-.035).clampLength(0,.07).add(this.wind||tn());this.sv.add(a.sub(this.sway.value).multiplyScalar(Math.min(1,e*60)*.09)).multiplyScalar(Math.pow(.86,e*30)),this.sway.value.add(this.sv.clone().multiplyScalar(Math.min(1,e*30)))}(this.hp??=tn()).copy(s);for(let r of this.meshes)if(r.morphTargetInfluences)for(let a=0;a<this.face.length;a++)r.morphTargetInfluences[a]=this.face[a]}look(e,t=.7){let n=this.ix.head,s=this.wp[n],r=tn(0,0,1).applyQuaternion(this.wr[n]),a=e.clone().sub(s).normalize(),o=Bn().setFromUnitVectors(r,a),l=2*Math.acos(Math.min(1,Math.abs(o.w))),c=Math.min(1,.8/Math.max(l,.001));this.turn(n,Bn().slerp(o,t*c));for(let h of["eye.L","eye.R"]){let u=this.ix[h],d=tn(0,0,1).applyQuaternion(this.wr[u]),f=e.clone().sub(this.wp[u]).normalize(),p=Bn().setFromUnitVectors(d,f),x=2*Math.acos(Math.min(1,Math.abs(p.w)));this.turn(u,Bn().slerp(p,Math.min(1,.42/Math.max(x,.001))))}}};var A=(i=0,e=0,t=0)=>new U(i,e,t),Ut=(i,e,t,n)=>new hn().setFromAxisAngle(A(i,e,t),n),we=Math.PI,jn=(i,e=0,t=1)=>i<e?e:i>t?t:i,ve=(i,e=0,t=1)=>(i=jn((i-e)/(t-e)),i*i*(3-2*i)),kt=(i,e,t)=>i+(e-i)*t,Fe=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)},{M:Ge,box:nt,cyl:gt,lathe:Bs,mt:de,surf:Lt,steel:kn,glass:od,text:Ur}=Kh,Jt,pd,ld,os={};var Qa,P_="";var cd=class{constructor(){let e="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",t=new $t;t.setAttribute("position",new nn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new an(t),this.m.frustumCulled=!1,this.s=new _s,this.s.add(this.m),this.c=new Es(-1,1,1,-1,0,1);let n=(r,a)=>new Fn({uniforms:a,vertexShader:e,fragmentShader:"varying vec2 u;"+r,depthTest:!1,depthWrite:!1}),s=r=>({value:r});this.ao=n("uniform sampler2D d;uniform vec2 px,nf;uniform float asp,tf;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}vec3 Pp(vec2 p){float z=Z(p);return vec3((p*2.-1.)*vec2(asp,1.)*tf*z,-z);}void main(){vec3 p=Pp(u);if(-p.z>nf.y*.5){gl_FragColor=vec4(1.);return;}vec3 r=Pp(u+vec2(px.x,0.))-p,l=p-Pp(u-vec2(px.x,0.)),t=Pp(u+vec2(0.,px.y))-p,b=p-Pp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float an=a+float(i)*2.39996;float R=(i<7?.09:.38)*sqrt(f);vec2 q=u+vec2(cos(an),sin(an)*asp)*R/(tf*asp*2.*-p.z);vec3 w=Pp(q)-p;float L=length(w);o+=max(0.,dot(n,w/(L+1e-4))-.12)*smoothstep(.55,.0,L);}float k=clamp(1.-o/14.*1.7,0.,1.);gl_FragColor=vec4(k,-p.z*.02,0.,1.);}",{d:s(null),px:s(new le),nf:s(new le),asp:s(1),tf:s(1)}),this.bl=n("uniform sampler2D m;uniform vec2 px;void main(){vec4 c=texture2D(m,u);float s=0.,w=0.;for(int i=-3;i<4;i++){vec4 q=texture2D(m,u+px*float(i));float k=exp(-float(i*i)*.16)*step(abs(q.y-c.y),.012+c.y*.05);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-3),c.y,0.,1.);}",{m:s(null),px:s(new le)}),this.dn=n("uniform sampler2D m;uniform vec2 px;uniform float th;void main(){vec3 c=(texture2D(m,u+px*vec2(-1,-1)).rgb+texture2D(m,u+px*vec2(1,-1)).rgb+texture2D(m,u+px*vec2(-1,1)).rgb+texture2D(m,u+px*vec2(1,1)).rgb)*.25;c=min(c,vec3(8.));float l=max(c.r,max(c.g,c.b));if(th>0.)c*=max(0.,l-th)/max(l,1e-3);gl_FragColor=vec4(c,1.);}",{m:s(null),px:s(new le),th:s(0)}),this.up=n("uniform sampler2D m,b;uniform vec2 px;void main(){vec3 c=texture2D(m,u).rgb*2.;for(int i=0;i<4;i++){float s=i<2?1.:-1.;c+=texture2D(m,u+px*((i&1)==0?vec2(s,0.):vec2(0.,s))).rgb;c+=texture2D(m,u+px*vec2((i&1)==0?1.:-1.,s)).rgb*.5;}gl_FragColor=vec4(texture2D(b,u).rgb+c/8.,1.);}",{m:s(null),b:s(null),px:s(new le)}),this.df=n("uniform sampler2D m,d;uniform vec2 px,nf;uniform float fo,ap,asp;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}float K(float z){return clamp((abs(z-fo)-fo*.13)/z*ap,0.,1.);}void main(){float z=Z(u),c=K(z);vec3 s=texture2D(m,u).rgb;float w=1.;float a0=0.;for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),a=a0+float(i)*2.39996;vec2 q=u+vec2(cos(a),sin(a)*asp)*r*.0085;float zz=Z(q),k=K(zz);float e=zz>z?min(k,c):k;e=smoothstep(r-.25,r+.1,e);vec3 t=min(texture2D(m,q).rgb,vec3(1.8));s+=t*e;w+=e;}gl_FragColor=vec4(s/w,1.);}",{m:s(null),d:s(null),px:s(new le),nf:s(new le),fo:s(3),ap:s(.9),asp:s(1)}),this.fn=n("uniform sampler2D m,b,a;uniform vec2 px;uniform float t,ex,warm,sat,gl;vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(m,u).rgb;vec3 e=texture2D(m,u+vec2(px.x,0.)).rgb+texture2D(m,u-vec2(px.x,0.)).rgb+texture2D(m,u+vec2(0.,px.y)).rgb+texture2D(m,u-vec2(0.,px.y)).rgb;c=max(vec3(0.),c+(c-e*.25)*.22);c*=mix(vec3(.62,.6,.6)*texture2D(a,u).x+vec3(.38,.4,.4)*pow(texture2D(a,u).x,2.),vec3(1.),0.);c+=texture2D(b,u).rgb*gl;c=aces(c*ex*1.72);c=mix(c,c*c*(3.-2.*c),.26);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),vec3(1.035,1.,.95),warm);vec2 q=u-.5;c*=1.-dot(q,q)*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}",{m:s(null),b:s(null),a:s(null),px:s(new le),t:s(0),ex:s(1),warm:s(1),sat:s(1.12),gl:s(.17)})}plate(e,t,n,s){let r=new Nn(n,s,{type:qn,samples:4,depthTexture:new oi(n,s,Xn)});return Jt.setRenderTarget(r),Jt.clear(),Jt.render(e,t),r}lay(e,t,n){let s=this.pl??=new Fn({uniforms:{m:{value:null},d:{value:null},x:{value:0},k:{value:1}},vertexShader:"varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D m,d;uniform float x,k;void main(){vec2 q=vec2(x+u.x*k,u.y);gl_FragColor=vec4(texture2D(m,q).rgb,1.);gl_FragDepth=texture2D(d,q).r;}",depthFunc:ar,depthTest:!0,depthWrite:!0});s.uniforms.m.value=e.texture,s.uniforms.d.value=e.depthTexture,s.uniforms.x.value=t,s.uniforms.k.value=n,this.m.material=s,Jt.render(this.s,this.c)}size(e,t){if(this.w===e&&this.h===t)return;this.w=e,this.h=t,(this.r||[]).forEach(r=>r.dispose());let n=(r,a,o)=>new Nn(Math.max(2,r|0),Math.max(2,a|0),{type:qn,depthBuffer:!1,...o}),s=new oi(e,t,Xn);this.A=n(e,t,{depthBuffer:!0,samples:4,depthTexture:s}),this.D=n(e,t),this.O=n(e*.6,t*.6),this.P=n(e*.6,t*.6),this.L=[1,2,3,4,5].map(r=>n(e>>r,t>>r)),this.U=[1,2,3,4].map(r=>n(e>>r,t>>r)),this.r=[this.A,this.D,this.O,this.P,...this.L,...this.U]}go(e,t){this.m.material=e,Jt.setRenderTarget(t),Jt.render(this.s,this.c)}render(e,t,n,s,r){this.size(n,s),Jt.setRenderTarget(this.A),Jt.clear(),r.pl?(Jt.autoClear=!1,this.lay(r.pl,r.px,r.pk),Jt.render(e,t),Jt.autoClear=!0):Jt.render(e,t);let a=n/s,o=Math.tan(t.fov*we/360),l=this.A.depthTexture,c=this.ao.uniforms;c.d.value=l,c.px.value.set(1/n,1/s),c.nf.value.set(t.near,t.far),c.asp.value=a,c.tf.value=o,this.go(this.ao,this.O),c=this.bl.uniforms,c.m.value=this.O.texture,c.px.value.set(1/this.O.width,0),this.go(this.bl,this.P),c.m.value=this.P.texture,c.px.value.set(0,1/this.O.height),this.go(this.bl,this.O);let h=this.A;r.ap>0&&(c=this.df.uniforms,c.m.value=h.texture,c.d.value=l,c.nf.value.set(t.near,t.far),c.fo.value=r.focus,c.ap.value=r.ap,c.asp.value=a,this.go(this.df,this.D),h=this.D);let u=h;this.L.forEach((d,f)=>{c=this.dn.uniforms,c.m.value=u.texture,c.px.value.set(.75/u.width,.75/u.height),c.th.value=f?0:1.05,this.go(this.dn,d),u=d});for(let d=3;d>=0;d--)c=this.up.uniforms,c.m.value=u.texture,c.b.value=this.L[d].texture,c.px.value.set(1/u.width,1/u.height),this.go(this.up,this.U[d]),u=this.U[d];c=this.fn.uniforms,c.m.value=h.texture,c.b.value=u.texture,c.a.value=this.O.texture,c.px.value.set(1/n,1/s),c.t.value=r.t,c.ex.value=r.ex,c.warm.value=r.warm,c.sat.value=r.sat,this.go(this.fn,null)}},Or={},Os=(i,e,t,n,s)=>{let r=Or[i];if(!r)return!1;let a=jn(t*30,0,r.f.length-1.001),o=Math.floor(a),l=a-o,c=r.f[o],h=r.f[o+1],u=e*7;return n.set(kt(c[u],h[u],l),kt(c[u+1],h[u+1],l),kt(c[u+2],h[u+2],l)),s&&(s.set(c[u+3],c[u+4],c[u+5],c[u+6]),s.slerp(L_.set(h[u+3],h[u+4],h[u+5],h[u+6]).normalize(),l)),!0},L_=new hn;async function D_(i,e=()=>{},t=null){if(P_=i,!ld){Jt=new ec({antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),Jt.autoClear=!0,Jt.shadowMap.enabled=!0,Jt.shadowMap.type=As,Jt.toneMapping=li,Jt.outputColorSpace=xs,Jt.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),zs.lost=!0}),pd=new cd;let n=async c=>{let h=await fetch(i+c);if(!h.ok)throw Error(c+" "+h.status);return h.arrayBuffer()};zs.get=n;let[s,r]=await Promise.all([n("act-rig.json"),n("act-moves.bin")]);try{Or=JSON.parse(new TextDecoder().decode(await n("act-phys.json")))}catch{Or={}}ld=JSON.parse(new TextDecoder().decode(s));let a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));for(let c in o){let h=o[c],u=4+a+h.o,d=new Int16Array(r,u,h.n*92),f=new Int16Array(r,u+h.n*184,h.n*3);os[c]=new dc(h.n,Float32Array.from(d,p=>p/32767),Float32Array.from(f,p=>p/8e3)),os[c].sp=h.sp||0}let l={};Qa=(c,h)=>l[c]??=(()=>{let u=new En;return h&&(u.colorSpace=yn),u.anisotropy=8,u.wrapS=u.wrapT=Qi,Qa.wait.push(n("act-"+c).then(d=>createImageBitmap(new Blob([d]),{imageOrientation:"flipY"})).then(d=>{u.image=d,u.flipY=!1,u.needsUpdate=!0})),u})(),Qa.wait=[]}return zs}var N_={w1:"#c8594a",w2:"#3f7f86",w4:"#8a6d92",m1:"#3c6e9e",m2:"#c98a35",k1:"#e07b8f",k2:"#5b9a55"},U_={w1:"#dccbbd",m1:"#d2bfb0",w4:"#e2d3c6",m4:"#dccdc0",k1:"#e0d0c2",k2:"#d6c5b6"},F_={w1:"#3a2417",w2:"#5a3a22",m1:"#231812",k1:"#2c1c13",k2:"#1c1410",w4:"#8d8780",m4:"#77716b"},O_={},gc={},Fr=(i,e,t=0)=>i+"|"+JSON.stringify(e||{})+"|"+t,tp=async(i,e,t=0)=>{let n=Fr(i,e,t);if(gc[n])return gc[n];let s=e;s={cloth:N_[i],skin:U_[i],hair:F_[i],dark:i==="m2"||i==="w3",...Object.fromEntries(Object.entries(s||{}).filter(o=>o[1]))};let r=await(O_[i]??=zs.get("act-"+i+".bin")),a=new uc(r,ld,Qa,s);return await Promise.all(Qa.wait),gc[n]=a},Dr=Lr(),Wf=Lr(),ks=Lr();function B_(i,e,t={}){let n=os[i];if(n.sp)return n.at(e*(t.rate||1),Dr,!0);let s=t.once?0:.55,r=n.len-s;if(t.once)return n.at(e,Dr);let a=(e%r+r)%r;return n.at(a,Dr),a<s&&e>=r&&(n.at(r+a,Wf),pc(Wf,Dr,ve(a/s),Dr)),Dr}var np=["LUpLeg","LLeg","LFoot","LToeBase","RUpLeg","RLeg","RFoot","RToeBase"].map(i=>Kn[i]);function k_(i,e,t=1){os.idle.at(4+Math.sin(e*.25)*1.5,ks);for(let n of np)i.q[n].slerp(ks.q[n],t);i.p.lerp(ks.p,t)}function z_(i,e,t,n={}){let s=n.y??0;for(let[r,a]of[["L",1],["R",-1]])i.q[Kn[r+"UpLeg"]].copy(Ut(0,1,0,a*(n.w??.13))).multiply(Ut(1,0,0,-(n.u??1.42))),i.q[Kn[r+"Leg"]].copy(Ut(1,0,0,n.s??-.06)),i.q[Kn[r+"Foot"]].copy(Ut(0,1,0,a*.15)),i.q[Kn[r+"ToeBase"]].copy(Ut(0,1,0,a*.15));i.q[Kn.Hips].slerp(new hn,.75),i.p.set(0,(e+.085)/t,0)}var hd;function dd(i,e,t,n,s=1){hd??=Ur(64,64,a=>{let o=a.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,255,.9)"),o.addColorStop(.5,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,64,64)});let r=[];for(let a=0;a<e;a++){let o=new ha(new fr({map:hd,color:t,transparent:!0,opacity:0,depthWrite:!1}));o.scale.setScalar(n),i.add(o),r.push(o)}return r}var ud=(i,e,t=12,n=1)=>{let s=dd(i,t,"#ffffff",.1);return r=>s.forEach((a,o)=>{let l=(r*.42+o/t)%1,c=Fe(o)*6.3;a.position.copy(e).add(A(Math.cos(c)*.07+Math.sin(r*1.3+o)*.025*l*2,l*.5,Math.sin(c)*.05+Math.cos(r+o*2)*.02)),a.scale.setScalar(.06+l*.2),a.material.opacity=.075*n*Math.sin(l*we)})};function Xf(i,e,t,n,s){let r=[],a=[].concat(e),o=s==="rice"?new ys(.0045,.011,3,6):s==="slice"?Ns(.034,.012,.026,.004,1):new bs(.017,1),l=s==="rice"?900:s==="liquid"?22:110,c=new cn(o,new Bt({roughness:.42}),l),h=new Le;for(let f=0;f<l;f++)h.set(a[Math.floor(Fe(f*3.1)*a.length)]).offsetHSL(0,0,(Fe(f)-.5)*.1),c.setColorAt(f,h);c.castShadow=c.receiveShadow=!0,i.add(c);let u=new Ct,d=s==="liquid"?Ge(new Un(t,40).rotateX(-we/2),de(a[0],.4),0,n,0):null;return d&&i.add(d),(f,p,x)=>{for(let m=0;m<l;m++){let g=Fe(m)*6.283,v=Math.sqrt(Fe(m*1.7))*t*.93,y=p*f*(1.15-.6*v/t)*.9,_=g+y,T=Math.cos(_)*v,S=Math.sin(_)*v,M=.008+Fe(m*2.3)*n*(1-.55*(v/t)*(v/t));if(x){let b=Math.hypot(T-x.x,S-x.z);M+=Math.max(0,.055-b)*.45*p}s==="liquid"&&(M=n+.001),u.position.set(T,M,S),u.rotation.set(Fe(m*4)*6+y*1.5,Fe(m*5)*6,Fe(m*6)*6+y),u.updateMatrix(),c.setMatrixAt(m,u.matrix)}c.instanceMatrix.needsUpdate=!0}}var qf=[[/rice|biryani|khichuri|pulao/,["#f2e6bf","#eadba6","#f5efdb","#e39a3b","#5b8f3a"],"rice"],[/curry|chicken|meat|beef|mutton|fish/,["#a4511c","#b9642a","#8a3f16","#c98a3c"],"slice"],[/soup|dal|lentil|tea|milk|stew/,["#d99a35","#e3b04e"],"liquid"],[/pasta|noodle|spaghetti/,["#efd48a","#e7c36e","#c33c22"],"slice"],[/egg|omelet/,["#f4cf4d","#f8e08a","#fff6dd"],"slice"],[/./,["#c8452c","#e08a2c","#5f9440","#efe1b6","#7e4a86"],"slice"]],G_=()=>{let i=new _e,e=de("#1b1c1f",.35,.5);return i.add(Bs([[.001,0],[.125,0],[.15,.045],[.155,.047],[.13,.003],[.128,.008],[.001,.008]],e,0,0,0),nt(.03,.016,.2,de("#23201d",.6),0,.05,-.245,{b:.007,r:[-.08,0,0]})),i},V_=()=>{let i=new _e;i.add(Bs([[.001,0],[.13,0],[.138,.01],[.138,.13],[.144,.133],[.132,.133],[.131,.01],[.001,.008]],kn(),0,0,0));for(let e of[-1,1])i.add(Ge(new sn(.03,.007,8,16),de("#26262a",.5),e*.155,.105,0,{r:[we/2,0,0]}));return i},Yf=(i=.12,e="#f1ede4")=>Bs([[.001,0],[i*.45,0],[i*.8,i*.32],[i,i*.72],[i*.965,i*.72],[i*.76,i*.35],[i*.4,.012],[.001,.01]],de(e,.3),0,0,0),td=(i=.034,e=.115)=>{let t=new _e;t.add(Bs([[.001,0],[i*.82,0],[i,e],[i*.94,e],[i*.78,.009],[.001,.009]],od(),0,0,0)),t.children[0].castShadow=!1;let n=Ge(new Tt(i*.9,i*.78,1,28),new xi({color:"#bfe3f2",roughness:.02,transparent:!0,opacity:.55,envMapIntensity:2}),0,0,0,{c:!1});return t.add(n),t.fill=s=>{n.visible=s>.02,n.scale.y=Math.max(.001,(e-.02)*s),n.position.y=.01+(e-.02)*s/2},t.fill(.85),t},nd=(i=1)=>{let e=new _e,t=i?Lt("plank",1):kn();return e.add(gt(.005,.007,.24,t,0,.06,0,{n:10}),Ge(new Ze(.024,16,10),t,0,-.07,0,{s:[1,1.35,.35]})),e},H_=()=>{let i=new _e,e=new Sn;return e.moveTo(0,0),e.lineTo(.185,0),e.quadraticCurveTo(.16,.04,0,.045),i.add(Ge(new un(e,{depth:.0022,bevelEnabled:!1}),de("#dfe3e6",.16,1),0,0,0),nt(.115,.026,.018,de("#2a211b",.5),-.055,.03,0,{b:.008})),i};var Xi={shop:{clip:"idle",set:"shop",legs:1,cam:[2.55,1.5,-.42,.34,1.1],aim:"chest",smile:.9,build:Vf},stand:{clip:"idle",cam:[2.9,1.35,-.35,.35,1.02]},talk:{clip:"explain",legs:1,calm:.42,cam:[2.35,1.5,-.3,.3,1.25],gaze:"cam",talk:1},listen:{clip:"idle",nod:1},cook:{clip:"stir",set:"kitchen",legs:1,cam:[2.15,1.72,-.55,.5,1.1],aim:"hands",build(i,e,t){let n=/soup|dal|lentil|tea|stew|boil|milk/.test(t.obj)?V_():G_(),s=/soup|dal|lentil|tea|stew|boil|milk/.test(t.obj),r=qf.find(d=>d[0].test(t.obj||"veg")),a=e.hob.clone();n.position.copy(a),s||(n.rotation.y=-.72),i.add(n),n.updateMatrixWorld(!0);let o=new _e;o.position.copy(a),o.position.y+=s?.075:.006,i.add(o);let l=Xf(o,r[1],s?.125:.122,s?.03:.034,r[2]),c=nd(1);c.scale.setScalar(1.25),i.add(c);let h=ud(i,a.clone().add(A(0,.08,0)),14,1.1),u=[];for(let d=0;d<14;d++){let f=d/14*6.283,p=Ge(new dn(.007,.026,8),new Wt({color:new Le(.35,.75,3),transparent:!0,opacity:.75}),a.x+Math.cos(f)*.066,a.y-.006,a.z+Math.sin(f)*.066,{c:!1,v:!1});i.add(p),u.push(p)}return{ik(d,f){let p=ve(Math.sin(f*.55),.86,1)*.11,x=f*2.55+.5*Math.sin(f*.7),m=(s?.05:.066)*(1-.25*Math.sin(f*.9)),g=Math.cos(x)*m,v=Math.sin(x)*m*.85,y=A(a.x+g,a.y+(s?.09:.022)+p+.012*Math.max(0,Math.sin(x*2)),a.z+v),_=y.clone().add(A(-.1-g*.25,.2,-.17-v*.2));this.tip=y,d.grab("R",_,1,d.wp[d.ix["uparm.R"]].clone().add(A(-.42,-.55,-.05))),d.grab("L",n.localToWorld(s?A(.175,.112,0):A(0,.056,-.27))),d.grip.R=.95,d.grip.L=.9;let T=_.clone().sub(y).normalize();c.quaternion.setFromUnitVectors(A(0,1,0),T),c.position.copy(y).addScaledVector(T,.09),l(f,1,{x:g,z:v}),h(f),u.forEach((S,M)=>S.scale.y=.8+.5*Fe(M+Math.floor(f*14)))},look:()=>a.clone().add(A(0,.03,0)),spot:a.clone().add(A(0,.12,0))}}},chop:{clip:"chop",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[1.95,1.68,.5,-.35,1.08],aim:"hands",build(i,e,t){let n=A(.53,.912,.54),s=nt(.4,.022,.27,Lt("plank",1,1,{color:"#e9cfa4"}),n.x,n.y+.008,n.z,{b:.008});i.add(s);let r=H_();i.add(r);let a=/onion/.test(t.obj)?["#e9d3e0","#a8577e"]:/tomato/.test(t.obj)?["#d8432c","#f0826a"]:/carrot/.test(t.obj)?["#e8842c","#f3a552"]:/potato/.test(t.obj)?["#e8d59a","#b98d55"]:/meat|chicken|beef/.test(t.obj)?["#c9685c","#e3a196"]:/fruit|apple|mango/.test(t.obj)?["#f3dc8a","#d8432c"]:["#7fae3f","#cfe08a"],o=Ge(new ys(.034,.1,8,24).rotateZ(we/2),de(a[1],.35),n.x,n.y+.05,n.z);i.add(o);let l=30,c=new cn(new Tt(.033,.033,.005,20).rotateZ(we/2),de(a[0],.4),l),h=new Ct;c.castShadow=c.receiveShadow=!0,i.add(c);let u=.36,d=Yf(.11);return d.position.set(n.x+.4,n.y,n.z+.06),i.add(d),{ik(f,p){let m=p%8/8,g=p/u%1,v=Math.min(l,Math.floor(p%8/u)),y=n.x-.075+m*.13;o.scale.x=Math.max(.05,1-m*.93),o.position.x=n.x+.09*m+.01;let _=n.y+.022+.075*Math.pow(Math.sin(Math.min(1,g*1.25)*we),.8),T=A(y,_,n.z);r.position.set(y-.004,_,n.z-.1),r.rotation.set(0,-we/2,0),r.rotation.x=0,r.rotateZ(.18*(_-n.y)*10*.35),f.grab("R",A(y-.004,_+.03,n.z-.165)),f.hand("L",A(o.position.x+.03,n.y+.095,n.z-.055),1),f.grip.R=1,f.grip.L=.75;for(let S=0;S<l;S++){let M=S<v?1:0,b=S===v-1?ve(g*2):1;h.position.set(n.x-.07-.065*Fe(S*1.3)-.004*S*0-.03*Fe(S),n.y+.0235+.006*(S%4)+(1-b)*.03,n.z+(Fe(S*2.1)-.5)*.13),h.rotation.set(0,Fe(S)*3,(we/2-.12+Fe(S*7)*.2)*b),h.scale.setScalar(M*(.75+.3*Fe(S*3))),h.updateMatrix(),c.setMatrixAt(S,h.matrix)}c.instanceMatrix.needsUpdate=!0},look:()=>n.clone(),spot:n.clone().add(A(0,.1,0))}}},mixbowl:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.1],aim:"hands",build(i,e,t){let n=A(.52,.912,.58),s=Yf(.15,"#e7e1d3");s.position.copy(n),i.add(s);let r=new _e;r.position.copy(n).add(A(0,.05,0)),i.add(r);let a=/choc|cake|cocoa/.test(t.obj)?"#6b3d20":"#f0dfb4",o=Ge(new Un(.112,48).rotateX(-we/2),de(a,.3),0,.012,0);r.add(o);let l=o.geometry=new je(.23,.23,28,28).rotateX(-we/2),c=l.attributes.position;for(let d=0;d<c.count;d++){let f=c.getX(d),p=c.getZ(d),x=Math.hypot(f,p),m=x>.112?.112/x:1;c.setX(d,f*m),c.setZ(d,p*m)}let h=c.array.slice(),u=nd(1);return u.scale.setScalar(1.15),i.add(u),{ik(d,f){let p=f*3.3,x=Math.cos(p)*.055,m=Math.sin(p)*.05,g=A(n.x+x,n.y+.062,n.z+m),v=g.clone().add(A(-.07-x*.3,.21,-.13-m*.3)),y=v.clone().sub(g).normalize();for(let _=0;_<c.count;_++){let T=h[_*3],S=h[_*3+2],M=Math.hypot(T,S),b=Math.hypot(T-x,S-m);c.setY(_,.012*Math.sin(M*90-p*1+Math.atan2(S,T))*.3+.012*(M/.11)-.014*Math.exp(-b*b*900)+.01*Math.exp(-Math.pow(b-.035,2)*4e3))}c.needsUpdate=!0,l.computeVertexNormals(),u.quaternion.setFromUnitVectors(A(0,1,0),y),u.position.copy(g).addScaledVector(y,.08),d.grab("R",v),d.grab("L",A(n.x+.135,n.y+.105,n.z-.045)),d.grip.R=.95,d.grip.L=.55,s.rotation.y=.05*Math.sin(p)},look:()=>n.clone().add(A(0,.05,0)),spot:n.clone().add(A(0,.1,0))}}},pour:{clip:"idle",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2.15,1.6,-.4,.3,1.2],aim:"hands",build(i,e,t){let n=/tea|coffee|chai/.test(t.obj),s=/milk/.test(t.obj),r=n?"#8a4a1c":s?"#fbf8f0":/juice/.test(t.obj)?"#f0a030":"#bfe3f2",a=A(.62,.912,.62),o=td(.042,.12);o.children[1].material.color.set(r),o.children[1].material.opacity=n||s?.95:.55,o.position.copy(a),i.add(o);let l=new _e;l.add(Bs([[.001,0],[.055,0],[.062,.05],[.045,.17],[.05,.2],[.046,.2],[.04,.165],[.056,.05],[.05,.008],[.001,.008]],n?de("#d9d2c4",.25):od(),0,0,0),Ge(new sn(.045,.007,8,20,we*1.1),n?de("#d9d2c4",.25):od(),.055,.105,0,{r:[0,0,-we/2-.1]}));let c=gt(.052,.05,.11,de(r,.05,0,{transparent:!0,opacity:n||s?1:.55}),0,.065,0);l.add(c),i.add(l);let h=Ge(new Tt(.0055,.0035,1,12),de(r,.03,0,{transparent:!0,opacity:n||s?.95:.6,envMapIntensity:2}),0,0,0);i.add(h);let u=n?ud(i,a.clone().add(A(0,.13,0)),8,.9):null;return{ik(d,f){let p=f%7,x=ve(p,.2,1.2)*(1-ve(p,5.4,6.4)),m=ve(p,1.2,1.9)*(1-ve(p,4.6,5.2)),g=.04+.8*ve(p,1.75,4.8)*(1-ve(p,6.7,7));o.fill(g);let v=A(.3,.912,.56).lerp(A(.505,1.17,.6),x);l.position.copy(v),l.rotation.set(0,we,m*1.33),l.updateMatrixWorld();let y=l.localToWorld(A(-.047,.198,0)),_=a.y+.012+.1*g,T=m>.75&&p<4.95;if(h.visible=T,T){let S=y.y-_;h.scale.set(1+.15*Math.sin(f*40),S,1),h.position.set(a.x,_+S/2,a.z)}c.scale.y=1-.5*ve(p,1.75,4.8)*(1-ve(p,6.7,7)),d.grab("R",l.localToWorld(A(.1,.11,0))),d.grab("L",A(a.x+.02,a.y+.055,a.z-.045)),d.grip.R=.95,d.grip.L=.6,u&&u(f)},look:()=>a.clone().add(A(0,.1,0)),spot:a.clone().add(A(-.05,.14,0))}}},drink:{clip:"drink",set:"dining",legs:1,cam:[2.3,1.5,-.45,.4,1.1],aim:"head",once:1,len:6.4,build(i,e,t){let n=/tea|coffee|chai/.test(t.obj),s=/milk/.test(t.obj),r=e.desk||A(0,(e.gy||0)+.75,.95),a=td(.036,.125);e.desk||(Zn(i,0,.95,.8,.6,.75).position.y=e.gy||0),(n||s||/juice/.test(t.obj))&&(a.children[1].material.color.set(n?"#7a3f18":s?"#fbf8f0":"#f2a637"),a.children[1].material.opacity=.95),i.add(a);let o=A(-.19,r.y,r.z-.27);return{time:l=>{let c=l%6.4;return c<1.25?c*.6:c<5.1?.75+(c-1.25)*.72:3.52+(c-5.1)*.5},ik(l,c){let h=c%6.4;{let y=l.ix.head,_=l.ix.neck01,T=A(0,0,1).applyQuaternion(l.wr[y]),S=Math.asin(jn(T.y,-1,1)),M=.32*ve(h,2,2.8)*(1-ve(h,3.7,4.3));if(S>M){let b=A(1,0,0).applyQuaternion(l.wr[y]).setY(0).normalize();l.turn(_,new hn().setFromAxisAngle(b,(S-M)*.5)),l.turn(y,new hn().setFromAxisAngle(b,(S-M)*.5))}}let u=ve(h,.25,1.05)*(1-ve(h,1.25,1.95)),d=ve(h,4.35,5.15)*(1-ve(h,5.35,6.1)),f=h>1.12&&h<5.2,p=ve(h,1.9,2.6)*(1-ve(h,3.7,4.3)),x=ve(h,2.3,3.2)*(1-ve(h,3.6,4.1)),m=o.clone().add(A(-.045,.06,-.055));l.hand("R",m,Math.max(u,d)),l.grip.R=kt(.25,.78,Math.max(ve(h,.95,1.15)*(1-ve(h,5.2,5.4)),0));let g=l.wp[l.ix.head],v=A(0,-.005,.128).applyQuaternion(l.wr[l.ix.head]).add(g);if(p>0){let y=v.clone(),_=A(0,-Math.cos(x*1.25),Math.sin(x*1.25)*1).applyQuaternion(Ut(0,1,0,-.15)),T=y.clone().addScaledVector(_,.075).add(A(-0,0,.03));l.hand("R",T.clone().add(A(-.055,-.02,-.02)),p)}if(f){l.hold("R",a.position);let y=A(0,1,0).applyQuaternion(Ut(1,0,0,-x*1.2));a.quaternion.setFromUnitVectors(A(0,1,0),y),a.position.addScaledVector(y,-.06).add(A(.03,0,.022));let _=Math.max(ve(h,1.12,1.3)*0,0);p>.98&&a.position.lerp(v.clone().addScaledVector(y,-.125).add(A(0,.004,.03)),.8)}else a.position.copy(o),a.quaternion.identity();{let y=Math.floor(c/6.4),_=Math.max(.2,.88-.3*y),T=Math.max(.1,_-.3);a.fill(kt(_,T,ve(h,2.5,3.7)))}l.face[l.fi.jaw]=Math.max(l.face[l.fi.jaw],p*.16),l.face[l.fi.round]=p*.45},look:(l,c)=>{let h=l%6.4;return h<1.2||h>4.5?o.clone():null}}}},eat:{clip:"eat",set:"dining",seat:1,cam:[1.9,1.32,-.42,.4,.98],aim:"chest",build(i,e,t){let n=e.desk,s=A(0,n.y,n.z-.2),r=new _e;r.add(Bs([[.001,0],[.07,0],[.13,.022],[.128,.026],[.07,.007],[.001,.006]],de("#f6f3ec",.25),0,0,0)),r.position.copy(s),i.add(r);let a=new _e;a.position.y=.01,r.add(a);let o=qf.find(d=>d[0].test(t.obj||"rice"));Xf(a,o[1],.082,.045,o[2]==="liquid"?"slice":o[2])(1,0);let c=td();c.position.set(.24,n.y,n.z-.1),i.add(c);let h=nd(0);h.scale.setScalar(.8),i.add(h);let u=Ge(new bs(.014,1),de(o[1][0],.5),0,0,0);return i.add(u),{ik(d,f){let p=f%4.2/4.2,x=ve(p,.22,.45)*(1-ve(p,.62,.85)),m=d.wp[d.ix.head],g=A(0,-.012,.135).applyQuaternion(d.wr[d.ix.head]).add(m),v=s.clone().add(A(.02*Math.sin(f*1.9),.035,.01)),y=v.lerp(g,x);y.y+=.05*Math.sin(x*we);let _=A(-.55,.36+.1*x,-.6+.25*x).normalize();h.quaternion.setFromUnitVectors(A(0,1,0),_),h.position.copy(y).addScaledVector(_,.057),d.grab("R",y.clone().addScaledVector(_,.15)),d.hand("L",A(.2,n.y+.035,n.z-.3),1),d.grip.R=.9,d.grip.L=.3,u.position.copy(y).add(A(0,.008,0)),u.visible=p>.14&&p<.56,d.face[d.fi.jaw]=Math.max(ve(p,.36,.46)*(1-ve(p,.56,.62))*.5,p>.64||p<.2?.1+.1*Math.sin(f*13):0)},look:(d,f)=>{let p=d%4.2/4.2,x=ve(p,.16,.36)*(1-ve(p,.66,.88));return s.clone().lerp(A(0,n.y+.52,n.z+.9),x)}}}},teach:{clip:"teach",set:"classroom",legs:.55,cam:[3.5,1.55,-.42,.2,1.3],aim:"board",gaze:"cam",talk:1,build(i,e,t){return $f(e,t.obj,1),{ik(n,s){let r=s%9/9,a=ve(r,.08,.18)*(1-ve(r,.48,.58)),o=e.bpos,l=A(o.x+.55+.55*Math.sin(s*.7),o.y+.05+.22*Math.sin(s*.45),o.z+.14);n.hand("R",l,a),n.grip.R=kt(.3,.12,a),n.grip.L=.35},look:(n,s)=>{let r=n%9/9;return r>.1&&r<.3?e.bpos.clone():null}}}},chalk:{clip:"chalk",set:"classroom",yaw:we*.9,at:i=>A(-.72,0,-1.98),legs:.6,cam:[3.4,1.6,.75,.3,1.4],aim:"board",build(i,e,t){let n=$f(e,t.obj,0),s=40,r=[];for(let l=0;l<=s;l++)r.push(n(l/s)[0]);n(0);let a=r.map((l,c)=>{let h=0,u=0;for(let d=-4;d<=4;d++){let f=Math.min(s,Math.max(0,c+d));h+=r[f],u++}return h/u}),o=gt(.006,.006,.05,de("#fff",.9),0,0,0,{n:10});return i.add(o),{off(l){let c=jn(l/14)*s,h=Math.min(s-1,c|0);return A(kt(a[h],a[h+1],c-h),0,0)},ik(l,c){let h=n(jn(c/14)),u=A(e.bpos.x+h[0],e.bpos.y+h[1],e.bpos.z+.012);o.position.copy(u).add(A(.012,.012,.02)),o.rotation.set(we/2-.5,0,-.4),l.hand("R",u.clone().add(A(-.02,-.02,.15)),1),l.grip.R=.8,l.grip.L=.25,this.q=u},look(){return this.q||e.bpos}}}},walk:{clip:"walk",go:1,set:"park",cam:[3.5,1.35,.95,.35,.98],travel:1},run:{clip:"run",go:1,set:"park",cam:[4,1.3,1.05,.5,.98],travel:1,grip:.6},type:{clip:"type",set:"office",seat:1,cam:[2.05,1.42,-.75,-.2,.98],aim:"chest",build(i,e,t){let n=e.desk,s=new _e,r=de("#c4c7ca",.35,.8),a=A(0,n.y,n.z-.1);s.add(nt(.33,.014,.23,r,0,.007,0,{b:.005}));let o=new cn(Ns(.019,.004,.017,.002,1),de("#17191c",.6),60),l=new Ct;s.add(o);let c=new _e;c.add(nt(.33,.215,.008,r,0,.1075,0,{b:.004}));let h=Ur(640,400,(d,f,p)=>Jf(d,f,p,0,t.obj));c.add(Ge(new je(.31,.19),new Wt({map:h,color:new Le(1.25,1.25,1.3)}),0,.11,-.0052,{r:[0,we,0],c:!1,v:!1})),c.position.set(0,.012,.112),c.rotation.x=.32,s.add(c),s.position.copy(a),i.add(s);let u=-1;return{ik(d,f){let p=[];for(let[m,g,v]of[["L",1,0],["R",-1,1.7]]){let y=Math.floor(f*4.6+v),_=f*4.6+v-y,T=g*(.045+.055*Fe(y*1.3+g)),S=g*(.045+.055*Fe((y-1)*1.3+g)),M=kt(S,T,ve(_*2)),b=-.03+.03*Fe(y*2.7),P=.012*Math.sin(ve(_)*we);d.hand(m,A(a.x+M+g*.02,a.y+.075-P,a.z-.125+b*.4),1),d.grip[m]=.42,p.push([M,b])}for(let m=0;m<60;m++){let g=(m%12-5.5)*.0235,v=(Math.floor(m/12)-2)*.021+.02,y=p.some(_=>Math.hypot(g-_[0],v-_[1]-.02)<.013&&Math.sin(f*30)>0);l.position.set(g,y?.0145:.0165,v),l.updateMatrix(),o.setMatrixAt(m,l.matrix)}o.instanceMatrix.needsUpdate=!0;let x=Math.floor(f*11);x!==u&&(u=x,h.redo((m,g,v)=>Jf(m,g,v,x,t.obj)))},look:()=>a.clone().add(A(0,.13,.11))}}},write:{clip:"type",set:"office",seat:1,cam:[1.9,1.5,-.6,.25,.95],aim:"chest",build(i,e,t){let n=e.desk,s=A(-.04,n.y+.004,n.z-.17),r=Ur(600,800,u=>{}),a=new _e;a.add(nt(.21,.008,.29,de("#2b4a6b",.6),0,0,0,{b:.003}),Ge(new je(.2,.28).rotateX(-we/2),new Bt({map:r,roughness:.95}),0,.0046,0,{c:!1})),a.position.copy(s),a.rotation.y=we+.18,i.add(a);let o=new _e;o.add(gt(.004,.004,.13,de("#1d2b4a",.3,.3),0,.077,0,{n:12}),Ge(new dn(.004,.014,12),de("#c9a24a",.3,.8),0,.006,0,{r:[we,0,0]})),i.add(o);let l=-1,c=14,h=3.2;return{ik(u,d){let f=Math.floor(d/h)%c,p=d%h/h,x=p>.9?1-(p-.9)*10:p/.9,m=-.08+.16*x,g=-.115+f*.0175,v=.004*Math.sin(d*23),y=a.localToWorld(A(m,.006,g+v+(p>.9,0)));p>.9&&(y.y+=.02);let _=A(-.35,.85,-.42).normalize();o.quaternion.setFromUnitVectors(A(0,1,0),_),o.position.copy(y),u.hand("R",y.clone().add(A(-.052,.07,-.1)),1),u.hand("L",a.localToWorld(A(-.115,.03,.02)).add(A(.015,.012,-.06)),1),u.grip.R=.85,u.grip.L=.2;let T=Math.floor(d*12);T!==l&&(l=T,r.redo((S,M,b)=>{S.fillStyle="#fbf8ef",S.fillRect(0,0,M,b),S.strokeStyle="#c3d3e6",S.lineWidth=1.5;for(let P=0;P<c+2;P++)S.beginPath(),S.moveTo(30,75+P*50),S.lineTo(M-30,75+P*50),S.stroke();S.strokeStyle="#22335c",S.lineWidth=3;for(let P=0;P<=f;P++){let C=P<f?1:Math.min(1,p/.9);S.beginPath();for(let N=0;N<=C*150;N++){let k=60+N*3.2,X=66+P*50-7*Math.sin(N*.9+P)-(Fe(Math.floor(N/7)+P*9)>.72?14*Math.abs(Math.sin(N*.45)):0);if(Fe(Math.floor(N/19)+P*31)>.86){S.moveTo(k,X);continue}N?S.lineTo(k,X):S.moveTo(k,X)}S.stroke()}}))},look:()=>s.clone()}}},read:{clip:"idle",set:"dining",seat:1,cam:[2,1.62,1.05,.7,1.02],aim:"chest",build(i,e,t){let n=e.desk,s=A(0,n.y+.17,n.z-.33),r=new _e,a=l=>{let c=new je(.15,.21,12,1).translate(l*.075,0,0),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=Math.abs(h.getX(u))/.15;h.setZ(u,.018*Math.sin(d*we*.8)+.004)}return c.computeVertexNormals(),Ge(c,new Bt({map:Ur(300,420,(u,d,f)=>{u.fillStyle="#f7f1e2",u.fillRect(0,0,d,f),u.fillStyle="#4a453c";for(let p=0;p<20;p++)for(let x=0,m=28;m<d-40;x++){let g=12+Fe(p*17+x+l)*34;m+g<d-24&&u.fillRect(m,34+p*18,g,3.2),m+=g+8}}),roughness:.95,side:mt}),0,0,0)};r.add(a(-1),a(1),nt(.155,.215,.005,de("#7a2e2a",.7),-.078,0,-.003,{b:.002}),nt(.155,.215,.005,de("#7a2e2a",.7),.078,0,-.003,{b:.002}));let o=a(1);return r.add(o),r.position.copy(s),r.rotation.set(-.62,we,0),i.add(r),{ik(l,c){let h=c%6,u=ve(h,4.4,5.5);o.visible=u>0&&u<1,o.rotation.y=-u*we*.97,r.position.y=s.y+.004*Math.sin(c*1.4),r.updateMatrixWorld();let d=r.localToWorld(A(.15,-.05,-.02)),f=r.localToWorld(A(-.15,-.05,-.02)),p=Math.sin(u*we);l.hand("R",d.add(A(-.03,-.05,-.055)).lerp(r.localToWorld(A(0,0,.13)),p*.7),1),l.hand("L",f.add(A(.03,-.05,-.055)),1),l.grip.R=l.grip.L=.55},look:l=>r.localToWorld(A(.07*Math.sin(l*1.3),.05-.02*(l%6),0))}}},phone:{clip:"phone",set:"room",legs:1,cam:[2.3,1.5,-.4,.35,1.25],aim:"head",talk:1,build(i){let e=nt(.072,.15,.009,de("#15171a",.15,.4),0,0,0,{b:.004});return i.add(e),{ik(t,n){let s=t.wp[t.ix.head],r=t.wr[t.ix.head],a=A(.098,0,.02).applyQuaternion(r).add(s);t.hand("L",a.clone().add(A(.035,-.085,0)),1),t.grip.L=.8,e.position.copy(a).add(A(0,-.035,.012).applyQuaternion(r)),e.quaternion.copy(r).multiply(new hn().setFromEuler(new mi(.42,we/2,0,"YXZ")))}}}},sweep:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.2,1.45,-.35,.4,.82],build(i){let e=new _e;e.add(gt(.012,.012,1.42,Lt("plank",1),0,.71,0,{n:12}));let t=new cn(new Tt(.0016,.0022,.2,5),de("#c9a254",.9),220),n=new Ct;for(let r=0;r<220;r++){let a=(Fe(r)-.5)*.25,o=(Fe(r*2)-.5)*.045;n.position.set(a,-.07,o),n.rotation.set(o*3,0,-a*1.6),n.updateMatrix(),t.setMatrixAt(r,n.matrix)}t.castShadow=!0,e.add(t,nt(.26,.045,.055,de("#8a3a2c",.6),0,.035,0)),i.add(e);let s=dd(i,16,"#cbb79a",.1);return eo(e,s,r=>{let a=Math.sin(r*2.5),o=Math.cos(r*2.5);return[A(-.02+.36*a,.13+.05*Math.max(0,-o)*(1-a*a),.72+.1*a*a-.06*o),A(.2+.06*a,1.24+.02*o,.24)]},1.08,.68,.2,.16)}},mop:{clip:"idle",set:"kitchen",legs:1,at:()=>A(-.3,0,2),cam:[4.3,1.5,-.3,.4,.8],build(i){let e=new _e;return e.add(gt(.011,.011,1.4,de("#4f86b5",.4),0,.7,0,{n:12}),nt(.32,.03,.1,de("#dfe5e8",.8),0,.015,0,{b:.012})),i.add(e),eo(e,null,t=>{let n=Math.sin(t*1.9),s=Math.sin(t*3.8);return[A(-.05+.42*n,0,.82+.1*s),A(.2+.08*n,1.2,.26)]},1.1,.66,.24,.18)}},dig:{clip:"idle",set:"field",legs:1,cam:[3.9,1.35,-.4,.35,.85],build(i){let e=new _e;e.add(gt(.014,.014,1.05,Lt("plank",1),0,.78,0,{n:12}),nt(.16,.018,.02,Lt("plank",1),0,1.3,0));let t=new je(.19,.27,8,8),n=t.attributes.position;for(let o=0;o<n.count;o++){let l=n.getX(o)/.095,c=n.getY(o);n.setZ(o,-.03*l*l),n.setX(o,n.getX(o)*(c<0?Math.sqrt(Math.max(.05,1-Math.pow(-c/.15,2))):1))}t.computeVertexNormals(),e.add(Ge(t,de("#777b7f",.35,.8,{side:mt}),0,.13,0)),i.add(e);let s=[];for(let o=0;o<26;o++){let l=Ge(new bs(.02+.02*Fe(o),0),de("#5d422b",1),0,-1,0);i.add(l),s.push(l)}let r=Ge(new Ze(.55,28,14),Lt("sand",4,4,{color:"#6d4d33",rough:1,bump:4}),-1.3,-.06,.68,{s:[1,.4,.8]});i.add(r);let a=eo(e,null,o=>{let l=o%3.6/3.6,c=ve(l,.12,.24)*(1-ve(l,.3,.42)),h=ve(l,.34,.52)*(1-ve(l,.72,.95)),u=ve(l,.5,.64)*(1-ve(l,.72,.95));return[A(kt(-.08,-.62,u),kt(kt(.05,-.16,c),.62,h)+.12*Math.sin(u*we),kt(.72,.82,h)-.12*u),A(kt(.12,.24,u),kt(1.12,.98,h)-.12*c,kt(.3,.16,h))]},1.12,.52,o=>{let l=o%3.6/3.6;return .22+.3*ve(l,.06,.24)*(1-ve(l,.36,.6))},o=>{let l=o%3.6/3.6;return .75*ve(l,.48,.64)*(1-ve(l,.72,.95))},1);return{ik(o,l){a.ik(o,l),r.scale.y=.25+Math.min(.35,l*.02),s.forEach((c,h)=>{let u=l%3.6/3.6,d=Fe(h),f=(u-.6)/.17-d*.12;u>.36&&f<=0?c.position.copy(e.position).add(A((d-.5)*.13,.05+.03*Fe(h*3),.02+(Fe(h*7)-.5)*.13)):f>0&&f<1.15&&l>1.2?c.position.set(-.62-f*(.45+.3*d),Math.max(.04,.68+f*(.5+.2*Fe(h*5))-1.15*f*f),.7+(Fe(h*7)-.5)*.35*f):c.position.y=-1})}}}},hammer:{clip:"hammer",set:"room",legs:0,at:()=>A(0,0,.1),cam:[2.6,1.4,-.5,.3,.95],aim:"hands",build(i,e){let t=Zn(i,0,.75,1,.6,.78),n=nt(.5,.045,.12,Lt("plank",1),0,.803,.68,{b:.005}),s=new _e;i.add(n),s.add(gt(.011,.013,.28,Lt("plank",1),0,0,0,{n:12}),gt(.016,.016,.09,de("#7c8085",.3,.9),0,.14,0,{r:[we/2,0,0]})),i.add(s);let r=gt(.0035,.0028,.06,kn(),0,.86,.68,{n:8}),a=gt(.0075,.0075,.003,kn(),0,.89,.68,{n:12});return i.add(r,a),{ik(o,l){let c=l%.78/.78,h=c<.62?ve(c,0,.62):1-Math.pow((c-.62)/.38,2.2),u=Math.min(.05,l%8*.0065);r.position.y=.862-u,a.position.y=.893-u;let d=A(0,.9-u+h*.3,.66-h*.14),f=-1.52+h*1.15,p=d.clone().add(A(-.03,Math.sin(f)*0+0-.01+h*.02,-.27+h*.06));o.grab("R",p),o.hand("L",A(.12,.86,.62),1),o.grip.R=1,o.grip.L=.5,s.position.copy(p).lerp(d,.45),s.quaternion.setFromUnitVectors(A(0,1,0),d.clone().sub(p).normalize())},look:()=>A(0,.87,.68),spot:A(0,.95,.6)}}},paint:{clip:"paint",set:"room",legs:1,yaw:we*.84,at:()=>A(.12,0,.55),cam:[2.7,1.55,-.7,-.25,1.25],aim:"canvas",build(i,e,t){let n=A(-.18,1.3,-.12),s=Ur(640,800,h=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,640,800)}),r=Lt("plank",1);i.add(nt(.56,.7,.025,de("#efe9dc",.9),n.x,n.y,n.z-.015),Ge(new je(.55,.69),new Bt({map:s,roughness:.8}),n.x,n.y,n.z,{c:!1}),nt(.6,.03,.07,r,n.x,n.y-.37,n.z));for(let h of[-1,1])i.add(gt(.013,.013,1.85,r,n.x+h*.27,.9,n.z-.05,{r:[-.06,0,h*.08],n:8}));i.add(gt(.013,.013,1.7,r,n.x,.8,n.z-.35,{r:[.3,0,0],n:8}));let a=new _e;a.add(gt(.004,.006,.2,r,0,.1,0,{n:10}),gt(.007,.003,.03,de("#c94f3a",.6),0,-.01,0,{n:10})),i.add(a);let o=Ge(new Tt(.13,.13,.008,36),Lt("plank",1),0,0,0);i.add(o),["#c93f35","#e9b23a","#3f7ab0","#4f8f4a","#fff"].forEach((h,u)=>o.add(Ge(new Ze(.018,12,8),de(h,.3),Math.cos(u*1.1)*.085,.006,Math.sin(u*1.1)*.085,{s:[1,.35,1]})));let l=-1,c=(h,u,d,f)=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,u,d);let p=520;for(let x=0;x<p*f;x++){let m=x/p,g=Fe(x*1.37)*u,v=m<.36?0:m<.66?1:m<.82?2:3,y,_;v===0?(y=Fe(x*2.1)*d*.5,_=`hsl(${kt(28,212,1-y/(d*.5))} 62% ${62+Fe(x)*16}%)`):v===1?(y=d*(.5+.5*Fe(x*2.1)),_=`hsl(${88+Fe(x)*34} 42% ${30+Fe(x*3)*22}%)`):v===2?(y=d*(.36+.14*Fe(x*2.1)),_=`hsl(${215+Fe(x)*20} 28% ${42+Fe(x)*18}%)`):(y=d*(.62+.36*Fe(x*2.1)),_=["#d8433a","#f0b93a","#f6f0ea","#b765c9"][x%4]),h.save(),h.translate(g,y),h.rotate(v===0?Fe(x)*.4-.2:Fe(x)*1.2-.6),h.globalAlpha=.86,h.fillStyle=_,h.beginPath(),h.ellipse(0,0,v===3?9:34+Fe(x)*26,v===3?9:7+Fe(x)*6,0,0,7),h.fill(),h.restore()}f>.3&&(h.globalAlpha=1,h.fillStyle="#fff3c4",h.beginPath(),h.arc(u*.7,d*.2,40*ve(f,.3,.4),0,7),h.fill())};return{ik(h,u){let d=jn(u/14),f=Math.floor(d*520),p=Math.floor(u*10);p!==l&&(l=p,s.redo((_,T,S)=>c(_,T,S,d)));let x=.17*Math.sin(u*1.9),m=(d<.36?.17:d<.66?-.17:d<.82?.05:-.2)+.05*Math.sin(u*3.7),g=A(n.x+x,n.y+m,n.z+.012),v=A(.35,-.18,.9).normalize();a.position.copy(g).addScaledVector(v,.02),a.quaternion.setFromUnitVectors(A(0,1,0),v),h.grab("R",g.clone().addScaledVector(v,.17));let y=A(.3,1.12,.28);h.grab("L",y.clone().add(A(.06,-.02,.06))),o.position.copy(y),o.rotation.set(-.45,0,.2),h.grip.R=.85,h.grip.L=.7,this.q=g},look(){return this.q||n}}}},window:{clip:"window",set:"room",legs:.5,yaw:we,at:i=>A(-1.85,0,-1.95),cam:[2.9,1.55,.75,.3,1.35],build(i,e){let t=Ge(new Ze(.07,16,10),Lt("cloth",2,2,{color:"#e8c94a"}),0,0,0,{s:[1.1,1,.4]});return i.add(t),{ik(n,s){let r=A(-1.5+.3*Math.sin(s*2.1),1.6+.28*Math.sin(s*1.05),-2.5);n.hand("R",r.clone().add(A(0,-.04,.1)),1),t.position.copy(r),n.grip.R=.35,this.q=r},look(){return this.q||A(-1.7,1.6,-2.5)}}}},wash:{clip:"wash",set:"kitchen",legs:1,yaw:we*.92,at:()=>A(1.32,0,-1.27),cam:[2.4,1.6,-.95,-.55,1.2],build(i,e){let t=A(1.35,1.14,-1.92),n=Ge(new Tt(.006,.008,.24,12),de("#d6eef7",.02,0,{transparent:!0,opacity:.6,envMapIntensity:3}),t.x,1.04,t.z+.02,{c:!1});i.add(n);let s=Bs([[.001,0],[.06,0],[.11,.02],[.108,.025],[.06,.007],[.001,.006]],de("#f6f3ec",.2),0,0,0);i.add(s);let r=dd(i,14,"#e9f7fc",.03);return{ik(a,o){n.scale.x=n.scale.z=1+.2*Math.sin(o*37);let l=A(t.x,1.03,t.z+.08);s.position.copy(l),s.rotation.set(.9,0,.25*Math.sin(o*1.2)),a.hand("L",l.clone().add(A(-.12,-.02,.06)),1);let c=o*5;a.hand("R",l.clone().add(A(.02+.05*Math.cos(c),.04+.03*Math.sin(c),.1)),1),a.grip.L=.8,a.grip.R=.5,r.forEach((h,u)=>{let d=(o*1.9+Fe(u))%1;h.position.set(l.x+(Fe(u*3)-.5)*.18*d*2,l.y+.05*Math.sin(d*we)-.12*d,l.z+(Fe(u*7)-.3)*.1*d),h.scale.setScalar(.014),h.material.opacity=.7*(1-d)})},look:()=>t.clone().add(A(0,-.1,0))}}},water:{clip:"idle",set:"garden",legs:1,cam:[2.8,1.35,-.4,.35,.9],build(i){let e=new _e,t=de("#3f7a86",.35,.4);e.add(gt(.075,.085,.17,t,0,0,0),gt(.011,.016,.26,t,-.15,.03,0,{r:[0,0,.95],n:12}),gt(.032,.014,.03,t,-.262,.112,0,{r:[0,0,.95]}),Ge(new sn(.07,.008,8,24,we),t,0,.085,0)),i.add(e),Rn(i,.42,.62,1.15);let n=[];for(let s=0;s<60;s++){let r=Ge(new Ze(.0065,8,6),de("#cfeaf5",.05,0,{transparent:!0,opacity:.8,envMapIntensity:3}),0,0,0,{c:!1});i.add(r),n.push(r)}return{ik(s,r){let a=A(-.02+.04*Math.sin(r*.8),1.02,.52);e.position.copy(a),e.rotation.set(0,we-.25,.62+.05*Math.sin(r*1.6)),e.updateMatrixWorld();let o=e.localToWorld(A(-.275,.12,0));s.grab("R",e.localToWorld(A(0,.155,0))),s.grab("L",e.localToWorld(A(.06,-.03,-.08))),s.grip.R=.95,s.grip.L=.5,n.forEach((l,c)=>{let h=(r*1.7+Fe(c))%1,u=h*.42;l.position.set(o.x+(.55+.2*(Fe(c*3)-.5))*u,o.y+.1*u-4.9*u*u,o.z+(Fe(c*5)-.5)*.35*u)})},look:()=>A(.35,.55,.6)}}},violin:{clip:"idle",set:"room",legs:1,cam:[2.35,1.5,-.4,.4,1.2],build(i){let e=new _e,t=de("#9a4a1c",.22),n=new Sn;for(let r=0;r<=60;r++){let a=r/60*2*we,o=Math.cos(a)*.175,l=Math.abs(Math.sin(a)),c=(o<0?.1:.083)-.036*Math.exp(-Math.pow((o+.005)/.045,2));n[r?"lineTo":"moveTo"](Math.sin(a)*c/Math.max(l,.01)*l,o)}e.add(Ge(new un(n,{depth:.028,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:2}),t,0,0,-.014),nt(.024,.27,.014,de("#191512",.35),0,.18,.03,{b:.004}),nt(.022,.1,.03,de("#5f2c12",.35),0,.36,.01),nt(.045,.006,.02,de("#e3c89a",.6),0,-.02,.035));for(let r=0;r<4;r++)e.add(gt(7e-4,7e-4,.43,kn(),-.007+r*.0047,.14,.043,{n:5}));i.add(e);let s=new _e;return s.add(gt(.0035,.0035,.7,de("#4a2412",.35),0,0,.012,{n:8}),nt(.008,.66,.0012,de("#f2ecd9",.8),0,0,-.004)),i.add(s),{ik(r,a){let o=r.wp[r.ix.head],l=r.wp[r.ix["uparm.L"]],c=A(.035,1.02,0),h=o.clone().add(A(.045,-.105,.055)),u=A(.62,-.06,.78).normalize(),d=A(-.35,.9,.25).normalize(),f=d.clone().addScaledVector(u,-d.dot(u)).normalize(),p=u.clone().cross(f);e.quaternion.setFromRotationMatrix(new ct().makeBasis(p,u,f)),e.position.copy(h).addScaledVector(u,.17).addScaledVector(f,-.03),e.updateMatrixWorld(),r.grab("L",e.localToWorld(A(0,.3,0)),1,r.wp[r.ix["uparm.L"]].clone().add(A(.1,-.6,.25))),r.grip.L=.85+.1*Math.sin(a*9);let x=Math.sin(a*2.4+Math.sin(a*.9)),m=e.localToWorld(A(0,.035,.05)),g=p.clone().multiplyScalar(-1).addScaledVector(f,.18*Math.sin(a*.8)).normalize();s.quaternion.setFromUnitVectors(A(0,1,0),g),s.position.copy(m).addScaledVector(g,.12+.22*x);let v=s.position.clone().addScaledVector(g,.32);r.grab("R",v,1,r.wp[r.ix["uparm.R"]].clone().add(A(-.6,-.15,.15))),r.grip.R=.8},look:r=>null,eyes:.5}}},piano:{clip:"piano",set:"room",seat:1,at:()=>A(0,0,.2),yaw:-.75,cam:[2.7,1.75,.62,.2,.92],build(i,e){let t=new _e,n=de("#0f1012",.12);t.add(nt(1.45,.95,.32,n,0,.48,.72,{b:.02}),nt(1.45,.06,.3,n,0,.66,.47),nt(1.45,.1,.03,n,0,.72,.6));for(let o of[-1,1])t.add(nt(.05,.66,.28,n,o*.69,.33,.45));let s=new cn(Ns(.0225,.02,.15,.002,1),de("#f7f4ec",.2),52),r=new cn(Ns(.012,.018,.09,.002,1),de("#111",.3),52);t.add(s,r,nt(.6,.05,.32,de("#241a14",.6),0,.46,-.05,{b:.02}));for(let o of[-1,1])t.add(gt(.02,.02,.45,n,o*.24,.22,-.05));t.rotation.y=-.75,t.position.set(0,0,.2),i.add(t);let a=new Ct;return{ik(o,l){let c=[];for(let[h,u]of[["L",1],["R",-1]]){let d=h==="L"?1.6:3.2,f=Math.floor(l*d),p=l*d-f,x=u*(.16+.2*Fe(f*1.7+u)),m=u*(.16+.2*Fe((f-1)*1.7+u)),g=kt(m,x,ve(p*1.8)),v=.03*Math.sin(jn(p*1.4)*we);o.hand(h,t.localToWorld(A(g,.765+v,.285)),1),o.grip[h]=.35+.12*Math.sin(l*11+u),p>.55&&c.push(g)}for(let h=0;h<52;h++){let u=(h-25.5)*.0265,d=c.some(f=>Math.abs(f-u)<.05&&h%2===0);a.position.set(u,.7-(d?.008:0),.43),a.updateMatrix(),s.setMatrixAt(h,a.matrix),a.position.set(u+.013,[2,6].includes(h%7)?-1:.714,.46),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0},look:()=>t.localToWorld(A(0,.7,.42))}}},guitar:{clip:"idle",set:"room",seat:1,seatH:.47,at:()=>A(0,0,.5),cam:[2.3,1.25,-.45,.35,.92],aim:"chest",build(i){si(i,0,.5);let e=new _e,t=de("#c98a48",.25),n=new Sn;for(let s=0;s<=60;s++){let r=s/60*2*we,a=Math.cos(r)*.24,o=(a<0?.19:.145)*Math.sqrt(Math.max(0,1-Math.pow(a/.24,2)))*(1-.24*Math.exp(-Math.pow((a-.045)/.06,2)));n[s?"lineTo":"moveTo"](Math.sign(Math.sin(r)||1)*o,a)}e.add(Ge(new un(n,{depth:.09,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004}),t,0,0,-.045),Ge(new Un(.047,32),de("#1a120b",.9),0,.05,.0502),nt(.05,.42,.022,de("#3a2416",.4),0,.4,.045,{b:.006}),nt(.066,.13,.018,de("#3a2416",.4),0,.67,.035),nt(.13,.014,.012,de("#3a2416",.4),0,-.1,.054));for(let s=0;s<6;s++)e.add(gt(8e-4,8e-4,.72,kn(),-.018+s*.0072,.25,.062,{n:5}));return i.add(e),{ik(s,r){e.position.set(-.09,.8,.5+.27),e.rotation.set(-.14,.1,-1.12),e.updateMatrixWorld();let a=Math.sin(r*7.4)*(.6+.4*Math.sin(r*1.85));s.hand("R",e.localToWorld(A(0+.055*a,-.02,.1)).add(A(-.07,.045,-.02)),1);let o=[.42,.5,.36,.46][Math.floor(r/2)%4],l=[.46,.42,.5,.36][Math.floor(r/2)%4],c=ve(r%2/.35);s.grab("L",e.localToWorld(A(0,kt(l,o,c),.03))),s.grip.L=.95,s.grip.R=.5},look:s=>Math.sin(s*.4)>.3?null:e.localToWorld(A(0,.4,.05))}}},drums:{clip:"drums",set:"room",seat:1,seatH:.5,at:()=>A(0,0,.2),cam:[2.9,1.55,-.45,.4,.95],build(i){let e=[],t=(a,o,l,c,h,u)=>{let d=new _e;d.add(gt(c,c,h,de(u,.25,.2),0,0,0),gt(c*.985,c*.985,.006,de("#f7f4ec",.5),0,h/2+.002,0),Ge(new sn(c,.008,8,40).rotateX(we/2),kn(),0,h/2,0)),d.position.set(a,o,l),i.add(d),e.push(d)};t(0,.68,.72,.17,.14,"#a32c26"),t(-.4,.72,.78,.15,.2,"#a32c26"),t(.4,.72,.78,.15,.2,"#a32c26");let n=gt(.28,.28,.36,de("#a32c26",.25,.2),0,.3,1.05,{r:[we/2,0,0]});i.add(n,gt(.27,.27,.005,de("#f7f4ec",.5),0,.3,1.235,{r:[we/2,0,0]}),gt(.17,.17,.45,de("#1c1c1e",.7),0,.25,.18));for(let a of[-1,1])i.add(gt(.01,.01,1.15,kn(),a*.62,.57,.75,{n:8}));let s=[-1,1].map(a=>{let o=Ge(new Tt(.03,.21,.022,40,1),de("#d8a93c",.22,1),a*.62,1.15,.75);return i.add(o),o}),r=[0,1].map(()=>{let a=gt(.005,.0075,.36,Lt("plank",1),0,0,0,{n:8});return i.add(a),a});return{ik(a,o){[["L",1,0],["R",-1,.5]].forEach(([l,c,h],u)=>{let d=o*2.7+h,f=Math.floor(d),p=d-f,x=T=>{let S=Fe(T*2.3+u*7);return S<.5?A(c*.05,.755,.74):S<.8?A(c*.4,.825,.78):A(c*.55,1.165,.75)},m=x(f),g=x(f-1),v=Math.sin(jn(p)*we),y=g.lerp(m,ve(p,0,.75)).add(A(0,.2*v,0)),_=y.clone().add(A(-c*-.06,.05+.05*v,-.3));a.grab(l,_),a.grip[l]=.95,r[u].position.copy(y).lerp(_,.45),r[u].quaternion.setFromUnitVectors(A(0,1,0),y.clone().sub(_).normalize()),m.y>1&&p<.4&&(s[c>0?1:0].rotation.z=.12*Math.sin(p*30)*(1-p*2))})},look:()=>A(0,.78,.75)}}},kick:{clip:"kick",set:"park",legs:0,once:1,len:4.6,cam:[4.6,1.35,1.15,.85,.75],build(i,e,t){let n=xc(i,0);return{time:s=>s%4.6*.82,ik(s,r){let a=r%4.6,o=2.62,l=s.wp[s.ix["toe.R"]].clone();!this.f0||Math.abs(a-o)<.02;let c=A(-.05,.11,.62),h=.11,u;if(a<o)u=c.clone();else if(Or.kick){u=A(),Os("kick",0,a-o,u,n.quaternion),u.add(A(c.x,0,c.z)),n.position.copy(u),this.p=u;return}else{let d=a-o,f=9.5,p=4.2,x=h+p*d-4.9*d*d,m=2*p/9.8;if(d>m){let g=d-m,v=p*.55;x=h+v*g-4.9*g*g,x<h&&(x=h+Math.max(0,.3*Math.sin((g-2*v/9.8)*8)*Math.exp(-(g-2*v/9.8)*3)))}u=A(c.x+.3*d,Math.max(h,x),c.z+f*(1-Math.exp(-d*.55))/.55)}n.position.copy(u),n.rotation.x=a<o?0:(a-o)*14,this.p=u},look(){return this.p}}}},dribble:{clip:"idle",set:"park",legs:.8,cam:[3.2,1.3,-.5,.4,.95],build(i,e,t){let n=xc(i,1),s=1.55;return{ik(r,a){let o=a*s%1,l=o<.5?kt(.95,.12,1-Math.pow(1-o*2,1)*1+0):0,c=.12+(.95-.12)*(1-Math.pow(1-2*Math.abs(o-.5)*1,2)*1),h=.12+.83*(1-Math.pow(1-Math.abs(2*o-1),2)),u=A(-.3,h,.38);n.position.copy(u),n.rotation.x=a*3;let d=Math.max(.93,Math.min(1.12,h+.12));r.hand("R",A(-.28,Math.abs(2*o-1)>.72?h+.13:.98+.06*Math.cos(o*6.28),.3),1),r.grip.R=.12},look:()=>A(-.3,.5,.4)}}},pick:{clip:"pick",set:"room",legs:0,once:1,len:6.4,at:()=>A(0,0,.4),cam:[3.3,1.3,-.5,.35,.85],build(i){let e=new _e;return e.add(nt(.4,.28,.3,Lt("plaster",1,1,{color:"#c79a63"}),0,.14,0,{b:.006}),nt(.405,.002,.055,de("#e0c394",.5),0,.281,0)),i.add(e),{time:t=>Math.min(t,4.2),ik(t,n){let s=Math.min(n,4.7),r=t.hold("L",A()),a=t.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=A(0,0,.4+.42),c=A(.02,0,.4+.55),h=ve(s,2.1,2.6),u=ve(s,4.9,5.4),d=l.clone();s>=2.3&&s<5.25?(d=o.clone().add(A(0,-.16,.03)),d.y=Math.max(0,d.y)):s>=5.25&&(d=(this.e||c).clone().setY(0)),s>=2.3&&s<5.25&&(this.e=d.clone()),e.position.copy(d);let f=ve(s,1.3,2.1)*(1-ve(s,5.2,5.8));t.hand("L",d.clone().add(A(.235,.15,-.04)),f),t.hand("R",d.clone().add(A(-.235,.15,-.04)),f),t.grip.L=t.grip.R=.25},look:()=>e.position.clone().add(A(0,.2,0))}}},axe:{clip:"axe",set:"park",legs:0,cam:[3.7,1.4,-.5,.35,.95],build(i){let e=new _e;e.add(gt(.013,.016,.75,Lt("plank",1),0,.35,0,{n:12}),nt(.03,.09,.17,de("#8a2f28",.35,.6),0,.71,.03,{b:.008}),nt(.012,.1,.03,kn(),0,.71,.125,{b:.004})),i.add(e),i.add(Ge(new Tt(.24,.27,.4,28),Lt("bark",2,1),0,.2,.85),gt(.235,.235,.01,Lt("plank",1),0,.402,.85));let t=[-1,1].map(n=>{let s=Ge(new Tt(.085,.085,.32,20,1,!1,n>0?0:we,we),Lt("bark",1,1),0,.565,.85);return i.add(s),s});return{ik(n,s){let r=n.hold("L",A()),a=n.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=s%2.2/2.2,c=ve(l,.05,.55)*(1-ve(l,.62,.76)),h=A(0,kt(.95,1.75,c),kt(.36,.02,c)),u=A(0,kt(-.25,.75,c),kt(1,-.65,c)).normalize();e.position.copy(h).addScaledVector(u,-.12),e.quaternion.setFromRotationMatrix(new ct().lookAt(A(),u,A(0,1,0))).multiply(Ut(1,0,0,-we/2)),e.quaternion.setFromUnitVectors(A(0,1,0),u),n.grab("R",h.clone().addScaledVector(u,.14)),n.grab("L",h.clone().addScaledVector(u,-.06)),n.grip.L=n.grip.R=1;let d=s%4.4,f=d>1.67?ve(d,1.67,1.95):0;t.forEach((p,x)=>{let m=x?1:-1;p.position.set(m*f*.34,.565+.12*Math.sin(f*we)-f*.3*(f>.99?1:f),.85),p.rotation.z=-m*f*1.4})},look:()=>A(0,.6,.85)}}},wave:{clip:"idle",legs:1,cam:[2.7,1.45,-.3,.3,1.12],gaze:"cam",smile:.8,build(){return{ik(i,e){let t=i.wp[i.ix["uparm.R"]],n=ve(e,0,.7),s=t.clone().add(A(-.2+.13*Math.sin(e*7),.43,.2));i.hand("R",s,n,t.clone().add(A(-.5,-.05,.1))),i.grip.R=.03;let r=i.ix["hand.R"];i.turn(r,Ut(0,0,1,.35*Math.sin(e*7-.6)*n))}}}},clap:{clip:"idle",legs:1,cam:[2.6,1.45,-.35,.35,1.1],gaze:"cam",smile:.8,build(){return{ik(i,e){let t=e*3.1%1,n=.045+.14*Math.pow(Math.abs(Math.cos(t*we)),1.4),s=i.wp[i.ix.spine01].clone().add(A(0,-.08+.02*Math.sin(e*3),.36));i.hand("L",s.clone().add(A(n,0,-.04)),1),i.hand("R",s.clone().add(A(-n,.01,-.04)),1),i.grip.L=i.grip.R=.05}}}},sleep:{clip:"idle",set:"bedroom",lie:1,cam:[2.7,1.75,.75,.45,.55],shut:1,build(i,e){let t=Lt("cloth",3,3,{color:"#8fa6bd",rough:.95});t.side=mt;let n=new je(1.72,1.45,60,50).rotateX(-we/2),s=n.attributes.position,r=s.array.slice(),a=Ge(n,t,e.lie.x,.57,e.lie.z+.45);return i.add(a),{ik(o,l){let c=.5+.5*Math.sin(l*1.35);for(let h=0;h<s.count;h++){let u=r[h*3],d=r[h*3+2],f=Math.exp(-Math.pow(u/.31,4))*(.255+.018*c*Math.exp(-Math.pow((d+.55)/.3,2))-.05*ve(d,-.1,.35)*(1-ve(d,.42,.6)))+Math.exp(-Math.pow(u/.2,4)-Math.pow((d-.56)/.13,2))*.12,p=Math.max(0,Math.abs(u)-.8);s.setY(h,f+.012*Math.sin(u*14+d*5)+.01*Math.sin(d*17+u*4)-p*2.2)}s.needsUpdate=!0,n.computeVertexNormals()}}}},sit:{clip:"idle",set:"room",seat:1,at:i=>i.seat?i.seat.clone().setY(0):A(0,0,.1),seatH:.55,cam:[2.7,1.3,-.35,.3,.85],build(i,e){return e.seat||($h(i,0,.02).position.y=(e.gy||0)+.07),{ik(t,n){for(let[s,r]of[["L",1],["R",-1]]){let a=t.wp[t.ix["shin."+s]];t.hand(s,a.clone().add(A(r*.035,.165,-.19)),1),t.grip[s]=.28}}}}},laugh:{clip:"laugh",legs:0,cam:[2.7,1.45,-.3,.35,1.12],smile:1,mouth:i=>.35+.35*Math.abs(Math.sin(i*9))},cry:{clip:"cry",legs:0,cam:[2.5,1.4,-.4,.2,1.1],sad:1,shut:.6},sad:{clip:"cry2",legs:0,cam:[2.5,1.45,-.35,.25,1.15],sad:1},angry:{clip:"angry",legs:0,cam:[2.9,1.45,-.35,.35,1.1],frown:1,talk:1},jump:{clip:"jump",legs:0,cam:[3.6,1.2,-.4,.4,.95],set:"park",smile:.6,air:1},dance:{clip:"dance2",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},dance2:{clip:"dance",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},stretch:{clip:"stretch",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park"},exercise:{clip:"jacks",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park",air:1},box:{clip:"box",legs:0,cam:[3.3,1.35,-.5,.4,.98],grip:1.15,frown:.4}},xc=(i,e)=>{let t=Ur(256,128,(s,r,a)=>{if(s.fillStyle=e?"#d9762b":"#f7f7f4",s.fillRect(0,0,r,a),e){s.strokeStyle="#2a1a10",s.lineWidth=2.5,s.beginPath(),s.moveTo(0,a/2),s.lineTo(r,a/2);for(let o=0;o<4;o++)s.moveTo(o*64,0),s.lineTo(o*64,a);s.stroke()}else{s.fillStyle="#1d1f22";for(let o=0;o<4;o++)for(let l=0;l<5;l++){s.beginPath();let c=(l+.5*(o%2))*r/5+12,h=(o+.5)*a/4,u=1/Math.max(.35,Math.sin((o+.5)/4*we));for(let d=0;d<6;d++)s.lineTo(c+Math.cos(d*1.257)*10*u,h+Math.sin(d*1.257)*10);s.fill()}}}),n=Ge(new Ze(.115,36,24),new Bt({map:t,roughness:.45}),0,.115,.6);return i.add(n),n};function eo(i,e,t,n,s,r,a,o){return{ik(l,c){let[h,u]=t(c),d=typeof r=="function"?r(c):r,f=typeof a=="function"?-a(c):a*-Math.sin(c*2.2),p=l.gp;h.add(p),u.add(p);let x=u.clone().sub(h).normalize();if(l.turn(l.ix.spine05,Ut(1,0,0,d*.45)),l.turn(l.ix.spine03,Ut(1,0,0,d*.55)),l.turn(l.ix.spine03,Ut(0,1,0,f*.6)),l.turn(l.ix.spine01,Ut(0,1,0,f*.4)),i.position.copy(h),i.quaternion.setFromUnitVectors(A(0,1,0),x),o){let v=A(1,0,0).addScaledVector(x,-x.x).normalize();i.quaternion.setFromRotationMatrix(new ct().makeBasis(v,x,v.clone().cross(x)))}let m=h.clone().addScaledVector(x,n*l.H/1.75),g=h.clone().addScaledVector(x,s*l.H/1.75);l.grab("L",m),l.grab("R",g),l.grip.L=l.grip.R=.95,this.e=h,e&&e.forEach((v,y)=>{let _=(c*.9+Fe(y))%1;v.position.set(h.x+(Fe(y*3)-.5)*.5,.03+_*.16,h.z+(Fe(y*5)-.5)*.4),v.scale.setScalar(.07+_*.2),v.material.opacity=.14*Math.sin(_*we)})},look(){return this.e||A(0,0,.8)}}}var Nr=(i,e,t,n)=>gt(i,i,e,t,0,0,0,{n:10,...n}),Ka=(i,e,t,n=0)=>A(n,t,e).applyQuaternion(i.wr[i.ix.head]).add(i.wp[i.ix.head]),ja=(i,e,t,n=.5)=>{i.position.copy(e).lerp(t,n),i.quaternion.setFromUnitVectors(A(0,1,0),t.clone().sub(e).normalize())},id=i=>i.hold("L",A()).add(i.hold("R",A())).multiplyScalar(.5),Zf=(i,e,t,n,s,r,a,o)=>({ik(l,c){let h=Math.sin(c*a),u=Ka(l,t+.004*h,n+r[1]*h,s+r[0]*h);l.grab(e,u.clone().add(A(e==="R"?-.075:.075,-.045,.03))),l.grip[e]=.85,ja(i,l.hold(e,A()),u,.55)}}),W_=["#c9743f","#4f86b5","#d9b04a","#5f9a6a"];Object.assign(Xi,{tower:{clip:"kick",set:"park",legs:0,once:1,len:6.4,ahead:2.1,cam:[6.6,1.6,1.25,.8,.8],build(i){let e=xc(i,0),t=Array.from({length:10},(s,r)=>{let a=nt(.3,.3,.3,de(W_[r%4],.7),0,0,0,{b:.012});return i.add(a),a}),n=2.62;return{time:s=>Math.min(s%6.4,3.7)*.82,ik(s,r){let a=r%6.4,o=A();Os("tower",0,Math.max(0,a-n),o,e.quaternion),e.position.copy(o).add(A(-.05,0,.62)),t.forEach((l,c)=>{Os("tower",c+1,Math.max(0,a-n),l.position,l.quaternion),l.position.add(A(-.05,0,.62))}),this.p=e.position.clone()},look(){return this.p}}}},bowl:{clip:"idle",set:"room",legs:.6,once:1,len:6.2,at:()=>A(-.1,0,-1.5),ahead:2.2,cam:[4.8,1.8,-.03,-.12,.35],smile:.7,build(i){let e=Ge(new Ze(.108,34,22),de("#28407e",.18,.1));i.add(e),i.add(nt(1.15,.014,5.2,de("#dcb57c",.3),-.15,.014,.55,{b:.002}));let t=[[0,0],[.055,0],[.06,.06],[.045,.14],[.024,.22],[.022,.26],[.033,.31],[.03,.36],[0,.38]].map(l=>new le(l[0],l[1])),n=new ws(new Ms(t.slice(1,-1)).getPoints(24),22),s=de("#fbf8f2",.25),r=de("#c3342c",.4),a=Array.from({length:10},()=>{let l=new _e;return l.add(Ge(n,s),Ge(new Tt(.0235,.0245,.014,20),r,0,.235,0)),i.add(l),l}),o=1.55;return{ik(l,c){let h=c%6.2,u=l.gp,d=u.x+.02-.19,f=u.z+.62,p=ve(h,.2,.95)*(1-ve(h,1.05,1.55)),x=h<o?kt(.25,-1,p):.55*(1-ve(h,2.1,3)),m=ve(h,.7,1.45)*(1-ve(h,1.9,2.8));l.turn(l.ix.spine05,Ut(1,0,0,.62*m)),l.turn(l.ix.spine03,Ut(1,0,0,.35*m));let g=l.wp[l.ix["uparm.R"]],v=A(d,Math.max(.2,g.y-.56*Math.cos(x)),g.z+.56*Math.sin(x));if(h<o){let _=ve(h,1.3,1.55);v.lerp(A(d,.24,f),_)}l.grab("R",v,h<2.6?1:1-ve(h,2.6,3.2)),l.grip.R=h<o?.55:.25,h<o?l.hold("R",e.position).add(A(0,-.05,.02)):(Os("bowl",0,h-o,e.position,e.quaternion),e.position.add(A(d,.022,f)));let y=Math.max(0,h-o);a.forEach((_,T)=>{Os("bowl",T+1,y,_.position,_.quaternion),_.position.add(A(d,.022,f))}),this.p=h<o?A(d,.3,f+4):e.position.clone()},look(){return this.p}}}},domino:{clip:"idle",set:"dining",legs:1,len:6,at:()=>A(.3,0,.4),cam:[2.2,1.6,-.4,.35,.98],aim:"hands",smile:.6,build(i,e){let t=e.desk,n=Array.from({length:26},(s,r)=>{let a=nt(.029,.06,.009,de(["#f4efe4","#d8463b","#3f7fb8","#e0ab35"][r%4],.35),0,0,0,{b:.0015});return i.add(a),a});return{ik(s,r){let a=r%6,o=Math.max(0,a-1.25),l=A(0,t.y,t.z-.18);n.forEach((f,p)=>{Os("domino",p,o,f.position,f.quaternion),f.position.add(l)});let c=l.clone().add(A(.66,.055,-.02)),h=ve(a,.4,1.15)*(1-ve(a,1.6,2.4)),u=A(.52,t.y+.22,t.z-.5).lerp(c,h);s.turn(s.ix.spine05,Ut(1,0,0,.2)),s.hand("L",u.add(A(.07,.03,-.05)),1),s.grip.L=.45,s.hand("R",A(.05,t.y+.04,t.z-.38),1),s.grip.R=.15;let d=0;for(;d<25&&Or.domino&&o>.3+d*.069;)d++;this.p=n[d].position.clone()},look(){return this.p},spot:A(0,t.y+.1,t.z-.15)}}},sew:{clip:"idle",set:"room",seat:1,seatH:.55,at:i=>i.seat?i.seat.clone().setY(0):A(),cam:[2.1,1.4,-.4,.35,.95],aim:"chest",build(i){let e=new je(.34,.3,14,12),t=e.attributes.position;for(let o=0;o<t.count;o++)t.setZ(o,.02*Math.sin(t.getX(o)*22)+.015*Math.sin(t.getY(o)*31)-.35*t.getX(o)*t.getX(o));e.computeVertexNormals();let n=Lt("cloth",2,2,{color:"#c9566b"});n.side=mt;let s=Ge(e,n),r=Nr(.0012,.05,kn()),a=Ge(new Tt(9e-4,9e-4,1,6),de("#fff",.8));return i.add(s,r,a),{ik(o,l){let c=o.gp,h=A(c.x+.05,.86,c.z+.36);s.position.copy(h),s.rotation.set(-1.05,0,.1),o.grab("L",h.clone().add(A(.13,-.02,-.02)));let u=l%2.2/2.2,d=ve(u,.25,.6)*(1-ve(u,.72,.98)),f=h.clone().add(A(-.02-.26*d,.03+.17*d,.01+.03*d));o.grab("R",f.clone().add(A(-.03,.015,-.01))),o.grip.R=.9,o.grip.L=.7,r.position.copy(f),r.rotation.set(.3,0,.9);let p=h.clone().add(A(-.02,.01,0)),x=f.distanceTo(p);a.scale.y=Math.max(.01,x),ja(a,p,f)},look:(o,l)=>A(l.gp.x+.04,.88,l.gp.z+.36)}}},shake:{clip:"idle",legs:1,cam:[2.7,1.45,-.25,.3,1.12],smile:.9,build(i,e){return{ik(t,n){let s=t.gyaw,r=ve(n,.3,1.1)*(1-ve(n%7,5.6,6.6)*(n>5?1:0)),a=t.gp.clone().add(A(Math.sin(s)*.37,1+.035*Math.sin(n*9)*ve(n,1.1,1.4)*(1-ve(n,3.4,4))*r,Math.cos(s)*.37));t.grab("R",a,r),t.grip.R=.3+.45*r}}}},dough:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.08],aim:"hands",build(i){let e=A(.52,.915,.55),t=de("#efdcb4",.75),n=Ge(new Ze(.12,40,26),t,e.x,e.y+.05,e.z);return i.add(n,Ge(new Un(.27,40).rotateX(-we/2),de("#fbf7ee",.95,0,{transparent:!0,opacity:.75}),e.x,e.y+.002,e.z,{c:!1})),{ik(s,r){let a=r*.75%1,o=Math.pow(Math.sin(a*we),2),l=.07*Math.sin(a*2*we);n.scale.set(1.05+.22*o,.62-.24*o,1+.28*o),n.position.set(e.x,e.y+.062-.02*o,e.z+l*.5),n.rotation.y=Math.floor(r*.75)*.8+a*.2,s.turn(s.ix.spine03,Ut(1,0,0,.1+.12*o));for(let[c,h]of[["L",1],["R",-1]])s.hand(c,A(e.x+h*.055,e.y+.15-.055*o,e.z-.12+l),1),s.grip[c]=.35},look:()=>e.clone(),spot:e.clone().add(A(0,.1,0))}}},plant:{clip:"plant",set:"garden",legs:0,cam:[3.2,1.25,-.5,.4,.62],build(i){let e=Rn(i,.02,.55,.55);return e.position.y=-.1,i.add(Ge(new Un(.36,28).rotateX(-we/2),Lt("sand",2,2,{color:"#6b4a32",rough:1,bump:4}),.02,.014,.55,{c:!1})),{ik(t,n){let s=.05*Math.sin(n*2.6);for(let[r,a]of[["L",1],["R",-1]])t.hand(r,A(.02+a*(.13+s*.6),.13+.03*Math.cos(n*2.6+a),.5+s*a),.9),t.grip[r]=.4},look:()=>A(.02,.1,.55)}}},planttree:{clip:"plant",set:"field",legs:0,cam:[3.6,1.3,-.5,.4,.72],build(i){return rc(i,.34,.5,1.25,.17).children.forEach((t,n)=>{n>0&&n<6&&(t.visible=!1)}),i.add(Ge(new Ze(.34,24,12),Lt("sand",2,2,{color:"#5d4029",rough:1,bump:4}),.34,-.03,.5,{s:[1,.32,1]})),{ik(t,n){let s=.05*Math.sin(n*2.2);for(let[r,a]of[["L",1],["R",-1]])t.hand(r,A(.3+a*(.15+s*.5),.16+.03*Math.cos(n*2.2+a),.45+s*a),.9),t.grip[r]=.35},look:()=>A(.34,.2,.5)}}},hat:{clip:"hat",legs:1,once:1,cam:[2.3,1.5,-.3,.35,1.3],smile:.8,build(i){let e=Lt("cloth",2,2,{color:"#2f4f77"}),t=new _e,n=Ge(new Ze(.105,30,16,0,7,0,we/2),e,0,0,0,{s:[.96,.92,1.12]}),s=Ge(new Tt(.1,.1,.007,30,1,!1,-we/2,we),e,0,.004,.085,{s:[.92,1,1.05]});return t.add(n,s),i.add(t),{time:r=>Math.min(r,2.75),ik(r,a){let o=Ka(r,.004,.064),l=ve(a,1.2,1.75);if(a<1.75&&a>.45){let c=id(r).add(A(0,.02,0));t.position.copy(c).lerp(o,l)}else t.position.copy(a<=.45?id(r).add(A(0,.05,.05)):o);t.quaternion.copy(r.wr[r.ix.head]),r.grip.L=r.grip.R=a<2?.7:.3}}}},fish:{clip:"idle",set:"beach",legs:1,at:()=>A(0,0,-6.6),yaw:we*.86,cam:[4.4,1.75,.75,.35,1.05],build(i){let e=Ge(new Tt(.004,.013,2.3,10),Lt("plank",1,1,{color:"#8a5a34"})),t=Ge(new Tt(.0022,.0022,1,6),de("#eef3f6",.4)),n=Ge(new Ze(.045,16,12),de("#e0392f",.35));return i.add(e,t,n),{ik(s,r){let a=s.gp,o=.22*Math.pow(Math.max(0,Math.sin(r*.8)),8),l=A(a.x+.02,1.02,a.z-.36),c=A(.16,.62+o,-1).normalize(),h=l.clone().addScaledVector(c,2.1);e.position.copy(l).addScaledVector(c,.95),e.quaternion.setFromUnitVectors(A(0,1,0),c),s.grab("R",l.clone().addScaledVector(c,.1)),s.grab("L",l.clone().addScaledVector(c,-.13)),s.grip.L=s.grip.R=.95,n.position.set(h.x+.1,.05+.025*Math.sin(r*2.3)-o*.3,h.z-3.2),t.scale.y=n.position.distanceTo(h),ja(t,h,n.position),this.b=n.position},look(){return this.b||A(0,0,-12)}}}},film:{clip:"idle",legs:1,cam:[2.3,1.5,-.55,-.1,1.25],build(i){let e=new _e;return e.add(nt(.155,.076,.01,de("#15171a",.2,.4),0,0,0,{b:.004}),gt(.011,.011,.004,de("#2b3340",.05,.6),-.055,.018,.007,{r:[we/2,0,0]})),i.add(e),{ik(t,n){let s=.35*Math.sin(n*.55);t.turn(t.ix.spine03,Ut(0,1,0,s*.5));let r=Ka(t,.36,-.02);e.position.copy(r),e.rotation.set(0,t.gyaw+s*.5,0),e.updateMatrixWorld(),t.grab("R",e.localToWorld(A(-.085,-.012,-.012))),t.grab("L",e.localToWorld(A(.085,-.012,-.012))),t.grip.L=t.grip.R=.6,this.p=r},look(){return this.p}}}},text:{clip:"idle",legs:1,cam:[1.9,1.5,-.4,.3,1.28],aim:"chest",build(i){let e=new _e;return e.add(nt(.074,.152,.009,de("#15171a",.2,.4),0,0,0,{b:.004}),Ge(new je(.066,.14),new Wt({color:"#dfeaf6"}),0,0,.0052,{c:!1,v:!1})),i.add(e),{ik(t,n){let s=t.wp[t.ix.spine01].clone().add(A(-.02,.02,.31).applyAxisAngle(A(0,1,0),t.gyaw));e.position.copy(s),e.rotation.set(-.75,t.gyaw+we,0,"YXZ"),t.grab("L",s.clone().add(A(.03,-.035,0))),t.grab("R",s.clone().add(A(-.045+.012*Math.sin(n*9),-.01+.03*Math.sin(n*5.3),.012))),t.grip.L=.75,t.grip.R=.5,this.c=s},look(){return this.c}}}},teeth:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.35,.3,1.42],aim:"head",build(i){let e=new _e;return e.add(Nr(.005,.17,de("#3a9bd0",.35)),nt(.012,.028,.012,de("#fff",.8),.007,.075,0,{b:.003})),i.add(e),{...Zf(e,"R",.118,-.032,-.005,[.02,.006],15),post(t,n){t.face[t.fi.wide]=.7,t.face[t.fi.jaw]=.09}}}},shave:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.45,.25,1.42],aim:"head",build(i){let e=new _e;return e.add(Nr(.007,.12,de("#2c3440",.3)),nt(.042,.012,.014,kn(),0,.062,0,{b:.003})),i.add(e),Zf(e,"R",.082,-.055,-.062,[.006,.034],2.6)}},comb:{clip:"idle",set:"bedroom",legs:1,cam:[1.8,1.6,-.45,.3,1.42],aim:"head",smile:.5,build(i){let e=new _e;e.add(nt(.012,.17,.006,de("#5a2f1c",.4),0,0,0,{b:.002}));for(let t=0;t<15;t++)e.add(nt(.03,.0025,.003,de("#5a2f1c",.4),-.018,-.075+t*.0107,0,{b:.001}));return i.add(e),{ik(t,n){let s=n*.65%1,r=s<.7?s/.7:1-(s-.7)/.3,a=s<.7?0:.05*Math.sin((s-.7)/.3*we),o=.55-r*1.75,l=Ka(t,.06-r*.16,.135-.1*r*r+a,-.05-.035*r-a);t.grab("R",l.clone().add(A(-.035,0,.015)),1,t.wp[t.ix["uparm.R"]].clone().add(A(-.6,.05,.1))),t.grip.R=.8,ja(e,t.hold("R",A()),l,.6)}}}},archery:{clip:"idle",set:"park",legs:1,cam:[4,1.45,.95,.6,1.05],build(i){let e=Lt("plank",1),t=new _e,n=new ts([A(0,-.72,-.18),A(0,-.45,-.03),A(0,0,0),A(0,.45,-.03),A(0,.72,-.18)]);t.add(Ge(new Ts(n,40,.012,8),e)),i.add(t);let s=[0,1].map(()=>{let a=Ge(new Tt(.0022,.0022,1,6),de("#f4efe2",.6));return i.add(a),a}),r=new _e;return r.add(Nr(.0045,.74,e),Ge(new dn(.01,.03,8),kn(),0,.385,0),nt(.028,.07,.002,de("#c9402f",.7),0,-.33,0,{b:8e-4})),i.add(r),{ik(a,o){let l=o%5,c=ve(l,.6,2.2),h=l>2.7,u=a.gp,d=A(u.x-.62,1.36,u.z+.1),f=A(-1,.02,0).normalize(),p=d.clone().addScaledVector(f,-.22-.44*c*(h?0:1)-(h?.32*(1-ve(l,3,3.8)):0));a.turn(a.ix.spine05,Ut(0,1,0,-1.05)),a.grab("R",d),a.grab("L",h?d.clone().addScaledVector(f,-.5+.25*ve(l,3,4)):p),a.grip.R=.95,a.grip.L=h?.3:.9,t.position.copy(d),t.rotation.set(0,-we/2,0);let x=h?d.clone().addScaledVector(f,-.18):p;s.forEach((v,y)=>{let _=d.clone().add(A(.18,y?.72:-.72,0));v.scale.y=_.distanceTo(x),ja(v,_,x)});let m=h?(l-2.7)*22:0,g=x.clone().addScaledVector(f,.35+m);r.visible=l>.35&&m<30,r.position.copy(g),r.quaternion.setFromUnitVectors(A(0,1,0),f)},look:(a,o)=>A(o.gp.x-6,1.4,o.gp.z)}}},rake:{clip:"idle",set:"garden",legs:1,cam:[4.1,1.45,-.35,.4,.82],build(i){let e=new _e,t=Lt("plank",1),n=de("#4e6a45",.5,.4);e.add(gt(.012,.012,1.5,t,0,.79,0,{n:12}),nt(.36,.022,.022,n,0,.05,0,{b:.006}));for(let o=0;o<11;o++)e.add(gt(.004,.003,.09,n,-.17+o*.034,.005,.012,{n:6}));i.add(e);let s=new cn(new Un(.035,7),de("#c9812f",.8,0,{side:mt}),70),r=new Ct,a=new Le;for(let o=0;o<70;o++)r.position.set((Fe(o)-.5)*1.5,.03+.03*Fe(o*2),.55+Fe(o*3)*.8),r.rotation.set(-1.4+Fe(o*5)*.8,Fe(o*7)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,a.set(["#c9812f","#a8542a","#d9a93f"][o%3]));return s.castShadow=!0,i.add(s),eo(e,null,o=>{let l=o*.55%1,c=l<.62?ve(l,0,.62):1-ve(l,.62,1);return[A(-.03,.05+(l>.62?.12*Math.sin((l-.62)/.38*we):0),1.25-.6*c),A(.16,1.2,.28-.05*c)]},1.18,.74,.24,.05)}},vacuum:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.1,1.45,-.35,.4,.82],build(i){let e=new _e,t=de("#b43a34",.3),n=de("#22252a",.4);return e.add(gt(.014,.014,1.12,kn(),0,.6,0,{n:14}),nt(.3,.07,.2,n,0,.035,.02,{b:.02}),gt(.06,.07,.34,t,0,.42,.05),nt(.03,.16,.03,n,0,1.17,-.02,{b:.01})),i.add(e),eo(e,null,s=>{let r=Math.sin(s*1.7);return[A(-.05+.3*Math.sin(s*.5),0,.85+.3*r),A(.14,1.05,.3+.12*r)]},1.13,.8,.22,.05)}},iron:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.1),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i){i.add(nt(1.25,.035,.36,Lt("cloth",4,2,{color:"#d8dde4"}),0,.88,.66,{b:.015}));for(let r of[-1,1])i.add(gt(.013,.013,1.12,kn(),0,.44,.66,{r:[0,0,r*.72],n:10}));let e=Lt("cloth",4,2,{color:"#6d9ac4"});i.add(nt(.62,.012,.42,e,.02,.905,.66,{b:.005}));let t=new _e,n=new Sn;n.moveTo(-.05,-.1),n.lineTo(.05,-.1),n.quadraticCurveTo(.055,.04,0,.13),n.quadraticCurveTo(-.055,.04,-.05,-.1),t.add(Ge(new un(n,{depth:.05,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005}).rotateX(-we/2),de("#e6e9ee",.3)),nt(.024,.024,.13,de("#2f6fa8",.4),0,.105,.02,{b:.01}),nt(.024,.06,.02,de("#2f6fa8",.4),0,.075,.07,{b:.006})),i.add(t);let s=ud(i,A(0,.94,.66),7,.8);return{ik(r,a){let o=.2*Math.sin(a*1.5),l=.66+.09*Math.sin(a*.75);t.position.set(o,.915,l),t.rotation.y=-we/2+.12*Math.cos(a*.75),t.updateMatrixWorld(),r.turn(r.ix.spine03,Ut(1,0,0,.12)),r.grab("R",t.localToWorld(A(0,.108,.02))),r.hand("L",A(.27,.94,.52),1),r.grip.R=.95,r.grip.L=.15,s(a),this.p=t.position},look(){return this.p},spot:A(0,1,.62)}}},wipe:{clip:"idle",set:"dining",legs:1,at:()=>A(0,0,.44),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i,e){let t=e.desk||A(0,.75,.95),n=nt(.15,.022,.12,Lt("cloth",2,2,{color:"#e0b83f"}),0,0,0,{b:.01});return i.add(n),{ik(s,r){let a=A(-.05+.27*Math.cos(r*2.2),t.y+.012,t.z-.17+.09*Math.sin(r*2.2)+.03*Math.sin(r*.6));n.position.copy(a),n.rotation.y=.3*Math.sin(r*2.2),s.turn(s.ix.spine05,Ut(1,0,0,.22)),s.turn(s.ix.spine03,Ut(1,0,0,.16)),s.hand("R",a.clone().add(A(0,.055,-.1)),1),s.hand("L",A(.34,t.y+.05,t.z-.33),1),s.grip.R=.25,s.grip.L=.15,this.p=a},look(){return this.p},spot:A(0,t.y+.1,t.z-.1)}}},pray:{clip:"idle",legs:1,cam:[2.2,1.48,-.35,.3,1.2],shut:.8,build(){return{ik(i,e){let t=i.wp[i.ix.spine01].clone().add(A(0,.03+.004*Math.sin(e*1.2),.27).applyAxisAngle(A(0,1,0),i.gyaw));for(let[n,s]of[["L",1],["R",-1]]){let r=A(s*.085,0,0).applyAxisAngle(A(0,1,0),i.gyaw);i.hand(n,t.clone().add(r),1,i.wp[i.ix["uparm."+n]].clone().add(A(s*.2,-.7,-.05))),i.grip[n]=.12}i.turn(i.ix.head,Ut(1,0,0,.22))}}}},umbrella:{clip:"walk",go:1,set:"street",cam:[4.1,1.45,.95,.4,1.1],travel:1,build(i){let e=new _e,t=new Ze(.62,8,8,0,7,0,1.12),n=Lt("cloth",3,3,{color:"#b5342f"});return n.side=mt,e.add(Ge(t,n,0,.32,0,{s:[1,.8,1]}),Nr(.008,.95,de("#2a2320",.4))),e.children[1].position.y=.36,i.add(e),{ik(s,r){let a=s.gdir||0,o=s.wp[s.ix["uparm.R"]].clone().add(A(.07,-.2+.012*Math.sin(r*5.7),.3).applyAxisAngle(A(0,1,0),a));s.grab("R",o),s.grip.R=.95,e.position.copy(o),e.rotation.set(.1,0,.03*Math.sin(r*2.8))}}}},swat:{clip:"swat",legs:.8,cam:[2.7,1.5,-.4,.35,1.18],build(i){let e=Ge(new Ze(.006,8,6),de("#111",.5));return i.add(e),{ik(t,n){let s=Ka(t,.3,.02);e.position.copy(s).add(A(.2*Math.sin(n*2.9)+.05*Math.sin(n*17),.13*Math.sin(n*3.7)+.03*Math.sin(n*23),.1*Math.cos(n*2.3))),this.p=e.position},look(){return this.p}}}},baby:{clip:"idle",legs:1,cam:[2.1,1.5,-.4,.3,1.2],smile:.9,build(i){let e=new _e,t=Lt("cloth",3,3,{color:"#f2d9b8"});e.add(Ge(new ys(.075,.2,8,24).rotateZ(we/2),t,.02,0,0,{s:[1,.95,1]}),Ge(new Ze(.057,26,20),de("#d9a27c",.6),-.165,.03,.012),Ge(new Ze(.0615,26,18,0,7,0,1.5),de("#e9bf8f",.9),-.172,.034,.004,{r:[0,0,.9]}));for(let n of[-1,1])e.add(Ge(new sn(.008,.0014,6,14,we),de("#5a3324",.8),-.168+n*.019,.034,.0675,{r:[0,0,we],c:!1}));return i.add(e),{ik(n,s){let r=n.wp[n.ix.spine01].clone().add(A(0,-.07,.21)),a=.09*Math.sin(s*1.5);n.turn(n.ix.spine05,Ut(0,1,0,a)),e.position.copy(r).add(A(a*.4,.01*Math.sin(s*3),0)),e.rotation.set(-.35,0,-.16+a*.4),n.hand("R",e.position.clone().add(A(.07,-.075,-.02)),1,n.wp[n.ix["uparm.R"]].clone().add(A(-.3,-.6,.1))),n.hand("L",e.position.clone().add(A(-.03,-.085,.05)),1,n.wp[n.ix["uparm.L"]].clone().add(A(.35,-.6,.05))),n.grip.L=n.grip.R=.45,this.c=e.position},look(){return this.c.clone().add(A(-.15,.04,.02))}}}},throw:{clip:"throw",set:"park",legs:0,once:1,cam:[4.6,1.4,1.05,.75,.95],build(i){let e=xc(i,1);return e.scale.setScalar(.72),sd(e,3.4,1.5,A(-.15,.32,1),9,0,"throw")}},frisbee:{clip:"frisbee",set:"beach",legs:0,once:1,cam:[4.6,1.4,.85,.6,.95],build(i){let e=Ge(new Tt(.13,.125,.022,36),de("#e2542f",.35));return i.add(e),sd(e,4.6,1.9,A(-.1,.2,1),7,1)}},pitch:{clip:"pitch",set:"park",legs:0,once:1,cam:[4.4,1.4,1,.7,.95],build(i){let e=Ge(new Ze(.037,20,14),de("#f8f6f0",.6));return i.add(e),sd(e,5,2.85,A(0,.1,1),16,0,"pitch")}},toss:{clip:"idle",set:"park",legs:1,cam:[2.8,1.45,-.4,.35,1.1],smile:.7,build(i){let e=Ge(new Ze(.04,22,16),de("#d8382f",.4));return i.add(e),{ik(t,n){let s=n%1.15/1.15,r=t.gp,a=A(r.x-.2,1.08,r.z+.36);t.grab("R",a.clone().add(A(0,s<.14?-.06+s*.9:s>.88?-(s-.88)*.5:0,0)));let o=jn((s-.12)/.78);e.position.copy(a).add(A(0,.045+3*o*(1-o)*.72,0)),(s<.12||s>.9)&&e.position.copy(t.hold("R",A())).add(A(0,.04,0)),t.grip.R=.35,this.p=e.position},look(){return this.p}}}},golf:{clip:"golf",set:"park",legs:0,once:1,cam:[4,1.35,-.35,.2,.9],build(i){let e=new _e;e.add(Nr(.007,.98,kn()),nt(.1,.035,.045,de("#2b2f36",.3,.6),.03,-.49,.01,{b:.01}),gt(.011,.012,.24,de("#1b1b1d",.8),0,.4,0)),i.add(e);let t=Ge(new Ze(.0215,16,12),de("#fff",.4),0,.022,.55);return i.add(t),{time:n=>n%5.2*.95,ik(n,s){let r=s%5.2,a=id(n),o=n.wp[n.ix.spine01],l=a.clone().sub(o).normalize();l.y>-.2;let c=r*.95,h=l.clone().lerp(A(0,-1,.22),c<1.5?.65:.12).normalize();e.position.copy(a).addScaledVector(h,.32),e.quaternion.setFromUnitVectors(A(0,1,0),h.clone().negate()),n.grab("L",a.clone().addScaledVector(h,-.03)),n.grab("R",a.clone().addScaledVector(h,.06)),n.grip.L=n.grip.R=.98;let u=r-2.95;u>0?t.position.set(u*17,.022+u*9-4.9*u*u*1.2,.55):t.position.set(0,.022,.55),t.visible=t.position.y>0}}}},weights:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.5),cam:[4.3,1.4,-.35,.35,1.22],frown:.4,build(i){let e=new _e,t=de("#1d1f23",.5,.3);e.add(gt(.014,.014,1.7,kn(),0,0,0,{r:[0,0,we/2],n:14}));for(let n of[-1,1])for(let[s,r]of[[.7,.2],[.75,.16]])e.add(gt(r,r,.045,t,n*s,0,0,{r:[0,0,we/2],n:36}));return i.add(e),{ik(n,s){let r=s%3.4/3.4,a=ve(r,.08,.42)*(1-ve(r,.62,.95)),o=n.gp,l=n.H*(.83+.345*a),c=o.z+.2-.13*a;e.position.set(o.x,l+.004*Math.sin(s*30)*a,c);for(let[h,u]of[["L",1],["R",-1]])n.grab(h,A(o.x+u*.31,l,c),1,n.wp[n.ix["uparm."+h]].clone().add(A(u*.45,-.5,.2))),n.grip[h]=1.05}}}},flex:{clip:"flex",legs:0,cam:[3.3,1.4,-.35,.35,1.02],grip:1.1},scared:{clip:"scared",legs:.7,cam:[2.6,1.48,-.35,.3,1.15],scare:1},cold:{clip:"cold",legs:.7,set:"park",cam:[2.6,1.48,-.35,.3,1.15],sad:.3,build(i){return{ik(e,t){e.turn(e.ix.spine03,Ut(0,0,1,.012*Math.sin(t*48)))}}}},joy:{clip:"joy",legs:.6,cam:[3.1,1.42,-.35,.35,1.08],smile:1.3},argue:{clip:"argue",legs:.8,cam:[2.6,1.46,-.3,.3,1.15],frown:1,talk:1},hang:{clip:"idle",set:"room",legs:1,yaw:we,at:()=>A(-.42,0,-1.95),cam:[2.9,1.6,.7,.3,1.4],build(i){let e=new _e;return e.add(nt(.36,.46,.03,Lt("plank",1),0,0,0),Ge(new je(.29,.39),de("#e9d9b0",.8),0,0,.018),gt(.07,.07,.002,de("#cf5b3c",.8),.07,.03,.02,{r:[we/2,0,0]})),i.add(e),{ik(t,n){let s=n%9,r=ve(s,.3,1.8),a=.09*Math.sin(s*2.6)*(1-ve(s,3.2,5.6))*r,o=A(-.36,kt(1.25,1.62,r),kt(-2.25,-2.55,r));e.position.copy(o),e.rotation.set(0,0,a),e.updateMatrixWorld();let l=ve(s,6.2,7.4);for(let[c,h]of[["L",-1],["R",1]])t.grab(c,e.localToWorld(A(h*.185,-.03,.02)),1-l),t.grip[c]=.5},look:()=>A(-.36,1.58,-2.55)}}},march:{clip:"march",set:"street",legs:0,cam:[3.9,1.35,-.5,.35,.95],grip:.9},yoga:{clip:"yoga",set:"park",legs:0,cam:[3.6,1.1,-.9,-.3,.5],build(i){return i.add(nt(.75,.012,2.1,de("#7a5aa8",.9),0,.02,.1,{b:.005})),{ik(e){e.grip.L=e.grip.R=.05}}}},lunge:{clip:"lunge",set:"park",legs:0,cam:[3.8,1.25,-.5,.35,.85],grip:.8},taichi:{clip:"taichi",set:"park",legs:0,cam:[3.9,1.35,-.35,.4,.95],grip:.12},hop:{clip:"hop",set:"park",legs:0,cam:[3.7,1.25,-.4,.4,.9],air:1,smile:.8},traffic:{clip:"traffic",set:"street",legs:.4,cam:[3.6,1.45,-.35,.3,1.05],grip:.08}});function sd(i,e,t,n,s,r,a){let o=null,l=null;return{time:c=>c%e,ik(c,h){let u=h%e;if(u<t){c.hold("R",i.position),i.position.y+=r?.02:.03,c.grip.R=.7;let d=c.gp;o=A(d.x-.25,(c.gy||0)+1.65,d.z+.45),t-u<.12&&i.position.lerp(o,ve(1-(t-u)/.12))}else{let d=u-t,f=n.clone().normalize(),p=o||A(-.25,1.65,.45);if(a&&Or[a]){Os(a,0,d,i.position,i.quaternion),i.position.add(A(p.x,0,p.z)),c.grip.R=.15,this.p=i.position;return}i.position.copy(p).addScaledVector(f,s*d),i.position.y-=(r?.9:4.9)*d*d,i.position.y=Math.max(i.position.y,.1),c.grip.R=.15}i.rotation.y=r?h*18:0,i.rotation.x=r?.1:h*9,this.p=i.position},look(){return this.p}}}function Jf(i,e,t,n,s){let r=/code|program|develop|software|app/.test(s||"");i.fillStyle=r?"#12161f":"#fff",i.fillRect(0,0,e,t),i.fillStyle=r?"#1d2432":"#e8ecf2",i.fillRect(0,0,e,30);let a=0,o=11,l=Math.max(0,Math.floor(n/34)-o+2);for(let c=0;c<o;c++){let h=c+l,u=20+Math.floor(Fe(h*3.3)*16),d=Math.min(u,n-h*34);if(d<=0)break;let f=26+(r?Math.floor(Fe(h)*3)*22:0);for(let p=0;p<d;p++){let x=Math.floor(p/5),m=Fe(h*13+x);i.fillStyle=r?["#7fd1ff","#ffb86b","#9be38a","#d7deea"][m*4|0]:"#30353d",Fe(h*7+p)>.13&&i.fillRect(f,52+c*31,10,r?5:4),f+=14}(c===o-1||n-h*34<u)&&(i.fillStyle=r?"#fff":"#1f5fd0",n%10<6&&i.fillRect(f+2,42+c*31,3,18))}}function $f(i,e,t){let n=String(e||"").toLowerCase(),s=i.board,r=1650,a=640,o=[],l=(...x)=>o.push(x),c=(x,m,g,v,y=1)=>{let _=x;for(let T=0;T<v;T++){let S=[],M=22*y;for(let b=0;b<=5;b++)S.push(_+M*(b/5)*.8,m-13*y*Math.abs(Math.sin(b*1.4+T*2.3))-(Fe(T*3.1)>.6&&b===1?13*y:0));o.push(S),_+=M+(Fe(T*5)>.78?16*y:3)}},h=(x,m,g,v,y,_=g)=>{let T=[];for(let S=0;S<=28;S++){let M=v+(y-v)*S/28;T.push(x+Math.cos(M)*g,m+Math.sin(M)*_)}o.push(T)},u=[];if(/math|algebra|number|geometry|equation|calcul/.test(n)){u=[["a\xB2 + b\xB2 = c\xB2",90,120,74]],l(180,540,180,240),l(180,240,600,540),l(600,540,180,540),l(180,500,220,500,220,540),l(820,200,1200,200),l(820,540,820,170),l(780,500,1280,500);{let x=[];for(let m=0;m<=40;m++)x.push(820+m*11,500-Math.pow(m/40,2)*300);o.push(x)}u.push(["a",130,400,54],["b",380,600,54],["c",420,370,54],["y = x\xB2",1290,240,56])}else if(/scien|biolog|cell|chem|physic|plant/.test(n)){u=[["Cell",90,120,78]],h(480,350,260,0,6.283,190),h(480,350,80,0,6.283,64),h(500,356,26,0,6.283);for(let x=0;x<5;x++)h(330+x*75,240+x*97%220,30,0,6.283,15);l(570,330,860,220),l(720,470,890,500),u.push(["nucleus",880,230,54],["membrane",905,515,54]),h(1370,330,34,0,6.283);for(let x=0;x<3;x++){let m=[];for(let g=0;g<=40;g++){let v=g/40*6.283,y=Math.cos(v)*170,_=Math.sin(v)*56,T=x*1.047;m.push(1370+y*Math.cos(T)-_*Math.sin(T),330+y*Math.sin(T)+_*Math.cos(T))}o.push(m)}}else if(/english|alphabet|letter|grammar|language|bangla/.test(n))u=[["A a",110,230,150],["B b",470,230,150],["C c",830,230,150],["The cat sat on the mat.",110,470,80]],l(100,500,1e3,500),l(1200,180,1500,180,1500,420,1200,420,1200,180);else if(/histor|geograph|map|world|earth/.test(n)){u=[["The Earth",90,120,74]],h(470,370,210,0,6.283);for(let x of[.35,.7])h(470,370,210*x,0,6.283,210);l(260,370,680,370),l(290,270,650,270),l(290,470,650,470),u.push(["equator",730,385,54]),l(690,370,720,370)}else if(/code|program|comput/.test(n))u=[["for i in range(3):",100,170,72],["    print(i)",100,280,72],["0",980,170,72],["1",980,270,72],["2",980,370,72]];else{let x=String(e||"").replace(/[^\p{L}\p{N} ,.!?'-]/gu,"").trim().slice(0,26);u=[[x?x[0].toUpperCase()+x.slice(1):"Lesson 1",90,130,80]],l(90,160,90+Math.max(300,x.length*40),160),c(90,270,0,26,1.25),c(90,360,0,22,1.25),c(90,450,0,24,1.25),h(1330,320,130,0,6.283),l(1330,190,1330,320,1440,390)}let d=x=>{let m=[0,0];return s.redo(g=>{g.globalAlpha=1,g.fillStyle="#1f4037",g.fillRect(0,0,r,a);for(let y=0;y<14;y++)g.fillStyle="rgba(255,255,255,.012)",g.beginPath(),g.ellipse(Fe(y)*r,Fe(y*2)*a,260,60,Fe(y)*3,0,7),g.fill();g.strokeStyle=g.fillStyle="#f3f1e8",g.lineWidth=5,g.lineCap=g.lineJoin="round",o.items||(o.items=[...o.map(y=>{let _=0,T=y[0];for(let S=2;S<y.length;S+=2)_+=Math.hypot(y[S]-y[S-2],y[S+1]-y[S-1]),T=Math.min(T,y[S]);return{p:y,l:Math.max(_,1),x:T}}),...u.map(y=>({w:y,l:y[0].length*y[3]*.75,x:y[1]}))].sort((y,_)=>Math.floor(y.x/420)-Math.floor(_.x/420)||(_.w?1e6-_.w[2]:_.l)-(y.w?1e6-y.w[2]:y.l)));let v=x*o.items.reduce((y,_)=>y+_.l,0);for(let y of o.items){if(v<=0)break;if(y.w){let _=y.w,T=Math.min(_[0].length,Math.ceil(v/y.l*_[0].length));g.font=`${_[3]}px "Segoe Print","Comic Sans MS","Noto Sans Bengali",cursive`,g.fillText(_[0].slice(0,T),_[1],_[2]);let S=Math.min(1,v/y.l)*_[0].length;m=[_[1]+g.measureText(_[0].slice(0,T-1)).width+(S-T+1)*_[3]*.5,_[2]-_[3]*.3*Math.abs(Math.sin(v*.05))]}else{let _=y.p,T=Math.min(v,y.l);g.beginPath(),g.moveTo(_[0],_[1]);for(let S=2;S<_.length&&T>0;S+=2){let M=Math.hypot(_[S]-_[S-2],_[S+1]-_[S-1])||1,b=Math.min(1,T/M),P=_[S-2]+(_[S]-_[S-2])*b,C=_[S-1]+(_[S+1]-_[S-1])*b;g.lineTo(P,C),m=[P,C],T-=M}g.stroke()}v-=y.l}}),[(m[0]/r-.5)*i.bw,(.5-m[1]/a)*1.28]},f=-1,p=[0,0];return t&&d(1),x=>{let m=Math.round(x*150);return m!==f&&(f=m,p=d(m/150)),p}}var Kf={day:[1,"#fff4e2",3.1,"#dfe9f5","#9b8a76",1.15,1],sunset:[1.05,"#ffb877",3.2,"#c9b6d6","#9a6f56",.95,1],night:[.92,"#ffd9a8",1.7,"#5a6d9c","#3a3440",.85,.6],storm:[1.05,"#e6edf2",1.5,"#b9c6cf","#6d6a63",1.25,.1],mist:[1,"#fff6ea",2,"#dfe6e8","#9a948a",1.3,.4]};async function X_(i){for(let[e,t]of i.cast.entries())await tp(t.id,t.look||{},i.cast.slice(0,e).filter(n=>Fr(n.id,n.look)===Fr(t.id,t.look)).length);return ip(i)}function ip(i){Za(i.seed||7);let e=new _e,t=new _s;e.userData={};let n=Xi[i.cast[0]?.acts[0]?.a]||Xi.stand,s=i.time||"day",r=/park|garden|field|street|beach|market|forest|antarctica|campus|carnival|lighthouse|cabin|lakehouse|boat/.test(i.set);{let y=i.cast.flatMap(_=>_.acts).map(_=>Xi[_.a]).find(_=>_&&/kitchen|dining|classroom|office|bedroom/.test(_.set||"")&&_!==Xi.drink);y&&i.set!==y.set&&!(/^(cafe|library)$/.test(i.set)&&/dining|office/.test(y.set))&&(i.set==="office"&&y.set==="dining"||(q_.test(i.set)&&/dining|office/.test(y.set)?i.desk=1:i.set=y.set))}{let y=7;for(let _ of String(i.set))y=y*31+_.charCodeAt(0)>>>0;Za(y)}if(Y_(i.set)(e,{time:s,night:s==="night",dusk:s==="sunset",low:i.low,...i.opt}),i.desk){let y=We("plank",2,1),_=/street|market/.test(i.set)?.12:0;for(let M of[...e.children])M.userData.front&&e.remove(M);let T=Zn(e,0,.95,1.5,.85,.75,y),S=si(e,0,.3,0,y);T.position.y=S.position.y=_,T.userData.near=S.userData.near=1,Object.assign(e.userData,{desk:A(0,.75+_,.95),seat:A(0,.48+_,.28),stand:A(0,0,.32)})}i.set==="mall"&&i.cast.some(y=>y.acts.some(_=>_.a==="shop"))&&(Pr(e,0,.72,2.1),e.userData.stand=A(0,0,.08),e.userData.bin=A(0,.9,.68)),Za(i.seed||7),t.add(e);let a=e.userData,o=s==="night"&&/^(street|market|carnival|campus|cabin|lakehouse)$/.test(i.set)?[1.15,"#ffd2a0",3,"#7d86b8","#6b5a48",1.7,.8]:s==="night"&&r?[1.1,"#c6d4ff",2,"#6f82b8","#3d4456",1.5,.3]:Kf[s]||Kf.day,l=new Mr(o[1],r?o[2]*1.15:o[2]*.72),c=new Ca(o[3],o[4],r?o[5]*1.1:o[5]*.95),h=new Mr(r?o[3]:s==="night"?"#8ea6e0":"#eaf2ff",r?.5:1.25);l.castShadow=!0,l.shadow.mapSize.set(2048,2048);let u=r?5.5:3.4;if(Object.assign(l.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:.5,far:30}),l.shadow.bias=-35e-5,l.shadow.normalBias=.012,l.shadow.radius=r?2.5:5,t.add(l,l.target,c,h,h.target),a.lamp&&!r){let y=new La("#ffc27a",s==="night"?7:2.6,7,2);y.position.copy(a.lamp),t.add(y)}let d=i.weather;if(r){let y={mist:.045,storm:.02,sunset:.008,night:.012}[s]||.0045;t.fog=new aa(Ci[s==="day"?"day":s][2],y)}let f=new Rr(Jt),p=new _s;if(r)yi(p,null,s);else{p.background=new Le("#8f8a82").multiplyScalar(s==="night"?.25:.75);let y=(_,T,S,M,b,P,C)=>{let N=new an(new je(M,b),new Wt({color:new Le(P).multiplyScalar(C),side:mt}));N.position.set(_,T,S),N.lookAt(0,0,0),p.add(N)};y(2,2,-5,3,3,s==="night"?"#3a4a78":"#dcecff",s==="night"?1:7),y(-4,4,4,3,2,"#fff1dc",4.5),y(4,3,3,2,2,"#fff",2),y(0,-3,0,9,9,"#6b5a48",.7)}let x=f.fromScene(p,.03,.1,300);t.environment=x.texture,t.environmentIntensity=r?.62:.6,f.dispose();let m=[];for(let y of i.cast){let _=gc[Fr(y.id,y.look||{},m.filter(S=>Fr(S.c.id,S.c.look||{})===Fr(y.id,y.look||{})).length)];if(!_)throw Error("person "+y.id);t.add(_.group);let T=[];for(let S of y.acts){let M=Xi[S.a]||Xi.stand,b=new _e;t.add(b);let P=M.build?M.build(b,a,{obj:S.obj||""}):{};T.push({D:M,b:P,pg:b,x:S})}m.push({a:_,c:y,parts:T})}let g=new Dn(32,1,.08,r?400:40),v={sc:t,g:e,U:a,sun:l,rim:h,L:m,cam:g,sp:i,out:r,K:o,last:-9};return v.free=()=>{$_(v);for(let y of m)y.a.group.parent===t&&t.remove(y.a.group);t.traverse(y=>{if(y.isMesh||y.isSprite){y.geometry?.dispose?.();for(let _ of[].concat(y.material||[])){if(!m.some(T=>Object.values(T.a.mats).includes(_)))for(let T of["map","bumpMap"])_[T]?.isCanvasTexture&&_[T]!==hd&&_[T].dispose();_.dispose?.()}}}),x.dispose()},v}var q_=/^(apartment|mansion|mall|filmset|airport|hotel|haunted|forest|antarctica|campus|carnival|lighthouse|cabin|lakehouse|boat|hospital|station|park|beach|garden|bedroom|room|classroom|street|market|shop|gym|stage|field)$/,Y_=i=>mn[i]||mn.room,Fs=Lr(),rd=Lr();function jf(i,e,t,n,s){let r=t.time?t.time(n):n,a=B_(e.clip,r,{once:e.once,rate:s.rate});if(e.calm&&(os.idle.at(3+Math.sin(n*.4)*1.5,ks),pc(a,ks,e.calm,a)),e.legs&&k_(a,n,e.legs),e.lie){for(let o of np)a.q[o].identity();for(let[o,l]of[["L",1],["R",-1]])for(let c of["Arm","ForeArm","Hand"])a.q[Kn[o+c]].copy(Ut(0,0,1,-l*1.5))}return e.seat&&z_(a,e.seatH||.48,i.hip),a}var mc=(i,e)=>.55*Math.sin(i*1.1+e)+.3*Math.sin(i*2.3+e*2)+.15*Math.sin(i*3.7+e*3),Z_=3,ad=i=>i.pl??=!i.sp.live&&!i.L.some(e=>e.parts.some(t=>t.D.aim==="board"||/chalk|teach/.test(t.x.a)));function J_(i,e,t,n,s){let r=i.plates??=new Map,a=[t,n,s.toFixed(2),...e.position.toArray().map(h=>h.toFixed(3)),...e.quaternion.toArray().map(h=>h.toFixed(4)),e.fov,i.nv].join(),o=r.get(a);if(o)return r.delete(a),r.set(a,o),o;let l=[];for(let h of i.sc.children)h!==i.g&&!h.isLight&&!(h.target&&!1)&&h.type!=="Object3D"&&h.visible&&(l.push(h),h.visible=!1);e.aspect=t/n*s,e.clearViewOffset(),e.updateProjectionMatrix();let c=Math.min(Jt.capabilities.maxTextureSize,Math.round(t*s/2)*2);o=pd.plate(i.sc,e,c,n);for(let h of l)h.visible=!0;for(r.set(a,o);r.size>Z_;){let[h,u]=r.entries().next().value;u.depthTexture?.dispose(),u.dispose(),r.delete(h)}return o}var $_=i=>{for(let e of(i.plates||new Map).values())e.depthTexture?.dispose(),e.dispose();i.plates=null};function fd(i,e,t,n,s={}){if(ad(i)&&!i.g.userData.pace&&(i.g.userData.pace=1,/park|garden|field|forest|campus|cabin/.test(i.sp.set)))for(let te of i.g.children)(te.isGroup||te.userData.near)&&te.position.z>-1.9&&!te.userData.near&&Math.abs(te.position.x)<8&&(te.visible=!1);for(let te of i.L)te.a.group.parent!==i.sc&&i.sc.add(te.a.group);let r=n-i.last,a=r>0&&r<.2;i.last=n,Hi.t.value=n,Hi.w.value=i.sp.time==="storm"?3:1;let o=i.U,l=[],c=null,h=0;i.L.forEach((te,it)=>{let Q=te.a,Ue=te.c,Qe=te.parts.findIndex(I=>n<I.x.t1);Qe<0&&(Qe=te.parts.length-1);let K=te.parts[Qe],ne=K.D,he=Math.max(0,n-K.x.t0)+(K.x.ph||0);te.parts.forEach((I,$)=>I.pg.visible=$===Qe||$===Qe+1&&!1);let Pe=(Ue.at?A(...Ue.at):ne.at?ne.at(o):o.stand&&!ne.go?o.stand.clone():A()).clone(),Se=(Ue.yaw??0)+(ne.yaw||0);Pe.y=o.gy||0,ne.seat&&!Ue.at&&!ne.at&&Pe.copy(o.seat?o.seat.clone().setY(0):A()),Q.grip.L=Q.grip.R=typeof ne.grip=="number"?ne.grip:.28,Q.face.fill(0);let lt=jf(Q,ne,K.b,he,{rate:1});Fs.p.copy(lt.p),lt.q.forEach((I,$)=>Fs.q[$].copy(I));let ke=0,dt=null;if(ne.go){let I=os[ne.clip].sp*Q.hip;if(ke=I*n,!i.out||i.g.userData.pace){let $=i.out&&!/street|market|boat|lakehouse/.test(i.sp.set),q=i.half=(s.asp||e/t)<1&&!i.out?1.25:i.sp.set==="classroom"?1.6:/boat|street|market/.test(i.sp.set)?1.15:$&&I>2?3.1:$&&ad(i)?2.3:1.75,ye=2*q/I,xe=Math.floor(he/ye),ue=he-xe*ye,Ye=-q+ue*I,ot=xe%2?-1:1,fe=.7,$e=ue<fe/2&&xe?.5+ue/fe:ue>ye-fe/2?(ue-ye+fe/2)/fe:0,pt=i.sp.set==="kitchen"?1.75:i.sp.set==="classroom"?-.75:1.15,Ce=ot*we/2;ue<fe/2&&xe?Ce=ot*we/2-ot*we*(1-ve($e))*1:ue>ye-fe/2&&(Ce=ot*we/2-ot*we*ve($e)),dt=[A(ot*Ye,0,pt),Ce],ke=0}}let ft=te.parts[Qe-1];if(ft&&he<.6&&!!ft.D.seat==!!ne.seat){let I=jf(Q,ft.D,ft.b,n-ft.x.t0,{});rd.p.copy(I.p),I.q.forEach(($,q)=>rd.q[q].copy($)),pc(rd,Fs,ve(he/.6),Fs)}te.trav=ke;let Et=i.sp.set==="beach"&&ne.go,F=Et?we/2:0,zt=dt?dt[0]:Pe.clone().add(A(Math.sin(F)*ke,0,Math.cos(F)*ke));if(Ue.off&&zt.add(A(...Ue.off)),K.b.off&&zt.add(K.b.off(he)),it===0&&(h=ke),ne.lie){Q.pose(Fs,A(),0,{stay:1});for(let ue of["L","R"]);Q.group.position.set(0,0,0);let I=Ut(1,0,0,-we/2),$=o.lie,q=Q.wp[0].clone(),ye=.5+.5*Math.sin(he*1.35);for(let ue=0;ue<Q.B.length;ue++)Q.wr[ue].premultiply(I),Q.wp[ue].sub(q).applyQuaternion(I).add(A($.x,$.y+.03,$.z+.12));let xe=Q.ix.head;Q.turn(Q.ix.neck01,Ut(1,0,0,.28)),Q.turn(xe,Ut(0,0,1,0))}else Q.pose(Fs,zt,dt?dt[1]:Se+F,{stay:ne.go?1:0});if(Q.gy=Pe.y,Q.gp=zt,Q.gyaw=dt?dt[1]:Se+F,Q.gdir=Q.gyaw,!ne.lie){let I=Q.feet(Pe.y);if(ne.air){let $=i.L[it],q=$.lo;if(q==null){let ye=os[ne.clip];q=1e9;let xe=Q.wp.map(ue=>ue.clone());for(let ue=0;ue<ye.len;ue+=.12)ye.at(ue,ks),Q.pose(ks,zt,Se,{}),q=Math.min(q,Q.feet(Pe.y));$.lo=q,Q.pose(Fs,zt,Se+F,{})}Q.lift(-q)}else ne.seat?I<0&&Q.lift(0):Q.lift(-I)}if(ne.seat&&!ne.lie)for(let I of["L","R"]){let $=Q.wp[Q.ix["foot."+I]],q=Q.J[Q.ix["foot."+I]].y+Pe.y;if(Math.abs($.y-q)>.004){let ye=$.clone().setY(q);Q.ik("thigh."+I,"shin."+I,"foot."+I,ye,1,Q.wp[Q.ix["shin."+I]].clone().add(A(0,.1,.5).applyAxisAngle(A(0,1,0),Se)))}}K.b.ik?.(Q,he);let vt=ft&&he<.35,Gt=Q.wp[Q.ix.head],Te=i.cam.position,Vt=K.b.look?.(he,Q);Vt&&it===0&&(c=Vt);let Ke=Ue.see!=null&&i.L[Ue.see]?.a.wp[Q.ix.head],at=ne.gaze==="cam"||Ue.talk;Vt?Q.look(Vt,.75):Ke?Q.look(Ke,.7):ne.gaze==="cam"&&i.cp&&Q.look(i.cp.clone(),.65),ne.nod&&Q.turn(Q.ix.head,Ut(1,0,0,.07*Math.max(0,Math.sin(he*2.2))*Math.max(0,Math.sin(he*.5))));let R=Q.face,w=Q.fi,z=(n*.31+it*.37)%1,pe=z>.955?Math.sin((z-.955)/.045*we):0;R[w.blink]=Math.max(ne.shut||0,pe);let se=s.mouth?.[it]||0,ge=s.vis?.[it];if(ge){let I=.45+.75*Math.sqrt(Math.min(1,se));R[w.jaw]=Math.max(R[w.jaw],ge.jaw*I),R[w.wide]=ge.wide*(.6+.4*I),R[w.round]=Math.max(R[w.round],ge.round*.9),w.press!=null&&(R[w.press]=ge.press,R[w.lipin]=ge.lipin),R[w.brow]=.25*se*(.5+.5*Math.sin(n*2.1))}else if(se>0){R[w.jaw]=Math.max(R[w.jaw],se*.62);let I=.5+.5*Math.sin(n*11+it*3);R[w.wide]=se*.5*I,R[w.round]=Math.max(R[w.round],se*.55*(1-I)),R[w.brow]=.25*se*(.5+.5*Math.sin(n*2.1))}ne.mouth&&(R[w.jaw]=ne.mouth(he)),K.b.post?.(Q,he),ne.scare&&(R[w.sad]=.5,R[w.brow]=.9,R[w.jaw]=Math.max(R[w.jaw],.14),R[w.smile]=0);let me=s.mood||Ue.mood,ee=!me&&!ne.sad&&!ne.frown,ie=Q.H<1.5;R[w.smile]=Math.max(ne.smile||0,me==="happy"||me==="excited"?1.15:me==="sad"||me==="angry"||me==="scared"||ne.sad||ne.frown?0:ie?.95:.7),ge&&(R[w.smile]*=1-Math.min(1,.95*ge.round+.35*ge.press),R[w.wide]-=.85*ge.round,R[w.round]=Math.max(R[w.round],ge.round*1.25)),(ee||me==="happy"||me==="excited")&&(R[w.frown]=-.55,R[w.brow]=Math.max(R[w.brow],.4)),R[w.sad]=Math.max(ne.sad||0,me==="sad"?.8:me==="scared"?.4:0),(ne.frown||me==="angry")&&(R[w.frown]=Math.max(ne.frown||0,me==="angry"?.9:0)),(me==="scared"||me==="surprised"||me==="excited")&&(R[w.brow]=Math.max(R[w.brow],.7)),Q.wind??=A();let be=i.out?.012*(1+Hi.w.value*.5):0;if(Q.wind.set(be*(1+Math.sin(n*1.3)),0,-be*.4*Math.sin(n*.9)),ne.go){let I=os[ne.clip].sp*Q.hip*.012;Q.wind.add(A(-Math.sin(F)*I,0,-Math.cos(F)*I))}Q.commit(a?r:0),a||(Q.sway.value.copy(Q.wind),Q.sv.set(0,0,0)),l.push({a:Q,D:ne,p:K,t:he,yaw:Se,pos:zt})});let u=i.sp.set==="beach",d=u?"x":"z",f=h;i.g.children.forEach(te=>{te.userData.z0==null&&(te.userData.z0=te.position[d])});let p=o.loop||[],x=o.span;if(o.out&&!o.pace)for(let te of i.g.children)if(p.includes(te)){if(x){let it=te.userData.z0-f;it=((it+x*.7)%x+x)%x-x*.7,te.position[d]=it+f}}else if(te.isInstancedMesh)te.position[d]=te.userData.z0+Math.round(f/32)*32,te.userData.tw||(te.userData.tw=[-1,1].map(Q=>{let Ue=new cn(te.geometry,te.material,te.count);return Ue.instanceMatrix=te.instanceMatrix,Ue.instanceColor=te.instanceColor,Ue.receiveShadow=!0,Ue.userData.k=Q,Ue.userData.z0=0,i.sc.add(Ue),Ue})),te.userData.tw.forEach(Q=>{Q.position[d]=te.position[d]+Q.userData.k*22,Q.visible=f>0});else if(te.geometry?.type==="SphereGeometry"||te.geometry?.type==="ShapeGeometry"||te.userData.follow)te.position[d]=te.userData.z0+f;else if(te.material?.map&&te.geometry?.type!=="BoxGeometry"){let it=te.geometry.parameters,Q=it.radius?it.radius*2:u?it.width:it.height,Ue=Q/(u?te.material.map.repeat.x:te.material.map.repeat.y);te.position[d]=te.userData.z0+Math.round(f/Ue)*Ue}else te.position[d]=te.userData.z0+f;i.g.children.forEach(te=>{te.userData.near&&(te.visible=!l[0].D.go),te.userData.sway&&(te.rotation.x=.012*Math.sin(n*.9+te.userData.sway))});let m=l[Math.max(0,s.focus??0)]||l[0],g=m.D.cam||Xi.stand.cam,v=i.cam,y=s.asp||e/t,_=ad(i),T=_?.5:s.p??jn(n/(i.sp.dur||10)),S=T*T*(3-2*T)*.65+T*.35,M=te=>m.a.H/1.68*te,[b,P,C,N,k]=g;m.D.go&&(!i.out||i.g.userData.pace)&&([b,P,C,N,k]=[3.7,1.45,-.12,.12,.95]);let X=l.map(te=>te.a.wp[te.a.ix.head]),D=m.D.go&&(!i.out||i.g.userData.pace)?A(_?0:m.pos.x*.55,o.gy||0,m.pos.z):m.D.lie?o.lie.clone().setY(0).add(A(0,0,-.3)):m.D.go||m.D.air?m.pos.clone():A(m.pos.x,o.gy||0,m.pos.z).lerp(m.a.wp[0].clone().setY(o.gy||0),.5),W=l.length>1&&!(s.focus>0||s.close);W&&(D.set(0,o.gy||0,0),l.forEach(te=>D.add(A(te.pos.x,0,te.pos.z).divideScalar(l.length))),b+=.55*l.length,P=1.4,k=1.12),m.D.ahead&&s.view!=="face"&&!s.close&&(D.z+=m.D.ahead),s.view==="hands"&&m.p.b.spot?(b=1.28,P=m.p.b.spot.y+.62,k=null):s.view==="face"||s.close?(b=1.55,P=1.55,k=1.47,C*=.5,N*=.5):s.view==="wide"&&(b*=1.35);let Y=k==null?m.p.b.spot.clone():D.clone().add(A(0,M(k),0));m.D.aim==="board"&&o.bpos&&Y.lerp(o.bpos,.24),m.D.aim==="hands"&&k!=null&&m.p.b.spot&&Y.lerp(m.p.b.spot,.3+.25*S),m.D.go;let V=y<1?37:30,ce=(y<1?Math.max(1,1.06/Math.sqrt(y)*.98):1)*(m.D.ahead&&y<1&&i.out?1.4:1);b*=ce*(y<1&&m.D.aim==="hands"&&m.D.build&&!W?.88:1)*(s.view==="hands"?1.05:1)*(m.a.H<1.45&&!W?.86:1),m.D.aim==="hands"||m.D.build?b*=i.sp.still?1:kt(1.03,.93,S):b*=kt(1.02,.98,S);let Z=kt(C,N,.5+((s.flip?1-S:S)-.5)*.45)*(m.D.go&&i.sp.set==="street"?-1:1)+(m.D.cy||0);s.close&&l.length>1&&m.yaw&&(Z+=m.yaw*.8),m.D.go&&u&&(Z=we/2-Z),/street|market/.test(i.sp.set)&&!m.D.go&&(Z=-Math.abs(Z)),v.fov=V,v.aspect=y,v.position.set(Y.x+Math.sin(Z)*b,(o.gy||0)+M(P)+(m.D.lie,0),Y.z+Math.cos(Z)*b);let ae=(_?0:.0035)*(m.D.go?2.4:1);if(v.position.add(A(mc(n*.8,1)*ae*1.6,mc(n*.8,4)*ae*1.3,0)),!i.out&&o.w&&(v.position.x=jn(v.position.x,-o.w/2+.35,o.w/2-.35),v.position.z=Math.min(v.position.z,5.2)),v.lookAt(Y.x+mc(n*.7,8)*ae,Y.y+mc(n*.7,11)*ae,Y.z),_){let te=[i.L.map(Ue=>{let Qe=Ue.parts.findIndex(K=>n<K.x.t1);return Qe<0?Ue.parts.length-1:Qe}).join("."),s.view||"",s.close?1:0,s.focus??0,s.flip?1:0,y.toFixed(3)].join("|"),it=i.cams??={},Q=it[te];if(!Q){if(s.probe)return it[te]={p:v.position.clone(),q:v.quaternion.clone(),f:v.fov,L:D.clone()},null;let Ue=i.L[Math.max(0,s.focus??0)]||i.L[0],Qe=Ue.parts.findIndex(he=>n<he.x.t1);Qe<0&&(Qe=Ue.parts.length-1);let K=Ue.parts[Qe].x,ne=Math.min(K.t0+.7,(K.t0+Math.min(K.t1,K.t0+2))/2);return fd(i,e,t,ne,{...s,probe:1,asp:y}),fd(i,e,t,n,s)}v.position.copy(Q.p),v.quaternion.copy(Q.q),v.fov=Q.f,D.copy(Q.L)}v.updateProjectionMatrix(),v.updateMatrixWorld(),i.cp=v.position;let oe=Ci[i.sp.time||"day"]||Ci.day,Oe=i.out?A(...oe[4]).normalize():A(-.5,.95,.72).normalize();i.out&&(i.sp.time||"day")==="day"&&Oe.set(.5,.75,.6).normalize(),/street|market/.test(i.sp.set)&&Oe.set(-.55,.8,.62).normalize(),i.sun.target.position.copy(D).setY(.8),i.sun.position.copy(i.sun.target.position).addScaledVector(Oe,12),i.rim.target.position.copy(D).setY(1.2),i.rim.position.copy(i.rim.target.position).add(A(1.6,2.2,-3));let Je=Math.max(16,Math.round(e*(s.scale||1)/2)*2),j=Math.max(16,Math.round(t*(s.scale||1)/2)*2);(Jt.domElement.width!==Je||Jt.domElement.height!==j)&&Jt.setSize(Je,j,!1);let Re=null,Be=0,qe=1,Ie=i.g.children.some(te=>te.userData.near&&te.visible)?1:0;if(i.nv=Ie,_){let te=v.position.distanceTo(D.clone().setY(v.position.y)),it=2*te*Math.tan(v.fov*we/360)*y,Q=m.D.go,Ue=.56,Qe=Q?Math.max(0,(i.half||1.75)+Ue-it/2):0,K=1+2*Qe/it,ne=0;if(Q){let Se=jn(m.pos.x,-(i.half||1.75),i.half||1.75);ne=(i.half?Se/i.half:0)*Qe}i.out&&i.sc.fog&&(i.sc.fog.needsUpdate=!0),Re=J_(i,v,Je,j,K),qe=1/K,Be=(1-qe)/2+ne/it*qe;let he=1e3*y*K,Pe=he*qe;v.setViewOffset(he,1e3,Be*he,0,Pe,1e3),v.updateProjectionMatrix(),i.sh||(i.sh=new an(new je(16,16).rotateX(-we/2),new Aa({opacity:i.out?i.sp.time==="night"?.3:.5:.32,transparent:!0,depthWrite:!1})),i.sh.receiveShadow=!0,i.sh.renderOrder=-3,i.sc.add(i.sh)),i.sh.position.set(D.x,(o.gy||0)+.014,D.z),i.sh.visible=!0,i.g.visible=!1}else v.view&&v.clearViewOffset();try{pd.render(i.sc,v,Je,j,{pl:Re,px:Be,pk:qe,t:n,ex:i.K[0]*(i.out?.9:.8),warm:i.K[6],sat:i.out?.96:.97,focus:v.position.distanceTo(s.view==="hands"&&m.p.b.spot?m.p.b.spot:m.a.wp[m.a.ix.spine02]),ap:s.nodof?0:m.D.ahead?.25:i.out?1.15:.75})}finally{_&&(i.g.visible=!0,i.sh.visible=!1,v.clearViewOffset(),v.aspect=y,v.updateProjectionMatrix())}return Jt.domElement}var zs={load:D_,make:X_,makeNow:ip,draw:fd,ACTS:Xi,get lost(){return this._l},set lost(i){this._l=i},ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},person:tp},Qf={sil:{},aa:{jaw:.62,wide:.2},E:{jaw:.36,wide:.5},I:{jaw:.2,wide:.62},O:{jaw:.44,round:.62},U:{jaw:.18,round:1},PP:{press:1},FF:{lipin:1.5,jaw:.06},TH:{jaw:.2,wide:.1},DD:{jaw:.17,wide:.18},nn:{jaw:.16,wide:.15},kk:{jaw:.24,wide:.1},SS:{jaw:.07,wide:.42},CH:{jaw:.1,round:.5},RR:{jaw:.2,round:.36}},ep=new hc,K_=[[/[পফবভমং]/,"PP",1.05],[/[সশষছঝজয]/,"SS",1.15],[/[চ]/,"CH",1],[/[টঠডঢতথদধৎ]/,"DD",1],[/[নণঙঞলঁ]/,"nn",.9],[/[\u09b0\u09dc\u09dd\u098b\u09c3]/,"RR",.9],[/[কখগঘহঃ]/,"kk",1.05],[/[আা]/,"aa",1],[/[অ]/,"O",.9],[/[ইঈিী]/,"I",.95],[/[এঐেৈ]/,"E",.95],[/[উঊুূ]/,"U",.95],[/[ওঔোৌ]/,"O",.95],[/\u09df/,"I",.6]],j_=/[\u0995-\u09b9\u09ce\u09dc-\u09df]/;function Q_(i){let e=[],t=[],n=(s,r)=>{e[e.length-1]===s?t[t.length-1]+=r*.6:(e.push(s),t.push(r))};if(/[\u0980-\u09ff]/.test(i)){let s=[...i.normalize("NFC")];s.forEach((r,a)=>{let o=K_.find(l=>l[0].test(r));o&&(n(o[1],o[2]),j_.test(r)&&!/[া-্]/.test(s[a+1]||" ")&&/[ক-হ]/.test(s[a+1]||"")&&n("O",.55))})}else for(let s of ep.preProcessText(i).split(/\s+/)){if(!s)continue;let r=ep.wordsToVisemes(s);r.visemes.forEach((a,o)=>n(a,r.durations[o])),t.length&&(t[t.length-1]+=.12)}return{V:e,D:t,n:t.reduce((s,r)=>s+r,0)}}function ey(i,e,t){let n=String(i).split(/(?<=[.!?।,;:…])\s+|\s+[—–-]\s+/).map(Q_).filter(d=>d.V.length);if(!n.length)return null;let s=e&&e.length?e.length:Math.max(1,Math.round(t*30)),r=d=>e&&e.length?e[d]:1,a=[],o=-1,l=0;for(let d=0;d<s;d++)r(d)>.05?(o<0&&(o=d),l=0,a.end=d):o>=0&&++l>=5&&(a.push([o,a.end+1]),o=-1,l=0);for(o>=0&&a.push([o,a.end+1]),a.length||(a=[[0,s]]);a.length>n.length;){let d=1e9,f=0;for(let p=1;p<a.length;p++){let x=a[p][0]-a[p-1][1];x<d&&(d=x,f=p)}a[f-1][1]=a[f][1],a.splice(f,1)}let c=[],h=[],u=(d,f)=>{let p=d.reduce((g,v)=>g+v.n,0),x=(f[1]-f[0])/30,m=f[0]/30;for(let g of d)g.V.forEach((v,y)=>{let _=g.D[y]/p*x;c.push(m),h.push(v),m+=_});c.push(m),h.push("sil")};if(a.length===n.length)n.forEach((d,f)=>u([d],a[f]));else{let d=n.reduce((x,m)=>x+m.n,0),f=a.reduce((x,m)=>x+m[1]-m[0],0),p=0;a.forEach((x,m)=>{let g=[],v=(x[1]-x[0])/f*d;for(;p<n.length&&(m===a.length-1||v>n[p].n*.5||!g.length&&n.length-p>a.length-1-m);)v-=n[p].n,g.push(n[p++]);g.length&&u(g,x)})}return{T:c,V:h}}function ty(i,e){let t={jaw:0,wide:0,round:0,press:0,lipin:0};if(!i||!i.T.length)return t;let n=0,s=i.T.length;for(;s-n>1;){let d=n+s>>1;i.T[d]<=e?n=d:s=d}let r=(d,f)=>{let p=Qf[d]||Qf.sil;for(let x in p)t[x]+=p[x]*f};if(e<i.T[0]){let d=ve(1-(i.T[0]-e)/.09);return r(i.V[0],d),t}let a=i.T[n+1]??i.T[n]+.1,o=Math.min(.055,(a-i.T[n])/2+.012),l=jn((e-i.T[n]+o)/(2*o)),c=jn((a-e+o)/(2*o)),h=ve(l),u=ve(c);return r(i.V[n],Math.min(h,u)),h<1&&n&&r(i.V[n-1],1-h),u<1&&i.V[n+1]&&r(i.V[n+1],1-u),t}zs.visemes=ey;zs.shapeAt=ty;var ny=zs;export{Xi as ACTS,zs as api,ny as default,fd as draw3,D_ as load,X_ as make,ip as makeNow,ty as shapeAt,ey as visemes};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
