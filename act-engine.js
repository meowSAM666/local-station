var Zf=Object.defineProperty;var Jf=(i,t)=>{for(var e in t)Zf(i,e,{get:t[e],enumerable:!0})};var Ku=0,Hc=1,ju=2;var ms=1,Qu=2,hr=3,fi=0,mn=1,Me=2,gs=0,ur=1,Wc=2,Xc=3,qc=4,td=5;var _s=100,ed=101,nd=102,id=103,sd=104,rd=200,ad=201,od=202,ld=203,Yc=204,Zc=205,cd=206,hd=207,ud=208,dd=209,fd=210,pd=211,md=212,gd=213,_d=214,go=0,_o=1,xo=2,Ys=3,yo=4,vo=5,Mo=6,So=7,Jc=0,xd=1,yd=2,Kn=0,$c=1,Kc=2,jc=3,Qc=4,th=5,eh=6,nh=7,Pc="attached",vd="detached",ih=300,xs=301,dr=302,Jo=303,$o=304,Wi=1e3,hi=1001,bo=1002,cn=1003,Md=1004;var Sa=1005;var An=1006,Ko=1007;var Li=1008;var Nn=1009,sh=1010,rh=1011,fr=1012,jo=1013,Hn=1014,Wn=1015,Xn=1016,Qo=1017,tl=1018,ys=1020,ah=35902,oh=35899,lh=1021,ch=1022,jn=1023,Ci=1026,Di=1027,el=1028,nl=1029,Ji=1030,il=1031;var sl=1033,ba=33776,wa=33777,Ta=33778,Ea=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,Aa=37490,pl=37491,ml=37808,gl=37809,_l=37810,xl=37811,yl=37812,vl=37813,Ml=37814,Sl=37815,bl=37816,wl=37817,Tl=37818,El=37819,Al=37820,Rl=37821,Cl=36492,Il=36494,Pl=36495,Ll=36283,Dl=36284,Ra=36285,Nl=36286;var Wr=2300,wo=2301,po=2302,Lc=2303,Dc=2400,Nc=2401,Uc=2402;var Sd=3200,hh=3201;var Ul=0,bd=1,Ni="",ln="srgb",os="srgb-linear",Xr="linear",Pe="srgb";var mo=7680;var wd=519,Td=512,Ed=513,Ad=514,uh=515,Rd=516,Cd=517,dh=518,fh=519,ph=35044;var mh="300 es",Jn=2e3,Zs=2001;function $f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=qr("canvas");return i.style.display="block",i}var uu={},Js=null;function Yr(...i){let t="THREE."+i.shift();Js?Js("log",t,...i):console.log(t,...i)}function Pd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Pd(i);let t="THREE."+i.shift();if(Js)Js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=Pd(i);let t="THREE."+i.shift();if(Js)Js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function as(...i){let t=i.join(" ");t in uu||(uu[t]=!0,Kt(...i))}function Ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dd={[go]:go,[xo]:Mo,[yo]:yo,[Ys]:vo,[_o]:_o,[Mo]:xo,[So]:So,[vo]:Ys},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],du=1234567,zr=Math.PI/180,$s=180/Math.PI;function pi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function gh(i,t){return(i%t+t)%t}function jf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qf(i,t,e){return i!==t?(e-i)/(t-i):0}function Gr(i,t,e){return(1-e)*i+e*t}function tp(i,t,e,n){return Gr(i,t,1-Math.exp(-e*n))}function ep(i,t=1){return t-Math.abs(gh(i,t*2)-t)}function np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rp(i,t){return i+Math.random()*(t-i)}function ap(i){return i*(.5-Math.random())}function op(i){i!==void 0&&(du=i);let t=du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(i){return i*zr}function cp(i){return i*$s}function hp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(i,t){if(t.constructor===Float32Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yh(i,t){if(t.constructor===Float32Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ca={DEG2RAD:zr,RAD2DEG:$s,generateUUID:pi,clamp:he,euclideanModulo:gh,mapLinear:jf,inverseLerp:Qf,lerp:Gr,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:ap,seededRandom:op,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:_h,setQuaternionFromProperEuler:dp,normalize:yh,denormalize:xh},ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*_;p<0&&(u=-u,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new N,fu=new en,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],p=s[3],g=s[6],v=s[1],y=s[4],x=s[7],w=s[2],S=s[5],M=s[8];return r[0]=a*_+o*v+l*w,r[3]=a*p+o*y+l*S,r[6]=a*g+o*x+l*M,r[1]=c*_+h*v+d*w,r[4]=c*p+h*y+d*S,r[7]=c*g+h*x+d*M,r[2]=u*_+f*v+m*w,r[5]=u*p+f*y+m*S,r[8]=u*g+f*x+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ie,pu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var ve=fp();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=qr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var mp=0,lc=new N,pn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=An,a=Li,o=jn,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=pi(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ih;pn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(f+1)/2,w=(g+1)/2,S=(h+u)/4,M=(d+_)/4,b=(m+p)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=M/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ne=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ki.crossVectors(n,On),ki.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ki.crossVectors(n,On)),ki.normalize(),za.crossVectors(On,ki),s[0]=ki.x,s[4]=za.x,s[8]=On.x,s[1]=ki.y,s[5]=za.y,s[9]=On.y,s[2]=ki.z,s[6]=za.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],y=n[7],x=n[11],w=n[15],S=s[0],M=s[4],b=s[8],I=s[12],C=s[1],L=s[5],B=s[9],H=s[13],D=s[2],V=s[6],J=s[10],G=s[14],rt=s[3],Y=s[7],it=s[11],at=s[15];return r[0]=a*S+o*C+l*D+c*rt,r[4]=a*M+o*L+l*V+c*Y,r[8]=a*b+o*B+l*J+c*it,r[12]=a*I+o*H+l*G+c*at,r[1]=h*S+d*C+u*D+f*rt,r[5]=h*M+d*L+u*V+f*Y,r[9]=h*b+d*B+u*J+f*it,r[13]=h*I+d*H+u*G+f*at,r[2]=m*S+_*C+p*D+g*rt,r[6]=m*M+_*L+p*V+g*Y,r[10]=m*b+_*B+p*J+g*it,r[14]=m*I+_*H+p*G+g*at,r[3]=v*S+y*C+x*D+w*rt,r[7]=v*M+y*L+x*V+w*Y,r[11]=v*b+y*B+x*J+w*it,r[15]=v*I+y*H+x*G+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],v=l*f-c*u,y=o*f-c*d,x=o*u-l*d,w=a*f-c*h,S=a*u-l*h,M=a*d-o*h;return e*(_*v-p*y+g*x)-n*(m*v-p*w+g*S)+s*(m*y-_*w+g*M)-r*(m*x-_*S+p*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],v=e*o-n*a,y=e*l-s*a,x=e*c-r*a,w=n*l-s*o,S=n*c-r*o,M=s*c-r*l,b=h*_-d*m,I=h*p-u*m,C=h*g-f*m,L=d*p-u*_,B=d*g-f*_,H=u*g-f*p,D=v*H-y*B+x*L+w*C-S*I+M*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/D;return t[0]=(o*H-l*B+c*L)*V,t[1]=(s*B-n*H-r*L)*V,t[2]=(_*M-p*S+g*w)*V,t[3]=(u*S-d*M-f*w)*V,t[4]=(l*C-a*H-c*I)*V,t[5]=(e*H-s*C+r*I)*V,t[6]=(p*x-m*M-g*y)*V,t[7]=(h*M-u*x+f*y)*V,t[8]=(a*B-o*C+c*b)*V,t[9]=(n*C-e*B-r*b)*V,t[10]=(m*S-_*x+g*v)*V,t[11]=(d*x-h*S-f*v)*V,t[12]=(o*I-a*L-l*b)*V,t[13]=(e*L-n*I+s*b)*V,t[14]=(_*y-m*w-p*v)*V,t[15]=(h*w-d*y+u*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,_=a*h,p=a*d,g=o*d,v=l*c,y=l*h,x=l*d,w=n.x,S=n.y,M=n.z;return s[0]=(1-(_+g))*w,s[1]=(f+x)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(u+g))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(m+y)*M,s[9]=(p-v)*M,s[10]=(1-(u+_))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,h=1/o,d=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Jn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Zs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Jn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===Zs)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new N,ti=new ne,gp=new N(0,0,0),_p=new N(1,1,1),ki=new N,za=new N,On=new N,gu=new ne,_u=new en,si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _u.setFromEuler(this),this.setFromQuaternion(_u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,xu=new N,Is=new en,Si=new ne,Ga=new N,Cr=new N,yp=new N,vp=new en,yu=new N(1,0,0),vu=new N(0,1,0),Mu=new N(0,0,1),Su={type:"added"},Mp={type:"removed"},Ps={type:"childadded",child:null},cc={type:"childremoved",child:null},Ce=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new si,n=new en,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new ie}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ga.copy(t):Ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Cr,Ga,this.up):Si.lookAt(Ga,Cr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Si),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new N(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Va={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=gh(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ve.workingToColorSpace(vn.copy(this),t),Math.round(he(vn.r*255,0,255))*65536+Math.round(he(vn.g*255,0,255))*256+Math.round(he(vn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=ln){ve.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Va);let n=Gr(zi.h,Va.h,e),s=Gr(zi.s,Va.s,e),r=Gr(zi.l,Va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Lt;Lt.NAMES=Nd;var $r=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ls=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new N,bi=new N,uc=new N,wi=new N,Ls=new N,Ds=new N,bu=new N,dc=new N,fc=new N,pc=new N,mc=new Ue,gc=new Ue,_c=new Ue,Ai=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),bi.subVectors(n,e),uc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(bi),l=ei.dot(uc),c=bi.dot(bi),h=bi.dot(uc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mc.setScalar(0),gc.setScalar(0),_c.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),bi.subVectors(t,e),ei.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ei.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),dc.subVectors(t,n);let l=Ls.dot(dc),c=Ds.dot(dc);if(l<=0&&c<=0)return e.copy(n);fc.subVectors(t,s);let h=Ls.dot(fc),d=Ds.dot(fc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);pc.subVectors(t,r);let f=Ls.dot(pc),m=Ds.dot(pc);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ds,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return bu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(bu,o);let g=1/(p+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),Wa.subVectors(this.max,Ir),Ns.subVectors(t.a,Ir),Us.subVectors(t.b,Ir),Fs.subVectors(t.c,Ir),Gi.subVectors(Us,Ns),Vi.subVectors(Fs,Us),es.subVectors(Ns,Fs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-es.z,es.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,es.z,0,-es.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-es.y,es.x,0];return!xc(e,Ns,Us,Fs,Wa)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,Ns,Us,Fs,Wa))?!1:(Xa.crossVectors(Gi,Vi),e=[Xa.x,Xa.y,Xa.z],xc(e,Ns,Us,Fs,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new N,new N,new N,new N,new N,new N,new N,new N],ni=new N,Ha=new ri,Ns=new N,Us=new N,Fs=new N,Gi=new N,Vi=new N,es=new N,Ir=new N,Wa=new N,Xa=new N,ns=new N;function xc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let o=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new N,qa=new ot,bp=0,Ze=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.array)}};var Kr=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},wp=new ri,Pr=new N,yc=new N,di=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(yc)),this.expandByPoint(Pr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tp=0,Zn=new ne,vc=new Ce,Os=new N,Bn=new ri,Lr=new ri,on=new N,He=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($f(t)?jr:Kr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Bn.min,Lr.min),Bn.expandByPoint(on),on.addVectors(Bn.max,Lr.max),Bn.expandByPoint(on)):(Bn.expandByPoint(Lr.min),Bn.expandByPoint(Lr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),on.add(Os)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,d=new N,u=new N,f=new ot,m=new ot,_=new ot,p=new N,g=new N;function v(I,C,L){c[I]=c[C]=c[L]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let B=1/(m.x*_.y-_.x*m.y);isFinite(B)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(B),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(B),o[I].add(p),o[C].add(p),o[L].add(p),l[I].add(g),l[C].add(g),l[L].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,C=y.length;I<C;++I){let L=y[I],B=L.start,H=L.count;for(let D=B,V=B+H;D<V;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new N,w=new N,S=new N,M=new N;function b(I){S.fromBufferAttribute(s,I),M.copy(S);let C=o[I];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),w.crossVectors(M,C);let B=w.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,B)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Ze(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new N,Qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Fl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yh(t,this.data.array)}},Mc=new N,Ep=new N,Ap=new ie,ii=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rp=0,Ii=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=ur,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qs=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Dr=new N,ks=new N,zs=new N,Gs=new ot,Nr=new ot,Ud=new ne,Ya=new N,Ur=new N,Za=new N,Tu=new ot,Sc=new ot,Eu=new ot,ta=class extends Ce{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ro(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Qr(n,3,0,!1)),Bs.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ja(Ya.set(-.5,-.5,0),zs,a,ks,s,r),Ja(Ur.set(.5,-.5,0),zs,a,ks,s,r),Ja(Za.set(.5,.5,0),zs,a,ks,s,r),Tu.set(0,0),Sc.set(1,0),Eu.set(1,1);let o=t.ray.intersectTriangle(Ya,Ur,Za,!1,Dr);if(o===null&&(Ja(Ur.set(-.5,.5,0),zs,a,ks,s,r),Sc.set(0,1),o=t.ray.intersectTriangle(Ya,Za,Ur,!1,Dr),o===null))return;let l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:Ai.getInterpolation(Dr,Ya,Ur,Za,Tu,Sc,Eu,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ja(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*Gs.x-s*Gs.y,Nr.y=s*Gs.x+r*Gs.y):Nr.copy(Gs),i.copy(t),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(Ud)}var Ei=new N,bc=new N,$a=new N,Ka=new N,ea=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Ka.dot(this.direction),l=-Ka.dot($a),c=Ka.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(bc).addScaledVector($a,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,x=Math.abs(l),w=Math.abs(c),S=Math.abs(h),M,b,I,C,L,B,H,D,V,J,G,rt;if(x>=w&&x>=S?(I=l,B=d,V=m,rt=g,l>=0?(M=c,b=h,C=u,L=f,H=_,D=p,J=v,G=y):(M=h,b=c,C=f,L=u,H=p,D=_,J=y,G=v)):w>=S?(I=c,B=u,V=_,rt=v,c>=0?(M=h,b=l,C=f,L=d,H=p,D=m,J=y,G=g):(M=l,b=h,C=d,L=f,H=m,D=p,J=g,G=y)):(I=h,B=f,V=p,rt=y,h>=0?(M=l,b=c,C=d,L=u,H=m,D=_,J=g,G=v):(M=c,b=l,C=u,L=d,H=_,D=m,J=v,G=g)),I===0)return null;let Y=M/I,it=b/I,at=1/I,Nt=C-Y*B,Yt=L-it*B,O=H-Y*V,dt=D-it*V,K=J-Y*rt,At=G-it*rt,St=K*dt-At*O,Bt=Nt*At-Yt*K,Ot=O*Yt-dt*Nt;if(s){if(St<0||Bt<0||Ot<0)return null}else if((St<0||Bt<0||Ot<0)&&(St>0||Bt>0||Ot>0))return null;let Ut=St+Bt+Ot;if(Ut===0)return null;let ee=at*(St*B+Bt*V+Ot*rt);return(Ut>0?ee<0:ee>0)?null:this.at(ee/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Au=new ne,is=new ea,ja=new di,Ru=new N,Qa=new N,to=new N,eo=new N,wc=new N,no=new N,Cu=new N,io=new N,tn=class extends Ce{constructor(t=new He,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){no.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(wc.fromBufferAttribute(d,t),a?no.addScaledVector(wc,h):no.addScaledVector(wc.sub(e),h))}e.add(no)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(ja.containsPoint(is.origin)===!1&&(is.intersectSphere(ja,Ru)===null||is.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Au.copy(r).invert(),is.copy(t.ray).applyMatrix4(Au),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let S=o.getX(x),M=o.getX(x+1),b=o.getX(x+2);s=so(this,g,t,n,c,h,d,S,M,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let v=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);s=so(this,a,t,n,c,h,d,v,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let S=x,M=x+1,b=x+2;s=so(this,g,t,n,c,h,d,S,M,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let v=p,y=p+1,x=p+2;s=so(this,a,t,n,c,h,d,v,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Cp(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:i}}function so(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Qa),i.getVertexPosition(l,to),i.getVertexPosition(c,eo);let h=Cp(i,t,e,n,Qa,to,eo,Cu);if(h){let d=new N;Ai.getBarycoord(Cu,Qa,to,eo,d),s&&(h.uv=Ai.getInterpolatedAttribute(s,o,l,c,d,new ot)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,o,l,c,d,new ot)),a&&(h.normal=Ai.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ai.getNormal(Qa,to,eo,u.normal),h.face=u,h.barycoord=d}return h}var Fr=new Ue,Iu=new Ue,Pu=new Ue,Ip=new Ue,Lu=new ne,ro=new N,Tc=new di,Du=new ne,Ec=new ea,na=class extends tn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pc,this.bindMatrix=new ne,this.bindMatrixInverse=new ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(s),t.ray.intersectsSphere(Tc)!==!1&&(Du.copy(s).invert(),Ec.copy(t.ray).applyMatrix4(Du),!(this.boundingBox!==null&&Ec.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ec)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Iu.fromBufferAttribute(s.attributes.skinIndex,t),Pu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Fr.copy(e),e.set(0,0,0,0)):(Fr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Pu.getComponent(r);if(a!==0){let o=Iu.getComponent(r);Lu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Ip.copy(Fr).applyMatrix4(Lu),a)}}return e.isVector4&&(e.w=Fr.w),e.applyMatrix4(this.bindMatrixInverse)}},tr=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},er=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=cn,h=cn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new ne,Pp=new ne,ia=class i{constructor(t=[],e=[]){this.uuid=pi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ne)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ne;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Pp;Nu.multiplyMatrices(o,e[r]),Nu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new er(e,t,t,jn,Wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Kt("Skeleton: No bone found with UUID:",r),a=new tr),this.bones.push(a),this.boneInverses.push(new ne().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},sa=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new ne,Uu=new ne,ao=[],Fu=new ri,Lp=new ne,Or=new tn,Br=new di,hn=class extends tn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Fu.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Br.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Uu.multiplyMatrices(n,Vs),Or.matrixWorld=Uu,Or.raycast(t,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,e.push(l)}ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new er(new Float32Array(s*this.count),s,this.count,el,Wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ss=new di,Dp=new ot(.5,.5),oo=new N,Xi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-m,w-v).normalize(),s[1].setComponents(c+a,f+h,g+m,w+v).normalize(),s[2].setComponents(c+o,f+d,g+_,w+y).normalize(),s[3].setComponents(c-o,f-d,g-_,w-y).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,f-u,g-p,w-x).normalize();else if(s[4].setComponents(c-l,f-u,g-p,w-x).normalize(),e===Jn)s[5].setComponents(c+l,f+u,g+p,w+x).normalize();else if(e===Zs)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=Dp.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oo.x=s.normal.x>0?t.max.x:t.min.x,oo.y=s.normal.y>0?t.max.y:t.min.y,oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new ne,Co=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ra=class extends pn{constructor(t=[],e=xs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nr=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends pn{constructor(t,e,n=Hn,s,r,a,o=cn,l=cn,c,h=Ci,d=1){if(h!==Ci&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},aa=class extends ai{constructor(t,e=Hn,n=xs,s,r,a=cn,o=cn,l,c=Ci){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class i extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function m(_,p,g,v,y,x,w,S,M,b,I){let C=x/M,L=w/b,B=x/2,H=w/2,D=S/2,V=M+1,J=b+1,G=0,rt=0,Y=new N;for(let it=0;it<J;it++){let at=it*L-H;for(let Nt=0;Nt<V;Nt++){let Yt=Nt*C-B;Y[_]=Yt*v,Y[p]=at*y,Y[g]=D,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[g]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Nt/M),d.push(1-it/b),G+=1}}for(let it=0;it<b;it++)for(let at=0;at<M;at++){let Nt=u+at+V*it,Yt=u+at+V*(it+1),O=u+(at+1)+V*(it+1),dt=u+(at+1)+V*it;l.push(Nt,Yt,dt),l.push(Yt,O,dt),rt+=6}o.addGroup(f,rt,I),f+=rt,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cs=class i extends He{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,m=n*2+r,_=s+1,p=new N,g=new N;for(let v=0;v<=m;v++){let y=0,x=0,w=0,S=0;if(v<=n){let I=v/n,C=I*Math.PI/2;x=-h-t*Math.cos(C),w=t*Math.sin(C),S=-t*Math.cos(C),y=I*d}else if(v<=n+r){let I=(v-n)/r;x=-h+I*e,w=t,S=0,y=d+I*u}else{let I=(v-n-r)/n,C=I*Math.PI/2;x=h+t*Math.sin(C),w=t*Math.cos(C),S=t*Math.sin(C),y=d+u+I*d}let M=Math.max(0,Math.min(1,y/f)),b=0;v===0?b=.5/s:v===m&&(b=-.5/s);for(let I=0;I<=s;I++){let C=I/s,L=C*Math.PI*2,B=Math.sin(L),H=Math.cos(L);g.x=-w*H,g.y=x,g.z=w*B,o.push(g.x,g.y,g.z),p.set(-w*H,S,w*B),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+b,M)}if(v>0){let I=(v-1)*_;for(let C=0;C<s;C++){let L=I+C,B=I+C+1,H=v*_+C,D=v*_+C+1;a.push(L,B,H),a.push(B,D,H)}}}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},kn=class i extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class i extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],p=n/2,g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function v(){let x=new N,w=new N,S=0,M=(e-t)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,L=C*(e-t)+t;for(let B=0;B<=s;B++){let H=B/s,D=H*l+o,V=Math.sin(D),J=Math.cos(D);w.x=L*V,w.y=-C*n+p,w.z=L*J,d.push(w.x,w.y,w.z),x.set(V,M,J).normalize(),u.push(x.x,x.y,x.z),f.push(H,1-C),I.push(m++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=_[I][b],L=_[I+1][b],B=_[I+1][b+1],H=_[I][b+1];(t>0||I!==0)&&(h.push(C,L,H),S+=3),(e>0||I!==r-1)&&(h.push(L,B,H),S+=3)}c.addGroup(g,S,0),g+=S}function y(x){let w=m,S=new ot,M=new N,b=0,I=x===!0?t:e,C=x===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let B=0;B<=s;B++){let D=B/s*l+o,V=Math.cos(D),J=Math.sin(D);M.x=I*J,M.y=p*C,M.z=I*V,d.push(M.x,M.y,M.z),u.push(0,C,0),S.x=V*.5+.5,S.y=J*.5*C+.5,f.push(S.x,S.y),m++}for(let B=0;B<s;B++){let H=w+B,D=L+B;x===!0?h.push(D,D+1,H):h.push(D+1,D,H),b+=3}c.addGroup(g,b,x===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pi=class i extends Le{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class i extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new N,x=new N,w=new N;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],x),f(e[S+2],w),l(y,x,w,v)}function l(v,y,x,w){let S=w+1,M=[];for(let b=0;b<=S;b++){M[b]=[];let I=v.clone().lerp(x,b/S),C=y.clone().lerp(x,b/S),L=S-b;for(let B=0;B<=L;B++)B===0&&b===S?M[b][B]=I:M[b][B]=I.clone().lerp(C,B/L)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(M[b][C+1]),u(M[b+1][C]),u(M[b][C])):(u(M[b][C+1]),u(M[b+1][C+1]),u(M[b+1][C]))}}function c(v){let y=new N;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(x,1-w)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],x=a[v+2],w=a[v+4],S=Math.max(y,x,w),M=Math.min(y,x,w);S>.9&&M<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){let v=new N,y=new N,x=new N,w=new N,S=new ot,M=new ot,b=new ot;for(let I=0,C=0;I<r.length;I+=9,C+=6){v.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),S.set(a[C+0],a[C+1]),M.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),w.copy(v).add(y).add(x).divideScalar(3);let L=p(w);_(S,C+0,v,L),_(M,C+2,y,L),_(b,C+4,x,L)}}function _(v,y,x,w){w<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new ne;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Bu=new N,ku=new N,Ac=new vh,Rc=new vh,Cc=new vh,sr=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ku.subVectors(s[0],s[1]).add(s[0]),c=ku);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Ac.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,_,p),Rc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,_,p),Cc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Rc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Cc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ac.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Np(i,t){let e=1-i;return e*e*t}function Up(i,t){return 2*(1-i)*i*t}function Fp(i,t){return i*i*t}function Vr(i,t,e,n){return Np(i,t)+Up(i,e)+Fp(i,n)}function Op(i,t){let e=1-i;return e*e*e*t}function Bp(i,t){let e=1-i;return 3*e*e*i*t}function kp(i,t){return 3*(1-i)*i*i*t}function zp(i,t){return i*i*i*t}function Hr(i,t,e,n,s){return Op(i,t)+Bp(i,e)+kp(i,n)+zp(i,s)}var la=class extends zn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(t,s.x,r.x,a.x,o.x),Hr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends zn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Hr(t,s.x,r.x,a.x,o.x),Hr(t,s.y,r.y,a.y,o.y),Hr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends zn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends zn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends zn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,s.x,r.x,a.x),Vr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends zn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(t,s.x,r.x,a.x),Vr(t,s.y,r.y,a.y),Vr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hs=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(zu(o,l.x,c.x,h.x,d.x),zu(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},No=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:sr,CubicBezierCurve:la,CubicBezierCurve3:Lo,EllipseCurve:ir,LineCurve:ca,LineCurve3:Do,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:hs}),Uo=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new No[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},da=class extends Uo{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ca(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ha(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new la(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new hs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gn=class extends da{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new da().fromJSON(s))}return this}};function Gp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=qp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return fa(r,a,e,o,l,c,0),a}function Fd(i,t,e,n,s){let r;if(s===im(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Gu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Gu(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(ma(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||qe(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Kp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hp(i,n,s,r):Vp(i)){t.push(l.i,i.i,c.i),ma(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Wp(us(i),t),fa(i,t,e,n,s,r,2)):a===2&&Xp(i,t,e,n,s,r):fa(us(i),t,e,n,s,r,1);break}}}function Vp(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&kr(s,o,r,l,a,c,m.x,m.y)&&qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Hp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),_=Math.max(o,l,c),p=Math.max(h,d,u),g=Fc(f,m,t,e,n),v=Fc(_,p,t,e,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&kr(o,h,l,d,c,u,y.x,y.y)&&qe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=p&&x!==s&&x!==a&&kr(o,h,l,d,c,u,x.x,x.y)&&qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&kr(o,h,l,d,c,u,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=p&&x!==s&&x!==a&&kr(o,h,l,d,c,u,x.x,x.y)&&qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Bd(n,e,e.next,s)&&pa(n,s)&&pa(s,n)&&(t.push(n.i,e.i,s.i),ma(e),ma(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function Xp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tm(a,o)){let l=kd(a,o);a=us(a,a.next),l=us(l,l.next),fa(a,t,e,n,s,r,0),fa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Fd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qp(c))}s.sort(Yp);for(let r=0;r<s.length;r++)e=Zp(s[r],e);return e}function Yp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zp(i,t){let e=Jp(i,t);if(!e)return t;let n=kd(e,i);return us(n,n.next),us(e,e.next)}function Jp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);pa(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&$p(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function $p(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function Kp(i,t,e,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jp(s)}function jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Od(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function kr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Od(i,t,e,n,s,r,a,o)}function tm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!em(i,t)&&(pa(i,t)&&pa(t,i)&&nm(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||rr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Bd(i,t,e,n){let s=co(qe(i,t,e)),r=co(qe(i,t,n)),a=co(qe(e,n,i)),o=co(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||a===0&&lo(e,i,n)||o===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function em(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pa(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function nm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kd(i,t){let e=Oc(i.i,i.x,i.y),n=Oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gu(i,t,e,n){let s=Oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bc=class{static triangulate(t,e,n=2){return Gp(t,e,n)}},rs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vu(t),Hu(n,t);let a=t.length;e.forEach(Vu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Hu(n,e[l]);let o=Bc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var $n=class i extends He{constructor(t=new Gn([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:sm,y,x=!1,w,S,M,b;if(g){y=g.getSpacedPoints(h),x=!0,u=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,nt),S=new N,M=new N,b=new N}u||(p=0,f=0,m=0,_=0);let I=o.extractPoints(c),C=I.shape,L=I.holes;if(!rs.isClockWise(C)){C=C.reverse();for(let nt=0,xt=L.length;nt<xt;nt++){let mt=L[nt];rs.isClockWise(mt)&&(L[nt]=mt.reverse())}}function H(nt){let mt=10000000000000001e-36,Rt=nt[0];for(let wt=1;wt<=nt.length;wt++){let Qt=wt%nt.length,Ft=nt[Qt],pe=Ft.x-Rt.x,me=Ft.y-Rt.y,Ee=pe*pe+me*me,F=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Rt.x),Math.abs(Rt.y)),We=mt*F*F;if(Ee<=We){nt.splice(Qt,1),wt--;continue}Rt=Ft}}H(C),L.forEach(H);let D=L.length,V=C;for(let nt=0;nt<D;nt++){let xt=L[nt];C=C.concat(xt)}function J(nt,xt,mt){return xt||te("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(xt,mt)}let G=C.length;function rt(nt,xt,mt){let Rt,wt,Qt,Ft=nt.x-xt.x,pe=nt.y-xt.y,me=mt.x-nt.x,Ee=mt.y-nt.y,F=Ft*Ft+pe*pe,We=Ft*Ee-pe*me;if(Math.abs(We)>Number.EPSILON){let fe=Math.sqrt(F),Ht=Math.sqrt(me*me+Ee*Ee),st=xt.x-pe/fe,Ge=xt.y+Ft/fe,Zt=mt.x-Ee/Ht,Jt=mt.y+me/Ht,R=((Zt-st)*Ee-(Jt-Ge)*me)/(Ft*Ee-pe*me);Rt=st+Ft*R-nt.x,wt=Ge+pe*R-nt.y;let T=Rt*Rt+wt*wt;if(T<=2)return new ot(Rt,wt);Qt=Math.sqrt(T/2)}else{let fe=!1;Ft>Number.EPSILON?me>Number.EPSILON&&(fe=!0):Ft<-Number.EPSILON?me<-Number.EPSILON&&(fe=!0):Math.sign(pe)===Math.sign(Ee)&&(fe=!0),fe?(Rt=-pe,wt=Ft,Qt=Math.sqrt(F)):(Rt=Ft,wt=pe,Qt=Math.sqrt(F/2))}return new ot(Rt/Qt,wt/Qt)}let Y=[];for(let nt=0,xt=V.length,mt=xt-1,Rt=nt+1;nt<xt;nt++,mt++,Rt++)mt===xt&&(mt=0),Rt===xt&&(Rt=0),Y[nt]=rt(V[nt],V[mt],V[Rt]);let it=[],at,Nt=Y.concat();for(let nt=0,xt=D;nt<xt;nt++){let mt=L[nt];at=[];for(let Rt=0,wt=mt.length,Qt=wt-1,Ft=Rt+1;Rt<wt;Rt++,Qt++,Ft++)Qt===wt&&(Qt=0),Ft===wt&&(Ft=0),at[Rt]=rt(mt[Rt],mt[Qt],mt[Ft]);it.push(at),Nt=Nt.concat(at)}let Yt;if(p===0)Yt=rs.triangulateShape(V,L);else{let nt=[],xt=[];for(let mt=0;mt<p;mt++){let Rt=mt/p,wt=f*Math.cos(Rt*Math.PI/2),Qt=m*Math.sin(Rt*Math.PI/2)+_;for(let Ft=0,pe=V.length;Ft<pe;Ft++){let me=J(V[Ft],Y[Ft],Qt);Bt(me.x,me.y,-wt),Rt===0&&nt.push(me)}for(let Ft=0,pe=D;Ft<pe;Ft++){let me=L[Ft];at=it[Ft];let Ee=[];for(let F=0,We=me.length;F<We;F++){let fe=J(me[F],at[F],Qt);Bt(fe.x,fe.y,-wt),Rt===0&&Ee.push(fe)}Rt===0&&xt.push(Ee)}}Yt=rs.triangulateShape(nt,xt)}let O=Yt.length,dt=m+_;for(let nt=0;nt<G;nt++){let xt=u?J(C[nt],Nt[nt],dt):C[nt];x?(M.copy(w.normals[0]).multiplyScalar(xt.x),S.copy(w.binormals[0]).multiplyScalar(xt.y),b.copy(y[0]).add(M).add(S),Bt(b.x,b.y,b.z)):Bt(xt.x,xt.y,0)}for(let nt=1;nt<=h;nt++)for(let xt=0;xt<G;xt++){let mt=u?J(C[xt],Nt[xt],dt):C[xt];x?(M.copy(w.normals[nt]).multiplyScalar(mt.x),S.copy(w.binormals[nt]).multiplyScalar(mt.y),b.copy(y[nt]).add(M).add(S),Bt(b.x,b.y,b.z)):Bt(mt.x,mt.y,d/h*nt)}for(let nt=p-1;nt>=0;nt--){let xt=nt/p,mt=f*Math.cos(xt*Math.PI/2),Rt=m*Math.sin(xt*Math.PI/2)+_;for(let wt=0,Qt=V.length;wt<Qt;wt++){let Ft=J(V[wt],Y[wt],Rt);Bt(Ft.x,Ft.y,d+mt)}for(let wt=0,Qt=L.length;wt<Qt;wt++){let Ft=L[wt];at=it[wt];for(let pe=0,me=Ft.length;pe<me;pe++){let Ee=J(Ft[pe],at[pe],Rt);x?Bt(Ee.x,Ee.y+y[h-1].y,y[h-1].x+mt):Bt(Ee.x,Ee.y,d+mt)}}}K(),At();function K(){let nt=s.length/3;if(u){let xt=0,mt=G*xt;for(let Rt=0;Rt<O;Rt++){let wt=Yt[Rt];Ot(wt[2]+mt,wt[1]+mt,wt[0]+mt)}xt=h+p*2,mt=G*xt;for(let Rt=0;Rt<O;Rt++){let wt=Yt[Rt];Ot(wt[0]+mt,wt[1]+mt,wt[2]+mt)}}else{for(let xt=0;xt<O;xt++){let mt=Yt[xt];Ot(mt[2],mt[1],mt[0])}for(let xt=0;xt<O;xt++){let mt=Yt[xt];Ot(mt[0]+G*h,mt[1]+G*h,mt[2]+G*h)}}n.addGroup(nt,s.length/3-nt,0)}function At(){let nt=s.length/3,xt=0;St(V,xt),xt+=V.length;for(let mt=0,Rt=L.length;mt<Rt;mt++){let wt=L[mt];St(wt,xt),xt+=wt.length}n.addGroup(nt,s.length/3-nt,1)}function St(nt,xt){let mt=nt.length;for(;--mt>=0;){let Rt=mt,wt=mt-1;wt<0&&(wt=nt.length-1);for(let Qt=0,Ft=h+p*2;Qt<Ft;Qt++){let pe=G*Qt,me=G*(Qt+1),Ee=xt+Rt+pe,F=xt+wt+pe,We=xt+wt+me,fe=xt+Rt+me;Ut(Ee,F,We,fe)}}}function Bt(nt,xt,mt){l.push(nt),l.push(xt),l.push(mt)}function Ot(nt,xt,mt){ee(nt),ee(xt),ee(mt);let Rt=s.length/3,wt=v.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);se(wt[0]),se(wt[1]),se(wt[2])}function Ut(nt,xt,mt,Rt){ee(nt),ee(xt),ee(Rt),ee(xt),ee(mt),ee(Rt);let wt=s.length/3,Qt=v.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);se(Qt[0]),se(Qt[1]),se(Qt[3]),se(Qt[1]),se(Qt[2]),se(Qt[3])}function ee(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function se(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new No[s.type]().fromJSON(s)),new i(n,t.options)}},sm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-d),new ot(u,1-m),new ot(_,1-g)]:[new ot(o,1-l),new ot(h,1-d),new ot(f,1-m),new ot(p,1-g)]}};function rm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ds=class i extends Io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fs=class i extends He{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new N,u=new ot,f=new N,m=new N,_=new N,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=e;v++){let y=n+v*h*s,x=Math.sin(y),w=Math.cos(y);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*w,a.push(d.x,d.y,d.z),u.x=v/e,u.y=S/(t.length-1),o.push(u.x,u.y);let M=l[3*S+0]*x,b=l[3*S+1],I=l[3*S+0]*w;c.push(M,b,I)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let x=y+v*t.length,w=x,S=x+t.length,M=x+t.length+1,b=x+1;r.push(w,S,b),r.push(M,b,S)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ae=class i extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let y=0;y<c;y++){let x=y*d-r;m.push(x,-v,0),_.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,x=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;f.push(y,x,S),f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ge=class i extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let v=[],y=g/n,x=a+y*o,w=t*Math.cos(x),S=Math.sqrt(t*t-w*w),M=0;g===0&&a===0?M=.5/e:g===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;d.x=-S*Math.cos(C),d.y=w,d.z=S*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(I+M,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let y=h[g][v+1],x=h[g][v],w=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(y,x,S),(g!==n-1||l<Math.PI)&&f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class i extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,m=new N;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,v=(s+1)*(_-1)+p-1,y=(s+1)*(_-1)+p,x=(s+1)*_+p;l.push(g,v,x),l.push(v,y,x)}this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ga=class i extends He{constructor(t=new ua(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new ot,h=new N,d=[],u=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function _(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),g()}function p(y){h=t.getPointAt(y/e,h);let x=a.normals[y],w=a.binormals[y];for(let S=0;S<=s;S++){let M=S/s*Math.PI*2,b=Math.sin(M),I=-Math.cos(M);l.x=I*x.x+b*w.x,l.y=I*x.y+b*w.y,l.z=I*x.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let w=(s+1)*(y-1)+(x-1),S=(s+1)*y+(x-1),M=(s+1)*y+x,b=(s+1)*(y-1)+x;m.push(w,S,b),m.push(S,M,b)}}function v(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new No[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wu(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var zd={clone:vs,merge:Sn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fo=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oi=class extends ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){as('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ar=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-n;break;case Uc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,l=2*n-e;break;case Uc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-u*p+2*u*_-u*m,v=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-f)*p+(1.5+f)*_+.5*m,x=f*p-f*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+y*a[l+w]+x*a[d+w];return r}},ko=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},zo=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Go=class extends qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=f*u+m*2,v=d[g],y=d[g+1],x=t*u+m*2,w=h[x],S=h[x+1],M=hm(n,e,v,w,s);r[m]=Gd(M,_,y,S,p)}return r}};function Gd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Gd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ho(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case Lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ho(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ho(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=wo;var Yi=class extends Vn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Wr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="color";var Ho=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="number";var Wo=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},_a=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Vn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Wr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new qo,Yo=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xa=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ic=new ne,Yu=new N,Zu=new N,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new N,fo=new en,ci=new N,va=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(uo,fo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new N,Ju=new ot,$u=new ot,Mn=class extends va{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,$u),e.subVectors($u,Ju)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kc=class extends ya{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Ma=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ps=class extends va{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zc=class extends ya{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ws=-90,Xs=1,cr=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Zo=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",um=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",dm="[^"+Sh.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",bh),pm=/(WCOD+)?/.source.replace("WCOD",dm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),_m=new RegExp("^"+fm+pm+mm+gm+"$"),xm=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(um,"")}static parseTrackName(t){let e=_m.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Gc;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);var Vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function wh(i,t,e,n){let s=ym(n);switch(e){case lh:return i*t;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case Aa:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Il:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(i){switch(i){case Nn:case sh:return{byteLength:1,components:1};case fr:case rh:case Xn:return{byteLength:2,components:1};case Qo:case tl:return{byteLength:2,components:4};case Hn:case jo:case Wn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,v0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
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
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Sm,alphahash_pars_fragment:bm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:km,clipping_planes_vertex:zm,color_fragment:Gm,color_pars_fragment:Vm,color_pars_vertex:Hm,color_vertex:Wm,common:Xm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Ym,displacementmap_vertex:Zm,emissivemap_fragment:Jm,emissivemap_pars_fragment:$m,colorspace_fragment:Km,colorspace_pars_fragment:jm,envmap_fragment:Qm,envmap_common_pars_fragment:t0,envmap_pars_fragment:e0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:f0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:u0,lights_pars_begin:d0,lights_toon_fragment:p0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:_0,lights_physical_fragment:x0,lights_physical_pars_fragment:y0,lights_fragment_begin:v0,lights_fragment_maps:M0,lights_fragment_end:S0,lightprobes_pars_fragment:b0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:A0,map_fragment:R0,map_pars_fragment:C0,map_particle_fragment:I0,map_particle_pars_fragment:P0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:D0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:F0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:k0,normal_fragment_maps:z0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:H0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:Z0,opaque_fragment:J0,packing:$0,premultiplied_alpha_fragment:K0,project_vertex:j0,dithering_fragment:Q0,dithering_pars_fragment:tg,roughnessmap_fragment:eg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:ag,skinbase_vertex:og,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:dg,tonemapping_fragment:fg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:_g,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:vg,background_vert:Mg,background_frag:Sg,backgroundCube_vert:bg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Eg,depth_vert:Ag,depth_frag:Rg,distance_vert:Cg,distance_frag:Ig,equirect_vert:Pg,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:zg,meshnormal_vert:Gg,meshnormal_frag:Vg,meshphong_vert:Hg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:Jg,points_frag:$g,shadow_vert:Kg,shadow_frag:jg,sprite_vert:Qg,sprite_frag:t1},It={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},gi={basic:{uniforms:Sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Sn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Sn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Sn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Lt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Sn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Sn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Sn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Sn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Sn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Sn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Sn([It.common,It.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Sn([It.lights,It.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};gi.physical={uniforms:Sn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Ol={r:0,b:0,g:0},e1=new ne,df=new ie;df.set(-1,0,0,0,1,0,0,0,1);function n1(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let x=v.backgroundBlurriness>0;y=t.get(y,x)}return y}function m(v){let y=!1,x=f(v);x===null?p(a,o):x&&x.isColor&&(p(x,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,y){let x=f(y);x&&x.isCubeTexture?(c===void 0&&(c=new tn(new Cn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:vs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(df),c.material.toneMapped=ve.getTransfer(x.colorSpace)!==Pe,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new tn(new ae(2,2),new In({name:"BackgroundMaterial",uniforms:vs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Ol,Mh(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:_,dispose:g}}function i1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,B,H,D,V){let J=!1,G=d(L,D,H,B);r!==G&&(r=G,c(r.object)),J=f(L,D,H,V),J&&m(L,D,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,x(L,B,H,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,B,H,D){let V=D.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let G=L.isInstancedMesh===!0?L.id:0,rt=J[G];rt===void 0&&(rt={},J[G]=rt);let Y=rt[H.id];Y===void 0&&(Y={},rt[H.id]=Y);let it=Y[V];return it===void 0&&(it=u(l()),Y[V]=it),it}function u(L){let B=[],H=[],D=[];for(let V=0;V<e;V++)B[V]=0,H[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,B,H,D){let V=r.attributes,J=B.attributes,G=0,rt=H.getAttributes();for(let Y in rt)if(rt[Y].location>=0){let at=V[Y],Nt=J[Y];if(Nt===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Nt=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Nt=L.instanceColor)),at===void 0||at.attribute!==Nt||Nt&&at.data!==Nt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function m(L,B,H,D){let V={},J=B.attributes,G=0,rt=H.getAttributes();for(let Y in rt)if(rt[Y].location>=0){let at=J[Y];at===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(at=L.instanceColor));let Nt={};Nt.attribute=at,at&&at.data&&(Nt.data=at.data),V[Y]=Nt,G++}r.attributes=V,r.attributesNum=G,r.index=D}function _(){let L=r.newAttributes;for(let B=0,H=L.length;B<H;B++)L[B]=0}function p(L){g(L,0)}function g(L,B){let H=r.newAttributes,D=r.enabledAttributes,V=r.attributeDivisors;H[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),V[L]!==B&&(i.vertexAttribDivisor(L,B),V[L]=B)}function v(){let L=r.newAttributes,B=r.enabledAttributes;for(let H=0,D=B.length;H<D;H++)B[H]!==L[H]&&(i.disableVertexAttribArray(H),B[H]=0)}function y(L,B,H,D,V,J,G){G===!0?i.vertexAttribIPointer(L,B,H,V,J):i.vertexAttribPointer(L,B,H,D,V,J)}function x(L,B,H,D){_();let V=D.attributes,J=H.getAttributes(),G=B.defaultAttributeValues;for(let rt in J){let Y=J[rt];if(Y.location>=0){let it=V[rt];if(it===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),it!==void 0){let at=it.normalized,Nt=it.itemSize,Yt=t.get(it);if(Yt===void 0)continue;let O=Yt.buffer,dt=Yt.type,K=Yt.bytesPerElement,At=dt===i.INT||dt===i.UNSIGNED_INT||it.gpuType===jo;if(it.isInterleavedBufferAttribute){let St=it.data,Bt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Ot=it.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Ut=0;Ut<Y.locationSize;Ut++)g(Y.location+Ut,St.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Ut=0;Ut<Y.locationSize;Ut++)p(Y.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Ut=0;Ut<Y.locationSize;Ut++)y(Y.location+Ut,Nt/Y.locationSize,dt,at,Bt*K,(Ot+Nt/Y.locationSize*Ut)*K,At)}else{if(it.isInstancedBufferAttribute){for(let St=0;St<Y.locationSize;St++)g(Y.location+St,it.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<Y.locationSize;St++)p(Y.location+St);i.bindBuffer(i.ARRAY_BUFFER,O);for(let St=0;St<Y.locationSize;St++)y(Y.location+St,Nt/Y.locationSize,dt,at,Nt*K,Nt/Y.locationSize*St*K,At)}}else if(G!==void 0){let at=G[rt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(Y.location,at);break;case 3:i.vertexAttrib3fv(Y.location,at);break;case 4:i.vertexAttrib4fv(Y.location,at);break;default:i.vertexAttrib1fv(Y.location,at)}}}}v()}function w(){I();for(let L in n){let B=n[L];for(let H in B){let D=B[H];for(let V in D){let J=D[V];for(let G in J)h(J[G].object),delete J[G];delete D[V]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let H in B){let D=B[H];for(let V in D){let J=D[V];for(let G in J)h(J[G].object),delete J[G];delete D[V]}}delete n[L.id]}function M(L){for(let B in n){let H=n[B];for(let D in H){let V=H[D];if(V[L.id]===void 0)continue;let J=V[L.id];for(let G in J)h(J[G].object),delete J[G];delete V[L.id]}}}function b(L){for(let B in n){let H=n[B],D=L.isInstancedMesh===!0?L.id:0,V=H[D];if(V!==void 0){for(let J in V){let G=V[J];for(let rt in G)h(G[rt].object),delete G[rt];delete V[J]}delete H[D],Object.keys(H).length===0&&delete n[B]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function s1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==jn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let b=M===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Nn&&M!==Wn&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:S}}function a1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,y=v*4,x=g.clippingState||null;l.value=x,x=h(m,u,y,f);for(let w=0;w!==y;++w)x[w]=e[w];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var La=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:gs});r.uniforms.tEquirect.value=e;let a=new tn(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=An),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hd=256,o1=3,l1=20,ff=256,pf=16,c1=3,h1=new N,u1=new Lt,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new tn(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=h1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(u1));let p=new cr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hd,_h(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===dr?this._setSize(t.image.length===0?Hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wd(t,!1,!1),n=Math.log2(t)-o1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xs||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d1(),this._integrationMaterial=f1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-c1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Wd(i,t,e){return new La(i,{minFilter:Li,generateMipmaps:t,type:Xn,colorSpace:os,depthBuffer:e})}function Da(i,t,e){return new In({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:mn,blending:gs,depthTest:!1,depthWrite:!1})}function d1(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ff}u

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
	`)}function f1(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function p1(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l1}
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
	`)}function Xd(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qd(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function m1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Jo||f===$o)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new La(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Jo||f===$o,_=f===xs||f===dr;if(m||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new mr(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new mr(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Jo?u.mapping=xs:f===$o&&(u.mapping=dr),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function g1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&as("WebGLRenderer: "+n+" extension not supported."),s}}}function _1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.array.length:p.array.length/3-1,y=p.count>=65535?jr:Kr,x=new y(Math.ceil(v/3)*6,1),w=x.array;if(_!==null){let M=_.array;g=_.version;for(let b=0,I=0;b<v;b+=3){let C=M[b+0],L=M[b+1],B=M[b+2];w[I++]=C,w[I++]=L,w[I++]=L,w[I++]=B,w[I++]=B,w[I++]=C}}else{g=p.version;for(let M=0,b=0;M<v;M+=3){let I=M+0,C=M+1,L=M+2;w[b++]=I,w[b++]=C,w[b++]=C,w[b++]=L,w[b++]=L,w[b++]=I}}x.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,x)}function u(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function x1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function y1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v1(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*w*4*d),M=new Zr(S,x,w,d);M.type=Wn,M.needsUpdate=!0;let b=y*4;for(let C=0;C<d;C++){let L=p[C],B=g[C],H=v[C],D=x*w*4*C;for(let V=0;V<L.count;V++){let J=V*b;f===!0&&(s.fromBufferAttribute(L,V),S[D+J+0]=s.x,S[D+J+1]=s.y,S[D+J+2]=s.z,S[D+J+3]=0),m===!0&&(s.fromBufferAttribute(B,V),S[D+J+4]=s.x,S[D+J+5]=s.y,S[D+J+6]=s.z,S[D+J+7]=0),_===!0&&(s.fromBufferAttribute(H,V),S[D+J+8]=s.x,S[D+J+9]=s.y,S[D+J+10]=s.z,S[D+J+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:M,size:new ot(x,w)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function M1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var S1={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function b1(i,t,e,n,s,r){let a=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new He;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));let d=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tn(h,d),f=new ps(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,y=[],x=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),l!==null&&l.setSize(w,S);for(let M=0;M<y.length;M++){let b=y[M];b.setSize&&b.setSize(w,S)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;let S=a.width,M=a.height;y.length>0&&o===null&&(o=new Rn(S,M,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(S,M,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new ai(S,M),r===!0&&(c.format=Di,c.type=ys)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<y.length;I++){let C=y[I];C.setSize&&C.setSize(S,M),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,S){if(p||w.toneMapping===Kn&&y.length===0)return!1;if(v=S,S!==null){let M=S.width,b=S.height;(a.width!==M||a.height!==b)&&this.setSize(M,b)}return x===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Kn,!0},this.hasRenderPass=function(){return x},this.end=function(w,S){w.toneMapping=g,p=!0;let M=a,b=o;for(let I=0;I<y.length;I++){let C=y[I];C.enabled!==!1&&(C.render(w,b,M,S),C.needsSwap!==!1&&(M=b,b=b===o?l:o))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,d.defines={},ve.getTransfer(m)===Pe&&(d.defines.SRGB_TRANSFER="");let I=S1[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,w.setRenderTarget(v),w.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var mf=new pn,gf=new ai(1,1),_f=new aa(1),xf=new Zr,yf=new Ao,vf=new ra,Yd=[],Zd=[],Jd=new Float32Array(16),$d=new Float32Array(9),Kd=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yd[s];if(r===void 0&&(r=new Float32Array(s),Yd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function R1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),sn(e,n)}}function C1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),sn(e,n)}}function I1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Jd.set(n),i.uniformMatrix4fv(this.addr,!1,Jd),sn(e,n)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function U1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Gl(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(gf):r=mf,e.setTexture2D(t||r,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yf,s)}function G1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(_f):r=vf,e.setTextureCube(t||r,s)}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xf,s)}function H1(i){switch(i){case 5126:return w1;case 35664:return T1;case 35665:return E1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(i,t){i.uniform1fv(this.addr,t)}function X1(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function q1(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function Y1(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Z1(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J1(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $1(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K1(i,t){i.uniform1iv(this.addr,t)}function j1(i,t){i.uniform2iv(this.addr,t)}function Q1(i,t){i.uniform3iv(this.addr,t)}function t_(i,t){i.uniform4iv(this.addr,t)}function e_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function i_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function r_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Gl(gf):a=mf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yf,r[a])}function o_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Gl(_f):a=vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xf,r[a])}function c_(i){switch(i){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return Z1;case 35675:return J1;case 35676:return $1;case 5124:case 35670:return K1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function jd(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),a=Th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jd(e,c===void 0?new Ah(o,i,t):new Rh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ch(o),jd(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);h_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var u_=37297,d_=0;function f_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tf=new ie;function p_(i){ve._getMatrix(tf,ve.workingColorSpace,i);let t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+f_(i.getShaderSource(t),o)}else return r}function m_(i,t){let e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var g_={[$c]:"Linear",[Kc]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[nh]:"Neutral",[th]:"Custom"};function __(i,t){let e=g_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bl=new N;function x_(){ve.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),t=Bl.y.toFixed(4),e=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function v_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pa(i){return i!==""}function nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(S_,b_)}function b_(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(i){return i.replace(w_,T_)}function T_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var E_={[ms]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function A_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[dr]:"ENVMAP_MODE_REFRACTION"};function C_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[Jc]:"ENVMAP_BLENDING_MULTIPLY",[xd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function P_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":I_[i.combine]||"ENVMAP_BLENDING_NONE"}function L_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=A_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C_(e),d=P_(e),u=y_(e),f=v_(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(_=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?de.tonemapping_pars_fragment:"",e.toneMapping!==Kn?__("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Ih(a),a=nf(a,e),a=sf(a,e),o=Ih(o),o=nf(o,e),o=sf(o,e),a=rf(a),o=rf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+a,y=g+p+o,x=Qd(s,s.VERTEX_SHADER,v),w=Qd(s,s.FRAGMENT_SHADER,y);s.attachShader(m,x),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(x)||"",H=s.getShaderInfoLog(w)||"",D=L.trim(),V=B.trim(),J=H.trim(),G=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,x,w);else{let Y=ef(s,x,"vertex"),it=ef(s,w,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+it)}else D!==""?Kt("WebGLProgram: Program Info Log:",D):(V===""||J==="")&&(rt=!1);rt&&(C.diagnostics={runnable:G,programLog:D,vertexShader:{log:V,prefix:_},fragmentShader:{log:J,prefix:p}})}s.deleteShader(x),s.deleteShader(w),M=new pr(s,m),b=M_(s,m)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,u_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=w,this}var D_=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};function N_(i){return i===Ji||i===Aa||i===Ra}function U_(i,t,e,n,s,r){let a=new Jr,o=new Ph,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,C,L,B){let H=C.fog,D=L.geometry,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,G=t.get(M.envMap||V,J),rt=u[M.type],Y=n.precision;M.precision!==null&&(Y=n.getMaxPrecision(M.precision),Y!==M.precision&&Kt("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,at=it!==void 0?it.length:0,Nt=0;D.morphAttributes.position!==void 0&&(Nt=1),D.morphAttributes.normal!==void 0&&(Nt=2),D.morphAttributes.color!==void 0&&(Nt=3);let Yt,O,dt,K;if(rt){let Ct=gi[rt];Yt=Ct.vertexShader,O=Ct.fragmentShader}else{Yt=M.vertexShader,O=M.fragmentShader;let Ct=o.getVertexShaderStage(M),Ne=o.getFragmentShaderStage(M);o.update(M,Ct,Ne),dt=Ct.id,K=Ne.id}let At=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,Ot=L.isBatchedMesh===!0,Ut=!!M.map,ee=!!M.matcap,se=!!G,nt=se&&G.isPMREMTexture===!0,xt=!!M.aoMap,mt=!!M.lightMap,Rt=!!M.bumpMap&&M.wireframe===!1,wt=!!M.normalMap,Qt=!!M.displacementMap,Ft=!!M.emissiveMap,pe=!!M.metalnessMap,me=!!M.roughnessMap,Ee=M.anisotropy>0,F=M.clearcoat>0,We=M.diffuseRoughness>0,fe=M.dispersion>0,Ht=M.retroreflectivity>0,st=M.iridescence>0,Ge=M.sheen>0,Zt=M.transmission>0,Jt=Ee&&!!M.anisotropyMap,R=F&&!!M.clearcoatMap,T=F&&!!M.clearcoatNormalMap,k=F&&!!M.clearcoatRoughnessMap,ut=We&&!!M.diffuseRoughnessMap,tt=st&&!!M.iridescenceMap,et=st&&!!M.iridescenceThicknessMap,ct=Ge&&!!M.sheenColorMap,X=Ge&&!!M.sheenRoughnessMap,$=!!M.specularMap,ft=!!M.specularColorMap,P=!!M.specularIntensityMap,j=Zt&&!!M.transmissionMap,Z=Zt&&!!M.thicknessMap,Mt=!!M.gradientMap,yt=!!M.alphaMap,vt=M.alphaTest>0,Xt=!!M.alphaHash,ce=!!M.extensions,gt=Kn;M.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(gt=i.toneMapping);let $t=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,le={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:O,defines:M.defines,customVertexShaderID:dt,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:Ot,batchingColor:Ot&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ut,matcap:ee,envMap:se,envMapMode:se&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?$t.length-1:null,envMapSize:nt?$t[0].width:null,aoMap:xt,lightMap:mt,bumpMap:Rt,normalMap:wt,displacementMap:Qt,emissiveMap:Ft,normalMapObjectSpace:wt&&M.normalMapType===bd,normalMapTangentSpace:wt&&M.normalMapType===Ul,packedNormalMap:wt&&M.normalMapType===Ul&&N_(M.normalMap.format),metalnessMap:pe,roughnessMap:me,anisotropy:Ee,anisotropyMap:Jt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:We,diffuseRoughnessMap:ut,dispersion:fe,retroreflection:Ht,iridescence:st,iridescenceMap:tt,iridescenceThicknessMap:et,sheen:Ge,sheenColorMap:ct,sheenRoughnessMap:X,specularMap:$,specularColorMap:ft,specularIntensityMap:P,transmission:Zt,transmissionMap:j,thicknessMap:Z,gradientMap:Mt,opaque:M.transparent===!1&&M.blending===ur&&M.alphaToCoverage===!1,alphaMap:yt,alphaTest:vt,alphaHash:Xt,combine:M.combine,mapUv:Ut&&f(M.map.channel),aoMapUv:xt&&f(M.aoMap.channel),lightMapUv:mt&&f(M.lightMap.channel),bumpMapUv:Rt&&f(M.bumpMap.channel),normalMapUv:wt&&f(M.normalMap.channel),displacementMapUv:Qt&&f(M.displacementMap.channel),emissiveMapUv:Ft&&f(M.emissiveMap.channel),metalnessMapUv:pe&&f(M.metalnessMap.channel),roughnessMapUv:me&&f(M.roughnessMap.channel),anisotropyMapUv:Jt&&f(M.anisotropyMap.channel),clearcoatMapUv:R&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:et&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(M.sheenRoughnessMap.channel),specularMapUv:$&&f(M.specularMap.channel),specularColorMapUv:ft&&f(M.specularColorMap.channel),specularIntensityMapUv:P&&f(M.specularIntensityMap.channel),transmissionMapUv:j&&f(M.transmissionMap.channel),thicknessMapUv:Z&&f(M.thicknessMap.channel),alphaMapUv:yt&&f(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(wt||Ee),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ut||yt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&wt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ut&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ft&&M.emissiveMap.isVideoTexture===!0&&ve.getTransfer(M.emissiveMap.colorSpace)===Pe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Me,flipSided:M.side===mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ce&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&M.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function _(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(p(b,M),g(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function p(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function v(M){let b=u[M.type],I;if(b){let C=gi[b];I=zd.clone(C.uniforms)}else I=M.uniforms;return I}function y(M,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new L_(i,b,M,s),c.push(I),h.set(b,I)),I}function x(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:S}}function F_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,_,p,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=p,v.group=g),t++,v}function l(u,f,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let y=o(u,f,m,_,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(u,f,m,_,p,g){let v=o(u,f,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||O_),n.length>1&&n.sort(f||of),s.length>1&&s.sort(f||of)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function B_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lf,i.set(n,[a])):s>=r.length?(a=new lf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function k_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Lt};break;case"SpotLight":e={position:new N,direction:new N,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var G_=0;function V_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H_(i){let t=new k_,e=z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ne,a=new ne;function o(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,v=0,y=0,x=0,w=0,S=0,M=0,b=0,I=0,C=0;c.sort(V_);for(let B=0,H=c.length;B<H;B++){let D=c[B],V=D.color,J=D.intensity,G=D.distance,rt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ji?rt=D.shadow.map.texture:rt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*J,d+=V.g*J,u+=V.b*J;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],J);C++}else if(D.isSunLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[m]=at,n.sunShadowMap[m]=rt;let Nt=it.getViewportCount();for(let Yt=0;Yt<Nt;Yt++)n.sunShadowMatrix[_+Yt]=it.getMatrix(Yt),n.sunShadowCascade[_+Yt]=it._cascadeData[Yt];_+=Nt,m++}n.sun[f]=Y,f++}else if(D.isDirectionalLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let it=D.shadow,at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=rt,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=Y,p++}else if(D.isSpotLight){let Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(V).multiplyScalar(J),Y.distance=G,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[v]=Y;let it=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,it.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=it.matrix,D.castShadow){let at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,n.spotShadow[v]=at,n.spotShadowMap[v]=rt,M++}v++}else if(D.isRectAreaLight){let Y=t.get(D);Y.color.copy(V).multiplyScalar(J),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=Y,y++}else if(D.isPointLight){let Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let it=D.shadow,at=e.get(D);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=Y,g++}else if(D.isHemisphereLight){let Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(J),Y.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[x]=Y,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==y||L.hemiLength!==x||L.numSunShadows!==m||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==M||L.numSpotMaps!==b||L.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=x,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=y,L.hemiLength=x,L.numSunShadows=m,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=M,L.numSpotMaps=b,L.numLightProbes=C,n.version=G_++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let x=c[v];if(x.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),d++}else if(x.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(x.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(x.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function cf(i){let t=new H_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function W_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cf(i),t.set(s,[o])):r>=a.length?(o=new cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Z_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],hf=new ne,Ia=new N,Eh=new N;function J_(i,t,e){let n=new Xi,s=new ot,r=new ot,a=new Ue,o=new ar,l=new Oo,c={},h=e.maxTextureSize,d={[fi]:mn,[mn]:fi,[Me]:Me},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new He;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tn(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let g=this.type;this.render=function(S,M,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Qu&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(gs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let H=g!==this.type;H&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=S.length;D<V;D++){let J=S[D],G=J.shadow;if(G===void 0){Kt("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let rt=G.getFrameExtents();s.multiply(rt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,G.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===hr){if(J.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Rn(s.x,s.y,{format:Ji,type:Xn,minFilter:An,magFilter:An,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new ai(s.x,s.y,Wn),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=Ci,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn}else J.isPointLight?(G.map=new La(s.x),G.map.depthTexture=new aa(s.x,Hn)):(G.map=new Rn(s.x,s.y),G.map.depthTexture=new ai(s.x,s.y,Hn)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=Ci,this.type===ms?(G.map.depthTexture.compareFunction=Y?dh:uh,G.map.depthTexture.minFilter=An,G.map.depthTexture.magFilter=An):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let it=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,b);let at=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Nt=0;Nt<it;Nt++){let Yt=G.getCamera(Nt);if(J.isPointLight){let O=G.camera,dt=G.matrix,K=J.distance||O.far;K!==O.far&&(O.far=K,O.updateProjectionMatrix()),Ia.setFromMatrixPosition(J.matrixWorld),O.position.copy(Ia),Eh.copy(O.position),Eh.add(Y_[Nt]),O.up.copy(Z_[Nt]),O.lookAt(Eh),O.updateMatrixWorld(),dt.makeTranslation(-Ia.x,-Ia.y,-Ia.z),hf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),G._frustum.setFromProjectionMatrix(hf,O.coordinateSystem,O.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Nt),i.clear();else{Nt===0&&(i.setRenderTarget(G.map),i.clear());let O=G.getViewport(Nt);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),B.viewport(a)}n=G.getFrustum(Nt),x(M,b,Yt,J,at,this.type)}G.isPointLightShadow!==!0&&this.type===hr&&v(G,b),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,L)};function v(S,M){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Rn(s.x,s.y,{format:Ji,type:Xn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,b,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,b,f,_,null)}function y(S,M,b,I){let C=null,L=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)C=L;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let B=C.uuid,H=M.uuid,D=c[B];D===void 0&&(D={},c[B]=D);let V=D[H];V===void 0&&(V=C.clone(),D[H]=V,M.addEventListener("dispose",w)),C=V}if(C.visible=M.visible,C.wireframe=M.wireframe,I===hr?C.side=M.shadowSide!==null?M.shadowSide:M.side:C.side=M.shadowSide!==null?M.shadowSide:d[M.side],C.alphaMap=M.alphaMap,C.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,C.map=M.map,C.clipShadows=M.clipShadows,C.clippingPlanes=M.clippingPlanes,C.clipIntersection=M.clipIntersection,C.displacementMap=M.displacementMap,C.displacementScale=M.displacementScale,C.displacementBias=M.displacementBias,C.wireframeLinewidth=M.wireframeLinewidth,C.linewidth=M.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=b}return C}function x(S,M,b,I,C,L){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===hr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let D=t.update(S),V=S.material;if(Array.isArray(V)){let J=D.groups;for(let G=0,rt=J.length;G<rt;G++){let Y=J[G],it=V[Y.materialIndex];if(it&&it.visible){let at=y(S,it,I,L);S.onBeforeShadow(i,S,M,b,D,at,Y),i.renderBufferDirect(b,null,D,at,S,Y),S.onAfterShadow(i,S,M,b,D,at,Y)}}}else if(V.visible){let J=y(S,V,I,L);S.onBeforeShadow(i,S,M,b,D,J,null),i.renderBufferDirect(b,null,D,J,S,null),S.onAfterShadow(i,S,M,b,D,J,null)}}let H=S.children;for(let D=0,V=H.length;D<V;D++)x(H[D],M,b,I,C,L)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let I=c[b],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function $_(i,t){function e(){let P=!1,j=new Ue,Z=null,Mt=new Ue(0,0,0,0);return{setMask:function(yt){Z!==yt&&!P&&(i.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){P=yt},setClear:function(yt,vt,Xt,ce,gt){gt===!0&&(yt*=ce,vt*=ce,Xt*=ce),j.set(yt,vt,Xt,ce),Mt.equals(j)===!1&&(i.clearColor(yt,vt,Xt,ce),Mt.copy(j))},reset:function(){P=!1,Z=null,Mt.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,Z=null,Mt=null,yt=null;return{setReversed:function(vt){if(j!==vt){let Xt=t.get("EXT_clip_control");vt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),j=vt;let ce=yt;yt=null,this.setClear(ce)}},getReversed:function(){return j},setTest:function(vt){vt?St(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!P&&(i.depthMask(vt),Z=vt)},setFunc:function(vt){if(j&&(vt=Dd[vt]),Mt!==vt){switch(vt){case go:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case Mo:i.depthFunc(i.GREATER);break;case So:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=vt}},setLocked:function(vt){P=vt},setClear:function(vt){yt!==vt&&(yt=vt,j&&(vt=1-vt),i.clearDepth(vt))},reset:function(){P=!1,Z=null,Mt=null,yt=null,j=!1}}}function s(){let P=!1,j=null,Z=null,Mt=null,yt=null,vt=null,Xt=null,ce=null,gt=null;return{setTest:function($t){P||($t?St(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function($t){j!==$t&&!P&&(i.stencilMask($t),j=$t)},setFunc:function($t,le,Ct){(Z!==$t||Mt!==le||yt!==Ct)&&(i.stencilFunc($t,le,Ct),Z=$t,Mt=le,yt=Ct)},setOp:function($t,le,Ct){(vt!==$t||Xt!==le||ce!==Ct)&&(i.stencilOp($t,le,Ct),vt=$t,Xt=le,ce=Ct)},setLocked:function($t){P=$t},setClear:function($t){gt!==$t&&(i.clearStencil($t),gt=$t)},reset:function(){P=!1,j=null,Z=null,Mt=null,yt=null,vt=null,Xt=null,ce=null,gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,p=!1,g=null,v=null,y=null,x=null,w=null,S=null,M=null,b=new Lt(0,0,0),I=0,C=!1,L=null,B=null,H=null,D=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,rt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=rt>=1):Y.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=rt>=2);let it=null,at={},Nt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),O=new Ue().fromArray(Nt),dt=new Ue().fromArray(Yt);function K(P,j,Z,Mt){let yt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(P,vt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Z;Xt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(j+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return vt}let At={};At[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Ys),Rt(!1),wt(Hc),St(i.CULL_FACE),xt(gs);function St(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ot(P,j){return u[P]!==j?(i.bindFramebuffer(P,j),u[P]=j,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=j),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Ut(P,j){let Z=m,Mt=!1;if(P){Z=f.get(j),Z===void 0&&(Z=[],f.set(j,Z));let yt=P.textures;if(Z.length!==yt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Xt=yt.length;vt<Xt;vt++)Z[vt]=i.COLOR_ATTACHMENT0+vt;Z.length=yt.length,Mt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(Z)}function ee(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let se={[_s]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};se[id]=i.MIN,se[sd]=i.MAX;let nt={[rd]:i.ZERO,[ad]:i.ONE,[od]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(P,j,Z,Mt,yt,vt,Xt,ce,gt,$t){if(P===gs){p===!0&&(Bt(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),P!==td){if(P!==g||$t!==C){if((v!==_s||w!==_s)&&(i.blendEquation(i.FUNC_ADD),v=_s,w=_s),$t)switch(P){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",P);break}else switch(P){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",P);break}y=null,x=null,S=null,M=null,b.set(0,0,0),I=0,g=P,C=$t}return}yt=yt||j,vt=vt||Z,Xt=Xt||Mt,(j!==v||yt!==w)&&(i.blendEquationSeparate(se[j],se[yt]),v=j,w=yt),(Z!==y||Mt!==x||vt!==S||Xt!==M)&&(i.blendFuncSeparate(nt[Z],nt[Mt],nt[vt],nt[Xt]),y=Z,x=Mt,S=vt,M=Xt),(ce.equals(b)===!1||gt!==I)&&(i.blendColor(ce.r,ce.g,ce.b,gt),b.copy(ce),I=gt),g=P,C=!1}function mt(P,j){P.side===Me?Bt(i.CULL_FACE):St(i.CULL_FACE);let Z=P.side===mn;j&&(Z=!Z),Rt(Z),P.blending===ur&&P.transparent===!1?xt(gs):xt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ft(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function wt(P){P!==Ku?(St(i.CULL_FACE),P!==B&&(P===Hc?i.cullFace(i.BACK):P===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),B=P}function Qt(P){P!==H&&(G&&i.lineWidth(P),H=P)}function Ft(P,j,Z){P?(St(i.POLYGON_OFFSET_FILL),(D!==j||V!==Z)&&(D=j,V=Z,a.getReversed()&&(j=-j,Z=-Z),i.polygonOffset(j,Z))):Bt(i.POLYGON_OFFSET_FILL)}function pe(P){P?St(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function me(P){P===void 0&&(P=i.TEXTURE0+J-1),it!==P&&(i.activeTexture(P),it=P)}function Ee(P,j,Z){Z===void 0&&(it===null?Z=i.TEXTURE0+J-1:Z=it);let Mt=at[Z];Mt===void 0&&(Mt={type:void 0,texture:void 0},at[Z]=Mt),(Mt.type!==P||Mt.texture!==j)&&(it!==Z&&(i.activeTexture(Z),it=Z),i.bindTexture(P,j||At[P]),Mt.type=P,Mt.texture=j)}function F(){let P=at[it];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function Ht(){try{i.texSubImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function st(){try{i.texSubImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function Jt(){try{i.texStorage2D(...arguments)}catch(P){te("WebGLState:",P)}}function R(){try{i.texStorage3D(...arguments)}catch(P){te("WebGLState:",P)}}function T(){try{i.texImage2D(...arguments)}catch(P){te("WebGLState:",P)}}function k(){try{i.texImage3D(...arguments)}catch(P){te("WebGLState:",P)}}function ut(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function tt(P,j){d[P]!==j&&(i.pixelStorei(P,j),d[P]=j)}function et(P){O.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),O.copy(P))}function ct(P){dt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),dt.copy(P))}function X(P,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let Mt=Z.get(P);Mt===void 0&&(Mt=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,Mt,Mt),Z.set(P,Mt))}function $(P,j,Z){let yt=c.get(j).get(P);l[yt]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,Z),l[yt]=Z)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},it=null,at={},u={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,v=null,y=null,x=null,w=null,S=null,M=null,b=new Lt(0,0,0),I=0,C=!1,L=null,B=null,H=null,D=null,V=null,O.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Bt,bindFramebuffer:Ot,drawBuffers:Ut,useProgram:ee,setBlending:xt,setMaterial:mt,setFlipSided:Rt,setCullFace:wt,setLineWidth:Qt,setPolygonOffset:Ft,setScissorTest:pe,activeTexture:me,bindTexture:Ee,unbindTexture:F,compressedTexImage2D:We,compressedTexImage3D:fe,texImage2D:T,texImage3D:k,pixelStorei:tt,getParameter:ut,updateUBOMapping:X,uniformBlockBinding:$,texStorage2D:Jt,texStorage3D:R,texSubImage2D:Ht,texSubImage3D:st,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Zt,scissor:et,viewport:ct,reset:ft}}function K_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):qr("canvas")}function v(R,T,k){let ut=1,tt=Jt(R);if((tt.width>k||tt.height>k)&&(ut=k/Math.max(tt.width,tt.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let et=Math.floor(ut*tt.width),ct=Math.floor(ut*tt.height);u===void 0&&(u=g(et,ct));let X=T?g(et,ct):u;return X.width=et,X.height=ct,X.getContext("2d").drawImage(R,0,0,et,ct),Kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+et+"x"+ct+")."),X}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function y(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,T,k,ut,tt,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct;ut&&(ct=t.get("EXT_texture_norm16"),ct||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8),k===i.UNSIGNED_SHORT&&ct&&(X=ct.R16_EXT),k===i.SHORT&&ct&&(X=ct.R16_SNORM_EXT)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),T===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8),k===i.UNSIGNED_SHORT&&ct&&(X=ct.RG16_EXT),k===i.SHORT&&ct&&(X=ct.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_SHORT&&ct&&(X=ct.RGB16_EXT),k===i.SHORT&&ct&&(X=ct.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),T===i.RGBA){let $=et?Xr:ve.getTransfer(tt);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=$===Pe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ct&&(X=ct.RGBA16_EXT),k===i.SHORT&&ct&&(X=ct.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function M(R,T){let k;return R?T===null||T===Hn||T===ys?k=i.DEPTH24_STENCIL8:T===Wn?k=i.DEPTH32F_STENCIL8:T===fr&&(k=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hn||T===ys?k=i.DEPTH_COMPONENT24:T===Wn?k=i.DEPTH_COMPONENT32F:T===fr&&(k=i.DEPTH_COMPONENT16),k}function b(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function I(R){let T=new WeakRef(R);n.get(R).__ref=T,m.add(T),_.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function L(R){H(R.target)}function B(R){D(R.target)}function H(R){R.removeEventListener("dispose",L),C(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function D(R){R.removeEventListener("dispose",B),C(R),rt(R)}function V(){for(let R of m){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):H(T))}m.clear(),d.clear()}function J(R){let T=n.get(R);if(T.__webglInit===void 0)return;let k=R.source,ut=f.get(k);if(ut){let tt=ut[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&G(R),Object.keys(ut).length===0&&f.delete(k)}n.remove(R)}function G(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let k=R.source,ut=f.get(k);delete ut[T.__cacheKey],a.memory.textures--}function rt(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&H(k),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let et=0;et<T.__webglFramebuffer[tt].length;et++)i.deleteFramebuffer(T.__webglFramebuffer[tt][et]);else i.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[tt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ut=R.textures;for(let tt=0,et=ut.length;tt<et;tt++){let ct=n.get(ut[tt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(ut[tt])}n.remove(R)}let Y=0;function it(){Y=0}function at(){return Y}function Nt(R){Y=R}function Yt(){let R=Y;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function O(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function dt(R,T){let k=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let ut=R.image;if(ut===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(k,R,T);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function K(R,T){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){mt(k,R,T);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function At(R,T){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){mt(k,R,T);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function St(R,T){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Rt(k,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}let Bt={[Wi]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},Ot={[cn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Ut={[Td]:i.NEVER,[fh]:i.ALWAYS,[Ed]:i.LESS,[uh]:i.LEQUAL,[Ad]:i.EQUAL,[dh]:i.GEQUAL,[Rd]:i.GREATER,[Cd]:i.NOTEQUAL};function ee(R,T){if(T.type===Wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===Ko||T.magFilter===Sa||T.magFilter===Li||T.minFilter===An||T.minFilter===Ko||T.minFilter===Sa||T.minFilter===Li)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Bt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Bt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Bt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ot[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ot[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===cn||T.minFilter!==Sa&&T.minFilter!==Li||T.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(R,T){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),I(T));let ut=T.source,tt=f.get(ut);tt===void 0&&(tt={},f.set(ut,tt));let et=O(T);if(et!==R.__cacheKey){tt[et]===void 0&&(tt[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[et].usedTimes++;let ct=tt[R.__cacheKey];ct!==void 0&&(tt[R.__cacheKey].usedTimes--,ct.usedTimes===0&&G(T)),R.__cacheKey=et,R.__webglTexture=tt[et].texture}return k}function nt(R,T,k){return Math.floor(Math.floor(R/k)/T)}function xt(R,T,k,ut){let et=R.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,ut,T.data);else{et.sort((P,j)=>P.start-j.start);let ct=0;for(let P=1;P<et.length;P++){let j=et[ct],Z=et[P],Mt=j.start+j.count,yt=nt(Z.start,T.width,4),vt=nt(j.start,T.width,4);Z.start<=Mt+1&&yt===vt&&nt(Z.start+Z.count-1,T.width,4)===yt?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++ct,et[ct]=Z)}et.length=ct+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let P=0,j=et.length;P<j;P++){let Z=et[P],Mt=Math.floor(Z.start/4),yt=Math.ceil(Z.count/4),vt=Mt%T.width,Xt=Math.floor(Mt/T.width),ce=yt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,vt,Xt,ce,gt,k,ut,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function mt(R,T,k){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);let tt=se(R,T),et=T.source;e.bindTexture(ut,R.__webglTexture,i.TEXTURE0+k);let ct=n.get(et);if(et.version!==ct.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let gt=ve.getPrimaries(ve.workingColorSpace),$t=T.colorSpace===Ni?null:ve.getPrimaries(T.colorSpace),le=T.colorSpace===Ni||gt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let $=v(T.image,!1,s.maxTextureSize);$=Zt(T,$);let ft=r.convert(T.format,T.colorSpace),P=r.convert(T.type),j=S(T.internalFormat,ft,P,T.normalized,T.colorSpace,T.isVideoTexture);ee(ut,T);let Z,Mt=T.mipmaps,yt=T.isVideoTexture!==!0,vt=ct.__version===void 0||tt===!0,Xt=et.dataReady,ce=b(T,$);if(T.isDepthTexture)j=M(T.format===Di,T.type),vt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,j,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,j,$.width,$.height,0,ft,P,null));else if(T.isDataTexture)if(Mt.length>0){yt&&vt&&e.texStorage2D(i.TEXTURE_2D,ce,j,Mt[0].width,Mt[0].height);for(let gt=0,$t=Mt.length;gt<$t;gt++)Z=Mt[gt],yt?Xt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Z.width,Z.height,ft,P,Z.data):e.texImage2D(i.TEXTURE_2D,gt,j,Z.width,Z.height,0,ft,P,Z.data);T.generateMipmaps=!1}else yt?(vt&&e.texStorage2D(i.TEXTURE_2D,ce,j,$.width,$.height),Xt&&xt(T,$,ft,P)):e.texImage2D(i.TEXTURE_2D,0,j,$.width,$.height,0,ft,P,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,j,Mt[0].width,Mt[0].height,$.depth);for(let gt=0,$t=Mt.length;gt<$t;gt++)if(Z=Mt[gt],T.format!==jn)if(ft!==null)if(yt){if(Xt)if(T.layerUpdates.size>0){let le=wh(Z.width,Z.height,T.format,T.type);for(let Ct of T.layerUpdates){let Ne=Z.data.subarray(Ct*le/Z.data.BYTES_PER_ELEMENT,(Ct+1)*le/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Ct,Z.width,Z.height,1,ft,Ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Z.width,Z.height,$.depth,ft,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,j,Z.width,Z.height,$.depth,0,Z.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Z.width,Z.height,$.depth,ft,P,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,j,Z.width,Z.height,$.depth,0,ft,P,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&vt&&e.texStorage2D(i.TEXTURE_2D,ce,j,Mt[0].width,Mt[0].height);for(let gt=0,$t=Mt.length;gt<$t;gt++)Z=Mt[gt],T.format!==jn?ft!==null?yt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,j,Z.width,Z.height,0,Z.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Xt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Z.width,Z.height,ft,P,Z.data):e.texImage2D(i.TEXTURE_2D,gt,j,Z.width,Z.height,0,ft,P,Z.data)}else if(T.isDataArrayTexture)if(yt){if(vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,j,$.width,$.height,$.depth),Xt)if(T.layerUpdates.size>0){let gt=wh($.width,$.height,T.format,T.type);for(let $t of T.layerUpdates){let le=$.data.subarray($t*gt/$.data.BYTES_PER_ELEMENT,($t+1)*gt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,$.width,$.height,1,ft,P,le)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ft,P,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,$.width,$.height,$.depth,0,ft,P,$.data);else if(T.isData3DTexture)yt?(vt&&e.texStorage3D(i.TEXTURE_3D,ce,j,$.width,$.height,$.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ft,P,$.data)):e.texImage3D(i.TEXTURE_3D,0,j,$.width,$.height,$.depth,0,ft,P,$.data);else if(T.isFramebufferTexture){if(vt)if(yt)e.texStorage2D(i.TEXTURE_2D,ce,j,$.width,$.height);else{let gt=$.width,$t=$.height;for(let le=0;le<ce;le++)e.texImage2D(i.TEXTURE_2D,le,j,gt,$t,0,ft,P,null),gt>>=1,$t>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let gt=i.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),$.parentNode!==gt){gt.appendChild($),d.add(T),gt.onpaint=$t=>{let le=$t.changedElements;for(let Ct of d)le.includes(Ct.image)&&(Ct.needsUpdate=!0)},gt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let le=i.RGBA,Ct=i.RGBA,Ne=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,Ct,Ne,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(yt&&vt){let gt=Jt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ce,j,gt.width,gt.height)}for(let gt=0,$t=Mt.length;gt<$t;gt++)Z=Mt[gt],yt?Xt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ft,P,Z):e.texImage2D(i.TEXTURE_2D,gt,j,ft,P,Z);T.generateMipmaps=!1}else if(yt){if(vt){let gt=Jt($);e.texStorage2D(i.TEXTURE_2D,ce,j,gt.width,gt.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,P,$)}else e.texImage2D(i.TEXTURE_2D,0,j,ft,P,$);y(T)&&T.mipmapsAutoUpdate===!0&&x(ut),ct.__version=et.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Rt(R,T,k){if(T.image.length!==6)return;let ut=se(R,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let et=n.get(tt);if(tt.version!==et.__version||ut===!0){e.activeTexture(i.TEXTURE0+k);let ct=ve.getPrimaries(ve.workingColorSpace),X=T.colorSpace===Ni?null:ve.getPrimaries(T.colorSpace),$=T.colorSpace===Ni||ct===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ft=T.isCompressedTexture||T.image[0].isCompressedTexture,P=T.image[0]&&T.image[0].isDataTexture,j=[];for(let Ct=0;Ct<6;Ct++)!ft&&!P?j[Ct]=v(T.image[Ct],!0,s.maxCubemapSize):j[Ct]=P?T.image[Ct].image:T.image[Ct],j[Ct]=Zt(T,j[Ct]);let Z=j[0],Mt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),vt=S(T.internalFormat,Mt,yt,T.normalized,T.colorSpace),Xt=T.isVideoTexture!==!0,ce=et.__version===void 0||ut===!0,gt=tt.dataReady,$t=b(T,Z);ee(i.TEXTURE_CUBE_MAP,T);let le;if(T.isDepthTexture){if(vt=M(T.format===Di,T.type),ce)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,Z.width,Z.height,0,Mt,yt,null)}else if(ft){Xt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,vt,Z.width,Z.height);for(let Ct=0;Ct<6;Ct++){le=j[Ct].mipmaps;for(let Ne=0;Ne<le.length;Ne++){let rn=le[Ne];T.format!==jn?Mt!==null?Xt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne,0,0,rn.width,rn.height,Mt,rn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne,vt,rn.width,rn.height,0,rn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne,0,0,rn.width,rn.height,Mt,yt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne,vt,rn.width,rn.height,0,Mt,yt,rn.data)}}}else{if(le=T.mipmaps,Xt&&ce){le.length>0&&$t++;let Ct=Jt(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,vt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(P){Xt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,j[Ct].width,j[Ct].height,Mt,yt,j[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,j[Ct].width,j[Ct].height,0,Mt,yt,j[Ct].data);for(let Ne=0;Ne<le.length;Ne++){let Oi=le[Ne].image[Ct].image;Xt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne+1,0,0,Oi.width,Oi.height,Mt,yt,Oi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne+1,vt,Oi.width,Oi.height,0,Mt,yt,Oi.data)}}else{Xt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Mt,yt,j[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,Mt,yt,j[Ct]);for(let Ne=0;Ne<le.length;Ne++){let rn=le[Ne];Xt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne+1,0,0,Mt,yt,rn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ne+1,vt,Mt,yt,rn.image[Ct])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),et.__version=tt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function wt(R,T,k,ut,tt,et){let ct=r.convert(k.format,k.colorSpace),X=r.convert(k.type),$=S(k.internalFormat,ct,X,k.normalized,k.colorSpace),ft=n.get(T),P=n.get(k);if(P.__renderTarget=T,!ft.__hasExternalTextures){let j=Math.max(1,T.width>>et),Z=Math.max(1,T.height>>et);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,et,$,j,Z,T.depth,0,ct,X,null):e.texImage2D(tt,et,$,j,Z,0,ct,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),st(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,tt,P.__webglTexture,0,Ht(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,tt,P.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(R,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let ut=T.depthTexture,tt=ut&&ut.isDepthTexture?ut.type:null,et=M(T.stencilBuffer,tt),ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;st(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(T),et,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(T),et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,et,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,R)}else{let ut=T.textures;for(let tt=0;tt<ut.length;tt++){let et=ut[tt],ct=r.convert(et.format,et.colorSpace),X=r.convert(et.type),$=S(et.internalFormat,ct,X,et.normalized,et.colorSpace);st(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht(T),$,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht(T),$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(R,T,k){let ut=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(T.depthTexture);tt.__renderTarget=T;let et=ut?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||et.width!==T.width||et.height!==T.height)&&(et.width=T.width,et.height=T.height,T.depthTexture.needsUpdate=!0),ut?St(T.depthTexture,0):dt(T.depthTexture,0);let ct=tt.__webglTexture,X=Ht(T),$=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ft=T.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ci)st(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,$,ct,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ft,$,ct,0);else if(T.depthTexture.format===Di)st(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,$,ct,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ft,$,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(R){let T=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",tt)};ut.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=ut}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let ut=0;ut<6;ut++)Ft(T.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],R,0):Ft(T.__webglFramebuffer,R,0);else if(k){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),Qt(T.__webglDepthbuffer[ut],R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,et)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qt(T.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(R,T,k){let ut=n.get(R);T!==void 0&&wt(ut.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&pe(R)}function Ee(R){let T=R.texture,k=n.get(R),ut=n.get(T);R.addEventListener("dispose",B),I(R);let tt=R.textures,et=R.isWebGLCubeRenderTarget===!0,ct=tt.length>1;if(ct||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,a.memory.textures++),et){k.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){k.__webglFramebuffer[X]=[];for(let $=0;$<T.mipmaps.length;$++)k.__webglFramebuffer[X][$]=i.createFramebuffer()}else k.__webglFramebuffer[X]=i.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)k.__webglFramebuffer[X]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ct)for(let X=0,$=tt.length;X<$;X++){let ft=n.get(tt[X]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&st(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let X=0;X<tt.length;X++){let $=tt[X];k.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[X]);let ft=r.convert($.format,$.colorSpace),P=r.convert($.type),j=S($.internalFormat,ft,P,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),Z=Ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,j,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,k.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),ee(i.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)wt(k.__webglFramebuffer[X][$],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,$);else wt(k.__webglFramebuffer[X],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);y(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let X=0,$=tt.length;X<$;X++){let ft=tt[X],P=n.get(ft),j=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,P.__webglTexture),ee(j,ft),wt(k.__webglFramebuffer,R,ft,i.COLOR_ATTACHMENT0+X,j,0),y(ft)&&x(j)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(X=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,ut.__webglTexture),ee(X,T),T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)wt(k.__webglFramebuffer[$],R,T,i.COLOR_ATTACHMENT0,X,$);else wt(k.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,X,0);y(T)?x(X):T.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&pe(R)}function F(R){let T=R.textures;for(let k=0,ut=T.length;k<ut;k++){let tt=T[k];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let et=w(R),ct=n.get(tt).__webglTexture;e.bindTexture(et,ct),x(et),e.unbindTexture()}}}let We=[];function fe(R){if(R.samples>0){if(st(R)===!1){let T=R.textures,k=R.width,ut=R.height,tt=i.COLOR_BUFFER_BIT,et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(R),X=T.length>1;if(X)for(let ft=0;ft<T.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ft=0;ft<T.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let P=n.get(T[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,k,ut,0,0,k,ut,tt,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&We.push(et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ft=0;ft<T.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let P=n.get(T[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ht(R){return Math.min(s.maxSamples,R.samples)}function st(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Zt(R,T){let k=R.colorSpace,ut=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==os&&k!==Ni&&(ve.getTransfer(k)===Pe?(ut!==jn||tt!==Nn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",k)),T}function Jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=it,this.getTextureUnits=at,this.setTextureUnits=Nt,this.setTexture2D=dt,this.setTexture2DArray=K,this.setTexture3D=At,this.setTextureCube=St,this.rebindTextures=me,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=st,this.dispose=V}function j_(i,t){function e(n,s=Ni){let r,a=ve.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===jn)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Ta||n===Ea)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===Aa||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===El||n===Al||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Il||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===Ra||n===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:Q_,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new Dh,g={},v=e.getContextAttributes(),y=null,x=null,w=[],S=[],M=new ot,b=null,I=null,C=new Mn;C.viewport=new Ue;let L=new Mn;L.viewport=new Ue;let B=[C,L],H=new Zo,D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let dt=w[O];return dt===void 0&&(dt=new js,w[O]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(O){let dt=w[O];return dt===void 0&&(dt=new js,w[O]=dt),dt.getGripSpace()},this.getHand=function(O){let dt=w[O];return dt===void 0&&(dt=new js,w[O]=dt),dt.getHandSpace()};function J(O){let dt=S.indexOf(O.inputSource);if(dt===-1)return;let K=w[dt];K!==void 0&&(K.update(O.inputSource,O.frame,c||a),K.dispatchEvent({type:O.type,data:O.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",rt);for(let O=0;O<w.length;O++){let dt=S[O];dt!==null&&(S[O]=null,w[O].disconnect(dt))}D=null,V=null,p.reset();for(let O in g)delete g[O];if(t.setRenderTarget(y),f=null,u=null,d=null,s=null,x=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),I!==null){let O=I.camera;O.fov=I.fov,O.zoom=I.zoom,O.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",rt),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,At=null,St=null;v.depth&&(St=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=v.stencil?Di:Ci,At=v.stencil?ys:Hn);let Bt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Rn(u.textureWidth,u.textureHeight,{format:jn,type:Nn,depthTexture:new ai(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let K={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Rn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(O){for(let dt=0;dt<O.removed.length;dt++){let K=O.removed[dt],At=S.indexOf(K);At>=0&&(S[At]=null,w[At].disconnect(K))}for(let dt=0;dt<O.added.length;dt++){let K=O.added[dt],At=S.indexOf(K);if(At===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=S.length){S.push(K),At=Bt;break}else if(S[Bt]===null){S[Bt]=K,At=Bt;break}if(At===-1)break}let St=w[At];St&&St.connect(K)}}function Y(O,dt){dt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(dt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let dt=O.near,K=O.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(K=p.depthFar)),H.near=L.near=C.near=dt,H.far=L.far=C.far=K,(D!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,V=H.far),H.layers.mask=O.layers.mask|6,C.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let At=O.parent,St=H.cameras;Y(H,At);for(let Bt=0;Bt<St.length;Bt++)Y(St[Bt],At);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&O.isPerspectiveCamera&&(I={camera:O,fov:O.fov,zoom:O.zoom}),it(O,H,At)};function it(O,dt,K){K===null?O.matrix.copy(dt.matrixWorld):(O.matrix.copy(K.matrixWorld),O.matrix.invert(),O.matrix.multiply(dt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(dt.projectionMatrix),O.projectionMatrixInverse.copy(dt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=$s*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(O){return g[O]};let at=null;function Nt(O,dt){if(h=dt.getViewerPose(c||a),m=dt,h!==null){let K=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let At=!1;K.length!==H.cameras.length&&(H.cameras.length=0,At=!0);for(let Ut=0;Ut<K.length;Ut++){let ee=K[Ut],se=null;if(f!==null)se=f.getViewport(ee);else{let xt=d.getViewSubImage(u,ee);se=xt.viewport,Ut===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let nt=B[Ut];nt===void 0&&(nt=new Mn,nt.layers.enable(Ut),nt.viewport=new Ue,B[Ut]=nt),nt.matrix.fromArray(ee.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ee.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(se.x,se.y,se.width,se.height),Ut===0&&(H.matrix.copy(nt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),At===!0&&H.cameras.push(nt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ut=d.getDepthInformation(K[0]);Ut&&Ut.isValid&&Ut.texture&&p.init(Ut,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<K.length;Ut++){let ee=K[Ut].camera;if(ee){let se=g[ee];se||(se=new oa,g[ee]=se);let nt=d.getCameraImage(ee);se.sourceTexture=nt}}}}for(let K=0;K<w.length;K++){let At=S[K],St=w[K];At!==null&&St!==void 0&&St.update(At,dt,c||a)}at&&at(O,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Yt=new uf;Yt.setAnimationLoop(Nt),this.setAnimationLoop=function(O){at=O},this.dispose=function(){}}},ex=new ne,Mf=new ie;Mf.set(-1,0,0,0,1,0,0,0,1);function nx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Mh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===mn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===mn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ix(i,t,e,n){let s={},r={};function a(v,y){let x=y.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,y){let x=s[v.id];x===void 0&&(m(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",p));let w=y.program;n.updateUBOMapping(v,w);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let y=i.createBuffer(),x=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],x=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,M=x.length;S<M;S++){let b=x[S];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],S,I,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,x,w){if(u(v,y,x,w)===!0){let S=v.__offset,M=v.value;if(Array.isArray(M)){let b=0;for(let I=0;I<M.length;I++){let C=M[I],L=_(C,!0);d(C,v.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,y,x){typeof v=="number"||typeof v=="boolean"?y[x]=v:v.isMatrix3?(y[x]=v.elements[0],y[x+1]=v.elements[1],y[x+2]=v.elements[2],y[x+3]=0,y[x+4]=v.elements[3],y[x+5]=v.elements[4],y[x+6]=v.elements[5],y[x+7]=0,y[x+8]=v.elements[6],y[x+9]=v.elements[7],y[x+10]=v.elements[8],y[x+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-x),x):v.toArray(y,x)}function u(v,y,x,w){let S=v.value,M=y+"_"+x;if(Array.isArray(S)){w[M]===void 0&&(w[M]=[]);let b=w[M],I=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(I=!0);return I}return f(S,w,M)}function f(v,y,x){if(y[x]===void 0)return typeof v=="number"||typeof v=="boolean"?y[x]=v:ArrayBuffer.isView(v)?y[x]=v.slice():y[x]=v.clone(),!0;{let w=y[x];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let y=v.uniforms,x=0,w=16;for(let M=0,b=y.length;M<b;M++){let I=Array.isArray(y[M])?y[M]:[y[M]];for(let C=0,L=I.length;C<L;C++){let B=I[C],H=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(y[M])||Array.isArray(B.value),V=x;for(let G=0,rt=H.length;G<rt;G++){let Y=H[G],it=_(Y,D),at=x%w,Nt=at%it.boundary,Yt=at+Nt;x+=Nt,Yt!==0&&w-Yt<it.storage&&(x+=w-Yt),G===0&&(V=x),x+=it.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((x-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let S=x%w;return S>0&&(x+=w-S),v.__size=x,v.__cache={},this}function _(v,y){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(v){let y=v.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function rx(){return mi===null&&(mi=new er(sx,16,16,Ji,Xn),mi.name="DFG_LUT",mi.minFilter=An,mi.magFilter=An,mi.wrapS=hi,mi.wrapT=hi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var kl=class{constructor(t={}){let{canvas:e=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([sl,il,nl]),g=new Set([Nn,Hn,fr,ys,Qo,tl]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,S=null,M=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,B=null,H=null,D=null,V=null;this._outputColorSpace=ln;let J=0,G=0,rt=null,Y=-1,it=null,at=new Ue,Nt=new Ue,Yt=null,O=new Lt(0),dt=0,K=e.width,At=e.height,St=1,Bt=null,Ot=null,Ut=new Ue(0,0,K,At),ee=new Ue(0,0,K,At),se=!1,nt=new Xi,xt=new Co,mt=!1,Rt=!1,wt=new ne,Qt=new N,Ft=new Ue,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Ee(){return rt===null?St:1}let F=n;function We(E,U){return e.getContext(E,U)}let fe,Ht,st,Ge,Zt,Jt,R,T,k,ut,tt,et,ct,X,$,ft,P,j,Z,Mt,yt,vt,Xt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){let U="webgl2";if(F=We(U,E),F===null)throw We(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(E){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),te("WebGLRenderer: "+E.message),E}function ce(){fe=new g1(F),fe.init(),yt=new j_(F,fe),Ht=new r1(F,fe,t,yt),st=new $_(F,fe),Ht.reversedDepthBuffer&&u&&st.buffers.depth.setReversed(!0),H=F.createFramebuffer(),D=F.createFramebuffer(),V=F.createFramebuffer(),Ge=new y1(F),Zt=new F_,Jt=new K_(F,fe,st,Zt,Ht,yt,Ge),R=new m1(C),T=new Mm(F),vt=new i1(F,T),k=new _1(F,T,Ge,vt),ut=new M1(F,k,T,vt,Ge),j=new v1(F,Ht,Jt),$=new a1(Zt),tt=new U_(C,R,fe,Ht,vt,$),et=new nx(C,Zt),ct=new B_,X=new W_(fe),P=new n1(C,R,st,ut,m,l),ft=new J_(C,ut,Ht),Xt=new ix(F,Ge,Ht,st),Z=new s1(F,fe,Ge),Mt=new x1(F,fe,Ge),Ge.programs=tt.programs,C.capabilities=Ht,C.extensions=fe,C.properties=Zt,C.renderLists=ct,C.shadowMap=ft,C.state=st,C.info=Ge}_!==Nn&&(I=new b1(_,e.width,e.height,o,s,r));let gt=new Nh(C,F);this.xr=gt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E!==void 0&&(St=E,this.setSize(K,At,!1))},this.getSize=function(E){return E.set(K,At)},this.setSize=function(E,U,q=!0){if(gt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,At=U,e.width=Math.floor(E*St),e.height=Math.floor(U*St),q===!0&&(e.style.width=E+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(K*St,At*St).floor()},this.setDrawingBufferSize=function(E,U,q){K=E,At=U,St=q,e.width=Math.floor(E*q),e.height=Math.floor(U*q),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(_===Nn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(Ut)},this.setViewport=function(E,U,q,z){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,U,q,z),st.viewport(at.copy(Ut).multiplyScalar(Ee()).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,U,q,z){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,U,q,z),st.scissor(Nt.copy(ee).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){st.setScissorTest(se=E)},this.setOpaqueSort=function(E){Bt=E},this.setTransparentSort=function(E){Ot=E},this.getClearColor=function(E){return E.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,q=!0){let z=0;if(E){let W=!1;if(rt!==null){let Tt=rt.texture.format;W=p.has(Tt)}if(W){let Tt=rt.texture.type,kt=g.has(Tt),bt=P.getClearColor(),Pt=P.getClearAlpha(),Wt=bt.r,re=bt.g,xe=bt.b;kt?(v[0]=Wt,v[1]=re,v[2]=xe,v[3]=Pt,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Wt,y[1]=re,y[2]=xe,y[3]=Pt,F.clearBufferiv(F.COLOR,0,y))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),P.dispose(),ct.dispose(),X.dispose(),Jt.dispose(),Zt.dispose(),R.dispose(),ut.dispose(),k.dispose(),vt.dispose(),Xt.dispose(),tt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",eu),gt.removeEventListener("sessionend",nu),ji.stop()};function $t(E){E.preventDefault(),Yr("WebGLRenderer: Context Lost."),L=!0}function le(){Yr("WebGLRenderer: Context Restored."),L=!1;let E=Ge.autoReset,U=ft.enabled,q=ft.autoUpdate,z=ft.needsUpdate,W=ft.type;ce(),Ge.autoReset=E,ft.enabled=U,ft.autoUpdate=q,ft.needsUpdate=z,ft.type=W}function Ct(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ne(E){let U=E.target;U.removeEventListener("dispose",Ne),rn(U)}function rn(E){Oi(E),Zt.remove(E)}function Oi(E){let U=Zt.get(E).programs;U!==void 0&&(U.forEach(function(q){tt.releaseProgram(q)}),E.isShaderMaterial&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,q,z,W,Tt){U===null&&(U=pe);let kt=W.isMesh&&W.matrixWorld.determinantAffine()<0,bt=Xf(E,U,q,z,W);st.setMaterial(z,kt);let Pt=q.index,Wt=1;if(z.wireframe===!0){if(Pt=k.getWireframeAttribute(q),Pt===void 0)return;Wt=2}let re=q.drawRange,xe=q.attributes.position,Gt=re.start*Wt,ye=(re.start+re.count)*Wt;Tt!==null&&(Gt=Math.max(Gt,Tt.start*Wt),ye=Math.min(ye,(Tt.start+Tt.count)*Wt)),Pt!==null?(Gt=Math.max(Gt,0),ye=Math.min(ye,Pt.count)):xe!=null&&(Gt=Math.max(Gt,0),ye=Math.min(ye,xe.count));let je=ye-Gt;if(je<0||je===1/0)return;vt.setup(W,z,bt,q,Pt);let ke,Oe=Z;if(Pt!==null&&(ke=T.get(Pt),Oe=Mt,Oe.setIndex(ke)),W.isMesh)z.wireframe===!0?(st.setLineWidth(z.wireframeLinewidth*Ee()),Oe.setMode(F.LINES)):Oe.setMode(F.TRIANGLES);else if(W.isLine){let _n=z.linewidth;_n===void 0&&(_n=1),st.setLineWidth(_n*Ee()),W.isLineSegments?Oe.setMode(F.LINES):W.isLineLoop?Oe.setMode(F.LINE_LOOP):Oe.setMode(F.LINE_STRIP)}else W.isPoints?Oe.setMode(F.POINTS):W.isSprite&&Oe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let _n=W._multiDrawStarts,Vt=W._multiDrawCounts,Tn=W._multiDrawCount,Re=Pt?T.get(Pt).bytesPerElement:1,Qi=Zt.get(z).currentProgram.getUniforms();for(let xn=0;xn<Tn;xn++)Qi.setValue(F,"_gl_DrawID",xn),Oe.render(_n[xn]/Re,Vt[xn])}else if(W.isInstancedMesh)Oe.renderInstances(Gt,je,W.count);else if(q.isInstancedBufferGeometry){let _n=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Vt=Math.min(q.instanceCount,_n);Oe.renderInstances(Gt,je,Vt)}else Oe.render(Gt,je)};function tu(E,U,q,z){B!==null&&E.isNodeMaterial&&B.setObject(z,E),mt===!0&&$.setState(E,q,!1),E.transparent===!0&&E.side===Me&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Rr(E,U,z),E.side=fi,E.needsUpdate=!0,Rr(E,U,z),E.side=Me):Rr(E,U,z)}this.compile=function(E,U,q=null){q===null&&(q=E),B!==null&&B.renderStart(E,U,q),S=X.get(q),S.init(U),b.push(S),q.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Rt=this.localClippingEnabled,mt=$.init(this.clippingPlanes,Rt),mt===!0&&$.setGlobalState(this.clippingPlanes,U),B!==null&&ft.render(S.state.shadowsArray,q,U);let z=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Tt=W.material;if(Tt)if(Array.isArray(Tt))for(let kt=0;kt<Tt.length;kt++){let bt=Tt[kt];tu(bt,q,U,W),z.add(bt)}else tu(Tt,q,U,W),z.add(Tt)}),S=b.pop(),B!==null&&B.renderEnd(),z},this.compileAsync=function(E,U,q=null){let z=this.compile(E,U,q);return new Promise(W=>{function Tt(){if(z.forEach(function(kt){let Pt=Zt.get(kt).currentProgram;(Pt===void 0||Pt.isReady())&&z.delete(kt)}),z.size===0){W(E);return}setTimeout(Tt,10)}fe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ic=null;function Hf(E){ic&&ic(E)}function eu(){ji.stop()}function nu(){ji.start()}let ji=new uf;ji.setAnimationLoop(Hf),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(E){ic=E,gt.setAnimationLoop(E),E===null?ji.stop():ji.start()},gt.addEventListener("sessionstart",eu),gt.addEventListener("sessionend",nu),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(E,U);let q=gt.enabled===!0&&gt.isPresenting===!0,z=I!==null&&(rt===null||q)&&I.begin(C,rt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(U),U=gt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,rt),S=X.get(E,b.length),S.init(U),S.state.textureUnits=Jt.getTextureUnits(),b.push(S),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?xt.setFromArrayCamera(U):nt.setFromProjectionMatrix(wt,Jn,U.reversedDepth),Rt=this.localClippingEnabled,mt=$.init(this.clippingPlanes,Rt),w=ct.get(E,M.length),w.init(),M.push(w),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let kt=C.xr.getDepthSensingMesh();kt!==null&&sc(kt,U,-1/0,C.sortObjects)}sc(E,U,0,C.sortObjects),w.finish(),B!==null&&B.updateLights(S.state.lightsArray),C.sortObjects===!0&&w.sort(Bt,Ot),me=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,me&&P.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&$.beginShadows();let W=S.state.shadowsArray;if(ft.render(W,E,U),mt===!0&&$.endShadows(),(z&&I.hasRenderPass())===!1){let kt=w.opaque,bt=w.transmissive;if(S.setupLights(),U.isArrayCamera){let Pt=U.cameras;if(bt.length>0)for(let Wt=0,re=Pt.length;Wt<re;Wt++){let xe=Pt[Wt];su(kt,bt,E,xe)}me&&P.render(E);for(let Wt=0,re=Pt.length;Wt<re;Wt++){let xe=Pt[Wt];iu(w,E,xe,xe.viewport)}}else bt.length>0&&su(kt,bt,E,U),me&&P.render(E),iu(w,E,U)}rt!==null&&G===0&&(Jt.updateMultisampleRenderTarget(rt),Jt.updateRenderTargetMipmap(rt)),z&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),vt.resetDefaultState(),Y=-1,it=null,b.pop(),b.length>0?(S=b[b.length-1],Jt.setTextureUnits(S.state.textureUnits),mt===!0&&$.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,B!==null&&B.renderEnd()};function sc(E,U,q,z){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let kt=U.isArrayCamera?xt:nt;if(!E.frustumCulled||E.intersectsFrustum(kt)){z&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let bt=ut.update(E),Pt=E.material;Pt.visible&&w.push(E,bt,Pt,q,Ft.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let kt=U.isArrayCamera?xt:nt;if(!E.frustumCulled||E.intersectsFrustum(kt)){let bt=ut.update(E),Pt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ft.copy(bt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(Pt)){let Wt=bt.groups;for(let re=0,xe=Wt.length;re<xe;re++){let Gt=Wt[re],ye=Pt[Gt.materialIndex];ye&&ye.visible&&w.push(E,bt,ye,q,Ft.z,Gt,U)}}else Pt.visible&&w.push(E,bt,Pt,q,Ft.z,null,U)}}}let Tt=E.children;for(let kt=0,bt=Tt.length;kt<bt;kt++)sc(Tt[kt],U,q,z)}function iu(E,U,q,z){let{opaque:W,transmissive:Tt,transparent:kt}=E;S.setupLightsView(q),mt===!0&&$.setGlobalState(C.clippingPlanes,q),z&&st.viewport(at.copy(z)),W.length>0&&Ba(W,U,q),Tt.length>0&&Ba(Tt,U,q),kt.length>0&&Ba(kt,U,q),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function su(E,U,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Gt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Rn(1,1,{generateMipmaps:!0,type:Gt?Xn:Nn,minFilter:Li,samples:Math.max(4,Ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[z.id],kt=z.viewport||at;Tt.setSize(kt.z*C.transmissionResolutionScale,kt.w*C.transmissionResolutionScale);let bt=C.getRenderTarget(),Pt=C.getActiveCubeFace(),Wt=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(O),dt=C.getClearAlpha(),dt<1&&C.setClearColor(16777215,.5),C.clear(),me&&P.render(q);let re=C.toneMapping;C.toneMapping=Kn;let xe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),mt===!0&&$.setGlobalState(C.clippingPlanes,z),Ba(E,q,z),Jt.updateMultisampleRenderTarget(Tt),Jt.updateRenderTargetMipmap(Tt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ye=0,je=U.length;ye<je;ye++){let ke=U[ye],{object:Oe,geometry:_n,material:Vt,group:Tn}=ke;if(Vt.side===Me&&Oe.layers.test(z.layers)){let Re=Vt.side;Vt.side=mn,Vt.needsUpdate=!0,ru(Oe,q,z,_n,Vt,Tn),Vt.side=Re,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Jt.updateMultisampleRenderTarget(Tt),Jt.updateRenderTargetMipmap(Tt))}C.setRenderTarget(bt,Pt,Wt),C.setClearColor(O,dt),xe!==void 0&&(z.viewport=xe),C.toneMapping=re}function Ba(E,U,q){let z=U.isScene===!0?U.overrideMaterial:null;for(let W=0,Tt=E.length;W<Tt;W++){let kt=E[W],{object:bt,geometry:Pt,group:Wt}=kt,re=kt.material;re.allowOverride===!0&&z!==null&&(re=z),bt.layers.test(q.layers)&&ru(bt,U,q,Pt,re,Wt)}}function ru(E,U,q,z,W,Tt){B!==null&&W.isNodeMaterial&&B.setObject(E,W),E.onBeforeRender(C,U,q,z,W,Tt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(C,U,q,z,E,Tt),W.transparent===!0&&W.side===Me&&W.forceSinglePass===!1?(W.side=mn,W.needsUpdate=!0,C.renderBufferDirect(q,U,z,W,E,Tt),W.side=fi,W.needsUpdate=!0,C.renderBufferDirect(q,U,z,W,E,Tt),W.side=Me):C.renderBufferDirect(q,U,z,W,E,Tt),E.onAfterRender(C,U,q,z,W,Tt)}function au(E){let U=0;for(let q of E)q.texture!==null&&U++;return U}function Rr(E,U,q){U.isScene!==!0&&(U=pe);let z=Zt.get(E),W=S.state.lights,Tt=S.state.shadowsArray,kt=W.state.version,bt=tt.getParameters(E,W.state,Tt,U,q,S.state.lightProbeGridArray),Pt=tt.getProgramCacheKey(bt),Wt=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let re=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,re),z.envMapRotation=z.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",Ne),Wt=new Map,z.programs=Wt,z.programVariants=new Map);let xe=Wt.get(Pt);if(xe!==void 0){if(z.currentProgram===xe&&z.lightsStateVersion===kt)return lu(E,bt),xe}else bt.uniforms=tt.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,q,bt),E.onBeforeCompile(bt,C),xe=tt.acquireProgram(bt,Pt),Wt.set(Pt,xe),z.uniforms=bt.uniforms;let Gt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Gt.clippingPlanes=$.uniform),lu(E,bt),z.needsLights=Yf(E),z.lightsStateVersion=kt,z.needsLights&&(Gt.ambientLightColor.value=W.state.ambient,Gt.lightProbe.value=W.state.probe,Gt.sunLights.value=W.state.sun,Gt.sunLightShadows.value=W.state.sunShadow,Gt.directionalLights.value=W.state.directional,Gt.directionalLightShadows.value=W.state.directionalShadow,Gt.spotLights.value=W.state.spot,Gt.spotLightShadows.value=W.state.spotShadow,Gt.rectAreaLights.value=W.state.rectArea,Gt.ltc_1.value=W.state.rectAreaLTC1,Gt.ltc_2.value=W.state.rectAreaLTC2,Gt.pointLights.value=W.state.point,Gt.pointLightShadows.value=W.state.pointShadow,Gt.hemisphereLights.value=W.state.hemi,Gt.sunShadowMatrix.value=W.state.sunShadowMatrix,Gt.sunShadowCascade.value=W.state.sunShadowCascade,Gt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Gt.spotLightMatrix.value=W.state.spotLightMatrix,Gt.spotLightMap.value=W.state.spotLightMap,Gt.pointShadowMatrix.value=W.state.pointShadowMatrix),z.numLightProbeGrids=au(S.state.lightProbeGridArray),z.currentProgram=xe,z.uniformsList=null,xe}function Wf(E,U,q,z,W){let Tt=Zt.get(E),kt=Tt.currentProgram.id+","+z+","+W,bt=Tt.programVariants.get(kt);return bt===void 0?(bt=Rr(E,U,q),Tt.programVariants.set(kt,bt)):(Tt.currentProgram=bt,Tt.uniformsList=null,Tt.outputColorSpace=z,Tt.toneMapping=W),bt}function ou(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function lu(E,U){let q=Zt.get(E);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Xf(E,U,q,z,W){U.isScene!==!0&&(U=pe),Jt.resetTextureUnits();let Tt=U.fog,kt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,bt=rt===null?C.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ve.workingColorSpace,Pt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Wt=R.get(z.envMap||kt,Pt),re=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,xe=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Gt=!!q.morphAttributes.position,ye=!!q.morphAttributes.normal,je=!!q.morphAttributes.color,ke=Kn;z.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ke=C.toneMapping);let Oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_n=Oe!==void 0?Oe.length:0,Vt=Zt.get(z),Tn=S.state.lights;if(mt===!0&&(Rt===!0||E!==it)){let Xe=E===it&&z.id===Y;$.setState(z,E,Xe)}let Re=!1,Qi=!1;z.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Tn.state.version||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==Wt||z.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==$.numPlanes||Vt.numIntersection!==$.numIntersection)||Vt.vertexAlphas!==re||Vt.vertexTangents!==xe||Vt.morphTargets!==Gt||Vt.morphNormals!==ye||Vt.morphColors!==je||Vt.morphTargetsCount!==_n||Vt.numLightProbeGrids!==au(S.state.lightProbeGridArray)?Re=!0:(Vt.outputColorSpace!==bt||Vt.toneMapping!==ke)&&(Qi=!0):(Re=!0,Vt.__version=z.version);let xn=Vt.currentProgram;(Re===!0||Qi===!0)&&(xn=Qi===!0?Wf(z,U,W,bt,ke):Rr(z,U,W),B&&z.isNodeMaterial&&B.onUpdateProgram(z,xn,Vt));let ka=!1,Bi=!1,ts=!1,Ae=xn.getUniforms(),fn=Vt.uniforms;if(st.useProgram(xn.program)&&(ka=!0,Bi=!0,ts=!0),z.id!==Y&&(Y=z.id,Bi=!0),ka||it!==E){st.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(F,"projectionMatrix",E.projectionMatrix),Ae.setValue(F,"viewMatrix",E.matrixWorldInverse);let an=Ae.map.cameraPosition;an!==void 0&&an.setValue(F,Qt.setFromMatrixPosition(E.matrixWorld)),Ht.logarithmicDepthBuffer&&Ae.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ae.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),it!==E&&(it=E,Bi=!0,ts=!0)}if(Vt.needsLights&&(Tn.state.sunShadowMap.length>0&&Ae.setValue(F,"sunShadowMap",Tn.state.sunShadowMap,Jt),Tn.state.directionalShadowMap.length>0&&Ae.setValue(F,"directionalShadowMap",Tn.state.directionalShadowMap,Jt),Tn.state.spotShadowMap.length>0&&Ae.setValue(F,"spotShadowMap",Tn.state.spotShadowMap,Jt),Tn.state.pointShadowMap.length>0&&Ae.setValue(F,"pointShadowMap",Tn.state.pointShadowMap,Jt)),W.isSkinnedMesh){Ae.setOptional(F,W,"bindMatrix"),Ae.setOptional(F,W,"bindMatrixInverse");let Xe=W.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ae.setValue(F,"boneTexture",Xe.boneTexture,Jt))}W.isBatchedMesh&&(Ae.setOptional(F,W,"batchingTexture"),Ae.setValue(F,"batchingTexture",W._matricesTexture,Jt),Ae.setOptional(F,W,"batchingIdTexture"),Ae.setValue(F,"batchingIdTexture",W._indirectTexture,Jt),Ae.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Ae.setValue(F,"batchingColorTexture",W._colorsTexture,Jt));let Qn=q.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&j.update(W,q,xn),(Bi||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,Ae.setValue(F,"receiveShadow",W.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=rx()),Bi){if(Ae.setValue(F,"toneMappingExposure",C.toneMappingExposure),Vt.needsLights&&qf(fn,ts),Tt&&z.fog===!0&&et.refreshFogUniforms(fn,Tt),et.refreshMaterialUniforms(fn,z,St,At,S.state.transmissionRenderTarget[E.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Xe=x,an=0;for(let Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(Xe.textures[an]=Mi.texture,Xe.min[an]=Mi.boundingBox.min,Xe.max[an]=Mi.boundingBox.max,Xe.resolution[an]=Mi.resolution,an++);for(let Mi in Xe)Xe[Mi].length=an;fn.probesSH.value=Xe.textures,fn.probesMin.value=Xe.min,fn.probesMax.value=Xe.max,fn.probesResolution.value=Xe.resolution}pr.upload(F,ou(Vt),fn,Jt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(pr.upload(F,ou(Vt),fn,Jt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ae.setValue(F,"center",W.center),Ae.setValue(F,"modelViewMatrix",W.modelViewMatrix),Ae.setValue(F,"normalMatrix",W.normalMatrix),Ae.setValue(F,"modelMatrix",W.matrixWorld),z.uniformsGroups!==void 0){let Xe=z.uniformsGroups;for(let an=0,Mi=Xe.length;an<Mi;an++){let hu=Xe[an];Xt.update(hu,xn),Xt.bind(hu,xn)}}return xn}function qf(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Yf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(E,U,q){let z=Zt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Zt.get(E.texture).__webglTexture=U,Zt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let q=Zt.get(E);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,q=0){rt=E,J=U,G=q;let z=null,W=!1,Tt=!1;if(E){let bt=Zt.get(E);if(bt.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(F.FRAMEBUFFER,bt.__webglFramebuffer),at.copy(E.viewport),Nt.copy(E.scissor),Yt=E.scissorTest,st.viewport(at),st.scissor(Nt),st.setScissorTest(Yt),Y=-1;return}else if(bt.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(bt.__hasExternalTextures)Jt.rebindTextures(E,Zt.get(E.texture).__webglTexture,Zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let re=E.depthTexture;if(bt.__boundDepthTexture!==re){if(re!==null&&Zt.has(re)&&(E.width!==re.image.width||E.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);let Wt=Zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?z=Wt[U][q]:z=Wt[U],W=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?z=Zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[q]:z=Wt,at.copy(E.viewport),Nt.copy(E.scissor),Yt=E.scissorTest}else at.copy(Ut).multiplyScalar(St).floor(),Nt.copy(ee).multiplyScalar(St).floor(),Yt=se;if(q!==0&&(z=H),st.bindFramebuffer(F.FRAMEBUFFER,z)&&st.drawBuffers(E,z),st.viewport(at),st.scissor(Nt),st.setScissorTest(Yt),W){let bt=Zt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,q)}else if(Tt){let bt=U;for(let Pt=0;Pt<E.textures.length;Pt++){let Wt=Zt.get(E.textures[Pt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pt,Wt.__webglTexture,q,bt)}}else if(E!==null&&q!==0){let bt=Zt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,q)}Y=-1};function cu(E){let U=Zt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Ht.textureFormatReadable(E.format),U.__typeReadable=Ht.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,q,z,W,Tt,kt,bt=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){st.bindFramebuffer(F.FRAMEBUFFER,Pt);try{let Wt=E.textures[bt],re=Wt.format,xe=Wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Gt=cu(Wt);if(Gt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-z&&q>=0&&q<=E.height-W&&F.readPixels(U,q,z,W,yt.convert(re),yt.convert(xe),Tt)}finally{let Wt=rt!==null?Zt.get(rt).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,U,q,z,W,Tt,kt,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(U>=0&&U<=E.width-z&&q>=0&&q<=E.height-W){st.bindFramebuffer(F.FRAMEBUFFER,Pt);let Wt=E.textures[bt],re=Wt.format,xe=Wt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Gt=cu(Wt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(U,q,z,W,yt.convert(re),yt.convert(xe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let je=rt!==null?Zt.get(rt).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,je);let ke=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ld(F,ke,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ye),F.deleteSync(ke),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,q=0){let z=Math.pow(2,-q),W=Math.floor(E.image.width*z),Tt=Math.floor(E.image.height*z),kt=U!==null?U.x:0,bt=U!==null?U.y:0;Jt.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,kt,bt,W,Tt),st.unbindTexture()},this.copyTextureToTexture=function(E,U,q=null,z=null,W=0,Tt=0){let kt,bt,Pt,Wt,re,xe,Gt,ye,je,ke=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(q!==null)kt=q.max.x-q.min.x,bt=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,Wt=q.min.x,re=q.min.y,xe=q.isBox3?q.min.z:0;else{let Ae=Math.pow(2,-W);kt=Math.floor(ke.width*Ae),bt=Math.floor(ke.height*Ae),E.isDataArrayTexture?Pt=ke.depth:E.isData3DTexture?Pt=Math.floor(ke.depth*Ae):Pt=1,Wt=0,re=0,xe=0}z!==null?(Gt=z.x,ye=z.y,je=z.z):(Gt=0,ye=0,je=0);let Oe=yt.convert(U.format),_n=yt.convert(U.type),Vt;U.isData3DTexture?(Jt.setTexture3D(U,0),Vt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Jt.setTexture2DArray(U,0),Vt=F.TEXTURE_2D_ARRAY):(Jt.setTexture2D(U,0),Vt=F.TEXTURE_2D),st.activeTexture(F.TEXTURE0),st.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),st.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),st.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Tn=st.getParameter(F.UNPACK_ROW_LENGTH),Re=st.getParameter(F.UNPACK_IMAGE_HEIGHT),Qi=st.getParameter(F.UNPACK_SKIP_PIXELS),xn=st.getParameter(F.UNPACK_SKIP_ROWS),ka=st.getParameter(F.UNPACK_SKIP_IMAGES);st.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),st.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),st.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),st.pixelStorei(F.UNPACK_SKIP_ROWS,re),st.pixelStorei(F.UNPACK_SKIP_IMAGES,xe);let Bi=E.isDataArrayTexture||E.isData3DTexture,ts=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let Ae=Zt.get(E),fn=Zt.get(U),Qn=Zt.get(Ae.__renderTarget),Xe=Zt.get(fn.__renderTarget);st.bindFramebuffer(F.READ_FRAMEBUFFER,Qn.__webglFramebuffer),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let an=0;an<Pt;an++)Bi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.get(E).__webglTexture,W,xe+an),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.get(U).__webglTexture,Tt,je+an)),F.blitFramebuffer(Wt,re,Wt+kt,re+bt,Gt,ye,Gt+kt,ye+bt,F.DEPTH_BUFFER_BIT,F.NEAREST);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Zt.has(E)){let Ae=Zt.get(E),fn=Zt.get(U);st.bindFramebuffer(F.READ_FRAMEBUFFER,D),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Qn=0;Qn<Pt;Qn++)Bi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,W,xe+Qn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,W),ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fn.__webglTexture,Tt,je+Qn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fn.__webglTexture,Tt),W!==0?F.blitFramebuffer(Wt,re,Wt+kt,re+bt,Gt,ye,Gt+kt,ye+bt,F.COLOR_BUFFER_BIT,F.NEAREST):ts?F.copyTexSubImage3D(Vt,Tt,Gt,ye,je+Qn,Wt,re,kt,bt):F.copyTexSubImage2D(Vt,Tt,Gt,ye,Wt,re,kt,bt);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ts?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Vt,Tt,Gt,ye,je,kt,bt,Pt,Oe,_n,ke.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Vt,Tt,Gt,ye,je,kt,bt,Pt,Oe,ke.data):F.texSubImage3D(Vt,Tt,Gt,ye,je,kt,bt,Pt,Oe,_n,ke):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,Gt,ye,kt,bt,Oe,_n,ke.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,Gt,ye,ke.width,ke.height,Oe,ke.data):F.texSubImage2D(F.TEXTURE_2D,Tt,Gt,ye,kt,bt,Oe,_n,ke);st.pixelStorei(F.UNPACK_ROW_LENGTH,Tn),st.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re),st.pixelStorei(F.UNPACK_SKIP_PIXELS,Qi),st.pixelStorei(F.UNPACK_SKIP_ROWS,xn),st.pixelStorei(F.UNPACK_SKIP_IMAGES,ka),Tt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Vt),st.unbindTexture()},this.initRenderTarget=function(E){Zt.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),st.unbindTexture()},this.resetState=function(){J=0,G=0,rt=null,st.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var zh={};Jf(zh,{M:()=>qt,SETS:()=>xi,SKY:()=>_i,bench:()=>kh,booksOf:()=>Ms,box:()=>Q,chair:()=>yi,clothOf:()=>Ke,cyl:()=>_e,frameOf:()=>_r,glass:()=>Oh,lampOf:()=>Uh,lathe:()=>yr,mt:()=>ht,plant:()=>li,rbox:()=>Ss,rnd:()=>dn,rr:()=>we,seed:()=>Fh,shellOf:()=>Ln,skyDome:()=>xr,steel:()=>Pn,surf:()=>be,table:()=>qn,text:()=>vi,tree:()=>Xl,windU:()=>Ui});var Be=(i=0,t=0,e=0)=>new N(i,t,e),Te=Math.PI,Wl=7,Fh=i=>{Wl=i>>>0||7},dn=()=>(Wl=Wl*1664525+1013904223>>>0,Wl/4294967296),we=(i,t)=>i+(t-i)*dn(),Hl={},un=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},$i=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=(h,d)=>un(((n+h)%e+e)%e,((s+d)%e+e)%e);return(c(0,0)*(1-o)+c(1,0)*o)*(1-l)+(c(0,1)*(1-o)+c(1,1)*o)*l},Un=(i,t,e,n=4)=>{let s=0,r=.5;for(let a=0;a<n;a++)s+=r*$i(i,t,e),i*=2,t*=2,e*=2,r*=.5;return s},ax={wood(i,t){let e=Math.floor(i*6),n=Un(i*6*3+e*7,t*2+e*3.3,48,3),s=Un(i*60,t*3+e,60,2),r=Math.min(i*6-e,e+1-i*6),a=(.62+.3*un(e,3)+.28*n-.16*s)*(r<.02?.45:1);return[.5*a,.3*a,.165*a,n*.4+s*.4+(r<.02?-.6:0)]},plank(i,t){let e=Un(i*5,t*40,40,3),n=$i(i*3,t*120,120),s=.75+.35*e-.12*n;return[.56*s,.37*s,.22*s,e*.3+n*.3]},tile(i,t){let e=i*8,n=t*8,s=Math.floor(e),r=Math.floor(n),a=Math.min(e-s,s+1-e,n-r,r+1-n),o=a<.035,l=o?.62:.93+.05*un(s,r)+.03*$i(i*30,t*30,30);return[l,l*.985,l*.95,o?0:1]},marble(i,t){let e=Un(i*4+Un(i*6,t*6,6)*1.6,t*4,4,5),s=.9-.32*Math.pow(1-Math.abs(e*2-1),9)+.05*$i(i*60,t*60,60);return[s,s*.99,s*.97,.5]},plaster(i,t){let e=Un(i*24,t*24,24,4),n=.94+.08*e;return[n,n,n,e]},cloth(i,t){let e=(Math.sin(i*Te*160)*.5+.5)*(Math.sin(t*Te*160)*.5+.5),n=Un(i*8,t*8,8),s=.8+.2*e+.12*n;return[s,s,s,e]},grass(i,t){let e=Un(i*8,t*8,8,5),n=$i(i*120,t*120,120),s=.55+.55*e+.35*(n-.5);return[.34*s,.4*s,.17*s,n]},asphalt(i,t){let e=$i(i*150,t*150,150),n=Un(i*6,t*6,6),s=.2+.12*e+.09*n;return[s,s,s*1.03,e]},pave(i,t){let e=i*6,n=t*6,s=Math.floor(e),r=Math.floor(n),a=Math.min(e-s,s+1-e,n-r,r+1-n),o=(a<.02?.3:.55+.1*un(s,r))+.1*Un(i*30,t*30,30);return[o,o*.97,o*.92,a<.02?0:1]},brick(i,t){let e=t*16,n=Math.floor(e),s=i*7+n%2*.5,r=Math.floor(s),a=Math.min((s-r)*2.2,(r+1-s)*2.2,e-n,n+1-e),o=a<.09,l=un(r%7,n),c=$i(i*70,t*70,70);return o?[.62,.6,.56,0]:[.52+.16*l+.08*c,.24+.08*l+.05*c,.17+.05*l,.8+.2*c]},sand(i,t){let e=Un(i*7,t*7,7,5),n=$i(i*170,t*170,170),s=Math.sin((t*26+Un(i*4,t*4,4)*3)*Te*2)*.5+.5,r=.8+.14*e+.12*(n-.5)+.05*s;return[.86*r,.72*r,.5*r,s*.6+n*.4]},bark(i,t){let e=Un(i*14,t*3,14,4),n=.4+.9*e;return[.34*n,.25*n,.17*n,e]}};function be(i,t=1,e=t,n={}){if(!Hl[i]){let a=document.createElement("canvas"),o=document.createElement("canvas");a.width=a.height=o.width=o.height=512;let l=a.getContext("2d"),c=o.getContext("2d"),h=l.createImageData(512,512),d=c.createImageData(512,512),u=ax[i];for(let f=0,m=0;f<512;f++)for(let _=0;_<512;_++,m+=4){let p=u(_/512,f/512);h.data[m]=p[0]*255,h.data[m+1]=p[1]*255,h.data[m+2]=p[2]*255,d.data[m]=d.data[m+1]=d.data[m+2]=(p[3]*.5+.4)*255,h.data[m+3]=d.data[m+3]=255}l.putImageData(h,0,0),c.putImageData(d,0,0),Hl[i]=[a,o]}let r=(a,o)=>{let l=new nr(a);return l.wrapS=l.wrapT=Wi,l.repeat.set(t,e),l.anisotropy=8,o&&(l.colorSpace=ln),l};return new ze({map:r(Hl[i][0],1),bumpMap:r(Hl[i][1]),bumpScale:n.bump??1.2,roughness:n.rough??.8,metalness:0,color:n.color||"#fff",envMapIntensity:n.env??1,side:n.side??fi})}var ht=(i,t=.6,e=0,n={})=>new ze({color:i,roughness:t,metalness:e,...n}),Pn=()=>ht("#b9bcc0",.28,1),Oh=()=>new oi({color:"#fff",roughness:.03,transmission:0,transparent:!0,opacity:.24,metalness:0,envMapIntensity:2.4,side:Me,depthWrite:!1});function Ss(i,t,e,n=.012,s=2){n=Math.min(n,i/2.01,t/2.01,e/2.01);let r=new Cn(i,t,e,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,l=Be(),c=Be(),h=i/2-n,d=t/2-n,u=e/2-n,f=s*2+1,m=(_,p,g)=>{let v=Math.round((_/p+.5)*f);return v<=s?-g-n*Math.cos(v/s*Te/2):g+n*Math.cos((f-v)/s*Te/2)};for(let _=0;_<a.count;_++)l.set(m(a.getX(_),i,h),m(a.getY(_),t,d),m(a.getZ(_),e,u)),c.set(Ca.clamp(l.x,-h,h),Ca.clamp(l.y,-d,d),Ca.clamp(l.z,-u,u)),l.sub(c),l.lengthSq()<1e-12&&l.set(o.getX(_),o.getY(_),o.getZ(_)),l.normalize(),o.setXYZ(_,l.x,l.y,l.z),a.setXYZ(_,c.x+l.x*n,c.y+l.y*n,c.z+l.z*n);return r}var qt=(i,t,e=0,n=0,s=0,r={})=>{let a=new tn(i,t);return a.position.set(e,n,s),r.r&&a.rotation.set(...r.r),r.s&&a.scale.set(...[].concat(r.s,r.s,r.s).slice(0,3)),a.castShadow=r.c??!0,a.receiveShadow=r.v??!0,a},Q=(i,t,e,n,s,r,a,o)=>qt(Ss(i,t,e,o?.b),n,s,r,a,o),_e=(i,t,e,n,s,r,a,o)=>qt(new Le(i,t,e,o?.n||28),n,s,r,a,o),yr=(i,t,e,n,s,r)=>qt(new fs(i.map(a=>new ot(...a)),36),t,e,n,s,r);var vi=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new nr(n);return r.colorSpace=ln,r.anisotropy=8,r.redo=a=>{a(s,i,t),r.needsUpdate=!0},r},Ke=(i,t=3)=>be("cloth",t,t,{color:i,rough:.95});function Ms(i,t,e,n,s){let r=0;for(;r<s;){let a=we(.018,.045),o=we(.17,.25);i.add(Q(a,o,.15,ht(["#8c2f2b","#28506e","#d8c9a3","#3e6b4d","#c78a35","#4a3b5c","#ddd","#1f2a38"][dn()*8|0],.7),t+r+a/2,e+o/2,n,{b:.004,r:[0,0,dn()<.1?.12:0]})),r+=a+.002}}function li(i,t,e,n=1,s=0){let r=new _t;r.add(yr([[.001,0],[.13,0],[.17,.3],[.18,.32],[.15,.32],[.14,.27],[.001,.27]],ht("#c9b9a4",.8),0,0,0));let a=ht("#3f7a3a",.55,0,{side:Me}),o=new ae(.12,.6,2,6),l=o.attributes.position;for(let c=0;c<l.count;c++){let h=(l.getY(c)+.3)/.6;l.setX(c,l.getX(c)*Math.sin(Math.min(1,h*1.05+.05)*Te)*1.1),l.setY(c,h*.6),l.setZ(c,h*h*.26-Math.abs(l.getX(c))*.25)}o.computeVertexNormals();for(let c=0;c<22;c++){let h=qt(o,a,0,.26,0,{s:we(.7,1.35)});h.rotation.set(we(.05,.75),c*2.4,0,"YXZ"),r.add(h)}return r.position.set(t,s,e),r.scale.setScalar(n),i.add(r),r}function yi(i,t,e,n=0,s=be("plank",1)){let r=new _t;r.add(Q(.44,.04,.42,s,0,.45,0));for(let a of[-1,1])for(let o of[-1,1])r.add(Q(.04,o<0?.92:.44,.04,s,a*.19,o<0?.46:.22,o*.18));return r.add(Q(.42,.09,.025,s,0,.86,-.185),Q(.42,.07,.025,s,0,.68,-.185)),r.position.set(t,0,e),r.rotation.y=n,i.add(r),r}function qn(i,t,e,n=1.3,s=.75,r=.74,a=be("plank",1.5,1)){let o=new _t;o.add(Q(n,.04,s,a,0,r-.02,0),Q(n-.12,.08,s-.12,a,0,r-.08,0));for(let l of[-1,1])for(let c of[-1,1])o.add(Q(.06,r-.04,.06,a,l*(n/2-.06),(r-.04)/2,c*(s/2-.06)));return o.position.set(t,0,e),i.add(o),o}function Ln(i,t){let{w:e=6,h:n=2.75,back:s=-2.6,front:r=5.5,wall:a="#e9e3d8",floor:o="wood",win:l=1.6}=t,c=qt(new ae(e+4,r-s+3).rotateX(-Te/2),be(o,o==="tile"?2.2:2.4,o==="tile"?2.4:2.8,{rough:o==="tile"?.35:.45}),0,0,(r+s)/2,{c:!1});i.add(c);let h=be("plaster",3,1.5,{color:a,bump:.4,rough:.92}),d=1.5,u=1.25,f=1.55,m=(_,p,g,v)=>i.add(qt(new Cn(p-_,v-g,.12),h,(_+p)/2,(g+v)/2,s-.06));if(l!=null){m(-e/2,l-d/2,0,n),m(l+d/2,e/2,0,n),m(l-d/2,l+d/2,0,f-u/2),m(l-d/2,l+d/2,f+u/2,n);let _=ht("#f6f4ef",.5);for(let[y,x,w,S]of[[0,u/2,d+.1,.06],[0,-u/2,d+.1,.06],[-d/2,0,.06,u],[d/2,0,.06,u],[0,0,.04,u],[0,.12,d,.03]])i.add(Q(w,S,.09,_,l+y,f+x,s-.02));i.add(Q(d+.24,.04,.22,_,l,f-u/2-.05,s+.08));let p=vi(512,400,(y,x,w)=>{let S=y.createLinearGradient(0,0,0,w),M=t.night?["#0a1024","#1c2847"]:t.dusk?["#7a86b8","#ffc58a"]:["#8fc0ee","#e9f3fa"];S.addColorStop(0,M[0]),S.addColorStop(.75,M[1]),y.fillStyle=S,y.fillRect(0,0,x,w);for(let b=0;b<3;b++){y.fillStyle=t.night?["#121a2e","#0f1626","#0b101c"][b]:["#9db8a8","#7d9f76","#5c8450"][b],y.beginPath(),y.moveTo(0,w);for(let I=0;I<=x;I+=8)y.lineTo(I,w*(.62+.1*b)-28*Math.sin(I*.013*(b+1)+b*2)-18*Math.sin(I*.041+b));y.lineTo(x,w),y.fill()}if(t.night)for(let b=0;b<60;b++)y.fillStyle="rgba(255,255,255,"+(.3+.7*un(b,1))+")",y.fillRect(un(b,2)*x,un(b,3)*w*.5,2,2)}),g=new $e({map:p,color:t.night?"#fff":new Lt(1.7,1.7,1.7),toneMapped:!0});i.add(qt(new ae(8,5),g,l,f+.5,s-1.6,{c:!1,v:!1}));let v=Ke(t.curtain||"#d9cbb2",2);v.side=Me;for(let y of[-1,1]){let x=new ae(.5,1.9,48,10),w=x.attributes.position;for(let M=0;M<w.count;M++)w.setZ(M,.045*Math.sin(w.getX(M)*62+y)+.012*Math.sin(w.getX(M)*23+w.getY(M)*2));x.computeVertexNormals();let S=qt(x,v,l+y*(d/2+.17),1.45,s+.13);S.userData.sway=y,i.add(S)}i.add(_e(.012,.012,2.3,ht("#6b5a48",.5),l,2.42,s+.13,{r:[0,0,Te/2],n:10}))}else m(-e/2,e/2,0,n);for(let _ of[-1,1])i.add(qt(new Cn(.12,n,r-s),h,_*(e/2+.06),n/2,(r+s)/2,{c:!1})),i.add(Q(.02,.1,r-s,ht("#f3f0ea",.6),_*(e/2-.01),.05,(r+s)/2));return i.add(Q(e,.1,.02,ht("#f3f0ea",.6),0,.05,s+.01)),i.add(qt(new ae(e,r-s).rotateX(Te/2),ht("#f7f5f1",.95,0,{emissive:"#f3ece0",emissiveIntensity:t.night?.06:.42}),0,n,(r+s)/2,{c:!1,v:!1})),{h:n,back:s,w:e,win:l}}function _r(i,t,e,n,s,r,a,o=0){let l=vi(256,Math.round(256*r/s),(h,d,u)=>{let f=[["#f2e6cf","#d9734e","#2f5d62"],["#e8eef0","#5b8aa6","#e8b04a"],["#f4ecdf","#7a9a6a","#c2593f"]][a%3];h.fillStyle=f[0],h.fillRect(0,0,d,u),h.fillStyle=f[1],h.beginPath(),h.arc(d*.62,u*.36,d*.17,0,7),h.fill(),h.fillStyle=f[2],h.beginPath(),h.moveTo(0,u),h.quadraticCurveTo(d*.35,u*.35,d*.7,u*.75),h.quadraticCurveTo(d*.85,u*.9,d,u*.7),h.lineTo(d,u),h.fill()}),c=new _t;c.add(Q(s+.06,r+.06,.03,ht("#3a2c20",.5),0,0,0),qt(new ae(s,r),new ze({map:l,roughness:.9}),0,0,.017)),c.position.set(t,e,n),c.rotation.y=o,i.add(c)}function Uh(i,t,e,n){let s=new _t;s.add(_e(.15,.16,.02,ht("#2b2b2b",.4,.6),0,.01,0),_e(.011,.011,1.45,ht("#2b2b2b",.4,.6),0,.74,0,{n:10}),qt(new Le(.13,.2,.26,32,1,!0),ht("#f3e3c4",.9,0,{side:Me,emissive:"#ffb866",emissiveIntensity:n?1.1:.05}),0,1.53,0)),s.position.set(t,0,e),i.add(s)}var Ui={t:{value:0},w:{value:1}},Bh=(i,t=1,e="position.y")=>(i.onBeforeCompile=n=>{n.uniforms.uT=Ui.t,n.uniforms.uW=Ui.w,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT,uW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 q=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
float a=uT*1.7+q.x*.5+q.z*.35;float b=(sin(a)+.45*sin(a*2.3+1.))*uW*${t.toFixed(3)}*max(0.,${e});transformed.x+=b;transformed.z+=b*.5;}`)},i);function ox(i,t,e,n="#6f9440",s=0){let r=new ae(.028,.2,1,3).translate(0,.1,0),a=r.attributes.position;for(let f=0;f<a.count;f++){let m=a.getY(f)/.2;a.setX(f,a.getX(f)*(1-m*.9)),a.setZ(f,m*m*.05)}let o=r.attributes.normal;for(let f=0;f<o.count;f++)o.setXYZ(f,0,1,.2);let l=Bh(new ze({color:"#fff",roughness:.75,side:Me}),.35),c=new hn(r,l,e),h=new Ce,d=new Lt,u=new Lt(n);for(let f=0;f<e;f++){let m=dn()*Te*2,_=Math.pow(dn(),.62)*t,p=Math.cos(m)*_,g=Math.sin(m)*_-1;s&&Math.abs(p)<s&&(p=(p<0?-1:1)*(s+Math.abs(p)*.6)),h.position.set(p,0,g),h.rotation.set(we(-.25,.25),dn()*6.3,we(-.25,.25)),h.scale.set(we(.8,1.4),we(.5,1.35),1),h.updateMatrix(),c.setMatrixAt(f,h.matrix),c.setColorAt(f,d.copy(u).multiplyScalar(we(.6,1.35)).offsetHSL(we(-.02,.03),0,0))}return c.receiveShadow=!0,i.add(c),c}var lx,Sf=()=>lx??=vi(128,128,i=>{for(let t=0;t<34;t++){let e=un(t,4)*128,n=un(t,5)*128,s=9+un(t,6)*9;i.save(),i.translate(e,n),i.rotate(un(t,7)*6.3),i.fillStyle=`hsl(${80+un(t,8)*28} ${26+un(t,9)*14}% ${24+un(t,10)*18}%)`,i.beginPath(),i.ellipse(0,0,s,s*.44,0,0,7),i.fill(),i.restore()}});function Xl(i,t,e,n=5,s=1){let r=new _t,a=be("bark",2,3,{bump:3}),o=new Le(.09*n/5,.19*n/5,n*.55,14,8),l=o.attributes.position;for(let m=0;m<l.count;m++)l.setX(m,l.getX(m)+Math.sin(l.getY(m)*1.1+t)*.09);o.computeVertexNormals(),r.add(qt(o,a,0,n*.275,0));for(let m=0;m<5;m++){let _=qt(new Le(.02,.06,n*.32,8),a,0,n*.52,0),p=m*1.26+t;_.position.x+=Math.cos(p)*.35,_.position.z+=Math.sin(p)*.35,_.rotation.set(Math.sin(p)*.75,0,-Math.cos(p)*.75),_.position.y+=.35,r.add(_)}let c=460*s|0,h=Bh(new ze({map:Sf(),alphaTest:.45,side:Me,roughness:.7,color:"#dfe8c8"}),.05,"1."),d=new hn(new ae(.62,.62),h,c),u=new Ce,f=new Lt;for(let m=0;m<c;m++){let _=dn()*2-1,p=dn()*6.283,g=Math.cbrt(we(.35,1)),v=Math.sqrt(1-_*_),y=1+.22*Math.sin(p*3+t);u.position.set(Math.cos(p)*v*g*n*.33*y,n*.72+_*g*n*.25,Math.sin(p)*v*g*n*.33*y),u.rotation.set(dn()*6,dn()*6,dn()*6),u.scale.setScalar(we(.8,1.5)*n/5),u.updateMatrix(),d.setMatrixAt(m,u.matrix),d.setColorAt(m,f.setScalar(.55+.6*(_*.5+.5)*g+we(-.08,.08)))}return d.castShadow=d.receiveShadow=!0,d.customDepthMaterial=new ar({depthPacking:hh,map:Sf(),alphaTest:.45}),r.add(d),r.position.set(t,0,e),r.rotation.y=t*3,i.add(r),r}var cx=`varying vec3 d;uniform vec3 a,b,c,sd,sc;uniform float t,cl,nt;float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float s=0.,k=.5;for(int i=0;i<6;i++){s+=k*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;k*=.5;}return s;}
void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 k=mix(c,b,smoothstep(0.,.18,y));k=mix(k,a,smoothstep(.12,.7,y));float s=max(dot(n,sd),0.);k+=sc*(pow(s,8.)*.14+pow(s,200.)*.6+smoothstep(.9993,.9997,s)*6.);if(nt>.5){vec3 q=floor(n*190.);k+=vec3(.9,.95,1.)*smoothstep(.988,1.,h2(q.xy+q.z*17.))*smoothstep(.45,0.,length(fract(n*190.)-.5));}vec2 u=n.xz/(n.y+.12);float w=fbm(u*.9+vec2(t*.01,0.)+fbm(u*1.7)*.6);float m=smoothstep(.72-cl*.42,.98-cl*.3,w)*smoothstep(.02,.2,n.y);vec3 L=mix(c*.9+b*.2,sc*.75+vec3(.35),.6+.4*s)*(1.-.4*smoothstep(.6,1.,w));if(nt>.5)L=b*1.6;if(cl>.8)L*=.72;k=mix(k,L,m*.92);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,_i={day:["#2f74c4","#8fc0ea","#dcebf3","#fff1d6",[.45,.62,.55],3.4,.45],sunset:["#3d4c8f","#e58a5c","#ffcf8f","#ffb070",[-.75,.2,-.6],3,.5],night:["#050a1c","#101c3a","#24365c","#aebfe8",[.4,.6,.4],.9,.3],storm:["#4d5a66","#77838c","#a3adb2","#dfe6ea",[.3,.8,.4],1.2,1],mist:["#9fb0ba","#c4ced2","#dde2e2","#fff4e4",[.4,.45,.5],1.8,.75]};function xr(i,t,e){let n=_i[e]||_i.day,s={a:{value:new Lt(n[0])},b:{value:new Lt(n[1])},c:{value:new Lt(n[2])},sc:{value:new Lt(n[3])},sd:{value:Be(...n[4]).normalize()},t:Ui.t,cl:{value:n[6]},nt:{value:e==="night"?1:0}},r=new tn(new ge(180,40,24),new In({uniforms:s,side:mn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:cx}));return r.frustumCulled=!1,r.renderOrder=-5,i.add(r),r}function hx(i,t,e){for(let n=0;n<3;n++){let s=125-n*24,r=220,a=[],o=[];for(let h=0;h<=r;h++){let d=h/r*2*Te,u=15-n*4.2+(9-n*2)*Math.sin(d*(3+n)+n*2)*Math.sin(d*(7+n*2)+n)+4*Math.sin(d*(11+n)+n*3)+5*Un(h/r*24,n*3,24,4);a.push(Math.cos(d)*s,-6,Math.sin(d)*s,Math.cos(d)*s,Math.max(1.5,u*.8),Math.sin(d)*s),h<r&&o.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2)}let l=new He;l.setAttribute("position",new ue(a,3)),l.setIndex(o);let c=qt(l,new $e({color:new Lt(t).lerp(new Lt(e),.72-n*.2),fog:!1,side:Me}),0,0,0,{c:!1,v:!1});c.userData.follow=1,c.renderOrder=-4+n*.1,i.add(c)}}var bf=(i,t)=>{i.userData.loop=(i.userData.loop||[]).concat(t)},ux={},wf=(i,t)=>ux[(i?"n":"d")+t]??=vi(680,340,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);i?(r.addColorStop(0,"#ffdf9e"),r.addColorStop(1,"#b87f3c")):(r.addColorStop(0,"#5d7280"),r.addColorStop(1,"#2d3a44")),e.fillStyle=r,e.fillRect(0,0,n,s);for(let a=0;a<2;a++){e.fillStyle=i?"#6d4722":"#1f2930",e.fillRect(20,s*(.52+a*.4),n-40,9);for(let o=0,l=34;l<n-60;o++){let c=22+un(o,t+a*7)*34,h=30+un(o,t+a*7+1)*70;e.fillStyle=`hsl(${un(o,t*3+a)*360} ${i?52:26}% ${i?52:42}%)`,t===1?(e.beginPath(),e.ellipse(l+c/2,s*(.52+a*.4)-h/2,c/2,h/2,0,0,7),e.fill()):e.fillRect(l,s*(.52+a*.4)-h,c,h),l+=c+9}}e.strokeStyle="#e9e4d8",e.lineWidth=10,e.strokeRect(5,5,n-10,s-10),e.beginPath(),e.moveTo(n/2,0),e.lineTo(n/2,s),e.stroke(),i||(e.fillStyle="rgba(255,255,255,.13)",e.beginPath(),e.moveTo(n*.1,0),e.lineTo(n*.32,0),e.lineTo(n*.08,s),e.lineTo(-n*.14,s),e.fill(),e.beginPath(),e.moveTo(n*.6,0),e.lineTo(n*.7,0),e.lineTo(n*.46,s),e.lineTo(n*.36,s),e.fill())}),kh=(i,t,e)=>{let n=new _t,s=be("plank",1),r=ht("#2a2d30",.5,.6);for(let a=0;a<3;a++)n.add(Q(1.6,.03,.12,s,0,.45,-.14+a*.14));for(let a=0;a<2;a++)n.add(Q(1.6,.11,.03,s,0,.65+a*.16,-.26));for(let a of[-.65,.65])n.add(Q(.05,.44,.4,r,a,.22,0),Q(.05,.5,.04,r,a,.64,-.28));return n.position.set(t,0,e),i.add(n),n},xi={kitchen(i,t){let e=Ln(i,{...t,w:6.4,wall:t.wall||"#eee9df",floor:"tile",win:1.75,back:-2.3,curtain:"#e7dcc6"}),n=e.back,s=ht(t.cab||"#50706f",.5),r=be("marble",2,1,{rough:.24,bump:.1,color:"#d9d6d0"}),a=be("plank",2,1);i.add(Q(4.6,.86,.6,s,-.6,.43,n+.31),Q(4.7,.04,.66,r,-.6,.89,n+.33));for(let c=0;c<7;c++)i.add(Q(.6,.7,.02,s,-2.6+c*.655,.46,n+.62)),i.add(_e(.007,.007,.16,Pn(),-2.4+c*.655,.72,n+.645,{r:[0,0,Te/2],n:8}));i.add(qt(new ae(3.1,.62),be("tile",1.7,.4,{rough:.2}),-1.45,1.22,n+.012,{c:!1}));for(let c=0;c<4;c++)i.add(Q(.76,.72,.34,s,-2.6+c*.79,1.95,n+.18),_e(.007,.007,.14,Pn(),-2.35+c*.79,1.68,n+.36,{n:8}));i.add(Q(.82,1.95,.72,ht("#d5d8da",.3,.75),2.72,.975,n+.38,{b:.03}),Q(.02,.7,.03,Pn(),2.4,1.35,n+.76)),i.add(Q(.62,.03,.42,ht("#9aa0a4",.3,.9),1.35,.905,n+.33),qt(new Dn(.1,.013,10,24,Te),Pn(),1.35,1.16,n+.18,{r:[0,Te/2,0]}),_e(.013,.013,.26,Pn(),1.35,1.03,n+.08,{n:10}));for(let c=0;c<4;c++)i.add(yr([[.001,0],[.055,0],[.058,.16],[.05,.17],[.001,.17]],ht(["#d6c7a8","#b8674a","#8a9a6a","#e8e2d4"][c],.4),-2.5+c*.15,.91,n+.18));i.add(_e(.055,.065,.16,ht("#e6ded0",.5),-.2,.99,n+.2));for(let c=0;c<5;c++)i.add(_e(.006,.007,.24,a,-.2+Math.cos(c*1.3)*.025,1.12,n+.2+Math.sin(c*1.3)*.025,{r:[Math.sin(c)*.2,0,Math.cos(c*1.3)*-.22],n:8}));li(i,.75,n+.2,.55,.91);let o=be("plank",2.4,1,{color:"#d8c4a6"});i.add(Q(2.2,.84,.7,ht("#f1ede4",.55),0,.42,.62),Q(2.36,.05,.86,r,0,.885,.62));for(let c=0;c<4;c++)i.add(Q(.5,.7,.014,ht("#e8e3d7",.5),-.795+c*.53,.44,.977,{b:.005}));let l=new _t;l.add(Q(.62,.012,.5,ht("#0d0e10",.12,.2),0,.916,0,{b:.005}));for(let c of[-.15,.16])l.add(qt(new Dn(.075,.007,8,28).rotateX(Te/2),ht("#27282b",.4,.7),c,.935,0));l.position.set(-.28,0,.6),i.add(l),i.userData={...i.userData,top:.91,hob:Be(-.12,.94,.6),board:Be(.42,.912,.52),stand:Be(0,0,-.05),lamp:Be(0,2.2,.7)};for(let c of[-.6,.6])i.add(_e(.004,.004,.55,ht("#222",.5),c,2.48,.6,{n:6}),qt(new ge(.13,28,14,0,7,0,Te/2),ht("#30302f",.4,.4,{side:Me}),c,2.1,.6),qt(new ge(.045,16,12),new $e({color:new Lt(3,2.4,1.5)}),c,2.12,.6,{c:!1}))},room(i,t){let e=Ln(i,{...t,wall:t.wall||"#dfe3dc",win:-1.7,curtain:"#c8a98a"}),n=e.back,s=new _t,r=Ke(t.sofa||"#6f8590",4);s.add(Q(2,.26,.86,r,0,.28,0,{b:.07}),Q(2,.5,.22,r,0,.62,-.36,{b:.09}));for(let l of[-1,1])s.add(Q(.2,.42,.86,r,l*1,.42,0,{b:.08}),Q(.86,.16,.68,r,l*.44,.46,.06,{b:.07}),Q(.4,.38,.13,Ke(l<0?"#d6a24b":"#e9e2d3",2),l*.62,.68,-.16,{b:.06,r:[-.25,l*.2,0]}));s.position.set(.75,0,n+.62),i.add(s),i.add(Q(3,.012,2.1,Ke("#c9b8a0",9),.3,.007,.35)),Uh(i,2.25,n+.45,!0),li(i,-2.75,n+.5,1.35),_r(i,.35,1.72,n+.02,.62,.46,1),_r(i,1.15,1.72,n+.02,.46,.6,0);let a=new _t,o=be("plank",1);a.add(Q(.9,2,.03,o,0,1,-.15));for(let l=0;l<6;l++)a.add(Q(.9,.025,.28,o,0,.02+l*.39,0));for(let l of[-1,1])a.add(Q(.025,2,.3,o,l*.45,1,0));for(let l=0;l<5;l++)Ms(a,-.4,.035+l*.39,-.02,we(.35,.75));a.position.set(-2.95,0,.6),a.rotation.y=Te/2,i.add(a),i.userData={...i.userData,stand:Be(0,0,.55),seat:Be(.32,.55,n+.72),lamp:Be(2.2,1.6,n+.5)}},bedroom(i,t){let e=Ln(i,{...t,wall:"#d9dfe6",win:1.8,curtain:"#a9b8c9"}),n=e.back,s=be("plank",2),r=new _t;r.add(Q(1.7,.25,2.1,s,0,.2,0),Q(1.64,.22,2.02,Ke("#f3f1ec",3),0,.42,0,{b:.07}),Q(1.78,.95,.07,s,0,.55,-1.06));for(let a of[-1,1])r.add(Q(.62,.14,.4,Ke("#fff",2),a*.38,.58,-.78,{b:.065}));r.position.set(-.5,0,n+1.15),i.add(r),i.add(Q(.45,.5,.4,s,.75,.25,n+.25)),i.add(_e(.05,.07,.18,ht("#c98f5a",.5),.75,.59,n+.25),qt(new Le(.08,.14,.17,28,1,!0),ht("#f7e7c9",.9,0,{side:Me,emissive:"#ffb866",emissiveIntensity:1}),.75,.76,n+.25)),_r(i,-.5,1.85,n+.02,.9,.5,2),i.add(Q(2.6,.012,1.8,Ke("#b9c4cf",8),.6,.007,1.2)),li(i,2.7,n+.4,1.2),i.userData={...i.userData,bed:r,stand:Be(.6,0,.9),lie:Be(-.5,.6,n+1.15),lamp:Be(.75,1.1,n+.4)}},classroom(i,t){let e=Ln(i,{...t,w:7.4,wall:"#ece8d9",win:2.75,curtain:"#8aa0a8"}),n=e.back,s=3.3,r=vi(1650,640,a=>{a.fillStyle="#1f4037",a.fillRect(0,0,1650,640)});i.add(Q(s+.1,1.38,.04,be("plank",3,1),-.35,1.62,n+.03),qt(new ae(s,1.28),new ze({map:r,roughness:.85}),-.35,1.62,n+.056,{c:!1}),Q(s+.1,.03,.1,be("plank",3,1),-.35,.93,n+.08));for(let a=0;a<4;a++)i.add(_e(.007,.007,.07,ht(["#fff","#f6d86b","#9ed0f0","#f0a8a0"][a],.9),-.9+a*.16,.955,n+.1,{r:[0,0,Te/2],n:8}));for(let a of[-1,1])for(let o=0;o<2;o++)qn(i,a*1.55,2.5+o*1.25,1.15,.5,.72),yi(i,a*1.55,2.95+o*1.25,Te);qn(i,1.75,n+1.05,1.3,.65,.76),Ms(i,1.4,.76,n+1,.28),i.add(qt(new ge(.13,28,20),ht("#4d86a8",.4),2.2,.98,n+1),_e(.06,.09,.03,ht("#7a5a38",.5),2.2,.78,n+1)),_r(i,-2.9,1.6,n+.02,.7,.9,1),i.userData={...i.userData,board:r,bpos:Be(-.35,1.62,n+.06),bw:s,stand:Be(.75,0,n+1),lamp:Be(0,2.5,1)}},office(i,t){let e=Ln(i,{...t,wall:"#e4e6e6",win:1.9,curtain:"#9aa7ad"}),n=e.back,s=be("plank",2,1,{color:"#e6cfae"});qn(i,0,.62,1.6,.75,.74,s);let r=new _t;r.add(Q(1.1,1.9,.03,s,0,.95,-.15));for(let l=0;l<5;l++)r.add(Q(1.1,.025,.3,s,0,.03+l*.46,0)),l<4&&Ms(r,-.5,.045+l*.46,0,we(.4,.95));for(let l of[-1,1])r.add(Q(.025,1.9,.32,s,l*.55,.95,0));r.position.set(-1.6,0,n+.2),i.add(r),li(i,2.8,n+.5,1.3),_r(i,.1,1.75,n+.02,.8,.55,1);let a=new _t,o=ht("#25282c",.6);a.add(Q(.48,.07,.46,Ke("#2d3238",3),0,.45,0,{b:.03}),Q(.44,.55,.06,Ke("#2d3238",3),0,.84,-.24,{b:.03}),_e(.025,.025,.3,Pn(),0,.28,0,{n:12}));for(let l=0;l<5;l++)a.add(Q(.03,.03,.28,o,Math.sin(l*1.257)*.14,.08,Math.cos(l*1.257)*.14,{r:[0,l*1.257,0]}));a.position.set(0,0,-.02),i.add(a),i.add(yr([[.001,0],[.04,0],[.042,.09],[.038,.09],[.036,.01],[.001,.01]],ht("#c65b3a",.35),.55,.74,.55)),Uh(i,-2.6,.4,!0),i.userData={...i.userData,desk:Be(0,.74,.62),seat:Be(0,.5,0),chair:a,stand:Be(-1.1,0,.9),lamp:Be(-2.5,1.6,.5)}},dining(i,t){xi.room(i,t);let e=be("plank",2,1);qn(i,0,.95,1.5,.85,.75,e),yi(i,0,.3,0,e),i.userData.desk=Be(0,.75,.95),i.userData.seat=Be(0,.48,.28),i.userData.stand=Be(0,0,.32)},park(i,t){xr(i,t,t.time),hx(i,{sunset:"#7a5a62",night:"#121b31",storm:"#4e5f5a"}[t.time]||"#5f7f58",_i[t.time]?.[2]||"#dcebf3");let e=qt(new kn(80,48).rotateX(-Te/2),be("grass",46,46,{rough:.95,bump:2}),0,0,0,{c:!1});i.add(e);let n=qt(new ae(2.1,120).rotateX(-Te/2),be("sand",1.5,60,{color:"#d9cdb4",rough:.95}),0,.012,0,{c:!1});i.add(n),ox(i,16,t.low?5e3:15e3,t.time==="sunset"?"#8c8a48":"#7d9455",1.15);let s=[];for(let r=0;r<9;r++){let a=r%2?1:-1;s.push(Xl(i,a*we(4.2,9),-30+r*4.6,we(4.6,6.6),.9))}for(let r=0;r<2;r++){let a=new _t,o=be("plank",1);for(let l=0;l<3;l++)a.add(Q(1.6,.03,.11,o,0,.44,-.13+l*.13));for(let l=0;l<2;l++)a.add(Q(1.6,.11,.03,o,0,.62+l*.15,-.23));for(let l of[-.65,.65])a.add(Q(.05,.44,.4,ht("#2a2d30",.5,.6),l,.22,0),Q(.05,.45,.04,ht("#2a2d30",.5,.6),l,.62,-.25));a.position.set(-2.1,0,-3+r*21),a.rotation.y=Te/2,i.add(a),s.push(a)}bf(i,s),i.userData={...i.userData,out:1,span:42,stand:Be()}},garden(i,t){xi.park(i,t);let e=["#d8434e","#f0b429","#f4eef7","#b06bd1","#ef7fa8"];for(let n=0;n<70;n++){let s=dn()<.5?-1:1,r=we(.25,.5),a=new _t;a.add(_e(.005,.007,r,ht("#4a7a35",.8),0,r/2,0,{n:6}),qt(new ge(.05,10,7),ht(e[n%5],.7),0,r,0,{s:[1,.6,1]}),qt(new ge(.018,8,6),ht("#f7d358",.8),0,r+.024,0)),a.position.set(s*we(1.25,3),0,we(-6,2)),i.add(a)}},field(i,t){xi.park(i,t);let e=be("sand",10,10,{color:"#8a6a4a",rough:1,bump:4});i.add(qt(new kn(2.2,40).rotateX(-Te/2),e,0,.02,.7,{c:!1}))},street(i,t){xr(i,t,t.time);let e=qt(new ae(7,140).rotateX(-Te/2),be("asphalt",2,40,{rough:t.wet?.25:.85}),-5.2,0,0,{c:!1});i.add(e),i.add(qt(new ae(3.6,140).rotateX(-Te/2),be("pave",1.2,44,{rough:t.wet?.35:.85}),.1,.12,0,{c:!1}),Q(.18,.13,140,ht("#a8a49c",.8),-1.72,.06,0));let n=[],s=t.time==="night";for(let r=0;r<8;r++){let a=we(6,11),o=5.1,l=new _t,c=r%3===1?be("plaster",2,3,{color:["#d9c3a0","#c9d3d3","#d8b7a4"][r%3]}):be("brick",2.4,a/2.2,{color:["#fff","#e8d9c8","#d7c3bb"][r%3]});l.add(qt(new Cn(4,a,o),c,2,a/2,0));let h=ht("#efece4",.5);for(let f=1;f<a/2.6;f++)for(let m of[-1,1])l.add(Q(.08,1.4,1,h,-.01,f*2.6+1.1,m*1.25),qt(new ae(.84,1.24),ht(s?"#1c1710":"#3b4a58",.08,.4,s&&dn()<.6?{emissive:"#ffb760",emissiveIntensity:1.6}:{}),-.055,f*2.6+1.1,m*1.25,{r:[0,-Te/2,0],c:!1}));l.add(qt(new ae(3.4,1.7),new ze({map:wf(s,r%3),roughness:.3,...s?{emissive:"#fff",emissiveMap:wf(s,r%3),emissiveIntensity:.95}:{}}),-.03,1.25,-.35,{r:[0,-Te/2,0],c:!1}),Q(.1,2.2,.95,ht(["#6b2f2a","#2f4b5c","#3f5a3c"][r%3],.5),-.02,1.1,2));let d=qt(new Cn(1,.03,3.6),Ke(["#b8433a","#3d6b7d","#c98f33"][r%3],2),-.5,2.45,-.35,{r:[0,0,.28]});l.add(d),l.position.set(1.95,.12,-26+r*5.1),i.add(l),n.push(l);let u=l.clone();u.position.x=-9,u.rotation.y=Te,i.add(u),n.push(u)}for(let r=0;r<5;r++){let a=new _t,o=ht("#2b2f33",.5,.6);a.add(_e(.04,.06,3.6,o,0,1.8,0,{n:12}),Q(.7,.05,.05,o,-.32,3.58,0),qt(new ge(.12,16,10),s?new $e({color:new Lt(4,3,1.7)}):ht("#f5f2e8",.3),-.62,3.5,0)),a.userData.near=1,a.position.set(-1.45,.12,-24+r*8.16),i.add(a),n.push(a)}for(let r=0;r<4;r++){let a=new _t,o=ht(["#a62f2a","#e9e9e6","#2c4a6b","#3a3d42"][r],.25,.5);{let l=(c,h,d,u)=>{let f=new Gn;f.moveTo(...c[0]);for(let _=1;_<c.length;_++)f.lineTo(...c[_]);f.closePath();let m=new $n(f,{depth:h-2*u,bevelEnabled:!0,bevelSize:u,bevelThickness:u,bevelSegments:4});return m.translate(0,0,-h/2+u),m.rotateY(Te/2),qt(m,d)};a.add(l([[-2.05,.32],[-2.08,.62],[-1.95,.8],[-1.15,.86],[1.55,.88],[2.02,.78],[2.08,.5],[2,.32]],1.72,o,.05),l([[-1.08,.86],[-.5,1.3],[.75,1.33],[1.45,.88]],1.5,ht("#10151a",.06,.5),.06),l([[-.42,1.3],[-.3,1.39],[.62,1.4],[.76,1.33]],1.42,o,.05),Q(1.4,.12,.04,ht("#fff",.2,0,{emissive:s?"#ff4030":"#200",emissiveIntensity:s?2:.4}),0,.68,-2.12),Q(1.45,.12,.04,ht("#eef3f6",.1,0,{emissive:"#fff",emissiveIntensity:s?2.5:.3}),0,.66,2.12))}for(let l of[-1,1])for(let c of[-1,1])a.add(_e(.31,.31,.2,ht("#151515",.8),l*.8,.31,c*1.25,{r:[0,0,Te/2]}),_e(.17,.17,.21,Pn(),l*.8,.31,c*1.25,{r:[0,0,Te/2]}));a.userData.near=1,a.position.set(-3,0,-20+r*10.2),i.add(a),n.push(a)}bf(i,n),i.userData={...i.userData,out:1,span:40.8,stand:Be(.1,.12,0),gy:.12}},beach(i,t){xr(i,t,t.time),i.add(qt(new ae(120,60,1,1).rotateX(-Te/2),be("sand",26,13,{rough:.95,bump:3}),0,0,18,{c:!1}));let e=_i[t.time]||_i.day,n={t:Ui.t,a:{value:new Lt(e[1])},b:{value:new Lt(e[2])},sc:{value:new Lt(e[3])},sd:{value:Be(...e[4]).normalize()}},s=new tn(new ae(260,120,200,120).rotateX(-Te/2),new In({uniforms:n,transparent:!0,vertexShader:"varying vec3 w;uniform float t;float W(vec2 p){return sin(p.y*.55+t*1.1+sin(p.x*.12)*1.4)*.13+sin(p.x*.4+p.y*.9+t*1.6)*.045;}varying float h;void main(){vec4 q=modelMatrix*vec4(position,1.);float k=smoothstep(-9.,-22.,q.z);h=W(q.xz)*(.35+k);q.y+=h;w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`varying vec3 w;varying float h;uniform float t;uniform vec3 a,b,sc,sd;float H(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float F(vec2 p){return N(p*.7+t*.3)+N(p*1.9-t*.45)*.45+N(p*4.7+t*.8)*.2;}void main(){float D=length(w-cameraPosition),e=.05+D*.004;vec2 p=w.xz;float f=F(p);vec3 n=normalize(vec3(f-F(p+vec2(e,0.)),e*5.5,f-F(p+vec2(0.,e))));vec3 v=normalize(cameraPosition-w);float fr=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);vec3 sk=mix(b,a,smoothstep(0.,.5,abs(r.y)));float sh=w.z+9.+1.1*sin(t*.55)+.8*N(vec2(p.x*.35,t*.2));float dp=clamp(-sh/16.,0.,1.);vec3 wc=mix(vec3(.18,.52,.5),vec3(.02,.16,.24),dp);vec3 c=mix(wc*(.6+.5*sc),sk,clamp(fr,0.,.9))+sc*pow(max(dot(normalize(r),sd),0.),220.)*5.;float fo=smoothstep(-1.7,-.1,sh)*(.55+.6*N(p*3.+t))+smoothstep(.13,.2,h)*N(p*2.4+t)*.6;c=mix(c,vec3(1.),clamp(fo,0.,.9));float al=smoothstep(.15,-.7,sh);gl_FragColor=vec4(c,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));s.position.set(0,.02,-60),s.userData.follow=1,i.add(s);for(let r=0;r<2;r++){let a=new _t;a.add(qt(new Le(.09,.15,4.4,12,8),be("bark",2,5),0,2.2,0));let o=Bh(ht("#4b7f36",.6,0,{side:Me}),.05,"1."),l=new ae(.5,2.1,6,10),c=l.attributes.position;for(let h=0;h<c.count;h++){let d=(c.getY(h)+1.05)/2.1,u=c.getX(h);c.setX(h,u*Math.sin(Math.min(1,d+.1)*Te)*(.75+.25*Math.abs(Math.sin(d*40)))),c.setY(h,.55*Math.sin(d*2.1)-d*d*.9),c.setZ(h,d*1.9)}l.computeVertexNormals();for(let h=0;h<11;h++)a.add(qt(l,o,0,4.35,0,{r:[we(-.2,.25),h*.571,0]}));a.position.set(r?6.5:-5.2,0,-3-r*2),a.rotation.z=r?.12:-.14,i.add(a)}i.userData={...i.userData,out:1,span:0,stand:Be()}}};var Se=(i=0,t=0,e=0)=>new N(i,t,e),Je=Math.PI,vr=(i,t,e,n,s,r,a,o,l,c=0,h)=>{let d=vi(1024,Math.round(1024*a/r),(f,m,_)=>{f.fillStyle=o,f.fillRect(0,0,m,_),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle";let p=_*.62;f.font=`700 ${p}px system-ui,sans-serif`;let g=f.measureText(t).width;g>m*.88&&(f.font=`700 ${p*m*.88/g}px system-ui,sans-serif`),f.fillText(t,m/2,_*.53)}),u=new _t;return u.add(Q(r+.05,a+.05,.05,ht("#2a2c30",.5),0,0,0,{b:.01}),qt(new ae(r,a),h?new $e({map:d}):new ze({map:d,roughness:.6}),0,0,.028,{c:!1})),u.position.set(e,n,s),u.rotation.y=c,i.add(u),u},Tf=null,dx=()=>Tf||(Tf=vi(128,160,(i,t,e)=>{i.fillStyle="#fff",i.fillRect(0,0,t,e),i.fillStyle="#f7f3e8",i.fillRect(0,e*.3,t,e*.42),i.fillStyle="#33363c",i.fillRect(t*.16,e*.38,t*.68,e*.07),i.fillStyle="#8a8d92";for(let n=0;n<3;n++)i.fillRect(t*.24,e*(.5+n*.06),t*(.52-n*.1),e*.025)}));function Yl(i,t,e){let n=new hn(e?new Le(.5,.5,1,14):new Cn(1,1,1),new ze({map:dx(),roughness:.5}),t.length),s=new Ce,r=new Lt;t.forEach((a,o)=>{s.position.set(a[0],a[1],a[2]),s.scale.set(a[3],a[4],a[5]),s.rotation.set(0,a[7]||0,0),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,r.set(a[6]))}),n.castShadow=!0,n.receiveShadow=!0,i.add(n)}var Ef=["#c8372d","#e0a21f","#2f7d4f","#2b66b0","#e8e3d6","#d9682a","#7a3f8f","#38a0a8","#b8254f","#f0d050"];function Gh(i,t,e,n,s,r,a=5){let o=new _t,l=ht("#e9ebec",.45,.2);o.add(Q(n,s,.03,ht("#dfe2e4",.6),0,s/2,-.2),Q(n,.12,.44,ht("#3c4248",.5),0,.06,0));for(let d of[-1,1])o.add(Q(.04,s,.42,l,d*n/2,s/2,0));let c=[],h=[];for(let d=0;d<a;d++){let u=.14+d*(s-.2)/a,f=(s-.2)/a;o.add(Q(n,.025,.4,l,0,u,0,{b:.004}),Q(n,.045,.012,ht(d%2?"#f2c230":"#d8332a",.5),0,u-.008,.203,{b:.003}));let m=-n/2+.05;for(;m<n/2-.1;){let _=dn()<.45,p=Ef[dn()*Ef.length|0],g=_?we(.07,.095):we(.09,.17),v=Math.min(f*.82,_?we(.13,.24):we(.16,.3)),y=2+(dn()*3|0);for(let x=0;x<y&&m+g<n/2-.03;x++)(_?h:c).push([m+g/2,u+.013+v/2,.08+we(-.012,.012),g*.94,v,_?g*.94:.17,p,we(-.05,.05)]),m+=g+.006;m+=.015}}Yl(o,c),h.length&&Yl(o,h,1),o.position.set(t,0,e),o.rotation.y=r,i.add(o)}var Zl=[["#c8261f",.042],["#e88a1c",.045],["#5f9a32",.043],["#d9b52a",.04],["#8a2f4a",.036]];function ql(i,t,e,n=1.9,s=0){let r=new _t,a=be("plank",2,1,{color:"#d8b487"});r.add(Q(n,.62,.6,a,0,.31,0),Q(n+.06,.05,.68,a,0,.645,0));let o=Math.round(n/.38),l=new ge(1,14,10),c=[];for(let h=0;h<o;h++){let d=-n/2+n*(h+.5)/o,u=n/o-.03,f=Zl[h%Zl.length],m=new _t;m.add(Q(u,.02,.56,a,0,0,0),Q(u,.1,.02,a,0,.05,.28),Q(u,.1,.02,a,0,.05,-.28),Q(.018,.1,.56,a,-u/2,.05,0),Q(.018,.1,.56,a,u/2,.05,0)),m.position.set(d,.76,0),m.rotation.x=-.24*(r.back||1),r.add(m);let _=new hn(l,ht(f[0],.42),60),p=new Ce,g=0;for(let v=0;v<2;v++)for(let y=0;y<6;y++)for(let x=0;x<4&&!(g>=60);x++)p.position.set(-u/2+.05+x*(u-.1)/3+(v?.02:0),.045+v*.062,-.24+y*.094+(v?.035:0)),p.scale.setScalar(f[1]*we(.92,1.06)),p.updateMatrix(),_.setMatrixAt(g++,p.matrix);_.count=g,_.castShadow=_.receiveShadow=!0,m.add(_)}return r.position.set(t,0,e),r.rotation.y=s,i.add(r),r}var Mr=(i,t,e,n,s=3)=>{for(let r=0;r<s;r++)for(let a of[-1.5,1.5])i.add(qt(new Cn(.26,.04,1.3),new $e({color:new Lt(1.9,1.95,2)}),a,t,e+(n-e)*r/(s-1),{c:!1}))};Object.assign(xi,{shop(i,t){let e=Ln(i,{...t,w:7.6,h:3.1,back:-3.6,floor:"tile",wall:"#eef0ee",win:null}),n=e.back;for(let r of[-2.45,0,2.45])Gh(i,r,n+.24,2.35,2.15,0);Gh(i,-3.52,-1.5,3,1.95,Je/2),Gh(i,3.52,-1.5,3,1.95,-Je/2),vr(i,"FRESH MARKET",0,2.62,n+.06,3.1,.46,"#1f7a46","#ffffff");for(let[r,a,o]of[["FRUIT",-1.75,"#d8652a"],["DAILY",1.75,"#2b66b0"]])vr(i,r,a,2.45,-1.75,.95,.26,o,"#ffffff");Mr(i,3.06,-2.8,2.6);let s=ql(i,0,.72,2.1);ql(i,-2.35,-1.1,1.2,.35),i.userData={...i.userData,stand:Se(0,0,.08),bin:Se(0,.9,.68),lamp:Se(0,2.7,.8),w:7.6}},boutique(i,t){let e=Ln(i,{...t,w:7,h:3,back:-3.1,wall:"#efe6dc",floor:"wood",win:null}),n=e.back,s=(r,a,o,l)=>{let c=new _t,h=ht("#2b2c2f",.35,.7);c.add(_e(.014,.014,o,h,0,1.52,0,{r:[0,0,Je/2],n:12}));for(let u of[-1,1])c.add(_e(.014,.014,1.52,h,u*o/2,.76,0,{n:12}),Q(.03,.03,.46,h,u*o/2,.015,0));let d=Math.round(o/.075);for(let u=0;u<d;u++){let f=["#b3363a","#20304f","#e7dcc8","#5c7a5a","#c99a3c","#7b4a63","#3f7f8c","#1f2023"][u*5%8|0],m=we(.62,.98),_=-o/2+.07+u*(o-.14)/(d-1),p=new Gn;p.moveTo(-.05,0),p.lineTo(.05,0),p.lineTo(.21,-.07),p.lineTo(.19,-m*.5),p.lineTo(.21+we(0,.06),-m),p.lineTo(-.21-we(0,.06),-m),p.lineTo(-.19,-m*.5),p.lineTo(-.21,-.07);let g=qt(new $n(p,{depth:.022,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),Ke(f,2),_,1.47,0,{r:[0,Je/2+we(-.12,.12),0]});c.add(g)}c.position.set(r,0,a),c.rotation.y=l,i.add(c)};s(-1.75,n+.55,2.6,0),s(1.75,n+.55,2.6,0),s(-2.95,-.6,2,Je/2),s(2.95,-.6,2,Je/2),vr(i,"NEW IN",0,2.5,n+.05,1.6,.36,"#1f2023","#f3e7d3");for(let r of[-.32,.32])i.add(qt(new ae(.001,.001),ht("#fff"),0,0,0));qn(i,0,.78,1.5,.62,.8,be("plank",2,1,{color:"#e4d0b2"}));for(let r=0;r<5;r++)for(let a=0;a<3;a++)i.add(Q(.24,.035,.3,Ke(["#e7dcc8","#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][r],2),-.56+r*.28,.82+a*.037,.78,{b:.015}));li(i,-1.2,n+.35,1.1),Mr(i,2.96,-2.4,2.4),i.userData={...i.userData,stand:Se(0,0,.12),bin:Se(0,.94,.7),cloth:1,lamp:Se(0,2.6,.8),w:7}},market(i,t){xi.street(i,t);let e=["#c8372d","#2f7d4f","#e0a21f","#2b66b0"];for(let s=0;s<3;s++){let r=new _t,a=e[s],o=-2.3-s*2.7,l=s%2?-1.35:1.25;for(let h of[-1,1])for(let d of[-1,1])r.add(_e(.022,.022,2.3,ht("#6e553c",.7),h*1.02,1.15,d*.55,{n:8}));for(let h=0;h<8;h++)r.add(Q(.265,.02,1.5,Ke(h%2?"#f4efe4":a,1),-.93+h*.265,2.32,0,{r:[.16,0,0],b:.004}),Q(.265,.16,.015,Ke(h%2?"#f4efe4":a,1),-.93+h*.265,2.13,.74,{b:.004}));let c=ql(r,0,.1,1.9);r.position.set(l,.12,o),r.userData.near=1,i.add(r)}let n=ql(i,0,.72,2.1);n.position.y=.12,n.userData.near=1,i.userData={...i.userData,stand:Se(0,0,.08),bin:Se(0,1.02,.68)}},cafe(i,t){let e=Ln(i,{...t,w:7.4,h:3,back:-3.3,wall:t.wall||"#d8c7ae",floor:"wood",win:null}),n=e.back,s=be("plank",2,1,{color:"#a8764a"}),r=ht("#2f3f3a",.5);i.add(Q(4.2,1.05,.6,r,-.6,.525,n+1.15),Q(4.35,.05,.72,s,-.6,1.075,n+1.15));for(let l=0;l<11;l++)i.add(Q(.02,.9,.012,ht("#41554e",.5),-2.55+l*.39,.5,n+1.457));vr(i,"CAFE",-.6,2.5,n+.05,1.7,.4,"#2f3f3a","#f3e2c2");for(let l=0;l<2;l++){i.add(Q(3.6,.035,.24,s,-.6,1.55+l*.4,n+.16));let c=[];for(let h=0;h<22;h++)c.push([-2.3+h*.163,1.57+l*.4+.07,n+.16,.09,.14,.09,["#e8e2d4","#b8674a","#8a9a6a","#5b7f94","#d6b04a"][h*3%5],0]);Yl(i,c,1)}let a=ht("#c4c7ca",.25,.9);i.add(Q(.62,.42,.42,a,.7,1.31,n+1.1,{b:.03}),_e(.03,.03,.1,ht("#222",.4),.55,1.2,n+1.34),_e(.03,.03,.1,ht("#222",.4),.82,1.2,n+1.34));let o=qt(new ge(.2,28,14,0,7,0,Je/2),Oh(),-1.6,1.11,n+1.15);i.add(o,_e(.17,.17,.09,ht("#6b3a22",.7),-1.6,1.15,n+1.15));for(let[l,c]of[[-2.3,-.55],[2.35,-.9]])qn(i,l,c,.8,.8,.75,s),yi(i,l-.62,c,Je/2,s),yi(i,l+.62,c,-Je/2,s),i.add(yr([[.001,0],[.035,0],[.04,.08],[.036,.08],[.001,.012]],ht("#f4f0e6",.3),l+.1,.75,c));for(let l of[-1.7,0,1.7])i.add(_e(.004,.004,.7,ht("#222",.5),l,2.66,-.6,{n:6}),qt(new Pi(.17,.2,28,1,!0),ht("#2b2c2f",.4,.5,{side:Me}),l,2.3,-.6),qt(new ge(.05,14,10),new $e({color:new Lt(3,2.3,1.3)}),l,2.24,-.6,{c:!1}));qn(i,0,.95,1.3,.8,.75,s),yi(i,0,.3,0,s),li(i,3,n+.6,1.4),i.userData={...i.userData,desk:Se(0,.75,.95),seat:Se(0,.48,.28),stand:Se(0,0,.32),lamp:Se(0,2.2,.4),w:7.4}},hospital(i,t){let e=Ln(i,{...t,w:7,back:-2.9,wall:"#e3eef0",floor:"tile",win:2.1,curtain:"#a9cdd3"}),n=e.back,s=ht("#f4f6f7",.4),r=new _t;r.add(Q(.95,.09,2,s,0,.52,0),Q(.92,.16,1.94,Ke("#ffffff",3),0,.64,0,{b:.06}),Q(.94,.05,1.2,Ke("#7fb7c4",3),0,.725,.33,{b:.02}),Q(.6,.12,.36,Ke("#fff",2),0,.77,-.72,{b:.055}),Q(.96,.55,.04,s,0,.75,-1),Q(.96,.35,.04,s,0,.6,1));for(let o of[-1,1])for(let l of[-1,1])r.add(_e(.018,.018,.48,Pn(),o*.42,.27,l*.85,{n:10}),_e(.05,.05,.03,ht("#30343a",.5),o*.42,.05,l*.85,{r:[0,0,Je/2],n:16}));for(let o of[-1,1])r.add(_e(.012,.012,1,Pn(),o*.48,.9,.1,{r:[Je/2,0,0],n:10}));r.position.set(-1.35,0,n+1.25),i.add(r),i.add(_e(.012,.012,1.9,Pn(),-.55,.95,n+.45,{n:10}),Q(.14,.24,.05,ht("#dfeff2",.2,0,{transparent:!0,opacity:.8}),-.55,1.82,n+.45,{b:.03}));let a=vi(320,220,(o,l,c)=>{o.fillStyle="#08161a",o.fillRect(0,0,l,c),o.lineWidth=5;for(let[h,d]of[[60,"#4fe08a"],[120,"#4fc3e0"],[175,"#e0c04f"]]){o.strokeStyle=d,o.beginPath();for(let u=0;u<l*.72;u+=2){let f=u%70/70;o.lineTo(u,h-(f>.4&&f<.46?34:f>.46&&f<.5?-14:f>.65&&f<.78?8:0))}o.stroke(),o.fillStyle=d,o.font="700 38px system-ui",o.fillText({60:"76",120:"98",175:"16"}[h],l*.76,h+10)}});i.add(Q(.46,.34,.1,ht("#dfe4e6",.4),-2.35,1.55,n+.12),qt(new ae(.4,.275),new $e({map:a}),-2.35,1.55,n+.175,{c:!1}));for(let o of[[.34,.1],[.1,.34]])i.add(Q(o[0],o[1],.02,ht("#d0353a",.5),.3,2.05,n+.03));i.add(Q(1,.9,.45,s,.35,.45,n+.28),Q(1.04,.03,.5,Pn(),.35,.915,n+.28)),Yl(i,[0,1,2,3,4].map(o=>[-.02+o*.17,1,n+.26,.08,.14,.08,["#fff","#7fb7c4","#e8b04a","#fff","#d0353a"][o],0]),1),Mr(i,2.71,-2,2.2),i.userData={...i.userData,stand:Se(.15,0,.3),lamp:Se(0,2.4,.8),w:7}},gym(i,t){let e=Ln(i,{...t,w:8,h:3.2,back:-3.4,wall:"#d5d8da",floor:"wood",win:null}),n=e.back,s=ht("#1d1f23",.5,.3),r=qt(new ae(9.8,9).rotateX(-Je/2),ht("#34373c",.9),0,.004,.8,{c:!1});i.add(r),i.add(Q(7.9,.35,.02,ht("#e2572b",.6),0,1.25,n+.012),qt(new ae(4.6,1.5),new ze({color:"#aeb9c0",roughness:.06,metalness:1}),-1.3,2.2,n+.02,{c:!1})),vr(i,"STRONG",2.5,2.35,n+.05,1.7,.42,"#1d1f23","#ffffff");for(let o=0;o<2;o++){i.add(Q(2.5,.05,.42,s,-1.5,.45+o*.42,n+.4,{r:[.2,0,0]}));for(let l=0;l<7;l++){let c=-2.55+l*.35;for(let h of[-1,1])i.add(_e(.07+o*-.012,.07+o*-.012,.09,s,c+h*.08,.55+o*.42,n+.4,{r:[0,0,Je/2],n:6}));i.add(_e(.015,.015,.12,Pn(),c,.55+o*.42,n+.4,{r:[0,0,Je/2],n:8}))}}for(let o of[-1,1])i.add(Q(.06,1.1,.45,s,-1.5+o*1.28,.55,n+.4));let a=new _t;a.add(Q(.75,.16,1.7,ht("#3a3d43",.5),0,.1,0,{b:.04}),Q(.5,.01,1.5,ht("#111",.8),0,.187,.05));for(let o of[-1,1])a.add(Q(.05,1.15,.07,ht("#c4c8cc",.3,.7),o*.36,.7,-.68,{r:[-.12,0,0]}),Q(.05,.05,.6,s,o*.36,1.02,-.42));a.add(Q(.72,.4,.06,s,0,1.28,-.76,{r:[-.35,0,0]}),qt(new ae(.4,.2),new $e({color:"#38b0d8"}),0,1.29,-.725,{r:[-.35,0,0],c:!1})),a.position.set(2.3,0,-1.7),a.rotation.y=Je-.35,i.add(a);for(let[o,l]of[[-3,"#c8372d"],[-3.35,"#2b66b0"]])i.add(qt(new ge(.3,30,20),ht(l,.35),o,.3,-.6+(o+3)*2));Mr(i,3.16,-2.6,2.6),i.userData={...i.userData,stand:Se(0,0,.4),lamp:Se(0,2.6,1),w:8}},library(i,t){let e=Ln(i,{...t,w:7.4,h:3.1,back:-3.3,wall:"#e6dcc8",floor:"wood",win:null}),n=e.back,s=be("plank",1,1,{color:"#9a6b43"}),r=(o,l,c)=>{let h=new _t;h.add(Q(1.7,2.5,.03,s,0,1.25,-.15));for(let d=0;d<7;d++)h.add(Q(1.7,.03,.3,s,0,.03+d*.4,0)),d<6&&Ms(h,-.82,.05+d*.4,0,1.6);for(let d of[-1,1])h.add(Q(.04,2.5,.32,s,d*.85,1.25,0));h.position.set(o,0,l),h.rotation.y=c,i.add(h)};for(let o of[-2.6,-.87,.87,2.6])r(o,n+.2,0);r(-3.5,-1.4,Je/2),r(3.5,-1.4,-Je/2),qn(i,0,.95,1.7,.8,.75,s),yi(i,0,.3,0,s);let a=new _t;Ms(a,-.12,0,0,.26),a.position.set(.55,.75,.95),i.add(a),i.add(_e(.05,.07,.02,ht("#2f5a45",.4,.4),-.62,.76,.9),_e(.01,.01,.3,ht("#c9a24a",.3,.8),-.62,.91,.9),Q(.26,.07,.12,ht("#2f7a55",.3,0,{emissive:"#1f5a3a",emissiveIntensity:.5}),-.62,1.08,.9,{b:.03})),Mr(i,3.06,-2.4,2.4),i.userData={...i.userData,desk:Se(0,.75,.95),seat:Se(0,.48,.28),stand:Se(0,0,.32),lamp:Se(0,2.4,.6),w:7.4}},station(i,t){let e=Ln(i,{...t,w:11,h:3.6,back:-4.4,wall:"#d9dcd8",floor:"tile",win:null}),n=e.back,s=new _t;s.add(Q(9.6,2.3,.8,ht("#c9ced2",.3,.6),0,1.35,0,{b:.12}),Q(9.62,.28,.82,ht("#1f6fb0",.4),0,.75,0,{b:.02}));for(let r=0;r<7;r++){let a=r%3===1;if(s.add(Q(a?.95:.9,a?1.85:.8,.03,ht(a?"#aeb5ba":"#1c2a33",a?.35:.08,.5),-3.9+r*1.3,a?1.2:1.6,.405,{b:.03})),a)for(let o of[-1,1])s.add(Q(.32,.75,.02,ht("#1c2a33",.08,.5),-3.9+r*1.3+o*.22,1.6,.43))}s.position.set(0,-.1,n+.7),i.add(s),i.add(Q(11,.02,.34,ht("#f2c230",.7),0,.012,n+1.6),Q(11,.02,.5,ht("#22252a",.9),0,.008,n+1.2));for(let r of[-3.1,3.1])i.add(Q(.42,3.6,.42,ht("#eceeea",.6),r,1.8,-1.2,{b:.03}));vr(i,"PLATFORM 2",0,2.95,-1.4,2.2,.4,"#1f4f80","#ffffff");for(let r of[-2,2.2]){let a=new _t;a.add(Q(1.5,.05,.42,be("plank",2,1),0,.45,0),Q(1.5,.35,.04,be("plank",2,1),0,.75,-.2));for(let o of[-.6,.6])a.add(Q(.05,.45,.38,Pn(),o,.22,0));a.position.set(r,0,-1.9),i.add(a)}Mr(i,3.56,-3,2.6),i.userData={...i.userData,stand:Se(0,0,.3),lamp:Se(0,3,.6),w:10}},stage(i,t){let e=Ln(i,{...t,w:9,h:3.8,back:-3.4,wall:"#2a2230",floor:"wood",win:null,night:!0}),n=e.back,s=new ae(9,3.8,220,4),r=s.attributes.position;for(let o=0;o<r.count;o++)r.setZ(o,.1*Math.sin(r.getX(o)*9)+.04*Math.sin(r.getX(o)*23));s.computeVertexNormals();let a=Ke("#8c1f2c",6);a.side=Me,i.add(qt(s,a,0,1.9,n+.2));for(let o=0;o<5;o++){let l=-2.8+o*1.4;i.add(_e(.08,.11,.24,ht("#17181b",.5,.4),l,3.4,.6,{r:[.6,0,0]}),qt(new ge(.075,16,10),new $e({color:new Lt(...[[3,2.4,1.4],[2.6,1,2.2],[1.2,2,3],[2.6,1,2.2],[3,2.4,1.4]][o])}),l,3.3,.67,{c:!1}))}for(let o of[-3.1,3.1])i.add(Q(.6,1.1,.5,ht("#17181b",.7),o,.55,-1.6),_e(.2,.2,.03,ht("#3a3c42",.5),o,.4,-1.34,{r:[Je/2,0,0]}),_e(.13,.13,.03,ht("#3a3c42",.5),o,.82,-1.34,{r:[Je/2,0,0]}));i.userData={...i.userData,stand:Se(0,0,.3),lamp:Se(0,3,1.4),w:9}}});function Af(i,t,e){let n=t.bin||Se(0,.9,.68),s=t.gy||0,r=new _t,a=ht("#c8372d",.5),o=t.cloth||/cloth|dress|shirt|shoe|sari|saree/.test(e.obj||"");for(let g=0;g<4;g++){let v=g===3?ht("#a92d25",.5):a,y=-.02-g*.058;for(let x of[-1,1])r.add(Q(.41,.018,.012,v,0,y,x*.132,{b:.004}),Q(.012,.018,.27,v,x*.2,y,0,{b:.004}))}r.add(Q(.36,.01,.23,a,0,-.21,0));for(let g=0;g<9;g++)for(let v of[-1,1])r.add(Q(.01,.19,.008,a,-.18+g*.045,-.11,v*.128,{b:.002}));for(let g=0;g<6;g++)for(let v of[-1,1])r.add(Q(.008,.19,.01,a,v*.193,-.11,-.11+g*.044,{b:.002}));let l=qt(new Dn(.17,.009,8,24,Je),ht("#2a2c30",.4,.5),0,-.01,0);r.add(l),i.add(r);let c=g=>o?Q(.22,.05,.26,Ke(["#b3363a","#3f7f8c","#c99a3c","#5c7a5a"][g%4],2),0,0,0,{b:.02}):qt(new ge(Zl[g%5][1],18,14),ht(Zl[g%5][0],.42),0,0,0),h=[-.2,.05,-.34,.2,-.08],d=5,u=5.2,f=[],m=[];for(let g=0;g<d;g++){let v=c(g);i.add(v),f.push(v);let y=c(g);y.position.set(-.1+g%3*.1,-.13+(g>2?.07:0),g%2?.05:-.05),y.scale.multiplyScalar(o?.8:1),r.add(y),m.push(y)}let _=(g,v,y)=>(g=Math.min(1,Math.max(0,(g-v)/(y-v))),g*g*(3-2*g)),p=n.clone();return{ik(g,v){let y=Math.floor(v/u),x=y%d,w=v%u,S=Se(h[x],n.y+.02,n.z-.04+x%2*.07),M=g.wp[g.ix.head],b=Se(.36,s+.86+.006*Math.sin(v*1.7),.2);g.hand("L",b.clone().add(Se(-.1,.2,.14)),1),g.grip.L=.75;{let G=g.wp[g.ix["hand.L"]],rt=g.wp[g.ix["lowerarm01.L"]];G&&rt&&b.copy(G).lerp(rt,.42).add(Se(0,-.175,0))}r.position.copy(b),r.rotation.set(.02*Math.sin(v*1.9),.55,.03*Math.sin(v*1.3));let I=Se(-.1,s+g.H*.735,.36),C=b.clone().add(Se(-.03,.1,0)),L=S.clone(),B=_(w,.35,1.1),H=_(w,1.4,2.2),D=_(w,3.1,3.9),V=_(w,4.15,4.8);w>1.3&&(L=S.clone().lerp(I,H).lerp(C,D)),L.y+=.07*Math.sin(D*Je),L.z+=.2*Math.sin(Math.min(1,D*1.02)*Je)+.1*D*(1-V),L.x-=.05*D*(1-V);let J=w>0&&w<4.1;if(f.forEach((G,rt)=>{G.visible=rt===x&&J}),w>4&&w<4.1&&(L.y-=(w-4)*.9),f[x].position.copy(L),f[x].rotation.set(H*(1-D)*Math.sin(v*2)*.5,H*(1-D)*Math.sin(v*1.6)*.8,0),m.forEach((G,rt)=>G.visible=y>=d?!0:rt<y||rt===x&&w>=4.1),g.hand("R",L.clone().add(Se(-.055,.045,-.07)),B*(1-V),g.wp[g.ix["uparm.R"]].clone().add(Se(-.6,-.35,.1+.55*D))),g.grip.R=.3+.5*_(w,1.05,1.3)*(1-_(w,3.95,4.15)),J&&w>1.25){let G=g.hold("R",Se());o?G.add(Se(0,-.01,.09)):G.add(Se(0,.004,.012)),f[x].position.lerp(G,_(w,1.25,1.45)*(1-_(w,3.9,4.1)))}p=w<1.2||w>4.2?S.clone():L.clone()},look:()=>p}}var Jl=class{constructor(){this.rules={A:["[A] =aa"," [ARE] =aa RR"," [AR]O=aa RR","[AR]#=E RR"," ^[AS]#=E SS","[A]WA=aa","[AW]=aa"," :[ANY]=E nn I","[A]^+#=E","#:[ALLY]=aa nn I"," [AL]#=aa nn","[AGAIN]=aa kk E nn","#:[AG]E=I kk","[A]^+:#=aa",":[A]^+ =E","[A]^%=E"," [ARR]=aa RR","[ARR]=aa RR"," :[AR] =aa RR","[AR] =E","[AR]=aa RR","[AIR]=E RR","[AI]=E","[AY]=E","[AU]=aa","#:[AL] =aa nn","#:[ALS] =aa nn SS","[ALK]=aa kk","[AL]^=aa nn"," :[ABLE]=E PP aa nn","[ABLE]=aa PP aa nn","[ANG]+=E nn kk","[A]=aa"],B:[" [BE]^#=PP I","[BEING]=PP I I nn"," [BOTH] =PP O TH"," [BUS]#=PP I SS","[BUIL]=PP I nn","[B]=PP"],C:[" [CH]^=kk","^E[CH]=kk","[CH]=CH"," S[CI]#=SS aa","[CI]A=SS","[CI]O=SS","[CI]EN=SS","[C]+=SS","[CK]=kk","[COM]%=kk aa PP","[C]=kk"],D:["#:[DED] =DD I DD",".E[D] =DD","#^:E[D] =DD"," [DE]^#=DD I"," [DO] =DD U"," [DOES]=DD aa SS"," [DOING]=DD U I nn"," [DOW]=DD aa","[DU]A=kk U","[D]=DD"],E:["#:[E] =","'^:[E] ="," :[E] =I","#[ED] =DD","#:[E]D =","[EV]ER=E FF","[E]^%=I","[ERI]#=I RR I","[ERI]=E RR I","#:[ER]#=E","[ER]#=E RR","[ER]=E"," [EVEN]=I FF E nn","#:[E]W=","@[EW]=U","[EW]=I U","[E]O=I","#:&[ES] =I SS","#:[E]S =","#:[ELY] =nn I","#:[EMENT]=PP E nn DD","[EFUL]=FF U nn","[EE]=I","[EARN]=E nn"," [EAR]^=E","[EAD]=E DD","#:[EA] =I aa","[EA]SU=E","[EA]=I","[EIGH]=E","[EI]=I"," [EYE]=aa","[EY]=I","[EU]=I U","[E]=E"],F:["[FUL]=FF U nn","[F]=FF"],G:["[GIV]=kk I FF"," [G]I^=kk","[GE]T=kk E","SU[GGES]=kk kk E SS","[GG]=kk"," B#[G]=kk","[G]+=kk","[GREAT]=kk RR E DD","#[GH]=","[G]=kk"],H:[" [HAV]=I aa FF"," [HERE]=I I RR"," [HOUR]=aa EE","[HOW]=I aa","[H]#=I","[H]="],I:[" [IN]=I nn"," [I] =aa","[IN]D=aa nn","[IER]=I E","#:R[IED] =I DD","[IED] =aa DD","[IEN]=I E nn","[IE]T=aa E"," :[I]%=aa","[I]%=I","[IE]=I","[I]^+:#=I","[IR]#=aa RR","[IZ]%=aa SS","[IS]%=aa SS","[I]D%=aa","+^[I]^+=I","[I]T%=aa","#^:[I]^+=I","[I]^+=aa","[IR]=E","[IGH]=aa","[ILD]=aa nn DD","[IGN] =aa nn","[IGN]^=aa nn","[IGN]%=aa nn","[IQUE]=I kk","[I]=I"],J:["[J]=kk"],K:[" [K]N=","[K]=kk"],L:["[LO]C#=nn O","L[L]=","#^:[L]%=aa nn","[LEAD]=nn I DD","[L]=nn"],M:["[MOV]=PP U FF","[M]=PP"],N:["E[NG]+=nn kk","[NG]R=nn kk","[NG]#=nn kk","[NGL]%=nn kk aa nn","[NG]=nn","[NK]=nn kk"," [NOW] =nn aa","[N]=nn"],O:["[OF] =aa FF","[OROUGH]=E O","#:[OR] =E","#:[ORS] =E SS","[OR]=aa RR"," [ONE]=FF aa nn","[OW]=O"," [OVER]=O FF E","[OV]=aa FF","[O]^%=O","[O]^EN=O","[O]^I#=O","[OL]D=O nn","[OUGHT]=aa DD","[OUGH]=aa FF"," [OU]=aa","H[OU]S#=aa","[OUS]=aa SS","[OUR]=aa RR","[OULD]=U DD","^[OU]^L=aa","[OUP]=U OO","[OU]=aa","[OY]=O","[OING]=O I nn","[OI]=O","[OOR]=aa RR","[OOK]=U kk","[OOD]=U DD","[OO]=U","[O]E=O","[O] =O","[OA]=O"," [ONLY]=O nn nn I"," [ONCE]=FF aa nn SS","[ON'T]=O nn DD","C[O]N=aa","[O]NG=aa"," ^:[O]N=aa","I[ON]=aa nn","#:[ON] =aa nn","#^[ON]=aa nn","[O]ST =O","[OF]^=aa FF","[OTHER]=aa TH E","[OSS] =aa SS","#^:[OM]=aa PP","[O]=aa"],P:["[PH]=FF","[PEOP]=PP I PP","[POW]=PP aa","[PUT] =PP U DD","[P]=PP"],Q:["[QUAR]=kk FF aa RR","[QU]=kk FF","[Q]=kk"],R:[" [RE]^#=RR I","[R]=RR"],S:["[SH]=SS","#[SION]=SS aa nn","[SOME]=SS aa PP","#[SUR]#=SS E","[SUR]#=SS E","#[SU]#=SS U","#[SSU]#=SS U","#[SED] =SS DD","#[S]#=SS","[SAID]=SS E DD","^[SION]=SS aa nn","[S]S=",".[S] =SS","#:.E[S] =SS","#^:##[S] =SS","#^:#[S] =SS","U[S] =SS"," :#[S] =SS"," [SCH]=SS kk","[S]C+=","#[SM]=SS PP","#[SN]'=SS aa nn","[S]=SS"],T:[" [THE] =TH aa","[TO] =DD U","[THAT] =TH aa DD"," [THIS] =TH I SS"," [THEY]=TH E"," [THERE]=TH E RR","[THER]=TH E","[THEIR]=TH E RR"," [THAN] =TH aa nn"," [THEM] =TH E PP","[THESE] =TH I SS"," [THEN]=TH E nn","[THROUGH]=TH RR U","[THOSE]=TH O SS","[THOUGH] =TH O"," [THUS]=TH aa SS","[TH]=TH","#:[TED] =DD I DD","S[TI]#N=CH","[TI]O=SS","[TI]A=SS","[TIEN]=SS aa nn","[TUR]#=CH E","[TU]A=CH U"," [TWO]=DD U","[T]=DD"],U:[" [UN]I=I U nn"," [UN]=aa nn"," [UPON]=aa PP aa nn","@[UR]#=U RR","[UR]#=I U RR","[UR]=E","[U]^ =aa","[U]^^=aa","[UY]=aa"," G[U]#=","G[U]%=","G[U]#=FF","#N[U]=I U","@[U]=I","[U]=I U"],V:["[VIEW]=FF I U","[V]=FF"],W:[" [WERE]=FF E","[WA]S=FF aa","[WA]T=FF aa","[WHERE]=FF E RR","[WHAT]=FF aa DD","[WHOL]=I O nn","[WHO]=I U","[WH]=FF","[WAR]=FF aa RR","[WOR]^=FF E","[WR]=RR","[W]=FF"],X:[" [X]=SS","[X]=kk SS"],Y:["[YOUNG]=I aa nn"," [YOU]=I U"," [YES]=I E SS"," [Y]=I","#^:[Y] =I","#^:[Y]I=I"," :[Y] =aa"," :[Y]#=aa"," :[Y]^+:#=I"," :[Y]^#=I","[Y]=I"],Z:["[Z]=SS"]};let t={"#":"[AEIOUY]+",".":"[BDVGJLMNRWZ]","%":"(?:ER|E|ES|ED|ING|ELY)","&":"(?:[SCGZXJ]|CH|SH)","@":"(?:[TSRDLZNJ]|TH|CH|SH)","^":"[BCDFGHJKLMNPQRSTVWXZ]","+":"[EIY]",":":"[BCDFGHJKLMNPQRSTVWXZ]*"," ":"\\b"};Object.keys(this.rules).forEach(e=>{this.rules[e]=this.rules[e].map(n=>{let s=n.indexOf("["),r=n.indexOf("]"),a=n.indexOf("="),o=n.substring(0,s),l=n.substring(s+1,r),c=n.substring(r+1,a),h=n.substring(a+1),d={regex:"",move:0,visemes:[]},u="";u+=[...o].map(m=>t[m]||m).join("");let f=[...l];return f[0]=f[0].toLowerCase(),u+=f.join(""),d.move=f.length,u+=[...c].map(m=>t[m]||m).join(""),d.regex=new RegExp(u),h.length&&h.split(" ").forEach(m=>{d.visemes.push(m)}),d})}),this.visemeDurations={aa:.95,E:.9,I:.92,O:.96,U:.95,PP:1.08,SS:1.23,TH:1,DD:1.05,FF:1,kk:1.21,nn:.88,RR:.88,DD:1.05,sil:1},this.specialDurations={" ":1,",":3,"-":.5,"'":.5},this.digits=["oh","one","two","three","four","five","six","seven","eight","nine"],this.ones=["","one","two","three","four","five","six","seven","eight","nine"],this.tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"],this.teens=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],this.decades={20:"twenties",30:"thirties",40:"forties",50:"fifties",60:"sixties",70:"seventies",80:"eighties",90:"nineties"},this.ordinals={1:"first",2:"second",3:"third",4:"fourth",5:"fifth",6:"sixth",7:"seventh",8:"eighth",9:"ninth",10:"tenth",11:"eleventh",12:"twelfth",13:"thirteenth",14:"fourteenth",15:"fifteenth",16:"sixteenth",17:"seventeeth",18:"eighteenth",19:"nineteenth",20:"twentieth",30:"thirtieth",40:"fortieth",50:"fiftieth",60:"sixtieth",70:"seventieth",80:"eightieth",90:"ninetieth"},this.symbols={"%":"percent","\u20AC":"euros","&":"and","+":"plus",$:"dollars"},this.symbolsReg=/[%€&\+\$]/g}convert_digit_by_digit(t){t=String(t).split("");let e="";for(let n=0;n<t.length;n++)e+=this.digits[t[n]]+" ";return e=e.substring(0,e.length-1),e}convert_sets_of_two(t){let e=String(t).substring(0,2),n=String(t).substring(2,4),s=this.convert_tens(e);return s+=" "+this.convert_tens(n),s}convert_millions(t){return t>=1e6?this.convert_millions(Math.floor(t/1e6))+" million "+this.convert_thousands(t%1e6):this.convert_thousands(t)}convert_thousands(t){return t>=1e3?this.convert_hundreds(Math.floor(t/1e3))+" thousand "+this.convert_hundreds(t%1e3):this.convert_hundreds(t)}convert_hundreds(t){return t>99?this.ones[Math.floor(t/100)]+" hundred "+this.convert_tens(t%100):this.convert_tens(t)}convert_tens(t){return t<10?(Number(t)!=0&&t.toString().startsWith("0")?"oh ":"")+this.ones[Number(t)]:t>=10&&t<20?this.teens[t-10]:(this.tens[Math.floor(t/10)]+" "+this.ones[t%10]).trim()}convertNumberToWords(t,e=!1){let n=parseFloat(t);if(t=="0")return"zero";if(t<0)return" minus "+this.convertNumberToWords(Math.abs(t).toString(),e).trim();if(n&&!Number.isInteger(n)){let s=n.toString().split(".");return this.convertNumberToWords(s[0],e).trim()+" point "+this.convert_digit_by_digit(s[1]).trim()}else return t.toString().startsWith("0")?this.convert_digit_by_digit(t).trim():!e&&(t<1e3&&t>99&&t%100!==0||t>1e4&&t<1e6)?this.convert_digit_by_digit(t).trim():!e&&(t>1e3&&t<2e3||t>2009&&t<3e3)?t%100!=0?this.convert_sets_of_two(t).trim():this.convert_tens(t.toString().substring(0,2)).trim()+" hundred":this.convert_millions(t).trim()}convertDecade(t){let e=parseInt(t),n=!isNaN(e)&&t.length===2,s=!isNaN(e)&&t.length>2&&e>0&&e<=3e3,r=s&&e%1e3===0?Math.floor(e/1e3):null,a=s&&!r?Math.floor(e/100):null,o=n||s?Math.floor(e%100/10)*10:null,l=[];return r?l.push(this.convertNumberToWords(r).trim(),"thousands"):(a&&l.push(this.convertNumberToWords(a).trim()),o?l.push(this.decades[o]||this.convertNumberToWords(o).trim()+"s"):a?l.push("hundreds"):l.push(t)),l.join(" ")}convertOrdinal(t){if(this.ordinals.hasOwnProperty(t))return this.ordinals[t];let e=Math.floor(t/100),n=Math.floor(t%100/10)*10,s=t%10,r=[];return e&&(r.push(this.convertNumberToWords(e).trim()),n||s?r.push("hundred"):r.push("hundredth")),n&&(s?r.push(this.convertNumberToWords(n).trim()):r.push(this.ordinals[n])),s&&r.push(this.ordinals[s]),r.join(" ")}preProcessText(t){let e=t.replace('/[#_*":;]/g',"");return e=e.replace(this.symbolsReg,n=>" "+this.symbols[n]+" "),/\d/.test(e)&&(e=e.replace(/\b(\d{2,4})[''']?\s?[sS](?=\s|[.,!?;:]|$)/g,(n,s)=>{let r=this.convertDecade(s);return r===s?n:r}),e=e.replace(/\b(\d+)\s*(st|nd|rd|th)(?=\s|[.,!?;:]|$)/gi,(n,s)=>this.convertOrdinal(Number(s))),e=e.replace(/\b(\w*?)(\d+)([A-Za-z]+)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s}${o} ${a}`}).replace(/\b([A-Za-z]+)(\d+)(\w*?)\b/g,(n,s,r,a)=>{let o=this.convertNumberToWords(r);return`${s} ${o}${a}`}),e=e.replace(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g,(n,s)=>{let r=n,a=!1;return/,/.test(r)&&(r=r.replace(/,/g,""),a=!0),s&&(a=!0),this.convertNumberToWords(r,a)})),e=e.replace(/(\D)\1\1+/g,"$1$1").replaceAll("  "," ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC").trim(),e}wordsToVisemes(t){let e={words:t.toUpperCase(),visemes:[],times:[],durations:[],i:0},n=0,s=[...e.words];for(;e.i<s.length;){let r=s[e.i],a=this.rules[r];if(a)for(let o=0;o<a.length;o++){let l=a[o];if((e.words.substring(0,e.i)+r.toLowerCase()+e.words.substring(e.i+1)).match(l.regex)){l.visemes.forEach(d=>{if(e.visemes.length&&e.visemes[e.visemes.length-1]===d){let u=.7*(this.visemeDurations[d]||1);e.durations[e.durations.length-1]+=u,n+=u}else{let u=this.visemeDurations[d]||1;e.visemes.push(d),e.times.push(n),e.durations.push(u),n+=u}}),e.i+=l.move;break}}else e.i++,n+=this.specialDurations[r]||0}return e}};var jl=["Hips","LowerBack","Spine","Spine1","Neck","Neck1","Head",...["L","R"].flatMap(i=>["Shoulder","Arm","ForeArm","Hand","UpLeg","Leg","Foot","ToeBase"].map(t=>i+t))],Fn=Object.fromEntries(jl.map((i,t)=>[i,t])),bn=()=>new en,Ye=(i=0,t=0,e=0)=>new N(i,t,e),fx=i=>{let t=i.endsWith(".L")?"L":i.endsWith(".R")?"R":"",e=t?i.slice(0,-2):i;return{root:"Hips",spine05:"LowerBack",spine04:"LowerBack",spine03:"Spine",spine02:"Spine1",spine01:"Spine1",neck01:"Neck",neck02:"Neck1",head:"Head",clav:t+"Shoulder",uparm:t+"Arm",lowerarm01:t+"ForeArm",lowerarm02:t+"ForeArm",hand:t+"Hand",thigh:t+"UpLeg",shin:t+"Leg",foot:t+"Foot",toe:t+"ToeBase"}[e]},$l=class{constructor(t,e,n){this.n=t,this.q=e,this.p=n,this.len=(t-1)/30}at(t,e,n){let s=n?(t%this.len+this.len)%this.len*30:Math.min(Math.max(t,0),this.len)*30,r=Math.min(this.n-2,Math.floor(s)),a=s-r,o=jl.length,l=this.q;for(let h=0;h<o;h++){let d=(r*o+h)*4,u=d+o*4,f=l[d]*l[u]+l[d+1]*l[u+1]+l[d+2]*l[u+2]+l[d+3]*l[u+3],m=f<0?-1:1,_=l[d]+(m*l[u]-l[d])*a,p=l[d+1]+(m*l[u+1]-l[d+1])*a,g=l[d+2]+(m*l[u+2]-l[d+2])*a,v=l[d+3]+(m*l[u+3]-l[d+3])*a,y=1/Math.hypot(_,p,g,v);e.q[h].set(_*y,p*y,g*y,v*y)}let c=r*3;return e.p.set(this.p[c]+(this.p[c+3]-this.p[c])*a,this.p[c+1]+(this.p[c+4]-this.p[c+1])*a,this.p[c+2]+(this.p[c+5]-this.p[c+2])*a),e}},Sr=()=>({q:jl.map(bn),p:Ye(0,1,0)}),Ql=(i,t,e,n=i)=>{for(let s=0;s<jl.length;s++)n.q[s].copy(i.q[s]).slerp(t.q[s],e);return n.p.copy(i.p).lerp(t.p,e),n},Vh=i=>new Lt(i),Kl=class{constructor(t,e,n,s={}){let r=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,r))),o=4+r;this.h=a,this.rig=e,this.J=a.J.map(c=>Ye(...c)),this.B=e.bones,this.ix=Object.fromEntries(e.bones.map((c,h)=>[c,h])),this.par=e.par,this.H=a.H,this.hip=this.J[this.ix["thigh.L"]].y,this.bones=this.B.map((c,h)=>{let d=new tr;return d.matrixAutoUpdate=!1,d.matrixWorldAutoUpdate=!1,d.name=c,d}),this.sk=new ia(this.bones,this.J.map(c=>new ne().makeTranslation(-c.x,-c.y,-c.z))),this.map=this.B.map(c=>{let h=fx(c);return h==null?-1:Fn[h]}),this.C=this.B.map((c,h)=>{let d=c.endsWith(".L")?1:-1,u=c.slice(0,-2),f=(g,v)=>this.J[this.ix[v]].clone().sub(this.J[this.ix[g]]).normalize(),m=c.slice(-2),_=null,p=null;return u==="uparm"?(_=f(c,"lowerarm01"+m),p=Ye(d,0,0)):/^(lowerarm|hand)/.test(u)?(_=f("lowerarm01"+m,"hand"+m),p=Ye(d,0,0)):u==="thigh"?(_=f(c,"shin"+m),p=Ye(0,-1,0)):u==="shin"&&(_=f(c,"foot"+m),p=Ye(0,-1,0)),_?bn().setFromUnitVectors(_,p):bn()}),this.wr=this.B.map(bn),this.wp=this.B.map(()=>Ye()),this.group=new _t,this.m={},this.mats={};let l=e.morph;for(let c of a.parts){let h=new He,d=c.nv,u=new Uint16Array(t,o+c.p,d*3),f=new Float32Array(d*3);for(let x=0;x<d*3;x++)f[x]=c.lo[x%3]+u[x]/65535*c.ex;h.setAttribute("position",new Ze(f,3));let m=new Int8Array(t,o+c.n,d*4),_=new Int8Array(d*3);for(let x=0;x<d;x++)_[x*3]=m[x*4],_[x*3+1]=m[x*4+1],_[x*3+2]=m[x*4+2];h.setAttribute("normal",new Ze(_,3,!0));let p=new Int16Array(t,o+c.uv,d*2),g=new Float32Array(d*2);for(let x=0;x<d*2;x++)g[x]=p[x]/16384;h.setAttribute("uv",new Ze(g,2)),h.setIndex(new Ze(new Uint16Array(t,o+c.i,c.ni),1)),h.setAttribute("skinIndex",new Ze(new Uint8Array(t,o+c.bi,d*4),4)),h.setAttribute("skinWeight",new Ze(new Uint8Array(t,o+c.bw,d*4),4,!0)),c.m.some(Boolean)&&(h.morphTargetsRelative=!0,h.morphAttributes.position=c.m.map(x=>{let w=new Float32Array(d*3);if(x){let S=new Uint16Array(t,o+x[1],x[0]),M=new Int16Array(t,o+x[2],x[0]*3);for(let b=0;b<x[0];b++)for(let I=0;I<3;I++)w[S[b]*3+I]=M[b*3+I]/32767*.04}return new Ze(w,3)}));let v=this.mat(c,n,s),y=new na(h,v);y.bindMode="detached",y.bind(this.sk,new ne),y.frustumCulled=!1,y.castShadow=!/eye|teeth|lash/.test(c.mat.k),y.receiveShadow=!0,y.name=c.name,c.mat.k==="hair"&&(y.renderOrder=2),c.mat.k==="lash"&&(y.renderOrder=3),this.group.add(y),(this.meshes??=[]).push(y)}this.sway={value:Ye()},this.face=new Float32Array(l.length),this.fi=Object.fromEntries(l.map((c,h)=>[c,h])),this.grip={L:.25,R:.25},this.gy=null,this.sv=Ye(),this.sp=Ye()}mat(t,e,n){let s=t.mat.k,r=e(t.mat.map,!0),a=t.mat.nrm&&e(t.mat.nrm,!1),o;s==="skin"?o=new oi({map:r,roughness:.52,sheen:n.dark?.06:.3,sheenRoughness:.5,sheenColor:Vh("#ff8a66"),specularIntensity:.55}):s==="eye"?o=new oi({map:r,roughness:.08,clearcoat:1,clearcoatRoughness:.03,transparent:!0,alphaTest:.05}):s==="hair"?o=new oi({map:r,roughness:.46,sheen:.5,sheenColor:Vh("#8a6a50"),side:Me,alphaTest:.32,alphaToCoverage:!0}):s==="lash"?o=new ze({map:r,roughness:.8,transparent:!0,depthWrite:!1,side:Me,polygonOffset:!0,polygonOffsetFactor:-1}):s==="teeth"?o=new ze({map:r,roughness:.25}):o=new ze({map:r,normalMap:a||null,normalScale:new ot(1.1,1.1),roughness:s==="shoe"?.55:.86,side:Me,alphaTest:t.mat.a?.4:0});let l=s==="hair"?n.hair:s==="skin"?n.skin:s==="cloth"?n.cloth:null;return this.mats[s]=o,o.onBeforeCompile=c=>{if(c.uniforms.uSway=this.sway,(s==="hair"||s==="cloth")&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uSway;`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
{float d=${s==="hair"?`smoothstep(${(this.J[this.ix.head].y+.1).toFixed(3)},${(this.J[this.ix.head].y-.25).toFixed(3)},position.y)`:`smoothstep(${(this.hip*1.02).toFixed(3)},${(this.hip*.5).toFixed(3)},position.y)*.35`};transformed+=uSway*d*(.8+.4*sin(position.x*40.+position.z*30.));}`)),l){let h=Vh(l);c.uniforms.uTint={value:h},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint;`).replace("#include <map_fragment>",s==="skin"?`#include <map_fragment>
diffuseColor.rgb*=uTint;float lu=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lu)*vec3(2.5,1.62,1.12),smoothstep(.22,.05,lu)*.85);`:s==="hair"?`#include <map_fragment>
diffuseColor.rgb=uTint*(.35+1.5*dot(diffuseColor.rgb,vec3(.33)));`:`#include <map_fragment>
{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));float s=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));if(vMapUv.y>-9.)diffuseColor.rgb=mix(diffuseColor.rgb,uTint*(.25+1.6*l),clamp(s*5.+.2,0.,1.)*TOPM);}`.replace("TOPM","max(step(uHip,vRest),max(step(.59,vMapUv.y),step(.755,vMapUv.x)))"))}s==="cloth"&&l&&(c.uniforms.uHip={value:n.dress?0:this.hip*1.12},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying float vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position.y;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float vRest;uniform float uHip;`)),s==="skin"&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`{/* light that travels a little way under the skin */float nl=dot(normal,normalize(vViewPosition));outgoingLight+=diffuseColor.rgb*vec3(.10,.028,.018)*(1.-nl)*(reflectedLight.directDiffuse.r+.25)*smoothstep(.02,.3,diffuseColor.g);}
#include <opaque_fragment>`))},o.customProgramCacheKey=()=>s+(l?1:0)+(n.dress?1:0)+this.hip.toFixed(2),o}pose(t,e,n,s={}){let r=this._r??=bn(),a=this.wr,o=this.wp,l=this.ix,c=t.p;r.setFromAxisAngle(Ye(0,1,0),n);let h=this._t??=Ye(),d=this.J[l["thigh.L"]].y*1.02;for(let u=0;u<this.B.length;u++){let f=this.map[u],m=this.B[u],_=this.par[u];if(f>=0)a[u].copy(t.q[f]),m==="spine04"&&a[u].slerp(t.q[Fn.Spine],.5),m==="spine02"&&a[u].copy(t.q[Fn.Spine]).slerp(t.q[Fn.Spine1],.6),(m==="lowerarm02.L"||m==="lowerarm02.R")&&this.twist(u,t,m.slice(-1)),a[u].premultiply(r).multiply(this.C[u]);else if(m.startsWith("finger")){let p=m.slice(-1),g=+m[6],v=+m[8],y=s.grip?.[p]??this.grip[p],x=g===1?v===1?y*.5:y*.7:y*(v===1?1.15:v===2?1.45:1)+(g-2)*.05*(1-y),w=g===1?Ye(.35,p==="L"?-.9:.9,p==="L"?.3:-.3):Ye(0,0,p==="L"?-1:1),S=this.fax??={};S[p]??=this.palm(p);let M=g===1?S[p].th:S[p].ax;a[u].copy(a[_]).multiply(bn().setFromAxisAngle(M,x))}else a[u].copy(a[_]);_<0?(h.set(c.x*this.hip*(s.stay?0:1),c.y*this.hip,c.z*this.hip*(s.stay?0:1)).applyQuaternion(r),o[u].copy(e).add(h),o[u].y+=(this.J[u].y-this.J[l["thigh.L"]].y)*1):o[u].copy(this.J[u]).sub(this.J[_]).applyQuaternion(a[_]).add(o[_])}return this}palm(t){let e=d=>this.J[this.ix[d+"."+t]],n=e("finger2-1").clone().sub(e("hand")),s=e("finger5-1").clone().sub(e("finger2-1")).normalize(),r=e("finger3-2").clone().sub(e("finger3-1")).normalize();s.addScaledVector(r,-s.dot(r)).normalize();let a=t==="L"?1:-1,o=s.clone().multiplyScalar(1),l=r.clone().cross(s),c=l.y<0,h=e("finger1-2").clone().sub(e("finger1-1")).normalize();return{ax:o.multiplyScalar(c===(t==="L")?1:-1).multiplyScalar(1),th:r.clone().multiplyScalar(t==="L"?-1:1),f:r,n:l}}fingers(){for(let t=0;t<this.B.length;t++){let e=this.B[t];if(!e.startsWith("finger"))continue;let n=this.par[t],s=e.slice(-1),r=+e[6],a=+e[8],o=this.grip[s],l=r===1?a===1?o*.5:o*.7:o*(a===1?1.15:a===2?1.45:1)+(r-2)*.05*(1-o),c=(this.fax??={})[s]??=this.palm(s);this.wr[t].copy(this.wr[n]).multiply(bn().setFromAxisAngle(r===1?c.th:c.ax,l)),this.wp[t].copy(this.J[t]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}twist(t,e,n){let s=e.q[Fn[n+"ForeArm"]],r=e.q[Fn[n+"Hand"]],a=this._d??=bn();a.copy(s).invert().multiply(r);let o=a.x,l=a.w,c=Math.hypot(o,l)||1;a.set(o/c,0,0,l/c);let h=bn();h.slerp(a,.6),this.wr[t].copy(s).multiply(h)}re(t){for(let e=t+1;e<this.B.length;e++){let n=this.par[e],s=n;for(;s>t;)s=this.par[s];s===t&&this.wp[e].copy(this.J[e]).sub(this.J[n]).applyQuaternion(this.wr[n]).add(this.wp[n])}}turn(t,e){for(let n=t;n<this.B.length;n++){let s=n;for(;s>t;)s=this.par[s];s===t&&this.wr[n].premultiply(e)}this.re(t)}ik(t,e,n,s,r=1,a=null){let o=this.ix[t],l=this.ix[e],c=this.ix[n],h=this.wp[o],d=this.wp[l],u=this.wp[c],f=u.clone().lerp(s,r),m=d.distanceTo(h),_=u.distanceTo(d),p=f.clone().sub(h),g=p.length(),v=(m+_)*.995;g>v&&(p.multiplyScalar(v/g),g=v,f.copy(h).add(p));let y=u.clone().sub(h),x=bn().setFromUnitVectors(y.clone().normalize(),p.clone().normalize());this.turn(o,x);let w=p.clone().normalize(),S=a?a.clone().sub(h):this.wp[l].clone().sub(h);S.addScaledVector(w,-S.dot(w)),S.lengthSq()<1e-8&&S.set(0,-1,0).addScaledVector(w,w.y),S.normalize();let M=(m*m-_*_+g*g)/(2*g),b=Math.sqrt(Math.max(0,m*m-M*M)),I=h.clone().addScaledVector(w,M).addScaledVector(S,b);this.turn(o,bn().setFromUnitVectors(this.wp[l].clone().sub(h).normalize(),I.sub(h).normalize())),this.turn(l,bn().setFromUnitVectors(this.wp[c].clone().sub(this.wp[l]).normalize(),f.sub(this.wp[l]).normalize()))}hand(t,e,n=1,s){this.ik("uparm."+t,"lowerarm01."+t,"hand."+t,e,n,s)}grab(t,e,n=1,s){let r=Ye(),a=this.ix["hand."+t];for(let o=0;o<3&&(this.hold(t,r),this.hand(t,this.wp[a].clone().add(e).sub(r),o?1:n,s),!(n<1));o++);}hold(t,e=Ye()){let n=this.wp[this.ix["finger3-1."+t]],s=this.wp[this.ix["hand."+t]],r=(this.fax??={})[t]??=this.palm(t);return e.copy(s).lerp(n,.82).add(r.n.clone().multiplyScalar(t==="L"?-.022:.022).multiplyScalar((r.n.y<0==(t==="L"),1)).applyQuaternion(this.wr[this.ix["hand."+t]]))}feet(t=0,e=1/30,n){let s=this.J,r=a=>{let o=this.ix["foot."+a],l=this.ix["toe."+a],c=Ye(s[o].x,0,s[o].z-.05).sub(s[o]).applyQuaternion(this.wr[o]).add(this.wp[o]).y,h=Ye(s[l].x,0,s[l].z+.06).sub(s[l]).applyQuaternion(this.wr[l]).add(this.wp[l]).y;return Math.min(c,h)};return Math.min(r("L"),r("R"))-t}lift(t){for(let e of this.wp)e.y+=t}commit(t){this.fingers();let e=this._m??=new ne,n=Ye(1,1,1);for(let r=0;r<this.B.length;r++)this.bones[r].matrixWorld.compose(this.wp[r],this.wr[r],n);let s=this.wp[this.ix.head];if(t>0&&this.hp){let r=s.clone().sub(this.hp).divideScalar(t);r.y*=.4;let a=r.multiplyScalar(-.035).clampLength(0,.07).add(this.wind||Ye());this.sv.add(a.sub(this.sway.value).multiplyScalar(Math.min(1,t*60)*.09)).multiplyScalar(Math.pow(.86,t*30)),this.sway.value.add(this.sv.clone().multiplyScalar(Math.min(1,t*30)))}(this.hp??=Ye()).copy(s);for(let r of this.meshes)if(r.morphTargetInfluences)for(let a=0;a<this.face.length;a++)r.morphTargetInfluences[a]=this.face[a]}look(t,e=.7){let n=this.ix.head,s=this.wp[n],r=Ye(0,0,1).applyQuaternion(this.wr[n]),a=t.clone().sub(s).normalize(),o=bn().setFromUnitVectors(r,a),l=2*Math.acos(Math.min(1,Math.abs(o.w))),c=Math.min(1,.8/Math.max(l,.001));this.turn(n,bn().slerp(o,e*c));for(let h of["eye.L","eye.R"]){let d=this.ix[h],u=Ye(0,0,1).applyQuaternion(this.wr[d]),f=t.clone().sub(this.wp[d]).normalize(),m=bn().setFromUnitVectors(u,f),_=2*Math.acos(Math.min(1,Math.abs(m.w)));this.turn(d,bn().slerp(m,Math.min(1,.42/Math.max(_,.001))))}}};var A=(i=0,t=0,e=0)=>new N(i,t,e),De=(i,t,e,n)=>new en().setFromAxisAngle(A(i,t,e),n),Et=Math.PI,Yn=(i,t=0,e=1)=>i<t?t:i>e?e:i,pt=(i,t=0,e=1)=>(i=Yn((i-t)/(e-t)),i*i*(3-2*i)),Fe=(i,t,e)=>i+(t-i)*e,Dt=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},{M:zt,box:jt,cyl:oe,lathe:Ts,mt:lt,surf:Ie,steel:wn,glass:Zh,text:Tr}=zh,gn,kf,Jh,Ki={};var Fa,px="";var $h=class{constructor(){let t="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",e=new He;e.setAttribute("position",new Ze(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new tn(e),this.m.frustumCulled=!1,this.s=new ls,this.s.add(this.m),this.c=new ps(-1,1,1,-1,0,1);let n=(r,a)=>new In({uniforms:a,vertexShader:t,fragmentShader:"varying vec2 u;"+r,depthTest:!1,depthWrite:!1}),s=r=>({value:r});this.ao=n("uniform sampler2D d;uniform vec2 px,nf;uniform float asp,tf;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}vec3 Pp(vec2 p){float z=Z(p);return vec3((p*2.-1.)*vec2(asp,1.)*tf*z,-z);}void main(){vec3 p=Pp(u);if(-p.z>nf.y*.5){gl_FragColor=vec4(1.);return;}vec3 r=Pp(u+vec2(px.x,0.))-p,l=p-Pp(u-vec2(px.x,0.)),t=Pp(u+vec2(0.,px.y))-p,b=p-Pp(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283,o=0.;for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float an=a+float(i)*2.39996;float R=(i<7?.09:.38)*sqrt(f);vec2 q=u+vec2(cos(an),sin(an)*asp)*R/(tf*asp*2.*-p.z);vec3 w=Pp(q)-p;float L=length(w);o+=max(0.,dot(n,w/(L+1e-4))-.12)*smoothstep(.55,.0,L);}float k=clamp(1.-o/14.*1.7,0.,1.);gl_FragColor=vec4(k,-p.z*.02,0.,1.);}",{d:s(null),px:s(new ot),nf:s(new ot),asp:s(1),tf:s(1)}),this.bl=n("uniform sampler2D m;uniform vec2 px;void main(){vec4 c=texture2D(m,u);float s=0.,w=0.;for(int i=-3;i<4;i++){vec4 q=texture2D(m,u+px*float(i));float k=exp(-float(i*i)*.16)*step(abs(q.y-c.y),.012+c.y*.05);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/max(w,1e-3),c.y,0.,1.);}",{m:s(null),px:s(new ot)}),this.dn=n("uniform sampler2D m;uniform vec2 px;uniform float th;void main(){vec3 c=(texture2D(m,u+px*vec2(-1,-1)).rgb+texture2D(m,u+px*vec2(1,-1)).rgb+texture2D(m,u+px*vec2(-1,1)).rgb+texture2D(m,u+px*vec2(1,1)).rgb)*.25;c=min(c,vec3(8.));float l=max(c.r,max(c.g,c.b));if(th>0.)c*=max(0.,l-th)/max(l,1e-3);gl_FragColor=vec4(c,1.);}",{m:s(null),px:s(new ot),th:s(0)}),this.up=n("uniform sampler2D m,b;uniform vec2 px;void main(){vec3 c=texture2D(m,u).rgb*2.;for(int i=0;i<4;i++){float s=i<2?1.:-1.;c+=texture2D(m,u+px*((i&1)==0?vec2(s,0.):vec2(0.,s))).rgb;c+=texture2D(m,u+px*vec2((i&1)==0?1.:-1.,s)).rgb*.5;}gl_FragColor=vec4(texture2D(b,u).rgb+c/8.,1.);}",{m:s(null),b:s(null),px:s(new ot)}),this.df=n("uniform sampler2D m,d;uniform vec2 px,nf;uniform float fo,ap,asp;float Z(vec2 p){float z=texture2D(d,p).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}float K(float z){return clamp((abs(z-fo)-fo*.13)/z*ap,0.,1.);}void main(){float z=Z(u),c=K(z);vec3 s=texture2D(m,u).rgb;float w=1.;float a0=0.;for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),a=a0+float(i)*2.39996;vec2 q=u+vec2(cos(a),sin(a)*asp)*r*.0085;float zz=Z(q),k=K(zz);float e=zz>z?min(k,c):k;e=smoothstep(r-.25,r+.1,e);vec3 t=min(texture2D(m,q).rgb,vec3(1.8));s+=t*e;w+=e;}gl_FragColor=vec4(s/w,1.);}",{m:s(null),d:s(null),px:s(new ot),nf:s(new ot),fo:s(3),ap:s(.9),asp:s(1)}),this.fn=n("uniform sampler2D m,b,a;uniform vec2 px;uniform float t,ex,warm,sat,gl;vec3 aces(vec3 x){x*=.62;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(m,u).rgb;vec3 e=texture2D(m,u+vec2(px.x,0.)).rgb+texture2D(m,u-vec2(px.x,0.)).rgb+texture2D(m,u+vec2(0.,px.y)).rgb+texture2D(m,u-vec2(0.,px.y)).rgb;c=max(vec3(0.),c+(c-e*.25)*.22);c*=mix(vec3(.62,.6,.6)*texture2D(a,u).x+vec3(.38,.4,.4)*pow(texture2D(a,u).x,2.),vec3(1.),0.);c+=texture2D(b,u).rgb*gl;c=aces(c*ex*1.72);c=mix(c,c*c*(3.-2.*c),.26);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=mix(vec3(1.),vec3(1.035,1.,.95),warm);vec2 q=u-.5;c*=1.-dot(q,q)*.42;c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+fract(t)*91.,vec2(12.9,78.2)))*43758.5)-.5)*.014;gl_FragColor=vec4(c,1.);}",{m:s(null),b:s(null),a:s(null),px:s(new ot),t:s(0),ex:s(1),warm:s(1),sat:s(1.12),gl:s(.17)})}size(t,e){if(this.w===t&&this.h===e)return;this.w=t,this.h=e,(this.r||[]).forEach(r=>r.dispose());let n=(r,a,o)=>new Rn(Math.max(2,r|0),Math.max(2,a|0),{type:Xn,depthBuffer:!1,...o}),s=new ai(t,e,Hn);this.A=n(t,e,{depthBuffer:!0,samples:4,depthTexture:s}),this.D=n(t,e),this.O=n(t*.6,e*.6),this.P=n(t*.6,e*.6),this.L=[1,2,3,4,5].map(r=>n(t>>r,e>>r)),this.U=[1,2,3,4].map(r=>n(t>>r,e>>r)),this.r=[this.A,this.D,this.O,this.P,...this.L,...this.U]}go(t,e){this.m.material=t,gn.setRenderTarget(e),gn.render(this.s,this.c)}render(t,e,n,s,r){this.size(n,s),gn.setRenderTarget(this.A),gn.clear(),gn.render(t,e);let a=n/s,o=Math.tan(e.fov*Et/360),l=this.A.depthTexture,c=this.ao.uniforms;c.d.value=l,c.px.value.set(1/n,1/s),c.nf.value.set(e.near,e.far),c.asp.value=a,c.tf.value=o,this.go(this.ao,this.O),c=this.bl.uniforms,c.m.value=this.O.texture,c.px.value.set(1/this.O.width,0),this.go(this.bl,this.P),c.m.value=this.P.texture,c.px.value.set(0,1/this.O.height),this.go(this.bl,this.O);let h=this.A;r.ap>0&&(c=this.df.uniforms,c.m.value=h.texture,c.d.value=l,c.nf.value.set(e.near,e.far),c.fo.value=r.focus,c.ap.value=r.ap,c.asp.value=a,this.go(this.df,this.D),h=this.D);let d=h;this.L.forEach((u,f)=>{c=this.dn.uniforms,c.m.value=d.texture,c.px.value.set(.75/d.width,.75/d.height),c.th.value=f?0:1.05,this.go(this.dn,u),d=u});for(let u=3;u>=0;u--)c=this.up.uniforms,c.m.value=d.texture,c.b.value=this.L[u].texture,c.px.value.set(1/d.width,1/d.height),this.go(this.up,this.U[u]),d=this.U[u];c=this.fn.uniforms,c.m.value=h.texture,c.b.value=d.texture,c.a.value=this.O.texture,c.px.value.set(1/n,1/s),c.t.value=r.t,c.ex.value=r.ex,c.warm.value=r.warm,c.sat.value=r.sat,this.go(this.fn,null)}},Ar={},ws=(i,t,e,n,s)=>{let r=Ar[i];if(!r)return!1;let a=Yn(e*30,0,r.f.length-1.001),o=Math.floor(a),l=a-o,c=r.f[o],h=r.f[o+1],d=t*7;return n.set(Fe(c[d],h[d],l),Fe(c[d+1],h[d+1],l),Fe(c[d+2],h[d+2],l)),s&&(s.set(c[d+3],c[d+4],c[d+5],c[d+6]),s.slerp(mx.set(h[d+3],h[d+4],h[d+5],h[d+6]).normalize(),l)),!0},mx=new en;async function gx(i,t=()=>{},e=null){if(px=i,!Jh){gn=new kl({antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),gn.autoClear=!0,gn.shadowMap.enabled=!0,gn.shadowMap.type=ms,gn.toneMapping=Kn,gn.outputColorSpace=os,gn.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),As.lost=!0}),kf=new $h;let n=async c=>{let h=await fetch(i+c);if(!h.ok)throw Error(c+" "+h.status);return h.arrayBuffer()};As.get=n;let[s,r]=await Promise.all([n("act-rig.json"),n("act-moves.bin")]);try{Ar=JSON.parse(new TextDecoder().decode(await n("act-phys.json")))}catch{Ar={}}Jh=JSON.parse(new TextDecoder().decode(s));let a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a)));for(let c in o){let h=o[c],d=4+a+h.o,u=new Int16Array(r,d,h.n*92),f=new Int16Array(r,d+h.n*184,h.n*3);Ki[c]=new $l(h.n,Float32Array.from(u,m=>m/32767),Float32Array.from(f,m=>m/8e3)),Ki[c].sp=h.sp||0}let l={};Fa=(c,h)=>l[c]??=(()=>{let d=new pn;return h&&(d.colorSpace=ln),d.anisotropy=8,d.wrapS=d.wrapT=Wi,Fa.wait.push(n("act-"+c).then(u=>createImageBitmap(new Blob([u]),{imageOrientation:"flipY"})).then(u=>{d.image=u,d.flipY=!1,d.needsUpdate=!0})),d})(),Fa.wait=[]}return As}var _x={w1:"#c8594a",w2:"#3f7f86",w4:"#8a6d92",m1:"#3c6e9e",m2:"#c98a35",k1:"#e07b8f",k2:"#5b9a55"},xx={w1:"#dccbbd",m1:"#d2bfb0",w4:"#e2d3c6",m4:"#dccdc0",k1:"#e0d0c2",k2:"#d6c5b6"},yx={w1:"#3a2417",w2:"#5a3a22",m1:"#231812",k1:"#2c1c13",k2:"#1c1410",w4:"#8d8780",m4:"#77716b"},vx={},ec={},Er=(i,t,e=0)=>i+"|"+JSON.stringify(t||{})+"|"+e,zf=async(i,t,e=0)=>{let n=Er(i,t,e);if(ec[n])return ec[n];let s=t;s={cloth:_x[i],skin:xx[i],hair:yx[i],dark:i==="m2"||i==="w3",...Object.fromEntries(Object.entries(s||{}).filter(o=>o[1]))};let r=await(vx[i]??=As.get("act-"+i+".bin")),a=new Kl(r,Jh,Fa,s);return await Promise.all(Fa.wait),ec[n]=a},br=Sr(),Rf=Sr(),Es=Sr();function Mx(i,t,e={}){let n=Ki[i];if(n.sp)return n.at(t*(e.rate||1),br,!0);let s=e.once?0:.55,r=n.len-s;if(e.once)return n.at(t,br);let a=(t%r+r)%r;return n.at(a,br),a<s&&t>=r&&(n.at(r+a,Rf),Ql(Rf,br,pt(a/s),br)),br}var Gf=["LUpLeg","LLeg","LFoot","LToeBase","RUpLeg","RLeg","RFoot","RToeBase"].map(i=>Fn[i]);function Sx(i,t,e=1){Ki.idle.at(4+Math.sin(t*.25)*1.5,Es);for(let n of Gf)i.q[n].slerp(Es.q[n],e);i.p.lerp(Es.p,e)}function bx(i,t,e,n={}){let s=n.y??0;for(let[r,a]of[["L",1],["R",-1]])i.q[Fn[r+"UpLeg"]].copy(De(0,1,0,a*(n.w??.13))).multiply(De(1,0,0,-(n.u??1.42))),i.q[Fn[r+"Leg"]].copy(De(1,0,0,n.s??-.06)),i.q[Fn[r+"Foot"]].copy(De(0,1,0,a*.15)),i.q[Fn[r+"ToeBase"]].copy(De(0,1,0,a*.15));i.q[Fn.Hips].slerp(new en,.75),i.p.set(0,(t+.085)/e,0)}var Kh;function jh(i,t,e,n,s=1){Kh??=Tr(64,64,a=>{let o=a.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,255,.9)"),o.addColorStop(.5,"rgba(255,255,255,.3)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,64,64)});let r=[];for(let a=0;a<t;a++){let o=new ta(new Qs({map:Kh,color:e,transparent:!0,opacity:0,depthWrite:!1}));o.scale.setScalar(n),i.add(o),r.push(o)}return r}var Qh=(i,t,e=12,n=1)=>{let s=jh(i,e,"#ffffff",.1);return r=>s.forEach((a,o)=>{let l=(r*.42+o/e)%1,c=Dt(o)*6.3;a.position.copy(t).add(A(Math.cos(c)*.07+Math.sin(r*1.3+o)*.025*l*2,l*.5,Math.sin(c)*.05+Math.cos(r+o*2)*.02)),a.scale.setScalar(.06+l*.2),a.material.opacity=.075*n*Math.sin(l*Et)})};function Cf(i,t,e,n,s){let r=[],a=[].concat(t),o=s==="rice"?new cs(.0045,.011,3,6):s==="slice"?Ss(.034,.012,.026,.004,1):new ds(.017,1),l=s==="rice"?900:s==="liquid"?22:110,c=new hn(o,new ze({roughness:.42}),l),h=new Lt;for(let f=0;f<l;f++)h.set(a[Math.floor(Dt(f*3.1)*a.length)]).offsetHSL(0,0,(Dt(f)-.5)*.1),c.setColorAt(f,h);c.castShadow=c.receiveShadow=!0,i.add(c);let d=new Ce,u=s==="liquid"?zt(new kn(e,40).rotateX(-Et/2),lt(a[0],.4),0,n,0):null;return u&&i.add(u),(f,m,_)=>{for(let p=0;p<l;p++){let g=Dt(p)*6.283,v=Math.sqrt(Dt(p*1.7))*e*.93,y=m*f*(1.15-.6*v/e)*.9,x=g+y,w=Math.cos(x)*v,S=Math.sin(x)*v,M=.008+Dt(p*2.3)*n*(1-.55*(v/e)*(v/e));if(_){let b=Math.hypot(w-_.x,S-_.z);M+=Math.max(0,.055-b)*.45*m}s==="liquid"&&(M=n+.001),d.position.set(w,M,S),d.rotation.set(Dt(p*4)*6+y*1.5,Dt(p*5)*6,Dt(p*6)*6+y),d.updateMatrix(),c.setMatrixAt(p,d.matrix)}c.instanceMatrix.needsUpdate=!0}}var If=[[/rice|biryani|khichuri|pulao/,["#f2e6bf","#eadba6","#f5efdb","#e39a3b","#5b8f3a"],"rice"],[/curry|chicken|meat|beef|mutton|fish/,["#a4511c","#b9642a","#8a3f16","#c98a3c"],"slice"],[/soup|dal|lentil|tea|milk|stew/,["#d99a35","#e3b04e"],"liquid"],[/pasta|noodle|spaghetti/,["#efd48a","#e7c36e","#c33c22"],"slice"],[/egg|omelet/,["#f4cf4d","#f8e08a","#fff6dd"],"slice"],[/./,["#c8452c","#e08a2c","#5f9440","#efe1b6","#7e4a86"],"slice"]],wx=()=>{let i=new _t,t=lt("#1b1c1f",.35,.5);return i.add(Ts([[.001,0],[.125,0],[.15,.045],[.155,.047],[.13,.003],[.128,.008],[.001,.008]],t,0,0,0),jt(.03,.016,.2,lt("#23201d",.6),0,.05,-.245,{b:.007,r:[-.08,0,0]})),i},Tx=()=>{let i=new _t;i.add(Ts([[.001,0],[.13,0],[.138,.01],[.138,.13],[.144,.133],[.132,.133],[.131,.01],[.001,.008]],wn(),0,0,0));for(let t of[-1,1])i.add(zt(new Dn(.03,.007,8,16),lt("#26262a",.5),t*.155,.105,0,{r:[Et/2,0,0]}));return i},Pf=(i=.12,t="#f1ede4")=>Ts([[.001,0],[i*.45,0],[i*.8,i*.32],[i,i*.72],[i*.965,i*.72],[i*.76,i*.35],[i*.4,.012],[.001,.01]],lt(t,.3),0,0,0),Hh=(i=.034,t=.115)=>{let e=new _t;e.add(Ts([[.001,0],[i*.82,0],[i,t],[i*.94,t],[i*.78,.009],[.001,.009]],Zh(),0,0,0)),e.children[0].castShadow=!1;let n=zt(new Le(i*.9,i*.78,1,28),new oi({color:"#bfe3f2",roughness:.02,transparent:!0,opacity:.55,envMapIntensity:2}),0,0,0,{c:!1});return e.add(n),e.fill=s=>{n.visible=s>.02,n.scale.y=Math.max(.001,(t-.02)*s),n.position.y=.01+(t-.02)*s/2},e.fill(.85),e},Wh=(i=1)=>{let t=new _t,e=i?Ie("plank",1):wn();return t.add(oe(.005,.007,.24,e,0,.06,0,{n:10}),zt(new ge(.024,16,10),e,0,-.07,0,{s:[1,1.35,.35]})),t},Ex=()=>{let i=new _t,t=new Gn;return t.moveTo(0,0),t.lineTo(.185,0),t.quadraticCurveTo(.16,.04,0,.045),i.add(zt(new $n(t,{depth:.0022,bevelEnabled:!1}),lt("#dfe3e6",.16,1),0,0,0),jt(.115,.026,.018,lt("#2a211b",.5),-.055,.03,0,{b:.008})),i};var Fi={shop:{clip:"idle",set:"shop",legs:1,cam:[2.55,1.5,-.42,.34,1.1],aim:"chest",smile:.9,build:Af},stand:{clip:"idle",cam:[2.9,1.35,-.35,.35,1.02]},talk:{clip:"explain",legs:1,calm:.42,cam:[2.35,1.5,-.3,.3,1.25],gaze:"cam",talk:1},listen:{clip:"idle",nod:1},cook:{clip:"stir",set:"kitchen",legs:1,cam:[2.15,1.72,-.55,.5,1.1],aim:"hands",build(i,t,e){let n=/soup|dal|lentil|tea|stew|boil|milk/.test(e.obj)?Tx():wx(),s=/soup|dal|lentil|tea|stew|boil|milk/.test(e.obj),r=If.find(u=>u[0].test(e.obj||"veg")),a=t.hob.clone();n.position.copy(a),s||(n.rotation.y=-.72),i.add(n),n.updateMatrixWorld(!0);let o=new _t;o.position.copy(a),o.position.y+=s?.075:.006,i.add(o);let l=Cf(o,r[1],s?.125:.122,s?.03:.034,r[2]),c=Wh(1);c.scale.setScalar(1.25),i.add(c);let h=Qh(i,a.clone().add(A(0,.08,0)),14,1.1),d=[];for(let u=0;u<14;u++){let f=u/14*6.283,m=zt(new Pi(.007,.026,8),new $e({color:new Lt(.35,.75,3),transparent:!0,opacity:.75}),a.x+Math.cos(f)*.066,a.y-.006,a.z+Math.sin(f)*.066,{c:!1,v:!1});i.add(m),d.push(m)}return{ik(u,f){let m=pt(Math.sin(f*.55),.86,1)*.11,_=f*2.55+.5*Math.sin(f*.7),p=(s?.05:.066)*(1-.25*Math.sin(f*.9)),g=Math.cos(_)*p,v=Math.sin(_)*p*.85,y=A(a.x+g,a.y+(s?.09:.022)+m+.012*Math.max(0,Math.sin(_*2)),a.z+v),x=y.clone().add(A(-.1-g*.25,.2,-.17-v*.2));this.tip=y,u.grab("R",x,1,u.wp[u.ix["uparm.R"]].clone().add(A(-.42,-.55,-.05))),u.grab("L",n.localToWorld(s?A(.175,.112,0):A(0,.056,-.27))),u.grip.R=.95,u.grip.L=.9;let w=x.clone().sub(y).normalize();c.quaternion.setFromUnitVectors(A(0,1,0),w),c.position.copy(y).addScaledVector(w,.09),l(f,1,{x:g,z:v}),h(f),d.forEach((S,M)=>S.scale.y=.8+.5*Dt(M+Math.floor(f*14)))},look:()=>a.clone().add(A(0,.03,0)),spot:a.clone().add(A(0,.12,0))}}},chop:{clip:"chop",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[1.95,1.68,.5,-.35,1.08],aim:"hands",build(i,t,e){let n=A(.53,.912,.54),s=jt(.4,.022,.27,Ie("plank",1,1,{color:"#e9cfa4"}),n.x,n.y+.008,n.z,{b:.008});i.add(s);let r=Ex();i.add(r);let a=/onion/.test(e.obj)?["#e9d3e0","#a8577e"]:/tomato/.test(e.obj)?["#d8432c","#f0826a"]:/carrot/.test(e.obj)?["#e8842c","#f3a552"]:/potato/.test(e.obj)?["#e8d59a","#b98d55"]:/meat|chicken|beef/.test(e.obj)?["#c9685c","#e3a196"]:/fruit|apple|mango/.test(e.obj)?["#f3dc8a","#d8432c"]:["#7fae3f","#cfe08a"],o=zt(new cs(.034,.1,8,24).rotateZ(Et/2),lt(a[1],.35),n.x,n.y+.05,n.z);i.add(o);let l=30,c=new hn(new Le(.033,.033,.005,20).rotateZ(Et/2),lt(a[0],.4),l),h=new Ce;c.castShadow=c.receiveShadow=!0,i.add(c);let d=.36,u=Pf(.11);return u.position.set(n.x+.4,n.y,n.z+.06),i.add(u),{ik(f,m){let p=m%8/8,g=m/d%1,v=Math.min(l,Math.floor(m%8/d)),y=n.x-.075+p*.13;o.scale.x=Math.max(.05,1-p*.93),o.position.x=n.x+.09*p+.01;let x=n.y+.022+.075*Math.pow(Math.sin(Math.min(1,g*1.25)*Et),.8),w=A(y,x,n.z);r.position.set(y-.004,x,n.z-.1),r.rotation.set(0,-Et/2,0),r.rotation.x=0,r.rotateZ(.18*(x-n.y)*10*.35),f.grab("R",A(y-.004,x+.03,n.z-.165)),f.hand("L",A(o.position.x+.03,n.y+.095,n.z-.055),1),f.grip.R=1,f.grip.L=.75;for(let S=0;S<l;S++){let M=S<v?1:0,b=S===v-1?pt(g*2):1;h.position.set(n.x-.07-.065*Dt(S*1.3)-.004*S*0-.03*Dt(S),n.y+.0235+.006*(S%4)+(1-b)*.03,n.z+(Dt(S*2.1)-.5)*.13),h.rotation.set(0,Dt(S)*3,(Et/2-.12+Dt(S*7)*.2)*b),h.scale.setScalar(M*(.75+.3*Dt(S*3))),h.updateMatrix(),c.setMatrixAt(S,h.matrix)}c.instanceMatrix.needsUpdate=!0},look:()=>n.clone(),spot:n.clone().add(A(0,.1,0))}}},mixbowl:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.1],aim:"hands",build(i,t,e){let n=A(.52,.912,.58),s=Pf(.15,"#e7e1d3");s.position.copy(n),i.add(s);let r=new _t;r.position.copy(n).add(A(0,.05,0)),i.add(r);let a=/choc|cake|cocoa/.test(e.obj)?"#6b3d20":"#f0dfb4",o=zt(new kn(.112,48).rotateX(-Et/2),lt(a,.3),0,.012,0);r.add(o);let l=o.geometry=new ae(.23,.23,28,28).rotateX(-Et/2),c=l.attributes.position;for(let u=0;u<c.count;u++){let f=c.getX(u),m=c.getZ(u),_=Math.hypot(f,m),p=_>.112?.112/_:1;c.setX(u,f*p),c.setZ(u,m*p)}let h=c.array.slice(),d=Wh(1);return d.scale.setScalar(1.15),i.add(d),{ik(u,f){let m=f*3.3,_=Math.cos(m)*.055,p=Math.sin(m)*.05,g=A(n.x+_,n.y+.062,n.z+p),v=g.clone().add(A(-.07-_*.3,.21,-.13-p*.3)),y=v.clone().sub(g).normalize();for(let x=0;x<c.count;x++){let w=h[x*3],S=h[x*3+2],M=Math.hypot(w,S),b=Math.hypot(w-_,S-p);c.setY(x,.012*Math.sin(M*90-m*1+Math.atan2(S,w))*.3+.012*(M/.11)-.014*Math.exp(-b*b*900)+.01*Math.exp(-Math.pow(b-.035,2)*4e3))}c.needsUpdate=!0,l.computeVertexNormals(),d.quaternion.setFromUnitVectors(A(0,1,0),y),d.position.copy(g).addScaledVector(y,.08),u.grab("R",v),u.grab("L",A(n.x+.135,n.y+.105,n.z-.045)),u.grip.R=.95,u.grip.L=.55,s.rotation.y=.05*Math.sin(m)},look:()=>n.clone().add(A(0,.05,0)),spot:n.clone().add(A(0,.1,0))}}},pour:{clip:"idle",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2.15,1.6,-.4,.3,1.2],aim:"hands",build(i,t,e){let n=/tea|coffee|chai/.test(e.obj),s=/milk/.test(e.obj),r=n?"#8a4a1c":s?"#fbf8f0":/juice/.test(e.obj)?"#f0a030":"#bfe3f2",a=A(.62,.912,.62),o=Hh(.042,.12);o.children[1].material.color.set(r),o.children[1].material.opacity=n||s?.95:.55,o.position.copy(a),i.add(o);let l=new _t;l.add(Ts([[.001,0],[.055,0],[.062,.05],[.045,.17],[.05,.2],[.046,.2],[.04,.165],[.056,.05],[.05,.008],[.001,.008]],n?lt("#d9d2c4",.25):Zh(),0,0,0),zt(new Dn(.045,.007,8,20,Et*1.1),n?lt("#d9d2c4",.25):Zh(),.055,.105,0,{r:[0,0,-Et/2-.1]}));let c=oe(.052,.05,.11,lt(r,.05,0,{transparent:!0,opacity:n||s?1:.55}),0,.065,0);l.add(c),i.add(l);let h=zt(new Le(.0055,.0035,1,12),lt(r,.03,0,{transparent:!0,opacity:n||s?.95:.6,envMapIntensity:2}),0,0,0);i.add(h);let d=n?Qh(i,a.clone().add(A(0,.13,0)),8,.9):null;return{ik(u,f){let m=f%7,_=pt(m,.2,1.2)*(1-pt(m,5.4,6.4)),p=pt(m,1.2,1.9)*(1-pt(m,4.6,5.2)),g=.04+.8*pt(m,1.75,4.8)*(1-pt(m,6.7,7));o.fill(g);let v=A(.3,.912,.56).lerp(A(.505,1.17,.6),_);l.position.copy(v),l.rotation.set(0,Et,p*1.33),l.updateMatrixWorld();let y=l.localToWorld(A(-.047,.198,0)),x=a.y+.012+.1*g,w=p>.75&&m<4.95;if(h.visible=w,w){let S=y.y-x;h.scale.set(1+.15*Math.sin(f*40),S,1),h.position.set(a.x,x+S/2,a.z)}c.scale.y=1-.5*pt(m,1.75,4.8)*(1-pt(m,6.7,7)),u.grab("R",l.localToWorld(A(.1,.11,0))),u.grab("L",A(a.x+.02,a.y+.055,a.z-.045)),u.grip.R=.95,u.grip.L=.6,d&&d(f)},look:()=>a.clone().add(A(0,.1,0)),spot:a.clone().add(A(-.05,.14,0))}}},drink:{clip:"drink",set:"dining",legs:1,cam:[2.3,1.5,-.45,.4,1.1],aim:"head",once:1,len:6.4,build(i,t,e){let n=/tea|coffee|chai/.test(e.obj),s=/milk/.test(e.obj),r=t.desk||A(0,(t.gy||0)+.75,.95),a=Hh(.036,.125);t.desk||(qn(i,0,.95,.8,.6,.75).position.y=t.gy||0),(n||s||/juice/.test(e.obj))&&(a.children[1].material.color.set(n?"#7a3f18":s?"#fbf8f0":"#f2a637"),a.children[1].material.opacity=.95),i.add(a);let o=A(-.19,r.y,r.z-.27);return{time:l=>{let c=l%6.4;return c<1.25?c*.6:c<5.1?.75+(c-1.25)*.72:3.52+(c-5.1)*.5},ik(l,c){let h=c%6.4;{let y=l.ix.head,x=l.ix.neck01,w=A(0,0,1).applyQuaternion(l.wr[y]),S=Math.asin(Yn(w.y,-1,1)),M=.32*pt(h,2,2.8)*(1-pt(h,3.7,4.3));if(S>M){let b=A(1,0,0).applyQuaternion(l.wr[y]).setY(0).normalize();l.turn(x,new en().setFromAxisAngle(b,(S-M)*.5)),l.turn(y,new en().setFromAxisAngle(b,(S-M)*.5))}}let d=pt(h,.25,1.05)*(1-pt(h,1.25,1.95)),u=pt(h,4.35,5.15)*(1-pt(h,5.35,6.1)),f=h>1.12&&h<5.2,m=pt(h,1.9,2.6)*(1-pt(h,3.7,4.3)),_=pt(h,2.3,3.2)*(1-pt(h,3.6,4.1)),p=o.clone().add(A(-.045,.06,-.055));l.hand("R",p,Math.max(d,u)),l.grip.R=Fe(.25,.78,Math.max(pt(h,.95,1.15)*(1-pt(h,5.2,5.4)),0));let g=l.wp[l.ix.head],v=A(0,-.005,.128).applyQuaternion(l.wr[l.ix.head]).add(g);if(m>0){let y=v.clone(),x=A(0,-Math.cos(_*1.25),Math.sin(_*1.25)*1).applyQuaternion(De(0,1,0,-.15)),w=y.clone().addScaledVector(x,.075).add(A(-0,0,.03));l.hand("R",w.clone().add(A(-.055,-.02,-.02)),m)}if(f){l.hold("R",a.position);let y=A(0,1,0).applyQuaternion(De(1,0,0,-_*1.2));a.quaternion.setFromUnitVectors(A(0,1,0),y),a.position.addScaledVector(y,-.06).add(A(.03,0,.022));let x=Math.max(pt(h,1.12,1.3)*0,0);m>.98&&a.position.lerp(v.clone().addScaledVector(y,-.125).add(A(0,.004,.03)),.8)}else a.position.copy(o),a.quaternion.identity();{let y=Math.floor(c/6.4),x=Math.max(.2,.88-.3*y),w=Math.max(.1,x-.3);a.fill(Fe(x,w,pt(h,2.5,3.7)))}l.face[l.fi.jaw]=Math.max(l.face[l.fi.jaw],m*.16),l.face[l.fi.round]=m*.45},look:(l,c)=>{let h=l%6.4;return h<1.2||h>4.5?o.clone():null}}}},eat:{clip:"eat",set:"dining",seat:1,cam:[1.9,1.32,-.42,.4,.98],aim:"chest",build(i,t,e){let n=t.desk,s=A(0,n.y,n.z-.2),r=new _t;r.add(Ts([[.001,0],[.07,0],[.13,.022],[.128,.026],[.07,.007],[.001,.006]],lt("#f6f3ec",.25),0,0,0)),r.position.copy(s),i.add(r);let a=new _t;a.position.y=.01,r.add(a);let o=If.find(u=>u[0].test(e.obj||"rice"));Cf(a,o[1],.082,.045,o[2]==="liquid"?"slice":o[2])(1,0);let c=Hh();c.position.set(.24,n.y,n.z-.1),i.add(c);let h=Wh(0);h.scale.setScalar(.8),i.add(h);let d=zt(new ds(.014,1),lt(o[1][0],.5),0,0,0);return i.add(d),{ik(u,f){let m=f%4.2/4.2,_=pt(m,.22,.45)*(1-pt(m,.62,.85)),p=u.wp[u.ix.head],g=A(0,-.012,.135).applyQuaternion(u.wr[u.ix.head]).add(p),v=s.clone().add(A(.02*Math.sin(f*1.9),.035,.01)),y=v.lerp(g,_);y.y+=.05*Math.sin(_*Et);let x=A(-.55,.36+.1*_,-.6+.25*_).normalize();h.quaternion.setFromUnitVectors(A(0,1,0),x),h.position.copy(y).addScaledVector(x,.057),u.grab("R",y.clone().addScaledVector(x,.15)),u.hand("L",A(.2,n.y+.035,n.z-.3),1),u.grip.R=.9,u.grip.L=.3,d.position.copy(y).add(A(0,.008,0)),d.visible=m>.14&&m<.56,u.face[u.fi.jaw]=Math.max(pt(m,.36,.46)*(1-pt(m,.56,.62))*.5,m>.64||m<.2?.1+.1*Math.sin(f*13):0)},look:(u,f)=>{let m=u%4.2/4.2,_=pt(m,.16,.36)*(1-pt(m,.66,.88));return s.clone().lerp(A(0,n.y+.52,n.z+.9),_)}}}},teach:{clip:"teach",set:"classroom",legs:.55,cam:[3.5,1.55,-.42,.2,1.3],aim:"board",gaze:"cam",talk:1,build(i,t,e){return Nf(t,e.obj,1),{ik(n,s){let r=s%9/9,a=pt(r,.08,.18)*(1-pt(r,.48,.58)),o=t.bpos,l=A(o.x+.55+.55*Math.sin(s*.7),o.y+.05+.22*Math.sin(s*.45),o.z+.14);n.hand("R",l,a),n.grip.R=Fe(.3,.12,a),n.grip.L=.35},look:(n,s)=>{let r=n%9/9;return r>.1&&r<.3?t.bpos.clone():null}}}},chalk:{clip:"chalk",set:"classroom",yaw:Et*.9,at:i=>A(-.72,0,-1.98),legs:.6,cam:[3.4,1.6,.75,.3,1.4],aim:"board",build(i,t,e){let n=Nf(t,e.obj,0),s=40,r=[];for(let l=0;l<=s;l++)r.push(n(l/s)[0]);n(0);let a=r.map((l,c)=>{let h=0,d=0;for(let u=-4;u<=4;u++){let f=Math.min(s,Math.max(0,c+u));h+=r[f],d++}return h/d}),o=oe(.006,.006,.05,lt("#fff",.9),0,0,0,{n:10});return i.add(o),{off(l){let c=Yn(l/14)*s,h=Math.min(s-1,c|0);return A(Fe(a[h],a[h+1],c-h),0,0)},ik(l,c){let h=n(Yn(c/14)),d=A(t.bpos.x+h[0],t.bpos.y+h[1],t.bpos.z+.012);o.position.copy(d).add(A(.012,.012,.02)),o.rotation.set(Et/2-.5,0,-.4),l.hand("R",d.clone().add(A(-.02,-.02,.15)),1),l.grip.R=.8,l.grip.L=.25,this.q=d},look(){return this.q||t.bpos}}}},walk:{clip:"walk",go:1,set:"park",cam:[3.5,1.35,.95,.35,.98],travel:1},run:{clip:"run",go:1,set:"park",cam:[4,1.3,1.05,.5,.98],travel:1,grip:.6},type:{clip:"type",set:"office",seat:1,cam:[2.05,1.42,-.75,-.2,.98],aim:"chest",build(i,t,e){let n=t.desk,s=new _t,r=lt("#c4c7ca",.35,.8),a=A(0,n.y,n.z-.1);s.add(jt(.33,.014,.23,r,0,.007,0,{b:.005}));let o=new hn(Ss(.019,.004,.017,.002,1),lt("#17191c",.6),60),l=new Ce;s.add(o);let c=new _t;c.add(jt(.33,.215,.008,r,0,.1075,0,{b:.004}));let h=Tr(640,400,(u,f,m)=>Df(u,f,m,0,e.obj));c.add(zt(new ae(.31,.19),new $e({map:h,color:new Lt(1.25,1.25,1.3)}),0,.11,-.0052,{r:[0,Et,0],c:!1,v:!1})),c.position.set(0,.012,.112),c.rotation.x=.32,s.add(c),s.position.copy(a),i.add(s);let d=-1;return{ik(u,f){let m=[];for(let[p,g,v]of[["L",1,0],["R",-1,1.7]]){let y=Math.floor(f*4.6+v),x=f*4.6+v-y,w=g*(.045+.055*Dt(y*1.3+g)),S=g*(.045+.055*Dt((y-1)*1.3+g)),M=Fe(S,w,pt(x*2)),b=-.03+.03*Dt(y*2.7),I=.012*Math.sin(pt(x)*Et);u.hand(p,A(a.x+M+g*.02,a.y+.075-I,a.z-.125+b*.4),1),u.grip[p]=.42,m.push([M,b])}for(let p=0;p<60;p++){let g=(p%12-5.5)*.0235,v=(Math.floor(p/12)-2)*.021+.02,y=m.some(x=>Math.hypot(g-x[0],v-x[1]-.02)<.013&&Math.sin(f*30)>0);l.position.set(g,y?.0145:.0165,v),l.updateMatrix(),o.setMatrixAt(p,l.matrix)}o.instanceMatrix.needsUpdate=!0;let _=Math.floor(f*11);_!==d&&(d=_,h.redo((p,g,v)=>Df(p,g,v,_,e.obj)))},look:()=>a.clone().add(A(0,.13,.11))}}},write:{clip:"type",set:"office",seat:1,cam:[1.9,1.5,-.6,.25,.95],aim:"chest",build(i,t,e){let n=t.desk,s=A(-.04,n.y+.004,n.z-.17),r=Tr(600,800,d=>{}),a=new _t;a.add(jt(.21,.008,.29,lt("#2b4a6b",.6),0,0,0,{b:.003}),zt(new ae(.2,.28).rotateX(-Et/2),new ze({map:r,roughness:.95}),0,.0046,0,{c:!1})),a.position.copy(s),a.rotation.y=Et+.18,i.add(a);let o=new _t;o.add(oe(.004,.004,.13,lt("#1d2b4a",.3,.3),0,.077,0,{n:12}),zt(new Pi(.004,.014,12),lt("#c9a24a",.3,.8),0,.006,0,{r:[Et,0,0]})),i.add(o);let l=-1,c=14,h=3.2;return{ik(d,u){let f=Math.floor(u/h)%c,m=u%h/h,_=m>.9?1-(m-.9)*10:m/.9,p=-.08+.16*_,g=-.115+f*.0175,v=.004*Math.sin(u*23),y=a.localToWorld(A(p,.006,g+v+(m>.9,0)));m>.9&&(y.y+=.02);let x=A(-.35,.85,-.42).normalize();o.quaternion.setFromUnitVectors(A(0,1,0),x),o.position.copy(y),d.hand("R",y.clone().add(A(-.052,.07,-.1)),1),d.hand("L",a.localToWorld(A(-.115,.03,.02)).add(A(.015,.012,-.06)),1),d.grip.R=.85,d.grip.L=.2;let w=Math.floor(u*12);w!==l&&(l=w,r.redo((S,M,b)=>{S.fillStyle="#fbf8ef",S.fillRect(0,0,M,b),S.strokeStyle="#c3d3e6",S.lineWidth=1.5;for(let I=0;I<c+2;I++)S.beginPath(),S.moveTo(30,75+I*50),S.lineTo(M-30,75+I*50),S.stroke();S.strokeStyle="#22335c",S.lineWidth=3;for(let I=0;I<=f;I++){let C=I<f?1:Math.min(1,m/.9);S.beginPath();for(let L=0;L<=C*150;L++){let B=60+L*3.2,H=66+I*50-7*Math.sin(L*.9+I)-(Dt(Math.floor(L/7)+I*9)>.72?14*Math.abs(Math.sin(L*.45)):0);if(Dt(Math.floor(L/19)+I*31)>.86){S.moveTo(B,H);continue}L?S.lineTo(B,H):S.moveTo(B,H)}S.stroke()}}))},look:()=>s.clone()}}},read:{clip:"idle",set:"dining",seat:1,cam:[2,1.62,1.05,.7,1.02],aim:"chest",build(i,t,e){let n=t.desk,s=A(0,n.y+.17,n.z-.33),r=new _t,a=l=>{let c=new ae(.15,.21,12,1).translate(l*.075,0,0),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=Math.abs(h.getX(d))/.15;h.setZ(d,.018*Math.sin(u*Et*.8)+.004)}return c.computeVertexNormals(),zt(c,new ze({map:Tr(300,420,(d,u,f)=>{d.fillStyle="#f7f1e2",d.fillRect(0,0,u,f),d.fillStyle="#4a453c";for(let m=0;m<20;m++)for(let _=0,p=28;p<u-40;_++){let g=12+Dt(m*17+_+l)*34;p+g<u-24&&d.fillRect(p,34+m*18,g,3.2),p+=g+8}}),roughness:.95,side:Me}),0,0,0)};r.add(a(-1),a(1),jt(.155,.215,.005,lt("#7a2e2a",.7),-.078,0,-.003,{b:.002}),jt(.155,.215,.005,lt("#7a2e2a",.7),.078,0,-.003,{b:.002}));let o=a(1);return r.add(o),r.position.copy(s),r.rotation.set(-.62,Et,0),i.add(r),{ik(l,c){let h=c%6,d=pt(h,4.4,5.5);o.visible=d>0&&d<1,o.rotation.y=-d*Et*.97,r.position.y=s.y+.004*Math.sin(c*1.4),r.updateMatrixWorld();let u=r.localToWorld(A(.15,-.05,-.02)),f=r.localToWorld(A(-.15,-.05,-.02)),m=Math.sin(d*Et);l.hand("R",u.add(A(-.03,-.05,-.055)).lerp(r.localToWorld(A(0,0,.13)),m*.7),1),l.hand("L",f.add(A(.03,-.05,-.055)),1),l.grip.R=l.grip.L=.55},look:l=>r.localToWorld(A(.07*Math.sin(l*1.3),.05-.02*(l%6),0))}}},phone:{clip:"phone",set:"room",legs:1,cam:[2.3,1.5,-.4,.35,1.25],aim:"head",talk:1,build(i){let t=jt(.072,.15,.009,lt("#15171a",.15,.4),0,0,0,{b:.004});return i.add(t),{ik(e,n){let s=e.wp[e.ix.head],r=e.wr[e.ix.head],a=A(.098,0,.02).applyQuaternion(r).add(s);e.hand("L",a.clone().add(A(.035,-.085,0)),1),e.grip.L=.8,t.position.copy(a).add(A(0,-.035,.012).applyQuaternion(r)),t.quaternion.copy(r).multiply(new en().setFromEuler(new si(.42,Et/2,0,"YXZ")))}}}},sweep:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.2,1.45,-.35,.4,.82],build(i){let t=new _t;t.add(oe(.012,.012,1.42,Ie("plank",1),0,.71,0,{n:12}));let e=new hn(new Le(.0016,.0022,.2,5),lt("#c9a254",.9),220),n=new Ce;for(let r=0;r<220;r++){let a=(Dt(r)-.5)*.25,o=(Dt(r*2)-.5)*.045;n.position.set(a,-.07,o),n.rotation.set(o*3,0,-a*1.6),n.updateMatrix(),e.setMatrixAt(r,n.matrix)}e.castShadow=!0,t.add(e,jt(.26,.045,.055,lt("#8a3a2c",.6),0,.035,0)),i.add(t);let s=jh(i,16,"#cbb79a",.1);return Oa(t,s,r=>{let a=Math.sin(r*2.5),o=Math.cos(r*2.5);return[A(-.02+.36*a,.13+.05*Math.max(0,-o)*(1-a*a),.72+.1*a*a-.06*o),A(.2+.06*a,1.24+.02*o,.24)]},1.08,.68,.2,.16)}},mop:{clip:"idle",set:"kitchen",legs:1,at:()=>A(-.3,0,2),cam:[4.3,1.5,-.3,.4,.8],build(i){let t=new _t;return t.add(oe(.011,.011,1.4,lt("#4f86b5",.4),0,.7,0,{n:12}),jt(.32,.03,.1,lt("#dfe5e8",.8),0,.015,0,{b:.012})),i.add(t),Oa(t,null,e=>{let n=Math.sin(e*1.9),s=Math.sin(e*3.8);return[A(-.05+.42*n,0,.82+.1*s),A(.2+.08*n,1.2,.26)]},1.1,.66,.24,.18)}},dig:{clip:"idle",set:"field",legs:1,cam:[3.9,1.35,-.4,.35,.85],build(i){let t=new _t;t.add(oe(.014,.014,1.05,Ie("plank",1),0,.78,0,{n:12}),jt(.16,.018,.02,Ie("plank",1),0,1.3,0));let e=new ae(.19,.27,8,8),n=e.attributes.position;for(let o=0;o<n.count;o++){let l=n.getX(o)/.095,c=n.getY(o);n.setZ(o,-.03*l*l),n.setX(o,n.getX(o)*(c<0?Math.sqrt(Math.max(.05,1-Math.pow(-c/.15,2))):1))}e.computeVertexNormals(),t.add(zt(e,lt("#777b7f",.35,.8,{side:Me}),0,.13,0)),i.add(t);let s=[];for(let o=0;o<26;o++){let l=zt(new ds(.02+.02*Dt(o),0),lt("#5d422b",1),0,-1,0);i.add(l),s.push(l)}let r=zt(new ge(.55,28,14),Ie("sand",4,4,{color:"#6d4d33",rough:1,bump:4}),-1.3,-.06,.68,{s:[1,.4,.8]});i.add(r);let a=Oa(t,null,o=>{let l=o%3.6/3.6,c=pt(l,.12,.24)*(1-pt(l,.3,.42)),h=pt(l,.34,.52)*(1-pt(l,.72,.95)),d=pt(l,.5,.64)*(1-pt(l,.72,.95));return[A(Fe(-.08,-.62,d),Fe(Fe(.05,-.16,c),.62,h)+.12*Math.sin(d*Et),Fe(.72,.82,h)-.12*d),A(Fe(.12,.24,d),Fe(1.12,.98,h)-.12*c,Fe(.3,.16,h))]},1.12,.52,o=>{let l=o%3.6/3.6;return .22+.3*pt(l,.06,.24)*(1-pt(l,.36,.6))},o=>{let l=o%3.6/3.6;return .75*pt(l,.48,.64)*(1-pt(l,.72,.95))},1);return{ik(o,l){a.ik(o,l),r.scale.y=.25+Math.min(.35,l*.02),s.forEach((c,h)=>{let d=l%3.6/3.6,u=Dt(h),f=(d-.6)/.17-u*.12;d>.36&&f<=0?c.position.copy(t.position).add(A((u-.5)*.13,.05+.03*Dt(h*3),.02+(Dt(h*7)-.5)*.13)):f>0&&f<1.15&&l>1.2?c.position.set(-.62-f*(.45+.3*u),Math.max(.04,.68+f*(.5+.2*Dt(h*5))-1.15*f*f),.7+(Dt(h*7)-.5)*.35*f):c.position.y=-1})}}}},hammer:{clip:"hammer",set:"room",legs:0,at:()=>A(0,0,.1),cam:[2.6,1.4,-.5,.3,.95],aim:"hands",build(i,t){let e=qn(i,0,.75,1,.6,.78),n=jt(.5,.045,.12,Ie("plank",1),0,.803,.68,{b:.005}),s=new _t;i.add(n),s.add(oe(.011,.013,.28,Ie("plank",1),0,0,0,{n:12}),oe(.016,.016,.09,lt("#7c8085",.3,.9),0,.14,0,{r:[Et/2,0,0]})),i.add(s);let r=oe(.0035,.0028,.06,wn(),0,.86,.68,{n:8}),a=oe(.0075,.0075,.003,wn(),0,.89,.68,{n:12});return i.add(r,a),{ik(o,l){let c=l%.78/.78,h=c<.62?pt(c,0,.62):1-Math.pow((c-.62)/.38,2.2),d=Math.min(.05,l%8*.0065);r.position.y=.862-d,a.position.y=.893-d;let u=A(0,.9-d+h*.3,.66-h*.14),f=-1.52+h*1.15,m=u.clone().add(A(-.03,Math.sin(f)*0+0-.01+h*.02,-.27+h*.06));o.grab("R",m),o.hand("L",A(.12,.86,.62),1),o.grip.R=1,o.grip.L=.5,s.position.copy(m).lerp(u,.45),s.quaternion.setFromUnitVectors(A(0,1,0),u.clone().sub(m).normalize())},look:()=>A(0,.87,.68),spot:A(0,.95,.6)}}},paint:{clip:"paint",set:"room",legs:1,yaw:Et*.84,at:()=>A(.12,0,.55),cam:[2.7,1.55,-.7,-.25,1.25],aim:"canvas",build(i,t,e){let n=A(-.18,1.3,-.12),s=Tr(640,800,h=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,640,800)}),r=Ie("plank",1);i.add(jt(.56,.7,.025,lt("#efe9dc",.9),n.x,n.y,n.z-.015),zt(new ae(.55,.69),new ze({map:s,roughness:.8}),n.x,n.y,n.z,{c:!1}),jt(.6,.03,.07,r,n.x,n.y-.37,n.z));for(let h of[-1,1])i.add(oe(.013,.013,1.85,r,n.x+h*.27,.9,n.z-.05,{r:[-.06,0,h*.08],n:8}));i.add(oe(.013,.013,1.7,r,n.x,.8,n.z-.35,{r:[.3,0,0],n:8}));let a=new _t;a.add(oe(.004,.006,.2,r,0,.1,0,{n:10}),oe(.007,.003,.03,lt("#c94f3a",.6),0,-.01,0,{n:10})),i.add(a);let o=zt(new Le(.13,.13,.008,36),Ie("plank",1),0,0,0);i.add(o),["#c93f35","#e9b23a","#3f7ab0","#4f8f4a","#fff"].forEach((h,d)=>o.add(zt(new ge(.018,12,8),lt(h,.3),Math.cos(d*1.1)*.085,.006,Math.sin(d*1.1)*.085,{s:[1,.35,1]})));let l=-1,c=(h,d,u,f)=>{h.fillStyle="#fbf8f1",h.fillRect(0,0,d,u);let m=520;for(let _=0;_<m*f;_++){let p=_/m,g=Dt(_*1.37)*d,v=p<.36?0:p<.66?1:p<.82?2:3,y,x;v===0?(y=Dt(_*2.1)*u*.5,x=`hsl(${Fe(28,212,1-y/(u*.5))} 62% ${62+Dt(_)*16}%)`):v===1?(y=u*(.5+.5*Dt(_*2.1)),x=`hsl(${88+Dt(_)*34} 42% ${30+Dt(_*3)*22}%)`):v===2?(y=u*(.36+.14*Dt(_*2.1)),x=`hsl(${215+Dt(_)*20} 28% ${42+Dt(_)*18}%)`):(y=u*(.62+.36*Dt(_*2.1)),x=["#d8433a","#f0b93a","#f6f0ea","#b765c9"][_%4]),h.save(),h.translate(g,y),h.rotate(v===0?Dt(_)*.4-.2:Dt(_)*1.2-.6),h.globalAlpha=.86,h.fillStyle=x,h.beginPath(),h.ellipse(0,0,v===3?9:34+Dt(_)*26,v===3?9:7+Dt(_)*6,0,0,7),h.fill(),h.restore()}f>.3&&(h.globalAlpha=1,h.fillStyle="#fff3c4",h.beginPath(),h.arc(d*.7,u*.2,40*pt(f,.3,.4),0,7),h.fill())};return{ik(h,d){let u=Yn(d/14),f=Math.floor(u*520),m=Math.floor(d*10);m!==l&&(l=m,s.redo((x,w,S)=>c(x,w,S,u)));let _=.17*Math.sin(d*1.9),p=(u<.36?.17:u<.66?-.17:u<.82?.05:-.2)+.05*Math.sin(d*3.7),g=A(n.x+_,n.y+p,n.z+.012),v=A(.35,-.18,.9).normalize();a.position.copy(g).addScaledVector(v,.02),a.quaternion.setFromUnitVectors(A(0,1,0),v),h.grab("R",g.clone().addScaledVector(v,.17));let y=A(.3,1.12,.28);h.grab("L",y.clone().add(A(.06,-.02,.06))),o.position.copy(y),o.rotation.set(-.45,0,.2),h.grip.R=.85,h.grip.L=.7,this.q=g},look(){return this.q||n}}}},window:{clip:"window",set:"room",legs:.5,yaw:Et,at:i=>A(-1.85,0,-1.95),cam:[2.9,1.55,.75,.3,1.35],build(i,t){let e=zt(new ge(.07,16,10),Ie("cloth",2,2,{color:"#e8c94a"}),0,0,0,{s:[1.1,1,.4]});return i.add(e),{ik(n,s){let r=A(-1.5+.3*Math.sin(s*2.1),1.6+.28*Math.sin(s*1.05),-2.5);n.hand("R",r.clone().add(A(0,-.04,.1)),1),e.position.copy(r),n.grip.R=.35,this.q=r},look(){return this.q||A(-1.7,1.6,-2.5)}}}},wash:{clip:"wash",set:"kitchen",legs:1,yaw:Et*.92,at:()=>A(1.32,0,-1.27),cam:[2.4,1.6,-.95,-.55,1.2],build(i,t){let e=A(1.35,1.14,-1.92),n=zt(new Le(.006,.008,.24,12),lt("#d6eef7",.02,0,{transparent:!0,opacity:.6,envMapIntensity:3}),e.x,1.04,e.z+.02,{c:!1});i.add(n);let s=Ts([[.001,0],[.06,0],[.11,.02],[.108,.025],[.06,.007],[.001,.006]],lt("#f6f3ec",.2),0,0,0);i.add(s);let r=jh(i,14,"#e9f7fc",.03);return{ik(a,o){n.scale.x=n.scale.z=1+.2*Math.sin(o*37);let l=A(e.x,1.03,e.z+.08);s.position.copy(l),s.rotation.set(.9,0,.25*Math.sin(o*1.2)),a.hand("L",l.clone().add(A(-.12,-.02,.06)),1);let c=o*5;a.hand("R",l.clone().add(A(.02+.05*Math.cos(c),.04+.03*Math.sin(c),.1)),1),a.grip.L=.8,a.grip.R=.5,r.forEach((h,d)=>{let u=(o*1.9+Dt(d))%1;h.position.set(l.x+(Dt(d*3)-.5)*.18*u*2,l.y+.05*Math.sin(u*Et)-.12*u,l.z+(Dt(d*7)-.3)*.1*u),h.scale.setScalar(.014),h.material.opacity=.7*(1-u)})},look:()=>e.clone().add(A(0,-.1,0))}}},water:{clip:"idle",set:"garden",legs:1,cam:[2.8,1.35,-.4,.35,.9],build(i){let t=new _t,e=lt("#3f7a86",.35,.4);t.add(oe(.075,.085,.17,e,0,0,0),oe(.011,.016,.26,e,-.15,.03,0,{r:[0,0,.95],n:12}),oe(.032,.014,.03,e,-.262,.112,0,{r:[0,0,.95]}),zt(new Dn(.07,.008,8,24,Et),e,0,.085,0)),i.add(t),li(i,.42,.62,1.15);let n=[];for(let s=0;s<60;s++){let r=zt(new ge(.0065,8,6),lt("#cfeaf5",.05,0,{transparent:!0,opacity:.8,envMapIntensity:3}),0,0,0,{c:!1});i.add(r),n.push(r)}return{ik(s,r){let a=A(-.02+.04*Math.sin(r*.8),1.02,.52);t.position.copy(a),t.rotation.set(0,Et-.25,.62+.05*Math.sin(r*1.6)),t.updateMatrixWorld();let o=t.localToWorld(A(-.275,.12,0));s.grab("R",t.localToWorld(A(0,.155,0))),s.grab("L",t.localToWorld(A(.06,-.03,-.08))),s.grip.R=.95,s.grip.L=.5,n.forEach((l,c)=>{let h=(r*1.7+Dt(c))%1,d=h*.42;l.position.set(o.x+(.55+.2*(Dt(c*3)-.5))*d,o.y+.1*d-4.9*d*d,o.z+(Dt(c*5)-.5)*.35*d)})},look:()=>A(.35,.55,.6)}}},violin:{clip:"idle",set:"room",legs:1,cam:[2.35,1.5,-.4,.4,1.2],build(i){let t=new _t,e=lt("#9a4a1c",.22),n=new Gn;for(let r=0;r<=60;r++){let a=r/60*2*Et,o=Math.cos(a)*.175,l=Math.abs(Math.sin(a)),c=(o<0?.1:.083)-.036*Math.exp(-Math.pow((o+.005)/.045,2));n[r?"lineTo":"moveTo"](Math.sin(a)*c/Math.max(l,.01)*l,o)}t.add(zt(new $n(n,{depth:.028,bevelEnabled:!0,bevelSize:.004,bevelThickness:.005,bevelSegments:2}),e,0,0,-.014),jt(.024,.27,.014,lt("#191512",.35),0,.18,.03,{b:.004}),jt(.022,.1,.03,lt("#5f2c12",.35),0,.36,.01),jt(.045,.006,.02,lt("#e3c89a",.6),0,-.02,.035));for(let r=0;r<4;r++)t.add(oe(7e-4,7e-4,.43,wn(),-.007+r*.0047,.14,.043,{n:5}));i.add(t);let s=new _t;return s.add(oe(.0035,.0035,.7,lt("#4a2412",.35),0,0,.012,{n:8}),jt(.008,.66,.0012,lt("#f2ecd9",.8),0,0,-.004)),i.add(s),{ik(r,a){let o=r.wp[r.ix.head],l=r.wp[r.ix["uparm.L"]],c=A(.035,1.02,0),h=o.clone().add(A(.045,-.105,.055)),d=A(.62,-.06,.78).normalize(),u=A(-.35,.9,.25).normalize(),f=u.clone().addScaledVector(d,-u.dot(d)).normalize(),m=d.clone().cross(f);t.quaternion.setFromRotationMatrix(new ne().makeBasis(m,d,f)),t.position.copy(h).addScaledVector(d,.17).addScaledVector(f,-.03),t.updateMatrixWorld(),r.grab("L",t.localToWorld(A(0,.3,0)),1,r.wp[r.ix["uparm.L"]].clone().add(A(.1,-.6,.25))),r.grip.L=.85+.1*Math.sin(a*9);let _=Math.sin(a*2.4+Math.sin(a*.9)),p=t.localToWorld(A(0,.035,.05)),g=m.clone().multiplyScalar(-1).addScaledVector(f,.18*Math.sin(a*.8)).normalize();s.quaternion.setFromUnitVectors(A(0,1,0),g),s.position.copy(p).addScaledVector(g,.12+.22*_);let v=s.position.clone().addScaledVector(g,.32);r.grab("R",v,1,r.wp[r.ix["uparm.R"]].clone().add(A(-.6,-.15,.15))),r.grip.R=.8},look:r=>null,eyes:.5}}},piano:{clip:"piano",set:"room",seat:1,at:()=>A(0,0,.2),yaw:-.75,cam:[2.7,1.75,.62,.2,.92],build(i,t){let e=new _t,n=lt("#0f1012",.12);e.add(jt(1.45,.95,.32,n,0,.48,.72,{b:.02}),jt(1.45,.06,.3,n,0,.66,.47),jt(1.45,.1,.03,n,0,.72,.6));for(let o of[-1,1])e.add(jt(.05,.66,.28,n,o*.69,.33,.45));let s=new hn(Ss(.0225,.02,.15,.002,1),lt("#f7f4ec",.2),52),r=new hn(Ss(.012,.018,.09,.002,1),lt("#111",.3),52);e.add(s,r,jt(.6,.05,.32,lt("#241a14",.6),0,.46,-.05,{b:.02}));for(let o of[-1,1])e.add(oe(.02,.02,.45,n,o*.24,.22,-.05));e.rotation.y=-.75,e.position.set(0,0,.2),i.add(e);let a=new Ce;return{ik(o,l){let c=[];for(let[h,d]of[["L",1],["R",-1]]){let u=h==="L"?1.6:3.2,f=Math.floor(l*u),m=l*u-f,_=d*(.16+.2*Dt(f*1.7+d)),p=d*(.16+.2*Dt((f-1)*1.7+d)),g=Fe(p,_,pt(m*1.8)),v=.03*Math.sin(Yn(m*1.4)*Et);o.hand(h,e.localToWorld(A(g,.765+v,.285)),1),o.grip[h]=.35+.12*Math.sin(l*11+d),m>.55&&c.push(g)}for(let h=0;h<52;h++){let d=(h-25.5)*.0265,u=c.some(f=>Math.abs(f-d)<.05&&h%2===0);a.position.set(d,.7-(u?.008:0),.43),a.updateMatrix(),s.setMatrixAt(h,a.matrix),a.position.set(d+.013,[2,6].includes(h%7)?-1:.714,.46),a.updateMatrix(),r.setMatrixAt(h,a.matrix)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0},look:()=>e.localToWorld(A(0,.7,.42))}}},guitar:{clip:"idle",set:"room",seat:1,seatH:.47,at:()=>A(0,0,.5),cam:[2.3,1.25,-.45,.35,.92],aim:"chest",build(i){yi(i,0,.5);let t=new _t,e=lt("#c98a48",.25),n=new Gn;for(let s=0;s<=60;s++){let r=s/60*2*Et,a=Math.cos(r)*.24,o=(a<0?.19:.145)*Math.sqrt(Math.max(0,1-Math.pow(a/.24,2)))*(1-.24*Math.exp(-Math.pow((a-.045)/.06,2)));n[s?"lineTo":"moveTo"](Math.sign(Math.sin(r)||1)*o,a)}t.add(zt(new $n(n,{depth:.09,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004}),e,0,0,-.045),zt(new kn(.047,32),lt("#1a120b",.9),0,.05,.0502),jt(.05,.42,.022,lt("#3a2416",.4),0,.4,.045,{b:.006}),jt(.066,.13,.018,lt("#3a2416",.4),0,.67,.035),jt(.13,.014,.012,lt("#3a2416",.4),0,-.1,.054));for(let s=0;s<6;s++)t.add(oe(8e-4,8e-4,.72,wn(),-.018+s*.0072,.25,.062,{n:5}));return i.add(t),{ik(s,r){t.position.set(-.09,.8,.5+.27),t.rotation.set(-.14,.1,-1.12),t.updateMatrixWorld();let a=Math.sin(r*7.4)*(.6+.4*Math.sin(r*1.85));s.hand("R",t.localToWorld(A(0+.055*a,-.02,.1)).add(A(-.07,.045,-.02)),1);let o=[.42,.5,.36,.46][Math.floor(r/2)%4],l=[.46,.42,.5,.36][Math.floor(r/2)%4],c=pt(r%2/.35);s.grab("L",t.localToWorld(A(0,Fe(l,o,c),.03))),s.grip.L=.95,s.grip.R=.5},look:s=>Math.sin(s*.4)>.3?null:t.localToWorld(A(0,.4,.05))}}},drums:{clip:"drums",set:"room",seat:1,seatH:.5,at:()=>A(0,0,.2),cam:[2.9,1.55,-.45,.4,.95],build(i){let t=[],e=(a,o,l,c,h,d)=>{let u=new _t;u.add(oe(c,c,h,lt(d,.25,.2),0,0,0),oe(c*.985,c*.985,.006,lt("#f7f4ec",.5),0,h/2+.002,0),zt(new Dn(c,.008,8,40).rotateX(Et/2),wn(),0,h/2,0)),u.position.set(a,o,l),i.add(u),t.push(u)};e(0,.68,.72,.17,.14,"#a32c26"),e(-.4,.72,.78,.15,.2,"#a32c26"),e(.4,.72,.78,.15,.2,"#a32c26");let n=oe(.28,.28,.36,lt("#a32c26",.25,.2),0,.3,1.05,{r:[Et/2,0,0]});i.add(n,oe(.27,.27,.005,lt("#f7f4ec",.5),0,.3,1.235,{r:[Et/2,0,0]}),oe(.17,.17,.45,lt("#1c1c1e",.7),0,.25,.18));for(let a of[-1,1])i.add(oe(.01,.01,1.15,wn(),a*.62,.57,.75,{n:8}));let s=[-1,1].map(a=>{let o=zt(new Le(.03,.21,.022,40,1),lt("#d8a93c",.22,1),a*.62,1.15,.75);return i.add(o),o}),r=[0,1].map(()=>{let a=oe(.005,.0075,.36,Ie("plank",1),0,0,0,{n:8});return i.add(a),a});return{ik(a,o){[["L",1,0],["R",-1,.5]].forEach(([l,c,h],d)=>{let u=o*2.7+h,f=Math.floor(u),m=u-f,_=w=>{let S=Dt(w*2.3+d*7);return S<.5?A(c*.05,.755,.74):S<.8?A(c*.4,.825,.78):A(c*.55,1.165,.75)},p=_(f),g=_(f-1),v=Math.sin(Yn(m)*Et),y=g.lerp(p,pt(m,0,.75)).add(A(0,.2*v,0)),x=y.clone().add(A(-c*-.06,.05+.05*v,-.3));a.grab(l,x),a.grip[l]=.95,r[d].position.copy(y).lerp(x,.45),r[d].quaternion.setFromUnitVectors(A(0,1,0),y.clone().sub(x).normalize()),p.y>1&&m<.4&&(s[c>0?1:0].rotation.z=.12*Math.sin(m*30)*(1-m*2))})},look:()=>A(0,.78,.75)}}},kick:{clip:"kick",set:"park",legs:0,once:1,len:4.6,cam:[4.6,1.35,1.15,.85,.75],build(i,t,e){let n=nc(i,0);return{time:s=>s%4.6*.82,ik(s,r){let a=r%4.6,o=2.62,l=s.wp[s.ix["toe.R"]].clone();!this.f0||Math.abs(a-o)<.02;let c=A(-.05,.11,.62),h=.11,d;if(a<o)d=c.clone();else if(Ar.kick){d=A(),ws("kick",0,a-o,d,n.quaternion),d.add(A(c.x,0,c.z)),n.position.copy(d),this.p=d;return}else{let u=a-o,f=9.5,m=4.2,_=h+m*u-4.9*u*u,p=2*m/9.8;if(u>p){let g=u-p,v=m*.55;_=h+v*g-4.9*g*g,_<h&&(_=h+Math.max(0,.3*Math.sin((g-2*v/9.8)*8)*Math.exp(-(g-2*v/9.8)*3)))}d=A(c.x+.3*u,Math.max(h,_),c.z+f*(1-Math.exp(-u*.55))/.55)}n.position.copy(d),n.rotation.x=a<o?0:(a-o)*14,this.p=d},look(){return this.p}}}},dribble:{clip:"idle",set:"park",legs:.8,cam:[3.2,1.3,-.5,.4,.95],build(i,t,e){let n=nc(i,1),s=1.55;return{ik(r,a){let o=a*s%1,l=o<.5?Fe(.95,.12,1-Math.pow(1-o*2,1)*1+0):0,c=.12+(.95-.12)*(1-Math.pow(1-2*Math.abs(o-.5)*1,2)*1),h=.12+.83*(1-Math.pow(1-Math.abs(2*o-1),2)),d=A(-.3,h,.38);n.position.copy(d),n.rotation.x=a*3;let u=Math.max(.93,Math.min(1.12,h+.12));r.hand("R",A(-.28,Math.abs(2*o-1)>.72?h+.13:.98+.06*Math.cos(o*6.28),.3),1),r.grip.R=.12},look:()=>A(-.3,.5,.4)}}},pick:{clip:"pick",set:"room",legs:0,once:1,len:6.4,at:()=>A(0,0,.4),cam:[3.3,1.3,-.5,.35,.85],build(i){let t=new _t;return t.add(jt(.4,.28,.3,Ie("plaster",1,1,{color:"#c79a63"}),0,.14,0,{b:.006}),jt(.405,.002,.055,lt("#e0c394",.5),0,.281,0)),i.add(t),{time:e=>Math.min(e,4.2),ik(e,n){let s=Math.min(n,4.7),r=e.hold("L",A()),a=e.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=A(0,0,.4+.42),c=A(.02,0,.4+.55),h=pt(s,2.1,2.6),d=pt(s,4.9,5.4),u=l.clone();s>=2.3&&s<5.25?(u=o.clone().add(A(0,-.16,.03)),u.y=Math.max(0,u.y)):s>=5.25&&(u=(this.e||c).clone().setY(0)),s>=2.3&&s<5.25&&(this.e=u.clone()),t.position.copy(u);let f=pt(s,1.3,2.1)*(1-pt(s,5.2,5.8));e.hand("L",u.clone().add(A(.235,.15,-.04)),f),e.hand("R",u.clone().add(A(-.235,.15,-.04)),f),e.grip.L=e.grip.R=.25},look:()=>t.position.clone().add(A(0,.2,0))}}},axe:{clip:"axe",set:"park",legs:0,cam:[3.7,1.4,-.5,.35,.95],build(i){let t=new _t;t.add(oe(.013,.016,.75,Ie("plank",1),0,.35,0,{n:12}),jt(.03,.09,.17,lt("#8a2f28",.35,.6),0,.71,.03,{b:.008}),jt(.012,.1,.03,wn(),0,.71,.125,{b:.004})),i.add(t),i.add(zt(new Le(.24,.27,.4,28),Ie("bark",2,1),0,.2,.85),oe(.235,.235,.01,Ie("plank",1),0,.402,.85));let e=[-1,1].map(n=>{let s=zt(new Le(.085,.085,.32,20,1,!1,n>0?0:Et,Et),Ie("bark",1,1),0,.565,.85);return i.add(s),s});return{ik(n,s){let r=n.hold("L",A()),a=n.hold("R",A()),o=r.clone().add(a).multiplyScalar(.5),l=s%2.2/2.2,c=pt(l,.05,.55)*(1-pt(l,.62,.76)),h=A(0,Fe(.95,1.75,c),Fe(.36,.02,c)),d=A(0,Fe(-.25,.75,c),Fe(1,-.65,c)).normalize();t.position.copy(h).addScaledVector(d,-.12),t.quaternion.setFromRotationMatrix(new ne().lookAt(A(),d,A(0,1,0))).multiply(De(1,0,0,-Et/2)),t.quaternion.setFromUnitVectors(A(0,1,0),d),n.grab("R",h.clone().addScaledVector(d,.14)),n.grab("L",h.clone().addScaledVector(d,-.06)),n.grip.L=n.grip.R=1;let u=s%4.4,f=u>1.67?pt(u,1.67,1.95):0;e.forEach((m,_)=>{let p=_?1:-1;m.position.set(p*f*.34,.565+.12*Math.sin(f*Et)-f*.3*(f>.99?1:f),.85),m.rotation.z=-p*f*1.4})},look:()=>A(0,.6,.85)}}},wave:{clip:"idle",legs:1,cam:[2.7,1.45,-.3,.3,1.12],gaze:"cam",smile:.8,build(){return{ik(i,t){let e=i.wp[i.ix["uparm.R"]],n=pt(t,0,.7),s=e.clone().add(A(-.2+.13*Math.sin(t*7),.43,.2));i.hand("R",s,n,e.clone().add(A(-.5,-.05,.1))),i.grip.R=.03;let r=i.ix["hand.R"];i.turn(r,De(0,0,1,.35*Math.sin(t*7-.6)*n))}}}},clap:{clip:"idle",legs:1,cam:[2.6,1.45,-.35,.35,1.1],gaze:"cam",smile:.8,build(){return{ik(i,t){let e=t*3.1%1,n=.045+.14*Math.pow(Math.abs(Math.cos(e*Et)),1.4),s=i.wp[i.ix.spine01].clone().add(A(0,-.08+.02*Math.sin(t*3),.36));i.hand("L",s.clone().add(A(n,0,-.04)),1),i.hand("R",s.clone().add(A(-n,.01,-.04)),1),i.grip.L=i.grip.R=.05}}}},sleep:{clip:"idle",set:"bedroom",lie:1,cam:[2.7,1.75,.75,.45,.55],shut:1,build(i,t){let e=Ie("cloth",3,3,{color:"#8fa6bd",rough:.95});e.side=Me;let n=new ae(1.72,1.45,60,50).rotateX(-Et/2),s=n.attributes.position,r=s.array.slice(),a=zt(n,e,t.lie.x,.57,t.lie.z+.45);return i.add(a),{ik(o,l){let c=.5+.5*Math.sin(l*1.35);for(let h=0;h<s.count;h++){let d=r[h*3],u=r[h*3+2],f=Math.exp(-Math.pow(d/.31,4))*(.255+.018*c*Math.exp(-Math.pow((u+.55)/.3,2))-.05*pt(u,-.1,.35)*(1-pt(u,.42,.6)))+Math.exp(-Math.pow(d/.2,4)-Math.pow((u-.56)/.13,2))*.12,m=Math.max(0,Math.abs(d)-.8);s.setY(h,f+.012*Math.sin(d*14+u*5)+.01*Math.sin(u*17+d*4)-m*2.2)}s.needsUpdate=!0,n.computeVertexNormals()}}}},sit:{clip:"idle",set:"room",seat:1,at:i=>i.seat?i.seat.clone().setY(0):A(0,0,.1),seatH:.55,cam:[2.7,1.3,-.35,.3,.85],build(i,t){return t.seat||(kh(i,0,.02).position.y=(t.gy||0)+.07),{ik(e,n){for(let[s,r]of[["L",1],["R",-1]]){let a=e.wp[e.ix["shin."+s]];e.hand(s,a.clone().add(A(r*.035,.165,-.19)),1),e.grip[s]=.28}}}}},laugh:{clip:"laugh",legs:0,cam:[2.7,1.45,-.3,.35,1.12],smile:1,mouth:i=>.35+.35*Math.abs(Math.sin(i*9))},cry:{clip:"cry",legs:0,cam:[2.5,1.4,-.4,.2,1.1],sad:1,shut:.6},sad:{clip:"cry2",legs:0,cam:[2.5,1.45,-.35,.25,1.15],sad:1},angry:{clip:"angry",legs:0,cam:[2.9,1.45,-.35,.35,1.1],frown:1,talk:1},jump:{clip:"jump",legs:0,cam:[3.6,1.2,-.4,.4,.95],set:"park",smile:.6,air:1},dance:{clip:"dance2",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},dance2:{clip:"dance",legs:0,cam:[3.9,1.35,-.4,.45,.95],smile:.8},stretch:{clip:"stretch",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park"},exercise:{clip:"jacks",legs:0,cam:[3.8,1.3,-.35,.4,.95],set:"park",air:1},box:{clip:"box",legs:0,cam:[3.3,1.35,-.5,.4,.98],grip:1.15,frown:.4}},nc=(i,t)=>{let e=Tr(256,128,(s,r,a)=>{if(s.fillStyle=t?"#d9762b":"#f7f7f4",s.fillRect(0,0,r,a),t){s.strokeStyle="#2a1a10",s.lineWidth=2.5,s.beginPath(),s.moveTo(0,a/2),s.lineTo(r,a/2);for(let o=0;o<4;o++)s.moveTo(o*64,0),s.lineTo(o*64,a);s.stroke()}else{s.fillStyle="#1d1f22";for(let o=0;o<4;o++)for(let l=0;l<5;l++){s.beginPath();let c=(l+.5*(o%2))*r/5+12,h=(o+.5)*a/4,d=1/Math.max(.35,Math.sin((o+.5)/4*Et));for(let u=0;u<6;u++)s.lineTo(c+Math.cos(u*1.257)*10*d,h+Math.sin(u*1.257)*10);s.fill()}}}),n=zt(new ge(.115,36,24),new ze({map:e,roughness:.45}),0,.115,.6);return i.add(n),n};function Oa(i,t,e,n,s,r,a,o){return{ik(l,c){let[h,d]=e(c),u=typeof r=="function"?r(c):r,f=typeof a=="function"?-a(c):a*-Math.sin(c*2.2),m=l.gp;h.add(m),d.add(m);let _=d.clone().sub(h).normalize();if(l.turn(l.ix.spine05,De(1,0,0,u*.45)),l.turn(l.ix.spine03,De(1,0,0,u*.55)),l.turn(l.ix.spine03,De(0,1,0,f*.6)),l.turn(l.ix.spine01,De(0,1,0,f*.4)),i.position.copy(h),i.quaternion.setFromUnitVectors(A(0,1,0),_),o){let v=A(1,0,0).addScaledVector(_,-_.x).normalize();i.quaternion.setFromRotationMatrix(new ne().makeBasis(v,_,v.clone().cross(_)))}let p=h.clone().addScaledVector(_,n*l.H/1.75),g=h.clone().addScaledVector(_,s*l.H/1.75);l.grab("L",p),l.grab("R",g),l.grip.L=l.grip.R=.95,this.e=h,t&&t.forEach((v,y)=>{let x=(c*.9+Dt(y))%1;v.position.set(h.x+(Dt(y*3)-.5)*.5,.03+x*.16,h.z+(Dt(y*5)-.5)*.4),v.scale.setScalar(.07+x*.2),v.material.opacity=.14*Math.sin(x*Et)})},look(){return this.e||A(0,0,.8)}}}var wr=(i,t,e,n)=>oe(i,i,t,e,0,0,0,{n:10,...n}),Na=(i,t,e,n=0)=>A(n,e,t).applyQuaternion(i.wr[i.ix.head]).add(i.wp[i.ix.head]),Ua=(i,t,e,n=.5)=>{i.position.copy(t).lerp(e,n),i.quaternion.setFromUnitVectors(A(0,1,0),e.clone().sub(t).normalize())},Xh=i=>i.hold("L",A()).add(i.hold("R",A())).multiplyScalar(.5),Lf=(i,t,e,n,s,r,a,o)=>({ik(l,c){let h=Math.sin(c*a),d=Na(l,e+.004*h,n+r[1]*h,s+r[0]*h);l.grab(t,d.clone().add(A(t==="R"?-.075:.075,-.045,.03))),l.grip[t]=.85,Ua(i,l.hold(t,A()),d,.55)}}),Ax=["#c9743f","#4f86b5","#d9b04a","#5f9a6a"];Object.assign(Fi,{tower:{clip:"kick",set:"park",legs:0,once:1,len:6.4,ahead:2.1,cam:[6.6,1.6,1.25,.8,.8],build(i){let t=nc(i,0),e=Array.from({length:10},(s,r)=>{let a=jt(.3,.3,.3,lt(Ax[r%4],.7),0,0,0,{b:.012});return i.add(a),a}),n=2.62;return{time:s=>Math.min(s%6.4,3.7)*.82,ik(s,r){let a=r%6.4,o=A();ws("tower",0,Math.max(0,a-n),o,t.quaternion),t.position.copy(o).add(A(-.05,0,.62)),e.forEach((l,c)=>{ws("tower",c+1,Math.max(0,a-n),l.position,l.quaternion),l.position.add(A(-.05,0,.62))}),this.p=t.position.clone()},look(){return this.p}}}},bowl:{clip:"idle",set:"room",legs:.6,once:1,len:6.2,at:()=>A(-.1,0,-1.5),ahead:2.2,cam:[4.8,1.8,-.03,-.12,.35],smile:.7,build(i){let t=zt(new ge(.108,34,22),lt("#28407e",.18,.1));i.add(t),i.add(jt(1.15,.014,5.2,lt("#dcb57c",.3),-.15,.014,.55,{b:.002}));let e=[[0,0],[.055,0],[.06,.06],[.045,.14],[.024,.22],[.022,.26],[.033,.31],[.03,.36],[0,.38]].map(l=>new ot(l[0],l[1])),n=new fs(new hs(e.slice(1,-1)).getPoints(24),22),s=lt("#fbf8f2",.25),r=lt("#c3342c",.4),a=Array.from({length:10},()=>{let l=new _t;return l.add(zt(n,s),zt(new Le(.0235,.0245,.014,20),r,0,.235,0)),i.add(l),l}),o=1.55;return{ik(l,c){let h=c%6.2,d=l.gp,u=d.x+.02-.19,f=d.z+.62,m=pt(h,.2,.95)*(1-pt(h,1.05,1.55)),_=h<o?Fe(.25,-1,m):.55*(1-pt(h,2.1,3)),p=pt(h,.7,1.45)*(1-pt(h,1.9,2.8));l.turn(l.ix.spine05,De(1,0,0,.62*p)),l.turn(l.ix.spine03,De(1,0,0,.35*p));let g=l.wp[l.ix["uparm.R"]],v=A(u,Math.max(.2,g.y-.56*Math.cos(_)),g.z+.56*Math.sin(_));if(h<o){let x=pt(h,1.3,1.55);v.lerp(A(u,.24,f),x)}l.grab("R",v,h<2.6?1:1-pt(h,2.6,3.2)),l.grip.R=h<o?.55:.25,h<o?l.hold("R",t.position).add(A(0,-.05,.02)):(ws("bowl",0,h-o,t.position,t.quaternion),t.position.add(A(u,.022,f)));let y=Math.max(0,h-o);a.forEach((x,w)=>{ws("bowl",w+1,y,x.position,x.quaternion),x.position.add(A(u,.022,f))}),this.p=h<o?A(u,.3,f+4):t.position.clone()},look(){return this.p}}}},domino:{clip:"idle",set:"dining",legs:1,len:6,at:()=>A(.3,0,.4),cam:[2.2,1.6,-.4,.35,.98],aim:"hands",smile:.6,build(i,t){let e=t.desk,n=Array.from({length:26},(s,r)=>{let a=jt(.029,.06,.009,lt(["#f4efe4","#d8463b","#3f7fb8","#e0ab35"][r%4],.35),0,0,0,{b:.0015});return i.add(a),a});return{ik(s,r){let a=r%6,o=Math.max(0,a-1.25),l=A(0,e.y,e.z-.18);n.forEach((f,m)=>{ws("domino",m,o,f.position,f.quaternion),f.position.add(l)});let c=l.clone().add(A(.66,.055,-.02)),h=pt(a,.4,1.15)*(1-pt(a,1.6,2.4)),d=A(.52,e.y+.22,e.z-.5).lerp(c,h);s.turn(s.ix.spine05,De(1,0,0,.2)),s.hand("L",d.add(A(.07,.03,-.05)),1),s.grip.L=.45,s.hand("R",A(.05,e.y+.04,e.z-.38),1),s.grip.R=.15;let u=0;for(;u<25&&Ar.domino&&o>.3+u*.069;)u++;this.p=n[u].position.clone()},look(){return this.p},spot:A(0,e.y+.1,e.z-.15)}}},sew:{clip:"idle",set:"room",seat:1,seatH:.55,at:i=>i.seat?i.seat.clone().setY(0):A(),cam:[2.1,1.4,-.4,.35,.95],aim:"chest",build(i){let t=new ae(.34,.3,14,12),e=t.attributes.position;for(let o=0;o<e.count;o++)e.setZ(o,.02*Math.sin(e.getX(o)*22)+.015*Math.sin(e.getY(o)*31)-.35*e.getX(o)*e.getX(o));t.computeVertexNormals();let n=Ie("cloth",2,2,{color:"#c9566b"});n.side=Me;let s=zt(t,n),r=wr(.0012,.05,wn()),a=zt(new Le(9e-4,9e-4,1,6),lt("#fff",.8));return i.add(s,r,a),{ik(o,l){let c=o.gp,h=A(c.x+.05,.86,c.z+.36);s.position.copy(h),s.rotation.set(-1.05,0,.1),o.grab("L",h.clone().add(A(.13,-.02,-.02)));let d=l%2.2/2.2,u=pt(d,.25,.6)*(1-pt(d,.72,.98)),f=h.clone().add(A(-.02-.26*u,.03+.17*u,.01+.03*u));o.grab("R",f.clone().add(A(-.03,.015,-.01))),o.grip.R=.9,o.grip.L=.7,r.position.copy(f),r.rotation.set(.3,0,.9);let m=h.clone().add(A(-.02,.01,0)),_=f.distanceTo(m);a.scale.y=Math.max(.01,_),Ua(a,m,f)},look:(o,l)=>A(l.gp.x+.04,.88,l.gp.z+.36)}}},shake:{clip:"idle",legs:1,cam:[2.7,1.45,-.25,.3,1.12],smile:.9,build(i,t){return{ik(e,n){let s=e.gyaw,r=pt(n,.3,1.1)*(1-pt(n%7,5.6,6.6)*(n>5?1:0)),a=e.gp.clone().add(A(Math.sin(s)*.37,1+.035*Math.sin(n*9)*pt(n,1.1,1.4)*(1-pt(n,3.4,4))*r,Math.cos(s)*.37));e.grab("R",a,r),e.grip.R=.3+.45*r}}}},dough:{clip:"stir",set:"kitchen",at:()=>A(.5,0,-.05),legs:1,cam:[2,1.68,-.45,.4,1.08],aim:"hands",build(i){let t=A(.52,.915,.55),e=lt("#efdcb4",.75),n=zt(new ge(.12,40,26),e,t.x,t.y+.05,t.z);return i.add(n,zt(new kn(.27,40).rotateX(-Et/2),lt("#fbf7ee",.95,0,{transparent:!0,opacity:.75}),t.x,t.y+.002,t.z,{c:!1})),{ik(s,r){let a=r*.75%1,o=Math.pow(Math.sin(a*Et),2),l=.07*Math.sin(a*2*Et);n.scale.set(1.05+.22*o,.62-.24*o,1+.28*o),n.position.set(t.x,t.y+.062-.02*o,t.z+l*.5),n.rotation.y=Math.floor(r*.75)*.8+a*.2,s.turn(s.ix.spine03,De(1,0,0,.1+.12*o));for(let[c,h]of[["L",1],["R",-1]])s.hand(c,A(t.x+h*.055,t.y+.15-.055*o,t.z-.12+l),1),s.grip[c]=.35},look:()=>t.clone(),spot:t.clone().add(A(0,.1,0))}}},plant:{clip:"plant",set:"garden",legs:0,cam:[3.2,1.25,-.5,.4,.62],build(i){let t=li(i,.02,.55,.55);return t.position.y=-.1,i.add(zt(new kn(.36,28).rotateX(-Et/2),Ie("sand",2,2,{color:"#6b4a32",rough:1,bump:4}),.02,.014,.55,{c:!1})),{ik(e,n){let s=.05*Math.sin(n*2.6);for(let[r,a]of[["L",1],["R",-1]])e.hand(r,A(.02+a*(.13+s*.6),.13+.03*Math.cos(n*2.6+a),.5+s*a),.9),e.grip[r]=.4},look:()=>A(.02,.1,.55)}}},planttree:{clip:"plant",set:"field",legs:0,cam:[3.6,1.3,-.5,.4,.72],build(i){return Xl(i,.34,.5,1.25,.17).children.forEach((e,n)=>{n>0&&n<6&&(e.visible=!1)}),i.add(zt(new ge(.34,24,12),Ie("sand",2,2,{color:"#5d4029",rough:1,bump:4}),.34,-.03,.5,{s:[1,.32,1]})),{ik(e,n){let s=.05*Math.sin(n*2.2);for(let[r,a]of[["L",1],["R",-1]])e.hand(r,A(.3+a*(.15+s*.5),.16+.03*Math.cos(n*2.2+a),.45+s*a),.9),e.grip[r]=.35},look:()=>A(.34,.2,.5)}}},hat:{clip:"hat",legs:1,once:1,cam:[2.3,1.5,-.3,.35,1.3],smile:.8,build(i){let t=Ie("cloth",2,2,{color:"#2f4f77"}),e=new _t,n=zt(new ge(.105,30,16,0,7,0,Et/2),t,0,0,0,{s:[.96,.92,1.12]}),s=zt(new Le(.1,.1,.007,30,1,!1,-Et/2,Et),t,0,.004,.085,{s:[.92,1,1.05]});return e.add(n,s),i.add(e),{time:r=>Math.min(r,2.75),ik(r,a){let o=Na(r,.004,.064),l=pt(a,1.2,1.75);if(a<1.75&&a>.45){let c=Xh(r).add(A(0,.02,0));e.position.copy(c).lerp(o,l)}else e.position.copy(a<=.45?Xh(r).add(A(0,.05,.05)):o);e.quaternion.copy(r.wr[r.ix.head]),r.grip.L=r.grip.R=a<2?.7:.3}}}},fish:{clip:"idle",set:"beach",legs:1,at:()=>A(0,0,-6.6),yaw:Et*.86,cam:[4.4,1.75,.75,.35,1.05],build(i){let t=zt(new Le(.004,.013,2.3,10),Ie("plank",1,1,{color:"#8a5a34"})),e=zt(new Le(.0022,.0022,1,6),lt("#eef3f6",.4)),n=zt(new ge(.045,16,12),lt("#e0392f",.35));return i.add(t,e,n),{ik(s,r){let a=s.gp,o=.22*Math.pow(Math.max(0,Math.sin(r*.8)),8),l=A(a.x+.02,1.02,a.z-.36),c=A(.16,.62+o,-1).normalize(),h=l.clone().addScaledVector(c,2.1);t.position.copy(l).addScaledVector(c,.95),t.quaternion.setFromUnitVectors(A(0,1,0),c),s.grab("R",l.clone().addScaledVector(c,.1)),s.grab("L",l.clone().addScaledVector(c,-.13)),s.grip.L=s.grip.R=.95,n.position.set(h.x+.1,.05+.025*Math.sin(r*2.3)-o*.3,h.z-3.2),e.scale.y=n.position.distanceTo(h),Ua(e,h,n.position),this.b=n.position},look(){return this.b||A(0,0,-12)}}}},film:{clip:"idle",legs:1,cam:[2.3,1.5,-.55,-.1,1.25],build(i){let t=new _t;return t.add(jt(.155,.076,.01,lt("#15171a",.2,.4),0,0,0,{b:.004}),oe(.011,.011,.004,lt("#2b3340",.05,.6),-.055,.018,.007,{r:[Et/2,0,0]})),i.add(t),{ik(e,n){let s=.35*Math.sin(n*.55);e.turn(e.ix.spine03,De(0,1,0,s*.5));let r=Na(e,.36,-.02);t.position.copy(r),t.rotation.set(0,e.gyaw+s*.5,0),t.updateMatrixWorld(),e.grab("R",t.localToWorld(A(-.085,-.012,-.012))),e.grab("L",t.localToWorld(A(.085,-.012,-.012))),e.grip.L=e.grip.R=.6,this.p=r},look(){return this.p}}}},text:{clip:"idle",legs:1,cam:[1.9,1.5,-.4,.3,1.28],aim:"chest",build(i){let t=new _t;return t.add(jt(.074,.152,.009,lt("#15171a",.2,.4),0,0,0,{b:.004}),zt(new ae(.066,.14),new $e({color:"#dfeaf6"}),0,0,.0052,{c:!1,v:!1})),i.add(t),{ik(e,n){let s=e.wp[e.ix.spine01].clone().add(A(-.02,.02,.31).applyAxisAngle(A(0,1,0),e.gyaw));t.position.copy(s),t.rotation.set(-.75,e.gyaw+Et,0,"YXZ"),e.grab("L",s.clone().add(A(.03,-.035,0))),e.grab("R",s.clone().add(A(-.045+.012*Math.sin(n*9),-.01+.03*Math.sin(n*5.3),.012))),e.grip.L=.75,e.grip.R=.5,this.c=s},look(){return this.c}}}},teeth:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.35,.3,1.42],aim:"head",build(i){let t=new _t;return t.add(wr(.005,.17,lt("#3a9bd0",.35)),jt(.012,.028,.012,lt("#fff",.8),.007,.075,0,{b:.003})),i.add(t),{...Lf(t,"R",.118,-.032,-.005,[.02,.006],15),post(e,n){e.face[e.fi.wide]=.7,e.face[e.fi.jaw]=.09}}}},shave:{clip:"idle",set:"bedroom",legs:1,cam:[1.75,1.55,-.45,.25,1.42],aim:"head",build(i){let t=new _t;return t.add(wr(.007,.12,lt("#2c3440",.3)),jt(.042,.012,.014,wn(),0,.062,0,{b:.003})),i.add(t),Lf(t,"R",.082,-.055,-.062,[.006,.034],2.6)}},comb:{clip:"idle",set:"bedroom",legs:1,cam:[1.8,1.6,-.45,.3,1.42],aim:"head",smile:.5,build(i){let t=new _t;t.add(jt(.012,.17,.006,lt("#5a2f1c",.4),0,0,0,{b:.002}));for(let e=0;e<15;e++)t.add(jt(.03,.0025,.003,lt("#5a2f1c",.4),-.018,-.075+e*.0107,0,{b:.001}));return i.add(t),{ik(e,n){let s=n*.65%1,r=s<.7?s/.7:1-(s-.7)/.3,a=s<.7?0:.05*Math.sin((s-.7)/.3*Et),o=.55-r*1.75,l=Na(e,.06-r*.16,.135-.1*r*r+a,-.05-.035*r-a);e.grab("R",l.clone().add(A(-.035,0,.015)),1,e.wp[e.ix["uparm.R"]].clone().add(A(-.6,.05,.1))),e.grip.R=.8,Ua(t,e.hold("R",A()),l,.6)}}}},archery:{clip:"idle",set:"park",legs:1,cam:[4,1.45,.95,.6,1.05],build(i){let t=Ie("plank",1),e=new _t,n=new sr([A(0,-.72,-.18),A(0,-.45,-.03),A(0,0,0),A(0,.45,-.03),A(0,.72,-.18)]);e.add(zt(new ga(n,40,.012,8),t)),i.add(e);let s=[0,1].map(()=>{let a=zt(new Le(.0022,.0022,1,6),lt("#f4efe2",.6));return i.add(a),a}),r=new _t;return r.add(wr(.0045,.74,t),zt(new Pi(.01,.03,8),wn(),0,.385,0),jt(.028,.07,.002,lt("#c9402f",.7),0,-.33,0,{b:8e-4})),i.add(r),{ik(a,o){let l=o%5,c=pt(l,.6,2.2),h=l>2.7,d=a.gp,u=A(d.x-.62,1.36,d.z+.1),f=A(-1,.02,0).normalize(),m=u.clone().addScaledVector(f,-.22-.44*c*(h?0:1)-(h?.32*(1-pt(l,3,3.8)):0));a.turn(a.ix.spine05,De(0,1,0,-1.05)),a.grab("R",u),a.grab("L",h?u.clone().addScaledVector(f,-.5+.25*pt(l,3,4)):m),a.grip.R=.95,a.grip.L=h?.3:.9,e.position.copy(u),e.rotation.set(0,-Et/2,0);let _=h?u.clone().addScaledVector(f,-.18):m;s.forEach((v,y)=>{let x=u.clone().add(A(.18,y?.72:-.72,0));v.scale.y=x.distanceTo(_),Ua(v,x,_)});let p=h?(l-2.7)*22:0,g=_.clone().addScaledVector(f,.35+p);r.visible=l>.35&&p<30,r.position.copy(g),r.quaternion.setFromUnitVectors(A(0,1,0),f)},look:(a,o)=>A(o.gp.x-6,1.4,o.gp.z)}}},rake:{clip:"idle",set:"garden",legs:1,cam:[4.1,1.45,-.35,.4,.82],build(i){let t=new _t,e=Ie("plank",1),n=lt("#4e6a45",.5,.4);t.add(oe(.012,.012,1.5,e,0,.79,0,{n:12}),jt(.36,.022,.022,n,0,.05,0,{b:.006}));for(let o=0;o<11;o++)t.add(oe(.004,.003,.09,n,-.17+o*.034,.005,.012,{n:6}));i.add(t);let s=new hn(new kn(.035,7),lt("#c9812f",.8,0,{side:Me}),70),r=new Ce,a=new Lt;for(let o=0;o<70;o++)r.position.set((Dt(o)-.5)*1.5,.03+.03*Dt(o*2),.55+Dt(o*3)*.8),r.rotation.set(-1.4+Dt(o*5)*.8,Dt(o*7)*6,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,a.set(["#c9812f","#a8542a","#d9a93f"][o%3]));return s.castShadow=!0,i.add(s),Oa(t,null,o=>{let l=o*.55%1,c=l<.62?pt(l,0,.62):1-pt(l,.62,1);return[A(-.03,.05+(l>.62?.12*Math.sin((l-.62)/.38*Et):0),1.25-.6*c),A(.16,1.2,.28-.05*c)]},1.18,.74,.24,.05)}},vacuum:{clip:"idle",set:"room",legs:1,at:()=>A(-.2,0,.9),cam:[4.1,1.45,-.35,.4,.82],build(i){let t=new _t,e=lt("#b43a34",.3),n=lt("#22252a",.4);return t.add(oe(.014,.014,1.12,wn(),0,.6,0,{n:14}),jt(.3,.07,.2,n,0,.035,.02,{b:.02}),oe(.06,.07,.34,e,0,.42,.05),jt(.03,.16,.03,n,0,1.17,-.02,{b:.01})),i.add(t),Oa(t,null,s=>{let r=Math.sin(s*1.7);return[A(-.05+.3*Math.sin(s*.5),0,.85+.3*r),A(.14,1.05,.3+.12*r)]},1.13,.8,.22,.05)}},iron:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.1),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i){i.add(jt(1.25,.035,.36,Ie("cloth",4,2,{color:"#d8dde4"}),0,.88,.66,{b:.015}));for(let r of[-1,1])i.add(oe(.013,.013,1.12,wn(),0,.44,.66,{r:[0,0,r*.72],n:10}));let t=Ie("cloth",4,2,{color:"#6d9ac4"});i.add(jt(.62,.012,.42,t,.02,.905,.66,{b:.005}));let e=new _t,n=new Gn;n.moveTo(-.05,-.1),n.lineTo(.05,-.1),n.quadraticCurveTo(.055,.04,0,.13),n.quadraticCurveTo(-.055,.04,-.05,-.1),e.add(zt(new $n(n,{depth:.05,bevelEnabled:!0,bevelSize:.005,bevelThickness:.005}).rotateX(-Et/2),lt("#e6e9ee",.3)),jt(.024,.024,.13,lt("#2f6fa8",.4),0,.105,.02,{b:.01}),jt(.024,.06,.02,lt("#2f6fa8",.4),0,.075,.07,{b:.006})),i.add(e);let s=Qh(i,A(0,.94,.66),7,.8);return{ik(r,a){let o=.2*Math.sin(a*1.5),l=.66+.09*Math.sin(a*.75);e.position.set(o,.915,l),e.rotation.y=-Et/2+.12*Math.cos(a*.75),e.updateMatrixWorld(),r.turn(r.ix.spine03,De(1,0,0,.12)),r.grab("R",e.localToWorld(A(0,.108,.02))),r.hand("L",A(.27,.94,.52),1),r.grip.R=.95,r.grip.L=.15,s(a),this.p=e.position},look(){return this.p},spot:A(0,1,.62)}}},wipe:{clip:"idle",set:"dining",legs:1,at:()=>A(0,0,.44),cam:[2.5,1.55,-.45,.35,1.02],aim:"hands",build(i,t){let e=t.desk||A(0,.75,.95),n=jt(.15,.022,.12,Ie("cloth",2,2,{color:"#e0b83f"}),0,0,0,{b:.01});return i.add(n),{ik(s,r){let a=A(-.05+.27*Math.cos(r*2.2),e.y+.012,e.z-.17+.09*Math.sin(r*2.2)+.03*Math.sin(r*.6));n.position.copy(a),n.rotation.y=.3*Math.sin(r*2.2),s.turn(s.ix.spine05,De(1,0,0,.22)),s.turn(s.ix.spine03,De(1,0,0,.16)),s.hand("R",a.clone().add(A(0,.055,-.1)),1),s.hand("L",A(.34,e.y+.05,e.z-.33),1),s.grip.R=.25,s.grip.L=.15,this.p=a},look(){return this.p},spot:A(0,e.y+.1,e.z-.1)}}},pray:{clip:"idle",legs:1,cam:[2.2,1.48,-.35,.3,1.2],shut:.8,build(){return{ik(i,t){let e=i.wp[i.ix.spine01].clone().add(A(0,.03+.004*Math.sin(t*1.2),.27).applyAxisAngle(A(0,1,0),i.gyaw));for(let[n,s]of[["L",1],["R",-1]]){let r=A(s*.085,0,0).applyAxisAngle(A(0,1,0),i.gyaw);i.hand(n,e.clone().add(r),1,i.wp[i.ix["uparm."+n]].clone().add(A(s*.2,-.7,-.05))),i.grip[n]=.12}i.turn(i.ix.head,De(1,0,0,.22))}}}},umbrella:{clip:"walk",go:1,set:"street",cam:[4.1,1.45,.95,.4,1.1],travel:1,build(i){let t=new _t,e=new ge(.62,8,8,0,7,0,1.12),n=Ie("cloth",3,3,{color:"#b5342f"});return n.side=Me,t.add(zt(e,n,0,.32,0,{s:[1,.8,1]}),wr(.008,.95,lt("#2a2320",.4))),t.children[1].position.y=.36,i.add(t),{ik(s,r){let a=s.gdir||0,o=s.wp[s.ix["uparm.R"]].clone().add(A(.07,-.2+.012*Math.sin(r*5.7),.3).applyAxisAngle(A(0,1,0),a));s.grab("R",o),s.grip.R=.95,t.position.copy(o),t.rotation.set(.1,0,.03*Math.sin(r*2.8))}}}},swat:{clip:"swat",legs:.8,cam:[2.7,1.5,-.4,.35,1.18],build(i){let t=zt(new ge(.006,8,6),lt("#111",.5));return i.add(t),{ik(e,n){let s=Na(e,.3,.02);t.position.copy(s).add(A(.2*Math.sin(n*2.9)+.05*Math.sin(n*17),.13*Math.sin(n*3.7)+.03*Math.sin(n*23),.1*Math.cos(n*2.3))),this.p=t.position},look(){return this.p}}}},baby:{clip:"idle",legs:1,cam:[2.1,1.5,-.4,.3,1.2],smile:.9,build(i){let t=new _t,e=Ie("cloth",3,3,{color:"#f2d9b8"});t.add(zt(new cs(.075,.2,8,24).rotateZ(Et/2),e,.02,0,0,{s:[1,.95,1]}),zt(new ge(.057,26,20),lt("#d9a27c",.6),-.165,.03,.012),zt(new ge(.0615,26,18,0,7,0,1.5),lt("#e9bf8f",.9),-.172,.034,.004,{r:[0,0,.9]}));for(let n of[-1,1])t.add(zt(new Dn(.008,.0014,6,14,Et),lt("#5a3324",.8),-.168+n*.019,.034,.0675,{r:[0,0,Et],c:!1}));return i.add(t),{ik(n,s){let r=n.wp[n.ix.spine01].clone().add(A(0,-.07,.21)),a=.09*Math.sin(s*1.5);n.turn(n.ix.spine05,De(0,1,0,a)),t.position.copy(r).add(A(a*.4,.01*Math.sin(s*3),0)),t.rotation.set(-.35,0,-.16+a*.4),n.hand("R",t.position.clone().add(A(.07,-.075,-.02)),1,n.wp[n.ix["uparm.R"]].clone().add(A(-.3,-.6,.1))),n.hand("L",t.position.clone().add(A(-.03,-.085,.05)),1,n.wp[n.ix["uparm.L"]].clone().add(A(.35,-.6,.05))),n.grip.L=n.grip.R=.45,this.c=t.position},look(){return this.c.clone().add(A(-.15,.04,.02))}}}},throw:{clip:"throw",set:"park",legs:0,once:1,cam:[4.6,1.4,1.05,.75,.95],build(i){let t=nc(i,1);return t.scale.setScalar(.72),qh(t,3.4,1.5,A(-.15,.32,1),9,0,"throw")}},frisbee:{clip:"frisbee",set:"beach",legs:0,once:1,cam:[4.6,1.4,.85,.6,.95],build(i){let t=zt(new Le(.13,.125,.022,36),lt("#e2542f",.35));return i.add(t),qh(t,4.6,1.9,A(-.1,.2,1),7,1)}},pitch:{clip:"pitch",set:"park",legs:0,once:1,cam:[4.4,1.4,1,.7,.95],build(i){let t=zt(new ge(.037,20,14),lt("#f8f6f0",.6));return i.add(t),qh(t,5,2.85,A(0,.1,1),16,0,"pitch")}},toss:{clip:"idle",set:"park",legs:1,cam:[2.8,1.45,-.4,.35,1.1],smile:.7,build(i){let t=zt(new ge(.04,22,16),lt("#d8382f",.4));return i.add(t),{ik(e,n){let s=n%1.15/1.15,r=e.gp,a=A(r.x-.2,1.08,r.z+.36);e.grab("R",a.clone().add(A(0,s<.14?-.06+s*.9:s>.88?-(s-.88)*.5:0,0)));let o=Yn((s-.12)/.78);t.position.copy(a).add(A(0,.045+3*o*(1-o)*.72,0)),(s<.12||s>.9)&&t.position.copy(e.hold("R",A())).add(A(0,.04,0)),e.grip.R=.35,this.p=t.position},look(){return this.p}}}},golf:{clip:"golf",set:"park",legs:0,once:1,cam:[4,1.35,-.35,.2,.9],build(i){let t=new _t;t.add(wr(.007,.98,wn()),jt(.1,.035,.045,lt("#2b2f36",.3,.6),.03,-.49,.01,{b:.01}),oe(.011,.012,.24,lt("#1b1b1d",.8),0,.4,0)),i.add(t);let e=zt(new ge(.0215,16,12),lt("#fff",.4),0,.022,.55);return i.add(e),{time:n=>n%5.2*.95,ik(n,s){let r=s%5.2,a=Xh(n),o=n.wp[n.ix.spine01],l=a.clone().sub(o).normalize();l.y>-.2;let c=r*.95,h=l.clone().lerp(A(0,-1,.22),c<1.5?.65:.12).normalize();t.position.copy(a).addScaledVector(h,.32),t.quaternion.setFromUnitVectors(A(0,1,0),h.clone().negate()),n.grab("L",a.clone().addScaledVector(h,-.03)),n.grab("R",a.clone().addScaledVector(h,.06)),n.grip.L=n.grip.R=.98;let d=r-2.95;d>0?e.position.set(d*17,.022+d*9-4.9*d*d*1.2,.55):e.position.set(0,.022,.55),e.visible=e.position.y>0}}}},weights:{clip:"idle",set:"room",legs:1,at:()=>A(0,0,.5),cam:[4.3,1.4,-.35,.35,1.22],frown:.4,build(i){let t=new _t,e=lt("#1d1f23",.5,.3);t.add(oe(.014,.014,1.7,wn(),0,0,0,{r:[0,0,Et/2],n:14}));for(let n of[-1,1])for(let[s,r]of[[.7,.2],[.75,.16]])t.add(oe(r,r,.045,e,n*s,0,0,{r:[0,0,Et/2],n:36}));return i.add(t),{ik(n,s){let r=s%3.4/3.4,a=pt(r,.08,.42)*(1-pt(r,.62,.95)),o=n.gp,l=n.H*(.83+.345*a),c=o.z+.2-.13*a;t.position.set(o.x,l+.004*Math.sin(s*30)*a,c);for(let[h,d]of[["L",1],["R",-1]])n.grab(h,A(o.x+d*.31,l,c),1,n.wp[n.ix["uparm."+h]].clone().add(A(d*.45,-.5,.2))),n.grip[h]=1.05}}}},flex:{clip:"flex",legs:0,cam:[3.3,1.4,-.35,.35,1.02],grip:1.1},scared:{clip:"scared",legs:.7,cam:[2.6,1.48,-.35,.3,1.15],scare:1},cold:{clip:"cold",legs:.7,set:"park",cam:[2.6,1.48,-.35,.3,1.15],sad:.3,build(i){return{ik(t,e){t.turn(t.ix.spine03,De(0,0,1,.012*Math.sin(e*48)))}}}},joy:{clip:"joy",legs:.6,cam:[3.1,1.42,-.35,.35,1.08],smile:1.3},argue:{clip:"argue",legs:.8,cam:[2.6,1.46,-.3,.3,1.15],frown:1,talk:1},hang:{clip:"idle",set:"room",legs:1,yaw:Et,at:()=>A(-.42,0,-1.95),cam:[2.9,1.6,.7,.3,1.4],build(i){let t=new _t;return t.add(jt(.36,.46,.03,Ie("plank",1),0,0,0),zt(new ae(.29,.39),lt("#e9d9b0",.8),0,0,.018),oe(.07,.07,.002,lt("#cf5b3c",.8),.07,.03,.02,{r:[Et/2,0,0]})),i.add(t),{ik(e,n){let s=n%9,r=pt(s,.3,1.8),a=.09*Math.sin(s*2.6)*(1-pt(s,3.2,5.6))*r,o=A(-.36,Fe(1.25,1.62,r),Fe(-2.25,-2.55,r));t.position.copy(o),t.rotation.set(0,0,a),t.updateMatrixWorld();let l=pt(s,6.2,7.4);for(let[c,h]of[["L",-1],["R",1]])e.grab(c,t.localToWorld(A(h*.185,-.03,.02)),1-l),e.grip[c]=.5},look:()=>A(-.36,1.58,-2.55)}}},march:{clip:"march",set:"street",legs:0,cam:[3.9,1.35,-.5,.35,.95],grip:.9},yoga:{clip:"yoga",set:"park",legs:0,cam:[3.6,1.1,-.9,-.3,.5],build(i){return i.add(jt(.75,.012,2.1,lt("#7a5aa8",.9),0,.02,.1,{b:.005})),{ik(t){t.grip.L=t.grip.R=.05}}}},lunge:{clip:"lunge",set:"park",legs:0,cam:[3.8,1.25,-.5,.35,.85],grip:.8},taichi:{clip:"taichi",set:"park",legs:0,cam:[3.9,1.35,-.35,.4,.95],grip:.12},hop:{clip:"hop",set:"park",legs:0,cam:[3.7,1.25,-.4,.4,.9],air:1,smile:.8},traffic:{clip:"traffic",set:"street",legs:.4,cam:[3.6,1.45,-.35,.3,1.05],grip:.08}});function qh(i,t,e,n,s,r,a){let o=null,l=null;return{time:c=>c%t,ik(c,h){let d=h%t;if(d<e){c.hold("R",i.position),i.position.y+=r?.02:.03,c.grip.R=.7;let u=c.gp;o=A(u.x-.25,(c.gy||0)+1.65,u.z+.45),e-d<.12&&i.position.lerp(o,pt(1-(e-d)/.12))}else{let u=d-e,f=n.clone().normalize(),m=o||A(-.25,1.65,.45);if(a&&Ar[a]){ws(a,0,u,i.position,i.quaternion),i.position.add(A(m.x,0,m.z)),c.grip.R=.15,this.p=i.position;return}i.position.copy(m).addScaledVector(f,s*u),i.position.y-=(r?.9:4.9)*u*u,i.position.y=Math.max(i.position.y,.1),c.grip.R=.15}i.rotation.y=r?h*18:0,i.rotation.x=r?.1:h*9,this.p=i.position},look(){return this.p}}}function Df(i,t,e,n,s){let r=/code|program|develop|software|app/.test(s||"");i.fillStyle=r?"#12161f":"#fff",i.fillRect(0,0,t,e),i.fillStyle=r?"#1d2432":"#e8ecf2",i.fillRect(0,0,t,30);let a=0,o=11,l=Math.max(0,Math.floor(n/34)-o+2);for(let c=0;c<o;c++){let h=c+l,d=20+Math.floor(Dt(h*3.3)*16),u=Math.min(d,n-h*34);if(u<=0)break;let f=26+(r?Math.floor(Dt(h)*3)*22:0);for(let m=0;m<u;m++){let _=Math.floor(m/5),p=Dt(h*13+_);i.fillStyle=r?["#7fd1ff","#ffb86b","#9be38a","#d7deea"][p*4|0]:"#30353d",Dt(h*7+m)>.13&&i.fillRect(f,52+c*31,10,r?5:4),f+=14}(c===o-1||n-h*34<d)&&(i.fillStyle=r?"#fff":"#1f5fd0",n%10<6&&i.fillRect(f+2,42+c*31,3,18))}}function Nf(i,t,e){let n=String(t||"").toLowerCase(),s=i.board,r=1650,a=640,o=[],l=(..._)=>o.push(_),c=(_,p,g,v,y=1)=>{let x=_;for(let w=0;w<v;w++){let S=[],M=22*y;for(let b=0;b<=5;b++)S.push(x+M*(b/5)*.8,p-13*y*Math.abs(Math.sin(b*1.4+w*2.3))-(Dt(w*3.1)>.6&&b===1?13*y:0));o.push(S),x+=M+(Dt(w*5)>.78?16*y:3)}},h=(_,p,g,v,y,x=g)=>{let w=[];for(let S=0;S<=28;S++){let M=v+(y-v)*S/28;w.push(_+Math.cos(M)*g,p+Math.sin(M)*x)}o.push(w)},d=[];if(/math|algebra|number|geometry|equation|calcul/.test(n)){d=[["a\xB2 + b\xB2 = c\xB2",90,120,74]],l(180,540,180,240),l(180,240,600,540),l(600,540,180,540),l(180,500,220,500,220,540),l(820,200,1200,200),l(820,540,820,170),l(780,500,1280,500);{let _=[];for(let p=0;p<=40;p++)_.push(820+p*11,500-Math.pow(p/40,2)*300);o.push(_)}d.push(["a",130,400,54],["b",380,600,54],["c",420,370,54],["y = x\xB2",1290,240,56])}else if(/scien|biolog|cell|chem|physic|plant/.test(n)){d=[["Cell",90,120,78]],h(480,350,260,0,6.283,190),h(480,350,80,0,6.283,64),h(500,356,26,0,6.283);for(let _=0;_<5;_++)h(330+_*75,240+_*97%220,30,0,6.283,15);l(570,330,860,220),l(720,470,890,500),d.push(["nucleus",880,230,54],["membrane",905,515,54]),h(1370,330,34,0,6.283);for(let _=0;_<3;_++){let p=[];for(let g=0;g<=40;g++){let v=g/40*6.283,y=Math.cos(v)*170,x=Math.sin(v)*56,w=_*1.047;p.push(1370+y*Math.cos(w)-x*Math.sin(w),330+y*Math.sin(w)+x*Math.cos(w))}o.push(p)}}else if(/english|alphabet|letter|grammar|language|bangla/.test(n))d=[["A a",110,230,150],["B b",470,230,150],["C c",830,230,150],["The cat sat on the mat.",110,470,80]],l(100,500,1e3,500),l(1200,180,1500,180,1500,420,1200,420,1200,180);else if(/histor|geograph|map|world|earth/.test(n)){d=[["The Earth",90,120,74]],h(470,370,210,0,6.283);for(let _ of[.35,.7])h(470,370,210*_,0,6.283,210);l(260,370,680,370),l(290,270,650,270),l(290,470,650,470),d.push(["equator",730,385,54]),l(690,370,720,370)}else if(/code|program|comput/.test(n))d=[["for i in range(3):",100,170,72],["    print(i)",100,280,72],["0",980,170,72],["1",980,270,72],["2",980,370,72]];else{let _=String(t||"").replace(/[^\p{L}\p{N} ,.!?'-]/gu,"").trim().slice(0,26);d=[[_?_[0].toUpperCase()+_.slice(1):"Lesson 1",90,130,80]],l(90,160,90+Math.max(300,_.length*40),160),c(90,270,0,26,1.25),c(90,360,0,22,1.25),c(90,450,0,24,1.25),h(1330,320,130,0,6.283),l(1330,190,1330,320,1440,390)}let u=_=>{let p=[0,0];return s.redo(g=>{g.globalAlpha=1,g.fillStyle="#1f4037",g.fillRect(0,0,r,a);for(let y=0;y<14;y++)g.fillStyle="rgba(255,255,255,.012)",g.beginPath(),g.ellipse(Dt(y)*r,Dt(y*2)*a,260,60,Dt(y)*3,0,7),g.fill();g.strokeStyle=g.fillStyle="#f3f1e8",g.lineWidth=5,g.lineCap=g.lineJoin="round",o.items||(o.items=[...o.map(y=>{let x=0,w=y[0];for(let S=2;S<y.length;S+=2)x+=Math.hypot(y[S]-y[S-2],y[S+1]-y[S-1]),w=Math.min(w,y[S]);return{p:y,l:Math.max(x,1),x:w}}),...d.map(y=>({w:y,l:y[0].length*y[3]*.75,x:y[1]}))].sort((y,x)=>Math.floor(y.x/420)-Math.floor(x.x/420)||(x.w?1e6-x.w[2]:x.l)-(y.w?1e6-y.w[2]:y.l)));let v=_*o.items.reduce((y,x)=>y+x.l,0);for(let y of o.items){if(v<=0)break;if(y.w){let x=y.w,w=Math.min(x[0].length,Math.ceil(v/y.l*x[0].length));g.font=`${x[3]}px "Segoe Print","Comic Sans MS","Noto Sans Bengali",cursive`,g.fillText(x[0].slice(0,w),x[1],x[2]);let S=Math.min(1,v/y.l)*x[0].length;p=[x[1]+g.measureText(x[0].slice(0,w-1)).width+(S-w+1)*x[3]*.5,x[2]-x[3]*.3*Math.abs(Math.sin(v*.05))]}else{let x=y.p,w=Math.min(v,y.l);g.beginPath(),g.moveTo(x[0],x[1]);for(let S=2;S<x.length&&w>0;S+=2){let M=Math.hypot(x[S]-x[S-2],x[S+1]-x[S-1])||1,b=Math.min(1,w/M),I=x[S-2]+(x[S]-x[S-2])*b,C=x[S-1]+(x[S+1]-x[S-1])*b;g.lineTo(I,C),p=[I,C],w-=M}g.stroke()}v-=y.l}}),[(p[0]/r-.5)*i.bw,(.5-p[1]/a)*1.28]},f=-1,m=[0,0];return e&&u(1),_=>{let p=Math.round(_*150);return p!==f&&(f=p,m=u(p/150)),m}}var Uf={day:[1,"#fff4e2",3.1,"#dfe9f5","#9b8a76",1.15,1],sunset:[1.05,"#ffb877",3.2,"#c9b6d6","#9a6f56",.95,1],night:[.92,"#ffd9a8",1.7,"#5a6d9c","#3a3440",.85,.6],storm:[1.05,"#e6edf2",1.5,"#b9c6cf","#6d6a63",1.25,.1],mist:[1,"#fff6ea",2,"#dfe6e8","#9a948a",1.3,.4]};async function Rx(i){for(let[t,e]of i.cast.entries())await zf(e.id,e.look||{},i.cast.slice(0,t).filter(n=>Er(n.id,n.look)===Er(e.id,e.look)).length);return Vf(i)}function Vf(i){Fh(i.seed||7);let t=new _t,e=new ls;t.userData={};let n=Fi[i.cast[0]?.acts[0]?.a]||Fi.stand,s=i.time||"day",r=/park|garden|field|street|beach|market/.test(i.set);{let y=i.cast.flatMap(x=>x.acts).map(x=>Fi[x.a]).find(x=>x&&/kitchen|dining|classroom|office|bedroom/.test(x.set||"")&&x!==Fi.drink);y&&i.set!==y.set&&!(/^(cafe|library)$/.test(i.set)&&/dining|office/.test(y.set))&&(i.set=y.set)}Cx(i.set)(t,{time:s,night:s==="night",dusk:s==="sunset",low:i.low,...i.opt}),e.add(t);let a=t.userData,o=s==="night"&&i.set==="street"?[1.15,"#ffd2a0",3,"#7d86b8","#6b5a48",1.7,.8]:s==="night"&&r?[1.1,"#c6d4ff",2,"#6f82b8","#3d4456",1.5,.3]:Uf[s]||Uf.day,l=new lr(o[1],r?o[2]*1.15:o[2]*.72),c=new xa(o[3],o[4],r?o[5]*1.1:o[5]*.95),h=new lr(r?o[3]:s==="night"?"#8ea6e0":"#eaf2ff",r?.5:1.25);l.castShadow=!0,l.shadow.mapSize.set(2048,2048);let d=r?5.5:3.4;if(Object.assign(l.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:.5,far:30}),l.shadow.bias=-35e-5,l.shadow.normalBias=.012,l.shadow.radius=r?2.5:5,e.add(l,l.target,c,h,h.target),a.lamp&&!r){let y=new Ma("#ffc27a",s==="night"?7:2.6,7,2);y.position.copy(a.lamp),e.add(y)}let u=i.weather;if(r){let y={mist:.045,storm:.02,sunset:.008,night:.012}[s]||.0045;e.fog=new $r(_i[s==="day"?"day":s][2],y)}let f=new mr(gn),m=new ls;if(r)xr(m,null,s);else{m.background=new Lt("#8f8a82").multiplyScalar(s==="night"?.25:.75);let y=(x,w,S,M,b,I,C)=>{let L=new tn(new ae(M,b),new $e({color:new Lt(I).multiplyScalar(C),side:Me}));L.position.set(x,w,S),L.lookAt(0,0,0),m.add(L)};y(2,2,-5,3,3,s==="night"?"#3a4a78":"#dcecff",s==="night"?1:7),y(-4,4,4,3,2,"#fff1dc",4.5),y(4,3,3,2,2,"#fff",2),y(0,-3,0,9,9,"#6b5a48",.7)}let _=f.fromScene(m,.03,.1,300);e.environment=_.texture,e.environmentIntensity=r?.62:.6,f.dispose();let p=[];for(let y of i.cast){let x=ec[Er(y.id,y.look||{},p.filter(S=>Er(S.c.id,S.c.look||{})===Er(y.id,y.look||{})).length)];if(!x)throw Error("person "+y.id);e.add(x.group);let w=[];for(let S of y.acts){let M=Fi[S.a]||Fi.stand,b=new _t;e.add(b);let I=M.build?M.build(b,a,{obj:S.obj||""}):{};w.push({D:M,b:I,pg:b,x:S})}p.push({a:x,c:y,parts:w})}let g=new Mn(32,1,.08,r?400:40),v={sc:e,g:t,U:a,sun:l,rim:h,L:p,cam:g,sp:i,out:r,K:o,last:-9};return v.free=()=>{for(let y of p)y.a.group.parent===e&&e.remove(y.a.group);e.traverse(y=>{if(y.isMesh||y.isSprite){y.geometry?.dispose?.();for(let x of[].concat(y.material||[])){if(!p.some(w=>Object.values(w.a.mats).includes(x)))for(let w of["map","bumpMap"])x[w]?.isCanvasTexture&&x[w]!==Kh&&x[w].dispose();x.dispose?.()}}}),_.dispose()},v}var Cx=i=>xi[i]||xi.room,bs=Sr(),Yh=Sr();function Ff(i,t,e,n,s){let r=e.time?e.time(n):n,a=Mx(t.clip,r,{once:t.once,rate:s.rate});if(t.calm&&(Ki.idle.at(3+Math.sin(n*.4)*1.5,Es),Ql(a,Es,t.calm,a)),t.legs&&Sx(a,n,t.legs),t.lie){for(let o of Gf)a.q[o].identity();for(let[o,l]of[["L",1],["R",-1]])for(let c of["Arm","ForeArm","Hand"])a.q[Fn[o+c]].copy(De(0,0,1,-l*1.5))}return t.seat&&bx(a,t.seatH||.48,i.hip),a}var tc=(i,t)=>.55*Math.sin(i*1.1+t)+.3*Math.sin(i*2.3+t*2)+.15*Math.sin(i*3.7+t*3);function Ix(i,t,e,n,s={}){for(let O of i.L)O.a.group.parent!==i.sc&&i.sc.add(O.a.group);let r=n-i.last,a=r>0&&r<.2;i.last=n,Ui.t.value=n,Ui.w.value=i.sp.time==="storm"?3:1;let o=i.U,l=[],c=null,h=0;i.L.forEach((O,dt)=>{let K=O.a,At=O.c,St=O.parts.findIndex(et=>n<et.x.t1);St<0&&(St=O.parts.length-1);let Bt=O.parts[St],Ot=Bt.D,Ut=Math.max(0,n-Bt.x.t0)+(Bt.x.ph||0);O.parts.forEach((et,ct)=>et.pg.visible=ct===St||ct===St+1&&!1);let ee=(At.at?A(...At.at):Ot.at?Ot.at(o):o.stand&&!Ot.go?o.stand.clone():A()).clone(),se=(At.yaw??0)+(Ot.yaw||0);ee.y=o.gy||0,Ot.seat&&!At.at&&!Ot.at&&ee.copy(o.seat?o.seat.clone().setY(0):A()),K.grip.L=K.grip.R=typeof Ot.grip=="number"?Ot.grip:.28,K.face.fill(0);let nt=Ff(K,Ot,Bt.b,Ut,{rate:1});bs.p.copy(nt.p),nt.q.forEach((et,ct)=>bs.q[ct].copy(et));let xt=0,mt=null;if(Ot.go){let et=Ki[Ot.clip].sp*K.hip;if(xt=et*n,!i.out){let ct=i.sp.set==="classroom"?1.6:1.75,X=2*ct/et,$=Math.floor(Ut/X),ft=Ut-$*X,P=-ct+ft*et,j=$%2?-1:1,Z=.7,Mt=ft<Z/2&&$?.5+ft/Z:ft>X-Z/2?(ft-X+Z/2)/Z:0,yt=i.sp.set==="kitchen"?1.75:i.sp.set==="classroom"?-.75:1.15,vt=j*Et/2;ft<Z/2&&$?vt=j*Et/2-j*Et*(1-pt(Mt))*1:ft>X-Z/2&&(vt=j*Et/2-j*Et*pt(Mt)),mt=[A(j*P,0,yt),vt],xt=0}}let Rt=O.parts[St-1];if(Rt&&Ut<.6&&!!Rt.D.seat==!!Ot.seat){let et=Ff(K,Rt.D,Rt.b,n-Rt.x.t0,{});Yh.p.copy(et.p),et.q.forEach((ct,X)=>Yh.q[X].copy(ct)),Ql(Yh,bs,pt(Ut/.6),bs)}O.trav=xt;let wt=i.sp.set==="beach"&&Ot.go,Qt=wt?Et/2:0,Ft=mt?mt[0]:ee.clone().add(A(Math.sin(Qt)*xt,0,Math.cos(Qt)*xt));if(At.off&&Ft.add(A(...At.off)),Bt.b.off&&Ft.add(Bt.b.off(Ut)),dt===0&&(h=xt),Ot.lie){K.pose(bs,A(),0,{stay:1});for(let P of["L","R"]);K.group.position.set(0,0,0);let et=De(1,0,0,-Et/2),ct=o.lie,X=K.wp[0].clone(),$=.5+.5*Math.sin(Ut*1.35);for(let P=0;P<K.B.length;P++)K.wr[P].premultiply(et),K.wp[P].sub(X).applyQuaternion(et).add(A(ct.x,ct.y+.03,ct.z+.12));let ft=K.ix.head;K.turn(K.ix.neck01,De(1,0,0,.28)),K.turn(ft,De(0,0,1,0))}else K.pose(bs,Ft,mt?mt[1]:se+Qt,{stay:Ot.go?1:0});if(K.gy=ee.y,K.gp=Ft,K.gyaw=mt?mt[1]:se+Qt,K.gdir=K.gyaw,!Ot.lie){let et=K.feet(ee.y);if(Ot.air){let ct=i.L[dt],X=ct.lo;if(X==null){let $=Ki[Ot.clip];X=1e9;let ft=K.wp.map(P=>P.clone());for(let P=0;P<$.len;P+=.12)$.at(P,Es),K.pose(Es,Ft,se,{}),X=Math.min(X,K.feet(ee.y));ct.lo=X,K.pose(bs,Ft,se+Qt,{})}K.lift(-X)}else Ot.seat?et<0&&K.lift(0):K.lift(-et)}if(Ot.seat&&!Ot.lie)for(let et of["L","R"]){let ct=K.wp[K.ix["foot."+et]],X=K.J[K.ix["foot."+et]].y+ee.y;if(Math.abs(ct.y-X)>.004){let $=ct.clone().setY(X);K.ik("thigh."+et,"shin."+et,"foot."+et,$,1,K.wp[K.ix["shin."+et]].clone().add(A(0,.1,.5).applyAxisAngle(A(0,1,0),se)))}}Bt.b.ik?.(K,Ut);let pe=Rt&&Ut<.35,me=K.wp[K.ix.head],Ee=i.cam.position,F=Bt.b.look?.(Ut,K);F&&dt===0&&(c=F);let We=At.see!=null&&i.L[At.see]?.a.wp[K.ix.head],fe=Ot.gaze==="cam"||At.talk;F?K.look(F,.75):We?K.look(We,.7):Ot.gaze==="cam"&&i.cp&&K.look(i.cp.clone(),.65),Ot.nod&&K.turn(K.ix.head,De(1,0,0,.07*Math.max(0,Math.sin(Ut*2.2))*Math.max(0,Math.sin(Ut*.5))));let Ht=K.face,st=K.fi,Ge=(n*.31+dt*.37)%1,Zt=Ge>.955?Math.sin((Ge-.955)/.045*Et):0;Ht[st.blink]=Math.max(Ot.shut||0,Zt);let Jt=s.mouth?.[dt]||0,R=s.vis?.[dt];if(R){let et=.45+.75*Math.sqrt(Math.min(1,Jt));Ht[st.jaw]=Math.max(Ht[st.jaw],R.jaw*et),Ht[st.wide]=R.wide*(.6+.4*et),Ht[st.round]=Math.max(Ht[st.round],R.round*.9),st.press!=null&&(Ht[st.press]=R.press,Ht[st.lipin]=R.lipin),Ht[st.brow]=.25*Jt*(.5+.5*Math.sin(n*2.1))}else if(Jt>0){Ht[st.jaw]=Math.max(Ht[st.jaw],Jt*.62);let et=.5+.5*Math.sin(n*11+dt*3);Ht[st.wide]=Jt*.5*et,Ht[st.round]=Math.max(Ht[st.round],Jt*.55*(1-et)),Ht[st.brow]=.25*Jt*(.5+.5*Math.sin(n*2.1))}Ot.mouth&&(Ht[st.jaw]=Ot.mouth(Ut)),Bt.b.post?.(K,Ut),Ot.scare&&(Ht[st.sad]=.5,Ht[st.brow]=.9,Ht[st.jaw]=Math.max(Ht[st.jaw],.14),Ht[st.smile]=0);let T=s.mood||At.mood,k=!T&&!Ot.sad&&!Ot.frown,ut=K.H<1.5;Ht[st.smile]=Math.max(Ot.smile||0,T==="happy"||T==="excited"?1.15:T==="sad"||T==="angry"||T==="scared"||Ot.sad||Ot.frown?0:ut?.95:.7),R&&(Ht[st.smile]*=1-Math.min(1,.95*R.round+.35*R.press),Ht[st.wide]-=.85*R.round,Ht[st.round]=Math.max(Ht[st.round],R.round*1.25)),(k||T==="happy"||T==="excited")&&(Ht[st.frown]=-.55,Ht[st.brow]=Math.max(Ht[st.brow],.4)),Ht[st.sad]=Math.max(Ot.sad||0,T==="sad"?.8:T==="scared"?.4:0),(Ot.frown||T==="angry")&&(Ht[st.frown]=Math.max(Ot.frown||0,T==="angry"?.9:0)),(T==="scared"||T==="surprised"||T==="excited")&&(Ht[st.brow]=Math.max(Ht[st.brow],.7)),K.wind??=A();let tt=i.out?.012*(1+Ui.w.value*.5):0;if(K.wind.set(tt*(1+Math.sin(n*1.3)),0,-tt*.4*Math.sin(n*.9)),Ot.go){let et=Ki[Ot.clip].sp*K.hip*.012;K.wind.add(A(-Math.sin(Qt)*et,0,-Math.cos(Qt)*et))}K.commit(a?r:0),a||(K.sway.value.copy(K.wind),K.sv.set(0,0,0)),l.push({a:K,D:Ot,p:Bt,t:Ut,yaw:se,pos:Ft})});let d=i.sp.set==="beach",u=d?"x":"z",f=h;i.g.children.forEach(O=>{O.userData.z0==null&&(O.userData.z0=O.position[u])});let m=o.loop||[],_=o.span;if(o.out)for(let O of i.g.children)if(m.includes(O)){if(_){let dt=O.userData.z0-f;dt=((dt+_*.7)%_+_)%_-_*.7,O.position[u]=dt+f}}else if(O.isInstancedMesh)O.position[u]=O.userData.z0+Math.round(f/32)*32,O.userData.tw||(O.userData.tw=[-1,1].map(K=>{let At=new hn(O.geometry,O.material,O.count);return At.instanceMatrix=O.instanceMatrix,At.instanceColor=O.instanceColor,At.receiveShadow=!0,At.userData.k=K,At.userData.z0=0,i.sc.add(At),At})),O.userData.tw.forEach(K=>{K.position[u]=O.position[u]+K.userData.k*22,K.visible=f>0});else if(O.geometry?.type==="SphereGeometry"||O.geometry?.type==="ShapeGeometry"||O.userData.follow)O.position[u]=O.userData.z0+f;else if(O.material?.map&&O.geometry?.type!=="BoxGeometry"){let dt=O.geometry.parameters,K=dt.radius?dt.radius*2:d?dt.width:dt.height,At=K/(d?O.material.map.repeat.x:O.material.map.repeat.y);O.position[u]=O.userData.z0+Math.round(f/At)*At}else O.position[u]=O.userData.z0+f;i.g.children.forEach(O=>{O.userData.near&&(O.visible=!l[0].D.go),O.userData.sway&&(O.rotation.x=.012*Math.sin(n*.9+O.userData.sway))});let p=l[Math.max(0,s.focus??0)]||l[0],g=p.D.cam||Fi.stand.cam,v=i.cam,y=t/e,x=s.p??Yn(n/(i.sp.dur||10)),w=x*x*(3-2*x)*.65+x*.35,S=O=>p.a.H/1.68*O,[M,b,I,C,L]=g;p.D.go&&!i.out&&([M,b,I,C,L]=[3.7,1.45,-.12,.12,.95]);let B=l.map(O=>O.a.wp[O.a.ix.head]),H=p.D.go&&!i.out?A(p.pos.x*.55,0,p.pos.z):p.D.lie?o.lie.clone().setY(0).add(A(0,0,-.3)):p.D.go||p.D.air?p.pos.clone():A(p.pos.x,o.gy||0,p.pos.z).lerp(p.a.wp[0].clone().setY(o.gy||0),.5),D=l.length>1&&!(s.focus>0||s.close);D&&(H.set(0,o.gy||0,0),l.forEach(O=>H.add(A(O.pos.x,0,O.pos.z).divideScalar(l.length))),M+=.55*l.length,b=1.4,L=1.12),p.D.ahead&&s.view!=="face"&&!s.close&&(H.z+=p.D.ahead),s.view==="hands"&&p.p.b.spot?(M=1.28,b=p.p.b.spot.y+.62,L=null):s.view==="face"||s.close?(M=1.55,b=1.55,L=1.47,I*=.5,C*=.5):s.view==="wide"&&(M*=1.35);let V=L==null?p.p.b.spot.clone():H.clone().add(A(0,S(L),0));p.D.aim==="board"&&o.bpos&&V.lerp(o.bpos,.24),p.D.aim==="hands"&&L!=null&&p.p.b.spot&&V.lerp(p.p.b.spot,.3+.25*w),p.D.go;let J=y<1?37:30,G=(y<1?Math.max(1,1.06/Math.sqrt(y)*.98):1)*(p.D.ahead&&y<1&&i.out?1.4:1);M*=G*(y<1&&p.D.aim==="hands"&&p.D.build&&!D?.88:1)*(s.view==="hands"?1.05:1)*(p.a.H<1.45&&!D?.86:1),p.D.aim==="hands"||p.D.build?M*=i.sp.still?1:Fe(1.08,.86,w):M*=Fe(1.05,.94,w);let rt=Fe(I,C,s.flip?1-w:w)*(p.D.go&&i.sp.set==="street"?-1:1)+(p.D.cy||0);s.close&&l.length>1&&p.yaw&&(rt+=p.yaw*.8),p.D.go&&d&&(rt=Et/2-rt),/street|market/.test(i.sp.set)&&!p.D.go&&(rt=-Math.abs(rt)),v.fov=J,v.aspect=y,v.position.set(V.x+Math.sin(rt)*M,(o.gy||0)+S(b)+(p.D.lie,0),V.z+Math.cos(rt)*M);let Y=.006*(p.D.go?2.4:1);v.position.add(A(tc(n*.8,1)*Y*1.6,tc(n*.8,4)*Y*1.3,0)),!i.out&&o.w&&(v.position.x=Yn(v.position.x,-o.w/2+.35,o.w/2-.35),v.position.z=Math.min(v.position.z,5.2)),v.lookAt(V.x+tc(n*.7,8)*Y,V.y+tc(n*.7,11)*Y,V.z),v.updateProjectionMatrix(),v.updateMatrixWorld(),i.cp=v.position;let it=_i[i.sp.time||"day"]||_i.day,at=i.out?A(...it[4]).normalize():A(-.5,.95,.72).normalize();i.out&&(i.sp.time||"day")==="day"&&at.set(.5,.75,.6).normalize(),/street|market/.test(i.sp.set)&&at.set(-.55,.8,.62).normalize(),i.sun.target.position.copy(H).setY(.8),i.sun.position.copy(i.sun.target.position).addScaledVector(at,12),i.rim.target.position.copy(H).setY(1.2),i.rim.position.copy(i.rim.target.position).add(A(1.6,2.2,-3));let Nt=Math.max(16,Math.round(t*(s.scale||1)/2)*2),Yt=Math.max(16,Math.round(e*(s.scale||1)/2)*2);return(gn.domElement.width!==Nt||gn.domElement.height!==Yt)&&gn.setSize(Nt,Yt,!1),kf.render(i.sc,v,Nt,Yt,{t:n,ex:i.K[0]*(i.out?.9:.8),warm:i.K[6],sat:i.out?.96:.97,focus:v.position.distanceTo(s.view==="hands"&&p.p.b.spot?p.p.b.spot:p.a.wp[p.a.ix.spine02]),ap:s.nodof?0:p.D.ahead?.25:i.out?1.15:.75}),gn.domElement}var As={load:gx,make:Rx,makeNow:Vf,draw:Ix,ACTS:Fi,get lost(){return this._l},set lost(i){this._l=i},ok(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},person:zf},Of={sil:{},aa:{jaw:.62,wide:.2},E:{jaw:.36,wide:.5},I:{jaw:.2,wide:.62},O:{jaw:.44,round:.62},U:{jaw:.18,round:1},PP:{press:1},FF:{lipin:1.5,jaw:.06},TH:{jaw:.2,wide:.1},DD:{jaw:.17,wide:.18},nn:{jaw:.16,wide:.15},kk:{jaw:.24,wide:.1},SS:{jaw:.07,wide:.42},CH:{jaw:.1,round:.5},RR:{jaw:.2,round:.36}},Bf=new Jl,Px=[[/[পফবভমং]/,"PP",1.05],[/[সশষছঝজয]/,"SS",1.15],[/[চ]/,"CH",1],[/[টঠডঢতথদধৎ]/,"DD",1],[/[নণঙঞলঁ]/,"nn",.9],[/[\u09b0\u09dc\u09dd\u098b\u09c3]/,"RR",.9],[/[কখগঘহঃ]/,"kk",1.05],[/[আা]/,"aa",1],[/[অ]/,"O",.9],[/[ইঈিী]/,"I",.95],[/[এঐেৈ]/,"E",.95],[/[উঊুূ]/,"U",.95],[/[ওঔোৌ]/,"O",.95],[/\u09df/,"I",.6]],Lx=/[\u0995-\u09b9\u09ce\u09dc-\u09df]/;function Dx(i){let t=[],e=[],n=(s,r)=>{t[t.length-1]===s?e[e.length-1]+=r*.6:(t.push(s),e.push(r))};if(/[\u0980-\u09ff]/.test(i)){let s=[...i.normalize("NFC")];s.forEach((r,a)=>{let o=Px.find(l=>l[0].test(r));o&&(n(o[1],o[2]),Lx.test(r)&&!/[া-্]/.test(s[a+1]||" ")&&/[ক-হ]/.test(s[a+1]||"")&&n("O",.55))})}else for(let s of Bf.preProcessText(i).split(/\s+/)){if(!s)continue;let r=Bf.wordsToVisemes(s);r.visemes.forEach((a,o)=>n(a,r.durations[o])),e.length&&(e[e.length-1]+=.12)}return{V:t,D:e,n:e.reduce((s,r)=>s+r,0)}}function Nx(i,t,e){let n=String(i).split(/(?<=[.!?।,;:…])\s+|\s+[—–-]\s+/).map(Dx).filter(u=>u.V.length);if(!n.length)return null;let s=t&&t.length?t.length:Math.max(1,Math.round(e*30)),r=u=>t&&t.length?t[u]:1,a=[],o=-1,l=0;for(let u=0;u<s;u++)r(u)>.05?(o<0&&(o=u),l=0,a.end=u):o>=0&&++l>=5&&(a.push([o,a.end+1]),o=-1,l=0);for(o>=0&&a.push([o,a.end+1]),a.length||(a=[[0,s]]);a.length>n.length;){let u=1e9,f=0;for(let m=1;m<a.length;m++){let _=a[m][0]-a[m-1][1];_<u&&(u=_,f=m)}a[f-1][1]=a[f][1],a.splice(f,1)}let c=[],h=[],d=(u,f)=>{let m=u.reduce((g,v)=>g+v.n,0),_=(f[1]-f[0])/30,p=f[0]/30;for(let g of u)g.V.forEach((v,y)=>{let x=g.D[y]/m*_;c.push(p),h.push(v),p+=x});c.push(p),h.push("sil")};if(a.length===n.length)n.forEach((u,f)=>d([u],a[f]));else{let u=n.reduce((_,p)=>_+p.n,0),f=a.reduce((_,p)=>_+p[1]-p[0],0),m=0;a.forEach((_,p)=>{let g=[],v=(_[1]-_[0])/f*u;for(;m<n.length&&(p===a.length-1||v>n[m].n*.5||!g.length&&n.length-m>a.length-1-p);)v-=n[m].n,g.push(n[m++]);g.length&&d(g,_)})}return{T:c,V:h}}function Ux(i,t){let e={jaw:0,wide:0,round:0,press:0,lipin:0};if(!i||!i.T.length)return e;let n=0,s=i.T.length;for(;s-n>1;){let u=n+s>>1;i.T[u]<=t?n=u:s=u}let r=(u,f)=>{let m=Of[u]||Of.sil;for(let _ in m)e[_]+=m[_]*f};if(t<i.T[0]){let u=pt(1-(i.T[0]-t)/.09);return r(i.V[0],u),e}let a=i.T[n+1]??i.T[n]+.1,o=Math.min(.055,(a-i.T[n])/2+.012),l=Yn((t-i.T[n]+o)/(2*o)),c=Yn((a-t+o)/(2*o)),h=pt(l),d=pt(c);return r(i.V[n],Math.min(h,d)),h<1&&n&&r(i.V[n-1],1-h),d<1&&i.V[n+1]&&r(i.V[n+1],1-d),e}As.visemes=Nx;As.shapeAt=Ux;var Fx=As;export{Fi as ACTS,As as api,Fx as default,Ix as draw3,gx as load,Rx as make,Vf as makeNow,Ux as shapeAt,Nx as visemes};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
