var ap=Object.defineProperty;var op=(i,e)=>{for(var t in e)ap(i,t,{get:e[t],enumerable:!0})};var lu=0,ih=1,cu=2;var As=1,hu=2,Sr=3,wi=0,En=1,ut=2,Rs=0,br=1,Pa=2,sh=3,rh=4,du=5;var Cs=100,uu=101,fu=102,pu=103,mu=104,gu=200,xu=201,_u=202,yu=203,ah=204,oh=205,vu=206,Mu=207,Su=208,bu=209,wu=210,Tu=211,Eu=212,Au=213,Ru=214,Po=0,Lo=1,Do=2,ar=3,No=4,Uo=5,Fo=6,Oo=7,lh=0,Cu=1,Iu=2,oi=0,ch=1,hh=2,dh=3,uh=4,fh=5,ph=6,mh=7,Xc="attached",Pu="detached",gh=300,Is=301,wr=302,cl=303,hl=304,Qi=1e3,Mi=1001,Bo=1002,yn=1003,Lu=1004;var La=1005;var zn=1006,dl=1007;var zi=1008;var Wn=1009,xh=1010,_h=1011,Tr=1012,ul=1013,ei=1014,ti=1015,ni=1016,fl=1017,pl=1018,Ps=1020,yh=35902,vh=35899,Mh=1021,Sh=1022,li=1023,Bi=1026,Gi=1027,ml=1028,gl=1029,rs=1030,xl=1031;var _l=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,yl=35840,vl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,Tl=37496,El=37488,Al=37489,Oa=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,kl=37818,zl=37819,Gl=37820,Vl=37821,Hl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ba=36285,Zl=36286;var Qr=2300,ko=2301,Co=2302,qc=2303,Yc=2400,Zc=2401,Jc=2402;var Du=3200,bh=3201;var Jl=0,Nu=1,Vi="",_n="srgb",xs="srgb-linear",ea="linear",Nt="srgb";var Io=7680;var Uu=519,Fu=512,Ou=513,Bu=514,wh=515,ku=516,zu=517,Th=518,Eh=519,Ah=35044;var Rh="300 es",ai=2e3,or=2001;function lp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=ta("canvas");return i.style.display="block",i}var Sd={},lr=null;function na(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function Vu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Vu(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Vu(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gs(...i){let e=i.join(" ");e in Sd||(Sd[e]=!0,et(...i))}function Hu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wu={[Po]:Po,[Do]:Fo,[No]:No,[ar]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:ar},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,Jr=Math.PI/180,cr=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Ch(i,e){return(i%e+e)%e}function hp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dp(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function up(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function fp(i,e=1){return e-Math.abs(Ch(i,e*2)-e)}function pp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function mp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xp(i,e){return i+Math.random()*(e-i)}function _p(i){return i*(.5-Math.random())}function yp(i){i!==void 0&&(bd=i);let e=bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vp(i){return i*Jr}function Mp(i){return i*cr}function Sp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ph(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lh(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ka={DEG2RAD:Jr,RAD2DEG:cr,generateUUID:Ti,clamp:gt,euclideanModulo:Ch,mapLinear:hp,inverseLerp:dp,lerp:$r,damp:up,pingpong:fp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:xp,randFloatSpread:_p,seededRandom:yp,degToRad:vp,radToDeg:Mp,isPowerOfTwo:Sp,ceilPowerOfTwo:bp,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:wp,normalize:Lh,denormalize:Ph},ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new U,wd=new cn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],y=s[4],_=s[7],w=s[2],S=s[5],M=s[8];return r[0]=a*x+o*v+l*w,r[3]=a*m+o*y+l*S,r[6]=a*g+o*_+l*M,r[1]=c*x+h*v+u*w,r[4]=c*m+h*y+u*S,r[7]=c*g+h*_+u*M,r[2]=d*x+f*v+p*w,r[5]=d*m+f*y+p*S,r[8]=d*g+f*_+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new ct,Td=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tp(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:Td,fromXYZ:Ed,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var wt=Tp();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=ta("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ep=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Ap=0,Sc=new U,Tn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=zn,a=zi,o=li,l=Wn,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ti(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=gh;Tn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,w=(g+1)/2,S=(h+d)/4,M=(u+x)/4,b=(p+m)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=M/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Zi.crossVectors(n,$n),Zi.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Zi.crossVectors(n,$n)),Zi.normalize(),to.crossVectors($n,Zi),s[0]=Zi.x,s[4]=to.x,s[8]=$n.x,s[1]=Zi.y,s[5]=to.y,s[9]=$n.y,s[2]=Zi.z,s[6]=to.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],_=n[11],w=n[15],S=s[0],M=s[4],b=s[8],I=s[12],C=s[1],D=s[5],z=s[9],X=s[13],N=s[2],W=s[6],K=s[10],H=s[14],oe=s[3],J=s[7],re=s[11],le=s[15];return r[0]=a*S+o*C+l*N+c*oe,r[4]=a*M+o*D+l*W+c*J,r[8]=a*b+o*z+l*K+c*re,r[12]=a*I+o*X+l*H+c*le,r[1]=h*S+u*C+d*N+f*oe,r[5]=h*M+u*D+d*W+f*J,r[9]=h*b+u*z+d*K+f*re,r[13]=h*I+u*X+d*H+f*le,r[2]=p*S+x*C+m*N+g*oe,r[6]=p*M+x*D+m*W+g*J,r[10]=p*b+x*z+m*K+g*re,r[14]=p*I+x*X+m*H+g*le,r[3]=v*S+y*C+_*N+w*oe,r[7]=v*M+y*D+_*W+w*J,r[11]=v*b+y*z+_*K+w*re,r[15]=v*I+y*X+_*H+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*d,y=o*f-c*u,_=o*d-l*u,w=a*f-c*h,S=a*d-l*h,M=a*u-o*h;return t*(x*v-m*y+g*_)-n*(p*v-m*w+g*S)+s*(p*y-x*w+g*M)-r*(p*_-x*S+m*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,y=t*l-s*a,_=t*c-r*a,w=n*l-s*o,S=n*c-r*o,M=s*c-r*l,b=h*x-u*p,I=h*m-d*p,C=h*g-f*p,D=u*m-d*x,z=u*g-f*x,X=d*g-f*m,N=v*X-y*z+_*D+w*C-S*I+M*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/N;return e[0]=(o*X-l*z+c*D)*W,e[1]=(s*z-n*X-r*D)*W,e[2]=(x*M-m*S+g*w)*W,e[3]=(d*S-u*M-f*w)*W,e[4]=(l*C-a*X-c*I)*W,e[5]=(t*X-s*C+r*I)*W,e[6]=(m*_-p*M-g*y)*W,e[7]=(h*M-d*_+f*y)*W,e[8]=(a*z-o*C+c*b)*W,e[9]=(n*C-t*z-r*b)*W,e[10]=(p*S-x*_+g*v)*W,e[11]=(u*_-h*S-f*v)*W,e[12]=(o*I-a*D-l*b)*W,e[13]=(t*D-n*I+s*b)*W,e[14]=(x*y-p*w-m*v)*W,e[15]=(h*w-u*y+d*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,y=l*h,_=l*u,w=n.x,S=n.y,M=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+_)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+y)*M,s[9]=(m-v)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,u=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===or)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ai)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===or)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new U,hi=new lt,Rp=new U(0,0,0),Cp=new U(1,1,1),Zi=new U,to=new U,$n=new U,Ad=new lt,Rd=new cn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ip=0,Cd=new U,Hs=new cn,Pi=new lt,no=new U,Br=new U,Pp=new U,Lp=new cn,Id=new U(1,0,0),Pd=new U(0,1,0),Ld=new U(0,0,1),Dd={type:"added"},Dp={type:"removed"},Ws={type:"childadded",child:null},bc={type:"childremoved",child:null},It=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new pi,n=new cn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ct}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?no.copy(e):no.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Br,no,this.up):Pi.lookAt(no,Br,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dp),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new U(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fe=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},io={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Ch(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wc(a,r,e+1/3),this.g=wc(a,r,e),this.b=wc(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return wt.workingToColorSpace(Ln.copy(this),e),Math.round(gt(Ln.r*255,0,255))*65536+Math.round(gt(Ln.g*255,0,255))*256+Math.round(gt(Ln.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=_n){wt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(io);let n=$r(Ji.h,io.h,t),s=$r(Ji.s,io.s,t),r=$r(Ji.l,io.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Le;Le.NAMES=Xu;var ra=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _s=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new U,Li=new U,Tc=new U,Di=new U,Xs=new U,qs=new U,Nd=new U,Ec=new U,Ac=new U,Rc=new U,Cc=new Bt,Ic=new Bt,Pc=new Bt,Fi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),Li.subVectors(n,t),Tc.subVectors(e,t);let a=di.dot(di),o=di.dot(Li),l=di.dot(Tc),c=Li.dot(Li),h=Li.dot(Tc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Cc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(e,t),Ic.fromBufferAttribute(e,n),Pc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Ic,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),Li.subVectors(e,t),di.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),di.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),Ec.subVectors(e,n);let l=Xs.dot(Ec),c=qs.dot(Ec);if(l<=0&&c<=0)return t.copy(n);Ac.subVectors(e,s);let h=Xs.dot(Ac),u=qs.dot(Ac);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Xs,a);Rc.subVectors(e,r);let f=Xs.dot(Rc),p=qs.dot(Rc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Nd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Nd,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),ro.subVectors(this.max,kr),Ys.subVectors(e.a,kr),Zs.subVectors(e.b,kr),Js.subVectors(e.c,kr),$i.subVectors(Zs,Ys),Ki.subVectors(Js,Zs),ds.subVectors(Ys,Js);let t=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-ds.y,ds.x,0];return!Lc(t,Ys,Zs,Js,ro)||(t=[1,0,0,0,1,0,0,0,1],!Lc(t,Ys,Zs,Js,ro))?!1:(ao.crossVectors($i,Ki),t=[ao.x,ao.y,ao.z],Lc(t,Ys,Zs,Js,ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,so=new mi,Ys=new U,Zs=new U,Js=new U,$i=new U,Ki=new U,ds=new U,kr=new U,ro=new U,ao=new U,us=new U;function Lc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var an=new U,oo=new ce,Up=0,tn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ph(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.array)}};var aa=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fp=new mi,zr=new U,Dc=new U,bi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Dc)),this.expandByPoint(zr.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Op=0,ri=new lt,Nc=new It,$s=new U,Kn=new mi,Gr=new mi,xn=new U,Zt=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lp(e)?oa:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(Kn.min,Gr.min),Kn.expandByPoint(xn),xn.addVectors(Kn.max,Gr.max),Kn.expandByPoint(xn)):(Kn.expandByPoint(Gr.min),Kn.expandByPoint(Gr.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xn.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(e,c),xn.add($s)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;let h=new U,u=new U,d=new U,f=new ce,p=new ce,x=new ce,m=new U,g=new U;function v(I,C,D){c[I]=c[C]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(z),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(z),o[I].add(m),o[C].add(m),o[D].add(m),l[I].add(g),l[C].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,C=y.length;I<C;++I){let D=y[I],z=D.start,X=D.count;for(let N=z,W=z+X;N<W;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new U,w=new U,S=new U,M=new U;function b(I){S.fromBufferAttribute(s,I),M.copy(S);let C=o[I];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),w.crossVectors(M,C);let z=w.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,z)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new tn(d,h,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new U,la=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ph(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.data.array)}},Uc=new U,Bp=new U,kp=new ct,fi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uc.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kp.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zp=0,ki=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=br,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=oh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ur=class extends ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,Vr=new U,js=new U,Qs=new U,er=new ce,Hr=new ce,qu=new lt,lo=new U,Wr=new U,co=new U,Fd=new ce,Fc=new ce,Od=new ce,ca=class extends It{constructor(e=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ho(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new la(n,3,0,!1)),Ks.setAttribute("uv",new la(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ho(lo.set(-.5,-.5,0),Qs,a,js,s,r),ho(Wr.set(.5,-.5,0),Qs,a,js,s,r),ho(co.set(.5,.5,0),Qs,a,js,s,r),Fd.set(0,0),Fc.set(1,0),Od.set(1,1);let o=e.ray.intersectTriangle(lo,Wr,co,!1,Vr);if(o===null&&(ho(Wr.set(-.5,.5,0),Qs,a,js,s,r),Fc.set(0,1),o=e.ray.intersectTriangle(lo,co,Wr,!1,Vr),o===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:Fi.getInterpolation(Vr,lo,Wr,co,Fd,Fc,Od,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ho(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*er.x-s*er.y,Hr.y=s*er.x+r*er.y):Hr.copy(er),i.copy(e),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(qu)}var Ui=new U,Oc=new U,uo=new U,fo=new U,ha=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oc.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),fo.copy(this.origin).sub(Oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(uo),o=fo.dot(this.direction),l=-fo.dot(uo),c=fo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(uo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(h),M,b,I,C,D,z,X,N,W,K,H,oe;if(_>=w&&_>=S?(I=l,z=u,W=p,oe=g,l>=0?(M=c,b=h,C=d,D=f,X=x,N=m,K=v,H=y):(M=h,b=c,C=f,D=d,X=m,N=x,K=y,H=v)):w>=S?(I=c,z=d,W=x,oe=v,c>=0?(M=h,b=l,C=f,D=u,X=m,N=p,K=y,H=g):(M=l,b=h,C=u,D=f,X=p,N=m,K=g,H=y)):(I=h,z=f,W=m,oe=y,h>=0?(M=l,b=c,C=u,D=d,X=p,N=x,K=g,H=v):(M=c,b=l,C=d,D=u,X=x,N=p,K=v,H=g)),I===0)return null;let J=M/I,re=b/I,le=1/I,Fe=C-J*z,$e=D-re*z,k=X-J*W,pe=N-re*W,Q=K-J*oe,Ce=H-re*oe,we=Q*pe-Ce*k,ze=Fe*Ce-$e*Q,ke=k*$e-pe*Fe;if(s){if(we<0||ze<0||ke<0)return null}else if((we<0||ze<0||ke<0)&&(we>0||ze>0||ke>0))return null;let Oe=we+ze+ke;if(Oe===0)return null;let ot=le*(we*z+ze*W+ke*oe);return(Oe>0?ot<0:ot>0)?null:this.at(ot/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bd=new lt,fs=new ha,po=new bi,kd=new U,mo=new U,go=new U,xo=new U,Bc=new U,_o=new U,zd=new U,yo=new U,on=class extends It{constructor(e=new Zt,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bc.fromBufferAttribute(u,e),a?_o.addScaledVector(Bc,h):_o.addScaledVector(Bc.sub(t),h))}t.add(_o)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(po.containsPoint(fs.origin)===!1&&(fs.intersectSphere(po,kd)===null||fs.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Bd.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){let S=o.getX(_),M=o.getX(_+1),b=o.getX(_+2);s=vo(this,g,e,n,c,h,u,S,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=vo(this,a,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=y;_<w;_+=3){let S=_,M=_+1,b=_+2;s=vo(this,g,e,n,c,h,u,S,M,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,y=m+1,_=m+2;s=vo(this,a,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Gp(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wi,o),l===null)return null;yo.copy(o),yo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:i}}function vo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,mo),i.getVertexPosition(l,go),i.getVertexPosition(c,xo);let h=Gp(i,e,t,n,mo,go,xo,zd);if(h){let u=new U;Fi.getBarycoord(zd,mo,go,xo,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,o,l,c,u,new ce)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,o,l,c,u,new ce)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Fi.getNormal(mo,go,xo,d.normal),h.face=d,h.barycoord=u}return h}var Xr=new Bt,Gd=new Bt,Vd=new Bt,Vp=new Bt,Hd=new lt,Mo=new U,kc=new bi,Wd=new lt,zc=new ha,da=class extends on{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(s),e.ray.intersectsSphere(kc)!==!1&&(Wd.copy(s).invert(),zc.copy(e.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pu?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Gd.fromBufferAttribute(s.attributes.skinIndex,e),Vd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xr.copy(t),t.set(0,0,0,0)):(Xr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vd.getComponent(r);if(a!==0){let o=Gd.getComponent(r);Hd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Vp.copy(Xr).applyMatrix4(Hd),a)}}return t.isVector4&&(t.w=Xr.w),t.applyMatrix4(this.bindMatrixInverse)}},fr=class extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yn,h=yn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xd=new lt,Hp=new lt,ua=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Hp;Xd.multiplyMatrices(o,t[r]),Xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pr(t,e,e,li,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(et("Skeleton: No bone found with UUID:",r),a=new fr),this.bones.push(a),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},fa=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new lt,qd=new lt,So=[],Yd=new mi,Wp=new lt,qr=new on,Yr=new bi,ln=class extends on{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Yd.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Yr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),qd.multiplyMatrices(n,tr),qr.matrixWorld=qd,qr.raycast(e,So);for(let a=0,o=So.length;a<o;a++){let l=So[a];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,ml,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ps=new bi,Xp=new ce(.5,.5),bo=new U,es=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-p,w-v).normalize(),s[1].setComponents(c+a,f+h,g+p,w+v).normalize(),s[2].setComponents(c+o,f+u,g+x,w+y).normalize(),s[3].setComponents(c-o,f-u,g-x,w-y).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,f-d,g-m,w-_).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-_).normalize(),t===ai)s[5].setComponents(c+l,f+d,g+m,w+_).normalize();else if(t===or)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Xp.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zd=new lt,Wo=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Zd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pa=class extends Tn{constructor(e=[],t=Is,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mr=class extends Tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends Tn{constructor(e,t,n=ei,s,r,a,o=yn,l=yn,c,h=Bi,u=1){if(h!==Bi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends gi{constructor(e,t=ei,n=Is,s,r,a=yn,o=yn,l,c=Bi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function p(x,m,g,v,y,_,w,S,M,b,I){let C=_/M,D=w/b,z=_/2,X=w/2,N=S/2,W=M+1,K=b+1,H=0,oe=0,J=new U;for(let re=0;re<K;re++){let le=re*D-X;for(let Fe=0;Fe<W;Fe++){let $e=Fe*C-z;J[x]=$e*v,J[m]=le*y,J[g]=N,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[g]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(Fe/M),u.push(1-re/b),H+=1}}for(let re=0;re<b;re++)for(let le=0;le<M;le++){let Fe=d+le+W*re,$e=d+le+W*(re+1),k=d+(le+1)+W*(re+1),pe=d+(le+1)+W*re;l.push(Fe,$e,pe),l.push($e,k,pe),oe+=6}o.addGroup(f,oe,I),f+=oe,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ys=class i extends Zt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=s+1,m=new U,g=new U;for(let v=0;v<=p;v++){let y=0,_=0,w=0,S=0;if(v<=n){let I=v/n,C=I*Math.PI/2;_=-h-e*Math.cos(C),w=e*Math.sin(C),S=-e*Math.cos(C),y=I*u}else if(v<=n+r){let I=(v-n)/r;_=-h+I*t,w=e,S=0,y=u+I*d}else{let I=(v-n-r)/n,C=I*Math.PI/2;_=h+e*Math.sin(C),w=e*Math.cos(C),S=e*Math.sin(C),y=u+d+I*u}let M=Math.max(0,Math.min(1,y/f)),b=0;v===0?b=.5/s:v===p&&(b=-.5/s);for(let I=0;I<=s;I++){let C=I/s,D=C*Math.PI*2,z=Math.sin(D),X=Math.cos(D);g.x=-w*X,g.y=_,g.z=w*z,o.push(g.x,g.y,g.z),m.set(-w*X,S,w*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,M)}if(v>0){let I=(v-1)*x;for(let C=0;C<s;C++){let D=I+C,z=I+C+1,X=v*x+C,N=v*x+C+1;a.push(D,z,X),a.push(z,N,X)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Nn=class i extends Zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Et=class i extends Zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function v(){let _=new U,w=new U,S=0,M=(t-e)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,D=C*(t-e)+e;for(let z=0;z<=s;z++){let X=z/s,N=X*l+o,W=Math.sin(N),K=Math.cos(N);w.x=D*W,w.y=-C*n+m,w.z=D*K,u.push(w.x,w.y,w.z),_.set(W,M,K).normalize(),d.push(_.x,_.y,_.z),f.push(X,1-C),I.push(p++)}x.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=x[I][b],D=x[I+1][b],z=x[I+1][b+1],X=x[I][b+1];(e>0||I!==0)&&(h.push(C,D,X),S+=3),(t>0||I!==r-1)&&(h.push(D,z,X),S+=3)}c.addGroup(g,S,0),g+=S}function y(_){let w=p,S=new ce,M=new U,b=0,I=_===!0?e:t,C=_===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let D=p;for(let z=0;z<=s;z++){let N=z/s*l+o,W=Math.cos(N),K=Math.sin(N);M.x=I*K,M.y=m*C,M.z=I*W,u.push(M.x,M.y,M.z),d.push(0,C,0),S.x=W*.5+.5,S.y=K*.5*C+.5,f.push(S.x,S.y),p++}for(let z=0;z<s;z++){let X=w+z,N=D+z;_===!0?h.push(N,N+1,X):h.push(N+1,N,X),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hn=class i extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xa=class i extends Zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new U,_=new U,w=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],_),f(t[S+2],w),l(y,_,w,v)}function l(v,y,_,w){let S=w+1,M=[];for(let b=0;b<=S;b++){M[b]=[];let I=v.clone().lerp(_,b/S),C=y.clone().lerp(_,b/S),D=S-b;for(let z=0;z<=D;z++)z===0&&b===S?M[b][z]=I:M[b][z]=I.clone().lerp(C,z/D)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let C=Math.floor(I/2);I%2===0?(d(M[b][C+1]),d(M[b+1][C]),d(M[b][C])):(d(M[b][C+1]),d(M[b+1][C+1]),d(M[b+1][C]))}}function c(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(_,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],w=a[v+4],S=Math.max(y,_,w),M=Math.min(y,_,w);S>.9&&M<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function p(){let v=new U,y=new U,_=new U,w=new U,S=new ce,M=new ce,b=new ce;for(let I=0,C=0;I<r.length;I+=9,C+=6){v.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),S.set(a[C+0],a[C+1]),M.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),w.copy(v).add(y).add(_).divideScalar(3);let D=m(w);x(S,C+0,v,D),x(M,C+2,y,D),x(b,C+4,_,D)}}function x(v,y,_,w){w<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},vs=class i extends xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new lt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xo=class extends gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Jd=new U,$d=new U,Gc=new Dh,Vc=new Dh,Hc=new Dh,ts=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($d.subVectors(s[0],s[1]).add(s[0]),c=$d);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Jd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Gc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Vc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Hc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Vc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Gc.calc(l),Vc.calc(l),Hc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function qp(i,e){let t=1-i;return t*t*e}function Yp(i,e){return 2*(1-i)*i*e}function Zp(i,e){return i*i*e}function Kr(i,e,t,n){return qp(i,e)+Yp(i,t)+Zp(i,n)}function Jp(i,e){let t=1-i;return t*t*t*e}function $p(i,e){let t=1-i;return 3*t*t*i*e}function Kp(i,e){return 3*(1-i)*i*i*e}function jp(i,e){return i*i*i*e}function jr(i,e,t,n,s){return Jp(i,e)+$p(i,t)+Kp(i,n)+jp(i,s)}var _a=class extends jn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,s.x,r.x,a.x,o.x),jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends jn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(jr(e,s.x,r.x,a.x,o.x),jr(e,s.y,r.y,a.y,o.y),jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends jn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends jn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends jn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends jn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Kr(e,s.x,r.x,a.x),Kr(e,s.y,r.y,a.y),Kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Kd(o,l.x,c.x,h.x,u.x),Kd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Xo,CatmullRomCurve3:ts,CubicBezierCurve:_a,CubicBezierCurve3:qo,EllipseCurve:gr,LineCurve:ya,LineCurve3:Yo,QuadraticBezierCurve:va,QuadraticBezierCurve3:Ma,SplineCurve:Ms}),Jo=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sa=class extends Jo{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new va(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new _a(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ms(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new gr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends Sa{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Sa().fromJSON(s))}return this}};function Qp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Yu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=s0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ba(r,a,t,o,l,c,0),a}function Yu(i,e,t,n,s){let r;if(s===m0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=jd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=jd(a/n|0,i[a],i[a+1],r);return r&&xr(r,r.next)&&(Ta(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xr(t,t.next)||Kt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,a){if(!i)return;!a&&r&&c0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?t0(i,n,s,r):e0(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=n0(Ss(i),e),ba(i,e,t,n,s,r,2)):a===2&&i0(i,e,t,n,s,r):ba(Ss(i),e,t,n,s,r,1);break}}}function e0(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Zr(s,o,r,l,a,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=$c(f,p,e,t,n),v=$c(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Zr(o,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Zr(o,h,l,u,c,d,_.x,_.y)&&Kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Zr(o,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Zr(o,h,l,u,c,d,_.x,_.y)&&Kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function n0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!xr(n,s)&&Ju(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function i0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let l=$u(a,o);a=Ss(a,a.next),l=Ss(l,l.next),ba(a,e,t,n,s,r,0),ba(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function s0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Yu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(d0(c))}s.sort(r0);for(let r=0;r<s.length;r++)t=a0(s[r],t);return t}function r0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function a0(i,e){let t=o0(i,e);if(!t)return e;let n=$u(t,i);return Ss(n,n.next),Ss(t,t.next)}function o0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(xr(i,t))return t;do{if(xr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&l0(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function l0(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function c0(i,e,t,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,h0(s)}function h0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $c(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function d0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Zr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Zu(i,e,t,n,s,r,a,o)}function u0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f0(i,e)&&(wa(i,e)&&wa(e,i)&&p0(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||xr(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xr(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){let s=To(Kt(i,e,t)),r=To(Kt(i,e,n)),a=To(Kt(t,n,i)),o=To(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&wo(i,t,e)||r===0&&wo(i,n,e)||a===0&&wo(t,i,n)||o===0&&wo(t,e,n))}function wo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function To(i){return i>0?1:i<0?-1:0}function f0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function p0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $u(i,e){let t=Kc(i.i,i.x,i.y),n=Kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jd(i,e,t,n){let s=Kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jc=class{static triangulate(e,t,n=2){return Qp(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qd(e),eu(n,e);let a=e.length;t.forEach(Qd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,eu(n,t[l]);let o=jc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function eu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dn=class i extends Zt{constructor(e=new Mn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:g0,y,_=!1,w,S,M,b;if(g){y=g.getSpacedPoints(h),_=!0,d=!1;let se=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,se),S=new U,M=new U,b=new U}d||(m=0,f=0,p=0,x=0);let I=o.extractPoints(c),C=I.shape,D=I.holes;if(!ms.isClockWise(C)){C=C.reverse();for(let se=0,ye=D.length;se<ye;se++){let xe=D[se];ms.isClockWise(xe)&&(D[se]=xe.reverse())}}function X(se){let xe=10000000000000001e-36,Ie=se[0];for(let Ee=1;Ee<=se.length;Ee++){let st=Ee%se.length,Be=se[st],vt=Be.x-Ie.x,Mt=Be.y-Ie.y,Rt=vt*vt+Mt*Mt,O=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Ie.x),Math.abs(Ie.y)),Jt=xe*O*O;if(Rt<=Jt){se.splice(st,1),Ee--;continue}Ie=Be}}X(C),D.forEach(X);let N=D.length,W=C;for(let se=0;se<N;se++){let ye=D[se];C=C.concat(ye)}function K(se,ye,xe){return ye||rt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ye,xe)}let H=C.length;function oe(se,ye,xe){let Ie,Ee,st,Be=se.x-ye.x,vt=se.y-ye.y,Mt=xe.x-se.x,Rt=xe.y-se.y,O=Be*Be+vt*vt,Jt=Be*Rt-vt*Mt;if(Math.abs(Jt)>Number.EPSILON){let yt=Math.sqrt(O),qe=Math.sqrt(Mt*Mt+Rt*Rt),ae=ye.x-vt/yt,Xt=ye.y+Be/yt,Ke=xe.x-Rt/qe,je=xe.y+Mt/qe,R=((Ke-ae)*Rt-(je-Xt)*Mt)/(Be*Rt-vt*Mt);Ie=ae+Be*R-se.x,Ee=Xt+vt*R-se.y;let T=Ie*Ie+Ee*Ee;if(T<=2)return new ce(Ie,Ee);st=Math.sqrt(T/2)}else{let yt=!1;Be>Number.EPSILON?Mt>Number.EPSILON&&(yt=!0):Be<-Number.EPSILON?Mt<-Number.EPSILON&&(yt=!0):Math.sign(vt)===Math.sign(Rt)&&(yt=!0),yt?(Ie=-vt,Ee=Be,st=Math.sqrt(O)):(Ie=Be,Ee=vt,st=Math.sqrt(O/2))}return new ce(Ie/st,Ee/st)}let J=[];for(let se=0,ye=W.length,xe=ye-1,Ie=se+1;se<ye;se++,xe++,Ie++)xe===ye&&(xe=0),Ie===ye&&(Ie=0),J[se]=oe(W[se],W[xe],W[Ie]);let re=[],le,Fe=J.concat();for(let se=0,ye=N;se<ye;se++){let xe=D[se];le=[];for(let Ie=0,Ee=xe.length,st=Ee-1,Be=Ie+1;Ie<Ee;Ie++,st++,Be++)st===Ee&&(st=0),Be===Ee&&(Be=0),le[Ie]=oe(xe[Ie],xe[st],xe[Be]);re.push(le),Fe=Fe.concat(le)}let $e;if(m===0)$e=ms.triangulateShape(W,D);else{let se=[],ye=[];for(let xe=0;xe<m;xe++){let Ie=xe/m,Ee=f*Math.cos(Ie*Math.PI/2),st=p*Math.sin(Ie*Math.PI/2)+x;for(let Be=0,vt=W.length;Be<vt;Be++){let Mt=K(W[Be],J[Be],st);ze(Mt.x,Mt.y,-Ee),Ie===0&&se.push(Mt)}for(let Be=0,vt=N;Be<vt;Be++){let Mt=D[Be];le=re[Be];let Rt=[];for(let O=0,Jt=Mt.length;O<Jt;O++){let yt=K(Mt[O],le[O],st);ze(yt.x,yt.y,-Ee),Ie===0&&Rt.push(yt)}Ie===0&&ye.push(Rt)}}$e=ms.triangulateShape(se,ye)}let k=$e.length,pe=p+x;for(let se=0;se<H;se++){let ye=d?K(C[se],Fe[se],pe):C[se];_?(M.copy(w.normals[0]).multiplyScalar(ye.x),S.copy(w.binormals[0]).multiplyScalar(ye.y),b.copy(y[0]).add(M).add(S),ze(b.x,b.y,b.z)):ze(ye.x,ye.y,0)}for(let se=1;se<=h;se++)for(let ye=0;ye<H;ye++){let xe=d?K(C[ye],Fe[ye],pe):C[ye];_?(M.copy(w.normals[se]).multiplyScalar(xe.x),S.copy(w.binormals[se]).multiplyScalar(xe.y),b.copy(y[se]).add(M).add(S),ze(b.x,b.y,b.z)):ze(xe.x,xe.y,u/h*se)}for(let se=m-1;se>=0;se--){let ye=se/m,xe=f*Math.cos(ye*Math.PI/2),Ie=p*Math.sin(ye*Math.PI/2)+x;for(let Ee=0,st=W.length;Ee<st;Ee++){let Be=K(W[Ee],J[Ee],Ie);ze(Be.x,Be.y,u+xe)}for(let Ee=0,st=D.length;Ee<st;Ee++){let Be=D[Ee];le=re[Ee];for(let vt=0,Mt=Be.length;vt<Mt;vt++){let Rt=K(Be[vt],le[vt],Ie);_?ze(Rt.x,Rt.y+y[h-1].y,y[h-1].x+xe):ze(Rt.x,Rt.y,u+xe)}}}Q(),Ce();function Q(){let se=s.length/3;if(d){let ye=0,xe=H*ye;for(let Ie=0;Ie<k;Ie++){let Ee=$e[Ie];ke(Ee[2]+xe,Ee[1]+xe,Ee[0]+xe)}ye=h+m*2,xe=H*ye;for(let Ie=0;Ie<k;Ie++){let Ee=$e[Ie];ke(Ee[0]+xe,Ee[1]+xe,Ee[2]+xe)}}else{for(let ye=0;ye<k;ye++){let xe=$e[ye];ke(xe[2],xe[1],xe[0])}for(let ye=0;ye<k;ye++){let xe=$e[ye];ke(xe[0]+H*h,xe[1]+H*h,xe[2]+H*h)}}n.addGroup(se,s.length/3-se,0)}function Ce(){let se=s.length/3,ye=0;we(W,ye),ye+=W.length;for(let xe=0,Ie=D.length;xe<Ie;xe++){let Ee=D[xe];we(Ee,ye),ye+=Ee.length}n.addGroup(se,s.length/3-se,1)}function we(se,ye){let xe=se.length;for(;--xe>=0;){let Ie=xe,Ee=xe-1;Ee<0&&(Ee=se.length-1);for(let st=0,Be=h+m*2;st<Be;st++){let vt=H*st,Mt=H*(st+1),Rt=ye+Ie+vt,O=ye+Ee+vt,Jt=ye+Ee+Mt,yt=ye+Ie+Mt;Oe(Rt,O,Jt,yt)}}}function ze(se,ye,xe){l.push(se),l.push(ye),l.push(xe)}function ke(se,ye,xe){ot(se),ot(ye),ot(xe);let Ie=s.length/3,Ee=v.generateTopUV(n,s,Ie-3,Ie-2,Ie-1);ht(Ee[0]),ht(Ee[1]),ht(Ee[2])}function Oe(se,ye,xe,Ie){ot(se),ot(ye),ot(Ie),ot(ye),ot(xe),ot(Ie);let Ee=s.length/3,st=v.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);ht(st[0]),ht(st[1]),ht(st[3]),ht(st[1]),ht(st[2]),ht(st[3])}function ot(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function ht(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return x0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zo[s.type]().fromJSON(s)),new i(n,e.options)}},g0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-p),new ce(x,1-g)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-p),new ce(m,1-g)]}};function x0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bs=class i extends xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ws=class i extends Zt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new ce,f=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let y=n+v*h*s,_=Math.sin(y),w=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*w,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let M=l[3*S+0]*_,b=l[3*S+1],I=l[3*S+0]*w;c.push(M,b,I)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,w=_,S=_+e.length,M=_+e.length+1,b=_+1;r.push(w,S,b),r.push(M,b,S)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("uv",new xt(o,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var tt=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let y=0;y<c;y++){let _=y*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,_=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;f.push(y,_,S),f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ze=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=a+y*o,w=e*Math.cos(_),S=Math.sqrt(e*e-w*w),M=0;g===0&&a===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let I=b/t,C=s+I*r;u.x=-S*Math.cos(C),u.y=w,u.z=S*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(I+M,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],_=h[g][v],w=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(y,_,S),(g!==n-1||l<Math.PI)&&f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nn=class i extends Zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ts=class i extends Zt{constructor(e=new Ma(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new ce,h=new U,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),g()}function m(y){h=e.getPointAt(y/t,h);let _=a.normals[y],w=a.binormals[y];for(let S=0;S<=s;S++){let M=S/s*Math.PI*2,b=Math.sin(M),I=-Math.cos(M);l.x=I*_.x+b*w.x,l.y=I*_.y+b*w.y,l.z=I*_.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),M=(s+1)*y+_,b=(s+1)*(y-1)+_;p.push(w,S,b),p.push(S,M,b)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(tu(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let s in n)e[s]=n[s]}return e}function tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Ku={clone:Ls,merge:Un},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends Vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _r=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,o=2*t-n;break;case Jc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:a=e,l=2*n-t;break;case Jc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+y*a[l+w]+_*a[u+w];return r}},Qo=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},el=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],y=u[g+1],_=e*d+p*2,w=h[_],S=h[_+1],M=S0(n,t,v,w,s);r[p]=ju(M,x,y,S,m)}return r}};function ju(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function M0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function S0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ju(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=M0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Eo(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Eo(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Eo(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ko;var is=class extends Qn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Qr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Qn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Qr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="vector";var al=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new al,ol=class{constructor(e){this.manager=e!==void 0?e:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Aa=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wc=new lt,su=new U,ru=new U,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===or||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ao=new U,Ro=new cn,vi=new U,Ca=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ao,Ro,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Ro,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ao,Ro,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ao,Ro,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new U,au=new ce,ou=new ce,Dn=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qc=class extends Ra{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},Ia=class extends yr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Es=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends Ra{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,Mr=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new Dn(ir,sr,e,t);r.layers=this.layers,this.add(r);let a=new Dn(ir,sr,e,t);a.layers=this.layers,this.add(a);let o=new Dn(ir,sr,e,t);o.layers=this.layers,this.add(o);let l=new Dn(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new Dn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ll=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",b0=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",w0="[^"+Uh.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Fh),E0=/(WCOD+)?/.source.replace("WCOD",w0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),C0=new RegExp("^"+T0+E0+A0+R0+"$"),I0=["material","materials","bones","map"],th=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=th;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Oh(i,e,t,n){let s=P0(n);switch(t){case Mh:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case Sh:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case bl:case wl:case El:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Oa:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(i){switch(i){case Wn:case xh:return{byteLength:1,components:1};case Tr:case _h:case ni:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case ei:case ul:case ti:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function D0(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
}`,Lm=`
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,t1=`#define PHONG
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
}`,n1=`#define PHONG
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
}`,i1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,r1=`#define TOON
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
}`,a1=`#define TOON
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
}`,o1=`uniform float size;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,h1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,u1=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:N0,alphahash_pars_fragment:U0,alphamap_fragment:F0,alphamap_pars_fragment:O0,alphatest_fragment:B0,alphatest_pars_fragment:k0,aomap_fragment:z0,aomap_pars_fragment:G0,batching_pars_vertex:V0,batching_vertex:H0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:q0,iridescence_fragment:Y0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:j0,color_fragment:Q0,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:dm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:ym,gradientmap_pars_fragment:vm,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:bm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Nm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:km,map_fragment:zm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:Zm,morphtarget_pars_vertex:Jm,morphtarget_vertex:$m,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:ag,opaque_fragment:og,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:dg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:vg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:bg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Eg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Ig,uv_vertex:Pg,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:kg,depth_frag:zg,distance_vert:Gg,distance_frag:Vg,equirect_vert:Hg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:Jg,meshlambert_frag:$g,meshmatcap_vert:Kg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:e1,meshphong_vert:t1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:r1,meshtoon_frag:a1,points_vert:o1,points_frag:l1,shadow_vert:c1,shadow_frag:h1,sprite_vert:d1,sprite_frag:u1},De={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ai={basic:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Un([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Un([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Le(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Un([De.points,De.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Un([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Un([De.common,De.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Un([De.sprite,De.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Un([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Un([De.lights,De.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ai.physical={uniforms:Un([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Kl={r:0,b:0,g:0},f1=new lt,bf=new ct;bf.set(-1,0,0,0,1,0,0,0,1);function p1(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=e.get(y,_)}return y}function p(v){let y=!1,_=f(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new on(new vn(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Ls(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bf),c.material.toneMapped=wt.getTransfer(_.colorSpace)!==Nt,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new on(new tt(2,2),new Vn({name:"BackgroundMaterial",uniforms:Ls(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=wt.getTransfer(_.colorSpace)!==Nt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(Kl,Nh(i)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function m1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,z,X,N,W){let K=!1,H=u(D,N,X,z);r!==H&&(r=H,c(r.object)),K=f(D,N,X,W),K&&p(D,N,X,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,_(D,z,X,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,z,X,N){let W=N.wireframe===!0,K=n[z.id];K===void 0&&(K={},n[z.id]=K);let H=D.isInstancedMesh===!0?D.id:0,oe=K[H];oe===void 0&&(oe={},K[H]=oe);let J=oe[X.id];J===void 0&&(J={},oe[X.id]=J);let re=J[W];return re===void 0&&(re=d(l()),J[W]=re),re}function d(D){let z=[],X=[],N=[];for(let W=0;W<t;W++)z[W]=0,X[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,z,X,N){let W=r.attributes,K=z.attributes,H=0,oe=X.getAttributes();for(let J in oe)if(oe[J].location>=0){let le=W[J],Fe=K[J];if(Fe===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Fe=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Fe=D.instanceColor)),le===void 0||le.attribute!==Fe||Fe&&le.data!==Fe.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function p(D,z,X,N){let W={},K=z.attributes,H=0,oe=X.getAttributes();for(let J in oe)if(oe[J].location>=0){let le=K[J];le===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(le=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(le=D.instanceColor));let Fe={};Fe.attribute=le,le&&le.data&&(Fe.data=le.data),W[J]=Fe,H++}r.attributes=W,r.attributesNum=H,r.index=N}function x(){let D=r.newAttributes;for(let z=0,X=D.length;z<X;z++)D[z]=0}function m(D){g(D,0)}function g(D,z){let X=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;X[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),W[D]!==z&&(i.vertexAttribDivisor(D,z),W[D]=z)}function v(){let D=r.newAttributes,z=r.enabledAttributes;for(let X=0,N=z.length;X<N;X++)z[X]!==D[X]&&(i.disableVertexAttribArray(X),z[X]=0)}function y(D,z,X,N,W,K,H){H===!0?i.vertexAttribIPointer(D,z,X,W,K):i.vertexAttribPointer(D,z,X,N,W,K)}function _(D,z,X,N){x();let W=N.attributes,K=X.getAttributes(),H=z.defaultAttributeValues;for(let oe in K){let J=K[oe];if(J.location>=0){let re=W[oe];if(re===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),re!==void 0){let le=re.normalized,Fe=re.itemSize,$e=e.get(re);if($e===void 0)continue;let k=$e.buffer,pe=$e.type,Q=$e.bytesPerElement,Ce=pe===i.INT||pe===i.UNSIGNED_INT||re.gpuType===ul;if(re.isInterleavedBufferAttribute){let we=re.data,ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,ke=re.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Oe=0;Oe<J.locationSize;Oe++)g(J.location+Oe,we.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Oe=0;Oe<J.locationSize;Oe++)m(J.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Oe=0;Oe<J.locationSize;Oe++)y(J.location+Oe,Fe/J.locationSize,pe,le,ze*Q,(ke+Fe/J.locationSize*Oe)*Q,Ce)}else{if(re.isInstancedBufferAttribute){for(let we=0;we<J.locationSize;we++)g(J.location+we,re.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let we=0;we<J.locationSize;we++)m(J.location+we);i.bindBuffer(i.ARRAY_BUFFER,k);for(let we=0;we<J.locationSize;we++)y(J.location+we,Fe/J.locationSize,pe,le,Fe*Q,Fe/J.locationSize*we*Q,Ce)}}else if(H!==void 0){let le=H[oe];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(J.location,le);break;case 3:i.vertexAttrib3fv(J.location,le);break;case 4:i.vertexAttrib4fv(J.location,le);break;default:i.vertexAttrib1fv(J.location,le)}}}}v()}function w(){I();for(let D in n){let z=n[D];for(let X in z){let N=z[X];for(let W in N){let K=N[W];for(let H in K)h(K[H].object),delete K[H];delete N[W]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let z=n[D.id];for(let X in z){let N=z[X];for(let W in N){let K=N[W];for(let H in K)h(K[H].object),delete K[H];delete N[W]}}delete n[D.id]}function M(D){for(let z in n){let X=n[z];for(let N in X){let W=X[N];if(W[D.id]===void 0)continue;let K=W[D.id];for(let H in K)h(K[H].object),delete K[H];delete W[D.id]}}}function b(D){for(let z in n){let X=n[z],N=D.isInstancedMesh===!0?D.id:0,W=X[N];if(W!==void 0){for(let K in W){let H=W[K];for(let oe in H)h(H[oe].object),delete H[oe];delete W[K]}delete X[N],Object.keys(X).length===0&&delete n[z]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function g1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==li&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let b=M===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Wn&&M!==ti&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:S}}function _1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=g.clippingState||null;l.value=_,_=h(p,d,y,f);for(let w=0;w!==y;++w)_[w]=t[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Va=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Rs});r.uniforms.tEquirect.value=t;let a=new on(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=zn),new Mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ef=256,y1=3,v1=20,wf=256,Tf=16,M1=3,S1=new U,b1=new Le,Ar=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new on(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=S1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(b1));let m=new Mr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ef,Ih(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===wr?this._setSize(e.image.length===0?ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tf(e,!1,!1),n=Math.log2(e)-y1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=w1(),this._integrationMaterial=T1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-M1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function tf(i,e,t){return new Va(i,{minFilter:zi,generateMipmaps:e,type:ni,colorSpace:xs,depthBuffer:t})}function Ha(i,e,t){return new Vn({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:En,blending:Rs,depthTest:!1,depthWrite:!1})}function w1(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wf}u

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
	`)}function T1(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tf}},`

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
	`)}function E1(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v1}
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
	`)}function nf(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sf(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===cl||f===hl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Va(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===cl||f===hl,x=f===Is||f===wr;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===cl?d.mapping=Is:f===hl&&(d.mapping=wr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function R1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gs("WebGLRenderer: "+n+" extension not supported."),s}}}function C1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,y=m.count>=65535?oa:aa,_=new y(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let M=x.array;g=x.version;for(let b=0,I=0;b<v;b+=3){let C=M[b+0],D=M[b+1],z=M[b+2];w[I++]=C,w[I++]=D,w[I++]=D,w[I++]=z,w[I++]=z,w[I++]=C}}else{g=m.version;for(let M=0,b=0;M<v;M+=3){let I=M+0,C=M+1,D=M+2;w[b++]=I,w[b++]=C,w[b++]=C,w[b++]=D,w[b++]=D,w[b++]=I}}_.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function I1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function P1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function L1(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*w*4*u),M=new ia(S,_,w,u);M.type=ti,M.needsUpdate=!0;let b=y*4;for(let C=0;C<u;C++){let D=m[C],z=g[C],X=v[C],N=_*w*4*C;for(let W=0;W<D.count;W++){let K=W*b;f===!0&&(s.fromBufferAttribute(D,W),S[N+K+0]=s.x,S[N+K+1]=s.y,S[N+K+2]=s.z,S[N+K+3]=0),p===!0&&(s.fromBufferAttribute(z,W),S[N+K+4]=s.x,S[N+K+5]=s.y,S[N+K+6]=s.z,S[N+K+7]=0),x===!0&&(s.fromBufferAttribute(X,W),S[N+K+8]=s.x,S[N+K+9]=s.y,S[N+K+10]=s.z,S[N+K+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new ce(_,w)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function D1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var N1={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[uh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function U1(i,e,t,n,s,r){let a=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Zt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new on(h,u),f=new Es(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,y=[],_=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),l!==null&&l.setSize(w,S);for(let M=0;M<y.length;M++){let b=y[M];b.setSize&&b.setSize(w,S)}},this.setEffects=function(w){y=w,_=y.length>0&&y[0].isRenderPass===!0;let S=a.width,M=a.height;y.length>0&&o===null&&(o=new Gn(S,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(S,M,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new gi(S,M),r===!0&&(c.format=Gi,c.type=Ps)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<y.length;I++){let C=y[I];C.setSize&&C.setSize(S,M),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,S){if(m||w.toneMapping===oi&&y.length===0)return!1;if(v=S,S!==null){let M=S.width,b=S.height;(a.width!==M||a.height!==b)&&this.setSize(M,b)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=oi,!0},this.hasRenderPass=function(){return _},this.end=function(w,S){w.toneMapping=g,m=!0;let M=a,b=o;for(let I=0;I<y.length;I++){let C=y[I];C.enabled!==!1&&(C.render(w,b,M,S),C.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},wt.getTransfer(p)===Nt&&(u.defines.SRGB_TRANSFER="");let I=N1[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ef=new Tn,Af=new gi(1,1),Rf=new ma(1),Cf=new ia,If=new Vo,Pf=new pa,rf=[],af=[],of=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=af[e];t===void 0&&(t=new Int32Array(e),af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;cf.set(n),i.uniformMatrix2fv(this.addr,!1,cf),fn(t,n)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),fn(t,n)}}function V1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),fn(t,n)}}function H1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function Y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=Eh,i.needsUpdate=!0),i}function K1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(Af):r=Ef,t.setTexture2D(e||r,s)}function j1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||If,s)}function Q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(Rf):r=Pf,t.setTextureCube(e||r,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cf,s)}function tx(i){switch(i){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return k1;case 35674:return z1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return H1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return Z1;case 36295:return J1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return ex}}function nx(i,e){i.uniform1fv(this.addr,e)}function ix(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function sx(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function rx(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function ax(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ox(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lx(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cx(i,e){i.uniform1iv(this.addr,e)}function hx(i,e){i.uniform2iv(this.addr,e)}function dx(i,e){i.uniform3iv(this.addr,e)}function ux(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function px(i,e){i.uniform2uiv(this.addr,e)}function mx(i,e){i.uniform3uiv(this.addr,e)}function gx(i,e){i.uniform4uiv(this.addr,e)}function xx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(Af):a=Ef;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _x(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||If,r[a])}function yx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(Rf):a=Pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cf,r[a])}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return vx}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tx(t.type)}},Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mx(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function Sx(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),a=Bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hf(t,c===void 0?new zh(o,i,e):new Gh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Vh(o),hf(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Sx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bx=37297,wx=0;function Tx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var uf=new ct;function Ex(i){wt._getMatrix(uf,wt.workingColorSpace,i);let e=`mat3( ${uf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ff(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tx(i.getShaderSource(e),o)}else return r}function Ax(i,e){let t=Ex(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rx={[ch]:"Linear",[hh]:"Reinhard",[dh]:"Cineon",[uh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function Cx(i,e){let t=Rx[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jl=new U;function Ix(){wt.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function Lx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ga(i){return i!==""}function pf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(Nx,Ux)}function Ux(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(i){return i.replace(Fx,Ox)}function Ox(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Bx={[As]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function kx(i){return Bx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zx={[wr]:"ENVMAP_MODE_REFRACTION"};function Gx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vx={[lh]:"ENVMAP_BLENDING_MULTIPLY",[Cu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function Hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Wx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=kx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Gx(t),u=Hx(t),d=Px(t),f=Lx(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ga).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ga).join(`
`),m.length>0&&(m+=`
`)):(x=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),m=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?_t.tonemapping_pars_fragment:"",t.toneMapping!==oi?Cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Ax("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),a=Hh(a),a=pf(a,t),a=mf(a,t),o=Hh(o),o=pf(o,t),o=mf(o,t),a=gf(a),o=gf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,y=g+m+o,_=df(s,s.VERTEX_SHADER,v),w=df(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(_)||"",X=s.getShaderInfoLog(w)||"",N=D.trim(),W=z.trim(),K=X.trim(),H=!0,oe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,w);else{let J=ff(s,_,"vertex"),re=ff(s,w,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+J+`
`+re)}else N!==""?et("WebGLProgram: Program Info Log:",N):(W===""||K==="")&&(oe=!1);oe&&(C.diagnostics={runnable:H,programLog:N,vertexShader:{log:W,prefix:x},fragmentShader:{log:K,prefix:m}})}s.deleteShader(_),s.deleteShader(w),M=new Er(s,p),b=Dx(s,p)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,bx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var Xx=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function qx(i){return i===rs||i===Oa||i===Ba}function Yx(i,e,t,n,s,r){let a=new sa,o=new Wh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,I,C,D,z){let X=C.fog,N=D.geometry,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=e.get(M.envMap||W,K),oe=d[M.type],J=n.precision;M.precision!==null&&(J=n.getMaxPrecision(M.precision),J!==M.precision&&et("WebGLProgram.getParameters:",M.precision,"not supported, using",J,"instead."));let re=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,le=re!==void 0?re.length:0,Fe=0;N.morphAttributes.position!==void 0&&(Fe=1),N.morphAttributes.normal!==void 0&&(Fe=2),N.morphAttributes.color!==void 0&&(Fe=3);let $e,k,pe,Q;if(oe){let Pe=Ai[oe];$e=Pe.vertexShader,k=Pe.fragmentShader}else{$e=M.vertexShader,k=M.fragmentShader;let Pe=o.getVertexShaderStage(M),Ot=o.getFragmentShaderStage(M);o.update(M,Pe,Ot),pe=Pe.id,Q=Ot.id}let Ce=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ze=D.isInstancedMesh===!0,ke=D.isBatchedMesh===!0,Oe=!!M.map,ot=!!M.matcap,ht=!!H,se=ht&&H.isPMREMTexture===!0,ye=!!M.aoMap,xe=!!M.lightMap,Ie=!!M.bumpMap&&M.wireframe===!1,Ee=!!M.normalMap,st=!!M.displacementMap,Be=!!M.emissiveMap,vt=!!M.metalnessMap,Mt=!!M.roughnessMap,Rt=M.anisotropy>0,O=M.clearcoat>0,Jt=M.diffuseRoughness>0,yt=M.dispersion>0,qe=M.retroreflectivity>0,ae=M.iridescence>0,Xt=M.sheen>0,Ke=M.transmission>0,je=Rt&&!!M.anisotropyMap,R=O&&!!M.clearcoatMap,T=O&&!!M.clearcoatNormalMap,G=O&&!!M.clearcoatRoughnessMap,ue=Jt&&!!M.diffuseRoughnessMap,ne=ae&&!!M.iridescenceMap,ie=ae&&!!M.iridescenceThicknessMap,de=Xt&&!!M.sheenColorMap,Y=Xt&&!!M.sheenRoughnessMap,j=!!M.specularMap,me=!!M.specularColorMap,P=!!M.specularIntensityMap,ee=Ke&&!!M.transmissionMap,$=Ke&&!!M.thicknessMap,be=!!M.gradientMap,ve=!!M.alphaMap,Se=M.alphaTest>0,Je=!!M.alphaHash,mt=!!M.extensions,_e=oi;M.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(_e=i.toneMapping);let Qe=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,pt={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:k,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:J,batching:ke,batchingColor:ke&&D._colorsTexture!==null,instancing:ze,instancingColor:ze&&D.instanceColor!==null,instancingMorph:ze&&D.morphTexture!==null,outputColorSpace:Ce===null?i.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:ot,envMap:ht,envMapMode:ht&&H.mapping,envMapPMREM:se,envMapMaxLod:se?Qe.length-1:null,envMapSize:se?Qe[0].width:null,aoMap:ye,lightMap:xe,bumpMap:Ie,normalMap:Ee,displacementMap:st,emissiveMap:Be,normalMapObjectSpace:Ee&&M.normalMapType===Nu,normalMapTangentSpace:Ee&&M.normalMapType===Jl,packedNormalMap:Ee&&M.normalMapType===Jl&&qx(M.normalMap.format),metalnessMap:vt,roughnessMap:Mt,anisotropy:Rt,anisotropyMap:je,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Jt,diffuseRoughnessMap:ue,dispersion:yt,retroreflection:qe,iridescence:ae,iridescenceMap:ne,iridescenceThicknessMap:ie,sheen:Xt,sheenColorMap:de,sheenRoughnessMap:Y,specularMap:j,specularColorMap:me,specularIntensityMap:P,transmission:Ke,transmissionMap:ee,thicknessMap:$,gradientMap:be,opaque:M.transparent===!1&&M.blending===br&&M.alphaToCoverage===!1,alphaMap:ve,alphaTest:Se,alphaHash:Je,combine:M.combine,mapUv:Oe&&f(M.map.channel),aoMapUv:ye&&f(M.aoMap.channel),lightMapUv:xe&&f(M.lightMap.channel),bumpMapUv:Ie&&f(M.bumpMap.channel),normalMapUv:Ee&&f(M.normalMap.channel),displacementMapUv:st&&f(M.displacementMap.channel),emissiveMapUv:Be&&f(M.emissiveMap.channel),metalnessMapUv:vt&&f(M.metalnessMap.channel),roughnessMapUv:Mt&&f(M.roughnessMap.channel),anisotropyMapUv:je&&f(M.anisotropyMap.channel),clearcoatMapUv:R&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(M.sheenRoughnessMap.channel),specularMapUv:j&&f(M.specularMap.channel),specularColorMapUv:me&&f(M.specularColorMap.channel),specularIntensityMapUv:P&&f(M.specularIntensityMap.channel),transmissionMapUv:ee&&f(M.transmissionMap.channel),thicknessMapUv:$&&f(M.thicknessMap.channel),alphaMapUv:ve&&f(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ee||Rt),vertexNormals:!!N.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Oe||ve),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||N.attributes.normal===void 0&&Ee===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===Nt,decodeVideoTextureEmissive:Be&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===Nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ut,flipSided:M.side===En,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&M.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function x(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function v(M){let b=d[M.type],I;if(b){let C=Ai[b];I=Ku.clone(C.uniforms)}else I=M.uniforms;return I}function y(M,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Wx(i,b,M,s),c.push(I),h.set(b,I)),I}function _(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:y,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function Zx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let y=o(d,f,p,x,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||Jx),n.length>1&&n.sort(f||_f),s.length>1&&s.sort(f||_f)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function $x(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new yf,i.set(n,[a])):s>=r.length?(a=new yf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Le};break;case"SpotLight":t={position:new U,direction:new U,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qx=0;function e_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t_(i){let e=new Kx,t=jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new lt,a=new lt;function o(c){let h=0,u=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,y=0,_=0,w=0,S=0,M=0,b=0,I=0,C=0;c.sort(e_);for(let z=0,X=c.length;z<X;z++){let N=c[z],W=N.color,K=N.intensity,H=N.distance,oe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===rs?oe=N.shadow.map.texture:oe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=W.r*K,u+=W.g*K,d+=W.b*K;else if(N.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(N.sh.coefficients[J],K);C++}else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let re=N.shadow,le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[p]=le,n.sunShadowMap[p]=oe;let Fe=re.getViewportCount();for(let $e=0;$e<Fe;$e++)n.sunShadowMatrix[x+$e]=re.getMatrix($e),n.sunShadowCascade[x+$e]=re._cascadeData[$e];x+=Fe,p++}n.sun[f]=J,f++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let re=N.shadow,le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=J,m++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(W).multiplyScalar(K),J.distance=H,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[v]=J;let re=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,re.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[v]=re.matrix,N.castShadow){let le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[v]=le,n.spotShadowMap[v]=oe,M++}v++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(W).multiplyScalar(K),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=J,y++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let re=N.shadow,le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=oe,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=J,g++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(K),J.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[_]=J,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==y||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==S||D.numSpotShadows!==M||D.numSpotMaps!==b||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=y,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=S,D.numSpotShadows=M,D.numSpotMaps=b,D.numLightProbes=C,n.version=Qx++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let _=c[v];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function vf(i){let e=new t_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function n_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vf(i),e.set(s,[o])):r>=a.length?(o=new vf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`,r_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],a_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Mf=new lt,za=new U,kh=new U;function o_(i,e,t){let n=new es,s=new ce,r=new ce,a=new Bt,o=new _r,l=new Ko,c={},h=t.maxTextureSize,u={[wi]:En,[En]:wi,[ut]:ut},d=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Zt;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new on(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(S,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===hu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Rs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let X=g!==this.type;X&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=S.length;N<W;N++){let K=S[N],H=K.shadow;if(H===void 0){et("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let oe=H.getFrameExtents();s.multiply(oe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,H.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||X===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Sr){if(K.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Gn(s.x,s.y,{format:rs,type:ni,minFilter:zn,magFilter:zn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new gi(s.x,s.y,ti),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Bi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn}else K.isPointLight?(H.map=new Va(s.x),H.map.depthTexture=new ma(s.x,ei)):(H.map=new Gn(s.x,s.y),H.map.depthTexture=new gi(s.x,s.y,ei)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Bi,this.type===As?(H.map.depthTexture.compareFunction=J?Th:wh,H.map.depthTexture.minFilter=zn,H.map.depthTexture.magFilter=zn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let re=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,b);let le=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Fe=0;Fe<re;Fe++){let $e=H.getCamera(Fe);if(K.isPointLight){let k=H.camera,pe=H.matrix,Q=K.distance||k.far;Q!==k.far&&(k.far=Q,k.updateProjectionMatrix()),za.setFromMatrixPosition(K.matrixWorld),k.position.copy(za),kh.copy(k.position),kh.add(r_[Fe]),k.up.copy(a_[Fe]),k.lookAt(kh),k.updateMatrixWorld(),pe.makeTranslation(-za.x,-za.y,-za.z),Mf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Mf,k.coordinateSystem,k.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Fe),i.clear();else{Fe===0&&(i.setRenderTarget(H.map),i.clear());let k=H.getViewport(Fe);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),z.viewport(a)}n=H.getFrustum(Fe),_(M,b,$e,K,le,this.type)}H.isPointLightShadow!==!0&&this.type===Sr&&v(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,D)};function v(S,M){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Gn(s.x,s.y,{format:rs,type:ni}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,b,f,x,null)}function y(S,M,b,I){let C=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let z=C.uuid,X=M.uuid,N=c[z];N===void 0&&(N={},c[z]=N);let W=N[X];W===void 0&&(W=C.clone(),N[X]=W,M.addEventListener("dispose",w)),C=W}if(C.visible=M.visible,C.wireframe=M.wireframe,I===Sr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:u[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=b}return C}function _(S,M,b,I,C,D){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Sr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let N=e.update(S),W=S.material;if(Array.isArray(W)){let K=N.groups;for(let H=0,oe=K.length;H<oe;H++){let J=K[H],re=W[J.materialIndex];if(re&&re.visible){let le=y(S,re,I,D);S.onBeforeShadow(i,S,M,b,N,le,J),i.renderBufferDirect(b,null,N,le,S,J),S.onAfterShadow(i,S,M,b,N,le,J)}}}else if(W.visible){let K=y(S,W,I,D);S.onBeforeShadow(i,S,M,b,N,K,null),i.renderBufferDirect(b,null,N,K,S,null),S.onAfterShadow(i,S,M,b,N,K,null)}}let X=S.children;for(let N=0,W=X.length;N<W;N++)_(X[N],M,b,I,C,D)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let I=c[b],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function l_(i,e){function t(){let P=!1,ee=new Bt,$=null,be=new Bt(0,0,0,0);return{setMask:function(ve){$!==ve&&!P&&(i.colorMask(ve,ve,ve,ve),$=ve)},setLocked:function(ve){P=ve},setClear:function(ve,Se,Je,mt,_e){_e===!0&&(ve*=mt,Se*=mt,Je*=mt),ee.set(ve,Se,Je,mt),be.equals(ee)===!1&&(i.clearColor(ve,Se,Je,mt),be.copy(ee))},reset:function(){P=!1,$=null,be.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,$=null,be=null,ve=null;return{setReversed:function(Se){if(ee!==Se){let Je=e.get("EXT_clip_control");Se?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ee=Se;let mt=ve;ve=null,this.setClear(mt)}},getReversed:function(){return ee},setTest:function(Se){Se?we(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(Se){$!==Se&&!P&&(i.depthMask(Se),$=Se)},setFunc:function(Se){if(ee&&(Se=Wu[Se]),be!==Se){switch(Se){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Se}},setLocked:function(Se){P=Se},setClear:function(Se){ve!==Se&&(ve=Se,ee&&(Se=1-Se),i.clearDepth(Se))},reset:function(){P=!1,$=null,be=null,ve=null,ee=!1}}}function s(){let P=!1,ee=null,$=null,be=null,ve=null,Se=null,Je=null,mt=null,_e=null;return{setTest:function(Qe){P||(Qe?we(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Qe){ee!==Qe&&!P&&(i.stencilMask(Qe),ee=Qe)},setFunc:function(Qe,pt,Pe){($!==Qe||be!==pt||ve!==Pe)&&(i.stencilFunc(Qe,pt,Pe),$=Qe,be=pt,ve=Pe)},setOp:function(Qe,pt,Pe){(Se!==Qe||Je!==pt||mt!==Pe)&&(i.stencilOp(Qe,pt,Pe),Se=Qe,Je=pt,mt=Pe)},setLocked:function(Qe){P=Qe},setClear:function(Qe){_e!==Qe&&(i.clearStencil(Qe),_e=Qe)},reset:function(){P=!1,ee=null,$=null,be=null,ve=null,Se=null,Je=null,mt=null,_e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,_=null,w=null,S=null,M=null,b=new Le(0,0,0),I=0,C=!1,D=null,z=null,X=null,N=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,oe=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=oe>=1):J.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=oe>=2);let re=null,le={},Fe=i.getParameter(i.SCISSOR_BOX),$e=i.getParameter(i.VIEWPORT),k=new Bt().fromArray(Fe),pe=new Bt().fromArray($e);function Q(P,ee,$,be){let ve=new Uint8Array(4),Se=i.createTexture();i.bindTexture(P,Se),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<$;Je++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ee+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Se}let Ce={};Ce[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(ar),Ie(!1),Ee(ih),we(i.CULL_FACE),ye(Rs);function we(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ze(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ke(P,ee){return d[P]!==ee?(i.bindFramebuffer(P,ee),d[P]=ee,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ee),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Oe(P,ee){let $=p,be=!1;if(P){$=f.get(ee),$===void 0&&($=[],f.set(ee,$));let ve=P.textures;if($.length!==ve.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Je=ve.length;Se<Je;Se++)$[Se]=i.COLOR_ATTACHMENT0+Se;$.length=ve.length,be=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,be=!0);be&&i.drawBuffers($)}function ot(P){return x!==P?(i.useProgram(P),x=P,!0):!1}let ht={[Cs]:i.FUNC_ADD,[uu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};ht[pu]=i.MIN,ht[mu]=i.MAX;let se={[gu]:i.ZERO,[xu]:i.ONE,[_u]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[vu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[oh]:i.ONE_MINUS_SRC_ALPHA,[bu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(P,ee,$,be,ve,Se,Je,mt,_e,Qe){if(P===Rs){m===!0&&(ze(i.BLEND),m=!1);return}if(m===!1&&(we(i.BLEND),m=!0),P!==du){if(P!==g||Qe!==C){if((v!==Cs||w!==Cs)&&(i.blendEquation(i.FUNC_ADD),v=Cs,w=Cs),Qe)switch(P){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",P);break}else switch(P){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",P);break}y=null,_=null,S=null,M=null,b.set(0,0,0),I=0,g=P,C=Qe}return}ve=ve||ee,Se=Se||$,Je=Je||be,(ee!==v||ve!==w)&&(i.blendEquationSeparate(ht[ee],ht[ve]),v=ee,w=ve),($!==y||be!==_||Se!==S||Je!==M)&&(i.blendFuncSeparate(se[$],se[be],se[Se],se[Je]),y=$,_=be,S=Se,M=Je),(mt.equals(b)===!1||_e!==I)&&(i.blendColor(mt.r,mt.g,mt.b,_e),b.copy(mt),I=_e),g=P,C=!1}function xe(P,ee){P.side===ut?ze(i.CULL_FACE):we(i.CULL_FACE);let $=P.side===En;ee&&($=!$),Ie($),P.blending===br&&P.transparent===!1?ye(Rs):ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let be=P.stencilWrite;o.setTest(be),be&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Be(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Ee(P){P!==lu?(we(i.CULL_FACE),P!==z&&(P===ih?i.cullFace(i.BACK):P===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),z=P}function st(P){P!==X&&(H&&i.lineWidth(P),X=P)}function Be(P,ee,$){P?(we(i.POLYGON_OFFSET_FILL),(N!==ee||W!==$)&&(N=ee,W=$,a.getReversed()&&(ee=-ee,$=-$),i.polygonOffset(ee,$))):ze(i.POLYGON_OFFSET_FILL)}function vt(P){P?we(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Mt(P){P===void 0&&(P=i.TEXTURE0+K-1),re!==P&&(i.activeTexture(P),re=P)}function Rt(P,ee,$){$===void 0&&(re===null?$=i.TEXTURE0+K-1:$=re);let be=le[$];be===void 0&&(be={type:void 0,texture:void 0},le[$]=be),(be.type!==P||be.texture!==ee)&&(re!==$&&(i.activeTexture($),re=$),i.bindTexture(P,ee||Ce[P]),be.type=P,be.texture=ee)}function O(){let P=le[re];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(P){rt("WebGLState:",P)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(P){rt("WebGLState:",P)}}function qe(){try{i.texSubImage2D(...arguments)}catch(P){rt("WebGLState:",P)}}function ae(){try{i.texSubImage3D(...arguments)}catch(P){rt("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){rt("WebGLState:",P)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(P){rt("WebGLState:",P)}}function je(){try{i.texStorage2D(...arguments)}catch(P){rt("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){rt("WebGLState:",P)}}function T(){try{i.texImage2D(...arguments)}catch(P){rt("WebGLState:",P)}}function G(){try{i.texImage3D(...arguments)}catch(P){rt("WebGLState:",P)}}function ue(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ne(P,ee){u[P]!==ee&&(i.pixelStorei(P,ee),u[P]=ee)}function ie(P){k.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),k.copy(P))}function de(P){pe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function Y(P,ee){let $=c.get(ee);$===void 0&&($=new WeakMap,c.set(ee,$));let be=$.get(P);be===void 0&&(be=i.getUniformBlockIndex(ee,P.name),i.uniformBlockBinding(ee,be,be),$.set(P,be))}function j(P,ee,$){let ve=c.get(ee).get(P);l[ve]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,$),l[ve]=$)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,le={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,y=null,_=null,w=null,S=null,M=null,b=new Le(0,0,0),I=0,C=!1,D=null,z=null,X=null,N=null,W=null,k.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:ze,bindFramebuffer:ke,drawBuffers:Oe,useProgram:ot,setBlending:ye,setMaterial:xe,setFlipSided:Ie,setCullFace:Ee,setLineWidth:st,setPolygonOffset:Be,setScissorTest:vt,activeTexture:Mt,bindTexture:Rt,unbindTexture:O,compressedTexImage2D:Jt,compressedTexImage3D:yt,texImage2D:T,texImage3D:G,pixelStorei:ne,getParameter:ue,updateUBOMapping:Y,uniformBlockBinding:j,texStorage2D:je,texStorage3D:R,texSubImage2D:qe,texSubImage3D:ae,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Ke,scissor:ie,viewport:de,reset:me}}function c_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):ta("canvas")}function v(R,T,G){let ue=1,ne=je(R);if((ne.width>G||ne.height>G)&&(ue=G/Math.max(ne.width,ne.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ie=Math.floor(ue*ne.width),de=Math.floor(ue*ne.height);d===void 0&&(d=g(ie,de));let Y=T?g(ie,de):d;return Y.width=ie,Y.height=de,Y.getContext("2d").drawImage(R,0,0,ie,de),et("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ie+"x"+de+")."),Y}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function y(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,T,G,ue,ne,ie=!1){if(R!==null){if(i[R]!==void 0)return i[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let de;ue&&(de=e.get("EXT_texture_norm16"),de||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===i.RED&&(G===i.FLOAT&&(Y=i.R32F),G===i.HALF_FLOAT&&(Y=i.R16F),G===i.UNSIGNED_BYTE&&(Y=i.R8),G===i.UNSIGNED_SHORT&&de&&(Y=de.R16_EXT),G===i.SHORT&&de&&(Y=de.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.R8UI),G===i.UNSIGNED_SHORT&&(Y=i.R16UI),G===i.UNSIGNED_INT&&(Y=i.R32UI),G===i.BYTE&&(Y=i.R8I),G===i.SHORT&&(Y=i.R16I),G===i.INT&&(Y=i.R32I)),T===i.RG&&(G===i.FLOAT&&(Y=i.RG32F),G===i.HALF_FLOAT&&(Y=i.RG16F),G===i.UNSIGNED_BYTE&&(Y=i.RG8),G===i.UNSIGNED_SHORT&&de&&(Y=de.RG16_EXT),G===i.SHORT&&de&&(Y=de.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RG8UI),G===i.UNSIGNED_SHORT&&(Y=i.RG16UI),G===i.UNSIGNED_INT&&(Y=i.RG32UI),G===i.BYTE&&(Y=i.RG8I),G===i.SHORT&&(Y=i.RG16I),G===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),G===i.UNSIGNED_INT&&(Y=i.RGB32UI),G===i.BYTE&&(Y=i.RGB8I),G===i.SHORT&&(Y=i.RGB16I),G===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),G===i.UNSIGNED_INT&&(Y=i.RGBA32UI),G===i.BYTE&&(Y=i.RGBA8I),G===i.SHORT&&(Y=i.RGBA16I),G===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&de&&(Y=de.RGB16_EXT),G===i.SHORT&&de&&(Y=de.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){let j=ie?ea:wt.getTransfer(ne);G===i.FLOAT&&(Y=i.RGBA32F),G===i.HALF_FLOAT&&(Y=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Y=j===Nt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&de&&(Y=de.RGBA16_EXT),G===i.SHORT&&de&&(Y=de.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function M(R,T){let G;return R?T===null||T===ei||T===Ps?G=i.DEPTH24_STENCIL8:T===ti?G=i.DEPTH32F_STENCIL8:T===Tr&&(G=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ei||T===Ps?G=i.DEPTH_COMPONENT24:T===ti?G=i.DEPTH_COMPONENT32F:T===Tr&&(G=i.DEPTH_COMPONENT16),G}function b(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==yn&&R.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function I(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),x.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function D(R){X(R.target)}function z(R){N(R.target)}function X(R){R.removeEventListener("dispose",D),C(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function N(R){R.removeEventListener("dispose",z),C(R),oe(R)}function W(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):X(T))}p.clear(),u.clear()}function K(R){let T=n.get(R);if(T.__webglInit===void 0)return;let G=R.source,ue=f.get(G);if(ue){let ne=ue[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(R),Object.keys(ue).length===0&&f.delete(G)}n.remove(R)}function H(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let G=R.source,ue=f.get(G);delete ue[T.__cacheKey],a.memory.textures--}function oe(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&X(G),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let ie=0;ie<T.__webglFramebuffer[ne].length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[ne][ie]);else i.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[ne]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ue=R.textures;for(let ne=0,ie=ue.length;ne<ie;ne++){let de=n.get(ue[ne]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ue[ne])}n.remove(R)}let J=0;function re(){J=0}function le(){return J}function Fe(R){J=R}function $e(){let R=J;return R>=s.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function k(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function pe(R,T){let G=n.get(R);if(R.isVideoTexture&&Xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ue=R.image;if(ue===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(G,R,T);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function Q(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){xe(G,R,T);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function Ce(R,T){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){xe(G,R,T);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function we(R,T){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Ie(G,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let ze={[Qi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},ke={[yn]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Oe={[Fu]:i.NEVER,[Eh]:i.ALWAYS,[Ou]:i.LESS,[wh]:i.LEQUAL,[Bu]:i.EQUAL,[Th]:i.GEQUAL,[ku]:i.GREATER,[zu]:i.NOTEQUAL};function ot(R,T){if(T.type===ti&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===dl||T.magFilter===La||T.magFilter===zi||T.minFilter===zn||T.minFilter===dl||T.minFilter===La||T.minFilter===zi)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ze[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ze[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ze[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ke[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ke[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==La&&T.minFilter!==zi||T.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ht(R,T){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",D),I(T));let ue=T.source,ne=f.get(ue);ne===void 0&&(ne={},f.set(ue,ne));let ie=k(T);if(ie!==R.__cacheKey){ne[ie]===void 0&&(ne[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[ie].usedTimes++;let de=ne[R.__cacheKey];de!==void 0&&(ne[R.__cacheKey].usedTimes--,de.usedTimes===0&&H(T)),R.__cacheKey=ie,R.__webglTexture=ne[ie].texture}return G}function se(R,T,G){return Math.floor(Math.floor(R/G)/T)}function ye(R,T,G,ue){let ie=R.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,ue,T.data);else{ie.sort((P,ee)=>P.start-ee.start);let de=0;for(let P=1;P<ie.length;P++){let ee=ie[de],$=ie[P],be=ee.start+ee.count,ve=se($.start,T.width,4),Se=se(ee.start,T.width,4);$.start<=be+1&&ve===Se&&se($.start+$.count-1,T.width,4)===ve?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++de,ie[de]=$)}ie.length=de+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let P=0,ee=ie.length;P<ee;P++){let $=ie[P],be=Math.floor($.start/4),ve=Math.ceil($.count/4),Se=be%T.width,Je=Math.floor(be/T.width),mt=ve,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(i.TEXTURE_2D,0,Se,Je,mt,_e,G,ue,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function xe(R,T,G){let ue=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=i.TEXTURE_3D);let ne=ht(R,T),ie=T.source;t.bindTexture(ue,R.__webglTexture,i.TEXTURE0+G);let de=n.get(ie);if(ie.version!==de.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _e=wt.getPrimaries(wt.workingColorSpace),Qe=T.colorSpace===Vi?null:wt.getPrimaries(T.colorSpace),pt=T.colorSpace===Vi||_e===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let j=v(T.image,!1,s.maxTextureSize);j=Ke(T,j);let me=r.convert(T.format,T.colorSpace),P=r.convert(T.type),ee=S(T.internalFormat,me,P,T.normalized,T.colorSpace,T.isVideoTexture);ot(ue,T);let $,be=T.mipmaps,ve=T.isVideoTexture!==!0,Se=de.__version===void 0||ne===!0,Je=ie.dataReady,mt=b(T,j);if(T.isDepthTexture)ee=M(T.format===Gi,T.type),Se&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,me,P,null));else if(T.isDataTexture)if(be.length>0){ve&&Se&&t.texStorage2D(i.TEXTURE_2D,mt,ee,be[0].width,be[0].height);for(let _e=0,Qe=be.length;_e<Qe;_e++)$=be[_e],ve?Je&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,$.width,$.height,me,P,$.data):t.texImage2D(i.TEXTURE_2D,_e,ee,$.width,$.height,0,me,P,$.data);T.generateMipmaps=!1}else ve?(Se&&t.texStorage2D(i.TEXTURE_2D,mt,ee,j.width,j.height),Je&&ye(T,j,me,P)):t.texImage2D(i.TEXTURE_2D,0,ee,j.width,j.height,0,me,P,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,ee,be[0].width,be[0].height,j.depth);for(let _e=0,Qe=be.length;_e<Qe;_e++)if($=be[_e],T.format!==li)if(me!==null)if(ve){if(Je)if(T.layerUpdates.size>0){let pt=Oh($.width,$.height,T.format,T.type);for(let Pe of T.layerUpdates){let Ot=$.data.subarray(Pe*pt/$.data.BYTES_PER_ELEMENT,(Pe+1)*pt/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Pe,$.width,$.height,1,me,Ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,$.width,$.height,j.depth,me,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ee,$.width,$.height,j.depth,0,$.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,$.width,$.height,j.depth,me,P,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ee,$.width,$.height,j.depth,0,me,P,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&Se&&t.texStorage2D(i.TEXTURE_2D,mt,ee,be[0].width,be[0].height);for(let _e=0,Qe=be.length;_e<Qe;_e++)$=be[_e],T.format!==li?me!==null?ve?Je&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ee,$.width,$.height,0,$.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Je&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,$.width,$.height,me,P,$.data):t.texImage2D(i.TEXTURE_2D,_e,ee,$.width,$.height,0,me,P,$.data)}else if(T.isDataArrayTexture)if(ve){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,ee,j.width,j.height,j.depth),Je)if(T.layerUpdates.size>0){let _e=Oh(j.width,j.height,T.format,T.type);for(let Qe of T.layerUpdates){let pt=j.data.subarray(Qe*_e/j.data.BYTES_PER_ELEMENT,(Qe+1)*_e/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,j.width,j.height,1,me,P,pt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,me,P,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,me,P,j.data);else if(T.isData3DTexture)ve?(Se&&t.texStorage3D(i.TEXTURE_3D,mt,ee,j.width,j.height,j.depth),Je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,me,P,j.data)):t.texImage3D(i.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,me,P,j.data);else if(T.isFramebufferTexture){if(Se)if(ve)t.texStorage2D(i.TEXTURE_2D,mt,ee,j.width,j.height);else{let _e=j.width,Qe=j.height;for(let pt=0;pt<mt;pt++)t.texImage2D(i.TEXTURE_2D,pt,ee,_e,Qe,0,me,P,null),_e>>=1,Qe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),j.parentNode!==_e){_e.appendChild(j),u.add(T),_e.onpaint=Qe=>{let pt=Qe.changedElements;for(let Pe of u)pt.includes(Pe.image)&&(Pe.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let pt=i.RGBA,Pe=i.RGBA,Ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pt,Pe,Ot,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(ve&&Se){let _e=je(be[0]);t.texStorage2D(i.TEXTURE_2D,mt,ee,_e.width,_e.height)}for(let _e=0,Qe=be.length;_e<Qe;_e++)$=be[_e],ve?Je&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,me,P,$):t.texImage2D(i.TEXTURE_2D,_e,ee,me,P,$);T.generateMipmaps=!1}else if(ve){if(Se){let _e=je(j);t.texStorage2D(i.TEXTURE_2D,mt,ee,_e.width,_e.height)}Je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,P,j)}else t.texImage2D(i.TEXTURE_2D,0,ee,me,P,j);y(T)&&T.mipmapsAutoUpdate===!0&&_(ue),de.__version=ie.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ie(R,T,G){if(T.image.length!==6)return;let ue=ht(R,T),ne=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let ie=n.get(ne);if(ne.version!==ie.__version||ue===!0){t.activeTexture(i.TEXTURE0+G);let de=wt.getPrimaries(wt.workingColorSpace),Y=T.colorSpace===Vi?null:wt.getPrimaries(T.colorSpace),j=T.colorSpace===Vi||de===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,P=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let Pe=0;Pe<6;Pe++)!me&&!P?ee[Pe]=v(T.image[Pe],!0,s.maxCubemapSize):ee[Pe]=P?T.image[Pe].image:T.image[Pe],ee[Pe]=Ke(T,ee[Pe]);let $=ee[0],be=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),Se=S(T.internalFormat,be,ve,T.normalized,T.colorSpace),Je=T.isVideoTexture!==!0,mt=ie.__version===void 0||ue===!0,_e=ne.dataReady,Qe=b(T,$);ot(i.TEXTURE_CUBE_MAP,T);let pt;if(T.isDepthTexture){if(Se=M(T.format===Gi,T.type),mt)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,$.width,$.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,$.width,$.height,0,be,ve,null)}else if(me){Je&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Se,$.width,$.height);for(let Pe=0;Pe<6;Pe++){pt=ee[Pe].mipmaps;for(let Ot=0;Ot<pt.length;Ot++){let mn=pt[Ot];T.format!==li?be!==null?Je?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot,0,0,mn.width,mn.height,be,mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot,Se,mn.width,mn.height,0,mn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot,0,0,mn.width,mn.height,be,ve,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot,Se,mn.width,mn.height,0,be,ve,mn.data)}}}else{if(pt=T.mipmaps,Je&&mt){pt.length>0&&Qe++;let Pe=je(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Se,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(P){Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ee[Pe].width,ee[Pe].height,be,ve,ee[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,ee[Pe].width,ee[Pe].height,0,be,ve,ee[Pe].data);for(let Ot=0;Ot<pt.length;Ot++){let qi=pt[Ot].image[Pe].image;Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot+1,0,0,qi.width,qi.height,be,ve,qi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot+1,Se,qi.width,qi.height,0,be,ve,qi.data)}}else{Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,be,ve,ee[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,be,ve,ee[Pe]);for(let Ot=0;Ot<pt.length;Ot++){let mn=pt[Ot];Je?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot+1,0,0,be,ve,mn.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ot+1,Se,be,ve,mn.image[Pe])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ie.__version=ne.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ee(R,T,G,ue,ne,ie){let de=r.convert(G.format,G.colorSpace),Y=r.convert(G.type),j=S(G.internalFormat,de,Y,G.normalized,G.colorSpace),me=n.get(T),P=n.get(G);if(P.__renderTarget=T,!me.__hasExternalTextures){let ee=Math.max(1,T.width>>ie),$=Math.max(1,T.height>>ie);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,ie,j,ee,$,T.depth,0,de,Y,null):t.texImage2D(ne,ie,j,ee,$,0,de,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ne,P.__webglTexture,0,qe(T)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ne,P.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let ue=T.depthTexture,ne=ue&&ue.isDepthTexture?ue.type:null,ie=M(T.stencilBuffer,ne),de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(T),ie,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(T),ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ie,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,R)}else{let ue=T.textures;for(let ne=0;ne<ue.length;ne++){let ie=ue[ne],de=r.convert(ie.format,ie.colorSpace),Y=r.convert(ie.type),j=S(ie.internalFormat,de,Y,ie.normalized,ie.colorSpace);ae(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(T),j,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(T),j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(R,T,G){let ue=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(T.depthTexture);ne.__renderTarget=T;let ie=ue?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||ie.width!==T.width||ie.height!==T.height)&&(ie.width=T.width,ie.height=T.height,T.depthTexture.needsUpdate=!0),ue?we(T.depthTexture,0):pe(T.depthTexture,0);let de=ne.__webglTexture,Y=qe(T),j=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,me=T.depthTexture.format===Gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,j,de,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,me,j,de,0);else if(T.depthTexture.format===Gi)ae(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,j,de,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,me,j,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(R){let T=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ue=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",ne)};ue.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=ue}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let ue=0;ue<6;ue++)Be(T.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],R,0):Be(T.__webglFramebuffer,R,0);else if(G){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=i.createRenderbuffer(),st(T.__webglDepthbuffer[ue],R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ie)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),st(T.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(R,T,G){let ue=n.get(R);T!==void 0&&Ee(ue.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&vt(R)}function Rt(R){let T=R.texture,G=n.get(R),ue=n.get(T);R.addEventListener("dispose",z),I(R);let ne=R.textures,ie=R.isWebGLCubeRenderTarget===!0,de=ne.length>1;if(de||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=T.version,a.memory.textures++),ie){G.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){G.__webglFramebuffer[Y]=[];for(let j=0;j<T.mipmaps.length;j++)G.__webglFramebuffer[Y][j]=i.createFramebuffer()}else G.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)G.__webglFramebuffer[Y]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(de)for(let Y=0,j=ne.length;Y<j;Y++){let me=n.get(ne[Y]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ae(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Y=0;Y<ne.length;Y++){let j=ne[Y];G.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Y]);let me=r.convert(j.format,j.colorSpace),P=r.convert(j.type),ee=S(j.internalFormat,me,P,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),$=qe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,G.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),st(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),ot(i.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Ee(G.__webglFramebuffer[Y][j],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,j);else Ee(G.__webglFramebuffer[Y],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let Y=0,j=ne.length;Y<j;Y++){let me=ne[Y],P=n.get(me),ee=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),ot(ee,me),Ee(G.__webglFramebuffer,R,me,i.COLOR_ATTACHMENT0+Y,ee,0),y(me)&&_(ee)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ue.__webglTexture),ot(Y,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)Ee(G.__webglFramebuffer[j],R,T,i.COLOR_ATTACHMENT0,Y,j);else Ee(G.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Y,0);y(T)?_(Y):T.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&vt(R)}function O(R){let T=R.textures;for(let G=0,ue=T.length;G<ue;G++){let ne=T[G];if(y(ne)&&ne.mipmapsAutoUpdate===!0){let ie=w(R),de=n.get(ne).__webglTexture;t.bindTexture(ie,de),_(ie),t.unbindTexture()}}}let Jt=[];function yt(R){if(R.samples>0){if(ae(R)===!1){let T=R.textures,G=R.width,ue=R.height,ne=i.COLOR_BUFFER_BIT,ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(R),Y=T.length>1;if(Y)for(let me=0;me<T.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let me=0;me<T.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let P=n.get(T[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,G,ue,0,0,G,ue,ne,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Jt.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let me=0;me<T.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let P=n.get(T[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function qe(R){return Math.min(s.maxSamples,R.samples)}function ae(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xt(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Ke(R,T){let G=R.colorSpace,ue=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==xs&&G!==Vi&&(wt.getTransfer(G)===Nt?(ue!==li||ne!==Wn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",G)),T}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=Fe,this.setTexture2D=pe,this.setTexture2DArray=Q,this.setTexture3D=Ce,this.setTextureCube=we,this.rebindTextures=Mt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ae,this.dispose=W}function h_(i,e){function t(n,s=Vi){let r,a=wt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===li)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===Ml||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===Tl||n===El||n===Al||n===Oa||n===Rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Gl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ba||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vn({vertexShader:d_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new qh,g={},v=t.getContextAttributes(),y=null,_=null,w=[],S=[],M=new ce,b=null,I=null,C=new Dn;C.viewport=new Bt;let D=new Dn;D.viewport=new Bt;let z=[C,D],X=new ll,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let pe=w[k];return pe===void 0&&(pe=new dr,w[k]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(k){let pe=w[k];return pe===void 0&&(pe=new dr,w[k]=pe),pe.getGripSpace()},this.getHand=function(k){let pe=w[k];return pe===void 0&&(pe=new dr,w[k]=pe),pe.getHandSpace()};function K(k){let pe=S.indexOf(k.inputSource);if(pe===-1)return;let Q=w[pe];Q!==void 0&&(Q.update(k.inputSource,k.frame,c||a),Q.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",oe);for(let k=0;k<w.length;k++){let pe=S[k];pe!==null&&(S[k]=null,w[k].disconnect(pe))}N=null,W=null,m.reset();for(let k in g)delete g[k];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,Ce=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?Gi:Bi,Ce=v.stencil?Ps:ei);let ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Gn(d.textureWidth,d.textureHeight,{format:li,type:Wn,depthTexture:new gi(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Gn(f.framebufferWidth,f.framebufferHeight,{format:li,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(k){for(let pe=0;pe<k.removed.length;pe++){let Q=k.removed[pe],Ce=S.indexOf(Q);Ce>=0&&(S[Ce]=null,w[Ce].disconnect(Q))}for(let pe=0;pe<k.added.length;pe++){let Q=k.added[pe],Ce=S.indexOf(Q);if(Ce===-1){for(let ze=0;ze<w.length;ze++)if(ze>=S.length){S.push(Q),Ce=ze;break}else if(S[ze]===null){S[ze]=Q,Ce=ze;break}if(Ce===-1)break}let we=w[Ce];we&&we.connect(Q)}}function J(k,pe){pe===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(pe.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let pe=k.near,Q=k.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),X.near=D.near=C.near=pe,X.far=D.far=C.far=Q,(N!==X.near||W!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,W=X.far),X.layers.mask=k.layers.mask|6,C.layers.mask=X.layers.mask&-5,D.layers.mask=X.layers.mask&-3;let Ce=k.parent,we=X.cameras;J(X,Ce);for(let ze=0;ze<we.length;ze++)J(we[ze],Ce);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),re(k,X,Ce)};function re(k,pe,Q){Q===null?k.matrix.copy(pe.matrixWorld):(k.matrix.copy(Q.matrixWorld),k.matrix.invert(),k.matrix.multiply(pe.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(pe.projectionMatrix),k.projectionMatrixInverse.copy(pe.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=cr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(k){return g[k]};let le=null;function Fe(k,pe){if(h=pe.getViewerPose(c||a),p=pe,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ce=!1;Q.length!==X.cameras.length&&(X.cameras.length=0,Ce=!0);for(let Oe=0;Oe<Q.length;Oe++){let ot=Q[Oe],ht=null;if(f!==null)ht=f.getViewport(ot);else{let ye=u.getViewSubImage(d,ot);ht=ye.viewport,Oe===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let se=z[Oe];se===void 0&&(se=new Dn,se.layers.enable(Oe),se.viewport=new Bt,z[Oe]=se),se.matrix.fromArray(ot.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ot.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ht.x,ht.y,ht.width,ht.height),Oe===0&&(X.matrix.copy(se.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ce===!0&&X.cameras.push(se)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Oe=u.getDepthInformation(Q[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<Q.length;Oe++){let ot=Q[Oe].camera;if(ot){let ht=g[ot];ht||(ht=new ga,g[ot]=ht);let se=u.getCameraImage(ot);ht.sourceTexture=se}}}}for(let Q=0;Q<w.length;Q++){let Ce=S[Q],we=w[Q];Ce!==null&&we!==void 0&&we.update(Ce,pe,c||a)}le&&le(k,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let $e=new Sf;$e.setAnimationLoop(Fe),this.setAnimationLoop=function(k){le=k},this.dispose=function(){}}},f_=new lt,Lf=new ct;Lf.set(-1,0,0,0,1,0,0,0,1);function p_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Lf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function m_(i,e,t,n){let s={},r={};function a(v,y){let _=y.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,y){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,M=_.length;S<M;S++){let b=_[S];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],S,I,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,_,w){if(d(v,y,_,w)===!0){let S=v.__offset,M=v.value;if(Array.isArray(M)){let b=0;for(let I=0;I<M.length;I++){let C=M[I],D=x(C,!0);u(C,v.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,y,_){typeof v=="number"||typeof v=="boolean"?y[_]=v:v.isMatrix3?(y[_]=v.elements[0],y[_+1]=v.elements[1],y[_+2]=v.elements[2],y[_+3]=0,y[_+4]=v.elements[3],y[_+5]=v.elements[4],y[_+6]=v.elements[5],y[_+7]=0,y[_+8]=v.elements[6],y[_+9]=v.elements[7],y[_+10]=v.elements[8],y[_+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-_),_):v.toArray(y,_)}function d(v,y,_,w){let S=v.value,M=y+"_"+_;if(Array.isArray(S)){w[M]===void 0&&(w[M]=[]);let b=w[M],I=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(I=!0);return I}return f(S,w,M)}function f(v,y,_){if(y[_]===void 0)return typeof v=="number"||typeof v=="boolean"?y[_]=v:ArrayBuffer.isView(v)?y[_]=v.slice():y[_]=v.clone(),!0;{let w=y[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let y=v.uniforms,_=0,w=16;for(let M=0,b=y.length;M<b;M++){let I=Array.isArray(y[M])?y[M]:[y[M]];for(let C=0,D=I.length;C<D;C++){let z=I[C],X=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(y[M])||Array.isArray(z.value),W=_;for(let H=0,oe=X.length;H<oe;H++){let J=X[H],re=x(J,N),le=_%w,Fe=le%re.boundary,$e=le+Fe;_+=Fe,$e!==0&&w-$e<re.storage&&(_+=w-$e),H===0&&(W=_),_+=re.storage}let K=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new K((_-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}let S=_%w;return S>0&&(_+=w-S),v.__size=_,v.__cache={},this}function x(v,y){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var g_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function x_(){return Ei===null&&(Ei=new pr(g_,16,16,rs,ni),Ei.name="DFG_LUT",Ei.minFilter=zn,Ei.magFilter=zn,Ei.wrapS=Mi,Ei.wrapT=Mi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Ql=class{constructor(e={}){let{canvas:t=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([_l,xl,gl]),g=new Set([Wn,ei,Tr,Ps,fl,pl]),v=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,S=null,M=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,z=null,X=null,N=null,W=null;this._outputColorSpace=_n;let K=0,H=0,oe=null,J=-1,re=null,le=new Bt,Fe=new Bt,$e=null,k=new Le(0),pe=0,Q=t.width,Ce=t.height,we=1,ze=null,ke=null,Oe=new Bt(0,0,Q,Ce),ot=new Bt(0,0,Q,Ce),ht=!1,se=new es,ye=new Wo,xe=!1,Ie=!1,Ee=new lt,st=new U,Be=new Bt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Rt(){return oe===null?we:1}let O=n;function Jt(E,F){return t.getContext(E,F)}let yt,qe,ae,Xt,Ke,je,R,T,G,ue,ne,ie,de,Y,j,me,P,ee,$,be,ve,Se,Je;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",pt,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),O===null){let F="webgl2";if(O=Jt(F,E),O===null)throw Jt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(E){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),rt("WebGLRenderer: "+E.message),E}function mt(){yt=new R1(O),yt.init(),ve=new h_(O,yt),qe=new x1(O,yt,e,ve),ae=new l_(O,yt),qe.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),X=O.createFramebuffer(),N=O.createFramebuffer(),W=O.createFramebuffer(),Xt=new P1(O),Ke=new Zx,je=new c_(O,yt,ae,Ke,qe,ve,Xt),R=new A1(C),T=new D0(O),Se=new m1(O,T),G=new C1(O,T,Xt,Se),ue=new D1(O,G,T,Se,Xt),ee=new L1(O,qe,je),j=new _1(Ke),ne=new Yx(C,R,yt,qe,Se,j),ie=new p_(C,Ke),de=new $x,Y=new n_(yt),P=new p1(C,R,ae,ue,p,l),me=new o_(C,ue,qe),Je=new m_(O,Xt,qe,ae),$=new g1(O,yt,Xt),be=new I1(O,yt,Xt),Xt.programs=ne.programs,C.capabilities=qe,C.extensions=yt,C.properties=Ke,C.renderLists=de,C.shadowMap=me,C.state=ae,C.info=Xt}x!==Wn&&(I=new U1(x,t.width,t.height,o,s,r));let _e=new Yh(C,O);this.xr=_e,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=yt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=yt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(E){E!==void 0&&(we=E,this.setSize(Q,Ce,!1))},this.getSize=function(E){return E.set(Q,Ce)},this.setSize=function(E,F,Z=!0){if(_e.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=E,Ce=F,t.width=Math.floor(E*we),t.height=Math.floor(F*we),Z===!0&&(t.style.width=E+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Q*we,Ce*we).floor()},this.setDrawingBufferSize=function(E,F,Z){Q=E,Ce=F,we=Z,t.width=Math.floor(E*Z),t.height=Math.floor(F*Z),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===Wn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(le)},this.getViewport=function(E){return E.copy(Oe)},this.setViewport=function(E,F,Z,V){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,F,Z,V),ae.viewport(le.copy(Oe).multiplyScalar(Rt()).round())},this.getScissor=function(E){return E.copy(ot)},this.setScissor=function(E,F,Z,V){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,F,Z,V),ae.scissor(Fe.copy(ot).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){ae.setScissorTest(ht=E)},this.setOpaqueSort=function(E){ze=E},this.setTransparentSort=function(E){ke=E},this.getClearColor=function(E){return E.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Z=!0){let V=0;if(E){let q=!1;if(oe!==null){let Ae=oe.texture.format;q=m.has(Ae)}if(q){let Ae=oe.texture.type,Ge=g.has(Ae),Te=P.getClearColor(),Ne=P.getClearAlpha(),Ye=Te.r,dt=Te.g,St=Te.b;Ge?(v[0]=Ye,v[1]=dt,v[2]=St,v[3]=Ne,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Ye,y[1]=dt,y[2]=St,y[3]=Ne,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",pt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),P.dispose(),de.dispose(),Y.dispose(),je.dispose(),Ke.dispose(),R.dispose(),ue.dispose(),G.dispose(),Se.dispose(),Je.dispose(),ne.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",ud),_e.removeEventListener("sessionend",fd),ls.stop()};function Qe(E){E.preventDefault(),na("WebGLRenderer: Context Lost."),D=!0}function pt(){na("WebGLRenderer: Context Restored."),D=!1;let E=Xt.autoReset,F=me.enabled,Z=me.autoUpdate,V=me.needsUpdate,q=me.type;mt(),Xt.autoReset=E,me.enabled=F,me.autoUpdate=Z,me.needsUpdate=V,me.type=q}function Pe(E){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ot(E){let F=E.target;F.removeEventListener("dispose",Ot),mn(F)}function mn(E){qi(E),Ke.remove(E)}function qi(E){let F=Ke.get(E).programs;F!==void 0&&(F.forEach(function(Z){ne.releaseProgram(Z)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Z,V,q,Ae){F===null&&(F=vt);let Ge=q.isMesh&&q.matrixWorld.determinantAffine()<0,Te=ip(E,F,Z,V,q);ae.setMaterial(V,Ge);let Ne=Z.index,Ye=1;if(V.wireframe===!0){if(Ne=G.getWireframeAttribute(Z),Ne===void 0)return;Ye=2}let dt=Z.drawRange,St=Z.attributes.position,He=dt.start*Ye,bt=(dt.start+dt.count)*Ye;Ae!==null&&(He=Math.max(He,Ae.start*Ye),bt=Math.min(bt,(Ae.start+Ae.count)*Ye)),Ne!==null?(He=Math.max(He,0),bt=Math.min(bt,Ne.count)):St!=null&&(He=Math.max(He,0),bt=Math.min(bt,St.count));let rn=bt-He;if(rn<0||rn===1/0)return;Se.setup(q,V,Te,Z,Ne);let Wt,Gt=$;if(Ne!==null&&(Wt=T.get(Ne),Gt=be,Gt.setIndex(Wt)),q.isMesh)V.wireframe===!0?(ae.setLineWidth(V.wireframeLinewidth*Rt()),Gt.setMode(O.LINES)):Gt.setMode(O.TRIANGLES);else if(q.isLine){let Cn=V.linewidth;Cn===void 0&&(Cn=1),ae.setLineWidth(Cn*Rt()),q.isLineSegments?Gt.setMode(O.LINES):q.isLineLoop?Gt.setMode(O.LINE_LOOP):Gt.setMode(O.LINE_STRIP)}else q.isPoints?Gt.setMode(O.POINTS):q.isSprite&&Gt.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Cn=q._multiDrawStarts,We=q._multiDrawCounts,Bn=q._multiDrawCount,Lt=Ne?T.get(Ne).bytesPerElement:1,cs=Ke.get(V).currentProgram.getUniforms();for(let In=0;In<Bn;In++)cs.setValue(O,"_gl_DrawID",In),Gt.render(Cn[In]/Lt,We[In])}else if(q.isInstancedMesh)Gt.renderInstances(He,rn,q.count);else if(Z.isInstancedBufferGeometry){let Cn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,We=Math.min(Z.instanceCount,Cn);Gt.renderInstances(He,rn,We)}else Gt.render(He,rn)};function dd(E,F,Z,V){z!==null&&E.isNodeMaterial&&z.setObject(V,E),xe===!0&&j.setState(E,Z,!1),E.transparent===!0&&E.side===ut&&E.forceSinglePass===!1?(E.side=En,E.needsUpdate=!0,Or(E,F,V),E.side=wi,E.needsUpdate=!0,Or(E,F,V),E.side=ut):Or(E,F,V)}this.compile=function(E,F,Z=null){Z===null&&(Z=E),z!==null&&z.renderStart(E,F,Z),S=Y.get(Z),S.init(F),b.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Ie=this.localClippingEnabled,xe=j.init(this.clippingPlanes,Ie),xe===!0&&j.setGlobalState(this.clippingPlanes,F),z!==null&&me.render(S.state.shadowsArray,Z,F);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let Ge=0;Ge<Ae.length;Ge++){let Te=Ae[Ge];dd(Te,Z,F,q),V.add(Te)}else dd(Ae,Z,F,q),V.add(Ae)}),S=b.pop(),z!==null&&z.renderEnd(),V},this.compileAsync=function(E,F,Z=null){let V=this.compile(E,F,Z);return new Promise(q=>{function Ae(){if(V.forEach(function(Ge){let Ne=Ke.get(Ge).currentProgram;(Ne===void 0||Ne.isReady())&&V.delete(Ge)}),V.size===0){q(E);return}setTimeout(Ae,10)}yt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let xc=null;function tp(E){xc&&xc(E)}function ud(){ls.stop()}function fd(){ls.start()}let ls=new Sf;ls.setAnimationLoop(tp),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(E){xc=E,_e.setAnimationLoop(E),E===null?ls.stop():ls.start()},_e.addEventListener("sessionstart",ud),_e.addEventListener("sessionend",fd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(E,F);let Z=_e.enabled===!0&&_e.isPresenting===!0,V=I!==null&&(oe===null||Z)&&I.begin(C,oe);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(F),F=_e.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,oe),S=Y.get(E,b.length),S.init(F),S.state.textureUnits=je.getTextureUnits(),b.push(S),Ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ye.setFromArrayCamera(F):se.setFromProjectionMatrix(Ee,ai,F.reversedDepth),Ie=this.localClippingEnabled,xe=j.init(this.clippingPlanes,Ie),w=de.get(E,M.length),w.init(),M.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ge=C.xr.getDepthSensingMesh();Ge!==null&&_c(Ge,F,-1/0,C.sortObjects)}_c(E,F,0,C.sortObjects),w.finish(),z!==null&&z.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(ze,ke),Mt=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Mt&&P.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),xe===!0&&j.beginShadows();let q=S.state.shadowsArray;if(me.render(q,E,F),xe===!0&&j.endShadows(),(V&&I.hasRenderPass())===!1){let Ge=w.opaque,Te=w.transmissive;if(S.setupLights(),F.isArrayCamera){let Ne=F.cameras;if(Te.length>0)for(let Ye=0,dt=Ne.length;Ye<dt;Ye++){let St=Ne[Ye];md(Ge,Te,E,St)}Mt&&P.render(E);for(let Ye=0,dt=Ne.length;Ye<dt;Ye++){let St=Ne[Ye];pd(w,E,St,St.viewport)}}else Te.length>0&&md(Ge,Te,E,F),Mt&&P.render(E),pd(w,E,F)}oe!==null&&H===0&&(je.updateMultisampleRenderTarget(oe),je.updateRenderTargetMipmap(oe)),V&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),Se.resetDefaultState(),J=-1,re=null,b.pop(),b.length>0?(S=b[b.length-1],je.setTextureUnits(S.state.textureUnits),xe===!0&&j.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,z!==null&&z.renderEnd()};function _c(E,F,Z,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ge=F.isArrayCamera?ye:se;if(!E.frustumCulled||E.intersectsFrustum(Ge)){V&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);let Te=ue.update(E),Ne=E.material;Ne.visible&&w.push(E,Te,Ne,Z,Be.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=F.isArrayCamera?ye:se;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Te=ue.update(E),Ne=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Be.copy(Te.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ne)){let Ye=Te.groups;for(let dt=0,St=Ye.length;dt<St;dt++){let He=Ye[dt],bt=Ne[He.materialIndex];bt&&bt.visible&&w.push(E,Te,bt,Z,Be.z,He,F)}}else Ne.visible&&w.push(E,Te,Ne,Z,Be.z,null,F)}}}let Ae=E.children;for(let Ge=0,Te=Ae.length;Ge<Te;Ge++)_c(Ae[Ge],F,Z,V)}function pd(E,F,Z,V){let{opaque:q,transmissive:Ae,transparent:Ge}=E;S.setupLightsView(Z),xe===!0&&j.setGlobalState(C.clippingPlanes,Z),V&&ae.viewport(le.copy(V)),q.length>0&&Qa(q,F,Z),Ae.length>0&&Qa(Ae,F,Z),Ge.length>0&&Qa(Ge,F,Z),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function md(E,F,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let He=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Gn(1,1,{generateMipmaps:!0,type:He?ni:Wn,minFilter:zi,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[V.id],Ge=V.viewport||le;Ae.setSize(Ge.z*C.transmissionResolutionScale,Ge.w*C.transmissionResolutionScale);let Te=C.getRenderTarget(),Ne=C.getActiveCubeFace(),Ye=C.getActiveMipmapLevel();C.setRenderTarget(Ae),C.getClearColor(k),pe=C.getClearAlpha(),pe<1&&C.setClearColor(16777215,.5),C.clear(),Mt&&P.render(Z);let dt=C.toneMapping;C.toneMapping=oi;let St=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),xe===!0&&j.setGlobalState(C.clippingPlanes,V),Qa(E,Z,V),je.updateMultisampleRenderTarget(Ae),je.updateRenderTargetMipmap(Ae),yt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let bt=0,rn=F.length;bt<rn;bt++){let Wt=F[bt],{object:Gt,geometry:Cn,material:We,group:Bn}=Wt;if(We.side===ut&&Gt.layers.test(V.layers)){let Lt=We.side;We.side=En,We.needsUpdate=!0,gd(Gt,Z,V,Cn,We,Bn),We.side=Lt,We.needsUpdate=!0,He=!0}}He===!0&&(je.updateMultisampleRenderTarget(Ae),je.updateRenderTargetMipmap(Ae))}C.setRenderTarget(Te,Ne,Ye),C.setClearColor(k,pe),St!==void 0&&(V.viewport=St),C.toneMapping=dt}function Qa(E,F,Z){let V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Ae=E.length;q<Ae;q++){let Ge=E[q],{object:Te,geometry:Ne,group:Ye}=Ge,dt=Ge.material;dt.allowOverride===!0&&V!==null&&(dt=V),Te.layers.test(Z.layers)&&gd(Te,F,Z,Ne,dt,Ye)}}function gd(E,F,Z,V,q,Ae){z!==null&&q.isNodeMaterial&&z.setObject(E,q),E.onBeforeRender(C,F,Z,V,q,Ae),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(C,F,Z,V,E,Ae),q.transparent===!0&&q.side===ut&&q.forceSinglePass===!1?(q.side=En,q.needsUpdate=!0,C.renderBufferDirect(Z,F,V,q,E,Ae),q.side=wi,q.needsUpdate=!0,C.renderBufferDirect(Z,F,V,q,E,Ae),q.side=ut):C.renderBufferDirect(Z,F,V,q,E,Ae),E.onAfterRender(C,F,Z,V,q,Ae)}function xd(E){let F=0;for(let Z of E)Z.texture!==null&&F++;return F}function Or(E,F,Z){F.isScene!==!0&&(F=vt);let V=Ke.get(E),q=S.state.lights,Ae=S.state.shadowsArray,Ge=q.state.version,Te=ne.getParameters(E,q.state,Ae,F,Z,S.state.lightProbeGridArray),Ne=ne.getProgramCacheKey(Te),Ye=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let dt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,dt),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",Ot),Ye=new Map,V.programs=Ye,V.programVariants=new Map);let St=Ye.get(Ne);if(St!==void 0){if(V.currentProgram===St&&V.lightsStateVersion===Ge)return yd(E,Te),St}else Te.uniforms=ne.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,Z,Te),E.onBeforeCompile(Te,C),St=ne.acquireProgram(Te,Ne),Ye.set(Ne,St),V.uniforms=Te.uniforms;let He=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=j.uniform),yd(E,Te),V.needsLights=rp(E),V.lightsStateVersion=Ge,V.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.lightProbe.value=q.state.probe,He.sunLights.value=q.state.sun,He.sunLightShadows.value=q.state.sunShadow,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.sunShadowMatrix.value=q.state.sunShadowMatrix,He.sunShadowCascade.value=q.state.sunShadowCascade,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=xd(S.state.lightProbeGridArray),V.currentProgram=St,V.uniformsList=null,St}function np(E,F,Z,V,q){let Ae=Ke.get(E),Ge=Ae.currentProgram.id+","+V+","+q,Te=Ae.programVariants.get(Ge);return Te===void 0?(Te=Or(E,F,Z),Ae.programVariants.set(Ge,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=V,Ae.toneMapping=q),Te}function _d(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function yd(E,F){let Z=Ke.get(E);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function ip(E,F,Z,V,q){F.isScene!==!0&&(F=vt),je.resetTextureUnits();let Ae=F.fog,Ge=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Te=oe===null?C.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:wt.workingColorSpace,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ye=R.get(V.envMap||Ge,Ne),dt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,St=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),He=!!Z.morphAttributes.position,bt=!!Z.morphAttributes.normal,rn=!!Z.morphAttributes.color,Wt=oi;V.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Wt=C.toneMapping);let Gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Cn=Gt!==void 0?Gt.length:0,We=Ke.get(V),Bn=S.state.lights;if(xe===!0&&(Ie===!0||E!==re)){let $t=E===re&&V.id===J;j.setState(V,E,$t)}let Lt=!1,cs=!1;V.version===We.__version?We.needsLights&&We.lightsStateVersion!==Bn.state.version||q.isBatchedMesh&&We.batching===!1||!q.isBatchedMesh&&We.batching===!0||q.isBatchedMesh&&We.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&We.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&We.instancing===!1||!q.isInstancedMesh&&We.instancing===!0||q.isSkinnedMesh&&We.skinning===!1||!q.isSkinnedMesh&&We.skinning===!0||q.isInstancedMesh&&We.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&We.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&We.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&We.instancingMorph===!1&&q.morphTexture!==null||We.envMap!==Ye||V.fog===!0&&We.fog!==Ae||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==j.numPlanes||We.numIntersection!==j.numIntersection)||We.vertexAlphas!==dt||We.vertexTangents!==St||We.morphTargets!==He||We.morphNormals!==bt||We.morphColors!==rn||We.morphTargetsCount!==Cn||We.numLightProbeGrids!==xd(S.state.lightProbeGridArray)?Lt=!0:(We.outputColorSpace!==Te||We.toneMapping!==Wt)&&(cs=!0):(Lt=!0,We.__version=V.version);let In=We.currentProgram;(Lt===!0||cs===!0)&&(In=cs===!0?np(V,F,q,Te,Wt):Or(V,F,q),z&&V.isNodeMaterial&&z.onUpdateProgram(V,In,We));let eo=!1,Yi=!1,hs=!1,Ct=In.getUniforms(),wn=We.uniforms;if(ae.useProgram(In.program)&&(eo=!0,Yi=!0,hs=!0),V.id!==J&&(J=V.id,Yi=!0),eo||re!==E){ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ct.setValue(O,"projectionMatrix",E.projectionMatrix),Ct.setValue(O,"viewMatrix",E.matrixWorldInverse);let gn=Ct.map.cameraPosition;gn!==void 0&&gn.setValue(O,st.setFromMatrixPosition(E.matrixWorld)),qe.logarithmicDepthBuffer&&Ct.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ct.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),re!==E&&(re=E,Yi=!0,hs=!0)}if(We.needsLights&&(Bn.state.sunShadowMap.length>0&&Ct.setValue(O,"sunShadowMap",Bn.state.sunShadowMap,je),Bn.state.directionalShadowMap.length>0&&Ct.setValue(O,"directionalShadowMap",Bn.state.directionalShadowMap,je),Bn.state.spotShadowMap.length>0&&Ct.setValue(O,"spotShadowMap",Bn.state.spotShadowMap,je),Bn.state.pointShadowMap.length>0&&Ct.setValue(O,"pointShadowMap",Bn.state.pointShadowMap,je)),q.isSkinnedMesh){Ct.setOptional(O,q,"bindMatrix"),Ct.setOptional(O,q,"bindMatrixInverse");let $t=q.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Ct.setValue(O,"boneTexture",$t.boneTexture,je))}q.isBatchedMesh&&(Ct.setOptional(O,q,"batchingTexture"),Ct.setValue(O,"batchingTexture",q._matricesTexture,je),Ct.setOptional(O,q,"batchingIdTexture"),Ct.setValue(O,"batchingIdTexture",q._indirectTexture,je),Ct.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Ct.setValue(O,"batchingColorTexture",q._colorsTexture,je));let ci=Z.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ee.update(q,Z,In),(Yi||We.receiveShadow!==q.receiveShadow)&&(We.receiveShadow=q.receiveShadow,Ct.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(wn.envMapIntensity.value=F.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=x_()),Yi){if(Ct.setValue(O,"toneMappingExposure",C.toneMappingExposure),We.needsLights&&sp(wn,hs),Ae&&V.fog===!0&&ie.refreshFogUniforms(wn,Ae),ie.refreshMaterialUniforms(wn,V,we,Ce,S.state.transmissionRenderTarget[E.id]),We.needsLights&&We.numLightProbeGrids>0){let $t=_,gn=0;for(let Ii of S.state.lightProbeGridArray)Ii.texture!==null&&($t.textures[gn]=Ii.texture,$t.min[gn]=Ii.boundingBox.min,$t.max[gn]=Ii.boundingBox.max,$t.resolution[gn]=Ii.resolution,gn++);for(let Ii in $t)$t[Ii].length=gn;wn.probesSH.value=$t.textures,wn.probesMin.value=$t.min,wn.probesMax.value=$t.max,wn.probesResolution.value=$t.resolution}Er.upload(O,_d(We),wn,je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Er.upload(O,_d(We),wn,je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ct.setValue(O,"center",q.center),Ct.setValue(O,"modelViewMatrix",q.modelViewMatrix),Ct.setValue(O,"normalMatrix",q.normalMatrix),Ct.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let $t=V.uniformsGroups;for(let gn=0,Ii=$t.length;gn<Ii;gn++){let Md=$t[gn];Je.update(Md,In),Je.bind(Md,In)}}return In}function sp(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function rp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(E,F,Z){let V=Ke.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ke.get(E.texture).__webglTexture=F,Ke.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Z=Ke.get(E);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Z=0){oe=E,K=F,H=Z;let V=null,q=!1,Ae=!1;if(E){let Te=Ke.get(E);if(Te.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(O.FRAMEBUFFER,Te.__webglFramebuffer),le.copy(E.viewport),Fe.copy(E.scissor),$e=E.scissorTest,ae.viewport(le),ae.scissor(Fe),ae.setScissorTest($e),J=-1;return}else if(Te.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(Te.__hasExternalTextures)je.rebindTextures(E,Ke.get(E.texture).__webglTexture,Ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let dt=E.depthTexture;if(Te.__boundDepthTexture!==dt){if(dt!==null&&Ke.has(dt)&&(E.width!==dt.image.width||E.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);let Ye=Ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[F])?V=Ye[F][Z]:V=Ye[F],q=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?V=Ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?V=Ye[Z]:V=Ye,le.copy(E.viewport),Fe.copy(E.scissor),$e=E.scissorTest}else le.copy(Oe).multiplyScalar(we).floor(),Fe.copy(ot).multiplyScalar(we).floor(),$e=ht;if(Z!==0&&(V=X),ae.bindFramebuffer(O.FRAMEBUFFER,V)&&ae.drawBuffers(E,V),ae.viewport(le),ae.scissor(Fe),ae.setScissorTest($e),q){let Te=Ke.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,Z)}else if(Ae){let Te=F;for(let Ne=0;Ne<E.textures.length;Ne++){let Ye=Ke.get(E.textures[Ne]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ne,Ye.__webglTexture,Z,Te)}}else if(E!==null&&Z!==0){let Te=Ke.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,Z)}J=-1};function vd(E){let F=Ke.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=qe.textureFormatReadable(E.format),F.__typeReadable=qe.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Z,V,q,Ae,Ge,Te=0){if(!(E&&E.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){ae.bindFramebuffer(O.FRAMEBUFFER,Ne);try{let Ye=E.textures[Te],dt=Ye.format,St=Ye.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Te);let He=vd(Ye);if(He.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-q&&O.readPixels(F,Z,V,q,ve.convert(dt),ve.convert(St),Ae)}finally{let Ye=oe!==null?Ke.get(oe).__webglFramebuffer:null;ae.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,F,Z,V,q,Ae,Ge,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-q){ae.bindFramebuffer(O.FRAMEBUFFER,Ne);let Ye=E.textures[Te],dt=Ye.format,St=Ye.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Te);let He=vd(Ye);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.bufferData(O.PIXEL_PACK_BUFFER,Ae.byteLength,O.STREAM_READ),O.readPixels(F,Z,V,q,ve.convert(dt),ve.convert(St),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let rn=oe!==null?Ke.get(oe).__webglFramebuffer:null;ae.bindFramebuffer(O.FRAMEBUFFER,rn);let Wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Hu(O,Wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,bt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ae),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(bt),O.deleteSync(Wt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Z=0){let V=Math.pow(2,-Z),q=Math.floor(E.image.width*V),Ae=Math.floor(E.image.height*V),Ge=F!==null?F.x:0,Te=F!==null?F.y:0;je.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ge,Te,q,Ae),ae.unbindTexture()},this.copyTextureToTexture=function(E,F,Z=null,V=null,q=0,Ae=0){let Ge,Te,Ne,Ye,dt,St,He,bt,rn,Wt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(Z!==null)Ge=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,Ne=Z.isBox3?Z.max.z-Z.min.z:1,Ye=Z.min.x,dt=Z.min.y,St=Z.isBox3?Z.min.z:0;else{let Ct=Math.pow(2,-q);Ge=Math.floor(Wt.width*Ct),Te=Math.floor(Wt.height*Ct),E.isDataArrayTexture?Ne=Wt.depth:E.isData3DTexture?Ne=Math.floor(Wt.depth*Ct):Ne=1,Ye=0,dt=0,St=0}V!==null?(He=V.x,bt=V.y,rn=V.z):(He=0,bt=0,rn=0);let Gt=ve.convert(F.format),Cn=ve.convert(F.type),We;F.isData3DTexture?(je.setTexture3D(F,0),We=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(je.setTexture2DArray(F,0),We=O.TEXTURE_2D_ARRAY):(je.setTexture2D(F,0),We=O.TEXTURE_2D),ae.activeTexture(O.TEXTURE0),ae.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ae.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ae.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Bn=ae.getParameter(O.UNPACK_ROW_LENGTH),Lt=ae.getParameter(O.UNPACK_IMAGE_HEIGHT),cs=ae.getParameter(O.UNPACK_SKIP_PIXELS),In=ae.getParameter(O.UNPACK_SKIP_ROWS),eo=ae.getParameter(O.UNPACK_SKIP_IMAGES);ae.pixelStorei(O.UNPACK_ROW_LENGTH,Wt.width),ae.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Wt.height),ae.pixelStorei(O.UNPACK_SKIP_PIXELS,Ye),ae.pixelStorei(O.UNPACK_SKIP_ROWS,dt),ae.pixelStorei(O.UNPACK_SKIP_IMAGES,St);let Yi=E.isDataArrayTexture||E.isData3DTexture,hs=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Ct=Ke.get(E),wn=Ke.get(F),ci=Ke.get(Ct.__renderTarget),$t=Ke.get(wn.__renderTarget);ae.bindFramebuffer(O.READ_FRAMEBUFFER,ci.__webglFramebuffer),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let gn=0;gn<Ne;gn++)Yi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(E).__webglTexture,q,St+gn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(F).__webglTexture,Ae,rn+gn)),O.blitFramebuffer(Ye,dt,Ye+Ge,dt+Te,He,bt,He+Ge,bt+Te,O.DEPTH_BUFFER_BIT,O.NEAREST);ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Ke.has(E)){let Ct=Ke.get(E),wn=Ke.get(F);ae.bindFramebuffer(O.READ_FRAMEBUFFER,N),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let ci=0;ci<Ne;ci++)Yi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,q,St+ci):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,q),hs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wn.__webglTexture,Ae,rn+ci):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wn.__webglTexture,Ae),q!==0?O.blitFramebuffer(Ye,dt,Ye+Ge,dt+Te,He,bt,He+Ge,bt+Te,O.COLOR_BUFFER_BIT,O.NEAREST):hs?O.copyTexSubImage3D(We,Ae,He,bt,rn+ci,Ye,dt,Ge,Te):O.copyTexSubImage2D(We,Ae,He,bt,Ye,dt,Ge,Te);ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else hs?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(We,Ae,He,bt,rn,Ge,Te,Ne,Gt,Cn,Wt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(We,Ae,He,bt,rn,Ge,Te,Ne,Gt,Wt.data):O.texSubImage3D(We,Ae,He,bt,rn,Ge,Te,Ne,Gt,Cn,Wt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ae,He,bt,Ge,Te,Gt,Cn,Wt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ae,He,bt,Wt.width,Wt.height,Gt,Wt.data):O.texSubImage2D(O.TEXTURE_2D,Ae,He,bt,Ge,Te,Gt,Cn,Wt);ae.pixelStorei(O.UNPACK_ROW_LENGTH,Bn),ae.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt),ae.pixelStorei(O.UNPACK_SKIP_PIXELS,cs),ae.pixelStorei(O.UNPACK_SKIP_ROWS,In),ae.pixelStorei(O.UNPACK_SKIP_IMAGES,eo),Ae===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(We),ae.unbindTexture()},this.initRenderTarget=function(E){Ke.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),ae.unbindTexture()},this.resetState=function(){K=0,H=0,oe=null,ae.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var $h={};op($h,{M:()=>te,SETS:()=>pn,SKY:()=>Ri,bench:()=>Jh,booksOf:()=>Ds,box:()=>L,chair:()=>ii,clothOf:()=>Ut,cyl:()=>Me,frameOf:()=>_i,glass:()=>Ya,lampOf:()=>Xa,lathe:()=>Cr,mt:()=>B,plant:()=>An,rbox:()=>Ns,rnd:()=>bn,rr:()=>nt,seed:()=>qa,shellOf:()=>jt,skyDome:()=>yi,steel:()=>Yt,surf:()=>Xe,table:()=>qn,text:()=>Hn,tree:()=>sc,windU:()=>Hi});var Ht=(i=0,e=0,t=0)=>new U(i,e,t),At=Math.PI,ic=7,qa=i=>{ic=i>>>0||7},bn=()=>(ic=ic*1664525+1013904223>>>0,ic/4294967296),nt=(i,e)=>i+(e-i)*bn(),nc={},Sn=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},as=(i,e,t)=>{let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=(h,u)=>Sn(((n+h)%t+t)%t,((s+u)%t+t)%t);return(c(0,0)*(1-o)+c(1,0)*o)*(1-l)+(c(0,1)*(1-o)+c(1,1)*o)*l},Xn=(i,e,t,n=4)=>{let s=0,r=.5;for(let a=0;a<n;a++)s+=r*as(i,e,t),i*=2,e*=2,t*=2,r*=.5;return s},__={wood(i,e){let t=Math.floor(i*6),n=Xn(i*6*3+t*7,e*2+t*3.3,48,3),s=Xn(i*60,e*3+t,60,2),r=Math.min(i*6-t,t+1-i*6),a=(.62+.3*Sn(t,3)+.28*n-.16*s)*(r<.02?.45:1);return[.5*a,.3*a,.165*a,n*.4+s*.4+(r<.02?-.6:0)]},plank(i,e){let t=Xn(i*5,e*40,40,3),n=as(i*3,e*120,120),s=.75+.35*t-.12*n;return[.56*s,.37*s,.22*s,t*.3+n*.3]},tile(i,e){let t=i*8,n=e*8,s=Math.floor(t),r=Math.floor(n),a=Math.min(t-s,s+1-t,n-r,r+1-n),o=a<.035,l=o?.62:.93+.05*Sn(s,r)+.03*as(i*30,e*30,30);return[l,l*.985,l*.95,o?0:1]},marble(i,e){let t=Xn(i*4+Xn(i*6,e*6,6)*1.6,e*4,4,5),s=.9-.32*Math.pow(1-Math.abs(t*2-1),9)+.05*as(i*60,e*60,60);return[s,s*.99,s*.97,.5]},plaster(i,e){let t=Xn(i*24,e*24,24,4),n=.94+.08*t;return[n,n,n,t]},cloth(i,e){let t=(Math.sin(i*At*160)*.5+.5)*(Math.sin(e*At*160)*.5+.5),n=Xn(i*8,e*8,8),s=.8+.2*t+.12*n;return[s,s,s,t]},grass(i,e){let t=Xn(i*8,e*8,8,5),n=as(i*120,e*120,120),s=.55+.55*t+.35*(n-.5);return[.34*s,.4*s,.17*s,n]},asphalt(i,e){let t=as(i*150,e*150,150),n=Xn(i*6,e*6,6),s=.2+.12*t+.09*n;return[s,s,s*1.03,t]},pave(i,e){let t=i*6,n=e*6,s=Math.floor(t),r=Math.floor(n),a=Math.min(t-s,s+1-t,n-r,r+1-n),o=(a<.02?.3:.55+.1*Sn(s,r))+.1*Xn(i*30,e*30,30);return[o,o*.97,o*.92,a<.02?0:1]},brick(i,e){let t=e*16,n=Math.floor(t),s=i*7+n%2*.5,r=Math.floor(s),a=Math.min((s-r)*2.2,(r+1-s)*2.2,t-n,n+1-t),o=a<.09,l=Sn(r%7,n),c=as(i*70,e*70,70);return o?[.62,.6,.56,0]:[.52+.16*l+.08*c,.24+.08*l+.05*c,.17+.05*l,.8+.2*c]},sand(i,e){let t=Xn(i*7,e*7,7,5),n=as(i*170,e*170,170),s=Math.sin((e*26+Xn(i*4,e*4,4)*3)*At*2)*.5+.5,r=.8+.14*t+.12*(n-.5)+.05*s;return[.86*r,.72*r,.5*r,s*.6+n*.4]},bark(i,e){let t=Xn(i*14,e*3,14,4),n=.4+.9*t;return[.34*n,.25*n,.17*n,t]}};function Xe(i,e=1,t=e,n={}){if(!nc[i]){let a=document.createElement("canvas"),o=document.createElement("canvas");a.width=a.height=o.width=o.height=512;let l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(512,512),u=c.createImageData(512,512),d=__[i];for(let f=0,p=0;f<512;f++)for(let x=0;x<512;x++,p+=4){let m=d(x/512,f/512);h.data[p]=m[0]*255,h.data[p+1]=m[1]*255,h.data[p+2]=m[2]*255,u.data[p]=u.data[p+1]=u.data[p+2]=(m[3]*.5+.4)*255,h.data[p+3]=u.data[p+3]=255}l.putImageData(h,0,0),c.putImageData(u,0,0),nc[i]=[a,o]}let r=(a,o)=>{let l=new mr(a);return l.wrapS=l.wrapT=Qi,l.repeat.set(e,t),l.anisotropy=8,o&&(l.colorSpace=_n),l};return new kt({map:r(nc[i][0],1),bumpMap:r(nc[i][1]),bumpScale:n.bump??1.2,roughness:n.rough??.8,metalness:0,color:n.color||"#fff",envMapIntensity:n.env??1,side:n.side??wi})}var B=(i,e=.6,t=0,n={})=>new kt({color:i,roughness:e,metalness:t,...n}),Yt=()=>B("#b9bcc0",.28,1),Ya=()=>new xi({color:"#fff",roughness:.03,transmission:0,transparent:!0,opacity:.24,metalness:0,envMapIntensity:2.4,side:ut,depthWrite:!1});function Ns(i,e,t,n=.012,s=2){n=Math.min(n,i/2.01,e/2.01,t/2.01);let r=new vn(i,e,t,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,l=Ht(),c=Ht(),h=i/2-n,u=e/2-n,d=t/2-n,f=s*2+1,p=(x,m,g)=>{let v=Math.round((x/m+.5)*f);return v<=s?-g-n*Math.cos(v/s*At/2):g+n*Math.cos((f-v)/s*At/2)};for(let x=0;x<a.count;x++)l.set(p(a.getX(x),i,h),p(a.getY(x),e,u),p(a.getZ(x),t,d)),c.set(ka.clamp(l.x,-h,h),ka.clamp(l.y,-u,u),ka.clamp(l.z,-d,d)),l.sub(c),l.lengthSq()<1e-12&&l.set(o.getX(x),o.getY(x),o.getZ(x)),l.normalize(),o.setXYZ(x,l.x,l.y,l.z),a.setXYZ(x,c.x+l.x*n,c.y+l.y*n,c.z+l.z*n);return r}var te=(i,e,t=0,n=0,s=0,r={})=>{let a=new on(i,e);return a.position.set(t,n,s),r.r&&a.rotation.set(...r.r),r.s&&a.scale.set(...[].concat(r.s,r.s,r.s).slice(0,3)),a.castShadow=r.c??!0,a.receiveShadow=r.v??!0,a},L=(i,e,t,n,s,r,a,o)=>te(Ns(i,e,t,o?.b),n,s,r,a,o),Me=(i,e,t,n,s,r,a,o)=>te(new Et(i,e,t,o?.n||28),n,s,r,a,o),Cr=(i,e,t,n,s,r)=>te(new ws(i.map(a=>new ce(...a)),36),e,t,n,s,r);var Hn=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new mr(n);return r.colorSpace=_n,r.anisotropy=8,r.redo=a=>{a(s,i,e),r.needsUpdate=!0},r},Ut=(i,e=3)=>Xe("cloth",e,e,{color:i,rough:.95});function Ds(i,e,t,n,s){let r=0;for(;r<s;){let a=nt(.018,.045),o=nt(.17,.25);i.add(L(a,o,.15,B(["#8c2f2b","#28506e","#d8c9a3","#3e6b4d","#c78a35","#4a3b5c","#ddd","#1f2a38"][bn()*8|0],.7),e+r+a/2,t+o/2,n,{b:.004,r:[0,0,bn()<.1?.12:0]})),r+=a+.002}}function An(i,e,t,n=1,s=0){let r=new fe;r.add(Cr([[.001,0],[.13,0],[.17,.3],[.18,.32],[.15,.32],[.14,.27],[.001,.27]],B("#c9b9a4",.8),0,0,0));let a=B("#3f7a3a",.55,0,{side:ut}),o=new tt(.12,.6,2,6),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=(l.getY(c)+.3)/.6;l.setX(c,l.getX(c)*Math.sin(Math.min(1,h*1.05+.05)*At)*1.1),l.setY(c,h*.6),l.setZ(c,h*h*.26-Math.abs(l.getX(c))*.25)}o.computeVertexNormals();for(let c=0;c<22;c++){let h=te(o,a,0,.26,0,{s:nt(.7,1.35)});h.rotation.set(nt(.05,.75),c*2.4,0,"YXZ"),r.add(h)}return r.position.set(e,s,t),r.scale.setScalar(n),i.add(r),r}function ii(i,e,t,n=0,s=Xe("plank",1)){let r=new fe;r.add(L(.44,.04,.42,s,0,.45,0));for(let a of[-1,1])for(let o of[-1,1])r.add(L(.04,o<0?.92:.44,.04,s,a*.19,o<0?.46:.22,o*.18));return r.add(L(.42,.09,.025,s,0,.86,-.185),L(.42,.07,.025,s,0,.68,-.185)),r.position.set(e,0,t),r.rotation.y=n,i.add(r),r}function qn(i,e,t,n=1.3,s=.75,r=.74,a=Xe("plank",1.5,1)){let o=new fe;o.add(L(n,.04,s,a,0,r-.02,0),L(n-.12,.08,s-.12,a,0,r-.08,0));for(let l of[-1,1])for(let c of[-1,1])o.add(L(.06,r-.04,.06,a,l*(n/2-.06),(r-.04)/2,c*(s/2-.06)));return o.position.set(e,0,t),i.add(o),o}function jt(i,e){let{w:t=6,h:n=2.75,back:s=-2.6,front:r=5.5,wall:a="#e9e3d8",floor:o="wood",win:l=1.6}=e,c=te(new tt(t+4,r-s+3).rotateX(-At/2),Xe(o,o==="tile"?2.2:2.4,o==="tile"?2.4:2.8,{rough:o==="tile"?.35:.45}),0,0,(r+s)/2,{c:!1});i.add(c);let h=Xe("plaster",3,1.5,{color:a,bump:.4,rough:.92}),u=1.5,d=1.25,f=1.55,p=(x,m,g,v)=>i.add(te(new vn(m-x,v-g,.12),h,(x+m)/2,(g+v)/2,s-.06));if(l!=null){p(-t/2,l-u/2,0,n),p(l+u/2,t/2,0,n),p(l-u/2,l+u/2,0,f-d/2),p(l-u/2,l+u/2,f+d/2,n);let x=B("#f6f4ef",.5);for(let[y,_,w,S]of[[0,d/2,u+.1,.06],[0,-d/2,u+.1,.06],[-u/2,0,.06,d],[u/2,0,.06,d],[0,0,.04,d],[0,.12,u,.03]])i.add(L(w,S,.09,x,l+y,f+_,s-.02));i.add(L(u+.24,.04,.22,x,l,f-d/2-.05,s+.08));let m=Hn(512,400,(y,_,w)=>{let S=y.createLinearGradient(0,0,0,w),M=e.night?["#0a1024","#1c2847"]:e.dusk?["#7a86b8","#ffc58a"]:["#8fc0ee","#e9f3fa"];S.addColorStop(0,M[0]),S.addColorStop(.75,M[1]),y.fillStyle=S,y.fillRect(0,0,_,w);for(let b=0;b<3;b++){y.fillStyle=e.night?["#121a2e","#0f1626","#0b101c"][b]:["#9db8a8","#7d9f76","#5c8450"][b],y.beginPath(),y.moveTo(0,w);for(let I=0;I<=_;I+=8)y.lineTo(I,w*(.62+.1*b)-28*Math.sin(I*.013*(b+1)+b*2)-18*Math.sin(I*.041+b));y.lineTo(_,w),y.fill()}if(e.night)for(let b=0;b<60;b++)y.fillStyle="rgba(255,255,255,"+(.3+.7*Sn(b,1))+")",y.fillRect(Sn(b,2)*_,Sn(b,3)*w*.5,2,2)}),g=new Vt({map:m,color:e.night?"#fff":new Le(1.7,1.7,1.7),toneMapped:!0});i.add(te(new tt(8,5),g,l,f+.5,s-1.6,{c:!1,v:!1}));let v=Ut(e.curtain||"#d9cbb2",2);v.side=ut;for(let y of[-1,1]){let _=new tt(.5,1.9,48,10),w=_.attributes.position;for(let M=0;M<w.count;M++)w.setZ(M,.045*Math.sin(w.getX(M)*62+y)+.012*Math.sin(w.getX(M)*23+w.getY(M)*2));_.computeVertexNormals();let S=te(_,v,l+y*(u/2+.17),1.45,s+.13);S.userData.sway=y,i.add(S)}i.add(Me(.012,.012,2.3,B("#6b5a48",.5),l,2.42,s+.13,{r:[0,0,At/2],n:10}))}else p(-t/2,t/2,0,n);for(let x of[-1,1])i.add(te(new vn(.12,n,r-s),h,x*(t/2+.06),n/2,(r+s)/2,{c:!1})),i.add(L(.02,.1,r-s,B("#f3f0ea",.6),x*(t/2-.01),.05,(r+s)/2));return i.add(L(t,.1,.02,B("#f3f0ea",.6),0,.05,s+.01)),i.add(te(new tt(t,r-s).rotateX(At/2),B("#f7f5f1",.95,0,{emissive:"#f3ece0",emissiveIntensity:e.night?.06:.42}),0,n,(r+s)/2,{c:!1,v:!1})),{h:n,back:s,w:t,win:l}}function _i(i,e,t,n,s,r,a,o=0){let l=Hn(256,Math.round(256*r/s),(h,u,d)=>{let f=[["#f2e6cf","#d9734e","#2f5d62"],["#e8eef0","#5b8aa6","#e8b04a"],["#f4ecdf","#7a9a6a","#c2593f"]][a%3];h.fillStyle=f[0],h.fillRect(0,0,u,d),h.fillStyle=f[1],h.beginPath(),h.arc(u*.62,d*.36,u*.17,0,7),h.fill(),h.fillStyle=f[2],h.beginPath(),h.moveTo(0,d),h.quadraticCurveTo(u*.35,d*.35,u*.7,d*.75),h.quadraticCurveTo(u*.85,d*.9,u,d*.7),h.lineTo(u,d),h.fill()}),c=new fe;c.add(L(s+.06,r+.06,.03,B("#3a2c20",.5),0,0,0),te(new tt(s,r),new kt({map:l,roughness:.9}),0,0,.017)),c.position.set(e,t,n),c.rotation.y=o,i.add(c)}function Xa(i,e,t,n){let s=new fe;s.add(Me(.15,.16,.02,B("#2b2b2b",.4,.6),0,.01,0),Me(.011,.011,1.45,B("#2b2b2b",.4,.6),0,.74,0,{n:10}),te(new Et(.13,.2,.26,32,1,!0),B("#f3e3c4",.9,0,{side:ut,emissive:"#ffb866",emissiveIntensity:n?1.1:.05}),0,1.53,0)),s.position.set(e,0,t),i.add(s)}var Hi={t:{value:0},w:{value:1}},Zh=(i,e=1,t="position.y")=>(i.onBeforeCompile=n=>{n.uniforms.uT=Hi.t,n.uniforms.uW=Hi.w,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 q=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
float a=uT*1.7+q.x*.5+q.z*.35;float b=(sin(a)+.45*sin(a*2.3+1.))*uW*${e.toFixed(3)}*max(0.,${t});transformed.x+=b;transformed.z+=b*.5;}`)},i);function y_(i,e,t,n="#6f9440",s=0){let r=new tt(.028,.2,1,3).translate(0,.1,0),a=r.attributes.position;for(let f=0;f<a.count;f++){let p=a.getY(f)/.2;a.setX(f,a.getX(f)*(1-p*.9)),a.setZ(f,p*p*.05)}let o=r.attributes.normal;for(let f=0;f<o.count;f++)o.setXYZ(f,0,1,.2);let l=Zh(new kt({color:"#fff",roughness:.75,side:ut}),.35),c=new ln(r,l,t),h=new It,u=new Le,d=new Le(n);for(let f=0;f<t;f++){let p=bn()*At*2,x=Math.pow(bn(),.62)*e,m=Math.cos(p)*x,g=Math.sin(p)*x-1;s&&Math.abs(m)<s&&(m=(m<0?-1:1)*(s+Math.abs(m)*.6)),h.position.set(m,0,g),h.rotation.set(nt(-.25,.25),bn()*6.3,nt(-.25,.25)),h.scale.set(nt(.8,1.4),nt(.5,1.35),1),h.updateMatrix(),c.setMatrixAt(f,h.matrix),c.setColorAt(f,u.copy(d).multiplyScalar(nt(.6,1.35)).offsetHSL(nt(-.02,.03),0,0))}return c.receiveShadow=!0,i.add(c),c}var v_,Df=()=>v_??=Hn(128,128,i=>{for(let e=0;e<34;e++){let t=Sn(e,4)*128,n=Sn(e,5)*128,s=9+Sn(e,6)*9;i.save(),i.translate(t,n),i.rotate(Sn(e,7)*6.3),i.fillStyle=`hsl(${80+Sn(e,8)*28} ${26+Sn(e,9)*14}% ${24+Sn(e,10)*18}%)`,i.beginPath(),i.ellipse(0,0,s,s*.44,0,0,7),i.fill(),i.restore()}});function sc(i,e,t,n=5,s=1){let r=new fe,a=Xe("bark",2,3,{bump:3}),o=new Et(.09*n/5,.19*n/5,n*.55,14,8),l=o.attributes.position;for(let p=0;p<l.count;p++)l.setX(p,l.getX(p)+Math.sin(l.getY(p)*1.1+e)*.09);o.computeVertexNormals(),r.add(te(o,a,0,n*.275,0));for(let p=0;p<5;p++){let x=te(new Et(.02,.06,n*.32,8),a,0,n*.52,0),m=p*1.26+e;x.position.x+=Math.cos(m)*.35,x.position.z+=Math.sin(m)*.35,x.rotation.set(Math.sin(m)*.75,0,-Math.cos(m)*.75),x.position.y+=.35,r.add(x)}let c=460*s|0,h=Zh(new kt({map:Df(),alphaTest:.45,side:ut,roughness:.7,color:"#dfe8c8"}),.05,"1."),u=new ln(new tt(.62,.62),h,c),d=new It,f=new Le;for(let p=0;p<c;p++){let x=bn()*2-1,m=bn()*6.283,g=Math.cbrt(nt(.35,1)),v=Math.sqrt(1-x*x),y=1+.22*Math.sin(m*3+e);d.position.set(Math.cos(m)*v*g*n*.33*y,n*.72+x*g*n*.25,Math.sin(m)*v*g*n*.33*y),d.rotation.set(bn()*6,bn()*6,bn()*6),d.scale.setScalar(nt(.8,1.5)*n/5),d.updateMatrix(),u.setMatrixAt(p,d.matrix),u.setColorAt(p,f.setScalar(.55+.6*(x*.5+.5)*g+nt(-.08,.08)))}return u.castShadow=u.receiveShadow=!0,u.customDepthMaterial=new _r({depthPacking:bh,map:Df(),alphaTest:.45}),r.add(u),r.position.set(e,0,t),r.rotation.y=e*3,i.add(r),r}var M_=`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform float t,cl,nt;float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<6;i++){s+=k*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;k*=.5;}return s;}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 k=mix(c,b,smoothstep(0.,.18,y));k=mix(k,a,smoothstep(.12,.7,y));float s=max(dot(n,sd),0.);k+=sc*(pow(s,8.)*.14+pow(s,200.)*.6+smoothstep(.9993,.9997,s)*6.);if(nt>.5){vec3 q=floor(n*190.);k+=vec3(.9,.95,1.)*smoothstep(.988,1.,h2(q.xy+q.z*17.))*smoothstep(.45,0.,length(fract(n*190.)-.5));}vec2 u=n.xz/(n.y+.12);float w=fbm(u*.9+vec2(t*.01,0.)+fbm(u*1.7)*.6);float m=smoothstep(.72-cl*.42,.98-cl*.3,w)*smoothstep(.02,.2,n.y);vec3 L=mix(c*.9+b*.2,sc*.75+vec3(.35),.6+.4*s)*(1.-.4*smoothstep(.6,1.,w));if(nt>.5)L=b*1.6;if(cl>.8)L*=.72;k=mix(k,L,m*.92);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,Ri={day:["#2f74c4","#8fc0ea","#dcebf3","#fff1d6",[.45,.62,.55],3.4,.45],sunset:["#3d4c8f","#e58a5c","#ffcf8f","#ffb070",[-.75,.2,-.6],3,.5],night:["#050a1c","#101c3a","#24365c","#aebfe8",[.4,.6,.4],.9,.3],storm:["#4d5a66","#77838c","#a3adb2","#dfe6ea",[.3,.8,.4],1.2,1],mist:["#9fb0ba","#c4ced2","#dde2e2","#fff4e4",[.4,.45,.5],1.8,.75]};function yi(i,e,t){let n=Ri[t]||Ri.day,s={a:{value:new Le(n[0])},b:{value:new Le(n[1])},c:{value:new Le(n[2])},sc:{value:new Le(n[3])},sd:{value:Ht(...n[4]).normalize()},t:Hi.t,cl:{value:n[6]},nt:{value:t==="night"?1:0}},r=new on(new Ze(180,40,24),new Vn({uniforms:s,side:En,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:M_}));return r.frustumCulled=!1,r.renderOrder=-5,i.add(r),r}function S_(i,e,t){for(let n=0;n<3;n++){let s=125-n*24,r=220,a=[],o=[];for(let h=0;h<=r;h++){let u=h/r*2*At,d=15-n*4.2+(9-n*2)*Math.sin(u*(3+n)+n*2)*Math.sin(u*(7+n*2)+n)+4*Math.sin(u*(11+n)+n*3)+5*Xn(h/r*24,n*3,24,4);a.push(Math.cos(u)*s,-6,Math.sin(u)*s,Math.cos(u)*s,Math.max(1.5,d*.8),Math.sin(u)*s),h<r&&o.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2)}let l=new Zt;l.setAttribute("position",new xt(a,3)),l.setIndex(o);let c=te(l,new Vt({color:new Le(e).lerp(new Le(t),.72-n*.2),fog:!1,side:ut}),0,0,0,{c:!1,v:!1});c.userData.follow=1,c.renderOrder=-4+n*.1,i.add(c)}}var Nf=(i,e)=>{i.userData.loop=(i.userData.loop||[]).concat(e)},b_={},Uf=(i,e)=>b_[(i?"n":"d")+e]??=Hn(680,340,(t,n,s)=>{let r=t.createLinearGradient(0,0,0,s);i?(r.addColorStop(0,"#ffdf9e"),r.addColorStop(1,"#b87f3c")):(r.addColorStop(0,"#5d7280"),r.addColorStop(1,"#2d3a44")),t.fillStyle=r,t.fillRect(0,0,n,s);for(let a=0;a<2;a++){t.fillStyle=i?"#6d4722":"#1f2930",t.fillRect(20,s*(.52+a*.4),n-40,9);for(let o=0,l=34;l<n-60;o++){let c=22+Sn(o,e+a*7)*34,h=30+Sn(o,e+a*7+1)*70;t.fillStyle=`hsl(${Sn(o,e*3+a)*360} ${i?52:26}% ${i?52:42}%)`,e===1?(t.beginPath(),t.ellipse(l+c/2,s*(.52+a*.4)-h/2,c/2,h/2,0,0,7),t.fill()):t.fillRect(l,s*(.52+a*.4)-h,c,h),l+=c+9}}t.strokeStyle="#e9e4d8",t.lineWidth=10,t.strokeRect(5,5,n-10,s-10),t.beginPath(),t.moveTo(n/2,0),t.lineTo(n/2,s),t.stroke(),i||(t.fillStyle="rgba(255,255,255,.13)",t.beginPath(),t.moveTo(n*.1,0),t.lineTo(n*.32,0),t.lineTo(n*.08,s),t.lineTo(-n*.14,s),t.fill(),t.beginPath(),t.moveTo(n*.6,0),t.lineTo(n*.7,0),t.lineTo(n*.46,s),t.lineTo(n*.36,s),t.fill())}),Jh=(i,e,t)=>{let n=new fe,s=Xe("plank",1),r=B("#2a2d30",.5,.6);for(let a=0;a<3;a++)n.add(L(1.6,.03,.12,s,0,.45,-.14+a*.14));for(let a=0;a<2;a++)n.add(L(1.6,.11,.03,s,0,.65+a*.16,-.26));for(let a of[-.65,.65])n.add(L(.05,.44,.4,r,a,.22,0),L(.05,.5,.04,r,a,.64,-.28));return n.position.set(e,0,t),i.add(n),n},pn={kitchen(i,e){let t=jt(i,{...e,w:6.4,wall:e.wall||"#eee9df",floor:"tile",win:1.75,back:-2.3,curtain:"#e7dcc6"}),n=t.back,s=B(e.cab||"#50706f",.5),r=Xe("marble",2,1,{rough:.24,bump:.1,color:"#d9d6d0"}),a=Xe("plank",2,1);i.add(L(4.6,.86,.6,s,-.6,.43,n+.31),L(4.7,.04,.66,r,-.6,.89,n+.33));for(let c=0;c<7;c++)i.add(L(.6,.7,.02,s,-2.6+c*.655,.46,n+.62)),i.add(Me(.007,.007,.16,Yt(),-2.4+c*.655,.72,n+.645,{r:[0,0,At/2],n:8}));i.add(te(new tt(3.1,.62),Xe("tile",1.7,.4,{rough:.2}),-1.45,1.22,n+.012,{c:!1}));for(let c=0;c<4;c++)i.add(L(.76,.72,.34,s,-2.6+c*.79,1.95,n+.18),Me(.007,.007,.14,Yt(),-2.35+c*.79,1.68,n+.36,{n:8}));i.add(L(.82,1.95,.72,B("#d5d8da",.3,.75),2.72,.975,n+.38,{b:.03}),L(.02,.7,.03,Yt(),2.4,1.35,n+.76)),i.add(L(.62,.03,.42,B("#9aa0a4",.3,.9),1.35,.905,n+.33),te(new nn(.1,.013,10,24,At),Yt(),1.35,1.16,n+.18,{r:[0,At/2,0]}),Me(.013,.013,.26,Yt(),1.35,1.03,n+.08,{n:10}));for(let c=0;c<4;c++)i.add(Cr([[.001,0],[.055,0],[.058,.16],[.05,.17],[.001,.17]],B(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][c],.4),-2.5+c*.15,.91,n+.18));i.add(Me(.055,.065,.16,B("#e6ded0",.5),-.2,.99,n+.2));for(let c=0;c<5;c++)i.add(Me(.006,.007,.24,a,-.2+Math.cos(c*1.3)*.025,1.12,n+.2+Math.sin(c*1.3)*.025,{r:[Math.sin(c)*.2,0,Math.cos(c*1.3)*-.22],n:8}));An(i,.75,n+.2,.55,.91);let o=Xe("plank",2.4,1,{color:"#d8c4a6"});i.add(L(2.2,.84,.7,B("#f1ede4",.55),0,.42,.62),L(2.36,.05,.86,r,0,.885,.62));for(let c=0;c<4;c++)i.add(L(.5,.7,.014,B("#e8e3d7",.5),-.795+c*.53,.44,.977,{b:.005}));let l=new fe;l.add(L(.62,.012,.5,B("#0d0e10",.12,.2),0,.916,0,{b:.005}));for(let c of[-.15,.16])l.add(te(new nn(.075,.007,8,28).rotateX(At/2),B("#27282b",.4,.7),c,.935,0));l.position.set(-.28,0,.6),i.add(l),i.userData={...i.userData,top:.91,hob:Ht(-.12,.94,.6),board:Ht(.42,.912,.52),stand:Ht(0,0,-.05),lamp:Ht(0,2.2,.7)};for(let c of[-.6,.6])i.add(Me(.004,.004,.55,B("#222",.5),c,2.48,.6,{n:6}),te(new Ze(.13,28,14,0,7,0,At/2),B("#30302f",.4,.4,{side:ut}),c,2.1,.6),te(new Ze(.045,16,12),new Vt({color:new Le(3,2.4,1.5)}),c,2.12,.6,{c:!1}))},room(i,e){let t=jt(i,{...e,wall:e.wall||"#dfe3dc",win:-1.7,curtain:"#c8a98a"}),n=t.back,s=new fe,r=Ut(e.sofa||"#6f8590",4);s.add(L(2,.26,.86,r,0,.28,0,{b:.07}),L(2,.5,.22,r,0,.62,-.36,{b:.09}));for(let l of[-1,1])s.add(L(.2,.42,.86,r,l*1,.42,0,{b:.08}),L(.86,.16,.68,r,l*.44,.46,.06,{b:.07}),L(.4,.38,.13,Ut(l<0?"#d6a24b":"#e9e2d3",2),l*.62,.68,-.16,{b:.06,r:[-.25,l*.2,0]}));s.position.set(.75,0,n+.62),i.add(s),i.add(L(3,.012,2.1,Ut("#c9b8a0",9),.3,.007,.35)),Xa(i,2.25,n+.45,!0),An(i,-2.75,n+.5,1.35),_i(i,.35,1.72,n+.02,.62,.46,1),_i(i,1.15,1.72,n+.02,.46,.6,0);let a=new fe,o=Xe("plank",1);a.add(L(.9,2,.03,o,0,1,-.15));for(let l=0;l<6;l++)a.add(L(.9,.025,.28,o,0,.02+l*.39,0));for(let l of[-1,1])a.add(L(.025,2,.3,o,l*.45,1,0));for(let l=0;l<5;l++)Ds(a,-.4,.035+l*.39,-.02,nt(.35,.75));a.position.set(-2.95,0,.6),a.rotation.y=At/2,i.add(a),i.userData={...i.userData,stand:Ht(0,0,.55),seat:Ht(.32,.55,n+.72),lamp:Ht(2.2,1.6,n+.5)}},bedroom(i,e){let t=jt(i,{...e,wall:"#d9dfe6",win:1.8,curtain:"#a9b8c9"}),n=t.back,s=Xe("plank",2),r=new fe;r.add(L(1.7,.25,2.1,s,0,.2,0),L(1.64,.22,2.02,Ut("#f3f1ec",3),0,.42,0,{b:.07}),L(1.78,.95,.07,s,0,.55,-1.06));for(let a of[-1,1])r.add(L(.62,.14,.4,Ut("#fff",2),a*.38,.58,-.78,{b:.065}));r.position.set(-.5,0,n+1.15),i.add(r),i.add(L(.45,.5,.4,s,.75,.25,n+.25)),i.add(Me(.05,.07,.18,B("#c98f5a",.5),.75,.59,n+.25),te(new Et(.08,.14,.17,28,1,!0),B("#f7e7c9",.9,0,{side:ut,emissive:"#ffb866",emissiveIntensity:1}),.75,.76,n+.25)),_i(i,-.5,1.85,n+.02,.9,.5,2),i.add(L(2.6,.012,1.8,Ut("#b9c4cf",8),.6,.007,1.2)),An(i,2.7,n+.4,1.2),i.userData={...i.userData,bed:r,stand:Ht(.6,0,.9),lie:Ht(-.5,.6,n+1.15),lamp:Ht(.75,1.1,n+.4)}},classroom(i,e){let t=jt(i,{...e,w:7.4,wall:"#ece8d9",win:2.75,curtain:"#8aa0a8"}),n=t.back,s=3.3,r=Hn(1650,640,a=>{a.fillStyle="#1f4037",a.fillRect(0,0,1650,640)});i.add(L(s+.1,1.38,.04,Xe("plank",3,1),-.35,1.62,n+.03),te(new tt(s,1.28),new kt({map:r,roughness:.85}),-.35,1.62,n+.056,{c:!1}),L(s+.1,.03,.1,Xe("plank",3,1),-.35,.93,n+.08));for(let a=0;a<4;a++)i.add(Me(.007,.007,.07,B(["#fff","#f6d86b","#9ed0f0","#f0a8a0"][a],.9),-.9+a*.16,.955,n+.1,{r:[0,0,At/2],n:8}));for(let a of[-1,1])for(let o=0;o<2;o++)qn(i,a*1.55,2.5+o*1.25,1.15,.5,.72),ii(i,a*1.55,2.95+o*1.25,At);qn(i,1.75,n+1.05,1.3,.65,.76),Ds(i,1.4,.76,n+1,.28),i.add(te(new Ze(.13,28,20),B("#4d86a8",.4),2.2,.98,n+1),Me(.06,.09,.03,B("#7a5a38",.5),2.2,.78,n+1)),_i(i,-2.9,1.6,n+.02,.7,.9,1),i.userData={...i.userData,board:r,bpos:Ht(-.35,1.62,n+.06),bw:s,stand:Ht(.75,0,n+1),lamp:Ht(0,2.5,1)}},office(i,e){let t=jt(i,{...e,wall:"#e4e6e6",win:1.9,curtain:"#9aa7ad"}),n=t.back,s=Xe("plank",2,1,{color:"#e6cfae"});qn(i,0,.62,1.6,.75,.74,s);let r=new fe;r.add(L(1.1,1.9,.03,s,0,.95,-.15));for(let l=0;l<5;l++)r.add(L(1.1,.025,.3,s,0,.03+l*.46,0)),l<4&&Ds(r,-.5,.045+l*.46,0,nt(.4,.95));for(let l of[-1,1])r.add(L(.025,1.9,.32,s,l*.55,.95,0));r.position.set(-1.6,0,n+.2),i.add(r),An(i,2.8,n+.5,1.3),_i(i,.1,1.75,n+.02,.8,.55,1);let a=new fe,o=B("#25282c",.6);a.add(L(.48,.07,.46,Ut("#2d3238",3),0,.45,0,{b:.03}),L(.44,.55,.06,Ut("#2d3238",3),0,.84,-.24,{b:.03}),Me(.025,.025,.3,Yt(),0,.28,0,{n:12}));for(let l=0;l<5;l++)a.add(L(.03,.03,.28,o,Math.sin(l*1.257)*.14,.08,Math.cos(l*1.257)*.14,{r:[0,l*1.257,0]}));a.position.set(0,0,-.02),i.add(a),i.add(Cr([[.001,0],[.04,0],[.042,.09],[.038,.09],[.036,.01],[.001,.01]],B("#c65b3a",.35),.55,.74,.55)),Xa(i,-2.6,.4,!0),i.userData={...i.userData,desk:Ht(0,.74,.62),seat:Ht(0,.5,0),chair:a,stand:Ht(-1.1,0,.9),lamp:Ht(-2.5,1.6,.5)}},dining(i,e){pn.room(i,e);let t=Xe("plank",2,1);qn(i,0,.95,1.5,.85,.75,t),ii(i,0,.3,0,t),i.userData.desk=Ht(0,.75,.95),i.userData.seat=Ht(0,.48,.28),i.userData.stand=Ht(0,0,.32)},park(i,e){yi(i,e,e.time),S_(i,{sunset:"#7a5a62",night:"#121b31",storm:"#4e5f5a"}[e.time]||"#5f7f58",Ri[e.time]?.[2]||"#dcebf3");let t=te(new Nn(80,48).rotateX(-At/2),Xe("grass",46,46,{rough:.95,bump:2}),0,0,0,{c:!1});i.add(t);let n=te(new tt(2.1,120).rotateX(-At/2),Xe("sand",1.5,60,{color:"#d9cdb4",rough:.95}),0,.012,0,{c:!1});i.add(n),y_(i,16,e.low?5e3:15e3,e.time==="sunset"?"#8c8a48":"#7d9455",1.15);let s=[];for(let r=0;r<9;r++){let a=r%2?1:-1;s.push(sc(i,a*nt(4.2,9),-30+r*4.6,nt(4.6,6.6),.9))}for(let r=0;r<2;r++){let a=new fe,o=Xe("plank",1);for(let l=0;l<3;l++)a.add(L(1.6,.03,.11,o,0,.44,-.13+l*.13));for(let l=0;l<2;l++)a.add(L(1.6,.11,.03,o,0,.62+l*.15,-.23));for(let l of[-.65,.65])a.add(L(.05,.44,.4,B("#2a2d30",.5,.6),l,.22,0),L(.05,.45,.04,B("#2a2d30",.5,.6),l,.62,-.25));a.position.set(-2.1,0,-3+r*21),a.rotation.y=At/2,i.add(a),s.push(a)}Nf(i,s),i.userData={...i.userData,out:1,span:42,stand:Ht()}},garden(i,e){pn.park(i,e);let t=["#d8434e","#f0b429","#f4eef7","#b06bd1","#ef7fa8"];for(let n=0;n<70;n++){let s=bn()<.5?-1:1,r=nt(.25,.5),a=new fe;a.add(Me(.005,.007,r,B("#4a7a35",.8),0,r/2,0,{n:6}),te(new Ze(.05,10,7),B(t[n%5],.7),0,r,0,{s:[1,.6,1]}),te(new Ze(.018,8,6),B("#f7d358",.8),0,r+.024,0)),a.position.set(s*nt(1.25,3),0,nt(-6,2)),i.add(a)}},field(i,e){pn.park(i,e);let t=Xe("sand",10,10,{color:"#8a6a4a",rough:1,bump:4});i.add(te(new Nn(2.2,40).rotateX(-At/2),t,0,.02,.7,{c:!1}))},street(i,e){yi(i,e,e.time);let t=te(new tt(7,140).rotateX(-At/2),Xe("asphalt",2,40,{rough:e.wet?.25:.85}),-5.2,0,0,{c:!1});i.add(t),i.add(te(new tt(3.6,140).rotateX(-At/2),Xe("pave",1.2,44,{rough:e.wet?.35:.85}),.1,.12,0,{c:!1}),L(.18,.13,140,B("#a8a49c",.8),-1.72,.06,0));let n=[],s=e.time==="night";for(let r=0;r<8;r++){let a=nt(6,11),o=5.1,l=new fe,c=r%3===1?Xe("plaster",2,3,{color:["#d9c3a0","#c9d3d3","#d8b7a4"][r%3]}):Xe("brick",2.4,a/2.2,{color:["#fff","#e8d9c8","#d7c3bb"][r%3]});l.add(te(new vn(4,a,o),c,2,a/2,0));let h=B("#efece4",.5);for(let f=1;f<a/2.6;f++)for(let p of[-1,1])l.add(L(.08,1.4,1,h,-.01,f*2.6+1.1,p*1.25),te(new tt(.84,1.24),B(s?"#1c1710":"#3b4a58",.08,.4,bn()<.6&&s?{emissive:"#ffb760",emissiveIntensity:1.6}:{}),-.055,f*2.6+1.1,p*1.25,{r:[0,-At/2,0],c:!1}));l.add(te(new tt(3.4,1.7),new kt({map:Uf(s,r%3),roughness:.3,...s?{emissive:"#fff",emissiveMap:Uf(s,r%3),emissiveIntensity:.95}:{}}),-.03,1.25,-.35,{r:[0,-At/2,0],c:!1}),L(.1,2.2,.95,B(["#6b2f2a","#2f4b5c","#3f5a3c"][r%3],.5),-.02,1.1,2));let u=te(new vn(1,.03,3.6),Ut(["#b8433a","#3d6b7d","#c98f33"][r%3],2),-.5,2.45,-.35,{r:[0,0,.28]});l.add(u),l.position.set(1.95,.12,-26+r*5.1),i.add(l),n.push(l);let d=l.clone();d.position.x=-9,d.rotation.y=At,i.add(d),n.push(d)}for(let r=0;r<5;r++){let a=new fe,o=B("#2b2f33",.5,.6);a.add(Me(.04,.06,3.6,o,0,1.8,0,{n:12}),L(.7,.05,.05,o,-.32,3.58,0),te(new Ze(.12,16,10),s?new Vt({color:new Le(4,3,1.7)}):B("#f5f2e8",.3),-.62,3.5,0)),a.userData.near=1,a.position.set(-1.45,.12,-24+r*8.16),i.add(a),n.push(a)}for(let r=0;r<4;r++){let a=new fe,o=B(["#a62f2a","#e9e9e6","#2c4a6b","#3a3d42"][r],.25,.5);{let l=(c,h,u,d)=>{let f=new Mn;f.moveTo(...c[0]);for(let x=1;x<c.length;x++)f.lineTo(...c[x]);f.closePath();let p=new dn(f,{depth:h-2*d,bevelEnabled:!0,bevelSize:d,bevelThickness:d,bevelSegments:4});return p.translate(0,0,-h/2+d),p.rotateY(At/2),te(p,u)};a.add(l([[-2.05,.32],[-2.08,.62],[-1.95,.8],[-1.15,.86],[1.55,.88],[2.02,.78],[2.08,.5],[2,.32]],1.72,o,.05),l([[-1.08,.86],[-.5,1.3],[.75,1.33],[1.45,.88]],1.5,B("#10151a",.06,.5),.06),l([[-.42,1.3],[-.3,1.39],[.62,1.4],[.76,1.33]],1.42,o,.05),L(1.4,.12,.04,B("#fff",.2,0,{emissive:s?"#ff4030":"#200",emissiveIntensity:s?2:.4}),0,.68,-2.12),L(1.45,.12,.04,B("#eef3f6",.1,0,{emissive:"#fff",emissiveIntensity:s?2.5:.3}),0,.66,2.12))}for(let l of[-1,1])for(let c of[-1,1])a.add(Me(.31,.31,.2,B("#151515",.8),l*.8,.31,c*1.25,{r:[0,0,At/2]}),Me(.17,.17,.21,Yt(),l*.8,.31,c*1.25,{r:[0,0,At/2]}));a.userData.near=1,a.position.set(-3,0,-20+r*10.2),i.add(a),n.push(a)}Nf(i,n),i.userData={...i.userData,out:1,span:40.8,stand:Ht(.1,.12,0),gy:.12}},beach(i,e){yi(i,e,e.time),i.add(te(new tt(120,60,1,1).rotateX(-At/2),Xe("sand",26,13,{rough:.95,bump:3}),0,0,18,{c:!1}));let t=Ri[e.time]||Ri.day,n={t:Hi.t,a:{value:new Le(t[1])},b:{value:new Le(t[2])},sc:{value:new Le(t[3])},sd:{value:Ht(...t[4]).normalize()}},s=new on(new tt(260,120,200,120).rotateX(-At/2),new Vn({uniforms:n,transparent:!0,vertexShader:"varying vec3 w;uniform float t;float W(vec2 p){return sin(p.y*.55+t*1.1+sin(p.x*.12)*1.4)*.13+sin(p.x*.4+p.y*.9+t*1.6)*.045;}varying float h;void main(){vec4 q=modelMatrix*vec4(position,1.);float k=smoothstep(-9.,-22.,q.z);h=W(q.xz)*(.35+k);q.y+=h;w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;varying float h;uniform float t;uniform vec3 a,b,sc,sd;float H(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float F(vec2 p){return N(p*.7+t*.3)+N(p*1.9-t*.45)*.45+N(p*4.7+t*.8)*.2;}void main(){float D=length(w-cameraPosition),e=.05+D*.004;vec2 p=w.xz;float f=F(p);vec3 n=normalize(vec3(f-F(p+vec2(e,0.)),e*5.5,f-F(p+vec2(0.,e))));vec3 v=normalize(cameraPosition-w);float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);vec3 sk=mix(b,a,smoothstep(0.,.5,abs(r.y)));float sh=w.z+9.+1.1*sin(t*.55)+.8*N(vec2(p.x*.35,t*.2));float dp=clamp(-sh/16.,0.,1.);vec3 wc=mix(vec3(.18,.52,.5),vec3(.02,.16,.24),dp)*${e.time==="night"?".22":"1."};vec3 c=mix(wc*(.6+.5*sc),sk,clamp(fr,0.,.9))+sc*pow(max(dot(normalize(r),sd),0.),220.)*5.;float fo=smoothstep(-1.7,-.1,sh)*(.55+.6*N(p*3.+t))+smoothstep(.13,.2,h)*N(p*2.4+t)*.6;c=mix(c,vec3(1.),clamp(fo,0.,.9));float al=smoothstep(.15,-.7,sh);gl_FragColor=vec4(c,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));s.position.set(0,.02,-60),s.userData.follow=1,i.add(s);for(let r=0;r<2;r++){let a=new fe;a.add(te(new Et(.09,.15,4.4,12,8),Xe("bark",2,5),0,2.2,0));let o=Zh(B("#4b7f36",.6,0,{side:ut}),.05,"1."),l=new tt(.5,2.1,6,10),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=(c.getY(h)+1.05)/2.1,d=c.getX(h);c.setX(h,d*Math.sin(Math.min(1,u+.1)*At)*(.75+.25*Math.abs(Math.sin(u*40)))),c.setY(h,.55*Math.sin(u*2.1)-u*u*.9),c.setZ(h,u*1.9)}l.computeVertexNormals();for(let h=0;h<11;h++)a.add(te(l,o,0,4.35,0,{r:[nt(-.2,.25),h*.571,0]}));a.position.set(r?6.5:-5.2,0,-3-r*2),a.rotation.z=r?.12:-.14,i.add(a)}i.userData={...i.userData,out:1,span:0,stand:Ht()}}};var Tt=(i=0,e=0,t=0)=>new U(i,e,t),sn=Math.PI,Yn=(i,e,t,n,s,r,a,o,l,c=0,h)=>{let u=Hn(1024,Math.round(1024*a/r),(f,p,x)=>{f.fillStyle=o,f.fillRect(0,0,p,x),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle";let m=x*.62;f.font=`700 ${m}px system-ui,sans-serif`;let g=f.measureText(e).width;g>p*.88&&(f.font=`700 ${m*p*.88/g}px system-ui,sans-serif`),f.fillText(e,p/2,x*.53)}),d=new fe;return d.add(L(r+.05,a+.05,.05,B("#2a2c30",.5),0,0,0,{b:.01}),te(new tt(r,a),h?new Vt({map:u}):new kt({map:u,roughness:.6}),0,0,.028,{c:!1})),d.position.set(t,n,s),d.rotation.y=c,i.add(d),d},Ff=null,w_=()=>Ff||(Ff=Hn(128,160,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t),i.fillStyle="#f7f3e8",i.fillRect(0,t*.3,e,t*.42),i.fillStyle="#33363c",i.fillRect(e*.16,t*.38,e*.68,t*.07),i.fillStyle="#8a8d92";for(let n=0;n<3;n++)i.fillRect(e*.24,t*(.5+n*.06),e*(.52-n*.1),t*.025)}));function rc(i,e,t){let n=new ln(t?new Et(.5,.5,1,14):new vn(1,1,1),new kt({map:w_(),roughness:.5}),e.length),s=new It,r=new Le;e.forEach((a,o)=>{s.position.set(a[0],a[1],a[2]),s.scale.set(a[3],a[4],a[5]),s.rotation.set(0,a[7]||0,0),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,r.set(a[6]))}),n.castShadow=!0,n.receiveShadow=!0,i.add(n)}var Of=["#c8372d","#e0a21f","#2f7d4f","#2b66b0","#e8e3d6","#d9682a","#7a3f8f","#38a0a8","#b8254f","#f0d050"];function Kh(i,e,t,n,s,r,a=5){let o=new fe,l=B("#e9ebec",.45,.2);o.add(L(n,s,.03,B("#dfe2e4",.6),0,s/2,-.2),L(n,.12,.44,B("#3c4248",.5),0,.06,0));for(let u of[-1,1])o.add(L(.04,s,.42,l,u*n/2,s/2,0));let c=[],h=[];for(let u=0;u<a;u++){let d=.14+u*(s-.2)/a,f=(s-.2)/a;o.add(L(n,.025,.4,l,0,d,0,{b:.004}),L(n,.045,.012,B(u%2?"#f2c230":"#d8332a",.5),0,d-.008,.203,{b:.003}));let p=-n/2+.05;for(;p<n/2-.1;){let x=bn()<.45,m=Of[bn()*Of.length|0],g=x?nt(.07,.095):nt(.09,.17),v=Math.min(f*.82,x?nt(.13,.24):nt(.16,.3)),y=2+(bn()*3|0);for(let _=0;_<y&&p+g<n/2-.03;_++)(x?h:c).push([p+g/2,d+.013+v/2,.08+nt(-.012,.012),g*.94,v,x?g*.94:.17,m,nt(-.05,.05)]),p+=g+.006;p+=.015}}rc(o,c),h.length&&rc(o,h,1),o.position.set(e,0,t),o.rotation.y=r,i.add(o)}var ac=[["#c8261f",.042],["#e88a1c",.045],["#5f9a32",.043],["#d9b52a",.04],["#8a2f4a",.036]];function Ir(i,e,t,n=1.9,s=0){let r=new fe,a=Xe("plank",2,1,{color:"#d8b487"});r.add(L(n,.62,.6,a,0,.31,0),L(n+.06,.05,.68,a,0,.645,0));let o=Math.round(n/.38),l=new Ze(1,14,10),c=[];for(let h=0;h<o;h++){let u=-n/2+n*(h+.5)/o,d=n/o-.03,f=ac[h%ac.length],p=new fe;p.add(L(d,.02,.56,a,0,0,0),L(d,.1,.02,a,0,.05,.28),L(d,.1,.02,a,0,.05,-.28),L(.018,.1,.56,a,-d/2,.05,0),L(.018,.1,.56,a,d/2,.05,0)),p.position.set(u,.76,0),p.rotation.x=-.24*(r.back||1),r.add(p);let x=new ln(l,B(f[0],.42),60),m=new It,g=0;for(let v=0;v<2;v++)for(let y=0;y<6;y++)for(let _=0;_<4&&!(g>=60);_++)m.position.set(-d/2+.05+_*(d-.1)/3+(v?.02:0),.045+v*.062,-.24+y*.094+(v?.035:0)),m.scale.setScalar(f[1]*nt(.92,1.06)),m.updateMatrix(),x.setMatrixAt(g++,m.matrix);x.count=g,x.castShadow=x.receiveShadow=!0,p.add(x)}return r.position.set(e,0,t),r.rotation.y=s,i.add(r),r}var Wi=(i,e,t,n,s=3)=>{for(let r=0;r<s;r++)for(let a of[-1.5,1.5])i.add(te(new vn(.26,.04,1.3),new Vt({color:new Le(1.9,1.95,2)}),a,e,t+(n-t)*r/(s-1),{c:!1}))};Object.assign(pn,{shop(i,e){let t=jt(i,{...e,w:7.6,h:3.1,back:-3.6,floor:"tile",wall:"#eef0ee",win:null}),n=t.back;for(let r of[-2.45,0,2.45])Kh(i,r,n+.24,2.35,2.15,0);Kh(i,-3.52,-1.5,3,1.95,sn/2),Kh(i,3.52,-1.5,3,1.95,-sn/2),Yn(i,"FRESH MARKET",0,2.62,n+.06,3.1,.46,"#1f7a46","#ffffff");for(let[r,a,o]of[["FRUIT",-1.75,"#d8652a"],["DAILY",1.75,"#2b66b0"]])Yn(i,r,a,2.45,-1.75,.95,.26,o,"#ffffff");Wi(i,3.06,-2.8,2.6);let s=Ir(i,0,.72,2.1);s.userData.front=1,Ir(i,-2.35,-1.1,1.2,.35),i.userData={...i.userData,stand:Tt(0,0,.08),bin:Tt(0,.9,.68),lamp:Tt(0,2.7,.8),w:7.6}},boutique(i,e){let t=jt(i,{...e,w:7,h:3,back:-3.1,wall:"#efe6dc",floor:"wood",win:null}),n=t.back,s=(r,a,o,l)=>{let c=new fe,h=B("#2b2c2f",.35,.7);c.add(Me(.014,.014,o,h,0,1.52,0,{r:[0,0,sn/2],n:12}));for(let d of[-1,1])c.add(Me(.014,.014,1.52,h,d*o/2,.76,0,{n:12}),L(.03,.03,.46,h,d*o/2,.015,0));let u=Math.round(o/.075);for(let d=0;d<u;d++){let f=["#b3363a","#20304f","#e7dcc8","#5c7a5a","#c99a3c","#7b4a63","#3f7f8c","#1f2023"][d*5%8|0],p=nt(.62,.98),x=-o/2+.07+d*(o-.14)/(u-1),m=new Mn;m.moveTo(-.05,0),m.lineTo(.05,0),m.lineTo(.21,-.07),m.lineTo(.19,-p*.5),m.lineTo(.21+nt(0,.06),-p),m.lineTo(-.21-nt(0,.06),-p),m.lineTo(-.19,-p*.5),m.lineTo(-.21,-.07);let g=te(new dn(m,{depth:.022,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),Ut(f,2),x,1.47,0,{r:[0,sn/2+nt(-.12,.12),0]});c.add(g)}c.position.set(r,0,a),c.rotation.y=l,i.add(c)};s(-1.75,n+.55,2.6,0),s(1.75,n+.55,2.6,0),s(-2.95,-.6,2,sn/2),s(2.95,-.6,2,sn/2),Yn(i,"NEW IN",0,2.5,n+.05,1.6,.36,"#1f2023","#f3e7d3");for(let r of[-.32,.32])i.add(te(new tt(.001,.001),B("#fff"),0,0,0));qn(i,0,.78,1.5,.62,.8,Xe("plank",2,1,{color:"#e4d0b2"}));for(let r=0;r<5;r++)for(let a=0;a<3;a++)i.add(L(.24,.035,.3,Ut(["#e7dcc8","#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][r],2),-.56+r*.28,.82+a*.037,.78,{b:.015}));An(i,-1.2,n+.35,1.1),Wi(i,2.96,-2.4,2.4),i.userData={...i.userData,stand:Tt(0,0,.12),bin:Tt(0,.94,.7),cloth:1,lamp:Tt(0,2.6,.8),w:7}},market(i,e){pn.street(i,e);let t=["#c8372d","#2f7d4f","#e0a21f","#2b66b0"];for(let s=0;s<3;s++){let r=new fe,a=t[s],o=-2.3-s*2.7,l=s%2?-1.35:1.25;for(let h of[-1,1])for(let u of[-1,1])r.add(Me(.022,.022,2.3,B("#6e553c",.7),h*1.02,1.15,u*.55,{n:8}));for(let h=0;h<8;h++)r.add(L(.265,.02,1.5,Ut(h%2?"#f4efe4":a,1),-.93+h*.265,2.32,0,{r:[.16,0,0],b:.004}),L(.265,.16,.015,Ut(h%2?"#f4efe4":a,1),-.93+h*.265,2.13,.74,{b:.004}));let c=Ir(r,0,.1,1.9);r.position.set(l,.12,o),r.userData.near=1,i.add(r)}let n=Ir(i,0,.72,2.1);n.userData.front=1,n.position.y=.12,n.userData.near=1,i.userData={...i.userData,stand:Tt(0,0,.08),bin:Tt(0,1.02,.68)}},cafe(i,e){let t=jt(i,{...e,w:7.4,h:3,back:-3.3,wall:e.wall||"#d8c7ae",floor:"wood",win:null}),n=t.back,s=Xe("plank",2,1,{color:"#a8764a"}),r=B("#2f3f3a",.5);i.add(L(4.2,1.05,.6,r,-.6,.525,n+1.15),L(4.35,.05,.72,s,-.6,1.075,n+1.15));for(let l=0;l<11;l++)i.add(L(.02,.9,.012,B("#41554e",.5),-2.55+l*.39,.5,n+1.457));Yn(i,"CAFE",-.6,2.5,n+.05,1.7,.4,"#2f3f3a","#f3e2c2");for(let l=0;l<2;l++){i.add(L(3.6,.035,.24,s,-.6,1.55+l*.4,n+.16));let c=[];for(let h=0;h<22;h++)c.push([-2.3+h*.163,1.57+l*.4+.07,n+.16,.09,.14,.09,["#e8e2d4","#b8674a","#8a9a6a","#5b7f94","#d6b04a"][h*3%5],0]);rc(i,c,1)}let a=B("#c4c7ca",.25,.9);i.add(L(.62,.42,.42,a,.7,1.31,n+1.1,{b:.03}),Me(.03,.03,.1,B("#222",.4),.55,1.2,n+1.34),Me(.03,.03,.1,B("#222",.4),.82,1.2,n+1.34));let o=te(new Ze(.2,28,14,0,7,0,sn/2),Ya(),-1.6,1.11,n+1.15);i.add(o,Me(.17,.17,.09,B("#6b3a22",.7),-1.6,1.15,n+1.15));for(let[l,c]of[[-2.3,-.55],[2.35,-.9]])qn(i,l,c,.8,.8,.75,s),ii(i,l-.62,c,sn/2,s),ii(i,l+.62,c,-sn/2,s),i.add(Cr([[.001,0],[.035,0],[.04,.08],[.036,.08],[.001,.012]],B("#f4f0e6",.3),l+.1,.75,c));for(let l of[-1.7,0,1.7])i.add(Me(.004,.004,.7,B("#222",.5),l,2.66,-.6,{n:6}),te(new hn(.17,.2,28,1,!0),B("#2b2c2f",.4,.5,{side:ut}),l,2.3,-.6),te(new Ze(.05,14,10),new Vt({color:new Le(3,2.3,1.3)}),l,2.24,-.6,{c:!1}));qn(i,0,.95,1.3,.8,.75,s),ii(i,0,.3,0,s),An(i,3,n+.6,1.4),i.userData={...i.userData,desk:Tt(0,.75,.95),seat:Tt(0,.48,.28),stand:Tt(0,0,.32),lamp:Tt(0,2.2,.4),w:7.4}},hospital(i,e){let t=jt(i,{...e,w:7,back:-2.9,wall:"#e3eef0",floor:"tile",win:2.1,curtain:"#a9cdd3"}),n=t.back,s=B("#f4f6f7",.4),r=new fe;r.add(L(.95,.09,2,s,0,.52,0),L(.92,.16,1.94,Ut("#ffffff",3),0,.64,0,{b:.06}),L(.94,.05,1.2,Ut("#7fb7c4",3),0,.725,.33,{b:.02}),L(.6,.12,.36,Ut("#fff",2),0,.77,-.72,{b:.055}),L(.96,.55,.04,s,0,.75,-1),L(.96,.35,.04,s,0,.6,1));for(let o of[-1,1])for(let l of[-1,1])r.add(Me(.018,.018,.48,Yt(),o*.42,.27,l*.85,{n:10}),Me(.05,.05,.03,B("#30343a",.5),o*.42,.05,l*.85,{r:[0,0,sn/2],n:16}));for(let o of[-1,1])r.add(Me(.012,.012,1,Yt(),o*.48,.9,.1,{r:[sn/2,0,0],n:10}));r.position.set(-1.35,0,n+1.25),i.add(r),i.add(Me(.012,.012,1.9,Yt(),-.55,.95,n+.45,{n:10}),L(.14,.24,.05,B("#dfeff2",.2,0,{transparent:!0,opacity:.8}),-.55,1.82,n+.45,{b:.03}));let a=Hn(320,220,(o,l,c)=>{o.fillStyle="#08161a",o.fillRect(0,0,l,c),o.lineWidth=5;for(let[h,u]of[[60,"#4fe08a"],[120,"#4fc3e0"],[175,"#e0c04f"]]){o.strokeStyle=u,o.beginPath();for(let d=0;d<l*.72;d+=2){let f=d%70/70;o.lineTo(d,h-(f>.4&&f<.46?34:f>.46&&f<.5?-14:f>.65&&f<.78?8:0))}o.stroke(),o.fillStyle=u,o.font="700 38px system-ui",o.fillText({60:"76",120:"98",175:"16"}[h],l*.76,h+10)}});i.add(L(.46,.34,.1,B("#dfe4e6",.4),-2.35,1.55,n+.12),te(new tt(.4,.275),new Vt({map:a}),-2.35,1.55,n+.175,{c:!1}));for(let o of[[.34,.1],[.1,.34]])i.add(L(o[0],o[1],.02,B("#d0353a",.5),.3,2.05,n+.03));i.add(L(1,.9,.45,s,.35,.45,n+.28),L(1.04,.03,.5,Yt(),.35,.915,n+.28)),rc(i,[0,1,2,3,4].map(o=>[-.02+o*.17,1,n+.26,.08,.14,.08,["#fff","#7fb7c4","#e8b04a","#fff","#d0353a"][o],0]),1),Wi(i,2.71,-2,2.2),i.userData={...i.userData,stand:Tt(.15,0,.3),lamp:Tt(0,2.4,.8),w:7}},gym(i,e){let t=jt(i,{...e,w:8,h:3.2,back:-3.4,wall:"#d5d8da",floor:"wood",win:null}),n=t.back,s=B("#1d1f23",.5,.3),r=te(new tt(9.8,9).rotateX(-sn/2),B("#34373c",.9),0,.004,.8,{c:!1});i.add(r),i.add(L(7.9,.35,.02,B("#e2572b",.6),0,1.25,n+.012),te(new tt(4.6,1.5),new kt({color:"#aeb9c0",roughness:.06,metalness:1}),-1.3,2.2,n+.02,{c:!1})),Yn(i,"STRONG",2.5,2.35,n+.05,1.7,.42,"#1d1f23","#ffffff");for(let o=0;o<2;o++){i.add(L(2.5,.05,.42,s,-1.5,.45+o*.42,n+.4,{r:[.2,0,0]}));for(let l=0;l<7;l++){let c=-2.55+l*.35;for(let h of[-1,1])i.add(Me(.07+o*-.012,.07+o*-.012,.09,s,c+h*.08,.55+o*.42,n+.4,{r:[0,0,sn/2],n:6}));i.add(Me(.015,.015,.12,Yt(),c,.55+o*.42,n+.4,{r:[0,0,sn/2],n:8}))}}for(let o of[-1,1])i.add(L(.06,1.1,.45,s,-1.5+o*1.28,.55,n+.4));let a=new fe;a.add(L(.75,.16,1.7,B("#3a3d43",.5),0,.1,0,{b:.04}),L(.5,.01,1.5,B("#111",.8),0,.187,.05));for(let o of[-1,1])a.add(L(.05,1.15,.07,B("#c4c8cc",.3,.7),o*.36,.7,-.68,{r:[-.12,0,0]}),L(.05,.05,.6,s,o*.36,1.02,-.42));a.add(L(.72,.4,.06,s,0,1.28,-.76,{r:[-.35,0,0]}),te(new tt(.4,.2),new Vt({color:"#38b0d8"}),0,1.29,-.725,{r:[-.35,0,0],c:!1})),a.position.set(2.3,0,-1.7),a.rotation.y=sn-.35,i.add(a);for(let[o,l]of[[-3,"#c8372d"],[-3.35,"#2b66b0"]])i.add(te(new Ze(.3,30,20),B(l,.35),o,.3,-.6+(o+3)*2));Wi(i,3.16,-2.6,2.6),i.userData={...i.userData,stand:Tt(0,0,.4),lamp:Tt(0,2.6,1),w:8}},library(i,e){let t=jt(i,{...e,w:7.4,h:3.1,back:-3.3,wall:"#e6dcc8",floor:"wood",win:null}),n=t.back,s=Xe("plank",1,1,{color:"#9a6b43"}),r=(o,l,c)=>{let h=new fe;h.add(L(1.7,2.5,.03,s,0,1.25,-.15));for(let u=0;u<7;u++)h.add(L(1.7,.03,.3,s,0,.03+u*.4,0)),u<6&&Ds(h,-.82,.05+u*.4,0,1.6);for(let u of[-1,1])h.add(L(.04,2.5,.32,s,u*.85,1.25,0));h.position.set(o,0,l),h.rotation.y=c,i.add(h)};for(let o of[-2.6,-.87,.87,2.6])r(o,n+.2,0);r(-3.5,-1.4,sn/2),r(3.5,-1.4,-sn/2),qn(i,0,.95,1.7,.8,.75,s),ii(i,0,.3,0,s);let a=new fe;Ds(a,-.12,0,0,.26),a.position.set(.55,.75,.95),i.add(a),i.add(Me(.05,.07,.02,B("#2f5a45",.4,.4),-.62,.76,.9),Me(.01,.01,.3,B("#c9a24a",.3,.8),-.62,.91,.9),L(.26,.07,.12,B("#2f7a55",.3,0,{emissive:"#1f5a3a",emissiveIntensity:.5}),-.62,1.08,.9,{b:.03})),Wi(i,3.06,-2.4,2.4),i.userData={...i.userData,desk:Tt(0,.75,.95),seat:Tt(0,.48,.28),stand:Tt(0,0,.32),lamp:Tt(0,2.4,.6),w:7.4}},station(i,e){let t=jt(i,{...e,w:11,h:3.6,back:-4.4,wall:"#d9dcd8",floor:"tile",win:null}),n=t.back,s=new fe;s.add(L(9.6,2.3,.8,B("#c9ced2",.3,.6),0,1.35,0,{b:.12}),L(9.62,.28,.82,B("#1f6fb0",.4),0,.75,0,{b:.02}));for(let r=0;r<7;r++){let a=r%3===1;if(s.add(L(a?.95:.9,a?1.85:.8,.03,B(a?"#aeb5ba":"#1c2a33",a?.35:.08,.5),-3.9+r*1.3,a?1.2:1.6,.405,{b:.03})),a)for(let o of[-1,1])s.add(L(.32,.75,.02,B("#1c2a33",.08,.5),-3.9+r*1.3+o*.22,1.6,.43))}s.position.set(0,-.1,n+.7),i.add(s),i.add(L(11,.02,.34,B("#f2c230",.7),0,.012,n+1.6),L(11,.02,.5,B("#22252a",.9),0,.008,n+1.2));for(let r of[-3.1,3.1])i.add(L(.42,3.6,.42,B("#eceeea",.6),r,1.8,-1.2,{b:.03}));Yn(i,"PLATFORM 2",0,2.95,-1.4,2.2,.4,"#1f4f80","#ffffff");for(let r of[-2,2.2]){let a=new fe;a.add(L(1.5,.05,.42,Xe("plank",2,1),0,.45,0),L(1.5,.35,.04,Xe("plank",2,1),0,.75,-.2));for(let o of[-.6,.6])a.add(L(.05,.45,.38,Yt(),o,.22,0));a.position.set(r,0,-1.9),i.add(a)}Wi(i,3.56,-3,2.6),i.userData={...i.userData,stand:Tt(0,0,.3),lamp:Tt(0,3,.6),w:10}},stage(i,e){let t=jt(i,{...e,w:9,h:3.8,back:-3.4,wall:"#2a2230",floor:"wood",win:null,night:!0}),n=t.back,s=new tt(9,3.8,220,4),r=s.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,.1*Math.sin(r.getX(o)*9)+.04*Math.sin(r.getX(o)*23));s.computeVertexNormals();let a=Ut("#8c1f2c",6);a.side=ut,i.add(te(s,a,0,1.9,n+.2));for(let o=0;o<5;o++){let l=-2.8+o*1.4;i.add(Me(.08,.11,.24,B("#17181b",.5,.4),l,3.4,.6,{r:[.6,0,0]}),te(new Ze(.075,16,10),new Vt({color:new Le(...[[3,2.4,1.4],[2.6,1,2.2],[1.2,2,3],[2.6,1,2.2],[3,2.4,1.4]][o])}),l,3.3,.67,{c:!1}))}for(let o of[-3.1,3.1])i.add(L(.6,1.1,.5,B("#17181b",.7),o,.55,-1.6),Me(.2,.2,.03,B("#3a3c42",.5),o,.4,-1.34,{r:[sn/2,0,0]}),Me(.13,.13,.03,B("#3a3c42",.5),o,.82,-1.34,{r:[sn/2,0,0]}));i.userData={...i.userData,stand:Tt(0,0,.3),lamp:Tt(0,3,1.4),w:9}}});function Bf(i,e,t){let n=e.bin||Tt(0,.9,.68),s=e.gy||0,r=new fe,a=B("#c8372d",.5),o=e.cloth||/cloth|dress|shirt|shoe|sari|saree/.test(t.obj||"");for(let g=0;g<4;g++){let v=g===3?B("#a92d25",.5):a,y=-.02-g*.058;for(let _ of[-1,1])r.add(L(.41,.018,.012,v,0,y,_*.132,{b:.004}),L(.012,.018,.27,v,_*.2,y,0,{b:.004}))}r.add(L(.36,.01,.23,a,0,-.21,0));for(let g=0;g<9;g++)for(let v of[-1,1])r.add(L(.01,.19,.008,a,-.18+g*.045,-.11,v*.128,{b:.002}));for(let g=0;g<6;g++)for(let v of[-1,1])r.add(L(.008,.19,.01,a,v*.193,-.11,-.11+g*.044,{b:.002}));let l=te(new nn(.17,.009,8,24,sn),B("#2a2c30",.4,.5),0,-.01,0);r.add(l),i.add(r);let c=g=>o?L(.22,.05,.26,Ut(["#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][g%4],2),0,0,0,{b:.02}):te(new Ze(ac[g%5][1],18,14),B(ac[g%5][0],.42),0,0,0),h=[-.2,.05,-.34,.2,-.08],u=5,d=5.2,f=[],p=[];for(let g=0;g<u;g++){let v=c(g);i.add(v),f.push(v);let y=c(g);y.position.set(-.1+g%3*.1,-.13+(g>2?.07:0),g%2?.05:-.05),y.scale.multiplyScalar(o?.8:1),r.add(y),p.push(y)}let x=(g,v,y)=>(g=Math.min(1,Math.max(0,(g-v)/(y-v))),g*g*(3-2*g)),m=n.clone();return{ik(g,v){let y=Math.floor(v/d),_=y%u,w=v%d,S=Tt(h[_],n.y+.02,n.z-.04+_%2*.07),M=g.wp[g.ix.head],b=Tt(.36,s+.86+.006*Math.sin(v*1.7),.2);g.hand("L",b.clone().add(Tt(-.1,.2,.14)),1),g.grip.L=.75;{let H=g.wp[g.ix["hand.L"]],oe=g.wp[g.ix["lowerarm01.L"]];H&&oe&&b.copy(H).lerp(oe,.42).add(Tt(0,-.175,0))}r.position.copy(b),r.rotation.set(.02*Math.sin(v*1.9),.55,.03*Math.sin(v*1.3));let I=Tt(-.1,s+g.H*.735,.36),C=b.clone().add(Tt(-.03,.1,0)),D=S.clone(),z=x(w,.35,1.1),X=x(w,1.4,2.2),N=x(w,3.1,3.9),W=x(w,4.15,4.8);w>1.3&&(D=S.clone().lerp(I,X).lerp(C,N)),D.y+=.07*Math.sin(N*sn),D.z+=.2*Math.sin(Math.min(1,N*1.02)*sn)+.1*N*(1-W),D.x-=.05*N*(1-W);let K=w>0&&w<4.1;if(f.forEach((H,oe)=>{H.visible=oe===_&&K}),w>4&&w<4.1&&(D.y-=(w-4)*.9),f[_].position.copy(D),f[_].rotation.set(X*(1-N)*Math.sin(v*2)*.5,X*(1-N)*Math.sin(v*1.6)*.8,0),p.forEach((H,oe)=>H.visible=y>=u?!0:oe<y||oe===_&&w>=4.1),g.hand("R",D.clone().add(Tt(-.055,.045,-.07)),z*(1-W),g.wp[g.ix["uparm.R"]].clone().add(Tt(-.6,-.35,.1+.55*N))),g.grip.R=.3+.5*x(w,1.05,1.3)*(1-x(w,3.95,4.15)),K&&w>1.25){let H=g.hold("R",Tt());o?H.add(Tt(0,-.01,.09)):H.add(Tt(0,.004,.012)),f[_].position.lerp(H,x(w,1.25,1.45)*(1-x(w,3.9,4.1)))}m=w<1.2||w>4.2?S.clone():D.clone()},look:()=>m}}var Qt=(i=0,e=0,t=0)=>new U(i,e,t),at=Math.PI,Ci=(i,e,t)=>new Vt({color:new Le(i,e,t)}),Pt=(i=0,e=0,t=0,n=0)=>{let s=new fe;return s.position.set(i,e,t),s.rotation.y=n,s},Us=(i,e="#ffc46b",t=1.7)=>i.night?{emissive:e,emissiveIntensity:t}:i.dusk?{emissive:e,emissiveIntensity:t*.55}:{},Za=(i,e,t,n,s,r,a,o)=>{let l=Hn(1024,Math.round(1024*a/r),(d,f,p)=>{let x=d.createLinearGradient(0,0,0,p);(e.night?["#070d20","#1b2850","#2f3f6e"]:e.dusk?["#5866a4","#e58f62","#ffcd90"]:["#5fa3df","#a9d0f0","#e6f1f8"]).forEach((y,_)=>x.addColorStop(_/2,y)),d.fillStyle=x,d.fillRect(0,0,f,p);let g=y=>{let _=Math.sin(y*127.1+r*31)*43758.5;return _-Math.floor(_)};if(e.night)for(let y=0;y<70;y++)d.fillStyle="rgba(255,255,255,"+(.3+.6*g(y))+")",d.fillRect(g(y+200)*f,g(y+400)*p*.5,2,2);let v=e.night?"#141c35":e.dusk?"#6d5672":"#7f9cb4";if(o==="city")for(let y=0;y<26;y++){let _=y/26*f,w=f/26*(.8+g(y)*.7),S=p*(.2+g(y+60)*.42);d.fillStyle=y%2?v:e.night?"#0e1428":e.dusk?"#5a4664":"#93adc2",d.fillRect(_,p*.95-S,w,S+p*.1);for(let M=0;M<4;M++)for(let b=0;b<S/16-1;b++){let I=g(y*40+M*9+b)<.5;d.fillStyle=e.night?I?"#ffd27d":"#1c2745":e.dusk?I?"#ffd9a0":"#4a3a58":"rgba(255,255,255,.35)",d.fillRect(_+4+M*(w-6)/4,p*.95-S+7+b*16,(w-6)/7,8)}}else if(o==="air"){d.fillStyle=e.night?"#1a2032":e.dusk?"#7c6672":"#9aa3a6",d.fillRect(0,p*.7,f,p*.3),d.fillStyle=e.night?"#10172a":e.dusk?"#6a5264":"#7e9a86",d.fillRect(0,p*.64,f,p*.07);let y=(_,w,S,M)=>{d.save(),d.translate(_,w),d.scale(S,S),d.fillStyle="#eef2f5",d.beginPath(),d.moveTo(-190,0),d.quadraticCurveTo(-210,-26,-150,-30),d.lineTo(130,-30),d.quadraticCurveTo(195,-24,205,-4),d.quadraticCurveTo(190,16,130,16),d.lineTo(-120,16),d.closePath(),d.fill(),d.fillStyle=M,d.beginPath(),d.moveTo(-190,-10),d.lineTo(-212,-92),d.lineTo(-168,-92),d.lineTo(-120,-30),d.closePath(),d.fill(),d.fillStyle="#c2cad1",d.beginPath(),d.moveTo(20,0),d.lineTo(-70,58),d.lineTo(-30,58),d.lineTo(80,2),d.closePath(),d.fill(),d.fillStyle=e.night?"#ffd98c":"#41515e";for(let b=0;b<15;b++)d.fillRect(-130+b*17,-19,8,9);d.fillStyle="#333";for(let b of[-40,150])d.beginPath(),d.arc(b,26,9,0,7),d.fill();d.restore()};y(f*.3,p*.72,1.25,"#1f6fb0"),y(f*.78,p*.67,.62,"#c8372d")}else for(let y=0;y<3;y++){d.fillStyle=[v,e.night?"#0f1730":e.dusk?"#5c4a5e":"#6f9079",e.night?"#0a1022":e.dusk?"#463a48":"#4f7a50"][y],d.beginPath(),d.moveTo(0,p);for(let _=0;_<=f;_+=8)d.lineTo(_,p*(.6+.12*y)-p*.07*Math.sin(_*.006*(y+1)+y*2)-p*.03*Math.sin(_*.021+y));d.lineTo(f,p),d.fill()}}),c=B("#e9ebec",.45,.2),h=Pt(t,n,s);h.add(te(new tt(r,a),new Vt({map:l,color:e.night?"#fff":new Le(1.5,1.5,1.5)}),0,0,0,{c:!1,v:!1}),L(r+.1,.07,.09,c,0,a/2,.03),L(r+.1,.07,.09,c,0,-a/2,.03));let u=Math.max(2,Math.round(r/1.35));for(let d=0;d<=u;d++)h.add(L(.06,a,.08,c,-r/2+r*d/u,0,.03));return i.add(h),h},T_=(i,e,t,n=[3,2.2,1.1])=>{let s=new ln(new Ze(.045,8,6),t.time==="day"||!t.time?B("#fff3d0",.3):Ci(...n),e.length),r=new It;e.forEach((a,o)=>{r.position.set(...a),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),i.add(s)},oc=(i,e,t,n=6,s)=>{let r=Pt(e,0,t),a=B(s?"#dfe9ee":"#2f5238",.9),o=B(s?"#c3d4dc":"#3a6143",.9);r.add(Me(.08,.14,n*.3,Xe("bark",1,2),0,n*.15,0,{n:9}));for(let l=0;l<5;l++)r.add(te(new hn(n*(.2-l*.033),n*.28,11),l%2?o:a,0,n*(.3+l*.15),0,{r:[0,l*1.3,0]}));return i.add(r),r},E_=(i,e,t)=>i.add(te(new Nn(80,48).rotateX(-at/2),Xe(e,46,46,{rough:.95,bump:2,...t}),0,0,0,{c:!1})),kf=(i,e,t=0,n,s=-60)=>{let r=new fe;r.userData={},pn.beach(r,e);let a=r.children.find(o=>o.material&&o.material.isShaderMaterial&&o.userData.follow);if(a)return n&&(a.material.vertexShader=a.material.vertexShader.replace("float k=smoothstep(-9.,-22.,q.z)","float k=.55"),a.material.fragmentShader=a.material.fragmentShader.replace(/float sh=w\.z\+9\.[^;]*;/,"float sh=-9.;")),a.position.set(0,t,n?0:s),a.userData={follow:1},i.add(a),a},jh=(i,e,t,n,s="#6b4a32",r=2.1)=>{let a=Pt(e,0,t,n);a.add(L(.95,r,.06,B(s,.5),0,r/2,0),L(1.1,.08,.1,B("#efe9dd",.5),0,r+.04,0),te(new Ze(.03,12,8),B("#c9a24a",.3,.8),.36,1,.05));for(let o of[-1,1])a.add(L(.08,r,.1,B("#efe9dd",.5),o*.51,r/2,0));i.add(a)},lc=(i,e,t,n,s,r=0)=>{let a=Pt(e,0,t,r),o=Ut(s,4);a.add(L(n,.26,.86,o,0,.28,0,{b:.07}),L(n,.5,.22,o,0,.62,-.36,{b:.09}));for(let l of[-1,1])a.add(L(.2,.42,.86,o,l*n/2,.42,0,{b:.08}),L(n/2-.14,.16,.68,o,l*(n/4-.03),.46,.06,{b:.07}));return i.add(a),a},Zn=(i,e)=>{i.userData={...i.userData,...e}};Object.assign(pn,{apartment(i,e){let t=jt(i,{...e,w:8,h:2.9,back:-3.2,wall:"#eceae4",floor:"wood",win:null}),n=t.back,s=B("#3d4a52",.45),r=Xe("marble",2,1,{rough:.24,bump:.1}),a=Xe("plank",2,1,{color:"#d9b98c"});Za(i,e,2.2,1.55,n+.03,3.1,2.3,"city"),i.add(L(3.5,.88,.6,s,-2,.44,n+.32),L(3.6,.04,.66,r,-2,.9,n+.34),L(.75,2.1,.66,B("#c9ced1",.3,.7),-3.45,1.05,n+.36,{b:.02}),L(2.6,.6,.34,a,-1.75,2,n+.18));for(let o=0;o<5;o++)i.add(L(.62,.72,.015,B("#475761",.45),-2.95+o*.66,.46,n+.63));i.add(Me(.012,.012,.26,Yt(),-1.1,1.04,n+.14,{n:10}),L(.6,.012,.46,B("#0d0e10",.12,.2),-2.1,.925,n+.34));for(let o=0;o<4;o++)i.add(Me(.045,.045,.15,B(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][o],.4),-.75+o*.12,1,n+.2));i.add(L(1.7,.92,.5,B("#f1ede4",.5),-1.95,.46,-1.35),L(1.85,.05,.66,r,-1.95,.945,-1.35));for(let o of[-2.35,-1.55])i.add(Me(.17,.17,.05,a,o,.68,-.8,{n:24}),Me(.02,.02,.66,B("#222",.4,.5),o,.34,-.8,{n:8}),Me(.14,.16,.02,B("#222",.4,.5),o,.01,-.8,{n:20}),Me(.004,.004,.8,B("#222",.5),o,2.5,-1.35,{n:6}),te(new Ze(.09,18,12),Ci(2.4,1.9,1.2),o,2.08,-1.35,{c:!1}));lc(i,2.25,-1.9,2.1,"#8a9498"),i.add(L(2.6,.012,1.9,Ut("#c8bda9",9),2,.007,-.9),L(1,.06,.55,a,2.2,.4,-.75));for(let o of[-1,1])i.add(L(.05,.38,.45,B("#222",.4,.5),2.2+o*.42,.19,-.75));An(i,3.6,n+.6,1.3),Xa(i,.75,n+.5,!0),Zn(i,{stand:Qt(.2,0,.3),seat:Qt(1.9,.55,-1.8),lamp:Qt(0,2.2,.6),w:8})},mansion(i,e){let t=jt(i,{...e,w:9.6,h:4.1,back:-4.2,wall:"#e6d9bf",floor:"tile",win:null}),n=t.back,s=B("#c9a24a",.3,.85),r=Ut("#8c2230",5),a=Xe("plank",2,2,{color:"#8a5a38"});for(let l=0;l<9;l++)i.add(L(2.7,.17,.34,Xe("marble",2,.3,{rough:.3}),0,.085+l*.17,n+3-l*.31),L(1.5,.012,.345,r,0,.178+l*.17,n+3-l*.31,{b:.004}));i.add(L(9.5,.14,.9,Xe("marble",4,.5,{rough:.3}),0,1.53,n+.42));for(let l of[-1,1]){for(let c=0;c<10;c++)i.add(Me(.03,.045,.8,B("#f4efe4",.4),l*1.42,.5+c*.16,n+3.05-c*.31,{n:10}));i.add(L(.1,.09,3.35,a,l*1.42,1.62,n+1.62,{r:[.48,0,0]}));for(let c=0;c<10;c++)i.add(Me(.03,.045,.8,B("#f4efe4",.4),l*(1.6+c*.33),2,n+.84,{n:10}));i.add(L(3.3,.09,.1,a,l*3.05,2.42,n+.84));for(let c of[-.9,n+1.1])i.add(Me(.2,.22,3.7,Xe("marble",1,2,{rough:.3}),l*3.75,1.95,c,{n:30}),L(.56,.2,.56,s,l*3.75,.1,c),L(.56,.2,.56,s,l*3.75,3.9,c))}_i(i,0,2.75,n+.03,1.2,1.5,0),_i(i,-3,2.75,n+.03,.8,1,1),_i(i,3,2.75,n+.03,.8,1,2),jh(i,-2.9,n+.02,0,"#5b3a26",1.45),jh(i,2.9,n+.02,0,"#5b3a26",1.45);let o=Pt(0,3.1,-.4);o.add(Me(.02,.02,1,s,0,.55,0,{n:8}),te(new nn(.62,.025,10,48).rotateX(at/2),s,0,0,0),te(new nn(.34,.02,10,36).rotateX(at/2),s,0,.26,0));for(let l=0;l<12;l++)o.add(te(new Ze(.045,12,8),Ci(3,2.3,1.3),Math.cos(l*at/6)*.62,.08,Math.sin(l*at/6)*.62,{c:!1}));i.add(o,L(1.6,.012,5,r,0,.008,1.4));for(let l of[-1,1])An(i,l*2.2,-1.1,1.5);Zn(i,{stand:Qt(0,0,.5),lamp:Qt(0,3,-.3),w:9})},mall(i,e){let t=jt(i,{...e,w:11,h:5.2,back:-6,wall:"#f1f0ec",floor:"tile",win:null}),n=t.back,s=B("#f7f7f5",.4),r=()=>{let c=Ya();return c.opacity=.18,c};Za(i,e,0,4.2,n+.04,6.5,1.5,"city");let a=[["FASHION","#c8372d",-3.7],["SHOES","#2b66b0",0],["TOYS","#2f7d4f",3.7]];for(let c=0;c<2;c++)a.forEach(([h,u,d],f)=>{if(c&&f===1)return;let p=c*2.75;i.add(L(3,2.1,.04,B("#fff4dd",.6,0,{emissive:"#ffe2ad",emissiveIntensity:.7}),d,p+1.05,n+.03),te(new tt(3,2.1),r(),d,p+1.05,n+.5,{c:!1}));for(let x=0;x<5;x++)i.add(L(.3,.45+.3*(x%2),.2,B(["#c8372d","#e0a21f","#2f7d4f","#2b66b0","#7a3f8f"][(x+f)%5],.6),d-1.1+x*.55,p+.35+.15*(x%2),n+.25));Yn(i,c?["BOOKS","","COFFEE"][f]:h,d,p+2.32,n+.55,2.2,.36,u,"#ffffff")});i.add(L(11,.22,1.5,s,0,2.62,n+.75),L(11,.9,.03,r(),0,3.18,n+1.5),L(11,.05,.07,Yt(),0,3.65,n+1.5));for(let c of[-1,1])i.add(L(1.5,.2,8,s,c*4.8,2.62,n+4),L(.03,.9,8,r(),c*4.08,3.18,n+4),L(.07,.05,8,Yt(),c*4.08,3.65,n+4),Me(.17,.17,5.2,s,c*3.6,2.6,-1.6,{n:26}));let o=Pt(1.9,0,-3.1,0);o.add(L(1,.24,4.1,B("#40454a",.4,.6),0,1.3,0,{r:[.66,0,0]}));for(let c=0;c<15;c++)o.add(L(.8,.03,.2,B("#23262a",.5,.6),0,.2+c*.172,1.5-c*.225));for(let c of[-1,1])o.add(L(.04,.7,4.1,r(),c*.52,1.75,0,{r:[.66,0,0]}),L(.07,.07,4.1,B("#17181b",.5),c*.52,2.1,0,{r:[.66,0,0]}));i.add(o);let l=Pt(-2,0,-2.2);l.add(L(1.6,.42,.5,s,0,.21,0,{b:.05}),L(1.65,.06,.55,Xe("plank",2,1),0,.45,0)),i.add(l),An(i,-3.1,-2.2,1.6),An(i,3.3,-1.1,1.6),Wi(i,5.15,-4,2.4),Zn(i,{stand:Qt(0,0,.4),lamp:Qt(0,3.4,1),w:10})},filmset(i,e){let t=jt(i,{...e,w:9.6,h:4.2,back:-4.2,wall:"#2b2d31",floor:"asphalt",win:null}),n=t.back,s=B("#17181b",.5,.4),r=B("#28a35a",.95),a=30,o=new tt(4.6,5.2,1,a),l=o.attributes.position;for(let p=0;p<l.count;p++){let x=l.getY(p)+2.6,m=Math.min(Math.max(x-1.5,0),1.1)/1.1*at/2,g=x<1.5?.012:x<2.6?.7*(1-Math.cos(m)):.7+(x-2.6),v=x<1.5?n+2.7-x+0:x<2.6?n+1.2-.7*Math.sin(m):n+.5;l.setY(p,g),l.setZ(p,v)}o.computeVertexNormals(),r.side=ut,i.add(te(o,r,0,0,0,{c:!1}));let c=(p,x,m)=>{let g=Pt(p,0,x,m);for(let v=0;v<3;v++)g.add(Me(.015,.015,1,s,Math.cos(v*2.1)*.22,.42,Math.sin(v*2.1)*.22,{n:8,r:[Math.sin(v*2.1)*-.5,0,Math.cos(v*2.1)*.5]}));g.add(Me(.018,.018,1.7,s,0,1.6,0,{n:8}),L(.75,.55,.2,s,0,2.45,0,{r:[.25,0,0]}),te(new tt(.68,.48),Ci(3.2,3,2.6),0,2.42,.115,{r:[.25,0,0],c:!1})),i.add(g)};c(-2.9,-1.7,.75),c(2.9,-1.7,-.75);let h=Pt(-2.35,0,.15,2.3);for(let p=0;p<3;p++)h.add(Me(.02,.025,1.25,s,Math.cos(p*2.1)*.24,.6,Math.sin(p*2.1)*.24,{n:8,r:[Math.sin(p*2.1)*-.38,0,Math.cos(p*2.1)*.38]}));h.add(L(.24,.26,.46,s,0,1.36,0,{b:.02}),Me(.08,.095,.22,B("#26282c",.25,.5),0,1.36,.32,{r:[at/2,0,0]}),Me(.11,.11,.06,s,-.02,1.6,-.1,{r:[0,0,at/2]}),Me(.11,.11,.06,s,-.02,1.6,.14,{r:[0,0,at/2]})),i.add(h);let u=Pt(2.5,0,-.1,-.7),d=Xe("plank",1),f=Ut("#23262b",2);for(let p of[-1,1])for(let x of[-1,1])u.add(L(.035,.95,.035,d,p*.26,.45,0,{r:[0,0,p*x*.5]}));u.add(L(.54,.03,.42,f,0,.74,0),L(.54,.24,.02,f,0,1.12,-.2));for(let p of[-1,1])u.add(L(.035,1.25,.035,d,p*.28,.65,-.2));i.add(u),Yn(i,"STUDIO 1",-3.4,2.9,n+.08,1.5,.36,"#c8372d","#ffffff",0,1);for(let p=0;p<4;p++)i.add(Me(.05,.05,9.4,s,0,3.95,-3.4+p*1.4,{r:[0,0,at/2],n:10}));Zn(i,{stand:Qt(0,0,.1),lamp:Qt(0,2.8,1.3),w:9})},airport(i,e){let t=jt(i,{...e,w:12,h:4.2,back:-5,wall:"#e9ecee",floor:"tile",win:null}),n=t.back;Za(i,e,0,2,n+.04,9.6,3.1,"air");let s=Hn(1024,420,(a,o,l)=>{a.fillStyle="#10161c",a.fillRect(0,0,o,l),a.font="700 44px system-ui,sans-serif",[["TIME","TO","GATE"],["10:20","DHAKA","A4"],["10:45","DUBAI","B2"],["11:05","LONDON","A7"],["11:30","TOKYO","C1"]].forEach((c,h)=>{a.fillStyle=h?h%2?"#ffd34d":"#ffe9a8":"#8fb7d6",c.forEach((u,d)=>a.fillText(u,[40,320,820][d],70+h*78))})});i.add(L(2.5,1.08,.1,B("#22262b",.5),0,3.35,-2.3),te(new tt(2.36,.96),new Vt({map:s}),0,3.35,-2.245,{c:!1}));for(let a of[-.9,.9])i.add(Me(.015,.015,.5,Yt(),a,4,-2.3,{n:8}));for(let a of[-3.2,3.2])for(let o=0;o<2;o++){let l=Pt(a,0,-3.3+o*1.5);l.add(L(2.5,.06,.08,Yt(),0,.36,0));for(let c=0;c<4;c++)l.add(L(.56,.06,.5,B("#2d4f6b",.6),-.93+c*.62,.43,0,{b:.025}),L(.56,.5,.06,B("#2d4f6b",.6),-.93+c*.62,.72,-.25,{b:.025}));for(let c of[-1,1])l.add(L(.06,.36,.5,Yt(),c*1,.18,0));i.add(l)}Yn(i,"GATES A  B  C",-3.6,2.95,-1.3,2,.4,"#f2c230","#17181b"),Yn(i,"EXIT",3.8,2.95,-1.3,1.1,.4,"#1f7a46","#ffffff");let r=Pt(1.25,0,-.25,-.4);r.add(L(.42,.62,.26,B("#c8372d",.45),0,.38,0,{b:.05}),L(.34,.02,.02,B("#222",.5),0,1.02,0));for(let a of[-1,1])r.add(Me(.008,.008,.34,Yt(),a*.15,.85,0,{n:8}),Me(.035,.035,.03,B("#222",.5),a*.15,.035,0,{r:[0,0,at/2],n:14}));i.add(r),Wi(i,4.15,-3.4,2.6),Zn(i,{stand:Qt(0,0,.3),lamp:Qt(0,3,.8),w:11})},hotel(i,e){let t=jt(i,{...e,w:9.4,h:3.5,back:-4,wall:"#d9c6a5",floor:"tile",win:null}),n=t.back,s=B("#c9a24a",.3,.85),r=Xe("plank",3,1,{color:"#7d5236"});i.add(L(3.8,1.08,.75,r,0,.54,n+1.35),L(4,.06,.9,Xe("marble",3,1,{rough:.2}),0,1.11,n+1.35),L(3.8,.04,.02,s,0,.25,n+1.735),L(4.2,2.7,.05,r,0,1.6,n+.05)),Yn(i,"GRAND HOTEL",0,2.55,n+.12,2.6,.42,"#3a2417","#f0d48a");for(let o=0;o<8;o++)for(let l=0;l<3;l++)i.add(L(.3,.2,.04,B("#5d3b25",.6),-1.4+o*.4,1.5+l*.25,n+.1),L(.03,.09,.02,s,-1.4+o*.4,1.5+l*.25,n+.13));i.add(te(new Ze(.055,18,10,0,7,0,at/2),s,.7,1.15,n+1.55),L(.36,.25,.03,B("#1b1d20",.4),-.7,1.3,n+1.3)),Za(i,e,-3.55,1.5,n+.05,1.7,2.4,"hill"),Za(i,e,3.55,1.5,n+.05,1.7,2.4,"hill"),lc(i,-3,-1.3,1.7,"#7b2f38",at/2-.3),lc(i,3,-1.3,1.7,"#7b2f38",-at/2+.3);for(let o of[-1,1])i.add(Me(.35,.35,.04,r,o*2.05,.42,-.8),Me(.03,.03,.4,s,o*2.05,.2,-.8,{n:10})),An(i,o*4,n+.9,1.8),i.add(Me(.03,.03,.7,s,o*1.5,3.1,-1.4,{n:8}),te(new Et(.2,.26,.3,28,1,!0),B("#f7e7c9",.9,0,{side:ut,emissive:"#ffb866",emissiveIntensity:1.1}),o*1.5,2.7,-1.4));i.add(L(2.4,.012,4.4,Ut("#7b2f38",7),0,.007,.9));let a=Pt(1.35,0,-.7,.5);a.add(L(.55,.42,.24,B("#8a5a38",.5),0,.22,0,{b:.03}),L(.5,.3,.2,B("#2b3c55",.5),0,.58,0,{b:.03})),i.add(a),Zn(i,{stand:Qt(0,0,.4),lamp:Qt(0,2.6,.7),w:9})},haunted(i,e){let t=jt(i,{...e,w:7,h:3,back:-3.1,wall:"#8d8a7c",floor:"wood",win:-1.6,curtain:"#5c5348"}),n=t.back,s=Xe("plank",2,1,{color:"#5a4636"});for(let h=0;h<4;h++)i.add(L(1.75,.16,.03,s,-1.6,1.1+h*.33,n+.15+h*.004,{r:[0,0,(h%2?1:-1)*(.05+.05*h)]}));let r=Hn(1024,512,(h,u,d)=>{h.clearRect(0,0,u,d),h.strokeStyle="rgba(38,32,26,.75)";for(let f=0;f<5;f++){let p=u*(.12+f*.2),x=0;h.lineWidth=5-f*.5,h.beginPath(),h.moveTo(p,x);for(let m=0;m<11;m++)p+=Math.sin(m*7.3+f*5)*34,x+=24+12*Math.abs(Math.sin(m*3+f)),h.lineTo(p,x),m%4===2&&(h.moveTo(p,x),h.lineTo(p+50*(f%2?1:-1),x+40),h.moveTo(p,x));h.stroke()}for(let f=0;f<7;f++){let p=h.createRadialGradient(u*(.08+f*.15),d*(.9-.3*(f%3)),4,u*(.08+f*.15),d*(.9-.3*(f%3)),120);p.addColorStop(0,"rgba(45,40,28,.5)"),p.addColorStop(1,"rgba(45,40,28,0)"),h.fillStyle=p,h.fillRect(0,0,u,d)}});i.add(te(new tt(6.9,2.9),new kt({map:r,transparent:!0,roughness:1}),0,1.48,n+.012,{c:!1}));let a=Hn(512,512,(h,u)=>{h.clearRect(0,0,u,u),h.strokeStyle="rgba(235,238,240,.7)",h.lineWidth=2;for(let d=0;d<8;d++){let f=d/7*at/2;h.beginPath(),h.moveTo(0,0),h.lineTo(Math.cos(f)*500,Math.sin(f)*500),h.stroke()}for(let d=1;d<9;d++){h.beginPath();for(let f=0;f<8;f++){let p=f/7*at/2,x=d*58;h.lineTo(Math.cos(p)*x,Math.sin(p)*x),f<7&&h.quadraticCurveTo(Math.cos(p+at/28)*x*.86,Math.sin(p+at/28)*x*.86,Math.cos(p+at/14)*x,Math.sin(p+at/14)*x)}h.stroke()}}),o=new Vt({map:a,transparent:!0,opacity:e.night?.25:.6,side:ut});i.add(te(new tt(1.1,1.1),o,-2.9,2.42,n+.05,{c:!1}));{let h=te(new tt(1.1,1.1),o,2.9,2.42,n+.05,{c:!1});h.scale.x=-1,i.add(h)}jh(i,1.9,n+.03,0,"#3e2f25"),_i(i,.35,1.75,n+.04,.7,.9,0),i.children[i.children.length-1].rotation.z=.16,lc(i,.2,n+.75,1.7,"#5d5148");let l=ii(i,2.45,-1.1,-.8,s);l.rotation.x=1.45,l.position.y=.22;let c=(h,u,d)=>i.add(Me(.03,.035,.16,B("#e9e2cf",.6),h,u+.08,d,{n:12}),te(new Ze(.018,10,8),Ci(4,2.4,.8),h,u+.19,d,{s:[1,1.9,1],c:!1}));i.add(L(.7,.5,.42,s,-2.7,.25,-1.4)),c(-2.8,.5,-1.4),c(-2.62,.5,-1.36),c(1.35,0,-1.6),Zn(i,{stand:Qt(0,0,.45),lamp:Qt(-2.7,1.2,-.6),w:7})},forest(i,e){pn.park(i,e);let t=[];for(let n=0;n<14;n++){let s=n%2?1:-1;t.push(oc(i,s*nt(2.9,9),-30+n*2.95,nt(5,8.5)))}for(let n=0;n<9;n++){let s=n%2?1:-1,r=Pt(s*nt(1.7,4),0,-28+n*4.6);r.add(te(new vs(nt(.18,.42),1),B("#7d8076",.95),0,.12,0,{s:[1.2,.7,1]})),i.add(r),t.push(r)}i.userData.loop=[...i.userData.loop||[],...t]},antarctica(i,e){yi(i,e,e.time);let t=Xe("sand",40,40,{color:e.night?"#dfe8ff":"#ffffff",rough:.8,bump:2.4});t.map=null,t.color.set("#eef4f8"),i.add(te(new Nn(90,48).rotateX(-at/2),t,0,0,0,{c:!1}));let n=B("#bfe0ee",.22,.05),s=B("#e8f4fa",.5);for(let o=0;o<9;o++){let l=-1.25+o*.31,c=nt(20,34),h=nt(4,9),u=Pt(Math.sin(l)*c,0,-Math.cos(l)*c,o);u.add(te(new hn(h*.75,h,6,3),o%2?n:s,0,h*.42,0,{s:[1.4,1,1]}),te(new hn(h*.45,h*.6,5),s,h*.7,h*.22,0)),i.add(u)}for(let o=0;o<12;o++)i.add(te(new Ze(nt(.5,1.3),18,10),B("#f4f9fc",.85),(o%2?1:-1)*nt(2.6,8),-.12,nt(-9,1),{s:[1.5,.35,1]}));let r=(o,l,c,h)=>{let u=Pt(o,0,l,h),d=B("#1d242c",.55),f=B("#f7f8f8",.7),p=B("#f0a02c",.5);u.add(te(new Ze(.2,22,16),d,0,.34,0,{s:[1,1.6,.92]}),te(new Ze(.175,22,16),f,0,.32,.045,{s:[.92,1.5,.9]}),te(new Ze(.125,20,14),d,0,.74,0),te(new hn(.028,.11,10),p,0,.73,.15,{r:[at/2,0,0]}));for(let x of[-1,1])u.add(te(new Ze(.09,14,10),d,x*.2,.38,0,{s:[.3,1.9,.8],r:[0,0,x*.22]}),L(.1,.03,.15,p,x*.08,.02,.05),te(new Ze(.016,8,6),B("#fff",.2),x*.05,.78,.105));u.scale.setScalar(c),i.add(u)};r(-1.9,-1.6,1,.4),r(-2.45,-2.2,.85,.7),r(2.2,-2.4,1,-.4),r(1.75,-3.3,.7,-.2),r(-3.4,-4.4,1,.3);let a=Pt(1.35,0,-1.4);a.add(Me(.018,.018,2.3,B("#c8372d",.5),0,1.15,0,{n:10}),L(.62,.36,.012,Ut("#e2572b",2),.32,2.08,0)),i.add(a),Zn(i,{out:1,span:0,pace:1,stand:Qt()})},campus(i,e){pn.park(i,e),i.add(te(new tt(26,3.2).rotateX(-at/2),Xe("pave",9,1.1),0,.016,-4.6,{c:!1}));let t=Pt(0,0,-15.5),n=Xe("brick",7,2.4),s=B("#f3efe6",.6),r=B("#33424f",.15,.3,Us(e));t.add(te(new vn(22,6.4,4),n,0,3.2,0),L(22.6,.35,4.6,s,0,6.5,0),L(5.6,.5,2.4,s,0,.25,2.9),L(5.8,.5,2.4,s,0,5.5,2.9));let a=new Mn;a.moveTo(-2.95,0),a.lineTo(2.95,0),a.lineTo(0,1.35),t.add(te(new dn(a,{depth:2.3,bevelEnabled:!1}),s,0,5.75,1.75));for(let l=0;l<4;l++)t.add(Me(.22,.26,4.8,s,-2.25+l*1.5,2.9,3.6,{n:26}));for(let l=0;l<2;l++)for(let c=0;c<10;c++){let h=(c<5?-1:1)*(3.9+c%5*1.5);t.add(L(.95,1.6,.1,s,h,1.75+l*2.7,2),L(.78,1.42,.12,r,h,1.75+l*2.7,2.01))}t.add(L(1.7,3,.12,B("#5b3a26",.5),0,2,2.02));let o=Pt(0,7.9,.6);o.add(L(2,2.4,2,n,0,0,0),L(2.3,.2,2.3,s,0,1.25,0),te(new hn(1.5,1.7,4),B("#48565c",.6),0,2.2,0,{r:[0,at/4,0]}),Me(.6,.6,.06,B("#fffbe9",.5,0,Us(e,"#fff0c0",1)),0,.1,1.03,{r:[at/2,0,0]}),L(.05,.45,.03,B("#222",.5),0,.28,1.08),L(.32,.05,.03,B("#222",.5),.14,.1,1.08)),t.add(o),i.add(t),Yn(i,"UNIVERSITY",0,5.55,-11.3,4.4,.4,"#f3efe6","#33424f");for(let l of[-1,1]){let c=Pt(l*1.7,0,-4.2);c.add(Me(.04,.06,2.9,B("#2b2f33",.5,.6),0,1.45,0,{n:12}),te(new Ze(.15,18,12),e.night||e.dusk?Ci(3.4,2.7,1.6):B("#f5f2e8",.3),0,3,0)),i.add(c)}i.userData.loop=[],Zn(i,{out:1,span:0,pace:1,stand:Qt()})},carnival(i,e){yi(i,e,e.time),E_(i,"sand",{color:"#cbb491"});let t=["#d8332a","#f2c230","#2b8fc0","#2f9d5a","#b0489a","#f08a2c"],n=Pt(-7.5,6.6,-33),s=B("#f4f2ee",.5,.2),r=5;for(let l of[-.45,.45]){n.add(te(new nn(r,.08,8,64),s,0,0,l),te(new nn(r*.5,.05,8,48),s,0,0,l));for(let c=0;c<12;c++)n.add(Me(.035,.035,r*2,s,0,0,l,{n:6,r:[0,0,c*at/12]}))}for(let l=0;l<12;l++){let c=l*at/6,h=Pt(Math.cos(c)*r,Math.sin(c)*r-.45,0);h.add(L(.95,.55,.9,B(t[l%6],.45),0,-.25,0,{b:.1}),Me(.62,.62,.05,B(t[(l+2)%6],.45),0,.62,0,{n:18}));for(let u of[-1,1])h.add(Me(.02,.02,.85,s,u*.38,.2,0,{n:6}));n.add(h)}for(let l of[-1,1])for(let c of[-.8,.8])n.add(Me(.12,.16,7,s,l*1.5,-3.1,c,{n:10,r:[0,0,l*.45]}));i.add(n);let a=[];for(let l=0;l<48;l++){let c=l*at/24;a.push([-7.5+Math.cos(c)*r,6.6+Math.sin(c)*r,-32.4],[-7.5+Math.cos(c)*r*.5,6.6+Math.sin(c)*r*.5,-32.4])}let o=(l,c,h,u)=>{let d=Pt(l,0,c),f=16;for(let p=0;p<f;p++){let x=p/f*at*2,m=B(p%2?"#f7f3ea":u,.8,0,{side:ut});d.add(te(new Et(.06,2.5,1.7,1,1,!0,x,at*2/f),m,0,3.15,0),te(new Et(2.4,2.4,2.3,1,1,!0,x,at*2/f),m,0,1.15,0))}d.add(Me(.03,.03,1,s,0,4.4,0,{n:8}),L(.5,.28,.02,B(u,.6),.27,4.7,0),L(1.3,1.9,.05,B("#3a2a22",.8),0,.95,2.39)),d.scale.setScalar(h),i.add(d)};o(5.2,-11.5,1.35,"#d8332a"),o(-8.4,-9,1,"#2b8fc0"),[["POPCORN","#d8332a",-2.9],["TICKETS","#2b8fc0",2.9]].forEach(([l,c,h],u)=>{let d=Pt(h,0,-4.4,u?-.28:.28);d.add(L(2,1.05,.9,B(c,.5),0,.52,0),L(2.1,.06,1.05,s,0,1.08,0));for(let f of[-1,1])d.add(Me(.03,.03,2.4,s,f*.95,1.2,.42,{n:8}),Me(.03,.03,2.4,s,f*.95,1.2,-.42,{n:8}));for(let f=0;f<8;f++)d.add(L(.27,.03,1.35,B(f%2?"#f7f3ea":c,.7),-.95+f*.271,2.5,.05,{r:[.16,0,0],b:.004}));Yn(d,l,0,2.12,.55,1.5,.3,"#fff3cf","#8c2b1d"),i.add(d)});for(let l=0;l<2;l++)for(let c=0;c<26;c++){let h=c/25;a.push([-5+10*h,3.55-.75*Math.sin(h*at)+l*.3,-3-l*3.4])}for(let l of[-5,5])i.add(Me(.04,.05,3.7,s,l,1.85,-3,{n:8}));T_(i,a,e);for(let l=0;l<7;l++)i.add(te(new Ze(.15,18,14),B(t[l%6],.25),1.75+Math.cos(l*2.4)*.2,2+.12*(l%4),-2.6+Math.sin(l*2.4)*.2,{s:[1,1.2,1]}),Me(.003,.003,1.4,B("#ddd",.6),1.75+Math.cos(l*2.4)*.1,1.25,-2.6,{n:4}));Zn(i,{out:1,span:0,pace:1,stand:Qt(),lights:1})},lighthouse(i,e){pn.beach(i,e);for(let c of[...i.children])c.isGroup&&i.remove(c);let t=B("#6d6a62",.95),n=te(new Ze(6.2,40,18),Xe("grass",8,8,{rough:.95}),-8,-4,-36,{s:[1.5,1,.9]});i.add(n);for(let c=0;c<16;c++)i.add(te(new vs(nt(.4,1),1),t,c<9?-15+c*1.7:3+(c-9)*1.3,nt(-.2,.2),c<9?-30.5:nt(-10,-8.5),{r:[c,c*2,0],s:[1.3,.75,1]}));let s=Pt(-8.2,1.9,-36),r=B("#f6f4ee",.6),a=B("#c8372d",.55),o=c=>1.25-.055*c;for(let c=0;c<6;c++)s.add(te(new Et(o(c*1.45+1.45),o(c*1.45),1.45,36),c%2?a:r,0,c*1.45+.72,0));s.add(Me(1.15,1.05,.18,B("#2a2d30",.5,.4),0,8.8,0),Me(.6,.6,1.1,new kt({color:"#ffe9a8",roughness:.2,...e.night||e.dusk?{emissive:"#ffd36b",emissiveIntensity:3.4}:{}}),0,9.4,0),te(new hn(.85,.8,30),a,0,10.35,0),te(new nn(1.08,.025,8,40).rotateX(at/2),B("#2a2d30",.5,.4),0,9.35,0));for(let c=0;c<14;c++)s.add(Me(.018,.018,.5,B("#2a2d30",.5,.4),Math.cos(c*.449)*1.08,9.1,Math.sin(c*.449)*1.08,{n:6}));if(s.add(L(.8,1.6,.1,B("#2f4b5c",.5),-.2,.8,1.24),L(.3,.5,.08,B("#33424f",.2,.3,Us(e)),0,4.2,1.06),L(.3,.5,.08,B("#33424f",.2,.3,Us(e)),0,6.6,.94)),e.night||e.dusk){let c=new Vt({color:"#ffe7ad",transparent:!0,opacity:e.night?.13:.07,side:ut,depthWrite:!1,blending:Pa});s.add(te(new hn(2.6,26,28,1,!0),c,-13.2,9.4,1,{r:[0,0,-at/2],c:!1,v:!1}))}let l=Pt(-4.6,1.2,-35);l.add(L(2.6,1.7,2.2,r,0,.85,0),te(new hn(2.1,1.1,4),a,0,2.2,0,{r:[0,at/4,0]}),L(.5,.6,.06,B("#33424f",.2,.3,Us(e)),-.5,1,1.12)),i.add(s,l),Zn(i,{out:1,span:0,pace:1,stand:Qt()})},cabin(i,e){pn.park(i,e);for(let l=0;l<16;l++){let c=l%2?1:-1;oc(i,c*nt(4.6,11),-19+l*1.25,nt(6,10))}for(let l=0;l<5;l++)oc(i,-6+l*3,-17-l%2*2,nt(8,11));let t=Pt(1.6,0,-7.6,-.12),n=Xe("bark",1,5,{color:"#d9a273",bump:2}),s=B("#4d3a30",.9);for(let l=0;l<9;l++){let c=.15+l*.27;t.add(Me(.14,.14,5.2,n,0,c,1.7,{r:[0,0,at/2],n:12}),Me(.14,.14,5.2,n,0,c,-1.7,{r:[0,0,at/2],n:12}));for(let h of[-1,1])t.add(Me(.14,.14,3.7,n,h*2.5,c+.13,0,{r:[at/2,0,0],n:12}))}let r=new Mn;r.moveTo(-1.8,0),r.lineTo(1.8,0),r.lineTo(0,1.5);for(let l of[-1,1])t.add(te(new dn(r,{depth:.12,bevelEnabled:!1}),Xe("plank",1,1,{color:"#a87a52"}),l*2.45,2.5,0,{r:[0,at/2,0]}));for(let l of[-1,1])t.add(L(6,.14,2.75,s,0,3.22,l*1.13,{r:[l*.69,0,0]}));t.add(L(1,1.95,.1,B("#5b3a26",.6),-.9,1,1.86),te(new Ze(.04,10,8),B("#c9a24a",.3,.8),-.55,1,1.94),L(1.2,1,.08,B("#efe4cf",.5),1.05,1.45,1.83),L(1.02,.84,.1,B("#38444a",.2,.2,Us(e,"#ffb24d",2.2)),1.05,1.45,1.85),L(.05,.9,.12,B("#efe4cf",.5),1.05,1.45,1.86),L(1.05,.05,.12,B("#efe4cf",.5),1.05,1.45,1.86),L(5.4,.14,1.7,Xe("plank",4,1,{color:"#a87a52"}),0,.07,2.65),L(.6,1.9,.6,Xe("brick",1,2),1.7,4,-.4));for(let l of[-2.5,2.5])t.add(Me(.08,.09,2.5,n,l,1.3,3.35,{n:10}));t.add(L(5.7,.09,1.95,s,0,2.62,2.75,{r:[.16,0,0]}));let a=te(new Ze(.09,14,10),e.night||e.dusk?Ci(4,2.6,1.1):B("#f5e8c8",.3),-.1,1.95,1.98);t.add(a),i.add(t);let o=Pt(-1.95,0,-2.6);for(let l=0;l<9;l++)o.add(te(new vs(.13,0),B("#77756c",.95),Math.cos(l*.7)*.45,.06,Math.sin(l*.7)*.45));for(let l=0;l<4;l++)o.add(Me(.045,.045,.7,n,0,.16,0,{n:8,r:[1.2,l*1.57,0]}));if(e.night||e.dusk)for(let l=0;l<5;l++)o.add(te(new hn(.13-.015*l,.5+.1*(l%2),9),Ci(4,1.5+.3*l,.35),Math.cos(l*1.3)*.1,.4,Math.sin(l*1.3)*.1,{c:!1}));i.add(o),i.userData.loop=[],Zn(i,{out:1,span:0,pace:1,stand:Qt(),lights:1})},lakehouse(i,e){yi(i,e,e.time);{let c=new fe;c.userData={},pn.park(c,e);for(let h of c.children)h.userData.follow&&h.material?.isMeshBasicMaterial&&i.add(h.clone())}kf(i,e,-.45,1);let t=Xe("plank",5,5,{color:"#c39a6b"}),n=B("#f3efe6",.55);i.add(L(9.5,.16,7.4,t,0,-.08,1.2));for(let c=0;c<8;c++)i.add(Me(.05,.05,.95,n,-4.4+c*1.257,.47,-2.4,{n:10}));i.add(L(8.9,.06,.1,n,0,.97,-2.4),L(8.9,.04,.05,n,0,.55,-2.4)),((c,h,u,d)=>{let f=Pt(c,-.35,h,d);f.add(te(new vn(5,2.6,3.4),Xe("plank",3,3,{color:"#8d6847"}),0,1.7,0));let p=new Mn;p.moveTo(-2.1,0),p.lineTo(2.1,0),p.lineTo(0,1.6),f.add(te(new dn(p,{depth:5.4,bevelEnabled:!1}),B("#3f4a50",.8),-2.7,2.95,0,{r:[0,at/2,0]}));for(let x=0;x<4;x++)f.add(L(.95,1.7,.08,n,-1.8+x*1.2,1.7,1.7),L(.8,1.54,.1,B("#3c5060",.12,.4,Us(e)),-1.8+x*1.2,1.7,1.72));f.add(L(6.4,.14,1.7,t,0,.32,2.4));for(let x=0;x<4;x++)f.add(Me(.09,.09,1.3,B("#5b4532",.8),-2.7+x*1.8,-.3,2.9,{n:8}));f.scale.setScalar(u),i.add(f)})(6.4,-14,1.15,-.35);let r=te(new Ze(9,36,14),Xe("grass",10,10,{rough:.95}),8.5,-8.05,-19,{s:[1.5,1,.8]});i.add(r);for(let c=0;c<7;c++){let h=oc(i,4.4+c*1.75,-19-c%2*1.6,nt(5,7.5));h.position.y=.25}let a=Pt(-2.8,0,-.9,.5);a.add(L(.62,.05,.6,t,0,.38,.05,{r:[.16,0,0]}),L(.62,.85,.05,t,0,.78,-.3,{r:[-.32,0,0]}));for(let c of[-1,1])a.add(L(.09,.04,.75,t,c*.36,.6,.02),L(.05,.6,.05,t,c*.36,.3,.32),L(.05,.6,.05,t,c*.36,.3,-.25));i.add(a);let o=Pt(2.9,0,-2);o.add(Me(.09,.09,.24,B("#2a2d30",.5,.5),0,.14,0,{n:12}),te(new Ze(.075,14,10),e.night||e.dusk?Ci(4,2.6,1.1):B("#f5e8c8",.3),0,.16,.045)),i.add(o);let l=Pt(-5,-.42,-8,.9);l.add(te(new Ze(1,24,10,0,at*2,at/2,at/2),B("#b0432f",.5,0,{side:ut}),0,.4,0,{s:[1.7,.45,.6]})),i.add(l),Zn(i,{out:1,span:0,pace:1,stand:Qt()})},boat(i,e){yi(i,e,e.time);{let d=new fe;d.userData={},pn.park(d,e);for(let f of d.children)f.userData.follow&&f.material?.isMeshBasicMaterial&&i.add(f.clone())}kf(i,e,-.75,1);let t=Xe("plank",3,5,{color:"#c9a06e"}),n=B("#f6f4ee",.4),s=B("#1f4f80",.45),r=7.6,a=new Mn;a.moveTo(-1.55,-2.6),a.lineTo(1.55,-2.6),a.lineTo(1.55,2),a.quadraticCurveTo(1.5,4,0,5.2),a.quadraticCurveTo(-1.5,4,-1.55,2),a.closePath();let o=new dn(a,{depth:.1,bevelEnabled:!1}).rotateX(-at/2);{let d=o.attributes.uv;for(let f=0;f<d.count;f++)d.setXY(f,d.getX(f)*.3,d.getY(f)*.3)}i.add(te(o,t,0,-.1,0));let l=new dn(a,{depth:.75,bevelEnabled:!1}).rotateX(-at/2);i.add(te(l,s,0,-.88,0,{s:[1.06,1,1.03]}),te(new dn(a,{depth:.12,bevelEnabled:!1}).rotateX(-at/2),n,0,-.2,0,{s:[1.09,1,1.045]}));let c=a.getSpacedPoints(26).filter(d=>d.y>-2.4);for(let d of c)i.add(Me(.018,.018,.7,Yt(),d.x*.96,.35,-d.y*.98,{n:8}));let h=new ts(a.getSpacedPoints(60).filter(d=>d.y>-2.45).map(d=>Qt(d.x*.96,.7,-d.y*.98)));i.add(te(new Ts(h,80,.022,8),Yt())),i.add(L(.5,.42,.46,n,-1.05,.21,-1.2,{b:.05}),L(.48,.08,.44,Ut("#d9734e",2),-1.05,.45,-1.2,{b:.03}));let u=te(new nn(.26,.07,12,32),B("#e2572b",.5),1.42,.38,-1.3,{r:[0,at/2,0]});i.add(u);for(let d=0;d<4;d++)i.add(te(new nn(.26,.073,12,8,.4),n,1.42,.38,-1.3,{r:[d*at/2,at/2,0]}));i.add(Me(.02,.02,2.2,n,0,1.1,-4.1,{n:10}),L(.55,.32,.012,Ut("#c8372d",2),.29,2,-4.1),te(new Ze(.07,12,8),e.night||e.dusk?Ci(4,2.8,1.3):B("#fff",.3),0,2.25,-4.1)),Zn(i,{out:1,span:0,pace:1,stand:Qt(0,0,.1)})}});var cc=class{constructor(){this.rules={A:["[A] =aa"," [ARE] =aa RR"," [AR]O=aa RR","[AR]#=E RR"," ^[AS]#=E SS","[A]WA=aa","[AW]=aa"," :[ANY]=E nn I","[A]^+#=E","#:[ALLY]=aa nn I"," [AL]#=aa nn","[AGAIN]=aa kk E nn","#:[AG]E=I kk","[A]^+:#=aa",":[A]^+ =E","[A]^%=E"," [ARR]=aa RR","[ARR]=aa RR"," :[AR] =aa RR","[AR] =E","[AR]=aa RR","[AIR]=E RR","[AI]=E","[AY]=E","[AU]=aa","#:[AL] =aa nn","#:[ALS] =aa nn SS","[ALK]=aa kk","[AL]^=aa nn"," :[ABLE]=E PP aa nn","[ABLE]=aa PP aa nn","[ANG]+=E nn kk","[A]=aa"],B:[" [BE]^#=PP I","[BEING]=PP I I nn"," [BOTH] =PP O TH"," [BUS]#=PP I SS","[BUIL]=PP I nn","[B]=PP"],C:[" [CH]^=kk","^E[CH]=kk","[CH]=CH"," S[CI]#=SS aa","[CI]A=SS","[CI]O=SS","[CI]EN=SS","[C]+=SS","[CK]=kk","[COM]%=kk aa PP","[C]=kk"],D:["#:[DED] =DD I DD",".E[D] =DD","#^:E[D] =DD"," [DE]^#=DD I"," [DO] =DD U"," [DOES]=DD aa SS"," [DOING]=DD U I nn"," [DOW]=DD aa","[DU]A=kk U","[D]=DD"],E:["#:[E] =","'^:[E] ="," :[E] =I","#[ED] =DD","#:[E]D =","[EV]ER=E FF","[E]^%=I","[ERI]#=I RR I","[ERI]=E RR I","#:[ER]#=E","[ER]#=E RR","[ER]=E"," [EVEN]=I FF E nn","#:[E]W=","@[EW]=U","[EW]=I U","[E]O=I","#:&[ES] =I SS","#:[E]S =","#:[ELY] =nn I","#:[EMENT]=PP E nn DD","[EFUL]=FF U nn","[EE]=I","[EARN]=E nn"," [EAR]^=E","[EAD]=E DD","#:[EA] =I aa","[EA]SU=E","[EA]=I","[EIGH]=E","[EI]=I"," [EYE]=aa","[EY]=I","[EU]=I U","[E]=E"],F:["[FUL]=FF U nn","[F]=FF"],G:["[GIV]=kk I FF"," [G]I^=kk","[GE]T=kk E","SU[GGES]=kk kk E SS","[GG]=kk"," B#[G]=kk","[G]+=kk","[GREAT]=kk RR E DD","#[GH]=","[G]=kk"],H:[" [HAV]=I aa FF"," [HERE]=I I RR"," [HOUR]=aa EE","[HOW]=I aa","[H]#=I","[H]="],I:[" [IN]=I nn"," [I] =aa","[IN]D=aa nn","[IER]=I E","#:R[IED] =I DD","[IED] =aa DD","[IEN]=I E nn","[IE]T=aa E"," :[I]%=aa","[I]%=I","[IE]=I","[I]^+:#=I","[IR]#=aa RR","[IZ]%=aa SS","[IS]%=aa SS","[I]D%=aa","+^[I]^+=I","[I]T%=aa","#^:[I]^+=I","[I]^+=aa","[IR]=E","[IGH]=aa","[ILD]=aa nn DD","[IGN] =aa nn","[IGN]^=aa nn","[IGN]%=aa nn","[IQUE]=I kk","[I]=I"],J:["[J]=kk"],K:[" [K]N=","[K]=kk"],L:["[LO]C#=nn O","L[L]=","#^:[L]%=aa nn","[LEAD]=nn I DD","[L]=nn"],M:["[MOV]=PP U FF","[M]=PP"],N:["E[NG]+=nn kk","[NG]R=nn kk","[NG]#=nn kk","[NGL]%=nn kk aa nn","[NG]=nn","[NK]=nn kk"," [NOW] =nn aa","[N]=nn"],O:["[OF] =aa FF","[OROUGH]=E O","#:[OR] =E","#:[ORS] =E SS","[OR]=aa RR"," [ONE]=FF aa nn","[OW]=O"," [OVER]=O FF E","[OV]=aa FF","[O]^%=O","[O]^EN=O","[O]^I#=O","[OL]D=O nn","[OUGHT]=aa DD","[OUGH]=aa FF"," [OU]=aa","H[OU]S#=aa","[OUS]=aa SS","[OUR]=aa RR","[OULD]=U DD","^[OU]^L=aa","[OUP]=U OO","[OU]=aa","[OY]=O","[OING]=O I nn","[OI]=O","[OOR]=aa RR","[OOK]=U kk","[OOD]=U DD","[OO]=U","[O]E=O","[O] =O","[OA]=O"," [ONLY]=O nn nn I"," [ONCE]=FF aa nn SS","[ON'T]=O nn DD","C[O]N=aa","[O]NG=aa"," ^:[O]N=aa","I[ON]=aa nn","#:[ON] =aa nn","#^[ON]=aa nn","[O]ST =O","[OF]^=aa FF","[OTHER]=aa TH E","[OSS] =aa SS","#^:[OM]=aa PP","[O]=aa"],P:["[PH]=FF","[PEOP]=PP I PP","[POW]=PP aa","[PUT] =PP U DD","[P]=PP"],Q:["[QUAR]=kk FF aa RR","[QU]=kk FF","[Q]=kk"],R:[" [RE]^#=RR I","[R]=RR"],S:["[SH]=SS","#[SION]=SS aa nn","[SOME]=SS aa PP","#[SUR]#=SS E","[SUR]#=SS E","#[SU]#=SS U","#[SSU]#=SS U","#[SED] =SS DD","#[S]#=SS","[SAID]=SS E DD","^[SION]=SS aa nn","[S]S=",".[S] =SS","#:.E[S] =SS","#^:##[S] =SS","#^:#[S] =SS","U[S] =SS"," :#[S] =SS"," [SCH]=SS kk","[S]C+=","#[SM]=SS PP","#[SN]'=SS aa nn","[S]=SS"],T:[" [THE] =TH aa","[TO] =DD U","[THAT] =TH aa DD"," [THIS] =TH I SS"," [THEY]=TH E"," [THERE]=TH E RR","[THER]=TH E","[THEIR]=TH E RR"," [THAN] =TH aa nn"," [THEM] =TH E PP","[THESE] =TH I SS"," [THEN]=TH E nn","[THROUGH]=TH RR U","[THOSE]=TH O SS","[THOUGH] =TH O"," [THUS]=TH aa SS","[TH]=TH","#:[TED] =DD I DD","S[TI]#N=CH","[TI]O=SS","[TI]A=SS","[TIEN]=SS aa nn","[TUR]#=CH E","[TU]A=CH U"," [TWO]=DD U","[T]=DD"],U:[" [UN]I=I U nn"," [UN]=aa nn"," [UPON]=aa PP aa nn","@[UR]#=U RR","[UR]#=I U RR","[UR]=E","[U]^ =aa","[U]^^=aa","[UY]=aa"," G[U]#=","G[U]%=","G[U]#=FF","#N[U]=I U","@[U]=I","[U]=I U"],V:["[VIEW]=FF I U","[V]=FF"],W:[" [WERE]=FF E","[WA]S=FF aa","[WA]T=FF aa","[WHERE]=FF E RR","[WHAT]=FF aa DD","[WHOL]=I O nn","[WHO]=I U","[WH]=FF","[WAR]=FF aa RR","[WOR]^=FF E","[WR]=RR","[W]=FF"],X:[" [X]=SS","[X]=kk SS"],Y:["[YOUNG]=I aa nn"," [YOU]=I U"," [YES]=I E SS"," [Y]=I","#^:[Y] =I","#^:[Y]I=I"," :[Y] =aa"," :[Y]#=aa"," :[Y]^+:#=I"," :[Y]^#=I","[Y]=I"],Z:["[Z]=SS"]};let e={"#":"[AEIOUY]+",".":"[BDVGJLMNRWZ]","%":"(?:ER|E|ES|ED|ING|ELY)","&":"(?:[SCGZXJ]|CH|SH)","@":"(?:[TSRDLZNJ]|TH|CH|SH)","^":"[BCDFGHJKLMNPQRSTVWXZ]","+":"[EIY]",":":"[BCDFGHJKLMNPQRSTVWXZ]*"," ":"\\b"};Object.keys(this.rules).forEach(t=>{this.rules[t]=this.rules[t].map(n=>{let s=n.indexOf("["),r=n.indexOf("]"),a=n.indexOf("="),o=n.substring(0,s),l=n.substring(s+1,r),c=n.substring(r+1,a),h=n.substring(a+1),u={regex:"",move:0,visemes:[]},d="";d+=[...o].map(p=>e[p]||p).join("");let f=[...l];return f[0]=f[0].toLowerCase(),d+=f.join(""),u.move=f.length,d+=[...c].map(p=>e[p]||p).join(""),u.regex=new RegExp(d),h.length&&h.split(" ").forEach(p=>{u.visemes.push(p)}),u})}),this.visemeDurations={aa:.95,E:.9,I:.92,O:.96,U:.95,PP:1.08,SS:1.23,TH:1,DD:1.05,FF:1,kk:1.21,nn:.88,RR:.88,DD:1.05,sil:1},this.specialDurations={" ":1,",":3,"-":.5,"'":.5},this.digits=["oh","one","two","three","four","five","six","seven","eight","nine"],this.ones=["","one","two","three","four","five","six","seven","eight","nine"],this.tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"],this.teens=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],this.decades={20:"twenties",30:"thirties",40:"forties",50:"fifties",60:"sixties",70:"seventies",80:"eighties",90:"nineties"},this.ordinals={1:"first",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"eighth",9:"ninth",10:"tenth",11:"eleventh",12:"twelfth",13:"thirteenth",14:"fourteenth",15:"fifteenth",16:"sixteenth",17:"seventeeth",18:"eighteenth",19:"nineteenth",20:"twentieth",30:"thirtieth",40:"fortieth",50:"fiftieth",60:"sixtieth",70:"seventieth",80:"eightieth",90:"ninetieth"},this.symbols={"%":"percent","\u20AC":"euros","&":"and","+":"plus",$:"dollars"},this.symbolsReg=/[%€&\+\$]/g}convert_digit_by_digit(e){e=String(e).split("");let t="";for(let n=0;n<e.length;n++)t+=this.digits[e[n]]+" ";return t=t.substring(0,t.length-1),t}convert_sets_of_two(e){let t=String(e).substring(0,2),n=String(e).substring(2,4),s=this.convert_tens(t);return s+=" "+this.convert_tens(n),s}convert_millions(e){return e>=1e6?this.convert_millions(Math.floor(e/1e6))+" million "+this.convert_thousands(e%1e6):this.convert_thousands(e)}convert_thousands(e){return e>=1e3?this.convert_hundreds(Math.floor(e/1e3))+" thousand "+this.convert_hundreds(e%1e3):this.convert_hundreds(e)}convert_hundreds(e){return e>99?this.ones[Math.floor(e/100)]+" hundred "+this.convert_tens(e%100):this.convert_tens(e)}convert_tens(e){return e<10?(Number(e)!=0&&e.toString().startsWith("0")?"oh ":"")+this.ones[Number(e)]:e>=10&&e<20?this.teens[e-10]:(this.tens[Math.floor(e/10)]+" "+this.ones[e%10]).trim()}convertNumberToWords(e,t=!1){let n=parseFloat(e);if(e=="0")return"zero";if(e<0)return" minus "+this.convertNumberToWords(Math.abs(e).toString(),t).trim();if(n&&!Number.isInteger(n)){let s=n.toString().split(".");return this.convertNumberToWords(s[0],t).trim()+" point "+this.convert_digit_by_digit(s[1]).trim()}else return e.toString().startsWith("0")?this.convert_digit_by_digit(e).trim():!t&&(e<1e3&&e>99&&e%100!==0||e>1e4&&e<1e6)?this.convert_digit_by_digit(e).trim():!t&&(e>1e3&&e<2e3||e>2009&&e<3e3)?e%100!=0?this.convert_sets_of_two(e).trim():this.convert_tens(e.toString().substring(0,2)).trim()+" hundred":this.convert_millions(e).trim()}convertDecade(e){let t=parseInt(e),n=!isNaN(t)&&e.length===2,s=!isNaN(t)&&e.length>2&&t>0&&t<=3e3,r=s&&t%1e3===0?Math.floor(t/1e3):null,a=s&&!r?Math.floor(t/100):null,o=n||s?Math.floor(t%100/10)*10:null,l=[];return r?l.push(this.convertNumberToWords(r).trim(),"thousands"):(a&&l.push(this.convertNumberToWords(a).trim()),o?l.push(this.decades[o]||this.convertNumberToWords(o).trim()+"s"):a?l.push("hundreds"):l.push(e)),l.join(" ")}convertOrdinal(e){if(this.ordinals.hasOwnProperty(e))return this.ordinals[e];let t=Math.floor(e/100),n=Math.floor(e%100/10)*10,s=e%10,r=[];return t&&(r.push(this.convertNumberToWords(t).trim()),n||s?r.push("hundred"):r.push("hundredth")),n&&(s?r.push(this.convertNumberToWords(n).trim()):r.push(this.ordinals[n])),s&&r.push(this.ordinals[s]),r.join(" ")}preProcessText(e){let t=e.replace('/[#_*":;]/g',"");return t=t.replace(this.symbolsReg,n=>" "+this.symbols[n]+" "),/\d/.test(t)&&(t=t.replace(/\b(\d{2,4})[''']?\s?[sS](?=\s|[.,!?;:]|$)/g,(n,s)=>{let r=this.convertDecade(s);return r===s?n:r}),t=t.replace(/\b(\d+)\s*(st|nd|rd|th)(?=\s|[.,!?;:]|$)/gi,(n,s)=>this.convertOrdinal(Number(s))),t=t.replace(/\b(\w*?)(\d+)([A-Za-z]+)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s}${o} ${a}`}).replace(/\b([A-Za-z]+)(\d+)(\w*?)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s} ${o}${a}`}),t=t.replace(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g,(n,s)=>{let r=n,a=!1;return/,/.test(r)&&(r=r.replace(/,/g,""),a=!0),s&&(a=!0),this.convertNumberToWords(r,a)})),t=t.replace(/(\D)\1\1+/g,"$1$1").replaceAll("  "," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC").trim(),t}wordsToVisemes(e){let t={words:e.toUpperCase(),visemes:[],times:[],durations:[],i:0},n=0,s=[...t.words];for(;t.i<s.length;){let r=s[t.i],a=this.rules[r];if(a)for(let o=0;o<a.length;o++){let l=a[o];if((t.words.substring(0,t.i)+r.toLowerCase()+t.words.substring(t.i+1)).match(l.regex)){l.visemes.forEach(u=>{if(t.visemes.length&&t.visemes[t.visemes.length-1]===u){let d=.7*(this.visemeDurations[u]||1);t.durations[t.durations.length-1]+=d,n+=d}else{let d=this.visemeDurations[u]||1;t.visemes.push(u),t.times.push(n),t.durations.push(d),n+=d}}),t.i+=l.move;break}}else t.i++,n+=this.specialDurations[r]||0}return t}};var uc=["Hips","LowerBack","Spine","Spine1","Neck","Neck1","Head",...["L","R"].flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase"].map(e=>i+e))],Jn=Object.fromEntries(uc.map((i,e)=>[i,e])),Fn=()=>new cn,en=(i=0,e=0,t=0)=>new U(i,e,t),A_=i=>{let e=i.endsWith(".L")?"L":i.endsWith(".R")?"R":"",t=e?i.slice(0,-2):i;return{root:"Hips",spine05:"LowerBack",spine04:"LowerBack",spine03:"Spine",spine02:"Spine1",spine01:"Spine1",neck01:"Neck",neck02:"Neck1",head:"Head",clav:e+"Shoulder",uparm:e+"Arm",lowerarm01:e+"ForeArm",lowerarm02:e+"ForeArm",hand:e+"Hand",thigh:e+"UpLeg",shin:e+"Leg",foot:e+"Foot",toe:e+"ToeBase"}[t]},hc=class{constructor(e,t,n){this.n=e,this.q=t,this.p=n,this.len=(e-1)/30}at(e,t,n){let s=n?(e%this.len+this.len)%this.len*30:Math.min(Math.max(e,0),this.len)*30,r=Math.min(this.n-2,Math.floor(s)),a=s-r,o=uc.length,l=this.q;for(let h=0;h<o;h++){let u=(r*o+h)*4,d=u+o*4,f=l[u]*l[d]+l[u+1]*l[d+1]+l[u+2]*l[d+2]+l[u+3]*l[d+3],p=f<0?-1:1,x=l[u]+(p*l[d]-l[u])*a,m=l[u+1]+(p*l[d+1]-l[u+1])*a,g=l[u+2]+(p*l[d+2]-l[u+2])*a,v=l[u+3]+(p*l[d+3]-l[u+3])*a,y=1/Math.hypot(x,m,g,v);t.q[h].set(x*y,m*y,g*y,v*y)}let c=r*3;return t.p.set(this.p[c]+(this.p[c+3]-this.p[c])*a,this.p[c+1]+(this.p[c+4]-this.p[c+1])*a,this.p[c+2]+(this.p[c+5]-this.p[c+2])*a),t}},Pr=()=>({q:uc.map(Fn),p:en(0,1,0)}),fc=(i,e,t,n=i)=>{for(let s=0;s<uc.length;s++)n.q[s].copy(i.q[s]).slerp(e.q[s],t);return n.p.copy(i.p).lerp(e.p,t),n},Qh=i=>new Le(i),dc=class{constructor(e,t,n,s={}){let r=new DataView(e).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,r))),o=4+r;this.h=a,this.rig=t,this.J=a.J.map(c=>en(...c)),this.B=t.bones,this.ix=Object.fromEntries(t.bones.map((c,h)=>[c,h])),this.par=t.par,this.H=a.H,this.hip=this.J[this.ix["thigh.L"]].y,this.bones=this.B.map((c,h)=>{let u=new fr;return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.name=c,u}),this.sk=new ua(this.bones,this.J.map(c=>new lt().makeTranslation(-c.x,-c.y,-c.z))),this.map=this.B.map(c=>{let h=A_(c);return h==null?-1:Jn[h]}),this.C=this.B.map((c,h)=>{let u=c.endsWith(".L")?1:-1,d=c.slice(0,-2),f=(g,v)=>this.J[this.ix[v]].clone().sub(this.J[this.ix[g]]).normalize(),p=c.slice(-2),x=null,m=null;return d==="uparm"?(x=f(c,"lowerarm01"+p),m=en(u,0,0)):/^(lowerarm|hand)/.test(d)?(x=f("lowerarm01"+p,"hand"+p),m=en(u,0,0)):d==="thigh"?(x=f(c,"shin"+p),m=en(0,-1,0)):d==="shin"&&(x=f(c,"foot"+p),m=en(0,-1,0)),x?Fn().setFromUnitVectors(x,m):Fn()}),this.wr=this.B.map(Fn),this.wp=this.B.map(()=>en()),this.group=new fe,this.m={},this.mats={};let l=t.morph;for(let c of a.parts){let h=new Zt,u=c.nv,d=new Uint16Array(e,o+c.p,u*3),f=new Float32Array(u*3);for(let _=0;_<u*3;_++)f[_]=c.lo[_%3]+d[_]/65535*c.ex;h.setAttribute("position",new tn(f,3));let p=new Int8Array(e,o+c.n,u*4),x=new Int8Array(u*3);for(let _=0;_<u;_++)x[_*3]=p[_*4],x[_*3+1]=p[_*4+1],x[_*3+2]=p[_*4+2];h.setAttribute("normal",new tn(x,3,!0));let m=new Int16Array(e,o+c.uv,u*2),g=new Float32Array(u*2);for(let _=0;_<u*2;_++)g[_]=m[_]/16384;h.setAttribute("uv",new tn(g,2)),h.setIndex(new tn(new Uint16Array(e,o+c.i,c.ni),1)),h.setAttribute("skinIndex",new tn(new Uint8Array(e,o+c.bi,u*4),4)),h.setAttribute("skinWeight",new tn(new Uint8Array(e,o+c.bw,u*4),4,!0)),c.m.some(Boolean)&&(h.morphTargetsRelative=!0,h.morphAttributes.position=c.m.map(_=>{let w=new Float32Array(u*3);if(_){let S=new Uint16Array(e,o+_[1],_[0]),M=new Int16Array(e,o+_[2],_[0]*3);for(let b=0;b<_[0];b++)for(let I=0;I<3;I++)w[S[b]*3+I]=M[b*3+I]/32767*.04}return new tn(w,3)}));let v=this.mat(c,n,s),y=new da(h,v);y.bindMode="detached",y.bind(this.sk,new lt),y.frustumCulled=!1,y.castShadow=!/eye|teeth|lash/.test(c.mat.k),y.receiveShadow=!0,y.name=c.name,c.mat.k==="hair"&&(y.renderOrder=2),c.mat.k==="lash"&&(y.renderOrder=3),this.group.add(y),(this.meshes??=[]).push(y)}this.sway={value:en()},this.face=new Float32Array(l.length),this.fi=Object.fromEntries(l.map((c,h)=>[c,h])),this.grip={L:.25,R:.25},this.gy=null,this.sv=en(),this.sp=en()}mat(e,t,n){let s=e.mat.k,r=t(e.mat.map,!0),a=e.mat.nrm&&t(e.mat.nrm,!1),o;s==="skin"?o=new xi({map:r,roughness:.52,sheen:n.dark?.06:.3,sheenRoughness:.5,sheenColor:Qh("#ff8a66"),specularIntensity:.55}):s==="eye"?o=new xi({map:r,roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!0,alphaTest:.05}):s==="hair"?o=new xi({map:r,roughness:.46,sheen:.5,sheenColor:Qh("#8a6a50"),side:ut,alphaTest:.32,alphaToCoverage:!0}):s==="lash"?o=new kt({map:r,roughness:.8,transparent:!0,depthWrite:!1,side:ut,polygonOffset:!0,polygonOffsetFactor:-1}):s==="teeth"?o=new kt({map:r,roughness:.25}):o=new kt({map:r,normalMap:a||null,normalScale:new ce(1.1,1.1),roughness:s==="shoe"?.55:.86,side:ut,alphaTest:e.mat.a?.4:0});let l=s==="hair"?n.hair:s==="skin"?n.skin:s==="cloth"?n.cloth:null;return this.mats[s]=o,o.onBeforeCompile=c=>{if(c.uniforms.uSway=this.sway,(s==="hair"||s==="cloth")&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSway;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{float d=${s==="hair"?`smoothstep(${(this.J[this.ix.head].y+.1).toFixed(3)},${(this.J[this.ix.head].y-.25).toFixed(3)},position.y)`:`smoothstep(${(this.hip*1.02).toFixed(3)},${(this.hip*.5).toFixed(3)},position.y)*.35`};transformed+=uSway*d*(.8+.4*sin(position.x*40.+position.z*30.));}`)),l){let h=Qh(l);c.uniforms.uTint={value:h},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint;`).replace("#include <map_fragment>",s==="skin"?`#include <map_fragment>
diffuseColor.rgb*=uTint;float lu=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*vec3(2.5,1.62,1.12),smoothstep(.22,.05,lu)*.85);`:s==="hair"?`#include <map_fragment>
diffuseColor.rgb=uTint*(.35+1.5*dot(diffuseColor.rgb,vec3(.33)));`:`#include <map_fragment>
{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));float s=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));if(vMapUv.y>-9.)diffuseColor.rgb=mix(diffuseColor.rgb,uTint*(.25+1.6*l),clamp(s*5.+.2,0.,1.)*TOPM);}`.replace("TOPM","max(step(uHip,vRest),max(step(.59,vMapUv.y),step(.755,vMapUv.x)))"))}s==="cloth"&&l&&(c.uniforms.uHip={value:n.dress?0:this.hip*1.12},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vRest;uniform float uHip;`)),s==="skin"&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`{/* light that travels a little way under the skin */float nl=dot(normal,normalize(vViewPosition));outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.018)*(1.-nl)*(reflectedLight.directDiffuse.r+.25)*smoothstep(.02,.3,diffuseColor.g);}
#include <opaque_fragment>`))},o.customProgramCacheKey=()=>s+(l?1:0)+(n.dress?1:0)+this.hip.toFixed(2),o}pose(e,t,n,s={}){let r=this._r??=Fn(),a=this.wr,o=this.wp,l=this.ix,c=e.p;r.setFromAxisAngle(en(0,1,0),n);let h=this._t??=en(),u=this.J[l["thigh.L"]].y*1.02;for(let d=0;d<this.B.length;d++){let f=this.map[d],p=this.B[d],x=this.par[d];if(f>=0)a[d].copy(e.q[f]),p==="spine04"&&a[d].slerp(e.q[Jn.Spine],.5),p==="spine02"&&a[d].copy(e.q[Jn.Spine]).slerp(e.q[Jn.Spine1],.6),(p==="lowerarm02.L"||p==="lowerarm02.R")&&this.twist(d,e,p.slice(-1)),a[d].premultiply(r).multiply(this.C[d]);else if(p.startsWith("finger")){let m=p.slice(-1),g=+p[6],v=+p[8],y=s.grip?.[m]??this.grip[m],_=g===1?v===1?y*.5:y*.7:y*(v===1?1.15:v===2?1.45:1)+(g-2)*.05*(1-y),w=g===1?en(.35,m==="L"?-.9:.9,m==="L"?.3:-.3):en(0,0,m==="L"?-1:1),S=this.fax??={};S[m]??=this.palm(m);let M=g===1?S[m].th:S[m].ax;a[d].copy(a[x]).multiply(Fn().setFromAxisAngle(M,_))}else a[d].copy(a[x]);x<0?(h.set(c.x*this.hip*(s.stay?0:1),c.y*this.hip,c.z*this.hip*(s.stay?0:1)).applyQuaternion(r),o[d].copy(t).add(h),o[d].y+=(this.J[d].y-this.J[l["thigh.L"]].y)*1):o[d].copy(this.J[d]).sub(this.J[x]).applyQuaternion(a[x]).add(o[x])}return this}palm(e){let t=u=>this.J[this.ix[u+"."+e]],n=t("finger2-1").clone().sub(t("hand")),s=t("finger5-1").clone().sub(t("finger2-1")).normalize(),r=t("finger3-2").clone().sub(t("finger3-1")).normalize();s.addScaledVector(r,-s.dot(r)).normalize();let a=e==="L"?1:-1,o=s.clone().multiplyScalar(1),l=r.clone().cross(s),c=l.y<0,h=t("finger1-2").clone().sub(t("finger1-1")).normalize();return{ax:o.multiplyScalar(c===(e==="L")?1:-1).multiplyScalar(1),th:r.clone().multiplyScalar(e==="L"?-1:1),f:r,n:l}}fingers(){for(let e=0;e<this.B.length;e++){let t=this.B[e];if(!t.startsWith("finger"))continue;let n=this.par[e],s=t.slice(-1),r=+t[6],a=+t[8],o=this.grip[s],l=r===1?a===1?o*.5:o*.7:o*(a===1?1.15:a===2?1.45:1)+(r-2)*.05*(1-o),c=(this.fax??={})[s]??=this.palm(s);this.wr[e].copy(this.wr[n]).multiply(Fn().setFromAxisAngle(r===1?c.th:c.ax,l)),this.wp[e].copy(this.J[e]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}twist(e,t,n){let s=t.q[Jn[n+"ForeArm"]],r=t.q[Jn[n+"Hand"]],a=this._d??=Fn();a.copy(s).invert().multiply(r);let o=a.x,l=a.w,c=Math.hypot(o,l)||1;a.set(o/c,0,0,l/c);let h=Fn();h.slerp(a,.6),this.wr[e].copy(s).multiply(h)}re(e){for(let t=e+1;t<this.B.length;t++){let n=this.par[t],s=n;for(;s>e;)s=this.par[s];s===e&&this.wp[t].copy(this.J[t]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}turn(e,t){for(let n=e;n<this.B.length;n++){let s=n;for(;s>e;)s=this.par[s];s===e&&this.wr[n].premultiply(t)}this.re(e)}ik(e,t,n,s,r=1,a=null){let o=this.ix[e],l=this.ix[t],c=this.ix[n],h=this.wp[o],u=this.wp[l],d=this.wp[c],f=d.clone().lerp(s,r),p=u.distanceTo(h),x=d.distanceTo(u),m=f.clone().sub(h),g=m.length(),v=(p+x)*.995;g>v&&(m.multiplyScalar(v/g),g=v,f.copy(h).add(m));let y=d.clone().sub(h),_=Fn().setFromUnitVectors(y.clone().normalize(),m.clone().normalize());this.turn(o,_);let w=m.clone().normalize(),S=a?a.clone().sub(h):this.wp[l].clone().sub(h);S.addScaledVector(w,-S.dot(w)),S.lengthSq()<1e-8&&S.set(0,-1,0).addScaledVector(w,w.y),S.normalize();let M=(p*p-x*x+g*g)/(2*g),b=Math.sqrt(Math.max(0,p*p-M*M)),I=h.clone().addScaledVector(w,M).addScaledVector(S,b);this.turn(o,Fn().setFromUnitVectors(this.wp[l].clone().sub(h).normalize(),I.sub(h).normalize())),this.turn(l,Fn().setFromUnitVectors(this.wp[c].clone().sub(this.wp[l]).normalize(),f.sub(this.wp[l]).normalize()))}hand(e,t,n=1,s){this.ik("uparm."+e,"lowerarm01."+e,"hand."+e,t,n,s)}grab(e,t,n=1,s){let r=en(),a=this.ix["hand."+e];for(let o=0;o<3&&(this.hold(e,r),this.hand(e,this.wp[a].clone().add(t).sub(r),o?1:n,s),!(n<1));o++);}hold(e,t=en()){let n=this.wp[this.ix["finger3-1."+e]],s=this.wp[this.ix["hand."+e]],r=(this.fax??={})[e]??=this.palm(e);return t.copy(s).lerp(n,.82).add(r.n.clone().multiplyScalar(e==="L"?-.022:.022).multiplyScalar((r.n.y<0==(e==="L"),1)).applyQuaternion(this.wr[this.ix["hand."+e]]))}feet(e=0,t=1/30,n){let s=this.J,r=a=>{let o=this.ix["foot."+a],l=this.ix["toe."+a],c=en(s[o].x,0,s[o].z-.05).sub(s[o]).applyQuaternion(this.wr[o]).add(this.wp[o]).y,h=en(s[l].x,0,s[l].z+.06).sub(s[l]).applyQuaternion(this.wr[l]).add(this.wp[l]).y;return Math.min(c,h)};return Math.min(r("L"),r("R"))-e}lift(e){for(let t of this.wp)t.y+=e}commit(e){this.fingers();let t=this._m??=new lt,n=en(1,1,1);for(let r=0;r<this.B.length;r++)this.bones[r].matrixWorld.compose(this.wp[r],this.wr[r],n);let s=this.wp[this.ix.head];if(e>0&&this.hp){let r=s.clone().sub(this.hp).divideScalar(e);r.y*=.4;let a=r.multiplyScalar(-.035).clampLength(0,.07).add(this.wind||en());this.sv.add(a.sub(this.sway.value).multiplyScalar(Math.min(1,e*60)*.09)).multiplyScalar(Math.pow(.86,e*30)),this.sway.value.add(this.sv.clone().multiplyScalar(Math.min(1,e*30)))}(this.hp??=en()).copy(s);for(let r of this.meshes)if(r.morphTargetInfluences)for(let a=0;a<this.face.length;a++)r.morphTargetInfluences[a]=this.face[a]}look(e,t=.7){let n=this.ix.head,s=this.wp[n],r=en(0,0,1).applyQuaternion(this.wr[n]),a=e.clone().sub(s).normalize(),o=Fn().setFromUnitVectors(r,a),l=2*Math.acos(Math.min(1,Math.abs(o.w))),c=Math.min(1,.8/Math.max(l,.001));this.turn(n,Fn().slerp(o,t*c));for(let h of["eye.L","eye.R"]){let u=this.ix[h],d=en(0,0,1).applyQuaternion(this.wr[u]),f=e.clone().sub(this.wp[u]).normalize(),p=Fn().setFromUnitVectors(d,f),x=2*Math.acos(Math.min(1,Math.abs(p.w)));this.turn(u,Fn().slerp(p,Math.min(1,.42/Math.max(x,.001))))}}};var A=(i=0,e=0,t=0)=>new U(i,e,t),Ft=(i,e,t,n)=>new cn().setFromAxisAngle(A(i,e,t),n),Re=Math.PI,si=(i,e=0,t=1)=>i<e?e:i>t?t:i,ge=(i,e=0,t=1)=>(i=si((i-e)/(t-e)),i*i*(3-2*i)),zt=(i,e,t)=>i+(e-i)*t,Ue=i=>{let e=Math.sin(i*127.1)*43758.5453;return e-Math.floor(e)},{M:Ve,box:it,cyl:ft,lathe:Bs,mt:he,surf:Dt,steel:On,glass:rd,text:Nr}=$h,Rn,Kf,ad,os={};var Ka,R_="";var od=class{constructor(){let e="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",t=new Zt;t.setAttribute("position",new tn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new on(t),this.m.frustumCulled=!1,this.s=new _s,this.s.add(this.m),this.c=new Es(-1,1,1,-1,0,1);let n=(r,a)=>new Vn({uniforms:a,vertexShader:e,fragmentShader:"varying vec2 u;"+r,depthTest:!1,depthWrite:!1}),s=r=>({value:r});this.ao=n("uniform sampler2D d;uniform vec2 px,nf;uniform float asp,tf;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}vec3 Pp(vec2 p){float z=Z(p);return vec3((p*2.-1.)*vec2(asp,1.)*tf*z,-z);}void main(){vec3 p=Pp(u);if(-p.z>nf.y*.5){gl_FragColor=vec4(1.);return;}vec3 r=Pp(u+vec2(px.x,0.))-p,l=p-Pp(u-vec2(px.x,0.)),t=Pp(u+vec2(0.,px.y))-p,b=p-Pp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float an=a+float(i)*2.39996;float R=(i<7?.09:.38)*sqrt(f);vec2 q=u+vec2(cos(an),sin(an)*asp)*R/(tf*asp*2.*-p.z);vec3 w=Pp(q)-p;float L=length(w);o+=max(0.,dot(n,w/(L+1e-4))-.12)*smoothstep(.55,.0,L);}float k=clamp(1.-o/14.*1.7,0.,1.);gl_FragColor=vec4(k,-p.z*.02,0.,1.);}",{d:s(null),px:s(new ce),nf:s(new ce),asp:s(1),tf:s(1)}),this.bl=n("uniform sampler2D m;uniform vec2 px;void main(){vec4 c=texture2D(m,u);float s=0.,w=0.;for(int i=-3;i<4;i++){vec4 q=texture2D(m,u+px*float(i));float k=exp(-float(i*i)*.16)*step(abs(q.y-c.y),.012+c.y*.05);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-3),c.y,0.,1.);}",{m:s(null),px:s(new ce)}),this.dn=n("uniform sampler2D m;uniform vec2 px;uniform float th;void main(){vec3 c=(texture2D(m,u+px*vec2(-1,-1)).rgb+texture2D(m,u+px*vec2(1,-1)).rgb+texture2D(m,u+px*vec2(-1,1)).rgb+texture2D(m,u+px*vec2(1,1)).rgb)*.25;c=min(c,vec3(8.));float l=max(c.r,max(c.g,c.b));if(th>0.)c*=max(0.,l-th)/max(l,1e-3);gl_FragColor=vec4(c,1.);}",{m:s(null),px:s(new ce),th:s(0)}),this.up=n("uniform sampler2D m,b;uniform vec2 px;void main(){vec3 c=texture2D(m,u).rgb*2.;for(int i=0;i<4;i++){float s=i<2?1.:-1.;c+=texture2D(m,u+px*((i&1)==0?vec2(s,0.):vec2(0.,s))).rgb;c+=texture2D(m,u+px*vec2((i&1)==0?1.:-1.,s)).rgb*.5;}gl_FragColor=vec4(texture2D(b,u).rgb+c/8.,1.);}",{m:s(null),b:s(null),px:s(new ce)}),this.df=n("uniform sampler2D m,d;uniform vec2 px,nf;uniform float fo,ap,asp;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}float K(float z){return clamp((abs(z-fo)-fo*.13)/z*ap,0.,1.);}void main(){float z=Z(u),c=K(z);vec3 s=texture2D(m,u).rgb;float w=1.;float a0=0.;for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),a=a0+float(i)*2.39996;vec2 q=u+vec2(cos(a),sin(a)*asp)*r*.0085;float zz=Z(q),k=K(zz);float e=zz>z?min(k,c):k;e=smoothstep(r-.25,r+.1,e);vec3 t=min(texture2D(m,q).rgb,vec3(1.8));s+=t*e;w+=e;}gl_FragColor=vec4(s/w,1.);}",{m:s(null),d:s(null),px:s(new ce),nf:s(new ce),fo:s(3),ap:s(.9),asp:s(1)}),this.fn=n("uniform sampler2D m,b,a;uniform vec2 px;uniform float t,ex,warm,sat,gl;vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(m,u).rgb;vec3 e=texture2D(m,u+vec2(px.x,0.)).rgb+texture2D(m,u-vec2(px.x,0.)).rgb+texture2D(m,u+vec2(0.,px.y)).rgb+texture2D(m,u-vec2(0.,px.y)).rgb;c=max(vec3(0.),c+(c-e*.25)*.22);c*=mix(vec3(.62,.6,.6)*texture2D(a,u).x+vec3(.38,.4,.4)*pow(texture2D(a,u).x,2.),vec3(1.),0.);c+=texture2D(b,u).rgb*gl;c=aces(c*ex*1.72);c=mix(c,c*c*(3.-2.*c),.26);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),vec3(1.035,1.,.95),warm);vec2 q=u-.5;c*=1.-dot(q,q)*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}",{m:s(null),b:s(null),a:s(null),px:s(new ce),t:s(0),ex:s(1),warm:s(1),sat:s(1.12),gl:s(.17)})}size(e,t){if(this.w===e&&this.h===t)return;this.w=e,this.h=t,(this.r||[]).forEach(r=>r.dispose());let n=(r,a,o)=>new Gn(Math.max(2,r|0),Math.max(2,a|0),{type:ni,depthBuffer:!1,...o}),s=new gi(e,t,ei);this.A=n(e,t,{depthBuffer:!0,samples:4,depthTexture:s}),this.D=n(e,t),this.O=n(e*.6,t*.6),this.P=n(e*.6,t*.6),this.L=[1,2,3,4,5].map(r=>n(e>>r,t>>r)),this.U=[1,2,3,4].map(r=>n(e>>r,t>>r)),this.r=[this.A,this.D,this.O,this.P,...this.L,...this.U]}go(e,t){this.m.material=e,Rn.setRenderTarget(t),Rn.render(this.s,this.c)}render(e,t,n,s,r){this.size(n,s),Rn.setRenderTarget(this.A),Rn.clear(),Rn.render(e,t);let a=n/s,o=Math.tan(t.fov*Re/360),l=this.A.depthTexture,c=this.ao.uniforms;c.d.value=l,c.px.value.set(1/n,1/s),c.nf.value.set(t.near,t.far),c.asp.value=a,c.tf.value=o,this.go(this.ao,this.O),c=this.bl.uniforms,c.m.value=this.O.texture,c.px.value.set(1/this.O.width,0),this.go(this.bl,this.P),c.m.value=this.P.texture,c.px.value.set(0,1/this.O.height),this.go(this.bl,this.O);let h=this.A;r.ap>0&&(c=this.df.uniforms,c.m.value=h.texture,c.d.value=l,c.nf.value.set(t.near,t.far),c.fo.value=r.focus,c.ap.value=r.ap,c.asp.value=a,this.go(this.df,this.D),h=this.D);let u=h;this.L.forEach((d,f)=>{c=this.dn.uniforms,c.m.value=u.texture,c.px.value.set(.75/u.width,.75/u.height),c.th.value=f?0:1.05,this.go(this.dn,d),u=d});for(let d=3;d>=0;d--)c=this.up.uniforms,c.m.value=u.texture,c.b.value=this.L[d].texture,c.px.value.set(1/u.width,1/u.height),this.go(this.up,this.U[d]),u=this.U[d];c=this.fn.uniforms,c.m.value=h.texture,c.b.value=u.texture,c.a.value=this.O.texture,c.px.value.set(1/n,1/s),c.t.value=r.t,c.ex.value=r.ex,c.warm.value=r.warm,c.sat.value=r.sat,this.go(this.fn,null)}},Fr={},Os=(i,e,t,n,s)=>{let r=Fr[i];if(!r)return!1;let a=si(t*30,0,r.f.length-1.001),o=Math.floor(a),l=a-o,c=r.f[o],h=r.f[o+1],u=e*7;return n.set(zt(c[u],h[u],l),zt(c[u+1],h[u+1],l),zt(c[u+2],h[u+2],l)),s&&(s.set(c[u+3],c[u+4],c[u+5],c[u+6]),s.slerp(C_.set(h[u+3],h[u+4],h[u+5],h[u+6]).normalize(),l)),!0},C_=new cn;async function I_(i,e=()=>{},t=null){if(R_=i,!ad){Rn=new Ql({antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),Rn.autoClear=!0,Rn.shadowMap.enabled=!0,Rn.shadowMap.type=As,Rn.toneMapping=oi,Rn.outputColorSpace=xs,Rn.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),zs.lost=!0}),Kf=new od;let n=async c=>{let h=await fetch(i+c);if(!h.ok)throw Error(c+" "+h.status);return h.arrayBuffer()};zs.get=n;let[s,r]=await Promise.all([n("act-rig.json"),n("act-moves.bin")]);try{Fr=JSON.parse(new TextDecoder().decode(await n("act-phys.json")))}catch{Fr={}}ad=JSON.parse(new TextDecoder().decode(s));let a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));for(let c in o){let h=o[c],u=4+a+h.o,d=new Int16Array(r,u,h.n*92),f=new Int16Array(r,u+h.n*184,h.n*3);os[c]=new hc(h.n,Float32Array.from(d,p=>p/32767),Float32Array.from(f,p=>p/8e3)),os[c].sp=h.sp||0}let l={};Ka=(c,h)=>l[c]??=(()=>{let u=new Tn;return h&&(u.colorSpace=_n),u.anisotropy=8,u.wrapS=u.wrapT=Qi,Ka.wait.push(n("act-"+c).then(d=>createImageBitmap(new Blob([d]),{imageOrientation:"flipY"})).then(d=>{u.image=d,u.flipY=!1,u.needsUpdate=!0})),u})(),Ka.wait=[]}return zs}var P_={w1:"#c8594a",w2:"#3f7f86",w4:"#8a6d92",m1:"#3c6e9e",m2:"#c98a35",k1:"#e07b8f",k2:"#5b9a55"},L_={w1:"#dccbbd",m1:"#d2bfb0",w4:"#e2d3c6",m4:"#dccdc0",k1:"#e0d0c2",k2:"#d6c5b6"},D_={w1:"#3a2417",w2:"#5a3a22",m1:"#231812",k1:"#2c1c13",k2:"#1c1410",w4:"#8d8780",m4:"#77716b"},N_={},mc={},Ur=(i,e,t=0)=>i+"|"+JSON.stringify(e||{})+"|"+t,jf=async(i,e,t=0)=>{let n=Ur(i,e,t);if(mc[n])return mc[n];let s=e;s={cloth:P_[i],skin:L_[i],hair:D_[i],dark:i==="m2"||i==="w3",...Object.fromEntries(Object.entries(s||{}).filter(o=>o[1]))};let r=await(N_[i]??=zs.get("act-"+i+".bin")),a=new dc(r,ad,Ka,s);return await Promise.all(Ka.wait),mc[n]=a},Lr=Pr(),zf=Pr(),ks=Pr();function U_(i,e,t={}){let n=os[i];if(n.sp)return n.at(e*(t.rate||1),Lr,!0);let s=t.once?0:.55,r=n.len-s;if(t.once)return n.at(e,Lr);let a=(e%r+r)%r;return n.at(a,Lr),a<s&&e>=r&&(n.at(r+a,zf),fc(zf,Lr,ge(a/s),Lr)),Lr}var Qf=["LUpLeg","LLeg","LFoot","LToeBase","RUpLeg","RLeg","RFoot","RToeBase"].map(i=>Jn[i]);function F_(i,e,t=1){os.idle.at(4+Math.sin(e*.25)*1.5,ks);for(let n of Qf)i.q[n].slerp(ks.q[n],t);i.p.lerp(ks.p,t)}function O_(i,e,t,n={}){let s=n.y??0;for(let[r,a]of[["L",1],["R",-1]])i.q[Jn[r+"UpLeg"]].copy(Ft(0,1,0,a*(n.w??.13))).multiply(Ft(1,0,0,-(n.u??1.42))),i.q[Jn[r+"Leg"]].copy(Ft(1,0,0,n.s??-.06)),i.q[Jn[r+"Foot"]].copy(Ft(0,1,0,a*.15)),i.q[Jn[r+"ToeBase"]].copy(Ft(0,1,0,a*.15));i.q[Jn.Hips].slerp(new cn,.75),i.p.set(0,(e+.085)/t,0)}var ld;function cd(i,e,t,n,s=1){ld??=Nr(64,64,a=>{let o=a.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,255,.9)"),o.addColorStop(.5,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,64,64)});let r=[];for(let a=0;a<e;a++){let o=new ca(new ur({map:ld,color:t,transparent:!0,opacity:0,depthWrite:!1}));o.scale.setScalar(n),i.add(o),r.push(o)}return r}var hd=(i,e,t=12,n=1)=>{let s=cd(i,t,"#ffffff",.1);return r=>s.forEach((a,o)=>{let l=(r*.42+o/t)%1,c=Ue(o)*6.3;a.position.copy(e).add(A(Math.cos(c)*.07+Math.sin(r*1.3+o)*.025*l*2,l*.5,Math.sin(c)*.05+Math.cos(r+o*2)*.02)),a.scale.setScalar(.06+l*.2),a.material.opacity=.075*n*Math.sin(l*Re)})};function Gf(i,e,t,n,s){let r=[],a=[].concat(e),o=s==="rice"?new ys(.0045,.011,3,6):s==="slice"?Ns(.034,.012,.026,.004,1):new bs(.017,1),l=s==="rice"?900:s==="liquid"?22:110,c=new ln(o,new kt({roughness:.42}),l),h=new Le;for(let f=0;f<l;f++)h.set(a[Math.floor(Ue(f*3.1)*a.length)]).offsetHSL(0,0,(Ue(f)-.5)*.1),c.setColorAt(f,h);c.castShadow=c.receiveShadow=!0,i.add(c);let u=new It,d=s==="liquid"?Ve(new Nn(t,40).rotateX(-Re/2),he(a[0],.4),0,n,0):null;return d&&i.add(d),(f,p,x)=>{for(let m=0;m<l;m++){let g=Ue(m)*6.283,v=Math.sqrt(Ue(m*1.7))*t*.93,y=p*f*(1.15-.6*v/t)*.9,_=g+y,w=Math.cos(_)*v,S=Math.sin(_)*v,M=.008+Ue(m*2.3)*n*(1-.55*(v/t)*(v/t));if(x){let b=Math.hypot(w-x.x,S-x.z);M+=Math.max(0,.055-b)*.45*p}s==="liquid"&&(M=n+.001),u.position.set(w,M,S),u.rotation.set(Ue(m*4)*6+y*1.5,Ue(m*5)*6,Ue(m*6)*6+y),u.updateMatrix(),c.setMatrixAt(m,u.matrix)}c.instanceMatrix.needsUpdate=!0}}var Vf=[[/rice|biryani|khichuri|pulao/,["#f2e6bf","#eadba6","#f5efdb","#e39a3b","#5b8f3a"],"rice"],[/curry|chicken|meat|beef|mutton|fish/,["#a4511c","#b9642a","#8a3f16","#c98a3c"],"slice"],[/soup|dal|lentil|tea|milk|stew/,["#d99a35","#e3b04e"],"liquid"],[/pasta|noodle|spaghetti/,["#efd48a","#e7c36e","#c33c22"],"slice"],[/egg|omelet/,["#f4cf4d","#f8e08a","#fff6dd"],"slice"],[/./,["#c8452c","#e08a2c","#5f9440","#efe1b6","#7e4a86"],"slice"]],B_=()=>{let i=new fe,e=he("#1b1c1f",.35,.5);return i.add(Bs([[.001,0],[.125,0],[.15,.045],[.155,.047],[.13,.003],[.128,.008],[.001,.008]],e,0,0,0),it(.03,.016,.2,he("#23201d",.6),0,.05,-.245,{b:.007,r:[-.08,0,0]})),i},k_=()=>{let i=new fe;i.add(Bs([[.001,0],[.13,0],[.138,.01],[.138,.13],[.144,.133],[.132,.133],[.131,.01],[.001,.008]],On(),0,0,0));for(let e of[-1,1])i.add(Ve(new nn(.03,.007,8,16),he("#26262a",.5),e*.155,.105,0,{r:[Re/2,0,0]}));return i},Hf=(i=.12,e="#f1ede4")=>Bs([[.001,0],[i*.45,0],[i*.8,i*.32],[i,i*.72],[i*.965,i*.72],[i*.76,i*.35],[i*.4,.012],[.001,.01]],he(e,.3),0,0,0),ed=(i=.034,e=.115)=>{let t=new fe;t.add(Bs([[.001,0],[i*.82,0],[i,e],[i*.94,e],[i*.78,.009],[.001,.009]],rd(),0,0,0)),t.children[0].castShadow=!1;let n=Ve(new Et(i*.9,i*.78,1,28),new xi({color:"#bfe3f2",roughness:.02,transparent:!0,opacity:.55,envMapIntensity:2}),0,0,0,{c:!1});return t.add(n),t.fill=s=>{n.visible=s>.02,n.scale.y=Math.max(.001,(e-.02)*s),n.position.y=.01+(e-.02)*s/2},t.fill(.85),t},td=(i=1)=>{let e=new fe,t=i?Dt("plank",1):On();return e.add(ft(.005,.007,.24,t,0,.06,0,{n:10}),Ve(new Ze(.024,16,10),t,0,-.07,0,{s:[1,1.35,.35]})),e},z_=()=>{let i=new fe,e=new Mn;return e.moveTo(0,0),e.lineTo(.185,0),e.quadraticCurveTo(.16,.04,0,.045),i.add(Ve(new dn(e,{depth:.0022,bevelEnabled:!1}),he("#dfe3e6",.16,1),0,0,0),it(.115,.026,.018,he("#2a211b",.5),-.055,.03,0,{b:.008})),i};var Xi={shop:{clip:"idle",set:"shop",legs:1,cam:[2.55,1.5,-.42,.34,1.1],aim:"chest",smile:.9,build:Bf},stand:{clip:"idle",cam:[2.9,1.35,-.35,.35,1.02]},talk:{clip:"explain",legs:1,calm:.42,cam:[2.35,1.5,-.3,.3,1.25],gaze:"cam",talk:1},listen:{clip:"idle",nod:1},cook:{clip:"stir",set:"kitchen",legs:1,cam:[2.15,1.72,-.55,.5,1.1],aim:"hands",build(i,e,t){let n=/soup|dal|lentil|tea|stew|boil|milk/.test(t.obj)?k_():B_(),s=/soup|dal|lentil|tea|stew|boil|milk/.test(t.obj),r=Vf.find(d=>d[0].test(t.obj||"veg")),a=e.hob.clone();n.position.copy(a),s||(n.rotation.y=-.72),i.add(n),n.updateMatrixWorld(!0);let o=new fe;o.position.copy(a),o.position.y+=s?.075:.006,i.add(o);let l=Gf(o,r[1],s?.125:.122,s?.03:.034,r[2]),c=td(1);c.scale.setScalar(1.25),i.add(c);let h=hd(i,a.clone().add(A(0,.08,0)),14,1.1),u=[];for(let d=0;d<14;d++){let f=d/14*6.283,p=Ve(new hn(.007,.026,8),new Vt({color:new Le(.35,.75,3),transparent:!0,opacity:.75}),a.x+Math.cos(f)*.066,a.y-.006,a.z+Math.sin(f)*.066,{c:!1,v:!1});i.add(p),u.push(p)}return{ik(d,f){let p=ge(Math.sin(f*.55),.86,1)*.11,x=f*2.55+.5*Math.sin(f*.7),m=(s?.05:.066)*(1-.25*Math.sin(f*.9)),g=Math.cos(x)*m,v=Math.sin(x)*m*.85,y=A(a.x+g,a.y+(s?.09:.022)+p+.012*Math.max(0,Math.sin(x*2)),a.z+v),_=y.clone().add(A(-.1-g*.25,.2,-.17-v*.2));this.tip=y,d.grab("R",_,1,d.wp[d.ix["uparm.R"]].clone().add(A(-.42,-.55,-.05))),d.grab("L",n.localToWorld(s?A(.175,.112,0):A(0,.056,-.27))),d.grip.R=.95,d.grip.L=.9;let w=_.clone().sub(y).normalize();c.quaternion.setFromUnitVectors(A(0,1,0),w),c.position.copy(y).addScaledVector(w,.09),l(f,1,{x:g,z:v}),h(f),u.forEach((S,M)=>S.scale.y=.8+.5*Ue(M+Math.floor(f*14)))},look:()=>a.clone().add(A(0,.03,0)),spot:a.clone().add(A(0,.12,0))}}},chop:{clip:"chop",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[1.95,1.68,.5,-.35,1.08],aim:"hands",build(i,e,t){let n=A(.53,.912,.54),s=it(.4,.022,.27,Dt("plank",1,1,{color:"#e9cfa4"}),n.x,n.y+.008,n.z,{b:.008});i.add(s);let r=z_();i.add(r);let a=/onion/.test(t.obj)?["#e9d3e0","#a8577e"]:/tomato/.test(t.obj)?["#d8432c","#f0826a"]:/carrot/.test(t.obj)?["#e8842c","#f3a552"]:/potato/.test(t.obj)?["#e8d59a","#b98d55"]:/meat|chicken|beef/.test(t.obj)?["#c9685c","#e3a196"]:/fruit|apple|mango/.test(t.obj)?["#f3dc8a","#d8432c"]:["#7fae3f","#cfe08a"],o=Ve(new ys(.034,.1,8,24).rotateZ(Re/2),he(a[1],.35),n.x,n.y+.05,n.z);i.add(o);let l=30,c=new ln(new Et(.033,.033,.005,20).rotateZ(Re/2),he(a[0],.4),l),h=new It;c.castShadow=c.receiveShadow=!0,i.add(c);let u=.36,d=Hf(.11);return d.position.set(n.x+.4,n.y,n.z+.06),i.add(d),{ik(f,p){let m=p%8/8,g=p/u%1,v=Math.min(l,Math.floor(p%8/u)),y=n.x-.075+m*.13;o.scale.x=Math.max(.05,1-m*.93),o.position.x=n.x+.09*m+.01;let _=n.y+.022+.075*Math.pow(Math.sin(Math.min(1,g*1.25)*Re),.8),w=A(y,_,n.z);r.position.set(y-.004,_,n.z-.1),r.rotation.set(0,-Re/2,0),r.rotation.x=0,r.rotateZ(.18*(_-n.y)*10*.35),f.grab("R",A(y-.004,_+.03,n.z-.165)),f.hand("L",A(o.position.x+.03,n.y+.095,n.z-.055),1),f.grip.R=1,f.grip.L=.75;for(let S=0;S<l;S++){let M=S<v?1:0,b=S===v-1?ge(g*2):1;h.position.set(n.x-.07-.065*Ue(S*1.3)-.004*S*0-.03*Ue(S),n.y+.0235+.006*(S%4)+(1-b)*.03,n.z+(Ue(S*2.1)-.5)*.13),h.rotation.set(0,Ue(S)*3,(Re/2-.12+Ue(S*7)*.2)*b),h.scale.setScalar(M*(.75+.3*Ue(S*3))),h.updateMatrix(),c.setMatrixAt(S,h.matrix)}c.instanceMatrix.needsUpdate=!0},look:()=>n.clone(),spot:n.clone().add(A(0,.1,0))}}},mixbowl:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.1],aim:"hands",build(i,e,t){let n=A(.52,.912,.58),s=Hf(.15,"#e7e1d3");s.position.copy(n),i.add(s);let r=new fe;r.position.copy(n).add(A(0,.05,0)),i.add(r);let a=/choc|cake|cocoa/.test(t.obj)?"#6b3d20":"#f0dfb4",o=Ve(new Nn(.112,48).rotateX(-Re/2),he(a,.3),0,.012,0);r.add(o);let l=o.geometry=new tt(.23,.23,28,28).rotateX(-Re/2),c=l.attributes.position;for(let d=0;d<c.count;d++){let f=c.getX(d),p=c.getZ(d),x=Math.hypot(f,p),m=x>.112?.112/x:1;c.setX(d,f*m),c.setZ(d,p*m)}let h=c.array.slice(),u=td(1);return u.scale.setScalar(1.15),i.add(u),{ik(d,f){let p=f*3.3,x=Math.cos(p)*.055,m=Math.sin(p)*.05,g=A(n.x+x,n.y+.062,n.z+m),v=g.clone().add(A(-.07-x*.3,.21,-.13-m*.3)),y=v.clone().sub(g).normalize();for(let _=0;_<c.count;_++){let w=h[_*3],S=h[_*3+2],M=Math.hypot(w,S),b=Math.hypot(w-x,S-m);c.setY(_,.012*Math.sin(M*90-p*1+Math.atan2(S,w))*.3+.012*(M/.11)-.014*Math.exp(-b*b*900)+.01*Math.exp(-Math.pow(b-.035,2)*4e3))}c.needsUpdate=!0,l.computeVertexNormals(),u.quaternion.setFromUnitVectors(A(0,1,0),y),u.position.copy(g).addScaledVector(y,.08),d.grab("R",v),d.grab("L",A(n.x+.135,n.y+.105,n.z-.045)),d.grip.R=.95,d.grip.L=.55,s.rotation.y=.05*Math.sin(p)},look:()=>n.clone().add(A(0,.05,0)),spot:n.clone().add(A(0,.1,0))}}},pour:{clip:"idle",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2.15,1.6,-.4,.3,1.2],aim:"hands",build(i,e,t){let n=/tea|coffee|chai/.test(t.obj),s=/milk/.test(t.obj),r=n?"#8a4a1c":s?"#fbf8f0":/juice/.test(t.obj)?"#f0a030":"#bfe3f2",a=A(.62,.912,.62),o=ed(.042,.12);o.children[1].material.color.set(r),o.children[1].material.opacity=n||s?.95:.55,o.position.copy(a),i.add(o);let l=new fe;l.add(Bs([[.001,0],[.055,0],[.062,.05],[.045,.17],[.05,.2],[.046,.2],[.04,.165],[.056,.05],[.05,.008],[.001,.008]],n?he("#d9d2c4",.25):rd(),0,0,0),Ve(new nn(.045,.007,8,20,Re*1.1),n?he("#d9d2c4",.25):rd(),.055,.105,0,{r:[0,0,-Re/2-.1]}));let c=ft(.052,.05,.11,he(r,.05,0,{transparent:!0,opacity:n||s?1:.55}),0,.065,0);l.add(c),i.add(l);let h=Ve(new Et(.0055,.0035,1,12),he(r,.03,0,{transparent:!0,opacity:n||s?.95:.6,envMapIntensity:2}),0,0,0);i.add(h);let u=n?hd(i,a.clone().add(A(0,.13,0)),8,.9):null;return{ik(d,f){let p=f%7,x=ge(p,.2,1.2)*(1-ge(p,5.4,6.4)),m=ge(p,1.2,1.9)*(1-ge(p,4.6,5.2)),g=.04+.8*ge(p,1.75,4.8)*(1-ge(p,6.7,7));o.fill(g);let v=A(.3,.912,.56).lerp(A(.505,1.17,.6),x);l.position.copy(v),l.rotation.set(0,Re,m*1.33),l.updateMatrixWorld();let y=l.localToWorld(A(-.047,.198,0)),_=a.y+.012+.1*g,w=m>.75&&p<4.95;if(h.visible=w,w){let S=y.y-_;h.scale.set(1+.15*Math.sin(f*40),S,1),h.position.set(a.x,_+S/2,a.z)}c.scale.y=1-.5*ge(p,1.75,4.8)*(1-ge(p,6.7,7)),d.grab("R",l.localToWorld(A(.1,.11,0))),d.grab("L",A(a.x+.02,a.y+.055,a.z-.045)),d.grip.R=.95,d.grip.L=.6,u&&u(f)},look:()=>a.clone().add(A(0,.1,0)),spot:a.clone().add(A(-.05,.14,0))}}},drink:{clip:"drink",set:"dining",legs:1,cam:[2.3,1.5,-.45,.4,1.1],aim:"head",once:1,len:6.4,build(i,e,t){let n=/tea|coffee|chai/.test(t.obj),s=/milk/.test(t.obj),r=e.desk||A(0,(e.gy||0)+.75,.95),a=ed(.036,.125);e.desk||(qn(i,0,.95,.8,.6,.75).position.y=e.gy||0),(n||s||/juice/.test(t.obj))&&(a.children[1].material.color.set(n?"#7a3f18":s?"#fbf8f0":"#f2a637"),a.children[1].material.opacity=.95),i.add(a);let o=A(-.19,r.y,r.z-.27);return{time:l=>{let c=l%6.4;return c<1.25?c*.6:c<5.1?.75+(c-1.25)*.72:3.52+(c-5.1)*.5},ik(l,c){let h=c%6.4;{let y=l.ix.head,_=l.ix.neck01,w=A(0,0,1).applyQuaternion(l.wr[y]),S=Math.asin(si(w.y,-1,1)),M=.32*ge(h,2,2.8)*(1-ge(h,3.7,4.3));if(S>M){let b=A(1,0,0).applyQuaternion(l.wr[y]).setY(0).normalize();l.turn(_,new cn().setFromAxisAngle(b,(S-M)*.5)),l.turn(y,new cn().setFromAxisAngle(b,(S-M)*.5))}}let u=ge(h,.25,1.05)*(1-ge(h,1.25,1.95)),d=ge(h,4.35,5.15)*(1-ge(h,5.35,6.1)),f=h>1.12&&h<5.2,p=ge(h,1.9,2.6)*(1-ge(h,3.7,4.3)),x=ge(h,2.3,3.2)*(1-ge(h,3.6,4.1)),m=o.clone().add(A(-.045,.06,-.055));l.hand("R",m,Math.max(u,d)),l.grip.R=zt(.25,.78,Math.max(ge(h,.95,1.15)*(1-ge(h,5.2,5.4)),0));let g=l.wp[l.ix.head],v=A(0,-.005,.128).applyQuaternion(l.wr[l.ix.head]).add(g);if(p>0){let y=v.clone(),_=A(0,-Math.cos(x*1.25),Math.sin(x*1.25)*1).applyQuaternion(Ft(0,1,0,-.15)),w=y.clone().addScaledVector(_,.075).add(A(-0,0,.03));l.hand("R",w.clone().add(A(-.055,-.02,-.02)),p)}if(f){l.hold("R",a.position);let y=A(0,1,0).applyQuaternion(Ft(1,0,0,-x*1.2));a.quaternion.setFromUnitVectors(A(0,1,0),y),a.position.addScaledVector(y,-.06).add(A(.03,0,.022));let _=Math.max(ge(h,1.12,1.3)*0,0);p>.98&&a.position.lerp(v.clone().addScaledVector(y,-.125).add(A(0,.004,.03)),.8)}else a.position.copy(o),a.quaternion.identity();{let y=Math.floor(c/6.4),_=Math.max(.2,.88-.3*y),w=Math.max(.1,_-.3);a.fill(zt(_,w,ge(h,2.5,3.7)))}l.face[l.fi.jaw]=Math.max(l.face[l.fi.jaw],p*.16),l.face[l.fi.round]=p*.45},look:(l,c)=>{let h=l%6.4;return h<1.2||h>4.5?o.clone():null}}}},eat:{clip:"eat",set:"dining",seat:1,cam:[1.9,1.32,-.42,.4,.98],aim:"chest",build(i,e,t){let n=e.desk,s=A(0,n.y,n.z-.2),r=new fe;r.add(Bs([[.001,0],[.07,0],[.13,.022],[.128,.026],[.07,.007],[.001,.006]],he("#f6f3ec",.25),0,0,0)),r.position.copy(s),i.add(r);let a=new fe;a.position.y=.01,r.add(a);let o=Vf.find(d=>d[0].test(t.obj||"rice"));Gf(a,o[1],.082,.045,o[2]==="liquid"?"slice":o[2])(1,0);let c=ed();c.position.set(.24,n.y,n.z-.1),i.add(c);let h=td(0);h.scale.setScalar(.8),i.add(h);let u=Ve(new bs(.014,1),he(o[1][0],.5),0,0,0);return i.add(u),{ik(d,f){let p=f%4.2/4.2,x=ge(p,.22,.45)*(1-ge(p,.62,.85)),m=d.wp[d.ix.head],g=A(0,-.012,.135).applyQuaternion(d.wr[d.ix.head]).add(m),v=s.clone().add(A(.02*Math.sin(f*1.9),.035,.01)),y=v.lerp(g,x);y.y+=.05*Math.sin(x*Re);let _=A(-.55,.36+.1*x,-.6+.25*x).normalize();h.quaternion.setFromUnitVectors(A(0,1,0),_),h.position.copy(y).addScaledVector(_,.057),d.grab("R",y.clone().addScaledVector(_,.15)),d.hand("L",A(.2,n.y+.035,n.z-.3),1),d.grip.R=.9,d.grip.L=.3,u.position.copy(y).add(A(0,.008,0)),u.visible=p>.14&&p<.56,d.face[d.fi.jaw]=Math.max(ge(p,.36,.46)*(1-ge(p,.56,.62))*.5,p>.64||p<.2?.1+.1*Math.sin(f*13):0)},look:(d,f)=>{let p=d%4.2/4.2,x=ge(p,.16,.36)*(1-ge(p,.66,.88));return s.clone().lerp(A(0,n.y+.52,n.z+.9),x)}}}},teach:{clip:"teach",set:"classroom",legs:.55,cam:[3.5,1.55,-.42,.2,1.3],aim:"board",gaze:"cam",talk:1,build(i,e,t){return qf(e,t.obj,1),{ik(n,s){let r=s%9/9,a=ge(r,.08,.18)*(1-ge(r,.48,.58)),o=e.bpos,l=A(o.x+.55+.55*Math.sin(s*.7),o.y+.05+.22*Math.sin(s*.45),o.z+.14);n.hand("R",l,a),n.grip.R=zt(.3,.12,a),n.grip.L=.35},look:(n,s)=>{let r=n%9/9;return r>.1&&r<.3?e.bpos.clone():null}}}},chalk:{clip:"chalk",set:"classroom",yaw:Re*.9,at:i=>A(-.72,0,-1.98),legs:.6,cam:[3.4,1.6,.75,.3,1.4],aim:"board",build(i,e,t){let n=qf(e,t.obj,0),s=40,r=[];for(let l=0;l<=s;l++)r.push(n(l/s)[0]);n(0);let a=r.map((l,c)=>{let h=0,u=0;for(let d=-4;d<=4;d++){let f=Math.min(s,Math.max(0,c+d));h+=r[f],u++}return h/u}),o=ft(.006,.006,.05,he("#fff",.9),0,0,0,{n:10});return i.add(o),{off(l){let c=si(l/14)*s,h=Math.min(s-1,c|0);return A(zt(a[h],a[h+1],c-h),0,0)},ik(l,c){let h=n(si(c/14)),u=A(e.bpos.x+h[0],e.bpos.y+h[1],e.bpos.z+.012);o.position.copy(u).add(A(.012,.012,.02)),o.rotation.set(Re/2-.5,0,-.4),l.hand("R",u.clone().add(A(-.02,-.02,.15)),1),l.grip.R=.8,l.grip.L=.25,this.q=u},look(){return this.q||e.bpos}}}},walk:{clip:"walk",go:1,set:"park",cam:[3.5,1.35,.95,.35,.98],travel:1},run:{clip:"run",go:1,set:"park",cam:[4,1.3,1.05,.5,.98],travel:1,grip:.6},type:{clip:"type",set:"office",seat:1,cam:[2.05,1.42,-.75,-.2,.98],aim:"chest",build(i,e,t){let n=e.desk,s=new fe,r=he("#c4c7ca",.35,.8),a=A(0,n.y,n.z-.1);s.add(it(.33,.014,.23,r,0,.007,0,{b:.005}));let o=new ln(Ns(.019,.004,.017,.002,1),he("#17191c",.6),60),l=new It;s.add(o);let c=new fe;c.add(it(.33,.215,.008,r,0,.1075,0,{b:.004}));let h=Nr(640,400,(d,f,p)=>Xf(d,f,p,0,t.obj));c.add(Ve(new tt(.31,.19),new Vt({map:h,color:new Le(1.25,1.25,1.3)}),0,.11,-.0052,{r:[0,Re,0],c:!1,v:!1})),c.position.set(0,.012,.112),c.rotation.x=.32,s.add(c),s.position.copy(a),i.add(s);let u=-1;return{ik(d,f){let p=[];for(let[m,g,v]of[["L",1,0],["R",-1,1.7]]){let y=Math.floor(f*4.6+v),_=f*4.6+v-y,w=g*(.045+.055*Ue(y*1.3+g)),S=g*(.045+.055*Ue((y-1)*1.3+g)),M=zt(S,w,ge(_*2)),b=-.03+.03*Ue(y*2.7),I=.012*Math.sin(ge(_)*Re);d.hand(m,A(a.x+M+g*.02,a.y+.075-I,a.z-.125+b*.4),1),d.grip[m]=.42,p.push([M,b])}for(let m=0;m<60;m++){let g=(m%12-5.5)*.0235,v=(Math.floor(m/12)-2)*.021+.02,y=p.some(_=>Math.hypot(g-_[0],v-_[1]-.02)<.013&&Math.sin(f*30)>0);l.position.set(g,y?.0145:.0165,v),l.updateMatrix(),o.setMatrixAt(m,l.matrix)}o.instanceMatrix.needsUpdate=!0;let x=Math.floor(f*11);x!==u&&(u=x,h.redo((m,g,v)=>Xf(m,g,v,x,t.obj)))},look:()=>a.clone().add(A(0,.13,.11))}}},write:{clip:"type",set:"office",seat:1,cam:[1.9,1.5,-.6,.25,.95],aim:"chest",build(i,e,t){let n=e.desk,s=A(-.04,n.y+.004,n.z-.17),r=Nr(600,800,u=>{}),a=new fe;a.add(it(.21,.008,.29,he("#2b4a6b",.6),0,0,0,{b:.003}),Ve(new tt(.2,.28).rotateX(-Re/2),new kt({map:r,roughness:.95}),0,.0046,0,{c:!1})),a.position.copy(s),a.rotation.y=Re+.18,i.add(a);let o=new fe;o.add(ft(.004,.004,.13,he("#1d2b4a",.3,.3),0,.077,0,{n:12}),Ve(new hn(.004,.014,12),he("#c9a24a",.3,.8),0,.006,0,{r:[Re,0,0]})),i.add(o);let l=-1,c=14,h=3.2;return{ik(u,d){let f=Math.floor(d/h)%c,p=d%h/h,x=p>.9?1-(p-.9)*10:p/.9,m=-.08+.16*x,g=-.115+f*.0175,v=.004*Math.sin(d*23),y=a.localToWorld(A(m,.006,g+v+(p>.9,0)));p>.9&&(y.y+=.02);let _=A(-.35,.85,-.42).normalize();o.quaternion.setFromUnitVectors(A(0,1,0),_),o.position.copy(y),u.hand("R",y.clone().add(A(-.052,.07,-.1)),1),u.hand("L",a.localToWorld(A(-.115,.03,.02)).add(A(.015,.012,-.06)),1),u.grip.R=.85,u.grip.L=.2;let w=Math.floor(d*12);w!==l&&(l=w,r.redo((S,M,b)=>{S.fillStyle="#fbf8ef",S.fillRect(0,0,M,b),S.strokeStyle="#c3d3e6",S.lineWidth=1.5;for(let I=0;I<c+2;I++)S.beginPath(),S.moveTo(30,75+I*50),S.lineTo(M-30,75+I*50),S.stroke();S.strokeStyle="#22335c",S.lineWidth=3;for(let I=0;I<=f;I++){let C=I<f?1:Math.min(1,p/.9);S.beginPath();for(let D=0;D<=C*150;D++){let z=60+D*3.2,X=66+I*50-7*Math.sin(D*.9+I)-(Ue(Math.floor(D/7)+I*9)>.72?14*Math.abs(Math.sin(D*.45)):0);if(Ue(Math.floor(D/19)+I*31)>.86){S.moveTo(z,X);continue}D?S.lineTo(z,X):S.moveTo(z,X)}S.stroke()}}))},look:()=>s.clone()}}},read:{clip:"idle",set:"dining",seat:1,cam:[2,1.62,1.05,.7,1.02],aim:"chest",build(i,e,t){let n=e.desk,s=A(0,n.y+.17,n.z-.33),r=new fe,a=l=>{let c=new tt(.15,.21,12,1).translate(l*.075,0,0),h=c.attributes.position;for(let u=0;u<h.count;u++){let d=Math.abs(h.getX(u))/.15;h.setZ(u,.018*Math.sin(d*Re*.8)+.004)}return c.computeVertexNormals(),Ve(c,new kt({map:Nr(300,420,(u,d,f)=>{u.fillStyle="#f7f1e2",u.fillRect(0,0,d,f),u.fillStyle="#4a453c";for(let p=0;p<20;p++)for(let x=0,m=28;m<d-40;x++){let g=12+Ue(p*17+x+l)*34;m+g<d-24&&u.fillRect(m,34+p*18,g,3.2),m+=g+8}}),roughness:.95,side:ut}),0,0,0)};r.add(a(-1),a(1),it(.155,.215,.005,he("#7a2e2a",.7),-.078,0,-.003,{b:.002}),it(.155,.215,.005,he("#7a2e2a",.7),.078,0,-.003,{b:.002}));let o=a(1);return r.add(o),r.position.copy(s),r.rotation.set(-.62,Re,0),i.add(r),{ik(l,c){let h=c%6,u=ge(h,4.4,5.5);o.visible=u>0&&u<1,o.rotation.y=-u*Re*.97,r.position.y=s.y+.004*Math.sin(c*1.4),r.updateMatrixWorld();let d=r.localToWorld(A(.15,-.05,-.02)),f=r.localToWorld(A(-.15,-.05,-.02)),p=Math.sin(u*Re);l.hand("R",d.add(A(-.03,-.05,-.055)).lerp(r.localToWorld(A(0,0,.13)),p*.7),1),l.hand("L",f.add(A(.03,-.05,-.055)),1),l.grip.R=l.grip.L=.55},look:l=>r.localToWorld(A(.07*Math.sin(l*1.3),.05-.02*(l%6),0))}}},phone:{clip:"phone",set:"room",legs:1,cam:[2.3,1.5,-.4,.35,1.25],aim:"head",talk:1,build(i){let e=it(.072,.15,.009,he("#15171a",.15,.4),0,0,0,{b:.004});return i.add(e),{ik(t,n){let s=t.wp[t.ix.head],r=t.wr[t.ix.head],a=A(.098,0,.02).applyQuaternion(r).add(s);t.hand("L",a.clone().add(A(.035,-.085,0)),1),t.grip.L=.8,e.position.copy(a).add(A(0,-.035,.012).applyQuaternion(r)),e.quaternion.copy(r).multiply(new cn().setFromEuler(new pi(.42,Re/2,0,"YXZ")))}}}},sweep:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.2,1.45,-.35,.4,.82],build(i){let e=new fe;e.add(ft(.012,.012,1.42,Dt("plank",1),0,.71,0,{n:12}));let t=new ln(new Et(.0016,.0022,.2,5),he("#c9a254",.9),220),n=new It;for(let r=0;r<220;r++){let a=(Ue(r)-.5)*.25,o=(Ue(r*2)-.5)*.045;n.position.set(a,-.07,o),n.rotation.set(o*3,0,-a*1.6),n.updateMatrix(),t.setMatrixAt(r,n.matrix)}t.castShadow=!0,e.add(t,it(.26,.045,.055,he("#8a3a2c",.6),0,.035,0)),i.add(e);let s=cd(i,16,"#cbb79a",.1);return ja(e,s,r=>{let a=Math.sin(r*2.5),o=Math.cos(r*2.5);return[A(-.02+.36*a,.13+.05*Math.max(0,-o)*(1-a*a),.72+.1*a*a-.06*o),A(.2+.06*a,1.24+.02*o,.24)]},1.08,.68,.2,.16)}},mop:{clip:"idle",set:"kitchen",legs:1,at:()=>A(-.3,0,2),cam:[4.3,1.5,-.3,.4,.8],build(i){let e=new fe;return e.add(ft(.011,.011,1.4,he("#4f86b5",.4),0,.7,0,{n:12}),it(.32,.03,.1,he("#dfe5e8",.8),0,.015,0,{b:.012})),i.add(e),ja(e,null,t=>{let n=Math.sin(t*1.9),s=Math.sin(t*3.8);return[A(-.05+.42*n,0,.82+.1*s),A(.2+.08*n,1.2,.26)]},1.1,.66,.24,.18)}},dig:{clip:"idle",set:"field",legs:1,cam:[3.9,1.35,-.4,.35,.85],build(i){let e=new fe;e.add(ft(.014,.014,1.05,Dt("plank",1),0,.78,0,{n:12}),it(.16,.018,.02,Dt("plank",1),0,1.3,0));let t=new tt(.19,.27,8,8),n=t.attributes.position;for(let o=0;o<n.count;o++){let l=n.getX(o)/.095,c=n.getY(o);n.setZ(o,-.03*l*l),n.setX(o,n.getX(o)*(c<0?Math.sqrt(Math.max(.05,1-Math.pow(-c/.15,2))):1))}t.computeVertexNormals(),e.add(Ve(t,he("#777b7f",.35,.8,{side:ut}),0,.13,0)),i.add(e);let s=[];for(let o=0;o<26;o++){let l=Ve(new bs(.02+.02*Ue(o),0),he("#5d422b",1),0,-1,0);i.add(l),s.push(l)}let r=Ve(new Ze(.55,28,14),Dt("sand",4,4,{color:"#6d4d33",rough:1,bump:4}),-1.3,-.06,.68,{s:[1,.4,.8]});i.add(r);let a=ja(e,null,o=>{let l=o%3.6/3.6,c=ge(l,.12,.24)*(1-ge(l,.3,.42)),h=ge(l,.34,.52)*(1-ge(l,.72,.95)),u=ge(l,.5,.64)*(1-ge(l,.72,.95));return[A(zt(-.08,-.62,u),zt(zt(.05,-.16,c),.62,h)+.12*Math.sin(u*Re),zt(.72,.82,h)-.12*u),A(zt(.12,.24,u),zt(1.12,.98,h)-.12*c,zt(.3,.16,h))]},1.12,.52,o=>{let l=o%3.6/3.6;return .22+.3*ge(l,.06,.24)*(1-ge(l,.36,.6))},o=>{let l=o%3.6/3.6;return .75*ge(l,.48,.64)*(1-ge(l,.72,.95))},1);return{ik(o,l){a.ik(o,l),r.scale.y=.25+Math.min(.35,l*.02),s.forEach((c,h)=>{let u=l%3.6/3.6,d=Ue(h),f=(u-.6)/.17-d*.12;u>.36&&f<=0?c.position.copy(e.position).add(A((d-.5)*.13,.05+.03*Ue(h*3),.02+(Ue(h*7)-.5)*.13)):f>0&&f<1.15&&l>1.2?c.position.set(-.62-f*(.45+.3*d),Math.max(.04,.68+f*(.5+.2*Ue(h*5))-1.15*f*f),.7+(Ue(h*7)-.5)*.35*f):c.position.y=-1})}}}},hammer:{clip:"hammer",set:"room",legs:0,at:()=>A(0,0,.1),cam:[2.6,1.4,-.5,.3,.95],aim:"hands",build(i,e){let t=qn(i,0,.75,1,.6,.78),n=it(.5,.045,.12,Dt("plank",1),0,.803,.68,{b:.005}),s=new fe;i.add(n),s.add(ft(.011,.013,.28,Dt("plank",1),0,0,0,{n:12}),ft(.016,.016,.09,he("#7c8085",.3,.9),0,.14,0,{r:[Re/2,0,0]})),i.add(s);let r=ft(.0035,.0028,.06,On(),0,.86,.68,{n:8}),a=ft(.0075,.0075,.003,On(),0,.89,.68,{n:12});return i.add(r,a),{ik(o,l){let c=l%.78/.78,h=c<.62?ge(c,0,.62):1-Math.pow((c-.62)/.38,2.2),u=Math.min(.05,l%8*.0065);r.position.y=.862-u,a.position.y=.893-u;let d=A(0,.9-u+h*.3,.66-h*.14),f=-1.52+h*1.15,p=d.clone().add(A(-.03,Math.sin(f)*0+0-.01+h*.02,-.27+h*.06));o.grab("R",p),o.hand("L",A(.12,.86,.62),1),o.grip.R=1,o.grip.L=.5,s.position.copy(p).lerp(d,.45),s.quaternion.setFromUnitVectors(A(0,1,0),d.clone().sub(p).normalize())},look:()=>A(0,.87,.68),spot:A(0,.95,.6)}}},paint:{clip:"paint",set:"room",legs:1,yaw:Re*.84,at:()=>A(.12,0,.55),cam:[2.7,1.55,-.7,-.25,1.25],aim:"canvas",build(i,e,t){let n=A(-.18,1.3,-.12),s=Nr(640,800,h=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,640,800)}),r=Dt("plank",1);i.add(it(.56,.7,.025,he("#efe9dc",.9),n.x,n.y,n.z-.015),Ve(new tt(.55,.69),new kt({map:s,roughness:.8}),n.x,n.y,n.z,{c:!1}),it(.6,.03,.07,r,n.x,n.y-.37,n.z));for(let h of[-1,1])i.add(ft(.013,.013,1.85,r,n.x+h*.27,.9,n.z-.05,{r:[-.06,0,h*.08],n:8}));i.add(ft(.013,.013,1.7,r,n.x,.8,n.z-.35,{r:[.3,0,0],n:8}));let a=new fe;a.add(ft(.004,.006,.2,r,0,.1,0,{n:10}),ft(.007,.003,.03,he("#c94f3a",.6),0,-.01,0,{n:10})),i.add(a);let o=Ve(new Et(.13,.13,.008,36),Dt("plank",1),0,0,0);i.add(o),["#c93f35","#e9b23a","#3f7ab0","#4f8f4a","#fff"].forEach((h,u)=>o.add(Ve(new Ze(.018,12,8),he(h,.3),Math.cos(u*1.1)*.085,.006,Math.sin(u*1.1)*.085,{s:[1,.35,1]})));let l=-1,c=(h,u,d,f)=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,u,d);let p=520;for(let x=0;x<p*f;x++){let m=x/p,g=Ue(x*1.37)*u,v=m<.36?0:m<.66?1:m<.82?2:3,y,_;v===0?(y=Ue(x*2.1)*d*.5,_=`hsl(${zt(28,212,1-y/(d*.5))} 62% ${62+Ue(x)*16}%)`):v===1?(y=d*(.5+.5*Ue(x*2.1)),_=`hsl(${88+Ue(x)*34} 42% ${30+Ue(x*3)*22}%)`):v===2?(y=d*(.36+.14*Ue(x*2.1)),_=`hsl(${215+Ue(x)*20} 28% ${42+Ue(x)*18}%)`):(y=d*(.62+.36*Ue(x*2.1)),_=["#d8433a","#f0b93a","#f6f0ea","#b765c9"][x%4]),h.save(),h.translate(g,y),h.rotate(v===0?Ue(x)*.4-.2:Ue(x)*1.2-.6),h.globalAlpha=.86,h.fillStyle=_,h.beginPath(),h.ellipse(0,0,v===3?9:34+Ue(x)*26,v===3?9:7+Ue(x)*6,0,0,7),h.fill(),h.restore()}f>.3&&(h.globalAlpha=1,h.fillStyle="#fff3c4",h.beginPath(),h.arc(u*.7,d*.2,40*ge(f,.3,.4),0,7),h.fill())};return{ik(h,u){let d=si(u/14),f=Math.floor(d*520),p=Math.floor(u*10);p!==l&&(l=p,s.redo((_,w,S)=>c(_,w,S,d)));let x=.17*Math.sin(u*1.9),m=(d<.36?.17:d<.66?-.17:d<.82?.05:-.2)+.05*Math.sin(u*3.7),g=A(n.x+x,n.y+m,n.z+.012),v=A(.35,-.18,.9).normalize();a.position.copy(g).addScaledVector(v,.02),a.quaternion.setFromUnitVectors(A(0,1,0),v),h.grab("R",g.clone().addScaledVector(v,.17));let y=A(.3,1.12,.28);h.grab("L",y.clone().add(A(.06,-.02,.06))),o.position.copy(y),o.rotation.set(-.45,0,.2),h.grip.R=.85,h.grip.L=.7,this.q=g},look(){return this.q||n}}}},window:{clip:"window",set:"room",legs:.5,yaw:Re,at:i=>A(-1.85,0,-1.95),cam:[2.9,1.55,.75,.3,1.35],build(i,e){let t=Ve(new Ze(.07,16,10),Dt("cloth",2,2,{color:"#e8c94a"}),0,0,0,{s:[1.1,1,.4]});return i.add(t),{ik(n,s){let r=A(-1.5+.3*Math.sin(s*2.1),1.6+.28*Math.sin(s*1.05),-2.5);n.hand("R",r.clone().add(A(0,-.04,.1)),1),t.position.copy(r),n.grip.R=.35,this.q=r},look(){return this.q||A(-1.7,1.6,-2.5)}}}},wash:{clip:"wash",set:"kitchen",legs:1,yaw:Re*.92,at:()=>A(1.32,0,-1.27),cam:[2.4,1.6,-.95,-.55,1.2],build(i,e){let t=A(1.35,1.14,-1.92),n=Ve(new Et(.006,.008,.24,12),he("#d6eef7",.02,0,{transparent:!0,opacity:.6,envMapIntensity:3}),t.x,1.04,t.z+.02,{c:!1});i.add(n);let s=Bs([[.001,0],[.06,0],[.11,.02],[.108,.025],[.06,.007],[.001,.006]],he("#f6f3ec",.2),0,0,0);i.add(s);let r=cd(i,14,"#e9f7fc",.03);return{ik(a,o){n.scale.x=n.scale.z=1+.2*Math.sin(o*37);let l=A(t.x,1.03,t.z+.08);s.position.copy(l),s.rotation.set(.9,0,.25*Math.sin(o*1.2)),a.hand("L",l.clone().add(A(-.12,-.02,.06)),1);let c=o*5;a.hand("R",l.clone().add(A(.02+.05*Math.cos(c),.04+.03*Math.sin(c),.1)),1),a.grip.L=.8,a.grip.R=.5,r.forEach((h,u)=>{let d=(o*1.9+Ue(u))%1;h.position.set(l.x+(Ue(u*3)-.5)*.18*d*2,l.y+.05*Math.sin(d*Re)-.12*d,l.z+(Ue(u*7)-.3)*.1*d),h.scale.setScalar(.014),h.material.opacity=.7*(1-d)})},look:()=>t.clone().add(A(0,-.1,0))}}},water:{clip:"idle",set:"garden",legs:1,cam:[2.8,1.35,-.4,.35,.9],build(i){let e=new fe,t=he("#3f7a86",.35,.4);e.add(ft(.075,.085,.17,t,0,0,0),ft(.011,.016,.26,t,-.15,.03,0,{r:[0,0,.95],n:12}),ft(.032,.014,.03,t,-.262,.112,0,{r:[0,0,.95]}),Ve(new nn(.07,.008,8,24,Re),t,0,.085,0)),i.add(e),An(i,.42,.62,1.15);let n=[];for(let s=0;s<60;s++){let r=Ve(new Ze(.0065,8,6),he("#cfeaf5",.05,0,{transparent:!0,opacity:.8,envMapIntensity:3}),0,0,0,{c:!1});i.add(r),n.push(r)}return{ik(s,r){let a=A(-.02+.04*Math.sin(r*.8),1.02,.52);e.position.copy(a),e.rotation.set(0,Re-.25,.62+.05*Math.sin(r*1.6)),e.updateMatrixWorld();let o=e.localToWorld(A(-.275,.12,0));s.grab("R",e.localToWorld(A(0,.155,0))),s.grab("L",e.localToWorld(A(.06,-.03,-.08))),s.grip.R=.95,s.grip.L=.5,n.forEach((l,c)=>{let h=(r*1.7+Ue(c))%1,u=h*.42;l.position.set(o.x+(.55+.2*(Ue(c*3)-.5))*u,o.y+.1*u-4.9*u*u,o.z+(Ue(c*5)-.5)*.35*u)})},look:()=>A(.35,.55,.6)}}},violin:{clip:"idle",set:"room",legs:1,cam:[2.35,1.5,-.4,.4,1.2],build(i){let e=new fe,t=he("#9a4a1c",.22),n=new Mn;for(let r=0;r<=60;r++){let a=r/60*2*Re,o=Math.cos(a)*.175,l=Math.abs(Math.sin(a)),c=(o<0?.1:.083)-.036*Math.exp(-Math.pow((o+.005)/.045,2));n[r?"lineTo":"moveTo"](Math.sin(a)*c/Math.max(l,.01)*l,o)}e.add(Ve(new dn(n,{depth:.028,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:2}),t,0,0,-.014),it(.024,.27,.014,he("#191512",.35),0,.18,.03,{b:.004}),it(.022,.1,.03,he("#5f2c12",.35),0,.36,.01),it(.045,.006,.02,he("#e3c89a",.6),0,-.02,.035));for(let r=0;r<4;r++)e.add(ft(7e-4,7e-4,.43,On(),-.007+r*.0047,.14,.043,{n:5}));i.add(e);let s=new fe;return s.add(ft(.0035,.0035,.7,he("#4a2412",.35),0,0,.012,{n:8}),it(.008,.66,.0012,he("#f2ecd9",.8),0,0,-.004)),i.add(s),{ik(r,a){let o=r.wp[r.ix.head],l=r.wp[r.ix["uparm.L"]],c=A(.035,1.02,0),h=o.clone().add(A(.045,-.105,.055)),u=A(.62,-.06,.78).normalize(),d=A(-.35,.9,.25).normalize(),f=d.clone().addScaledVector(u,-d.dot(u)).normalize(),p=u.clone().cross(f);e.quaternion.setFromRotationMatrix(new lt().makeBasis(p,u,f)),e.position.copy(h).addScaledVector(u,.17).addScaledVector(f,-.03),e.updateMatrixWorld(),r.grab("L",e.localToWorld(A(0,.3,0)),1,r.wp[r.ix["uparm.L"]].clone().add(A(.1,-.6,.25))),r.grip.L=.85+.1*Math.sin(a*9);let x=Math.sin(a*2.4+Math.sin(a*.9)),m=e.localToWorld(A(0,.035,.05)),g=p.clone().multiplyScalar(-1).addScaledVector(f,.18*Math.sin(a*.8)).normalize();s.quaternion.setFromUnitVectors(A(0,1,0),g),s.position.copy(m).addScaledVector(g,.12+.22*x);let v=s.position.clone().addScaledVector(g,.32);r.grab("R",v,1,r.wp[r.ix["uparm.R"]].clone().add(A(-.6,-.15,.15))),r.grip.R=.8},look:r=>null,eyes:.5}}},piano:{clip:"piano",set:"room",seat:1,at:()=>A(0,0,.2),yaw:-.75,cam:[2.7,1.75,.62,.2,.92],build(i,e){let t=new fe,n=he("#0f1012",.12);t.add(it(1.45,.95,.32,n,0,.48,.72,{b:.02}),it(1.45,.06,.3,n,0,.66,.47),it(1.45,.1,.03,n,0,.72,.6));for(let o of[-1,1])t.add(it(.05,.66,.28,n,o*.69,.33,.45));let s=new ln(Ns(.0225,.02,.15,.002,1),he("#f7f4ec",.2),52),r=new ln(Ns(.012,.018,.09,.002,1),he("#111",.3),52);t.add(s,r,it(.6,.05,.32,he("#241a14",.6),0,.46,-.05,{b:.02}));for(let o of[-1,1])t.add(ft(.02,.02,.45,n,o*.24,.22,-.05));t.rotation.y=-.75,t.position.set(0,0,.2),i.add(t);let a=new It;return{ik(o,l){let c=[];for(let[h,u]of[["L",1],["R",-1]]){let d=h==="L"?1.6:3.2,f=Math.floor(l*d),p=l*d-f,x=u*(.16+.2*Ue(f*1.7+u)),m=u*(.16+.2*Ue((f-1)*1.7+u)),g=zt(m,x,ge(p*1.8)),v=.03*Math.sin(si(p*1.4)*Re);o.hand(h,t.localToWorld(A(g,.765+v,.285)),1),o.grip[h]=.35+.12*Math.sin(l*11+u),p>.55&&c.push(g)}for(let h=0;h<52;h++){let u=(h-25.5)*.0265,d=c.some(f=>Math.abs(f-u)<.05&&h%2===0);a.position.set(u,.7-(d?.008:0),.43),a.updateMatrix(),s.setMatrixAt(h,a.matrix),a.position.set(u+.013,[2,6].includes(h%7)?-1:.714,.46),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0},look:()=>t.localToWorld(A(0,.7,.42))}}},guitar:{clip:"idle",set:"room",seat:1,seatH:.47,at:()=>A(0,0,.5),cam:[2.3,1.25,-.45,.35,.92],aim:"chest",build(i){ii(i,0,.5);let e=new fe,t=he("#c98a48",.25),n=new Mn;for(let s=0;s<=60;s++){let r=s/60*2*Re,a=Math.cos(r)*.24,o=(a<0?.19:.145)*Math.sqrt(Math.max(0,1-Math.pow(a/.24,2)))*(1-.24*Math.exp(-Math.pow((a-.045)/.06,2)));n[s?"lineTo":"moveTo"](Math.sign(Math.sin(r)||1)*o,a)}e.add(Ve(new dn(n,{depth:.09,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004}),t,0,0,-.045),Ve(new Nn(.047,32),he("#1a120b",.9),0,.05,.0502),it(.05,.42,.022,he("#3a2416",.4),0,.4,.045,{b:.006}),it(.066,.13,.018,he("#3a2416",.4),0,.67,.035),it(.13,.014,.012,he("#3a2416",.4),0,-.1,.054));for(let s=0;s<6;s++)e.add(ft(8e-4,8e-4,.72,On(),-.018+s*.0072,.25,.062,{n:5}));return i.add(e),{ik(s,r){e.position.set(-.09,.8,.5+.27),e.rotation.set(-.14,.1,-1.12),e.updateMatrixWorld();let a=Math.sin(r*7.4)*(.6+.4*Math.sin(r*1.85));s.hand("R",e.localToWorld(A(0+.055*a,-.02,.1)).add(A(-.07,.045,-.02)),1);let o=[.42,.5,.36,.46][Math.floor(r/2)%4],l=[.46,.42,.5,.36][Math.floor(r/2)%4],c=ge(r%2/.35);s.grab("L",e.localToWorld(A(0,zt(l,o,c),.03))),s.grip.L=.95,s.grip.R=.5},look:s=>Math.sin(s*.4)>.3?null:e.localToWorld(A(0,.4,.05))}}},drums:{clip:"drums",set:"room",seat:1,seatH:.5,at:()=>A(0,0,.2),cam:[2.9,1.55,-.45,.4,.95],build(i){let e=[],t=(a,o,l,c,h,u)=>{let d=new fe;d.add(ft(c,c,h,he(u,.25,.2),0,0,0),ft(c*.985,c*.985,.006,he("#f7f4ec",.5),0,h/2+.002,0),Ve(new nn(c,.008,8,40).rotateX(Re/2),On(),0,h/2,0)),d.position.set(a,o,l),i.add(d),e.push(d)};t(0,.68,.72,.17,.14,"#a32c26"),t(-.4,.72,.78,.15,.2,"#a32c26"),t(.4,.72,.78,.15,.2,"#a32c26");let n=ft(.28,.28,.36,he("#a32c26",.25,.2),0,.3,1.05,{r:[Re/2,0,0]});i.add(n,ft(.27,.27,.005,he("#f7f4ec",.5),0,.3,1.235,{r:[Re/2,0,0]}),ft(.17,.17,.45,he("#1c1c1e",.7),0,.25,.18));for(let a of[-1,1])i.add(ft(.01,.01,1.15,On(),a*.62,.57,.75,{n:8}));let s=[-1,1].map(a=>{let o=Ve(new Et(.03,.21,.022,40,1),he("#d8a93c",.22,1),a*.62,1.15,.75);return i.add(o),o}),r=[0,1].map(()=>{let a=ft(.005,.0075,.36,Dt("plank",1),0,0,0,{n:8});return i.add(a),a});return{ik(a,o){[["L",1,0],["R",-1,.5]].forEach(([l,c,h],u)=>{let d=o*2.7+h,f=Math.floor(d),p=d-f,x=w=>{let S=Ue(w*2.3+u*7);return S<.5?A(c*.05,.755,.74):S<.8?A(c*.4,.825,.78):A(c*.55,1.165,.75)},m=x(f),g=x(f-1),v=Math.sin(si(p)*Re),y=g.lerp(m,ge(p,0,.75)).add(A(0,.2*v,0)),_=y.clone().add(A(-c*-.06,.05+.05*v,-.3));a.grab(l,_),a.grip[l]=.95,r[u].position.copy(y).lerp(_,.45),r[u].quaternion.setFromUnitVectors(A(0,1,0),y.clone().sub(_).normalize()),m.y>1&&p<.4&&(s[c>0?1:0].rotation.z=.12*Math.sin(p*30)*(1-p*2))})},look:()=>A(0,.78,.75)}}},kick:{clip:"kick",set:"park",legs:0,once:1,len:4.6,cam:[4.6,1.35,1.15,.85,.75],build(i,e,t){let n=gc(i,0);return{time:s=>s%4.6*.82,ik(s,r){let a=r%4.6,o=2.62,l=s.wp[s.ix["toe.R"]].clone();!this.f0||Math.abs(a-o)<.02;let c=A(-.05,.11,.62),h=.11,u;if(a<o)u=c.clone();else if(Fr.kick){u=A(),Os("kick",0,a-o,u,n.quaternion),u.add(A(c.x,0,c.z)),n.position.copy(u),this.p=u;return}else{let d=a-o,f=9.5,p=4.2,x=h+p*d-4.9*d*d,m=2*p/9.8;if(d>m){let g=d-m,v=p*.55;x=h+v*g-4.9*g*g,x<h&&(x=h+Math.max(0,.3*Math.sin((g-2*v/9.8)*8)*Math.exp(-(g-2*v/9.8)*3)))}u=A(c.x+.3*d,Math.max(h,x),c.z+f*(1-Math.exp(-d*.55))/.55)}n.position.copy(u),n.rotation.x=a<o?0:(a-o)*14,this.p=u},look(){return this.p}}}},dribble:{clip:"idle",set:"park",legs:.8,cam:[3.2,1.3,-.5,.4,.95],build(i,e,t){let n=gc(i,1),s=1.55;return{ik(r,a){let o=a*s%1,l=o<.5?zt(.95,.12,1-Math.pow(1-o*2,1)*1+0):0,c=.12+(.95-.12)*(1-Math.pow(1-2*Math.abs(o-.5)*1,2)*1),h=.12+.83*(1-Math.pow(1-Math.abs(2*o-1),2)),u=A(-.3,h,.38);n.position.copy(u),n.rotation.x=a*3;let d=Math.max(.93,Math.min(1.12,h+.12));r.hand("R",A(-.28,Math.abs(2*o-1)>.72?h+.13:.98+.06*Math.cos(o*6.28),.3),1),r.grip.R=.12},look:()=>A(-.3,.5,.4)}}},pick:{clip:"pick",set:"room",legs:0,once:1,len:6.4,at:()=>A(0,0,.4),cam:[3.3,1.3,-.5,.35,.85],build(i){let e=new fe;return e.add(it(.4,.28,.3,Dt("plaster",1,1,{color:"#c79a63"}),0,.14,0,{b:.006}),it(.405,.002,.055,he("#e0c394",.5),0,.281,0)),i.add(e),{time:t=>Math.min(t,4.2),ik(t,n){let s=Math.min(n,4.7),r=t.hold("L",A()),a=t.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=A(0,0,.4+.42),c=A(.02,0,.4+.55),h=ge(s,2.1,2.6),u=ge(s,4.9,5.4),d=l.clone();s>=2.3&&s<5.25?(d=o.clone().add(A(0,-.16,.03)),d.y=Math.max(0,d.y)):s>=5.25&&(d=(this.e||c).clone().setY(0)),s>=2.3&&s<5.25&&(this.e=d.clone()),e.position.copy(d);let f=ge(s,1.3,2.1)*(1-ge(s,5.2,5.8));t.hand("L",d.clone().add(A(.235,.15,-.04)),f),t.hand("R",d.clone().add(A(-.235,.15,-.04)),f),t.grip.L=t.grip.R=.25},look:()=>e.position.clone().add(A(0,.2,0))}}},axe:{clip:"axe",set:"park",legs:0,cam:[3.7,1.4,-.5,.35,.95],build(i){let e=new fe;e.add(ft(.013,.016,.75,Dt("plank",1),0,.35,0,{n:12}),it(.03,.09,.17,he("#8a2f28",.35,.6),0,.71,.03,{b:.008}),it(.012,.1,.03,On(),0,.71,.125,{b:.004})),i.add(e),i.add(Ve(new Et(.24,.27,.4,28),Dt("bark",2,1),0,.2,.85),ft(.235,.235,.01,Dt("plank",1),0,.402,.85));let t=[-1,1].map(n=>{let s=Ve(new Et(.085,.085,.32,20,1,!1,n>0?0:Re,Re),Dt("bark",1,1),0,.565,.85);return i.add(s),s});return{ik(n,s){let r=n.hold("L",A()),a=n.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=s%2.2/2.2,c=ge(l,.05,.55)*(1-ge(l,.62,.76)),h=A(0,zt(.95,1.75,c),zt(.36,.02,c)),u=A(0,zt(-.25,.75,c),zt(1,-.65,c)).normalize();e.position.copy(h).addScaledVector(u,-.12),e.quaternion.setFromRotationMatrix(new lt().lookAt(A(),u,A(0,1,0))).multiply(Ft(1,0,0,-Re/2)),e.quaternion.setFromUnitVectors(A(0,1,0),u),n.grab("R",h.clone().addScaledVector(u,.14)),n.grab("L",h.clone().addScaledVector(u,-.06)),n.grip.L=n.grip.R=1;let d=s%4.4,f=d>1.67?ge(d,1.67,1.95):0;t.forEach((p,x)=>{let m=x?1:-1;p.position.set(m*f*.34,.565+.12*Math.sin(f*Re)-f*.3*(f>.99?1:f),.85),p.rotation.z=-m*f*1.4})},look:()=>A(0,.6,.85)}}},wave:{clip:"idle",legs:1,cam:[2.7,1.45,-.3,.3,1.12],gaze:"cam",smile:.8,build(){return{ik(i,e){let t=i.wp[i.ix["uparm.R"]],n=ge(e,0,.7),s=t.clone().add(A(-.2+.13*Math.sin(e*7),.43,.2));i.hand("R",s,n,t.clone().add(A(-.5,-.05,.1))),i.grip.R=.03;let r=i.ix["hand.R"];i.turn(r,Ft(0,0,1,.35*Math.sin(e*7-.6)*n))}}}},clap:{clip:"idle",legs:1,cam:[2.6,1.45,-.35,.35,1.1],gaze:"cam",smile:.8,build(){return{ik(i,e){let t=e*3.1%1,n=.045+.14*Math.pow(Math.abs(Math.cos(t*Re)),1.4),s=i.wp[i.ix.spine01].clone().add(A(0,-.08+.02*Math.sin(e*3),.36));i.hand("L",s.clone().add(A(n,0,-.04)),1),i.hand("R",s.clone().add(A(-n,.01,-.04)),1),i.grip.L=i.grip.R=.05}}}},sleep:{clip:"idle",set:"bedroom",lie:1,cam:[2.7,1.75,.75,.45,.55],shut:1,build(i,e){let t=Dt("cloth",3,3,{color:"#8fa6bd",rough:.95});t.side=ut;let n=new tt(1.72,1.45,60,50).rotateX(-Re/2),s=n.attributes.position,r=s.array.slice(),a=Ve(n,t,e.lie.x,.57,e.lie.z+.45);return i.add(a),{ik(o,l){let c=.5+.5*Math.sin(l*1.35);for(let h=0;h<s.count;h++){let u=r[h*3],d=r[h*3+2],f=Math.exp(-Math.pow(u/.31,4))*(.255+.018*c*Math.exp(-Math.pow((d+.55)/.3,2))-.05*ge(d,-.1,.35)*(1-ge(d,.42,.6)))+Math.exp(-Math.pow(u/.2,4)-Math.pow((d-.56)/.13,2))*.12,p=Math.max(0,Math.abs(u)-.8);s.setY(h,f+.012*Math.sin(u*14+d*5)+.01*Math.sin(d*17+u*4)-p*2.2)}s.needsUpdate=!0,n.computeVertexNormals()}}}},sit:{clip:"idle",set:"room",seat:1,at:i=>i.seat?i.seat.clone().setY(0):A(0,0,.1),seatH:.55,cam:[2.7,1.3,-.35,.3,.85],build(i,e){return e.seat||(Jh(i,0,.02).position.y=(e.gy||0)+.07),{ik(t,n){for(let[s,r]of[["L",1],["R",-1]]){let a=t.wp[t.ix["shin."+s]];t.hand(s,a.clone().add(A(r*.035,.165,-.19)),1),t.grip[s]=.28}}}}},laugh:{clip:"laugh",legs:0,cam:[2.7,1.45,-.3,.35,1.12],smile:1,mouth:i=>.35+.35*Math.abs(Math.sin(i*9))},cry:{clip:"cry",legs:0,cam:[2.5,1.4,-.4,.2,1.1],sad:1,shut:.6},sad:{clip:"cry2",legs:0,cam:[2.5,1.45,-.35,.25,1.15],sad:1},angry:{clip:"angry",legs:0,cam:[2.9,1.45,-.35,.35,1.1],frown:1,talk:1},jump:{clip:"jump",legs:0,cam:[3.6,1.2,-.4,.4,.95],set:"park",smile:.6,air:1},dance:{clip:"dance2",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},dance2:{clip:"dance",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},stretch:{clip:"stretch",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park"},exercise:{clip:"jacks",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park",air:1},box:{clip:"box",legs:0,cam:[3.3,1.35,-.5,.4,.98],grip:1.15,frown:.4}},gc=(i,e)=>{let t=Nr(256,128,(s,r,a)=>{if(s.fillStyle=e?"#d9762b":"#f7f7f4",s.fillRect(0,0,r,a),e){s.strokeStyle="#2a1a10",s.lineWidth=2.5,s.beginPath(),s.moveTo(0,a/2),s.lineTo(r,a/2);for(let o=0;o<4;o++)s.moveTo(o*64,0),s.lineTo(o*64,a);s.stroke()}else{s.fillStyle="#1d1f22";for(let o=0;o<4;o++)for(let l=0;l<5;l++){s.beginPath();let c=(l+.5*(o%2))*r/5+12,h=(o+.5)*a/4,u=1/Math.max(.35,Math.sin((o+.5)/4*Re));for(let d=0;d<6;d++)s.lineTo(c+Math.cos(d*1.257)*10*u,h+Math.sin(d*1.257)*10);s.fill()}}}),n=Ve(new Ze(.115,36,24),new kt({map:t,roughness:.45}),0,.115,.6);return i.add(n),n};function ja(i,e,t,n,s,r,a,o){return{ik(l,c){let[h,u]=t(c),d=typeof r=="function"?r(c):r,f=typeof a=="function"?-a(c):a*-Math.sin(c*2.2),p=l.gp;h.add(p),u.add(p);let x=u.clone().sub(h).normalize();if(l.turn(l.ix.spine05,Ft(1,0,0,d*.45)),l.turn(l.ix.spine03,Ft(1,0,0,d*.55)),l.turn(l.ix.spine03,Ft(0,1,0,f*.6)),l.turn(l.ix.spine01,Ft(0,1,0,f*.4)),i.position.copy(h),i.quaternion.setFromUnitVectors(A(0,1,0),x),o){let v=A(1,0,0).addScaledVector(x,-x.x).normalize();i.quaternion.setFromRotationMatrix(new lt().makeBasis(v,x,v.clone().cross(x)))}let m=h.clone().addScaledVector(x,n*l.H/1.75),g=h.clone().addScaledVector(x,s*l.H/1.75);l.grab("L",m),l.grab("R",g),l.grip.L=l.grip.R=.95,this.e=h,e&&e.forEach((v,y)=>{let _=(c*.9+Ue(y))%1;v.position.set(h.x+(Ue(y*3)-.5)*.5,.03+_*.16,h.z+(Ue(y*5)-.5)*.4),v.scale.setScalar(.07+_*.2),v.material.opacity=.14*Math.sin(_*Re)})},look(){return this.e||A(0,0,.8)}}}var Dr=(i,e,t,n)=>ft(i,i,e,t,0,0,0,{n:10,...n}),Ja=(i,e,t,n=0)=>A(n,t,e).applyQuaternion(i.wr[i.ix.head]).add(i.wp[i.ix.head]),$a=(i,e,t,n=.5)=>{i.position.copy(e).lerp(t,n),i.quaternion.setFromUnitVectors(A(0,1,0),t.clone().sub(e).normalize())},nd=i=>i.hold("L",A()).add(i.hold("R",A())).multiplyScalar(.5),Wf=(i,e,t,n,s,r,a,o)=>({ik(l,c){let h=Math.sin(c*a),u=Ja(l,t+.004*h,n+r[1]*h,s+r[0]*h);l.grab(e,u.clone().add(A(e==="R"?-.075:.075,-.045,.03))),l.grip[e]=.85,$a(i,l.hold(e,A()),u,.55)}}),G_=["#c9743f","#4f86b5","#d9b04a","#5f9a6a"];Object.assign(Xi,{tower:{clip:"kick",set:"park",legs:0,once:1,len:6.4,ahead:2.1,cam:[6.6,1.6,1.25,.8,.8],build(i){let e=gc(i,0),t=Array.from({length:10},(s,r)=>{let a=it(.3,.3,.3,he(G_[r%4],.7),0,0,0,{b:.012});return i.add(a),a}),n=2.62;return{time:s=>Math.min(s%6.4,3.7)*.82,ik(s,r){let a=r%6.4,o=A();Os("tower",0,Math.max(0,a-n),o,e.quaternion),e.position.copy(o).add(A(-.05,0,.62)),t.forEach((l,c)=>{Os("tower",c+1,Math.max(0,a-n),l.position,l.quaternion),l.position.add(A(-.05,0,.62))}),this.p=e.position.clone()},look(){return this.p}}}},bowl:{clip:"idle",set:"room",legs:.6,once:1,len:6.2,at:()=>A(-.1,0,-1.5),ahead:2.2,cam:[4.8,1.8,-.03,-.12,.35],smile:.7,build(i){let e=Ve(new Ze(.108,34,22),he("#28407e",.18,.1));i.add(e),i.add(it(1.15,.014,5.2,he("#dcb57c",.3),-.15,.014,.55,{b:.002}));let t=[[0,0],[.055,0],[.06,.06],[.045,.14],[.024,.22],[.022,.26],[.033,.31],[.03,.36],[0,.38]].map(l=>new ce(l[0],l[1])),n=new ws(new Ms(t.slice(1,-1)).getPoints(24),22),s=he("#fbf8f2",.25),r=he("#c3342c",.4),a=Array.from({length:10},()=>{let l=new fe;return l.add(Ve(n,s),Ve(new Et(.0235,.0245,.014,20),r,0,.235,0)),i.add(l),l}),o=1.55;return{ik(l,c){let h=c%6.2,u=l.gp,d=u.x+.02-.19,f=u.z+.62,p=ge(h,.2,.95)*(1-ge(h,1.05,1.55)),x=h<o?zt(.25,-1,p):.55*(1-ge(h,2.1,3)),m=ge(h,.7,1.45)*(1-ge(h,1.9,2.8));l.turn(l.ix.spine05,Ft(1,0,0,.62*m)),l.turn(l.ix.spine03,Ft(1,0,0,.35*m));let g=l.wp[l.ix["uparm.R"]],v=A(d,Math.max(.2,g.y-.56*Math.cos(x)),g.z+.56*Math.sin(x));if(h<o){let _=ge(h,1.3,1.55);v.lerp(A(d,.24,f),_)}l.grab("R",v,h<2.6?1:1-ge(h,2.6,3.2)),l.grip.R=h<o?.55:.25,h<o?l.hold("R",e.position).add(A(0,-.05,.02)):(Os("bowl",0,h-o,e.position,e.quaternion),e.position.add(A(d,.022,f)));let y=Math.max(0,h-o);a.forEach((_,w)=>{Os("bowl",w+1,y,_.position,_.quaternion),_.position.add(A(d,.022,f))}),this.p=h<o?A(d,.3,f+4):e.position.clone()},look(){return this.p}}}},domino:{clip:"idle",set:"dining",legs:1,len:6,at:()=>A(.3,0,.4),cam:[2.2,1.6,-.4,.35,.98],aim:"hands",smile:.6,build(i,e){let t=e.desk,n=Array.from({length:26},(s,r)=>{let a=it(.029,.06,.009,he(["#f4efe4","#d8463b","#3f7fb8","#e0ab35"][r%4],.35),0,0,0,{b:.0015});return i.add(a),a});return{ik(s,r){let a=r%6,o=Math.max(0,a-1.25),l=A(0,t.y,t.z-.18);n.forEach((f,p)=>{Os("domino",p,o,f.position,f.quaternion),f.position.add(l)});let c=l.clone().add(A(.66,.055,-.02)),h=ge(a,.4,1.15)*(1-ge(a,1.6,2.4)),u=A(.52,t.y+.22,t.z-.5).lerp(c,h);s.turn(s.ix.spine05,Ft(1,0,0,.2)),s.hand("L",u.add(A(.07,.03,-.05)),1),s.grip.L=.45,s.hand("R",A(.05,t.y+.04,t.z-.38),1),s.grip.R=.15;let d=0;for(;d<25&&Fr.domino&&o>.3+d*.069;)d++;this.p=n[d].position.clone()},look(){return this.p},spot:A(0,t.y+.1,t.z-.15)}}},sew:{clip:"idle",set:"room",seat:1,seatH:.55,at:i=>i.seat?i.seat.clone().setY(0):A(),cam:[2.1,1.4,-.4,.35,.95],aim:"chest",build(i){let e=new tt(.34,.3,14,12),t=e.attributes.position;for(let o=0;o<t.count;o++)t.setZ(o,.02*Math.sin(t.getX(o)*22)+.015*Math.sin(t.getY(o)*31)-.35*t.getX(o)*t.getX(o));e.computeVertexNormals();let n=Dt("cloth",2,2,{color:"#c9566b"});n.side=ut;let s=Ve(e,n),r=Dr(.0012,.05,On()),a=Ve(new Et(9e-4,9e-4,1,6),he("#fff",.8));return i.add(s,r,a),{ik(o,l){let c=o.gp,h=A(c.x+.05,.86,c.z+.36);s.position.copy(h),s.rotation.set(-1.05,0,.1),o.grab("L",h.clone().add(A(.13,-.02,-.02)));let u=l%2.2/2.2,d=ge(u,.25,.6)*(1-ge(u,.72,.98)),f=h.clone().add(A(-.02-.26*d,.03+.17*d,.01+.03*d));o.grab("R",f.clone().add(A(-.03,.015,-.01))),o.grip.R=.9,o.grip.L=.7,r.position.copy(f),r.rotation.set(.3,0,.9);let p=h.clone().add(A(-.02,.01,0)),x=f.distanceTo(p);a.scale.y=Math.max(.01,x),$a(a,p,f)},look:(o,l)=>A(l.gp.x+.04,.88,l.gp.z+.36)}}},shake:{clip:"idle",legs:1,cam:[2.7,1.45,-.25,.3,1.12],smile:.9,build(i,e){return{ik(t,n){let s=t.gyaw,r=ge(n,.3,1.1)*(1-ge(n%7,5.6,6.6)*(n>5?1:0)),a=t.gp.clone().add(A(Math.sin(s)*.37,1+.035*Math.sin(n*9)*ge(n,1.1,1.4)*(1-ge(n,3.4,4))*r,Math.cos(s)*.37));t.grab("R",a,r),t.grip.R=.3+.45*r}}}},dough:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.08],aim:"hands",build(i){let e=A(.52,.915,.55),t=he("#efdcb4",.75),n=Ve(new Ze(.12,40,26),t,e.x,e.y+.05,e.z);return i.add(n,Ve(new Nn(.27,40).rotateX(-Re/2),he("#fbf7ee",.95,0,{transparent:!0,opacity:.75}),e.x,e.y+.002,e.z,{c:!1})),{ik(s,r){let a=r*.75%1,o=Math.pow(Math.sin(a*Re),2),l=.07*Math.sin(a*2*Re);n.scale.set(1.05+.22*o,.62-.24*o,1+.28*o),n.position.set(e.x,e.y+.062-.02*o,e.z+l*.5),n.rotation.y=Math.floor(r*.75)*.8+a*.2,s.turn(s.ix.spine03,Ft(1,0,0,.1+.12*o));for(let[c,h]of[["L",1],["R",-1]])s.hand(c,A(e.x+h*.055,e.y+.15-.055*o,e.z-.12+l),1),s.grip[c]=.35},look:()=>e.clone(),spot:e.clone().add(A(0,.1,0))}}},plant:{clip:"plant",set:"garden",legs:0,cam:[3.2,1.25,-.5,.4,.62],build(i){let e=An(i,.02,.55,.55);return e.position.y=-.1,i.add(Ve(new Nn(.36,28).rotateX(-Re/2),Dt("sand",2,2,{color:"#6b4a32",rough:1,bump:4}),.02,.014,.55,{c:!1})),{ik(t,n){let s=.05*Math.sin(n*2.6);for(let[r,a]of[["L",1],["R",-1]])t.hand(r,A(.02+a*(.13+s*.6),.13+.03*Math.cos(n*2.6+a),.5+s*a),.9),t.grip[r]=.4},look:()=>A(.02,.1,.55)}}},planttree:{clip:"plant",set:"field",legs:0,cam:[3.6,1.3,-.5,.4,.72],build(i){return sc(i,.34,.5,1.25,.17).children.forEach((t,n)=>{n>0&&n<6&&(t.visible=!1)}),i.add(Ve(new Ze(.34,24,12),Dt("sand",2,2,{color:"#5d4029",rough:1,bump:4}),.34,-.03,.5,{s:[1,.32,1]})),{ik(t,n){let s=.05*Math.sin(n*2.2);for(let[r,a]of[["L",1],["R",-1]])t.hand(r,A(.3+a*(.15+s*.5),.16+.03*Math.cos(n*2.2+a),.45+s*a),.9),t.grip[r]=.35},look:()=>A(.34,.2,.5)}}},hat:{clip:"hat",legs:1,once:1,cam:[2.3,1.5,-.3,.35,1.3],smile:.8,build(i){let e=Dt("cloth",2,2,{color:"#2f4f77"}),t=new fe,n=Ve(new Ze(.105,30,16,0,7,0,Re/2),e,0,0,0,{s:[.96,.92,1.12]}),s=Ve(new Et(.1,.1,.007,30,1,!1,-Re/2,Re),e,0,.004,.085,{s:[.92,1,1.05]});return t.add(n,s),i.add(t),{time:r=>Math.min(r,2.75),ik(r,a){let o=Ja(r,.004,.064),l=ge(a,1.2,1.75);if(a<1.75&&a>.45){let c=nd(r).add(A(0,.02,0));t.position.copy(c).lerp(o,l)}else t.position.copy(a<=.45?nd(r).add(A(0,.05,.05)):o);t.quaternion.copy(r.wr[r.ix.head]),r.grip.L=r.grip.R=a<2?.7:.3}}}},fish:{clip:"idle",set:"beach",legs:1,at:()=>A(0,0,-6.6),yaw:Re*.86,cam:[4.4,1.75,.75,.35,1.05],build(i){let e=Ve(new Et(.004,.013,2.3,10),Dt("plank",1,1,{color:"#8a5a34"})),t=Ve(new Et(.0022,.0022,1,6),he("#eef3f6",.4)),n=Ve(new Ze(.045,16,12),he("#e0392f",.35));return i.add(e,t,n),{ik(s,r){let a=s.gp,o=.22*Math.pow(Math.max(0,Math.sin(r*.8)),8),l=A(a.x+.02,1.02,a.z-.36),c=A(.16,.62+o,-1).normalize(),h=l.clone().addScaledVector(c,2.1);e.position.copy(l).addScaledVector(c,.95),e.quaternion.setFromUnitVectors(A(0,1,0),c),s.grab("R",l.clone().addScaledVector(c,.1)),s.grab("L",l.clone().addScaledVector(c,-.13)),s.grip.L=s.grip.R=.95,n.position.set(h.x+.1,.05+.025*Math.sin(r*2.3)-o*.3,h.z-3.2),t.scale.y=n.position.distanceTo(h),$a(t,h,n.position),this.b=n.position},look(){return this.b||A(0,0,-12)}}}},film:{clip:"idle",legs:1,cam:[2.3,1.5,-.55,-.1,1.25],build(i){let e=new fe;return e.add(it(.155,.076,.01,he("#15171a",.2,.4),0,0,0,{b:.004}),ft(.011,.011,.004,he("#2b3340",.05,.6),-.055,.018,.007,{r:[Re/2,0,0]})),i.add(e),{ik(t,n){let s=.35*Math.sin(n*.55);t.turn(t.ix.spine03,Ft(0,1,0,s*.5));let r=Ja(t,.36,-.02);e.position.copy(r),e.rotation.set(0,t.gyaw+s*.5,0),e.updateMatrixWorld(),t.grab("R",e.localToWorld(A(-.085,-.012,-.012))),t.grab("L",e.localToWorld(A(.085,-.012,-.012))),t.grip.L=t.grip.R=.6,this.p=r},look(){return this.p}}}},text:{clip:"idle",legs:1,cam:[1.9,1.5,-.4,.3,1.28],aim:"chest",build(i){let e=new fe;return e.add(it(.074,.152,.009,he("#15171a",.2,.4),0,0,0,{b:.004}),Ve(new tt(.066,.14),new Vt({color:"#dfeaf6"}),0,0,.0052,{c:!1,v:!1})),i.add(e),{ik(t,n){let s=t.wp[t.ix.spine01].clone().add(A(-.02,.02,.31).applyAxisAngle(A(0,1,0),t.gyaw));e.position.copy(s),e.rotation.set(-.75,t.gyaw+Re,0,"YXZ"),t.grab("L",s.clone().add(A(.03,-.035,0))),t.grab("R",s.clone().add(A(-.045+.012*Math.sin(n*9),-.01+.03*Math.sin(n*5.3),.012))),t.grip.L=.75,t.grip.R=.5,this.c=s},look(){return this.c}}}},teeth:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.35,.3,1.42],aim:"head",build(i){let e=new fe;return e.add(Dr(.005,.17,he("#3a9bd0",.35)),it(.012,.028,.012,he("#fff",.8),.007,.075,0,{b:.003})),i.add(e),{...Wf(e,"R",.118,-.032,-.005,[.02,.006],15),post(t,n){t.face[t.fi.wide]=.7,t.face[t.fi.jaw]=.09}}}},shave:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.45,.25,1.42],aim:"head",build(i){let e=new fe;return e.add(Dr(.007,.12,he("#2c3440",.3)),it(.042,.012,.014,On(),0,.062,0,{b:.003})),i.add(e),Wf(e,"R",.082,-.055,-.062,[.006,.034],2.6)}},comb:{clip:"idle",set:"bedroom",legs:1,cam:[1.8,1.6,-.45,.3,1.42],aim:"head",smile:.5,build(i){let e=new fe;e.add(it(.012,.17,.006,he("#5a2f1c",.4),0,0,0,{b:.002}));for(let t=0;t<15;t++)e.add(it(.03,.0025,.003,he("#5a2f1c",.4),-.018,-.075+t*.0107,0,{b:.001}));return i.add(e),{ik(t,n){let s=n*.65%1,r=s<.7?s/.7:1-(s-.7)/.3,a=s<.7?0:.05*Math.sin((s-.7)/.3*Re),o=.55-r*1.75,l=Ja(t,.06-r*.16,.135-.1*r*r+a,-.05-.035*r-a);t.grab("R",l.clone().add(A(-.035,0,.015)),1,t.wp[t.ix["uparm.R"]].clone().add(A(-.6,.05,.1))),t.grip.R=.8,$a(e,t.hold("R",A()),l,.6)}}}},archery:{clip:"idle",set:"park",legs:1,cam:[4,1.45,.95,.6,1.05],build(i){let e=Dt("plank",1),t=new fe,n=new ts([A(0,-.72,-.18),A(0,-.45,-.03),A(0,0,0),A(0,.45,-.03),A(0,.72,-.18)]);t.add(Ve(new Ts(n,40,.012,8),e)),i.add(t);let s=[0,1].map(()=>{let a=Ve(new Et(.0022,.0022,1,6),he("#f4efe2",.6));return i.add(a),a}),r=new fe;return r.add(Dr(.0045,.74,e),Ve(new hn(.01,.03,8),On(),0,.385,0),it(.028,.07,.002,he("#c9402f",.7),0,-.33,0,{b:8e-4})),i.add(r),{ik(a,o){let l=o%5,c=ge(l,.6,2.2),h=l>2.7,u=a.gp,d=A(u.x-.62,1.36,u.z+.1),f=A(-1,.02,0).normalize(),p=d.clone().addScaledVector(f,-.22-.44*c*(h?0:1)-(h?.32*(1-ge(l,3,3.8)):0));a.turn(a.ix.spine05,Ft(0,1,0,-1.05)),a.grab("R",d),a.grab("L",h?d.clone().addScaledVector(f,-.5+.25*ge(l,3,4)):p),a.grip.R=.95,a.grip.L=h?.3:.9,t.position.copy(d),t.rotation.set(0,-Re/2,0);let x=h?d.clone().addScaledVector(f,-.18):p;s.forEach((v,y)=>{let _=d.clone().add(A(.18,y?.72:-.72,0));v.scale.y=_.distanceTo(x),$a(v,_,x)});let m=h?(l-2.7)*22:0,g=x.clone().addScaledVector(f,.35+m);r.visible=l>.35&&m<30,r.position.copy(g),r.quaternion.setFromUnitVectors(A(0,1,0),f)},look:(a,o)=>A(o.gp.x-6,1.4,o.gp.z)}}},rake:{clip:"idle",set:"garden",legs:1,cam:[4.1,1.45,-.35,.4,.82],build(i){let e=new fe,t=Dt("plank",1),n=he("#4e6a45",.5,.4);e.add(ft(.012,.012,1.5,t,0,.79,0,{n:12}),it(.36,.022,.022,n,0,.05,0,{b:.006}));for(let o=0;o<11;o++)e.add(ft(.004,.003,.09,n,-.17+o*.034,.005,.012,{n:6}));i.add(e);let s=new ln(new Nn(.035,7),he("#c9812f",.8,0,{side:ut}),70),r=new It,a=new Le;for(let o=0;o<70;o++)r.position.set((Ue(o)-.5)*1.5,.03+.03*Ue(o*2),.55+Ue(o*3)*.8),r.rotation.set(-1.4+Ue(o*5)*.8,Ue(o*7)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,a.set(["#c9812f","#a8542a","#d9a93f"][o%3]));return s.castShadow=!0,i.add(s),ja(e,null,o=>{let l=o*.55%1,c=l<.62?ge(l,0,.62):1-ge(l,.62,1);return[A(-.03,.05+(l>.62?.12*Math.sin((l-.62)/.38*Re):0),1.25-.6*c),A(.16,1.2,.28-.05*c)]},1.18,.74,.24,.05)}},vacuum:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.1,1.45,-.35,.4,.82],build(i){let e=new fe,t=he("#b43a34",.3),n=he("#22252a",.4);return e.add(ft(.014,.014,1.12,On(),0,.6,0,{n:14}),it(.3,.07,.2,n,0,.035,.02,{b:.02}),ft(.06,.07,.34,t,0,.42,.05),it(.03,.16,.03,n,0,1.17,-.02,{b:.01})),i.add(e),ja(e,null,s=>{let r=Math.sin(s*1.7);return[A(-.05+.3*Math.sin(s*.5),0,.85+.3*r),A(.14,1.05,.3+.12*r)]},1.13,.8,.22,.05)}},iron:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.1),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i){i.add(it(1.25,.035,.36,Dt("cloth",4,2,{color:"#d8dde4"}),0,.88,.66,{b:.015}));for(let r of[-1,1])i.add(ft(.013,.013,1.12,On(),0,.44,.66,{r:[0,0,r*.72],n:10}));let e=Dt("cloth",4,2,{color:"#6d9ac4"});i.add(it(.62,.012,.42,e,.02,.905,.66,{b:.005}));let t=new fe,n=new Mn;n.moveTo(-.05,-.1),n.lineTo(.05,-.1),n.quadraticCurveTo(.055,.04,0,.13),n.quadraticCurveTo(-.055,.04,-.05,-.1),t.add(Ve(new dn(n,{depth:.05,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005}).rotateX(-Re/2),he("#e6e9ee",.3)),it(.024,.024,.13,he("#2f6fa8",.4),0,.105,.02,{b:.01}),it(.024,.06,.02,he("#2f6fa8",.4),0,.075,.07,{b:.006})),i.add(t);let s=hd(i,A(0,.94,.66),7,.8);return{ik(r,a){let o=.2*Math.sin(a*1.5),l=.66+.09*Math.sin(a*.75);t.position.set(o,.915,l),t.rotation.y=-Re/2+.12*Math.cos(a*.75),t.updateMatrixWorld(),r.turn(r.ix.spine03,Ft(1,0,0,.12)),r.grab("R",t.localToWorld(A(0,.108,.02))),r.hand("L",A(.27,.94,.52),1),r.grip.R=.95,r.grip.L=.15,s(a),this.p=t.position},look(){return this.p},spot:A(0,1,.62)}}},wipe:{clip:"idle",set:"dining",legs:1,at:()=>A(0,0,.44),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i,e){let t=e.desk||A(0,.75,.95),n=it(.15,.022,.12,Dt("cloth",2,2,{color:"#e0b83f"}),0,0,0,{b:.01});return i.add(n),{ik(s,r){let a=A(-.05+.27*Math.cos(r*2.2),t.y+.012,t.z-.17+.09*Math.sin(r*2.2)+.03*Math.sin(r*.6));n.position.copy(a),n.rotation.y=.3*Math.sin(r*2.2),s.turn(s.ix.spine05,Ft(1,0,0,.22)),s.turn(s.ix.spine03,Ft(1,0,0,.16)),s.hand("R",a.clone().add(A(0,.055,-.1)),1),s.hand("L",A(.34,t.y+.05,t.z-.33),1),s.grip.R=.25,s.grip.L=.15,this.p=a},look(){return this.p},spot:A(0,t.y+.1,t.z-.1)}}},pray:{clip:"idle",legs:1,cam:[2.2,1.48,-.35,.3,1.2],shut:.8,build(){return{ik(i,e){let t=i.wp[i.ix.spine01].clone().add(A(0,.03+.004*Math.sin(e*1.2),.27).applyAxisAngle(A(0,1,0),i.gyaw));for(let[n,s]of[["L",1],["R",-1]]){let r=A(s*.085,0,0).applyAxisAngle(A(0,1,0),i.gyaw);i.hand(n,t.clone().add(r),1,i.wp[i.ix["uparm."+n]].clone().add(A(s*.2,-.7,-.05))),i.grip[n]=.12}i.turn(i.ix.head,Ft(1,0,0,.22))}}}},umbrella:{clip:"walk",go:1,set:"street",cam:[4.1,1.45,.95,.4,1.1],travel:1,build(i){let e=new fe,t=new Ze(.62,8,8,0,7,0,1.12),n=Dt("cloth",3,3,{color:"#b5342f"});return n.side=ut,e.add(Ve(t,n,0,.32,0,{s:[1,.8,1]}),Dr(.008,.95,he("#2a2320",.4))),e.children[1].position.y=.36,i.add(e),{ik(s,r){let a=s.gdir||0,o=s.wp[s.ix["uparm.R"]].clone().add(A(.07,-.2+.012*Math.sin(r*5.7),.3).applyAxisAngle(A(0,1,0),a));s.grab("R",o),s.grip.R=.95,e.position.copy(o),e.rotation.set(.1,0,.03*Math.sin(r*2.8))}}}},swat:{clip:"swat",legs:.8,cam:[2.7,1.5,-.4,.35,1.18],build(i){let e=Ve(new Ze(.006,8,6),he("#111",.5));return i.add(e),{ik(t,n){let s=Ja(t,.3,.02);e.position.copy(s).add(A(.2*Math.sin(n*2.9)+.05*Math.sin(n*17),.13*Math.sin(n*3.7)+.03*Math.sin(n*23),.1*Math.cos(n*2.3))),this.p=e.position},look(){return this.p}}}},baby:{clip:"idle",legs:1,cam:[2.1,1.5,-.4,.3,1.2],smile:.9,build(i){let e=new fe,t=Dt("cloth",3,3,{color:"#f2d9b8"});e.add(Ve(new ys(.075,.2,8,24).rotateZ(Re/2),t,.02,0,0,{s:[1,.95,1]}),Ve(new Ze(.057,26,20),he("#d9a27c",.6),-.165,.03,.012),Ve(new Ze(.0615,26,18,0,7,0,1.5),he("#e9bf8f",.9),-.172,.034,.004,{r:[0,0,.9]}));for(let n of[-1,1])e.add(Ve(new nn(.008,.0014,6,14,Re),he("#5a3324",.8),-.168+n*.019,.034,.0675,{r:[0,0,Re],c:!1}));return i.add(e),{ik(n,s){let r=n.wp[n.ix.spine01].clone().add(A(0,-.07,.21)),a=.09*Math.sin(s*1.5);n.turn(n.ix.spine05,Ft(0,1,0,a)),e.position.copy(r).add(A(a*.4,.01*Math.sin(s*3),0)),e.rotation.set(-.35,0,-.16+a*.4),n.hand("R",e.position.clone().add(A(.07,-.075,-.02)),1,n.wp[n.ix["uparm.R"]].clone().add(A(-.3,-.6,.1))),n.hand("L",e.position.clone().add(A(-.03,-.085,.05)),1,n.wp[n.ix["uparm.L"]].clone().add(A(.35,-.6,.05))),n.grip.L=n.grip.R=.45,this.c=e.position},look(){return this.c.clone().add(A(-.15,.04,.02))}}}},throw:{clip:"throw",set:"park",legs:0,once:1,cam:[4.6,1.4,1.05,.75,.95],build(i){let e=gc(i,1);return e.scale.setScalar(.72),id(e,3.4,1.5,A(-.15,.32,1),9,0,"throw")}},frisbee:{clip:"frisbee",set:"beach",legs:0,once:1,cam:[4.6,1.4,.85,.6,.95],build(i){let e=Ve(new Et(.13,.125,.022,36),he("#e2542f",.35));return i.add(e),id(e,4.6,1.9,A(-.1,.2,1),7,1)}},pitch:{clip:"pitch",set:"park",legs:0,once:1,cam:[4.4,1.4,1,.7,.95],build(i){let e=Ve(new Ze(.037,20,14),he("#f8f6f0",.6));return i.add(e),id(e,5,2.85,A(0,.1,1),16,0,"pitch")}},toss:{clip:"idle",set:"park",legs:1,cam:[2.8,1.45,-.4,.35,1.1],smile:.7,build(i){let e=Ve(new Ze(.04,22,16),he("#d8382f",.4));return i.add(e),{ik(t,n){let s=n%1.15/1.15,r=t.gp,a=A(r.x-.2,1.08,r.z+.36);t.grab("R",a.clone().add(A(0,s<.14?-.06+s*.9:s>.88?-(s-.88)*.5:0,0)));let o=si((s-.12)/.78);e.position.copy(a).add(A(0,.045+3*o*(1-o)*.72,0)),(s<.12||s>.9)&&e.position.copy(t.hold("R",A())).add(A(0,.04,0)),t.grip.R=.35,this.p=e.position},look(){return this.p}}}},golf:{clip:"golf",set:"park",legs:0,once:1,cam:[4,1.35,-.35,.2,.9],build(i){let e=new fe;e.add(Dr(.007,.98,On()),it(.1,.035,.045,he("#2b2f36",.3,.6),.03,-.49,.01,{b:.01}),ft(.011,.012,.24,he("#1b1b1d",.8),0,.4,0)),i.add(e);let t=Ve(new Ze(.0215,16,12),he("#fff",.4),0,.022,.55);return i.add(t),{time:n=>n%5.2*.95,ik(n,s){let r=s%5.2,a=nd(n),o=n.wp[n.ix.spine01],l=a.clone().sub(o).normalize();l.y>-.2;let c=r*.95,h=l.clone().lerp(A(0,-1,.22),c<1.5?.65:.12).normalize();e.position.copy(a).addScaledVector(h,.32),e.quaternion.setFromUnitVectors(A(0,1,0),h.clone().negate()),n.grab("L",a.clone().addScaledVector(h,-.03)),n.grab("R",a.clone().addScaledVector(h,.06)),n.grip.L=n.grip.R=.98;let u=r-2.95;u>0?t.position.set(u*17,.022+u*9-4.9*u*u*1.2,.55):t.position.set(0,.022,.55),t.visible=t.position.y>0}}}},weights:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.5),cam:[4.3,1.4,-.35,.35,1.22],frown:.4,build(i){let e=new fe,t=he("#1d1f23",.5,.3);e.add(ft(.014,.014,1.7,On(),0,0,0,{r:[0,0,Re/2],n:14}));for(let n of[-1,1])for(let[s,r]of[[.7,.2],[.75,.16]])e.add(ft(r,r,.045,t,n*s,0,0,{r:[0,0,Re/2],n:36}));return i.add(e),{ik(n,s){let r=s%3.4/3.4,a=ge(r,.08,.42)*(1-ge(r,.62,.95)),o=n.gp,l=n.H*(.83+.345*a),c=o.z+.2-.13*a;e.position.set(o.x,l+.004*Math.sin(s*30)*a,c);for(let[h,u]of[["L",1],["R",-1]])n.grab(h,A(o.x+u*.31,l,c),1,n.wp[n.ix["uparm."+h]].clone().add(A(u*.45,-.5,.2))),n.grip[h]=1.05}}}},flex:{clip:"flex",legs:0,cam:[3.3,1.4,-.35,.35,1.02],grip:1.1},scared:{clip:"scared",legs:.7,cam:[2.6,1.48,-.35,.3,1.15],scare:1},cold:{clip:"cold",legs:.7,set:"park",cam:[2.6,1.48,-.35,.3,1.15],sad:.3,build(i){return{ik(e,t){e.turn(e.ix.spine03,Ft(0,0,1,.012*Math.sin(t*48)))}}}},joy:{clip:"joy",legs:.6,cam:[3.1,1.42,-.35,.35,1.08],smile:1.3},argue:{clip:"argue",legs:.8,cam:[2.6,1.46,-.3,.3,1.15],frown:1,talk:1},hang:{clip:"idle",set:"room",legs:1,yaw:Re,at:()=>A(-.42,0,-1.95),cam:[2.9,1.6,.7,.3,1.4],build(i){let e=new fe;return e.add(it(.36,.46,.03,Dt("plank",1),0,0,0),Ve(new tt(.29,.39),he("#e9d9b0",.8),0,0,.018),ft(.07,.07,.002,he("#cf5b3c",.8),.07,.03,.02,{r:[Re/2,0,0]})),i.add(e),{ik(t,n){let s=n%9,r=ge(s,.3,1.8),a=.09*Math.sin(s*2.6)*(1-ge(s,3.2,5.6))*r,o=A(-.36,zt(1.25,1.62,r),zt(-2.25,-2.55,r));e.position.copy(o),e.rotation.set(0,0,a),e.updateMatrixWorld();let l=ge(s,6.2,7.4);for(let[c,h]of[["L",-1],["R",1]])t.grab(c,e.localToWorld(A(h*.185,-.03,.02)),1-l),t.grip[c]=.5},look:()=>A(-.36,1.58,-2.55)}}},march:{clip:"march",set:"street",legs:0,cam:[3.9,1.35,-.5,.35,.95],grip:.9},yoga:{clip:"yoga",set:"park",legs:0,cam:[3.6,1.1,-.9,-.3,.5],build(i){return i.add(it(.75,.012,2.1,he("#7a5aa8",.9),0,.02,.1,{b:.005})),{ik(e){e.grip.L=e.grip.R=.05}}}},lunge:{clip:"lunge",set:"park",legs:0,cam:[3.8,1.25,-.5,.35,.85],grip:.8},taichi:{clip:"taichi",set:"park",legs:0,cam:[3.9,1.35,-.35,.4,.95],grip:.12},hop:{clip:"hop",set:"park",legs:0,cam:[3.7,1.25,-.4,.4,.9],air:1,smile:.8},traffic:{clip:"traffic",set:"street",legs:.4,cam:[3.6,1.45,-.35,.3,1.05],grip:.08}});function id(i,e,t,n,s,r,a){let o=null,l=null;return{time:c=>c%e,ik(c,h){let u=h%e;if(u<t){c.hold("R",i.position),i.position.y+=r?.02:.03,c.grip.R=.7;let d=c.gp;o=A(d.x-.25,(c.gy||0)+1.65,d.z+.45),t-u<.12&&i.position.lerp(o,ge(1-(t-u)/.12))}else{let d=u-t,f=n.clone().normalize(),p=o||A(-.25,1.65,.45);if(a&&Fr[a]){Os(a,0,d,i.position,i.quaternion),i.position.add(A(p.x,0,p.z)),c.grip.R=.15,this.p=i.position;return}i.position.copy(p).addScaledVector(f,s*d),i.position.y-=(r?.9:4.9)*d*d,i.position.y=Math.max(i.position.y,.1),c.grip.R=.15}i.rotation.y=r?h*18:0,i.rotation.x=r?.1:h*9,this.p=i.position},look(){return this.p}}}function Xf(i,e,t,n,s){let r=/code|program|develop|software|app/.test(s||"");i.fillStyle=r?"#12161f":"#fff",i.fillRect(0,0,e,t),i.fillStyle=r?"#1d2432":"#e8ecf2",i.fillRect(0,0,e,30);let a=0,o=11,l=Math.max(0,Math.floor(n/34)-o+2);for(let c=0;c<o;c++){let h=c+l,u=20+Math.floor(Ue(h*3.3)*16),d=Math.min(u,n-h*34);if(d<=0)break;let f=26+(r?Math.floor(Ue(h)*3)*22:0);for(let p=0;p<d;p++){let x=Math.floor(p/5),m=Ue(h*13+x);i.fillStyle=r?["#7fd1ff","#ffb86b","#9be38a","#d7deea"][m*4|0]:"#30353d",Ue(h*7+p)>.13&&i.fillRect(f,52+c*31,10,r?5:4),f+=14}(c===o-1||n-h*34<u)&&(i.fillStyle=r?"#fff":"#1f5fd0",n%10<6&&i.fillRect(f+2,42+c*31,3,18))}}function qf(i,e,t){let n=String(e||"").toLowerCase(),s=i.board,r=1650,a=640,o=[],l=(...x)=>o.push(x),c=(x,m,g,v,y=1)=>{let _=x;for(let w=0;w<v;w++){let S=[],M=22*y;for(let b=0;b<=5;b++)S.push(_+M*(b/5)*.8,m-13*y*Math.abs(Math.sin(b*1.4+w*2.3))-(Ue(w*3.1)>.6&&b===1?13*y:0));o.push(S),_+=M+(Ue(w*5)>.78?16*y:3)}},h=(x,m,g,v,y,_=g)=>{let w=[];for(let S=0;S<=28;S++){let M=v+(y-v)*S/28;w.push(x+Math.cos(M)*g,m+Math.sin(M)*_)}o.push(w)},u=[];if(/math|algebra|number|geometry|equation|calcul/.test(n)){u=[["a\xB2 + b\xB2 = c\xB2",90,120,74]],l(180,540,180,240),l(180,240,600,540),l(600,540,180,540),l(180,500,220,500,220,540),l(820,200,1200,200),l(820,540,820,170),l(780,500,1280,500);{let x=[];for(let m=0;m<=40;m++)x.push(820+m*11,500-Math.pow(m/40,2)*300);o.push(x)}u.push(["a",130,400,54],["b",380,600,54],["c",420,370,54],["y = x\xB2",1290,240,56])}else if(/scien|biolog|cell|chem|physic|plant/.test(n)){u=[["Cell",90,120,78]],h(480,350,260,0,6.283,190),h(480,350,80,0,6.283,64),h(500,356,26,0,6.283);for(let x=0;x<5;x++)h(330+x*75,240+x*97%220,30,0,6.283,15);l(570,330,860,220),l(720,470,890,500),u.push(["nucleus",880,230,54],["membrane",905,515,54]),h(1370,330,34,0,6.283);for(let x=0;x<3;x++){let m=[];for(let g=0;g<=40;g++){let v=g/40*6.283,y=Math.cos(v)*170,_=Math.sin(v)*56,w=x*1.047;m.push(1370+y*Math.cos(w)-_*Math.sin(w),330+y*Math.sin(w)+_*Math.cos(w))}o.push(m)}}else if(/english|alphabet|letter|grammar|language|bangla/.test(n))u=[["A a",110,230,150],["B b",470,230,150],["C c",830,230,150],["The cat sat on the mat.",110,470,80]],l(100,500,1e3,500),l(1200,180,1500,180,1500,420,1200,420,1200,180);else if(/histor|geograph|map|world|earth/.test(n)){u=[["The Earth",90,120,74]],h(470,370,210,0,6.283);for(let x of[.35,.7])h(470,370,210*x,0,6.283,210);l(260,370,680,370),l(290,270,650,270),l(290,470,650,470),u.push(["equator",730,385,54]),l(690,370,720,370)}else if(/code|program|comput/.test(n))u=[["for i in range(3):",100,170,72],["    print(i)",100,280,72],["0",980,170,72],["1",980,270,72],["2",980,370,72]];else{let x=String(e||"").replace(/[^\p{L}\p{N} ,.!?'-]/gu,"").trim().slice(0,26);u=[[x?x[0].toUpperCase()+x.slice(1):"Lesson 1",90,130,80]],l(90,160,90+Math.max(300,x.length*40),160),c(90,270,0,26,1.25),c(90,360,0,22,1.25),c(90,450,0,24,1.25),h(1330,320,130,0,6.283),l(1330,190,1330,320,1440,390)}let d=x=>{let m=[0,0];return s.redo(g=>{g.globalAlpha=1,g.fillStyle="#1f4037",g.fillRect(0,0,r,a);for(let y=0;y<14;y++)g.fillStyle="rgba(255,255,255,.012)",g.beginPath(),g.ellipse(Ue(y)*r,Ue(y*2)*a,260,60,Ue(y)*3,0,7),g.fill();g.strokeStyle=g.fillStyle="#f3f1e8",g.lineWidth=5,g.lineCap=g.lineJoin="round",o.items||(o.items=[...o.map(y=>{let _=0,w=y[0];for(let S=2;S<y.length;S+=2)_+=Math.hypot(y[S]-y[S-2],y[S+1]-y[S-1]),w=Math.min(w,y[S]);return{p:y,l:Math.max(_,1),x:w}}),...u.map(y=>({w:y,l:y[0].length*y[3]*.75,x:y[1]}))].sort((y,_)=>Math.floor(y.x/420)-Math.floor(_.x/420)||(_.w?1e6-_.w[2]:_.l)-(y.w?1e6-y.w[2]:y.l)));let v=x*o.items.reduce((y,_)=>y+_.l,0);for(let y of o.items){if(v<=0)break;if(y.w){let _=y.w,w=Math.min(_[0].length,Math.ceil(v/y.l*_[0].length));g.font=`${_[3]}px "Segoe Print","Comic Sans MS","Noto Sans Bengali",cursive`,g.fillText(_[0].slice(0,w),_[1],_[2]);let S=Math.min(1,v/y.l)*_[0].length;m=[_[1]+g.measureText(_[0].slice(0,w-1)).width+(S-w+1)*_[3]*.5,_[2]-_[3]*.3*Math.abs(Math.sin(v*.05))]}else{let _=y.p,w=Math.min(v,y.l);g.beginPath(),g.moveTo(_[0],_[1]);for(let S=2;S<_.length&&w>0;S+=2){let M=Math.hypot(_[S]-_[S-2],_[S+1]-_[S-1])||1,b=Math.min(1,w/M),I=_[S-2]+(_[S]-_[S-2])*b,C=_[S-1]+(_[S+1]-_[S-1])*b;g.lineTo(I,C),m=[I,C],w-=M}g.stroke()}v-=y.l}}),[(m[0]/r-.5)*i.bw,(.5-m[1]/a)*1.28]},f=-1,p=[0,0];return t&&d(1),x=>{let m=Math.round(x*150);return m!==f&&(f=m,p=d(m/150)),p}}var Yf={day:[1,"#fff4e2",3.1,"#dfe9f5","#9b8a76",1.15,1],sunset:[1.05,"#ffb877",3.2,"#c9b6d6","#9a6f56",.95,1],night:[.92,"#ffd9a8",1.7,"#5a6d9c","#3a3440",.85,.6],storm:[1.05,"#e6edf2",1.5,"#b9c6cf","#6d6a63",1.25,.1],mist:[1,"#fff6ea",2,"#dfe6e8","#9a948a",1.3,.4]};async function V_(i){for(let[e,t]of i.cast.entries())await jf(t.id,t.look||{},i.cast.slice(0,e).filter(n=>Ur(n.id,n.look)===Ur(t.id,t.look)).length);return ep(i)}function ep(i){qa(i.seed||7);let e=new fe,t=new _s;e.userData={};let n=Xi[i.cast[0]?.acts[0]?.a]||Xi.stand,s=i.time||"day",r=/park|garden|field|street|beach|market|forest|antarctica|campus|carnival|lighthouse|cabin|lakehouse|boat/.test(i.set);{let y=i.cast.flatMap(_=>_.acts).map(_=>Xi[_.a]).find(_=>_&&/kitchen|dining|classroom|office|bedroom/.test(_.set||"")&&_!==Xi.drink);y&&i.set!==y.set&&!(/^(cafe|library)$/.test(i.set)&&/dining|office/.test(y.set))&&(i.set==="office"&&y.set==="dining"||(H_.test(i.set)&&/dining|office/.test(y.set)?i.desk=1:i.set=y.set))}{let y=7;for(let _ of String(i.set))y=y*31+_.charCodeAt(0)>>>0;qa(y)}if(W_(i.set)(e,{time:s,night:s==="night",dusk:s==="sunset",low:i.low,...i.opt}),i.desk){let y=Xe("plank",2,1),_=/street|market/.test(i.set)?.12:0;for(let M of[...e.children])M.userData.front&&e.remove(M);let w=qn(e,0,.95,1.5,.85,.75,y),S=ii(e,0,.3,0,y);w.position.y=S.position.y=_,w.userData.near=S.userData.near=1,Object.assign(e.userData,{desk:A(0,.75+_,.95),seat:A(0,.48+_,.28),stand:A(0,0,.32)})}i.set==="mall"&&i.cast.some(y=>y.acts.some(_=>_.a==="shop"))&&(Ir(e,0,.72,2.1),e.userData.stand=A(0,0,.08),e.userData.bin=A(0,.9,.68)),qa(i.seed||7),t.add(e);let a=e.userData,o=s==="night"&&/^(street|market|carnival|campus|cabin|lakehouse)$/.test(i.set)?[1.15,"#ffd2a0",3,"#7d86b8","#6b5a48",1.7,.8]:s==="night"&&r?[1.1,"#c6d4ff",2,"#6f82b8","#3d4456",1.5,.3]:Yf[s]||Yf.day,l=new vr(o[1],r?o[2]*1.15:o[2]*.72),c=new Aa(o[3],o[4],r?o[5]*1.1:o[5]*.95),h=new vr(r?o[3]:s==="night"?"#8ea6e0":"#eaf2ff",r?.5:1.25);l.castShadow=!0,l.shadow.mapSize.set(2048,2048);let u=r?5.5:3.4;if(Object.assign(l.shadow.camera,{left:-u,right:u,top:u,bottom:-u,near:.5,far:30}),l.shadow.bias=-35e-5,l.shadow.normalBias=.012,l.shadow.radius=r?2.5:5,t.add(l,l.target,c,h,h.target),a.lamp&&!r){let y=new Ia("#ffc27a",s==="night"?7:2.6,7,2);y.position.copy(a.lamp),t.add(y)}let d=i.weather;if(r){let y={mist:.045,storm:.02,sunset:.008,night:.012}[s]||.0045;t.fog=new ra(Ri[s==="day"?"day":s][2],y)}let f=new Ar(Rn),p=new _s;if(r)yi(p,null,s);else{p.background=new Le("#8f8a82").multiplyScalar(s==="night"?.25:.75);let y=(_,w,S,M,b,I,C)=>{let D=new on(new tt(M,b),new Vt({color:new Le(I).multiplyScalar(C),side:ut}));D.position.set(_,w,S),D.lookAt(0,0,0),p.add(D)};y(2,2,-5,3,3,s==="night"?"#3a4a78":"#dcecff",s==="night"?1:7),y(-4,4,4,3,2,"#fff1dc",4.5),y(4,3,3,2,2,"#fff",2),y(0,-3,0,9,9,"#6b5a48",.7)}let x=f.fromScene(p,.03,.1,300);t.environment=x.texture,t.environmentIntensity=r?.62:.6,f.dispose();let m=[];for(let y of i.cast){let _=mc[Ur(y.id,y.look||{},m.filter(S=>Ur(S.c.id,S.c.look||{})===Ur(y.id,y.look||{})).length)];if(!_)throw Error("person "+y.id);t.add(_.group);let w=[];for(let S of y.acts){let M=Xi[S.a]||Xi.stand,b=new fe;t.add(b);let I=M.build?M.build(b,a,{obj:S.obj||""}):{};w.push({D:M,b:I,pg:b,x:S})}m.push({a:_,c:y,parts:w})}let g=new Dn(32,1,.08,r?400:40),v={sc:t,g:e,U:a,sun:l,rim:h,L:m,cam:g,sp:i,out:r,K:o,last:-9};return v.free=()=>{for(let y of m)y.a.group.parent===t&&t.remove(y.a.group);t.traverse(y=>{if(y.isMesh||y.isSprite){y.geometry?.dispose?.();for(let _ of[].concat(y.material||[])){if(!m.some(w=>Object.values(w.a.mats).includes(_)))for(let w of["map","bumpMap"])_[w]?.isCanvasTexture&&_[w]!==ld&&_[w].dispose();_.dispose?.()}}}),x.dispose()},v}var H_=/^(apartment|mansion|mall|filmset|airport|hotel|haunted|forest|antarctica|campus|carnival|lighthouse|cabin|lakehouse|boat|hospital|station|park|beach|garden|bedroom|room|classroom|street|market|shop|gym|stage|field)$/,W_=i=>pn[i]||pn.room,Fs=Pr(),sd=Pr();function Zf(i,e,t,n,s){let r=t.time?t.time(n):n,a=U_(e.clip,r,{once:e.once,rate:s.rate});if(e.calm&&(os.idle.at(3+Math.sin(n*.4)*1.5,ks),fc(a,ks,e.calm,a)),e.legs&&F_(a,n,e.legs),e.lie){for(let o of Qf)a.q[o].identity();for(let[o,l]of[["L",1],["R",-1]])for(let c of["Arm","ForeArm","Hand"])a.q[Jn[o+c]].copy(Ft(0,0,1,-l*1.5))}return e.seat&&O_(a,e.seatH||.48,i.hip),a}var pc=(i,e)=>.55*Math.sin(i*1.1+e)+.3*Math.sin(i*2.3+e*2)+.15*Math.sin(i*3.7+e*3);function X_(i,e,t,n,s={}){for(let k of i.L)k.a.group.parent!==i.sc&&i.sc.add(k.a.group);let r=n-i.last,a=r>0&&r<.2;i.last=n,Hi.t.value=n,Hi.w.value=i.sp.time==="storm"?3:1;let o=i.U,l=[],c=null,h=0;i.L.forEach((k,pe)=>{let Q=k.a,Ce=k.c,we=k.parts.findIndex(ie=>n<ie.x.t1);we<0&&(we=k.parts.length-1);let ze=k.parts[we],ke=ze.D,Oe=Math.max(0,n-ze.x.t0)+(ze.x.ph||0);k.parts.forEach((ie,de)=>ie.pg.visible=de===we||de===we+1&&!1);let ot=(Ce.at?A(...Ce.at):ke.at?ke.at(o):o.stand&&!ke.go?o.stand.clone():A()).clone(),ht=(Ce.yaw??0)+(ke.yaw||0);ot.y=o.gy||0,ke.seat&&!Ce.at&&!ke.at&&ot.copy(o.seat?o.seat.clone().setY(0):A()),Q.grip.L=Q.grip.R=typeof ke.grip=="number"?ke.grip:.28,Q.face.fill(0);let se=Zf(Q,ke,ze.b,Oe,{rate:1});Fs.p.copy(se.p),se.q.forEach((ie,de)=>Fs.q[de].copy(ie));let ye=0,xe=null;if(ke.go){let ie=os[ke.clip].sp*Q.hip;if(ye=ie*n,!i.out||i.g.userData.pace){let de=i.sp.set==="classroom"?1.6:i.sp.set==="boat"?1.1:1.75,Y=2*de/ie,j=Math.floor(Oe/Y),me=Oe-j*Y,P=-de+me*ie,ee=j%2?-1:1,$=.7,be=me<$/2&&j?.5+me/$:me>Y-$/2?(me-Y+$/2)/$:0,ve=i.sp.set==="kitchen"?1.75:i.sp.set==="classroom"?-.75:1.15,Se=ee*Re/2;me<$/2&&j?Se=ee*Re/2-ee*Re*(1-ge(be))*1:me>Y-$/2&&(Se=ee*Re/2-ee*Re*ge(be)),xe=[A(ee*P,0,ve),Se],ye=0}}let Ie=k.parts[we-1];if(Ie&&Oe<.6&&!!Ie.D.seat==!!ke.seat){let ie=Zf(Q,Ie.D,Ie.b,n-Ie.x.t0,{});sd.p.copy(ie.p),ie.q.forEach((de,Y)=>sd.q[Y].copy(de)),fc(sd,Fs,ge(Oe/.6),Fs)}k.trav=ye;let Ee=i.sp.set==="beach"&&ke.go,st=Ee?Re/2:0,Be=xe?xe[0]:ot.clone().add(A(Math.sin(st)*ye,0,Math.cos(st)*ye));if(Ce.off&&Be.add(A(...Ce.off)),ze.b.off&&Be.add(ze.b.off(Oe)),pe===0&&(h=ye),ke.lie){Q.pose(Fs,A(),0,{stay:1});for(let P of["L","R"]);Q.group.position.set(0,0,0);let ie=Ft(1,0,0,-Re/2),de=o.lie,Y=Q.wp[0].clone(),j=.5+.5*Math.sin(Oe*1.35);for(let P=0;P<Q.B.length;P++)Q.wr[P].premultiply(ie),Q.wp[P].sub(Y).applyQuaternion(ie).add(A(de.x,de.y+.03,de.z+.12));let me=Q.ix.head;Q.turn(Q.ix.neck01,Ft(1,0,0,.28)),Q.turn(me,Ft(0,0,1,0))}else Q.pose(Fs,Be,xe?xe[1]:ht+st,{stay:ke.go?1:0});if(Q.gy=ot.y,Q.gp=Be,Q.gyaw=xe?xe[1]:ht+st,Q.gdir=Q.gyaw,!ke.lie){let ie=Q.feet(ot.y);if(ke.air){let de=i.L[pe],Y=de.lo;if(Y==null){let j=os[ke.clip];Y=1e9;let me=Q.wp.map(P=>P.clone());for(let P=0;P<j.len;P+=.12)j.at(P,ks),Q.pose(ks,Be,ht,{}),Y=Math.min(Y,Q.feet(ot.y));de.lo=Y,Q.pose(Fs,Be,ht+st,{})}Q.lift(-Y)}else ke.seat?ie<0&&Q.lift(0):Q.lift(-ie)}if(ke.seat&&!ke.lie)for(let ie of["L","R"]){let de=Q.wp[Q.ix["foot."+ie]],Y=Q.J[Q.ix["foot."+ie]].y+ot.y;if(Math.abs(de.y-Y)>.004){let j=de.clone().setY(Y);Q.ik("thigh."+ie,"shin."+ie,"foot."+ie,j,1,Q.wp[Q.ix["shin."+ie]].clone().add(A(0,.1,.5).applyAxisAngle(A(0,1,0),ht)))}}ze.b.ik?.(Q,Oe);let vt=Ie&&Oe<.35,Mt=Q.wp[Q.ix.head],Rt=i.cam.position,O=ze.b.look?.(Oe,Q);O&&pe===0&&(c=O);let Jt=Ce.see!=null&&i.L[Ce.see]?.a.wp[Q.ix.head],yt=ke.gaze==="cam"||Ce.talk;O?Q.look(O,.75):Jt?Q.look(Jt,.7):ke.gaze==="cam"&&i.cp&&Q.look(i.cp.clone(),.65),ke.nod&&Q.turn(Q.ix.head,Ft(1,0,0,.07*Math.max(0,Math.sin(Oe*2.2))*Math.max(0,Math.sin(Oe*.5))));let qe=Q.face,ae=Q.fi,Xt=(n*.31+pe*.37)%1,Ke=Xt>.955?Math.sin((Xt-.955)/.045*Re):0;qe[ae.blink]=Math.max(ke.shut||0,Ke);let je=s.mouth?.[pe]||0,R=s.vis?.[pe];if(R){let ie=.45+.75*Math.sqrt(Math.min(1,je));qe[ae.jaw]=Math.max(qe[ae.jaw],R.jaw*ie),qe[ae.wide]=R.wide*(.6+.4*ie),qe[ae.round]=Math.max(qe[ae.round],R.round*.9),ae.press!=null&&(qe[ae.press]=R.press,qe[ae.lipin]=R.lipin),qe[ae.brow]=.25*je*(.5+.5*Math.sin(n*2.1))}else if(je>0){qe[ae.jaw]=Math.max(qe[ae.jaw],je*.62);let ie=.5+.5*Math.sin(n*11+pe*3);qe[ae.wide]=je*.5*ie,qe[ae.round]=Math.max(qe[ae.round],je*.55*(1-ie)),qe[ae.brow]=.25*je*(.5+.5*Math.sin(n*2.1))}ke.mouth&&(qe[ae.jaw]=ke.mouth(Oe)),ze.b.post?.(Q,Oe),ke.scare&&(qe[ae.sad]=.5,qe[ae.brow]=.9,qe[ae.jaw]=Math.max(qe[ae.jaw],.14),qe[ae.smile]=0);let T=s.mood||Ce.mood,G=!T&&!ke.sad&&!ke.frown,ue=Q.H<1.5;qe[ae.smile]=Math.max(ke.smile||0,T==="happy"||T==="excited"?1.15:T==="sad"||T==="angry"||T==="scared"||ke.sad||ke.frown?0:ue?.95:.7),R&&(qe[ae.smile]*=1-Math.min(1,.95*R.round+.35*R.press),qe[ae.wide]-=.85*R.round,qe[ae.round]=Math.max(qe[ae.round],R.round*1.25)),(G||T==="happy"||T==="excited")&&(qe[ae.frown]=-.55,qe[ae.brow]=Math.max(qe[ae.brow],.4)),qe[ae.sad]=Math.max(ke.sad||0,T==="sad"?.8:T==="scared"?.4:0),(ke.frown||T==="angry")&&(qe[ae.frown]=Math.max(ke.frown||0,T==="angry"?.9:0)),(T==="scared"||T==="surprised"||T==="excited")&&(qe[ae.brow]=Math.max(qe[ae.brow],.7)),Q.wind??=A();let ne=i.out?.012*(1+Hi.w.value*.5):0;if(Q.wind.set(ne*(1+Math.sin(n*1.3)),0,-ne*.4*Math.sin(n*.9)),ke.go){let ie=os[ke.clip].sp*Q.hip*.012;Q.wind.add(A(-Math.sin(st)*ie,0,-Math.cos(st)*ie))}Q.commit(a?r:0),a||(Q.sway.value.copy(Q.wind),Q.sv.set(0,0,0)),l.push({a:Q,D:ke,p:ze,t:Oe,yaw:ht,pos:Be})});let u=i.sp.set==="beach",d=u?"x":"z",f=h;i.g.children.forEach(k=>{k.userData.z0==null&&(k.userData.z0=k.position[d])});let p=o.loop||[],x=o.span;if(o.out&&!o.pace)for(let k of i.g.children)if(p.includes(k)){if(x){let pe=k.userData.z0-f;pe=((pe+x*.7)%x+x)%x-x*.7,k.position[d]=pe+f}}else if(k.isInstancedMesh)k.position[d]=k.userData.z0+Math.round(f/32)*32,k.userData.tw||(k.userData.tw=[-1,1].map(Q=>{let Ce=new ln(k.geometry,k.material,k.count);return Ce.instanceMatrix=k.instanceMatrix,Ce.instanceColor=k.instanceColor,Ce.receiveShadow=!0,Ce.userData.k=Q,Ce.userData.z0=0,i.sc.add(Ce),Ce})),k.userData.tw.forEach(Q=>{Q.position[d]=k.position[d]+Q.userData.k*22,Q.visible=f>0});else if(k.geometry?.type==="SphereGeometry"||k.geometry?.type==="ShapeGeometry"||k.userData.follow)k.position[d]=k.userData.z0+f;else if(k.material?.map&&k.geometry?.type!=="BoxGeometry"){let pe=k.geometry.parameters,Q=pe.radius?pe.radius*2:u?pe.width:pe.height,Ce=Q/(u?k.material.map.repeat.x:k.material.map.repeat.y);k.position[d]=k.userData.z0+Math.round(f/Ce)*Ce}else k.position[d]=k.userData.z0+f;i.g.children.forEach(k=>{k.userData.near&&(k.visible=!l[0].D.go),k.userData.sway&&(k.rotation.x=.012*Math.sin(n*.9+k.userData.sway))});let m=l[Math.max(0,s.focus??0)]||l[0],g=m.D.cam||Xi.stand.cam,v=i.cam,y=e/t,_=s.p??si(n/(i.sp.dur||10)),w=_*_*(3-2*_)*.65+_*.35,S=k=>m.a.H/1.68*k,[M,b,I,C,D]=g;m.D.go&&(!i.out||i.g.userData.pace)&&([M,b,I,C,D]=[3.7,1.45,-.12,.12,.95]);let z=l.map(k=>k.a.wp[k.a.ix.head]),X=m.D.go&&(!i.out||i.g.userData.pace)?A(m.pos.x*.55,0,m.pos.z):m.D.lie?o.lie.clone().setY(0).add(A(0,0,-.3)):m.D.go||m.D.air?m.pos.clone():A(m.pos.x,o.gy||0,m.pos.z).lerp(m.a.wp[0].clone().setY(o.gy||0),.5),N=l.length>1&&!(s.focus>0||s.close);N&&(X.set(0,o.gy||0,0),l.forEach(k=>X.add(A(k.pos.x,0,k.pos.z).divideScalar(l.length))),M+=.55*l.length,b=1.4,D=1.12),m.D.ahead&&s.view!=="face"&&!s.close&&(X.z+=m.D.ahead),s.view==="hands"&&m.p.b.spot?(M=1.28,b=m.p.b.spot.y+.62,D=null):s.view==="face"||s.close?(M=1.55,b=1.55,D=1.47,I*=.5,C*=.5):s.view==="wide"&&(M*=1.35);let W=D==null?m.p.b.spot.clone():X.clone().add(A(0,S(D),0));m.D.aim==="board"&&o.bpos&&W.lerp(o.bpos,.24),m.D.aim==="hands"&&D!=null&&m.p.b.spot&&W.lerp(m.p.b.spot,.3+.25*w),m.D.go;let K=y<1?37:30,H=(y<1?Math.max(1,1.06/Math.sqrt(y)*.98):1)*(m.D.ahead&&y<1&&i.out?1.4:1);M*=H*(y<1&&m.D.aim==="hands"&&m.D.build&&!N?.88:1)*(s.view==="hands"?1.05:1)*(m.a.H<1.45&&!N?.86:1),m.D.aim==="hands"||m.D.build?M*=i.sp.still?1:zt(1.03,.93,w):M*=zt(1.02,.98,w);let oe=zt(I,C,.5+((s.flip?1-w:w)-.5)*.45)*(m.D.go&&i.sp.set==="street"?-1:1)+(m.D.cy||0);s.close&&l.length>1&&m.yaw&&(oe+=m.yaw*.8),m.D.go&&u&&(oe=Re/2-oe),/street|market/.test(i.sp.set)&&!m.D.go&&(oe=-Math.abs(oe)),v.fov=K,v.aspect=y,v.position.set(W.x+Math.sin(oe)*M,(o.gy||0)+S(b)+(m.D.lie,0),W.z+Math.cos(oe)*M);let J=.0035*(m.D.go?2.4:1);v.position.add(A(pc(n*.8,1)*J*1.6,pc(n*.8,4)*J*1.3,0)),!i.out&&o.w&&(v.position.x=si(v.position.x,-o.w/2+.35,o.w/2-.35),v.position.z=Math.min(v.position.z,5.2)),v.lookAt(W.x+pc(n*.7,8)*J,W.y+pc(n*.7,11)*J,W.z),v.updateProjectionMatrix(),v.updateMatrixWorld(),i.cp=v.position;let re=Ri[i.sp.time||"day"]||Ri.day,le=i.out?A(...re[4]).normalize():A(-.5,.95,.72).normalize();i.out&&(i.sp.time||"day")==="day"&&le.set(.5,.75,.6).normalize(),/street|market/.test(i.sp.set)&&le.set(-.55,.8,.62).normalize(),i.sun.target.position.copy(X).setY(.8),i.sun.position.copy(i.sun.target.position).addScaledVector(le,12),i.rim.target.position.copy(X).setY(1.2),i.rim.position.copy(i.rim.target.position).add(A(1.6,2.2,-3));let Fe=Math.max(16,Math.round(e*(s.scale||1)/2)*2),$e=Math.max(16,Math.round(t*(s.scale||1)/2)*2);return(Rn.domElement.width!==Fe||Rn.domElement.height!==$e)&&Rn.setSize(Fe,$e,!1),Kf.render(i.sc,v,Fe,$e,{t:n,ex:i.K[0]*(i.out?.9:.8),warm:i.K[6],sat:i.out?.96:.97,focus:v.position.distanceTo(s.view==="hands"&&m.p.b.spot?m.p.b.spot:m.a.wp[m.a.ix.spine02]),ap:s.nodof?0:m.D.ahead?.25:i.out?1.15:.75}),Rn.domElement}var zs={load:I_,make:V_,makeNow:ep,draw:X_,ACTS:Xi,get lost(){return this._l},set lost(i){this._l=i},ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},person:jf},Jf={sil:{},aa:{jaw:.62,wide:.2},E:{jaw:.36,wide:.5},I:{jaw:.2,wide:.62},O:{jaw:.44,round:.62},U:{jaw:.18,round:1},PP:{press:1},FF:{lipin:1.5,jaw:.06},TH:{jaw:.2,wide:.1},DD:{jaw:.17,wide:.18},nn:{jaw:.16,wide:.15},kk:{jaw:.24,wide:.1},SS:{jaw:.07,wide:.42},CH:{jaw:.1,round:.5},RR:{jaw:.2,round:.36}},$f=new cc,q_=[[/[পফবভমং]/,"PP",1.05],[/[সশষছঝজয]/,"SS",1.15],[/[চ]/,"CH",1],[/[টঠডঢতথদধৎ]/,"DD",1],[/[নণঙঞলঁ]/,"nn",.9],[/[\u09b0\u09dc\u09dd\u098b\u09c3]/,"RR",.9],[/[কখগঘহঃ]/,"kk",1.05],[/[আা]/,"aa",1],[/[অ]/,"O",.9],[/[ইঈিী]/,"I",.95],[/[এঐেৈ]/,"E",.95],[/[উঊুূ]/,"U",.95],[/[ওঔোৌ]/,"O",.95],[/\u09df/,"I",.6]],Y_=/[\u0995-\u09b9\u09ce\u09dc-\u09df]/;function Z_(i){let e=[],t=[],n=(s,r)=>{e[e.length-1]===s?t[t.length-1]+=r*.6:(e.push(s),t.push(r))};if(/[\u0980-\u09ff]/.test(i)){let s=[...i.normalize("NFC")];s.forEach((r,a)=>{let o=q_.find(l=>l[0].test(r));o&&(n(o[1],o[2]),Y_.test(r)&&!/[া-্]/.test(s[a+1]||" ")&&/[ক-হ]/.test(s[a+1]||"")&&n("O",.55))})}else for(let s of $f.preProcessText(i).split(/\s+/)){if(!s)continue;let r=$f.wordsToVisemes(s);r.visemes.forEach((a,o)=>n(a,r.durations[o])),t.length&&(t[t.length-1]+=.12)}return{V:e,D:t,n:t.reduce((s,r)=>s+r,0)}}function J_(i,e,t){let n=String(i).split(/(?<=[.!?।,;:…])\s+|\s+[—–-]\s+/).map(Z_).filter(d=>d.V.length);if(!n.length)return null;let s=e&&e.length?e.length:Math.max(1,Math.round(t*30)),r=d=>e&&e.length?e[d]:1,a=[],o=-1,l=0;for(let d=0;d<s;d++)r(d)>.05?(o<0&&(o=d),l=0,a.end=d):o>=0&&++l>=5&&(a.push([o,a.end+1]),o=-1,l=0);for(o>=0&&a.push([o,a.end+1]),a.length||(a=[[0,s]]);a.length>n.length;){let d=1e9,f=0;for(let p=1;p<a.length;p++){let x=a[p][0]-a[p-1][1];x<d&&(d=x,f=p)}a[f-1][1]=a[f][1],a.splice(f,1)}let c=[],h=[],u=(d,f)=>{let p=d.reduce((g,v)=>g+v.n,0),x=(f[1]-f[0])/30,m=f[0]/30;for(let g of d)g.V.forEach((v,y)=>{let _=g.D[y]/p*x;c.push(m),h.push(v),m+=_});c.push(m),h.push("sil")};if(a.length===n.length)n.forEach((d,f)=>u([d],a[f]));else{let d=n.reduce((x,m)=>x+m.n,0),f=a.reduce((x,m)=>x+m[1]-m[0],0),p=0;a.forEach((x,m)=>{let g=[],v=(x[1]-x[0])/f*d;for(;p<n.length&&(m===a.length-1||v>n[p].n*.5||!g.length&&n.length-p>a.length-1-m);)v-=n[p].n,g.push(n[p++]);g.length&&u(g,x)})}return{T:c,V:h}}function $_(i,e){let t={jaw:0,wide:0,round:0,press:0,lipin:0};if(!i||!i.T.length)return t;let n=0,s=i.T.length;for(;s-n>1;){let d=n+s>>1;i.T[d]<=e?n=d:s=d}let r=(d,f)=>{let p=Jf[d]||Jf.sil;for(let x in p)t[x]+=p[x]*f};if(e<i.T[0]){let d=ge(1-(i.T[0]-e)/.09);return r(i.V[0],d),t}let a=i.T[n+1]??i.T[n]+.1,o=Math.min(.055,(a-i.T[n])/2+.012),l=si((e-i.T[n]+o)/(2*o)),c=si((a-e+o)/(2*o)),h=ge(l),u=ge(c);return r(i.V[n],Math.min(h,u)),h<1&&n&&r(i.V[n-1],1-h),u<1&&i.V[n+1]&&r(i.V[n+1],1-u),t}zs.visemes=J_;zs.shapeAt=$_;var K_=zs;export{Xi as ACTS,zs as api,K_ as default,X_ as draw3,I_ as load,V_ as make,ep as makeNow,$_ as shapeAt,J_ as visemes};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
