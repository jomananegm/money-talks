"use strict";(()=>{var Qc=0,ll=1,Wc=2;var vi=1,Zc=2,Ji=3,ni=0,Be=1,En=2,_i=0,ji=1,cl=2,hl=3,ul=4,Xc=5;var yi=100,Yc=101,qc=102,Kc=103,Jc=104,jc=200,$c=201,th=202,eh=203,fl=204,dl=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,lh=212,ch=213,hh=214,Vr=0,Qr=1,Wr=2,Gi=3,Zr=4,Xr=5,Yr=6,qr=7,Ca=0,uh=1,fh=2,wn=0,pl=1,Al=2,ml=3,Js=4,gl=5,xl=6,vl=7;var _l=300,kn=301,ii=302,js=303,$s=304,Kr=1e3,vn=1001,Jr=1002,ve=1003,Ta=1004;var yl=1005;var Fe=1006,dh=1007;var Mi=1008;var ze=1009,Ml=1010,Sl=1011,$i=1012,Ba=1013,fn=1014,qe=1015,dn=1016,Pa=1017,Ra=1018,Si=1020,bl=35902,El=35899,wl=1021,Cl=1022,pn=1023,_n=1026,Cn=1027,Ia=1028,La=1029,si=1030,Da=1031;var Ua=1033,tr=33776,er=33777,nr=33778,ir=33779,Na=35840,Fa=35841,Oa=35842,Ha=35843,za=36196,Ga=37492,ka=37496,Va=37488,Qa=37489,sr=37490,Wa=37491,Za=37808,Xa=37809,Ya=37810,qa=37811,Ka=37812,Ja=37813,ja=37814,$a=37815,to=37816,eo=37817,no=37818,io=37819,so=37820,ro=37821,ao=36492,oo=36494,lo=36495,co=36283,ho=36284,rr=36285,uo=36286;var vs=2300,jr=2301,Gr=2302,Ko=2303,Jo=2400,jo=2401,$o=2402;var ph=3200;var ar=0,Ah=1,Vn="",Ve="srgb",_s="srgb-linear",ys="linear",he="srgb";var kr=7680;var mh=519,gh=512,xh=513,vh=514,Tl=515,_h=516,yh=517,Bl=518,Pl=519,Mh=35044;var Rl="300 es",je=2e3,ki=2001;function xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var vu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vu.Float16Array=Float16Array);function _u(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=Ms("canvas");return i.style.display="block",i}var hc={},Vi=null;function Il(...i){let t="THREE."+i.shift();Vi?Vi("log",t,...i):console.log(t,...i)}function bh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=bh(i);let t="THREE."+i.shift();if(Vi)Vi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=bh(i);let t="THREE."+i.shift();if(Vi)Vi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $e(...i){let t=i.join(" ");t in hc||(hc[t]=!0,Qt(...i))}function Eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wh={[Vr]:Vr,[Wr]:Yr,[Zr]:Zr,[Gi]:Xr,[Qr]:Qr,[Yr]:Wr,[qr]:qr,[Xr]:Gi},yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,$r=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function yu(i,t){return(i%t+t)%t}function bo(i,t,e){return(1-e)*i+e*t}function fo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Su(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Hl=class Hl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hl.prototype.isVector2=!0;var dt=Hl,Qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let A=1-o;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);A=Math.sin(A*y)/w,o=Math.sin(o*y)/w,l=l*A+u*o,c=c*A+d*o,h=h*A+g*o,f=f*A+_*o}else{l=l*A+u*o,c=c*A+d*o,h=h*A+g*o,f=f*A+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zl=class zl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zl.prototype.isVector3=!0;var L=zl,Eo=new L,uc=new Qe,Gl=class Gl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],A=s[6],y=s[1],w=s[4],b=s[7],T=s[2],S=s[5],p=s[8];return r[0]=a*_+o*y+l*T,r[3]=a*m+o*w+l*S,r[6]=a*A+o*b+l*p,r[1]=c*_+h*y+f*T,r[4]=c*m+h*w+f*S,r[7]=c*A+h*b+f*p,r[2]=u*_+d*y+g*T,r[5]=u*m+d*w+g*S,r[8]=u*A+d*b+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $e("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wo.makeScale(t,e)),this}rotate(t){return $e("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wo.makeRotation(-t)),this}translate(t,e){return $e("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gl.prototype.isMatrix3=!0;var Zt=Gl,wo=new Zt,fc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bu(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:ys,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:he,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var ae=bu();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wi,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wi===void 0&&(wi=Ms("canvas")),wi.width=t.width,wi.height=t.height;let s=wi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eu=0,Qi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var wu=0,To=new L,He=class i extends yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vn,s=vn,r=Fe,a=Mi,o=pn,l=ze,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=ts(),this.name="",this.source=new Qi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=_l;He.DEFAULT_ANISOTROPY=1;var kl=class kl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],m=l[6],A=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,T=(A+1)/2,S=(h+u)/4,p=(f+_)/4,M=(g+m)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=p/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;var Ae=kl,ea=class extends yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new He({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wa=class wa{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,g,_,m){let A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=s,A[1]=r,A[5]=a,A[9]=o,A[13]=l,A[2]=c,A[6]=h,A[10]=f,A[14]=u,A[3]=d,A[7]=g,A[11]=_,A[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),r=1/Ci.setFromMatrixColumn(t,1).length(),a=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Tu)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Zn.crossVectors(n,Ge),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Zn.crossVectors(n,Ge)),Zn.normalize(),dr.crossVectors(Ge,Zn),s[0]=Zn.x,s[4]=dr.x,s[8]=Ge.x,s[1]=Zn.y,s[5]=dr.y,s[9]=Ge.y,s[2]=Zn.z,s[6]=dr.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],A=n[14],y=n[3],w=n[7],b=n[11],T=n[15],S=s[0],p=s[4],M=s[8],D=s[12],C=s[1],U=s[5],Q=s[9],I=s[13],G=s[2],k=s[6],tt=s[10],z=s[14],it=s[3],Z=s[7],j=s[11],ft=s[15];return r[0]=a*S+o*C+l*G+c*it,r[4]=a*p+o*U+l*k+c*Z,r[8]=a*M+o*Q+l*tt+c*j,r[12]=a*D+o*I+l*z+c*ft,r[1]=h*S+f*C+u*G+d*it,r[5]=h*p+f*U+u*k+d*Z,r[9]=h*M+f*Q+u*tt+d*j,r[13]=h*D+f*I+u*z+d*ft,r[2]=g*S+_*C+m*G+A*it,r[6]=g*p+_*U+m*k+A*Z,r[10]=g*M+_*Q+m*tt+A*j,r[14]=g*D+_*I+m*z+A*ft,r[3]=y*S+w*C+b*G+T*it,r[7]=y*p+w*U+b*k+T*Z,r[11]=y*M+w*Q+b*tt+T*j,r[15]=y*D+w*I+b*z+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],A=t[15],y=l*d-c*u,w=o*d-c*f,b=o*u-l*f,T=a*d-c*h,S=a*u-l*h,p=a*f-o*h;return e*(_*y-m*w+A*b)-n*(g*y-m*T+A*S)+s*(g*w-_*T+A*p)-r*(g*b-_*S+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],A=t[15],y=e*o-n*a,w=e*l-s*a,b=e*c-r*a,T=n*l-s*o,S=n*c-r*o,p=s*c-r*l,M=h*_-f*g,D=h*m-u*g,C=h*A-d*g,U=f*m-u*_,Q=f*A-d*_,I=u*A-d*m,G=y*I-w*Q+b*U+T*C-S*D+p*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return t[0]=(o*I-l*Q+c*U)*k,t[1]=(s*Q-n*I-r*U)*k,t[2]=(_*p-m*S+A*T)*k,t[3]=(u*S-f*p-d*T)*k,t[4]=(l*C-a*I-c*D)*k,t[5]=(e*I-s*C+r*D)*k,t[6]=(m*b-g*p-A*w)*k,t[7]=(h*p-u*b+d*w)*k,t[8]=(a*Q-o*C+c*M)*k,t[9]=(n*C-e*Q-r*M)*k,t[10]=(g*S-_*b+A*y)*k,t[11]=(f*b-h*S-d*y)*k,t[12]=(o*D-a*U-l*M)*k,t[13]=(e*U-n*D+s*M)*k,t[14]=(_*w-g*T-m*y)*k,t[15]=(h*T-f*w+u*y)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,_=a*h,m=a*f,A=o*f,y=l*c,w=l*h,b=l*f,T=n.x,S=n.y,p=n.z;return s[0]=(1-(_+A))*T,s[1]=(d+b)*T,s[2]=(g-w)*T,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(u+A))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+w)*p,s[9]=(m-y)*p,s[10]=(1-(u+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length(),o=Ci.set(s[4],s[5],s[6]).length(),l=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/o,f=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=f,rn.elements[9]*=f,rn.elements[10]*=f,e.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=je,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===je)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ki)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=je,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===je)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ki)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wa.prototype.isMatrix4=!0;var ue=wa,Ci=new L,rn=new ue,Cu=new L(0,0,0),Tu=new L(1,1,1),Zn=new L,dr=new L,Ge=new L,pc=new ue,Ac=new Qe,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bu=0,mc=new L,Ti=new Qe,Ln=new ue,pr=new L,hs=new L,Pu=new L,Ru=new Qe,gc=new L(1,0,0),xc=new L(0,1,0),vc=new L(0,0,1),_c={type:"added"},Iu={type:"removed"},Bi={type:"childadded",child:null},Bo={type:"childremoved",child:null},Po=!0,Ro=!0,Oe=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Mn,n=new Qe,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Zt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=Ro,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pr.copy(t):pr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(hs,pr,this.up):Ln.lookAt(pr,hs,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ti.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iu),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $e('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$e('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $e('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ro}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$e('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ro=t}};Oe.DEFAULT_UP=new L(0,1,0);var tn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lu={type:"move"},Wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),A=this._getHandJoint(c,_);m!==null&&(A.matrix.fromArray(m.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=m.radius),A.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},li={h:0,s:0,l:0};function Io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=yu(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Io(a,r,t+1/3),this.g=Io(a,r,t),this.b=Io(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ae.workingToColorSpace(Le.copy(this),t),Math.round($t(Le.r*255,0,255))*65536+Math.round($t(Le.g*255,0,255))*256+Math.round($t(Le.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ve){ae.workingToColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(li),an.s===0&&(an.h=li.h),li.s===0&&(li.h=an.h);let n=bo(an.h,li.h,e),s=bo(an.s,li.s,e),r=bo(an.l,li.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Kt;Kt.NAMES=Ch;var Es=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pi=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},on=new L,Dn=new L,Lo=new L,Un=new L,Pi=new L,Ri=new L,yc=new L,Do=new L,Uo=new L,No=new L,Fo=new Ae,Oo=new Ae,Ho=new Ae,ws=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Dn.subVectors(n,e),Lo.subVectors(t,e);let a=on.dot(on),o=on.dot(Dn),l=on.dot(Lo),c=Dn.dot(Dn),h=Dn.dot(Lo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Fo.setScalar(0),Oo.setScalar(0),Ho.setScalar(0),Fo.fromBufferAttribute(t,e),Oo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fo,r.x),a.addScaledVector(Oo,r.y),a.addScaledVector(Ho,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Dn.subVectors(t,e),on.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),on.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Pi.subVectors(s,n),Ri.subVectors(r,n),Do.subVectors(t,n);let l=Pi.dot(Do),c=Ri.dot(Do);if(l<=0&&c<=0)return e.copy(n);Uo.subVectors(t,s);let h=Pi.dot(Uo),f=Ri.dot(Uo);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Pi,a);No.subVectors(t,r);let d=Pi.dot(No),g=Ri.dot(No);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ri,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return yc.subVectors(r,s),o=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(yc,o);let A=1/(m+_+u);return a=_*A,o=u*A,e.copy(n).addScaledVector(Pi,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ar.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(us),mr.subVectors(this.max,us),Ii.subVectors(t.a,us),Li.subVectors(t.b,us),Di.subVectors(t.c,us),!zo(Du,Ii,Li,Di,mr)))return!1;Xn.subVectors(Li,Ii),Yn.subVectors(Di,Li),ci.subVectors(Ii,Di);let e=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-ci.z,ci.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,ci.z,0,-ci.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-ci.y,ci.x,0];return zo(e,Ii,Li,Di,mr)?(gr.crossVectors(Xn,Yn),e=[gr.x,gr.y,gr.z],zo(e,Ii,Li,Di,mr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new L,new L,new L,new L,new L,new L,new L,new L],ln=new L,Ar=new Sn,Ii=new L,Li=new L,Di=new L,Xn=new L,Yn=new L,ci=new L,us=new L,mr=new L,gr=new L,hi=new L,Du=[1,0,0,0,1,0,0,0,1];function zo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Se=new L,xr=new dt,Uu=0,hn=class extends yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?Ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Su(t,this.array)}};var Cs=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nu=new Sn,fs=new L,Go=new L,Kn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);let e=fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Go)),this.expandByPoint(fs.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fu=0,Je=new ue,ko=new Oe,Ui=new L,ke=new Sn,ds=new Sn,gn=new L,vr=new L,_r=new L,un=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xu(t)?Ts:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(vr.addVectors(this.boundingBox.min,ke.min),_r.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(vr),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(vr.addVectors(ke.min,ds.min),_r.addVectors(ke.max,ds.max),ke.expandByPoint(vr),ke.expandByPoint(_r)):(ke.expandByPoint(ds.min),ke.expandByPoint(ds.max))}ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(t,c),gn.add(Ui)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;let h=new L,f=new L,u=new L,d=new dt,g=new dt,_=new dt,m=new L,A=new L;function y(D,C,U){c[D]=c[C]=c[U]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,U),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,U),f.sub(h),u.sub(h),g.sub(d),_.sub(d);let Q=1/(g.x*_.y-_.x*g.y);isFinite(Q)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(Q),A.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(Q),o[D].add(m),o[C].add(m),o[U].add(m),l[D].add(A),l[C].add(A),l[U].add(A))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,C=w.length;D<C;++D){let U=w[D],Q=U.start,I=U.count;for(let G=Q,k=Math.min(t.count,Q+I);G<k;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new L,T=new L,S=new L,p=new L;function M(D){S.fromBufferAttribute(s,D),p.copy(S);let C=o[D];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),T.crossVectors(p,C);let Q=T.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,Q)}for(let D=0,C=n.count;D<C;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let A=0;A<h;A++)u[g++]=c[d++]}return new hn(u,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vo=new L,Ou=new L,Hu=new Zt,cn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vo.subVectors(n,e).cross(Ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hu.getNormalMatrix(t),s=this.coplanarPoint(Vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zu=0,Hn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=ji,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fn=new L,Qo=new L,yr=new L,Mr=new L,ia=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),Mr.copy(this.origin).sub(Qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yr),o=Mr.dot(this.direction),l=-Mr.dot(yr),c=Mr.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qo).addScaledVector(yr,u),d}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,A=n.x-a.x,y=n.y-a.y,w=n.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),p,M,D,C,U,Q,I,G,k,tt,z,it;if(b>=T&&b>=S?(D=l,Q=f,k=g,it=A,l>=0?(p=c,M=h,C=u,U=d,I=_,G=m,tt=y,z=w):(p=h,M=c,C=d,U=u,I=m,G=_,tt=w,z=y)):T>=S?(D=c,Q=u,k=_,it=y,c>=0?(p=h,M=l,C=d,U=f,I=m,G=g,tt=w,z=A):(p=l,M=h,C=f,U=d,I=g,G=m,tt=A,z=w)):(D=h,Q=d,k=m,it=w,h>=0?(p=l,M=c,C=f,U=u,I=g,G=_,tt=A,z=y):(p=c,M=l,C=u,U=f,I=_,G=g,tt=y,z=A)),D===0)return null;let Z=p/D,j=M/D,ft=1/D,wt=C-Z*Q,Ht=U-j*Q,q=I-Z*k,gt=G-j*k,yt=tt-Z*it,Dt=z-j*it,xt=yt*gt-Dt*q,Lt=wt*Dt-Ht*yt,oe=q*Ht-gt*wt;if(s){if(xt<0||Lt<0||oe<0)return null}else if((xt<0||Lt<0||oe<0)&&(xt>0||Lt>0||oe>0))return null;let Ut=xt+Lt+oe;if(Ut===0)return null;let Jt=ft*(xt*Q+Lt*k+oe*it);return(Ut>0?Jt<0:Jt>0)?null:this.at(Jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sa=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mc=new ue,ui=new ia,Sr=new Kn,Sc=new L,br=new L,Er=new L,wr=new L,bc=new L,Ec=new L,wc=new L,Cr=new dt,Tr=new dt,Br=new dt,Wo=new Ae,Pr=new Ae,Cc=new L,Rr=new L,ye=class extends Oe{constructor(t=new un,e=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Pr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Wo.fromBufferAttribute(a[c],e),o?Pr.addScaledVector(Wo,f):Pr.addScaledVector(Wo.sub(n),f))}n.add(Pr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(Sr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Sr,Sc)===null||ui.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],A=a[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,T=w;b<T;b+=3){let S=o.getX(b),p=o.getX(b+1),M=o.getX(b+2);s=Ir(this,A,t,n,c,h,f,S,p,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,A=_;m<A;m+=3){let y=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=Ir(this,a,t,n,c,h,f,y,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],A=a[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,T=w;b<T;b+=3){let S=b,p=b+1,M=b+2;s=Ir(this,A,t,n,c,h,f,S,p,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,A=_;m<A;m+=3){let y=m,w=m+1,b=m+2;s=Ir(this,a,t,n,c,h,f,y,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gu(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:i}}function Ir(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,br),i.getVertexAttribute("position",l,Er),i.getVertexAttribute("position",c,wr);let h=Gu(i,t,e,n,br,Er,wr,Cc);if(h){let f=new L;ws.getBarycoord(Cc,br,Er,wr,f),s&&(i.getVertexAttribute("uv",o,Cr),i.getVertexAttribute("uv",l,Tr),i.getVertexAttribute("uv",c,Br),h.uv=new dt().addScaledVector(Cr,f.x).addScaledVector(Tr,f.y).addScaledVector(Br,f.z)),r&&(i.getVertexAttribute("uv1",o,Cr),i.getVertexAttribute("uv1",l,Tr),i.getVertexAttribute("uv1",c,Br),h.uv1=new dt().addScaledVector(Cr,f.x).addScaledVector(Tr,f.y).addScaledVector(Br,f.z)),a&&(i.getVertexAttribute("normal",o,bc),i.getVertexAttribute("normal",l,Ec),i.getVertexAttribute("normal",c,wc),h.normal=new L().addScaledVector(bc,f.x).addScaledVector(Ec,f.y).addScaledVector(wc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ws.getNormal(br,Er,wr,u.normal),h.face=u,h.barycoord=f}return h}var Bs=class extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ni=new ue,Tc=new ue,Lr=[],Bc=new Sn,ku=new ue,ps=new ye,As=new Kn,Ai=class extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ku)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),Bc.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Bc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ni),As.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(As)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),t.ray.intersectsSphere(As)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),Tc.multiplyMatrices(n,Ni),ps.matrixWorld=Tc,ps.raycast(t,Lr);for(let a=0,o=Lr.length;a<o;a++){let l=Lr[a];l.instanceId=r,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,Ia,qe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fi=new Kn,Vu=new dt(.5,.5),Dr=new L,Jn=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=je,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],_=r[9],m=r[10],A=r[11],y=r[12],w=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,A-g,T-y).normalize(),s[1].setComponents(c+a,d+h,A+g,T+y).normalize(),s[2].setComponents(c+o,d+f,A+_,T+w).normalize(),s[3].setComponents(c-o,d-f,A-_,T-w).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,A-m,T-b).normalize();else if(s[4].setComponents(c-l,d-u,A-m,T-b).normalize(),e===je)s[5].setComponents(c+l,d+u,A+m,T+b).normalize();else if(e===ki)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);let e=Vu.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pc=new ue,ra=class i{constructor(){this.coordinateSystem=je,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jn),n[s].setFromProjectionMatrix(Pc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rs=class extends He{constructor(t=[],e=kn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var zn=class extends He{constructor(t,e,n=fn,s,r,a,o=ve,l=ve,c,h=_n,f=1){if(h!==_n&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Is=class extends zn{constructor(t,e=fn,n=kn,s,r,a=ve,o=ve,l,c=_n){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ls=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ze=class i extends un{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(f,2));function g(_,m,A,y,w,b,T,S,p,M,D){let C=b/p,U=T/M,Q=b/2,I=T/2,G=S/2,k=p+1,tt=M+1,z=0,it=0,Z=new L;for(let j=0;j<tt;j++){let ft=j*U-I;for(let wt=0;wt<k;wt++){let Ht=wt*C-Q;Z[_]=Ht*y,Z[m]=ft*w,Z[A]=G,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[A]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(wt/p),f.push(1-j/M),z+=1}}for(let j=0;j<M;j++)for(let ft=0;ft<p;ft++){let wt=u+ft+k*j,Ht=u+ft+k*(j+1),q=u+(ft+1)+k*(j+1),gt=u+(ft+1)+k*j;l.push(wt,Ht,gt),l.push(Ht,q,gt),it+=6}o.addGroup(d,it,D),d+=it,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ue;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zi=class extends Xe{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},aa=class extends Zi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Rc=new L,Ic=new L,Zo=new Dl,Xo=new Dl,Yo=new Dl,oa=class extends Xe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ic.subVectors(s[0],s[1]).add(s[0]),c=Ic);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Zo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,m),Xo.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,m),Yo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Xo.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Yo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Zo.calc(l),Xo.calc(l),Yo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Qu(i,t){let e=1-i;return e*e*t}function Wu(i,t){return 2*(1-i)*i*t}function Zu(i,t){return i*i*t}function gs(i,t,e,n){return Qu(i,t)+Wu(i,e)+Zu(i,n)}function Xu(i,t){let e=1-i;return e*e*e*t}function Yu(i,t){let e=1-i;return 3*e*e*i*t}function qu(i,t){return 3*(1-i)*i*i*t}function Ku(i,t){return i*i*i*t}function xs(i,t,e,n,s){return Xu(i,t)+Yu(i,e)+qu(i,n)+Ku(i,s)}var Ds=class extends Xe{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Xe{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y),xs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Us=class extends Xe{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Xe{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ns=class extends Xe{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gs(t,s.x,r.x,a.x),gs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Xe{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gs(t,s.x,r.x,a.x),gs(t,s.y,r.y,a.y),gs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mi=class extends Xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Lc(o,l.x,c.x,h.x,f.x),Lc(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},tl=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:oa,CubicBezierCurve:Ds,CubicBezierCurve3:la,EllipseCurve:Zi,LineCurve:Us,LineCurve3:ca,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:ha,SplineCurve:mi}),ua=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fs=class extends ua{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Us(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ns(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ds(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Zi(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xi=class extends Fs{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Fs().fromJSON(s))}return this}};function Ju(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Th(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Os(r,a,e,o,l,c,0),a}function Th(i,t,e,n,s){let r;if(s===pf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Dc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Dc(a/n|0,i[a],i[a+1],r);return r&&Yi(r,r.next)&&(zs(r),r=r.next),r}function gi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yi(e,e.next)||xe(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$u(i,n,s,r):ju(i)){t.push(l.i,i.i,c.i),zs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tf(gi(i),t),Os(i,t,e,n,s,r,2)):a===2&&ef(i,t,e,n,s,r):Os(gi(i),t,e,n,s,r,1);break}}}function ju(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ms(s,o,r,l,a,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $u(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),_=Math.max(o,l,c),m=Math.max(h,f,u),A=el(d,g,t,e,n),y=el(_,m,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=A&&b&&b.z<=y;){if(w.x>=d&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&ms(o,h,l,f,c,u,w.x,w.y)&&xe(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ms(o,h,l,f,c,u,b.x,b.y)&&xe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=A;){if(w.x>=d&&w.x<=_&&w.y>=g&&w.y<=m&&w!==s&&w!==a&&ms(o,h,l,f,c,u,w.x,w.y)&&xe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ms(o,h,l,f,c,u,b.x,b.y)&&xe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Yi(n,s)&&Ph(n,e,e.next,s)&&Hs(n,s)&&Hs(s,n)&&(t.push(n.i,e.i,s.i),zs(e),zs(e.next),e=i=s),e=e.next}while(e!==i);return gi(e)}function ef(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&uf(a,o)){let l=Rh(a,o);a=gi(a,a.next),l=gi(l,l.next),Os(a,t,e,n,s,r,0),Os(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Th(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hf(c))}s.sort(sf);for(let r=0;r<s.length;r++)e=rf(s[r],e);return e}function sf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rf(i,t){let e=af(i,t);if(!e)return t;let n=Rh(e,i);return gi(n,n.next),gi(e,e.next)}function af(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Yi(i,e))return e;do{if(Yi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Hs(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&of(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function of(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function lf(i,t,e,n){let s=i;do s.z===0&&(s.z=el(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cf(s)}function cf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function el(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ms(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Bh(i,t,e,n,s,r,a,o)}function uf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ff(i,t)&&(Hs(i,t)&&Hs(t,i)&&df(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Yi(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yi(i,t){return i.x===t.x&&i.y===t.y}function Ph(i,t,e,n){let s=Nr(xe(i,t,e)),r=Nr(xe(i,t,n)),a=Nr(xe(e,n,i)),o=Nr(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Ur(i,e,t)||r===0&&Ur(i,n,t)||a===0&&Ur(e,i,n)||o===0&&Ur(e,t,n))}function Ur(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nr(i){return i>0?1:i<0?-1:0}function ff(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ph(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function df(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rh(i,t){let e=nl(i.i,i.x,i.y),n=nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dc(i,t,e,n){let s=nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var il=class{static triangulate(t,e,n=2){return Ju(t,e,n)}},di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uc(t),Nc(n,t);let a=t.length;e.forEach(Uc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Nc(n,e[l]);let o=il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Nc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gs=class i extends un{constructor(t=new Xi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,A=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Af,w,b=!1,T,S,p,M;if(A){w=A.getSpacedPoints(h),b=!0,u=!1;let nt=A.isCatmullRomCurve3?A.closed:!1;T=A.computeFrenetFrames(h,nt),S=new L,p=new L,M=new L}u||(m=0,d=0,g=0,_=0);let D=o.extractPoints(c),C=D.shape,U=D.holes;!di.isClockWise(C)&&(C=C.reverse());for(let nt=0,ot=U.length;nt<ot;nt++){let lt=U[nt];di.isClockWise(lt)&&(U[nt]=lt.reverse())}function I(nt){let lt=10000000000000001e-36,Et=nt[0];for(let ct=1;ct<=nt.length;ct++){let Ft=ct%nt.length,Rt=nt[Ft],Xt=Rt.x-Et.x,Yt=Rt.y-Et.y,ee=Xt*Xt+Yt*Yt,P=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(Et.x),Math.abs(Et.y)),ne=lt*P*P;if(ee<=ne){nt.splice(Ft,1),ct--;continue}Et=Rt}}I(C),U.forEach(I);let G=U.length,k=C;for(let nt=0;nt<G;nt++){let ot=U[nt];C=C.concat(ot)}function tt(nt,ot,lt){return ot||Vt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ot,lt)}let z=C.length;function it(nt,ot,lt){let Et,ct,Ft,Rt=nt.x-ot.x,Xt=nt.y-ot.y,Yt=lt.x-nt.x,ee=lt.y-nt.y,P=Rt*Rt+Xt*Xt,ne=Rt*ee-Xt*Yt;if(Math.abs(ne)>Number.EPSILON){let qt=Math.sqrt(P),se=Math.sqrt(Yt*Yt+ee*ee),ht=ot.x-Xt/qt,de=ot.y+Rt/qt,Nt=lt.x-ee/se,Gt=lt.y+Yt/se,E=((Nt-ht)*ee-(Gt-de)*Yt)/(Rt*ee-Xt*Yt);Et=ht+Rt*E-nt.x,ct=de+Xt*E-nt.y;let x=Et*Et+ct*ct;if(x<=2)return new dt(Et,ct);Ft=Math.sqrt(x/2)}else{let qt=!1;Rt>Number.EPSILON?Yt>Number.EPSILON&&(qt=!0):Rt<-Number.EPSILON?Yt<-Number.EPSILON&&(qt=!0):Math.sign(Xt)===Math.sign(ee)&&(qt=!0),qt?(Et=-Xt,ct=Rt,Ft=Math.sqrt(P)):(Et=Rt,ct=Xt,Ft=Math.sqrt(P/2))}return new dt(Et/Ft,ct/Ft)}let Z=[];for(let nt=0,ot=k.length,lt=ot-1,Et=nt+1;nt<ot;nt++,lt++,Et++)lt===ot&&(lt=0),Et===ot&&(Et=0),Z[nt]=it(k[nt],k[lt],k[Et]);let j=[],ft,wt=Z.concat();for(let nt=0,ot=G;nt<ot;nt++){let lt=U[nt];ft=[];for(let Et=0,ct=lt.length,Ft=ct-1,Rt=Et+1;Et<ct;Et++,Ft++,Rt++)Ft===ct&&(Ft=0),Rt===ct&&(Rt=0),ft[Et]=it(lt[Et],lt[Ft],lt[Rt]);j.push(ft),wt=wt.concat(ft)}let Ht;if(m===0)Ht=di.triangulateShape(k,U);else{let nt=[],ot=[];for(let lt=0;lt<m;lt++){let Et=lt/m,ct=d*Math.cos(Et*Math.PI/2),Ft=g*Math.sin(Et*Math.PI/2)+_;for(let Rt=0,Xt=k.length;Rt<Xt;Rt++){let Yt=tt(k[Rt],Z[Rt],Ft);Lt(Yt.x,Yt.y,-ct),Et===0&&nt.push(Yt)}for(let Rt=0,Xt=G;Rt<Xt;Rt++){let Yt=U[Rt];ft=j[Rt];let ee=[];for(let P=0,ne=Yt.length;P<ne;P++){let qt=tt(Yt[P],ft[P],Ft);Lt(qt.x,qt.y,-ct),Et===0&&ee.push(qt)}Et===0&&ot.push(ee)}}Ht=di.triangulateShape(nt,ot)}let q=Ht.length,gt=g+_;for(let nt=0;nt<z;nt++){let ot=u?tt(C[nt],wt[nt],gt):C[nt];b?(p.copy(T.normals[0]).multiplyScalar(ot.x),S.copy(T.binormals[0]).multiplyScalar(ot.y),M.copy(w[0]).add(p).add(S),Lt(M.x,M.y,M.z)):Lt(ot.x,ot.y,0)}for(let nt=1;nt<=h;nt++)for(let ot=0;ot<z;ot++){let lt=u?tt(C[ot],wt[ot],gt):C[ot];b?(p.copy(T.normals[nt]).multiplyScalar(lt.x),S.copy(T.binormals[nt]).multiplyScalar(lt.y),M.copy(w[nt]).add(p).add(S),Lt(M.x,M.y,M.z)):Lt(lt.x,lt.y,f/h*nt)}for(let nt=m-1;nt>=0;nt--){let ot=nt/m,lt=d*Math.cos(ot*Math.PI/2),Et=g*Math.sin(ot*Math.PI/2)+_;for(let ct=0,Ft=k.length;ct<Ft;ct++){let Rt=tt(k[ct],Z[ct],Et);Lt(Rt.x,Rt.y,f+lt)}for(let ct=0,Ft=U.length;ct<Ft;ct++){let Rt=U[ct];ft=j[ct];for(let Xt=0,Yt=Rt.length;Xt<Yt;Xt++){let ee=tt(Rt[Xt],ft[Xt],Et);b?Lt(ee.x,ee.y+w[h-1].y,w[h-1].x+lt):Lt(ee.x,ee.y,f+lt)}}}yt(),Dt();function yt(){let nt=s.length/3;if(u){let ot=0,lt=z*ot;for(let Et=0;Et<q;Et++){let ct=Ht[Et];oe(ct[2]+lt,ct[1]+lt,ct[0]+lt)}ot=h+m*2,lt=z*ot;for(let Et=0;Et<q;Et++){let ct=Ht[Et];oe(ct[0]+lt,ct[1]+lt,ct[2]+lt)}}else{for(let ot=0;ot<q;ot++){let lt=Ht[ot];oe(lt[2],lt[1],lt[0])}for(let ot=0;ot<q;ot++){let lt=Ht[ot];oe(lt[0]+z*h,lt[1]+z*h,lt[2]+z*h)}}n.addGroup(nt,s.length/3-nt,0)}function Dt(){let nt=s.length/3,ot=0;xt(k,ot),ot+=k.length;for(let lt=0,Et=U.length;lt<Et;lt++){let ct=U[lt];xt(ct,ot),ot+=ct.length}n.addGroup(nt,s.length/3-nt,1)}function xt(nt,ot){let lt=nt.length;for(;--lt>=0;){let Et=lt,ct=lt-1;ct<0&&(ct=nt.length-1);for(let Ft=0,Rt=h+m*2;Ft<Rt;Ft++){let Xt=z*Ft,Yt=z*(Ft+1),ee=ot+Et+Xt,P=ot+ct+Xt,ne=ot+ct+Yt,qt=ot+Et+Yt;Ut(ee,P,ne,qt)}}}function Lt(nt,ot,lt){l.push(nt),l.push(ot),l.push(lt)}function oe(nt,ot,lt){Jt(nt),Jt(ot),Jt(lt);let Et=s.length/3,ct=y.generateTopUV(n,s,Et-3,Et-2,Et-1);jt(ct[0]),jt(ct[1]),jt(ct[2])}function Ut(nt,ot,lt,Et){Jt(nt),Jt(ot),Jt(Et),Jt(ot),Jt(lt),Jt(Et);let ct=s.length/3,Ft=y.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);jt(Ft[0]),jt(Ft[1]),jt(Ft[3]),jt(Ft[1]),jt(Ft[2]),jt(Ft[3])}function Jt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function jt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tl[s.type]().fromJSON(s)),new i(n,t.options)}},Af={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],A=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(u,1-g),new dt(_,1-A)]:[new dt(o,1-l),new dt(h,1-f),new dt(d,1-g),new dt(m,1-A)]}};function mf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ks=class i extends un{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new L,u=new dt,d=new L,g=new L,_=new L,m=0,A=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,A=t[y+1].y-t[y].y,d.x=A*1,d.y=-m,d.z=A*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,A=t[y+1].y-t[y].y,d.x=A*1,d.y=-m,d.z=A*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=e;y++){let w=n+y*h*s,b=Math.sin(w),T=Math.cos(w);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*b,f.y=t[S].y,f.z=t[S].x*T,a.push(f.x,f.y,f.z),u.x=y/e,u.y=S/(t.length-1),o.push(u.x,u.y);let p=l[3*S+0]*b,M=l[3*S+1],D=l[3*S+0]*T;c.push(p,M,D)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let b=w+y*t.length,T=b,S=b+t.length,p=b+t.length+1,M=b+1;r.push(T,S,M),r.push(p,M,S)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Vs=class i extends un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],_=[],m=[];for(let A=0;A<h;A++){let y=A*u-a;for(let w=0;w<c;w++){let b=w*f-r;g.push(b,-y,0),_.push(0,0,1),m.push(w/o),m.push(1-A/l)}}for(let A=0;A<l;A++)for(let y=0;y<o;y++){let w=y+c*A,b=y+c*(A+1),T=y+1+c*(A+1),S=y+1+c*A;d.push(w,b,S),d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jn=class i extends un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new L,u=new L,d=[],g=[],_=[],m=[];for(let A=0;A<=n;A++){let y=[],w=A/n,b=a+w*o,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),p=0;A===0&&a===0?p=.5/e:A===n&&l===Math.PI&&(p=-.5/e);for(let M=0;M<=e;M++){let D=M/e,C=s+D*r;f.x=-S*Math.cos(C),f.y=T,f.z=S*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(D+p,1-w),y.push(c++)}h.push(y)}for(let A=0;A<n;A++)for(let y=0;y<e;y++){let w=h[A][y+1],b=h[A][y],T=h[A+1][y],S=h[A+1][y+1];(A!==0||a>0)&&d.push(w,b,S),(A!==n-1||l<Math.PI)&&d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fc(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=bi(i[e]);for(let s in n)t[s]=n[s]}return t}function Fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ul(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Ih={clone:bi,merge:Ue},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ar,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qs=class extends Gn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $e('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$e('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ws=class extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ar,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $n=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends $n{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jo:r=t,o=2*e-n;break;case $o:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jo:a=t,l=2*n-e;break;case $o:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,A=-u*m+2*u*_-u*g,y=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,w=(-1-d)*m+(1.5+d)*_+.5*g,b=d*m-d*_;for(let T=0;T!==o;++T)r[T]=A*a[h+T]+y*a[c+T]+w*a[l+T]+b*a[f+T];return r}},ma=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ga=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends $n{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],A=d*u+g*2,y=f[A],w=f[A+1],b=t*u+g*2,T=h[b],S=h[b+1],p=yf(n,e,y,T,s);r[g]=Lh(p,_,w,S,m)}return r}};function Lh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _f(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function yf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Lh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_f(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ye=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fi(e,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fi(t.times,Array),values:Fi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fr(t.settings)&&(n.settings={inTangents:Fi(t.settings.inTangents,Array),outTangents:Fi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case jr:e=this.InterpolantFactoryMethodLinear;break;case Gr:e=this.InterpolantFactoryMethodSmooth;break;case Ko:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return jr;case this.InterpolantFactoryMethodSmooth:return Gr;case this.InterpolantFactoryMethodBezier:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fr(this.settings)&&(Oc(this.settings.inTangents,t),Oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fr(this.settings)&&(Hc(this.settings.inTangents,t),Hc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_u(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ye.prototype.ValueTypeName="";Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=jr;var ti=class extends Ye{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=vs;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="color";var _a=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="number";var ya=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zs=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Ye{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=vs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Ye{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dh=new Sa,ba=class{constructor(t){this.manager=t!==void 0?t:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var qo=new ue,zc=new L,Gc=new L,Ys=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=ze,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(zc),Gc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ki||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Or=new L,Hr=new Qe,xn=new L,qs=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Or,Hr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Hr,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Or,Hr,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Hr,xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qn=new L,kc=new dt,Vc=new dt,De=class extends qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,kc,Vc),e.subVectors(Vc,kc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var sl=class extends Ys{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0}},xi=class extends Xs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ks=class extends qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rl=class extends Ys{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new rl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Oi=-90,Hi=1,Ki=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Oi,Hi,t,e);s.layers=this.layers,this.add(s);let r=new De(Oi,Hi,t,e);r.layers=this.layers,this.add(r);let a=new De(Oi,Hi,t,e);a.layers=this.layers,this.add(a);let o=new De(Oi,Hi,t,e);o.layers=this.layers,this.add(o);let l=new De(Oi,Hi,t,e);l.layers=this.layers,this.add(l);let c=new De(Oi,Hi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===je)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ki)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ea=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nl="\\[\\]\\.:\\/",Mf=new RegExp("["+Nl+"]","g"),Fl="[^"+Nl+"]",Sf="[^"+Nl.replace("\\.","")+"]",bf=/((?:WC+[\/:])*)/.source.replace("WC",Fl),Ef=/(WCOD+)?/.source.replace("WCOD",Sf),wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),Tf=new RegExp("^"+bf+Ef+wf+Cf+"$"),Bf=["material","materials","bones","map"],zr=["__proto__","constructor","prototype"],al=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(t){let e=Tf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zr.includes(n)||zr.includes(e.objectIndex)||zr.includes(s)||zr.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=al;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);var Vl=class Vl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vl.prototype.isMatrix2=!0;var ol=Vl;function Ol(i,t,e,n){let s=Pf(n);switch(e){case wl:return i*t;case Ia:return i*t/s.components*s.byteLength;case La:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case Da:return i*t*2/s.components*s.byteLength;case Cl:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Ua:return i*t*4/s.components*s.byteLength;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fa:case Ha:return Math.max(i,16)*Math.max(t,8)/4;case Na:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case za:case Ga:case Va:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case sr:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case to:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ao:case oo:case lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case co:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rr:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pf(i){switch(i){case ze:case Ml:return{byteLength:1,components:1};case $i:case Sl:case dn:return{byteLength:2,components:1};case Pa:case Ra:return{byteLength:2,components:4};case fn:case Ba:case qe:return{byteLength:4,components:1};case bl:case El:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function If(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let _=u[d],m=u[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let g=0,_=u.length;g<_;g++){let m=u[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nd=`#define PI 3.141592653589793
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
} // validated`,id=`vec3 transformedNormal = objectNormal;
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
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ed=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bd=`PhysicalMaterial material;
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
#endif`,Pd=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rd=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ud=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kd=`#if defined( USE_POINTS_UV )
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
#endif`,Vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yd=`#ifdef USE_MORPHTARGETS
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
#endif`,qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ep=`#ifdef USE_NORMALMAP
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
#endif`,np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,Gp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,$p=`#define NORMAL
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
}`,tA=`#define PHONG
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
}`,eA=`#define PHONG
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
}`,nA=`#define STANDARD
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
}`,iA=`#define STANDARD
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
}`,sA=`#define TOON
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
}`,rA=`#define TOON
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
}`,aA=`uniform float size;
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
}`,oA=`uniform vec3 diffuse;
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
}`,lA=`#include <common>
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
}`,cA=`uniform vec3 color;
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
}`,hA=`uniform float rotation;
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
}`,uA=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Hf,aomap_pars_fragment:zf,batching_pars_vertex:Gf,batching_vertex:kf,begin_vertex:Vf,beginnormal_vertex:Qf,bsdfs:Wf,iridescence_fragment:Zf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:Jf,color_fragment:jf,color_pars_fragment:$f,color_pars_vertex:td,color_vertex:ed,common:nd,defaultnormal_vertex:id,displacementmap_pars_vertex:sd,displacementmap_vertex:rd,emissivemap_fragment:ad,emissivemap_pars_fragment:od,colorspace_fragment:ld,colorspace_pars_fragment:cd,envmap_fragment:hd,envmap_common_pars_fragment:ud,envmap_pars_fragment:fd,envmap_pars_vertex:dd,envmap_physical_pars_fragment:bd,envmap_vertex:pd,fog_vertex:Ad,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:xd,gradientmap_pars_fragment:vd,lightmap_pars_fragment:_d,lights_lambert_fragment:yd,lights_lambert_pars_fragment:Md,lights_pars_begin:Sd,lights_toon_fragment:Ed,lights_toon_pars_fragment:wd,lights_phong_fragment:Cd,lights_phong_pars_fragment:Td,lights_physical_fragment:Bd,lights_physical_pars_fragment:Pd,lights_fragment_begin:Rd,lights_fragment_maps:Id,lights_fragment_end:Ld,lightprobes_pars_fragment:Dd,logdepthbuf_fragment:Ud,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Fd,logdepthbuf_vertex:Od,map_fragment:Hd,map_pars_fragment:zd,map_particle_fragment:Gd,map_particle_pars_fragment:kd,metalnessmap_fragment:Vd,metalnessmap_pars_fragment:Qd,morphinstance_vertex:Wd,morphcolor_vertex:Zd,morphnormal_vertex:Xd,morphtarget_pars_vertex:Yd,morphtarget_vertex:qd,normal_fragment_begin:Kd,normal_fragment_maps:Jd,normal_pars_fragment:jd,normal_pars_vertex:$d,normal_vertex:tp,normalmap_pars_fragment:ep,clearcoat_normal_fragment_begin:np,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:sp,iridescence_pars_fragment:rp,opaque_fragment:ap,packing:op,premultiplied_alpha_fragment:lp,project_vertex:cp,dithering_fragment:hp,dithering_pars_fragment:up,roughnessmap_fragment:fp,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:pp,shadowmap_pars_vertex:Ap,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:xp,skinning_pars_vertex:vp,skinning_vertex:_p,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:Sp,tonemapping_fragment:bp,tonemapping_pars_fragment:Ep,transmission_fragment:wp,transmission_pars_fragment:Cp,uv_pars_fragment:Tp,uv_pars_vertex:Bp,uv_vertex:Pp,worldpos_vertex:Rp,background_vert:Ip,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:Op,depth_frag:Hp,distance_vert:zp,distance_frag:Gp,equirect_vert:kp,equirect_frag:Vp,linedashed_vert:Qp,linedashed_frag:Wp,meshbasic_vert:Zp,meshbasic_frag:Xp,meshlambert_vert:Yp,meshlambert_frag:qp,meshmatcap_vert:Kp,meshmatcap_frag:Jp,meshnormal_vert:jp,meshnormal_frag:$p,meshphong_vert:tA,meshphong_frag:eA,meshphysical_vert:nA,meshphysical_frag:iA,meshtoon_vert:sA,meshtoon_frag:rA,points_vert:aA,points_frag:oA,shadow_vert:lA,shadow_frag:cA,sprite_vert:hA,sprite_frag:uA},cr=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:_i});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Fe),new Ki(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},mo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ki(1,10,null),this._boxMesh=new ye(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===kn||t.mapping===ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function go(i,t,e){return new cr(i,{minFilter:Mi,generateMipmaps:t,type:dn,colorSpace:_s,depthBuffer:e})}function is(i,t,e){return new bn({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Be,blending:_i,depthTest:!1,depthWrite:!1})}function Uh(i){return is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nh(i){return is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fA=256,Fh=256,dA=512,Zl=class{constructor(t){this._cubeMapGenerator=new mo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fo(6/r),16),fA),o=Math.min(2*a,Fh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=go(a,!1,!1),n.texture.minFilter=Fe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pA());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fo(s),Fh),dA);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=go(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pA(){return is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var St={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Bn={basic:{uniforms:Ue([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ue([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ue([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ue([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ue([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ue([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ue([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ue([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ue([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ue([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ue([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Ue([St.common,St.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Ue([St.lights,St.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Bn.physical={uniforms:Ue([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var po={r:0,b:0,g:0},AA=new ue,iu=new Zt;iu.set(-1,0,0,0,1,0,0,0,1);function mA(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,g=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let p=S.mapping;(p===kn||p===ii||p===js||p===$s)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=t.get(S)}return S}function m(T){let S=T.background,p=d.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(T,p));let M=T.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==M){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Zl(i)),p.renderTarget=g.fromTexture(S,M,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function A(T){let S=!1,p=_(T);p===null?w(a,o):p&&p.isColor&&(w(p,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,S){let p=_(S);p&&p.isCubeTexture?(c===void 0&&(c=new ye(new Ze(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:bi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AA.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iu),c.material.toneMapped=ae.getTransfer(p.colorSpace)!==he,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ye(new Vs(2,2),new bn({name:"BackgroundMaterial",uniforms:bi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ae.getTransfer(p.colorSpace)!==he,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,S){T.getRGB(po,Ul(i)),e.buffers.color.setClear(po.r,po.g,po.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:A,addToRenderList:y,dispose:b}}function gA(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,Q,I,G,k){let tt=!1,z=f(U,G,I,Q);r!==z&&(r=z,c(r.object)),tt=d(U,G,I,k),tt&&g(U,G,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,b(U,Q,I,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,Q,I,G){let k=G.wireframe===!0,tt=n[Q.id];tt===void 0&&(tt={},n[Q.id]=tt);let z=U.isInstancedMesh===!0?U.id:0,it=tt[z];it===void 0&&(it={},tt[z]=it);let Z=it[I.id];Z===void 0&&(Z={},it[I.id]=Z);let j=Z[k];return j===void 0&&(j=u(l()),Z[k]=j),j}function u(U){let Q=[],I=[],G=[];for(let k=0;k<e;k++)Q[k]=0,I[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:I,attributeDivisors:G,object:U,attributes:{},index:null}}function d(U,Q,I,G){let k=r.attributes,tt=Q.attributes,z=0,it=I.getAttributes();for(let Z in it)if(it[Z].location>=0){let ft=k[Z],wt=tt[Z];if(wt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),ft===void 0||ft.attribute!==wt||wt&&ft.data!==wt.data)return!0;z++}return r.attributesNum!==z||r.index!==G}function g(U,Q,I,G){let k={},tt=Q.attributes,z=0,it=I.getAttributes();for(let Z in it)if(it[Z].location>=0){let ft=tt[Z];ft===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ft=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ft=U.instanceColor));let wt={};wt.attribute=ft,ft&&ft.data&&(wt.data=ft.data),k[Z]=wt,z++}r.attributes=k,r.attributesNum=z,r.index=G}function _(){let U=r.newAttributes;for(let Q=0,I=U.length;Q<I;Q++)U[Q]=0}function m(U){A(U,0)}function A(U,Q){let I=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;I[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),k[U]!==Q&&(i.vertexAttribDivisor(U,Q),k[U]=Q)}function y(){let U=r.newAttributes,Q=r.enabledAttributes;for(let I=0,G=Q.length;I<G;I++)Q[I]!==U[I]&&(i.disableVertexAttribArray(I),Q[I]=0)}function w(U,Q,I,G,k,tt,z){z===!0?i.vertexAttribIPointer(U,Q,I,k,tt):i.vertexAttribPointer(U,Q,I,G,k,tt)}function b(U,Q,I,G){_();let k=G.attributes,tt=I.getAttributes(),z=Q.defaultAttributeValues;for(let it in tt){let Z=tt[it];if(Z.location>=0){let j=k[it];if(j===void 0&&(it==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),it==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){let ft=j.normalized,wt=j.itemSize,Ht=t.get(j);if(Ht===void 0)continue;let q=Ht.buffer,gt=Ht.type,yt=Ht.bytesPerElement,Dt=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===Ba;if(j.isInterleavedBufferAttribute){let xt=j.data,Lt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,oe=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ut=0;Ut<Z.locationSize;Ut++)A(Z.location+Ut,xt.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ut=0;Ut<Z.locationSize;Ut++)m(Z.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ut=0;Ut<Z.locationSize;Ut++)w(Z.location+Ut,wt/Z.locationSize,gt,ft,Lt*yt,(oe+wt/Z.locationSize*Ut)*yt,Dt)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<Z.locationSize;xt++)A(Z.location+xt,j.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<Z.locationSize;xt++)m(Z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xt=0;xt<Z.locationSize;xt++)w(Z.location+xt,wt/Z.locationSize,gt,ft,wt*yt,wt/Z.locationSize*xt*yt,Dt)}}else if(z!==void 0){let ft=z[it];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(Z.location,ft);break;case 3:i.vertexAttrib3fv(Z.location,ft);break;case 4:i.vertexAttrib4fv(Z.location,ft);break;default:i.vertexAttrib1fv(Z.location,ft)}}}}y()}function T(){D();for(let U in n){let Q=n[U];for(let I in Q){let G=Q[I];for(let k in G){let tt=G[k];for(let z in tt)h(tt[z].object),delete tt[z];delete G[k]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let Q=n[U.id];for(let I in Q){let G=Q[I];for(let k in G){let tt=G[k];for(let z in tt)h(tt[z].object),delete tt[z];delete G[k]}}delete n[U.id]}function p(U){for(let Q in n){let I=n[Q];for(let G in I){let k=I[G];if(k[U.id]===void 0)continue;let tt=k[U.id];for(let z in tt)h(tt[z].object),delete tt[z];delete k[U.id]}}}function M(U){for(let Q in n){let I=n[Q],G=U.isInstancedMesh===!0?U.id:0,k=I[G];if(k!==void 0){for(let tt in k){let z=k[tt];for(let it in z)h(z[it].object),delete z[it];delete k[tt]}delete I[G],Object.keys(I).length===0&&delete n[Q]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function xA(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vA(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==pn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==ze&&p!==qe&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:A,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:S}}function _A(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,A=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,w=y*4,b=A.clippingState||null;l.value=b,b=h(g,u,w,d);for(let T=0;T!==w;++T)b[T]=e[T];A.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let A=d+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<A)&&(m=new Float32Array(A));for(let w=0,b=d;w!==_;++w,b+=4)a.copy(f[w]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Oh=256,yA=3,MA=20,su=256,ru=16,SA=3,bA=new L,EA=new Kt,ns=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=bA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(EA));let m=new Ki(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Oh,fo(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===ii?this._setSize(t.image.length===0?Oh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=go(t,!1,!1),n=Math.log2(t)-yA;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=go(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wA(),this._integrationMaterial=CA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ru);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-SA)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(su*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=TA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function wA(){return is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${su}u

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
	`)}function CA(){return is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ru}},`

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
	`)}function TA(){return is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MA}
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
	`)}function BA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===js||d===$s)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new cr(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===js||d===$s,_=d===kn||d===ii;if(g||_){let m=e.get(u),A=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==A)return n===null&&(n=new ns(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new ns(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===js?u.mapping=kn:d===$s&&(u.mapping=ii),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function PA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$e("WebGLRenderer: "+n+" extension not supported."),s}}}function RA(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,A=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,w=m.count>=65535?Ts:Cs,b=new w(Math.ceil(y/3)*6,1),T=b.array;if(_!==null){let p=_.array;A=_.version;for(let M=0,D=0;M<y;M+=3){let C=p[M+0],U=p[M+1],Q=p[M+2];T[D++]=C,T[D++]=U,T[D++]=U,T[D++]=Q,T[D++]=Q,T[D++]=C}}else{A=m.version;for(let p=0,M=0;p<y;p+=3){let D=p+0,C=p+1,U=p+2;T[M++]=D,T[M++]=C,T[M++]=C,T[M++]=U,T[M++]=U,T[M++]=D}}b.version=A;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function IA(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function LA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function DA(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],A=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let b=o.attributes.position.count*w,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*f),p=new Ss(S,b,T,f);p.type=qe,p.needsUpdate=!0;let M=w*4;for(let C=0;C<f;C++){let U=m[C],Q=A[C],I=y[C],G=b*T*4*C;for(let k=0;k<U.count;k++){let tt=k*M;d===!0&&(s.fromBufferAttribute(U,k),S[G+tt+0]=s.x,S[G+tt+1]=s.y,S[G+tt+2]=s.z,S[G+tt+3]=0),g===!0&&(s.fromBufferAttribute(Q,k),S[G+tt+4]=s.x,S[G+tt+5]=s.y,S[G+tt+6]=s.z,S[G+tt+7]=0),_===!0&&(s.fromBufferAttribute(I,k),S[G+tt+8]=s.x,S[G+tt+9]=s.y,S[G+tt+10]=s.z,S[G+tt+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new dt(b,T)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function UA(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var NA={[pl]:"LINEAR_TONE_MAPPING",[Al]:"REINHARD_TONE_MAPPING",[ml]:"CINEON_TONE_MAPPING",[Js]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function FA(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new un;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let f=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ye(h,f),d=new Ks(-1,1,1,-1,0,1),g=null,_=null,m=!1,A,y=null,w=[],b=!1,T=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let M=0;M<w.length;M++){let D=w[M];D.setSize&&D.setSize(S,p)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let p=a.width,M=a.height;w.length>0&&o===null&&(o=new We(p,M,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new We(p,M,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new zn(p,M),r===!0&&(c.format=Cn,c.type=Si)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<w.length;C++){let U=w[C];U.setSize&&U.setSize(p,M),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,p){if(m||S.toneMapping===wn&&w.length===0)return!1;if(y=p,p!==null){let M=p.width,D=p.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return b===!1&&S.setRenderTarget(a),A=S.toneMapping,S.toneMapping=wn,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=A,m=!0;let p=performance.now(),M=(p-T)/1e3;T=p;let D=a,C=o;for(let U=0;U<w.length;U++){let Q=w[U];Q.enabled!==!1&&(Q.render(S,C,D,M),Q.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,f.defines={},ae.getTransfer(g)===he&&(f.defines.SRGB_TRANSFER="");let U=NA[_];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var au=new He,ou=new zn(1,1),lu=new Is(1),cu=new Ss,hu=new na,uu=new Rs,Hh=[],zh=[],Gh=new Float32Array(16),kh=new Float32Array(9),Vh=new Float32Array(4);function ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function OA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function HA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function zA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function GA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function kA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),Ce(e,n)}}function VA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),Ce(e,n)}}function QA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(we(e,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),Ce(e,n)}}function WA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ZA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function XA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function YA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function qA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function KA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function JA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function jA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function _o(i){return i.version===0&&(i.compareFunction=Pl,i.needsUpdate=!0),i}function $A(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_o(ou):r=au,e.setTexture2D(t||r,s)}function tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hu,s)}function em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_o(lu):r=uu,e.setTextureCube(t||r,s)}function nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cu,s)}function im(i){switch(i){case 5126:return OA;case 35664:return HA;case 35665:return zA;case 35666:return GA;case 35674:return kA;case 35675:return VA;case 35676:return QA;case 5124:case 35670:return WA;case 35667:case 35671:return ZA;case 35668:case 35672:return XA;case 35669:case 35673:return YA;case 5125:return qA;case 36294:return KA;case 36295:return JA;case 36296:return jA;case 35678:case 36198:case 36298:case 36306:case 35682:return $A;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return nm}}function sm(i,t){i.uniform1fv(this.addr,t)}function rm(i,t){let e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function am(i,t){let e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function om(i,t){let e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function lm(i,t){let e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cm(i,t){let e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hm(i,t){let e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function um(i,t){i.uniform1iv(this.addr,t)}function fm(i,t){i.uniform2iv(this.addr,t)}function dm(i,t){i.uniform3iv(this.addr,t)}function pm(i,t){i.uniform4iv(this.addr,t)}function Am(i,t){i.uniform1uiv(this.addr,t)}function mm(i,t){i.uniform2uiv(this.addr,t)}function gm(i,t){i.uniform3uiv(this.addr,t)}function xm(i,t){i.uniform4uiv(this.addr,t)}function vm(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_o(ou):a=au;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function _m(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hu,r[a])}function ym(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_o(lu):a=uu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Mm(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cu,r[a])}function Sm(i){switch(i){case 5126:return sm;case 35664:return rm;case 35665:return am;case 35666:return om;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return um;case 35667:case 35671:return fm;case 35668:case 35672:return dm;case 35669:case 35673:return pm;case 5125:return Am;case 36294:return mm;case 36295:return gm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=im(e.type)}},Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sm(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function Qh(i,t){i.seq.push(t),i.map[t.id]=t}function bm(i,t,e){let n=i.name,s=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),a=Ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Qh(e,c===void 0?new Xl(o,i,t):new Yl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new ql(o),Qh(e,f)),e=f}}}var es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Em=37297,wm=0;function Cm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zh=new Zt;function Tm(i){ae._getMatrix(Zh,ae.workingColorSpace,i);let t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ys:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cm(i.getShaderSource(t),o)}else return r}function Bm(i,t){let e=Tm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pm={[pl]:"Linear",[Al]:"Reinhard",[ml]:"Cineon",[Js]:"ACESFilmic",[xl]:"AgX",[vl]:"Neutral",[gl]:"Custom"};function Rm(i,t){let e=Pm[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new L;function Im(){ae.getLuminanceCoefficients(Ao);let i=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function Dm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Um(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function lr(i){return i!==""}function Yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(Nm,Fm)}function Fm(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kl(e)}var Om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(Om,Hm)}function Hm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var zm={[vi]:"SHADOWMAP_TYPE_PCF",[Ji]:"SHADOWMAP_TYPE_VSM"};function Gm(i){return zm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var km={[ii]:"ENVMAP_MODE_REFRACTION"};function Vm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":km[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qm={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[fh]:"ENVMAP_BLENDING_ADD"};function Wm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qm[i.combine]||"ENVMAP_BLENDING_NONE"}function Zm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vm(e),f=Wm(e),u=Lm(e),d=Dm(r),g=s.createProgram(),_,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lr).join(`
`),m.length>0&&(m+=`
`)):(_=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),m=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?te.tonemapping_pars_fragment:"",e.toneMapping!==wn?Rm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Bm("linearToOutputTexel",e.outputColorSpace),Im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),a=Kl(a),a=Yh(a,e),a=qh(a,e),o=Kl(o),o=Yh(o,e),o=qh(o,e),a=Kh(a),o=Kh(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=A+_+a,w=A+m+o,b=Wh(s,s.VERTEX_SHADER,y),T=Wh(s,s.FRAGMENT_SHADER,w);s.attachShader(g,b),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",Q=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(T)||"",G=U.trim(),k=Q.trim(),tt=I.trim(),z=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,T);else{let Z=Xh(s,b,"vertex"),j=Xh(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+Z+`
`+j)}else G!==""?Qt("WebGLProgram: Program Info Log:",G):(k===""||tt==="")&&(it=!1);it&&(C.diagnostics={runnable:z,programLog:G,vertexShader:{log:k,prefix:_},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(b),s.deleteShader(T),p=new es(s,g),M=Um(s,g)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Em)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var Xm=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jl(t),e.set(t,n)),n}},jl=class{constructor(t){this.id=Xm++,this.code=t,this.usedTimes=0}};function Ym(i){return i===si||i===sr||i===rr}function qm(i,t,e,n,s,r){let a=new bs,o=new Jl,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,M,D,C,U,Q){let I=C.fog,G=U.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,tt=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||k,tt),it=u[p.type],Z=n.precision;p.precision!==null&&(Z=n.getMaxPrecision(p.precision),Z!==p.precision&&Qt("WebGLProgram.getParameters:",p.precision,"not supported, using",Z,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=j!==void 0?j.length:0,wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let Ht,q,gt,yt;if(it){let K=Bn[it];Ht=K.vertexShader,q=K.fragmentShader}else{Ht=p.vertexShader,q=p.fragmentShader;let K=o.getVertexShaderStage(p),Mt=o.getFragmentShaderStage(p);o.update(p,K,Mt),gt=K.id,yt=Mt.id}let Dt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Lt=U.isInstancedMesh===!0,oe=U.isBatchedMesh===!0,Ut=!!p.map,Jt=!!p.matcap,jt=!!z,nt=jt&&z.isPMREMTexture===!0,ot=!!p.aoMap,lt=!!p.lightMap,Et=!!p.bumpMap&&p.wireframe===!1,ct=!!p.normalMap,Ft=!!p.displacementMap,Rt=!!p.emissiveMap,Xt=!!p.metalnessMap,Yt=!!p.roughnessMap,ee=p.anisotropy>0,P=p.clearcoat>0,ne=p.diffuseRoughness>0,qt=p.dispersion>0,se=p.retroreflectivity>0,ht=p.iridescence>0,de=p.sheen>0,Nt=p.transmission>0,Gt=ee&&!!p.anisotropyMap,E=P&&!!p.clearcoatMap,x=P&&!!p.clearcoatNormalMap,F=P&&!!p.clearcoatRoughnessMap,st=ne&&!!p.diffuseRoughnessMap,et=ht&&!!p.iridescenceMap,ut=ht&&!!p.iridescenceThicknessMap,At=de&&!!p.sheenColorMap,J=de&&!!p.sheenRoughnessMap,W=!!p.specularMap,pt=!!p.specularColorMap,Tt=!!p.specularIntensityMap,B=Nt&&!!p.transmissionMap,Y=Nt&&!!p.thicknessMap,rt=!!p.gradientMap,N=!!p.alphaMap,X=p.alphaTest>0,at=!!p.alphaHash,mt=!!p.extensions,$=wn;p.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&($=i.toneMapping);let zt=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ct={shaderID:it,shaderType:p.type,shaderName:p.name,vertexShader:Ht,fragmentShader:q,defines:p.defines,customVertexShaderID:gt,customFragmentShaderID:yt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Z,batching:oe,batchingColor:oe&&U._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&U.instanceColor!==null,instancingMorph:Lt&&U.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ut,matcap:Jt,envMap:jt,envMapMode:jt&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?zt.length-1:null,envMapSize:nt?zt[0].width:null,aoMap:ot,lightMap:lt,bumpMap:Et,normalMap:ct,displacementMap:Ft,emissiveMap:Rt,normalMapObjectSpace:ct&&p.normalMapType===Ah,normalMapTangentSpace:ct&&p.normalMapType===ar,packedNormalMap:ct&&p.normalMapType===ar&&Ym(p.normalMap.format),metalnessMap:Xt,roughnessMap:Yt,anisotropy:ee,anisotropyMap:Gt,clearcoat:P,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:ne,diffuseRoughnessMap:st,dispersion:qt,retroreflection:se,iridescence:ht,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:de,sheenColorMap:At,sheenRoughnessMap:J,specularMap:W,specularColorMap:pt,specularIntensityMap:Tt,transmission:Nt,transmissionMap:B,thicknessMap:Y,gradientMap:rt,opaque:p.transparent===!1&&p.blending===ji&&p.alphaToCoverage===!1,alphaMap:N,alphaTest:X,alphaHash:at,combine:p.combine,mapUv:Ut&&d(p.map.channel),aoMapUv:ot&&d(p.aoMap.channel),lightMapUv:lt&&d(p.lightMap.channel),bumpMapUv:Et&&d(p.bumpMap.channel),normalMapUv:ct&&d(p.normalMap.channel),displacementMapUv:Ft&&d(p.displacementMap.channel),emissiveMapUv:Rt&&d(p.emissiveMap.channel),metalnessMapUv:Xt&&d(p.metalnessMap.channel),roughnessMapUv:Yt&&d(p.roughnessMap.channel),anisotropyMapUv:Gt&&d(p.anisotropyMap.channel),clearcoatMapUv:E&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:At&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(p.sheenRoughnessMap.channel),specularMapUv:W&&d(p.specularMap.channel),specularColorMapUv:pt&&d(p.specularColorMap.channel),specularIntensityMapUv:Tt&&d(p.specularIntensityMap.channel),transmissionMapUv:B&&d(p.transmissionMap.channel),thicknessMapUv:Y&&d(p.thicknessMap.channel),alphaMapUv:N&&d(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ct||ee),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Ut||N),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:wt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(K=>K.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:Ut&&p.map.isVideoTexture===!0&&ae.getTransfer(p.map.colorSpace)===he,decodeVideoTextureEmissive:Rt&&p.emissiveMap.isVideoTexture===!0&&ae.getTransfer(p.emissiveMap.colorSpace)===he,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===En,flipSided:p.side===Be,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:mt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&p.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function _(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)M.push(D),M.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(m(M,p),A(M,p)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function A(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let M=u[p.type],D;if(M){let C=Bn[M];D=Ih.clone(C.uniforms)}else D=p.uniforms;return D}function w(p,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Zm(i,M,p,s),c.push(D),h.set(M,D)),D}function b(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function Km(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,m,A){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:A},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=m,y.group=A),t++,y}function l(u,d,g,_,m,A,y){y.reversedDepth===!0&&(m=-m);let w=o(u,d,g,_,m,A);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(u,d,g,_,m,A){let y=o(u,d,g,_,m,A);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||Jm),n.length>1&&n.sort(d||jh),s.length>1&&s.sort(d||jh)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function jm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $m(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Kt};break;case"SpotLight":e={position:new L,direction:new L,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var eg=0;function ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ig(i){let t=new $m,e=tg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ue,a=new ue;function o(c){let h=0,f=0,u=0,d=0,g=0,_=0,m=0,A=0,y=0,w=0,b=0,T=0,S=0,p=0,M=0,D=0;c.sort(ng);for(let U=0,Q=c.length;U<Q;U++){let I=c[U],G=I.color,k=I.intensity,tt=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===si?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*k,f+=G.g*k,u+=G.b*k;else if(I.isSunLight){let it=t.get(I);if(it.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,j=e.get(I);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=z;let ft=Z.getViewportCount();for(let wt=0;wt<ft;wt++)n.sunShadowMatrix[_+wt]=Z.getMatrix(wt),n.sunShadowCascade[_+wt]=Z._cascadeData[wt];_+=ft,g++}n.sun[d]=it,d++}else if(I.isDirectionalLight){let it=t.get(I);if(it.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,j=e.get(I);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=it,m++}else if(I.isSpotLight){let it=t.get(I);it.position.setFromMatrixPosition(I.matrixWorld),it.color.copy(G).multiplyScalar(k),it.distance=tt,it.coneCos=Math.cos(I.angle),it.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),it.decay=I.decay,n.spot[y]=it;let Z=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,Z.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[y]=Z.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=z,p++}y++}else if(I.isRectAreaLight){let it=t.get(I);it.color.copy(G).multiplyScalar(k),it.halfWidth.set(I.width*.5,0,0),it.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=it,w++}else if(I.isPointLight){let it=t.get(I);if(it.color.copy(I.color).multiplyScalar(I.intensity),it.distance=I.distance,it.decay=I.decay,I.castShadow){let Z=I.shadow,j=e.get(I);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,n.pointShadow[A]=j,n.pointShadowMap[A]=z,n.pointShadowMatrix[A]=I.shadow.matrix,S++}n.point[A]=it,A++}else if(I.isHemisphereLight){let it=t.get(I);it.skyColor.copy(I.color).multiplyScalar(k),it.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[b]=it,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==A||C.spotLength!==y||C.rectAreaLength!==w||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==p||C.numSpotMaps!==M)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=A,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,C.sunLength=d,C.directionalLength=m,C.pointLength=A,C.spotLength=y,C.rectAreaLength=w,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=p,C.numSpotMaps=M,n.version=eg++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,m=0,A=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(A),f++}else if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(A),u++}else if(b.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(A),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(A),g++}else if(b.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(A),a.identity(),r.copy(b.matrixWorld),r.premultiply(A),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(A),d++}else if(b.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(A),m++}}}return{setup:o,setupView:l,state:n}}function tu(i){let t=new ig(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tu(i),t.set(s,[o])):r>=a.length?(o=new tu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,og=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],lg=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],eu=new ue,or=new L,Wl=new L;function cg(i,t,e){let n=new Jn,s=new dt,r=new dt,a=new Ae,o=new da,l=new pa,c={},h=e.maxTextureSize,f={[ni]:Be,[Be]:ni,[En]:En},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:rg,fragmentShader:ag}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new un;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vi;let A=this.type;this.render=function(S,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Zc&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vi);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(_i),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let I=A!==this.type;I&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=S.length;G<k;G++){let tt=S[G],z=tt.shadow;if(z===void 0){Qt("WebGLShadowMap:",tt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let it=z.getFrameExtents();s.multiply(it),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,z.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ji){if(tt.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new We(s.x,s.y,{format:si,type:dn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),z.map.texture.name=tt.name+".shadowMap",z.map.depthTexture=new zn(s.x,s.y,qe),z.map.depthTexture.name=tt.name+".shadowMapDepth",z.map.depthTexture.format=_n,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ve,z.map.depthTexture.magFilter=ve}else tt.isPointLight?(z.map=new cr(s.x),z.map.depthTexture=new Is(s.x,fn)):(z.map=new We(s.x,s.y),z.map.depthTexture=new zn(s.x,s.y,fn)),z.map.depthTexture.name=tt.name+".shadowMap",z.map.depthTexture.format=_n,this.type===vi?(z.map.depthTexture.compareFunction=Z?Bl:Tl,z.map.depthTexture.minFilter=Fe,z.map.depthTexture.magFilter=Fe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ve,z.map.depthTexture.magFilter=ve);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();tt.isPointLight!==!0&&z.updateMatrices(tt,M);let ft=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let wt=0;wt<j;wt++){let Ht=z.getCamera(wt);if(tt.isPointLight){let q=z.camera,gt=z.matrix,yt=tt.distance||q.far;yt!==q.far&&(q.far=yt,q.updateProjectionMatrix()),or.setFromMatrixPosition(tt.matrixWorld),q.position.copy(or),Wl.copy(q.position),Wl.add(og[wt]),q.up.copy(lg[wt]),q.lookAt(Wl),q.updateMatrixWorld(),gt.makeTranslation(-or.x,-or.y,-or.z),eu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(eu,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(wt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),Q.viewport(a)}n=z.getFrustum(wt),b(p,M,Ht,tt,ft,this.type)}z.isPointLightShadow!==!0&&this.type===Ji&&y(z,M),z.needsUpdate=!1}A=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,U)};function y(S,p){let M=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new We(s.x,s.y,{format:si,type:dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,M,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,M,d,_,null)}function w(S,p,M,D){let C=null,U=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)C=U;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let Q=C.uuid,I=p.uuid,G=c[Q];G===void 0&&(G={},c[Q]=G);let k=G[I];k===void 0&&(k=C.clone(),G[I]=k,p.addEventListener("dispose",T)),C=k}if(C.visible=p.visible,C.wireframe=p.wireframe,D===Ji?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:f[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let Q=i.properties.get(C);Q.light=M}return C}function b(S,p,M,D,C,U){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Ji)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let G=t.update(S),k=S.material;if(Array.isArray(k)){let tt=G.groups;for(let z=0,it=tt.length;z<it;z++){let Z=tt[z],j=k[Z.materialIndex];if(j&&j.visible){let ft=w(S,j,D,U);S.onBeforeShadow(i,S,p,M,G,ft,Z),i.renderBufferDirect(M,null,G,ft,S,Z),S.onAfterShadow(i,S,p,M,G,ft,Z)}}}else if(k.visible){let tt=w(S,k,D,U);S.onBeforeShadow(i,S,p,M,G,tt,null),i.renderBufferDirect(M,null,G,tt,S,null),S.onAfterShadow(i,S,p,M,G,tt,null)}}let I=S.children;for(let G=0,k=I.length;G<k;G++)b(I[G],p,M,D,C,U)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let D=c[M],C=S.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function hg(i,t){function e(){let B=!1,Y=new Ae,rt=null,N=new Ae(0,0,0,0);return{setMask:function(X){rt!==X&&!B&&(i.colorMask(X,X,X,X),rt=X)},setLocked:function(X){B=X},setClear:function(X,at,mt,$,zt){zt===!0&&(X*=$,at*=$,mt*=$),Y.set(X,at,mt,$),N.equals(Y)===!1&&(i.clearColor(X,at,mt,$),N.copy(Y))},reset:function(){B=!1,rt=null,N.set(-1,0,0,0)}}}function n(){let B=!1,Y=!1,rt=null,N=null,X=null;return{setReversed:function(at){if(Y!==at){let mt=t.get("EXT_clip_control");at?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),Y=at;let $=X;X=null,this.setClear($)}},getReversed:function(){return Y},setTest:function(at){at?xt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(at){rt!==at&&!B&&(i.depthMask(at),rt=at)},setFunc:function(at){if(Y&&(at=wh[at]),N!==at){switch(at){case Vr:i.depthFunc(i.NEVER);break;case Qr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}N=at}},setLocked:function(at){B=at},setClear:function(at){X!==at&&(X=at,Y&&(at=1-at),i.clearDepth(at))},reset:function(){B=!1,rt=null,N=null,X=null,Y=!1}}}function s(){let B=!1,Y=null,rt=null,N=null,X=null,at=null,mt=null,$=null,zt=null;return{setTest:function(Ct){B||(Ct?xt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Ct){Y!==Ct&&!B&&(i.stencilMask(Ct),Y=Ct)},setFunc:function(Ct,K,Mt){(rt!==Ct||N!==K||X!==Mt)&&(i.stencilFunc(Ct,K,Mt),rt=Ct,N=K,X=Mt)},setOp:function(Ct,K,Mt){(at!==Ct||mt!==K||$!==Mt)&&(i.stencilOp(Ct,K,Mt),at=Ct,mt=K,$=Mt)},setLocked:function(Ct){B=Ct},setClear:function(Ct){zt!==Ct&&(i.clearStencil(Ct),zt=Ct)},reset:function(){B=!1,Y=null,rt=null,N=null,X=null,at=null,mt=null,$=null,zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],_=null,m=!1,A=null,y=null,w=null,b=null,T=null,S=null,p=null,M=new Kt(0,0,0),D=0,C=!1,U=null,Q=null,I=null,G=null,k=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,it=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=it>=2);let j=null,ft={},wt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),q=new Ae().fromArray(wt),gt=new Ae().fromArray(Ht);function yt(B,Y,rt,N){let X=new Uint8Array(4),at=i.createTexture();i.bindTexture(B,at),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<rt;mt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,N,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(Y+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return at}let Dt={};Dt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Gi),ct(!1),Ft(ll),xt(i.CULL_FACE),lt(_i);function xt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Lt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function oe(B,Y){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[B]===Y?!1:(i.bindFramebuffer(B,Y),u[B]=Y,!0)}function Ut(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function Jt(B,Y){let rt=g,N=!1;if(B){rt=d.get(Y),rt===void 0&&(rt=[],d.set(Y,rt));let X=B.textures;if(rt.length!==X.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let at=0,mt=X.length;at<mt;at++)rt[at]=i.COLOR_ATTACHMENT0+at;rt.length=X.length,N=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,N=!0);N&&i.drawBuffers(rt)}function jt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let nt={[yi]:i.FUNC_ADD,[Yc]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};nt[Kc]=i.MIN,nt[Jc]=i.MAX;let ot={[jc]:i.ZERO,[$c]:i.ONE,[th]:i.SRC_COLOR,[fl]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(B,Y,rt,N,X,at,mt,$,zt,Ct){if(B===_i){m===!0&&(Lt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),B!==Xc){if(B!==A||Ct!==C){if((y!==yi||T!==yi)&&(i.blendEquation(i.FUNC_ADD),y=yi,T=yi),Ct)switch(B){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",B);break}else switch(B){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",B);break}w=null,b=null,S=null,p=null,M.set(0,0,0),D=0,A=B,C=Ct}return}X=X||Y,at=at||rt,mt=mt||N,(Y!==y||X!==T)&&(i.blendEquationSeparate(nt[Y],nt[X]),y=Y,T=X),(rt!==w||N!==b||at!==S||mt!==p)&&(i.blendFuncSeparate(ot[rt],ot[N],ot[at],ot[mt]),w=rt,b=N,S=at,p=mt),($.equals(M)===!1||zt!==D)&&(i.blendColor($.r,$.g,$.b,zt),M.copy($),D=zt),A=B,C=!1}function Et(B,Y){B.side===En?Lt(i.CULL_FACE):xt(i.CULL_FACE);let rt=B.side===Be;Y&&(rt=!rt),ct(rt),B.blending===ji&&B.transparent===!1?lt(_i):lt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let N=B.stencilWrite;o.setTest(N),N&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(B){U!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),U=B)}function Ft(B){B!==Qc?(xt(i.CULL_FACE),B!==Q&&(B===ll?i.cullFace(i.BACK):B===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),Q=B}function Rt(B){B!==I&&(z&&i.lineWidth(B),I=B)}function Xt(B,Y,rt){B?(xt(i.POLYGON_OFFSET_FILL),(G!==Y||k!==rt)&&(G=Y,k=rt,a.getReversed()&&(Y=-Y,rt=-rt),i.polygonOffset(Y,rt))):Lt(i.POLYGON_OFFSET_FILL)}function Yt(B){B?xt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function ee(B){B===void 0&&(B=i.TEXTURE0+tt-1),j!==B&&(i.activeTexture(B),j=B)}function P(B,Y,rt){rt===void 0&&(j===null?rt=i.TEXTURE0+tt-1:rt=j);let N=ft[rt];N===void 0&&(N={type:void 0,texture:void 0},ft[rt]=N),(N.type!==B||N.texture!==Y)&&(j!==rt&&(i.activeTexture(rt),j=rt),i.bindTexture(B,Y||Dt[B]),N.type=B,N.texture=Y)}function ne(){let B=ft[j];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function ht(){try{i.texSubImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function de(){try{i.texSubImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function E(){try{i.texStorage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function x(){try{i.texStorage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function F(){try{i.texImage2D(...arguments)}catch(B){Vt("WebGLState:",B)}}function st(){try{i.texImage3D(...arguments)}catch(B){Vt("WebGLState:",B)}}function et(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function ut(B,Y){f[B]!==Y&&(i.pixelStorei(B,Y),f[B]=Y)}function At(B){q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function J(B){gt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),gt.copy(B))}function W(B,Y){let rt=c.get(Y);rt===void 0&&(rt=new WeakMap,c.set(Y,rt));let N=rt.get(B);N===void 0&&(N=i.getUniformBlockIndex(Y,B.name),i.uniformBlockBinding(Y,N,N),rt.set(B,N))}function pt(B,Y,rt){let X=c.get(Y).get(B);l[X]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,X,rt),l[X]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,ft={},u={},l={},d=new WeakMap,g=[],_=null,m=!1,A=null,y=null,w=null,b=null,T=null,S=null,p=null,M=new Kt(0,0,0),D=0,C=!1,U=null,Q=null,I=null,G=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Lt,bindFramebuffer:oe,getBoundFramebuffer:Ut,drawBuffers:Jt,useProgram:jt,setBlending:lt,setMaterial:Et,setFlipSided:ct,setCullFace:Ft,setLineWidth:Rt,setPolygonOffset:Xt,setScissorTest:Yt,activeTexture:ee,bindTexture:P,unbindTexture:ne,compressedTexImage2D:qt,compressedTexImage3D:se,texImage2D:F,texImage3D:st,pixelStorei:ut,getParameter:et,updateUBOMapping:W,uniformBlockBinding:pt,texStorage2D:E,texStorage3D:x,texSubImage2D:ht,texSubImage3D:de,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Gt,scissor:At,viewport:J,reset:Tt}}function ug(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(E,x){return m?new OffscreenCanvas(E,x):Ms("canvas")}function y(E,x,F){let st=1,et=Gt(E);if((et.width>F||et.height>F)&&(st=F/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ut=Math.floor(st*et.width),At=Math.floor(st*et.height);u===void 0&&(u=A(ut,At));let J=x?A(ut,At):u;return J.width=ut,J.height=At,J.getContext("2d").drawImage(E,0,0,ut,At),Qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+At+")."),J}else return"data"in E&&Qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function w(E){return E.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,F,st,et,ut=!1){if(E!==null){if(i[E]!==void 0)return i[E];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let At;st&&(At=t.get("EXT_texture_norm16"),At||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(F===i.FLOAT&&(J=i.R32F),F===i.HALF_FLOAT&&(J=i.R16F),F===i.UNSIGNED_BYTE&&(J=i.R8),F===i.UNSIGNED_SHORT&&At&&(J=At.R16_EXT),F===i.SHORT&&At&&(J=At.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.R8UI),F===i.UNSIGNED_SHORT&&(J=i.R16UI),F===i.UNSIGNED_INT&&(J=i.R32UI),F===i.BYTE&&(J=i.R8I),F===i.SHORT&&(J=i.R16I),F===i.INT&&(J=i.R32I)),x===i.RG&&(F===i.FLOAT&&(J=i.RG32F),F===i.HALF_FLOAT&&(J=i.RG16F),F===i.UNSIGNED_BYTE&&(J=i.RG8),F===i.UNSIGNED_SHORT&&At&&(J=At.RG16_EXT),F===i.SHORT&&At&&(J=At.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RG8UI),F===i.UNSIGNED_SHORT&&(J=i.RG16UI),F===i.UNSIGNED_INT&&(J=i.RG32UI),F===i.BYTE&&(J=i.RG8I),F===i.SHORT&&(J=i.RG16I),F===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGB8UI),F===i.UNSIGNED_SHORT&&(J=i.RGB16UI),F===i.UNSIGNED_INT&&(J=i.RGB32UI),F===i.BYTE&&(J=i.RGB8I),F===i.SHORT&&(J=i.RGB16I),F===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),F===i.UNSIGNED_INT&&(J=i.RGBA32UI),F===i.BYTE&&(J=i.RGBA8I),F===i.SHORT&&(J=i.RGBA16I),F===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&At&&(J=At.RGB16_EXT),F===i.SHORT&&At&&(J=At.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let W=ut?ys:ae.getTransfer(et);F===i.FLOAT&&(J=i.RGBA32F),F===i.HALF_FLOAT&&(J=i.RGBA16F),F===i.UNSIGNED_BYTE&&(J=W===he?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&At&&(J=At.RGBA16_EXT),F===i.SHORT&&At&&(J=At.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(E,x){let F;return E?x===null||x===fn||x===Si?F=i.DEPTH24_STENCIL8:x===qe?F=i.DEPTH32F_STENCIL8:x===$i&&(F=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===Si?F=i.DEPTH_COMPONENT24:x===qe?F=i.DEPTH_COMPONENT32F:x===$i&&(F=i.DEPTH_COMPONENT16),F}function M(E,x){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==ve&&E.minFilter!==Fe?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function D(E){let x=new WeakRef(E);n.get(E).__ref=x,g.add(x),_.register(E,x,x)}function C(E){let x=n.get(E).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function U(E){I(E.target)}function Q(E){G(E.target)}function I(E){E.removeEventListener("dispose",U),C(E),tt(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function G(E){E.removeEventListener("dispose",Q),C(E),it(E)}function k(){for(let E of g){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?G(x):I(x))}g.clear(),f.clear()}function tt(E){let x=n.get(E);if(x.__webglInit===void 0)return;let F=E.source,st=d.get(F);if(st){let et=st[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(E),Object.keys(st).length===0&&d.delete(F)}n.remove(E)}function z(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let F=E.source,st=d.get(F);delete st[x.__cacheKey],a.memory.textures--}function it(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&I(F),E.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let ut=0;ut<x.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(x.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)i.deleteFramebuffer(x.__webglFramebuffer[et]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=E.textures;for(let et=0,ut=st.length;et<ut;et++){let At=n.get(st[et]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(E)}let Z=0;function j(){Z=0}function ft(){return Z}function wt(E){Z=E}function Ht(){let E=Z;return E>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,E}function q(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function gt(E,x){let F=n.get(E);if(E.isVideoTexture&&de(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let st=E.image;if(st===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(F,E,x);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function yt(E,x){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){lt(F,E,x);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Dt(E,x){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){lt(F,E,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function xt(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Et(F,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Lt={[Kr]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},oe={[ve]:i.NEAREST,[Ta]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Ut={[gh]:i.NEVER,[Pl]:i.ALWAYS,[xh]:i.LESS,[Tl]:i.LEQUAL,[vh]:i.EQUAL,[Bl]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function Jt(E,x){let F=x.magFilter,st=x.minFilter;if(x.type===qe&&x.format!==_n&&x.format!==Cn&&t.has("OES_texture_float_linear")===!1&&((F!==ve||st!==ve&&st!==Ta)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=ve,st=st!==ve&&st!==Fe&&x.mipmaps.length>0?Ta:ve),i.texParameteri(E,i.TEXTURE_WRAP_S,Lt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Lt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Lt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,oe[F]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,oe[st]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ut[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ve||x.minFilter!==yl&&x.minFilter!==Mi||x.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function jt(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",U),D(x));let st=x.source,et=d.get(st);et===void 0&&(et={},d.set(st,et));let ut=q(x);if(ut!==E.__cacheKey){et[ut]===void 0&&(et[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),et[ut].usedTimes++;let At=et[E.__cacheKey];At!==void 0&&(et[E.__cacheKey].usedTimes--,At.usedTimes===0&&z(x)),E.__cacheKey=ut,E.__webglTexture=et[ut].texture}return F}function nt(E,x,F){return Math.floor(Math.floor(E/F)/x)}function ot(E,x,F,st){let ut=E.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,st,x.data);else{ut.sort((Tt,B)=>Tt.start-B.start);let At=0;for(let Tt=1;Tt<ut.length;Tt++){let B=ut[At],Y=ut[Tt],rt=B.start+B.count,N=nt(Y.start,x.width,4),X=nt(B.start,x.width,4);Y.start<=rt+1&&N===X&&nt(Y.start+Y.count-1,x.width,4)===N?B.count=Math.max(B.count,Y.start+Y.count-B.start):(++At,ut[At]=Y)}ut.length=At+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),W=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Tt=0,B=ut.length;Tt<B;Tt++){let Y=ut[Tt],rt=Math.floor(Y.start/4),N=Math.ceil(Y.count/4),X=rt%x.width,at=Math.floor(rt/x.width),mt=N,$=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,at),e.texSubImage2D(i.TEXTURE_2D,0,X,at,mt,$,F,st,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function lt(E,x,F){let st=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=i.TEXTURE_3D);let et=jt(E,x),ut=x.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+F);let At=n.get(ut);if(ut.version!==At.__version||et===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let $=ae.getPrimaries(ae.workingColorSpace),zt=x.colorSpace===Vn?null:ae.getPrimaries(x.colorSpace),Ct=x.colorSpace===Vn||$===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let W=y(x.image,!1,s.maxTextureSize);W=Nt(x,W);let pt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),B=S(x.internalFormat,pt,Tt,x.normalized,x.colorSpace,x.isVideoTexture);Jt(st,x);let Y,rt=x.mipmaps,N=x.isVideoTexture!==!0,X=At.__version===void 0||et===!0,at=ut.dataReady,mt=M(x,W);if(x.isDepthTexture)B=p(x.format===Cn,x.type),X&&(N?e.texStorage2D(i.TEXTURE_2D,1,B,W.width,W.height):e.texImage2D(i.TEXTURE_2D,0,B,W.width,W.height,0,pt,Tt,null));else if(x.isDataTexture)if(rt.length>0){N&&X&&e.texStorage2D(i.TEXTURE_2D,mt,B,rt[0].width,rt[0].height);for(let $=0,zt=rt.length;$<zt;$++)Y=rt[$],N?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Y.width,Y.height,pt,Tt,Y.data):e.texImage2D(i.TEXTURE_2D,$,B,Y.width,Y.height,0,pt,Tt,Y.data);x.generateMipmaps=!1}else N?(X&&e.texStorage2D(i.TEXTURE_2D,mt,B,W.width,W.height),at&&ot(x,W,pt,Tt)):e.texImage2D(i.TEXTURE_2D,0,B,W.width,W.height,0,pt,Tt,W.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,B,rt[0].width,rt[0].height,W.depth);for(let $=0,zt=rt.length;$<zt;$++)if(Y=rt[$],x.format!==pn)if(pt!==null)if(N){if(at)if(x.layerUpdates.size>0){let Ct=Ol(Y.width,Y.height,x.format,x.type);for(let K of x.layerUpdates){let Mt=Y.data.subarray(K*Ct/Y.data.BYTES_PER_ELEMENT,(K+1)*Ct/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,K,Y.width,Y.height,1,pt,Mt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Y.width,Y.height,W.depth,pt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,B,Y.width,Y.height,W.depth,0,Y.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Y.width,Y.height,W.depth,pt,Tt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,B,Y.width,Y.height,W.depth,0,pt,Tt,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{N&&X&&e.texStorage2D(i.TEXTURE_2D,mt,B,rt[0].width,rt[0].height);for(let $=0,zt=rt.length;$<zt;$++)Y=rt[$],x.format!==pn?pt!==null?N?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Y.width,Y.height,pt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,$,B,Y.width,Y.height,0,Y.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Y.width,Y.height,pt,Tt,Y.data):e.texImage2D(i.TEXTURE_2D,$,B,Y.width,Y.height,0,pt,Tt,Y.data)}else if(x.isDataArrayTexture)if(N){if(X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,B,W.width,W.height,W.depth),at)if(x.layerUpdates.size>0){let $=Ol(W.width,W.height,x.format,x.type);for(let zt of x.layerUpdates){let Ct=W.data.subarray(zt*$/W.data.BYTES_PER_ELEMENT,(zt+1)*$/W.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,W.width,W.height,1,pt,Tt,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,pt,Tt,W.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,W.width,W.height,W.depth,0,pt,Tt,W.data);else if(x.isData3DTexture)N?(X&&e.texStorage3D(i.TEXTURE_3D,mt,B,W.width,W.height,W.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,pt,Tt,W.data)):e.texImage3D(i.TEXTURE_3D,0,B,W.width,W.height,W.depth,0,pt,Tt,W.data);else if(x.isFramebufferTexture){if(X)if(N)e.texStorage2D(i.TEXTURE_2D,mt,B,W.width,W.height);else{let $=W.width,zt=W.height;for(let Ct=0;Ct<mt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,B,$,zt,0,pt,Tt,null),$>>=1,zt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let $=i.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==$){$.appendChild(W),f.add(x),$.onpaint=Mt=>{let kt=Mt.changedElements;for(let Me of f)kt.includes(Me.image)&&(Me.needsUpdate=!0)},$.requestPaint();return}let zt;try{zt=$.getElementImageDefaultSize(W)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;$.requestPaint();return}let Ct=Math.ceil(zt.width),K=Math.ceil(zt.height);if(Ct===0||K===0)return;(X||E.__width!==Ct||E.__height!==K)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,K,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ct,E.__height=K),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,W,{width:Ct,height:K}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(N&&X){let $=Gt(rt[0]);e.texStorage2D(i.TEXTURE_2D,mt,B,$.width,$.height)}for(let $=0,zt=rt.length;$<zt;$++)Y=rt[$],N?at&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,pt,Tt,Y):e.texImage2D(i.TEXTURE_2D,$,B,pt,Tt,Y);x.generateMipmaps=!1}else if(N){if(X){let $=Gt(W);e.texStorage2D(i.TEXTURE_2D,mt,B,$.width,$.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Tt,W)}else e.texImage2D(i.TEXTURE_2D,0,B,pt,Tt,W);w(x)&&x.mipmapsAutoUpdate===!0&&b(st),At.__version=ut.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Et(E,x,F){if(x.image.length!==6)return;let st=jt(E,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let ut=n.get(et);if(et.version!==ut.__version||st===!0){e.activeTexture(i.TEXTURE0+F);let At=ae.getPrimaries(ae.workingColorSpace),J=x.colorSpace===Vn?null:ae.getPrimaries(x.colorSpace),W=x.colorSpace===Vn||At===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let pt=x.isCompressedTexture||x.image[0].isCompressedTexture,Tt=x.image[0]&&x.image[0].isDataTexture,B=[];for(let K=0;K<6;K++)!pt&&!Tt?B[K]=y(x.image[K],!0,s.maxCubemapSize):B[K]=Tt?x.image[K].image:x.image[K],B[K]=Nt(x,B[K]);let Y=B[0],rt=r.convert(x.format,x.colorSpace),N=r.convert(x.type),X=S(x.internalFormat,rt,N,x.normalized,x.colorSpace),at=x.isVideoTexture!==!0,mt=ut.__version===void 0||st===!0,$=et.dataReady,zt=M(x,Y);Jt(i.TEXTURE_CUBE_MAP,x);let Ct;if(x.isDepthTexture){if(X=p(x.format===Cn,x.type),mt)if(at)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,Y.width,Y.height);else for(let K=0;K<6;K++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,X,Y.width,Y.height,0,rt,N,null)}else if(pt){at&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,X,Y.width,Y.height);for(let K=0;K<6;K++){Ct=B[K].mipmaps;for(let Mt=0;Mt<Ct.length;Mt++){let kt=Ct[Mt];x.format!==pn?rt!==null?at?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,kt.width,kt.height,rt,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,X,kt.width,kt.height,0,kt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,kt.width,kt.height,rt,N,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,X,kt.width,kt.height,0,rt,N,kt.data)}}}else{if(Ct=x.mipmaps,at&&mt){Ct.length>0&&zt++;let K=Gt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,X,K.width,K.height)}for(let K=0;K<6;K++)if(Tt){at?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,B[K].width,B[K].height,rt,N,B[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,X,B[K].width,B[K].height,0,rt,N,B[K].data);for(let Mt=0;Mt<Ct.length;Mt++){let Me=Ct[Mt].image[K].image;at?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,Me.width,Me.height,rt,N,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,X,Me.width,Me.height,0,rt,N,Me.data)}}else{at?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,rt,N,B[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,X,rt,N,B[K]);for(let Mt=0;Mt<Ct.length;Mt++){let kt=Ct[Mt];at?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,rt,N,kt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,X,rt,N,kt.image[K])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ut.__version=et.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ct(E,x,F,st,et,ut){let At=r.convert(F.format,F.colorSpace),J=r.convert(F.type),W=S(F.internalFormat,At,J,F.normalized,F.colorSpace),pt=n.get(x),Tt=n.get(F);if(Tt.__renderTarget=x,!pt.__hasExternalTextures){let B=Math.max(1,x.width>>ut),Y=Math.max(1,x.height>>ut);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,W,B,Y,x.depth,0,At,J,null):e.texImage2D(et,ut,W,B,Y,0,At,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,Tt.__webglTexture,0,se(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,Tt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(E,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let st=x.depthTexture,et=st&&st.isDepthTexture?st.type:null,ut=p(x.stencilBuffer,et),At=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),ut,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),ut,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ut,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,E)}else{let st=x.textures;for(let et=0;et<st.length;et++){let ut=st[et],At=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),W=S(ut.internalFormat,At,J,ut.normalized,ut.colorSpace);ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),W,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(E,x,F){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(x.depthTexture);et.__renderTarget=x;let ut=st?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||ut.width!==x.width||ut.height!==x.height)&&(ut.width=x.width,ut.height=x.height,x.depthTexture.needsUpdate=!0),st?xt(x.depthTexture,0):gt(x.depthTexture,0);let At=et.__webglTexture,J=se(x),W=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,pt=x.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===_n)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,W,At,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pt,W,At,0);else if(x.depthTexture.format===Cn)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,W,At,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,pt,W,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(E){let x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let st=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=st}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let st=0;st<6;st++)Rt(x.__webglFramebuffer[st],E,st);else E.texture.mipmaps.length>0?Rt(x.__webglFramebuffer[0],E,0):Rt(x.__webglFramebuffer,E,0);else if(F){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[st],E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(E,x,F){let st=n.get(E);x!==void 0&&ct(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Xt(E)}function ee(E){let x=E.texture,F=n.get(E),st=n.get(x);E.addEventListener("dispose",Q),D(E);let et=E.textures,ut=E.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=x.version,a.memory.textures++),ut){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let W=0;W<x.mipmaps.length;W++)F.__webglFramebuffer[J][W]=i.createFramebuffer()}else F.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)F.__webglFramebuffer[J]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(At)for(let J=0,W=et.length;J<W;J++){let pt=n.get(et[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ht(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let W=et[J];F.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let pt=r.convert(W.format,W.colorSpace),Tt=r.convert(W.type),B=S(W.internalFormat,pt,Tt,W.normalized,W.colorSpace,E.isXRRenderTarget===!0),Y=se(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,B,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,F.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)ct(F.__webglFramebuffer[J][W],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,W);else ct(F.__webglFramebuffer[J],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(At){for(let J=0,W=et.length;J<W;J++){let pt=et[J],Tt=n.get(pt),B=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(B=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Tt.__webglTexture),Jt(B,pt),ct(F.__webglFramebuffer,E,pt,i.COLOR_ATTACHMENT0+J,B,0),w(pt)&&b(B)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),Jt(J,x),x.mipmaps.length>0)for(let W=0;W<x.mipmaps.length;W++)ct(F.__webglFramebuffer[W],E,x,i.COLOR_ATTACHMENT0,J,W);else ct(F.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,J,0);w(x)?b(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Xt(E)}function P(E){let x=E.textures;for(let F=0,st=x.length;F<st;F++){let et=x[F];if(w(et)&&et.mipmapsAutoUpdate===!0){let ut=T(E),At=n.get(et).__webglTexture;e.bindTexture(ut,At),b(ut),e.unbindTexture()}}}let ne=[];function qt(E){if(E.samples>0){if(ht(E)===!1){let x=E.textures,F=E.width,st=E.height,et=i.COLOR_BUFFER_BIT,ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),J=x.length>1;if(J)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[pt]);let Tt=n.get(x[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,F,st,0,0,F,st,et,i.NEAREST),l===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+pt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ne.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,At.__webglColorRenderbuffer[pt]);let Tt=n.get(x[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function se(E){return Math.min(s.maxSamples,E.samples)}function ht(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function de(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Nt(E,x){let F=E.colorSpace,st=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==_s&&F!==Vn&&(ae.getTransfer(F)===he?(st!==pn||et!==ze)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",F)),x}function Gt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=j,this.getTextureUnits=ft,this.setTextureUnits=wt,this.setTexture2D=gt,this.setTexture2DArray=yt,this.setTexture3D=Dt,this.setTextureCube=xt,this.rebindTextures=Yt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ht,this.dispose=k}function fg(i,t){function e(n,s=Vn){let r,a=ae.getTransfer(s);if(n===ze)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===qe)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Cl)return i.RGB;if(n===pn)return i.RGBA;if(n===_n)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===Ia)return i.RED;if(n===La)return i.RED_INTEGER;if(n===si)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===tr||n===er||n===nr||n===ir)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Na||n===Fa||n===Oa||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Ga||n===ka||n===Va||n===Qa||n===sr||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===Ga)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Va)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Za||n===Xa||n===Ya||n===qa||n===Ka||n===Ja||n===ja||n===$a||n===to||n===eo||n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===to)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===so)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===oo||n===lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ao)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===co||n===ho||n===rr||n===uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pg=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:dg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new $l,A={},y=e.getContextAttributes(),w=null,b=null,T=[],S=[],p=new dt,M=null,D=null,C=new De;C.viewport=new Ae;let U=new De;U.viewport=new Ae;let Q=[C,U],I=new Ea,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let gt=T[q];return gt===void 0&&(gt=new Wi,T[q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(q){let gt=T[q];return gt===void 0&&(gt=new Wi,T[q]=gt),gt.getGripSpace()},this.getHand=function(q){let gt=T[q];return gt===void 0&&(gt=new Wi,T[q]=gt),gt.getHandSpace()};function tt(q){let gt=S.indexOf(q.inputSource);if(gt===-1)return;let yt=T[gt];yt!==void 0&&(yt.update(q.inputSource,q.frame,c||a),yt.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",it);for(let q=0;q<T.length;q++){let gt=S[q];gt!==null&&(S[q]=null,T[q].disconnect(gt))}G=null,k=null,m.reset();for(let q in A)delete A[q];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,b=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(p.width,p.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",z),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Dt=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?Cn:_n,Dt=y.stencil?Si:fn);let Lt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new We(u.textureWidth,u.textureHeight,{format:pn,type:ze,depthTexture:new zn(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new We(d.framebufferWidth,d.framebufferHeight,{format:pn,type:ze,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(q){for(let gt=0;gt<q.removed.length;gt++){let yt=q.removed[gt],Dt=S.indexOf(yt);Dt>=0&&(S[Dt]=null,T[Dt].disconnect(yt))}for(let gt=0;gt<q.added.length;gt++){let yt=q.added[gt],Dt=S.indexOf(yt);if(Dt===-1){for(let Lt=0;Lt<T.length;Lt++)if(Lt>=S.length){S.push(yt),Dt=Lt;break}else if(S[Lt]===null){S[Lt]=yt,Dt=Lt;break}if(Dt===-1)break}let xt=T[Dt];xt&&xt.connect(yt)}}function Z(q,gt){gt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(gt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let gt=q.near,yt=q.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),I.near=U.near=C.near=gt,I.far=U.far=C.far=yt,(G!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,k=I.far),I.layers.mask=q.layers.mask|6,C.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let Dt=q.parent,xt=I.cameras;Z(I,Dt);for(let Lt=0;Lt<xt.length;Lt++)Z(xt[Lt],Dt);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),j(q,I,Dt)};function j(q,gt,yt){yt===null?q.matrix.copy(gt.matrixWorld):(q.matrix.copy(yt.matrixWorld),q.matrix.invert(),q.matrix.multiply(gt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(gt.projectionMatrix),q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$r*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(q){return A[q]};let ft=null;function wt(q,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){let yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Dt=!1;yt.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Ut=0;Ut<yt.length;Ut++){let Jt=yt[Ut],jt=null;if(d!==null)jt=d.getViewport(Jt);else{let ot=f.getViewSubImage(u,Jt);jt=ot.viewport,Ut===0&&(t.setRenderTargetTextures(b,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(b))}let nt=Q[Ut];nt===void 0&&(nt=new De,nt.layers.enable(Ut),nt.viewport=new Ae,Q[Ut]=nt),nt.matrix.fromArray(Jt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Jt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(jt.x,jt.y,jt.width,jt.height),Ut===0&&(I.matrix.copy(nt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(nt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ut=f.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ut=0;Ut<yt.length;Ut++){let Jt=yt[Ut].camera;if(Jt){let jt=A[Jt];jt||(jt=new Ls,A[Jt]=jt);let nt=f.getCameraImage(Jt);jt.sourceTexture=nt}}}}for(let yt=0;yt<T.length;yt++){let Dt=S[yt],xt=T[yt];Dt!==null&&xt!==void 0&&xt.update(Dt,gt,c||a)}ft&&ft(q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Ht=new nu;Ht.setAnimationLoop(wt),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}},Ag=new ue,fu=new Zt;fu.set(-1,0,0,0,1,0,0,0,1);function mg(i,t){function e(m,A){m.matrixAutoUpdate===!0&&m.updateMatrix(),A.value.copy(m.matrix)}function n(m,A){A.color.getRGB(m.fogColor.value,Ul(i)),A.isFog?(m.fogNear.value=A.near,m.fogFar.value=A.far):A.isFogExp2&&(m.fogDensity.value=A.density)}function s(m,A,y,w,b){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(m,A):A.isMeshLambertMaterial?(r(m,A),A.envMap&&(m.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(m,A),f(m,A)):A.isMeshPhongMaterial?(r(m,A),h(m,A),A.envMap&&(m.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(m,A),u(m,A),A.isMeshPhysicalMaterial&&d(m,A,b)):A.isMeshMatcapMaterial?(r(m,A),g(m,A)):A.isMeshDepthMaterial?r(m,A):A.isMeshDistanceMaterial?(r(m,A),_(m,A)):A.isMeshNormalMaterial?r(m,A):A.isLineBasicMaterial?(a(m,A),A.isLineDashedMaterial&&o(m,A)):A.isPointsMaterial?l(m,A,y,w):A.isSpriteMaterial?c(m,A):A.isShadowMaterial?(m.color.value.copy(A.color),m.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(m,A){m.opacity.value=A.opacity,A.color&&m.diffuse.value.copy(A.color),A.emissive&&m.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(m.map.value=A.map,e(A.map,m.mapTransform)),A.alphaMap&&(m.alphaMap.value=A.alphaMap,e(A.alphaMap,m.alphaMapTransform)),A.bumpMap&&(m.bumpMap.value=A.bumpMap,e(A.bumpMap,m.bumpMapTransform),m.bumpScale.value=A.bumpScale,A.side===Be&&(m.bumpScale.value*=-1)),A.normalMap&&(m.normalMap.value=A.normalMap,e(A.normalMap,m.normalMapTransform),m.normalScale.value.copy(A.normalScale),A.side===Be&&m.normalScale.value.negate()),A.displacementMap&&(m.displacementMap.value=A.displacementMap,e(A.displacementMap,m.displacementMapTransform),m.displacementScale.value=A.displacementScale,m.displacementBias.value=A.displacementBias),A.emissiveMap&&(m.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,m.emissiveMapTransform)),A.specularMap&&(m.specularMap.value=A.specularMap,e(A.specularMap,m.specularMapTransform)),A.alphaTest>0&&(m.alphaTest.value=A.alphaTest);let y=t.get(A),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fu),m.reflectivity.value=A.reflectivity,m.ior.value=A.ior,m.refractionRatio.value=A.refractionRatio),A.lightMap&&(m.lightMap.value=A.lightMap,m.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,m.lightMapTransform)),A.aoMap&&(m.aoMap.value=A.aoMap,m.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,m.aoMapTransform))}function a(m,A){m.diffuse.value.copy(A.color),m.opacity.value=A.opacity,A.map&&(m.map.value=A.map,e(A.map,m.mapTransform))}function o(m,A){m.dashSize.value=A.dashSize,m.totalSize.value=A.dashSize+A.gapSize,m.scale.value=A.scale}function l(m,A,y,w){m.diffuse.value.copy(A.color),m.opacity.value=A.opacity,m.size.value=A.size*y,m.scale.value=w*.5,A.map&&(m.map.value=A.map,e(A.map,m.uvTransform)),A.alphaMap&&(m.alphaMap.value=A.alphaMap,e(A.alphaMap,m.alphaMapTransform)),A.alphaTest>0&&(m.alphaTest.value=A.alphaTest)}function c(m,A){m.diffuse.value.copy(A.color),m.opacity.value=A.opacity,m.rotation.value=A.rotation,A.map&&(m.map.value=A.map,e(A.map,m.mapTransform)),A.alphaMap&&(m.alphaMap.value=A.alphaMap,e(A.alphaMap,m.alphaMapTransform)),A.alphaTest>0&&(m.alphaTest.value=A.alphaTest)}function h(m,A){m.specular.value.copy(A.specular),m.shininess.value=Math.max(A.shininess,1e-4)}function f(m,A){A.gradientMap&&(m.gradientMap.value=A.gradientMap)}function u(m,A){m.metalness.value=A.metalness,A.metalnessMap&&(m.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,m.metalnessMapTransform)),m.roughness.value=A.roughness,A.roughnessMap&&(m.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,m.roughnessMapTransform)),A.envMap&&(m.envMapIntensity.value=A.envMapIntensity)}function d(m,A,y){m.ior.value=A.ior,A.diffuseRoughness>0&&(m.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=A.diffuseRoughnessMap,e(A.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),A.sheen>0&&(m.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),m.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(m.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,m.sheenColorMapTransform)),A.sheenRoughnessMap&&(m.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,m.sheenRoughnessMapTransform))),A.clearcoat>0&&(m.clearcoat.value=A.clearcoat,m.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(m.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,m.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(m.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Be&&m.clearcoatNormalScale.value.negate())),A.dispersion>0&&(m.dispersion.value=A.dispersion),A.retroreflectivity>0&&(m.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(m.iridescence.value=A.iridescence,m.iridescenceIOR.value=A.iridescenceIOR,m.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(m.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,m.iridescenceMapTransform)),A.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),A.transmission>0&&(m.transmission.value=A.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),A.transmissionMap&&(m.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,m.transmissionMapTransform)),m.thickness.value=A.thickness,A.thicknessMap&&(m.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=A.attenuationDistance,m.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(m.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(m.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=A.specularIntensity,m.specularColor.value.copy(A.specularColor),A.specularColorMap&&(m.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,m.specularColorMapTransform)),A.specularIntensityMap&&(m.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,A){A.matcap&&(m.matcap.value=A.matcap)}function _(m,A){let y=t.get(A).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gg(i,t,e,n){let s={},r={};function a(y,w){let b=w.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,w){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let w=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,p=b.length;S<p;S++){let M=b[S];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)h(M[D],S,D,T);else h(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,b,T){if(u(y,w,b,T)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let M=0;for(let D=0;D<p.length;D++){let C=p[D],U=_(C,!0);f(C,y.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function u(y,w,b,T){let S=y.value,p=w+"_"+b;if(Array.isArray(S)){T[p]===void 0&&(T[p]=[]);let M=T[p],D=!1;for(let C=0;C<S.length;C++)d(S[C],M,C)===!0&&(D=!0);return D}return d(S,T,p)}function d(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let T=w[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let w=y.uniforms,b=0,T=16;for(let p=0,M=w.length;p<M;p++){let D=Array.isArray(w[p])?w[p]:[w[p]];for(let C=0,U=D.length;C<U;C++){let Q=D[C],I=Array.isArray(Q.value)?Q.value:[Q.value],G=Array.isArray(w[p])||Array.isArray(Q.value),k=b;for(let z=0,it=I.length;z<it;z++){let Z=I[z],j=_(Z,G),ft=b%T,wt=ft%j.boundary,Ht=ft+wt;b+=wt,Ht!==0&&T-Ht<j.storage&&(b+=T-Ht),z===0&&(k=b),b+=j.storage}let tt=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new tt((b-k)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=k}}let S=b%T;return S>0&&(b+=T-S),y.__size=b,y.__cache={},this}function _(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function A(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:A}}var xg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function vg(){return Tn===null&&(Tn=new Bs(xg,16,16,si,dn),Tn.name="DFG_LUT",Tn.minFilter=Fe,Tn.magFilter=Fe,Tn.wrapS=vn,Tn.wrapT=vn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var xo=class{constructor(t={}){let{canvas:e=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ze}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,m=new Set([Ua,Da,La]),A=new Set([ze,fn,$i,Si,Pa,Ra]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,p=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,Q=null,I=null,G=null,k=null;this._outputColorSpace=Ve;let tt=0,z=0,it=null,Z=-1,j=null,ft=new Ae,wt=new Ae,Ht=null,q=new Kt(0),gt=0,yt=e.width,Dt=e.height,xt=1,Lt=null,oe=null,Ut=new Ae(0,0,yt,Dt),Jt=new Ae(0,0,yt,Dt),jt=!1,nt=new Jn,ot=new ra,lt=!1,Et=!1,ct=new ue,Ft=new L,Rt=new Ae,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ee(){return it===null?xt:1}let P=n;function ne(v,R){return e.getContext(v,R)}let qt,se,ht,de,Nt,Gt,E,x,F,st,et,ut,At,J,W,pt,Tt,B,Y,rt,N,X,at;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",K,!1),P===null){let R="webgl2";if(P=ne(R,v),P===null)throw ne(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(v){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",K,!1),Vt("WebGLRenderer: "+v.message),v}function mt(){qt=new PA(P),qt.init(),N=new fg(P,qt),se=new vA(P,qt,t,N),ht=new hg(P,qt),se.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),I=P.createFramebuffer(),G=P.createFramebuffer(),k=P.createFramebuffer(),de=new LA(P),Nt=new Km,Gt=new ug(P,qt,ht,Nt,se,N,de),E=new BA(C),x=new If(P),X=new gA(P,x),F=new RA(P,x,de,X),st=new UA(P,F,x,X,de),B=new DA(P,se,Gt),W=new _A(Nt),et=new qm(C,E,qt,se,X,W),ut=new mg(C,Nt),At=new jm,J=new sg(qt),Tt=new mA(C,E,ht,st,g,l),pt=new cg(C,st,se),at=new gg(P,de,se,ht),Y=new xA(P,qt,de),rt=new IA(P,qt,de),de.programs=et.programs,C.capabilities=se,C.extensions=qt,C.properties=Nt,C.renderLists=At,C.shadowMap=pt,C.state=ht,C.info=de}_!==ze&&(D=new FA(_,e.width,e.height,o,s,r));let $=new tc(C,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=qt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=qt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(v){v===void 0||v===xt||(xt=v,this.setSize(yt,Dt,!1))},this.getSize=function(v){return v.set(yt,Dt)},this.setSize=function(v,R,V=!0){if($.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=v,Dt=R,e.width=Math.floor(v*xt),e.height=Math.floor(R*xt),V===!0&&(e.style.width=v+"px",e.style.height=R+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.getDrawingBufferSize=function(v){return v.set(yt*xt,Dt*xt).floor()},this.setDrawingBufferSize=function(v,R,V){yt=v,Dt=R,xt=V,e.width=Math.floor(v*V),e.height=Math.floor(R*V),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.setEffects=function(v){if(_===ze){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let R=0;R<v.length;R++)if(v[R].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ft)},this.getViewport=function(v){return v.copy(Ut)},this.setViewport=function(v,R,V,O){v.isVector4?Ut.set(v.x,v.y,v.z,v.w):Ut.set(v,R,V,O),ht.viewport(ft.copy(Ut).multiplyScalar(ee()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,R,V,O){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,R,V,O),ht.scissor(wt.copy(Jt).multiplyScalar(ee()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(v){ht.setScissorTest(jt=v)},this.setOpaqueSort=function(v){Lt=v},this.setTransparentSort=function(v){oe=v},this.getClearColor=function(v){return v.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(v=!0,R=!0,V=!0){let O=0;if(v){let H=!1;if(it!==null){let vt=it.texture.format;H=m.has(vt)}if(H){let vt=it.texture.type,Bt=A.has(vt),_t=Tt.getClearColor(),bt=Tt.getClearAlpha(),Ot=_t.r,Wt=_t.g,re=_t.b;Bt?(y[0]=Ot,y[1]=Wt,y[2]=re,y[3]=bt,P.clearBufferuiv(P.COLOR,0,y)):(w[0]=Ot,w[1]=Wt,w[2]=re,w[3]=bt,P.clearBufferiv(P.COLOR,0,w))}else O|=P.COLOR_BUFFER_BIT}R&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),Q=v},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",K,!1),D!==null&&D.dispose(),Tt.dispose(),At.dispose(),J.dispose(),Gt.dispose(),Nt.dispose(),E.dispose(),st.dispose(),F.dispose(),X.dispose(),at.dispose(),et.dispose(),$.dispose(),$.removeEventListener("sessionstart",An),$.removeEventListener("sessionend",hr),ri.stop()};function zt(v){v.preventDefault(),Il("WebGLRenderer: Context Lost."),U=!0}function Ct(){Il("WebGLRenderer: Context Restored."),U=!1;let v=de.autoReset,R=pt.enabled,V=pt.autoUpdate,O=pt.needsUpdate,H=pt.type;mt(),de.autoReset=v,pt.enabled=R,pt.autoUpdate=V,pt.needsUpdate=O,pt.type=H}function K(v){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Mt(v){let R=v.target;R.removeEventListener("dispose",Mt),kt(R)}function kt(v){Me(v),Nt.remove(v)}function Me(v){let R=Nt.get(v).programs;R!==void 0&&(R.forEach(function(V){et.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&et.releaseShaderCache(v))}this.renderBufferDirect=function(v,R,V,O,H,vt){R===null&&(R=Xt);let Bt=H.isMesh&&H.matrixWorld.determinantAffine()<0,_t=Au(v,R,V,O,H);ht.setMaterial(O,Bt);let bt=V.index,Ot=1;if(O.wireframe===!0){if(bt=F.getWireframeAttribute(V),bt===void 0)return;Ot=2}let Wt=V.drawRange,re=V.attributes.position,It=Wt.start*Ot,ie=(Wt.start+Wt.count)*Ot;vt!==null&&(It=Math.max(It,vt.start*Ot),ie=Math.min(ie,(vt.start+vt.count)*Ot)),bt!==null?(It=Math.max(It,0),ie=Math.min(ie,bt.count)):re!=null&&(It=Math.max(It,0),ie=Math.min(ie,re.count));let _e=ie-It;if(_e<0||_e===1/0)return;X.setup(H,O,_t,V,bt);let pe,fe=Y;if(bt!==null&&(pe=x.get(bt),fe=rt,fe.setIndex(pe)),H.isMesh)O.wireframe===!0?(ht.setLineWidth(O.wireframeLinewidth*ee()),fe.setMode(P.LINES)):fe.setMode(P.TRIANGLES);else if(H.isLine){let Pe=O.linewidth;Pe===void 0&&(Pe=1),ht.setLineWidth(Pe*ee()),H.isLineSegments?fe.setMode(P.LINES):H.isLineLoop?fe.setMode(P.LINE_LOOP):fe.setMode(P.LINE_STRIP)}else H.isPoints?fe.setMode(P.POINTS):H.isSprite&&fe.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Pe=H._multiDrawStarts,Pt=H._multiDrawCounts,Ne=H._multiDrawCount,ce=bt?x.get(bt).bytesPerElement:1,ai=Nt.get(O).currentProgram.getUniforms();for(let Re=0;Re<Ne;Re++)ai.setValue(P,"_gl_DrawID",Re),fe.render(Pe[Re]/ce,Pt[Re])}else if(H.isInstancedMesh)fe.renderInstances(It,_e,H.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Pt=Math.min(V.instanceCount,Pe);fe.renderInstances(It,_e,Pt)}else fe.render(It,_e)};function nn(v,R,V,O){Q!==null&&v.isNodeMaterial&&Q.setObject(O,v),lt===!0&&W.setState(v,V,!1),v.transparent===!0&&v.side===En&&v.forceSinglePass===!1?(v.side=Be,v.needsUpdate=!0,cs(v,R,O),v.side=ni,v.needsUpdate=!0,cs(v,R,O),v.side=En):cs(v,R,O)}this.compile=function(v,R,V=null){V===null&&(V=v),Q!==null&&Q.renderStart(v,R,V),S=J.get(V),S.init(R),M.push(S),V.traverseVisible(function(H){H.isLight&&H.layers.test(R.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),v!==V&&v.traverseVisible(function(H){H.isLight&&H.layers.test(R.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),Q!==null&&Q.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,lt=W.init(this.clippingPlanes,Et),lt===!0&&W.setGlobalState(this.clippingPlanes,R),Q!==null&&pt.render(S.state.shadowsArray,V,R);let O=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let vt=H.material;if(vt)if(Array.isArray(vt))for(let Bt=0;Bt<vt.length;Bt++){let _t=vt[Bt];nn(_t,V,R,H),O.add(_t)}else nn(vt,V,R,H),O.add(vt)}),S=M.pop(),Q!==null&&Q.renderEnd(),O},this.compileAsync=function(v,R,V=null){let O=this.compile(v,R,V);return new Promise(H=>{function vt(){if(O.forEach(function(Bt){let bt=Nt.get(Bt).currentProgram;(bt===void 0||bt.isReady())&&O.delete(Bt)}),O.size===0){H(v);return}setTimeout(vt,10)}qt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Rn=null;function In(v){Rn&&Rn(v)}function An(){ri.stop()}function hr(){ri.start()}let ri=new nu;ri.setAnimationLoop(In),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(v){Rn=v,$.setAnimationLoop(v),v===null?ri.stop():ri.start()},$.addEventListener("sessionstart",An),$.addEventListener("sessionend",hr),this.render=function(v,R){if(R!==void 0&&R.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Q!==null&&Q.renderStart(v,R);let V=$.enabled===!0&&$.isPresenting===!0,O=D!==null&&(it===null||V)&&D.begin(C,it);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(R),R=$.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,R,it),S=J.get(v,M.length),S.init(R),S.state.textureUnits=Gt.getTextureUnits(),M.push(S),ct.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?ot.setFromArrayCamera(R):nt.setFromProjectionMatrix(ct,je,R.reversedDepth),Et=this.localClippingEnabled,lt=W.init(this.clippingPlanes,Et),T=At.get(v,p.length),T.init(),p.push(T),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){let Bt=C.xr.getDepthSensingMesh();Bt!==null&&Mo(Bt,R,-1/0,C.sortObjects)}Mo(v,R,0,C.sortObjects),T.finish(),Q!==null&&Q.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(Lt,oe),Yt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(T,v),this.info.autoReset===!0&&this.info.reset(),lt===!0&&W.beginShadows();let H=S.state.shadowsArray;if(pt.render(H,v,R),lt===!0&&W.endShadows(),(O&&D.hasRenderPass())===!1){let Bt=T.opaque,_t=T.transmissive;if(S.setupLights(),R.isArrayCamera){let bt=R.cameras;if(_t.length>0)for(let Ot=0,Wt=bt.length;Ot<Wt;Ot++){let re=bt[Ot];ic(Bt,_t,v,re)}Yt&&Tt.render(v);for(let Ot=0,Wt=bt.length;Ot<Wt;Ot++){let re=bt[Ot];nc(T,v,re,re.viewport)}}else _t.length>0&&ic(Bt,_t,v,R),Yt&&Tt.render(v),nc(T,v,R)}it!==null&&z===0&&(Gt.updateMultisampleRenderTarget(it),Gt.updateRenderTargetMipmap(it)),O&&D.end(C),v.isScene===!0&&v.onAfterRender(C,v,R),X.resetDefaultState(),Z=-1,j=null,M.pop(),M.length>0?(S=M[M.length-1],Gt.setTextureUnits(S.state.textureUnits),lt===!0&&W.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,Q!==null&&Q.renderEnd()};function Mo(v,R,V,O){if(v.visible===!1)return;if(v.layers.test(R.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(R);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let Bt=R.isArrayCamera?ot:nt;if(!v.frustumCulled||v.intersectsFrustum(Bt)){O&&Rt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ct);let _t=st.update(v),bt=v.material;bt.visible&&T.push(v,_t,bt,V,Rt.z,null,R)}}else if(v.isMesh||v.isLine||v.isPoints){let Bt=R.isArrayCamera?ot:nt;if(!v.frustumCulled||v.intersectsFrustum(Bt)){let _t=st.update(v),bt=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Rt.copy(v.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Rt.copy(_t.boundingSphere.center)),Rt.applyMatrix4(v.matrixWorld).applyMatrix4(ct)),Array.isArray(bt)){let Ot=_t.groups;for(let Wt=0,re=Ot.length;Wt<re;Wt++){let It=Ot[Wt],ie=bt[It.materialIndex];ie&&ie.visible&&T.push(v,_t,ie,V,Rt.z,It,R)}}else bt.visible&&T.push(v,_t,bt,V,Rt.z,null,R)}}}let vt=v.children;for(let Bt=0,_t=vt.length;Bt<_t;Bt++)Mo(vt[Bt],R,V,O)}function nc(v,R,V,O){let{opaque:H,transmissive:vt,transparent:Bt}=v;S.setupLightsView(V),lt===!0&&W.setGlobalState(C.clippingPlanes,V),O&&ht.viewport(ft.copy(O)),H.length>0&&ur(H,R,V),vt.length>0&&ur(vt,R,V),Bt.length>0&&ur(Bt,R,V),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ic(v,R,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let It=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new We(1,1,{generateMipmaps:!0,type:It?dn:ze,minFilter:Mi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let vt=S.state.transmissionRenderTarget[O.id],Bt=O.viewport||ft;vt.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);let _t=C.getRenderTarget(),bt=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(q),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),Yt&&Tt.render(V);let Wt=C.toneMapping;C.toneMapping=wn;let re=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),lt===!0&&W.setGlobalState(C.clippingPlanes,O),ur(v,V,O),Gt.updateMultisampleRenderTarget(vt),Gt.updateRenderTargetMipmap(vt),qt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ie=0,_e=R.length;ie<_e;ie++){let pe=R[ie],{object:fe,geometry:Pe,material:Pt,group:Ne}=pe;if(Pt.side===En&&fe.layers.test(O.layers)){let ce=Pt.side;Pt.side=Be,Pt.needsUpdate=!0,sc(fe,V,O,Pe,Pt,Ne),Pt.side=ce,Pt.needsUpdate=!0,It=!0}}It===!0&&(Gt.updateMultisampleRenderTarget(vt),Gt.updateRenderTargetMipmap(vt))}C.setRenderTarget(_t,bt,Ot),C.setClearColor(q,gt),re!==void 0&&(O.viewport=re),C.toneMapping=Wt}function ur(v,R,V){let O=R.isScene===!0?R.overrideMaterial:null;for(let H=0,vt=v.length;H<vt;H++){let Bt=v[H],{object:_t,geometry:bt,group:Ot}=Bt,Wt=Bt.material;Wt.allowOverride===!0&&O!==null&&(Wt=O),_t.layers.test(V.layers)&&sc(_t,R,V,bt,Wt,Ot)}}function sc(v,R,V,O,H,vt){Q!==null&&H.isNodeMaterial&&Q.setObject(v,H),v.onBeforeRender(C,R,V,O,H,vt),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(C,R,V,O,v,vt),H.transparent===!0&&H.side===En&&H.forceSinglePass===!1?(H.side=Be,H.needsUpdate=!0,C.renderBufferDirect(V,R,O,H,v,vt),H.side=ni,H.needsUpdate=!0,C.renderBufferDirect(V,R,O,H,v,vt),H.side=En):C.renderBufferDirect(V,R,O,H,v,vt),v.onAfterRender(C,R,V,O,H,vt)}function rc(v){let R=0;for(let V of v)V.texture!==null&&R++;return R}function cs(v,R,V){R.isScene!==!0&&(R=Xt);let O=Nt.get(v),H=S.state.lights,vt=S.state.shadowsArray,Bt=H.state.version,_t=et.getParameters(v,H.state,vt,R,V,S.state.lightProbeGridArray),bt=et.getProgramCacheKey(_t),Ot=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,O.fog=R.fog;let Wt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=E.get(v.envMap||O.environment,Wt),O.envMapRotation=O.environment!==null&&v.envMap===null?R.environmentRotation:v.envMapRotation,Ot===void 0&&(v.addEventListener("dispose",Mt),Ot=new Map,O.programs=Ot,O.programVariants=new Map);let re=Ot.get(bt);if(re!==void 0){if(O.currentProgram===re&&O.lightsStateVersion===Bt)return oc(v,_t),re}else _t.uniforms=et.getUniforms(v),Q!==null&&v.isNodeMaterial&&Q.build(v,V,_t),v.onBeforeCompile(_t,C),re=et.acquireProgram(_t,bt),Ot.set(bt,re),O.uniforms=_t.uniforms;let It=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(It.clippingPlanes=W.uniform),oc(v,_t),O.needsLights=gu(v),O.lightsStateVersion=Bt,O.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.sunLights.value=H.state.sun,It.sunLightShadows.value=H.state.sunShadow,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.sunShadowMatrix.value=H.state.sunShadowMatrix,It.sunShadowCascade.value=H.state.sunShadowCascade,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),O.numLightProbeGrids=rc(S.state.lightProbeGridArray),O.currentProgram=re,O.uniformsList=null,re}function pu(v,R,V,O,H){let vt=Nt.get(v),Bt=vt.currentProgram.id+","+O+","+H,_t=vt.programVariants.get(Bt);return _t===void 0?(_t=cs(v,R,V),vt.programVariants.set(Bt,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=O,vt.toneMapping=H),_t}function ac(v){if(v.uniformsList===null){let R=v.currentProgram.getUniforms();v.uniformsList=es.seqWithValue(R.seq,v.uniforms)}return v.uniformsList}function oc(v,R){let V=Nt.get(v);V.outputColorSpace=R.outputColorSpace,V.batching=R.batching,V.batchingColor=R.batchingColor,V.instancing=R.instancing,V.instancingColor=R.instancingColor,V.instancingMorph=R.instancingMorph,V.skinning=R.skinning,V.morphTargets=R.morphTargets,V.morphNormals=R.morphNormals,V.morphColors=R.morphColors,V.morphTargetsCount=R.morphTargetsCount,V.numClippingPlanes=R.numClippingPlanes,V.numIntersection=R.numClipIntersection,V.vertexAlphas=R.vertexAlphas,V.vertexTangents=R.vertexTangents,V.toneMapping=R.toneMapping}function Au(v,R,V,O,H){R.isScene!==!0&&(R=Xt),Gt.resetTextureUnits();let vt=R.fog,Bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?R.environment:null,_t=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ae.workingColorSpace,bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ot=E.get(O.envMap||Bt,bt),Wt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,re=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),It=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,_e=!!V.morphAttributes.color,pe=wn;O.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(pe=C.toneMapping);let fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Pe=fe!==void 0?fe.length:0,Pt=Nt.get(O),Ne=S.state.lights;if(lt===!0&&(Et===!0||v!==j)){let me=v===j&&O.id===Z;W.setState(O,v,me)}let ce=!1,ai=!1;O.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Ne.state.version||H.isBatchedMesh&&Pt.batching===!1||!H.isBatchedMesh&&Pt.batching===!0||H.isBatchedMesh&&Pt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Pt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Pt.instancing===!1||!H.isInstancedMesh&&Pt.instancing===!0||H.isSkinnedMesh&&Pt.skinning===!1||!H.isSkinnedMesh&&Pt.skinning===!0||H.isInstancedMesh&&Pt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pt.instancingMorph===!1&&H.morphTexture!==null||Pt.envMap!==Ot||O.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==W.numPlanes||Pt.numIntersection!==W.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==re||Pt.morphTargets!==It||Pt.morphNormals!==ie||Pt.morphColors!==_e||Pt.morphTargetsCount!==Pe||Pt.numLightProbeGrids!==rc(S.state.lightProbeGridArray)?ce=!0:(Pt.outputColorSpace!==_t||Pt.toneMapping!==pe)&&(ai=!0):(ce=!0,Pt.__version=O.version);let Re=Pt.currentProgram;(ce===!0||ai===!0)&&(Re=ai===!0?pu(O,R,H,_t,pe):cs(O,R,H),Q&&O.isNodeMaterial&&Q.onUpdateProgram(O,Re,Pt));let fr=!1,Wn=!1,oi=!1,le=Re.getUniforms(),Te=Pt.uniforms;if(ht.useProgram(Re.program)&&(fr=!0,Wn=!0,oi=!0),O.id!==Z&&(Z=O.id,Wn=!0),fr||j!==v){ht.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),le.setValue(P,"projectionMatrix",v.projectionMatrix),le.setValue(P,"viewMatrix",v.matrixWorldInverse);let Ee=le.map.cameraPosition;Ee!==void 0&&Ee.setValue(P,Ft.setFromMatrixPosition(v.matrixWorld)),se.logarithmicDepthBuffer&&le.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&le.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,Wn=!0,oi=!0)}if(Pt.needsLights&&(Ne.state.sunShadowMap.length>0&&le.setValue(P,"sunShadowMap",Ne.state.sunShadowMap,Gt),Ne.state.directionalShadowMap.length>0&&le.setValue(P,"directionalShadowMap",Ne.state.directionalShadowMap,Gt),Ne.state.spotShadowMap.length>0&&le.setValue(P,"spotShadowMap",Ne.state.spotShadowMap,Gt),Ne.state.pointShadowMap.length>0&&le.setValue(P,"pointShadowMap",Ne.state.pointShadowMap,Gt)),H.isSkinnedMesh){le.setOptional(P,H,"bindMatrix"),le.setOptional(P,H,"bindMatrixInverse");let me=H.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),le.setValue(P,"boneTexture",me.boneTexture,Gt))}H.isBatchedMesh&&(le.setOptional(P,H,"batchingTexture"),le.setValue(P,"batchingTexture",H._matricesTexture,Gt),le.setOptional(P,H,"batchingIdTexture"),le.setValue(P,"batchingIdTexture",H._indirectTexture,Gt),le.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&le.setValue(P,"batchingColorTexture",H._colorsTexture,Gt));let sn=V.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&B.update(H,V,Re),(Wn||Pt.receiveShadow!==H.receiveShadow)&&(Pt.receiveShadow=H.receiveShadow,le.setValue(P,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&R.environment!==null&&(Te.envMapIntensity.value=R.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=vg()),Wn){if(le.setValue(P,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&mu(Te,oi),vt&&O.fog===!0&&ut.refreshFogUniforms(Te,vt),ut.refreshMaterialUniforms(Te,O,xt,Dt,S.state.transmissionRenderTarget[v.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let me=b,Ee=0;for(let mn of S.state.lightProbeGridArray)mn.texture!==null&&(me.textures[Ee]=mn.texture,me.min[Ee]=mn.boundingBox.min,me.max[Ee]=mn.boundingBox.max,me.resolution[Ee]=mn.resolution,me.intensity[Ee]=mn.intensity,Ee++);for(let mn in me)me[mn].length=Ee;Te.probesSH.value=me.textures,Te.probesMin.value=me.min,Te.probesMax.value=me.max,Te.probesResolution.value=me.resolution,Te.probesIntensity.value=me.intensity}es.upload(P,ac(Pt),Te,Gt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(es.upload(P,ac(Pt),Te,Gt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&le.setValue(P,"center",H.center),le.setValue(P,"modelViewMatrix",H.modelViewMatrix),le.setValue(P,"normalMatrix",H.normalMatrix),le.setValue(P,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let me=O.uniformsGroups;for(let Ee=0,mn=me.length;Ee<mn;Ee++){let cc=me[Ee];at.update(cc,Re),at.bind(cc,Re)}}return Re}function mu(v,R){v.ambientLightColor.needsUpdate=R,v.sunLights.needsUpdate=R,v.sunLightShadows.needsUpdate=R,v.directionalLights.needsUpdate=R,v.directionalLightShadows.needsUpdate=R,v.pointLights.needsUpdate=R,v.pointLightShadows.needsUpdate=R,v.spotLights.needsUpdate=R,v.spotLightShadows.needsUpdate=R,v.rectAreaLights.needsUpdate=R,v.hemisphereLights.needsUpdate=R}function gu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(v,R,V){let O=Nt.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Nt.get(v.texture).__webglTexture=R,Nt.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,R){let V=Nt.get(v);V.__webglFramebuffer=R,V.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(v,R=0,V=0){it=v,tt=R,z=V;let O=null,H=!1,vt=!1;if(v){let _t=Nt.get(v);if(_t.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(P.FRAMEBUFFER,_t.__webglFramebuffer),ft.copy(v.viewport),wt.copy(v.scissor),Ht=v.scissorTest,ht.viewport(ft),ht.scissor(wt),ht.setScissorTest(Ht),Z=-1;return}else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(v);else if(_t.__hasExternalTextures)Gt.rebindTextures(v,Nt.get(v.texture).__webglTexture,Nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Wt=v.depthTexture;if(_t.__boundDepthTexture!==Wt){if(Wt!==null&&Nt.has(Wt)&&(v.width!==Wt.image.width||v.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(v)}}let bt=v.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(vt=!0);let Ot=Nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ot[R])?O=Ot[R][V]:O=Ot[R],H=!0):v.samples>0&&Gt.useMultisampledRTT(v)===!1?O=Nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ot)?O=Ot[V]:O=Ot,ft.copy(v.viewport),wt.copy(v.scissor),Ht=v.scissorTest}else ft.copy(Ut).multiplyScalar(xt).round(),wt.copy(Jt).multiplyScalar(xt).round(),Ht=jt;if(V!==0&&(O=I),ht.bindFramebuffer(P.FRAMEBUFFER,O)&&ht.drawBuffers(v,O),ht.viewport(ft),ht.scissor(wt),ht.setScissorTest(Ht),H){let _t=Nt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+R,_t.__webglTexture,V)}else if(vt){let _t=R;for(let bt=0;bt<v.textures.length;bt++){let Ot=Nt.get(v.textures[bt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+bt,Ot.__webglTexture,V,_t)}}else if(v!==null&&V!==0){let _t=Nt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,V)}Z=-1};function lc(v){let R=Nt.get(v);return(R.__readFormat!==v.format||R.__readType!==v.type)&&(R.__readFormat=v.format,R.__readType=v.type,R.__formatReadable=se.textureFormatReadable(v.format),R.__typeReadable=se.textureTypeReadable(v.type)),R}this.readRenderTargetPixels=function(v,R,V,O,H,vt,Bt,_t=0){if(!(v&&v.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Bt!==void 0&&(bt=bt[Bt]),Array.isArray(bt)&&(bt=bt[0]),bt){let Ot=ht.getBoundFramebuffer(P.READ_FRAMEBUFFER);ht.bindFramebuffer(P.READ_FRAMEBUFFER,bt);try{let Wt=v.textures[_t],re=Wt.format,It=Wt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t);let ie=lc(Wt);if(ie.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=v.width-O&&V>=0&&V<=v.height-H&&P.readPixels(R,V,O,H,N.convert(re),N.convert(It),vt)}finally{ht.bindFramebuffer(P.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(v,R,V,O,H,vt,Bt,_t=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Bt!==void 0&&(bt=bt[Bt]),Array.isArray(bt)&&(bt=bt[0]),bt)if(R>=0&&R<=v.width-O&&V>=0&&V<=v.height-H){let Ot=ht.getBoundFramebuffer(P.READ_FRAMEBUFFER);ht.bindFramebuffer(P.READ_FRAMEBUFFER,bt);let Wt=v.textures[_t],re=Wt.format,It=Wt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t);let ie=lc(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,_e),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(R,V,O,H,N.convert(re),N.convert(It),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(P.READ_FRAMEBUFFER,Ot);let pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Eh(P,pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,_e),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(_e),P.deleteSync(pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,R=null,V=0){let O=Math.pow(2,-V),H=Math.floor(v.image.width*O),vt=Math.floor(v.image.height*O),Bt=R!==null?R.x:0,_t=R!==null?R.y:0;Gt.setTexture2D(v,0),ht.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,Bt,_t,H,vt),ht.unbindTexture()},this.copyTextureToTexture=function(v,R,V=null,O=null,H=0,vt=0){let Bt,_t,bt,Ot,Wt,re,It,ie,_e,pe=v.isCompressedTexture?v.mipmaps[vt]:v.image;if(V!==null)Bt=V.max.x-V.min.x,_t=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,Wt=V.min.y,re=V.isBox3?V.min.z:0;else{let le=Math.pow(2,-H);Bt=Math.floor(v.width*le),_t=Math.floor(v.height*le),v.isDataArrayTexture?bt=pe.depth:v.isData3DTexture?bt=Math.floor(pe.depth*le):bt=1,Ot=0,Wt=0,re=0}O!==null?(It=O.x,ie=O.y,_e=O.z):(It=0,ie=0,_e=0);let fe=N.convert(R.format),Pe=N.convert(R.type),Pt;R.isData3DTexture?(Gt.setTexture3D(R,0),Pt=P.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Gt.setTexture2DArray(R,0),Pt=P.TEXTURE_2D_ARRAY):(Gt.setTexture2D(R,0),Pt=P.TEXTURE_2D),ht.activeTexture(P.TEXTURE0),ht.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,R.flipY),ht.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),ht.pixelStorei(P.UNPACK_ALIGNMENT,R.unpackAlignment);let Ne=ht.getParameter(P.UNPACK_ROW_LENGTH),ce=ht.getParameter(P.UNPACK_IMAGE_HEIGHT),ai=ht.getParameter(P.UNPACK_SKIP_PIXELS),Re=ht.getParameter(P.UNPACK_SKIP_ROWS),fr=ht.getParameter(P.UNPACK_SKIP_IMAGES);ht.pixelStorei(P.UNPACK_ROW_LENGTH,pe.width),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pe.height),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,Ot),ht.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,re);let Wn=v.isDataArrayTexture||v.isData3DTexture,oi=R.isDataArrayTexture||R.isData3DTexture;if(v.isDepthTexture){let le=Nt.get(v),Te=Nt.get(R),sn=Nt.get(le.__renderTarget),me=Nt.get(Te.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ee=0;Ee<bt;Ee++)Wn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.get(v).__webglTexture,H,re+Ee),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.get(R).__webglTexture,vt,_e+Ee)),P.blitFramebuffer(Ot,Wt,Ot+Bt,Wt+_t,It,ie,It+Bt,ie+_t,P.DEPTH_BUFFER_BIT,P.NEAREST);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||Nt.has(v)){let le=Nt.get(v),Te=Nt.get(R);ht.bindFramebuffer(P.READ_FRAMEBUFFER,G),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let sn=0;sn<bt;sn++)Wn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,le.__webglTexture,H,re+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,le.__webglTexture,H),oi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.__webglTexture,vt,_e+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,vt),H!==0?P.blitFramebuffer(Ot,Wt,Ot+Bt,Wt+_t,It,ie,It+Bt,ie+_t,P.COLOR_BUFFER_BIT,P.NEAREST):oi?P.copyTexSubImage3D(Pt,vt,It,ie,_e+sn,Ot,Wt,Bt,_t):P.copyTexSubImage2D(Pt,vt,It,ie,Ot,Wt,Bt,_t);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else oi?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Pt,vt,It,ie,_e,Bt,_t,bt,fe,Pe,pe.data):R.isCompressedArrayTexture?P.compressedTexSubImage3D(Pt,vt,It,ie,_e,pe.width,pe.height,bt,fe,pe.data):P.texSubImage3D(Pt,vt,It,ie,_e,Bt,_t,bt,fe,Pe,pe):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,vt,It,ie,Bt,_t,fe,Pe,pe.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,vt,It,ie,pe.width,pe.height,fe,pe.data):P.texSubImage2D(P.TEXTURE_2D,vt,It,ie,Bt,_t,fe,Pe,pe);ht.pixelStorei(P.UNPACK_ROW_LENGTH,Ne),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ce),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,ai),ht.pixelStorei(P.UNPACK_SKIP_ROWS,Re),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,fr),vt===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&P.generateMipmap(Pt),ht.unbindTexture()},this.initRenderTarget=function(v){Nt.get(v).__webglFramebuffer===void 0&&Gt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Gt.setTextureCube(v,0):v.isData3DTexture?Gt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Gt.setTexture2DArray(v,0):Gt.setTexture2D(v,0),ht.unbindTexture()},this.resetState=function(){tt=0,z=0,it=null,ht.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Qn={fps:40,n:18,hit:2.95833348762244,types:["king","pawn","queen","rook","knight","pawn","bishop","pawn","rook","knight","pawn","bishop","pawn","queen","pawn","pawn","knight","pawn"],dark:[1,0,0,1,0,1,1,0,0,1,1,0,0,1,1,0,0,1],data:"AAACAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfdYHwBQ3AMS6KaXIKEUeNwZcHdMEZtNlnxQjkchZBhYZewmZ46NwTuhh2HAH6By/CHIF/k14njEA1vV1IlkIpOfpqIyqCAzA+u4miAhBNJk8RvSwoMn3uCecBGNXmRoCU8ITTfelKnEAnEoX0MlKli4l97wt+/00DhT+JJEPyO73Ey9n+N9Qmc3HMHe/nPl3L432a9ganCA72+cd/KYvm/abpxIFF6iOB5MCWDe59mCt5sPKw4DYSARoM8j3hO2uJcxaCrXHBvo80fzWGInUkKNevLQHiT2s/m0WuJS4AwLEAAAAAAAA/P8AAPn/AH1UAQAAmCEAAAAAAAAAfbEHfhQcACK6uKMaJtobMwYmHc0EpNGWndMg6ctLBtIYWQnI43twyOx91XMHzxy7COQCBUpYm4cCtfVdImUIrehlrMenixG1+tgmmAjmOf88UPNlpLX3kCe2BJpWxRk7VQMOVfdVKmgAKko8zrpIkjAY94stEf7xD7f/45AByQb4tS5g+DJPK8rnLQ6+rfklL5L2jN3hmc45KeZL/Gwvr/Y+p8QIrqixBn8CCje79uCwa74Iw1HbPgRDM9P3TfF0JFldvrbOBqY8zPwqGV3S9KW2usMHUz21/tUVqpS9AtbDAAAAAAAAAQAAAAAAAH1UAQAAmCEAAAAAAAAAfY8HNRQAAJS5cKKCI4IZLgbnHMgEDtD5m5oeK888BogYOAnq4x5wGPHK0nUHrBy1CFIADUaTmJcElvU7InMI3ekbsDWljRaq+romowgiPyQ9TfIsqKP3XCfRBKdVvBg0V4gIW/f9KV8ArEl5zLdGazIK91AtJf6ZEUgBs5DpyR34US5V+HlN+cYVK868vvnNLpb2cOL1l0s4feR3/Ccvwfb6pk0MUanfBW0Csja/9ky0ZLmMwlreNgQUM973A/UzI5ZfY7jVBks8yvx4GVvQTqguudAHEj28/vkUlJTAAaXDAAAAAAAAAAAAAP//AH1UAQAAmCEAAAAAAAAAfXAH4xPk/xi5TaEBITwXKgafHMQEoM6KmmocVtIsBjgYGQkC5JJvPfVH0HgHfhyuCML9HEIhlmcGefUOIoMIK+v8s9aiExui+pMmqwj5Qw89QfH7q5H3HCfrBJBUhRfwWFIDX/edKVYAJEnNysFEJDT89gwtOf4tE8sCkZDIyjP45S1H+LhL/sNTKLS70fluLpn2GedNlp823uKi/Ncu0vbMpqwPAKobBV0CUjbF9qG3zbRRwo3hLwTcMun3o/jsIYxh97nbBug7yfzGGYbOm6rAt9kHyDzB/tATdpS5AHHDAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfVQHiRPJ/6u4TaCVHgsVJQZPHL8EV81EmUUaaNUbBuIX+wgQ5N9uN/nyzXoHRRylCDr7Nz78k/oHXvXWIZQIkuz6t6egIh+b+mMmrwhxSMY8L/DKr4D3zyYFBV5TKRZzWmH+Yfc1KU0Ak0g3ydlCvjXu9r8sTf6vFD4EfZCdy0f4ci04+PNJOMGkJbu65PkJLpv2h+vjlNI0TuHK/Hwu4faypuQSt6piBE8C6jXM9tq6oLBOwt7kKQSaMvP3KvyiIEBje7vgBn47yvwVGtnM2KxttuEHdDzD/m8SU5So/z7DAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfToHKBOt/024a59AHO0SIQb2G7sEL8wlmC0YYNgJBoYX3wgW5AxuBv3Iy3sHAhybCLv4ZDocklcJRfWUIacICu4KvKiewiKV+ismsAiOTFE8G++Ts3H3dyYeBRZSrhTCW7T5Y/fFKEQA+0e3x/9APDfg9mksX/4eFqIFdJBqzFn4+Cwm+CxIo74II+K59/mdLZv2uu+xk+oyzd/x/Bgu7/aqpvUVdKu1A0MCejXU9vS92Kx8wkToJQROMv73lv9WH7hk7rzkBg07y/xYGkTLB682tegHGDzG/hURN5Si/hDDAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfSMHvxKS//y3pp4BGuIQHQaUG7cEJ8splyIWP9v2BSMXxQgU5BxtrADIyX0HtBuRCEv2pTZ9kIAKLvVIIboIke8iwNac+SWR+uglrwhXULM7B+5Qt2P3FCY1Bb5QGhPhXEj1Y/dNKDwAXkdKxjQ/oDjT9goscf58F/cGdJAuzWr4dywS+GZGPbyAICS5CvorLZv2tPOxku0wXd4W/aot/PawpuEYN6wSAzgCAjXd9u7Ab6nWwrTrIwT5MQj45QILHvplUL7oBpU6zPyQGsPJJ7EatO8HtDvJ/skPIJSp/ebCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfQ4HThJ3/7a3+p3YF+wOGAYrG7MEPMpMliYUBN7kBbkWrQgL5BZsKATvx38HWxuFCOrz/TIYj3oLGfXxIM4IH/E4xC6bzyiO+p0lqgjQU/M69ez9ulb3piVMBVpPchHSXR3xYvfNJzQAvUbxxHg97DnF9qIrg/7JGD8IfpDqzXr48Cv996NEAroNHoC4HfqyLJr2dvfekeEu/tw5/TItCPfEpqob/ax6Ai8CgzTm9sbDXqZWwyjvIQSbMRL4FwbBHAtnob/rBhU6zvy8GlbIN7MWs/cHSDvM/ooODpS8/MHCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAffsG1RFd/3u3Zp3EFQgNFAa4GrAEasmLlTgSsODRBUkWlgj94/1qfQc6xoEH+Rp6CJzxby/ojUsMBfWRIOIIs/JHyK+ZSyuM+kclpAj/VhY65+uWvkr3LiVhBe9NvA+bXjHtYfdGJywAGUarw8o7ITu39jIrk/4HGnkJj5Cezoj4Yivn9+RC77euG/O3MPoyLJj2Avs0kcossNtb/bIsEvfkplAexa3qAScC/DPx9nzGoaP2w5ryIAQ0MRv4Kwl5G/Bn4sDsBo050PzeGvvGOLUosv4H0zrP/lgNApTa+5/CAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfeoGVRFE/0q35pzEEzgLEAY+Gq0EsMjklFoQQeO+BdIVggjq49ZpqgqpxIIHjRpuCGHv/CvojPQM8vQmIPYISfRHzFaYdC2M+ugknAjoWSA53+oZwj/3rSR1BX9M+w0+X4DpXve3JiUAc0V2wis6Qjyp9rgqpP41G6cKppBLz5X4zirQ9ytBA7ZkGXu3QvqsK5X2Wf6ukKsqdNp7/SgsHPcOp9Ygja5kASACbTP79hDJL6GxxAP2IATDMCT4IAw2Gq1oFMLuBv840vz4GrHFKbdPsQUIVzrT/jIM+ZMD+4HCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfdsGzRAr/yG3eJzZEXoJDAa7GaoEDMhVlIsOuuWrBVQVbwjS46NosQ03w4QHFxpiCDvtpSgTjHwN4fSyHwoJ3fU00CCXUS+M+n8kkgiSXBU43emDxTb3ISSIBQ5LNAzAXwjmW/chJh0AzERRwZs4Tj2c9jYqs/5UHMcLw5Dwz6H4Myq593k/OrQwFxa3VPofK5P2fwFIkIooStmZ/ZYrJPdBpzwjVq/lABoC1zIG94LLBZ+ExWH5IQRKMC349w73GEZpN8PvBmk41fwJG3nECrmIsA0I0jnX/hgL9ZM2+mbCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfc0GPRAU//+2HJwCEM4HCAYwGacEfMfak80MGeiZBc4UXQi442hnlBDkwYUHlxlWCCnrbCVki+QN0vQ0Hx4JbvcL1AqW6DCO+g0khwj/Xvk24+jTyC33jCOZBZ9JaQokYMfiV/eEJRYAJUQ8wBo3ST6P9qwpwv5mHdwM5ZCN0Kz4kSmh99A9kbIQFcG2ZvqLKo/2dAT/j2gmMNi2/fsqLPd7p4QlHrBvABUCOjIR99PNG51qxq78IgTILzX4sBG+F8BpSsTvBsw31/wTG1DD27rTrxQIRjnb/goK85Nz+U3CAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfcAGpQ/9/uS2zps+DjQGBAadGKQE/cZykx0LYeqGBUEUTgia4ydmUxOtwIcHDhlKCC3pUCLYijEOw/StHjIJ+vjI1xOVQTKQ+pAjewg2Yc818OcIzCb37iKpBTJInghsYLnfU/ffJA8AfkM2v6Y1Mz+C9hop0f5qHuUNC5Ek0bf46SiI9y88CLEFE3u2dvrxKYz2OwfOj0kkJ9fS/VgqM/e7p7An5LD//xEClTEd9wPQbZtfx+j/JAQ8Lzz4TBSLFh5qUMXvBig32fwXGzfCnLwtrxsIsTjf/gcJ9ZO5+DjCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfbUGBg/n/s+2j5uNDKsEAQYCGKEEj8Yck34JkOx0Ba0TPwh64+Jk8RWPv4kHfBg/CEbnUh9rimUOtvQdHkYJf/pp2ziUYDOT+gsjbgg6Y5o0B+cgzx/3SCK4BcpG1QabYN3cTvczJAkA2EI+vkE0DUB19n8o3/5iH+IONZG10cD4Oyhw95g6mq8OEUO2hvpPKYj21wm0jy4iLtbs/a0pOfcAqMApqLGW/w4C6jAo9xPS9ZlhyA0DJwSpLkT4yhZeFWJqSMbvBnw23PwWGy3BTr6WriMIFTjk/g8I+JMI+CXCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfasGYA7S/sC2W5vuCjMD/QVfF58EL8bUku4Hqe5jBRETMwhY45xjbhiLvooH4BczCHXlcRwZioIOqfSEHVkJ+/vs3neTSzSW+nwiYQgPZV0zJuYc0hn3mCHGBWhFDwW1YC/aSfeAIwIANEJUveky2UBo9twn7f5OINUPYZE/0sj4hSdX9ww5SK4rDxe2lfqnKIX2SgysjxogRdUF/vooPvdKqLYraLI0/wwCNzA09wTUrphtyRsGKgQMLkr4LBk5FJBqM8fuBso13vwQGzDA8L8MrioIcDfo/iEH/pNg9xTCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfaEGsQ2+/rW2MptgCcsB+QW0Fp0E3MWZkm0Gq/BSBW4SJwg041ZizBqcvYwHPBcoCLnjrhnfiY0OnvThHGwJbv1R4s2SCTWb+uMhUwi5ZhoyT+X71BT34SDSBQ5ETwO7YK3XRPfFIvz/kUF2vJ8xl0Fc9jEn+v4uIb4Qj5HD0tD4yiY/94o3Dq1bDfa1pPr3J4H2lg62jw8ea9Qd/j8oQ/eXqJQtJrPX/goCfS8/99nVlZd/yhEJLQRoLVD4cxsbE6tqEcjtBhA14fwFG0G/gsGNrTIIxDbt/j0GBpTA9gTCAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfZkG/Ayr/q62EpvjB3IA9QUCFpsElsVrkvsEl/JBBcQRHQgP4xJhDB3CvI0HjhYeCBHiCBe7iYYOk/Q2HH4J1/6W5TiSnDWf+kEhRAg7aNQwgOS+1xD3ISDdBbtClgGwYFTVPvcDIvb/8UCku2IwSEJP9n4mB/8DIpwRv5FB09f4ByYn9xM26queC961svpBJ332vhDNjw0cntMz/nwnR/foqFov4LOA/gkCvC5L95HXpJaWy+4LMAS7LFb4nx0EErVq5MjsBk804/z3Gl6+BsMarTkIETbz/mMFEJQn9vfBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfZEGPgyY/qu2+5p3Bin/8gVHFZkEWsVIkpgDbvQxBRERFAjq4tBfMB/8u48H2RUTCH3gfhSqiXEOifSDG5AJNgC76LeRCzak+pYgNQiZaYwvu+Nl2gz3WR/nBXJB5f+WYCHTOPc7IfD/VEDdujEv7kJD9sMlFP/OInES8JG609z4PCUQ94E09Kr3CZm1vPqEJnf2chIikCcaUdJJ/rImS/c6qQkxlrQv/ggC9C1W9y/Z2JWwzLIONAQFLFv4sR/1EK9qq8nrBogz5vzlGoe9e8SxrEEIVTX4/pEEG5SV9evBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfYsGeguH/qu27JoaBe797gWFFJcEJ8UukkMCMfYhBVgQDAjE4pJeOSFHu5EHGhUJCP3eEBKpiU4Of/TGGqEJiQG/60iRWTaq+uMfJgjWakQu/+Lv3An3iR7wBTJAPf5uYBPRMvdrIOr/uj8hug0uikM39gAlIP+QIz0TI5Iu1OD4aCT69tkyIKpoCDW1wvrCJXD2xhOjkGAYsdBd/uAlTveNqaMySLXi/QgCJi1h97PaLJXMzVwRNwRIK2D4qiHuD5xqaMrqBrky6PzRGru84sVRrEkIkjT9/skDJpQK9eHBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfYQGrgp2/q6245rMA8H86wW7E5UE/cQckvwA4PcSBZYPBQid4lldKCOiupMHVBQACJDdvQ+2iSEOdvQCGrIJ0QKk7uiQiTav+iYfFwj0a/0sTOJf3wf3sh35Bfs+n/w8YCfPK/eUH+X/Iz9vufQsG0Qs9jUkLP9IJAAUVpKc1OP4jiPl9j4xXanrBtu0yfr4JGr2ABUpkaQWKM9x/gclUPfiqSk09bWZ/QgCUCxs9x/cn5TnzusTOwSCKmT4iyPwDn5qG8vpBuMx6/y7Gvq7O8f5q1AIyDMD/wkDM5SG9NjBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfX8G2glm/rO24JqMAqH75wXpEpQE28QSksL/ffkDBc4O/wd34iVc/iQMupQHhRP2BzbchA3QiekNbvQ1GcIJDgRq8ZeQoDa1+mEeCAj3bLgrouG04QX30xwABs89C/v/X1vNJfe2Ht//jz7GuOcro0Qg9mMjN//2JLoUipIG1eb4rSLQ9rAvq6iABYu0zvonJGP2IRazkfUUs82E/iYkU/c3qpw1nrZV/QgCcyt393TdLJQB0GEWPwS1KWj4ViX5DVZqxMvoBgYx7fyiGkO7h8ipq1gI9TIJ/1ICQZQI9NDBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfXkG/whX/ru24ppbAY765AUQEpIEwMQOkpX+B/v0BP0N+QdR4vhavSaEuZYHrhLuB+zaZAv1iaoNZvRgGNEJPwUR9FOQoDa7+pMd+QfgbXcqAOHv4wP37RsGBq08g/m6X63LH/fSHdr//z0muOYqIkUV9okiQv+dJW0VvZJq1en4xiG89i4uB6gmBEO01PpPI132KxdBklITUsyV/j8jVPeNqvw2QrcU/QkCkCqC97Te0ZMY0b4YQwTfKGz4CicKDSZqZMznBiMw7/yIGpW6xslgq18IHDIO/6IBT5SR88rBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfXUGHQhJ/sS26Jo2AIf54QUwEZEEq8QQknX9gPznBCUN9Qcr4tFZZSgIuZgHzxHlB7TZXQkjimMNX/SDF+AJZAaa9huQjTbB+r0c6gezbjspZ+AR5gL3ABsMBpQ7BvhuXxvKGPfmHNX/cj2Pt+4pmUUK9qghTf87JhcW8ZLL1ev42CCo9rgscafcAgO02fpwIlf2IRjRkrsRBcum/lAiVvfiqks44rfY/AoCpSmM9+Dfi5Mr0gEbRwQCKG/4qSgjDO5p+8zmBjgv8vxtGvG598odq2cIOzEU//oAXpQe88TBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfXAGNAc8/s+285of/4z43QVIEJAEm8QXkmH86P3ZBEYM8QcF4rFY+CmYuJoH6BDdB4zYbgdZihcNWPSeFu4JfgcF+e2PaDbI+t4b2wdwbwQo1d8a6AL3CxoQBoY6lPYcX6LIEff0G9D/6TwAtwEpCEb/9cAgWP/SJrsWJJMn1u345B+U9k8r56aiAcqz3vqJIVL2AxlikzIQycm3/lshV/c3q4o5fLif/AsCtCiW9/ngV5M70ywdSwQdJ3L4NCpDC7Fpis3lBkcu9PxQGlW5Hczgqm8IUzAb/1kAbZSx8r/BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfWwGRAYv/tu2AJsT/pz32gVZD48EkcQjkln7QP/MBF8L7gfg4ZhXdyszuJwH+g/WB3PXlQWWisYMUfSyFfwJjQhV+8mPNDbO+vcazQcacNImS98M6gH3DxkUBoI5LvXFXkPHC/f6Gsv/ZDx4th8ocUb09c8fYv9iJ1cXV5N/1u/46R6B9vMpaKZ2AJez4vqbIEz20xnzk7UOnsjG/l4gV/eLq7k6Erlp/AwCvCeg9//hNZNF1D8fTwQxJnT4rCtsCm9pEs7kBk8t9vwzGsG4N82pqnYIYy8h/7//fJRJ8rvBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfWkGTAUj/ui2EZsU/bf21wViDo0EisQyklz6iQDABHEK7Ae84YdW4yzXt50HBA/PB2nW0gPYinIMS/S+FAkKkQmI/a2P9DXU+ggavweycKclyd7o6wH3DBgYBog40/NqXvnFBPf6Gcb/4jv4tUUn00bq9dgebP/qJ+wXipPT1vD46B1v9qIo9KVZ/2qz5/qnH0f2khqElEQNhMfV/lsfWPfeq9k7pLk2/A4Cviaq9/XiIZNK1TshUwQ9JXb4Ei2cCShpks7jBlAs+PwVGjW4Rc52qn4IbC4n/yv/jJTm8bfBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfWUGTQQX/va2JJsg/N311AVlDY0Eh8REkmr5wwG0BHsJ6geY4X1VPS6Et58HBg7IB2zVIwIeixoMRfTCExUKigqi/5mPqDXb+hIZsQc7cYIkTd6u7QL3AhcbBpc3hfIMXsXE/vbzGML/ZTt+tXUmL0fg9doddv9tKHsYu5Mj1/L44Bxd9l4niaVJ/kOz6/qrHkH2QxsVleELecbk/lAeWPcwrOs8MLoG/A8CuCWz99vjGpNK1iEjVwRBJHj4Zi7TCN9oC8/iBkor+vz3GbC3SM9IqoYIbi0u/57+nJSI8bTBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfWIGSAMN/gW3OZs2+wz10QVgDIwEiMRZkoP47wKoBH8I6Qd14XtUhi85t6EHAQ3CB33UiQBpi8ALP/S+EiEKeAuhAYuPVDXh+hMYowe1cWUj2N1f7wL38hUdBrE2QfGrXaXD9/bmF77/6zoLta4lhUfW9dQcf//oKAMZ7JNw1/P40htL9iUmJ6VG/SCz7vqoHTz25RuklYoKfcXy/j8dWPeArO89uLrZ+xECrCS997PkHpND1/AkWwQ/I3r4qS8SCJNofs/hBj0q/PzYGTG3QNAeqo0IaSw0/xf+q5Qu8bLBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfV8GOwID/hW3UJtX+kX0zgVUC4sEi8RwkqX3DgSdBHoH6AdT4YJTvjD2tqMH9Qu8B5vTAv+2i2ULOfS0ES0KXQyJA4KP+DTo+g0Xlgcick8iat388AP32hQfBtM1CvBJXZjC8fbSFrn/dTqdtO8k1kfM9ccbiP9eKYYZHJS61/T4vRo69vgkzaRP/AKz8vqeHDj2exwylj8JjsT//igcWPfPrOc+PLuu+xICmSPG93zlLJM22KsmXwQ0Inv43DBYB0Ro68/gBiop/fy6Gbq2LtH3qZUIXSs7/5b9u5TY8LDBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfVwGJwH5/SW3aJuC+YbzywVBCooEkcSKktH2HwWSBG8G6Acx4Y9S5zG5tqUH4Qq2B8TSjf0FjAgLNPSiEDgKNw1YBX+PlTTu+v8ViQeDckAhAd2G8gT3vBMgBv403e7mXJvB6/a3FbX/Azo1tDgkIkjC9bMakv/PKQMaS5QA2PX4ohkp9tYje6Rk++iy9fqOGzP2BB2+lgEIrMMM/wkbV/cdrdM/u7uF+xQCgCLO9znmQ5Mi2VIoYwQjIXz4ATKlBvVnUtDfBhEo//ybGUi2E9LUqZwISipB/xr9y5SG8K/BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfYwGkQEH/sOqlKW090/1yAUnCYkEmcSkkgf2JQaIBF0F6AcR4aVRATODtqcHxwmxB/nRKvxWjKsKL/SJD0IKCA4SB4GPLjT1+uoUfAfacjkgn9z+8wX3mBIhBjM0vO2CXK/A5PaVFLH/lTnTs4kjaki59ZgZmv86KnoaeZRD2Pb4gBgZ9r8iL6SE+tGy+Pp2Gi72gx1Hl84G1sIY/+UZV/dprbRANbxf+xUCYCHX9+rmYZMH2uUpZgQLIH34FzP5BaVns9DfBvAmAf18Gdy17dK0qaQIMClI/6T82pQ48K7BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfeoG+wEg/tyfQLHv9SD3xQUGCIkEo8TBkkX1Hgd+BEME6Afy4MJQDjRStqkHpQisBznR1/qojE4KKfRoDkwK0A62CIaPwjP7+s0TcAcnczofQdxk9Qf3bBEhBm8zpuweXNG/3vZuE63/Kjl2s+IirUiw9XcYo/+gKuwappSD2Pf4WBcJ9rMh6aOv+b2y+/pYGSr29x3Nl6cFDMIk/7kYVvezrYlBq7w7+xcCOiDf94/nhZPm2mUragTrHn34HzRTBVRnD9HeBsklAv1eGXa1v9OXqawIDyhP/zP86ZTu763BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfQIHFgIq/hKh06879az3wgXfBogErsTekoz0DQh0BCID6QfT4OdPDTUmtqsHfAeoB4PQlfn7jPEJJPRBDVYKjw9FCo+PUzMB+6kSZAdrc0Me6du59gj3OxAhBrQymuu6WwK/2PY/Eqn/wzgds0Ii7Uim9U4XrP8BK1kb0pTA2Pj4Khb69bEgqaPk+K2y/fozGCb2Yh5RmIsETcEv/4cXVff7rVRCHb0Z+xkCDR/n9yror5O+29QsbQTFHX74GjW0BANnZ9HeBpwkBP1AGRW1h9R8qbMI5yZV/8b7+JSn763BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfRkHJAIz/qyi/62h9Cz4vwWwBYgEu8T7ktvz8AhrBPsB6ge14BRP/zX+ta0HTQakB9fPYfhNjZUJIPQTDF8KRRDBC5uP4zIH+34RWAenc1Mdltv+9wr3Aw8gBgEymOpXWz++0vYKEaX/XzjJsqkhKEme9R8WtP9dK8Eb/ZT72Pn49RTr9bkfbqMi+J6y//oHFyL2xR7SmHsDmcA6/08WVPdBrhZDir34+hoC2R3v97vo3ZOO3DEucQSYHH74CjYbBLJmudHdBmgjBf0jGbm0SNVkqbsIuSVc/1/7B5Vj763BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTEHKQI9/j2kR6wU9K74vAV7BIcEycQakzLzyQloBDwB/wcS3/5MKznltrAHFgWgBzPPPPegjToJG/TeCmcK8xAqDamPcDIO+0wQTQfbc2scSNs1+Qz3xA0gBlYxoen1Wom9zPbPD6L//zd5shYhYEmV9ekUvP+1KyUcJ5Uz2fr4uhPd9cseOKNq95OyAfvUFR72IB9QmXUC7r9F/xEVU/eFrs5D9L3a+hwCoBz290PpD5RY3X4vdARkG3747TaIA2JmCNLdBi4iBv0FGWG0ANZOqcIIhCRj//z6FZUi763BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfUkHJgJH/sSlqqqT8zD5uQU/A4cE2MQ5k5DymQpyBMwBQggP2E9Fs0TevLIH2QOcB5nOJfbyjd8IFvSiCW8KmRGCDrmP/TEU+xIPQgcKdIsb/dpc+g73fwwfBrIws+iTWt68xvaNDp7/ozctsooglUmM9awTxP8JLIUcT5Vo2fr4eBLP9eYdB6O69omyA/ubFBr2cx/KmXkBTL9P/8wTUvfIrn1EWr69+h4CXxv+98LpRJQc3rwwdwQpGn74xTf7AhNmUtLdBu0gCP3pGA60sNY5qcoISCNq/536JJXl7q3BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfWIHGwJQ/kGnJqke87L5tgX9AYcE6MRYk/bxXwuEBFQCpwjl0eI8hk7Hw9kHLQSsBz7O3Pi6jUUGEvRgCHcKOBLJD8uPijEa+9INNwcydLIat9p2+w/3NAsdBhUwz+c0Wj28wfZGDZv/STflsQQgx0mE9WkSzP9ZLOAcdpWb2fv4MRHB9Qod2aIT9oGyBftbExf2wB9BmogAsr5Z/4ESUfcIryRFu76h+h8CGRoF+DnqfJTY3uoxegTnGH34kzhzAsVlmdLdBqYfCf3NGL+zWdcnqdEIBSJx/0L6MZWq7q7BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfXwHBwJa/rOouKez8jT6xQU4AYkE1cFIlcHwyQudBMsCKwmazPwzrVZjywEIhAS9B+rNtPucjZEDDfQWB38KzxL/EN+PFjEf+4sMLQdWdOEZddqC/BH34wkcBn8v9ObVWae7u/b3C5f/8zahsYQf9kl89R8R1P+mLDcdnJXM2fz44w+09Tccr6J09XuyBvsVEhP2ByC1mqD/Ib5j/y8RT/dHr8NFGb+H+iECzBgM+KnqtZSO3wszfQSfF334VjnxAXhl3NLdBlkeCv2xGHSz+tcWqdkIvSB4/+z5P5Vy7q/BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfZYH6gFk/huqYaZS8rT6+QXQAZMESrUlnnntIwu9BCoDyAkuyNYqO1160ykIzwTNB6XNb/6bjf0ACfTHBYYKYBMmEvSPpDAl+z4LIwd0dBcZN9qC/RP3iwgaBvAuIuZ5WRm7tfajCpT/oDZgsQkfIkpz9c8P2//uLIodwZX62fz4jw6n9W0biKLc9HayCPvIEBD2SCAlm8L+mL1t/9gPTveEr1tGdL9v+iICeRcS+BLr8JQ+4B00gARQFnz4EDp0ASxlG9PdBgUdC/2WGCyzldgHqeAIbR9//5n5TJU87rDBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfbAHxgFu/nirHqX68TP7SgZgAqAEaaoQqI7qUArPBJwDLwo4xiIm3V95108IDwXcB27NDgGzjYj+BPRwBIwK6RM/EwqQMjAr++kJGQePdFQY/Nl2/hb3LQcYBmcuWOUeWZS6sPZICZH/UDYisZQeTEpr9XgO4/80Ldod5ZUn2v34NA2b9asaZaJL9HKyCft1Dw32hSCSm+39Fr12/3oOTfe/r+tGy79X+iQCIBYZ+HTrLJXn4CM1gwT7FHv4wjr8AOJkV9PdBqsbDP18GOmyKdn5qOgIFx6G/0n5WZUJ7rDBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfcsHmQF4/sms76Oq8a/7tgbiArAELaG7sgLoVwngBAAElAqbxOEh62EZ23QIRAXrB0TNkQPhjTD8VfOLA7QK8BI8GH2WjDsw+48IEAeldJkXxNle/xj3ygUWBuQtl+TGWBe6q/bnB43/BDbosCQedEpk9RsN6v92LSYeCJZS2v741AuP9fEZRKLB83CyCvscDgn2vCD8myD9m7x//xYNS/f4r3VHHsBB+iUCwBQf+NDraZWJ4Rw2hgSfE3r4ajuJAJlkkNPdBksaDf1iGKiyt9nsqO8IuxyN//74ZpXY7bHBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfeYHYwGC/hCu0aJi8Sr8OQdQA8QEh5nivdblPwjyBFUE/Aoww8Idp2Os3pgIbgX6ByXN+QUhjvX5n/KrAt0KNhEOHtCgP0k2+y0HBwe4dOQWj9k7ABr3YAQUBmct3uNvWKK5pfaBBor/ujWwsLgdmUpc9bgL8f+1LW8eKZZ62v74bQqD9T4ZJqI+82+yC/u8DAb27yBinFz8JryI/60LSfcvsPhHb8As+iYCWxMl+CfsppUm4go3iAQ9Enn4CjwbAFJkxtPeBuUYDv1JGGuyPtrgqPYIWBuU/7X4cpWq7bPBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAffcHWwGK/vWs5KOy8LX8zQemA9oEYJNKyQfkEQcFBZsEYwvywccZGWUu4rsIjQUICBDNRwhxjtb3F/LAAfwKLw8SI5Ks4FQ7+8UF/gbIdDYWXtkOARz38AIRBu8sLOMbWDS5oPYUBYf/czV7sFIdvEpU9U4K+P/xLbQeSpah2v/4AQl49ZMYCqLA8m6yDPtWCwT2HiHFnKD7t7uQ/z0KSPdksHRIvMAY+icC7xEr+Hjs45W94uw3iwTVEHj4ozyy/w1k+tPeBnkXD/0xGDCywNrWqP4I8Bmb/3D4fpV97bTBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfQcIZAGR/tWq/aXU70D9bwjjA/IEn47C1JHi0QUYBdMEywvewPEVSGad5d0IogUWCATNegrPjtH1y/FcAQ4L0Q3PJYa0JltA+1cE9QbWdI4VL9nXAQP3bwEvBqcpvN8hUuCxm/ahA4T/LjVIsPAc3UpN9d4I//8qLvceaZbG2gD5jgdt9e8X8aFJ8m6yDfvpCQH2SSElnez6TruY/8cIRveXsOtIBsEF+ikCfRAx+MTsIJZO48Q4jQRmD3b4ND1M/8ljKtTfBgcWD/0ZGPmxPNvMqAUJgRii/y34iZVT7bXBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfRcIYQGZ/tqoDKj97sD9BQkgBAgF34t43aDh5QQqBf0EMwzwv0ESPGf36P0IrQUjCADNlQw5j+bznPGTARgLfg2DJrm2r1wt+xAE8waKdEYXVtmSAvX2yAE/Blkqa+CjU5azlvYoAoH/7TQYsJIc/UpG9WkHBgBhLjYfh5bq2gH5FQZj9VIX2aHX8XCyDft3CP71cSGBnUD667qg/0wHRffJsF1JTcHz+SoCBQ83+AztXZba45E5jwTxDXX4vj3r/odjWdTfBo8UEP0CGMSxs9vDqAwJCxep/+73lJUq7bbBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfSoIXwGh/qamdqoU7kP+lAlXBB4FF4rH5PLgHwQ9BRoFmgwlv7cO+mc47B0JrQUwCALNlw6sjxPyb/HBASMLLA0sJ9y4HF4L+3AE9Abuc5Mar9lSA+v2PAJLBtor+eHFVmW3f/Y4AYT/ozdgse8d1kk+9e0FDQCVLnMfpJYM2wH5lwRZ9bsWxKFq8XGyDvv+Bvz1liHanZv5jbqo/8sFQ/f5sMlJkcHi+SsCiA08+E/tmZZg5FU6kgR2DHP4Qj6O/kdjhdTgBhATEf3sF5KxJdy7qBMJkBWw/7H3n5UD7bjBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTAIYQGn/jWmC6t57dD+Iwp9BDMFzIjb62bgWANQBSkFAA17vlQLiWhh7zwJpAU8CAvNghAmkFbwQvHnAS0L3AzJJ++6bl/r+sUE9QZDc7YdC9oIBOP2pAJUBjcthOOcWSm7QvbaAZ7/u0OkuXMm40M19YgEBwAAMRcfEpjY2QL5EgNP9SsWsKED8XOyDvuABfn1uCExnv34M7qw/0QEQfcnsTBK0sHS+SwCBAxC+I/t1Jbh5A87lAT1CnL4vz41/gljr9ThBowREf3XF2Kxkdy0qBsJDxS3/3f3qpXf7LnBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTAIXgGr/o+mw6oJ7Vn/sQqTBEgF8Iev8vjfkgJjBSwFZA3tvRcI7Whw8lkJkQVICBjNVxKokLHuFvEEAjcLjQxbKPK8qGDM+g8F9gaMcrEgadq1BN32/wJbBnIuCeUwXN6+5/WXAeD/OkKnwq8vH0i99H8EjP9nRgEYN58R5QP5iAFF9aAVnaGg8HayDvv7A/f11yGEnmX43rm4/7cCP/dTsZJKEcLD+S0CewpH+MrtDpdd5cE7lgRuCXD4Nz/f/c1i1tThBgIQEv3CFzWx+dytqCIJiBK+/0D3tJW77LrBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTEIXwGv/num9qqD7OL/PQuYBF0FdodA+abfzgF1BSMFxw15vf8ELWll9XYJdQVUCCvNFxQukSDt7PAYAkALQAzkKOS+y2Gv+k8F9gbMcYUjyNpZBdn2TgNhBo0viOaFXoLCivVTARsAoUCUyyg4eUpH9FwE/v51WNETE6sI8gL5jAA99SwUIKEf8ZKyD/twAvT19CHTntT3jrkFAFsBbPdyuYhWTch2+C4C6whM+ALuSJfU5Wo8mAThB274qT+N/ZJi/NTiBnMOEv2uFwmxXd2nqCkJ+hDF/wv3vZWa7LzBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTIIYAG0/j+mV6v062sAxwuPBHIFU4eL/27fDAGHBQ4FKQ4dvQsCTGk/+JIJTwVfCEHNwRW4kaPrwfAkAkoL9AtjKcXA2WKS+oUF9wYEcTUmKdv0Bdb2kQNkBowwAOigYBLGOvVkAUIAl0Lj0vM+EUjd8xkEZf4pZqQSbrob/334mgAR9ZcHUaDC9nWwKfuxAev1sR9boJ3uGbgCAPkBfPdFs6VPvsWF/y8CVgdR+DfugJdG5gs9mQROBmz4FUA//VpiINXjBt0ME/2aF+CwvN2iqDAJZw/M/9j2x5V57L3BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTIIYAG4/lamXqt36/QATgx4BIYFfIeQBUzfTgCZBe4EiA7WvDv/TWn9+q0JIQVqCFrNWBdFkjnqmPAnAlQLqwvbKZbC1GN3+rEF9wY2cMIoiduIBtT2xwNnBm8xb+mFYovJDPVXAWUAzj7x0s0+i0uC8/MDyf2RbzwTKcz8Ct33mgDc9Bj8WqIe+3KtIPs1Adj1gBCdpIjn/K/1/2cCiffor7VLccUDBzACuwVW+Gnut5ez5qU9mwS1BGr4fED0/CNiQtXkBkILE/2HF7mwF96dqDcJzg3T/6f20JVb7L7BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTEIYAG8/nKmYKv96nwB0QxTBJkF5odNCz7flf+rBcIE5Q6jvI38Nmmh/ccJ6QR0CHfN3BjUkuHob/AiAl0LYwtKKlfEvGRe+tIF9wZkby4r6tsUB9L28QNpBjsy1eo6ZO3M3vRVAYUAOTyv0x4/yU038+4DMP2kdIwV/N6VFUL3pACr9GTxL6X1/1yrFPvEAMj1AgFtqjTjkKnk/8YCkffBrEVHe8XRDTECGwRa+Jju7Zcc5zg+hARNA3v4fECa/D5hSNPlBqEJE/11F5Owbt6YqD4JMAza/3n22ZU97MDBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTAIYAHA/o+mY6uE6gMCPA1fBKcFWYj+Dhnf2/68BYwEQQ+AvAH6CWkrAOAJqAR+CJbNThpkk5vnR/AVAmYLHguyKgjGlGVF+uoF+AaQbnotStyZB9L2DwRqBvAyMezBZTXQsfRTAaUAKDqt1KI/e0/68tIDnfxxdccZoPEBH6/2tgB99IrnpaglBSiqEfutAM71RfXRrBrj8KfQ/xYDkvfSqXJC0MXvE+MBvwKC+Hzqt5uy5AZC3gO9ArD4Tz1NCYtVNL3nBvsHFP1jF3Cwwt6UqEUJiwrh/0324ZUh7MHBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfS8IYAHE/q2mZqsK6osCpQ1gBLQF34huEv3eKP7jBZQEiw82uy74AmjOA/kJXgSICLbNrhv0k2XmH/D/AW8L2woTK6nHXGYt+vkF+Aa6bagvqdwXCNL2IgRqBpEzhO0fZ2TThvRSAcMAuDjn1XpAflDJ8qQDFPx4cn0fPQP9Jib2zQBU9I7elayPCsWpEvvRAOb1H+wXrXTliKi6/1gDj/cfp1Y9ZMZiGUMBtwHZ+MzhHKTk3uxHmQOjAXD4ZTTmJhdDJK3oBk4GFP1TF06wEd+QqEwJ4Qjo/yL26ZUG7MLBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfS4IYAHI/symaquQ6RQDCw5XBMEFdYmzFeneev0LBpkE0Q8Autv25GZoBxEKCwSSCNnN/hyElD/l9+/gAXgLmQptKzvJFmcX+v4F+AbjbLkxCN2OCNL2KQRqBiA0y+5YaHnWXfRTAeAA0TdB16FB4lCj8mUDlftQbEAmNBNnLan15QAv9HDW2rAZECGqFPvzAAH2iOO+rQ3oi6mm/4oDifcnpcA48sbvHdEA/QAu+RLgdKzM2gFPlgNAAR34gynsOEg95azpBp0EFP1CFy2wXt+NqFMJMQfv//r18ZXt68TBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfS0IYAHM/uumcKsV6Z0DcA5EBM4FGYrPGNze0fwzBpIEFRDruKv1uWXeCigKsAObCPzNPx4TlSfk0O+6AYELWgrCK77Kw2cB+vkF+AYNbK8zZN3/CNL2JQRqBp40CfBuaXTZNfRTAfwAbze22BpDqVCH8hoDI/udY6otGyE1Mjn1/wAP9DfPQbWWFTKrGfsQASL2g9u2rtjq7KqT/64DgPero4c0gMfiIZ0ARwF8+VXoB7WY2URZoANHAcT3wh9JQx0/3LHqBuYCFf0yFw+wp9+KqFoJfAX2/9P1+ZXU68XBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfS0IYAHQ/gundqua6CYE2A4xBNwFKouXHRbfD/xZBoEEVxD1t5v0hGQxDk8KbgOqCFrOYiAPljXiqe+LAYoLHQoRLDLMZGjs+ewF9wY4a4s1wN1rCdP2FQRqBg01O/FlalPcD/RVARYBlDdD2uJEy09z8sUCvfoAWWM1sixzNdr0IwH188bIibnLGvusIPspAUb2ENTxr8btnqyE/8QDd/fIovQw08cyJWsAigHI+TDwc76k2QRivQNLAXT3+BUNTIRA6rfsBikBFf0jF/Gv7N+HqGAJwQP9/671AJa968bBAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfSsIXwHK/kGnFqsD6TgDPg8VBOoFbYxiImTfUft6BnIEnBDet+rytWOUEY4KUQPECDTPSCQFmJregu9TAZML4QlbLJjN+WjY+dUF9wZlak83Gd7RCcz2BgRyBhM1j/G2ai7d6vNgAS8Bpzj+2y5HzU1k8mgCY/oPTR094DU6N4b0QQHf8w/D4r3iHzyvKvs8AW/2Ks1hsczwla53/84Dbfd7ohwu0MfzJzgAxQET+oT3c8jB2kNp6ANOAS/3ZwxMU4BB3b7yBusAFP0PGaSwa91hqVkJNwL4/5bvhJgL6ni/AAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfS0IWAGE/uanV6m67p/4pA/wA/gFEI67J9bfiPqXBmIE4BBDuOfwFmPPFMoKKgPcCB7Q8icZmjnbXO8UAZwLqAmhLPDOhGnE+bUF9waVafw4cd4xCrz2/gOGBpg0wPBBanLby/NqAUUBdTm53HtIU0xZ8gQCFfpRQJxEqTywNz30VwHN8we+O8LPJOKxOPtIAZv20Mb8suHzx7Bv/80DZPfLoicsV8crKgYA+AFc+jv+ydLF3BJvHARNAfj2KAMQWR1Ccsb8BokBE/04HP6xMtntqh8JUgLj/4LGs6/e5p23AAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTQIVAFD/pWoPanq82XuBxDAAwUGA5A5LWLgvfmyBkwEJRH6uMfugmIVGAIL+gLzCBPRYCtFnA/YNu/MAKULcAniLDvQBWqy+YwF9wbIaJI6xt6NCq327gOYBiA0+e/KaczZtPNmAVsBQjkV3CtIeUxR8pwB0Pk8M7JLKkH9Nv7zZAG+86O5iMaJKd20SftNAcv2+sC4tPz2KbNq/8IDXPe1oxorZcbwK9X/JAKl+kYEP92E34RzVwRKAc/2TPptXWRCcM4CBx4CEv0wH26zO9WSrDIJrAI9ALmkM8xh8bK9AAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfT8IUwEG/iCprKq++LjkZxCGAxMGVpLmMg3h8PjLBjIEahEKunfs/GFZGzcLvwIICRLSli6CnhrVB++KAK0LdAnuLMfQPmqg+VsF9gb+ZxQ8Gt/kCp321wOrBqkzOO9OaS/YnfNnAW4BsTnD205I3UtD8k4BnfniJyhRwEN2NcjzZgGz89a1vcoMLh64XvtKAf32o7uNthb6sbVq/68DWPcppesqDcVZLaP/SALt+p8JqefZ4rR2lARDAbT24fF+YGBCp9YEB6kCEf35IfG0hdFKrpIJ6ALzAD+QiuUdA7/OAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfU4IUgHN/ZWpVq1K/brbxBA/Ax8GCJWqONThIvjiBhIEsBFiuwTqeWGLHmoLfAIcCRjTljHLoFfSzO5TALULzAm2LFHQGWqP+SAF9gY5Z4I9a982C4v2xAPBBiszYu6waFTWivNrAYABajph22xIA0sl8mgBg/kFIjxST0cwM5vzYwGq81Wy9M5gMtC7dvs+ATL3vbZzuCH9YLhs/5QDVvcXp30rc8OBLnH/ZAI0+0UO5fGg5r540AQ3Aab28OldYhlC7N4DBysDEf2WJIO2Dc4PsK0JWwNBAT6RLOo0Fa/OAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfV4IUgGY/eupBbGTAZHTGxHuAisGH5h1PrjiVPf4BusD9REFvWbn9WCpIZkLMAIvCSLUZDQco8PPke4UALwLHwqBLOHP9Gl++d0E9QZ3Zt0+ut+EC3f2sgPYBrIym+0YaKHUevNqAZEB8zqj2iJIgUoH8nkBa/kwHCJTUUr1MIrzaQGm8/Gxl88MM068kftUAVv3Zq/Juo79ML5w/3EDWPdqqa8sv8F+Lz//eQJ6+z0S1Pu66r95AAU+Aav20eR1Y/FCWOn+BqMDEf0JJx64zsrescgJxwOKAYOVCO4KJtnNAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfXEIUgFn/RuqibWpBVLMbRGRAjcGmZs6RLfjiPYMB74DOhL8vpXkbmC1JMYL3AFBCS/VAjdwpVzNV+7L/8QLbwpNLHXP0Wlu+ZIE9Qa5ZSdAB+DOC2L2ngPyBi0ywuxnZ8bSbvNrAaABjjvD2b9H8knn8YIBVPluFt1Tz0zJLn/zaAGj87+yx85JMmi7svtgAYv306iFvfH9/MN2/0cDXfcRrGYuFMBjMA3/hQLA+4sVYgUM79d5KwVCAbv2ZOA7YwpEwfP1BhAEEv1TKcG5x8e0s+QJKQTSAfKbs/FeNWTNAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfYUIUgE4/SKqt7qaCQrGuhEqAkEGgJ/0SdXkvfUgB4gDgBJMwYfh3V+uJ/ILegFTCbjWiTraqCfKHu55/8sLuwocLA/Pr2le+T4E9QYBZWBBUeAVDEv2hgMNB5wx1uuXZsHQZfNrAa4BNzzK2ElHWUnH8YEBPvnIEHNU106uLHTzXwGh84izAc6NMY+62PthAcD39aKOwDf+yMl+/xQDZff9rokwjb45Mdr+iQIF/DsYfQ6A8yB5TwVIAdX2wtylYZtFJP7qBnMEE/14K2e788SMtQIKgAQbAh+kJvUCQ0DNAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfZwIUwEN/QCqZsB2DbzA/xG4AUsG2aOeTxPm9fQyB0sDxBL2wzzePF+PKgEMfwFZCY3WTzqeqGrK5u0f/9MLAwvtK63OjmlP+eID9AZNZIlCmuBYDDL2agMqB/ww1OqmZY3OYPNrAbsB6Dy+18FGuUim8XgBKPlFC+ZUclClKm3zXAGg8+Ozg80ZMTO68ftmAeT3KqEqwVn+O8yG/9kCb/clsggzP70IMqf+hQJK/FYaHBcB+Ll3awVNAff2uNnEXoFHJgjdBssEFP14LQ+9UMJltyEKzQRjAqatXfjhTmDNAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfbQIUwHl/LepdMZNEWi8PRI8AVMGr6gzVXPnMfREBwQDBxPexsrafF5DLQsMkAFdCSTWjTndpyjLru28/toLSAu/K1DObWlA+X0D9AadY6ND4OCXDBj2SgNJB0owvOmNZCrMX/NrAccBnj2o1ipGFkiE8WUBFPnqBTpVrFGxKGnzWwGg8+izQ83cMDG6//tiAf33m6JOv5P+5cuP/5YCeveBtdc1OLzRMnT+eAKO/OkbNh9//Lp1gQVRASH3+taqWqFJXRHMBhgFFv1WL7e+3L88uUMKEQWrAiq4Wfv2WLfNAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfc4IVwHB/DKp0MwzFSW5bBKxAFoGpK8qXGjpO/NUB7QCRxPTyVrXl128LxUMlAFiCQTWbDm7p1XLdu1R/uILiguUK/fNTmkx+RAD8wbzYq5EJOHTDPz1JANpB4QvjOhGY5PJYPNrAdEBXj6W1X5Fd0di8VEBAfmXADNV8VKPJmjzXAGh86mzNc3LMHW6DfxgARX4W6MYvq/+EsyY/0oCh/cKuew4hruUM0H+YwLS/P8cySbtADxzjgVTAVD3vdRWVS5M1xm6BloFF/0VMVvAkr0Pu2YKSgXyAljDGf5KYTvOAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfewIXQGh/JCoR9MiGd+2iBIgAF0GLbhXY87rO/JkB1sCgxO2zArUjlz1MR8MjAFmCRzWxTkRqBTLZ+36/eML9wlpLILTlWsj+ZsC8gZOYq1FZeEMDeD1+AKLB6YuQ+fIYcTGYvNrAdoBIz+Q1MVE3kY/8VgB8fjY+pBTzVVqI2rzXQGk8yezWM3kMPy6G/xgASv4ZqODvab+vcyi//UBlfe7vD48MbtPNA3+RgIW/aYd1C1ABVVwlAVdAYP3r9KGTmhPLSGmBpIFGf21MvzBcrvcvIoKeQU4A+nOngDvZ+LOAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfQQJXwGJ/L6oCticHDK1lRKN/18G5sBtaUHuY/FzB/oBvBN/z97QZFvyMykMeAFqCWvWlTrfqGfKXu2k/eQLOQg0LarZv20W+R4C8gatYZ5GpOFDDcL1xQKuB6wt3+UNYL7DZPNrAeMB4z+S0w9ERUYb8VUB4vgw9cJRIViBIG/zYAGn82WyrM0kMce7J/xiAUD4waKNvXb+4s2s/5YBoveRwMY/Qrv+NNr9IAJa/egdVzRwCRltkgVmAbv39NC5RtlSUyeRBr8FG/05NJbDdrmjvq8KnwV+A6Ha7AIAbaLPAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfRYJXwF1/PepB9uSH3SzlxL8/mAGssl9brrwr/CCB5AB8RMu0tbNIFq6NS8MagFtCZ/WIjttqfXJV+1M/eMLjgbVLajfhG/y+J0BAQfJXGhNJePaDab1iwLTB28to+OfXdLAZvNrAesBnECe0l1Dq0X08GAB2vgX7xBPy1oSHXfzYwGs82GxNM6OMdu8M/xlAVT4d6Eyvhz+e8+4/20BrPcpwwdClrplNKX98gGd/dEdVzp4DZlplQVmAeP3BdE0RMJSyit6BuEFHf2jNSrFn7dhwNUKuwXCA07mBAWbcHbQAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfSkJXwFj/POqLN6PIjSyghJu/l0G7dM2c5rzB/CPBx8BJBTC1PHKxlhQNy4MagFtCZnWKztzqfnJUe3x/OML9gRQLnrl7XDk+HYBFQe1WqpQ6+SEDIz1RgL5Bx4uLuFGWq29Z/NrAfQBTkGy0a1CEkXK8GgB1Pj06NZLKl3CGYDzZgGy81uwwc73Mfi9PPxnAWT4RqDQvpn9B9HF/3cBs/eAxORC/LirMnH9uwHg/W0d1z9REedlmAVmAQf4WtHWQa1SvS9iBvkFIP31NrfG6LUWwvwKzQUGBMXx7AbhclfRAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTsJYAFR/ASsWeF8JRaxZBLl/VkGO97XdoD2hu+cB6YAVBQ61zHIWle5OC4MaAFtCZ3WSDuOqevJTO2T/OILcAOpLhvrBHLj+JIBJgdSXJtPSeYtCnL19wEcCM0uZd9oVva5afNrAfwB+kHN0P9BekSc8G4B1Ph34hZIKF9mFobzZgG28zawlc7NMSa+PfxnAW34Y6A+vg/9otHT/3QBufcdxhZEybc7MT39fAEj/sYc3UT7FA5imwVmASn4vNGoPlxTFzNJBgYGIv0vODvIULTBwyQL1QVIBOf8pQj3c0DSAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfU0JYAE//FCte+RGKPOvQBJk/VQGWOhmeVf5Ku+oByUAghSY2ZPF4VX5OS4MaAFtCZbWTjuRqfLJRu0y/OEL/QHlLonw0XLi+KUBNgfSXYZOpOf5B1n1nwE8CFovPt4KUsG1avNrAQQCoELxz1VB4kNs8HEB2viC29JDm2ACE4jzZgG48w6wb86oMVe+PfxoAXX4OaDzvXP8btLh/2QBvvf0x5lF8Lb6Lwj9NQFl/uUbb0lxGB1engVnAUf4jNKbO0xU2jUvBggGJf1UObbJ1LJixUwL1AWKBJsHNAr9cyzTAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfV8JYAEu/K6umuf5KvKuGhLo/E8GLvL/ehv88e60B53/rRTZ2xbDXVQUOy4MaAFuCY/WVDuUqfjJQO3N++ALnQAGL8P1XXPh+K0BRgc4X2xN++jmBUb1agFMCC0wXN4QTwyzbPNrAQwCQEMcz61ATUM48G8B5fgN1AQ/W2GkD4fzZgG68/SvQc5+MXq+OfxoAXr4QaB+vcj7GdPw/2ABvvd8ychG5rVkLtP85QCn/tIalE21GxxapAVnAV/44dNLORFVNDgUBgAGJ/1lOifLc7H4xnULygXKBM4RnAsXcxnUAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfXEJYAEc/B2wteqWLROu9BFy/EkGrfu8e8f+1+6/Bw7/1xQA3rvA0lIOPC4MaAFuCYnWWjuXqf/JOe1k+98LT/8QL8f6r3Pg+KsBVgc4YLRMXur4Azz1fQFJCNMxwt/xTmCzbfNrARMC20NPzghAuEIC8GUB8vjDzL05gWGfDIfzZgG789qvFM5TMZy+NfxnAX/4SaAMvRz7w9P//2ABvff0ytdH2bS/LKX84gDK/g8bPlFYIb1UqgVnAXL4s9VVN/1VIzr5Be4FKv1jO4/MK7CDyJ4LtgUJBXUb4QxkcQTVAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfYIJYAEM/JqxzO0bMFat0BEA/EUGxwS4e1YB1+7KB3f+/xQN4H++Q1HpPC4MaAFuCYLWYDubqQXKMe32+t8LE/4HL5f/zXPc+JgBZge1X9pNAuw5AjH1ggFGCCgz+OBXTiOzb/NrARsCcESIzWU/JULI71EBAfnWxTA0DGEJCobzZgG988Cv6M0qMb6+MvxnAYT4U6CcvHL6btQOAGABvPdrzNhI17MZK3j8EgHh/lcbP1TjJ6xOsAVnAYT4l9d/NeVW1TvdBdEFLP1QPO3N+q4CyscLmQVHBYYkBg4Db+vVAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfZMJYAH7+yaz3PCLMrmssBGP+0AGdQ0Ke8cD7+7UB9r9JRUA4mG8sU+oPS4MaAFuCXvWZjueqQzKJ+2E+t4L5/zsLjEEvnPX+HwBdwfwXjVPn+1+ACf1egFCCDs0KuJCTUyycPNrASICAEXIzMY+k0GM7y8BEfldv50u+V/yB4XzZgG+86avu83/MOC+LvxnAYj4XaAvvMn5F9UcAGABvPfjzc1J3rJzKUn8OQH6/g0bkVYgLpxItQVnAZX4eNmhM79Xcj3CBaoFL/0sPUDP3q11y/ELcwWDBf0sDg8PbMvWAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfaQJYAHr+7+05fPjNDqslREg+zwGsRXJeRgGG+/dBzb9ShXb42G6H05PPi4MaAFuCXTWbDuhqRPKG+0M+t0LzfvCLpYIiHPV+GsBhgeBXhFQN++q/hv1aAFACAU1ROPOS/+wcfNrASkCi0UOzCk+A0FN7wEBIflcuRcpYF5SBoXzZgHA84yvjc3TMAS/K/xnAY34aKDFuyL5wtUqAGABu/daz7RK8LHMJxr8WAEW/0UaQVgHNKBCugVnAaf4WNu/MYxY+z6lBXoFMv36PYnQ16zdzBoMQwW/Bds0/Q+haKXXAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfbUJYAHb+2K25fYlN9mrfxGw+joGeB0LeEgIWe/nB4v8bhWd5Xy4j0zgPi4MaAFvCW3WcjulqRrKDu2O+d0LwvqLLsgMMHPZ+GwBkwfWXu1PvPDP/BH1YwE7CAI2kOTaSkywcvNrATACEUZby489dUAO78YAMvnWs6kjVlwfBYTzZgHC83CvXc2mMCm/KPxnAZL4daBdu3z4a9Y4AGABuvfQ0I9LDLEmJur7bwE0/xIZYVmUOcU8vwVnAbj4NN3XL0xZb0CJBUAFNP26PsfR4as5zkQMCwX6BR880xDRZHbYAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfcUJYAHM+xC43PlSOZWrcBE/+jcGySTjdVcKpe/wB9j7kRVJ57K2AUtdPy4MaAFvCWbWeTuoqSHK/+wK+d0LxvlKLsgQunLb+GgBoQfdXhNQRfL5+gj1YQE1CAQ35uUCSsGvc/NrATcCk0atyvg86D/O7n4AQvnKrlwe8VlQBIPzZgHD81OvK812MFC/JPxnAZf4gqD4utj3FNdGAGABufdF0l5MMbCCJLj7fAFU/4MX/lnDPhY3xAVnAcn4D9/sLf9Z0UFtBfwEN/1sP/vS/aqJz24MyQQzBs9ClRGzYD/ZAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfdYJYAG9+8e5yfxpO2urZxHJ+TYGpCtic0UM/u/4Bx/7sxXe6AG1eEnIPy4MaAFvCWDWfjurqSfK7+x/+N0L2fj/LZcUK3Le+GcBrgcRX/JPyvMm+f/0YQEuCA84Qec5SVOvdfNrAT0CEEcGymM8XT+N7isAUvk1qjgZQlfZA4PzZgHF8zev+cxGMHi/IfxnAZv4kaCWujb3vNdUAGABuPe50yFNYa/eIob7fwF3/6kVKFqUQ5wxyAVnAdr45+D+K6VaIUNRBa4EOv0TQCXUKKrO0JcMfwRsBu5IRBJZXP/ZAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfeYJYAGu+4e7q/9rPVyrZBFP+TYGDTKZcBIOYPABCGD60xVe6mmz9UcjQC0MaAFvCVvWgjutqSvK3Ozv990L+vetLTcYh3Hh+GcBvAc/X8VPSvVZ9/b0YQEoCBQ5muhuSOyudvNrAUMCiUdkydI71D5M7sz/YfkUpkIUWVSxA4LzZgHH8xqvyMwWMJ+/HvxnAaD4oKA2upX2Y9hiAGABt/cs1dhNma49IVP7eQGc/5IT7FkHSFwszAVnAev4uuIOKkBbW0Q0BVcEPf2uQEXVYqkI0sEMLASjBoRO4hLUV7faAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAffYJYAGf+029gQJYP2WraBHQ+DYGBTiUbcEPy/AJCJn58xXK6+exd0ZvQC0MaAFvCVnWhDuuqS3KyOxX994LKPdVLakb0HDk+GcByQdmX5FPx/aU9e70YQEiCBI67umkR46ud/NrAUoC/UfHyEM7TT4L7mH/b/lhon8PRlHPA4HzZgHJ8/2ulczmL8i/GvxnAaT4sKDYufX1CtlvAGABtved1oVO262dHyD7agHC/0oRWFkgTFwn0AVnAfv4ieQdKNBbhEUYBfcDP/0/QVrWqqg20+oM0APaBpZTcRMxU2XbAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfQYKYAGR+xq/SwUwQYercRFK+DgGkj1halARPfEQCMz4ExYj7XuwAUWvQC0MaAFvCVnWhDuuqS3Ksuy59t8LYfb3LO8eC3Dn+GcB1geHX1FPP/jV8+X0YQEcCAg7PuvZRjWuePNrAVACbkgwyLY6xz3L7ez+fPkXn/EKFE4qBIHzZgHL8+CuY8y1L/G/F/xnAan4waB9uVj1sNl8AGABtPcM2CZPJq0AHuz6UAHq/9wOd1jgT50i1AVnAQz5VOYrJlRcmkb8BI0DQv3GQWbX/6dZ1AwNfAMVB4xXYhPSTvXaAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfRYKYAGD++zACQj0Qr+rgBG89zoGt0ILZ8MSs/EYCPj3MhZp7iSvk0PkQC0MaAFvCVvWgzuuqSvKm+wT9uALp/WWLAsiOm/q+GcB4gejXwlPsvkf8t30YQEWCPk7iuwNRuOtefNrAVYC3Eicxys6RD2L7Wz+iPkvnJoGzkq5BIDzZgHM88OuMMyELxnAFPxnAa341KAjubv0VdqJAGABs/d62b1PeqxlHL76XAEOADkL0VSfVlEc2AVnARz5G+g5JM1coEcLBUQDQP1fQYPWk6hs0wYNZwNlB/xXeBIQS1DUAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfSUKYAF2+8TCugqlRAyskxEn9z0GekebYxoULfIfCB33UBae79+tLUIPQS4MaAFvCV/WfzusqSjKguxm9eEL+PQyLP4kX27t+GcB7we4X7hOH/tx8NX0YQEQCOM80+1CRZitevNrAVsCRkkOx6Q5wTxL7eL9kvmjmXsCfkd2BX/zZgHO86au/ctSL0LAEfxnAbL456DMuB70/dqWAGABsvfl2kpQ1qvMGo/6YgE4ADEHVVDWXGQW2wVnASz53elHIj1dkkhJBR0DOf21PznT2aruzwUNRgOyBwpYqBE3RxfOAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfTUKYAFo+6DEXg1CRm2srBGK9kAG30saYFcVqfImCDz2bhbD8K6s0EAwQSkMaAF5CbLVgjwAqkvLaOyy9OILU/TMK8snfG3w+GcB+wfIX2FOh/zM7s30YQEKCMc9Ge93RFOtevNrAWECrUmFxh85QDwN7U79nPlsl5P+KkRaBn/zZgHQ84muy8sgL2zADvxnAbb4+qB3uIPzo9ujAGABsfdP3M1QOqs3GWH6ZgFSACQCfk/4XsoQ3wVnATv5m+tXIKNddEmBBewCM/3/PSnQLq2uzBENLAPsB5pXVhAKRfzJAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfUQKYAFb+3/G9Q/MR+GsyBHk9UQG7E+PXHsWJ/MtCFT1ixbY8Y2rfD9KQSEMZwGKCRbUKT7Rqj7NTez38+MLuPNkK3MqlGzz+GcBBwjSXwJO6/0u7cX0YQEFCKU+WvCsQxSte/NrAWcCEEoAxpw4wjvP7LD8pPmEleL62kBdB37zZgHS822umMvuLpbAC/xnAbv4D6EkuOryR9yvAGABsPe23UdRp6qkFzb6YwFcACn9yVHFXaUL4gVnAUv5VO1oHv9dRkq2BbMCLf1BPE/NjK+qySgNGwMVCANXhA5uRMjHAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfVMKYAFP+2DIfRJESWmt6BE09UgGp1MAWYgXpfM0CGb0qBbe8n2qMT5dQRoMZwGaCWXSlT+2qwnPMOw08+ULJvP8KvgsqGv2+GcBEwjWX5xNSv+X6730YQH/B34/mPHhQtqsfPNrAWwCb0p/xRw4RzuS7An8rPnkk2b3kz17CH3zZgHU81CuZsu8Lr/ACPxnAb/4JKHUt1Py69y7AGABr/cb37hRG6oTFgv6YgFmAH747FICXXsG5QVnAVr5Ce96HFFeCkvmBXICJ/1+OqrK77Hdxj8NAQM9CGpWvwzQQ7nFAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfWIKYAFC+0XK9xSqSgGuDBJ89E0GE1d0VX4YI/Q7CHDzxRbW83yp8DxqQRMMZwGpCb7Q70CgrNfQEuxq8ucLnPKTKlwvuWr5+GcBHwjXXy5NpQAH6rb0YQH5B1BA0vIWQqasffNqAXECykoCxZ43zTpW7Fj7svmFkh/0WTquCX3zZgHV8zOuM8uKLunABfxnAcT4OqGGt77xjt3IAGABrfd94B5SlqmHFOH5YgFuAPzz9FK5XGwB6AVnAWn5ufCOGpxevEsSBigCIv25ODXIVLRExFcN3QJkCNFVBwswQ8vDAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfXEKYAE2+yrMZBf/S6quMRK681IGOFruUWEZofRCCHXy4RbA9IqouDtxQQwMZwG4CSHPN0KPranS8+uY8ekLG/IrKqAxymn9+GcBKgjSX7pM/AF/6K70YQH0Bx5BB/RNQXisfvNqAXYCJUuJxCM3VDob7J/6t/ljkQrxMDfyCnzzZgHX8xeuActYLhTBAvxnAcj4UKE6tyrxMN7TAGABrPfc4XxSGan+Erj5ZAF1AHzv7FHlXIX86gVnAXj5ZfKkGN1eYUw7BtcBHf32Nu7Ft7bcwW4NsAKKCDlVXAmPQv7BAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfX8KYAEq+xHOwhlDTWKvWhLv8lgGGV1yTjEaHPVICHLx/Rae9aWniTp0QQUMZwHHCZDNb0OErnvU1Ou+8OsLovHDKcYz2mgA+WcBNgjJX0BMTgP95qf0YQHuB+VBN/WGQFCsfvNqAXsCfEsUxKo23Tnh6975u/l2kCXuHDRDDHvzZgHZ8/utz8omLj7B//tnAcz4aKHwtpjw0N7fAGABq/c449JSpKh5EZD5ZwF9AKrq8U9VXbj37QVnAYf5DPS+FhZf90xhBn4BGf01NdLDFbmiv4UNegKuCKFUvgftQU7AAAAAAAAAAAAAAAAAAH1UAQAAmCEAAAAAAAAAfY4KYAEe+/nPEhx1TiiwhBIb8l4Gu18DS+4alvVOCGrwGRdw9s2mZTlyQf8LZwHWCQnMlUR7r1DWs+ve7+0LL/FdKc8162cD+WcBQQi7X8BLnQSC5aD0YQHpB6VCYva+Pyusf/NqAYAC0UuiwzM2aDmp6xP5vvm7j2/rHTGeDXvzZgHb896tncrzLWnB/PtnAdH4gKGotgfwb9/rAGABqveS5CBTNKj3D2n5ZwF8ADbmQk8sXH/y7wVnAZX5rfXbFEZfgE15BmEBFv17NRjEwrj2v5INQALeCHFSuQWfQAi8AAAAAAAAAAAAAAAAAH1UAQAAYiEAAAAAAAAAfZwKYAET++HRVB6XT/ywsBI98WQGI2KlR5wbDvZVCFrvNRc39wGmSThtQfgLZwHkCY3KqkV2sCTYkuv17vALxPD4KL03/2YG+WcBTAipXzpL5wUP5Jn0YQHjB2BDivf3PgqsgPNqAYUCI0w1w7819Thx60H4wPkrj+XoNS7/DnrzZgHd88KtasrBLZTB+ftnAdX4mKFjtnnvDuD2AGABqPfp5WZTzKd5DkL5aAF5AOrhFE7/Wnjt8QVnAaP5Svf8Em9f+02GBnUBFP1oN1/GOrZtwqAN/AEMCR5QvQMkP9q3AAAAAAAAAAAAAAAAAH1UAWkAISAAAAAAAAAAfaoKYAEH+8nThyCqUN2x3RJW8GoGVWRZRDocg/ZbCETuUBf090GlNzdlQfELZwHyCRrJrUZ0sfnZcOsF7vILXvCUKJE5FGYK+WcBVwiTX65KLQej4pL0YQHeBxdEr/gwPu6rgfNqAYoCckzLwk41hDg662f3wfnCjoXmZytjEHnzZgHf86atOMqOLb/B9vtnAdn4saEgtuzuq+ACAWABp/c956RTaqf/DBv5aAF3ANTduEyLWXno8wVnAbL54vggEZFfaU6OBmIBE/3KNpHFGLebwa8NsAE3CcxNwwGXPQC0AAAAAAAAAAAAAAAAAH1UAcwA3x4AAAAAAAAAfbgKYAH8+rHVrSKvUcuyCxNm73AGVmYhQcsc9fZhCCjtbBem+IykLzZbQeoLZwEACrHHokd1ss7bTusO7fUL/+8yKE07LWUN+WcBYgh4Xx5Kbgg+4Yv0YQHZB8pE0flpPdargfNqAY4CvUxjwt00FjgF64T2wvl9jkzksijJEXnzZgHg84qtBspaLevB9PtnAd34y6HetWHuRuENAWABpveN6NpTD6eJC/X4ZwF0AOPZFUvuV6jj9QVnAb/5dPpJD6xfyk6RBmIBE/27NnPFNreHwcENbgFbCapLbP8BPWaxAAAAAAAAAAAAAAAAAH1UASEBnR0AAAAAAAAAfcYKYAHx+pjXxSSkUsWzOhNt7ncGKWj+PU4dZfdnCAXshxdP+eCjMDVOQeMLZwEOClLGhkh3s6LdK+sP7PgLpe/SJ/I8SmQQ+WcBbAhaX4pJqgnh34T0YQHUB3hF7vqkPMOrgvNqAZMCB00AwnA0qTfQ6pr1wflWjjniFyYuE3jzZgHi82yt0cklLRjC8ftnAeH45aGftdft4eEYAWABpPfa6QpUuqYXCs/4ZwFzABbWLEkvVgrf9wVnAc35APx2DcBfHk+TBmIBEv3cNo/FFbevwdoNfAFnCbpJ2ft3QHCyAAAAAAAAAAAAAAAAAH1UAWQBWxwAAAAAAAAAfdMKYAHn+n7ZziaLU8q0aRNr7X0G0WnxOsYd0fdtCNzqohfu+T6jOTQ/QdwLZwEbCv7EXUl+tHTfB+sJ6/oLUe90J4A+amMU+WcBdwg5X/FI4QqN3n70YQHPByFGCPzgO7SrgvNqAZcCT02gwQU0PTed6qn0wPlKjkngliOQFHfzZgHk806tm8nuLEfC7vtnAeX4AKJitVDteuIjAWABo/ck6zNUaqaqCKv4ZwFyAG7SB0dNVKDa+QVnAdv5h/2pC81fZ0+RBmQBEv0rN+TFuLYUwvMNgAFzCbpHfvi1Q5WzAAAAAAAAAAAAAAAAAH1UAZEBGhsAAAAAAAAAfeEKYAHc+mLbyihjVNi1mBNg7IQGU2v8NzMeOvhzCK3pvReG+qWiTDMuQdULZwEoCrLDJEqFtUXh5Or76f0LAe8ZJ/s/kGIX+WcBgQgVX1VIEgxB3Xf0YQHJB8ZGHv0dO6mrg/NqAZsClE1CwZwz1TZq6rDzv/lXjnreMCHvFXbzZgHm8zCtZsm3LHfC7PtnAen4G6ImtcrsEuMtAWABovdr7FVUIaZBB4b4ZwFyAOrOp0ROUmzW+wVnAej5Cf/hCdRfpk+QBmQBEv00N+PFt7YdwgsOeQGBCQtFCfWYRiW0AAAAAAAAAAAAAAAAAH1UAaMB2BkAAAAAAAAAfe4KYAHS+kXdtyouVe+2yBNM64oGsWwdNZUeoPh5CHfo2BcV+xSiZzIdQc4LZwE1CnDC3UqOthTjwOrm6AAMtu7AJmFBumEa+WcBiwjsXrZHPQ3923H0YQHEB2dHMP5aOqGrhPNqAZ8C103owDYzbjY56rDyvPl4jsrc4x5JF3bzZgHo8xOtMcmALKbC6ftnAe34NqLttEbsqOM4AWABoPev7XFU3aXbBWP4ZwFyAIzLFEIyUHDS/AVnAfX5hgAdCNRf2U+QBmQBEv05N97Fu7YiwiIObQGPCQ5Cn/EzSYW0AAAAAAAAAAAAAAAAAH1UAZsBlhgAAAAAAAAAffsKYAHI+ibflyzsVRC4+BMx6pEG721XMu8eA/l/CDvn8xed+4yhijEKQccLZwFCCjfBiEuZt+Hkm+rK5wMMb+5pJrVC6WAe+WcBlQjBXhVHYw7B2mr0YQG/BwRIP/+YOZ2rhPNqAaMCF06RwNIyCTYI6qnxuvmsjjfbrxydGHXzZgHq8/Ws+8hILNbC5/tnAfH4UqK1tMTrPeRDAWABn/fw7odUnqV5BED4ZwFzAFLIUj/9TazO/gVnAQL6/QFfBtBfAVCQBmQBEv0+N9nFvrYnwjoObQGeCWI/Re4RTMq1AAAAAAAAAAAAAAAAAH1UAXkBVBcAAAAAAAAAfQgLYAG++gThaS6dVjq5KBQM6ZgGDm+oL0AfYvmECPjlDRge/AqhtjD2QMALZwFOCgfAJ0yluKrmd+qn5gYMLO4UJvhDHWAh+WcBngiUXm9GhQ+M2WT0YQG7B51ISgDZOJ2rhfNqAacCVk49wHEypzXY6Zrwtvnvjr/ZlRrqGXTzZgHs89esxsgRLAbD5PtnAfX4b6J+tELr0uRNAWABnfct8JZUZKUcAx34ZwF1AD3FZjyySyPL/wVnAQ/6bgOnBMZfH1CQBmQBEv1DN9TFwrYswlQObgGsCbU87+rVTlS3AAAAAAAAAAAAAAAAAH1UAT8BEhYAAAAAAAAAfRULYAG0+uDiLjBBV2q6VxTg554GE3ARLYkfvvmKCLDkKBiY/JCg6S/iQLkLZwFaCuC+uEyyuXDoUup85QkM7e3CJSpFVl8l+WcBqAhjXsZFoxBd2F70YQG2BzBJUAEaOKCrhfNqAasCk07rvxEyRjWp6YXvs/lAj2HYkhgwG3TzZgHu87qskcjZKzbD4vtnAfn4i6JKtMHqZ+VXAWABnPdn8aBUL6XDAfz3ZwF3AE3CVjlSSdTHAAZnARz62QT1ArZfM1CQBmQBEf1IN9DFxrYwwnAObgG6Cfw5o+eMUSe5AAAAAAAAAAAAAAAAAH1UAfAA0RQAAAAAAAAAfSILYAGq+rrk5jHZV6K7hhSs5qUG/nCSKswfF/qQCGHjQhgM/R2gJS/NQLILZwFmCsG9PE2/ujPqLepK5A0Msu1zJUxGlV4o+WcBsQgvXhxFvBE211j0YQGxB79JUwJdN6WrhvNqAa8CzU6bv7Mx5zR76Wnur/mdjxrXpxZuHHPzZgHw852sXMihK2fD3/tnAf34qaIWtEDq/OVhAWABm/ec8qRUAKVwANv3ZwF6AIG/JDbgRr/EAQZnASj6PwZKAaJfPlCQBmQBEf1NN8vFybY0wowObwHGCSk3Z+RAVEe7AAAAAAAAAAAAAAAAAH1UAZIAjxMAAAAAAAAAfS8LYAGh+o/mjzNmWOG8tRRw5asG0nEqKAcgbPqVCAziXBh5/a+faC64QKsLZwFyCqq8tU3Ou/LrCeoS4xAMeu0lJV9H2l0r+WcBuwj5XW5E0hIU1lL0YQGsB0tKUQOhNq2rhvNqAbICBk9Ov1cxijRO6UXtqvkCkOrV0xSjHXLzZgHy84CsKMhpK5fD3ftnAQH5x6Lks8DpkeZrAWABmffO86RU1aQh/7r3ZwF9ANS81DJaROPBAgZnATX6nwek/4hfQVCQBmQBEf1SN8bFzbY5wqsObwHRCVU0b+EOV9+9AAAAAAAAAAAAAAAAAH1UASoATRIAAAAAAAAAfTsLYAGY+mLoKzXnWCW+4xQs5LEGkXLZJT0gv/qbCLHgdxji/Uifsi2jQKQLZwF9Cpy7IU7cvK7t5OnS4RMMRe3bJGVIJF0v+WcBxAjBXb5D4hP61Ez0YQGoB9NKTATmNbirh/NqAbYCPU8Dv/0wLzQi6RzspflwkM/UFRPQHnHzZgH082Os88cyK8jD2vtnAQX55qKzs0HpJed1AWABmPf89J5Ur6TY/Zr3ZwGBAE+6bi/HQUG/AwZnAUH6+QgF/mpfO1CQBmQBEf1WN8LF0LY9wssOcAHXCY8x6t4KWgTBAAAAAAAAAAAAAAAAAH1UAUAACxEAAAAAAAAAfUgLYAGP+jHqujZdWXC/EBXh4rgGPXOeI24gDvugCE/fkRhE/uaeBC2NQJ0LZwGICpa6hE7svWbvv+mM4BYME+2TJF1JdFwy+WcBzQiHXQxD7hTo00b0YQGjB1dLRAUtNcerh/NqAbkCc0+6vqUw1TP26OvqoPnlkMbTbBH0H3HzZgH280asvsf5KvnD2PtnAQn5BaODs8Louud+AWABl/cm9pRUjaST/Hv3ZwGFAO239SsoP9m8BAZnAU36Tgps/EhfLFCQBmQBEf1bN77F1LZBwu0OcQHaCc8u6tw1XbTEAAAAAAAAAAAAAAAAAH1UAaYAyg8AAAAAAAAAfVQLYAGG+vzrPDjIWb/APRWO4b4G2HN5IZogWvumCOjdqxii/omeXCx4QJYLZwGTCpi53E77vhnxmuk/3xkM5OxNJEhKyVs1+WcB1ghKXVlC9RXc0kH0YQGeB9hLOAZ0NNerh/NqAb0Cpk92vlAwfjPL6LTpm/lekdDS1w8OIXDzZgH48ymsisfBKirE1vtnAQz5JaNUs0ToT+iIAWABlfdM94RUb6RT+1z3ZwGJAK61bCiAPKq6BQZnAVn6ngva+iFfFlCQBmQBEP1fN7nF17ZFwhEPcAHaCQgsgNuKYOrIAAAAAAAAAAAAAAAAAH1UAQEBiA4AAAAAAAAAfWALYAF9+sTtsTkqWhPCahU04MQGY3RqH8Ego/urCHvcxRj7/jGeuytiQJALZwGeCqK4KE8KwMfydenr3R0Mt+wJJChLI1s5+WcB3ggMXaRB+BbW0Tv0YQGaB1ZMKAe+M+uriPNqAcAC108zvv0vKjOh6HfolfnckerRVg4gIm/zZgH68w2sVseJKlzE0/tnARD5RqMns8Xn5OiRAWABlPdt+HBUVaQZ+j33ZwGOAJGz1yTPObO4BQZnAWT66AxO+fde+U+QBmQBEP1jN7XF2rZJwjYPbwHVCS0putoCZJ7NAAAAAAAAAAAAAAAAAH1UAUwBRg0AAAAAAAAAfWwLYAF0+ojvGjuAWmvDlhXT3soG4HRwHeQg6vuxCAjb3hhP/96dICtNQIkLZwGpCrO3a08ZwXH0UOmQ3CAMjezII/xLg1o8+WcB5wjKXO1A+RfU0Db0YQGWB89MEwgKMwGsiPNqAcMCB1Dyvawv1zJ36DPnj/ldkhPR6AwpI27zZgH88/CrIsdQKo7E0ftnART5aKP6skfneemaAWABkveK+VhUP6Tl+CD3ZwGTAJaxOiEXN/K2BgZnAXD6LQ7I98le1E+QBmQBEP1nN7HF3bZNwl4PawHNCTImr9qXZ87SAAAAAAAAAAAAAAAAAH1UAYIBBAwAAAAAAAAAfXgLYAFs+kjxdzzNWsfEwRVr3dAGUHWKGwQhLfy2CI7Z+Bif/4+djCo4QIILZwGzCsy2o08mwhb2LOkv2yMMZeyJI8ZM6Vk/+WcB8AiIXDJA9hjZzzD0YQGRB0RN+QhZMhisifNqAcYCNlCzvV0vhjJO6OnlifngkkvQiwspJG7zZgH+89Sr7sYYKr/EzvtnARj5iqPPssnmD+qjAWABkfej+j1ULaS09wP3ZwGZALqvlx1aNGe1BgZoAXX6Jw8N96RevU+QBmQBEf1oN7vF3rZEwocPZQHBCQ0jcds1a2zYAAAAAAAAAAAAAAAAAH1UAZ8BwgoAAAAAAAAAfYQLYAFj+gPzyD0QWyXG6xX829YGtHW3GSAhbvy7CA/YEhns/0Sd/SkjQHsLZwG+Cuq10U8yw7X3B+nH2ScMP+xNI4ZNVFlD+WcB+AhEXHY/8Bnjzir0YQGOB69N3wmyMTKsifNqAckCYlB1vQ4vNjIm6Jjkg/lkk5HPPwofJW3zZgEA9LerusbfKfHEzPtnARz5rqOjsknmqOqsAWABkPe6+x1UHqSH9uT2ZwGeAG+uhhlMMuizBgZoAXf6bg/n9pleuU+QBmQBEv1HN9vFxbYlwrIPWgGyCbMfFd3JbmzeAAAAAAAAAAAAAAAAAH1UAaIBgQkAAAAAAAAAfZALYAFb+rv0DT9KW4jHFRaG2twGDXb4FzkhrPzBCIrWKxk0AP2cdCkPQHULZwHIChK19089xE754+hZ2CoMG+wSIzxOw1hG+WcBAAn8W7k+5xrxzSX0YQGKBxpOuwoJMU2sifNqAcwCj1A6vcIu5zH+50Ljffnpk+POBAkNJmzzZgEC9JurhsamKSTFyvtnASD50qN5ssjlQ+u1AWABjvfO/PlTE6Re9cj2ZwGjAF6tcxWEMKayBgZoAXj6lA+59pJetE+RBmQBFP0kN/7FqrYFwt8PSwGfCRocr986cr3kAAAAAAAAAAAAAAAAAH1UAYoBPwgAAAAAAAAAfZwLYAFT+m72RUB9W+3IPhYK2eEGXHZLFlAh6PzGCADVRRl5ALqc8Sj7P24LZwHSCkK0FlBIxeH6vujk1i0M+uvaIulOOFhJ+WcBCQmzW/o92xsFzSD0YQGGB35OhwtpMGisivNqAc8CulAAvXcumjHX5+Xhd/lulEDO2AfyJmzzZgEE9H+rU8ZuKVbFx/tnAST5+KNQskbl3uu9AWABjfff/dJTDKQ59K/2ZwGqAGusihHcLquxBgZoAXr6vA+J9oter0+RBmQBFf0BNyDGkLblwQ0QNgGICVMYSONhdT/rAAAAAAAAAAAAAAAAAH1UAVkB/QYAAAAAAAAAfacLYAFL+hv4cUGmW1TKZhaH1+cGonawFGMhIf3LCG/TXhm6AHqccyjnP2gLZwHbCnezK1BRxm/8muhp1TAM2uukIo1PsldN+WcBEQlpWzo9yxwezBv0YQGCB9tOSAzQL4SsivNqAdIC5FDIvC4uTjGx54LgcPnylKnNuwbPJ2vzZgEG9GSrIMY1KYnFxftnASj5HaQpssTke+zGAWABi/fs/qhTB6QY85f2ZwGxAJKr7A1PLfKwBgZoAXv65A9Y9oReqk+RBmQBF/3fNkLGd7bFwT0QGQFuCXUUwOcSeM3xAAAAAAAAAAAAAAAAAH1UARIBuwUAAAAAAAAAfbILYAFE+sP5kULHW7vLjhb91ewG4XYmE3UhV/3QCNnRdxn4AD6c+yfUP2ELZwHlCrSyOVBYx/X9dujo0zQMu+tvIilQMVdQ+WcBGQkdW3g8tx0+yxf0YQF/BzFP/QxAL5+sivNqAdUCDFGSvOctBTGL5xjfafl2lRvNrQWkKGrzZgEI9Eir7MX7KLzFwvtnASz5Q6QDskLkGO3OAWABivf2/3pTBaT88YP2ZwG4ANOqmgrlK2+wBgZnAX36DxAk9nxepE+RBmQBGP28NmTGXbamwXEQ8gBRCZIQDu00emr4AAAAAAAAAAAAAAAAAH1FAbkAegQAAAAAAAAAfb4LYAE8+mf7p0PfWyTNtRZu1PIGGHesEYUhjP3WCD3QkBkzAQSchyfBP1sLZwHuCvaxPlBcyHb/U+hg0jcMn+s9Ir5QtVZT+WcBIQnRWrU7oR5iyhP0YQF7B4JPpw25Lrqsi/NqAdgCM1FevKEtvTBl56ndY/n4lZbMqwRwKWrzZgEK9CyrucXDKO/FwPtnATD5a6TescLjs+3XAWABiff8AElTBqTk8HD2ZwG/ACqqpweWKhiwBgZnAX76OhDx9XRenk+RBmQBGf2YNofGQ7aFwacQwgAyCbwMJ/Oueyr/AAAAAAAAAAAAAAAAAH3pAFUAOAMAAAAAAAAAfckLYAE0+gX9sUTwW47O3BbY0vcGSHdDEJIhvv3bCJvOqRlrAc6bGCeuP1QLZwH3CkCxPlBhyfIAL+jT0DoMg+sNIkxRPVZX+WcBKAmCWvI6hx+MyRD0YQF4B8xPRA47LtWsi/NqAdoCWFErvF0tdzBA5zTcXPl4lhvMtgM0KmnzZgEM9BGrhsWJKCLGvvtnATT5kqS6sUPjT+7fAWABh/f/ARVTC6TQ72D2ZwHFAJqp/QRvKeKvBgZnAYD6ZhC99W5elk+RBmQBG/1yNqzGJ7ZiweEQhwARCQ4J+vlffDsG9f8KANT/FAL9/5P/+3yjAAAAPwIAAAAAAAAAfdQLYAEt+p/+sUX6W/rPARc80fwGc3fpDp8h7v3gCPTMwhmgAZqbriacP04LZwEAC4+wNlBkymgCDOg/zz4MauveIdJRylVa+WcBMAkyWi86aCC8yAz0YQF1Bw9Q1Q7GLe6si/NqAd0CfFH5uxstMjAc57naVfn2lqfLzgLxKmjzZgEO9PWqU8VQKFbGu/tnATj5uqSYscTi6e7nAWABhvf/At5SEaTA7lL2ZwHLAByprAJlKMavBgZnAYH6khCI9WZej0+RBmQBHP1KNtTGCbY+wR0RRADyCCsF/wBKfDYM1f8sAE3/TAj+/2b+t3yJAAAA5QEAAAAAAAAAfd4LYAEm+jMApkb9W2XRJheazwEHmHedDakhHP7lCEjL2xnTAWmbSCaLP0gLZwEJC+WvKVBly9kD6eelzUEMUeuyIVJSWlVd+WcBOAnhWW05RCHyxwn0YQFzB0xQWw9ZLQatjPNqAd8CoFHHu9gs7i/45jjZT/lzlzvL8AGmK2fzZgEQ9NqqIcUWKIrGuftnATz546R3sUbihe/vAWABhPf8A6RSG6S07Ub2ZwHQALGoqwB+J72vBgZnAYP6vhBS9V5eiE+SBmQBHv0iNvvG7LUbwVER+//XCK8Anwfje8oOtv9LAMv+Uw7+/0P9JXx0AAAAmQEAAAAAAAAAfekLYAEf+sMBkEf5W9DSSxfyzQYHuXdgDLIhSP7qCJXJ8xkDAjqb5iV6P0ELZwERC0CvFVBkzEIFxucFzEQMOuuHIcxS8FRh+WcBPwmQWak4HiItxwb0YQFxB4NQ1A/4LB2tjPNqAeICw1GYu5gsqy/U5rHXSPnsl9XKHgFULGfzZgES9L+q7sTdJ73Gt/tnAUD5DKVXscnhH/D3AWABg/f2BGhSJ6Sr7Dz2ZwHVAFio9f67Jr+vBwZnAYX67BAb9VZegU+SBmQBIP38NSLHz7X4wIQRpP++CG78FA4Ce9YQmP9oAFH+8xMCADX8V3tiAAAAWgEAAAAAAAAAffQLYAEY+k0DcUjuWzzUbxdEzAsH1XcwC7ohcv7vCN7HDBoxAg6biSVqPzsLZwEaC6Gu+09gzaUGo+dfykcMJOteIUBTiVRk+WcBRgk+WeU39SJtxgT0YQFuB7RQPxCgLDKtjPNqAeQC5FFru1osai+x5iXWQfljmHfKVgD7LGbzZgEU9KSqvMSjJ/LGtPtnAUT5NqU5sUvhuvD/AWABgvftBSlSNqSn6zP2ZwHZABGojf0ZJsevBwZnAYb6GxHj9E1eeU+SBmQBIf3UNUnHs7XWwLURQv+oCG/4VBS4eWkSfP+CAN79MhkIADr7V3pTAAAAJQEAAAAAAAAAff4LYAER+tIER0ndW6jVkheQyhAH7XcOCsEhm/70CCHGJBpdAuOaLyVaPzULZwEiCweu2k9azgIIgee0yEsMD+s2Ia5TJlRn+WcBTgnqWCA3yCOxxQL0YQFtB99QnxBRLEWtjPNqAeYCBVI/ux0sKy+O5pLUOvnYmB7KmP+bLWXzZgEW9IqqisRpJybHsvtnAUj5YaUbsc/gVPEHAmABgPfhBuhRR6Sm6i32ZwHcANindfyUJdKvBwZoAYj6SBGu9EVecU+SBmQBI/2sNXHHlrWywOUR1P6VCLT0WRoWeI0TYv+aAHP9Fh4SAFP6MXlGAAAA+QAAAAAAAAAAfQkMYAEK+lIGFUrGWxPXtRfWyBUHAnj3CMchwf75CF7EPBqHArua2SRKPy8LZwEqC3KttE9Sz1oJX+cCx04M++oQIRdUx1Nr+WcBVQmVWFw2mST6xAD0YQFrBwVR9BALLFatjfNqAekCJFIVu+Mr7i5s5vrSM/lJmcrJ4/41LmXzZgEY9G+qWMQwJ1rHsPtnAUz5i6X/sFLg7/EOAmABf/fSB6RRWqSp6Sj2ZwHeAK2npfsxJd6vBwZnAYn6dBF49D1eak+SBmQBJP2CNZnHeLWNwBQSW/6ECD7xHSArdlAUSf+wABH9hSIlAIf593c8AAAA0wAAAAAAAAAAfRMMYAEE+swH2UqoW33Y1xcXxxoHFHjtB8wh5v7+CJbCVBquApWahyQ7PykLZwEyC+KsiU9I0KwKPedLxVEM6OrsIHtUbFNu+WcBXAk/WJc1ZiVHxP7zYQFqByVRPBHQK2WtjfNqAesCQ1Lsuqkrsi5K5l3RLPm4mX3JOP7ILmTzZgEa9FWqJsT2Jo/HrftnAVD5t6XksNffiPIWAmABfffACF5Rb6Sw6CT2ZwHgAJGnFvvxJOavBwZnAYv6oRFC9DReYk+SBmQBJv1YNcTHWrVowEES2f12CA/unSUCdLwUM//CALr8cyZCANv4uXYzAAAAtAAAAAAAAAAAfR0MYAH9+UEJk0uFW+XZ+BdSxR4HI3jvBtAhCv8DCcnAbBrUAnGaOCQsPyMLZwE6C1isWk890fgLG+eOw1QM1urJINpUFVNx+WcBYwnoV9M0MCaYw/3zYQFoB0BReRGeK3GtjfNqAe0CYFLEunArdy4p5rrPJvkkmjPJlP1WL2PzZgEc9Duq9cO9JsPHq/tnAVT546XLsFvfI/MdAmABfPerCRZRh6S65yP2ZwHhAIKnyvrOJOyvBwZnAY360BEK9CteW0+TBmQBKP0tNe/HO7VCwGwSTP1rCCPr1yqqcdwUIf/QAHD88yh2AKj433UsAAAAmgAAAAAAAAAAfScMYAH3+bEKRExdW0zbGRiIwyMHL3j7BdQhLP8ICfe+hBr4Ak6a7SMePx0LZwFBC9KrJk8w0j8N+ubMwVgMxeqnIDVVwVJ0+WcBagmRVw809ibvwvvzYQFnB1ZRqxF1K3ytjfNqAe8CfVKeujorPi4I5hHOH/mMmu/I+fzdL2PzZgEe9CKqxcOEJvbHqftnAVj5EKaysOHevfMlAmABe/eUCsxQoaTH5iL2ZwHhAH+nu/rHJO2vBwZnAY76ARLP8yJeUk+TBmQBKv0BNRrIHLUcwJcSt/xiCHvoyi8rb7oUD//XACr8FyutAJH4GnUlAAAAhAAAAAAAAAAAfTEMYAHw+RsM7EwwW7PcORi4wScHOXgTBdchTP8MCR+9nBoaAy2apCMRPxcLZwFJC1Gr7k4h04EO2OYEwFsMteqHIItVcFJ4+WcBcQk4V0szuidJwvrzYQFmB2pR2BFQK4atjvNqAfECmFJ4ugQrBi7n5WPMGPnymq7IZfxfMGLzZgEg9AiqlMNLJivIp/tnAVz5PqabsGbeWPQsAmABefd7C4BQvaTW5SL2aAHhAH+nu/rIJO2vBwZnAZD6MxKT8xleSE+TBmQBK/3UNEbI/LT0v8ASGfxcCBLmdzSPbGAU//7eAO774izzAJT4bXQgAAAAcgAAAAAAAAAAfTsMYAHq+YENjU39WhjeWRjivywHQXg0BNkha/8RCUK7sxo7Aw6aXyMEPxELZwFQC9Wqsk4P1LwPt+Y2vl4MpupoIN1VI1J7+WcBdwngVocyeyipwfnzYQFmB35RBRIqK5CtjvNqAfMCs1JSus4qzi3G5a/KEflUm3LI2PvbMGHzZgEi9O+pZcMTJl7IpftnAWD5bKaEsOzd8vQ0AmABePdgDDFQ26To5CL2aAHhAH+nuvrHJO2vBwZnAZL6ZBJY8w9ePk+TBmQBLf2kNHXI27TLv+gScvtYCOfj3jjfadQT8f7kALr7Yi5GAa741nMcAAAAYwAAAAAAAAAAfUUMYAHk+eEOJE7GWnvfeRgIvjAHSHhfA9shiP8WCWG5yxpaA/GZHSP3PgsLZwFYC1yqcU771PIQl+ZjvGEMl+pKICxW2FF++WcBfgmGVsQxOCkMwfjzYQFlB5JRMxIEK5qtjvNqAfUCzlItupkqly2n5fbIC/m0mznIUvtSMWHzZgEk9NapNcPaJZPIovtnAWT5m6ZwsHLdjfU7AmABd/dBDeBP+qT/4yL2aAHhAH6nt/rGJO6vBwZnAZT6lRIe8wZeNU+TBmQBL/1zNKfIuLShvw4Tw/pWCPXhAT0hZx8T5f7qAI77pi+nAdz4VXMYAAAAVgAAAAAAAAAAfU4MYAHe+TwQs06LWt3glxgovDQHTHiTAtwhpf8bCXq34hp3A9SZ3SLrPgYLZwFfC+ipLU7m1SQSduaLumQMieouIHZWkVGB+WcBhAksVgAx9ClzwPfzYQFkB6dRYxLdKqStjvNqAfcC6VIKumUqYC2H5TfHBPkQnATI0/rEMWDzZgEm9LypBcOgJcjIoPtnAWj5y6ZcsPncJ/ZCAmABdfcfDo5PG6Ub4yL2aAHhAH6ns/rEJO6vBwZoAZX6xRLj8vxdK0+UBmQBMf1CNNjIlrR3vzQTDPpWCDrg4UBcZEgS2v7uAGr7uDASAhr55HIVAAAASwAAAAAAAAAAfVgMYAHY+ZIRO09LWjzithhCujgHUHjQAd0hwP8gCY61+RqTA7mZoSLfPgALZwFmC3ep5E3Q1lETVuatuGcMfOoTIL5WTFGF+WcBiwnRVT0wrCrfv/bzYQFjB71RlRKzKrCtjvNqAfkCA1PnuTMqKy1o5XPF/fhqnNLHWvoxMl/zZgEo9KSp1cJnJf3InvtnAWz5+qZKsIDcwfZJAmABdPf5DjtPPqU64iL2aAHhAHynr/rCJO6vBwZoAZf69RKq8vNdIU+UBmQBM/0QNAnJdLROv1gTTvlXCLLeg0SVYVQR0f7xAEz7ojGHAmf5gnITAAAAQgAAAAAAAAAAfWEMYAHS+eMSu08HWpvj1BhYuDwHUngWAd4h2v8kCZyzEBuuA6CZZiLUPvoKZwFtCwqpmU2513oUNubKtmoMcOr4HwJXC1GI+WcBkQl2VXkvYitOv/XzYQFiB9RRyhKGKrytj/NqAfsCG1PGuQEq9yxJ5arD9/jAnKLH5/maMl/zZgEq9IuppsItJTHJnPtnAXD5Kqc5sAjcWvdQAmABcvfRD+dOY6Vd4SL2aAHhAHunq/q/JO+vBwZoAZn6JBNx8uldGE+UBmQBNf3eMzvJUbQjv3wTiPhbCFnd50fQXkkQyP70ADT7bDIGA8D5K3IRAAAAOwAAAAAAAAAAfWsMYAHN+S8UM1C/Wffk8RhotkEHU3hkAN4h8v8pCaaxJxvIA4eZLyLJPvUKZwF0C6KoSk2f2J4VF+bhtG0MZOrfH0JXzFCL+WcBlwkbVbcuFSzCvvPzYQFhB+tRABNaKsitj/NqAf0CNFOludEpxCwq5dzB8PgUnXbHefn+Ml7zZgEs9HKpdsL0JGfJmvtnAXT5W6cpsJDb9PdXAmABcfemEJFOiaWD4CL2aAHhAHqnpvq7JO+vBwZoAZv6UxM48t9dDk+UBmQBN/2qM27JL7T3vp4Tu/dfCCzcEUsRXCwPwf73ACL7HTOJAyH63nEPAAAANAAAAAAAAAAAfXQMYAHH+XUVpFBzWVDmDhl0tEUHU3i6/94hCgAuCayvPhvgA3CZ+iG+Pu8KZwF6Cz2o+EyD2b0W+OX0snAMWOrHH4BXkFCO+WcBngm/VPYtxSw5vvLzYQFgBwJSNRMuKtStj/NqAf8CS1OGuaIpkywM5QjA6vhlnUzHEPleM13zZgEu9FqpSMK7JJvJmPtnAXj5jacZsBfbkPhdAmABcPd4ETlOsaWs3yL2aAHhAHmnofq4JO+vCAZnAZz6hRP98dVdBE+UBmQBOf12M6LJC7TMvsAT5/ZlCCbbBE5bWQAOvP74ABb7gjMhBKP6snENAAAALwAAAAAAAAAAfX0MYAHB+bYWDlEkWabnKhl6skgHUngX/94hIQAyCaytVBv4A1qZxyG0PuoKZwGBC9uno0xk2tUX2OUBsXMMTuqwH7tXVlCR+WcBpAljVDQtci20vfHzYQFfBxlSahMBKuGtj/NqAQADYVNnuXQpYyzu5C++4/iznSXHrfi6M13zZgEw9EKpGcKCJNDJlftnAXz5wacLsJ3aLflkAmABbvdHEuFN2qXZ3iL2aAHhAHennfq1JO+vCAZnAZ76uBO/8cpd+U6VBmQBO/1CM9fJ57OhvuETDPZsCEbaxFCxVsoMt/75ABD7wTO8BCz7lXEMAAAAKwAAAAAAAAAAfYYMYAG8+fIXcVHRWProRhl7sEwHUXh7/t4hNgA3CaeraxsOBEWZliGqPuQKZwGHC32nS0xE2+kYuuUJr3YMQ+qaH/NXHlCU+WcBqgkGVHMsHS4yvfDzYQFeBzFSoRPSKe6tj/NqAQIDd1NJuUgpNCzQ5FG83fj+nQDHTvgRNFzzZgEy9Cqp6sFIJAbKk/tnAYH59af+ryPay/lrAmABbfcTE4dNBKYK3iH2aAHhAHanmfqyJPCvCAZnAaD66xOC8b9d7k6VBmQBPf0NMwzKxLN1vgEUKvV0CIfZUVMVVIwLs/75ABD72jNmBbT7h3ELAAAAJwAAAAAAAAAAfY8MYAG3+SkZzlF6WEvqYhl4rlAHT3jm/d0hSwA7CZ6pgRsjBDGZZyGhPt8KZwGOCyKn8Esi3PkZm+UMrXkMOuqFHyhY6U+X+WcBsAmoU7Mrxi6zvO7zYQFcB0pS3BOhKfytkPNqAQQDjVMruRspBiyz5G661vhGnt3G9PdlNFvzZgE09BKpvMEPJDvKkftnAYX5Kqjyr6nZavpxAmABbPfcEy1NMKY+3SH2aAHhAHWnlPqvJPCvCAZoAaL6HRRG8bVd4k6VBmQBP/3XMkLKoLNJviEUQvR9COfYsVWIUUoKrv75ABD76zMjBj78e3EKAAAAJAAAAAAAAAAAfZgMYAGx+VsaJFIhWJnrfRlvrFQHTHhY/dwhXwBACY+nlxs3BB2ZOiGYPtkKZwGUC8qmkkv+3AUbfeUKq3wMMOpxH1tYtk+b+WcBtglKU/MqbC84vO3zYQFbB2NSGBRuKQuukPNqAQUDolMNue4o1iuW5Ia40PiMnrzGnve2NFvzZgE29PqojsHWI3HKj/tnAYn5YKjnrzDZCPt4AmABaveiFNJMXaZ13CH2aAHhAHOnkPqrJPCvCAZoAaT6TxQK8apd106VBmQBQf2hMnjKfLMdvkAUUvOHCGPY5VcNTwUJqf76ABH7DzTvBsf8Y3EJAAAAIQAAAAAAAAAAfaEMYAGs+YcbdFLFV+TsmBliqlgHSXjQ/NwhcgBECXylrRtLBAuZECGPPtQKZwGaC3amMkvZ3QscX+UEqX8MJ+peH4xYhU+e+WcBvAnsUjQqEDDAu+vzYQFaB3xSUxQ9KRqukPNqAQcDuFPxuMIoqCt55Jm2yvjQnp3GTPcDNVrzZgE49OKoYMGcI6fKjftnAY35lajer7fYpft+AmABafdmFXZMi6aw2yH2aAHhAHKni/qnJPGvCAZnAaX6ghTN8J9dzE6WBmQBQ/1qMq7KWLPwvV4UXPKRCPfX8FmjTMEHpP76ABP7NzTHB1f9RnEJAAAAHwAAAAAAAAAAfakMYAGn+a8cvVJmVy3usxlQqFsHRXhO/NshhABJCWWjwxtdBPqY5yCHPs4KZwGgCySm0Eqw3gwdQeX4poIMH+pLH7pYVk+h+WcBwQmOUnYpsDBMu+rzYQFZB5VSjhQKKSiukPNqAQgDzFPWuJgofCtd5Ke0xPgQn3/G/vZNNVnzZgE69MuoMsFiI93Ki/tnAZH5zKjWrz/YQ/yEAmABaPcnFhhMuqbu2iH2aAHhAHCnhvqkJPGvCAZnAaf6thSO8JNdwE6WBmQBRv00MubKNLPEvXwUYPGcCKPX1ltMSn0Gnv77ABT7XDS0CPD9J3EIAAAAHQAAAAAAAAAAfbIMYAGi+dIdAVMFV3PvzRk5pl8HQXjR+9ohlQBNCUih2RtuBOmYvyB/PskKZwGmC9albEqF3wgeI+XnpIUMF+o5H+dYKk+k+WcBxwkwUrooTjHbuunzYQFYB69SzBTWKDiukPNqAQoD4FO7uG4oUCtA5LCyvfhPn2TGtPaTNVnzZgE89LOoBMEoIxTLiPtnAZX5A6nQr8bX4fyKAmABZvfnFrhL6aYu2iH2aAHhAG+ngfqgJPGvCAZnAan66xRP8Ihds06WBmQBSP38MR3LD7OYvZoUXfCoCGLXmF0ISD0Fl/77ABX7gjS7CY/+AnEIAAAAHAAAAAAAAAAAfboMYAGd+fEeP1OhVrbw5hkdpGIHPXha+9ghpgBRCSif7ht/BNmYmiB3PsQKZwGsC4ulBkpZ4AAfBuXSoogMD+ooHxFZ/06n+WcBzQnSUf4n6jFuuufzYQFWB8pSDBWfKEiukPNqAQwD81OguEUoJCsl5LSwt/iLn0nGbfbWNVjzZgE+9Jyo1cDtIkvLhvtnAZn5OqnLr0/Xfv2RAmABZfejF1lLG6dy2SH2aAHiAGynevqaJPKvCAZnAav6HxUR8Hxdpk6WBmQBSv3DMVbL67JqvbYUU++zCDTXOV/XRQEEkP78ABb7qzTdCjX/13AIAAAAGwAAAAAAAAAAfcMMYAGZ+Qogd1M6VvXxABr9oWYHOXjp+tchtQBWCQKdBByPBMqYdiBvPr8KZwGyC0Olnkkq4fMf6eS4oIoMCOoYHzlZ1U6q+WcB0gl0UUQngzIEuubzYQFVB+VSTRVoKFmukPNqAQ0DB1SFuBso+SoJ5LSusfjFnzHGKfYXNlfzZgFA9IWoqMCzIoLLhPtnAZ35c6nHr9fWHP6XAmABZPdcGPpKTae52CD2aAHiAGmncPqSJPKvCAZnAa36VRXQ73BdmU6WBmQBTP2LMY/Lx7I+vdMURO7ACBbXu2C5Q8oCif78ABj72TQYDOD/onAHAAAAGQAAAAAAAAAAfcsMYAGU+R4hqlPRVTHzGRrYn2kHNHh8+tYhxABaCdiaGRyeBLyYVCBoProKZwG3C/2kNUn54eEgzOSZno0MAeoIH2BZrk6t+WcB1wkVUYsmGTOeueTzYQFUB/9SixUzKGmukfNqAQ8DGlRquPInzSru466sq/j8nxnG6fVVNlfzZgFC9G6oe8B6IrjLgvtnAaH5q6nEr2HWuf6dAmABYvcSGZpKgKcE2CD2aAHiAGanZfqKJPOvCAZnAa/6ixWP72Ndi06XBmQBTv1TMcfLo7ISve8ULe3MCAbXIGKwQZkBgv79ABr7IzVVDY0AWnAHAAAAGQAAAAAAAAAAfdMMYAGP+S4i11NnVWr0MRqvnW0HMHgU+tUh0wBeCaqYLhytBK6YMyBhPrUKZwG9C7ukykjG4sshsOR1nJAM+un5HoRZiE6w+WcB3Qm3UNElrjM5uePzYQFTBxdTxxX/J3mukfNqARADLlRRuMonoirS46SqpfgyoAPGrPWQNlbzZgFE9FioTsBAIu7LgPtnAab55anCr+rVVv+iAmABYffGGTpKtKdS1yD2aAHiAGWnYfqHJPOvCAZoAbH6wRVO71ddfk6XBmQBUP0bMQDMf7LmvAsVEezYCAPXa2O5P24Aef7+ABz7XjWpDkwBE3AHAAAAGAAAAAAAAAAAfdsMYAGL+Toj/lP7VKH1ShqBm3AHK3ix+dMh4QBjCXeWQxy7BKGYFCBbPrAKZwHDC3ukX0iQ47Aik+RNmpMM9OnrHqdZZE6z+WcB4glYUBglQjTXuOHzYQFRBzBTBBbLJ4mukfNqARIDQFQ4uKMneCq445Won/hloO7FcfXINlXzZgFG9EKoI8AHIiTMfvtnAar5HqrBr3XV8v+oAmABYPd5GthJ6qeg1iD2aAHiAGOnWvqCJPSvCAZnAbP6+BUM70pdcE6XBmQBUv3jMDnMW7K6vCYV7urlCAvXnmTVPUv/cf7/AB77mTUVEBYCwm8HAAAAFwAAAAAAAAAAfeMMYAGG+UUkH1SOVNj2YhpOmXMHJnhS+dIh7gBnCT+UWBzIBJSY9R9UPqsKZwHICz6k8UdX5JAjd+QgmJUM7undHslZQk62+WcB6An4T18k0zR4uODzYQFQB0lTQhaWJ5qukfNqARMDUVQhuH0nUSqd44GmmfiWoNrFOvX+NlXzZgFI9Cyo97/PIVrMfPtnAa75WarBrwDVjgCuAmABX/csG3RJIKjx1SD2aAHiAGGnVfp9JPSvCAZnAbX6MRbI7jxdYU6XBmQBVf2rMHHMOLKPvEEVxenyCB3XuWUFPC/+Z/4AASD71jWZEesCZW8GAAAAFwAAAAAAAAAAfewMYAGB+VIlO1QdVBL4eRoXl3cHIXj3+NEh+wBrCQOSbRzVBImY2R9OPqYKZwHNCwKkgkcd5WwkXOTvlZgM6OnQHulZIE65+WcB7QmZT6cjYzUcuN7zYQFPB2NTfxZiJ6uukfNqARQDYlQKuFknKyqD42mklPjGoMjFBPUyN1TzZgFK9BWoyr+UIZHMevtnAbL5k6rDr4zUKQG0AmABXffdGw9JV6hC1R/2ZwHiAF+nT/p4JPSvCAZnAbf6bBaB7i1dUk6XBmQBV/1zMKnMFbJkvFwVluj/CDfXwGZGOhz9Xv4CASP7ITYoE8cD+G4GAAAAFgAAAAAAAAAAffQMYAF9+WEmUFSpU1L5kRrclHoHHHig+M8hBwFvCcOPgRzhBH2YvR9JPqEKZwHSC8qjEkfh5UUlQOS5k5sM4+nEHgdaAU68+WcB8gk5T/Ai8DXBt93zYQFOB3tTuRYvJ7uukfNqARYDclTztzUnBSpp40yijvjzoLbF0vRjN1PzZgFM9P+nnL9YIcvMePtnAbb5z6rGrxjUxQG6AmABXPeOHKhIj6iV1B/2ZwHiAF2nSfp0JPWvCAZnAbn6qBY57iBdQU6YBmQBWf06MOLM8rE5vHYVYOcMCVnXs2eaOBD8VP4EASb7jjavFKsEc24GAAAAFgAAAAAAAAAAff0MYAF4+XYnYFQwU5n6qBqdkn0HF3hN+M4hEgFzCX+NlRzsBHKYox9DPpwKZwHXC5OjoEak5homJeR/kZ0M3em4HiRa4k2/+WcB9wnZTjoiezZqt9zzYQFNB5JT9Bb9JsyukfNqARcDglTctxAn3ilP4yqgiPgfoaXFofSSN1PzZgFO9Oenb78bIQXNdvtnAbr5C6vJr6XTYALAAmABW/c/HT9Iyajp0x/2ZwHiAFynRPpwJPWvCAZnAbv64xby7RFdME6YBmQBW/0CMBzN0LEOvJAVJOYZCYHXk2j/Ng37Sv4FASn76DZCFqkF7G0GAAAAFgAAAAAAAAAAfQYNYAF0+ZEoaVSwUur7vxpZkIAHEnj+980hHQF3CTaLqhz3BGiYih8+PpcKZwHdC1+jLkZl5+smCuRAj6AM2OmsHkBaxU3C+WcB/Al5ToQhBTcWt9rzYQFLB6pTLxfJJt2ukvNqARgDk1TGt+wmuCk14wSeg/hJoZXFc/TAN1LzZgFQ9NGnQb/eID/NdPtnAb75SKvOrzDT/QLGAmABWffvHdZHBqk90x/2ZwHiAFqnQPptJPWvCAZnAb36Hxeq7QJdIE6YBmQBXf3IL1XNrbHiu6oV4uQmCa7XY2l1NRL6QP4HASz7SDffF7gGVm0GAAAAFQAAAAAAAAAAfQ8NYAFv+bQpblQpUkf91RoQjoMHDniy98shKAF7CdCKvhwCBV6Ych85PpIKZwHiCy6ju0Uj6Lgn7+P9jKMM1OmhHltaqU3F+WcBAQoZTs8gjTfEttnzYQFKB8NTbBeUJu+ukvNqARoDpFSxt8omkykc49qbffhxoYbFR/TrN1HzZgFS9LqnE7+iIHnNcvtnAcL5hqvVr7zSmgPLAmABWPedHmtHQ6mU0h/2ZwHiAFinO/ppJPavCAZoAcD6Wxdj7fRcDk6YBmQBX/2OL5DNibG3u8MVmuMzCeDXJGr7Mx/5Nv4KATD7yzdwGc8HpWwGAAAAFQAAAAAAAAAAfRgNYQFq+d4qbFSZUa7+6xrEi4YHCXhq98ohMgF/CdCK0hwMBVWYWx80Po4KZwHmC/+iSEXf6IEo1OPQiqUMz+mXHnRaj03H+WcBBgq5TRsgEzh0ttfzYQFJB9tTqBdgJgCvkvNqARsDs1Sdt6gmbikD46uZd/iYoXjFHfQUOFHzZgFU9KSn575lILPNcPtnAcb5xqvdr0fSOQTRAmABV/dKHwBHgans0R/2ZwHiAFanNPpkJPavCAZoAcL6lhcc7eVc/U2YBmQBYv1UL8vNZrGLu90VTOJACRXY1mqSMjX4LP4NATX7djj0GvAI2WsGAAAAFQAAAAAAAAAAfSINYQFl+Q8sZFQBUSEAARvQiokHBHgk98khOwGDCdCK5RwVBUyYRR8vPokKZwHrC9Gi00SY6UUpuuPQiqgMy+mMHoxadU3K+WcBCwpZTWcfmDgnttbzYQFIB/JT4hctJhGvkvNqARwDw1SIt4UmSSnq4neXcvi9oWrF9fM8OFDzZgFW9I6nu74qIOzNbvtnAcv5Bazlr9LR1wTXAmABVff2H5RGwKlG0R/2ZwHjAFWnL/pgJPavCAZoAcT60hfU7NZc7E2ZBmQBZP0ZLwbOQ7Ffu/YV+OBMCU7Ye2s3MVP3Iv4QATr7EzltHDYKCGsGAAAAFQAAAAAAAAAAfSwNYQFg+UYtVVRhUJ4BFxvQiowH/3fi9schRQGHCdCK+RweBUOYMB8qPoQKZwHwC6aiXkRQ6gUqoOPQiqoMx+mDHqNaXU3N+WcBEAr5TLUeGjndtdXzYQFHBwlUHBj7JSKvkvNqAR4D01Ryt2ImJCnR4kCVbPjgoV3Fz/NiOE/zZgFZ9Hinjr7tHybObPtnAc/5Rqzwr13RdgXdAmABVPefICZGAKqj0B/2ZwHjAFOnKvpcJPevCAZoAcb6DRiN7MZc2k2ZBmQBZv3cLkTOH7Eyuw8Wnt9ZCYrYE2zsL3n2GP4TAUD73TnRHYQLGGoGAAAAFQAAAAAAAAAAfTcNYQFb+YUuPlS2TygDLRvQio8H+3ej9sYhTQGLCdCKDR0nBTuYGx8mPoAKZwH1C3yi6UMF68IqhuPQiq0Mw+l6HrlaRU3Q+WcBFQqZTAMemzmUtdPzYQFFByBUVhjIJTSvkvNqAR8D4lRctz8mACm54gOTZ/gColHFq/OGOE/zZgFb9GKnYr6xH2HOavtnAdP5hqz8r+rQFAbiAmABU/dJIbdFQKoB0B72ZwHjAFKnJfpYJPevCAZoAcj6SRhH7LdcyE2ZBmQBaP2eLoPO+rAFuycWPt5lCcfYoWyvLqf1Dv4XAUf71DocH9wMB2kGAAAAFQAAAAAAAAAAfUINYQFV+cwvH1QCT70EQhvQipIH9ndm9sUhVgGPCdCKIB0wBTOYCB8iPnsKZwH5C1Wic0O563srbOPQiq8Mv+lxHs5aL03T+WcBGgo5TFQdGTpNtdLzYQFEBzhUkxiTJUavkvNqASAD8VRGtxsm2yih4sOQYvgjokbFiPOoOE7zZgFd9E2nNr51H5vOaPtnAdf5yKwIsHbQswboAmABUffwIUhFgqphzx72ZwHjAE+nHfpSJPivCQZoAcr6hBj/66dct02ZBmQBa/1hLsLO1rDZukAW2NxyCQbZJG2ALd30BP4cAU/7+DtPIEEO1mcGAAAAFAAAAAAAAAAAfU0NYQFQ+Rkx9VNDTl8GVxvQipUH8ncs9sMhXgGTCdCKMx03BSuY9h4ePncKZwH+Cy+i/UJq7DAsU+PQirIMu+loHuNaGk3W+WcBHgraS6UclToKtdHzYQFDB09UzxhfJVivkvNqASEDAVUyt/kltSiJ4n6OXPhCojvFZ/PKOE3zZgFf9DinCr44H9XOZvtnAdv5C60WsAPQUQfuAmABUPeWIthExarCzh72aAHjAEynFfpLJPmvCQZoAcz6vxi565hcpE2aBmQBbf0iLgHPsbCsulgWbNt+CUXZnW1eLBv0+/0iAVj7SD1nIbMPgWYGAAAAFAAAAAAAAAAAfVgNYQFK+W4ywlN5TQ0IaxvQipgH7Xf19cIhZgGXCdCKRh0/BSSY5B4aPnIKZwECDAuihkIZ7eIsOuPQirQMuOlgHvZaBU3Z+WcBIwp7S/cbEDvJtM/zYQFCB2ZUCRkrJWqvk/NqASMDEFUet9clkShx4jWMV/hgojDFR/PpOE3zZgFh9CKn3738HhDPZPtnAeD5Tq0lsI/P8AfzAmABT/c6I2hECKsmzh72aAHjAEmnDPpFJPqvCQZoAc/6+hhy64hckk2aBmQBb/3jLUHPjbB/unAW+9mKCYbZDm5IK2Dz8v0nAWP7xD5jIjYRB2UGAAAAFAAAAAAAAAAAfWQNYQFF+ckzhFOjTMcJgBvQipsH6XfA9cEhbQGbCdCKWR1GBR2Y0x4XPm4KZwEGDOmhD0LH7ZEtIePQircMtelYHghb8Uzb+WcBKAocS0sbiTuKtM7zYQFBB3xURBn3JH2vk/NqASQDH1UKt7Ylbiha4tCKUvh9oibFKfMHOUzzZgFj9A2ntL2/HkvPYvtnAeT5kq02sBzPjwj5AmABTffcI/dDTKuNzR32aAHjAEanBPo+JPuvCQZoAdH6NRks63hcf02aBmQBcv2kLYLPaLBSuogWg9iWCcfZdm4/Kqzy6v0tAW/7a0BBI8sSZWMGAAAAFAAAAAAAAAAAfXENYgE/+Ss1OVPBS40LlBvQip4H5XeN9cAhdAGfCdCKbB1NBReYwx4TPmkKZwELDMihl0F07j0uCOPQirkMselRHhpb30ze+WcBLAq9SqAa/ztNtMzzYQE/B5NUfhnEJI+vk/NqASUDLVX3tpUlSyhC4tCKTfiZoh3FDPMkOUzzZgFl9PimiL2CHobPYPtnAej51q1HsKnOLQn+AmABTPd8JIZDkKv3zB32aAHjAESn/fk5JPuvCQZoAdP6bxnn6mhcbE2aBmQBdP1kLcPPRLAlup8WBteiCQja125CKQDy4f00AX37PUL/I3YUlmEGAAAAFAAAAAAAAAAAfX4NYgE5+ZQ24lLSSmANqBvQiqAH4Xdd9b8hewGiCdCKfh1UBRGYtB4QPmUKZwEPDKmhHkEg7+cu7+LQirwMrulKHipbzUzh+WcBMQpfSvcZdDwStMvzYQE+B6hUthmTJKGvk/NqASYDOlXktnUlKigr4tCKSPizohTF8PJAOUvzZgFn9OSmXr1GHsHPXvtnAez5G65asDfOzAkDA2ABS/cYJRZD1KtjzB32aAHjAEKn+Pk1JPyvCQZoAdX6qBmj6lhcWk2aBmQBdv0lLQPQILD5ubcWgtWuCUjaMG9QKFrx2f06AYz7OESbJDcWl18GAAAAFAAAAAAAAAAAfYsNYgEz+QQ4fFLVSUAPvBvQiqMH3Xcv9b4hgQGmCdCKkR1aBQuYpR4MPmEKZwETDIqho0DL748v1+LQir4MrOlDHjpbvEzk+WcBNQoBSk8Z5zzas8rzYQE9B75U7hlhJLOvk/NqAScDSFXRtlUlCCgU4tCKQ/jNogvF1vJbOUrzZgFp9M+mM70JHvzPXPtnAfH5Ya5usMTNawoJA2ABSfeyJaZCGazTyx32aAHjAEGn8/kxJPyvCQZoAdf64Blf6khcR02bBmQBef3mLETQ/K/Nuc4W+dO5CYnag29oJ7zw0f1AAZz7XEYPJQ8YZV0GAAAAFAAAAAAAAAAAfZkNYgEt+Xs5BlLKSC0RzxvQiqYH2XcD9b0hhwGqCdCKox1gBQWYlx4JPlwKZwEXDG6hKEB28DUwv+LQisAMqek9Hkpbq0zn+WcBOQqjSagYWD2js8jzYQE8B9NUJxouJMavk/NqASkDVlW9tjQl5Cf+4dCKPvjlogPFvfJ0OUrzZgFr9LumCL3MHTfQWvtnAfX5p66EsFPNCQsOA2ABSPdKJjZCXqxFyx32aAHjAD+n7/kuJPyvCQZnAdn6GhoZ6jdcNE2bBmQBe/2nLITQ2a+hueUWa9LFCcja0W+LJiPwyf1GAa/7pkhZJQAa+loGAAAAFAAAAAAAAAAAfacNYgEm+fk6f1GwRycT4hvQiqkH1nfY9LwhjQGtCdCKtR1mBQCYiR4GPlgKZwEcDFOhrD8g8dkwp+LQisMMpuk2Hlhbm0zp+WcBPgpGSQIYyD1us8fzYQE7B+pUYxr5I9mvk/NqASoDZVWpthIlwCfn4dCKOfj8ovvEpfKMOUnzZgFt9Kem37yQHXLQWPtnAfn57q6asOLMpgsTA2ABR/ffJsZBo6y6yh32aAHjAD6n6vkqJP2vCQZnAdv6VhrS6SZcIE2bBmQBff1oLMTQtq92ufwW1tDQCQfbGHC4JZHvwv1LAcT7E0t1JQkcUVgGAAAAFAAAAAAAAAAAfbUNYwEg+X485lCFRi4V9hvQiqsH0new9LshkwGxCdCKxx1sBfuXfB4EPlQKZwEgDDmhLz/I8Xoxj+LQisUMpOkxHmZbjEzs+WcBQgroSF0XNj48s8bzYQE5BwFVnxrDI+2vk/NqASsDc1WXtvIknSfR4dCKNPgSo/TEjvKjOUjzZgFv9JOmtbxTHa7QVvtnAf35Na+xsHLMQgwYA2ABRvdyJ1dB6Kwyyh32aAHjADyn5fkmJP2vCQZnAd36kBqM6RZcC02bBmQBgP0pLAXRk69LuRMXPc/bCUXbW3DuJAXvuv1QAdv7oU1dJSoeZlUGAAAAFAAAAAAAAAAAfcUNYwEZ+Qk+OVBIRUQXCBzQiq4Hz3eJ9LohmAG1CdCK2R1xBfaXcB4BPk8KZwEkDCChsT5w8hgyeOLQiscMoekrHnRbfkzv+WgBRgqLSLoWoz4Ls8TzYQE4BxZV2hqPIwCwk/NqASwDgVWFttMkfCe74dCKL/goo+3EePK5OUjzZgFx9H+mirwWHerQVftnAQL6fK/KsAPM3gwdA2ABRPcEKOdALa2syR32aAHkADun4fkjJP2vCQZnAd/6yxpG6QRc90ybBmQBgv3qK0bRca8guSkXnc3mCYLbmXAtJH7us/1TAfP7SlALJWQgNFIGAAAAFAAAAAAAAAAAfdUNYwES+Zw/dk/4Q2cZGxzQirAHy3dk9LkhnQG4CdCK6x12BfGXZB7+PUsKZwEoDAqhND4W87UyYOLQisoMn+klHoBbcEzx+WcBSgovSBgWDT/bssPzYQE3ByxVFRtaIxSwk/NqAS0DjlV0trQkXCel4dCKKvg8o+bEY/LOOUfzZgFz9GumYbzZHCbRU/tnAQb6w6/ksJbLdw0iA2ABQ/eTKHhAc60oyRz2aAHkADmn3PkfJP6vCQZnAeL6Bxv/6PNb4UycBmQBhP2rK4bRT6/2uEAX+MvwCb7b0nB1I/3trP1cAQ/8Q1NkJMsieU4GAAAAFAAAAAAAAAAAfeUNYwEM+TdBmU6TQpobLRzQirMHyHdB9LghogG8CdCK/B17BeyXWR78PUcKZwEsDPSgtj27804zSeLQiswMnekgHo1bY0z0+WcBTgrSR3cVdj+ussHzYQE2B0JVUBslIyiwlPNqAS8Dm1VitpYkOyeP4dCKJfhQo+DET/LjOUfzZgF19FimOLycHGHRUftnAQr6CbD/sCrLDw4nA2ABQvchKQhAua2myBz2aAHkADin1/kcJP6vCQZoAeT6Qhu56OJbzEycBmQBh/1sK8bRLa/MuFYXTcr7CfnbCHHFIoLtpP1gAR/8QlSuJHIkf0wGAAAAFAAAAAAAAAAAffYNZAEF+dtCoU0ZQdsdQBzQirUHxXcf9LchpwG/CdCKDh5/BeiXTh76PUMKZwEwDN+gOD1d9OQzMuLQis4Mm+kbHphbVkz3+WcBUgp3R9gU3j+CssDzYQE1B1dViBvyIjuwlPNqATADp1VQtnckGid64dCKIfhjo9rEPPL2OUbzZgF39ESmDrxfHJ7RT/tnAQ76ULAascDKpQ4sA2ABQfetKZg/AK4lyBz2aAHkADen0/kYJP+vCQZnAeb6fRtz6NFbtkycBmQBif0uKwbSC6+juGwXncgFCjLcOnEdIgztm/1dAR38EFMwJjAltkwGAAAAFAAAAAAAAAAAfQgOZAH++IREi0yJPyogUhzQirgHwnf/87YhqwHDCdCKHx6EBeSXRB73PT8KZwE0DMygujz+9HY0HOLQitAMmekXHqNbSkz5+WgBVgobRzoUREBZsr/zYQEzB2tVwBvAIk+wlPNqATEDtFU+tlgk+iZl4dCKHPh1o9TEKvIJOkXzZgF69DGm5bshHNvRTftoARL6lrA3sVfKOQ8xA2ABP/c3Kik/Rq6oxxz2aAHkADWnzvkVJP+vCQZoAej6uBss6L9boEycBmQBi/3wKkXS6q56uIIX6MYPCmrcaHF9IZvskf1cARr8PlJzJwsmiUwGAAAAFAAAAAAAAAAAfRsOZQH3+DRGVkviPYYiZBzQiroHv3fg87UhsAHGCdCKMB6IBeCXOh71PTsKZwE3DLqgPTyc9QY1BeLQitMMl+kSHq5bP0z8+WcBWgq/Rp0TqEAwsr3zYQEyB39V+BuNImKwlPNqATIDwFUttjok2iZQ4dCKF/iGo8/EGPIaOkXzZgF89B6mvLvkGxfSTPtoARb63LBTse/Jyw82A2ABPvfBKrg+ja4rxxz2aAHkADSnyvkRJP+vCQZoAer68xvm561bi0ycBmQBjv2wKobSya5QuJgXLcUZCqHck3HjIC7sif1bARr8vlF9KP8mDEwGAAAAFAAAAAAAAAAAfS8OZQHw+OtH/UkgPO0kdRzQir0HvHfD87QhtAHKCdCKQR6MBdyXMB7zPTYKZwE7DKqgwTs59pI17+HQitUMlekOHrhbNEz++WcBXgpkRgETC0EJsrzzYQExB5RVMhxZInawlPNqATMDzVUcthwkuSY74dCKE/iWo8rECPIrOkTzZgF+9Aumk7umG1XSSvtnARr6I7FxsYnJXBA7A2ABPfdJK0g+1q6wxhz2aAHkADKnxfkNJACwCQZoAez6LByh55tbdUydBmQBkP1wKsnSp64muK0XbcMjCtbcu3FRIMbrgP1cAR38iVFTKREoQksGAAAAFAAAAAAAAAAAfUMOZgHo+KlJfEhDOmInhxzQir8HuXem87QhuAHNCdCKUh6QBdmXJx7xPTIKZwE/DJqgRDvT9hw22eHQitcMlOkJHsJbKUwB+mcBYgoKRmYSbUHlsbvzYQEwB6pVbRwkIouwlPNqATQD2VUMtv8jmiYm4dCKDvimo8XE+PE7OkPzZgGA9PelartoG5LSSPtnAR76arGPsSTJ7RA/A2ABPPfOK9g9Hq83xhz2aAHkADGnwfkKJACwCQZoAe/6Zxxc54lbX0ydBmQBkv0vKgvTha79t8MXp8EtCgnd4XHFH2PreP1eASL8nFH6KUMpKkoGAAAAFAAAAAAAAAAAfVkOZgHh+G9LzkZHOOIpmBzQisIHt3eL87MhuwHRCdCKYx6UBdWXHx7vPS4KZwFCDIygyDps96I2w+HQitkMkukFHstbH0wE+mcBZgquRcsRzkHAsbnzYQEvB79VphzwIaCwlPNqATUD5VX9teQjfSYR4dCKCvi1o8DE6fFLOkPzZgGC9OWlQrsrG8/SR/tnASL6sbGusb/IfhFEA2ABO/dTLGg9Zq+/xRz2aAHkAC+nvPkGJACwCQZoAfH6oBwY53hbSUydBmQBlf3uKU7TZK7Ut9gX3L83CjzdBHI/HwTrcP1hASn8xFGOKn8q9kgGAAAAFAAAAAAAAAAAfXAOZwHa+D1N7kQoNnAsqRzQisQHtHdy87IhvwHUCdCKdB6XBdKXFh7tPSsKZwFGDH+gTToC+CY3reHQitsMkOkCHtRbFkwG+mcBagpTRTARLkKesbjzYQEtB9NV3xy8IbWwlPNqATYD8FXutckjYSb94NCKBfjEo7vE2vFaOkLzZgGE9NKlGbvsGg3TRftnASb6+bHQsVnIDhJJA2ABOffWLPc8sK9JxRv2aAHkAC2ntfkBJAGwCQZoAfP62RzU5mZbMkydBmQBl/2uKZDTQ66rt+0XDL5ACmzdJHLAHqnqZ/1hASr8UlF9K2grXkgGAAAAFAAAAAAAAAAAfYgOZwHT+BZP1ELnMwUvuhzQisYHsndZ87EhwgHXCdCKhB6aBc+XDx7sPScKZwFJDHOg0zmW+KY3mOHQit0Mj+n+HdxbDEwJ+mcBbgr3RJUQjUJ8sbfzYQEsB+dVGR2IIcmwlPNqATcD+lXgtbAjRibp4NCKAfjRo7fEzfFoOkLzZgGG9MCl8bquGkvTQ/tnASr6QLLxsfbHnRJNA2ABOPdZLYc8+a/VxBv2aAHkACqnrPn6IwKwCAZoAfX6Ex2Q5lRbG0ydBmQBmf1uKdLTIq6DtwIYN7xJCpzdQ3JGHlHqX/1hASv82VBrLEssykcGAAAAFAAAAAAAAAAAfaEOaAHL+PhQdUCHMZwxyxzQiskHr3dB87EhxgHbCdCKlR6eBcyXBx7qPSMKZwFNDGigWDko+SQ4g+HQit8Mjen7HeVbA0wL+mcBcgqbRPsP7UJcsbXzYQErB/xVVB1SId+wlPNqATgDBFbStZgjLCbV4NCK/Pffo7PEv/F1OkHzZgGI9K6lybpxGojTQvtnAS76iLIUspLHKxNSA2ABN/fZLRY8QrBjxBv2aAHkACenofnxIwKwCAZoAff6Sx1M5kFbBUydBmQBnP0vKRTUAq5btxcYXbpTCsrdX3LSHf7pV/1hASv8X1BULSgtOEcGAAAAFAAAAAAAAAAAfb0OaQHF+O1SyD0DLyo03BzQissHrXcr87AhyQHeCdCKpR6hBcmXAB7oPR8KZwFQDF6g3ji5+Z84beHQiuIMjOn3Hexb+0sO+mcBdgo+RGAPS0M9sbTzYQEqBxJWkR0aIfawlfNqATkDDVbFtYEjFCbB4NCK+Pfro6/Es/GCOkDzZgGK9JylobozGsbTQPtnATL6z7I3sjDHtxNXA2ABNvdYLqY7i7Dzwxv2aAHlACOnk/nnIwOwCAZoAfn6hB0J5i9b7kueBmQBnv3vKFXU4q00tysYfbhcCvbdenJiHa7pT/1hASv85E83LgAupUYGAAAAFAAAAAAAAAAAfdoOawG/+PdU0DpWLJo27BzQis0Hq3cV87AhzAHhCdCKtR6kBcaX+R3nPRsKZwFTDFWgZThI+hg5WeHQiuQMi+n0HfRb80sR+mcBeQriQ8UOqEMgsbLzYQEoByhWzR3iIA2xlfNqATkDFla5tWoj+yWu4NCK9Pf3o6zEp/GPOkDzZgGM9Iqlerr1GQTUP/toATb6FrNbstDGQhRbA2ABNPfVLjY71LCFwxr2aAHlAB6nhPnbIwWwCAZoAfv6vh3F5Rxb1kueBmQBoP2vKJfUw60Mt0AYmLZkCiHek3L4HGLpR/1hASz8ak8TL9IuEkYGAAAAFAAAAAAAAAAAffgObAG7+BxXjTeIKc04/BzQis8HqXcB868hzwHkCdCKxR6mBcSX8h3lPRgKZwFXDE2g7DfW+o45ROHQiuYMienxHftb60sT+mcBfQqFQysOBUQDsbHzYQEnBz1WCh6qICSxlfNqAToDIFartVIj4iWa4NCK7/cDpKjEm/GaOj/zZgGO9HilU7q3GULUPftoATr6XbN/snLGyhRgA2ABM/dQL8Y6HbEZwxr2aAHlABincvnNIwawCAZoAf369h2C5Qpbv0ueBmQBo/1vKNnUpK3ltlQYr7RtCkveqnKTHBnpP/1hASz88E7qL58vgEUGAAAAFAAAAAAAAAAAfRcPbgG5+GFZCTSjJp06DB3QitIHp3ft8q4h0QHoCdCK1R6pBcGX7B3kPRQKZwFaDEWgczdi+wI6L+HQiugMiOnuHQJc5EsW+mcBgQooQ5ENYUTpsK/zYQEmB1FWRR50IDuxlfNqATsDKVaetTojyCWH4NCK6/cOpKXEkPGmOj7zZgGQ9GalLLp4GYHUO/tnAT76pLOjshXGURVkA2ABMvfKL1c6Z7Guwhn2aAHlABana/nHIwewCAZoAf/6Lh4/5fdaqEueBmQBpf0sKB3Vg628tmgYwLJ2CnPewHIyHNPoOP1hAS38dk67MGYw7kQGAAAAFAAAAAAAAAAAfTYPcQG6+MtbTDDDI+U7HB3QitQHpXfa8q4h1AHrCdCK5B6sBb+X5h3jPRAKZwFdDD+g+jbt+3U6G+HQiuoMh+nrHQhc3UsY+mcBhQrKQvcMvUTPsK7zYQElB2VWgR49IFGxlfNqATwDM1aRtSIjriV04NCK5/cZpKHEhvGwOj7zZgGT9FWlBbo6GcDUOvtoAUH66rPIsrnF1RVoA2ABMfdDMOc5sbFFwhn2aAHlABWnZ/nEIwewCAZnAQH7aB775ORakEueBmQBp/3qJ2LVY62UtnwYzLB+Cpre1HLVG5DoMP1hAS38/U2GMSoxXUQGAAAAFAAAAAAAAAAAfVYPcwG/+FteXSzmIJg8LB3QitYHo3fI8q0h1gHuCdCK9B6uBbyX4B3hPQ0KZwFgDDqggjZ3/OU6B+HQiuwMhunpHQ5c1ksb+mcBiApsQl0MGEW2sK3zYQEjB3pWvR4GIGmxlfNqAT0DPVaEtQojlCVh4NCK4/cjpJ7EfPG7Oj3zZgGV9ESl3rn7GP/UOPtnAUX6MLTusl7FWRZtA2ABMPe6MHg5/LHcwRn2aAHlABOnYfnAIwewCAZnAQT7pB6z5NBadkufBmQBqv2nJ6fVQ61stpAY1K6HCr/e53J9G1DoKf1hAS78g01NMugxy0MGAAAAFAAAAAAAAAAAfXYPdgHH+AxhSSgBHrI8PB3QitgHoXe38q0h2QHxCdCKAx+wBbqX2x3gPQkKZwFjDDWgCzb//FM78+DQiu4MhenmHRRcz0se+mcBjAoNQsILcUWesKvzYQEiB49W+R7OH4GxlfNqAT4DR1Z4tfMifCVO4NCK3/ctpJvEcvHFOj3zZgGX9DOlt7m8GD7VN/tnAUn6dbQUswTF2xZxA2ABLvcxMQg5RrJ1wRn2aAHlABCnWfm5IwiwCAZnAQb74B5s5LtaXEufBmQBrP1kJ+3VIq1EtqQY16yPCuPe+XIoGxPoIv1hAS78Ck0OM6MyOkMGAAAAFAAAAAAAAAAAfZcPeAHS+NhjGSQNGy08Sx3QitoHn3en8qwh2wH0CdCKEx+zBbiX1R3fPQUKZwFmDDGglDWE/b473+DQivAMhOnkHRpcyUsg+mcBkAqvQSkLy0WIsKrzYQEhB6RWNR+WH5mxlfNqAT8DUFZstd0iZCU74NCK2/c2pJnEafHOOjzzZgGZ9CGlj7l7GIDVNvtnAUz6u7Q7s6vEXRd2A2ABLfemMZg4krIQwRn2aAHlAA2nTvmwIwmwCAZnAQj7HB8l5KdaQkufBmQBr/0hJzLWA60dtrcY1KqXCgbfCnPYGtjnG/1hAS/8kUzLM1kzqUIGAAAAFAAAAAAAAAAAfbgPeAHg+LRm2x8DGAs7Wx3QitwHnneX8qwh3QH3CdCKIh+1BbaX0B3ePQIKZwFpDC+gHjUJ/ig8y+DQivIMg+nhHR9cw0sj+mcBlApQQY8KI0ZzsKjzYQEgB7hWcx9dH7GxlfNqAT8DWVZhtcgiTCUp4NCK1/c/pJbEYPHXOjvzZgGb9A+lZ7k4GMPVNPtnAVD6ArVis1PE3hd6A2ABLPcbMig43bKswBj2aAHmAAmnP/mlIwqwCAZnAQr7WR/d45JaJ0ufBmQBsf3eJnjW46z2tcsYzaifCijfGXOLGqDnFP1hAS/8GUyDNAo0GEIGAAAAFAAAAAAAAAAAfdkPdQHx+IdpoBvkFFo5ah3Qit8HnHeI8qsh3wH6CdCKMR+3BbSXyx3dPf4JZwFsDCygpjSO/pA8t+DQivMMgunfHSRcvksl+mcBlwryQPYJe0ZgsKfzYQEeB81Wsx8hH8uxlfNqAUADYlZUtbEiMyUX4NCK0/dHpJPEWPHgOjvzZgGd9P2kP7n2FwbWM/tnAVT6R7WLs/rDXhh+A2ABK/eOMrg3KLNJwBj2ZwHmAAOnLvmXIwuwCAZnAQ37lx+T43xaDEufBmQBs/2bJr3WxKzPtd4YwaanCkjfKHNBGmvnDf1hATD8oUs2Nbg0iUEGAAAAFAAAAAAAAAAAffwPbgEF+UhsaxeyESA3eR3QiuEHm3d58qsh4QH9CdCKQB+5BbKXxx3cPfsJZwFvDCugLzQT//g8pODQivUMgendHSlcuEso+mcBmwqTQF8J0kZNsKXzYQEdB+NW8h/mHuWxlfNqAUEDbFZHtZkiGiUF4NCKz/dQpJHEUPHoOjrzZgGg9OykF7mzF0rWMftoAVf6jbW0s6TD3BiCA2ABKvcBM0g3dLPnvxf2ZwHmAP2mGfmHIw2wCAZnAQ/71h9J42Za70qfBmQBtv1YJgLXpayptfEYsaSvCmffNnP7GTjnBv1hATD8KkvkNWE1+UAGAAAAFAAAAAAAAAAAfSIQYgEb+eluPxN2DmI0iB3QiuMHmXds8qsh4wEACtCKTx+7BbGXwh3bPfcJZwFyDCqgtzOW/149keDQivcMgOnbHS5cs0sr+mcBnwo1QMcIKEc8sKTzYQEbB/lWMyCqHgCylfNqAUIDdVY6tX8i/yTz39CKy/dXpI/ESPHwOjnzZgGi9Nuk7rhuF5DWMPtoAVv607Xds07DWRmHA2ABKfdyM9c2wLOHvxf2ZwHmAPamAfl0Iw+wCAZnARH7FSD+4lBa0kqgBmQBuP0VJkjXhqyDtQQZnKK2CoXfQ3O3GQfnAP1hATH8tEqNNgY2a0AGAAAAFAAAAAAAAAAAfUoQUAE1+V9xIw82Cyoxlh3QiuUHmHdf8qoh5QEDCtCKXR+8Ba+Xvh3aPfQJZwF1DCqgPzMZAMI9fuDQivkMgOnZHTJcrkst+mcBogrWPzAIfEcrsKLzYQEaBw5XcyBtHhqylfNqAUMDgFYrtWQi4iTh39CKx/dfpIzEQfH4OjnzZgGk9MikxbgpF9fWL/tnAV/6GbYHtPnC1hmLA2ABJ/fjM2Y2DLQovxb2ZwHnAO2m5vhgIxGwCAZnART7ViCy4jlatEqgBmQBuv3TJY3XaKxetRcZgqC+CqLfT3N3Gdjm+fxhATH8P0oxN6c23z8GAAAAFAAAAAAAAAAAfXUQNgFS+ZpzHQv7B4otpR3QiucHlndS8qoh5wEGCtCKbB++Ba2Xuh3ZPfAJZwF4DCqgxjKcACU+a+DQivsMf+nXHTdcqksw+mcBpgp3P5oH0UcdsKHzYQEZByJXsSAzHjSylfNqAUQDilYctUgixCTP39CKw/dmpIrEOvH/OjjzZgGn9LeknLjjFh7XLftnAWL6YbYxtKTCVBqPA2ABJvdTNPU1WrTJvhX2aAHnAOSmy/hKIxSwCAZnARb7mSBi4iBalkqgBmQBvf2SJdDXS6w6tSoZY57FCr7fWnM6Gavm8/xhATL8y0nRN0M3Uz8GAAAAFAAAAAAAAAAAfaMQEgFy+Y11PwfJBJ0psx3QiukHlXdG8qkh6QEJCtCKeh/ABayXth3YPe0JZwF7DCugTjIeAYc+WODQiv0MfunVHTtcpUsy+mcBqQoZPwQHJEgQsJ/zYQEXBzZX7SD6HU6ylvNqAUUDllYMtSoipCS+39CKv/dtpIjEM/EGOzfzZgGp9KWkdLidFmXXLPtnAWb6qLZetE7C0hqTA2ABJffDNIM1p7RsvhX2aAHoANymsPg1IxewCAZnARn73CAU4ghadkqgBmQBv/1SJRPYLqwWtTwZQJzNCtjfZXP/GIDm7fxhATL8WElsONs3yT4GAAAAFAAAAAAAAAAAfdIQ4gCT+St3pwOnAYclwh3QiusHlHc68qkh6gEMCtCKiB/BBaqXsx3XPekJZwF+DC2g1DGfAec+RuDQiv8MfenUHT9coUs1+mcBrQq8PnAGdUgDsJ7zYQEWB0lXKiHBHWeylvNqAUYDo1b9tA0igySt39CKu/dzpIbELfEMOzfzZgGr9JSkTLhYFqzXKvtnAWn677aLtPnBThuYA2ABJPcyNRE19bQPvhT2aAHoANOmlPggIxqwCAZnARv7HiHG4fBZVkqgBmQBwf0TJVTYEqzztE4ZGJrUCvLfb3PHGFfm5/xhATP85kgEOXA4QD4GAAAAFAAAAAAAAAAAfQARpAC1+XJ4bACU/mYh0B3Qiu0Hk3cw8qkh7AEPCtCKlx/DBamXrx3WPeYJZwGBDDCgXDEgAkc/NODQigANfenSHUJcnUs3+mcBsApePt0Fxkj4r5zzYQEVB11XZyGHHYGylvNqAUcDr1bttO4hYiSb39CKuPd6pIXEJvETOzbzZgGt9IOkJLgTFvLXKftnAW36N7e4tKbByhucA2ABI/egNZ40RLW0vRP2aAHoAMqmePgKIxywCAZnAR77YSF34ddZNkqgBmQBw/3WJJTY96vStGEZ7JfbCgvgeXOSGDDm4fxhATP8c0iZOQQ5tT0GAAAAFAAAAAAAAAAAfS4RWQDY+Wx5jf2V+0Md3h3Qiu8HkXcl8qgh7QESCtCKpR/EBaiXrB3WPeIJZwGEDDOg4jChAqU/IeDQigINfOnQHUZcmUs6+mcBtAoBPkwFFUnur5vzYQETB3FXpSFMHZyylvNqAUgDu1bdtM8hQCSK39CKtPeApIPEIfEZOzXzZgGw9HOk/bfNFTrYKPtoAXH6frfmtFLBRBygA2ABIvcMNi00krVavRL2aAHpAMGmWvjyIh+wCAZoASD7oiEq4b9ZFUqhBmQBxv2YJNTY3KuwtHMZvJXiCiPggnNeGArm2/xhATT8AEgsOpQ5LD0GAAAAFAAAAAAAAAAAfVoRAQD6+R96BPuu+CcZ7B3QivEHkHcb8qgh7wEUCtCKsx/GBaaXqB3VPd8JZwGHDDegaTAgAwFAD+DQigQNfOnPHUpclUs9+mcBtwqkPbsEY0nlr5nzYQESB4RX4iESHbiylvNqAUoDx1bMtK8hHyR539CKsPeFpIHEG/EeOzXzZgGy9GKk1reJFYDYJvtnAXT6xbcUtQHBvRykA2ABIPd4Nrsz4bUBvRH2aAHpALemOvjZIiKwBwZnASP75CHd4KZZ9UmhBmQByP1aJBXZwauOtIUZh5PpCjnginMuGOfl1fxhATT8jUe8OiI6ojwGAAAAFAAAAAAAAAAAfYURnP8c+pR6yfjh9RgV+h3QivIHj3cR8qgh8AEXCtCKwR/HBaWXpR3UPdsJZwGJDDug8C+fA1xA/t/QigYNe+nNHU1ckUs/+mcBuwpIPSwEsUndr5jzYQERB5hXISLWHNSylvNqAUsD0la8tJEh/iNp39CKrPeLpIDEFvEkOzTzZgG09FOkr7dEFcfYJftoAXj6C7hCtbDANB2oA2ABH/fiNkkzL7aqvBH2aAHqAK2mF/i9IiawBwZoASX7JSKQ4I1Z1UmhBmQByv0dJFTZp6tutJYZTZHwCk/gknP/F8Tlz/xhATX8G0dIO686GDwGAAAAFAAAAAAAAAAAfbARLP89+tJ62PYy8xsRBx7QivQHjncI8qch8QEaCtCKzh/IBaSXoh3UPdgJZwGMDECgeC8cBLVA7N/QiggNeunMHVBcjktB+mcBvgrsPJ4D/EnWr5bzYQEPB61XYyKXHPCylvNqAUwD3VartHIh3iNY39CKqfeQpH7EEfEpOzTzZgG39EOkibf/FA7ZJPtnAXv6UrhxtWHAqh2sA2ABHvdLN9gyfbZVvBD2ZwHqAKKm8fegIimwBwZoASf7ZiJE4HVZtUmhBmQBzP3hI5LZjqtOtKgZD4/3CmTgmnPSF6TlyfxhATX8qEbTOzc7jzsGAAAAFAAAAAAAAAAAfdgRsP5d+t56KfWg8DQNFR7QivYHjXf/8ach8gEdCtCK3B/JBaOXoB3TPdUJZwGPDEagAS+XBAtB2t/QigkNeunLHVNciktE+mcBwQqRPBADR0rQr5TzYQEOB8FXpSJYHA2zlvNqAU0D6VaatFIhuyNI39CKpfeVpH3EDPEuOzPzZgG59DOkY7e6FFTZI/tnAX/6mbigtRHAIR6wA2ABHfezN2YyzLYBvA72ZwHrAJamyfeAIiywBwZnASr7piL431tZlEmhBmQBzv2mI9DZdasvtLkZzYz9CnngoXOoF4TlxPxhATb8N0ZYPL07CDsGAAAAFAAAAAAAAAAAfQASKf57+sF6ufMu7mcJIh7QivgHjHf38ach9AEfCtCK6R/KBaKXnR3SPdEJZwGSDEygii4RBWBByd/QigsNeenKHVZch0tG+mcBxQo2PIUCkUrLr5PzYQENB9VX5iIZHCuzlvNqAU4D9laJtDAhlyM439CKoveapHvEB/EzOzLzZgG79CSkPrd2FJvZIftnAYL64LjPtcO/lR60A2ABHPcaOPUxG7etuw32ZwHrAImmn/dfIjGwBwZoASz75iKt30NZc0mhBmQB0P1qIw7aXKsQtMsZ0IoEC4zgqHN/F2blvvxhATb8yEXaPD88gjoGAAAAFAAAAAAAAAAAfSYSl/2Z+n56f/Lb67YFLx7QivoHi3fv8ach9QEiCtCK9x/MBaGXmh3SPc4JZwGUDFOgFS6JBbNBuN/Qig0NeenIHVlchEtJ+mcByArbO/sB2UrHr5HzYQELB+lXJyPbG0izlvNqAU8DAld5tBAhdCMn39CKnveepHrEA/E4OzLzZgG+9BSkGbcyFOHZIPtnAYb6KLn/tXW/Ch+4A2ABG/eBOIMxardauwz2aAHsAHymdvc/IjawBwZnAS/7JiNi3ypZUkmhBmQB0v0uI03aQ6vws9wZ0IoKC5/grnNYF0rlufxhATf8WUVZPb88/TkGAAAAFAAAAAAAAAAAfUsS+/y1+ht6efGn6SICPB7QivwHi3fn8aYh9gElCtCKBCDNBaCXmB3RPcsJZwGXDFmgoC0ABgRCp9/Qig4NeOnHHVtcgUtL+mcBywqCO3IBIUvEr5DzYQEKB/xXZyOdG2azlvNqAVADDldptPEgUiMX39CKm/ejpHnE/vA8OzHzZgHA9Aak9LbuEyjaH/tnAYn6brkwtie/fh+8A2ABGffmOBIxubcJuwv2aAHsAHCmTvcfIjqwBwZnATH7ZiMX3xBZMUmiBmQB1P3xIozaKqvRs+0Z0IoRC7DgtHMzFy7ls/xhATf860TVPTs9eDkGAAAAFAAAAAAAAAAAfW8SVfzQ+p15oPCS567+SR7Qiv0Hinfg8aYh9wEnCtCKESDOBZ+XlR3RPccJZwGZDGGgLC12BlRClt/QihANeOnGHV5cfktO+mcBzgopO+sAZ0vCr47zYQEIBxBYpyNfG4SzlvNqAVIDGVdatNMgMiMI39CKl/enpHfE+vBAOzDzZgHC9Pej0LapE27aHvtnAY36tblittq+8R/AA2ABGPdKOaEwCLi6ugr2aAHtAGSmJPf/IT+wBwZoATP7pSPO3vhYD0miBmQB1/21IsvaEauys/4Z0IoXC8LgunMPFxTlrvxhATj8fkROPrY99TgGAAAAFAAAAAAAAAAAfZISpvvp+gh58e+c5Vr7Vh7Qiv8HiXfZ8aYh+AEqCtCKHiDPBZ6Xkx3QPcQJZwGcDGmguCzrBqJChd/QihINeOnFHWBcfEtQ+mgB0QrROmUArEvBr43zYQEHByNY5yMhG6Kzl/NqAVMDJVdLtLUgEiP43tCKlPerpHbE9vBEOzDzZgHE9OijrLZlE7XaHPtnAZD6/bmUto2+YyDEA2ABF/esOTIwV7hsugn2aAHtAFem+fbdIUSwBwZoATb75COE3t5Y7UiiBmQB2f14Igrb+KqTsw8a0IodC9Lgv3PtFvvkqfxhATj8EUTEPi4+cjgGAAAAFAAAAAAAAAAAfbMS7foB+2B4Zu/D4yf4Yx7QigEIiHfS8aYh+QEtCtCKKyDPBZ2XkR3QPcEJZwGeDHGgRCxfB+9CdN/QihMNd+nEHWJceUtS+mcB1Ap5OuD/8EvBr4vzYQEFBzZYJyTjGsCzl/NqAVQDMFc8tJYg8SLo3tCKkPevpHXE8/BIOy/zZgHH9Nqjh7YgE/3aG/tnAZT6Q7rHtkG+1CDIA2ABFvcNOsIvpbgfugj2ZwHuAEqmzPa5IUiwBwZoATj7IyQ63sVYy0iiBmQB2/08Ikrb4Kp1sx8a0IokC+LgxHPNFuPkpPxhATn8pkM3P6M+8TcGAAAAFAAAAAAAAAAAfdQSK/oY+6h3/O4G4hT1cB7QigMIh3fM8aYh+gEvCtCKOCDQBZyXjx3PPb4JZwGhDHug0ivRBzpDZN/QihUNd+nDHWVcd0tV+mgB1wohOlz/M0zCr4rzYQEEB0lYZySlGt+zl/NqAVUDO1cstHcgzyLZ3tCKjfezpHTE7/BMOy/zZgHJ9MyjY7bbEkXbGvtnAZf6i7r6tva9RSHMA2ABFfdtOlMv9LjUuQf2ZwHvADymnPaTIU6wBwZoATv7YiTx3atYqUiiBmQB3f0AIojbyKpXszAa0IoqC/HgyXOtFszkn/xhATn8OkOoPxU/cTcGAAAAFAAAAAAAAAAAffMSYPkt++N2r+5l4CHyfB7QigQIh3fG8aUh+gEyCtCKRSDRBZyXjR3PPbsJZwGjDISgYCtCCIRDU9/QihcNdunCHWdcdEtX+mgB2grKOdn+dkzEr4jzYQEDB1xYpiRnGv2zl/NqAVYDR1cbtFcgrSLJ3tCKive2pHPE7PBPOy7zZgHL9L6jQLaWEo3bGftoAZr60bott6y9tCHQA2ABFPfLOuUuQrmKuQX2ZwHvAC2mavZsIVSwBgZnAT37oiSl3ZBYhkiiBmQB3/3EIcfbsKo5s0Aa0IowC//gzXOQFrbkmvxhATr80EIWQIY/8TYGAAAAFAAAAAAAAAAAfRETjfhB+xN2fe7e3k7viR7QigYIhnfA8aUh+wE0CtCKUSDSBZuXix3OPbgJZwGmDI6g7iqyCMxDQ9/QihgNdunBHWlccktZ+mgB3QpzOVj+t0zGr4bzYQEBB25Y5iQoGhy0l/NqAVcDU1cLtDUgiSK63tCKhve5pHLE6PBTOy3zZgHN9LCjHLZQEtXbGPtnAZ76GLtgt2O9IyLTA2ABE/cpO3cukLlBuQT2aAHwAB6mOPZEIVqwBgZnAT/74iRb3XZYYkiiBmQB4f2HIQfcmKobs1Ea0Io2Cw3h0nNzFqHklfxhATr8Z0KCQPQ/czYGAAAAFAAAAAAAAAAAfS8TsfdT+zx1Ye5v3ZvslR7QiggIhXe68aUh/AE3CtCKXiDTBZqXiR3OPbQJZwGoDJigfSoiCRNEM9/QihoNdunBHWtccEtc+mgB4AodOdj990zJr4XzYQEAB4FYJiXqGTu0l/NqAVgDX1f7sxQgZSKr3tCKg/e9pHHE5fBWOy3zZgHQ9KKj+bUMEh3cFvtnAaH6X7uUtxq9kCLXA2ABEfeFOwku3rn6uAP2aAHxAA+mB/YdIWGwBgZnAUL7IyUQ3VtYPkijBmQB4/1LIUbcgKr+smEa0Io8Cxvh1nNYFo3kkPxhATv8/kHrQGBA9TUGAAAAFAAAAAAAAAAAfUsTzfZl+150We4Z3AfqoR7QigoIhXe18aUh/QE5CtCKaiDTBZqXiB3OPbEJZwGqDKOgDCqQCVlEI9/QihsNdenAHWxcbkte+mcB4wrHOFj9Nk3Mr4PzYQH+BpNYZiWrGVu0l/NqAVoDbFfrs/QfQSKc3tCKgPfApHDE4vBZOyzzZgHS9JWj17XHEWTcFftnAaT6pbvIt9K8/CLbA2ABEPfgO5wtK7q0uAH2aAHxAACm1PX1IGewBgZnAUT7ZCXD3D9YGUijBmQB5f0OIYXcaarhsnEa0IpBCyfh2nM+Fnrki/xhATv8lkFSQclAeTUGAAAAFAAAAAAAAAAAfWcT4vV0+31zY+7Z2pHnrR7QigsIhHew8aUh/QE8CtCKdiDUBZmXhh3NPa4JZwGtDK+gnCn+CZ5EE9/Qih0Ndem/HW5cbEtg+mcB5gpxONj8dk3Rr4LzYQH9BqVYpiVsGXu0l/NqAVsDeFfbs9IfHSKO3tCKfffDpG/E4PBcOyzzZgHU9IijtLWDEazcFPtoAaj667v9t4u8aCPeA2ABD/c6PC8tebpuuAD2aAHyAPGln/XLIG6wBgZnAUf7pSV43CRY80ejBmQB5/3SIMTcUqrEsoEa0IpHCzTh3XMmFmjkh/xhATz8L0G2QTFB/jQGAAAAFAAAAAAAAAAAfYET7vSD+5lyfO6u2TjluR7Qig0IhHer8aUh/gE+CtCKgiDVBZiXhB3NPasJZwGvDLqgLClrCuFEBN/Qih4Ndem+HXBcaktj+mcB6QoaOFn8tU3Xr4DzYQH7BrdY5SUuGZu0l/NqAVwDhFfLs7Ef+SF/3tCKeffGpG/E3fBfOyvzZgHX9Hujk7U/EfLcE/toAav6MbwyuES80SPiA2ABDveTPMIsx7oquP71ZwHzAOKlZ/WeIHWwBgZnAUn75iUr3AdYzkejBmQB6f2YIAHdPKqospAa0IpNCz/h4XMOFlbkgvxhATz8yUAYQpZBgzQGAAAAFAAAAAAAAAAAfZsT9POR+7Rxo+6W2PvixR7Qig8Ig3em8aQh/wFBCtCKjiDVBZiXgx3NPagJZwGxDMagvCjXCiRF9N7QiiANdOm+HXFcaUtl+mcB7ArEN9n7803dr3/zYQH6BslYJCbvGLq0l/NqAV0DkFe6s48f1CFw3tCKdvfIpG7E2vBiOyrzZgHZ9G+jcrX8EDndEvtoAa76drxmuP+7OiTmA2ABDffsPFYsFbvnt/31ZwH0ANGlLfVwIHywBgZnAUz7KCbf2+tXp0ejBmQB6/1eID7dJqqMsqAa0IpSC0vh5HP3FUbkffxhAT38ZEB4QvpBCjQGAAAAFAAAAAAAAAAAfbUT8fKd+85w1e6S19ng0R7QihAIg3ei8aQh/wFDCtCKmiDWBZeXgR3MPaUJZwG0DNOgTShCC2VF5d7QiiINdOm9HXNcZ0tn+mcB7wpsN1n7Mk7kr33zYQH5BtpYYyaxGNq0l/NqAV4DnFeps2wfryFi3tCKc/fLpG3E2PBkOyrzZgHb9GOjULW3EIHdEftoAbH6u7ybuLu7oSTpA2ABDPdDPeorYrult/v1aAH0AMCl8/RCIIWwBQZoAU77aiaT289XgUejBmQB7f0kIHvdEKpxsq8a0IpYC1Xh53PiFTbkefxhAT38AEDVQltCkjMGAAAAFAAAAAAAAAAAfc0T6PGp++pvEO+f1tHe3R7QihIIgned8aQhAAJGCtCKpiDXBZeXgB3MPaIJZwG2DOCg3yetC6VF1d7QiiMNdOm8HXRcZUtq+mcB8goVN9r6b07sr3zzYQH3ButYoCZ0GPq0mPNqAWADqVeYs0gfiCFU3tCKcPfNpGzE1fBnOynzZgHd9FajLrVwEMzdEPtoAbX6/7zPuHi7BiXtA2ABC/eZPX8rsLtkt/r1aAH1ALCluvQVII2wBQZnAVH7qyZH27JXWkejBmQB7/3nH7rd+qlVsr8a0IpdC2Dh6nPNFSbkdPxhAT78nD8xQ7tCGTMGAAAAFAAAAAAAAAAAfeUT1/Cz+whvVO+91ePc6B7QihMIgneZ8aQhAQJICtCKsiDXBZaXfx3MPZ8JZwG4DO2gbicYDOVFxt7QiiUNdOm8HXZcZEts+mcB9Qq+Nlv6rE70r3rzYQH2BvxY3SY4GBm1mPNqAWEDtleGsyMfXyFG3tCKbffQpGzE0/BpOynzZgHg9EqjDLUqEBXeD/toAbj6Qr0DuTa7aiXwA2ABCvfuPRQr/Lslt/j1aAH2AKGlg/TqH5WwBQZoAVP76yb92pZXM0ejBmQB8f2rH/nd5Kk5ss4a0IpjC2nh7XO5FRjkcPxhAT78OD+LQxpDojIGAAAAFAAAAAAAAAAAffwTv++8+yhunu/q1Azb8x7QihUIgXeV8aQhAQJKCtCKviDYBZaXfR3LPZwJZwG7DPugACeBDCNGt97QiiYNc+m7HXdcYktu+mcB+ApmNtz56U79r3nzYQH1BgtZFyf9Fze1mPNqAWIDw1d1s/4eOCE43tCKavfSpGvE0fBrOyjzZgHi9D6j67TkD1/eDvtoAbv6hr04ufW6zSX0A2ABCfdBPqsqSbzmtvj1ZwH2AJelYvTQH5qwBQZoAVb7Kiez2nlXDUekBmQB9P1xHzfezqkest0a0IpoC3Ph73OmFQrkbPxhAT/81T7jQ3dDLDIGAAAAFAAAAAAAAAAAfRMUoO7F+0xt7+8m1EzZ/x7QihcIgXeS8aQhAgJNCtCKySDYBZWXfB3LPZkJZwG9DAmhkCbrDGFGqN7QiicNc+m7HXhcYUtx+mcB+woONl35JE8HsHfzYQHzBhtZUyfBF1a1mPNqAWQDz1dks9seEiEq3tCKZ/fUpGrEz/BtOyfzZgHk9DKjy7SfD6neDftoAb76yb1subW6Lib3A2ABCPeVPkAqlryotvf1ZwH3AI6lP/SzH56wBQZoAVj7aidq2l1X5kakBmQB9v02H3TeuakEsuwa0IpuC3zh8nOUFfzjZ/xhAT/8cj46RNJDtjEGAAAAFAAAAAAAAAAAfSkUe+3N+3RsRPBv06PXCh/QihgIgHeO8aQhAgJPCtCK1SDZBZWXex3LPZYJZwG/DBihISZUDZ1Gmt7QiikNc+m6HXpcYEtz+mcB/gq1Nd34YU8SsHbzYQHyBitZjyeFF3a1mPNqAWUD21dUs7ke7SAc3tCKZPfWpGrEzfBvOyfzZgHn9CajqrRaD/HeDPtoAcH6DL6huXW6jyb7A2ABB/foPtQp5Lxrtvb1ZwH3AIOlGPSVH6SwBQZoAVr7qScg2kBXv0akBmQB+P36HrPepKnosfsa0IpzC4Xh9HODFfDjY/xhAUD8Dz6QRC1EPzEGAAAAFAAAAAAAAAAAfT4UT+zU+6BrnPDF0g7WFR/QihoIgHeL8aQhAwJRCtCK4CDZBZSXeh3LPZMJZwHBDCehsSW9DdlGi97QiioNc+m5HXtcXkt1+mcBAQtdNV/4nE8esHTzYQHwBjtZyidJF5a1mPNqAWYD51dEs5YexyAO3tCKYffYpGnEy/BxOybzZgHp9BujirQUDzvfC/toAcT6T77WuTa68Cb+A2ABBfc7P2opMr0vtvX1ZwH4AHil8PN1H6qwBQZnAV376SfW2SJXmEakBmQB+v2+HvLejqnOsQkb0Ip4C43h93NzFePjX/xhAUD8rD3kRIZEyTAGAAAAFAAAAAAAAAAAfVMUHOva+9Bq+PAm0o3UIB/QihsIgHeH8aMhAwJUCtCK6yDaBZSXeR3KPZAJZwHDDDahQSUmDhRHfd7QiiwNc+m5HXxcXUt4+mcBAwsDNd732E8rsHPzYQHvBktZBSgOF7a1mPNqAWcD81czs3IeoCAB3tCKXvfapGnEyfBzOybzZgHr9BCja7TQDoPfCvtoAcf6kr4Luvi5TycCBGABBPeMPwApfr30tfT1aAH4AG2lyfNVH7GwBAZoAV/7KiiM2QVXb0akBmQB/P2DHjHfeam0sRgb0Ip9C5Xh+XNjFdjjWvxhAUH8Sj02Rd5EVDAGAAAAFAAAAAAAAAAAfWgU4ung+wVqVfGS0R/TKx/Qih0If3eE8aMhAwJWCtCK9iDaBZOXeB3KPY0JZwHGDEah0SSPDk5Hbt7Qii0Ncum5HX1cXEt6+mcBBgupNF73FFA4sHHzYQHuBllZPyjTFtW1mPNqAWkD/1chs00eeSDz3dCKW/fcpGjEx/B1OyXzZgHt9AWjTLSLDszfCftoAcr61L5Aurq5rScFBGABA/fcP5YozL26tfP1aAH5AGKlovM2H7ewBAZoAWL7aihC2ehWRkakBmQB/v1GHnHfZKmZsSYb0IqCC53h+3NUFczjVvxhAUH86TyHRTRF3y8GAAAAFAAAAAAAAAAAfXwUoujl+0BptPEJ0cTRNh/Qih4If3eB8aMhBAJYCtCKAiHaBZOXdx3KPYoJZwHIDFahXiT5DohHYN7Qii8Ncum4HX5cW0t9+mcBCQtQNOD2T1BHsHDzYQHsBmhZeiiYFvS1mPNqAWoDDFgRsykeUSDm3dCKWPfdpGjExvB3OyTzZgHw9PqiLbRHDhXgCPtoAc36Fr91un25CygJBGABAvcsQCwoGb6AtfH1aAH6AFalefMVH72wBAZnAWT7qij42MpWHkakBmQBAP4KHrDfTql/sTUb0IqHC6Th/XNFFcLjUvxhAUL8iDzWRYlFbC8GAAAAFAAAAAAAAAAAfZAUXOfp+39oFPKJ0HrQQR/QiiAIf3d+8aMhBAJaCtCKDCHbBZOXdh3KPYcJZwHKDGeh7SNiD8JHUt7QijANcum4HX9cWkt/+mcBDAv3M2L2iFBWsG7zYQHrBndZtChdFhS2mPNqAWsDGFgBswUeKiDZ3dCKVfffpGfExPB4OyTzZgHy9PCiD7QDDl3gB/toAdD6V7+qukG5ZigMBGABAfd7QMMnZr5ItfD1aAH6AEulT/P1HsSwBAZoAWf76Siw2KxW9UWkBmQBAv7PHe/fOqlmsUMb0IqMC6vh/3M3FbjjTvxhAUL8KTwjRtxF+S4GAAAAFAAAAAAAAAAAfaMUD+bt+8RndPIS0EDPSx/QiiEIfnd88aMhBQJcCtCKFyHbBZKXdR3KPYQJZwHMDHmhfCPLD/tHRN7QijENcum3HYBcWUuB+mcBDwueM+T1wVBlsG3zYQHqBoZZ7CgjFjS2mPNqAW0DJFjxsuMdBCDM3dCKUvfhpGfEw/B6OyPzZgH09Oai8bO+DabgBvtnAdP6mb/fuga5wigQBGABAPfJQFkntL4PtfD1aAH7AEOlMfPdHsmwBAZoAWn7Jylp2I9WzUWlBmQBBP6THS3gJqlMsVEb0IqRC7HhAHQqFa7jSvxhAUP8yjtuRixGiS4GAAAAFAAAAAAAAAAAfbYUvOTx+w9n1PKjzxXOVh/QiiMIfnd58aMhBQJfCtCKIiHbBZKXdB3JPYEJZwHODIqhCSM0EDJINt7QijMNcum3HYFcWEuE+mgBEgtFM2j1+lB2sGzzYQHpBpNZJSnpFVO2mfNqAW4DMFjhsr8d3h+/3dCKUPfipGbEwfB8OyPzZgH29Nyi0rN4DfDgBftnAdb63L8Wu8q4HikTBGAB//YXQe8mAr/YtO/1ZwH7ADulDvPCHs6wBAZnAWv7XCkr2HVWqkWlBmQBBv5WHW3gEakysV8b0IqWC7jhAnQeFaTjRvxhAUP8bTu3RnxGGS4GAAAAFAAAAAAAAAAAfcgUY+P0+19mM/M8z/rMYB/QiiQIfnd28aMhBQJhCtCKLSHcBZKXdB3JPX4JZwHRDJyhlyKcEGlIKN7QijQNcum3HYJcV0uG+mcBFQvsMuv0MlGGsGrzYQHnBqFZXymvFXK2mfNqAW8DO1jRspwduB+y3dCKTffjpGbEwPB9OyLzZgH59NGis7MwDT3hBPtnAdn6H8BOu424eikWBGAB/vZlQYUmUL+htO71ZwH7ADKl6/KnHtOwBAZnAW37kins11pWh0WlBmQBCP4YHa7g/agXsW0b0IqbC77hBHQSFZzjQvxhAUT8EDv/RslGqi0GAAAAFAAAAAAAAAAAfdsUBOL2+7RlkvPbzu3Lax/QiiUIfnd08aMhBgJjCtCKNyHcBZGXcx3JPXsJZwHTDK+hJCIFEaBIG97QijUNcem2HYJcVkuI+mcBFwuTMm/0alGYsGnzYQHmBrBZmCl0FZO2mfNqAXADR1jBsngdkh+l3dCKSvflpGbEv/B+OyLzZgH79MeilbPpDInhA/tnAdz6Y8CGu1G41ykaBGAB/fayQRomn79rtO31ZwH8ACmlyfKNHtmwAwZnAW/7yimt10BWYUWlBmQBCv7bHPDg6Kj+sHsb0IqgC8ThBXQGFZPjPvxhAUT8szpGRxZHPC0GAAAAFAAAAAAAAAAAfe0UnuD4+w9l8POCzu3KdR/QiicIfXdy8aMhBgJlCtCKQiHcBZGXch3JPXgJZwHVDMKhsSFtEdVIDd7QijcNcem2HYNcVUuL+mgBGgs7MvXzoFGqsGfzYQHlBr1Z0Ck6FbO2mfNqAXIDU1iwslMdaR+Z3dCKR/fmpGXEvfCAOyHzZgH+9L6idrOiDNXhAvtnAd/6psC+uxW4MyodBGAB/PYBQq0l8L80tOz1aAH8ACClqPJyHt+wAwZnAXL7ACpv1yZWPUWlBmQBDP6eHDDh1KjlsIgb0IqkC8rhB3T7FIvjOvxhAUT8VzqLR2JHzSwGAAAAFAAAAAAAAAAAff4UM9/6+29kTPQuzvnJfx/QiigIfXdw8aMhBgJnCtCKTCHdBZGXcR3JPXUJZwHXDNahPyHVEQpJAN7QijgNcem1HYRcVEuN+mcBHQvjMXvz1lG9sGbzYQHjBstZByoBFdO2mfNqAXMDYFifsi0dPx+M3dCKRffnpGXEvPCBOyDzZgEA9bSiWbNcDCDiAftnAeL66sD3u9q3jiohBGAB+/ZQQj0lQ8D8s+v1aAH9ABelh/JYHuWwAwZnAXT7Nyow1wtWGEWlBmQBDv5hHHHhwKjMsJYb0IqpC8/hCHTxFIPjN/xhAUX8+znQR61HYCwGAAAAFAAAAAAAAAAAfRAVwd37+9Vjp/TgzRLJiR/QiioIfXdt8aMhBwJpCtCKVyHdBZGXcR3JPXIJZwHZDOqhzCA9Ej5J893QijkNcem1HYVcVEuP+mgBIAuMMQLzC1LRsGTzYQHiBthZPyrHFPO2mfNqAXQDbViPsgYdFR+A3dCKQvfppGXEu/CCOyDzZgEC9auiPLMWDGviAftnAeX6LsEwvJ+36SokBGAB+vagQs4klcDHs+r1aAH9AA6lZvI+HuuwAwZoAXb7birx1vBV8kSlBmQBEP4jHLHhrKi0sKMb0IquC9ThCXTnFHzjM/xhAUX8oDkSSPZH9CsGAAAAFAAAAAAAAAAAfSEVStz8+0BjAfWYzTbIkx/QiisIfXdr8aMhBwJrCtCKYSHdBZCXcB3IPW8JZwHbDP6hWiCkEnFJ5t3QijsNcem1HYVcU0uS+mcBIgs0MYryP1LksGPzYQHhBuVZeSqMFBS3mfNqAXYDeVh+suEc7B5z3dCKP/fqpGTEuvCDOx/zZgEE9aKiH7PQC7biAPtnAej6csFpvGW3QysoBGAB+fbuQl8k58CSs+n1aAH+AASlRPIiHvGwAwZoAXj7oyq21tZVz0SlBmQBE/7nG/LhmKibsLEb0IqyC9nhC3TdFHTjL/xhAUb8RzlSSD5IiSsGAAAAFAAAAAAAAAAAfTEVzdr8+7FiWPVUzWXHnR/QiiwIfHdq8aIhBwJtCtCKayHeBZCXbx3IPWwJZwHdDBOi5x8LE6NJ2N3QijwNcem1HYZcUkuU+mcBJQvbMBHydFL5sGLzYQHfBvNZsSpRFDW3mfNqAXcDhVhusrwcxR5n3dCKPPfrpGTEufCEOx/zZgEH9ZmiA7OLC//i//pnAev6tsGkvCq3nisrBGAB9/Y7Q/EjOcFes+j1aAH+APukH/IFHvewAwZoAXr71yp71rxVq0SmBmQBFf6qGzPihaiDsL4b0Iq3C97hDHTUFG7jLPxhAUb87ziRSINIICsGAAAAFAAAAAAAAAAAfUIVStn9+yZirvUVzZ7Gpx/Qii4IfHdo8aIhBwJvCtCKdSHeBZCXbx3IPWkJZwHfDCeidB9xE9RJzN3Qij0Ncem0HYZcUUuW+mcBKAuEMJnxp1IOsWDzYQHeBgFa6ioWFFe3mfNqAXgDkVhespccnB5b3dCKOvfspGTEuPCFOx7zZgEJ9ZGi6LJHC0nj/vpnAe76+8HfvO+2+SsvBGAB9vaHQ4Mji8Ers+j1aAH/APGk/fHoHf2wAgZnAXz7DCs/1qFVh0SmBmQBF/5tG3TicahrsMsb0Iq7C+LhDXTLFGfjKPxhAUf8lzjPSMhIuCoGAAAAFAAAAAAAAAAAfVIVwdf9+6FhAfbazOHFsB/Qii8IfHdm8aIhCAJxCtCKfyHeBZCXbh3IPWYJZwHiDD2iAR/XEwRKv93Qij8Ncem0HYdcUUuZ+mcBKwsrMCLx2lIksV/zYQHdBg5aIyvbE3m3mfNqAXoDnFhOsnEccx5P3dCKN/ftpGPEt/CGOx7zZgEL9YmizbICC5Pj/fpnAfH6QMIavbS2UywyBGAB9fbUQxMj3sH4suf1ZwH/AOmk2vHMHQOxAgZnAX77QSsD1odVYkSmBmQBGf4wG7TiX6hTsNgb0IrAC+bhDnTDFGHjJfxhAUf8PzgLSQxJTyoGAAAAFAAAAAAAAAAAfWIVMtb8+yBhU/ajzC7Fuh/QijAIfHdk8aIhCAJzCtCKiSHeBY+Xbh3IPWMJZwHkDFKijR4+FDRKst3QikANcem0HYhcUEub+mcBLQvUL6vwDVM7sV3zYQHbBhtaXyucE5y3mfNqAXsDqFg8skocSR5D3dCKNffupGPEtvCHOx3zZgEN9YGisrK+Ctzj/PpnAfT6hMJWvXu2qyw2BGAB9PYgRKQiMsLGsub1ZwEAAd+ktfGuHQmxAgZoAYD7dSvI1W1VPkSmBmQBG/7yGvXiS6g7sOUb0IrEC+vhD3S7FFvjIfxhAUj86DdHSU5J6CkGAAAAFAAAAAAAAAAAfXIVntT8+6RgovZwzIPExB/QijIIe3dj8aIhCAJ1CtCKkyHeBY+XbR3IPWAJZwHmDGmiGx6jFGNKpt3QikENcOm0HYhcUEud+mcBMAt9LzXwQFNSsVzzYQHaBilamytdE8G3mvNqAXwDtVgssiMcHx443dCKMvfvpGPEtfCIOx3zZgEQ9Xmil7J5Cibk+/pnAff6ycKRvUK2BC05BGAB8/ZtRDIihsKUsuX1ZwEAAdWkjfGPHRCxAgZoAYL7qSuN1VJVGUSmBmQBHf60GjfjOKgjsPEb0IrIC+/hEHSzFFXjHvxhAUj8kTeCSZBJgSkGAAAAFAAAAAAAAAAAfYIVBNP7+y1g7/ZAzODDzR/QijMIe3dh8aIhCAJ3CtCKnCHfBY+XbR3IPV0JZwHoDICipx0JFZJKmd3QikINcOmzHYlcT0ug+mcBMwsmL8DvcVNrsVrzYQHYBjda1isfE+W3mvNqAX4DwVgcsv4b9R0s3dCKMPfwpGPEtPCJOxzzZgES9XKie7IzCnLk+vpnAfr6DsPNvQm2XS09BGAB8va5RMEh28JisuT1aAEBAcykbPF1HRexAgZnAYT73itR1TdV9EOmBmQBH/52GnnjJqgLsP4b0IrNC/LhEXSsFFDjGvxhAUn8PDe7SdBJGykGAAAAFAAAAAAAAAAAfZEVZdH6+7pfOvcTzEXD1x/QijQIe3dg8aIhCQJ5CtCKpiHfBY+XbB3IPVoJZwHqDJaiNR1tFb9Kjd3QikMNcOmzHYlcTkui+mcBNQvPLkvvolODsVnzYQHXBkRaEizgEgm4mvNqAX8DzVgNstgbzR0g3dCKLffxpGLEs/CKOxvzZgEU9WqiYLLrCcDk+fpnAf36U8MKvtC1tC1ABGAB8fYDRVEhL8MysuP1aAEBAcOkS/FbHR2xAgZnAYb7FSwS1RpVzEOmBmQBIf42GrzjE6jzrwoc0IrRC/bhEnSlFErjF/xhAUn86DbySQ9KtygGAAAAFAAAAAAAAAAAfaAVwM/5+0xfg/fpy7LC4B/QijYIe3de8aIhCQJ7CtCKsCHfBY+XbB3IPVcJZwHsDK6iwhzSFexKgN3QikUNcOmzHYpcTkuk+mcBOAt4Ltfu01OcsVfzYQHWBlFaTSyhEi64mvNqAYAD2Vj9sbMbpB0V3dCKK/fxpGLEs/CLOxvzZgEX9WKiRbKkCQzl+PpnAQD7mMNGvpi1DC5DBGAB8PZNReEghMMCsuL1aAECAbukKvFAHSSxAQZnAYj7TizR1P1Uo0OmBmQBI/72GQDk/6fcrxcc0IrVC/nhE3SeFEXjE/xhAUr8lDYoSk1KVCgGAAAAFAAAAAAAAAAAfa8VFc74++JeyffCyybC6R/QijcIe3dd8aIhCQJ9CtCKuSHfBY+Xax3HPVQJZwHuDMWiTxw2FhdLdN3QikYNcOmzHYpcTUum+mcBOgshLmPuA1S2sVbzYQHUBl5ahyxkElK4mvNqAYID5FjtsY0bex0K3dCKKPfypGLEsvCMOxrzZgEZ9VuiK7JdCVrl+PpnAQP73sOEvl+1Yy5HBGAB7vaYRXAg2sPSseH1aAECAbKkCfEmHSqxAQZnAYv7hyyQ1N9UeUOmBmQBJv61GUXk7afEryMc0IrZC/3hFHSXFEHjEPxhAUr8QTZdSopK8icGAAAAFAAAAAAAAAAAfb4VZsz3+3xeDvidy6HB8h/QijgIe3dc8aIhCQJ/CtCKwiHfBY6Xax3HPVEJZwHwDN2i3BuaFkJLaN3QikcNcOmyHYtcTUup+mgBPQvLLfHtMlTRsVTzYQHTBmpawSwnEna4mvNqAYMD71jdsWcbUh3+3NCKJvfzpGLEsfCMOxrzZgEb9VSiEbIWCafl9/pnAQb7JMTCvie1ui5KBGAB7fbiRf4fL8SkseD1aAEDAaqk6PALHTCxAQZnAY37wSxO1L9UT0OnBmQBKP5zGYvk2aerry8c0IrdCwDiFHSRFDzjDfxhAUv87zWRSsVKkScGAAAAFAAAAAAAAAAAfc0VsMr1+xpeUPh7yyLB+x/QijkIe3db8aIhCQKBCtCKzCHgBY6Xax3HPU4JZwHyDPaiaRv+FmxLXN3QikgNcOmyHYtcTEur+mcBQAt0LX7tYVTrsVPzYQHRBnZa+izqEZq4mvNqAYQD+ljNsUEbKB3z3NCKI/f0pGHEsPCNOxnzZgEe9U2i97HPCPPl9vpnAQn7asQAv/C0ES9OBGAB7PYrRo0fhsR1sd/1aAEDAaGkxvDwHDexAQZnAY/7/iwJ1J9UI0OnBmQBKv4tGdTkxqeSrzsc0IrhCwPiFXSLFDjjCvxhAUv8nzXESv9KMScGAAAAFAAAAAAAAAAAfdsV9cjz+7xdkPhby6nABCDQijsIendZ8aIhCQKDCtCK1SHgBY6Xah3HPUsJZwH0DA6j9RphF5ZLUN3QikkNcOmyHYtcTEut+mgBQgsdLQztkFQHslHzYQHQBoJaNC2tEb64mvNqAYYDB1m9sRkb/Rzo3NCKIff0pGHEsPCOOxnzZgEg9Uei3rGJCEDm9fpnAQz7sMRAv7i0Zy9RBGAB6/Z0Rhsf3MRIsd/1ZwEEAZmkpfDVHD2xAQZnAZL7OS3H04BU90KnBmQBLf7nGB/lsqd5r0cc0IrlCwbiFnSGFDTjBvxhAUv8TzX1SjdL0iYGAAAAFAAAAAAAAAAAfeoVNcfy+2Jdzvg9yzbADSDQijwIendY8aIhCgKFCtCK3iHgBY6Xah3HPUgJZwH2DCijgxrEF79LRd3QiksNcOmyHYxcS0uw+mcBRQvHLJrsvlQjslDzYQHPBo5abS1vEeO4mvNqAYcDE1musfIa0hzd3NCKHvf1pGHEr/COOxjzZgEi9UCixbFDCIzm9PpnAQ/79sR/v4G0vC9VBGAB6va8RqoeMsUcsd71ZwEEAZGkg/C6HEOxAAZnAZT7dC2F02BUy0KnBmQBL/6gGGvlnqdgr1Mc0IrpCwniF3SAFDDjA/xhAUz8ADUlS29LdSYGAAAAFAAAAAAAAAAAffgVcMXw+wtdCfkhy8i/FiDQij0IendX8aIhCgKGCtCK5yHgBY6XaR3HPUUJZwH4DEGjEBomGOZLOd3QikwNcOmyHYxcS0uy+mgBRwtxLCns61Q/sk7zYQHNBppapy0xEQi5mvNqAYkDHlmescwaqBzS3NCKHPf1pGHEr/CPOxjzZgEl9TqirLH+B9fm8/pnARL7O8W9v0u0ETBYBGAB6fYDRzgeicXwsN31ZwEFAYikYfCeHEqxAAZnAZb7sC1C00BUnkKnBmQBMf5ZGLfliqdHr18c0IrtCwviF3R7FCzjAPxhAUz8sjRUS6VLGSYGAAAAFAAAAAAAAAAAfQYWpsPu+7hcQ/kHy2C/HyDQij4IendW8aIhCgKICtCK8CHgBY6XaR3HPUIJZwH6DFqjnhmHGA1MLt3Qik0NcOmyHYxcS0u0+mcBSgsaLLjrGFVcsk3zYQHMBqZa4i3yEC65mvNqAYoDKlmPsaYafhzH3NCKGvf2pGHErvCQOxfzZgEn9TWilLG4ByPn8/pnARX7gcX9vxW0ZTBcBGAB6PZLR8Yd4MXFsNz1aAEFAX+kQPCDHFGxAAZnAZn77S390h9Ub0KnBmQBNP4SGALmdqcvr2sc0IrxCw7iGHR2FCjj/fthAU38ZTSCS9pLviUGAAAAFAAAAAAAAAAAfRQW1sHs+2hce/nuyv2+JyDQij8IendV8aIhCgKKCtCK+SHgBY6XaR3HPUAJZwH8DHSjLRnoGDJMIt3Qik4NcOmyHY1cSku2+mgBTAvEK0nrRFV6skvzYQHKBrJaHC6zEFS5mvNqAYsDNlmAsX8aUxy93NCKF/f3pGHErvCQOxfzZgEp9S+ifbFzB27n8vpnARj7xsU8wOCzuDBfBGAB5vaRR1QdOMaasNv1aAEGAXekH/BoHFixAAZnAZv7Ky640v1TQEKnBmQBNv7LF07mY6cXr3Yc0Ir1CxDiGHRyFCXj+vthAU38GTSvSw9MZCUGAAAAFAAAAAAAAAAAfSEWAcDp+xxcsPnXyp6+MCDQikEIendU8aIhCgKMCtCKAiLgBY2XaR3HPT0JZwH+DI6jvRhHGVdMF93Qik8NcOmxHY1cSku5+mcBTwtuK9nqcFWYskrzYQHJBr1aVi50EHq5mvNqAY0DQVlvsVYaJxyy3NCKFff3pGDErfCROxbzZgEr9SqiZbEuB7nn8fpnARv7C8Z7wKyzCjFjBGAB5fbYR+Ecj8ZwsNr1aAEGAW6k/u9NHF6x/wVnAZ77aC5z0txTEEKnBmQBOP6EF5jmUaf/roIc0Ir5CxLiGXRtFCHj9/thAU78zTPbS0NMCiUGAAAAFAAAAAAAAAAAfS8WJ77n+9Nb5PnBykS+OCDQikIIendT8aIhCgKOCtCKCyLhBY2XaB3HPToJaAEADaijThilGXpMDN3QilANb+mxHY1cSku7+mgBUQsZK2vqm1W2skjzYQHHBshakS41EKC5m/NqAY4DTVlesSwa+Ruo3NCKE/f4pGDErPCROxbzZgEu9SSiTrHqBgTo8PpnAR77Uca7wHazXTFmBGAB5PYdSG8c58ZHsNn1aAEHAWak3O8yHGWx/wVnAaD7pS4u0rlT4UGnBmQBO/4/F+LmP6foro0c0Ir9CxXiGXRpFB7j9PthAU78gDMHTHdMryQGAAAAFAAAAAAAAAAAfTwWSLzl+4xbFvqsyu69QSDQikMIendS8aIhCgKPCtCKEyLhBY2XaB3HPTcJZwEBDcKj4RcCGp1MAN3QilENb+mxHY5cSUu9+mcBVAvDKv3pxlXVskfzYQHGBtRayi73D8e5m/NqAZADWVlOsQIazBud3NCKEff4pGDErPCSOxXzZgEw9SCiOLGmBk7o7/pnASH7l8b8wEKzrzFpBGAB4/ZjSPwbP8cesNj1aAEHAV6kvO8YHGyx/wVoAaP74i7q0ZhTsUGoBmQBPf75FiznLafRrpgc0IoBDBfiGnRlFBvj8fthAU78MzMzTKpMVCQGAAAAFAAAAAAAAAAAfUoWY7ri+0lbRvqZypy9SSDQikQIendS8aIhCgKRCtCKHCLhBY2XaB3HPTQJaAEDDdyjdBddGr5M9dzQilINb+mxHY5cSUu/+mgBVgtuKpHp8FX0skXzYQHFBt5aAS+6D+y5m/NqAZEDZVk/sdoZoBuT3NCKDvf5pGDErPCSOxXzZgEy9RuiIbFhBpno7vpnAST73cY8wQ6zATJtBGAB4vaoSIobl8f3r9j1aAEHAVekne//G3Kx/wVoAaX7Hi+n0XZTgkGoBmQBP/60FnbnGqe7rqQc0IoEDBniGnRhFBjj7/thAU/85jJeTN1M+SMGAAAAFAAAAAAAAAAAfVcWerjg+whbdPqHyk69USDQikUIeXdR8aIhCwKTCtCKJSLhBY2XZx3GPTIJZwEFDfajChe3Gt9M69zQilMNb+mxHY5cSUvC+mgBWQsZKiTpGlYUs0TzYQHDBulaOS9+DxK6m/NqAZIDcVkwsbIZcxuJ3NCKDPf5pGDEq/CTOxTzZgE19ReiCrEaBufo7vpnASf7JMd+wdqyUzJwBGAB4fbsSBcb8MfPr9f1ZwEIAU+kfu/mG3ix/wVoAaf7Wi9k0VRTUkGoBmQBQv5uFsDnCaelrq8c0IoIDBviG3RdFBXj7PthAU/8mDKJTBFNnSMGAAAAFAAAAAAAAAAAfWQWjLbd+8paofp2ygS9WiDQikYIeXdQ8aIhCwKVCtCKLSLhBY2XZx3GPS8JaAEHDQ+koBYQG/5M4NzQilUNb+mxHY5cSEvE+mgBWwvFKbnoQ1Y1s0LzYQHCBvNaci8/Dzi6m/NqAZQDfFkgsYkZRxt/3NCKCvf6pGDEq/CTOxPzZgE39RKi9LDTBTXp7fpnASr7ace/waayozJ0BGAB3/YwSaUaSMiqr9b1ZwEIAUikXu/MG3+x/gVoAar7lS8l0TJTJUGoBmQBRP4pFgvo96aPrroc0IoMDB3iG3RaFBPj"};var yo=class extends pi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ze;t.deleteAttribute("uv");let e=new Gn({side:Be}),n=new Gn,s=new xi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ye(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ai(t,n,6),o=new Oe;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ye(t,rs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ye(t,rs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ye(t,rs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ye(t,rs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new ye(t,rs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new ye(t,rs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function rs(i){return new Ws({color:0,emissive:16777215,emissiveIntensity:i})}var du="abcdefgh",Pn=i=>new L(du.indexOf(i[0])-3.5,0,3.5-(Number(i[1])-1)),ec=["a1","b2","c3","d4","e5","f6","g7","h8"],en=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ei=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Ke=(i,t,e)=>i+(t-i)*e,as=(i,t=!0)=>{let e=i.map(([n,s])=>new dt(n,s));return new ks(t?new mi(e).getPoints(i.length*7):e,56)},os=[[0,0],[.33,0],[.355,.03],[.355,.08],[.33,.12],[.27,.14],[.27,.17],[.235,.21]];function ls(i,t){let e=new tn,n=(s,r=0,a=0,o=0)=>{let l=new ye(s,t);return l.position.set(r,a,o),l.castShadow=!0,l.receiveShadow=!0,e.add(l),l};if(i==="pawn")n(as([...os,[.16,.34],[.115,.52],[.12,.6],[.2,.63],[.2,.67],[.1,.7],[0,.71]])),n(new jn(.175,40,28),0,.83);else if(i==="rook"){n(as([...os,[.2,.36],[.175,.62],[.185,.78],[.26,.83],[.27,.88],[.27,.99],[.19,.99],[.18,.93],[0,.93]]));for(let s=0;s<6;s++){let r=s/6*Math.PI*2,a=n(new Ze(.13,.13,.08),Math.cos(r)*.228,1.04,Math.sin(r)*.228);a.rotation.y=Math.PI/2-r}}else if(i==="bishop")n(as([...os,[.16,.4],[.105,.7],[.11,.8],[.21,.83],[.21,.87],[.12,.91],[.155,1],[.175,1.1],[.14,1.23],[.06,1.34],[.02,1.37],[0,1.37]])),n(new jn(.055,24,16),0,1.41);else if(i==="queen"){n(as([...os,[.18,.4],[.115,.78],[.12,.95],[.22,.98],[.22,1.02],[.13,1.06],[.15,1.2],[.235,1.4],[.2,1.4],[.13,1.34],[0,1.36]]));for(let s=0;s<8;s++){let r=s/8*Math.PI*2;n(new jn(.046,16,12),Math.cos(r)*.222,1.43,Math.sin(r)*.222)}n(new jn(.08,24,16),0,1.45)}else if(i==="king")n(as([...os,[.19,.42],[.125,.84],[.13,1.02],[.235,1.05],[.235,1.1],[.14,1.14],[.16,1.26],[.225,1.45],[.215,1.49],[.1,1.54],[0,1.55]])),n(new Ze(.075,.27,.07),0,1.68),n(new Ze(.21,.075,.07),0,1.7);else if(i==="knight"){let s=new Xi,r=(o,l)=>[(o-104)/178,(212-l)/178];s.moveTo(...r(62,210)),s.lineTo(...r(58,150)),s.bezierCurveTo(...r(56,108),...r(74,82),...r(94,68)),s.lineTo(...r(86,32)),s.lineTo(...r(116,52)),s.bezierCurveTo(...r(146,58),...r(164,86),...r(164,122)),s.lineTo(...r(164,142)),s.lineTo(...r(130,152)),s.lineTo(...r(112,132)),s.lineTo(...r(106,150)),s.bezierCurveTo(...r(114,172),...r(134,188),...r(140,210)),n(as([...os,[.23,.26],[0,.27]]));let a=new Gs(s,{depth:.17,bevelEnabled:!0,bevelSize:.035,bevelThickness:.06,bevelSegments:5,curveSegments:20});a.translate(0,0,-.085),n(a,0,.24)}else if(i==="chain")[[-.3,.26,.66],[0,0,.72],[.3,-.26,.78]].forEach(([s,r,a])=>{let o=ls("pawn",t);o.position.set(s,0,r),o.scale.setScalar(a),e.add(o)});else if(i==="castle"){let s=ls("king",t);s.position.set(-.2,0,-.06),s.scale.setScalar(.74),e.add(s);let r=ls("rook",t);r.position.set(.24,0,.12),r.scale.setScalar(.72),e.add(r)}return e}function yg(i,t={}){let e=!!t.reduced,n=Math.min(innerWidth,innerHeight)<620,s=new xo({canvas:i,antialias:!0,powerPreference:"high-performance"});s.toneMapping=Js,s.toneMappingExposure=1.05,s.shadowMap.enabled=!0,s.shadowMap.type=vi;let r=Math.min(devicePixelRatio||1,n?1.5:1.75);s.setPixelRatio(r),s.setClearColor(0,1);let a=new pi;a.fog=new Es(0,11,19);let o=new ns(s);a.environment=o.fromScene(new yo,.05).texture,a.environmentIntensity=.34;let l=new De(32,1,.1,60),c=new qi(16777215,3.1);c.position.set(-5,8.5,-3.5),c.castShadow=!0,c.shadow.mapSize.set(n?1024:2048,n?1024:2048),Object.assign(c.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:22}),c.shadow.radius=5,c.shadow.bias=-6e-4,c.shadow.normalBias=.02;let h=new qi(16777215,.8);h.position.set(6,3.2,-7);let f=new xi(16777215,0,7,1.6);a.add(c,h,f);let u=(N,X,at)=>{let mt=new Qs({color:16777215,roughness:at,clearcoat:.6,clearcoatRoughness:.25,envMapIntensity:1.1});return mt.onBeforeCompile=$=>{$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP = position;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
          float fr = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition)));
          float grain = h31(floor(vP * 210.)) * .05;
          float inner = smoothstep(.95, .0, vP.y) * .12;
          float body = mix(${N.toFixed(3)}, ${X.toFixed(3)}, pow(fr, 1.7)) + inner * ${X.toFixed(3)} + grain * ${X.toFixed(3)};
          diffuseColor.rgb = vec3(body);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          totalEmissiveRadiance += vec3(pow(fr, 2.6) * ${(X*.3).toFixed(3)});`)},mt.customProgramCacheKey=()=>"glass"+N+X,mt},d=u(.055,.95,.34),g=u(.006,.15,.2),_=new Ai(new Ze(.985,.32,.985),new Gn({roughness:.38,metalness:0,envMapIntensity:.55}),64);_.receiveShadow=!0,a.add(_);let m=N=>(Number(N[1])-1)*8+du.indexOf(N[0]),A=[],y=new Float32Array(64),w=new Float32Array(64),b=new Float32Array(64),T=new Kt,S=new ue;for(let N=0;N<8;N++)for(let X=0;X<8;X++)A.push((X+N)%2===0?.001:.017);for(let N=0;N<64;N++)_.setColorAt(N,T.setScalar(A[N]));let p=N=>{w.fill(0);for(let X in N)w[m(X)]=N[X]},M=new tn;a.add(M);let D=(N,X,at)=>{let mt=ls(N,at);return mt.position.copy(Pn(X)),M.add(mt),mt},C={rook:D("rook","e3",d),wk:D("king","g1",d),queen:D("queen","b3",g),bk:D("king","g8",g)};["f2","g2","h2"].forEach(N=>D("pawn",N,d)),["f7","g7","h7"].forEach(N=>D("pawn",N,g));let U=new tn;a.add(U);let Q=Uint8Array.from(atob(Qn.data),N=>N.charCodeAt(0)),I=new Int16Array(Q.buffer),G=Qn.types.map((N,X)=>{let at=ls(N,Qn.dark[X]?g:d);return U.add(at),at}),k=I.length/(Qn.n*7)-1,tt=new Qe,z=new Qe,it=new L;function Z(N){let X=en(N*Qn.fps,0,k),at=Math.floor(X),mt=Math.min(k,at+1),$=X-at;G.forEach((zt,Ct)=>{let K=(at*Qn.n+Ct)*7,Mt=(mt*Qn.n+Ct)*7;it.set(I[Mt]/1e3,I[Mt+1]/1e3,I[Mt+2]/1e3),zt.position.set(I[K]/1e3,I[K+1]/1e3,I[K+2]/1e3).lerp(it,$),tt.set(I[K+3],I[K+4],I[K+5],I[K+6]).normalize(),z.set(I[Mt+3],I[Mt+4],I[Mt+5],I[Mt+6]).normalize(),zt.quaternion.copy(tt).slerp(z,$),zt.visible=zt.position.y>-9})}let j=Qn.hit,ft=.9,wt=N=>N<j?N:N<j+ft?j+(N-j)*.22:j+ft*.22+(N-j-ft),Ht=-1,q=!1,gt=0,yt=new tn;a.add(yt);let Dt=["pawn","knight","bishop","queen","rook","chain","castle","king"].map(N=>{let X=ls(N,d);return X.visible=!1,yt.add(X),X}),xt=new Set,Lt=(N,X,at=0)=>new Promise(mt=>{if(e)return X(1),W(),mt();xt.add({t0:performance.now()+at,ms:N,fn:X,done:mt}),W()}),oe="intro",Ut=!1,Jt=!0,jt=0,nt=0,ot=0,lt=-1,Et={x:0,y:0},ct=1,Ft=1,Rt=0,Xt=0,Yt=0,ee=null,P=!1,ne={x:0,y:0,sx:0,sy:0},qt=new L,se=new L,ht=new L;function de(){ct=i.clientWidth||innerWidth,Ft=i.clientHeight||innerHeight,s.setSize(ct,Ft,!1),l.aspect=ct/Ft,x(),W()}let Nt=9,Gt=9;function E(N,X){Math.abs(N-Nt)<1e-4&&Math.abs(X-Gt)<1e-4||(Nt=N,Gt=X,l.setViewOffset(ct,Ft,-N*ct,-X*Ft,ct,Ft),l.updateProjectionMatrix())}function x(){Nt=9,W()}function F(N){N!==oe&&(oe=N,U.visible=N==="intro",M.visible=N==="play",yt.visible=N==="path"||N==="end",p({}),N==="end"&&(Rt=ot),b.fill(0),Yt=Xt,W())}function st(N){let X=Math.min(7,Math.floor(N)),at=N-X,mt=X>=7?0:Ei(en((at-.22)/.56)),$=Pn(ec[X]),zt=Pn(ec[Math.min(7,X+1)]);yt.position.lerpVectors($,zt,mt),yt.position.y=Math.sin(mt*Math.PI)*.75+.1,yt.rotation.y=mt*Math.PI*2+.5,Dt.forEach((K,Mt)=>{let kt=Mt===X?en(1-(mt-.35)/.2):Mt===X+1?en((mt-.45)/.2):0;K.visible=kt>.01,K.scale.set(kt,Mt===X||Mt===X+1?.35+.65*kt:1,kt)});let Ct={};ec.forEach((K,Mt)=>{Ct[K]=Mt<X?.62:Mt===X?Ke(1,.62,mt):Mt===X+1?Ke(.12,1,mt):.12}),p(Ct)}function et(N){jt=0;let X=Math.min(.05,(N-nt)/1e3||.016);nt=N,ot+=X,xt.forEach(K=>{let Mt=en((N-K.t0)/K.ms);N>=K.t0&&K.fn(Mt),Mt>=1&&(xt.delete(K),K.done())});let at=e?1:1-Math.exp(-X*6);ne.sx+=(ne.x-ne.sx)*at*.6,ne.sy+=(ne.y-ne.sy)*at*.6;let mt=ct/Ft>.95,$=Et.x,zt=Et.y;if(oe==="intro"){Ht>=0&&(Ht+=X);let K=Math.max(0,Ht),Mt=j+ft+.15;Z(Ht<0?0:wt(K)),K>j+.55&&!q&&(q=!0,t.onLand&&t.onLand());let kt=Ei(en((K-j-ft*.7)/1.5)),Me=Ei(en((K-j+1.1)/1.1)),nn=K>j&&K<j+.7&&!e?(1-(K-j)/.7)*.055:0,Rn=mt?9.4:13.6,In=Ke(Ke(9.6,6,Me),Rn,kt)-gt*(Rn-2.6),An=Ke(Ke(.75,.5,Me),-.42,kt)+(e?0:Math.sin(ot*.2)*.05*kt)+ne.sx*.12+gt*.5,hr=Ke(Ke(2.3,1.25,Me),mt?2.7:4.4,kt)-gt*1.4;se.set(Math.sin(ot*91)*nn,Ke(Ke(1.35,.85,Me),.5,kt)+Math.sin(ot*77)*nn-gt*.1,0),qt.set(Math.sin(An)*In+Math.sin(ot*83)*nn,hr-ne.sy*.3*kt,Math.cos(An)*In),$*=kt,zt*=kt,a.fog.near=In-1,a.fog.far=In+8.5,f.position.set(.4,3,1),f.intensity=7,p({}),E($,zt)}else if(oe==="play"){let K=(mt?.42:.16)+ne.sx*.12+(e?0:Math.sin(ot*.22)*.05),Mt=mt?18.6:5.35/(Math.tan(l.fov*Math.PI/360)*l.aspect);if(qt.set(Math.sin(K)*Mt*.78,Mt*(mt?.56:.7)-ne.sy*.5,Math.cos(K)*Mt*.78),se.set(0,.1,.1),a.fog.near=Mt-2,a.fog.far=Mt+9,f.intensity=0,!P){let kt=e?.5:.36+Math.sin(ot*2.6)*.16;p({b3:ee==="b"?.08:ee==="a"?1:kt,e8:ee==="a"?.08:ee==="b"?1:kt})}}else if(oe==="path"){Yt+=(Xt-Yt)*(e?1:1-Math.exp(-X*7)),Math.abs(Xt-Yt)<4e-4&&(Yt=Xt),st(Yt);let K=Yt/7,Mt=Ke(-.75,.95,K)+ne.sx*.12,kt=mt?7.6:11.4;se.copy(yt.position).setY(.62),qt.set(se.x+Math.sin(Mt)*kt*.88,.6+kt*Ke(.5,.34,K)-ne.sy*.3,se.z+Math.cos(Mt)*kt*.88),a.fog.near=kt-1,a.fog.far=kt+6.5,f.position.copy(yt.position).add(ht.set(.6,2.6,.8)),f.intensity=5}else{st(7);let K=e?1:en((ot-Rt-.9)/1.5),Mt=Ei(K),kt=Mt*Math.PI*3;yt.rotation.y=kt+.5,yt.position.y=.1+Math.sin(K*Math.PI)*.55,Dt.forEach((Rn,In)=>{let An=In===0?en(1-(Mt-.3)/.25):In===7?en((Mt-.42)/.4):0;Rn.visible=An>.01,Rn.scale.set(An,.3+.7*An,An)});let Me=(lt<0?.5:Math.PI+.75)+ne.sx*.2+(e?0:Math.sin(ot*.18)*.16),nn=mt?6.4:9.6;se.copy(yt.position).setY(.86),qt.set(se.x+Math.sin(Me)*nn,1.5-ne.sy*.3,se.z+Math.cos(Me)*nn),a.fog.near=nn-1,a.fog.far=nn+7,f.position.copy(yt.position).add(ht.set(.8,2.8,1.2)),f.intensity=6}oe!=="intro"&&E($,zt),l.position.copy(qt),l.lookAt(se);let Ct=!1;for(let K=0;K<64;K++){let Mt=w[K]-y[K];Math.abs(Mt)>.002&&(Ct=!0),y[K]+=Mt*at;let kt=oe==="path"||oe==="end"?y[K]*.1:0;b[K]=kt,S.makeTranslation(K%8-3.5,-.16+kt,3.5-Math.floor(K/8)),_.setMatrixAt(K,S),_.setColorAt(K,T.setScalar(Ke(A[K],.95,y[K])))}if(_.instanceMatrix.needsUpdate=!0,_.instanceColor.needsUpdate=!0,s.render(a,l),oe==="play"&&t.onLabels){let K={};for(let[Mt,kt,Me]of[["a","b3",1.95],["b","e8",.35]])ht.copy(Pn(kt)).setY(Me).project(l),K[Mt]={x:(ht.x*.5+.5)*ct,y:(-ht.y*.5+.5)*Ft};t.onLabels(K)}J(X),Ut&&(!e||Ct||xt.size)&&(jt=requestAnimationFrame(et))}let ut=0,At=0;function J(N){++At<30||r<=.8||(ut=N>.034?ut+1:Math.max(0,ut-1),ut>24&&(ut=0,At=0,r=Math.max(.8,r*.75),s.setPixelRatio(r),s.setSize(ct,Ft,!1)))}function W(){Ut&&!jt&&(nt=performance.now(),jt=requestAnimationFrame(et))}function pt(N){Jt=N,Ut=N&&!document.hidden,Ut?W():(cancelAnimationFrame(jt),jt=0)}document.addEventListener("visibilitychange",()=>pt(Jt)),addEventListener("pointermove",N=>{N.pointerType!=="touch"&&(ne.x=N.clientX/innerWidth*2-1,ne.y=N.clientY/innerHeight*2-1,e&&(ne.x=ne.y=0))},{passive:!0});function Tt(){Ht=e?99:0,W()}function B(){Ht<j+ft+2&&(Ht=99),W()}async function Y(N){if(P)return;P=!0;let X=Pn("e3");if(N==="a"){p({b3:1,c3:.3,d3:.3,e3:.3});let at=Pn("b3"),mt=C.queen.position.clone();await Promise.all([Lt(780,$=>{C.rook.position.lerpVectors(X,at,Ei($))}),Lt(620,$=>{C.queen.position.set(mt.x-$*2.6,Math.sin($*Math.PI*.75)*1.6,mt.z+$*1.2),C.queen.rotation.z=$*2.2,C.queen.scale.setScalar(Math.max(.001,1-$*$))},460)]),C.queen.visible=!1,p({b3:1,e8:.45})}else p({e8:1,e4:.3,e5:.3,e6:.3,e7:.3,e3:.3}),await Lt(980,at=>{C.rook.position.lerpVectors(X,Pn("e8"),Ei(at))}),p({e8:1,f8:.7,g8:.45}),await Lt(1e3,at=>{let mt=at<.62?Math.pow(at/.62,2):1-Math.sin((at-.62)/.38*Math.PI)*.07;C.bk.rotation.x=0,C.bk.rotation.z=-mt*1.42,C.bk.position.y=mt*.3},60)}function rt(){C.rook.position.copy(Pn("e3")),C.queen.visible=!0,C.queen.position.copy(Pn("b3")),C.queen.rotation.set(0,0,0),C.queen.scale.setScalar(1),C.bk.rotation.set(0,0,0),C.bk.position.copy(Pn("g8")),P=!1,ee=null,W()}return de(),addEventListener("resize",de),yt.visible=!1,M.visible=!1,Z(0),{setMode:F,setActive:pt,start:Tt,skip:B,play:Y,reset:rt,resize:de,setDive:N=>{gt=Ei(en(N)),W()},setDir:N=>{lt=N,W()},setHint:N=>{ee=N,W()},setPath:N=>{Xt=en(N,0,7),W()},setShift:(N,X)=>{(N!==Et.x||X!==Et.y)&&(Et={x:N,y:X},W())}}}window.MTStage={create:yg};window.dispatchEvent(new Event("mt:stage"));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
